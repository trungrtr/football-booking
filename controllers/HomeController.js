const SanBongModel = require('../models/SanBongModel');

class HomeController {
    static async hienThiTrangChu(req, res) {
        try {
            // TRẠM 1: Báo hiệu Khách đã vào cửa
            console.log("👉 [TRẠM 1] Controller Trang chủ đã nhận lệnh!");

            // Lấy danh sách sân từ Model
            const danhSachSan = await SanBongModel.layDanhSachTrangChu();

            // TRẠM 3: Báo hiệu đã lấy đồ từ kho lên thành công
            console.log("👉 [TRẠM 3] Controller nhận được dữ liệu:", danhSachSan);

            const duLieuTraVe = danhSachSan.map(san => ({
                ...san,
                GiaHienThi: '200.000 ₫' // Gắn cứng giá tiền
            }));

            res.render('home', {
                title: 'Trang chủ - MVP Booking',
                layout: 'main',
                user: req.session.nguoiDungHienTai,
                sanBong: duLieuTraVe
            });
        } catch (error) {
            console.error("🔴 [LỖI TRẠM 1] Controller vấp ngã:", error);
            res.render('home', {
                title: 'Trang chủ - MVP Booking',
                layout: 'main',
                user: req.session.nguoiDungHienTai,
                sanBong: []
            });
        }
    }
}
module.exports = HomeController;