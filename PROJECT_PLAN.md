# Kế hoạch Đồ án: Website Thời trang Local Brand

Dự án tập trung vào việc xây dựng một nền tảng thương mại điện tử hiện đại dành cho các thương hiệu thời trang nội địa (Local Brand), tối ưu hóa trải nghiệm người dùng (UI/UX) và quy trình quản lý bán hàng.

## 1. Mục tiêu dự án
- Xây dựng website bán hàng chuyên nghiệp, thẩm mỹ cao.
- Tích hợp thanh toán trực tuyến (Momo/VNPay).
- Quản lý kho hàng thông minh theo biến thể (Size/Màu sắc).
- Hệ thống quản lý mã giảm giá và dashboard thống kê cho Admin.

## 2. Danh sách tính năng

### Đối với Người dùng (Customer)
- [ ] **Trang chủ:** Banner Lookbook, sản phẩm mới, sản phẩm hot.
- [ ] **Danh mục & Lọc:** Lọc theo loại đồ, size, màu sắc, giá.
- [ ] **Chi tiết sản phẩm:** Hình ảnh chất lượng cao, chọn biến thể, xem đánh giá.
- [ ] **Giỏ hàng:** Cập nhật số lượng, tính tổng tiền.
- [ ] **Thanh toán:** Nhập thông tin giao hàng, chọn phương thức thanh toán (COD/Chuyển khoản).
- [ ] **Tài khoản:** Lịch sử đơn hàng, trạng thái vận chuyển.

### Đối với Quản trị viên (Admin)
- [ ] **Dashboard:** Tổng quan doanh thu, đơn hàng, khách hàng mới.
- [ ] **Quản lý sản phẩm:** Thêm/Sửa/Xóa sản phẩm và các biến thể kho.
- [ ] **Quản lý đơn hàng:** Duyệt đơn, cập nhật trạng thái vận chuyển.
- [ ] **Khuyến mãi:** Tạo và quản lý mã giảm giá (Coupon).
- [ ] **Khách hàng:** Danh sách và lịch sử mua hàng của khách.

## 3. Công nghệ sử dụng (Tech Stack)
- **Frontend:** Next.js, Tailwind CSS, Framer Motion (Animation).
- **Backend:** Node.js (Express) hoặc NestJS.
- **Database:** PostgreSQL (với Prisma ORM).
- **Thanh toán:** VNPay/Momo Sandbox API.
- **Lưu trữ ảnh:** Cloudinary.

## 4. Cấu trúc Database dự kiến
- `Users`: Thông tin người dùng & Admin.
- `Categories`: Danh mục sản phẩm (T-shirt, Hoodie, Pants...).
- `Products`: Thông tin chung của sản phẩm.
- `ProductVariants`: Chi tiết biến thể (Size, Color, Stock).
- `Orders`: Thông tin đơn hàng & Tổng tiền.
- `OrderItems`: Chi tiết các sản phẩm trong đơn hàng.
- `Vouchers`: Mã giảm giá & Điều kiện áp dụng.

## 5. Lộ trình thực hiện (6 Tuần)
- **Tuần 1:** Khởi tạo dự án, thiết kế Database & API cơ bản.
- **Tuần 2:** Hoàn thiện giao diện hiển thị sản phẩm (User).
- **Tuần 3:** Xây dựng luồng Giỏ hàng & Thanh toán.
- **Tuần 4:** Tích hợp cổng thanh toán trực tuyến.
- **Tuần 5:** Xây dựng hệ thống Admin Dashboard.
- **Tuần 6:** Kiểm thử, tối ưu hiệu năng & Hoàn thiện báo cáo.
