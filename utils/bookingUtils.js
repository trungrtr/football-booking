// utils/bookingUtils.js
module.exports = {
    // Biến 100000 thành "100.000 ₫" cực đẹp
    formatTienTe: (soTien) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(soTien);
    },

    // Biến ngày giờ Database thành chuẩn Việt Nam (DD/MM/YYYY)
    formatNgayThang: (ngay) => {
        const d = new Date(ngay);
        return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`;
    },

    // Hàm tạo mã ngẫu nhiên cực ngầu (VD: HD-123456)
    taoMaDon: (tienTo) => {
        return tienTo + Math.floor(100000 + Math.random() * 900000);
    }
};