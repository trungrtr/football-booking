class AuthMiddleware {
    // 1. Chốt chặn 1: Kiểm tra xem có đeo vòng tay (Đã đăng nhập) chưa?
    static yeuCauDangNhap(req, res, next) {
        if (req.session && req.session.nguoiDungHienTai) {
            next(); // Có vòng tay, cho đi tiếp
        } else {
            res.redirect('/dang-nhap'); // Chưa có vòng thì mời ra quầy Đăng nhập
        }
    }

    // 2. Chốt chặn 2: Kiểm tra xem có phải SẾP TỔNG không?
    static yeuCauQuyenAdmin(req, res, next) {
        const user = req.session.nguoiDungHienTai;
        console.log('🔍 Kiểm tra quyền Admin:', user);

        // KIỂM TRA LUẬT MỚI: Thuộc tính VaiTro phải là chữ 'Admin' hoặc 'Quản trị viên'
        if (user && (user.MaVaiTro === 'VT01' || user.VaiTro === 'Admin' || user.VaiTro === 'Quản trị viên')) {
            next(); // Đúng là Sếp, mời Sếp vào phòng Điều hành!
        } else {
            // Không phải Sếp, vứt cho cái biển cảnh báo đỏ chót
            res.status(403).send(`
                <div style="text-align: center; margin-top: 100px; font-family: sans-serif;">
                    <h1 style="color: #e74c3c;">🛑 CẢNH BÁO: KHU VỰC CẤM! BẠN KHÔNG CÓ QUYỀN TRUY CẬP. 🛑</h1>
                    <a href="/" style="text-decoration: none; color: #3498db; font-weight: bold; margin-top: 20px; display: inline-block;">⬅ Quay lại Trang chủ</a>
                </div>
            `);
        }
    }

    // 3. Chốt chặn 3: Kiểm tra xem có phải QUẢN LÝ CƠ SỞ không?
    static yeuCauQuyenManager(req, res, next) {
        const user = req.session.nguoiDungHienTai;

        console.log('🔍 Kiểm tra quyền Manager:', user);

        // ⚡ GIẢI PHÁP: Kiểm tra dựa vào MaVaiTro hoặc tên VaiTro từ Database của em
        // Em có thể in log console.log(user) ra xem biến quyền của em tên chính xác là gì.
        // Ở đây anh giả định nó lưu ở MaVaiTro là 'VT02' HOẶC VaiTro là 'Quản lý cơ sở'
        if (user && (user.MaVaiTro === 'VT03' || user.VaiTro === 'Quản lý cơ sở' || user.VaiTro === 'QuanlyCS' || user.VaiTro === 'QuanLy')) {
            next(); 
        } else {
            console.log('❌ Không có quyền Manager. Dữ liệu user:', user);
            res.status(403).send(`
                <div style="text-align: center; margin-top: 100px; font-family: sans-serif;">
                    <h1 style="color: #e74c3c;">🛑 CẢNH BÁO: KHU VỰC CẤM! BẠN KHÔNG CÓ QUYỀN TRUY CẬP. 🛑</h1>
                    <p style="color: #7f8c8d;">Vai trò hiện tại của bạn không đủ điều kiện.</p>
                    <a href="/" style="text-decoration: none; color: #3498db; font-weight: bold; margin-top: 20px; display: inline-block;">⬅ Quay lại Trang chủ</a>
                </div>
            `);
        }
    }

    // 4. Chốt chặn 4: Kiểm tra xem có phải Admin HOẶC Manager không?
    static yeuCauQuyenAdminHoacManager(req, res, next) {
        const user = req.session.nguoiDungHienTai;

        if (user && (user.VaiTro === 'Admin' || user.VaiTro === 'Quản trị viên' || user.MaVaiTro === 'VT03' || user.VaiTro === 'Quản lý cơ sở' || user.VaiTro === 'QuanlyCS' || user.VaiTro === 'QuanLy')) {
            next();
        } else {
            res.status(403).send(`
                <div style="text-align: center; margin-top: 100px; font-family: sans-serif;">
                    <h1 style="color: #e74c3c;">🛑 CẢNH BÁO: KHU VỰC CẤM! BẠN KHÔNG CÓ QUYỀN TRUY CẬP. 🛑</h1>
                    <a href="/" style="text-decoration: none; color: #3498db; font-weight: bold; margin-top: 20px; display: inline-block;">⬅ Quay lại Trang chủ</a>
                </div>
            `);
        }
    }
}

module.exports = AuthMiddleware;