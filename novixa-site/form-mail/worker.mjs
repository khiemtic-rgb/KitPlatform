/** Nhận form từ novixa.vn, gửi email, rồi đưa khách về trang cũ với thông báo "Đã gửi". */
const SITE = 'https://novixa.vn';
const ORIGINS = new Set([SITE, 'https://www.novixa.vn']);
const FROM = { email: 'web@novixa.vn', name: 'Web Novixa' };
const MAX_BODY = 32 * 1024;
const MAX_VALUE = 3000;

const LABELS = {
  name: 'Họ và tên',
  phone: 'Số điện thoại',
  email: 'Email',
  pharmacy: 'Nhà thuốc',
  role: 'Vai trò',
  scale: 'Quy mô',
  province: 'Nơi mở',
  stage: 'Đang ở bước',
  opening: 'Dự kiến mở',
  message: 'Nhu cầu',
  document_title: 'Tài liệu',
  document: 'Mã tài liệu',
  consent: 'Đồng ý liên hệ',
};

const esc = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const oneLine = (s) => s.replace(/[\r\n\t]+/g, ' ').trim();
const isEmail = (s) => s.length <= 254 && /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(s);

/** Chỉ cho quay về chính novixa.vn, để không ai lợi dụng form chuyển khách sang trang khác. */
export function safeNext(raw) {
  try {
    const url = new URL(raw);
    if (ORIGINS.has(url.origin)) return url.toString();
  } catch {
    /* địa chỉ hỏng thì về trang liên hệ */
  }
  return `${SITE}/vi/lien-he/?sent=1#contact-form`;
}

function page(status, title, message) {
  const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title} — Novixa</title>
<style>body{font:17px/1.6 system-ui,sans-serif;max-width:34rem;margin:12vh auto;padding:0 1.25rem;color:#12312b}h1{font-size:1.6rem}a{color:#0b7a5b;font-weight:600}</style></head>
<body><h1>${title}</h1><p>${message}</p>
<p>Gọi <a href="tel:+84984660399">0984.660.399</a> hoặc nhắn <a href="https://zalo.me/0984660399">Zalo</a>, Novixa trả lời trực tiếp.</p>
<p><a href="${SITE}/vi/lien-he/">Về trang Liên hệ</a></p></body></html>`;
  return new Response(html, {
    status,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
  });
}

export function buildMail(form) {
  const rows = [];
  for (const [key, raw] of form.entries()) {
    if (key.startsWith('_') || typeof raw !== 'string') continue;
    const value = raw.trim().slice(0, MAX_VALUE);
    if (!value || rows.length >= 20) continue;
    const shown = key === 'consent' && value === 'yes' ? 'Có' : value;
    rows.push([LABELS[key] ?? oneLine(key).slice(0, 60), shown]);
  }
  const get = (k) => oneLine(String(form.get(k) ?? ''));
  const subject = [get('_subject') || 'Form từ novixa.vn', get('name') || get('pharmacy'), get('phone')]
    .filter(Boolean)
    .join(' | ')
    .slice(0, 200);
  const email = get('email');
  return {
    subject,
    text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
    html: `<table cellpadding="8" style="border-collapse:collapse;font:15px sans-serif">${rows
      .map(
        ([k, v]) =>
          `<tr><td style="border:1px solid #ddd"><b>${esc(k)}</b></td><td style="border:1px solid #ddd;white-space:pre-wrap">${esc(v)}</td></tr>`,
      )
      .join('')}</table>`,
    ...(isEmail(email) ? { replyTo: email } : {}),
  };
}

export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return Response.redirect(`${SITE}/vi/lien-he/`, 302);
    if (!ORIGINS.has(request.headers.get('origin') ?? '')) {
      return page(403, 'Chưa gửi được', 'Form này chỉ nhận từ trang novixa.vn.');
    }

    const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
    if (env.LIMIT && !(await env.LIMIT.limit({ key: ip })).success) {
      return page(429, 'Bạn gửi hơi nhanh', 'Vui lòng chờ một phút rồi gửi lại.');
    }

    let form;
    try {
      const body = await request.arrayBuffer();
      if (body.byteLength > MAX_BODY) return page(413, 'Nội dung quá dài', 'Vui lòng rút ngắn rồi gửi lại.');
      form = await new Response(body, {
        headers: { 'content-type': request.headers.get('content-type') ?? '' },
      }).formData();
    } catch {
      return page(400, 'Chưa gửi được', 'Dữ liệu form không đọc được.');
    }

    const next = safeNext(String(form.get('_next') ?? ''));
    // Ô ẩn chỉ máy spam mới điền: báo như đã gửi nhưng không gửi mail.
    if (String(form.get('_honey') ?? '').trim()) return Response.redirect(next, 303);

    const phone = String(form.get('phone') ?? '').replace(/\D/g, '');
    const email = String(form.get('email') ?? '').trim();
    if (phone.length < 9 && !isEmail(email)) {
      return page(400, 'Thiếu thông tin liên hệ', 'Vui lòng nhập số điện thoại hoặc email đúng.');
    }

    try {
      if (!env.MAIL_TO) throw new Error('MAIL_TO chưa cài');
      await env.EMAIL.send({ to: env.MAIL_TO, from: FROM, ...buildMail(form) });
    } catch (error) {
      // Không ghi thông tin khách vào log.
      console.error('form-mail: gửi lỗi', error?.code ?? '', error?.message ?? '');
      return page(502, 'Chưa gửi được', 'Hệ thống gửi thư đang lỗi, thông tin của bạn chưa tới Novixa.');
    }
    return Response.redirect(next, 303);
  },
};
