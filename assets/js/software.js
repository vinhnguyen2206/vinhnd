/**
 * VinhND Tax & BHXH - Database Phần Mềm & Công Cụ Kỹ Thuật
 * Tích hợp link tải trực tiếp (1-click download) từ Google Drive
 */

const DANH_MUC_PHAN_MEM = [
  "Tất cả",
  "Hải Quan",
  "Driver USB Token",
  "Plugin Thuế, DVC & Ký Số",
  "Môi Trường Java",
  "Microsoft .NET Framework",
  "Ứng Dụng Đọc & Ký PDF"
];

const DANH_SACH_PHAN_MEM = [
  // ================= 1. DRIVER USB TOKEN (19 files) =================
  {
    id: 1,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số Viettel-CA (Token V6)",
    tenFile: "Viettel_Token-V6.zip",
    loaiFile: "zip",
    moTa: "Trình điều khiển USB Token Viettel-CA V6 mới nhất, hỗ trợ ký tờ khai thuế eTax, BHXH điện tử, hóa đơn điện tử.",
    idDrive: "19ie2M8-RKELaIQ0iVFuqtDyvU84PfbbZ"
  },
  {
    id: 2,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số FPT-CA (Token V1 & V2)",
    tenFile: "fpt_token_V1-2.zip",
    loaiFile: "zip",
    moTa: "Bộ cài đặt USB Token FPT-CA phiên bản V1 và V2 cho hệ điều hành Windows.",
    idDrive: "1DSemaj29FENX7--qhFm0U0SYcw1uzK9P"
  },
  {
    id: 3,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số Fast-CA (Token v1.0)",
    tenFile: "Fast-CA_Token_v1.0.rar",
    loaiFile: "rar",
    moTa: "Phần mềm quản lý và nhận diện USB Token Fast-CA chính hãng trên máy tính.",
    idDrive: "151G_0X21LBWhwArr_kLS1a11c3GD0q9w"
  },
  {
    id: 4,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số NC-CA (Token v1)",
    tenFile: "NCCA_token_v1.rar",
    loaiFile: "rar",
    moTa: "Trình điều khiển Token NC-CA (vỏ trắng) chuyên dụng cho kê khai thuế, hải quan.",
    idDrive: "1jJjmdxsV-PFsTllinfqRhcbaU-SKKc4P"
  },
  {
    id: 5,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số Win-CA (WINGroup v1)",
    tenFile: "Winca_token_v1.zip",
    loaiFile: "zip",
    moTa: "Bộ cài đặt phần mềm quản trị Token Win-CA bạc và đen của WINGroup.",
    idDrive: "1rjN4Pp0TqFqWAs2lkiJbPCYv0ObD-025"
  },
  {
    id: 6,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số VinCA (LATECH)",
    tenFile: "VINCA_Token_08.04.2025.zip",
    loaiFile: "zip",
    moTa: "Phần mềm quản lý chứng thư số VinCA LATECH mới nhất (Bản cập nhật).",
    idDrive: "10TZiHOSh_Xl-5ZpOjPur6cILgWj9mkBK"
  },
  {
    id: 7,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số Vina-CA (SmartSign v5.0)",
    tenFile: "Vinaca_token_v5.rar",
    loaiFile: "rar",
    moTa: "Trình điều khiển SmartSign Vina-CA phiên bản 5.0 mới nhất.",
    idDrive: "159TngQiSDCWh91daWVkqJHW6KW--Qm7v"
  },
  {
    id: 8,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số Vina-CA (SmartSign v4.0)",
    tenFile: "Vinaca_token_v4.rar",
    loaiFile: "rar",
    moTa: "Trình điều khiển SmartSign Vina-CA phiên bản 4.0 tiêu chuẩn.",
    idDrive: "1FF3oPyc_9uQPxaelnQUjPzg-kzS1Zttq"
  },
  {
    id: 9,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số Vina-CA (SmartSign v3.1)",
    tenFile: "Vinaca_token_3.1.rar",
    loaiFile: "rar",
    moTa: "Trình điều khiển SmartSign Vina-CA phiên bản 3.1 cho các token đời cũ.",
    idDrive: "1y-BBC-bUQiYZHnZD0JO1SUIwiwcXFD1I"
  },
  {
    id: 10,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số Newtel-CA (Token V6)",
    tenFile: "NewtelCA_Token_v6.exe",
    loaiFile: "exe",
    moTa: "Phần mềm cài đặt tự động Token Newtel-CA V6 định dạng .EXE dễ dùng.",
    idDrive: "1NCQIc-WlMDiDpdzURc8pP4r-gGxbl_Z7"
  },
  {
    id: 11,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số I-CA (Token v1)",
    tenFile: "ica_token_v1_.rar",
    loaiFile: "rar",
    moTa: "Trình điều khiển USB Token I-CA (vỏ đỏ) chính hãng.",
    idDrive: "1h3XFEIHo5vbXZUA4DayIzLerRw_l09TC"
  },
  {
    id: 12,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số CA2 Nacencom (Token Vàng)",
    tenFile: "CA2_vang.rar",
    loaiFile: "rar",
    moTa: "Bộ cài đặt Token CA2 Nacencomm phiên bản vỏ vàng.",
    idDrive: "1zLOmVoNhDY56-YRMFJ9C3x-TM-uDMMo9"
  },
  {
    id: 13,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số CA2 Nacencom (Token Đỏ - Xanh)",
    tenFile: "CA2_do_xanh_.rar",
    loaiFile: "rar",
    moTa: "Bộ cài đặt Token CA2 Nacencomm phiên bản vỏ đỏ xanh hai màu.",
    idDrive: "1MUR9oAAIyiBHyDACQw-Z56cWVaCw0yx1"
  },
  {
    id: 14,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số CA2 Nacencom (Dòng Chip ACE)",
    tenFile: "CA2_ACE.rar",
    loaiFile: "rar",
    moTa: "Bộ cài đặt Token CA2 Nacencomm chuẩn chip ACE bảo mật cao.",
    idDrive: "1WMVfS6FyqdxGLcs6Qrv1BTRtVsync9dz"
  },
  {
    id: 15,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số EasyCA (Token v1)",
    tenFile: "Easyca_Token_v1.zip",
    loaiFile: "zip",
    moTa: "Trình điều khiển USB Token EasyCA do Softdreams phát triển.",
    idDrive: "14D-02DYSxhQXdbOerZdBo6C1jUiJs9OR"
  },
  {
    id: 16,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số Bkav-CA (Bản 2.8.0.31)",
    tenFile: "BkavCA_Token_Setup_2.8.0.31_vi.rar",
    loaiFile: "rar",
    moTa: "Bộ cài đặt Token Bkav-CA chính hãng giao diện tiếng Việt.",
    idDrive: "1e-uHSByYZr6gHT8XqQtdAGaxbnUynYea"
  },
  {
    id: 17,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số CMC-CA",
    tenFile: "CMC_token.zip",
    loaiFile: "zip",
    moTa: "Trình điều khiển USB Token CMC-CA phục vụ ký số điện tử.",
    idDrive: "18ElTQ8w6nwnAGWYafAUJb7R2yP91c32M"
  },
  {
    id: 18,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số Hilo-CA (Token v1)",
    tenFile: "Hiloca_Token_v1.rar",
    loaiFile: "rar",
    moTa: "Trình điều khiển USB Token Hilo-CA chính hãng.",
    idDrive: "1sJawzFetRKRaIC5z9Ue602J9MxWzqopD"
  },
  {
    id: 19,
    danhMuc: "Driver USB Token",
    tenHienThi: "Driver Chữ ký số One-CA (Token v1)",
    tenFile: "One-ca_token_v1.zip",
    loaiFile: "zip",
    moTa: "Trình điều khiển USB Token One-CA dành cho doanh nghiệp.",
    idDrive: "1kbm6TxcuHSRONUO5R_bySJHcVglgs5gI"
  },

  // ================= 2. PLUGIN THUẾ, DVC & NGHIỆP VỤ (9 files) =================
  {
    id: 20,
    pinnedOrder: 1,
    danhMuc: "Plugin Thuế, DVC & Ký Số",
    tenHienThi: "eSigner 1.0.9",
    tenFile: "thuedientu_eSigner_1.0.9_setup.exe",
    loaiFile: "exe",
    moTa: "Bộ cài eSigner 1.0.9 (Cổng Thuế điện tử eTax) - Ứng dụng ký điện tử bắt buộc của Tổng cục Thuế để ký nộp tờ khai và nộp tiền thuế trên Chrome, Edge, Cốc Cốc.",
    idDrive: "15sEsKk-G-qpG-F-FaswpzAy6r9er6ISs"
  },
  {
    id: 21,
    pinnedOrder: 6,
    danhMuc: "Plugin Thuế, DVC & Ký Số",
    tenHienThi: "Ký số hoadondientu.gdt.gov.vn",
    tenFile: "Hoadondientu_Plugin-Setup.exe",
    loaiFile: "exe",
    moTa: "Plugin Ký số Hóa đơn điện tử hỗ trợ ký số trên hệ thống hoadondientu.gdt.gov.vn.",
    idDrive: "1XgOECIIBWfam3cUfyQ-g4lESrNOz8NZk"
  },
  {
    id: 22,
    pinnedOrder: 3,
    danhMuc: "Plugin Thuế, DVC & Ký Số",
    tenHienThi: "CTSigningHub v1.2 Cổng DVC thuế",
    tenFile: "dichvucong_CTSigningHub_signed_1.2.rar",
    loaiFile: "rar",
    moTa: "Plugin CTSigningHub v1.2 ký số chứng thực trên Cổng Dịch vụ công Thuế định dạng nén RAR.",
    idDrive: "15-uarrmj8To50Jx5VwJGyiKTzI4SjfyE"
  },
  {
    id: 23,
    pinnedOrder: 4,
    danhMuc: "Plugin Thuế, DVC & Ký Số",
    tenHienThi: "CTSigningHub x86 Cổng DVC thuế",
    tenFile: "dichvucong_CTSigningHub_x86.exe",
    loaiFile: "exe",
    moTa: "Bộ cài đặt trực tiếp Plugin CTSigningHub x86 Cổng Dịch vụ công Thuế (.EXE) cho Windows 32-bit & 64-bit.",
    idDrive: "1oXTdvPboiQ4aILx9oNNORnhwUlXzxkPl"
  },
  {
    id: 24,
    pinnedOrder: 5,
    danhMuc: "Plugin Thuế, DVC & Ký Số",
    tenHienThi: "Ký số DVC Kho Bạc Nhà Nước",
    tenFile: "KhoBac_plugin.rar",
    loaiFile: "rar",
    moTa: "Plugin Ký số DVC Kho Bạc Nhà Nước thực hiện giao dịch kiểm soát chi và ủy nhiệm chi trên dvc.vst.mof.gov.vn.",
    idDrive: "1EyIY1eQPBc_tL4qTdS5ZTf4XtIhujPD1"
  },
  {
    id: 25,
    pinnedOrder: 8,
    danhMuc: "Plugin Thuế, DVC & Ký Số",
    tenHienThi: "VNeGP Client Agent 2.1 (Đấu thầu qua mạng 64-bit)",
    tenFile: "muasamcong_VNeGP Client Agent 2.1-64bit.rar",
    loaiFile: "rar",
    moTa: "Phần mềm đại lý ký số Mạng Đấu thầu Quốc gia (muasamcong.mpi.gov.vn) bản chuẩn cho Windows 64-bit.",
    idDrive: "1Ly_IDDOxQUUg3eJ1x0kfjQQ4HhtSFicj"
  },
  {
    id: 26,
    pinnedOrder: 7,
    danhMuc: "Plugin Thuế, DVC & Ký Số",
    tenHienThi: "VNeGP Client Agent 2.1 (Đấu thầu qua mạng 32-bit)",
    tenFile: "muasamcong_VNeGP Client Agent 2.1-32bit.rar",
    loaiFile: "rar",
    moTa: "Phần mềm đại lý ký số Mạng Đấu thầu Quốc gia (muasamcong.mpi.gov.vn) bản cho Windows 32-bit.",
    idDrive: "14mEbkbfVKuy_LRfyNcnqDZiJ2IgPY-_O"
  },
  {
    id: 27,
    pinnedOrder: 9,
    danhMuc: "Plugin Thuế, DVC & Ký Số",
    tenHienThi: "VNPT-CA Plugin",
    tenFile: "VNPT-CA Plugin_Office_Setup.exe",
    loaiFile: "exe",
    moTa: "VNPT-CA Plugin ký văn bản Office (Word / Excel) và tích hợp chứng thư số trên trình duyệt.",
    idDrive: "1U2huF02PZmSQPZiRtw-HZ0zj2t7CRyzz"
  },
  {
    id: 48,
    pinnedOrder: 2,
    danhMuc: "Plugin Thuế, DVC & Ký Số",
    tenHienThi: "MbfsPdfSigner Cổng DVC Quốc gia",
    tenFile: "dichvucong.gov.vn_MbfsPDFSigner.zip",
    loaiFile: "zip",
    moTa: "Phần mềm Ký số MbfsPdfSigner bắt buộc khi nộp hồ sơ bằng USB Token trên Cổng Dịch vụ công Quốc gia (dichvucong.gov.vn).",
    idDrive: "1bLrdIwzHk5Vf-ty6TSa4LgJX7p8CJEio"
  },

  // ================= 6. HẢI QUAN ĐIỆN TỬ & EPAYMENT (4 files + Java 7u3) =================
  {
    id: 49,
    pinnedOrder: 13,
    danhMuc: "Hải Quan",
    tenHienThi: "Epaymen 1.5.0.4 ký epayment.customs.gov.vn",
    tenFile: "Digital Signature Plugin Setup 1.5.0.4.exe",
    loaiFile: "exe",
    moTa: "Bộ cài ký số Epaymen đa trình duyệt 1.5.0.4 hỗ trợ ký nộp thuế Hải quan 24/7 (epayment.customs.gov.vn) trên Google Chrome 8.0 và Cốc Cốc 8.0.",
    idDrive: "1AU7-TZBZkW5DbkFrxmaMXZznAt0i4YIe"
  },
  {
    id: 50,
    pinnedOrder: 15,
    danhMuc: "Hải Quan",
    tenHienThi: "Google Chrome 8.0",
    tenFile: "GoogleChrome_8.0.rar",
    loaiFile: "rar",
    moTa: "Trình duyệt Google Chrome 8.0 (bản 80) tương thích Plugin ký số Hải quan ePayment 1.5.0.4 (giải nén trước khi cài đặt).",
    idDrive: "1gkQ9rsBMBLLnAqckuG02sv5WFCWmlW6_"
  },
  {
    id: 51,
    pinnedOrder: 14,
    danhMuc: "Hải Quan",
    tenHienThi: "Cốc Cốc 8.0",
    tenFile: "Cốc Cốc_80.exe",
    loaiFile: "exe",
    moTa: "Trình duyệt Cốc Cốc 8.0 (bản 80) tương thích Plugin ký số Hải quan ePayment 1.5.0.4 và các cổng dịch vụ công.",
    idDrive: "1q__6mlcmZTSoUFRtiCwKhnYrWUX_rq-L"
  },
  {
    id: 52,
    danhMuc: "Hải Quan",
    tenHienThi: "Tool làm sạch dữ liệu Hải Quan (v20261028)",
    tenFile: "Tool_Lam_Sach_du_lieu_HQ_v20261028.zip",
    loaiFile: "zip",
    moTa: "Công cụ hỗ trợ rà soát, làm sạch dữ liệu tài khoản người sử dụng Hải quan VNACCS (dksd.customs.gov.vn) phiên bản v20261028.",
    idDrive: "1r1ww4OL58UkyFQtqBzjVcondz_n1_lxr"
  },

  // ================= 3. MÔI TRƯỜNG JAVA (THUẾ & HẢI QUAN) (9 files) =================
  {
    id: 28,
    danhMuc: "Môi Trường Java",
    tenHienThi: "Java 8 Update 171 (Khuyên dùng kê khai Thuế)",
    tenFile: "java_171.exe",
    loaiFile: "exe",
    moTa: "Phiên bản Java 8u171 ổn định nhất, tương thích tuyệt đối cổng Thuế điện tử eTax và Hải quan điện tử.",
    idDrive: "1eSa5VsB4wuf7iBecZVjHkWIdGiwk7jq8"
  },
  {
    id: 29,
    danhMuc: "Môi Trường Java",
    tenHienThi: "Java 8 Update 231 (File .EXE)",
    tenFile: "java_231.exe",
    loaiFile: "exe",
    moTa: "Bộ cài đặt Java 8u231 chuẩn cho các hệ thống phần mềm kế toán và chứng thư số.",
    idDrive: "17S-MIsXWYA3Pj2PkaOqAROgrAK9JtwkC"
  },
  {
    id: 30,
    danhMuc: "Môi Trường Java",
    tenHienThi: "Java 8 Update 121 (Bản 64-bit)",
    tenFile: "java-8u121-windows-x64.rar",
    loaiFile: "rar",
    moTa: "Môi trường Java 8u121 tối ưu cho các máy tính cài đặt hệ điều hành Windows 64-bit.",
    idDrive: "18gDs1k00Y_EOoYRo_TMbiONqQRkDaZF9"
  },
  {
    id: 31,
    danhMuc: "Môi Trường Java",
    tenHienThi: "Java 8 Update 251 (File .ZIP)",
    tenFile: "java_8u251.zip",
    loaiFile: "zip",
    moTa: "Gói nén cài đặt Java 8u251 cho máy tính kế toán.",
    idDrive: "1DPBdP4XTJeV_NSu2G0pumiojfnbzapQD"
  },
  {
    id: 32,
    danhMuc: "Môi Trường Java",
    tenHienThi: "Java 7 Update 80 (Bản 64-bit)",
    tenFile: "java_7u80_windows_x64.rar",
    loaiFile: "rar",
    moTa: "Bản cập nhật Java 7u80 đầy đủ nhất dòng Java 7 dành cho Windows 64-bit.",
    idDrive: "1nGOgGXvxU1dTWhxYy5HLXqmYMmXpHCcK"
  },
  {
    id: 33,
    danhMuc: "Môi Trường Java",
    tenHienThi: "Java 7 Update 51",
    tenFile: "Java_7up51.rar",
    loaiFile: "rar",
    moTa: "Bản Java 7u51 chuyên dùng cấu hình Exception Site List trong Java Control Panel cho Hải quan.",
    idDrive: "1cnoKkNd6srZXm2Knx01Bk6QHdEUliVEC"
  },
  {
    id: 34,
    pinnedOrder: 10,
    danhMuc: "Môi Trường Java",
    tags: ["Hải Quan"],
    tenHienThi: "Java 7up3",
    tenFile: "java_7u3-windows-x86.rar",
    loaiFile: "rar",
    moTa: "Java 7 Update 3 (Bản 32-bit) dùng đăng ký/cập nhật chữ ký số trên cổng Hải quan (customs.gov.vn) và các phần mềm kê khai phiên bản cũ.",
    idDrive: "1YtSgTsQtn7t4uw8TmHeETFMsqN6Rw1Of"
  },
  {
    id: 35,
    danhMuc: "Môi Trường Java",
    tenHienThi: "Công cụ cài đặt Java tự động (JavaDirect)",
    tenFile: "javadirect.exe",
    loaiFile: "exe",
    moTa: "Tự động tải, cài đặt và thêm URL an toàn vào cấu hình Java chỉ với 1 thao tác.",
    idDrive: "19VX3IbKigpa_1GzZJBqwvf5NMKScyftQ"
  },
  {
    id: 36,
    danhMuc: "Môi Trường Java",
    tenHienThi: "Công cụ gỡ sạch Java lỗi (Java Uninstall Tool)",
    tenFile: "JavaUninstallTool.exe",
    loaiFile: "exe",
    moTa: "Tiện ích chính hãng từ Oracle giúp quét và gỡ bỏ triệt để các bản Java cũ bị lỗi xung đột.",
    idDrive: "19GFnaQFm1XWFqUX_RJkAe2cRDU9hHfV0"
  },

  // ================= 4. MICROSOFT .NET FRAMEWORK & FIX LỖI (8 files) =================
  {
    id: 37,
    danhMuc: "Microsoft .NET Framework",
    tenHienThi: "Microsoft .NET Framework 3.5 (Cho Windows 11)",
    tenFile: "Dotnet3.5-Win11.zip",
    loaiFile: "zip",
    moTa: "Bộ cài đặt Offline .NET 3.5 chuẩn xác cho Windows 11, khắc phục lỗi 0x800F0954 / 0x800F081F.",
    idDrive: "1QrNQVjR44TVkZa9AcJtunn6yJRCCtnpF"
  },
  {
    id: 38,
    danhMuc: "Microsoft .NET Framework",
    tenHienThi: "Microsoft .NET Framework 3.5 (Cho Windows 10)",
    tenFile: "Dotnet3.5_win10.zip",
    loaiFile: "zip",
    moTa: "Bộ cài đặt Offline .NET 3.5 cho Windows 10 giúp chạy mượt mà HTKK, phần mềm BHXH.",
    idDrive: "1RH4DW0CXbfWw4ixFMhhUJsw3GfMfDU6M"
  },
  {
    id: 39,
    danhMuc: "Microsoft .NET Framework",
    tenHienThi: "Công cụ sửa lỗi .NET 2.0 & 3.0 trên Windows 11",
    tenFile: "Fix .NET 2.0 and 3.0 win 11.rar",
    loaiFile: "rar",
    moTa: "Tự động fix lỗi không kích hoạt được .NET Framework 2.0/3.0 trên hệ điều hành Windows 11.",
    idDrive: "18mQUV7mqmbdUTgT7Uvl5bf7sU0AU5gc2"
  },
  {
    id: 40,
    danhMuc: "Microsoft .NET Framework",
    tenHienThi: "Microsoft .NET Framework 4.8 (Bản Full Offline)",
    tenFile: "ndp48-x86-x64-allos-enu.exe",
    loaiFile: "exe",
    moTa: "Bản cài đặt hoàn chỉnh .NET Framework 4.8 mới nhất cho mọi phiên bản Windows.",
    idDrive: "1uBpfvsuSZIvKu5u0NzSi1Y1jTeA6T8-V"
  },
  {
    id: 41,
    danhMuc: "Microsoft .NET Framework",
    tenHienThi: "Microsoft .NET Framework 4.6.2",
    tenFile: "NDP462-KB3151800-x86-x64-AllOS-ENU.exe",
    loaiFile: "exe",
    moTa: "Bản cập nhật .NET Framework 4.6.2 yêu cầu bắt buộc trên nhiều ứng dụng hóa đơn điện tử.",
    idDrive: "1YQSMp7dhsEbUe1yv4hXVB-T-7D9dk0pI"
  },
  {
    id: 42,
    danhMuc: "Microsoft .NET Framework",
    tenHienThi: "Microsoft .NET Framework 4.5.2",
    tenFile: "NDP452-KB2901907-x86-x64-AllOS-ENU.exe",
    loaiFile: "exe",
    moTa: "Bản cập nhật .NET Framework 4.5.2 tương thích các dòng máy cấu hình vừa và thấp.",
    idDrive: "1H3xIscx0EvmgXpZ270t1mPEzkZcUvfff"
  },
  {
    id: 43,
    danhMuc: "Microsoft .NET Framework",
    tenHienThi: "Công cụ sửa lỗi Microsoft .NET Repair Tool",
    tenFile: "NetFxRepairTool.exe",
    loaiFile: "exe",
    moTa: "Tiện ích chính thức của Microsoft kiểm tra và tự động phục hồi các tập tin .NET bị hỏng.",
    idDrive: "1JcSOY5mdXrvjTi8wRVjXHUqvXYCNuw36"
  },
  {
    id: 44,
    danhMuc: "Microsoft .NET Framework",
    tenHienThi: "Công cụ gỡ sạch .NET Cleanup Tool",
    tenFile: "dotnetfx_cleanup_tool.zip",
    loaiFile: "zip",
    moTa: "Xóa sạch các phiên bản .NET Framework bị lỗi registry trước khi tiến hành cài lại.",
    idDrive: "1s1SSLrJ9de0ZO3fktvG5PJEWIb7Yu0Ac"
  },

  // ================= 5. ỨNG DỤNG ĐỌC & KÝ FILE PDF (3 files) =================
  {
    id: 45,
    pinnedOrder: 11,
    danhMuc: "Ứng Dụng Đọc & Ký PDF",
    tenHienThi: "Foxit PDF Reader 12.0.2",
    tenFile: "Foxit_reader_1202.exe",
    loaiFile: "exe",
    moTa: "Foxit PDF Reader (Bản 12.0.2 ổn định) đọc, xem và ký chữ ký số trên hóa đơn điện tử, hợp đồng và tờ khai PDF phổ biến nhất.",
    idDrive: "1w6S4QqIKhYnydvkiaL5hB5xQfnyWv4mn"
  },
  {
    id: 46,
    danhMuc: "Ứng Dụng Đọc & Ký PDF",
    tenHienThi: "Bộ công cụ PDF-Tools VHD Chuyên Nghiệp",
    tenFile: "PDF-Tools-VHD-Setup.zip",
    loaiFile: "zip",
    moTa: "Công cụ ghép nối, chỉnh sửa, trích xuất và tối ưu hóa file PDF hóa đơn chứng từ kế toán.",
    idDrive: "1pVXVlGqX2W9VJEcFyxEThVHDQ8rQYrOo"
  },
  {
    id: 47,
    pinnedOrder: 12,
    danhMuc: "Ứng Dụng Đọc & Ký PDF",
    tenHienThi: "vSignPDF",
    tenFile: "vSignPDF.zip",
    loaiFile: "zip",
    moTa: "Phần mềm ký số vSignPDF chuyên dụng cho tài liệu, hợp đồng và hóa đơn PDF bằng USB Token.",
    idDrive: "17TCP8kOTE91Ova3ek8OWvSi7aqmCQt1m"
  }
];

// Ưu tiên phần mềm ghim (pinnedOrder 1..15) lên đầu, phần còn lại sắp xếp A-Z chuẩn tiếng Việt
function compareSoftwareItems(a, b) {
  const pa = typeof a.pinnedOrder === "number" ? a.pinnedOrder : Infinity;
  const pb = typeof b.pinnedOrder === "number" ? b.pinnedOrder : Infinity;
  if (pa !== pb) return pa - pb;
  return a.tenHienThi.localeCompare(b.tenHienThi, "vi");
}

DANH_SACH_PHAN_MEM.sort(compareSoftwareItems);

// Helper functions for direct download and drive links
function getDirectDownloadLink(idDrive) {
  return `https://drive.usercontent.google.com/download?id=${idDrive}&export=download&authuser=0`;
}

function getDriveViewLink(idDrive) {
  return `https://drive.google.com/file/d/${idDrive}/view?usp=drive_web`;
}
