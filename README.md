# Luna Nails Studio

Website mẫu hoàn chỉnh cho tiệm nails `Luna Nails Studio`, xây dựng bằng `Next.js + TypeScript`.

## Tính năng chính

- Trang chủ với hero, dịch vụ nổi bật, review, liên hệ nhanh
- Trang giới thiệu, dịch vụ, đặt lịch, thư viện ảnh, đánh giá và liên hệ
- Giao diện responsive cho mobile, tablet và desktop
- Dữ liệu mẫu tiếng Việt được gom trong một file để dễ chỉnh sửa
- Form đặt lịch hiển thị thông báo thành công ở giao diện
- SEO cơ bản với metadata cho từng trang

## Cách chạy local

1. Cài dependency:

```bash
npm install
```

2. Chạy môi trường development:

```bash
npm run dev
```

3. Mở trình duyệt tại:

```bash
http://localhost:3000
```

## Build production

```bash
npm run build
npm run start
```

## Cách chỉnh sửa nội dung

Phần lớn nội dung nằm trong file:

- `lib/site-data.ts`

Bạn có thể sửa:

- Tên dịch vụ, mô tả, giá, thời gian
- Review khách hàng
- Ảnh gallery và bộ lọc
- Địa chỉ, số điện thoại, email, giờ mở cửa
- Link mạng xã hội

## Cách thay hình ảnh

Ảnh mẫu hiện đang nằm trong thư mục:

- `public/images`

Bạn chỉ cần:

1. Thay file ảnh cũ bằng ảnh mới cùng tên
2. Hoặc đổi đường dẫn ảnh trong `lib/site-data.ts`

## Gợi ý nâng cấp phần đặt lịch

Hiện tại form đặt lịch xử lý ở client để hiển thị thông báo thành công. Bạn có thể nâng cấp theo một trong các cách sau:

- Tạo `API route` để lưu dữ liệu vào database như MySQL, PostgreSQL hoặc MongoDB
- Tích hợp `Resend`, `Nodemailer` hoặc dịch vụ email khác để nhận booking qua email
- Đồng bộ booking với Google Calendar hoặc hệ thống quản lý lịch riêng

## Deploy lên Vercel

1. Đẩy source code lên GitHub
2. Truy cập [https://vercel.com](https://vercel.com)
3. Import repository
4. Vercel sẽ tự nhận diện Next.js
5. Nhấn Deploy

Sau khi deploy, mỗi lần bạn push code mới, website sẽ tự cập nhật.

## Deploy lên hosting/VPS

Nếu dùng VPS hoặc hosting hỗ trợ Node.js:

1. Cài Node.js bản LTS
2. Upload source code
3. Chạy:

```bash
npm install
npm run build
npm run start
```

4. Reverse proxy bằng Nginx hoặc dùng PM2 để giữ app chạy ổn định

## Cấu trúc chính

- `app/`: các trang của website
- `components/`: component tái sử dụng
- `lib/site-data.ts`: dữ liệu nội dung trung tâm
- `public/images/`: ảnh mẫu placeholder
