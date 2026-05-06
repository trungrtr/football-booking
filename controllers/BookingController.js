const BookingModel = require('../models/BookingModel');
const SanBongModel = require('../models/SanBongModel');

class BookingController {

    // 1. Hàm hiển thị form đặt sân
    static async hienThiTrangDatSan(req, res) {
        try {
            const maSan = req.query.maSan || req.query.masan; 

            let thongTinSan = null;
            if (maSan) {
                thongTinSan = await SanBongModel.layThongTinChiTietSan(maSan);
            }

            const danhSachKhungGio = await BookingModel.layDanhSachKhungGio();

            res.render('booking/dat-san', {
                title: 'Đặt Sân Bóng - MVP Booking',
                layout: 'main',
                user: req.session.nguoiDungHienTai,
                thongTinSan: thongTinSan,
                danhSachKhungGio: danhSachKhungGio 
            });
        } catch (error) {
            console.error('Lỗi hiển thị trang đặt sân:', error);
            res.status(500).send('Lỗi khi tải trang đặt sân!');
        }
    }

    // 2. Hàm xử lý khi chốt đơn (ĐÃ TRANG BỊ LÁ CHẮN CHỐNG TRÙNG LỊCH)
    static async xuLyDatSan(req, res) {
        try {
            const { maSan, ngayDat, maKhungGio, ghiChu, giaTaiThoiDiem } = req.body; 
            
            if (!maSan) {
                return res.status(400).send("Lỗi: Không tìm thấy mã sân bóng. Vui lòng chọn lại sân từ trang chủ!");
            }

            // 🛡️ LÁ CHẮN THÉP: Gọi ông Thủ kho để kiểm tra trùng lịch trước khi tạo đơn
            const daCoNguoiDat = await BookingModel.kiemTraTrungLich(maSan, ngayDat, maKhungGio);
            
            if (daCoNguoiDat) {
                // Trả về một giao diện báo lỗi tinh tế, giữ chân khách hàng
                return res.send(`
                    <div style="background-color: #f8f9fa; min-height: 100vh; display: flex; align-items: center; justify-content: center; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
                        <div style="background: white; padding: 40px; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); text-align: center; max-width: 500px;">
                            <div style="font-size: 50px; margin-bottom: 15px;">⏱️</div>
                            <h2 style="color: #e74c3c; margin-top: 0; font-size: 1.8rem;">Rất tiếc, sân đã được đặt!</h2>
                            <p style="color: #7f8c8d; font-size: 1.1rem; line-height: 1.6;">
                                Khung giờ này vào ngày <strong style="color: #2c3e50;">${ngayDat}</strong> đã có một người nhanh tay hơn chốt mất rồi. Bạn vui lòng lùi lại một bước để chọn khung giờ khác nhé!
                            </p>
                            <button onclick="window.history.back()" style="margin-top: 25px; padding: 15px 30px; background: #3498db; color: white; border: none; border-radius: 10px; font-size: 1.1rem; font-weight: bold; cursor: pointer; transition: background 0.3s;" onmouseover="this.style.background='#2980b9'" onmouseout="this.style.background='#3498db'">
                                🔙 Quay lại chọn giờ khác
                            </button>
                        </div>
                    </div>
                `);
            }
            
            // ========================================================
            // NẾU VƯỢ QUA ĐƯỢC LÁ CHẮN (CHƯA AI ĐẶT), TIẾP TỤC CHỐT ĐƠN
            // ========================================================
            const maDonMoi = 'DH' + Date.now().toString().slice(-6);
            const maChiTietMoi = 'CT' + Date.now().toString().slice(-6);
            const maNguoiDung = req.session?.nguoiDungHienTai?.MaNguoiDung || 'ND01';
            
            const tongTien = parseInt(giaTaiThoiDiem) || 0;
            const giaThucTe = parseInt(giaTaiThoiDiem) || 0;

            await BookingModel.taoDatSan(
                maDonMoi,           
                maChiTietMoi,       
                maNguoiDung,        
                tongTien,           
                ghiChu || '',       
                ngayDat,            
                giaThucTe,          
                maKhungGio,         
                maSan               
            );

            console.log("✅ Đã chốt đơn thành công! Mã đơn của bạn là:", maDonMoi);
            res.send(`
                <div style="text-align: center; font-family: sans-serif; padding: 50px;">
                    <h1 style="color: #27ae60;">🎉 ĐẶT SÂN THÀNH CÔNG RỰC RỠ!</h1>
                    <p style="font-size: 1.2rem; color: #7f8c8d;">Mã hóa đơn của bạn: <strong style="color: #2c3e50;">${maDonMoi}</strong></p>
                    <a href="/" style="display: inline-block; margin-top: 20px; padding: 10px 20px; background: #27ae60; color: white; text-decoration: none; border-radius: 8px;">Về trang chủ</a>
                </div>
            `); 

        } catch (error) {
            console.error("🔴 Lỗi vỡ ống nước tại Controller:", error);
            res.status(500).send("Có lỗi xảy ra trong quá trình chốt đơn!");
        }
    }

    // 3. Hàm hiển thị lịch sử đặt sân
    static async hienThiLichSuDatSan(req, res) {
        try {
            const maNguoiDung = req.session?.nguoiDungHienTai?.MaNguoiDung;

            if (!maNguoiDung) {
                return res.redirect('/dang-nhap');
            }

            const lichSuDatSan = await BookingModel.layDatSanTheoNguoiDung(maNguoiDung);

            res.render('booking/lich-su', {
                title: 'Lịch sử đặt sân - MVP Booking',
                layout: 'main',
                user: req.session.nguoiDungHienTai,
                danhSachDatSan: lichSuDatSan
            });
        } catch (error) {
            console.error('Lỗi hiển thị lịch sử đặt sân:', error);
            res.status(500).send('Lỗi khi tải lịch sử đặt sân!');
        }
    }
}

module.exports = BookingController;