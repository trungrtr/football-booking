const express = require('express');
const router = express.Router();
const ManagerController = require('../controllers/ManagerController');
const AuthMiddleware = require('../middlewares/AuthMiddleware');

// 0. Đường dẫn mở giao diện Dashboard cho Quản lý cơ sở
router.get('/dashboard',
    AuthMiddleware.yeuCauDangNhap,
    AuthMiddleware.yeuCauQuyenManager,
    ManagerController.hienThiDashboard
);

// 1. Đường dẫn mở giao diện Quản lý đơn
router.get('/don-dat',
    AuthMiddleware.yeuCauDangNhap,
    AuthMiddleware.yeuCauQuyenManager,
    ManagerController.hienThiQuanLyDon
);

// 2. Đường dẫn mở giao diện Quản lý sân của cơ sở
router.get('/quan-ly-san',
    AuthMiddleware.yeuCauDangNhap,
    AuthMiddleware.yeuCauQuyenManager,
    ManagerController.hienThiQuanLySan
);

// 3. Đường dẫn ngầm (API) để nhận lệnh Duyệt/Từ chối từ Javascript
router.post('/duyet-don',
    AuthMiddleware.yeuCauDangNhap,
    AuthMiddleware.yeuCauQuyenManager,
    ManagerController.xuLyDuyetDon
);

module.exports = router;