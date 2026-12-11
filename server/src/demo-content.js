export const legacyContent = {
  welcome:
    "Chào mừng bạn đến với khóa học! Hãy đọc nội dung, ghi chép những ý chính và hoàn thành bài tập để củng cố kiến thức.\n\nMục tiêu: nắm vững khái niệm nền tảng, thực hành từng bước và vận dụng vào dự án của riêng bạn.",
  practice:
    "Bước 1: xác định mục tiêu.\nBước 2: chia công việc thành các phần nhỏ.\nBước 3: thực hành, kiểm tra kết quả và ghi lại điều đã học.",
  assignment:
    "Tóm tắt những kiến thức đã học và trình bày một ví dụ ứng dụng thực tế. Bạn có thể nộp nội dung trực tiếp hoặc đính kèm tài liệu.",
};

export const demoCourses = [
  {
    title: "Lập trình Web từ cơ bản",
    category: 0,
    level: "Cơ bản",
    enroll: true,
    completed: 2,
    legacyDescription:
      "Xây dựng nền tảng HTML, CSS và JavaScript thông qua các bài học thực hành.",
    description: `Tự tay xây dựng website giới thiệu một quán cà phê, từ trang HTML đầu tiên đến giao diện responsive và biểu mẫu liên hệ.

Bạn sẽ học cách tổ chức HTML có ngữ nghĩa, sử dụng CSS Flexbox/Grid, xử lý tương tác cơ bản và kiểm tra khả năng truy cập. Mỗi bài có ví dụ, nhiệm vụ thực hành và tiêu chí tự đánh giá.

Phù hợp với người mới bắt đầu. Cần máy tính, trình duyệt và trình soạn thảo mã nguồn; chưa yêu cầu kinh nghiệm lập trình. Lộ trình gợi ý: 3 tuần, 3–4 giờ mỗi tuần. Kết thúc khóa học, bạn có một website nhỏ để đưa vào portfolio.`,
    lessons: [
      {
        title: "Chào mừng đến với khóa học",
        type: "text",
        content: `MỤC TIÊU KHÓA HỌC
Xây dựng website “Cà phê Góc Nhỏ” gồm phần giới thiệu, thực đơn, giờ mở cửa và biểu mẫu liên hệ. Đây là tình huống thực hành; bạn có thể thay tên thương hiệu và nội dung bằng ý tưởng của mình.

Lộ trình 3 tuần
Tuần 1: tạo cấu trúc HTML, thêm nội dung và liên kết điều hướng.
Tuần 2: thiết kế bố cục, màu sắc, khoảng cách và phiên bản di động.
Tuần 3: hoàn thiện biểu mẫu, kiểm tra accessibility và nộp dự án.

Chuẩn bị
1. Cài trình soạn thảo mã nguồn và mở DevTools của trình duyệt.
2. Tạo thư mục gồm index.html, styles.css và images.
3. Viết ba câu mô tả khách hàng mục tiêu và nội dung họ cần tìm.

Cách học
Đọc ví dụ, tự gõ lại rồi thay đổi một chi tiết để quan sát kết quả. Không chỉ sao chép nguyên mẫu. Sau mỗi bài, lưu phiên bản đang hoạt động và đánh dấu đã học.

Kết quả cần có
Website đọc được trên điện thoại, điều hướng bằng bàn phím và có nội dung rõ ràng. Không cần backend cho biểu mẫu ở bài tập này; nếu chưa gửi dữ liệu thật, phải ghi rõ đó là bản minh họa.`,
      },
      {
        title: "Thực hành kiến thức nền tảng",
        type: "text",
        content: `BÀI 1 · HTML CÓ NGỮ NGHĨA
HTML mô tả ý nghĩa nội dung. Dùng header cho đầu trang, nav cho điều hướng, main cho nội dung chính và footer cho thông tin cuối trang. Mỗi trang nên có một h1 mô tả chủ đề chính.

Ví dụ
<header>
  <nav aria-label="Điều hướng chính">
    <a href="#thuc-don">Thực đơn</a>
    <a href="#lien-he">Liên hệ</a>
  </nav>
</header>
<main>
  <h1>Cà phê Góc Nhỏ</h1>
  <section id="thuc-don">
    <h2>Thực đơn hôm nay</h2>
    <p>Cà phê sữa · 35.000 đồng</p>
  </section>
</main>

Thực hành
Tạo phần giới thiệu, ba món trong thực đơn và giờ mở cửa. Dùng danh sách cho các món, liên kết cho điều hướng và button cho thao tác. Thêm alt có ý nghĩa cho ảnh cung cấp thông tin; ảnh trang trí dùng alt rỗng.

Tự kiểm tra
• Tiêu đề có đúng thứ bậc h1, h2, h3 không?
• Các liên kết nội bộ có đưa đến đúng khu vực không?
• Khi chỉ đọc nội dung không có CSS, trang còn dễ hiểu không?

Đọc thêm
MDN: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content`,
      },
      {
        title: "CSS: bố cục thực đơn với Flexbox và Grid",
        type: "text",
        content: `BÀI 2 · TỪ NỘI DUNG ĐẾN BỐ CỤC
Box model gồm content, padding, border và margin. Dùng box-sizing: border-box để kích thước phần tử bao gồm padding và border.

Ví dụ CSS
* { box-sizing: border-box; }
.container { width: min(100% - 32px, 1080px); margin: auto; }
.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 24px;
}
.menu-card { padding: 24px; border: 1px solid #ddd; border-radius: 12px; }

Khi nào dùng flexbox?
Dùng Flexbox cho hàng điều hướng hoặc nhóm nút một chiều. Dùng Grid khi cần hàng và cột như danh sách món ăn. Không căn bố cục bằng hàng loạt khoảng trắng hoặc vị trí tuyệt đối.

Thực hành
Thiết kế thẻ món gồm ảnh, tên, mô tả và giá. Chọn hai màu chủ đạo và dùng chung khoảng cách 8, 16, 24, 32 px. Giữ tỉ lệ ảnh ổn định bằng aspect-ratio và object-fit.

Tự kiểm tra
Thử nội dung tên món dài hơn bình thường. Thẻ không được đè lên nhau, giá không bị che và nút vẫn bấm được bằng bàn phím.`,
      },
      {
        title: "Responsive và accessibility cho biểu mẫu liên hệ",
        type: "text",
        content: `BÀI 3 · WEBSITE SỬ DỤNG ĐƯỢC TRÊN NHIỀU THIẾT BỊ
Bắt đầu với màn hình nhỏ, sau đó mở rộng bố cục khi có thêm không gian. Breakpoint nên dựa trên thời điểm nội dung bắt đầu chật, không chỉ tên một dòng điện thoại.

Biểu mẫu có nhãn
<label for="email">Email liên hệ</label>
<input id="email" name="email" type="email" autocomplete="email" required>

Placeholder không thay thế cho label. Thông báo lỗi cần nói rõ vấn đề và cách sửa. Không dùng màu đỏ làm dấu hiệu duy nhất. Không xóa focus outline nếu chưa có trạng thái focus thay thế dễ thấy.

Thực hành
1. Chuyển thực đơn về một cột trên điện thoại.
2. Đặt chiều rộng ảnh tối đa 100% để tránh tràn ngang.
3. Thêm nhãn cho tên, email và nội dung liên hệ.
4. Dùng phím Tab, Shift+Tab, Enter để đi qua các thao tác.
5. Kiểm tra ở 375, 768 và 1280 px; thử phóng to trình duyệt 200%.

Tiêu chí đạt
Không mất nội dung, không có nút bị che, thứ tự focus hợp lý và lỗi email được báo rõ. Biểu mẫu trong dự án tĩnh không được thông báo “đã gửi” nếu thực tế chưa kết nối máy chủ.`,
      },
      {
        title: "Kiểm tra và hoàn thiện website trước khi nộp",
        type: "text",
        content: `BÀI 4 · CHECKLIST NGHIỆM THU
Một giao diện đẹp chưa đủ nếu đường dẫn sai hoặc nội dung khó đọc. Hãy kiểm tra sản phẩm như một người dùng lần đầu truy cập.

Quy trình kiểm tra
1. Mở trang từ đầu, thử tất cả liên kết điều hướng.
2. Thử biểu mẫu với dữ liệu hợp lệ, email sai và các trường bỏ trống.
3. Kiểm tra Console; sửa lỗi liên quan đến mã của mình.
4. Thu nhỏ cửa sổ và thử tên món, mô tả dài.
5. Đọc lại giờ mở cửa, địa chỉ mẫu và chính tả.

Tối ưu ảnh
Chọn ảnh đúng kích thước hiển thị, dùng WebP khi phù hợp và khai báo width/height để tránh nhảy bố cục. Ảnh ngoài vùng nhìn ban đầu có thể dùng loading="lazy"; ảnh quan trọng đầu trang nên tải ngay.

Hồ sơ nộp bài
Gồm source HTML/CSS/JS, hướng dẫn mở trang, ảnh desktop/mobile và ghi chú những phần chưa làm. Nếu dùng ảnh hoặc mã tham khảo, ghi nguồn. Không đưa mật khẩu, token hoặc dữ liệu cá nhân thật vào bài.

Tự đánh giá
Nêu một quyết định thiết kế bạn đã thay đổi sau khi kiểm thử và giải thích lý do.`,
      },
      {
        title: "Video tham khảo: HTML từ đầu đến một trang hoàn chỉnh",
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=kUMe1FH4CHE",
        content: `VIDEO · Learn HTML – Full Tutorial for Beginners
Nguồn: freeCodeCamp.org. Video bằng tiếng Anh, có thể dùng phụ đề nếu khả dụng.

Không cần xem liên tục toàn bộ video. Tập trung vào cấu trúc tài liệu, headings, links, images và forms sau khi đã thực hành các bài đọc.

Nhiệm vụ khi xem
• Ghi lại khác biệt giữa một liên kết và một nút thao tác.
• Tự tạo một section có tiêu đề, ảnh và danh sách.
• Dừng video ở phần biểu mẫu và tự viết lại nhãn cho từng ô nhập.

Sau khi xem
Áp dụng một cải tiến vào website quán cà phê. Viết 3–5 câu giải thích thay đổi và cách bạn kiểm tra nó. Video là tài liệu tham khảo bổ trợ, không thay thế bài thực hành.`,
      },
    ],
    assignments: [
      {
        title: "Bài tập thực hành đầu tiên",
        days: 14,
        maxScore: 10,
        description: `THỰC HÀNH · Trang giới thiệu quán cà phê

Tạo một trang HTML có tên quán, đoạn giới thiệu, thực đơn ít nhất ba món, giờ mở cửa và liên kết đến phần liên hệ. Dùng các thẻ có ngữ nghĩa và thứ bậc tiêu đề hợp lý.

Cách nộp
Dán đường dẫn repository hoặc bản demo vào ô nội dung bài làm, kèm giải thích 150–250 từ về cấu trúc HTML. Có thể đính kèm PDF, TXT UTF-8 hoặc DOCX ghi mô tả và ảnh màn hình; tối đa 10 MiB. Không nộp ZIP hoặc tệp HTML vào ô đính kèm.

Thang điểm 10
• Đủ nội dung và liên kết hoạt động: 3 điểm.
• HTML có ngữ nghĩa, tiêu đề đúng thứ bậc: 3 điểm.
• Ảnh có alt và biểu mẫu có label: 2 điểm.
• Giải thích rõ, có nguồn tài nguyên tham khảo: 2 điểm.

Trước khi nộp, thử tất cả liên kết và kiểm tra trang bằng bàn phím.`,
      },
      {
        title: "Dự án: website Cà phê Góc Nhỏ responsive",
        days: 30,
        maxScore: 100,
        description: `DỰ ÁN CUỐI KHÓA · Website cho một quán cà phê

Hoàn thiện trang giới thiệu, thực đơn, thông tin liên hệ và biểu mẫu. Nội dung tình huống là minh họa; không dùng thông tin cá nhân thật. Website cần hoạt động ở 375, 768 và 1280 px.

Sản phẩm nộp
1. Link source và link demo nếu có, ghi rõ cách chạy.
2. Hai ảnh chụp desktop/mobile và checklist kiểm thử.
3. Giải thích một vấn đề đã phát hiện và cách sửa.
Nếu biểu mẫu chưa có backend, ghi rõ chức năng mới dừng ở mức kiểm tra dữ liệu.

Thang điểm 100
Nội dung và HTML: 25; CSS và responsive: 30; accessibility: 20; kiểm thử và xử lý lỗi: 15; trình bày cùng nguồn tham khảo: 10.

Nộp liên kết trong ô bài làm. Báo cáo đính kèm chỉ nhận PDF, TXT UTF-8 hoặc DOCX, tối đa 10 MiB. Không để thông báo thành công giả cho thao tác chưa triển khai.`,
      },
    ],
  },
  {
    title: "Thiết kế giao diện người dùng",
    category: 1,
    level: "Cơ bản",
    enroll: true,
    completed: 1,
    legacyDescription:
      "Khám phá bố cục, màu sắc và nguyên tắc thiết kế giao diện dễ sử dụng.",
    description: `Thiết kế trải nghiệm đặt lịch học cho một trung tâm ngoại ngữ, từ tìm hiểu nhu cầu người dùng đến prototype có thể thao tác.

Khóa học tập trung vào user flow, wireframe, phân cấp thị giác, hệ thống màu/chữ/khoảng cách và các trạng thái loading, empty, error, success. Bạn sẽ thực hành với Figma hoặc công cụ tương đương.

Phù hợp với người mới học UI/UX và lập trình viên muốn cải thiện giao diện. Lộ trình gợi ý: 3 tuần, 2–3 giờ mỗi tuần. Sản phẩm cuối gồm bộ màn hình mobile/desktop, prototype và ghi chép kiểm thử usability.`,
    lessons: [
      {
        title: "Chào mừng đến với khóa học",
        type: "text",
        content: `BỐI CẢNH THỰC HÀNH
Một trung tâm ngoại ngữ cần giúp học viên tìm lớp phù hợp và đặt lịch học thử. Người dùng cần biết trình độ, thời gian, học phí dự kiến và cách xác nhận lịch.

Phân biệt ui và ux
UI là cách thông tin và thao tác xuất hiện trên màn hình. UX bao gồm toàn bộ quá trình người dùng đạt mục tiêu: hiểu dịch vụ, lựa chọn, đặt lịch và nhận xác nhận. Một giao diện đẹp vẫn có thể khó dùng nếu thiếu thông tin hoặc luồng thao tác dài.

Đầu ra khóa học
• Sơ đồ luồng tìm lớp → xem chi tiết → chọn lịch → xác nhận.
• Wireframe cho bốn màn hình chính.
• Bộ màu, typography, khoảng cách và trạng thái component.
• Prototype và ghi chép một vòng kiểm thử.

Chuẩn bị
Dùng Figma hoặc công cụ tương đương. Trước khi vẽ giao diện, viết mục tiêu người dùng trong một câu và nêu ba thông tin họ cần trước khi đặt lịch. Các giả định ban đầu phải được ghi rõ, không trình bày như kết quả khảo sát thật.`,
      },
      {
        title: "Thực hành kiến thức nền tảng",
        type: "text",
        content: `BÀI 1 · XÁC ĐỊNH VẤN ĐỀ VÀ USER FLOW
Tình huống: một học viên đi làm chỉ rảnh buổi tối và chưa biết trình độ tiếng Anh hiện tại. Nhiệm vụ của họ là tìm một lịch học thử phù hợp, không phải đọc mọi thông tin của trung tâm.

Luồng chính
Danh sách lớp → lọc buổi tối → xem yêu cầu đầu vào → chọn lịch học thử → nhập thông tin → kiểm tra lại → xác nhận.

Luồng ngoại lệ
• Bộ lọc không tìm được lớp: cho phép xóa bộ lọc hoặc đổi thời gian.
• Lịch vừa hết chỗ: giải thích rõ và đề xuất lịch khác.
• Email sai: giữ dữ liệu đã nhập và chỉ rõ trường cần sửa.

Thực hành
Vẽ sơ đồ gồm điểm bắt đầu, các màn hình, quyết định và kết quả. Với mỗi bước, ghi thông tin người dùng cần và một lỗi có thể xảy ra. Giảm những bước không phục vụ mục tiêu đặt lịch.

Tiêu chí tự kiểm tra
Người đọc sơ đồ có biết mình đang ở đâu, bước tiếp theo là gì và cách quay lại mà không mất dữ liệu không?`,
      },
      {
        title: "Wireframe và phân cấp thông tin cho màn hình đặt lịch",
        type: "text",
        content: `BÀI 2 · VẼ CẤU TRÚC TRƯỚC KHI TRANG TRÍ
Wireframe giúp kiểm tra bố cục và nội dung khi chưa bị phân tán bởi màu sắc hoặc hình minh họa. Bắt đầu bằng các khối đơn giản và nội dung có ý nghĩa thay vì chỉ dùng lorem ipsum.

Màn hình chi tiết lớp cần có
Tên lớp; trình độ; kết quả học tập; lịch học; thông tin học phí; điều kiện học thử; nút “Chọn lịch học thử”. Thông tin quan trọng phải nằm gần quyết định của người dùng.

Thực hành
1. Vẽ phiên bản mobile trước với chiều rộng khoảng 375 px.
2. Dùng một hành động chính nổi bật ở mỗi bước.
3. Nhóm các thông tin liên quan và đặt nhãn rõ ràng.
4. Tạo phiên bản desktop, không chỉ kéo rộng màn hình mobile.

Lỗi thường gặp
Quá nhiều nút cùng mức độ nổi bật; tiêu đề không mô tả nội dung; bộ lọc chiếm hết vùng nhìn; thông tin học phí chỉ xuất hiện sau khi nhập dữ liệu.

Tự kiểm tra
Nhờ một người đọc wireframe trong 30 giây và kể lại cách đặt lịch. Ghi những chỗ họ do dự để chỉnh cấu trúc.`,
      },
      {
        title: "Design system nhỏ: màu sắc, typography và trạng thái",
        type: "text",
        content: `BÀI 3 · TẠO SỰ NHẤT QUÁN
Một design system nhỏ không cần hàng trăm component. Với luồng đặt lịch, hãy bắt đầu bằng màu nền, màu chữ, màu hành động; hai đến ba cấp tiêu đề; khoảng cách 8, 16, 24, 32 px; button, input, card và thông báo.

Nguyên tắc
• Văn bản thường cần tương phản đủ rõ với nền; mục tiêu phổ biến là tỷ lệ tối thiểu 4,5:1.
• Không chỉ dùng màu để báo lỗi hoặc trạng thái đã chọn.
• Nhãn ô nhập phải luôn tồn tại; placeholder chỉ là ví dụ.
• Nút disabled không được trông giống nút đang hoạt động.

Bốn trạng thái phải thiết kế
Loading: cho biết hệ thống đang xử lý.
Empty: giải thích vì sao chưa có dữ liệu và gợi ý bước tiếp theo.
Error: chỉ ra vấn đề và cách thử lại.
Success: xác nhận kết quả thực sự đã hoàn tất.

Thực hành
Tạo một trang components trong Figma. Thiết kế input ở trạng thái thường, focus, lỗi và disabled. Áp dụng cùng các thành phần đó cho toàn bộ màn hình, không sao chép rồi chỉnh khác nhau ở từng nơi.`,
      },
      {
        title: "Usability testing: quan sát thay vì hướng dẫn người thử",
        type: "text",
        content: `BÀI 4 · KIỂM THỬ PROTOTYPE
Nhiệm vụ mẫu: “Bạn muốn học thử một lớp buổi tối trong tuần tới. Hãy chọn lịch phù hợp và kiểm tra thông tin trước khi xác nhận.” Không nói trước người thử phải bấm vào nút nào.

Quy trình
1. Xin phép người thử trước khi ghi chú hoặc ghi hình.
2. Nêu bối cảnh và nhiệm vụ, không giải thích giao diện thay cho họ.
3. Quan sát điểm do dự, nhầm lẫn và cách họ tự khắc phục.
4. Hỏi điều gì họ mong đợi sau mỗi thao tác khó hiểu.
5. Tổng hợp vấn đề, mức ảnh hưởng và đề xuất thay đổi.

Mẫu ghi chép
Tác vụ | Quan sát | Ảnh hưởng | Đề xuất | Đã kiểm tra lại?
Ví dụ: chọn lịch | không thấy buổi tối | không hoàn thành tác vụ | đưa bộ lọc thời gian lên gần danh sách | chưa.

Lưu ý
Một vài người thử chỉ cung cấp tín hiệu định tính, không đại diện cho toàn bộ người dùng. Nếu chưa có người tham gia, ghi “chưa kiểm thử với người dùng”, không tự tạo phản hồi hoặc tỷ lệ thành công.

Đầu ra
Nêu ít nhất ba vấn đề và cập nhật prototype để giải quyết vấn đề ưu tiên cao nhất.`,
      },
      {
        title: "Video tham khảo: bắt đầu thiết kế giao diện với Figma",
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=FTFaQWZBqQ8",
        content: `VIDEO · Figma UI Design Tutorial: Get Started in Just 24 Minutes!
Nguồn: AJ&Smart. Video bằng tiếng Anh.

Tập trung vào thao tác tạo frame, sắp xếp thành phần và thiết kế màn hình cơ bản. Các tên nút hoặc vị trí menu có thể thay đổi theo phiên bản Figma.

Nhiệm vụ
• Tạo frame mobile và một thẻ thông tin lớp học.
• Đặt tên layer theo chức năng thay vì để tên mặc định.
• Dùng lại cùng một kiểu chữ và màu cho các thành phần cùng cấp.

Sau khi xem
Áp dụng cách tổ chức thành phần vào màn hình chọn lịch của bạn. Video hỗ trợ thao tác công cụ; quyết định về nội dung và trải nghiệm vẫn phải dựa trên user flow đã xây dựng.`,
      },
    ],
    assignments: [
      {
        title: "Bài tập thực hành đầu tiên",
        days: 14,
        maxScore: 10,
        description: `THỰC HÀNH · User flow và wireframe đặt lịch học thử

Thiết kế luồng giúp học viên tìm lớp buổi tối, xem thông tin và chọn lịch. Nộp một sơ đồ luồng cùng wireframe cho bốn màn hình: danh sách, chi tiết, chọn lịch và xác nhận.

Bổ sung
Thể hiện ít nhất hai tình huống ngoại lệ: không tìm thấy lớp và lịch đã hết chỗ. Giải thích cách người dùng quay lại mà không mất thông tin.

Cách nộp
Gửi link Figma/prototype có quyền xem trong ô bài làm. Có thể đính kèm PDF hoặc DOCX gồm ảnh wireframe và giải thích 200–300 từ; tệp tối đa 10 MiB.

Thang điểm 10
Mục tiêu và user flow: 3; đủ màn hình và phân cấp thông tin: 3; xử lý ngoại lệ: 2; giải thích quyết định và trình bày: 2.

Các giả định nghiên cứu phải được ghi là giả định; không bịa kết quả phỏng vấn.`,
      },
      {
        title: "Dự án: prototype đặt lịch học thử",
        days: 30,
        maxScore: 100,
        description: `DỰ ÁN CUỐI KHÓA · Từ wireframe đến prototype

Hoàn thiện luồng đặt lịch trên mobile và desktop. Áp dụng một bộ màu, typography, spacing và component nhất quán. Có trạng thái loading, không có lịch phù hợp, lỗi dữ liệu và xác nhận thành công.

Sản phẩm nộp
• Link prototype có thể thao tác và trang components.
• Báo cáo ngắn mô tả đối tượng, mục tiêu và quyết định thiết kế.
• Ghi chép usability test nếu đã thực hiện; nếu chưa, nêu giới hạn và kế hoạch kiểm thử.
• Ba thay đổi ưu tiên sau quá trình tự đánh giá hoặc quan sát người thử.

Thang điểm 100
Luồng và nội dung: 25; phân cấp thị giác: 20; component và trạng thái: 20; responsive và accessibility: 20; đánh giá cùng giải thích giới hạn: 15.

Nộp link trong ô bài làm; báo cáo có thể là PDF hoặc DOCX, tối đa 10 MiB. Kiểm tra quyền chia sẻ trước khi gửi.`,
      },
    ],
  },
  {
    title: "JavaScript nâng cao",
    category: 0,
    level: "Nâng cao",
    enroll: false,
    completed: 0,
    legacyDescription:
      "Làm chủ bất đồng bộ, module và các kỹ thuật JavaScript hiện đại.",
    description: `Xây dựng một trình quản lý công việc nhỏ bằng JavaScript thuần, tập trung vào tổ chức trạng thái, bất đồng bộ và xử lý lỗi thay vì chỉ ghi nhớ cú pháp.

Bạn sẽ ôn scope/closure, thực hành các phép biến đổi mảng, tách module và xây dựng luồng tải dữ liệu có loading, empty, error cùng khả năng thử lại. Bài tập cuối yêu cầu kiểm tra dữ liệu đầu vào và tránh chèn nội dung không tin cậy vào DOM.

Cần biết biến, hàm, điều kiện, vòng lặp và HTML/CSS cơ bản. Lộ trình gợi ý: 4 tuần, 3–4 giờ mỗi tuần. Sản phẩm cuối là ứng dụng quản lý công việc có thể giải thích và kiểm thử.`,
    lessons: [
      {
        title: "Chào mừng đến với khóa học",
        type: "text",
        content: `DỰ ÁN XUYÊN SUỐT
Xây dựng trình quản lý công việc cho một nhóm học tập: thêm việc, lọc theo trạng thái, xem tiến độ và tải danh sách từ nguồn dữ liệu. Dữ liệu thực hành phải được ghi rõ là dữ liệu cục bộ hoặc dữ liệu từ API.

Kiến thức đầu vào
Bạn nên biết function, array, object, điều kiện và DOM cơ bản. Nếu còn gặp khó khăn với HTML/CSS, hãy hoàn thành khóa Web cơ bản trước.

Lộ trình
1. Scope và closure để quản lý trạng thái.
2. Biến đổi dữ liệu bằng map, filter, reduce.
3. Promise, async/await và lỗi mạng.
4. Module, DOM an toàn và kiểm thử các tình huống biên.

Cách thực hành
Viết hàm nhỏ với đầu vào/đầu ra rõ ràng. Thử từng hàm bằng ví dụ bình thường và dữ liệu không hợp lệ. Không nuốt lỗi bằng catch rỗng hoặc trả về thành công khi thao tác thất bại.

Tiêu chí hoàn thành
Bạn giải thích được luồng trạng thái, kiểm soát được các yêu cầu bất đồng bộ và chỉ ra cách ứng dụng xử lý dữ liệu rỗng, lỗi hoặc bị thay đổi nhanh.`,
      },
      {
        title: "Thực hành kiến thức nền tảng",
        type: "text",
        content: `BÀI 1 · SCOPE VÀ CLOSURE
Closure cho phép một hàm truy cập biến trong phạm vi nơi nó được tạo, kể cả khi phạm vi đó đã kết thúc thực thi. Đây là cách hữu ích để đóng gói trạng thái mà không đưa mọi biến lên global.

Ví dụ
function createCounter() {
  let count = 0;
  return {
    increment() { count += 1; return count; },
    getValue() { return count; }
  };
}
const counter = createCounter();
counter.increment(); // 1
counter.getValue(); // 1

Thực hành
Tạo một bộ quản lý công việc trả về addTask, completeTask và getTasks. Không cho bên ngoài sửa trực tiếp mảng nội bộ. Khi thêm việc, trim tiêu đề và từ chối chuỗi rỗng.

Câu hỏi
• Vì sao hai counter tạo từ hai lần gọi hàm không dùng chung count?
• Trả về bản sao mảng đã đủ để bảo vệ object bên trong chưa?
• Khi nào biến vẫn được giữ trong bộ nhớ do closure còn được tham chiếu?

Tự kiểm tra
Tạo hai bộ quản lý và xác nhận thêm việc vào bộ thứ nhất không làm thay đổi bộ thứ hai.`,
      },
      {
        title: "Biến đổi dữ liệu với map, filter và reduce",
        type: "text",
        content: `BÀI 2 · TÁCH XỬ LÝ DỮ LIỆU KHỎI GIAO DIỆN
map biến đổi từng phần tử; filter chọn phần tử thỏa điều kiện; reduce tích lũy thành một kết quả. Các hàm xử lý dữ liệu nên độc lập với DOM để dễ kiểm thử.

Ví dụ
const tasks = [
  { id: 1, title: 'Đọc bài', done: true },
  { id: 2, title: 'Làm bài tập', done: false }
];
const pending = tasks.filter(task => !task.done);
const titles = tasks.map(task => task.title);
const completed = tasks.reduce((sum, task) => sum + Number(task.done), 0);

Thực hành
Viết các hàm lọc theo trạng thái, tìm theo từ khóa không phân biệt hoa/thường và tính số việc hoàn thành. Không sửa mảng đầu vào trong các hàm lọc hoặc thống kê.

Trường hợp biên
Mảng rỗng phải cho kết quả hợp lệ. reduce không có giá trị khởi tạo có thể lỗi với mảng rỗng. Từ khóa chỉ có khoảng trắng nên được xử lý nhất quán.

Tiêu chí đạt
Có ít nhất một kiểm tra mảng rỗng, một kiểm tra không tìm thấy kết quả và một kiểm tra rằng dữ liệu gốc không bị thay đổi.`,
      },
      {
        title: "Async/await, fetch và vòng đời yêu cầu",
        type: "text",
        content: `BÀI 3 · KHÔNG PHẢI MỌI PHẢN HỒI FETCH ĐỀU THÀNH CÔNG
fetch chỉ tự reject với một số lỗi như lỗi mạng hoặc hủy yêu cầu. Phản hồi HTTP 404/500 vẫn cần kiểm tra response.ok.

Ví dụ
async function loadTasks(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('Không tải được danh sách công việc');
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error('Dữ liệu không đúng định dạng');
  return data;
}

Bốn trạng thái
Loading khi yêu cầu đang chạy; empty khi danh sách hợp lệ nhưng rỗng; error khi không tải được hoặc dữ liệu sai; success khi đã nhận được dữ liệu hợp lệ.

Thực hành
Tách hàm tải dữ liệu khỏi hàm render. Hiển thị nút thử lại khi lỗi. Nếu người dùng đổi bộ lọc nhanh, dùng AbortController hoặc cơ chế đánh dấu yêu cầu hiện tại để tránh phản hồi cũ ghi đè kết quả mới.

Tự kiểm tra
Thử API trả mảng rỗng, lỗi HTTP và phản hồi không đúng định dạng. Khi hủy yêu cầu do chuyển màn hình, không hiển thị thông báo lỗi mạng gây hiểu nhầm.`,
      },
      {
        title: "ES modules, DOM an toàn và kiểm thử hồi quy",
        type: "text",
        content: `BÀI 4 · TỔ CHỨC MÃ CÓ THỂ BẢO TRÌ
Tách logic dữ liệu, tải dữ liệu và hiển thị khi chúng có trách nhiệm rõ ràng. Dùng export/import để khai báo phụ thuộc. Không chia file chỉ để làm mỗi file thật ngắn.

DOM an toàn
Với nội dung do người dùng nhập, gán textContent thay vì nối trực tiếp vào innerHTML. Một tiêu đề có ký tự < hoặc > vẫn phải được hiển thị như văn bản, không trở thành mã HTML.

Ví dụ
const title = document.createElement('span');
title.textContent = task.title;

Kế hoạch test
• Tiêu đề rỗng bị từ chối.
• Thêm việc mới không làm mất danh sách cũ.
• Hoàn thành một việc không làm đổi việc khác.
• Bộ lọc trả về đúng dữ liệu và không thay đổi mảng gốc.
• Lỗi tải dữ liệu có thông báo và thao tác thử lại.

Thực hành
Viết kiểm thử cho các hàm dữ liệu thuần trước, sau đó kiểm tra luồng từ nhập tiêu đề đến xem việc trong danh sách. Không đặt token hoặc secret máy chủ trong JavaScript frontend.

Đọc thêm
MDN JavaScript Guide: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide`,
      },
      {
        title: "Video tham khảo: củng cố nền tảng JavaScript",
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
        content: `VIDEO · Learn JavaScript - Full Course for Beginners
Nguồn: freeCodeCamp.org. Video bằng tiếng Anh, phù hợp để ôn lại kiến thức đầu vào.

Đây là tài liệu nền tảng, không thay thế phần async/await và modules của các bài đọc nâng cao. Chọn các phần về functions, arrays và objects theo nhu cầu thay vì xem toàn bộ trong một lần.

Nhiệm vụ
• Viết lại một ví dụ xử lý mảng bằng dữ liệu công việc của bạn.
• Giải thích sự khác nhau giữa giá trị và tham chiếu trong ví dụ đó.
• Liệt kê hai trường hợp biên cần bổ sung vào kiểm thử.

Sau khi xem
Quay lại dự án quản lý công việc và cải thiện một hàm đang khó đọc. Giữ hành vi cũ bằng cách chạy lại các kiểm thử liên quan.`,
      },
    ],
    assignments: [
      {
        title: "Bài tập thực hành đầu tiên",
        days: 14,
        maxScore: 10,
        description: `THỰC HÀNH · Bộ hàm quản lý công việc

Viết các hàm thêm công việc, đánh dấu hoàn thành, lọc theo trạng thái và tìm theo tiêu đề. Mỗi việc có id, title và done. Tiêu đề trống hoặc chỉ chứa khoảng trắng phải bị từ chối.

Yêu cầu
Không dùng biến global cho toàn bộ trạng thái. Các hàm lọc và thống kê không được thay đổi mảng đầu vào. Có kiểm tra mảng rỗng, id không tồn tại và hai bộ quản lý hoạt động độc lập.

Cách nộp
Dán link repository hoặc đoạn mã vào ô nội dung; kèm cách chạy và kết quả kiểm thử thật. Có thể đính kèm TXT UTF-8, PDF hoặc DOCX, tối đa 10 MiB. Không nộp tệp JS/ZIP trực tiếp vào ô đính kèm.

Thang điểm 10
Logic đúng: 4; kiểm soát trạng thái và tính bất biến: 2; validation và trường hợp biên: 2; kiểm thử cùng giải thích: 2.`,
      },
      {
        title: "Dự án: ứng dụng quản lý công việc bất đồng bộ",
        days: 30,
        maxScore: 100,
        description: `DỰ ÁN CUỐI KHÓA · Quản lý công việc bằng JavaScript

Xây dựng giao diện thêm, lọc và hoàn thành công việc. Tổ chức code bằng ES modules và có luồng tải dữ liệu qua fetch với API cục bộ do bạn triển khai hoặc nguồn dữ liệu mà bạn được phép sử dụng. Ghi rõ giới hạn lưu dữ liệu nếu chỉ dùng bộ nhớ hoặc localStorage.

Yêu cầu bắt buộc
Có loading, empty, error và retry; kiểm tra response.ok cùng định dạng dữ liệu; tránh phản hồi cũ ghi đè kết quả mới; render tiêu đề người dùng như văn bản an toàn.

Thang điểm 100
Nghiệp vụ: 30; bất đồng bộ và xử lý lỗi: 25; tổ chức module: 15; validation và DOM an toàn: 15; kiểm thử và hướng dẫn chạy: 15.

Nộp link source/demo và báo cáo ngắn nêu các trường hợp đã test, phần chưa hoàn thành. Báo cáo đính kèm hỗ trợ PDF, TXT UTF-8, DOCX, tối đa 10 MiB. Không công bố API key hoặc secret trong source.`,
      },
    ],
  },
  {
    title: "Nhập môn phân tích dữ liệu",
    category: 2,
    level: "Cơ bản",
    enroll: true,
    completed: 0,
    legacyDescription:
      "Bắt đầu hành trình khám phá dữ liệu và tư duy phân tích.",
    description: `Phân tích doanh thu của một cửa hàng trực tuyến bằng Python và pandas: đặt câu hỏi, làm sạch dữ liệu, tổng hợp chỉ số và trình bày phát hiện bằng biểu đồ.

Bộ dữ liệu nhỏ trong bài học được ghi rõ là dữ liệu thực hành. Bạn sẽ xử lý ngày tháng, giá trị thiếu, đơn hủy, khóa trùng và phân biệt doanh thu với số lượng đơn hàng trước khi đưa ra nhận xét.

Phù hợp với người đã biết Python cơ bản hoặc muốn làm quen phân tích dữ liệu có hướng dẫn. Lộ trình gợi ý: 3 tuần, 3 giờ mỗi tuần. Đầu ra là notebook có thể chạy lại cùng báo cáo ngắn nêu cả kết quả và giới hạn phân tích.`,
    lessons: [
      {
        title: "Chào mừng đến với khóa học",
        type: "text",
        content: `BÀI TOÁN XUYÊN SUỐT
Một cửa hàng muốn biết doanh thu đã thanh toán thay đổi thế nào theo ngày và nhóm sản phẩm nào đóng góp nhiều nhất. Trước khi tính toán, cần thống nhất ý nghĩa chỉ số và phạm vi dữ liệu.

Câu hỏi phân tích
1. Tổng doanh thu các đơn đã thanh toán là bao nhiêu?
2. Ngày nào có doanh thu cao nhất trong mẫu?
3. Nhóm sản phẩm nào đóng góp nhiều nhất?
4. Dữ liệu có đủ để kết luận xu hướng dài hạn không?

Lộ trình
Chuẩn bị môi trường → đọc CSV → kiểm tra chất lượng → làm sạch → tổng hợp → vẽ biểu đồ → giải thích phát hiện và giới hạn.

Chuẩn bị
Dùng Jupyter Notebook hoặc môi trường Python tương đương có pandas và matplotlib. Không đưa dữ liệu khách hàng thật, số điện thoại hoặc thông tin thanh toán vào bài nộp.

Lưu ý về dữ liệu
Mẫu trong khóa học chỉ phục vụ luyện thao tác, không đại diện cho một doanh nghiệp thật. Không gọi một vài dòng dữ liệu là kết quả nghiên cứu thị trường hoặc cơ sở dự báo kinh doanh.`,
      },
      {
        title: "Thực hành kiến thức nền tảng",
        type: "text",
        content: `BÀI 1 · ĐỌC VÀ HIỂU MỘT BẢNG DỮ LIỆU
Tạo file orders.csv bằng mẫu thực hành dưới đây. Mỗi dòng là một đơn hàng chỉ có một nhóm sản phẩm; amount là giá trị toàn đơn, không phải đơn giá.

order_id,date,category,quantity,amount,status
DH001,2026-09-01,Sách,2,240000,paid
DH002,2026-09-01,Văn phòng phẩm,3,90000,paid
DH003,2026-09-02,Sách,1,150000,cancelled
DH004,2026-09-02,Phụ kiện,1,180000,paid
DH005,2026-09-03,Sách,1,120000,paid
DH006,2026-09-03,Văn phòng phẩm,2,60000,paid

Đọc bằng pandas
import pandas as pd
df = pd.read_csv('orders.csv')
print(df.head())
print(df.info())
print(df.isna().sum())

Thực hành
Ghi số dòng, tên cột, kiểu dữ liệu và ý nghĩa của mỗi cột. Kiểm tra order_id có trùng hay thiếu không. Xác nhận amount đang là số trước khi cộng.

Tự kiểm tra
Tổng có 6 đơn, trong đó 5 đơn paid. Chưa loại đơn cancelled thì chưa thể gọi tổng amount là doanh thu đã thanh toán.`,
      },
      {
        title: "Làm sạch dữ liệu: ngày tháng, giá trị thiếu và khóa trùng",
        type: "text",
        content: `BÀI 2 · LÀM SẠCH CÓ GIẢI THÍCH
Không tự động xóa mọi dòng thiếu dữ liệu. Trước hết xác định cột nào bắt buộc, kiểu dữ liệu mong đợi và ảnh hưởng của từng lỗi.

Ví dụ
work = df.copy()
work['date'] = pd.to_datetime(work['date'], errors='coerce')
work['amount'] = pd.to_numeric(work['amount'], errors='coerce')
invalid = work['date'].isna() | work['amount'].isna()
print('Số dòng cần xem lại:', invalid.sum())

Kiểm tra trùng
Nếu nghiệp vụ quy định mỗi order_id là một đơn, kiểm tra duplicated('order_id'). Hai dòng trùng id nhưng khác amount có thể là lỗi hoặc dữ liệu cập nhật; không tùy tiện giữ dòng đầu mà không giải thích.

Thực hành
Tạo một bản sao dữ liệu thực hành, thêm lần lượt một ngày sai định dạng, amount trống và order_id trùng. Ghi cách phát hiện và quyết định xử lý từng trường hợp. Giữ lại bản dữ liệu gốc để có thể kiểm tra lại.

Tự kiểm tra
Báo cáo số dòng trước/sau làm sạch; không thay giá trị thiếu bằng 0 nếu chưa có lý do nghiệp vụ. Ghi rõ dòng nào bị loại và vì sao.`,
      },
      {
        title: "Tổng hợp doanh thu với filter và groupby",
        type: "text",
        content: `BÀI 3 · CHỈ SỐ PHẢI ĐÚNG ĐỊNH NGHĨA
Trong mẫu này, doanh thu đã thanh toán là tổng amount của các dòng có status bằng paid. Vì amount là giá trị toàn đơn, không nhân tiếp với quantity.

Ví dụ
paid = work.loc[work['status'].eq('paid')].copy()
revenue = paid['amount'].sum()
by_category = paid.groupby('category')['amount'].sum().sort_values(ascending=False)
by_day = paid.groupby('date')['amount'].sum()

Đối chiếu với mẫu 6 dòng
Doanh thu paid: 690.000 đồng.
Sách: 360.000 đồng; Phụ kiện: 180.000 đồng; Văn phòng phẩm: 150.000 đồng.
Ngày 01/09: 330.000 đồng; 02/09: 180.000 đồng; 03/09: 180.000 đồng.
Giá trị đơn paid trung bình: 138.000 đồng.

Thực hành
Tính tỷ trọng doanh thu mỗi nhóm và kiểm tra tổng tỷ trọng xấp xỉ 100%. Tự thêm một đơn cancelled và xác nhận doanh thu paid không thay đổi.

Tự kiểm tra
Phân biệt số dòng, số đơn duy nhất, tổng số sản phẩm và doanh thu. Chỉ dùng chúng thay thế nhau khi cấu trúc dữ liệu và định nghĩa cho phép.`,
      },
      {
        title: "Trực quan hóa và kể chuyện dữ liệu có trách nhiệm",
        type: "text",
        content: `BÀI 4 · TỪ BẢNG TỔNG HỢP ĐẾN NHẬN XÉT
Dùng biểu đồ cột để so sánh nhóm sản phẩm; dùng đường để quan sát số liệu theo thời gian khi dữ liệu đủ phù hợp. Với mẫu chỉ có ba ngày, không suy diễn thành xu hướng nhiều tháng.

Ví dụ
import matplotlib.pyplot as plt
ax = by_category.plot.bar(color='#087c70')
ax.set_title('Doanh thu đã thanh toán theo nhóm sản phẩm')
ax.set_xlabel('Nhóm sản phẩm')
ax.set_ylabel('Đồng')
plt.xticks(rotation=0)
plt.tight_layout()
plt.show()

Cấu trúc một nhận xét tốt
Phát hiện → số liệu chứng minh → phạm vi áp dụng → giới hạn hoặc câu hỏi tiếp theo.
Ví dụ: “Trong mẫu sáu đơn, nhóm Sách đóng góp 360.000/690.000 đồng doanh thu paid. Mẫu quá nhỏ để kết luận đây là nhóm bán tốt nhất trong dài hạn.”

Thực hành
Tạo hai biểu đồ, đặt tiêu đề và đơn vị rõ ràng. Viết ba nhận xét có dẫn số, kèm hai giới hạn dữ liệu và một đề xuất dữ liệu cần thu thập thêm.

Đọc thêm
Pandas Getting Started: https://pandas.pydata.org/docs/getting_started/index.html`,
      },
      {
        title: "Video tham khảo: phân tích dữ liệu bằng Python",
        type: "video",
        videoUrl: "https://www.youtube.com/watch?v=r-uOLxNrNk8",
        content: `VIDEO · Data Analysis with Python - Full Course for Beginners
Nguồn: freeCodeCamp.org. Nội dung bao gồm NumPy, pandas, Matplotlib và Seaborn; video bằng tiếng Anh.

Chọn các phần về DataFrame, thao tác dữ liệu và biểu đồ sau khi đã chạy mẫu orders.csv. Không cần sao chép toàn bộ notebook của video.

Nhiệm vụ
• Thử lại một thao tác lọc và groupby với bộ đơn hàng trong bài học.
• Ghi một lỗi kiểu dữ liệu bạn gặp và cách phát hiện.
• So sánh biểu đồ cột với bảng tổng hợp để kiểm tra số liệu.

Sau khi xem
Chạy lại notebook từ đầu đến cuối bằng một kernel sạch. Nếu cần file hoặc thư viện bổ sung, ghi rõ trong hướng dẫn để người khác có thể tái lập kết quả.`,
      },
    ],
    assignments: [
      {
        title: "Bài tập thực hành đầu tiên",
        days: 14,
        maxScore: 10,
        description: `THỰC HÀNH · Phân tích mẫu orders.csv

Dùng mẫu sáu đơn hàng trong bài học. Đọc dữ liệu, xác nhận kiểu cột, loại đơn cancelled khỏi chỉ số doanh thu và tính doanh thu paid theo nhóm sản phẩm, theo ngày cùng giá trị đơn trung bình.

Cần trình bày
• Định nghĩa amount và điều kiện tính doanh thu.
• Cách kiểm tra thiếu/trùng dữ liệu.
• Kết quả đối chiếu: tổng doanh thu paid là 690.000 đồng.
• Một biểu đồ có tiêu đề, đơn vị và nhận xét có giới hạn.

Cách nộp
Gửi link notebook/repository trong ô bài làm hoặc đính kèm báo cáo PDF/DOCX, tối đa 10 MiB. Có thể dùng TXT UTF-8 cho mã và giải thích. Ô đính kèm không nhận CSV, IPYNB hoặc ZIP.

Thang điểm 10
Đọc/kiểm tra dữ liệu: 2; tính đúng chỉ số: 4; biểu đồ dễ đọc: 2; giải thích định nghĩa và giới hạn: 2.`,
      },
      {
        title: "Dự án: báo cáo doanh thu cửa hàng trực tuyến",
        days: 30,
        maxScore: 100,
        description: `DỰ ÁN CUỐI KHÓA · Báo cáo phân tích có thể tái lập

Mở rộng bộ dữ liệu thực hành lên ít nhất 30 đơn và 7 ngày. Nếu tự tạo dữ liệu, ghi rõ là dữ liệu tổng hợp dùng cho học tập; không trình bày là giao dịch kinh doanh thật. Có thể dùng dữ liệu công khai được phép sử dụng và ghi nguồn.

Yêu cầu
Xác định câu hỏi; mô tả dữ liệu; kiểm tra thiếu, trùng và sai kiểu; tính doanh thu paid; tạo ít nhất hai biểu đồ; viết ba phát hiện và nêu giới hạn. Notebook phải chạy lại từ đầu với các bước rõ ràng.

Thang điểm 100
Câu hỏi và định nghĩa chỉ số: 15; chất lượng dữ liệu: 25; tính toán: 25; biểu đồ và giải thích: 20; tái lập kết quả, nguồn và giới hạn: 15.

Nộp link source/notebook cùng báo cáo PDF hoặc DOCX tối đa 10 MiB. Không gửi dữ liệu cá nhân thật; không suy diễn quan hệ nhân quả từ biểu đồ tương quan đơn thuần.`,
      },
    ],
  },
];
