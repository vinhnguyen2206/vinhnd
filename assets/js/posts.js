/**
 * DANH SÁCH BÀI VIẾT CHUYÊN MÔN: THUẾ - BHXH - HÓA ĐƠN ĐIỆN TỬ
 * Tác giả / Biên soạn: VinhND (Hotline/Zalo: 0888 999 637)
 * 
 * HƯỚNG DẪN THÊM BÀI VIẾT MỚI:
 * Mỗi bài viết là một Object trong mảng dưới đây.
 * Chỉ cần copy một khối { ... } và thêm lên đầu danh sách!
 */

const CHUYEN_MUC_BAI_VIET = [
  "Tất cả",
  "Báo giá Chữ ký số",
  "Thuế & Kê khai",
  "BHXH & Lao động",
  "Hóa đơn điện tử",
  "Chữ ký số & Kỹ thuật"
];

const DANH_SACH_BAI_VIET = [
  {
    id: 8,
    tieuDe: "Báo giá Chữ ký số Viettel-CA (Cấp mới & Gia hạn) chiết khấu cao nhất 2026",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/logo.svg",
    tomTat: "Bảng giá Chữ ký số Viettel-CA dành cho Doanh nghiệp và Cá nhân (Gói 1 năm, 2 năm, 3 năm) đã có VAT và kèm thiết bị Token. Hỗ trợ kích hoạt cấp tốc 15 phút, cài đặt thuế, BHXH, hóa đơn 24/7.",
    noiDungChiTiet: `
      <p style="font-size: 1.05rem; line-height: 1.6; margin-bottom: 1.25rem;">
        <strong>Chữ ký số Viettel-CA</strong> là dịch vụ chứng thư số hàng đầu của Tập đoàn Công nghiệp - Viễn thông Quân đội (Viettel), được tin dùng bởi hơn 500.000 doanh nghiệp trên cả nước nhờ tính bảo mật quân sự, hạ tầng ổn định và khả năng tương thích 100% với hệ thống Thuế điện tử (eTax), Hải quan, BHXH, Đấu thầu và Cổng Dịch vụ công Quốc gia.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 12px 16px; border-radius: 6px; margin-bottom: 20px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ ƯU ĐÃI ĐỘC QUYỀN TỪ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh thêm bất kỳ chi phí nào!</span>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">1. BẢNG GIÁ VIETTEL-CA CHO TỔ CHỨC / DOANH NGHIỆP</h3>
      <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 10px;"><em>(Phù hợp cho Doanh nghiệp, Hộ kinh doanh, Chi nhánh, Đơn vị hành chính sự nghiệp)</em></p>

      <div style="overflow-x: auto; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 550px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Gói Cước Viettel-CA</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giá Niêm Yết</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giảm Giá</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: var(--mint); font-weight: 700;">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600;">Cấp mới 1 năm (Kèm USB Token)</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.792.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-711.704đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.080.296đ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600;">Cấp mới 2 năm (Kèm USB Token)</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.691.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.119.417đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.571.583đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 3 năm (Kèm USB Token) 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">3.052.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.243.370đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.1rem;">1.808.630đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600;">Gia hạn 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.252.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-376.704đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">875.296đ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600;">Gia hạn 2 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.151.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-834.417đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.316.583đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.856.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.121.778đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.1rem;">1.734.222đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">2. BẢNG GIÁ VIETTEL-CA CHO CÁ NHÂN</h3>
      <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 10px;"><em>(Dành cho Cá nhân, Giám đốc, Kế toán trưởng ký văn bản, hợp đồng, chứng từ điện tử cá nhân)</em></p>

      <div style="overflow-x: auto; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 550px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Gói Cước Cá Nhân</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giá Niêm Yết</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giảm Giá</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: var(--mint); font-weight: 700;">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600;">Cấp mới 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.026.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-239.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">787.000đ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600;">Cấp mới 2 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.366.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-334.185đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.031.815đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.544.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-336.370đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.1rem;">1.207.630đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600;">Gia hạn 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">486.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-79.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">407.000đ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600;">Gia hạn 2 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">826.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-104.185đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">721.815đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.166.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-119.370đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.1rem;">1.046.630đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">3. THỦ TỤC & QUY TRÌNH KÍCH HOẠT NHANH TRONG 15 PHÚT</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký dịch vụ (ký và đóng dấu).</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ hỗ trợ ký gia hạn từ xa qua UltraViewer trong 5 phút.</li>
        <li><strong>Hỗ trợ kỹ thuật toàn diện sau khi cấp/gia hạn:</strong> Kỹ thuật sẽ cập nhật chứng thư số mới lên cổng <strong>Thuế điện tử eTax, Cổng Dịch vụ công, Phần mềm Hóa đơn điện tử, Phần mềm BHXH, Hệ thống Hải quan & Mạng Đấu thầu Quốc gia</strong> đảm bảo việc nộp tờ khai và xuất hóa đơn không bị gián đoạn.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 20px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.2rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN VIETTEL-CA NGAY HÔM NAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 16px;">Xuất hóa đơn VAT đầy đủ của Viettel · Bảo hành thiết bị Token trọn thời gian sử dụng</p>
        <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
          <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 10px 24px; font-size: 0.95rem;">
            <span>💬 Chat Zalo Đặt Mua: 0888 999 637</span>
          </a>
          <a href="tel:0888999637" class="btn btn-outline" style="padding: 10px 24px; font-size: 0.95rem;">
            <span>📞 Hotline: 0888 999 637</span>
          </a>
        </div>
      </div>
    `
  },
  {
    id: 7,
    tieuDe: "Hướng dẫn đăng ký Mã số thuế & Người phụ thuộc (Mẫu 05-ĐKT-TH, 20-ĐKT-TH) qua Cổng Dịch vụ công Quốc gia mới nhất",
    chuDe: "Thuế & Kê khai",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/dvc/step1.png",
    tomTat: "Chi tiết các bước thực hiện đăng ký người phụ thuộc (NPT) và mã số thuế (MST) cá nhân tại Cổng Dịch vụ công Quốc gia (dichvucong.gov.vn) theo quy trình mới của cơ quan Thuế kèm hình ảnh minh họa từng bước.",
    noiDungChiTiet: `
      <div style="background: rgba(8, 127, 112, 0.08); padding: 14px 18px; border-radius: 10px; margin-bottom: 20px; border-left: 4px solid var(--brand);">
        <p style="margin: 0; font-weight: 700; color: var(--brand);">📢 THÔNG BÁO QUAN TRỌNG TỪ CƠ QUAN THUẾ:</p>
        <p style="margin: 6px 0 0; font-size: 0.95rem; line-height: 1.6;">Hiện nay, cơ quan Thuế đang triển khai chuyển đổi việc đăng ký Người phụ thuộc (NPT) và Mã số thuế (MST) cá nhân có ủy quyền sang thực hiện trực tiếp trên <strong>Cổng Dịch vụ công Quốc gia</strong> (<a href="https://dichvucong.gov.vn/" target="_blank" rel="noopener">dichvucong.gov.vn</a>).</p>
      </div>

      <p>Để giúp các anh chị kế toán và doanh nghiệp không bị bỡ ngỡ trong quá trình thao tác, <strong>VinhND</strong> hướng dẫn chi tiết quy trình kê khai trực tuyến kèm hình ảnh từng bước cụ thể dưới đây:</p>

      <h3>Bước 1: Tra cứu thủ tục hành chính trên Cổng DVC Quốc gia</h3>
      <ul>
        <li>Truy cập vào địa chỉ: <a href="https://dichvucong.gov.vn/" target="_blank" rel="noopener"><strong>https://dichvucong.gov.vn/</strong></a></li>
        <li>Đăng nhập bằng <strong>Tài khoản Doanh nghiệp</strong> (sử dụng Chữ ký số USB Token hoặc tài khoản VNeID Doanh nghiệp).</li>
        <li>Vào mục <strong>Thông tin và dịch vụ</strong> → chọn <strong>Thủ tục hành chính</strong>.</li>
        <li>Tại ô tìm kiếm, nhập một trong hai mã thủ tục sau:
          <ul>
            <li><code>1.008498</code> (Đăng ký người phụ thuộc giảm trừ gia cảnh)</li>
            <li><code>1.008503</code> (Đăng ký mã số thuế cá nhân)</li>
          </ul>
        </li>
        <li>Bấm <strong>Tìm kiếm</strong>. Ở danh sách kết quả, chọn đúng biểu mẫu dành cho doanh nghiệp / cơ quan chi trả thu nhập có ủy quyền:
          <ul>
            <li><strong>Mẫu 05-ĐKT-TH:</strong> Tờ khai đăng ký thuế tổng hợp cho cá nhân có thu nhập từ tiền lương, tiền công.</li>
            <li><strong>Mẫu 20-ĐKT-TH:</strong> Tờ khai đăng ký thuế tổng hợp người phụ thuộc của cá nhân có thu nhập từ tiền lương, tiền công.</li>
          </ul>
        </li>
      </ul>
      <img src="assets/img/dvc/step1.png" alt="Bước 1: Tra cứu mã thủ tục 1.008498 trên Cổng DVC Quốc gia" class="post-img-step">
      <p class="img-caption">Hình 1: Nhập mã thủ tục 1.008498 và chọn đúng mẫu 05-ĐKT-TH hoặc 20-ĐKT-TH dành cho Doanh nghiệp</p>

      <h3>Bước 2: Bắt đầu nộp hồ sơ trực tuyến</h3>
      <ul>
        <li>Sau khi chọn đúng biểu mẫu (Ví dụ: <em>20-ĐKT-TH - Tờ khai đăng ký người phụ thuộc</em>), hệ thống sẽ hiển thị trang thông tin dịch vụ công trực tuyến toàn trình do <strong>Cục Thuế - Bộ Tài chính</strong> thụ lý.</li>
        <li>Bấm vào nút màu cam: <strong>Nộp trực tuyến</strong> ở góc phải màn hình.</li>
      </ul>
      <img src="assets/img/dvc/step2.png" alt="Bước 2: Nhấn nút Nộp trực tuyến" class="post-img-step">
      <p class="img-caption">Hình 2: Chọn dịch vụ công và bấm "Nộp trực tuyến"</p>

      <h3>Bước 3: Nhập thông tin người phụ thuộc, Ký số và Nộp hồ sơ</h3>
      <ul>
        <li>Hệ thống tự động hiển thị phần <strong>Thông tin doanh nghiệp</strong> (Tên công ty, Mã số thuế).</li>
        <li>Tại mục <strong>3.1. Người phụ thuộc chưa có MST, đăng ký thuế, giảm trừ gia cảnh lần đầu</strong>:
          <ul>
            <li>Bấm <strong>Thêm dòng</strong> để nhập từng người, hoặc bấm <strong>Tải lên</strong> file mẫu Excel để tải danh sách hàng loạt.</li>
            <li>Điền đầy đủ: Họ và tên, Ngày tháng năm sinh, Quốc tịch, Số CCCD/Mã định danh cá nhân, Mối quan hệ với người nộp thuế, Thời điểm bắt đầu tính giảm trừ (Tháng/Năm).</li>
          </ul>
        </li>
        <li>Tích chọn vào ô cam kết: <em>"Tôi cam đoan số liệu khai trên là đúng và chịu trách nhiệm trước pháp luật về những số liệu đã khai."</em></li>
        <li>Cắm USB Token chữ ký số vào máy tính → Bấm nút <strong>Ký số và nộp hồ sơ</strong>.</li>
      </ul>
      <img src="assets/img/dvc/step3.png" alt="Bước 3: Điền thông tin, ký số và nộp hồ sơ" class="post-img-step">
      <p class="img-caption">Hình 3: Giao diện nhập liệu tờ khai 20-ĐKT-TH, tích cam kết và nhấn nút "Ký số và nộp hồ sơ"</p>

      <h3>Bước 4: Tra cứu và theo dõi trạng thái tiếp nhận hồ sơ</h3>
      <ul>
        <li>Sau khi nộp thành công, bạn vào mục <strong>Dịch vụ công của tôi</strong> (ở góc thông tin tài khoản doanh nghiệp).</li>
        <li>Chọn tab <strong>Hồ sơ chờ nộp</strong> hoặc <strong>Hồ sơ đang xử lý</strong> để xem mã hồ sơ (Ví dụ: <code>G12.18-...</code>).</li>
        <li>Tại đây, bạn có thể xem lại tài liệu, kiểm tra thông báo phản hồi của Cục Thuế hoặc chỉnh sửa nếu có yêu cầu bổ sung.</li>
      </ul>
      <img src="assets/img/dvc/step4.png" alt="Bước 4: Theo dõi hồ sơ trong mục Dịch vụ công của tôi" class="post-img-step">
      <p class="img-caption">Hình 4: Quản lý và theo dõi tiến độ giải quyết hồ sơ tại Cục Thuế trên Cổng DVC Quốc gia</p>

      <blockquote>
        <strong>LƯU Ý TỪ VINHND:</strong> Do Cổng Dịch Vụ Công Quốc Gia vừa được chuyển về Trung Tâm Dữ Liệu Quốc Gia và hệ thống đang trong giai đoạn triển khai thử nghiệm (test), đôi khi có thể xảy ra hiện tượng nghẽn mạng hoặc lỗi ký số.<br><br>
        Nếu gặp sự cố trong quá trình nộp hồ sơ hoặc cần hỗ trợ cài đặt môi trường chữ ký số, quý doanh nghiệp và kế toán vui lòng liên hệ trực tiếp: <strong>VinhND - Hotline / Zalo: 0888 999 637</strong> để được xử lý nhanh nhất!
      </blockquote>
    `
  },
  {
    id: 6,
    tieuDe: "Tổng hợp các nhà mạng Chữ ký số uy tín tại Việt Nam & Hướng dẫn cấp mới, gia hạn tối ưu chi phí",
    chuDe: "Chữ ký số & Kỹ thuật",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/logo.svg",
    tomTat: "So sánh các thương hiệu Chữ ký số Viettel, VNPT, FPT, BKAV, EasyCA, FastCA, NewCA... và giải pháp chữ ký số HSM/Cloud CA cho doanh nghiệp và kế toán.",
    noiDungChiTiet: `
      <p>Hiện nay trên thị trường Việt Nam có nhiều đơn vị cung cấp dịch vụ chứng thực chữ ký số công cộng (CA). Mỗi nhà mạng đều có thế mạnh riêng về độ ổn định, hạ tầng máy chủ và chính sách hỗ trợ kỹ thuật.</p>

      <h3>1. Các nhà mạng Chữ ký số phổ biến nhất hiện nay</h3>
      <ul>
        <li><strong>Nhóm nhà mạng lớn:</strong> Viettel-CA, VNPT-CA, FPT-CA, BKAV-CA — Độ uy tín cao, hệ thống máy chủ mạnh, tích hợp sâu với các dịch vụ viễn thông.</li>
        <li><strong>Nhóm tối ưu chi phí & thủ tục nhanh:</strong> EasyCA, FastCA, NewCA, Vina-CA (Smartsign), EFY-CA, I-CA, NC-CA, TrustCA — Chiết khấu hấp dẫn, thủ tục kích hoạt nhanh trong 15-30 phút.</li>
        <li><strong>Chữ ký số tích hợp phần mềm:</strong> MISA eSign — Phù hợp cho doanh nghiệp đang sử dụng hệ sinh thái kế toán và hóa đơn của MISA.</li>
      </ul>

      <h3>2. Phân biệt USB Token và Chữ ký số từ xa (Cloud CA / HSM)</h3>
      <ul>
        <li><strong>USB Token:</strong> Thiết bị phần cứng cắm vào cổng USB máy tính. Thích hợp cho kế toán viên quản lý trực tiếp, tính bảo mật vật lý cao.</li>
        <li><strong>Cloud CA / HSM:</strong> Ký số trực tiếp trên điện thoại, máy tính bảng hoặc máy chủ đám mây mà không cần mang theo thiết bị USB. Rất tiện lợi cho giám đốc thường xuyên đi công tác ký duyệt hóa đơn và chứng từ mọi lúc mọi nơi.</li>
      </ul>

      <blockquote>
        <strong>Tư vấn & Báo giá chiết khấu tốt nhất:</strong> VinhND là đại lý cấp 1 phân phối chữ ký số tất cả các nhà mạng nêu trên. Hỗ trợ kích hoạt nhanh, xuất hóa đơn VAT đầy đủ và bảo hành thiết bị Token trong suốt thời gian sử dụng. Hotline / Zalo: <strong>0888 999 637</strong>.
      </blockquote>
    `
  },
  {
    id: 1,
    tieuDe: "Hướng dẫn xử lý lỗi Java thường gặp khi ký số tờ khai trên cổng Thuế điện tử eTax",
    chuDe: "Thuế & Kê khai",
    ngayDang: "28/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/logo.svg",
    tomTat: "Tổng hợp các lỗi Java không nhận chứng thư số, không hiện nút 'Ký điện tử' hoặc đứng màn hình khi nộp tờ khai qua eTax và cách cấu hình chuẩn xác.",
    noiDungChiTiet: `
      <p>Trong các kỳ nộp tờ khai thuế môn bài, thuế GTGT hay quyết toán thuế, lỗi Java và chữ ký số là trở ngại lớn nhất khiến kế toán không nộp được tờ khai đúng hạn.</p>
      
      <h3>1. Lỗi không hiển thị nút "Ký và nộp tờ khai"</h3>
      <p><strong>Nguyên nhân:</strong> Do trình duyệt chưa tải được tiện ích mở rộng <em>eTax Plugin</em> hoặc dịch vụ ký số nền (Signer Service) bị dừng.</p>
      <p><strong>Cách khắc phục:</strong></p>
      <ul>
        <li>Tải và cài đặt lại bộ công cụ <strong>eTaxSigner</strong> mới nhất do Tổng cục Thuế phát hành.</li>
        <li>Bấm phím <code>Windows + R</code>, gõ <code>services.msc</code>, tìm dịch vụ có tên <strong>eTaxSigner</strong> và chọn <strong>Restart</strong>.</li>
        <li>Nên sử dụng trình duyệt Google Chrome hoặc Microsoft Edge phiên bản 64-bit chuẩn.</li>
      </ul>

      <h3>2. Lỗi "Không tìm thấy chứng thư số" dù đã cắm USB Token</h3>
      <p><strong>Nguyên nhân:</strong> Máy tính chưa cài đặt Driver của hãng Token (Viettel, VNPT, BKAV, FastCA, EasyCA...) hoặc chân cắm USB tiếp xúc kém.</p>
      <p><strong>Cách khắc phục:</strong></p>
      <ul>
        <li>Vào <em>This PC</em>, mở ổ đĩa ảo của USB Token và chạy file <code>setup.exe</code> để cài đặt hoặc cập nhật Driver.</li>
        <li>Kiểm tra xem chứng thư số đã hết hạn chưa bằng cách mở phần mềm quản lý Token và xem ngày hết hạn (Valid to).</li>
      </ul>

      <blockquote>
        <strong>Hỗ trợ kỹ thuật:</strong> Nếu đã thử các bước trên nhưng vẫn chưa ký được, bạn có thể liên hệ trực tiếp <strong>VinhND - 0888 999 637</strong> để được hỗ trợ cấu hình máy từ xa qua UltraViewer / TeamViewer.
      </blockquote>
    `
  },
  {
    id: 2,
    tieuDe: "Quy trình phân loại và kiểm soát rủi ro hóa đơn điện tử đầu vào cho doanh nghiệp",
    chuDe: "Hóa đơn điện tử",
    ngayDang: "25/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/logo.svg",
    tomTat: "Phương pháp kiểm tra doanh nghiệp bỏ trốn, ngừng hoạt động, kiểm tra tính hợp lệ của tệp XML hóa đơn gốc và cách lưu trữ hóa đơn điện tử chuẩn quy định.",
    noiDungChiTiet: `
      <p>Việc doanh nghiệp nhận phải hóa đơn của các nhà cung cấp thuộc diện ngừng hoạt động, bỏ trốn hoặc có dấu hiệu mua bán hóa đơn bất hợp pháp có thể dẫn đến việc bị truy thu thuế GTGT và chi phí được trừ khi tính thuế TNDN.</p>
      
      <h3>1. Những điểm bắt buộc phải kiểm tra trên hóa đơn điện tử</h3>
      <ul>
        <li><strong>Tệp gốc có giá trị pháp lý là XML:</strong> Bản PDF chỉ là bản hiển thị. Cơ quan Thuế và kiểm toán chỉ kiểm tra chữ ký số trên tệp XML gốc.</li>
        <li><strong>Thời điểm ký và thời điểm lập:</strong> Đối chiếu ngày lập và ngày ký số của bên bán có chênh lệch bất thường hay không.</li>
        <li><strong>Mã của cơ quan thuế:</strong> Kiểm tra hóa đơn đã được cấp mã thành công trên hệ thống hoadondientu.gdt.gov.vn chưa.</li>
      </ul>

      <h3>2. Giải pháp phân loại hóa đơn tự động</h3>
      <p>Thay vì tải thủ công từng hóa đơn, kế toán nên sử dụng các công cụ đọc và phân loại tự động:</p>
      <ul>
        <li>Tự động đọc mã số thuế bên mua, bên bán từ XML.</li>
        <li>Tự động sắp xếp vào các thư mục <code>Mua_vao</code> và <code>Ban_ra</code> theo từng tháng/quý.</li>
        <li>Xuất bảng kê chi tiết mặt hàng ra Excel để đối soát với phần mềm kế toán.</li>
      </ul>
      <p><em>Bạn có thể sử dụng công cụ Phân loại hóa đơn XML tích hợp ngay trên trang web này để xử lý an toàn offline trên máy tính.</em></p>
    `
  },
  {
    id: 3,
    tieuDe: "Hướng dẫn lập hồ sơ báo tăng, báo giảm và điều chỉnh mức đóng BHXH điện tử",
    chuDe: "BHXH & Lao động",
    ngayDang: "20/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/logo.svg",
    tomTat: "Chi tiết các bước lập hồ sơ điện tử theo mẫu D02-LT, thời hạn nộp hồ sơ báo giảm để không bị phát sinh BHYT tháng sau và lưu ý khi điều chỉnh lương đóng BHXH.",
    noiDungChiTiet: `
      <p>Quản lý hồ sơ BHXH đúng quy định giúp doanh nghiệp tránh bị phạt hành chính và đảm bảo đầy đủ quyền lợi thai sản, ốm đau, thất nghiệp cho người lao động.</p>

      <h3>1. Thời điểm vàng để nộp hồ sơ Báo giảm lao động</h3>
      <p>Khi người lao động nghỉ việc, doanh nghiệp phải nộp hồ sơ báo giảm kịp thời:</p>
      <ul>
        <li>Nên nộp trước ngày cuối cùng của tháng nghỉ việc. Nếu nộp sang tháng sau, doanh nghiệp sẽ phải đóng tiền Bảo hiểm Y tế (BHYT) của cả tháng sau đó.</li>
        <li>Kê khai đầy đủ số sổ BHXH, mã số BHXH và ngày bắt đầu giảm theo đúng hợp đồng chấm dứt lao động.</li>
      </ul>

      <h3>2. Hồ sơ điều chỉnh mức đóng BHXH khi tăng lương tối thiểu vùng</h3>
      <ul>
        <li>Mẫu biểu sử dụng: <strong>Mẫu D02-LT</strong> (Báo cáo tình hình sử dụng lao động và danh sách tham gia BHXH, BHYT, BHTN).</li>
        <li>Kèm theo: Quyết định tăng lương hoặc Phụ lục hợp đồng lao động ký giữa người sử dụng lao động và người lao động.</li>
      </ul>

      <blockquote>
        <strong>Tư vấn trọn gói:</strong> VinhND nhận hỗ trợ giải quyết các ca khó về BHXH (chốt sổ người lao động đã nghỉ lâu năm, gộp sổ trùng mã số BHXH, hồ sơ hưởng chế độ thai sản/tai nạn lao động). Hotline: <strong>0888 999 637</strong>.
      </blockquote>
    `
  },
  {
    id: 4,
    tieuDe: "Quy trình đối soát hóa đơn điện tử với sao kê ngân hàng và sổ phụ tiền gửi",
    chuDe: "Hóa đơn điện tử",
    ngayDang: "12/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/logo.svg",
    tomTat: "Hướng dẫn kỹ năng khớp lệnh chuyển khoản trên 20 triệu với hóa đơn tương ứng để đảm bảo điều kiện khấu trừ thuế GTGT đầu vào hợp lệ.",
    noiDungChiTiet: `
      <p>Theo quy định của Luật Thuế GTGT, các hóa đơn mua vào từng lần có giá trị từ 20 triệu đồng trở lên (đã bao gồm thuế) bắt buộc phải có chứng từ thanh toán không dùng tiền mặt (chuyển khoản từ tài khoản công ty mua sang tài khoản công ty bán đăng ký với cơ quan thuế).</p>

      <h3>1. Các rủi ro thường gặp khi thanh toán hóa đơn</h3>
      <ul>
        <li>Chuyển tiền vào tài khoản cá nhân của giám đốc bên bán (không được chấp nhận khấu trừ).</li>
        <li>Thanh toán tiền mặt trong cùng một ngày cho nhiều hóa đơn của cùng một nhà cung cấp có tổng giá trị trên 20 triệu đồng.</li>
        <li>Ủy nhiệm chi không khớp nội dung hoặc số tài khoản bên bán không đăng ký mẫu 08/MST.</li>
      </ul>

      <h3>2. Cách lập bảng đối chiếu tự động</h3>
      <p>Kế toán nên lập bảng ma trận so khớp: Cột số hóa đơn, ngày hóa đơn, số tiền, ngày ủy nhiệm chi, số bút toán ngân hàng. Việc đối soát định kỳ hàng tháng sẽ tránh tình trạng dồn ứ đến cuối năm mới phát hiện hóa đơn thiếu chứng từ thanh toán.</p>
    `
  },
  {
    id: 5,
    tieuDe: "Các mốc thời hạn nộp tờ khai và tiền thuế quan trọng trong năm doanh nghiệp cần nhớ",
    chuDe: "Thuế & Kê khai",
    ngayDang: "05/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/logo.svg",
    tomTat: "Lịch nộp tờ khai thuế GTGT, TNCN, TNDN tạm tính theo tháng/quý và thời hạn nộp Báo cáo tài chính, quyết toán năm để không bị xử phạt chậm nộp.",
    noiDungChiTiet: `
      <p>Nắm vững lịch nộp tờ khai giúp kế toán chủ động sắp xếp chứng từ và nhắc nhở ban giám đốc nộp tiền thuế đúng hạn, tránh tiền phạt chậm nộp 0.03%/ngày.</p>

      <h3>1. Kê khai theo tháng</h3>
      <p>Hạn chót là ngày <strong>20 của tháng tiếp theo</strong> đối với tờ khai thuế GTGT và thuế TNCN (nếu thuộc diện khai tháng).</p>

      <h3>2. Kê khai theo quý</h3>
      <p>Hạn chót là ngày <strong>cuối cùng của tháng đầu tiên quý tiếp theo</strong>:</p>
      <ul>
        <li>Quý 1: Hạn chót ngày 30/04.</li>
        <li>Quý 2: Hạn chót ngày 31/07.</li>
        <li>Quý 3: Hạn chót ngày 31/10.</li>
        <li>Quý 4: Hạn chót ngày 31/01 năm sau.</li>
      </ul>

      <h3>3. Quyết toán thuế năm và Báo cáo tài chính</h3>
      <p>Hạn chót là ngày <strong>cuối cùng của tháng thứ 3</strong> kể từ ngày kết thúc năm dương lịch (thường là ngày 31/03 hàng năm).</p>
    `
  }
];
