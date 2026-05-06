/**
 * Middleware để truyền user session vào tất cả các view
 * Giúp header và footer có thể hiển thị thông tin user
 */

const passUserToView = (req, res, next) => {
    // Truyền user session vào tất cả các view
    res.locals.user = req.session.nguoiDungHienTai || null;

    // Debug: In ra user để kiểm tra
    if (req.session.nguoiDungHienTai) {
        console.log('👤 User đang đăng nhập:', req.session.nguoiDungHienTai.HoTen);
    } else {
        console.log('🔓 Chưa có user đăng nhập');
    }

    next();
};

module.exports = passUserToView;