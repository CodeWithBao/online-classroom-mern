# ClassRoom – Hệ thống lớp học trực tuyến

Đồ án cuối kỳ môn Phát triển ứng dụng web – Lớp 037021002

**Sinh viên:** Phạm Đình Bảo

**MSSV:** 1822040642

## Giới thiệu

ClassRoom là website hỗ trợ học tập và quản lý lớp học trực tuyến. Giảng viên có thể tạo khóa học, đăng tài liệu, giao bài tập và chấm điểm. Sinh viên có thể đăng ký khóa học, xem bài giảng, nộp bài và theo dõi kết quả học tập của mình.

## Chức năng

- **Sinh viên:** Đăng ký khóa học, xem bài học, tải tài liệu, nộp bài tập và xem điểm.
- **Giảng viên:** Quản lý khóa học, đăng tài liệu, tạo bài tập và chấm điểm.
- **Quản trị viên:** Quản lý tài khoản, phân quyền và danh mục khóa học.

## Công nghệ sử dụng

| Thành phần | Công nghệ |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Cơ sở dữ liệu | MongoDB, Mongoose |
| Xác thực | JWT, bcrypt |

## Cài đặt và khởi chạy

Yêu cầu Node.js 22 trở lên.

Cài đặt thư viện:

```bash
npm ci
npm --prefix server ci
npm --prefix client ci
```

Trên Windows, sau khi cài thư viện, nhấp đúp [RUN.bat](RUN.bat) và đợi thông báo `Demo ready`. Tệp này mặc định dùng thư mục dữ liệu riêng `server/.data/classroom-demo`.

Hoặc chạy trực tiếp trong terminal với dữ liệu mẫu mặc định:

```bash
npm run dev:demo
```

Truy cập: http://localhost:5173

Lần đầu khởi chạy cần kết nối Internet để tải MongoDB.

### Tài khoản mẫu

| Vai trò | Email |
|---|---|
| Admin | admin@classroom.local |
| Teacher | teacher@classroom.local |
| Student | student@classroom.local |

Mật khẩu: `Classroom@123`

### Sử dụng MongoDB riêng

Sao chép file `server/.env.example` thành `server/.env`, sau đó cấu hình `MONGODB_URI` và `JWT_SECRET`. JWT secret phải có ít nhất 32 ký tự.

```bash
npm run seed
npm run dev
```

Chỉ sử dụng dữ liệu và tài khoản mẫu trong môi trường phát triển.

## Kiểm thử

```bash
npm test
npm --prefix client test
npm run build
```

## Giao diện

### Danh sách khóa học

![Danh sách khóa học](screenshots/course-catalog.png)

### Trang sinh viên

![Trang sinh viên](screenshots/student-dashboard.png)

### Chi tiết khóa học

![Chi tiết khóa học](screenshots/course-detail.png)

### Trang giảng viên

![Trang giảng viên](screenshots/teacher-dashboard.png)

### Trang quản trị

![Trang quản trị](screenshots/admin-users.png)

## Báo cáo

[Xem báo cáo đồ án (PDF)](docs/Bao_cao_ClassRoom_037021002_Pham_Dinh_Bao.pdf)

## Tài liệu tham khảo

- [React](https://react.dev/)
- [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [Mongoose](https://mongoosejs.com/)

Ảnh bìa sách được tham khảo từ Open Library và Eloquent JavaScript. Bản quyền thuộc về các tác giả và nhà xuất bản tương ứng.
