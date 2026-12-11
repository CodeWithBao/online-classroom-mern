# Online Classroom

**Báo cáo đồ án cuối kỳ môn Lập trình Web**

Sinh viên thực hiện: **Phạm Đình Bảo**

Mã số sinh viên: **1822040642**

Hình thức thực hiện: **Cá nhân**

Công nghệ: **MongoDB, Express, React và Node.js (MERN)**

## 1. Giới thiệu đề tài

Online Classroom là hệ thống lớp học trực tuyến giúp tổ chức khóa học, học liệu, bài tập và kết quả học tập trong cùng một ứng dụng. Sinh viên có thể tìm khóa học đang mở, ghi danh, xem bài học, theo dõi tiến độ và nộp bài. Giảng viên quản lý nội dung khóa học, giao bài và chấm bài. Quản trị viên quản lý tài khoản và danh mục khóa học.

Ứng dụng phân quyền ở cả giao diện và API. Mật khẩu được băm bằng bcrypt, còn JWT được dùng để xác thực các yêu cầu cần đăng nhập. Ở phía máy chủ, hệ thống kiểm tra vai trò, quyền sở hữu khóa học và trạng thái ghi danh trước khi cho phép người dùng thao tác với dữ liệu.

## 2. Chức năng và phạm vi

Quản trị viên có thể xem danh sách người dùng, cấp quyền giảng viên, khóa hoặc mở khóa tài khoản và quản lý danh mục khóa học. Giảng viên có thể tạo khóa học, thay đổi trạng thái, thêm bài học và bài tập, xem danh sách sinh viên đã ghi danh, chấm bài và viết nhận xét. Sinh viên có thể xem các khóa học đang mở, ghi danh, đọc bài học, mở video tham khảo, tải tài liệu PDF và theo dõi tiến độ từng bài.

Khóa học có ba trạng thái: bản nháp, đang mở và đã đóng. Bài tập lưu hạn nộp và điểm tối đa. Sinh viên có thể nộp bài bằng văn bản hoặc tệp thuộc định dạng được hỗ trợ, nhưng không thể thay thế bài đã được chấm. Các thao tác quan trọng được kiểm tra ở backend, nên việc ẩn chức năng trên giao diện không phải là lớp bảo vệ duy nhất.

## 3. Kiến trúc MERN và tổ chức mã nguồn

Frontend được xây dựng bằng React với functional components, hooks, Context API và React Router. Vite được dùng để chạy môi trường phát triển và đóng gói giao diện. Các trang lấy dữ liệu từ API, quản lý trạng thái đăng nhập và hiển thị chức năng phù hợp với từng vai trò.

Backend sử dụng Node.js và Express để cung cấp REST API dưới tiền tố `/api`. Route chuyển yêu cầu đến middleware và controller. Middleware xác thực JWT, kiểm tra quyền và giới hạn tần suất ở một số endpoint công khai. Mongoose kết nối các model với MongoDB. Trước khi lưu, tệp tải lên được kiểm tra loại và dung lượng.

Mã nguồn giao diện nằm trong `client/src`. Trong `server`, các thư mục `models`, `controllers`, `routes` và `middleware` lần lượt chứa phần định nghĩa dữ liệu, xử lý nghiệp vụ, định tuyến và kiểm tra yêu cầu. Các mô-đun cấu hình, seed và upload hỗ trợ những tác vụ tương ứng. Cách tổ chức này giúp phân biệt phần giao diện với nghiệp vụ và truy cập dữ liệu; các bài kiểm thử API cũng có thể chạy mà không cần thao tác trực tiếp trên giao diện.

## 4. Thiết kế cơ sở dữ liệu

Các model sử dụng timestamps để lưu thời điểm tạo và cập nhật. Mật khẩu không được đưa vào dữ liệu người dùng trả về dưới dạng JSON. Các collection liên kết với nhau bằng tham chiếu, chẳng hạn khóa học liên kết với giảng viên và danh mục, còn bài làm liên kết với bài tập và sinh viên.

| Collection | Trường và quan hệ chính | Vai trò trong nghiệp vụ |
| --- | --- | --- |
| Users | `name`, `email`, `password`, `role`, `isBlocked` | Danh tính, xác thực và phân quyền |
| Categories | `name`, `description` | Phân loại khóa học; tên là duy nhất |
| Courses | `title`, `description`, `category`, `teacher`, `level`, `status` | Thông tin khóa học và trạng thái ghi danh |
| Enrollments | `course`, `student`, `completedLessons` | Quan hệ ghi danh và tiến độ học tập |
| Assignments | `course`, `title`, `description`, `dueDate`, `maxScore` | Đề bài, hạn nộp và điểm tối đa |
| Lessons | `course`, `title`, `type`, `content`, `videoUrl`, `file` | Bài đọc, video hoặc tài liệu PDF |
| Submissions | `assignment`, `student`, `text`, `file`, `grade`, `feedback` | Bài làm, điểm và nhận xét |

Enrollment có unique index trên cặp `course`–`student`, nhờ đó một sinh viên không thể ghi danh nhiều lần vào cùng một khóa học. Submission có unique index trên cặp `assignment`–`student`, phù hợp với quy tắc mỗi sinh viên có một bài nộp cho mỗi bài tập. Thông tin tệp lưu tên gốc, MIME type và kích thước; nội dung tệp không xuất hiện trong các truy vấn thông thường.

## 5. Tài liệu API

API nhận và trả dữ liệu nghiệp vụ dưới dạng JSON. Các endpoint nhận tệp sử dụng middleware upload riêng. Đăng ký và đăng nhập không yêu cầu xác thực; các endpoint còn lại yêu cầu JWT và kiểm tra quyền ở backend. Hệ thống có ba vai trò: `admin`, `teacher` và `student`.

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

Khi xem bài tập hoặc tải tệp, API còn kiểm tra mối liên hệ giữa người dùng với bài tập hoặc khóa học. Nếu tài khoản bị khóa, backend từ chối yêu cầu kể cả khi JWT gửi lên vẫn còn hiệu lực.

## 6. Giao diện và quy trình sử dụng

Các hình sau minh họa những khu vực chính của ứng dụng: trang tổng quan sinh viên, danh mục khóa học, nội dung khóa học, trang tổng quan giảng viên và chức năng quản trị người dùng.

![Hình 1. Trang tổng quan sinh viên](../screenshots/student-dashboard.png)

![Hình 2. Danh mục khóa học](../screenshots/course-catalog.png)

![Hình 3. Nội dung khóa học](../screenshots/course-detail.png)

![Hình 4. Trang tổng quan giảng viên](../screenshots/teacher-dashboard.png)

![Hình 5. Quản trị người dùng](../screenshots/admin-users.png)

Thông thường, sinh viên chọn khóa học trong danh mục, xem thông tin chi tiết rồi ghi danh để bắt đầu học. Giảng viên quản lý khóa học, thêm bài học và bài tập, sau đó xem bài nộp để chấm điểm. Quản trị viên quản lý tài khoản và danh mục từ các trang tương ứng.

## 7. Cài đặt và khởi chạy

Ứng dụng yêu cầu Node.js phiên bản 22 trở lên và npm. Tại thư mục gốc của repository, cài các gói phụ thuộc theo lockfile:

```bash
npm ci
npm --prefix server ci
npm --prefix client ci
```

Để chạy giao diện cùng MongoDB demo cục bộ, dùng lệnh:

```bash
npm run dev:demo
```

Ở lần chạy đầu tiên, `mongodb-memory-server` cần kết nối Internet để tải MongoDB binary. Dữ liệu demo được lưu trong `server/.data`. Nếu một tiến trình MongoDB khác đang dùng thư mục dữ liệu này, hãy dừng tiến trình đó trước khi chạy lại hoặc đặt `DEMO_DB_PATH` thành một thư mục mới bên trong `server/.data`. Ứng dụng không tự xóa dữ liệu cũ khi gặp vấn đề tương thích.

Mặc định, giao diện phát triển chạy tại `http://localhost:5173` và API tại `http://localhost:5000/api`. Các tài khoản mẫu dưới đây dùng chung mật khẩu `Classroom@123`:

| Vai trò | Email |
| --- | --- |
| Quản trị viên | `admin@classroom.local` |
| Giảng viên | `teacher@classroom.local` |
| Sinh viên | `student@classroom.local` |

Tài khoản mẫu chỉ dành cho môi trường cục bộ. Tài khoản đăng ký mới có vai trò sinh viên; quản trị viên có thể cấp quyền giảng viên.

Để dùng MongoDB local hoặc MongoDB Atlas, sao chép `server/.env.example` thành `server/.env`, sau đó cấu hình `MONGODB_URI` và đặt `JWT_SECRET` là một chuỗi ngẫu nhiên có ít nhất 32 ký tự. Có thể nạp dữ liệu mẫu trước khi chạy ứng dụng:

```bash
npm run seed
npm run dev
```

Không sử dụng tài khoản mẫu, dữ liệu seed hoặc cấu hình phát triển trong môi trường Production. Sau khi chạy `npm run build`, lệnh `npm start` khởi động Express và phục vụ giao diện đã build.

## 8. Kiểm thử và kết quả build

Backend được kiểm tra bằng `npm test`. Các trường hợp kiểm thử bao gồm xác thực, phân quyền, quyền sở hữu khóa học, học liệu, ghi danh, bài tập, bài nộp, chấm điểm và khả năng chạy seed nhiều lần mà không làm mất dữ liệu đã chỉnh sửa. Frontend có bộ test riêng để kiểm tra ánh xạ ảnh bìa theo môn học.

| Hạng mục | Lệnh | Kết quả |
| --- | --- | --- |
| Kiểm thử backend | `npm test` | Đạt, 11/11 |
| Kiểm thử frontend | `npm --prefix client test` | Đạt, 7/7 |
| Tổng số kiểm thử | Hai lệnh trên | Đạt, 18/18; không có kiểm thử thất bại hoặc bị bỏ qua |
| Build frontend | `npm run build` | Thành công; Vite hoàn tất trong 1,61 giây |
| JavaScript | Vite build | 237,14 KB; gzip 74,60 KB |
| CSS | Vite build | 20,63 KB; gzip 5,37 KB |
| Kiểm tra dependency | `npm audit` tại root, server và client | Cả ba lần kiểm tra không phát hiện lỗ hổng |

Ngoài các bộ test, API health check và đăng nhập tài khoản sinh viên cũng được thử trên dịch vụ đang chạy. Các API dành cho quản trị viên, giảng viên và sinh viên được gọi với tài khoản tương ứng. Thư mục MongoDB demo mặc định không thể được dùng để khởi chạy thêm một tiến trình khi đang có tiến trình khác sử dụng. Có thể dùng một thư mục mới bên trong `server/.data` để chạy bản demo riêng; dữ liệu cũ được giữ nguyên.

## 9. Kết luận

Online Classroom cung cấp các chức năng chính của một lớp học trực tuyến, gồm quản lý khóa học, bài học, bài tập, ghi danh, tiến độ học tập và chấm bài. Hệ thống được xây dựng trên MERN, với giao diện React và REST API sử dụng MongoDB để lưu trữ dữ liệu. Phân quyền được kiểm tra ở backend bên cạnh việc hiển thị chức năng theo từng vai trò trên giao diện.

Qua đồ án, em có thêm kinh nghiệm tổ chức một ứng dụng web theo mô hình frontend–backend, thiết kế dữ liệu MongoDB và xây dựng API cho các nghiệp vụ có phân quyền. Quá trình làm việc với đăng nhập, tải tệp, ghi danh và nộp bài cũng giúp em hiểu rõ hơn cách các thành phần của một ứng dụng web phối hợp với nhau.

Trong thời gian tới, hệ thống có thể được phát triển thêm chức năng thông báo về bài tập và kết quả chấm, hỗ trợ lưu trữ tệp trên dịch vụ phù hợp, cũng như bổ sung sao lưu và giám sát để thuận tiện hơn khi triển khai cho nhiều lớp học.
