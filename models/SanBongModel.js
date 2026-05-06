const { sql, connectDB } = require('../config/db');

class SanBongModel {

    // ==========================================
    // 1. DÀNH CHO ADMIN (Thấy toàn bộ cơ ngơi)
    // ==========================================
    static async layDanhSachChoAdmin() {
        try {
            const pool = await connectDB();
            // Lấy TẤT CẢ các sân, không phân biệt trạng thái
            const query = `
                SELECT s.MaSan, s.TenSan, cs.TenCoSo, ls.TenLoaiSan, s.TrangThai, s.LinkAnh
                FROM SANBONG s
                INNER JOIN COSO cs ON s.MaCoSo = cs.MaCoSo
                INNER JOIN LOAISAN ls ON s.MaLoaiSan = ls.MaLoaiSan
                ORDER BY s.MaSan ASC
            `;
            const result = await pool.request().query(query);
            return result.recordset;
        } catch (error) {
            console.error('🔴 LỖI MODEL ADMIN:', error);
            throw error;
        }
    }

    // ==========================================
    // 2. DÀNH CHO KHÁCH HÀNG (Chỉ thấy sân Đang Hoạt Động)
    // ==========================================
    static async layDanhSachTrangChu(dieuKienLoc = {}) {
        try {
            // TRẠM 2: Báo hiệu Lễ tân đã đi thang máy xuống tới Kho
            console.log("👉 [TRẠM 2] Model đang mở cửa kho SQL Server...");
            
            const { sql, connectDB } = require('../config/db');
            const pool = await connectDB(); // Nếu kết nối DB lỗi, nó sẽ văng ngay tại dòng này!
            
            const query = `
                SELECT MaSan, TenSan, LinkAnh, MaCoSo, MaLoaiSan 
                FROM SANBONG
            `;
            const result = await pool.request().query(query);
            
            console.log("🔥 MÁY X-QUANG KHO DỮ LIỆU:", result.recordset);
            
            return result.recordset;
        } catch (error) {
            console.error('🔴 [LỖI TRẠM 2] Kho cháy / DB sập:', error);
            return [];
        }
    }
    static async layThongTinChiTietSan(maSan) {
        // Gọi kết nối Database (Đảm bảo file này đã import connectDB và sql ở trên cùng nhé)
        const { sql, connectDB } = require('../config/db'); 
        
        const pool = await connectDB();
        const query = `
            SELECT s.*, cs.TenCoSo, cs.DiaChi, ls.TenLoaiSan
            FROM SANBONG s
            JOIN COSO cs ON s.MaCoSo = cs.MaCoSo
            JOIN LOAISAN ls ON s.MaLoaiSan = ls.MaLoaiSan
            WHERE s.MaSan = @MaSan
        `;
        const result = await pool.request()
            .input('MaSan', sql.VarChar, maSan)
            .query(query);
            
        // Trả về đúng 1 bản ghi đầu tiên (vì mỗi sân chỉ có 1 chi tiết)
        return result.recordset[0]; 
    }
}

module.exports = SanBongModel;