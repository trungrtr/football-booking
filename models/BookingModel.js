// models/BookingModel.js
const { sql, connectDB } = require('../config/db');

class BookingModel {
    // 1. Kiểm tra trùng lịch
    static async kiemTraTrungLich(maSan, ngayDat, maKhungGio) {
        const pool = await connectDB();
        const query = `
            SELECT COUNT(*) as SoLuong FROM CHITIETDATSAN 
            WHERE MaSan = @MaSan AND NgayDat = @NgayDat AND MaKhungGio = @MaKhungGio
        `;
        const result = await pool.request()
            .input('MaSan', sql.VarChar, maSan)
            .input('NgayDat', sql.Date, ngayDat)
            .input('MaKhungGio', sql.VarChar, maKhungGio)
            .query(query);
        
        return result.recordset[0].SoLuong > 0; // Trả về true nếu đã có người đặt
    }

    // 2. Lệnh tạo Đặt sân (Dùng Transaction để bảo vệ dữ liệu)
    static async taoDatSan(maDon, maChiTiet, maNguoiDung, tongTien, ghiChu, ngayDat, giaTaiThoiDiem, maKhungGio, maSan) {
        const pool = await connectDB();
        const query = `
            BEGIN TRY
                BEGIN TRAN;
                -- 1. Lưu vào bảng Hóa Đơn Tổng
                INSERT INTO DONDATSAN (MaDon, NgayTaoDon, TongTien, GhiChu, TrangThaiDon, MaNguoiDung)
                VALUES (@MaDon, GETDATE(), @TongTien, @GhiChu, N'ChoThanhToan', @MaNguoiDung);

                -- 2. Lưu vào bảng Chi Tiết Khung Giờ
                INSERT INTO CHITIETDATSAN (MaChiTiet, NgayDat, GiaTaiThoiDiemDat, MaKhungGio, MaSan, MaDon)
                VALUES (@MaChiTiet, @NgayDat, @Gia, @MaKhungGio, @MaSan, @MaDon);
                COMMIT TRAN;
            END TRY
            BEGIN CATCH
                ROLLBACK TRAN;
                THROW;
            END CATCH
        `;
        
        await pool.request()
            .input('MaDon', sql.VarChar, maDon)
            .input('TongTien', sql.Int, tongTien)
            .input('GhiChu', sql.NVarChar, ghiChu || '')
            .input('MaNguoiDung', sql.VarChar, maNguoiDung)
            .input('MaChiTiet', sql.VarChar, maChiTiet)
            .input('NgayDat', sql.Date, ngayDat)
            .input('Gia', sql.Int, giaTaiThoiDiem)
            .input('MaKhungGio', sql.VarChar, maKhungGio)
            .input('MaSan', sql.VarChar, maSan)
            .query(query);
    }

    // 3. Lấy lịch sử của 1 user
    static async layDatSanTheoNguoiDung(maNguoiDung) {
        const pool = await connectDB();
        const query = `
            SELECT d.MaDon, d.NgayTaoDon, d.TongTien, d.TrangThaiDon, 
                   c.NgayDat, s.TenSan, k.GioBatDau, k.GioKetThuc
            FROM DONDATSAN d
            INNER JOIN CHITIETDATSAN c ON d.MaDon = c.MaDon
            INNER JOIN SANBONG s ON c.MaSan = s.MaSan
            INNER JOIN KHUNGGIO k ON c.MaKhungGio = k.MaKhungGio
            WHERE d.MaNguoiDung = @MaNguoiDung
            ORDER BY d.NgayTaoDon DESC
        `;
        const result = await pool.request()
            .input('MaNguoiDung', sql.VarChar, maNguoiDung)
            .query(query);
        return result.recordset;
    }
    
    static async layDanhSachTrangChu() {
        const { sql, connectDB } = require('../config/db'); // Đảm bảo đã import
        try {
            const pool = await connectDB();
            const query = `
                SELECT s.MaSan, s.TenSan, s.LinkAnh, cs.TenCoSo, ls.TenLoaiSan
                FROM SANBONG s
                INNER JOIN COSO cs ON s.MaCoSo = cs.MaCoSo
                INNER JOIN LOAISAN ls ON s.MaLoaiSan = ls.MaLoaiSan
                WHERE s.TrangThai = N'HoatDong'
            `;
            const result = await pool.request().query(query);
            return result.recordset;
        } catch (error) {
            console.error('Lỗi lấy sân trang chủ:', error);
            throw error;
        }
    }
    static async layDanhSachKhungGio() {
        const pool = await connectDB();
        // Lấy danh sách khung giờ và mức giá tương ứng
        const query = `
            SELECT MaKhungGio, GioBatDau, GioKetThuc, ISNULL(GiaTien, 150000) AS GiaTien 
            FROM KHUNGGIO 
            ORDER BY GioBatDau
        `;
        const result = await pool.request().query(query);
        return result.recordset;
    }
}
module.exports = BookingModel;