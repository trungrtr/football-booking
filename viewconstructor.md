football-booking/
│
├── package.json         # (Đã có sẵn) Căn cước công dân của dự án
│
├── app.js               # (Tạo mới File) Trái tim của hệ thống, nơi khởi chạy server
├── .env                 # (Tạo mới File) "Két sắt" chứa mật khẩu Database, port...
│
├── config/              # (Tạo Folder)
│   └── db.js            #   (Tạo File) Cáp nối hệ thống với SQL Server
│
├── models/              # (Tạo Folder) Định nghĩa cấu trúc các bảng dữ liệu
├── services/            # (Tạo Folder) Não bộ xử lý tính toán (VD: Kiểm tra sân trùng giờ)
├── controllers/         # (Tạo Folder) Lễ tân nhận Request từ người dùng và trả Response
├── routes/              # (Tạo Folder) Bản đồ chỉ đường (URL nào đi vào Controller nào)
├── middlewares/         # (Tạo Folder) Bảo vệ an ninh (Kiểm tra xem đã đăng nhập chưa)
├── utils/               # (Tạo Folder) Các công cụ dùng chung (VD: Hàm đổi format tiền VNĐ)
│
├── views/               # (Tạo Folder) Giao diện Handlebars
│   ├── layouts/         #   (Tạo Folder) Chứa khung giao diện chung (Header, Footer)
│   │   └── main.hbs     #     (Tạo File) Bộ khung chính của mọi trang web
│   ├── partials/        #   (Tạo Folder) Các mảnh ghép giao diện nhỏ (Nút bấm, card)
│   └── home.hbs         #   (Tạo File) Giao diện trang chủ
│
└── public/              # (Tạo Folder) Tài nguyên tĩnh (Người dùng được phép thấy)
    ├── scss/            #   (Tạo Folder) Nơi bạn múa cọ viết SCSS nghệ thuật
    │   └── style.scss   #     (Tạo File) File SCSS chính
    ├── css/             #   (Tạo Folder) Nơi chứa file CSS sau khi SCSS tự động dịch ra
    ├── js/              #   (Tạo Folder) Javascript tạo hiệu ứng cho Frontend
    └── images/          #   (Tạo Folder) Hình ảnh logo, ảnh sân bóng...