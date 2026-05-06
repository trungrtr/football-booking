-- ============================================
-- SCRIPT KIỂM TRA VÀ TẠO CÁC BẢNG DỮ LIỆU CHO HỆ THỐNG ĐẶT SÂN
-- ============================================

-- 1. KIỂM TRA BẢNG DONDATSAN (Đơn đặt sân)
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'DONDATSAN')
BEGIN
    CREATE TABLE DONDATSAN (
        MaDon VARCHAR(20) PRIMARY KEY,
        NgayTaoDon DATETIME DEFAULT GETDATE(),
        TongTien INT NOT NULL,
        GhiChu NVARCHAR(500),
        TrangThaiDon NVARCHAR(50) DEFAULT N'ChoThanhToan',
        MaNguoiDung VARCHAR(20) NOT NULL,
        FOREIGN KEY (MaNguoiDung) REFERENCES NGUOIDUNG(MaNguoiDung)
    );
    PRINT '✅ Đã tạo bảng DONDATSAN';
END
ELSE
BEGIN
    PRINT 'ℹ️ Bảng DONDATSAN đã tồn tại';
END

-- 2. KIỂM TRA BẢNG CHITIETDATSAN (Chi tiết đặt sân)
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'CHITIETDATSAN')
BEGIN
    CREATE TABLE CHITIETDATSAN (
        MaChiTiet VARCHAR(20) PRIMARY KEY,
        NgayDat DATE NOT NULL,
        GiaTaiThoiDiemDat INT NOT NULL,
        MaKhungGio VARCHAR(20) NOT NULL,
        MaSan VARCHAR(20) NOT NULL,
        MaDon VARCHAR(20) NOT NULL,
        FOREIGN KEY (MaSan) REFERENCES SANBONG(MaSan),
        FOREIGN KEY (MaDon) REFERENCES DONDATSAN(MaDon)
    );
    PRINT '✅ Đã tạo bảng CHITIETDATSAN';
END
ELSE
BEGIN
    PRINT 'ℹ️ Bảng CHITIETDATSAN đã tồn tại';
END

-- 3. KIỂM TRA BẢNG KHUNGGIO (Khung giờ)
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'KHUNGGIO')
BEGIN
    CREATE TABLE KHUNGGIO (
        MaKhungGio VARCHAR(20) PRIMARY KEY,
        GioBatDau TIME NOT NULL,
        GioKetThuc TIME NOT NULL,
        TrangThai NVARCHAR(50) DEFAULT N'HoatDong'
    );

    -- Thêm dữ liệu mẫu cho khung giờ
    INSERT INTO KHUNGGIO (MaKhungGio, GioBatDau, GioKetThuc) VALUES
    ('KG01', '17:00', '18:00'),
    ('KG02', '18:30', '19:30'),
    ('KG03', '20:00', '21:00');

    PRINT '✅ Đã tạo bảng KHUNGGIO và thêm dữ liệu mẫu';
END
ELSE
BEGIN
    PRINT 'ℹ️ Bảng KHUNGGIO đã tồn tại';
END

-- 4. KIỂM TRA DỮ LIỆU TRONG CÁC BẢNG
PRINT '';
PRINT '===========================================';
PRINT 'KIỂM TRA DỮ LIỆU TRONG CÁC BẢNG';
PRINT '===========================================';

-- Kiểm tra dữ liệu trong bảng DONDATSAN
DECLARE @countDon INT;
SELECT @countDon = COUNT(*) FROM DONDATSAN;
PRINT 'Số lượng đơn đặt sân: ' + CAST(@countDon AS VARCHAR);

-- Kiểm tra dữ liệu trong bảng CHITIETDATSAN
DECLARE @countChiTiet INT;
SELECT @countChiTiet = COUNT(*) FROM CHITIETDATSAN;
PRINT 'Số lượng chi tiết đặt sân: ' + CAST(@countChiTiet AS VARCHAR);

-- Kiểm tra dữ liệu trong bảng KHUNGGIO
DECLARE @countKhungGio INT;
SELECT @countKhungGio = COUNT(*) FROM KHUNGGIO;
PRINT 'Số lượng khung giờ: ' + CAST(@countKhungGio AS VARCHAR);

-- Kiểm tra dữ liệu trong bảng SANBONG
DECLARE @countSan INT;
SELECT @countSan = COUNT(*) FROM SANBONG;
PRINT 'Số lượng sân bóng: ' + CAST(@countSan AS VARCHAR);

-- Kiểm tra dữ liệu trong bảng NGUOIDUNG
DECLARE @countNguoiDung INT;
SELECT @countNguoiDung = COUNT(*) FROM NGUOIDUNG;
PRINT 'Số lượng người dùng: ' + CAST(@countNguoiDung AS VARCHAR);

PRINT '';
PRINT '✅ Hoàn thành kiểm tra và tạo các bảng dữ liệu!';