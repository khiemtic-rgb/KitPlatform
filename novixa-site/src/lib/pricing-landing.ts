/** Copy & data — chuyên trang Giải pháp và Chi phí */

export const pricingLanding = {
  meta: {
    title: 'Bảng giá phần mềm nhà thuốc',
    description:
      'Giá phần mềm nhà thuốc Novixa: Vận hành 299.000đ, Phát triển 598.000đ mỗi cơ sở mỗi tháng. Dùng thử 30 ngày không thu phí, không bắt buộc ký 6 tháng.',
  },

  hero: {
    title: 'Từ 299.000đ mỗi tháng cho một nhà thuốc',
    lead:
      'Giá ghi rõ, tính theo từng cơ sở. Bạn dùng thử 30 ngày không thu phí, thấy hợp rồi mới trả tiền theo tháng.',
    checks: ['Dùng thử 30 ngày không thu phí', 'Trả theo tháng', 'Không bắt buộc ký 6 tháng'],
    primary: 'Đăng ký demo miễn phí',
    primaryHref: '/vi/lien-he/',
    secondary: 'Xem hai gói',
    secondaryHref: '#pr-tiers-title',
    image: '/images/product/man-hinh-tong-quan.webp',
    imageAlt: 'Màn hình Tổng quan của Novixa với dữ liệu mẫu: doanh thu, tồn thấp, hàng sắp hết hạn',
  },

  tiers: {
    title: 'Hai gói, tính theo từng cơ sở',
    items: [
      {
        id: 'van-hanh',
        tone: 'green',
        name: 'Vận hành',
        price: '299.000đ',
        unit: '/ cơ sở / tháng',
        scale: 'Quản lý quầy và kho',
        desc: 'Đủ để bán hàng, quản lý kho và xem số liệu mỗi ngày. Phù hợp cả nhà thuốc mới mở.',
        features: [
          'Bán hàng tại quầy',
          'Kho theo lô và hạn dùng, ưu tiên xuất hàng hết hạn trước',
          'Nhập hàng và công nợ nhà cung cấp',
          'Hồ sơ khách và lịch sử mua',
          'Báo cáo doanh thu, tồn kho, hàng sắp hết hạn',
          'Kết nối Hệ thống Cơ sở dữ liệu về dược',
        ],
        cta: 'Dùng thử 30 ngày',
      },
      {
        id: 'phat-trien',
        tone: 'blue',
        name: 'Phát triển',
        price: '598.000đ',
        unit: '/ cơ sở / tháng',
        scale: 'Vận hành và giữ khách',
        desc: 'Dành cho nhà thuốc muốn khách quay lại đều và đặt hàng qua điện thoại.',
        features: [
          'Tất cả phần có trong gói Vận hành',
          'App khách hàng',
          'Tích điểm cho khách quen',
          'Nhắc mua lại và chăm sóc sau bán',
          'Khách đặt trước, nhận tại quầy',
        ],
        cta: 'Dùng thử 30 ngày',
      },
      {
        id: 'chuoi',
        tone: 'violet',
        name: 'Chuỗi trên 10 cơ sở',
        price: 'Liên hệ',
        unit: '',
        scale: 'Triển khai theo từng đợt',
        desc: 'Trao đổi riêng vì khối lượng chuyển dữ liệu và đào tạo khác nhau. Từ 2 đến 10 cơ sở vẫn tính theo giá niêm yết.',
        features: [
          'Nhiều cơ sở trên một hệ thống',
          'Phân quyền theo vai trò và cơ sở',
          'Lịch triển khai từng cơ sở',
        ],
        cta: 'Trao đổi với Novixa',
      },
    ],
    ctaHref: '/vi/lien-he/#contact-form',
    note: 'Dùng thử 30 ngày tại một cơ sở, không thu phí. Hết 30 ngày bạn quyết định dùng tiếp hay dừng. Trả theo tháng, không bắt buộc ký 6 tháng.',
    limit: 'Novixa hiện chưa có hóa đơn điện tử tích hợp và báo cáo thuế, kế toán chuyên sâu.',
  },

  includes: {
    title: 'Gói nào cũng bao gồm',
    items: [
      { title: 'Cài đặt miễn phí', desc: 'Hỗ trợ thiết lập ban đầu trên hệ thống của bạn.' },
      { title: 'Chuyển dữ liệu', desc: 'Hỗ trợ nhập liệu / chuyển đổi dữ liệu cần thiết.' },
      { title: 'Đào tạo sử dụng', desc: 'Hướng dẫn đội ngũ vận hành nhanh, dễ nắm.' },
      { title: 'Hỗ trợ vận hành', desc: 'Đồng hành khi gặp vướng mắc trong quá trình dùng.' },
      { title: 'Cập nhật miễn phí', desc: 'Nhận cải tiến sản phẩm trong thời gian sử dụng.' },
      { title: 'Bảo mật & an toàn', desc: 'Xác thực, phân quyền và bảo vệ dữ liệu nhà thuốc.' },
      { title: 'Sao lưu dữ liệu', desc: 'Sao lưu định kỳ giúp giảm rủi ro mất dữ liệu.' },
      { title: 'Đa thiết bị', desc: 'Truy cập trên máy tính bảng, laptop và điện thoại.' },
    ],
  },

  roadmap: {
    title: 'Lộ trình nâng cấp theo sự phát triển của nhà thuốc',
    steps: [
      { title: 'Giai đoạn khởi đầu', desc: 'Quản lý bán hàng – kho – tiết kiệm thời gian vận hành.' },
      { title: 'Giai đoạn tăng trưởng', desc: 'Giữ chân khách hàng, nhắc thuốc và chăm sóc tái mua.' },
      { title: 'Giai đoạn phát triển', desc: 'Tối ưu doanh thu, mở rộng chi nhánh bằng dữ liệu.' },
      { title: 'Giai đoạn dẫn đầu', desc: 'Ứng dụng công nghệ toàn diện trên chuỗi nhà thuốc.' },
    ],
  },

  tech: {
    title: 'Nền tảng & công nghệ',
    items: ['Cloud doanh nghiệp', 'Bảo mật tầng ứng dụng', 'API mở rộng', 'Đồng bộ đa thiết bị'],
  },

  cta: {
    title: 'Sẵn sàng phát triển nhà thuốc của bạn?',
    lead: 'Đăng ký xem demo. Nếu phù hợp, bạn dùng thử 30 ngày tại một cơ sở.',
    primary: 'Đăng ký demo miễn phí',
    primaryHref: '/vi/lien-he/',
    secondary: 'Liên hệ tư vấn',
    secondaryHref: '/vi/lien-he/',
    trusts: ['Demo miễn phí', 'Dùng thử 30 ngày', 'Trả theo tháng', 'Giá ghi rõ'],
    image: '/images/audience/pharmacy.png',
    imageAlt: 'Nhà thuốc hiện đại vận hành cùng Novixa',
  },
} as const;
