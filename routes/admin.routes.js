const express = require('express');
const router = express.Router();
const AuthMiddleware = require('../middlewares/AuthMiddleware');
const AdminController = require('../controllers/AdminController');

// Dashboard Admin
router.get('/dashboard', AuthMiddleware.yeuCauQuyenAdmin, AdminController.hienThiDashboard);
router.get('/', AuthMiddleware.yeuCauQuyenAdmin, AdminController.hienThiDashboard);

// Quản lý sân
router.get('/quan-ly-san',
    AuthMiddleware.yeuCauDangNhap,
    AuthMiddleware.yeuCauQuyenAdmin,
    AdminController.hienThiQuanLySan
);

module.exports = router;