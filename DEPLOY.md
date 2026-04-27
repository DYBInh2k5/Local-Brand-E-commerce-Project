# Hướng dẫn Triển khai (Deployment Guide)

Tài liệu này hướng dẫn chi tiết cách đưa dự án **Local Brand E-commerce** lên môi trường production.

---

## 1. Chuẩn bị Cơ sở dữ liệu (Database)

Dự án sử dụng PostgreSQL. Bạn nên sử dụng các dịch vụ Cloud Database miễn phí như:
- **Supabase**: [https://supabase.com/](https://supabase.com/)
- **Neon**: [https://neon.tech/](https://neon.tech/)

**Các bước:**
1. Tạo một project mới trên Supabase hoặc Neon.
2. Lấy chuỗi kết nối **Connection String** (ví dụ: `postgresql://user:password@host:port/dbname`).
3. Lưu lại chuỗi này để dùng cho biến môi trường `DATABASE_URL`.

---

## 2. Triển khai Backend (API)

Khuyên dùng **Render** ([https://render.com/](https://render.com/)).

**Các bước:**
1. Đăng nhập vào Render bằng GitHub.
2. Nhấn **New +** -> **Web Service**.
3. Chọn Repository: `Local-Brand-E-commerce-Project`.
4. Cấu hình thông tin:
   - **Name**: `local-brand-api` (hoặc tùy chọn).
   - **Root Directory**: `backend`.
   - **Runtime**: `Node`.
   - **Build Command**: `npm install && npx prisma generate`.
   - **Start Command**: `node src/index.js`.
5. Nhấn **Advanced** -> **Add Environment Variable**:
   - `DATABASE_URL`: (Chuỗi kết nối lấy từ Bước 1).
   - `JWT_SECRET`: (Một chuỗi ký tự bất kỳ để bảo mật token).
   - `PORT`: `5000`.
6. Nhấn **Create Web Service**.
7. Sau khi deploy xong, hãy copy link của Backend (ví dụ: `https://local-brand-api.onrender.com`).

---

## 3. Triển khai Frontend (Next.js)

Khuyên dùng **Vercel** ([https://vercel.com/](https://vercel.com/)).

**Các bước:**
1. Đăng nhập vào Vercel bằng GitHub.
2. Nhấn **Add New** -> **Project**.
3. Chọn Repository: `Local-Brand-E-commerce-Project`.
4. Cấu hình thông tin:
   - **Root Directory**: `frontend`.
   - **Framework Preset**: `Next.js`.
5. Thiết lập **Environment Variables**:
   - `NEXT_PUBLIC_API_URL`: Điền link Backend đã copy ở Bước 2 kèm theo `/api` (ví dụ: `https://local-brand-api.onrender.com/api`).
6. Nhấn **Deploy**.

---

## 4. Kiểm tra sau khi triển khai

1. Truy cập vào link Frontend do Vercel cung cấp.
2. Thử đăng ký/đăng nhập tài khoản.
3. Kiểm tra xem dữ liệu sản phẩm có hiển thị từ API không.
4. Nếu gặp lỗi, hãy kiểm tra tab **Logs** trên Render hoặc Vercel để debug.

---

## 5. Cập nhật mã nguồn

Mỗi khi bạn `git push` mã nguồn mới lên nhánh `main` trên GitHub, cả Render và Vercel sẽ tự động cập nhật và triển khai phiên bản mới nhất.
