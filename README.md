# Local Brand E-commerce Project

Dự án website thương mại điện tử dành cho Local Brand sử dụng Next.js (Frontend) và Node.js Express (Backend).

## Cấu trúc dự án
- `frontend/`: Ứng dụng Next.js.
- `backend/`: API Node.js với Prisma ORM và PostgreSQL.

## Hướng dẫn cài đặt

### 1. Yêu cầu hệ thống
- Node.js >= 18
- PostgreSQL

### 2. Cài đặt Backend
```bash
cd backend
npm install
```
- Tạo tệp `.env` trong thư mục `backend` dựa trên `.env.example`.
- Chạy migration: `npx prisma migrate dev`.
- Chạy server: `npm start`.

### 3. Cài đặt Frontend
```bash
cd frontend
npm install
```
- Tạo tệp `.env.local` trong thư mục `frontend` dựa trên `.env.example`.
- Chạy dev server: `npm run dev`.

## Hướng dẫn Deploy

### Backend (Render/Railway)
1. Đẩy code lên GitHub.
2. Kết nối Repo với Render hoặc Railway.
3. Thiết lập biến môi trường `DATABASE_URL`.
4. Command build: `npm install && npx prisma generate`.
5. Command start: `node src/index.js`.

### Frontend (Vercel)
1. Kết nối Repo với Vercel.
2. Thiết lập biến môi trường `NEXT_PUBLIC_API_URL` (trỏ đến link Backend đã deploy).
3. Vercel sẽ tự động nhận diện project Next.js và deploy.
