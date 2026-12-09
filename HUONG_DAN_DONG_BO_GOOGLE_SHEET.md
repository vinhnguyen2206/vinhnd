# Hướng Dẫn Kết Nối GitHub Với Google Sheet Tự Động Cập Nhật Bài Viết

Mỗi khi bạn thêm hoặc sửa bài đăng trên website và đẩy (`push`) lên GitHub, **GitHub Actions** sẽ tự động gửi toàn bộ tiêu đề, chuyên mục, ngày đăng và link bài viết về **Google Sheet** của bạn.

---

## Bước 1: Tạo Google Sheet & Dán Mã Google Apps Script (Làm 1 lần)

1. Mở [Google Sheets](https://sheets.google.com) và tạo một bảng tính mới (ví dụ tên: **`Quan Ly Bai Viet - VinhND`**).
2. Trên thanh menu của Sheet, chọn **Tiện ích mở rộng (Extensions)** → **Apps Script**.
3. Xóa hết code mặc định trong file `Code.gs`, mở file [google_apps_script_sync_posts.gs](scripts/google_apps_script_sync_posts.gs) và copy **toàn bộ nội dung** dán vào `Code.gs`.
4. *(Tùy chọn)* Ở dòng `const SECRET_TOKEN = "VinhND_2026_Sync_Secret";`, bạn có thể giữ nguyên hoặc đổi sang mật khẩu riêng của bạn (miễn sao lát nữa nhập giống hệt vào GitHub Secret).
5. Bấm **Lưu (Ctrl + S)** → bấm nút **Triển khai (Deploy)** ở góc trên bên phải → chọn **Tùy chọn triển khai mới (New deployment)**.
6. Bấm biểu tượng bánh răng chọn loại **Ứng dụng web (Web app)**:
   - **Mô tả:** `Dong bo bai viet GitHub`
   - **Thực thi dưới dạng (Execute as):** **Tôi (Me)**
   - **Người có quyền truy cập (Who has access):** **Bất kỳ ai (Anyone)** *(chỉ ai có `SECRET_TOKEN` mới ghi được vào Sheet)*
7. Bấm **Triển khai (Deploy)** → cấp quyền cho tài khoản Google của bạn (*Nâng cao → Đi tới dự án (không an toàn) → Cho phép*) → **Copy đường dẫn Web App** (có dạng `https://script.google.com/macros/s/.../exec`).

---

## Bước 2: Gắn Link Vào GitHub Secrets (Bảo Mật Tuyệt Đối)

1. Mở kho lưu trữ GitHub của bạn: **https://github.com/vinhnguyen2206/vinhnd**
2. Vào **Settings** → menu trái chọn **Secrets and variables** → **Actions**.
3. Bấm **New repository secret** và tạo đủ **2 Secret** sau:
   - **Secret 1:**
     - Name: `GSHEET_WEBHOOK_URL`
     - Secret: *(Dán đường link `/exec` vừa copy ở Bước 1)*
   - **Secret 2:**
     - Name: `GSHEET_SECRET`
     - Secret: `VinhND_2026_Sync_Secret` *(hoặc chuỗi token bạn đã đặt ở dòng 13 file `Code.gs`)*

---

## Bước 3: Chạy Thử Lần Đầu Ngay Lập Tức

1. Trên GitHub, bấm sang tab **Actions** → chọn workflow **`Build SEO & Deploy GitHub Pages`** bên trái.
2. Bấm **`Run workflow`** → chọn nhánh `main` → bấm nút xanh **`Run workflow`**.
3. Sau khoảng 25–40 giây, quay lại **Google Sheet** của bạn — hệ thống sẽ tự tạo và định dạng sạch đẹp **8 Tab chuyên nghiệp**:
   - **`Thống Kê`**: Tổng số bài theo từng chuyên mục + link Website / Sitemap / Auto Tạo Hồ Sơ.
   - **`Tổng Hợp Tất Cả`**: Toàn bộ `45` bài (bài mới nhất nằm trên cùng), kèm sẵn 3 cột theo dõi **`Trạng thái đăng FB`**, **`Link bài Facebook`**, **`Ghi chú`** *(dữ liệu bạn điền ở 3 cột này được giữ nguyên khi đồng bộ bài mới!)*.
   - **`Hải Quan`**, **`Thuế & DVCQG`**, **`BHXH & Lao Động`**, **`Hóa Đơn Điện Tử`**, **`Chữ Ký Số & Kỹ Thuật`**, **`Bảng Giá Dịch Vụ`**.

---

> Từ các lần sau trở đi, bạn **không cần làm gì thêm**: chỉ cần báo tôi đăng bài mới lên GitHub là Google Sheet tự động cập nhật ngay!
