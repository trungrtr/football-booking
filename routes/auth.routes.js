const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');

// Khách vào link /dang-nhap bằng phương thức GET (chỉ để xem) -> Hiện form
router.get('/dang-nhap', AuthController.hienThiTrangDangNhap);

// Khách bấm nút Đăng nhập gửi dữ liệu lên (phương thức POST) -> Xử lý logic
router.post('/dang-nhap', AuthController.xuLyDangNhap);

// Khách vào link /dang-ky -> Phát cho cái Form
router.get('/dang-ky', AuthController.hienThiTrangDangKy);

// Khách nộp Form lên -> Xử lý dữ liệu
router.post('/dang-ky', AuthController.xuLyDangKy);

// Đăng xuất
router.get('/dang-xuat', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error('Lỗi đăng xuất:', err);
            return res.redirect('/');
        }
        res.clearCookie('connect.sid');
        res.redirect('/');
    });
});

module.exports = router;