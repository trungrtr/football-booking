// routes/booking.routes.js
const express = require('express');
const router = express.Router();

// 1. IMPORT CHUẨN XÁC CONTROLLER VÀ MIDDLEWARE
const BookingController = require('../controllers/BookingController');
const AuthMiddleware = require('../middlewares/AuthMiddleware');

// 2. CHỐT CHẶN BẢO VỆ: Bắt buộc đăng nhập mới được đặt sân
router.use(AuthMiddleware.yeuCauDangNhap);

// 3. CÁC TUYẾN ĐƯỜNG ĐÃ ĐƯỢC NỐI KHỚP TÊN 100%
// (Hàm được gọi phải giống hệt tên hàm trong BookingController.js)

// Mở trang form đặt sân
router.get('/', BookingController.hienThiTrangDatSan);

// Nhận dữ liệu từ form khi bấm "Đặt ngay"
router.post('/', BookingController.xuLyDatSan);

// Mở trang lịch sử hóa đơn
router.get('/history', BookingController.hienThiLichSuDatSan);

// BẮT BUỘC PHẢI XUẤT ROUTER RA CHO APP.JS DÙNG
module.exports = router;