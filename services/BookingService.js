// services/BookingService.js
const BookingModel = require('../models/BookingModel');
const { taoMaDon } = require('../utils/bookingUtils');

class BookingService {
    static async xuLyDatSan(dữ_liệu_form, maNguoiDung) {
        const { maSan, ngayDat, maKhungGio, ghiChu } = dữ_liệu_form;

        // 1. Kiểm tra sân có ai hốt chưa?
        const biTrung = await BookingModel.kiemTraTrungLich(maSan, ngayDat, maKhungGio);
        if (biTrung) {
            throw new Error('Rất tiếc! Khung giờ này vừa có người nhanh tay đặt mất rồi.');
        }

        // 2. Tính toán mã và giá tiền (Giá tạm fix cứng để demo, thực tế lấy từ bảng GIASAN)
        const giaTien = 200000; 
        const maDon = taoMaDon('DH'); // VD: DH748291
        const maChiTiet = taoMaDon('CT'); 

        // 3. Ra lệnh cho Model lưu vào Database
        await BookingModel.taoDatSan(maDon, maChiTiet, maNguoiDung, giaTien, ghiChu, ngayDat, giaTien, maKhungGio, maSan);

        return { thanhCong: true, maDon: maDon };
    }
}
module.exports = BookingService;