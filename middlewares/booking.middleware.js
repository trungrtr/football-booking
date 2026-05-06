// middlewares/booking.middleware.js
const KiemTraDatSan = (req, res, next) => {
    const { ngayDat, maKhungGio, maSan } = req.body;
    
    // Kiểm tra dữ liệu rỗng
    if (!ngayDat || !maKhungGio || !maSan) {
        return res.status(400).send('Vui lòng chọn đầy đủ Sân, Ngày và Khung giờ!');
    }

    // Kiểm tra đặt sân trong quá khứ
    const homNay = new Date();
    homNay.setHours(0, 0, 0, 0); // Reset về đầu ngày
    const ngayKhachChon = new Date(ngayDat);

    if (ngayKhachChon < homNay) {
        return res.status(400).send('Lỗi: Không thể du hành thời gian để đặt sân trong quá khứ!');
    }

    next(); // Dữ liệu ngon lành, cho qua!
};

module.exports = { KiemTraDatSan };