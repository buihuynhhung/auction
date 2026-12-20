<div align="center">

# 🔨 Sàn Đấu Giá

**Nền tảng đấu giá full-stack: ai cũng có thể xem sản phẩm, thành viên đặt giá trong khung thời gian của từng phiên, và người bán được duyệt có thể đăng sản phẩm của mình.**

[English](./README.md) · Tiếng Việt

[![CI](https://github.com/buihuynhhung/auction/actions/workflows/ci.yml/badge.svg)](https://github.com/buihuynhhung/auction/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

</div>

---

## Mục lục

- [Tổng quan](#tổng-quan)
- [Tính năng](#tính-năng)
- [Công nghệ](#công-nghệ)
- [Bắt đầu](#bắt-đầu)
- [Tài khoản mẫu](#tài-khoản-mẫu)
- [Các lệnh có sẵn](#các-lệnh-có-sẵn)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [Một phiên đấu giá diễn ra thế nào](#một-phiên-đấu-giá-diễn-ra-thế-nào)
- [Đóng các phiên đã hết hạn](#đóng-các-phiên-đã-hết-hạn)
- [Tài liệu](#tài-liệu)
- [Đóng góp](#đóng-góp)
- [Giấy phép](#giấy-phép)

## Tổng quan

Sàn Đấu Giá khởi đầu là công cụ nội bộ để đấu giá thiết bị công ty, sau đó phát triển thành một sàn đấu giá đa năng. Khách truy cập xem sản phẩm mà không cần đăng nhập, thành viên đặt giá và mỗi lượt đặt được kiểm tra an toàn trong transaction của cơ sở dữ liệu, còn quản trị viên kiểm soát ai được phép bán.

Giao diện bằng tiếng Việt, có sẵn chế độ sáng và tối.

## Tính năng

### 👀 Khách truy cập
- Xem trang chủ, danh sách phiên đấu giá và chi tiết từng phiên mà không cần tài khoản.
- Thấy ảnh, tình trạng sản phẩm, giá hiện tại, thời gian còn lại và toàn bộ lịch sử đặt giá.

### 💸 Người đặt giá
- Đăng ký, đăng nhập với session cookie an toàn (JWT ký bằng `jose`, mật khẩu băm bằng `bcryptjs`).
- Đặt giá cho phiên đang mở. Mỗi lượt đặt được so với giá cao nhất hiện tại và bước giá tối thiểu trong một transaction, nên các lượt đặt đồng thời không thể phá vỡ quy tắc.
- Người thắng là người trả giá cao nhất. Nếu bằng giá, người đặt trước thắng.

### 🏷️ Người bán
- Tạo sản phẩm kèm nhiều ảnh, giá khởi điểm, bước giá tối thiểu và khung thời gian đấu giá.
- Quyền đăng bán do quản trị viên cấp thủ công (`sellerPlanActive`), giúp hạn chế spam và giữ danh sách sản phẩm đáng tin cậy.

### 🛡️ Quản trị viên
- Trang quản trị để quản lý người dùng, sản phẩm và phiên đấu giá.
- Đổi vai trò, bật hoặc tắt quyền bán, xóa người dùng.
- Tạo mật khẩu tạm khi người dùng quên mật khẩu. Người dùng bắt buộc phải đổi mật khẩu ở lần đăng nhập kế tiếp.
- Xóa mềm sản phẩm: sản phẩm được lưu trữ (archive) và các phiên chưa kết thúc bị hủy, nhưng lượt đặt giá và lịch sử phiên vẫn được giữ lại.

## Công nghệ

| Hạng mục | Lựa chọn |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19 |
| Ngôn ngữ | TypeScript |
| Giao diện | Tailwind CSS 4, CSS variables, icon `lucide-react` |
| Cơ sở dữ liệu | PostgreSQL 16 qua Prisma ORM |
| Xác thực | Session cookie JWT (`jose`), `bcryptjs` |
| Upload file | Lưu trên ổ đĩa tại `public/uploads/items` |
| Kiểm thử | Test runner có sẵn của Node.js cùng `tsx` |
| Hạ tầng local | Docker Compose |

## Bắt đầu

### Yêu cầu

- Node.js 20 trở lên
- Docker Desktop (hoặc một PostgreSQL 16 bất kỳ)

### 1. Clone và cài đặt

```bash
git clone https://github.com/buihuynhhung/auction.git
cd auction
npm install
```

> Trên Windows PowerShell, dùng `npm.cmd` thay cho `npm` nếu việc chạy script bị chặn.

### 2. Cấu hình biến môi trường

Sao chép `.env.example` thành `.env` rồi điền các giá trị bí mật:

```bash
# macOS / Linux
cp .env.example .env
```

```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

| Biến | Mô tả |
| --- | --- |
| `DATABASE_URL` | Chuỗi kết nối PostgreSQL. Giá trị mặc định khớp với `docker-compose.yml`. |
| `AUTH_SECRET` | Chuỗi ngẫu nhiên dài dùng để ký session token. |
| `INTERNAL_API_SECRET` | Bearer token cho API nội bộ đóng phiên đấu giá. |

### 3. Khởi động cơ sở dữ liệu

```bash
docker compose up -d
```

### 4. Chạy migration và nạp dữ liệu mẫu

```bash
npm run db:migrate
npm run db:seed
```

### 5. Chạy ứng dụng

```bash
npm run dev
```

Mở **http://localhost:3001** trên trình duyệt.

## Tài khoản mẫu

Script seed tạo một quản trị viên, nhiều nhân viên, cùng sản phẩm, phiên đấu giá và lượt đặt giá mẫu. Tất cả tài khoản dùng mật khẩu `Password123!`.

| Vai trò | Email |
| --- | --- |
| Quản trị viên | `admin@company.local` |
| Thành viên | `alice@company.local`, `bob@company.local`, `carol@company.local` và các tài khoản khác |

> Thông tin đăng nhập này chỉ dùng cho môi trường phát triển. Không dùng dữ liệu seed trên production.

## Các lệnh có sẵn

| Lệnh | Chức năng |
| --- | --- |
| `npm run dev` | Chạy server phát triển ở cổng 3001 |
| `npm run build` | Sinh Prisma client và build bản production |
| `npm run start` | Chạy bản build production |
| `npm run lint` | Chạy ESLint |
| `npm test` | Chạy unit test trong `src/**/*.test.ts` |
| `npm run db:migrate` | Áp dụng Prisma migration khi phát triển |
| `npm run db:seed` | Nạp người dùng, sản phẩm, phiên và lượt đặt giá mẫu |
| `npm run db:studio` | Mở Prisma Studio để xem dữ liệu |
| `npm run auctions:close-expired` | Đóng mọi phiên đã quá thời gian kết thúc |

## Cấu trúc dự án

```text
auction/
|-- prisma/              # Schema, migration và script seed
|-- public/uploads/      # Ảnh sản phẩm đã upload (public/uploads/items/<itemId>)
|-- scripts/             # Script bảo trì (ví dụ: đóng phiên hết hạn)
|-- docs/                # Kiến trúc, bản đồ dự án và ma trận kiểm thử
|-- middleware.ts        # Bảo vệ route /admin và /seller
`-- src/
    |-- app/             # Trang và API route handler (App Router)
    |   |-- auctions/    # Danh sách và chi tiết phiên đấu giá công khai
    |   |-- seller/      # Khu vực người bán
    |   |-- admin/       # Trang quản trị
    |   `-- api/         # API auth, auctions, seller, admin và internal
    |-- components/      # App shell, UI dùng chung, nút đổi giao diện
    `-- lib/             # Nghiệp vụ: đặt giá, đóng phiên, session, ảnh
```

## Một phiên đấu giá diễn ra thế nào

```text
DRAFT --> SCHEDULED --> ACTIVE --> CLOSED
               |           |
               +-----------+--> CANCELLED (khi quản trị viên lưu trữ sản phẩm)
```

1. Người bán (hoặc quản trị viên) tạo sản phẩm và phiên đấu giá với giá khởi điểm, bước giá tối thiểu và khung thời gian.
2. Khi phiên ở trạng thái `ACTIVE` và còn trong khung thời gian, người dùng đã đăng nhập có thể đặt giá.
3. Mỗi lượt đặt phải cao hơn giá cao nhất hiện tại ít nhất một bước giá. Quy tắc này được kiểm tra trong transaction.
4. Khi hết giờ, phiên được đóng và lượt đặt cao nhất thắng. Nếu bằng giá, lượt đặt sớm nhất thắng.

## Đóng các phiên đã hết hạn

Phiên hết hạn được đóng một cách chủ động, nên bạn có thể chạy theo cách phù hợp:

```bash
# Chạy một lần, hoặc đặt trong cron job / Task Scheduler
npm run auctions:close-expired
```

Hoặc gọi API nội bộ từ một bộ lập lịch:

```bash
# macOS / Linux
curl -X POST http://localhost:3001/api/internal/close-expired-auctions \
  -H "Authorization: Bearer $INTERNAL_API_SECRET"
```

```powershell
# Windows PowerShell
Invoke-RestMethod -Method Post -Uri http://localhost:3001/api/internal/close-expired-auctions `
  -Headers @{ Authorization = "Bearer $env:INTERNAL_API_SECRET" }
```

## Tài liệu

- [Kiến trúc](./docs/ARCHITECTURE.md)
- [Bản đồ dự án](./docs/PROJECT_MAP.md)
- [Ma trận kiểm thử](./docs/TEST_MATRIX.md)
- [Hướng dẫn cho agent](./AGENTS.md)

## Đóng góp

Mọi đóng góp đều được hoan nghênh! Hãy đọc [hướng dẫn đóng góp](./CONTRIBUTING.md) trước khi mở pull request, và báo lỗi bảo mật một cách riêng tư theo [SECURITY.md](./SECURITY.md). Mọi người tham gia cần tuân thủ [Quy tắc ứng xử](./CODE_OF_CONDUCT.md). Xem [CHANGELOG](./CHANGELOG.md) để biết lịch sử phát hành.

## Giấy phép

Phát hành theo [Giấy phép MIT](./LICENSE).

---

<div align="center">

Xây dựng với Next.js, Prisma và PostgreSQL.

</div>
