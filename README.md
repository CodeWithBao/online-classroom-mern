# ClassRoom · Lớp học trực tuyến

ClassRoom là ứng dụng MERN dành cho các lớp học có bài đọc, video, tài liệu PDF và bài tập thực hành. Sinh viên có thể mở lại đề, xem bài đã nộp và đọc nhận xét của giảng viên ngay trong lớp.

![Trang tổng quan của sinh viên với ba khóa học đang theo học](screenshots/03-student-dashboard.png)

[Chạy thử](#chạy-thử) · [Tài khoản mẫu](#tài-khoản-mẫu) · [Giao diện](#giao-diện) · [Báo cáo PDF](docs/ClassRoom_1822040642_DNTU.pdf) · [Bản Word](docs/ClassRoom_1822040642_DNTU.docx)

## Chạy thử

Cài **Node.js 22 trở lên** kèm npm. Lần đầu chạy cần có Internet để tải các thư viện và MongoDB. Chế độ demo tự khởi động MongoDB trên máy và tạo dữ liệu mẫu.

**Windows** — Tải ZIP từ nút **Code** trên GitHub, giải nén rồi nhấp đúp [RUN.bat](RUN.bat). Giữ cửa sổ lệnh mở. Trình duyệt sẽ mở khi giao diện và API sẵn sàng.

**Terminal** — Nếu dùng Git, chạy các lệnh sau. Nếu đã giải nén ZIP, mở terminal tại thư mục chứa `RUN.bat` và bắt đầu từ `npm ci`.

```bash
git clone https://github.com/CodeWithBao/online-classroom-mern.git
cd online-classroom-mern
npm ci
npm --prefix server ci
npm --prefix client ci
npm run dev:demo
```

Mở [ClassRoom](http://localhost:5173) khi thấy `Demo ready`. Có thể kiểm tra [trạng thái API](http://localhost:5000/api/health) nếu trang chưa tải được dữ liệu. Nhấn `Ctrl+C` để dừng.

<details>
<summary>Nếu đổi cách chạy mà không thấy dữ liệu đã nhập</summary>

`RUN.bat` lưu dữ liệu trong `server/.data/classroom-demo`, còn `npm run dev:demo` mặc định dùng `server/.data/mongodb`. Để mở lại dữ liệu của bản Windows trong PowerShell, hãy dừng phiên đang chạy rồi nhập:

```powershell
$env:DEMO_DB_PATH = "classroom-demo"
npm run dev:demo
```

Trên Linux, nếu MongoDB mặc định không khởi động được, chạy `export MONGOMS_VERSION=7.0.24` trước khi chạy demo hoặc kiểm thử. Đây là phiên bản đã dùng để kiểm thử dự án.

</details>

## Tài khoản mẫu

| Vai trò | Email | Thao tác gợi ý |
|---|---|---|
| Sinh viên | `student@classroom.local` | Mở **Việc học của tôi** để xem tiến độ từng lớp. |
| Giảng viên | `teacher@classroom.local` | Mở **Khóa học của tôi**, chọn lớp rồi xem bài nộp. |
| Quản trị viên | `admin@classroom.local` | Mở **Quản lý người dùng** để xem vai trò và trạng thái tài khoản. |

Mật khẩu chung là `Classroom@123`. Chỉ dùng các tài khoản này để thực hành cục bộ. Để thử chấm và xem điểm cùng lúc, đăng nhập giảng viên ở cửa sổ thường và sinh viên ở cửa sổ riêng tư.

## Giao diện

Các ảnh dưới đây ghi lại một buổi thực hành. Tài khoản, tiến độ và bài nộp trong ảnh có thể khác dữ liệu khi vừa khởi tạo bản demo. Nhấn vào từng ảnh để xem ở kích thước gốc.

### Sinh viên tìm lớp và theo dõi tiến độ

Trong **Khám phá khóa học**, nhập `JavaScript`, mở **JavaScript nâng cao** rồi chọn **Ghi danh khóa học**. Sau khi ghi danh, sinh viên có thể đọc bài, mở video, tải PDF và đánh dấu từng bài đã học.

| Tìm theo tên môn | Xem nội dung giới thiệu trước khi ghi danh |
|---|---|
| ![Kết quả tìm kiếm JavaScript](screenshots/05-course-search.png) | ![Thông tin lớp JavaScript nâng cao](screenshots/07-enrollment.png) |

<details>
<summary>Xem thêm · Đăng ký, đăng nhập, danh sách lớp và tiến độ cá nhân</summary>

| Tạo tài khoản sinh viên | Đăng nhập |
|---|---|
| ![Tạo tài khoản](screenshots/02-register.png) | ![Đăng nhập vào lớp học](screenshots/01-login.png) |
| **Khám phá khóa học** | **Việc học của tôi** |
| ![Các khóa học đang mở](screenshots/04-course-catalog.png) | ![Tiến độ của từng lớp](screenshots/11-learning-progress.png) |

</details>

### Giảng viên chuẩn bị học liệu và giao bài

Giảng viên có thể tạo, xem, sửa và xóa lớp mình phụ trách. Khi soạn bài, giảng viên chọn bài đọc, liên kết video hoặc tệp PDF. Mỗi bài tập có đề bài, hạn nộp và thang điểm riêng.

| Thêm tài liệu PDF | Tạo bài tập |
|---|---|
| ![Đính kèm PDF vào bài học](screenshots/19-upload-material.png) | ![Nhập yêu cầu và thời hạn của bài tập](screenshots/20-create-assignment.png) |

<details>
<summary>Xem thêm · Tạo và chỉnh sửa khóa học</summary>

| Trang tổng quan | Khóa học của tôi |
|---|---|
| ![Trang giảng viên](screenshots/15-teacher-dashboard.png) | ![Các lớp giảng viên phụ trách](screenshots/18-manage-courses.png) |
| **Tạo khóa học** | **Chỉnh sửa khóa học** |
| ![Biểu mẫu tạo lớp](screenshots/16-create-course.png) | ![Chỉnh sửa lớp Lập trình Web từ cơ bản](screenshots/17-edit-course.png) |

</details>

### Từ bài nộp đến nhận xét

Trong lớp **Lập trình Web từ cơ bản**, Khang đã đánh dấu 2 trong 7 bài học, tương ứng **29%**. Con số này cho biết tiến độ học. Điểm **6/10** bên dưới là kết quả riêng của bài thiết kế trang *Cà phê Góc Nhỏ*.

| Danh sách sinh viên và tiến độ | Bài nộp bằng văn bản và tệp đính kèm |
|---|---|
| ![Tiến độ của Khang và My](screenshots/21-enrolled-students.png) | ![Giảng viên xem hai bài nộp](screenshots/22-review-submissions.png) |

Khi giảng viên chọn **Lưu điểm và nhận xét**, Khang có thể đọc lại bài làm cùng góp ý về đường dẫn sản phẩm, phần minh họa thực đơn và cách kiểm tra bằng bàn phím. Bài đã chấm không thể nộp lại.

| Giảng viên nhập điểm | Sinh viên xem phản hồi |
|---|---|
| ![Chấm bài trên thang điểm 10](screenshots/23-grading.png) | ![Điểm 6 trên 10 và nhận xét cho Khang](screenshots/14-student-grade.png) |

### Quản trị tài khoản và khóa học

Quản trị viên có thể đổi vai trò, khóa hoặc mở khóa tài khoản. Trong ảnh bên phải, tài khoản của Trần Hà My đang bị khóa và vẫn giữ vai trò sinh viên.

| Quản lý người dùng | Tài khoản đang bị khóa |
|---|---|
| ![Danh sách tài khoản và vai trò](screenshots/25-admin-users.png) | ![Nút Mở khóa trên dòng Trần Hà My](screenshots/29-unlock-user.png) |

<details>
<summary>Xem thêm · Trang quản trị, danh mục và duyệt khóa học</summary>

![Trang tổng quan của quản trị viên](screenshots/24-admin-dashboard.png)

| Danh mục khóa học | Duyệt khóa học |
|---|---|
| ![Dữ liệu, Lập trình và Thiết kế](screenshots/26-admin-categories.png) | ![Danh sách lớp theo giảng viên và trạng thái](screenshots/27-admin-courses.png) |

</details>

<details>
<summary>Giao diện sinh viên trên điện thoại</summary>

Trên màn hình hẹp, thanh điều hướng thu gọn và các thẻ môn học xếp thành một cột.

<img src="screenshots/28-mobile-responsive.png" width="300" alt="Trang tổng quan sinh viên trên điện thoại">

</details>

## Cấu trúc và công nghệ

| Thư mục | Nội dung |
|---|---|
| [client/src](client/src) | React, Hooks, Context, Vite và CSS cho giao diện máy tính và điện thoại |
| [server/src/routes](server/src/routes/index.js) | 30 điểm cuối REST trên Node.js và Express, dùng chung tiền tố `/api` |
| [server/src/controllers](server/src/controllers) | Xử lý đăng nhập, ghi danh, học liệu, bài tập và chấm điểm |
| [server/src/models](server/src/models) | Lược đồ Mongoose cho người dùng, danh mục, khóa học, bài học, ghi danh, bài tập và bài nộp |
| [server/test](server/test) và [client/test](client/test) | Kiểm thử tích hợp API và kiểm tra ảnh bìa khóa học |

Máy chủ dùng bcrypt để băm mật khẩu và JWT để xác thực. Khi xử lý yêu cầu, máy chủ kiểm tra trạng thái tài khoản, vai trò và quyền truy cập lớp tương ứng.

## Sử dụng MongoDB riêng

Sau khi cài thư viện, sao chép [server/.env.example](server/.env.example) thành `server/.env`. Đặt `MONGODB_URI` theo địa chỉ MongoDB và tạo `JWT_SECRET` ngẫu nhiên dài ít nhất 32 ký tự. Chạy `npm run dev` để phát triển. Nếu cần dữ liệu mẫu, chỉ chạy `npm run seed` trên cơ sở dữ liệu thực hành trước khi khởi động.

Giữ `.env` và `node_modules` trên máy cá nhân. Các đường dẫn này đã được loại trừ trong [.gitignore](.gitignore).

## Kiểm thử và chạy bản build

```bash
npm test
npm --prefix client test
npm run build
```

Lệnh cuối tạo thư mục `client/dist`. Sau khi cấu hình MongoDB riêng và dừng phiên demo, chạy `npm start` để mở bản build tại [http://localhost:5000](http://localhost:5000).

## Thông tin học phần

**Phát triển ứng dụng web · 037021002**  
Trường Đại học Công nghệ Đồng Nai · Khoa Công nghệ thông tin  
Giảng viên hướng dẫn **Trần Sơn Hải**  
Sinh viên thực hiện **Phạm Đình Bảo** · MSSV **1822040642**

Tài liệu kỹ thuật: [React](https://react.dev/) · [Express](https://expressjs.com/) · [MongoDB](https://www.mongodb.com/) · [Mongoose](https://mongoosejs.com/). Ảnh bìa sách tham khảo từ [Open Library](https://openlibrary.org/) và [Eloquent JavaScript](https://eloquentjavascript.net/).
