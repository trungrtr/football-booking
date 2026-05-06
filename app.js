// =========================================================
// 1. NHẬP KHẨU CÔNG CỤ (Khai báo tất cả thư viện ở trên cùng)
// =========================================================
const express = require('express');
const exphbs = require('express-handlebars');
const path = require('path');
const session = require('express-session');
const { connectDB } = require('./config/db.js'); //[cite: 1]
const HomeController = require('./controllers/HomeController');
const authRoutes = require('./routes/auth.routes'); //[cite: 1]
const adminRoutes = require('./routes/admin.routes'); //[cite: 1]
const managerRoutes = require('./routes/manager.routes'); //[cite: 1]
const bookingRoutes = require('./routes/booking.routes'); //[cite: 1]
const passUserToView = require('./middlewares/viewMiddleware'); //[cite: 1]

// Khởi tạo ứng dụng Express
const app = express(); //[cite: 1]
const port = 2006; //[cite: 1]

// =========================================================
// 2. NHỮNG BỘ LỌC CỐT LÕI (Phải đứng trước mọi thứ)
// =========================================================

// Cấu hình đọc dữ liệu từ Form (Body Parser) - Đưa lên đây để các Route đọc được req.body
app.use(express.json()); //[cite: 1]
app.use(express.urlencoded({ extended: true })); //[cite: 1]

// Cỗ máy cấp phát vòng tay VIP (Session)
app.use(session({
    secret: 'ChungTaCuaHienTai', //[cite: 1]
    resave: false,               //[cite: 1]
    saveUninitialized: true,     //[cite: 1]
    cookie: { secure: false }    //[cite: 1]
}));

// Trạm Lễ tân: Gắn thông tin User từ Session vào mọi View (Sau khi đã có Session)
app.use(passUserToView); //[cite: 1]

// =========================================================
// 3. CẤU HÌNH GIAO DIỆN & TÀI NGUYÊN (View Engine & Static Files)
// =========================================================

// Cấu hình thư mục tĩnh (Chỉ gọi 1 lần duy nhất)
app.use(express.static(path.join(__dirname, 'public'))); //[cite: 1]

// Cấu hình Template Engine (Handlebars)
app.engine('.hbs', exphbs.engine({
    extname: '.hbs', //[cite: 1]
    defaultLayout: 'main', //[cite: 1]
    layoutsDir: path.join(__dirname, 'views/layouts'), //[cite: 1]
    helpers: { //[cite: 1]
        eq: (a, b) => a === b, //[cite: 1]
        neq: (a, b) => a !== b, // Not equal helper
        or: (a, b) => a || b //[cite: 1]
    }
}));
app.set('view engine', '.hbs'); //[cite: 1]
app.set('views', path.join(__dirname, 'views')); //[cite: 1]

// =========================================================
// 4. PHÂN LUỒNG GIAO THÔNG (Routes)
// =========================================================

// Route Trang chủ
app.get('/', HomeController.hienThiTrangChu);

// Các Route nghiệp vụ
app.use('/booking', bookingRoutes); //[cite: 1]
app.use('/admin', adminRoutes); //[cite: 1]
app.use('/manager', managerRoutes); //[cite: 1]
app.use('/', authRoutes); //[cite: 1]

// =========================================================
// 5. KHỞI ĐỘNG HỆ THỐNG
// =========================================================

connectDB(); //[cite: 1]

app.listen(port, () => { //[cite: 1]
    console.log(` http://localhost:${port}`); //[cite: 1]
});