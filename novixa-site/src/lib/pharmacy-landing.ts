/** Copy & data — chuyên trang Dành cho nhà thuốc (mockup v2) */

export const pharmacyLanding = {
  meta: {
    title: 'Phần mềm quản lý nhà thuốc',
    description:
      'Bán đúng lô, biết hàng nào sắp hết hạn và khách nào sắp mua lại. Novixa dành cho nhà thuốc độc lập và chuỗi nhỏ, có phần liên thông Dược quốc gia.',
  },

  hero: {
    eyebrow: 'Phần mềm quản lý nhà thuốc',
    title: 'Bán đúng lô, biết khách nào sắp mua lại',
    lead:
      'Quầy, kho theo lô và khách hàng nằm trên một phần mềm. Chủ xem được doanh thu, hàng sắp hết hạn và việc cần làm trong ngày mà không phải đứng quầy.',
    primary: 'Đăng ký demo miễn phí',
    primaryHref: '/vi/lien-he/',
    secondary: 'Xem màn hình thật',
    secondaryHref: '#ph-man-hinh',
    trusts: ['Bán theo lô và hạn dùng', 'Dễ dùng, triển khai nhanh', 'Có người hỗ trợ khi triển khai'],
    image: '/images/product/man-hinh-tong-quan.webp',
    imageAlt: 'Màn hình Tổng quan của Novixa với dữ liệu mẫu: doanh thu, tồn thấp, hàng sắp hết hạn',
  },

  work: {
    title: 'Ba việc chủ nhà thuốc nắm được mỗi ngày',
    items: [
      {
        title: 'Hàng nào phải bán trước',
        desc: 'Mỗi lô có hạn dùng riêng. Phần mềm xuất lô gần hết hạn trước và báo hàng sắp hết hạn.',
      },
      {
        title: 'Hàng nào sắp thiếu',
        desc: 'Danh sách tồn thấp giúp lên đơn nhập mà không phải đi soát từng kệ.',
      },
      {
        title: 'Khách nào nên gọi lại',
        desc: 'Lịch sử mua cho biết ai sắp hết thuốc để nhà thuốc hỏi thăm đúng lúc.',
      },
    ],
    ruleTitle: 'Nhà thuốc phải dùng phần mềm và liên thông dữ liệu từ 01/01/2026',
    ruleText:
      'Thông tư 11/2025/TT-BYT yêu cầu cơ sở bán lẻ quản lý mua bán bằng phần mềm và cập nhật dữ liệu với hệ thống thông tin về dược. Novixa có phần liên thông, dùng tài khoản của chính nhà thuốc.',
    ruleLink: 'Đọc quy định và việc cần làm',
    ruleHref: '/vi/tin-tuc/nha-thuoc-phai-dung-phan-mem-va-lien-thong-tu-2026/',
    openingText: 'Nhà thuốc của bạn chưa mở cửa?',
    openingLink: 'Xem các bước chuẩn bị mở nhà thuốc',
    openingHref: '/vi/mo-nha-thuoc/',
  },

  journey: {
    title: 'Từ lần mua đầu đến lần mua lại',
    steps: [
      'Khách mua thuốc tại nhà thuốc',
      'Lưu thông tin & lịch sử mua hàng',
      'Nhắc uống thuốc, theo dõi sức khỏe',
      'Nhắc mua lại đúng thời điểm',
      'Khách đặt thuốc (online hoặc tại quầy)',
      'Khách quay lại nhà thuốc',
    ],
  },

  features: {
    title: 'Novixa giúp nhà thuốc làm được nhiều hơn',
    items: [
      {
        title: 'Khách cần chăm sóc',
        desc: 'Danh sách khách nên gọi hoặc nhắn trong ngày.',
        tone: 'violet',
        preview: 'customers',
      },
      {
        title: 'Nhắc uống & nhắc mua',
        desc: 'Khách nhận nhắc uống thuốc và nhắc mua lại trên ứng dụng.',
        tone: 'blue',
        preview: 'notify',
      },
      {
        title: 'Tích điểm',
        desc: 'Khách tích điểm và đổi quà ngay khi mua tại quầy.',
        tone: 'orange',
        preview: 'loyalty',
      },
      {
        title: 'Hỗ trợ tư vấn tại quầy',
        desc: 'Nhắc câu cần hỏi khách trước khi giao thuốc cần sàng lọc.',
        tone: 'green',
        preview: 'ai',
      },
      {
        title: 'Báo cáo trong ngày',
        desc: 'Doanh thu, tồn kho và hàng sắp hết hạn.',
        tone: 'navy',
        preview: 'chart',
      },
    ],
  },

  why: {
    title: 'Vì sao nhà thuốc chọn Novixa?',
    items: [
      {
        title: 'Làm đúng việc của nhà thuốc',
        desc: 'Bán theo lô và hạn dùng, có danh sách khách cần chăm sóc lại.',
      },
      {
        title: 'Dễ dùng, triển khai nhanh',
        desc: 'Có người hỗ trợ đưa dữ liệu vào và tập cho người đứng quầy.',
      },
      {
        title: 'Bảo mật & an toàn',
        desc: 'Mỗi người một tài khoản, chỉ thấy phần việc được giao.',
      },
      {
        title: 'Liên thông Dược quốc gia',
        desc: 'Dùng tài khoản liên thông của chính nhà thuốc. Bật hay tắt do chủ quyết định.',
      },
    ],
  },

  video: {
    id: 'ph-man-hinh',
    title: 'Tồn kho theo từng sản phẩm, từng lô',
    lead: 'Đây là màn hình thật của phần mềm, dùng dữ liệu mẫu. Trong buổi demo, bạn xem thao tác bán hàng, nhập lô và chăm sóc khách.',
    cta: 'Đặt lịch demo',
    ctaHref: '/vi/lien-he/',
    image: '/images/product/man-hinh-ton-kho.webp',
    imageAlt: 'Màn hình Tồn kho của Novixa với dữ liệu mẫu',
  },

  cta: {
    title: 'Xem Novixa chạy với công việc ở quầy của bạn',
    trusts: ['Demo miễn phí', 'Không phí cài đặt', 'Hỗ trợ triển khai 1:1', 'Đồng hành lâu dài'],
    primary: 'Đăng ký demo miễn phí',
    primaryHref: '/vi/lien-he/',
    secondary: 'Liên hệ tư vấn',
    secondaryHref: '/vi/lien-he/#contact-form',
  },
} as const;
