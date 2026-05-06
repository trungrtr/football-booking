const { sql, connectDB } = require('../config/db');

class ManagerModel {
    // 0. Lấy thống kê cho Dashboard
    static async layThongKeDashboard() {
        try {
            const pool = await connectDB();

            // Đơn chờ duyệt
            const queryChoDuyet = `
                SELECT COUNT(*) as SoLuong
                FROM DONDATSAN
                WHERE TrangThaiDon = 'ChoThanhToan' OR TrangThaiDon = 'Chờ Duyệt'
            `;
            const resultChoDuyet = await pool.request().query(queryChoDuyet);
            const donChoDuyet = resultChoDuyet.recordset[0].SoLuong;

            // Đơn đã duyệt
            const queryDaDuyet = `
                SELECT COUNT(*) as SoLuong
                FROM DONDATSAN
                WHERE TrangThaiDon = 'Đã Duyệt'
            `;
            const resultDaDuyet = await pool.request().query(queryDaDuyet);
            const donDaDuyet = resultDaDuyet.recordset[0].SoLuong;

            // Đơn từ chối
            const queryTuChoi = `
                SELECT COUNT(*) as SoLuong
                FROM DONDATSAN
                WHERE TrangThaiDon = 'Từ Chối'
            `;
            const resultTuChoi = await pool.request().query(queryTuChoi);
            const donTuChoi = resultTuChoi.recordset[0].SoLuong;

            // Doanh thu tháng (tính tổng đơn đã duyệt trong tháng hiện tại)
            const queryDoanhThu = `
                SELECT ISNULL(SUM(TongTien), 0) as TongTien
                FROM DONDATSAN
                WHERE TrangThaiDon = 'Đã Duyệt'
                AND MONTH(NgayTaoDon) = MONTH(GETDATE())
                AND YEAR(NgayTaoDon) = YEAR(GETDATE())
            `;
            const resultDoanhThu = await pool.request().query(queryDoanhThu);
            const doanhThu = resultDoanhThu.recordset[0].TongTien / 1000000; // Chuyển sang triệu

            return {
                donChoDuyet: donChoDuyet,
                donDaDuyet: donDaDuyet,
                donTuChoi: donTuChoi,
                doanhThu: doanhThu.toFixed(1)
            };
        } catch (error) {
            console.error('🔴 Lỗi lấy thống kê dashboard:', error);
            return {
                donChoDuyet: 0,
                donDaDuyet: 0,
                donTuChoi: 0,
                doanhThu: 0
            };
        }
    }

    // 1. Lấy toàn bộ danh sách đơn đặt sân (Bức tranh toàn cảnh)
    static async layDanhSachDonDat() {
        try {
            const pool = await connectDB();
            const query = `
                SELECT
                    d.MaDon, d.NgayTaoDon, d.TongTien, d.TrangThaiDon,
                    c.NgayDat, s.TenSan, k.GioBatDau, k.GioKetThuc,
                    n.HoTen AS NguoiDat, n.SoDienThoai
                FROM DONDATSAN d
                INNER JOIN CHITIETDATSAN c ON d.MaDon = c.MaDon
                INNER JOIN SANBONG s ON c.MaSan = s.MaSan
                INNER JOIN KHUNGGIO k ON c.MaKhungGio = k.MaKhungGio
                INNER JOIN NGUOIDUNG n ON d.MaNguoiDung = n.MaNguoiDung
                ORDER BY d.NgayTaoDon DESC
            `;
            const result = await pool.request().query(query);
            return result.recordset;
        } catch (error) {
            console.error('🔴 Lỗi lấy danh sách đơn quản lý:', error);
            throw error;
        }
    }

    // 2. Quyền lực tối thượng: Cập nhật trạng thái đơn (Duyệt / Từ chối)
    static async capNhatTrangThaiDon(maDon, trangThaiMoi) {
        try {
            const pool = await connectDB();
            const query = `
                UPDATE DONDATSAN
                SET TrangThaiDon = @TrangThaiMoi
                WHERE MaDon = @MaDon
            `;
            await pool.request()
                .input('TrangThaiMoi', sql.NVarChar, trangThaiMoi)
                .input('MaDon', sql.VarChar, maDon)
                .query(query);
            return true;
        } catch (error) {
            console.error('🔴 Lỗi cập nhật trạng thái đơn:', error);
            throw error;
        }
    }

    // 3. Lấy danh sách sân của cơ sở
    static async layDanhSachSanCuaCoSo(maCoSo) {
        try {
            const pool = await connectDB();
            const query = `
                SELECT s.MaSan, s.TenSan, cs.TenCoSo, ls.TenLoaiSan, s.TrangThai, s.LinkAnh
                FROM SANBONG s
                INNER JOIN COSO cs ON s.MaCoSo = cs.MaCoSo
                INNER JOIN LOAISAN ls ON s.MaLoaiSan = ls.MaLoaiSan
                WHERE s.MaCoSo = @MaCoSo
                ORDER BY s.MaSan ASC
            `;
            const result = await pool.request()
                .input('MaCoSo', sql.VarChar, maCoSo)
                .query(query);
            return result.recordset;
        } catch (error) {
            console.error('🔴 Lỗi lấy danh sách sân của cơ sở:', error);
            throw error;
        }
    }
}

module.exports = ManagerModel;