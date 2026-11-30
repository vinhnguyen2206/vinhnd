/**
 * VinhND Tax & BHXH - Database Bài Viết & Báo Giá Nghiệp Vụ
 * Cập nhật chuẩn SEO & Bảng giá mới nhất 2026 (Có VAT & Token)
 */

const CHUYEN_MUC_BAI_VIET = [
  "Tất cả",
  "Thuế & Kê khai",
  "BHXH & Lao động",
  "Hóa đơn điện tử",
  "Chữ ký số & Kỹ thuật"
];

// ================= BẢNG BÁO GIÁ CHỮ KÝ SỐ 11 NHÀ MẠNG (12 bài viết) =================
const DANH_SACH_BAO_GIA_CKS = [
  {
    id: 19,
    nhaCungCap: "Tổng Hợp 11 Nhà Mạng",
    tieuDe: "Bảng tổng hợp Báo giá Chữ ký số tất cả các nhà mạng (Chiết khấu cao nhất 2026)",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image27.jpg",
    tomTat: "Bảng so sánh báo giá Chữ ký số 11 nhà mạng tại Việt Nam: Viettel, VNPT, FPT, Fast-CA, Vina-CA, Win-CA, NC-CA, VinCA, Newtel, I-CA, CA2. Đã có VAT và USB Token.",
    noiDungChiTiet: `
      <p style="font-size: 1.05rem; line-height: 1.65; margin-bottom: 1.25rem;">
        Tổng hợp bảng so sánh giá dịch vụ Chữ ký số công cộng dành cho Doanh nghiệp, Tổ chức và Hộ kinh doanh của tất cả <strong>11 nhà cung cấp chứng thư số uy tín tại Việt Nam</strong> (Viettel, VNPT, FPT, Fast-CA, Vina-SmartSign, Win-CA, NC-CA, VinCA, Newtel, I-CA, CA2).
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 13px 18px; border-radius: 6px; margin-bottom: 24px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ CAM KẾT BÁO GIÁ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Tất cả mức giá dưới đây là <strong>giá thanh toán thực tế (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Hỗ trợ kích hoạt cấp tốc và cập nhật Thuế, BHXH, Hóa đơn điện tử miễn phí trọn đời!</span>
      </div>

      <h3 style="color: var(--brand); margin-bottom: 14px; font-size: 1.15rem;">BẢNG SO SÁNH GIÁ CẤP MỚI & GIA HẠN 11 NHÀ MẠNG (ĐÃ CÓ VAT & TOKEN)</h3>
      <div style="overflow-x: auto; margin-bottom: 28px; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse; min-width: 680px; font-size: 0.95rem; table-layout: fixed;">
          <colgroup>
            <col style="width: 28%;">
            <col style="width: 18%;">
            <col style="width: 18%;">
            <col style="width: 18%;">
            <col style="width: 18%;">
          </colgroup>
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 12px 14px; text-align: left; font-size: 0.88rem; text-transform: uppercase;">Nhà Cung Cấp</th>
              <th style="padding: 12px 12px; text-align: center; font-size: 0.88rem; text-transform: uppercase;">Cấp Mới 1 Năm</th>
              <th style="padding: 12px 12px; text-align: center; font-size: 0.88rem; text-transform: uppercase; color: var(--mint);">Cấp Mới 3 Năm 🔥</th>
              <th style="padding: 12px 12px; text-align: center; font-size: 0.88rem; text-transform: uppercase;">Gia Hạn 1 Năm</th>
              <th style="padding: 12px 12px; text-align: center; font-size: 0.88rem; text-transform: uppercase;">Gia Hạn 3 Năm</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 10px 14px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <img src="assets/img/cks/image27.jpg" alt="Viettel-CA" style="height: 30px; width: 56px; object-fit: contain; border-radius: 4px; flex-shrink: 0;">
                  <div style="min-width: 0;">
                    <div style="font-weight: 700; color: var(--navy); font-size: 0.92rem; line-height: 1.25; white-space: nowrap;">Viettel-CA</div>
                    <a href="post.html?id=8" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 3px; font-size: 0.72rem; font-weight: 600; color: #087f70; text-decoration: none; margin-top: 3px; border: 1px solid rgba(8, 127, 112, 0.3); padding: 1px 7px; border-radius: 3px; background: rgba(43, 212, 174, 0.08); white-space: nowrap; line-height: 1.3;">
                      <span>Xem chi tiết ↗</span>
                    </a>
                  </div>
                </div>
              </td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--brand);">1.280.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 700; color: #087f70; background: rgba(43, 212, 174, 0.08);">2.000.000đ</td>
              <td style="padding: 11px 12px; text-align: center; color: var(--text);">975.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--navy);">1.930.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 10px 14px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <img src="assets/img/cks/image19.jpg" alt="FPT-CA" style="height: 30px; width: 56px; object-fit: contain; border-radius: 4px; flex-shrink: 0;">
                  <div style="min-width: 0;">
                    <div style="font-weight: 700; color: var(--navy); font-size: 0.92rem; line-height: 1.25; white-space: nowrap;">FPT-CA</div>
                    <a href="post.html?id=9" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 3px; font-size: 0.72rem; font-weight: 600; color: #087f70; text-decoration: none; margin-top: 3px; border: 1px solid rgba(8, 127, 112, 0.3); padding: 1px 7px; border-radius: 3px; background: rgba(43, 212, 174, 0.08); white-space: nowrap; line-height: 1.3;">
                      <span>Xem chi tiết ↗</span>
                    </a>
                  </div>
                </div>
              </td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--brand);">1.280.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 700; color: #087f70; background: rgba(43, 212, 174, 0.08);">2.190.000đ</td>
              <td style="padding: 11px 12px; text-align: center; color: var(--text);">950.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--navy);">2.020.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 10px 14px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <img src="assets/img/cks/image23.png" alt="Vina-CA" style="height: 30px; width: 56px; object-fit: contain; border-radius: 4px; flex-shrink: 0;">
                  <div style="min-width: 0;">
                    <div style="font-weight: 700; color: var(--navy); font-size: 0.92rem; line-height: 1.25; white-space: nowrap;">Vina-CA</div>
                    <a href="post.html?id=10" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 3px; font-size: 0.72rem; font-weight: 600; color: #087f70; text-decoration: none; margin-top: 3px; border: 1px solid rgba(8, 127, 112, 0.3); padding: 1px 7px; border-radius: 3px; background: rgba(43, 212, 174, 0.08); white-space: nowrap; line-height: 1.3;">
                      <span>Xem chi tiết ↗</span>
                    </a>
                  </div>
                </div>
              </td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--brand);">1.080.296đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 700; color: #087f70; background: rgba(43, 212, 174, 0.08);">1.991.246đ</td>
              <td style="padding: 11px 12px; text-align: center; color: var(--text);">1.033.800đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--navy);">1.863.400đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 10px 14px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <img src="assets/img/cks/image9.jpg" alt="Fast-CA" style="height: 30px; width: 56px; object-fit: contain; border-radius: 4px; flex-shrink: 0;">
                  <div style="min-width: 0;">
                    <div style="font-weight: 700; color: var(--navy); font-size: 0.92rem; line-height: 1.25; white-space: nowrap;">Fast-CA</div>
                    <a href="post.html?id=11" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 3px; font-size: 0.72rem; font-weight: 600; color: #087f70; text-decoration: none; margin-top: 3px; border: 1px solid rgba(8, 127, 112, 0.3); padding: 1px 7px; border-radius: 3px; background: rgba(43, 212, 174, 0.08); white-space: nowrap; line-height: 1.3;">
                      <span>Xem chi tiết ↗</span>
                    </a>
                  </div>
                </div>
              </td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--brand);">1.196.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 700; color: #087f70; background: rgba(43, 212, 174, 0.08);">1.710.000đ</td>
              <td style="padding: 11px 12px; text-align: center; color: var(--text);">938.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--navy);">1.774.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 10px 14px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <img src="assets/img/cks/image1.png" alt="NC-CA" style="height: 30px; width: 56px; object-fit: contain; border-radius: 4px; flex-shrink: 0;">
                  <div style="min-width: 0;">
                    <div style="font-weight: 700; color: var(--navy); font-size: 0.92rem; line-height: 1.25; white-space: nowrap;">NC-CA</div>
                    <a href="post.html?id=12" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 3px; font-size: 0.72rem; font-weight: 600; color: #087f70; text-decoration: none; margin-top: 3px; border: 1px solid rgba(8, 127, 112, 0.3); padding: 1px 7px; border-radius: 3px; background: rgba(43, 212, 174, 0.08); white-space: nowrap; line-height: 1.3;">
                      <span>Xem chi tiết ↗</span>
                    </a>
                  </div>
                </div>
              </td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--brand);">1.131.800đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 700; color: #087f70; background: rgba(43, 212, 174, 0.08);">1.782.500đ</td>
              <td style="padding: 11px 12px; text-align: center; color: var(--text);">925.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--navy);">1.745.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 10px 14px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <img src="assets/img/cks/image4.jpg" alt="Win-CA" style="height: 30px; width: 56px; object-fit: contain; border-radius: 4px; flex-shrink: 0;">
                  <div style="min-width: 0;">
                    <div style="font-weight: 700; color: var(--navy); font-size: 0.92rem; line-height: 1.25; white-space: nowrap;">Win-CA</div>
                    <a href="post.html?id=13" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 3px; font-size: 0.72rem; font-weight: 600; color: #087f70; text-decoration: none; margin-top: 3px; border: 1px solid rgba(8, 127, 112, 0.3); padding: 1px 7px; border-radius: 3px; background: rgba(43, 212, 174, 0.08); white-space: nowrap; line-height: 1.3;">
                      <span>Xem chi tiết ↗</span>
                    </a>
                  </div>
                </div>
              </td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--brand);">980.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 700; color: #087f70; background: rgba(43, 212, 174, 0.08);">1.700.000đ</td>
              <td style="padding: 11px 12px; text-align: center; color: var(--text);">940.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--navy);">1.580.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 10px 14px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <img src="assets/img/cks/image7.png" alt="VinCA" style="height: 30px; width: 56px; object-fit: contain; border-radius: 4px; flex-shrink: 0;">
                  <div style="min-width: 0;">
                    <div style="font-weight: 700; color: var(--navy); font-size: 0.92rem; line-height: 1.25; white-space: nowrap;">VinCA</div>
                    <a href="post.html?id=14" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 3px; font-size: 0.72rem; font-weight: 600; color: #087f70; text-decoration: none; margin-top: 3px; border: 1px solid rgba(8, 127, 112, 0.3); padding: 1px 7px; border-radius: 3px; background: rgba(43, 212, 174, 0.08); white-space: nowrap; line-height: 1.3;">
                      <span>Xem chi tiết ↗</span>
                    </a>
                  </div>
                </div>
              </td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--brand);">1.200.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 700; color: #087f70; background: rgba(43, 212, 174, 0.08);">1.790.000đ</td>
              <td style="padding: 11px 12px; text-align: center; color: var(--text);">910.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--navy);">1.674.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 10px 14px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <img src="assets/img/cks/image17.png" alt="Newtel-CA" style="height: 30px; width: 56px; object-fit: contain; border-radius: 4px; flex-shrink: 0;">
                  <div style="min-width: 0;">
                    <div style="font-weight: 700; color: var(--navy); font-size: 0.92rem; line-height: 1.25; white-space: nowrap;">Newtel-CA</div>
                    <a href="post.html?id=15" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 3px; font-size: 0.72rem; font-weight: 600; color: #087f70; text-decoration: none; margin-top: 3px; border: 1px solid rgba(8, 127, 112, 0.3); padding: 1px 7px; border-radius: 3px; background: rgba(43, 212, 174, 0.08); white-space: nowrap; line-height: 1.3;">
                      <span>Xem chi tiết ↗</span>
                    </a>
                  </div>
                </div>
              </td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--brand);">1.210.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 700; color: #087f70; background: rgba(43, 212, 174, 0.08);">1.650.000đ</td>
              <td style="padding: 11px 12px; text-align: center; color: var(--text);">970.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--navy);">1.600.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 10px 14px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <img src="assets/img/cks/image13.png" alt="I-CA" style="height: 30px; width: 56px; object-fit: contain; border-radius: 4px; flex-shrink: 0;">
                  <div style="min-width: 0;">
                    <div style="font-weight: 700; color: var(--navy); font-size: 0.92rem; line-height: 1.25; white-space: nowrap;">I-CA</div>
                    <a href="post.html?id=16" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 3px; font-size: 0.72rem; font-weight: 600; color: #087f70; text-decoration: none; margin-top: 3px; border: 1px solid rgba(8, 127, 112, 0.3); padding: 1px 7px; border-radius: 3px; background: rgba(43, 212, 174, 0.08); white-space: nowrap; line-height: 1.3;">
                      <span>Xem chi tiết ↗</span>
                    </a>
                  </div>
                </div>
              </td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--brand);">1.170.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 700; color: #087f70; background: rgba(43, 212, 174, 0.08);">1.570.000đ</td>
              <td style="padding: 11px 12px; text-align: center; color: var(--text);">820.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--navy);">1.600.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 10px 14px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <img src="assets/img/cks/image24.png" alt="CA2" style="height: 30px; width: 56px; object-fit: contain; border-radius: 4px; flex-shrink: 0;">
                  <div style="min-width: 0;">
                    <div style="font-weight: 700; color: var(--navy); font-size: 0.92rem; line-height: 1.25; white-space: nowrap;">CA2</div>
                    <a href="post.html?id=17" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 3px; font-size: 0.72rem; font-weight: 600; color: #087f70; text-decoration: none; margin-top: 3px; border: 1px solid rgba(8, 127, 112, 0.3); padding: 1px 7px; border-radius: 3px; background: rgba(43, 212, 174, 0.08); white-space: nowrap; line-height: 1.3;">
                      <span>Xem chi tiết ↗</span>
                    </a>
                  </div>
                </div>
              </td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--brand);">1.602.100đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 700; color: #087f70; background: rgba(43, 212, 174, 0.08);">2.328.800đ</td>
              <td style="padding: 11px 12px; text-align: center; color: var(--text);">1.052.100đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--navy);">2.336.300đ</td>
            </tr>
            <tr style="background: #ffffff; ">
              <td style="padding: 10px 14px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <img src="assets/img/cks/image11.png" alt="VNPT-CA" style="height: 30px; width: 56px; object-fit: contain; border-radius: 4px; flex-shrink: 0;">
                  <div style="min-width: 0;">
                    <div style="font-weight: 700; color: var(--navy); font-size: 0.92rem; line-height: 1.25; white-space: nowrap;">VNPT-CA</div>
                    <a href="post.html?id=18" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 3px; font-size: 0.72rem; font-weight: 600; color: #087f70; text-decoration: none; margin-top: 3px; border: 1px solid rgba(8, 127, 112, 0.3); padding: 1px 7px; border-radius: 3px; background: rgba(43, 212, 174, 0.08); white-space: nowrap; line-height: 1.3;">
                      <span>Xem chi tiết ↗</span>
                    </a>
                  </div>
                </div>
              </td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--brand);">1.275.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 700; color: #087f70; background: rgba(43, 212, 174, 0.08);">2.515.000đ</td>
              <td style="padding: 11px 12px; text-align: center; color: var(--text);">1.060.000đ</td>
              <td style="padding: 11px 12px; text-align: center; font-weight: 600; color: var(--navy);">2.475.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">BẠN CẦN TƯ VẤN LỰA CHỌN GÓI CƯỚC CHỮ KÝ SỐ TỐT NHẤT?</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Liên hệ ngay chuyên viên VinhND để nhận báo giá chiết khấu riêng cho Doanh nghiệp, Đại lý & Kế toán dịch vụ!</p>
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
    anh: "assets/img/cks/image27.jpg",
    tomTat: "Bảng giá Chữ ký số Viettel-CA dành cho Doanh nghiệp, Cá nhân và HSM ký hóa đơn điện tử (1 năm, 2 năm, 3 năm) đã có VAT và kèm thiết bị Token. Kích hoạt 15 phút, hỗ trợ cài đặt thuế, BHXH 24/7.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 22px; flex-wrap: wrap; background: #fff; padding: 14px 20px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 16px;">
          <img src="assets/img/cks/image27.jpg" alt="Logo Viettel-CA" style="height: 52px; max-width: 150px; object-fit: contain; border-radius: 4px;">
          <div>
            <h4 style="margin: 0; font-size: 1.2rem; color: var(--navy); font-weight: 700;">Chữ Ký Số Viettel-CA</h4>
            <span style="font-size: 0.88rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Thiết bị USB Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 8px 20px; font-size: 0.92rem;">
          <span>💬 Đặt mua qua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.65; margin-bottom: 1.25rem;">
        <strong>Chữ ký số Viettel-CA</strong> là dịch vụ chứng thư số hàng đầu của Tập đoàn Công nghiệp - Viễn thông Quân đội (Viettel), được tin dùng bởi hơn 500.000 doanh nghiệp trên cả nước nhờ tính bảo mật quân sự, hạ tầng ổn định và khả năng tương thích 100% với hệ thống Thuế điện tử (eTax), Hải quan, BHXH, Đấu thầu và Cổng Dịch vụ công Quốc gia.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 13px 18px; border-radius: 6px; margin-bottom: 22px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ CAM KẾT BÁO GIÁ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán tại các bảng dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh phụ phí và hỗ trợ cài đặt tận nơi qua UltraViewer!</span>
      </div>

      <h3 style="color: var(--brand); margin-top: 26px; margin-bottom: 12px; font-size: 1.15rem; display: flex; align-items: center; gap: 8px;">
        <span style="background: var(--navy); color: var(--mint); width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 0.85rem;">1</span>
        <span>VIETTEL TỔ CHỨC/DOANH NGHIỆP</span>
      </h3>
      <div style="overflow-x: auto; margin-bottom: 24px; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse; min-width: 580px; font-size: 0.95rem; table-layout: fixed;">
          <colgroup>
            <col style="width: 37%;">
            <col style="width: 21%;">
            <col style="width: 20%;">
            <col style="width: 22%;">
          </colgroup>
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 12px 16px; text-align: left; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Gói Cước</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giá Niêm Yết</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giảm Giá</th>
              <th style="padding: 12px 16px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--mint);">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.792.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-512.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.280.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 2 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.691.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-921.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.770.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">3.052.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.052.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.000.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.252.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-277.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">975.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 2 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.151.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-741.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.410.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); ">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.856.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-926.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.930.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 26px; margin-bottom: 12px; font-size: 1.15rem; display: flex; align-items: center; gap: 8px;">
        <span style="background: var(--navy); color: var(--mint); width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 0.85rem;">2</span>
        <span>VIETTEL CÁ NHÂN ĐẠI TRÀ</span>
      </h3>
      <div style="overflow-x: auto; margin-bottom: 24px; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse; min-width: 580px; font-size: 0.95rem; table-layout: fixed;">
          <colgroup>
            <col style="width: 37%;">
            <col style="width: 21%;">
            <col style="width: 20%;">
            <col style="width: 22%;">
          </colgroup>
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 12px 16px; text-align: left; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Gói Cước</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giá Niêm Yết</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giảm Giá</th>
              <th style="padding: 12px 16px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--mint);">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.026.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-176.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">850.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 2 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.366.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-246.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.120.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.544.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-244.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.300.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">486.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-46.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">440.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 2 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">826.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-51.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">775.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); ">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.166.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-44.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.122.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 26px; margin-bottom: 12px; font-size: 1.15rem; display: flex; align-items: center; gap: 8px;">
        <span style="background: var(--navy); color: var(--mint); width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 0.85rem;">3</span>
        <span>VIETTEL HSM CHỈ KÝ HÓA ĐƠN VIETTEL</span>
      </h3>
      <div style="overflow-x: auto; margin-bottom: 24px; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse; min-width: 580px; font-size: 0.95rem; table-layout: fixed;">
          <colgroup>
            <col style="width: 37%;">
            <col style="width: 21%;">
            <col style="width: 20%;">
            <col style="width: 22%;">
          </colgroup>
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 12px 16px; text-align: left; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Gói Cước</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giá Niêm Yết</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giảm Giá</th>
              <th style="padding: 12px 16px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--mint);">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">864.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-140.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">724.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 2 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.620.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-425.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.195.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.268.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-555.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.713.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">864.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-140.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">724.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 2 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.620.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-425.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.195.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); ">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.268.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-555.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.713.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 28px; margin-bottom: 14px; font-size: 1.15rem;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần đổi Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo quá trình giao dịch điện tử thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN VIETTEL-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật UltraViewer 24/7</p>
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
    anh: "assets/img/cks/image19.jpg",
    tomTat: "Bảng giá Chữ ký số FPT-CA chính hãng mới nhất 2026 dành cho Tổ chức và Doanh nghiệp. Chiết khấu cao gói 1 năm, 2 năm, 3 năm kèm thiết bị USB Token, đã bao gồm 10% VAT.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 22px; flex-wrap: wrap; background: #fff; padding: 14px 20px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 16px;">
          <img src="assets/img/cks/image19.jpg" alt="Logo FPT-CA" style="height: 52px; max-width: 150px; object-fit: contain; border-radius: 4px;">
          <div>
            <h4 style="margin: 0; font-size: 1.2rem; color: var(--navy); font-weight: 700;">Chữ Ký Số FPT-CA</h4>
            <span style="font-size: 0.88rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Thiết bị USB Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 8px 20px; font-size: 0.92rem;">
          <span>💬 Đặt mua qua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.65; margin-bottom: 1.25rem;">
        <strong>Chữ ký số FPT-CA</strong> do Công ty Cổ phần Hệ thống Thông tin FPT phát triển, đạt tiêu chuẩn quốc tế về bảo mật và vận hành trên nền tảng đám mây tốc độ cao. Dịch vụ tương thích hoàn hảo với mọi ứng dụng Thuế điện tử, Hải quan, BHXH và Hóa đơn điện tử.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 13px 18px; border-radius: 6px; margin-bottom: 22px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ CAM KẾT BÁO GIÁ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán tại các bảng dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh phụ phí và hỗ trợ cài đặt tận nơi qua UltraViewer!</span>
      </div>

      <h3 style="color: var(--brand); margin-top: 26px; margin-bottom: 12px; font-size: 1.15rem; display: flex; align-items: center; gap: 8px;">
        <span style="background: var(--navy); color: var(--mint); width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 0.85rem;">1</span>
        <span>FPT-CA TỔ CHỨC/DOANH NGHIỆP</span>
      </h3>
      <div style="overflow-x: auto; margin-bottom: 24px; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse; min-width: 580px; font-size: 0.95rem; table-layout: fixed;">
          <colgroup>
            <col style="width: 37%;">
            <col style="width: 21%;">
            <col style="width: 20%;">
            <col style="width: 22%;">
          </colgroup>
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 12px 16px; text-align: left; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Gói Cước</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giá Niêm Yết</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giảm Giá</th>
              <th style="padding: 12px 16px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--mint);">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.782.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-502.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.280.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 2 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.673.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-743.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.930.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">3.051.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-861.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.190.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.242.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-292.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">950.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 2 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.133.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-533.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.600.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); ">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.835.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-815.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.020.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 28px; margin-bottom: 14px; font-size: 1.15rem;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần đổi Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo quá trình giao dịch điện tử thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN FPT-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật UltraViewer 24/7</p>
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
    tieuDe: "Báo giá Chữ ký số Vina-CA (Cấp mới & Gia hạn) chiết khấu cao 2026",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image23.png",
    tomTat: "Bảng giá Chữ ký số Vina-CA cấp mới và gia hạn giá ưu đãi nhất thị trường. Đã có VAT 10% và thiết bị Token, hỗ trợ nộp thuế, BHXH, hải quan trọn đời gói cước.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 22px; flex-wrap: wrap; background: #fff; padding: 14px 20px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 16px;">
          <img src="assets/img/cks/image23.png" alt="Logo Vina-CA" style="height: 52px; max-width: 150px; object-fit: contain; border-radius: 4px;">
          <div>
            <h4 style="margin: 0; font-size: 1.2rem; color: var(--navy); font-weight: 700;">Chữ Ký Số Vina-CA</h4>
            <span style="font-size: 0.88rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Thiết bị USB Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 8px 20px; font-size: 0.92rem;">
          <span>💬 Đặt mua qua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.65; margin-bottom: 1.25rem;">
        <strong>Chữ ký số Vina-CA</strong> là một trong những nhà cung cấp chứng thư số công cộng lâu năm và uy tín tại Việt Nam, nổi bật với chính sách giá cực kỳ cạnh tranh và quy trình hỗ trợ kỹ thuật tận tình, nhanh chóng.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 13px 18px; border-radius: 6px; margin-bottom: 22px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ CAM KẾT BÁO GIÁ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán tại các bảng dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh phụ phí và hỗ trợ cài đặt tận nơi qua UltraViewer!</span>
      </div>

      <div style="text-align: center; margin: 18px 0 24px;">
        <img src="assets/img/cks/image5.png" alt="Bảng giá & Thiết bị Token Vina-CA" style="max-width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
      </div>

      <h3 style="color: var(--brand); margin-top: 26px; margin-bottom: 12px; font-size: 1.15rem; display: flex; align-items: center; gap: 8px;">
        <span style="background: var(--navy); color: var(--mint); width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 0.85rem;">1</span>
        <span>VINA-SMARTSIGN TỔ CHỨC/DOANH NGHIỆP</span>
      </h3>
      <div style="overflow-x: auto; margin-bottom: 24px; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse; min-width: 580px; font-size: 0.95rem; table-layout: fixed;">
          <colgroup>
            <col style="width: 37%;">
            <col style="width: 21%;">
            <col style="width: 20%;">
            <col style="width: 22%;">
          </colgroup>
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 12px 16px; text-align: left; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Gói Cước</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giá Niêm Yết</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giảm Giá</th>
              <th style="padding: 12px 16px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--mint);">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.782.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-701.704đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.080.296đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 2 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.673.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-892.400đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.780.600đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">3.051.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.059.754đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.991.246đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.300.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-266.200đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.033.800đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 2 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.200.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-588.900đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.611.100đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); ">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.560.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-696.600đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.863.400đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 28px; margin-bottom: 14px; font-size: 1.15rem;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần đổi Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo quá trình giao dịch điện tử thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN VINA-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật UltraViewer 24/7</p>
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
    anh: "assets/img/cks/image9.jpg",
    tomTat: "Bảng giá Chữ ký số Fast-CA 1 năm, 2 năm, 3 năm, 4 năm và 5 năm giá rẻ nhất 2026. Bàn giao thiết bị Token tận nơi, hỗ trợ cài đặt eTax, BHXH, hóa đơn điện tử miễn phí.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 22px; flex-wrap: wrap; background: #fff; padding: 14px 20px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 16px;">
          <img src="assets/img/cks/image9.jpg" alt="Logo Fast-CA" style="height: 52px; max-width: 150px; object-fit: contain; border-radius: 4px;">
          <div>
            <h4 style="margin: 0; font-size: 1.2rem; color: var(--navy); font-weight: 700;">Chữ Ký Số Fast-CA</h4>
            <span style="font-size: 0.88rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Thiết bị USB Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 8px 20px; font-size: 0.92rem;">
          <span>💬 Đặt mua qua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.65; margin-bottom: 1.25rem;">
        <strong>Chữ ký số Fast-CA</strong> mang đến giải pháp ký số bảo mật, tiện lợi với đa dạng các gói cước linh hoạt từ 1 năm đến tận 5 năm, giúp doanh nghiệp tối ưu chi phí vận hành tối đa.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 13px 18px; border-radius: 6px; margin-bottom: 22px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ CAM KẾT BÁO GIÁ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán tại các bảng dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh phụ phí và hỗ trợ cài đặt tận nơi qua UltraViewer!</span>
      </div>

      <div style="text-align: center; margin: 18px 0 24px;">
        <img src="assets/img/cks/image25.png" alt="Bảng giá & Thiết bị Token Fast-CA" style="max-width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
      </div>

      <h3 style="color: var(--brand); margin-top: 26px; margin-bottom: 12px; font-size: 1.15rem; display: flex; align-items: center; gap: 8px;">
        <span style="background: var(--navy); color: var(--mint); width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 0.85rem;">1</span>
        <span>FASTCA TỔ CHỨC/DOANH NGHIỆP</span>
      </h3>
      <div style="overflow-x: auto; margin-bottom: 24px; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse; min-width: 580px; font-size: 0.95rem; table-layout: fixed;">
          <colgroup>
            <col style="width: 37%;">
            <col style="width: 21%;">
            <col style="width: 20%;">
            <col style="width: 22%;">
          </colgroup>
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 12px 16px; text-align: left; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Gói Cước</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giá Niêm Yết</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giảm Giá</th>
              <th style="padding: 12px 16px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--mint);">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.620.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-424.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.196.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 2 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.700.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.094.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.606.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">3.132.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.422.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.710.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 4 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">3.564.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.500.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.064.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 5 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">3.780.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.564.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.216.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.296.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-358.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">938.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 2 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.376.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-898.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.478.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.808.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.034.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.774.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 4 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">3.240.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.270.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.970.000đ</td>
            </tr>
            <tr style="background: var(--paper); ">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 5 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">3.456.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.338.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.118.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 28px; margin-bottom: 14px; font-size: 1.15rem;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần đổi Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo quá trình giao dịch điện tử thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN FAST-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật UltraViewer 24/7</p>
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
    anh: "assets/img/cks/image1.png",
    tomTat: "Bảng giá Chữ ký số NC-CA cấp mới và gia hạn chiết khấu cao. Giá thực thu đã gồm VAT 10% và Token, cam kết đồng hành kỹ thuật xử lý lỗi ký số nhanh chóng.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 22px; flex-wrap: wrap; background: #fff; padding: 14px 20px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 16px;">
          <img src="assets/img/cks/image1.png" alt="Logo NC-CA" style="height: 52px; max-width: 150px; object-fit: contain; border-radius: 4px;">
          <div>
            <h4 style="margin: 0; font-size: 1.2rem; color: var(--navy); font-weight: 700;">Chữ Ký Số NC-CA</h4>
            <span style="font-size: 0.88rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Thiết bị USB Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 8px 20px; font-size: 0.92rem;">
          <span>💬 Đặt mua qua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.65; margin-bottom: 1.25rem;">
        <strong>Chữ ký số NC-CA</strong> được cấp phép bởi Bộ Thông tin và Truyền thông, mang đến giải pháp ký điện tử an toàn cho doanh nghiệp vừa và nhỏ với mức giá tiết kiệm hàng đầu thị trường.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 13px 18px; border-radius: 6px; margin-bottom: 22px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ CAM KẾT BÁO GIÁ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán tại các bảng dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh phụ phí và hỗ trợ cài đặt tận nơi qua UltraViewer!</span>
      </div>

      <div style="text-align: center; margin: 18px 0 24px;">
        <img src="assets/img/cks/image20.png" alt="Bảng giá & Thiết bị Token NC-CA" style="max-width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
      </div>

      <h3 style="color: var(--brand); margin-top: 26px; margin-bottom: 12px; font-size: 1.15rem; display: flex; align-items: center; gap: 8px;">
        <span style="background: var(--navy); color: var(--mint); width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 0.85rem;">1</span>
        <span>NCCA TỔ CHỨC/DOANH NGHIỆP</span>
      </h3>
      <div style="overflow-x: auto; margin-bottom: 24px; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse; min-width: 580px; font-size: 0.95rem; table-layout: fixed;">
          <colgroup>
            <col style="width: 37%;">
            <col style="width: 21%;">
            <col style="width: 20%;">
            <col style="width: 22%;">
          </colgroup>
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 12px 16px; text-align: left; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Gói Cước</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giá Niêm Yết</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giảm Giá</th>
              <th style="padding: 12px 16px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--mint);">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.360.800đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-229.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.131.800đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 2 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.116.800đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-616.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.500.800đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.916.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.133.500đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.782.500đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.188.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-263.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">925.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 2 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.944.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-544.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.400.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); ">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.570.400đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-825.400đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.745.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 28px; margin-bottom: 14px; font-size: 1.15rem;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần đổi Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo quá trình giao dịch điện tử thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN NC-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật UltraViewer 24/7</p>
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
    anh: "assets/img/cks/image4.jpg",
    tomTat: "Bảng giá Chữ ký số Win-CA cấp mới chỉ từ 980.000đ trọn gói kèm Token và VAT. Hỗ trợ kích hoạt trong 15 phút, cập nhật chứng thư số lên cơ quan Thuế ngay sau khi cấp.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 22px; flex-wrap: wrap; background: #fff; padding: 14px 20px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 16px;">
          <img src="assets/img/cks/image4.jpg" alt="Logo Win-CA" style="height: 52px; max-width: 150px; object-fit: contain; border-radius: 4px;">
          <div>
            <h4 style="margin: 0; font-size: 1.2rem; color: var(--navy); font-weight: 700;">Chữ Ký Số Win-CA</h4>
            <span style="font-size: 0.88rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Thiết bị USB Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 8px 20px; font-size: 0.92rem;">
          <span>💬 Đặt mua qua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.65; margin-bottom: 1.25rem;">
        <strong>Chữ ký số Win-CA</strong> là sự lựa chọn tối ưu cho các doanh nghiệp mới thành lập và hộ kinh doanh cần tối ưu chi phí ban đầu mà vẫn đảm bảo tính pháp lý và độ ổn định khi giao dịch điện tử.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 13px 18px; border-radius: 6px; margin-bottom: 22px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ CAM KẾT BÁO GIÁ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán tại các bảng dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh phụ phí và hỗ trợ cài đặt tận nơi qua UltraViewer!</span>
      </div>

      <div style="text-align: center; margin: 18px 0 24px;">
        <img src="assets/img/cks/image8.png" alt="Bảng giá & Thiết bị Token Win-CA" style="max-width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
      </div>

      <h3 style="color: var(--brand); margin-top: 26px; margin-bottom: 12px; font-size: 1.15rem; display: flex; align-items: center; gap: 8px;">
        <span style="background: var(--navy); color: var(--mint); width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 0.85rem;">1</span>
        <span>WINCA TỔ CHỨC/DOANH NGHIỆP</span>
      </h3>
      <div style="overflow-x: auto; margin-bottom: 24px; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse; min-width: 580px; font-size: 0.95rem; table-layout: fixed;">
          <colgroup>
            <col style="width: 37%;">
            <col style="width: 21%;">
            <col style="width: 20%;">
            <col style="width: 22%;">
          </colgroup>
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 12px 16px; text-align: left; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Gói Cước</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giá Niêm Yết</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giảm Giá</th>
              <th style="padding: 12px 16px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--mint);">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.792.800đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-812.800đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">980.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 2 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.689.200đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.149.200đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.540.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">3.024.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.324.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.700.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.252.800đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-312.800đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">940.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 2 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.149.200đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-799.200đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.350.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); ">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.808.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.228.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.580.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 28px; margin-bottom: 14px; font-size: 1.15rem;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần đổi Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo quá trình giao dịch điện tử thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN WIN-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật UltraViewer 24/7</p>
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
    tieuDe: "Báo giá Chữ ký số VinCA (Gói 6 tháng đến 3 năm) giá ưu đãi 2026",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image7.png",
    tomTat: "Bảng giá Chữ ký số VinCA gói 6 tháng, 1 năm, 2 năm, 3 năm giá cực tốt. Hỗ trợ kỹ thuật UltraViewer ký tờ khai thuế, nộp bảo hiểm xã hội nhanh chóng.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 22px; flex-wrap: wrap; background: #fff; padding: 14px 20px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 16px;">
          <img src="assets/img/cks/image7.png" alt="Logo VinCA" style="height: 52px; max-width: 150px; object-fit: contain; border-radius: 4px;">
          <div>
            <h4 style="margin: 0; font-size: 1.2rem; color: var(--navy); font-weight: 700;">Chữ Ký Số VinCA</h4>
            <span style="font-size: 0.88rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Thiết bị USB Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 8px 20px; font-size: 0.92rem;">
          <span>💬 Đặt mua qua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.65; margin-bottom: 1.25rem;">
        <strong>Chữ ký số VinCA</strong> cung cấp giải pháp xác thực số linh hoạt với các gói cước ngắn hạn từ 6 tháng đến dài hạn 3 năm, phù hợp cho cả dự án ngắn hạn lẫn doanh nghiệp hoạt động lâu năm.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 13px 18px; border-radius: 6px; margin-bottom: 22px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ CAM KẾT BÁO GIÁ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán tại các bảng dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh phụ phí và hỗ trợ cài đặt tận nơi qua UltraViewer!</span>
      </div>

      <div style="text-align: center; margin: 18px 0 24px;">
        <img src="assets/img/cks/image18.png" alt="Bảng giá & Thiết bị Token VinCA" style="max-width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
      </div>

      <h3 style="color: var(--brand); margin-top: 26px; margin-bottom: 12px; font-size: 1.15rem; display: flex; align-items: center; gap: 8px;">
        <span style="background: var(--navy); color: var(--mint); width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 0.85rem;">1</span>
        <span>VINCA LATECH TỔ CHỨC/DOANH NGHIỆP</span>
      </h3>
      <div style="overflow-x: auto; margin-bottom: 24px; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse; min-width: 580px; font-size: 0.95rem; table-layout: fixed;">
          <colgroup>
            <col style="width: 37%;">
            <col style="width: 21%;">
            <col style="width: 20%;">
            <col style="width: 22%;">
          </colgroup>
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 12px 16px; text-align: left; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Gói Cước</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giá Niêm Yết</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giảm Giá</th>
              <th style="padding: 12px 16px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--mint);">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 6 tháng</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.292.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-422.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">870.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.832.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-632.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.200.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 2 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.696.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.136.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.560.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">3.024.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.234.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.790.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 6 tháng</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">669.600đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-69.600đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">600.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.209.600đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-299.600đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">910.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 2 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.073.600đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-663.600đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.410.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); ">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.808.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.134.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.674.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 28px; margin-bottom: 14px; font-size: 1.15rem;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần đổi Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo quá trình giao dịch điện tử thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN VINCA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật UltraViewer 24/7</p>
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
    anh: "assets/img/cks/image17.png",
    tomTat: "Bảng giá Chữ ký số Newtel-CA cấp mới chỉ từ 760.000đ. Đã có VAT và thiết bị Token, thủ tục online đơn giản kích hoạt trong 15 phút.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 22px; flex-wrap: wrap; background: #fff; padding: 14px 20px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 16px;">
          <img src="assets/img/cks/image17.png" alt="Logo Newtel-CA" style="height: 52px; max-width: 150px; object-fit: contain; border-radius: 4px;">
          <div>
            <h4 style="margin: 0; font-size: 1.2rem; color: var(--navy); font-weight: 700;">Chữ Ký Số Newtel-CA</h4>
            <span style="font-size: 0.88rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Thiết bị USB Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 8px 20px; font-size: 0.92rem;">
          <span>💬 Đặt mua qua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.65; margin-bottom: 1.25rem;">
        <strong>Chữ ký số Newtel-CA</strong> khẳng định vị thế với độ ổn định cao, tương thích tốt với mọi trình duyệt và hệ điều hành, giúp việc ký nộp tờ khai thuế, xuất hóa đơn diễn ra mượt mà.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 13px 18px; border-radius: 6px; margin-bottom: 22px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ CAM KẾT BÁO GIÁ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán tại các bảng dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh phụ phí và hỗ trợ cài đặt tận nơi qua UltraViewer!</span>
      </div>

      <div style="text-align: center; margin: 18px 0 24px;">
        <img src="assets/img/cks/image6.png" alt="Bảng giá & Thiết bị Token Newtel-CA" style="max-width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
      </div>

      <h3 style="color: var(--brand); margin-top: 26px; margin-bottom: 12px; font-size: 1.15rem; display: flex; align-items: center; gap: 8px;">
        <span style="background: var(--navy); color: var(--mint); width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 0.85rem;">1</span>
        <span>NEWTEL TỔ CHỨC/DOANH NGHIỆP</span>
      </h3>
      <div style="overflow-x: auto; margin-bottom: 24px; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse; min-width: 580px; font-size: 0.95rem; table-layout: fixed;">
          <colgroup>
            <col style="width: 37%;">
            <col style="width: 21%;">
            <col style="width: 20%;">
            <col style="width: 22%;">
          </colgroup>
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 12px 16px; text-align: left; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Gói Cước</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giá Niêm Yết</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giảm Giá</th>
              <th style="padding: 12px 16px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--mint);">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 6 tháng</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">962.182đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-202.182đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">760.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.791.818đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-581.818đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.210.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 2 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.692.145đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.292.145đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.400.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">3.052.473đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.402.473đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.650.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.251.818đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-281.818đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">970.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Gia hạn 2 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.152.145đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-752.145đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.400.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); ">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.856.109đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.256.109đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.600.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 28px; margin-bottom: 14px; font-size: 1.15rem;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần đổi Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo quá trình giao dịch điện tử thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN NEWTEL-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật UltraViewer 24/7</p>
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
    anh: "assets/img/cks/image13.png",
    tomTat: "Bảng giá Chữ ký số I-CA cấp mới và gia hạn chiết khấu sâu 2026. Bàn giao thiết bị và xuất hóa đơn VAT đầy đủ, hỗ trợ cài đặt từ xa qua UltraViewer 24/7.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 22px; flex-wrap: wrap; background: #fff; padding: 14px 20px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 16px;">
          <img src="assets/img/cks/image13.png" alt="Logo I-CA" style="height: 52px; max-width: 150px; object-fit: contain; border-radius: 4px;">
          <div>
            <h4 style="margin: 0; font-size: 1.2rem; color: var(--navy); font-weight: 700;">Chữ Ký Số I-CA</h4>
            <span style="font-size: 0.88rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Thiết bị USB Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 8px 20px; font-size: 0.92rem;">
          <span>💬 Đặt mua qua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.65; margin-bottom: 1.25rem;">
        <strong>Chữ ký số I-CA</strong> mang đến giải pháp ký số đạt tiêu chuẩn an toàn thông tin khắt khe, giúp doanh nghiệp ký kết hợp đồng điện tử, khai thuế và hải quan một cách an toàn, bảo mật tuyệt đối.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 13px 18px; border-radius: 6px; margin-bottom: 22px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ CAM KẾT BÁO GIÁ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán tại các bảng dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh phụ phí và hỗ trợ cài đặt tận nơi qua UltraViewer!</span>
      </div>

      <div style="text-align: center; margin: 18px 0 24px;">
        <img src="assets/img/cks/image12.png" alt="Bảng giá & Thiết bị Token I-CA" style="max-width: 100%; max-height: 320px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
      </div>

      <h3 style="color: var(--brand); margin-top: 26px; margin-bottom: 12px; font-size: 1.15rem; display: flex; align-items: center; gap: 8px;">
        <span style="background: var(--navy); color: var(--mint); width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 0.85rem;">1</span>
        <span>ICA TỔ CHỨC/DOANH NGHIỆP</span>
      </h3>
      <div style="overflow-x: auto; margin-bottom: 24px; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse; min-width: 580px; font-size: 0.95rem; table-layout: fixed;">
          <colgroup>
            <col style="width: 37%;">
            <col style="width: 21%;">
            <col style="width: 20%;">
            <col style="width: 22%;">
          </colgroup>
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 12px 16px; text-align: left; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Gói Cước</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giá Niêm Yết</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giảm Giá</th>
              <th style="padding: 12px 16px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--mint);">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.792.800đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-622.800đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.170.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 2 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.700.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.170.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.530.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">3.024.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.454.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.570.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.252.800đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-432.800đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">820.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 2 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.149.200đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-769.200đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.380.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); ">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.808.000đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-1.208.000đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.600.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 28px; margin-bottom: 14px; font-size: 1.15rem;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần đổi Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo quá trình giao dịch điện tử thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN I-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật UltraViewer 24/7</p>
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
    tieuDe: "Báo giá Chữ ký số CA2 chính hãng chiết khấu tốt nhất 2026",
    chuDe: "Báo giá Chữ ký số",
    ngayDang: "29/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/cks/image24.png",
    tomTat: "Bảng giá Chữ ký số CA2 chính hãng 2026. Cấp mới và gia hạn nhanh chóng, hỗ trợ cập nhật chứng thư số lên Thuế eTax, Dịch vụ công, BHXH toàn diện.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 22px; flex-wrap: wrap; background: #fff; padding: 14px 20px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 16px;">
          <img src="assets/img/cks/image24.png" alt="Logo CA2" style="height: 52px; max-width: 150px; object-fit: contain; border-radius: 4px;">
          <div>
            <h4 style="margin: 0; font-size: 1.2rem; color: var(--navy); font-weight: 700;">Chữ Ký Số CA2</h4>
            <span style="font-size: 0.88rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Thiết bị USB Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 8px 20px; font-size: 0.92rem;">
          <span>💬 Đặt mua qua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.65; margin-bottom: 1.25rem;">
        <strong>Chữ ký số CA2</strong> là một trong những nhà cung cấp chứng thực chữ ký số công cộng đầu tiên tại Việt Nam, sở hữu bề dày kinh nghiệm và hạ tầng kỹ thuật đạt chuẩn quốc tế.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 13px 18px; border-radius: 6px; margin-bottom: 22px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ CAM KẾT BÁO GIÁ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán tại các bảng dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh phụ phí và hỗ trợ cài đặt tận nơi qua UltraViewer!</span>
      </div>

      <h3 style="color: var(--brand); margin-top: 26px; margin-bottom: 12px; font-size: 1.15rem; display: flex; align-items: center; gap: 8px;">
        <span style="background: var(--navy); color: var(--mint); width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 0.85rem;">1</span>
        <span>NACENCOM TỔ CHỨC/DOANH NGHIỆP</span>
      </h3>
      <div style="overflow-x: auto; margin-bottom: 24px; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse; min-width: 580px; font-size: 0.95rem; table-layout: fixed;">
          <colgroup>
            <col style="width: 37%;">
            <col style="width: 21%;">
            <col style="width: 20%;">
            <col style="width: 22%;">
          </colgroup>
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 12px 16px; text-align: left; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Gói Cước</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giá Niêm Yết</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giảm Giá</th>
              <th style="padding: 12px 16px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--mint);">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.793.880đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-191.780đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.602.100đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 2 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.691.360đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-352.160đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.339.200đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">3.054.240đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-725.440đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.328.800đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.253.880đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-201.780đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.052.100đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 2 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.151.360đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-362.160đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.789.200đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); ">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.854.440đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-518.140đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.336.300đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 28px; margin-bottom: 14px; font-size: 1.15rem;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần đổi Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo quá trình giao dịch điện tử thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN CA2 NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật UltraViewer 24/7</p>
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
    anh: "assets/img/cks/image11.png",
    tomTat: "Bảng giá Chữ ký số VNPT-CA chính hãng cho Doanh nghiệp tại Hà Nội (Gói 1 năm, 2 năm, 3 năm). Giá đã gồm 10% VAT & Token, hỗ trợ kỹ thuật trực tiếp và từ xa qua UltraViewer.",
    noiDungChiTiet: `
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 22px; flex-wrap: wrap; background: #fff; padding: 14px 20px; border-radius: 10px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; gap: 16px;">
          <img src="assets/img/cks/image11.png" alt="Logo VNPT-CA" style="height: 52px; max-width: 150px; object-fit: contain; border-radius: 4px;">
          <div>
            <h4 style="margin: 0; font-size: 1.2rem; color: var(--navy); font-weight: 700;">Chữ Ký Số VNPT-CA</h4>
            <span style="font-size: 0.88rem; color: var(--text-muted);">Chứng thư số công cộng chính hãng · Đã gồm VAT 10% & Thiết bị USB Token</span>
          </div>
        </div>
        <a href="https://zalo.me/0888999637" target="_blank" rel="noopener" class="btn btn-mint" style="padding: 8px 20px; font-size: 0.92rem;">
          <span>💬 Đặt mua qua Zalo ↗</span>
        </a>
      </div>

      <p style="font-size: 1.05rem; line-height: 1.65; margin-bottom: 1.25rem;">
        <strong>Chữ ký số VNPT-CA</strong> là dịch vụ chứng thư số uy tín hàng đầu thuộc Tập đoàn Bưu chính Viễn thông Việt Nam (VNPT). Dịch vụ được triển khai cho các tổ chức, doanh nghiệp trên địa bàn Hà Nội với chất lượng đường truyền và hạ tầng bảo mật vững chắc.
      </p>

      <div style="background: rgba(43, 212, 174, 0.1); border-left: 4px solid var(--mint); padding: 13px 18px; border-radius: 6px; margin-bottom: 22px;">
        <span style="font-weight: 700; color: var(--navy);">⭐ CAM KẾT BÁO GIÁ ĐẠI LÝ VINHND:</span>
        <span style="font-size: 0.95rem;"> Giá thanh toán tại các bảng dưới đây là <strong>giá thực thu (ĐÃ BAO GỒM 10% VAT & THIẾT BỊ USB TOKEN)</strong>. Cam kết không phát sinh phụ phí và hỗ trợ cài đặt tận nơi qua UltraViewer!</span>
      </div>

      <h3 style="color: var(--brand); margin-top: 26px; margin-bottom: 12px; font-size: 1.15rem; display: flex; align-items: center; gap: 8px;">
        <span style="background: var(--navy); color: var(--mint); width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 0.85rem;">1</span>
        <span>VNPT-CA TỔ CHỨC/DOANH NGHIỆP - ĐỊA BÀN HÀ NỘI</span>
      </h3>
      <div style="overflow-x: auto; margin-bottom: 24px; border-radius: 8px; border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse; min-width: 580px; font-size: 0.95rem; table-layout: fixed;">
          <colgroup>
            <col style="width: 37%;">
            <col style="width: 21%;">
            <col style="width: 20%;">
            <col style="width: 22%;">
          </colgroup>
          <thead>
            <tr style="background: var(--navy); color: #fff;">
              <th style="padding: 12px 16px; text-align: left; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Gói Cước</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giá Niêm Yết</th>
              <th style="padding: 12px 14px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em;">Giảm Giá</th>
              <th style="padding: 12px 16px; text-align: right; font-weight: 700; font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--mint);">Thanh Toán (Có VAT)</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Cấp mới 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.411.855đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-136.855đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.275.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 2 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.312.182đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-367.182đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.945.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Cấp mới 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">3.055.418đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-540.418đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.515.000đ</td>
            </tr>
            <tr style="background: var(--paper); border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 1 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">1.249.855đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-189.855đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.060.000đ</td>
            </tr>
            <tr style="background: #ffffff; border-bottom: 1px solid var(--border);">
              <td style="padding: 11px 16px; font-weight: 600; color: var(--text);">Gia hạn 2 năm</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.151.164đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-281.164đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">1.870.000đ</td>
            </tr>
            <tr style="background: rgba(43, 212, 174, 0.07); ">
              <td style="padding: 11px 16px; font-weight: 700; color: var(--brand);">Gia hạn 3 năm 🔥</td>
              <td style="padding: 11px 14px; text-align: right; color: var(--text-muted); font-weight: 500;">2.859.055đ</td>
              <td style="padding: 11px 14px; text-align: right; color: #ef4444; font-weight: 600;">-384.055đ</td>
              <td style="padding: 11px 16px; text-align: right; font-weight: 700; color: var(--brand); font-size: 1.05rem;">2.475.000đ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="color: var(--brand); margin-top: 28px; margin-bottom: 14px; font-size: 1.15rem;">QUY TRÌNH KÍCH HOẠT & HỖ TRỢ KỸ THUẬT TOÀN DIỆN</h3>
      <ul>
        <li><strong>Hồ sơ Cấp mới:</strong> Bản chụp Giấy phép ĐKKD + Bản chụp CCCD người đại diện pháp luật + Phiếu đăng ký (ký đóng dấu). Kỹ thuật bàn giao USB Token và hướng dẫn sử dụng trong 15-30 phút.</li>
        <li><strong>Hồ sơ Gia hạn:</strong> Chỉ cần cắm USB Token cũ vào máy tính, kỹ thuật sẽ kết nối UltraViewer gia hạn trực tuyến từ xa trong 5 phút mà không cần đổi Token mới.</li>
        <li><strong>Hỗ trợ kỹ thuật sau khi cấp/gia hạn:</strong> Cập nhật chứng thư số mới lên <strong>Thuế điện tử eTax, Cổng Dịch vụ công Quốc gia, Hóa đơn điện tử, BHXH điện tử, Hải quan điện tử & Mạng Đấu thầu Quốc gia</strong> đảm bảo quá trình giao dịch điện tử thông suốt 100%.</li>
      </ul>

      <div style="background: var(--navy); color: #fff; padding: 22px; border-radius: 12px; text-align: center; margin-top: 28px;">
        <h4 style="font-size: 1.25rem; color: var(--mint); margin-bottom: 8px;">ĐĂNG KÝ CẤP MỚI & GIA HẠN VNPT-CA NGAY</h4>
        <p style="font-size: 0.95rem; color: #cbd5e1; margin-bottom: 18px;">Xuất hóa đơn VAT đầy đủ · USB Token chính hãng · Hỗ trợ kỹ thuật UltraViewer 24/7</p>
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
  }
];

// ================= THƯ VIỆN BÀI VIẾT HƯỚNG DẪN NGHIỆP VỤ =================
const DANH_SACH_BAI_VIET = [
  {
    id: 20,
    tieuDe: "Hướng dẫn cá nhân tự đăng ký Người phụ thuộc trên ứng dụng eTax Mobile mới nhất 2026",
    chuDe: "Thuế & Kê khai",
    ngayDang: "30/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/etax/step1.jpg",
    tomTat: "Quy trình từng bước chi tiết giúp người nộp thuế tự kê khai và nộp hồ sơ đăng ký người phụ thuộc (NPT) trực tiếp trên điện thoại thông minh qua ứng dụng eTax Mobile theo mã TTHC 1.008499 và Tờ khai Mẫu 20-ĐK-TCT.",
    noiDungChiTiet: `
      <div style="background: rgba(8, 127, 112, 0.08); padding: 14px 18px; border-radius: 10px; margin-bottom: 20px; border-left: 4px solid var(--brand);">
        <p style="margin: 0; font-weight: 700; color: var(--brand);">📱 ĐIỂM MỚI NỔI BẬT NĂM 2026 CHO NGƯỜI NỘP THUẾ:</p>
        <p style="margin: 6px 0 0; font-size: 0.95rem; line-height: 1.6;">Cá nhân có thu nhập từ tiền lương, tiền công hiện nay hoàn toàn có thể <strong>tự đăng ký người phụ thuộc (NPT) trực tiếp với Cơ quan Thuế</strong> ngay trên điện thoại thông qua ứng dụng <strong>eTax Mobile</strong> mà không bắt buộc phải chờ công ty chi trả thu nhập nộp hộ.</p>
      </div>

      <p>Nhằm giúp người nộp thuế thao tác chuẩn xác, nhanh chóng và không bị trả lại hồ sơ, <strong>VinhND</strong> hướng dẫn chi tiết quy trình đăng ký NPT trực tuyến qua app eTax Mobile mới nhất 2026 kèm hình ảnh trực quan từng bước dưới đây:</p>

      <h3>I. Điều kiện & Hồ sơ cần chuẩn bị trước khi thực hiện</h3>
      <ul>
        <li><strong>Tài khoản giao dịch thuế điện tử:</strong> Đã cài đặt ứng dụng <em>eTax Mobile</em> và đăng nhập bằng Mã số thuế cá nhân hoặc liên thông tài khoản định danh điện tử <em>VNeID mức độ 2</em>.</li>
        <li><strong>Thông tin người phụ thuộc (NPT):</strong>
          <ul>
            <li>Người phụ thuộc là công dân Việt Nam: Cần chuẩn bị <strong>Số Căn cước công dân (CCCD) hoặc số Định danh cá nhân (12 chữ số)</strong>, họ tên, ngày tháng năm sinh.</li>
            <li>Người phụ thuộc là người nước ngoài hoặc người Việt Nam định cư ở nước ngoài chưa có số định danh: Chuẩn bị ảnh chụp hoặc tệp PDF <strong>Hộ chiếu (Passport)</strong> còn hiệu lực.</li>
          </ul>
        </li>
        <li><strong>Quy định tệp đính kèm:</strong> Định dạng <code>PDF</code>, <code>JPG</code>, <code>JPEG</code> hoặc <code>PNG</code> với dung lượng tối đa <strong>không quá 2MB/tệp</strong>.</li>
        <li><strong>Mẫu tờ khai sử dụng:</strong> <strong>Tờ khai 20-ĐK-TCT</strong> (Tờ khai đăng ký thuế dành cho người phụ thuộc theo Thông tư hướng dẫn của Bộ Tài chính).</li>
      </ul>

      <h3>II. Quy trình 9 bước đăng ký người phụ thuộc trên app eTax Mobile</h3>

      <h4>Bước 1: Đăng nhập ứng dụng eTax Mobile</h4>
      <p>Mở app <strong>eTax Mobile</strong> trên điện thoại. Đăng nhập bằng Mã số thuế cá nhân và mật khẩu (hoặc đăng nhập nhanh bằng sinh trắc học vân tay / khuôn mặt / VNeID). Tại màn hình trang chủ, nhấn chọn mục <strong>"Đăng ký thuế"</strong>.</p>
      <img src="assets/img/etax/step1.jpg" alt="Bước 1: Màn hình chính eTax Mobile, chọn Đăng ký thuế" class="post-img-step">
      <p class="img-caption">Hình 1: Màn hình chính ứng dụng eTax Mobile – Nhấn chọn mục "Đăng ký thuế"</p>

      <h4>Bước 2: Chọn kê khai hồ sơ đăng ký thuế</h4>
      <p>Trong menu nhóm chức năng Đăng ký thuế, tiếp tục bấm chọn <strong>"Kê khai hồ sơ đăng ký thuế"</strong>.</p>
      <img src="assets/img/etax/step2.jpg" alt="Bước 2: Chọn Kê khai hồ sơ đăng ký thuế trên eTax Mobile" class="post-img-step">
      <p class="img-caption">Hình 2: Chọn chức năng "Kê khai hồ sơ đăng ký thuế"</p>

      <h4>Bước 3: Chọn thủ tục hành chính Mã 1.008499</h4>
      <p>Cuộn xuống danh sách thủ tục, tìm và chọn đúng mã TTHC: <strong>1.008499</strong> — <em>"Đăng ký thuế lần đầu cho người phụ thuộc để giảm trừ gia cảnh của người nộp thuế TNCN – Trường hợp cá nhân đăng ký thuế trực tiếp với cơ quan thuế"</em> (Dịch vụ công mức độ Toàn trình). Sau đó nhấn nút <strong>"Nộp hồ sơ"</strong>.</p>
      <img src="assets/img/etax/step3.jpg" alt="Bước 3: Chọn mã TTHC 1.008499 và bấm Nộp hồ sơ" class="post-img-step">
      <p class="img-caption">Hình 3: Chọn thủ tục 1.008499 dành cho cá nhân nộp trực tiếp và bấm "Nộp hồ sơ"</p>

      <h4>Bước 4: Xác nhận thông báo chuẩn bị hồ sơ</h4>
      <p>Hệ thống sẽ hiển thị bảng thông báo nhắc nhở về giấy tờ cần chuẩn bị (Hộ chiếu cho người nước ngoài, tệp đính kèm không quá 2MB). Bạn kiểm tra và nhấn <strong>"Đồng ý"</strong> để chuyển sang bước nhập liệu.</p>
      <img src="assets/img/etax/step4.jpg" alt="Bước 4: Xác nhận thông báo chuẩn bị hồ sơ đính kèm" class="post-img-step">
      <p class="img-caption">Hình 4: Đọc kỹ quy định về tệp đính kèm và chọn "Đồng ý"</p>

      <h4>Bước 5: Kê khai Tờ khai 20-ĐK-TCT & Lựa chọn Cơ quan thuế quản lý</h4>
      <ul>
        <li><strong>Chọn loại hồ sơ:</strong>
          <ul>
            <li>Tích <strong>"Đăng ký thuế"</strong>: Nếu người phụ thuộc lần đầu đăng ký giảm trừ gia cảnh (chưa có MST người phụ thuộc).</li>
            <li>Tích <strong>"Thay đổi thông tin đăng ký thuế"</strong>: Nếu người phụ thuộc đã từng được cấp MST hoặc cần điều chỉnh thời gian giảm trừ.</li>
          </ul>
        </li>
        <li><strong>Nơi đăng ký giảm trừ người phụ thuộc:</strong>
          <ul>
            <li>Chọn <em>"Cơ quan thuế theo địa chỉ thường trú"</em> (hoặc <em>"tạm trú"</em>). Chọn đúng Tỉnh/Thành phố và Xã/Phường. Hệ thống eTax Mobile sẽ tự động định tuyến Cơ quan Thuế trực tiếp thụ lý hồ sơ của bạn.</li>
            <li>Nếu đăng ký thông qua cơ quan chi trả thu nhập: Nhập Mã số thuế của cơ quan/doanh nghiệp bạn đang công tác.</li>
          </ul>
        </li>
      </ul>
      <img src="assets/img/etax/step5.jpg" alt="Bước 5: Kê khai Mẫu 20-ĐK-TCT và chọn Cơ quan thuế quản lý" class="post-img-step">
      <p class="img-caption">Hình 5: Thiết lập Mẫu 20-ĐK-TCT, chọn loại đăng ký và cơ quan thuế thụ lý hồ sơ</p>

      <h4>Bước 6: Thêm mới người phụ thuộc</h4>
      <p>Nhấn nút <strong>"Thêm mới người phụ thuộc"</strong>. Chọn quốc tịch của NPT (Việt Nam / Nước ngoài). Sau đó nhập đầy đủ và chính xác các trường thông tin:</p>
      <ul>
        <li>Họ và tên người phụ thuộc (viết hoa có dấu theo đúng CCCD/Khai sinh).</li>
        <li>Ngày, tháng, năm sinh.</li>
        <li>Số CCCD / Số định danh cá nhân (12 chữ số).</li>
        <li>Quan hệ với người nộp thuế: Con đẻ, con nuôi, cha đẻ, mẹ đẻ, vợ/chồng, hoặc các cá nhân khác theo quy định.</li>
      </ul>

      <h4>Bước 7: Thiết lập thời điểm tính giảm trừ gia cảnh</h4>
      <p>Điền mốc thời gian bắt đầu được tính giảm trừ tại mục <strong>"Thời điểm bắt đầu tính giảm trừ"</strong> (Định dạng: <code>Tháng/Năm</code>, ví dụ: <code>01/2026</code>). Nếu đăng ký cắt giảm NPT đã đến tuổi lao động hoặc không còn phụ thuộc, nhập thêm <strong>"Thời điểm kết thúc giảm trừ"</strong>. Nhập mã captcha xác nhận và bấm <strong>"Thêm mới"</strong>.</p>

      <h4>Bước 8: Kiểm tra tờ khai, Ký số và Gửi hồ sơ</h4>
      <p>Sau khi thêm NPT thành công, hệ thống tổng hợp thông tin lên Tờ khai 20-ĐK-TCT. Bạn rà soát lại toàn bộ dữ liệu, tải đính kèm giấy tờ chứng minh quan hệ phụ thuộc (nếu hệ thống yêu cầu), nhấn <strong>"Tiếp tục"</strong> và nhập <strong>mã xác thực OTP</strong> gửi về số điện thoại đăng ký để hoàn tất việc ký nộp hồ sơ.</p>

      <h4>Bước 9: Tra cứu kết quả phê duyệt hồ sơ</h4>
      <p>Sau khi nộp, hồ sơ sẽ được Cơ quan Thuế thụ lý và kiểm tra dữ liệu với Cơ sở dữ liệu quốc gia về dân cư. Để xem kết quả, bạn vào lại mục <strong>"Tra cứu thông tin người phụ thuộc"</strong> hoặc <strong>"Tra cứu hồ sơ đăng ký thuế"</strong> ngay trên màn hình chính eTax Mobile. Thời gian trả kết quả thông thường từ 1 - 3 ngày làm việc.</p>

      <blockquote>
        <strong>💡 KINH NGHIỆM TỪ CHUYÊN GIA VINHND:</strong><br>
        1. Người phụ thuộc chỉ được đăng ký giảm trừ cho <strong>01 người nộp thuế duy nhất</strong> trong cùng một năm tính thuế.<br>
        2. Nếu khai sai số CCCD hoặc ngày sinh, hệ thống xác thực dân cư sẽ từ chối tự động. Hãy đối chiếu thật kỹ số CCCD trên thẻ cứng trước khi bấm gửi.<br>
        3. Cần hỗ trợ tư vấn hồ sơ chứng minh người phụ thuộc, mở khóa tài khoản thuế điện tử hoặc tư vấn quyết toán thuế TNCN: liên hệ ngay <strong>VinhND - Hotline / Zalo: 0888 999 637</strong> để được hướng dẫn trực tiếp!
      </blockquote>
    `
  },
  {
    id: 7,
    tieuDe: "Hướng dẫn Doanh nghiệp & Kế toán đăng ký Người phụ thuộc (Mẫu 20-ĐKT-TH) qua Cổng Dịch vụ công Quốc gia 2026",
    chuDe: "Thuế & Kê khai",
    ngayDang: "30/11/2026",
    tacGia: "VinhND",
    anh: "assets/img/dvc/step1.png",
    tomTat: "Chi tiết các bước thực hiện đăng ký người phụ thuộc (Mẫu 20-ĐKT-TH) và mã số thuế cá nhân có ủy quyền tại Cổng Dịch vụ công Quốc gia (dichvucong.gov.vn) theo quy trình mới nhất 2026, xử lý lỗi cam đoan và lưu ý ký số.",
    noiDungChiTiet: `
      <div style="background: rgba(8, 127, 112, 0.08); padding: 14px 18px; border-radius: 10px; margin-bottom: 20px; border-left: 4px solid var(--brand);">
        <p style="margin: 0; font-weight: 700; color: var(--brand);">📢 THÔNG BÁO QUAN TRỌNG DÀNH CHO KẾ TOÁN & DOANH NGHIỆP:</p>
        <p style="margin: 6px 0 0; font-size: 0.95rem; line-height: 1.6;">Hiện nay, cơ quan Thuế đang triển khai lộ trình chuyển đổi việc đăng ký Người phụ thuộc (NPT) và Mã số thuế (MST) cá nhân có ủy quyền sang thực hiện trực tiếp trên <strong>Cổng Dịch vụ công Quốc gia</strong> (<a href="https://dichvucong.gov.vn/" target="_blank" rel="noopener">dichvucong.gov.vn</a>) tích hợp Trung tâm Dữ liệu Quốc gia theo các văn bản quy định mới (Thông tư số 90/2026/TT-BTC và Thông tư số 86/2024/TT-BTC của Bộ Tài chính).</p>
      </div>

      <p>Để giúp các anh chị kế toán và doanh nghiệp không bị bỡ ngỡ trong quá trình thao tác và tránh các lỗi form thường gặp, <strong>VinhND</strong> hướng dẫn chi tiết quy trình kê khai trực tuyến kèm hình ảnh từng bước cụ thể dưới đây:</p>

      <h3>I. Phân loại mã thủ tục & Biểu mẫu tương ứng</h3>
      <p>Trên Cổng Dịch vụ công Quốc gia, kế toán cần tra cứu đúng mã thủ tục và chọn chính xác biểu mẫu theo đối tượng:</p>
      <ul>
        <li><strong>Mã TTHC:</strong> <code>1.008503</code> hoặc <code>1.008498</code> (Thủ tục: <em>Đăng ký thay đổi thông tin đăng ký thuế không làm thay đổi cơ quan thuế quản lý trực tiếp</em>).</li>
        <li><strong>Dành cho Doanh nghiệp (Cơ quan chi trả thu nhập đăng ký thay):</strong>
          <ul>
            <li><strong>Mẫu 20-ĐKT-TH:</strong> Dùng cho cơ quan chi trả thu nhập đăng ký / thay đổi thông tin người phụ thuộc có ủy quyền.</li>
            <li><strong>Mẫu 05-ĐKT-TH:</strong> Dùng cho cơ quan chi trả thu nhập đăng ký / thay đổi thông tin của cá nhân có ủy quyền.</li>
          </ul>
        </li>
        <li><strong>Dành cho Cá nhân tự nộp:</strong>
          <ul>
            <li><strong>Mẫu 20-ĐKT:</strong> Dùng cho cá nhân trực tiếp thay đổi thông tin người phụ thuộc.</li>
          </ul>
        </li>
      </ul>

      <h3>II. Quy trình 5 bước thực hiện trên Cổng Dịch vụ công Quốc gia</h3>

      <h4>Bước 1: Tra cứu thủ tục hành chính trên Cổng DVC Quốc gia</h4>
      <ul>
        <li>Truy cập vào địa chỉ chính thức: <a href="https://dichvucong.gov.vn/" target="_blank" rel="noopener"><strong>https://dichvucong.gov.vn/</strong></a></li>
        <li>Đăng nhập bằng <strong>Tài khoản Doanh nghiệp</strong> (sử dụng tài khoản VNeID Doanh nghiệp hoặc tài khoản cấp bởi Cổng DVCQG).</li>
        <li>Bấm chọn tab <strong>"Dịch vụ công trực tuyến"</strong> (vị trí 1).</li>
        <li>Tại ô tìm kiếm, nhập mã thủ tục: <code>1.008503</code> (vị trí 2) và bấm nút <strong>"Tìm kiếm"</strong>.</li>
        <li><strong>Lưu ý quan trọng:</strong> Chuyển sang tab <strong>"Doanh nghiệp"</strong> (bên cạnh tab <em>Công Dân</em>) để hệ thống lọc ra các biểu mẫu dành riêng cho tổ chức (vị trí 3).</li>
        <li>Chọn đúng thủ tục: <em>"Đăng ký thay đổi thông tin đăng ký thuế... Dùng cho cơ quan chi trả thu nhập thay đổi thông tin người phụ thuộc có ủy quyền (Mẫu 20 ĐKT_TH)"</em>.</li>
      </ul>
      <img src="assets/img/dvc/step1.png" alt="Bước 1: Tra cứu mã thủ tục 1.008503 trên Cổng DVC Quốc gia" class="post-img-step">
      <p class="img-caption">Hình 1: Nhập mã thủ tục 1.008503, chọn tab Doanh nghiệp và chọn đúng mẫu 20 ĐKT_TH</p>

      <h4>Bước 2: Chọn Cơ quan thực hiện & Bắt đầu nộp trực tuyến</h4>
      <ul>
        <li>Sau khi chọn thủ tục, hệ thống chuyển sang trang dịch vụ công toàn trình do <strong>Cục Thuế - Bộ Tài chính</strong> thụ lý. Bấm nút màu cam: <strong>"Nộp trực tuyến"</strong>.</li>
        <li>Tại hộp thoại <em>"Chọn cơ quan thực hiện"</em>: Lựa chọn <strong>Tỉnh/Thành phố</strong> và <strong>Phường/Xã</strong> nơi doanh nghiệp đặt trụ sở chính (lưu ý: hệ thống chỉ hiển thị những cơ quan đã kết nối dịch vụ công trực tuyến).</li>
        <li>Nhấn <strong>"Đồng ý"</strong> để mở giao diện tờ khai điện tử.</li>
      </ul>
      <img src="assets/img/dvc/step2.png" alt="Bước 2: Nhấn nút Nộp trực tuyến và chọn cơ quan thực hiện" class="post-img-step">
      <p class="img-caption">Hình 2: Chọn cơ quan thực hiện theo địa bàn doanh nghiệp và bấm "Nộp trực tuyến"</p>

      <h4>Bước 3: Kê khai danh sách Người phụ thuộc (Bảng 3.1 & 3.2)</h4>
      <ul>
        <li>Hệ thống tự động hiển thị <strong>Thông tin doanh nghiệp</strong> (Tên doanh nghiệp, Mã số thuế).</li>
        <li>Chọn <strong>Cơ quan thuế tiếp nhận</strong> (Cục Thuế hoặc Chi cục Thuế quản lý trực tiếp doanh nghiệp).</li>
        <li>Tại phần danh sách người phụ thuộc:
          <ul>
            <li><strong>Mục 3.1:</strong> Người phụ thuộc chưa có MST, đăng ký thuế và giảm trừ gia cảnh lần đầu.</li>
            <li><strong>Mục 3.2:</strong> Người phụ thuộc đã có MST, thay đổi thông tin đăng ký thuế hoặc thay đổi thông tin giảm trừ gia cảnh.</li>
          </ul>
        </li>
        <li>Kế toán có thể bấm <strong>"Thêm dòng"</strong> để nhập trực tiếp từng người lao động (Họ tên, Ngày sinh, CCCD/MST, Quốc tịch, Mối quan hệ, Thời điểm giảm trừ), hoặc bấm <strong>"Tải lên"</strong> file mẫu Excel để import hàng loạt.</li>
      </ul>
      <img src="assets/img/dvc/step3.png" alt="Bước 3: Điền thông tin người phụ thuộc vào bảng 3.2" class="post-img-step">
      <p class="img-caption">Hình 3: Giao diện nhập liệu tờ khai 20-ĐKT-TH, danh sách người phụ thuộc đã có MST hoặc cấp mới</p>

      <h4>Bước 4: Xác nhận cam đoan, đính kèm hồ sơ & Ký số nộp</h4>
      <ul>
        <li><strong>BẮT BUỘC TRÁNH LỖI FORM:</strong> Tích chọn vào ô cam kết: <em>"Tôi cam đoan số liệu khai trên là đúng và chịu trách nhiệm trước pháp luật về những số liệu đã khai."</em> (Nếu bỏ sót mục này, hệ thống sẽ báo lỗi đỏ và không thể gửi hồ sơ).</li>
        <li><strong>Hình thức nhận kết quả:</strong> Chọn <em>"Trả kết quả trên môi trường mạng (kết quả có ký số)"</em>.</li>
        <li><strong>Thành phần hồ sơ đính kèm:</strong> Tải lên bản sao điện tử (PDF/ảnh) các giấy tờ chứng minh quan hệ phụ thuộc theo Thông tư số 90/2026/TT-BTC hoặc Thông tư số 86/2024/TT-BTC của Bộ Tài chính.</li>
        <li>Cắm <strong>USB Token Chữ ký số</strong> của doanh nghiệp vào máy tính → Nhấn nút <strong>"Ký số và nộp hồ sơ"</strong>.</li>
      </ul>
      <img src="assets/img/dvc/step4.png" alt="Bước 4: Tích cam đoan, đính kèm hồ sơ và bấm Ký số và nộp hồ sơ" class="post-img-step">
      <p class="img-caption">Hình 4: Tích cam đoan số liệu, tải hồ sơ đính kèm và thực hiện ký số gửi hồ sơ</p>

      <h4>Bước 5: Tra cứu mã hồ sơ & Theo dõi tiến độ giải quyết</h4>
      <ul>
        <li>Sau khi gửi thành công, hệ thống cấp một <strong>Mã hồ sơ thủ tục hành chính</strong> (Ví dụ dạng: <code>G12.18-...</code>).</li>
        <li>Kế toán truy cập vào mục <strong>"Dịch vụ công của tôi"</strong> trên góc phải tài khoản để theo dõi tình trạng xử lý: <em>Chờ tiếp nhận → Đang xử lý → Đã hoàn thành trả kết quả</em>.</li>
        <li>Kết quả phê duyệt có ký số của Cơ quan Thuế sẽ được gửi trả trực tiếp trên môi trường mạng.</li>
      </ul>

      <blockquote>
        <strong>⚠️ LƯU Ý ĐẶC BIỆT TỪ CHUYÊN GIA VINHND:</strong><br>
        1. <strong>Giai đoạn chuyển giao hệ thống:</strong> Hiện tại Cổng Dịch vụ công Quốc gia đang nâng cấp kết nối Trung tâm Dữ liệu Quốc gia, một số đơn vị có thể gặp tình trạng chức năng <em>"Ký số và nộp hồ sơ"</em> phản hồi chậm hoặc đang thử nghiệm kết nối. Doanh nghiệp và kế toán nên chủ động tìm hiểu và làm quen với quy trình để thao tác ngay khi cổng kích hoạt chính thức toàn diện.<br>
        2. <strong>Chuẩn bị Chữ ký số:</strong> Đảm bảo USB Token hoặc Cloud CA của doanh nghiệp còn hạn sử dụng, máy tính đã cài đặt đúng Driver Token và Plugin ký số DVCQG.<br>
        3. Cần kiểm tra thời hạn chữ ký số, gia hạn nhanh trong 15 phút hoặc hỗ trợ cấu hình ký số DVCQG: Liên hệ trực tiếp <strong>VinhND - Hotline / Zalo: 0888 999 637</strong>!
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

// Tổng hợp tất cả bài viết dùng chung cho modal & trang post.html
const DANH_SACH_TAT_CA_BAI_VIET = [...DANH_SACH_BAI_VIET, ...DANH_SACH_BAO_GIA_CKS];

function getPostById(id) {
  const numId = parseInt(id, 10);
  return DANH_SACH_TAT_CA_BAI_VIET.find(p => p.id === numId);
}
