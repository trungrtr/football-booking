const sql = require('mssql');
require('dotenv').config(); // Lệnh này giúp Node.js đọc được file .env

// Lấy thông tin từ két sắt .env
const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    options: {
        encrypt: true, // Mã hóa dữ liệu truyền đi
        trustServerCertificate: true // Bỏ qua lỗi SSL khi chạy local
    }
};

let poolPromise;

// Hàm kết nối DB
const connectDB = async () => {
    try {
        if (!poolPromise) {
            console.log('🔄 Đang kết nối tới SQL Server...');
            // Khởi tạo Connection Pool
            poolPromise = await sql.connect(dbConfig);
            console.log('✅ Đã kết nối SQL Server thành công!');
        }
        return poolPromise;
    } catch (err) {
        console.error('❌ Lỗi kết nối SQL Server: ', err.message);
        process.exit(1); // Nếu lỗi DB thì dừng server luôn, không chạy tiếp
    }
};

module.exports = { connectDB, sql };