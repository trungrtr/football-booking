const { sql, connectDB } = require('../config/db');

class NguoiDungModel {
    
    // Đảm bảo chữ "static" phải nằm ở đây nhé!
    static async dangKyTaiKhoan(maND, hoTen, sdt, email, matKhau) {
        try {
            const pool = await connectDB();
            
            const checkEmail = await pool.request()
                .input('Email', sql.VarChar, email)
                .query('SELECT MaNguoiDung FROM NGUOIDUNG WHERE Email = @Email');
            
            if (checkEmail.recordset.length > 0) return false; 

            // Chú ý: Đưa MaNguoiDung trở lại, Vai trò Khách hàng giờ là 'VT02'
            const queryInsert = `
                INSERT INTO NGUOIDUNG (MaNguoiDung, HoTen, SoDienThoai, Email, MatKhau, MaVaiTro, TrangThai)
                VALUES (@MaND, @HoTen, @SDT, @Email, @MatKhau, 'VT02', N'HoatDong')
            `;

            await pool.request()
                .input('MaND', sql.VarChar, maND) 
                .input('HoTen', sql.NVarChar, hoTen) 
                .input('SDT', sql.VarChar, sdt)
                .input('Email', sql.VarChar, email)
                .input('MatKhau', sql.VarChar, matKhau)
                .query(queryInsert);

            return true; 
        } catch (error) {
            console.error('LỖI ĐĂNG KÝ MODEL:', error);
            throw error;
        }
    }

    // 2. MÓN ĐĂNG NHẬP (Lưu ý: Sửa TenVT thành TenVaiTro)
    static async dangNhapCach2(email, matKhau) {
        try {
            const pool = await connectDB();
            // Lần này ta viết SQL thuần luôn cho dễ tinh chỉnh, bỏ qua Procedure cũ
            const querySelect = `
                SELECT nd.MaNguoiDung, nd.HoTen, nd.Email, nd.MaVaiTro, vt.TenVaiTro as VaiTro
                FROM NGUOIDUNG nd
                INNER JOIN VAITRO vt ON nd.MaVaiTro = vt.MaVaiTro
                WHERE nd.Email = @Email AND nd.MatKhau = @MatKhau AND nd.TrangThai = N'HoatDong'
            `;
            
            const result = await pool.request()
                .input('Email', sql.VarChar, email)
                .input('MatKhau', sql.VarChar, matKhau)
                .query(querySelect); 
                
            return result.recordset[0];
        } catch (error) {
            console.error('LỖI ĐĂNG NHẬP MODEL:', error);
            throw error;
        }
    }

}



// Câu lệnh sinh tử: Bắt buộc phải có để các file khác lấy được Model này
module.exports = NguoiDungModel;