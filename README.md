# KTTechShop - Hệ Thống Quản Lý & Bán Hàng Thiết Bị Di Động

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)

## 📖 Giới Thiệu

**KTTechShop** là giải pháp toàn diện cho việc quản lý và bán hàng thiết bị di động cùng phụ kiện. Hệ thống hỗ trợ cả hàng chính hãng và hàng xách tay, cung cấp nền tảng quản trị mạnh mẽ cho admin và trải nghiệm mua sắm hiện đại, mượt mà cho người dùng cuối với giao diện **Liquid Glass** độc đáo.

---

## ✨ Tính Năng Chính

### 🔐 Phân Hệ Quản Trị (Admin Dashboard)

Dành cho chủ cửa hàng, quản lý và nhân viên với các quyền hạn chi tiết:

*   **Quản Trị Danh Mục & Sản Phẩm:**
    *   Nhập sản phẩm nhanh chóng từ file Excel/CSV hoặc nhập thủ công.
    *   "Úp" sản phẩm lên kho với hình ảnh, mô tả chi tiết, thông số kỹ thuật.
    *   Phân loại rõ ràng: Điện thoại, Tablet, Phụ kiện (Ốp lưng, Sạc, Tai nghe...).
    *   Hỗ trợ đa dạng nguồn hàng: **Chính hãng** (VN/A) và **Xách tay** (LL/A, ZA/A...).
*   **Quản Lý Kho & Tồn Kho:**
    *   Theo dõi tồn kho thời gian thực (Real-time).
    *   Cảnh báo mức tồn kho tối thiểu.
    *   Quản lý nhập/xuất hàng hóa chi tiết theo từng lô.
    *   Kiểm kê kho định kỳ.
*   **Quản Lý Bán Hàng & Hóa Đơn:**
    *   Tạo hóa đơn bán hàng, hóa đơn trả lại hàng.
    *   In ấn hóa đơn nhiệt/máy in laser.
    *   Lịch sử giao dịch đầy đủ, dễ dàng tra cứu.
*   **Tài Chính & Công Nợ:**
    *   Quản lý thu tiền mặt, chuyển khoản.
    *   Theo dõi công nợ khách hàng, nhà cung cấp chi tiết.
    *   Báo cáo thu chi, lợi nhuận theo ngày/tháng/năm.
*   **Hệ Thống Đa Chi Nhánh:**
    *   Quản lý nhiều cửa hàng/chi nhánh trên cùng một hệ thống.
    *   Chuyển kho nội bộ giữa các chi nhánh.
    *   Phân quyền nhân viên theo từng chi nhánh cụ thể.
*   **Cấu Hình Chi Tiết:**
    *   Tùy chỉnh thông tin cửa hàng, logo, mẫu hóa đơn.
    *   Cấu hình thuế, chiết khấu, chương trình khuyến mãi.
    *   Quản lý phân quyền người dùng (Role-based Access Control).

### 📱 Trang Người Dùng (Client Side)

Trải nghiệm mua sắm trực tuyến hiện đại với giao diện **Liquid Glassmorphism**:

*   **Giao Diện & Trải Nghiệm:**
    *   Thiết kế **Liquid Glass** (Hiệu ứng kính mờ, độ sâu, bo cong mềm mại).
    *   Hiệu ứng chuyển động mượt mà (Smooth animations), tương tác phản hồi nhanh.
    *   Responsive hoàn hảo trên Mobile, Tablet và Desktop.
*   **Tìm Kiếm & Lọc Sản Phẩm:**
    *   Tìm kiếm thông minh theo tên, mã sản phẩm, IMEI.
    *   Bộ lọc nâng cao: Theo hãng (Apple, Samsung, Xiaomi...), khoảng giá, tình trạng (Mới/Cũ), nguồn gốc (Chính hãng/Xách tay).
    *   Sắp xếp: Giá tăng/giảm, Mới nhất, Bán chạy nhất.
*   **Giỏ Hàng & Đặt Hàng:**
    *   Thêm/sửa/xóa sản phẩm vào giỏ hàng linh hoạt.
    *   Tính năng ước tính phí vận chuyển.
    *   Áp dụng mã giảm giá tự động.
*   **Bản Đồ & Định Vị:**
    *   Tích hợp bản đồ (Google Maps/OpenStreetMap) hiển thị vị trí các chi nhánh gần nhất.
    *   Chỉ đường đến cửa hàng để mua trực tiếp.
*   **Thanh Toán Đa Dạng:**
    *   **QR Code Ngân Hàng:** Quét mã QR động để thanh toán nhanh qua Banking App.
    *   **Thanh Toán Online:** Tích hợp cổng thanh toán (VNPay, Momo, ZaloPay...).
    *   **Thanh Toán Tại Cửa Hàng (COD):** Chọn nhận hàng và trả tiền khi giao.
    *   **Ship COD:** Hỗ trợ giao hàng toàn quốc, thu hộ tiền mặt.
*   **Theo Dơn Hàng:**
    *   Tra cứu trạng thái đơn hàng thời gian thực.
    *   Lịch sử mua hàng cá nhân.

---

## 🛠️ Yêu Cầu Hệ Thống

### Backend (Server)
*   Node.js >= 18.x hoặc Python >= 3.9 (Tùy chọn công nghệ)
*   Database: PostgreSQL hoặc MongoDB
*   Redis (cho caching và session)

### Frontend (Client & Admin)
*   ReactJS / VueJS / Next.js
*   TailwindCSS (hỗ trợ styling Liquid Glass)
*   Map API Key (Google Maps hoặc Mapbox)

---

## 🚀 Hướng Dẫn Cài Đặt

### 1. Clone Repository
```bash
git clone https://github.com/your-username/ktechshop.git
cd ktechshop
```

### 2. Cài đặt Backend
```bash
cd server
npm install
# Sao chép file cấu hình môi trường
cp .env.example .env
# Chỉnh sửa thông tin Database trong .env
npm run start:dev
```

### 3. Cài đặt Frontend
```bash
cd client
npm install
npm run dev
```

### 4. Truy Cập
*   **Trang Admin:** `http://localhost:3000/admin`
*   **Trang Khách Hàng:** `http://localhost:3000`

---

## 🏗️ Kiến Trúc Dự Án

```
KTTechShop/
├── server/                 # Backend API
│   ├── controllers/        # Xử lý logic nghiệp vụ
│   ├── models/             # Định nghĩa dữ liệu (Product, Order, User...)
│   ├── routes/             # Định tuyến API
│   └── config/             # Cấu hình DB, Auth, Payment
├── client/                 # Frontend người dùng (Liquid Glass UI)
│   ├── src/
│   │   ├── components/     # Các component UI (GlassCard, ProductList...)
│   │   ├── pages/          # Trang chủ, Chi tiết, Giỏ hàng, Thanh toán
│   │   └── assets/         # Hình ảnh, styles
├── admin/                  # Trang quản trị
│   ├── src/
│   │   ├── dashboard/      # Thống kê, biểu đồ
│   │   ├── inventory/      # Quản lý kho
│   │   └── orders/         # Quản lý đơn hàng
└── docs/                   # Tài liệu kỹ thuật
```

---

## 💳 Phương Thức Thanh Toán Hỗ Trợ

| Phương Thức | Mô Tả | Trạng Thái |
| :--- | :--- | :--- |
| **QR Banking** | Quét mã QR Vietcombank, Techcombank, BIDV... | ✅ Hỗ trợ |
| **E-Wallet** | Ví điện tử Momo, ZaloPay | ✅ Hỗ trợ |
| **COD** | Thanh toán khi nhận hàng (Ship hoặc tại quán) | ✅ Hỗ trợ |
| **Chuyển Khoản** | Qua số tài khoản ngân hàng | ✅ Hỗ trợ |

---

## 🤝 Đóng Góp

Chúng tôi chào đón mọi đóng góp từ cộng đồng!
1.  Fork dự án.
2.  Tạo nhánh tính năng (`git checkout -b feature/AmazingFeature`).
3.  Commit thay đổi (`git commit -m 'Add some AmazingFeature'`).
4.  Push lên nhánh (`git push origin feature/AmazingFeature`).
5.  Mở Pull Request.

---

## 📄 Giấy Phép

Dự án được phân phối dưới giấy phép MIT. Xem file [LICENSE](LICENSE) để biết thêm chi tiết.

---

## 📞 Liên Hệ

*   **Tên cửa hàng:** KTTechShop
*   **Email:** support@ktechshop.com
*   **Hotline:** 09xx.xxx.xxx
*   **Địa chỉ:** [Điền địa chỉ cụ thể của bạn]

---

<p align="center">Made with ❤️ by KTTechShop Team</p> - Hệ thống quản lý bán hàng thiết bị di động & phụ kiện

## 📱 Giới thiệu

KTTechShop là hệ thống quản lý bán hàng chuyên nghiệp dành cho cửa hàng thiết bị di động và phụ kiện. Hệ thống hỗ trợ quản lý cả hàng chính hãng và hàng xách tay, giúp tối ưu hóa quy trình bán hàng và quản lý kho.

## ✨ Tính năng chính

- **Quản lý sản phẩm**: Hỗ trợ cả điện thoại di động và phụ kiện
- **Phân loại hàng hóa**: Quản lý riêng biệt hàng chính hãng và hàng xách tay
- **Quản lý kho**: Theo dõi số lượng, nhập/xuất kho
- **Bán hàng**: Xử lý đơn hàng nhanh chóng
- **Quản lý khách hàng**: Lưu trữ thông tin khách hàng
- **Báo cáo thống kê**: Báo cáo doanh thu, tồn kho

## 🚀 Cài đặt

```bash
# Clone repository
git clone <repository-url>

# Cài đặt dependencies
npm install

# Chạy ứng dụng
npm start
```

## 📋 Yêu cầu hệ thống

- Node.js >= 14.x
- npm >= 6.x
- Cơ sở dữ liệu (MySQL/PostgreSQL/MongoDB)

## 🏪 Loại sản phẩm hỗ trợ

### Thiết bị di động
- Điện thoại thông minh (Smartphone)
- Máy tính bảng (Tablet)

### Phụ kiện
- Ốp lưng, bao da
- Sạc, cáp kết nối
- Tai nghe
- Miếng dán màn hình
- Và các phụ kiện khác

## 📦 Phân loại hàng hóa

- **Hàng chính hãng**: Sản phẩm có nguồn gốc rõ ràng, bảo hành chính hãng
- **Hàng xách tay**: Sản phẩm nhập khẩu từ nước ngoài, giá cả cạnh tranh

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Vui lòng tạo issue hoặc pull request để cải thiện dự án.

## 📄 Giấy phép

Dự án được phân phối theo giấy phép MIT.

## 📞 Liên hệ

Để biết thêm thông tin, vui lòng liên hệ với chúng tôi.

---

**KTTechShop** - Giải pháp toàn diện cho cửa hàng di động của bạn! 🎯
