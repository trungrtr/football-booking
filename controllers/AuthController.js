const NguoiDungModel = require('../models/NguoiDungModel');

class AuthController {
    // 1. Hàm hiển thị form giao diện
    static hienThiTrangDangNhap(req, res) {
        res.render('dang-nhap', {
            title: 'Đăng nhập - MVP Booking',
            layout: 'simple'
        });
    }

    // 2. Hàm xử lý khi người dùng bấm nút "Đăng nhập"
    static async xuLyDangNhap(req, res) {
        try {
            // Lấy dữ liệu người dùng gõ vào từ Form (thông qua req.body)
            const { email, matKhau } = req.body;

            // Nhờ Model kiểm tra (Ở đây ta gọi thử Cách 2)
            const nguoiDung = await NguoiDungModel.dangNhapCach2(email, matKhau);

            if (!nguoiDung) {
                // Nếu Model trả về null (không tìm thấy) -> Sai mật khẩu/email
                return res.render('dang-nhap', { loi: 'Email hoặc Mật khẩu không đúng!' });
            }

            // ---- KHÚC ĐEO VÒNG TAY VIP (SESSION) ----
            // Lưu thông tin khách vào bộ nhớ của máy chủ với đúng tên field
            req.session.nguoiDungHienTai = {
                MaNguoiDung: nguoiDung.MaNguoiDung,
                HoTen: nguoiDung.HoTen,
                VaiTro: nguoiDung.VaiTro,
                Email: nguoiDung.Email,
                MaVaiTro: nguoiDung.MaVaiTro // Lưu thêm MaVaiTro để kiểm tra quyền
            };

            // Debug: In ra thông tin session
            console.log('✅ Đăng nhập thành công:', req.session.nguoiDungHienTai);

            // ---- KHÚC CHỈ ĐƯỜNG THÔNG MINH ----
            // Phân quyền dựa trên vai trò trong database
            if (nguoiDung.VaiTro === 'Quản trị viên' || nguoiDung.VaiTro === 'Admin') {
                // Nếu là Sếp tổng -> Mời đi thẳng lên Cổng VIP (Phòng điều hành)
                res.redirect('/admin/dashboard');
            } else if (nguoiDung.VaiTro === 'QuanlyCS' || nguoiDung.VaiTro === 'Quản lý cơ sở') {
                // Nếu là Quản lý cơ sở -> Mời vào phòng Quản lý của họ
                res.redirect('/manager/dashboard');
            } else {
                // Nếu là Khách hàng đặt sân -> Mời ra Trang chủ chọn sân bóng
                res.redirect('/');
            }
            
        } catch (error) {
            // Thêm dòng này để in chi tiết bệnh án ra Terminal của VS Code
            console.error('LỖI ĐĂNG NHẬP CHI TIẾT:', error); 
            
            res.status(500).send('Lỗi máy chủ rùi!');
        }
    }
    static hienThiTrangDangKy(req, res) {
        res.render('dang-ky', {
            title: 'Đăng ký - MVP Booking',
            layout: 'simple'
        });
    }

    // 4. Hàm xử lý khi khách bấm nút "Đăng Ký"
    static async xuLyDangKy(req, res) {
        try {
            // Lấy toàn bộ dữ liệu khách gõ từ Form
            const { hoTen, sdt, email, matKhau, xacNhanMatKhau } = req.body;

            // KIỂM DUYỆT 1: So sánh hai mật khẩu
            if (matKhau !== xacNhanMatKhau) {
                return res.render('dang-ky', { loi: 'Mật khẩu xác nhận không khớp nhau!' });
            }

            // ---- KHÚC NÀY MỚI NÀY: TỰ TẠO MÃ KHÁCH HÀNG (Dài tối đa 10 ký tự) ----
            // Tạo mã ngẫu nhiên kiểu: KH + 6 số ngẫu nhiên (Ví dụ: KH847291)
            const maNguoiDungMoi = 'KH' + Math.floor(100000 + Math.random() * 900000);

            // KIỂM DUYỆT 2: Nhờ Bếp trưởng lưu vào kho (Truyền thêm maNguoiDungMoi vào)
            const taoThanhCong = await NguoiDungModel.dangKyTaiKhoan(maNguoiDungMoi, hoTen, sdt, email, matKhau);

            // THÀNH CÔNG: Chuyển hướng khách về lại trang Đăng nhập kèm lời chúc
            res.send(`
                <div style="text-align: center; margin-top: 50px;">
                    <h2 style="color: green;">🎉 Đăng ký thành công! Chào mừng ${hoTen}.</h2>
                    <a href="/dang-nhap" style="padding: 10px 20px; background: #3498db; color: white; text-decoration: none; border-radius: 5px;">Bấm vào đây để Đăng Nhập</a>
                </div>
            `);

        } catch (error) {
            console.error('LỖI ĐĂNG KÝ CONTROLLER:', error);
            res.status(500).send('Lỗi máy chủ rùi!');
        }
    }
}

module.exports = AuthController;