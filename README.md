# ClassRoom — Hệ thống lớp học trực tuyến

ClassRoom hỗ trợ tổ chức khóa học trực tuyến với ba vai trò: quản trị viên, giảng viên và sinh viên. Giảng viên quản lý khóa học, bài học, bài tập và kết quả chấm; sinh viên ghi danh, theo dõi tiến độ và nộp bài; quản trị viên quản lý tài khoản và danh mục.

## Chức năng chính

- Đăng ký, đăng nhập và phân quyền theo vai trò.
- Quản lý khóa học, danh mục, bài học dạng văn bản/video/PDF và bài tập có hạn nộp.
- Ghi danh, đánh dấu bài học đã hoàn thành, nộp bài và nhận điểm cùng nhận xét.
- Bảo vệ API bằng JWT, kiểm tra quyền truy cập tại backend và giới hạn tần suất đăng nhập/đăng ký.

## Công nghệ

- **Frontend:** React, Vite, React Router, Context API.
- **Backend:** Node.js, Express, REST API.
- **Cơ sở dữ liệu:** MongoDB với Mongoose.
- **Bảo mật:** JWT và bcrypt.

## Cài đặt

Yêu cầu Node.js 22 trở lên và npm. Tại thư mục gốc:

```bash
npm ci
npm --prefix server ci
npm --prefix client ci
```

## Khởi chạy

Để chạy ứng dụng với cơ sở dữ liệu MongoDB demo cục bộ:

```bash
npm run dev:demo
```

Lần đầu chạy cần kết nối Internet để tải MongoDB binary. Giao diện ở <http://localhost:5173>, API ở <http://localhost:5000/api>. Chế độ demo lưu dữ liệu trong `server/.data` và không xóa dữ liệu hiện có. Nếu thư mục đang được một tiến trình MongoDB khác sử dụng, hãy dừng tiến trình đó hoặc đặt `DEMO_DB_PATH` thành một thư mục con mới trong `server/.data`; dữ liệu cũ không bị tự động xóa khi gặp lỗi tương thích.

Để dùng MongoDB local hoặc MongoDB Atlas, sao chép `server/.env.example` thành `server/.env`, cấu hình `MONGODB_URI` và đặt `JWT_SECRET` ngẫu nhiên có ít nhất 32 ký tự. Sau đó chạy:

```bash
npm run seed
npm run dev
```

## Tài khoản demo

Ba tài khoản dưới đây dùng chung mật khẩu `Classroom@123`:

| Vai trò | Email |
| --- | --- |
| Quản trị viên | `admin@classroom.local` |
| Giảng viên | `teacher@classroom.local` |
| Sinh viên | `student@classroom.local` |

Chỉ dùng tài khoản mẫu ở môi trường phát triển cục bộ. Đăng ký mới tạo tài khoản sinh viên; quản trị viên có thể cấp vai trò giảng viên.

## Kiểm thử và build

```bash
npm test
npm --prefix client test
npm run build
```

`npm start` chạy API và phục vụ giao diện đã build sau khi cấu hình MongoDB. Cấu trúc chính gồm `client/src` cho giao diện, `server/src` cho API/nghiệp vụ/schema và `docs` cho báo cáo đồ án.
