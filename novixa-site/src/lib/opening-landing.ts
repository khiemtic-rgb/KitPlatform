/** Trang Sắp mở nhà thuốc. Câu nào dẫn luật phải có nguồn trong `sources`. Không ghi số tiền tự ước lượng. */

export const openingLanding = {
  meta: {
    title: 'Mở nhà thuốc cần gì: giấy tờ, GPP, phần mềm',
    description:
      'Các bước mở nhà thuốc, quầy thuốc: bằng cấp người đứng tên, giấy phép, chuẩn GPP, khoản tiền cần tính và phần mềm bắt buộc từ 2026.',
  },
  hero: {
    title: 'Sắp mở nhà thuốc? Chuẩn bị theo đúng thứ tự',
    lead: 'Người đứng tên, giấy tờ, mặt bằng đạt GPP, hàng đầu kỳ và phần mềm. Làm sai thứ tự thì dễ phải sửa mặt bằng hoặc nộp lại hồ sơ.',
    primary: 'Nhận tư vấn trước ngày mở',
    secondary: 'Xem danh sách việc cần làm',
  },
  types: {
    title: 'Nhà thuốc hay quầy thuốc?',
    lead: 'Chọn loại hình trước, vì người đứng tên chuyên môn phải đúng bằng cấp.',
    head: ['', 'Nhà thuốc', 'Quầy thuốc'],
    rows: [
      ['Bằng của người chịu trách nhiệm chuyên môn', 'Đại học ngành dược', 'Đại học, cao đẳng hoặc trung cấp ngành dược'],
      ['Thời gian thực hành tại cơ sở dược phù hợp', '02 năm', '18 tháng'],
      ['Chứng chỉ hành nghề dược', 'Bắt buộc', 'Bắt buộc'],
      ['Diện tích tối thiểu theo GPP', '10 m²', '10 m²'],
    ],
    note: 'Quầy thuốc có giới hạn về địa bàn được mở. Hỏi cơ quan y tế của tỉnh trước khi thuê mặt bằng.',
  },
  steps: {
    title: 'Các bước từ lúc có ý định đến ngày mở cửa',
    items: [
      { title: 'Chốt người chịu trách nhiệm chuyên môn', desc: 'Kiểm tra bằng cấp, thời gian thực hành và chứng chỉ hành nghề dược còn giá trị.' },
      { title: 'Chọn mặt bằng', desc: 'Nơi cố định, cao ráo, tách biệt với hoạt động khác, đủ diện tích để trưng bày, bảo quản và tiếp khách.' },
      { title: 'Đăng ký kinh doanh', desc: 'Đăng ký hộ kinh doanh hoặc doanh nghiệp có ngành bán lẻ thuốc.' },
      { title: 'Lắp đặt theo GPP', desc: 'Tủ quầy, điều kiện bảo quản, thiết bị theo dõi nhiệt độ, quy trình thao tác chuẩn và phần mềm.' },
      { title: 'Nộp hồ sơ và thẩm định', desc: 'Xin Giấy chứng nhận đủ điều kiện kinh doanh dược tại cơ quan y tế của tỉnh. GPP được đánh giá trong bước này.' },
      { title: 'Nhập hàng và mở cửa', desc: 'Nhập lô, hạn dùng và giá vốn đúng ngay từ đầu, rồi mới bắt đầu bán.' },
    ],
  },
  checklist: {
    title: 'Việc cần có trước khi đoàn thẩm định đến',
    groups: [
      {
        title: 'Mặt bằng và bảo quản',
        items: [
          'Khu trưng bày, bảo quản thuốc và khu tiếp xúc với người mua',
          'Nhiệt độ phòng không quá 30°C, độ ẩm không quá 75%',
          'Nhiệt kế, ẩm kế đã hiệu chuẩn',
          'Ít nhất một thiết bị theo dõi nhiệt độ tự ghi',
          'Tủ lạnh nếu bán thuốc cần bảo quản mát hoặc lạnh',
        ],
      },
      {
        title: 'Giấy tờ và quy trình',
        items: [
          'Đăng ký kinh doanh',
          'Chứng chỉ hành nghề dược của người đứng tên',
          'Hồ sơ nhân viên và phân công công việc',
          'Quy trình thao tác chuẩn (SOP) cho mua, bán, bảo quản và xử lý thuốc bị khiếu nại hoặc thu hồi',
        ],
      },
      {
        title: 'Máy tính và phần mềm',
        items: [
          'Thiết bị có kết nối internet',
          'Phần mềm quản lý mua, bán và truy được nguồn gốc thuốc',
          'Liên thông dữ liệu với hệ thống thông tin về dược',
        ],
      },
    ],
  },
  money: {
    title: 'Các khoản tiền cần tính',
    lead: 'Mỗi địa điểm một mức khác nhau, nên chúng tôi không đưa một con số chung. Hãy xin báo giá từng dòng và cộng thêm khoản dự phòng.',
    items: [
      ['Mặt bằng', 'Tiền cọc, tiền thuê những tháng chưa mở bán, sửa chữa'],
      ['Tủ quầy và thiết bị', 'Tủ kính, điều hòa, tủ lạnh, thiết bị tự ghi nhiệt độ, biển hiệu'],
      ['Hàng đầu kỳ', 'Nhập ít mặt hàng trước, rồi bổ sung theo hàng khách hỏi'],
      ['Giấy tờ', 'Phí thẩm định, tập huấn, hiệu chuẩn thiết bị'],
      ['Nhân sự', 'Lương dược sĩ và nhân viên từ trước ngày mở'],
      ['Phần mềm và máy', 'Máy tính, máy quét mã, máy in hóa đơn. Phần mềm Novixa 299.000đ mỗi tháng'],
      ['Dự phòng', 'Tiền vận hành cho những tháng khách chưa đều'],
    ],
  },
  help: {
    title: 'Novixa giúp phần nào?',
    does: {
      title: 'Novixa làm',
      items: [
        'Phần mềm bán hàng, kho theo lô và hạn dùng',
        'Hỗ trợ đưa danh mục và hàng đầu kỳ vào phần mềm',
        'Phần liên thông Dược quốc gia, dùng tài khoản của nhà thuốc',
        'Tập cho người đứng quầy trước ngày mở',
      ],
    },
    not: {
      title: 'Novixa không làm',
      items: ['Cho thuê bằng hoặc giới thiệu người đứng tên hộ', 'Nộp hồ sơ xin phép thay bạn', 'Cam kết hồ sơ được duyệt'],
    },
  },
  form: {
    title: 'Cho chúng tôi biết ngày dự định mở',
    lead: 'Chúng tôi gọi lại trong giờ làm việc, hỏi bạn đang ở bước nào và cho xem phần mềm. Dùng thử 30 ngày không thu phí, sau đó từ 299.000đ mỗi tháng, không bắt buộc ký 6 tháng.',
    stage: 'Bạn đang ở bước nào?',
    stages: ['Mới tìm hiểu', 'Đang tìm mặt bằng', 'Đang sửa chữa, lắp đặt', 'Đang làm hồ sơ', 'Sắp khai trương'],
    when: 'Dự định mở',
    whens: ['Trong 1 tháng', '1–3 tháng nữa', 'Sau 3 tháng', 'Chưa rõ'],
    place: 'Tỉnh, thành phố',
    submit: 'Gửi để được gọi lại',
  },
  sources: {
    title: 'Nguồn quy định',
    note: 'Đối chiếu ngày 12/12/2026. Hãy hỏi lại cơ quan y tế của tỉnh trước khi nộp hồ sơ.',
    items: [
      { label: 'Luật Dược 105/2016/QH13, Điều 13 và Điều 18 (đã được Luật 44/2024/QH15 sửa đổi)', href: '/vi/tai-lieu/van-ban-phap-luat/luat-duoc-105-2016/' },
      { label: 'Nghị định 163/2025/NĐ-CP hướng dẫn Luật Dược', href: '/vi/tai-lieu/van-ban-phap-luat/nghi-dinh-163-2025/' },
      { label: 'Thông tư 02/2018/TT-BYT về GPP', href: '/vi/tai-lieu/van-ban-phap-luat/thong-tu-02-2018-gpp/' },
      { label: 'Thông tư 11/2025/TT-BYT sửa đổi GPP', href: '/vi/tai-lieu/van-ban-phap-luat/thong-tu-11-2025-gpp/' },
    ],
  },
} as const;
