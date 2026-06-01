# Hệ Thống Quản Lý Đoàn Viên - ĐH Đồng Tháp: https://duckxyz06.github.io/YUM.V2/

## 🚀 Cách chạy

### Cách 1: Mở trực tiếp (không cần server)
Double-click file `index.html` để mở trong trình duyệt.

### Cách 2: Chạy với local server (khuyến nghị)
```bash
# Dùng Python
cd quan_ly_doan_vien
python -m http.server 8080

# Dùng Node.js (cần cài npx)
npx serve .

# Dùng Live Server (VS Code extension)
# Click chuột phải vào index.html → Open with Live Server
```
Sau đó mở: http://localhost:8080

## 📁 Cấu trúc file
```
quan_ly_doan_vien/
├── index.html          ← Trang chính (mở file này)
├── css/
│   └── style.css       ← Toàn bộ CSS (dark space theme)
├── js/
│   └── app.js          ← Toàn bộ logic JS (SPA)
└── data/
    └── data.js         ← Dữ liệu thực tế từ hệ thống
```

## ✨ Tính năng

### ✅ Đã hoàn thành
- 🏠 **Tổng quan hệ thống** - Dashboard với stats, hoạt động gần đây, thao tác nhanh
- 👥 **Danh sách đoàn viên** - Bảng đầy đủ, tìm kiếm, filter, phân trang, thêm/sửa/xóa
- 👤 **Thông tin đoàn viên** - Xem hồ sơ chi tiết, tìm kiếm profile
- 📊 **Thống kê công tác** - Biểu đồ theo tổ chức, theo năm
- 🏛️ **Ban chấp hành** - Danh sách BCH đầy đủ
- ➕ **Kết nạp** - Form tạo yêu cầu kết nạp
- 🔄 **Chuyển đi/Đến** - Quản lý yêu cầu chuyển sinh hoạt
- 📄 **Văn bản chỉ đạo** - Danh sách, tìm kiếm, tải xuống
- 🏢 **Quản lý tổ chức** - 74 chi đoàn
- 🔑 **Quản lý tài khoản** - Phân quyền

### 📊 Dữ liệu thực tế
- **50 đoàn viên** (từ dữ liệu crawl thực tế)
- **15 thành viên BCH** với đầy đủ thông tin
- **10 văn bản** chỉ đạo gần nhất
- **7 yêu cầu** chuyển đi/đến
- **18+ tổ chức** (Chi đoàn các khóa)

## 🎨 Giao diện
- Dark space theme với hiệu ứng glow xanh cyan
- Font: Be Vietnam Pro + Orbitron
- Hoàn toàn responsive (mobile/tablet/desktop)
- Animations mượt mà

## 🔧 Mở rộng
- Kết nối API backend: chỉnh sửa `data/data.js` để fetch từ server
- Thêm trang mới: thêm case trong switch ở `app.js`
- Thêm module: copy pattern từ các page đã có
