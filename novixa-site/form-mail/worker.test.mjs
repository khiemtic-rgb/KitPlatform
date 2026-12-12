import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { buildMail, safeNext } from './worker.mjs';

const NEXT = 'https://novixa.vn/vi/mo-nha-thuoc/?sent=1#dang-ky';
const good = { _subject: 'Đăng ký', _next: NEXT, _honey: '', name: 'Nguyễn An', phone: '0900 000 000', consent: 'yes' };

async function post(fields, { origin = 'https://novixa.vn', env = {} } = {}) {
  const sent = [];
  const res = await worker.fetch(
    new Request('https://form.novixa.vn/', { method: 'POST', headers: { origin }, body: new URLSearchParams(fields) }),
    { MAIL_TO: 'hop-thu@example.com', EMAIL: { send: async (m) => sent.push(m) }, ...env },
  );
  return { res, sent };
}

test('gửi đúng: có mail và quay về trang cũ', async () => {
  const { res, sent } = await post(good);
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('location'), NEXT);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, 'hop-thu@example.com');
  assert.equal(sent[0].subject, 'Đăng ký | Nguyễn An | 0900 000 000');
  assert.match(sent[0].text, /Số điện thoại: 0900 000 000/);
  assert.doesNotMatch(sent[0].text, /_next|_honey/);
});

test('form chỉ có email vẫn gửi, trả lời thẳng được cho khách', async () => {
  const { sent } = await post({ email: 'khach@example.com' });
  assert.equal(sent[0].replyTo, 'khach@example.com');
});

test('mail lỗi thì báo khách, không báo đã gửi', async () => {
  for (const env of [{ EMAIL: { send: async () => { throw new Error('x'); } } }, { MAIL_TO: undefined }]) {
    const { res } = await post(good, { env });
    assert.equal(res.status, 502);
    assert.match(await res.text(), /0984\.660\.399/);
  }
});

test('chặn spam, nguồn lạ, gửi dồn dập, thiếu liên hệ', async () => {
  const honey = await post({ ...good, _honey: 'bot' });
  assert.equal(honey.res.status, 303);
  assert.equal(honey.sent.length, 0);
  for (const [status, run] of [
    [403, post(good, { origin: 'https://evil.example' })],
    [429, post(good, { env: { LIMIT: { limit: async () => ({ success: false }) } } })],
    [400, post({ name: 'A', phone: '123' })],
    [413, post({ ...good, message: 'a'.repeat(40000) })],
  ]) {
    const { res, sent } = await run;
    assert.equal(res.status, status);
    assert.equal(sent.length, 0);
  }
});

test('không cho chuyển sang trang lạ, không cho chèn mã vào mail', () => {
  assert.ok(safeNext('https://novixa.vn.evil.example/').startsWith('https://novixa.vn/'));
  assert.ok(safeNext('javascript:alert(1)').startsWith('https://novixa.vn/'));
  const form = new FormData();
  form.set('name', '<img src=x>\r\nBcc: a@b.c');
  const mail = buildMail(form);
  assert.doesNotMatch(mail.html, /<img/);
  assert.doesNotMatch(mail.subject, /[\r\n]/);
});
