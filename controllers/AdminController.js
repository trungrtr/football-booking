const SanBongModel = require('../models/SanBongModel');

class AdminController {

    static hienThiDashboard(req, res) {
        res.render('admin/dashboard', {
            title: 'Dashboard - MVP Booking',
            layout: 'simple',
            user: req.session.nguoiDungHienTai
        });
    }
    
    static async hienThiQuanLySan(req, res) {
        try {
            // Lấy danh sách sân từ Model
            const danhSachSan = await SanBongModel.layDanhSachChoAdmin();

            // Render giao diện kèm dữ liệu
            res.render('admin/quan-ly-san', {
                title: 'Quản lý sân - MVP Booking',
                layout: 'simple',
                user: req.session.nguoiDungHienTai,
                fields: danhSachSan
            });
        } catch (error) {
            res.status(500).send('Lỗi hệ thống khi tải danh sách sân!');
        }
    }
}

module.exports = AdminController;