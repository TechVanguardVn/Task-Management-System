# Task Management System

Ứng dụng quản lý công việc cá nhân, cho phép người dùng tạo, theo dõi, cập nhật và quản lý tiến độ công việc thông qua giao diện trực quan.

## 1. Công nghệ sử dụng

**Frontend**
- React
- TypeScript
- Vite
- Tailwind CSS
- @dnd-kit (kéo thả công việc)

**Backend**
- Node.js
- Express.js
- SQLite
- better-sqlite3
- JWT Authentication
- bcryptjs

## 2. Chức năng chính

### Xác thực người dùng
- Đăng ký tài khoản.
- Đăng nhập và đăng xuất.
- Xác thực bằng JSON Web Token (JWT).
- Mỗi tài khoản chỉ quản lý được công việc của mình.

### Quản lý công việc
- Tạo, xem chi tiết, chỉnh sửa và xóa công việc.
- Phân loại theo mức độ ưu tiên: Thấp, Trung bình, Cao.
- Quản lý trạng thái: Chưa bắt đầu, Đang thực hiện, Hoàn thành.
- Tìm kiếm và lọc công việc.
- Theo dõi thống kê và công việc sắp đến hạn.
- Phân trang danh sách công việc.
- Lưu trữ các công việc đã hoàn thành.

### Giao diện
- Dashboard tổng quan.
- Kanban Board với chức năng kéo thả.
- Giao diện tiếng Việt.
- Thiết kế responsive và dễ sử dụng.

## 3. Cấu trúc dự án

```text
ask-management-system/
├── backend/
│   ├── database/
│   │   └── migrations/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── utils/
│   ├── .env.example
│   └── package.json
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── services/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── .gitignore
├── package.json
└── README.md
```

## 4. Cài đặt và chạy dự án

### Yêu cầu
- Node.js
- npm

### Bước 1: Tải mã nguồn

```bash
git clone https://github.com/Lam-Minh480/Task-Management-System.git
cd Task-Management-System
```

### Bước 2: Cài đặt Frontend

Tại thư mục gốc dự án:

```bash
npm install
```

### Bước 3: Cài đặt Backend

```bash
cd backend
npm install
```

### Bước 4: Cấu hình môi trường

Sao chép file `.env.example` thành `.env` trong thư mục `backend`, sau đó cập nhật các giá trị cấu hình.

Ví dụ:

```env
PORT=5000
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

Không sử dụng JWT secret mẫu trong môi trường production.

### Bước 5: Khởi tạo cơ sở dữ liệu

Tại thư mục `backend`, chạy:

```bash
npm run db:migrate
```

Lệnh này tạo các bảng cần thiết trong SQLite.

### Bước 6: Tạo dữ liệu mẫu

Sau khi khởi tạo cơ sở dữ liệu, chạy:

```bash
npm run db:seed
```

Lệnh này tạo tài khoản demo và một số công việc mẫu để trải nghiệm ứng dụng. Có thể chạy lại mà không tạo trùng tài khoản và các công việc mẫu đã có.

### Bước 7: Khởi chạy Backend

Tại thư mục `backend`:

```bash
npm run dev
```

Backend mặc định chạy tại:

```text
http://localhost:5000
```

### Bước 8: Khởi chạy Frontend

Mở một terminal khác tại thư mục gốc dự án:

```bash
npm run dev
```

Truy cập địa chỉ được Vite cung cấp, mặc định:

```text
http://localhost:5173
```

## 5. Tài khoản demo

Sau khi chạy lệnh seed, có thể đăng nhập bằng tài khoản sau:

| Thông tin | Giá trị |
|---|---|
| Email | `demo@taskmanager.local` |
| Password | `Demo123!` |

Tài khoản demo có sẵn một số công việc ở các trạng thái khác nhau để kiểm tra các chức năng của ứng dụng.

Đây là tài khoản phục vụ mục đích kiểm thử và trải nghiệm.

## 6. API Documentation

Các API được cung cấp thông qua Backend tại địa chỉ `http://localhost:5000`.

### Authentication

| Method | Endpoint | Mô tả |
|---|---|---|
| POST | `/api/auth/register` | Đăng ký tài khoản |
| POST | `/api/auth/login` | Đăng nhập |

### Tasks

| Method | Endpoint | Mô tả |
|---|---|---|
| GET | `/api/tasks` | Lấy danh sách công việc |
| POST | `/api/tasks` | Tạo công việc mới |
| PUT | `/api/tasks/:id` | Cập nhật công việc |
| DELETE | `/api/tasks/:id` | Xóa công việc |
| GET | `/api/tasks/dashboard/stats` | Lấy thống kê Dashboard |

### Tìm kiếm và lọc

API danh sách công việc hỗ trợ các tham số truy vấn:

- `search`: Tìm kiếm theo nội dung công việc.
- `status`: Lọc theo trạng thái.
- `priority`: Lọc theo mức độ ưu tiên.

### Xác thực API

Các API quản lý công việc yêu cầu JWT hợp lệ trong HTTP Authorization Header:

```text
Authorization: Bearer <token>
```

## 7. Cơ sở dữ liệu

Dự án sử dụng SQLite để lưu trữ thông tin người dùng và công việc.

- Migration được lưu trong `backend/database/migrations/`.
- Cơ sở dữ liệu được tự động khởi tạo khi chạy migration.
- Seed script tạo dữ liệu mẫu phục vụ kiểm thử.
- Mỗi công việc được liên kết với tài khoản người dùng tương ứng.

## 8. Kiểm tra bản build

Tại thư mục gốc dự án:

```bash
npm run build
```

## 9. Bảo mật

- Mật khẩu được băm bằng bcryptjs trước khi lưu vào cơ sở dữ liệu.
- Sử dụng JWT để xác thực người dùng.
- Các API quản lý công việc yêu cầu token hợp lệ.
- Kiểm tra quyền sở hữu công việc trước khi thực hiện thao tác.
- Các file môi trường và database cá nhân không được đưa lên GitHub.

---

## 10. Tổng kết chức năng

### Các chức năng đã hoàn thành

**1. Quản lý tài khoản**
- Đăng ký tài khoản mới.
- Đăng nhập và đăng xuất.
- Mã hóa mật khẩu bằng bcrypt.
- Xác thực người dùng bằng JWT.
- Bảo vệ API và đảm bảo mỗi người dùng chỉ truy cập được công việc của mình.

**2. Quản lý công việc**
- Thêm, xem chi tiết, chỉnh sửa và xóa công việc.
- Quản lý tiêu đề, mô tả, trạng thái, mức độ ưu tiên và hạn hoàn thành.
- Cập nhật trạng thái công việc.

**3. Tìm kiếm, lọc và phân trang**
- Tìm kiếm công việc theo tiêu đề.
- Lọc theo trạng thái và mức độ ưu tiên.
- Phân trang danh sách công việc.

**4. Dashboard và quản lý tiến độ**
- Hiển thị tổng số công việc.
- Thống kê công việc đã hoàn thành, đang thực hiện và chưa bắt đầu.
- Hiển thị các công việc sắp đến hạn.
- Bảng Kanban hỗ trợ kéo thả công việc giữa các trạng thái.
- Trang công việc của tôi và kho lưu trữ công việc đã hoàn thành.

**5. Backend và Database**
- Xây dựng RESTful API bằng Node.js và Express.
- Sử dụng SQLite để lưu trữ dữ liệu.
- Có migration tạo bảng, khóa ngoại và các ràng buộc dữ liệu.
- Có seed tạo tài khoản và dữ liệu mẫu.

### Các chức năng chưa triển khai

Các chức năng sau chưa được triển khai trong phạm vi dự án:

- Docker Compose.
- Unit Test và Integration Test.
- Swagger/OpenAPI.
- CI pipeline tự động chạy kiểm thử.
- Triển khai ứng dụng lên nền tảng cloud.

Đây là các chức năng mở rộng, không thuộc nhóm yêu cầu MVP bắt buộc của đề bài.

### Hướng phát triển

- Bổ sung kiểm thử tự động cho frontend và backend.
- Hoàn thiện tài liệu API bằng Swagger/OpenAPI.
- Triển khai ứng dụng lên môi trường trực tuyến.
- Bổ sung Docker để đơn giản hóa quá trình cài đặt và khởi chạy.

---

**Task Management System**