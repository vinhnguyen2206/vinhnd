# CNTaxTools Replica Website

Mã nguồn trang web tĩnh (Static Web) hoàn chỉnh mô phỏng cấu trúc, bố cục, màu sắc và tính năng tương đương trang [CNTaxTools.com](https://cntaxtools.com/).

## Cấu trúc thư mục
```
cntaxtools-replica/
├── index.html            # Trang chủ hoàn chỉnh chuẩn SEO & Schema.org
├── assets/
│   ├── css/
│   │   └── style.css     # CSS thiết kế hệ màu Teal/Mint/Navy, Dark Mode, Responsive
│   ├── js/
│   │   └── main.js       # Logic tương tác (Menu trượt, Tabs demo, FAQ accordion, Dock)
│   └── img/
│       └── logo.svg      # Logo vector chuẩn sắc nét
└── README.md
```

## Cách chạy thử trên máy tính (Local)
Mở terminal trong thư mục này và chạy:
```bash
python -m http.server 8000
```
Sau đó truy cập trình duyệt tại `http://localhost:8000`.

## Cách xuất bản lên GitHub Pages
1. Tạo một repository mới trên GitHub (chế độ Public).
2. Chạy lệnh:
```bash
git init
git add .
git commit -m "Khoi tao website CNTaxTools replica"
git branch -M main
git remote add origin https://github.com/<tai-khoan>/<ten-repo>.git
git push -u origin main
```
3. Vào **Settings** $\rightarrow$ **Pages** $\rightarrow$ Chọn nhánh `main` $\rightarrow$ **Save**. Trang web sẽ hoạt động ngay lập tức!
