# Online Classroom

**Báo cáo đồ án cuối kỳ môn Lập trình Web**

Sinh viên thực hiện: **Phạm Đình Bảo**

Mã số sinh viên: **1822040642**

Hình thức thực hiện: **Cá nhân**

Công nghệ: **MongoDB, Express, React và Node.js (MERN)**

## 1. Giới thiệu đề tài

Online Classroom là hệ thống lớp học trực tuyến hỗ trợ tổ chức khóa học, học liệu, bài tập và kết quả học tập trong cùng một ứng dụng. Sinh viên có thể tìm khóa học đang mở, ghi danh, đọc bài học, theo dõi tiến độ và nộp bài. Giảng viên chuẩn bị nội dung, giao bài và chấm bài; quản trị viên quản lý tài khoản cùng danh mục khóa học.

Đề tài tập trung triển khai một ứng dụng web có phân quyền ở cả giao diện lẫn API. Mật khẩu được băm bằng bcrypt; JWT xác thực các yêu cầu cần đăng nhập. Backend kiểm tra vai trò, quyền sở hữu khóa học và trạng thái ghi danh trước khi cho phép thao tác với dữ liệu. Các nội dung dưới đây mô tả cấu trúc, nghiệp vụ và kết quả kiểm thử của mã nguồn hiện tại.

## 2. Chức năng và phạm vi

Quản trị viên xem danh sách người dùng, phân quyền giảng viên, khóa hoặc mở khóa tài khoản và quản lý danh mục. Giảng viên tạo khóa học, cập nhật trạng thái, bổ sung bài học, giao bài tập, xem danh sách sinh viên đã ghi danh và chấm bài kèm nhận xét. Sinh viên xem các khóa học đang mở, ghi danh, đọc nội dung dạng văn bản, mở video tham khảo hoặc tải tài liệu PDF; tiến độ được cập nhật theo từng bài học.

Khóa học có trạng thái bản nháp, đang mở hoặc đã đóng. Bài tập lưu hạn nộp và điểm tối đa; bài làm có thể gửi dưới dạng văn bản hoặc tệp được hỗ trợ. Sinh viên không thể thay thế bài đã được chấm. Các thao tác quan trọng được kiểm tra ở máy chủ, do đó việc ẩn nút trên giao diện không phải cơ chế phân quyền duy nhất.

## 3. Kiến trúc MERN và tổ chức mã nguồn

Giao diện được xây dựng bằng React, sử dụng functional components, hooks, Context API và React Router. Vite phục vụ quá trình phát triển và đóng gói frontend. Các trang hiển thị dữ liệu từ API, quản lý phiên đăng nhập và điều hướng theo vai trò.

Backend chạy trên Node.js với Express, cung cấp REST API dưới tiền tố `/api`. Route chuyển yêu cầu đến middleware và controller; middleware xác thực JWT, kiểm tra quyền và giới hạn tần suất cho một số endpoint công khai. Mongoose ánh xạ dữ liệu MongoDB thông qua các model. Tệp tải lên được kiểm soát loại và dung lượng trước khi lưu.

Mã nguồn client nằm trong `client/src`; server được tổ chức theo `models`, `controllers`, `routes`, `middleware` và các mô-đun cấu hình, seed, upload. Cách phân lớp này tách phần trình bày khỏi nghiệp vụ và truy cập dữ liệu, đồng thời giúp các luồng kiểm thử gọi API mà không phụ thuộc trực tiếp vào giao diện.

## 4. Thiết kế cơ sở dữ liệu

Các model dùng timestamps. Thông tin xác thực không được trả về trong dữ liệu người dùng; mật khẩu được loại khỏi đối tượng JSON. Quan hệ giữa khóa học, người dạy, danh mục, sinh viên ghi danh và bài làm được biểu diễn bằng tham chiếu giữa các collection.

| Collection | Trường và quan hệ chính | Vai trò trong nghiệp vụ |
| --- | --- | --- |
| Users | `name`, `email`, `password`, `role`, `isBlocked` | Danh tính, xác thực và phân quyền |
| Categories | `name`, `description` | Phân loại khóa học; tên là duy nhất |
| Courses | `title`, `description`, `category`, `teacher`, `level`, `status` | Thông tin khóa học và trạng thái ghi danh |
| Enrollments | `course`, `student`, `completedLessons` | Quan hệ ghi danh và tiến độ học tập |
| Assignments | `course`, `title`, `description`, `dueDate`, `maxScore` | Đề bài, hạn nộp và điểm tối đa |
| Lessons | `course`, `title`, `type`, `content`, `videoUrl`, `file` | Bài đọc, video hoặc tài liệu PDF |
| Submissions | `assignment`, `student`, `text`, `file`, `grade`, `feedback` | Bài làm, điểm và nhận xét |

Enrollment có unique index trên cặp `course`–`student`, ngăn một sinh viên ghi danh trùng vào cùng khóa học. Submission có unique index trên cặp `assignment`–`student`, phù hợp với quy tắc một bài nộp hiện hành cho mỗi sinh viên và bài tập. Thông tin tệp gồm tên gốc, MIME type và kích thước; nội dung tệp được bảo vệ khỏi các truy vấn thông thường.

## 5. Tài liệu API

API nhận và trả dữ liệu nghiệp vụ ở dạng JSON. Các endpoint nhận tệp sử dụng middleware upload riêng. Đăng ký và đăng nhập là endpoint công khai; những endpoint còn lại yêu cầu JWT và được kiểm tra quyền ở backend. Các vai trò trong mã nguồn là `admin`, `teacher` và `student`.

| Phương thức và đường dẫn | Quyền truy cập | Chức năng chính |
| --- | --- | --- |
| `GET /api/health` | Công khai | Kiểm tra trạng thái API |
| `POST /api/auth/register` | Công khai | Tạo tài khoản sinh viên |
| `POST /api/auth/login` | Công khai | Đăng nhập và nhận JWT |
| `GET /api/auth/me` | Đã đăng nhập | Lấy thông tin tài khoản hiện tại |
| `GET /api/users` | Quản trị viên | Xem danh sách người dùng |
| `PATCH /api/users/:id` | Quản trị viên | Cập nhật vai trò hoặc trạng thái tài khoản |
| `GET /api/categories` | Đã đăng nhập | Xem danh mục khóa học |
| `POST/PATCH/DELETE /api/categories...` | Quản trị viên | Quản lý danh mục |
| `GET /api/courses`, `GET /api/courses/:id` | Đã đăng nhập | Xem danh sách và chi tiết khóa học |
| `POST/PATCH/DELETE /api/courses...` | Giảng viên hoặc quản trị viên | Tạo, cập nhật và xóa khóa học |
| `POST /api/courses/:id/enroll` | Sinh viên | Ghi danh vào khóa học |
| `PATCH /api/courses/:id/progress` | Sinh viên | Cập nhật tiến độ bài học |
| `GET /api/enrollments/me` | Sinh viên | Xem các khóa học đã ghi danh |
| `POST /api/courses/:courseId/lessons` | Giảng viên hoặc quản trị viên | Tạo bài học và thêm học liệu |
| `PATCH /api/lessons/:id`, `DELETE /api/lessons/:id` | Giảng viên hoặc quản trị viên | Cập nhật hoặc xóa bài học |
| `POST /api/courses/:courseId/assignments` | Giảng viên hoặc quản trị viên | Tạo bài tập |
| `PATCH /api/assignments/:id`, `DELETE /api/assignments/:id` | Giảng viên hoặc quản trị viên | Cập nhật hoặc xóa bài tập |
| `POST /api/assignments/:id/submissions` | Sinh viên | Nộp bài và tệp đính kèm |
| `PATCH /api/submissions/:id/grade` | Giảng viên hoặc quản trị viên | Lưu điểm và nhận xét |

Các endpoint xem bài tập và tải tệp còn kiểm tra quan hệ giữa người dùng với bài tập hoặc khóa học. Tài khoản bị khóa cũng được kiểm tra ở backend, kể cả khi yêu cầu gửi kèm JWT còn hiệu lực.

## 6. Giao diện và quy trình sử dụng

Các hình dưới đây minh họa những khu vực chính của ứng dụng: trang tổng quan sinh viên, danh mục khóa học, trang nội dung khóa học, trang tổng quan giảng viên và chức năng quản trị người dùng. Hình ảnh giúp nhận diện luồng sử dụng; kết quả về nghiệp vụ và phân quyền được đánh giá riêng bằng kiểm thử API.

![Hình 1. Trang tổng quan sinh viên](../screenshots/student-dashboard.png)

![Hình 2. Danh mục khóa học](../screenshots/course-catalog.png)

![Hình 3. Nội dung khóa học](../screenshots/course-detail.png)

![Hình 4. Trang tổng quan giảng viên](../screenshots/teacher-dashboard.png)

![Hình 5. Quản trị người dùng](../screenshots/admin-users.png)

Sinh viên bắt đầu ở danh mục, mở trang chi tiết để xem khóa học rồi ghi danh và theo dõi bài học. Giảng viên quản lý khóa học, thêm học liệu và bài tập, sau đó xem bài làm để chấm điểm. Quản trị viên sử dụng các trang riêng để quản lý người dùng và danh mục. Hình minh họa không được dùng làm căn cứ khẳng định một phiên demo hiện tại đã được nghiệm thu.

## 7. Cài đặt và khởi chạy

Yêu cầu Node.js 22 trở lên và npm. Từ thư mục gốc của repository, cài các dependency theo lockfile:

```bash
npm ci
npm --prefix server ci
npm --prefix client ci
```

Để chạy giao diện cùng MongoDB demo cục bộ:

```bash
npm run dev:demo
```

Lần đầu, `mongodb-memory-server` cần Internet để tải MongoDB binary. Dữ liệu demo được lưu trong `server/.data`. Nếu thư mục dữ liệu đang được một tiến trình MongoDB khác sử dụng, cần dừng tiến trình đó trước khi chạy lại hoặc đặt `DEMO_DB_PATH` thành thư mục mới bên trong `server/.data`; ứng dụng không xóa dữ liệu cũ để xử lý lỗi tương thích.

Giao diện phát triển mặc định ở `http://localhost:5173`, API ở `http://localhost:5000/api`. Các tài khoản mẫu dùng mật khẩu `Classroom@123`:

| Vai trò | Email |
| --- | --- |
| Quản trị viên | `admin@classroom.local` |
| Giảng viên | `teacher@classroom.local` |
| Sinh viên | `student@classroom.local` |

Các tài khoản này chỉ phục vụ môi trường cục bộ. Người dùng mới đăng ký được gán vai trò sinh viên; quản trị viên có thể cấp vai trò giảng viên.

Để kết nối MongoDB local hoặc Atlas, sao chép `server/.env.example` thành `server/.env`, cấu hình `MONGODB_URI` và thay `JWT_SECRET` bằng chuỗi ngẫu nhiên tối thiểu 32 ký tự. Có thể nạp dữ liệu mẫu rồi chạy ứng dụng bằng:

```bash
npm run seed
npm run dev
```

Không dùng tài khoản demo, seed hoặc cấu hình phát triển với dữ liệu Production. Sau khi build frontend bằng `npm run build`, `npm start` chạy Express và phục vụ bản build.

## 8. Kiểm thử và kết quả build

Backend được kiểm tra bằng `npm test`; bộ test bao gồm xác thực, phân quyền, quyền sở hữu khóa học, học liệu, ghi danh, bài tập, bài nộp, chấm điểm và tính lặp an toàn của seed. Frontend có bộ test riêng cho ánh xạ ảnh bìa theo môn học. Trong lần kiểm tra ghi nhận cho báo cáo, cả hai bộ test đều đạt và không có test thất bại hoặc bị bỏ qua.

| Hạng mục | Lệnh | Kết quả |
| --- | --- | --- |
| Kiểm thử backend | `npm test` | PASS, 11/11 |
| Kiểm thử frontend | `npm --prefix client test` | PASS, 7/7 |
| Tổng số kiểm thử | Hai lệnh trên | PASS, 18/18; 0 thất bại, 0 bỏ qua |
| Build frontend | `npm run build` | PASS; Vite hoàn tất trong 1,61 giây ở lần chạy ghi nhận |
| JavaScript | Vite build | 237,14 KB; gzip 74,60 KB |
| CSS | Vite build | 20,63 KB; gzip 5,37 KB |
| Kiểm tra dependency | `npm audit` tại root, server và client | Cả ba báo cáo 0 vulnerabilities |

API health check và đăng nhập tài khoản sinh viên đã được kiểm tra trên dịch vụ đang chạy. Lệnh khởi chạy thêm một bản `dev:demo` không hoàn tất do thư mục dữ liệu MongoDB hiện có đang bị tiến trình khác khóa; vì vậy báo cáo không kết luận lần chạy demo mới hoặc nghiệm thu giao diện đã thành công. Các file dữ liệu không bị xóa.

## 9. Kết luận

Online Classroom hiện thực hóa các quy trình cơ bản của một lớp học trực tuyến trên kiến trúc MERN. Mô hình dữ liệu tách người dùng, khóa học, ghi danh, bài học, bài tập và bài nộp; các quan hệ này hỗ trợ theo dõi tiến độ và lưu kết quả chấm. Phân quyền được kiểm tra tại backend, còn React cung cấp giao diện phù hợp với từng vai trò.

Kết quả kiểm thử ghi nhận 18/18 test đạt, build frontend thành công và ba lần kiểm tra dependency không báo lỗ hổng. Phiên chạy demo riêng chưa được xác minh hoàn tất vì dữ liệu đang được một tiến trình khác sử dụng. Trong quá trình triển khai thực tế, cần cấu hình MongoDB và secret riêng, thay thông tin tài khoản mẫu, đồng thời bổ sung sao lưu, giám sát và chính sách lưu trữ tệp phù hợp.
