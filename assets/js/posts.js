/**
 * VinhND Tax & BHXH - Database Bài Viết & Báo Giá Nghiệp Vụ
 * Cập nhật chuẩn SEO & Bảng giá mới nhất 2026 (Có VAT & Token)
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
    id: 19,
    tieuDe: "Bảng tổng hợp Báo giá Chữ ký số tất cả các nhà mạng (Chiết khấu cao nhất 2026)",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image16.png",
    tomTat: "Bảng so sánh báo giá Chữ ký số 11 nhà mạng tại Việt Nam: Viettel, VNPT, FPT, Fast-CA, Vina-SmartSign, Win-CA, NC-CA, VinCA, Newtel, I-CA, CA2. Đã có VAT và USB Token.",
    noiDungChiTiet: `
      <p style="font-size: 1.05rem; line-height: 1.6; margin-bottom: 1.25rem;">
        Tổng hợp bảng so sánh giá dịch vụ Chữ ký số công cộng dành cho Doanh nghiệp, Tổ chức và Hộ kinh doanh của tất cả <strong>11 nhà cung cấp chứng thư số hàng đầu tại Việt Nam</strong> (Viettel, VNPT, FPT, Fast-CA, Vina-SmartSign, Win-CA, NC-CA, VinCA, Newtel, I-CA, CA2).
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 12px 16px; border-radius: 6px; margin-bottom: 24px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ LƯU Ý BÁO GIÁ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Tất cả mức giá dưới đây là <strong>giá thanh toán thực tế (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Hỗ trợ kích hoạt cấp tốc và cập nhật Thuế, BHXH, Hóa đơn điện tử miễn phí trọn đời!</span>
      </div>

      <h3 style="color: var(--brand); margin-bottom: 14px;">BẢNG SO SÁNH GIÁ CẤP MỚI & GIA HẠN 11 NHÀ MẠNG (ĐÃ CÓ VAT & TOKEN)</h3>
      <div style="overflow-x: auto; margin-bottom: 28px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 680px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Nhà Cung Cấp</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">Cấp Mới 1 Năm</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">Cấp Mới 3 Năm</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">Gia Hạn 1 Năm</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">Gia Hạn 3 Năm</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">Chi Tiết</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <img src="assets/img/cks/image16.png" alt="Viettel-CA" style="height: 22px; width: 60px; object-fit: contain;">
                  <span>Viettel-CA</span>
                </div>
              </td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--brand);">1.280.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 700; color: #087f70;">2.000.000đ 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; color: var(--text);">975.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--navy);">1.930.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">
                <a href="post.html?id=8" style="color: var(--mint); font-weight: 700; text-decoration: none; font-size: 0.85rem;">Xem bảng giá →</a>
              </td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <img src="assets/img/cks/image23.png" alt="FPT-CA" style="height: 22px; width: 60px; object-fit: contain;">
                  <span>FPT-CA</span>
                </div>
              </td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--brand);">1.280.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 700; color: #087f70;">2.190.000đ 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; color: var(--text);">950.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--navy);">2.020.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">
                <a href="post.html?id=9" style="color: var(--mint); font-weight: 700; text-decoration: none; font-size: 0.85rem;">Xem bảng giá →</a>
              </td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <img src="assets/img/cks/image25.png" alt="Vina-CA (SmartSign)" style="height: 22px; width: 60px; object-fit: contain;">
                  <span>Vina-CA (SmartSign)</span>
                </div>
              </td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--brand);">1.080.296đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 700; color: #087f70;">1.991.246đ 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; color: var(--text);">1.033.800đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--navy);">1.863.400đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">
                <a href="post.html?id=10" style="color: var(--mint); font-weight: 700; text-decoration: none; font-size: 0.85rem;">Xem bảng giá →</a>
              </td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <img src="assets/img/cks/image20.png" alt="Fast-CA" style="height: 22px; width: 60px; object-fit: contain;">
                  <span>Fast-CA</span>
                </div>
              </td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--brand);">1.196.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 700; color: #087f70;">1.710.000đ 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; color: var(--text);">938.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--navy);">1.774.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">
                <a href="post.html?id=11" style="color: var(--mint); font-weight: 700; text-decoration: none; font-size: 0.85rem;">Xem bảng giá →</a>
              </td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <img src="assets/img/cks/image4.jpg" alt="NC-CA" style="height: 22px; width: 60px; object-fit: contain;">
                  <span>NC-CA</span>
                </div>
              </td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--brand);">1.131.800đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 700; color: #087f70;">1.782.500đ 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; color: var(--text);">925.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--navy);">1.745.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">
                <a href="post.html?id=12" style="color: var(--mint); font-weight: 700; text-decoration: none; font-size: 0.85rem;">Xem bảng giá →</a>
              </td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <img src="assets/img/cks/image18.png" alt="Win-CA" style="height: 22px; width: 60px; object-fit: contain;">
                  <span>Win-CA</span>
                </div>
              </td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--brand);">980.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 700; color: #087f70;">1.700.000đ 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; color: var(--text);">940.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--navy);">1.580.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">
                <a href="post.html?id=13" style="color: var(--mint); font-weight: 700; text-decoration: none; font-size: 0.85rem;">Xem bảng giá →</a>
              </td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <img src="assets/img/cks/image6.png" alt="VinCA (LATECH)" style="height: 22px; width: 60px; object-fit: contain;">
                  <span>VinCA (LATECH)</span>
                </div>
              </td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--brand);">1.200.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 700; color: #087f70;">1.790.000đ 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; color: var(--text);">910.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--navy);">1.674.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">
                <a href="post.html?id=14" style="color: var(--mint); font-weight: 700; text-decoration: none; font-size: 0.85rem;">Xem bảng giá →</a>
              </td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <img src="assets/img/cks/image12.png" alt="Newtel-CA" style="height: 22px; width: 60px; object-fit: contain;">
                  <span>Newtel-CA</span>
                </div>
              </td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--brand);">1.210.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 700; color: #087f70;">1.650.000đ 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; color: var(--text);">970.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--navy);">1.600.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">
                <a href="post.html?id=15" style="color: var(--mint); font-weight: 700; text-decoration: none; font-size: 0.85rem;">Xem bảng giá →</a>
              </td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <img src="assets/img/cks/image24.png" alt="I-CA" style="height: 22px; width: 60px; object-fit: contain;">
                  <span>I-CA</span>
                </div>
              </td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--brand);">1.170.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 700; color: #087f70;">1.570.000đ 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; color: var(--text);">820.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--navy);">1.600.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">
                <a href="post.html?id=16" style="color: var(--mint); font-weight: 700; text-decoration: none; font-size: 0.85rem;">Xem bảng giá →</a>
              </td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <img src="assets/img/cks/image11.png" alt="Nacencom (CA2)" style="height: 22px; width: 60px; object-fit: contain;">
                  <span>Nacencom (CA2)</span>
                </div>
              </td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--brand);">1.602.100đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 700; color: #087f70;">2.328.800đ 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; color: var(--text);">1.052.100đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--navy);">2.336.300đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">
                <a href="post.html?id=17" style="color: var(--mint); font-weight: 700; text-decoration: none; font-size: 0.85rem;">Xem bảng giá →</a>
              </td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <img src="assets/img/cks/image14.png" alt="VNPT-CA" style="height: 22px; width: 60px; object-fit: contain;">
                  <span>VNPT-CA</span>
                </div>
              </td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--brand);">1.275.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 700; color: #087f70;">2.515.000đ 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; color: var(--text);">1.060.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center; font-weight: 600; color: var(--navy);">2.475.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: center;">
                <a href="post.html?id=18" style="color: var(--mint); font-weight: 700; text-decoration: none; font-size: 0.85rem;">Xem bảng giá →</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">BẠN CẦN TƯ VẤN LỰA CHỌN GÓI CƯỚC CHỮ KÝ SỐ TỐT NHẤT?</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Liên hệ ngay chuyên viên VinhND để nhận báo giá chiết khấu riêng cho Đại lý & Kế toán dịch vụ!</p>
        <div style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">
          <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 10px 24px; font-size: 0.95rem;">
            <span>💬 Chat Zalo: 0888 999 637</span>
          </a>
          <a href="tel:0888999637" class="btn btn-outline" style="padding: 10px 24px; font-size: 0.95rem;">
            <span>📞 Hotline: 0888 999 637</span>
          </a>
        </div>
      </div>
`
  },
  {
    id: 8,
    tieuDe: "Báo giá Chữ ký số Viettel-CA (Cấp mới & Gia hạn) chiết khấu cao nhất 2026",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image16.png",
    tomTat: "Bảng giá Chữ ký số Viettel-CA dành cho Doanh nghiệp, Cá nhân và HSM ký hóa đơn điện tử (1 năm, 2 năm, 3 năm) đã có VAT và kèm thiết bị Token. Kích hoạt 15 phút, hỗ trợ cài đặt thuế, BHXH 24/7.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; background: #fff; padding: 14px 18px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 14px;">
          <img src="assets/img/cks/image16.png" alt="Logo Viettel-CA" style="max-height: 48px; max-width: 140px; object-fit: contain;">
          <div>
            <h4 style="margin: 0; font-size: 1.15rem; color: var(--navy);">Chữ Ký Số Viettel-CA</h4>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 7px 18px; font-size: 0.9rem;">
          <span>Đặt mua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.6; margin-bottom: 1.25rem;">
        <strong>Chữ ký số Viettel-CA</strong> là dịch vụ chứng thư số hàng đầu của Tập đoàn Công nghiệp - Viễn thông Quân đội (Viettel), được tin dùng bởi hơn 500.000 doanh nghiệp trên cả nước nhờ tính bảo mật quân sự, hạ tầng ổn định và khả năng tương thích 100% với hệ thống Thuế điện tử (eTax), Hải quan, BHXH, Đấu thầu và Cổng Dịch vụ công Quốc gia.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 12px 16px; border-radius: 6px; margin-bottom: 20px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ ƯU ĐÃI ĐỘC QUYỀN TỪ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh bất kỳ phụ phí nào khác!</span>
      </div>

      <div style="text-align: center; margin: 18px 0 24px;">
        <img src="assets/img/cks/image27.jpg" alt="Minh họa Viettel-CA" style="max-width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">1. VIETTEL TỔ CHỨC/DOANH NGHIỆP</h3>
      <div style="overflow-x: auto; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 550px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Gói Cước</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giá Niêm Yết</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giảm Giá</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: var(--mint); font-weight: 700;">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gói cước</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">Giá niêm yếtđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-Giảm giáđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">Thanh toánđ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.792.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-512.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.280.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 2 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.691.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-921.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.770.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">3.052.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.052.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.000.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.252.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-277.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">975.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 2 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.151.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-741.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.410.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.856.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-926.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.930.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">2. VIETTEL CÁ NHÂN ĐẠI TRÀ</h3>
      <div style="overflow-x: auto; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 550px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Gói Cước</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giá Niêm Yết</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giảm Giá</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: var(--mint); font-weight: 700;">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gói cước</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">Giá niêm yếtđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-Giảm giáđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">Thanh toánđ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.026.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-176.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">850.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 2 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.366.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-246.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.120.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.544.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-244.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.300.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">486.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-46.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">440.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 2 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">826.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-51.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">775.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.166.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-44.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.122.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">3. VIETTEL HSM CHỈ KÝ HÓA ĐƠN VIETTEL</h3>
      <div style="overflow-x: auto; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 550px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Gói Cước</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giá Niêm Yết</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giảm Giá</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: var(--mint); font-weight: 700;">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gói cước</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">Giá niêm yếtđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-Giảm giáđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">Thanh toánđ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">864.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-140.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">724.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 2 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.620.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-425.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.195.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.268.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-555.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.713.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">864.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-140.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">724.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 2 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.620.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-425.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.195.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.268.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-555.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.713.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần thay Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN VIETTEL-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật 24/7</p>
        <div style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">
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
    id: 9,
    tieuDe: "Báo giá Chữ ký số FPT-CA (Cấp mới & Gia hạn) chiết khấu tốt nhất 2026",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image23.png",
    tomTat: "Bảng giá Chữ ký số FPT-CA chính hãng mới nhất 2026 dành cho Tổ chức và Doanh nghiệp. Chiết khấu cao gói 1 năm, 2 năm, 3 năm kèm thiết bị USB Token, đã bao gồm 10% VAT.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; background: #fff; padding: 14px 18px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 14px;">
          <img src="assets/img/cks/image23.png" alt="Logo FPT-CA" style="max-height: 48px; max-width: 140px; object-fit: contain;">
          <div>
            <h4 style="margin: 0; font-size: 1.15rem; color: var(--navy);">Chữ Ký Số FPT-CA</h4>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 7px 18px; font-size: 0.9rem;">
          <span>Đặt mua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.6; margin-bottom: 1.25rem;">
        <strong>Chữ ký số FPT-CA</strong> do Công ty Cổ phần Hệ thống Thông tin FPT phát triển, đạt tiêu chuẩn quốc tế về bảo mật và vận hành trên nền tảng đám mây tốc độ cao. Dịch vụ tương thích hoàn hảo với mọi ứng dụng Thuế điện tử, Hải quan, BHXH và Hóa đơn điện tử.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 12px 16px; border-radius: 6px; margin-bottom: 20px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ ƯU ĐÃI ĐỘC QUYỀN TỪ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh bất kỳ phụ phí nào khác!</span>
      </div>

      <div style="text-align: center; margin: 18px 0 24px;">
        <img src="assets/img/cks/image5.png" alt="Minh họa FPT-CA" style="max-width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">1. FPT-CA TỔ CHỨC/DOANH NGHIỆP</h3>
      <div style="overflow-x: auto; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 550px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Gói Cước</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giá Niêm Yết</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giảm Giá</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: var(--mint); font-weight: 700;">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gói cước</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">Giá niêm yếtđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-Giảm giáđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">Thanh toánđ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.782.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-502.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.280.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 2 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.673.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-743.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.930.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">3.051.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-861.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.190.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.242.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-292.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">950.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 2 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.133.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-533.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.600.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.835.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-815.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.020.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần thay Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN FPT-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật 24/7</p>
        <div style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">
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
    id: 10,
    tieuDe: "Báo giá Chữ ký số Vina-CA (SmartSign) ưu đãi Doanh nghiệp 2026",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image25.png",
    tomTat: "Bảng giá Chữ ký số Vina-CA (SmartSign) cấp mới và gia hạn giá ưu đãi nhất thị trường. Đã có VAT 10% và thiết bị Token, hỗ trợ nộp thuế, BHXH, hải quan trọn đời gói cước.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; background: #fff; padding: 14px 18px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 14px;">
          <img src="assets/img/cks/image25.png" alt="Logo Vina-CA (SmartSign)" style="max-height: 48px; max-width: 140px; object-fit: contain;">
          <div>
            <h4 style="margin: 0; font-size: 1.15rem; color: var(--navy);">Chữ Ký Số Vina-CA (SmartSign)</h4>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 7px 18px; font-size: 0.9rem;">
          <span>Đặt mua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.6; margin-bottom: 1.25rem;">
        <strong>Chữ ký số Vina-CA (SmartSign)</strong> là một trong những nhà cung cấp chứng thư số công cộng lâu năm và uy tín tại Việt Nam, nổi bật với chính sách giá cực kỳ cạnh tranh và quy trình hỗ trợ kỹ thuật tận tình, nhanh chóng.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 12px 16px; border-radius: 6px; margin-bottom: 20px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ ƯU ĐÃI ĐỘC QUYỀN TỪ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh bất kỳ phụ phí nào khác!</span>
      </div>

      <div style="text-align: center; margin: 18px 0 24px;">
        <img src="assets/img/cks/image9.jpg" alt="Minh họa Vina-CA (SmartSign)" style="max-width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">1. VINA-SMARTSIGN TỔ CHỨC/DOANH NGHIỆP</h3>
      <div style="overflow-x: auto; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 550px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Gói Cước</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giá Niêm Yết</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giảm Giá</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: var(--mint); font-weight: 700;">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gói cước</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">Giá niêm yếtđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-Giảm giáđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">Thanh toánđ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.782.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-701.704đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.080.296đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 2 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.673.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-892.400đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.780.600đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">3.051.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.059.754đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.991.246đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.300.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-266.200đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.033.800đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 2 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.200.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-588.900đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.611.100đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.560.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-696.600đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.863.400đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần thay Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN VINA-CA (SMARTSIGN) NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật 24/7</p>
        <div style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">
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
    id: 11,
    tieuDe: "Báo giá Chữ ký số Fast-CA (Gói 1 đến 5 năm) chiết khấu cao 2026",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image20.png",
    tomTat: "Bảng giá Chữ ký số Fast-CA 1 năm, 2 năm, 3 năm, 4 năm và 5 năm giá rẻ nhất 2026. Bàn giao thiết bị Token tận nơi, hỗ trợ cài đặt eTax, BHXH, hóa đơn điện tử miễn phí.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; background: #fff; padding: 14px 18px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 14px;">
          <img src="assets/img/cks/image20.png" alt="Logo Fast-CA" style="max-height: 48px; max-width: 140px; object-fit: contain;">
          <div>
            <h4 style="margin: 0; font-size: 1.15rem; color: var(--navy);">Chữ Ký Số Fast-CA</h4>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 7px 18px; font-size: 0.9rem;">
          <span>Đặt mua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.6; margin-bottom: 1.25rem;">
        <strong>Chữ ký số Fast-CA</strong> mang đến giải pháp ký số bảo mật, tiện lợi với đa dạng các gói cước linh hoạt từ 1 năm đến tận 5 năm, giúp doanh nghiệp tối ưu chi phí vận hành tối đa.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 12px 16px; border-radius: 6px; margin-bottom: 20px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ ƯU ĐÃI ĐỘC QUYỀN TỪ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh bất kỳ phụ phí nào khác!</span>
      </div>

      <div style="text-align: center; margin: 18px 0 24px;">
        <img src="assets/img/cks/image1.png" alt="Minh họa Fast-CA" style="max-width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">1. FASTCA TỔ CHỨC/DOANH NGHIỆP</h3>
      <div style="overflow-x: auto; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 550px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Gói Cước</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giá Niêm Yết</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giảm Giá</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: var(--mint); font-weight: 700;">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gói cước</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">Giá niêm yếtđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-Giảm giáđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">Thanh toánđ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.620.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-424.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.196.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 2 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.700.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.094.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.606.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">3.132.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.422.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.710.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 4 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">3.564.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.500.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.064.000đ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 5 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">3.780.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.564.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.216.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.296.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-358.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">938.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 2 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.376.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-898.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.478.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.808.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.034.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.774.000đ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 4 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">3.240.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.270.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.970.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 5 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">3.456.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.338.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.118.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần thay Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN FAST-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật 24/7</p>
        <div style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">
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
    id: 12,
    tieuDe: "Báo giá Chữ ký số NC-CA giá rẻ, hỗ trợ kê khai thuế 24/7",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image4.jpg",
    tomTat: "Bảng giá Chữ ký số NC-CA cấp mới và gia hạn chiết khấu cao. Giá thực thu đã gồm VAT 10% và Token, cam kết đồng hành kỹ thuật xử lý lỗi ký số nhanh chóng.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; background: #fff; padding: 14px 18px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 14px;">
          <img src="assets/img/cks/image4.jpg" alt="Logo NC-CA" style="max-height: 48px; max-width: 140px; object-fit: contain;">
          <div>
            <h4 style="margin: 0; font-size: 1.15rem; color: var(--navy);">Chữ Ký Số NC-CA</h4>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 7px 18px; font-size: 0.9rem;">
          <span>Đặt mua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.6; margin-bottom: 1.25rem;">
        <strong>Chữ ký số NC-CA</strong> được cấp phép bởi Bộ Thông tin và Truyền thông, mang đến giải pháp ký điện tử an toàn cho doanh nghiệp vừa và nhỏ với mức giá tiết kiệm hàng đầu thị trường.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 12px 16px; border-radius: 6px; margin-bottom: 20px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ ƯU ĐÃI ĐỘC QUYỀN TỪ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh bất kỳ phụ phí nào khác!</span>
      </div>

      <div style="text-align: center; margin: 18px 0 24px;">
        <img src="assets/img/cks/image8.png" alt="Minh họa NC-CA" style="max-width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">1. NCCA TỔ CHỨC/DOANH NGHIỆP</h3>
      <div style="overflow-x: auto; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 550px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Gói Cước</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giá Niêm Yết</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giảm Giá</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: var(--mint); font-weight: 700;">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gói cước</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">Giá niêm yếtđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-Giảm giáđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">Thanh toánđ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.360.800đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-229.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.131.800đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 2 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.116.800đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-616.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.500.800đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.916.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.133.500đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.782.500đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.188.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-263.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">925.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 2 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.944.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-544.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.400.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.570.400đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-825.400đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.745.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần thay Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN NC-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật 24/7</p>
        <div style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">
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
    id: 13,
    tieuDe: "Báo giá Chữ ký số Win-CA (Cấp mới chỉ từ 980k) uy tín nhất 2026",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image18.png",
    tomTat: "Bảng giá Chữ ký số Win-CA cấp mới chỉ từ 980.000đ trọn gói kèm Token và VAT. Hỗ trợ kích hoạt trong 15 phút, cập nhật chứng thư số lên cơ quan Thuế ngay sau khi cấp.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; background: #fff; padding: 14px 18px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 14px;">
          <img src="assets/img/cks/image18.png" alt="Logo Win-CA" style="max-height: 48px; max-width: 140px; object-fit: contain;">
          <div>
            <h4 style="margin: 0; font-size: 1.15rem; color: var(--navy);">Chữ Ký Số Win-CA</h4>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 7px 18px; font-size: 0.9rem;">
          <span>Đặt mua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.6; margin-bottom: 1.25rem;">
        <strong>Chữ ký số Win-CA</strong> là sự lựa chọn tối ưu cho các doanh nghiệp mới thành lập và hộ kinh doanh cần tối ưu chi phí ban đầu mà vẫn đảm bảo tính pháp lý và độ ổn định khi giao dịch điện tử.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 12px 16px; border-radius: 6px; margin-bottom: 20px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ ƯU ĐÃI ĐỘC QUYỀN TỪ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh bất kỳ phụ phí nào khác!</span>
      </div>

      <div style="text-align: center; margin: 18px 0 24px;">
        <img src="assets/img/cks/image7.png" alt="Minh họa Win-CA" style="max-width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">1. WINCA TỔ CHỨC/DOANH NGHIỆP</h3>
      <div style="overflow-x: auto; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 550px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Gói Cước</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giá Niêm Yết</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giảm Giá</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: var(--mint); font-weight: 700;">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gói cước</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">Giá niêm yếtđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-Giảm giáđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">Thanh toánđ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.792.800đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-812.800đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">980.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 2 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.689.200đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.149.200đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.540.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">3.024.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.324.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.700.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.252.800đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-312.800đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">940.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 2 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.149.200đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-799.200đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.350.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.808.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.228.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.580.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần thay Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN WIN-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật 24/7</p>
        <div style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">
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
    id: 14,
    tieuDe: "Báo giá Chữ ký số VinCA (LATECH) gói 6 tháng đến 3 năm giá ưu đãi",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image6.png",
    tomTat: "Bảng giá Chữ ký số VinCA (LATECH) gói 6 tháng, 1 năm, 2 năm, 3 năm giá cực tốt. Hỗ trợ kỹ thuật UltraViewer ký tờ khai thuế, nộp bảo hiểm xã hội nhanh chóng.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; background: #fff; padding: 14px 18px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 14px;">
          <img src="assets/img/cks/image6.png" alt="Logo VinCA (LATECH)" style="max-height: 48px; max-width: 140px; object-fit: contain;">
          <div>
            <h4 style="margin: 0; font-size: 1.15rem; color: var(--navy);">Chữ Ký Số VinCA (LATECH)</h4>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 7px 18px; font-size: 0.9rem;">
          <span>Đặt mua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.6; margin-bottom: 1.25rem;">
        <strong>Chữ ký số VinCA (LATECH)</strong> cung cấp giải pháp xác thực số linh hoạt với các gói cước ngắn hạn từ 6 tháng đến dài hạn 3 năm, phù hợp cho cả dự án ngắn hạn lẫn doanh nghiệp hoạt động lâu năm.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 12px 16px; border-radius: 6px; margin-bottom: 20px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ ƯU ĐÃI ĐỘC QUYỀN TỪ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh bất kỳ phụ phí nào khác!</span>
      </div>

      <div style="text-align: center; margin: 18px 0 24px;">
        <img src="assets/img/cks/image17.png" alt="Minh họa VinCA (LATECH)" style="max-width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">1. VINCA LATECH TỔ CHỨC/DOANH NGHIỆP</h3>
      <div style="overflow-x: auto; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 550px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Gói Cước</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giá Niêm Yết</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giảm Giá</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: var(--mint); font-weight: 700;">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gói cước</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">Giá niêm yếtđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-Giảm giáđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">Thanh toánđ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 6 tháng</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.292.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-422.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">870.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.832.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-632.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.200.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 2 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.696.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.136.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.560.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">3.024.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.234.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.790.000đ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 6 tháng</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">669.600đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-69.600đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">600.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.209.600đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-299.600đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">910.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 2 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.073.600đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-663.600đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.410.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.808.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.134.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.674.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần thay Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN VINCA (LATECH) NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật 24/7</p>
        <div style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">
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
    id: 15,
    tieuDe: "Báo giá Chữ ký số Newtel-CA gói 6 tháng đến 3 năm chiết khấu sâu 2026",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image12.png",
    tomTat: "Bảng giá Chữ ký số Newtel-CA cấp mới chỉ từ 760.000đ. Đã có VAT và thiết bị Token, thủ tục online đơn giản kích hoạt trong 15 phút.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; background: #fff; padding: 14px 18px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 14px;">
          <img src="assets/img/cks/image12.png" alt="Logo Newtel-CA" style="max-height: 48px; max-width: 140px; object-fit: contain;">
          <div>
            <h4 style="margin: 0; font-size: 1.15rem; color: var(--navy);">Chữ Ký Số Newtel-CA</h4>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 7px 18px; font-size: 0.9rem;">
          <span>Đặt mua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.6; margin-bottom: 1.25rem;">
        <strong>Chữ ký số Newtel-CA</strong> khẳng định vị thế với độ ổn định cao, tương thích tốt với mọi trình duyệt và hệ điều hành, giúp việc ký nộp tờ khai thuế, xuất hóa đơn diễn ra mượt mà.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 12px 16px; border-radius: 6px; margin-bottom: 20px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ ƯU ĐÃI ĐỘC QUYỀN TỪ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh bất kỳ phụ phí nào khác!</span>
      </div>

      <div style="text-align: center; margin: 18px 0 24px;">
        <img src="assets/img/cks/image13.png" alt="Minh họa Newtel-CA" style="max-width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">1. NEWTEL TỔ CHỨC/DOANH NGHIỆP</h3>
      <div style="overflow-x: auto; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 550px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Gói Cước</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giá Niêm Yết</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giảm Giá</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: var(--mint); font-weight: 700;">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gói cước</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">Giá niêm yếtđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-Giảm giáđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">Thanh toánđ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 6 tháng</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">962.182đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-202.182đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">760.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.791.818đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-581.818đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.210.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 2 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.692.145đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.292.145đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.400.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">3.052.473đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.402.473đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.650.000đ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.251.818đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-281.818đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">970.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 2 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.152.145đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-752.145đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.400.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.856.109đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.256.109đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.600.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần thay Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN NEWTEL-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật 24/7</p>
        <div style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">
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
    id: 16,
    tieuDe: "Báo giá Chữ ký số I-CA chiết khấu cao cho Doanh nghiệp 2026",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image24.png",
    tomTat: "Bảng giá Chữ ký số I-CA cấp mới và gia hạn chiết khấu sâu 2026. Bàn giao thiết bị và xuất hóa đơn VAT đầy đủ, hỗ trợ cài đặt từ xa qua UltraViewer 24/7.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; background: #fff; padding: 14px 18px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 14px;">
          <img src="assets/img/cks/image24.png" alt="Logo I-CA" style="max-height: 48px; max-width: 140px; object-fit: contain;">
          <div>
            <h4 style="margin: 0; font-size: 1.15rem; color: var(--navy);">Chữ Ký Số I-CA</h4>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 7px 18px; font-size: 0.9rem;">
          <span>Đặt mua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.6; margin-bottom: 1.25rem;">
        <strong>Chữ ký số I-CA</strong> mang đến giải pháp ký số đạt tiêu chuẩn an toàn thông tin khắt khe, giúp doanh nghiệp ký kết hợp đồng điện tử, khai thuế và hải quan một cách an toàn, bảo mật tuyệt đối.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 12px 16px; border-radius: 6px; margin-bottom: 20px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ ƯU ĐÃI ĐỘC QUYỀN TỪ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh bất kỳ phụ phí nào khác!</span>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">1. ICA TỔ CHỨC/DOANH NGHIỆP</h3>
      <div style="overflow-x: auto; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 550px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Gói Cước</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giá Niêm Yết</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giảm Giá</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: var(--mint); font-weight: 700;">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gói cước</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">Giá niêm yếtđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-Giảm giáđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">Thanh toánđ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.792.800đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-622.800đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.170.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 2 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.700.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.170.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.530.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">3.024.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.454.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.570.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.252.800đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-432.800đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">820.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 2 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.149.200đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-769.200đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.380.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.808.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-1.208.000đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.600.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần thay Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN I-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật 24/7</p>
        <div style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">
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
    id: 17,
    tieuDe: "Báo giá Chữ ký số CA2 (Nacencom) chính hãng mới nhất 2026",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image11.png",
    tomTat: "Bảng giá Chữ ký số CA2 (Nacencom) chính hãng 2026. Cấp mới và gia hạn nhanh chóng, hỗ trợ cập nhật chứng thư số lên Thuế eTax, Dịch vụ công, BHXH toàn diện.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; background: #fff; padding: 14px 18px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 14px;">
          <img src="assets/img/cks/image11.png" alt="Logo Nacencom (CA2)" style="max-height: 48px; max-width: 140px; object-fit: contain;">
          <div>
            <h4 style="margin: 0; font-size: 1.15rem; color: var(--navy);">Chữ Ký Số Nacencom (CA2)</h4>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 7px 18px; font-size: 0.9rem;">
          <span>Đặt mua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.6; margin-bottom: 1.25rem;">
        <strong>Chữ ký số CA2 (Nacencom)</strong> là một trong những nhà cung cấp chứng thực chữ ký số công cộng đầu tiên tại Việt Nam, sở hữu bề dày kinh nghiệm và hạ tầng kỹ thuật đạt chuẩn quốc tế.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 12px 16px; border-radius: 6px; margin-bottom: 20px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ ƯU ĐÃI ĐỘC QUYỀN TỪ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh bất kỳ phụ phí nào khác!</span>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">1. NACENCOM TỔ CHỨC/DOANH NGHIỆP</h3>
      <div style="overflow-x: auto; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 550px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Gói Cước</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giá Niêm Yết</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giảm Giá</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: var(--mint); font-weight: 700;">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gói cước</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">Giá niêm yếtđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-Giảm giáđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">Thanh toánđ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.793.880đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-191.780đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.602.100đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 2 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.691.360đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-352.160đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.339.200đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">3.054.240đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-725.440đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.328.800đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.253.880đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-201.780đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.052.100đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 2 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.151.360đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-362.160đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.789.200đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.854.440đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-518.140đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.336.300đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần thay Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN NACENCOM (CA2) NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật 24/7</p>
        <div style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">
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
    id: 18,
    tieuDe: "Báo giá Chữ ký số VNPT-CA chính hãng khu vực Hà Nội 2026",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image14.png",
    tomTat: "Bảng giá Chữ ký số VNPT-CA chính hãng cho Doanh nghiệp tại Hà Nội (Gói 1 năm, 2 năm, 3 năm). Giá đã gồm 10% VAT & Token, hỗ trợ kỹ thuật trực tiếp và từ xa qua UltraViewer.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; background: #fff; padding: 14px 18px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 14px;">
          <img src="assets/img/cks/image14.png" alt="Logo VNPT-CA" style="max-height: 48px; max-width: 140px; object-fit: contain;">
          <div>
            <h4 style="margin: 0; font-size: 1.15rem; color: var(--navy);">Chữ Ký Số VNPT-CA</h4>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 7px 18px; font-size: 0.9rem;">
          <span>Đặt mua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.6; margin-bottom: 1.25rem;">
        <strong>Chữ ký số VNPT-CA</strong> là dịch vụ chứng thư số uy tín hàng đầu thuộc Tập đoàn Bưu chính Viễn thông Việt Nam (VNPT). Dịch vụ được triển khai cho các tổ chức, doanh nghiệp trên địa bàn Hà Nội với chất lượng đường truyền và hạ tầng bảo mật vững chắc.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 12px 16px; border-radius: 6px; margin-bottom: 20px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ ƯU ĐÃI ĐỘC QUYỀN TỪ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh bất kỳ phụ phí nào khác!</span>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">1. VNPT-CA TỔ CHỨC/DOANH NGHIỆP - ĐỊA BÀN HÀ NỘI</h3>
      <div style="overflow-x: auto; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse; min-width: 550px; font-size: 0.95rem;">
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: left;">Gói Cước</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giá Niêm Yết</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right;">Giảm Giá</th>
              <th style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: var(--mint); font-weight: 700;">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gói cước</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">Giá niêm yếtđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-Giảm giáđ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">Thanh toánđ</td>
            </tr>
            <tr style="background: var(--bg);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.411.855đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-136.855đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.275.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Cấp mới 2 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.312.182đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-367.182đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.945.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">3.055.418đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-540.418đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.515.000đ</td>
            </tr>
            <tr style="background: var(--paper);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 600; color: inherit;">Gia hạn 1 năm</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">1.249.855đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-189.855đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.060.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 2 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.151.164đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-281.164đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.870.000đ</td>
            </tr>
            <tr style="background: rgba(8, 127, 112, 0.05);">
              <td style="padding: 10px 12px; border: 1px solid var(--border); font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; text-decoration: line-through; color: var(--text-muted);">2.859.055đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; color: #ef4444;">-384.055đ</td>
              <td style="padding: 10px 12px; border: 1px solid var(--border); text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.475.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 24px; margin-bottom: 12px;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần thay Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN VNPT-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật 24/7</p>
        <div style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">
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
