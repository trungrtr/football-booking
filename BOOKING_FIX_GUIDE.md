# 🚀 HƯỚNG DẪN SỬ DỤNG VÀ FIX VẤN ĐỀ CHỨC NĂNG ĐẶT SÂN

## ✅ ĐÃ FIX CÁC VẤN ĐỀ CHÍNH:

### 1. **BookingController** ✅
- ✅ Đã cập nhật logic xử lý đặt sân đầy đủ
- ✅ Thêm validation dữ liệu đầu vào
- ✅ Thêm kiểm tra trùng lịch
- ✅ Tự động tạo mã đơn và mã chi tiết
- ✅ Tính toán tổng tiền tự động
- ✅ Xử lý lỗi và redirect đúng cách

### 2. **View đặt sân (dat-san.hbs)** ✅
- ✅ Sửa lại vị trí form tag
- ✅ Thêm thông báo lỗi/thành công
- ✅ Thêm JavaScript xử lý tương tác
- ✅ Cập nhật giá tiền theo thời lượng
- ✅ Hiển thị thông tin sân đã chọn

### 3. **View lịch sử (lich-su.hbs)** ✅
- ✅ Cập nhật giao diện hiển thị danh sách đơn
- ✅ Thêm thông báo thành công
- ✅ Hiển thị trạng thái với màu sắc khác nhau
- ✅ Xử lý trường hợp chưa có đơn nào

### 4. **Database** ✅
- ✅ Tạo script kiểm tra và tạo các bảng cần thiết
- ✅ Thêm dữ liệu mẫu cho khung giờ

---

## 🔧 CÁC BƯỚC CẦN LÀM ĐỂ HOÀN THIỆN:

### BƯỚC 1: KIỂM TRA VÀ TẠO BẢNG DỮ LIỆU
```bash
# Chạy script SQL để kiểm tra và tạo các bảng
sqlcmd -S localhost -U sa -P your_password -d MVP -i database/check_and_create_tables.sql
```

### BƯỚC 2: KIỂM TRA DỮ LIỆU MẪU
```sql
-- Kiểm tra xem có dữ liệu sân bóng chưa
SELECT * FROM SANBONG WHERE TrangThai = N'HoatDong';

-- Kiểm tra khung giờ
SELECT * FROM KHUNGGIO;

-- Kiểm tra người dùng
SELECT * FROM NGUOIDUNG WHERE TrangThai = N'HoatDong';
```

### BƯỚC 3: THÊM DỮ LIỆU MẪU (NẾU CHƯA CÓ)
```sql
-- Thêm sân bóng mẫu
INSERT INTO SANBONG (MaSan, TenSan, MaCoSo, MaLoaiSan, TrangThai, LinkAnh)
VALUES
('S01', N'Sân 1 - Sân 5 người', 'CS01', 'LS01', N'HoatDong', 'https://example.com/san1.jpg'),
('S02', N'Sân 2 - Sân 7 người', 'CS01', 'LS02', N'HoatDong', 'https://example.com/san2.jpg');

-- Thêm cơ sở mẫu (nếu chưa có)
INSERT INTO COSO (MaCoSo, TenCoSo, DiaChi)
VALUES ('CS01', N'Sân bóng Hải Minh', N'Đường nội bộ, Phủ Lý, Hà Nam');

-- Thêm loại sân mẫu (nếu chưa có)
INSERT INTO LOAISAN (MaLoaiSan, TenLoaiSan)
VALUES ('LS01', N'Sân 5 người'), ('LS02', N'Sân 7 người');
```

### BƯỚC 4: KIỂM TRA ROUTE TRONG APP.JS
Đảm bảo các routes đã được cấu hình đúng:
```javascript
const bookingRoutes = require('./routes/booking.routes');
app.use('/booking', bookingRoutes);
```

### BƯỚC 5: KIỂM TRA MIDDLEWARE
Đảm bảo AuthMiddleware đã được cấu hình trong booking routes:
```javascript
router.use(AuthMiddleware.yeuCauDangNhap);
```

---

## 🧪 TEST CHỨC NĂNG:

### TEST 1: Đặt sân thành công
1. Đăng nhập vào hệ thống
2. Vào trang chủ và chọn một sân
3. Bấm nút "Đặt ngay"
4. Điền đầy đủ thông tin form
5. Bấm "Xác nhận đặt sân"
6. **Kết quả mong đợi:** Redirect đến trang lịch sử với thông báo thành công

### TEST 2: Kiểm tra trùng lịch
1. Đặt sân vào khung giờ đã có người đặt
2. **Kết quả mong đợi:** Hiển thị thông báo lỗi "Khung giờ này đã được đặt"

### TEST 3: Xem lịch sử đặt sân
1. Sau khi đặt sân thành công
2. Vào trang "Lịch sử đặt sân"
3. **Kết quả mong đợi:** Hiển thị danh sách các đơn đã đặt

### TEST 4: Chưa đăng nhập
1. Thử truy cập trực tiếp vào `/booking`
2. **Kết quả mong đợi:** Redirect đến trang đăng nhập

---

## 🐛 CÁC VẤN ĐỀ CÓ THỂ GẶP PHẢI:

### VẤN ĐỀ 1: Lỗi kết nối database
**Giải pháp:** Kiểm tra file `.env` và đảm bảo thông tin kết nối đúng

### VẤN ĐỀ 2: Bảng dữ liệu chưa tồn tại
**Giải pháp:** Chạy script `check_and_create_tables.sql`

### VẤN ĐỀ 3: Không có dữ liệu mẫu
**Giải pháp:** Thêm dữ liệu mẫu theo hướng dẫn ở BƯỚC 3

### VẤN ĐỀ 4: Session không hoạt động
**Giải pháp:** Kiểm tra middleware `passUserToView` đã được cấu hình trong `app.js`

### VẤN ĐỀ 5: Form không submit được
**Giải pháp:** Kiểm tra xem form tag đã được đặt đúng vị trí chưa

---

## 📝 CÁC FILE ĐÃ SỬA ĐỔI:

1. ✅ `controllers/BookingController.js` - Cập nhật logic xử lý
2. ✅ `views/booking/dat-san.hbs` - Sửa form và thêm JavaScript
3. ✅ `views/booking/lich-su.hbs` - Cập nhật giao diện lịch sử
4. ✅ `database/check_and_create_tables.sql` - Script kiểm tra database

---

## 🎯 TIẾP THEO CÁC CHỨC NĂNG CẦN XÂY DỰNG:

1. **Hiển thị danh sách đơn đặt sân trên trang chủ**
2. **Chức năng hủy đơn đặt sân**
3. **Chức năng xem chi tiết đơn đặt sân**
4. **Chức năng lọc và tìm kiếm đơn đặt sân**
5. **Chức năng thanh toán**
6. **Chức năng đánh giá sân**

---

## 📞 HỖ TRỢ:

Nếu gặp vấn đề nào, hãy kiểm tra:
1. Console log của server
2. Network tab trong browser DevTools
3. Database connection status
4. Session storage trong browser

**Chúc bạn thành công! 🚀**