const ManagerModel = require('../models/ManagerModel');

class ManagerController {
    // 0. Hiển thị Dashboard cho Quản lý cơ sở
    static async hienThiDashboard(req, res) {
        try {
            // Lấy thống kê cho dashboard
            const thongKe = await ManagerModel.layThongKeDashboard();

            res.render('manager/dashboard', {
                title: 'Dashboard - MVP Manager',
                layout: 'simple',
                user: req.session.nguoiDungHienTai,
                thongKe: thongKe
            });
        } catch (error) {
            console.error('Lỗi hiển thị dashboard:', error);
            res.status(500).send('Lỗi hệ thống khi tải dashboard!');
        }
    }

    // 1. Hiển thị giao diện Quản lý đơn
    static async hienThiQuanLyDon(req, res) {
        try {
            // Lấy dữ liệu thô từ Database
            const danhSachDon = await ManagerModel.layDanhSachDonDat();

            // Render ra giao diện (View)
            res.render('manager/quan-ly-don', {
                title: 'Quản lý đơn đặt sân - MVP Manager',
                layout: 'simple',
                user: req.session.nguoiDungHienTai,
                danhSachDon: danhSachDon
            });
        } catch (error) {
            res.status(500).send('Lỗi máy chủ khi tải danh sách đơn!');
        }
    }

    // 2. Xử lý API khi nút Duyệt/Từ chối được bấm (Sử dụng AJAX để không phải load lại trang)
    static async xuLyDuyetDon(req, res) {
        try {
            const { maDon, hanhDong } = req.body;

            // Logic chuyển đổi trạng thái
            let trangThaiMoi = '';
            if (hanhDong === 'chap_nhan') trangThaiMoi = 'Đã Duyệt';
            else if (hanhDong === 'tu_choi') trangThaiMoi = 'Từ Chối';
            else return res.status(400).json({ success: false, message: 'Hành động không hợp lệ!' });

            // Ra lệnh cho Model cập nhật DB
            await ManagerModel.capNhatTrangThaiDon(maDon, trangThaiMoi);

            // Trả về thành công cho Giao diện
            res.json({ success: true, message: `Đã ${trangThaiMoi} đơn ${maDon}!` });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Lỗi hệ thống khi duyệt đơn!' });
        }
    }

    // 3. Hiển thị giao diện Quản lý sân của cơ sở
    static async hienThiQuanLySan(req, res) {
        try {
            // Lấy danh sách sân của cơ sở
            const danhSachSan = await ManagerModel.layDanhSachSanCuaCoSo(req.session.nguoiDungHienTai.MaCoSo);

            res.render('manager/quan-ly-san', {
                title: 'Quản lý sân - MVP Manager',
                layout: 'simple',
                user: req.session.nguoiDungHienTai,
                fields: danhSachSan
            });
        } catch (error) {
            console.error('Lỗi hiển thị quản lý sân:', error);
            res.status(500).send('Lỗi hệ thống khi tải danh sách sân!');
        }
    }
}

module.exports = ManagerController;