/**
 * TutorHub Live Teaching & Interactive Document Annotation Engine
 * Chuyên đề Toán 12 & Bảng Tương Tác Giảng Dạy Online
 */

const MATH_12_CATALOG = [
  {
    "chapter": "Chương I. Hàm Số",
    "icon": "trending-up",
    "count": 42,
    "files": [
      {
        "id": "mat12-0-0",
        "filename": "0.Tài liệu - Làm quen với đồ thị hàm số.pdf",
        "title": "0.Tài liệu - Làm quen với đồ thị hàm số",
        "sizeKb": 216.2,
        "path": "materials/12/Chương I. Hàm Số/0.Tài liệu - Làm quen với đồ thị hàm số.pdf"
      },
      {
        "id": "mat12-0-1",
        "filename": "1.1-Tài liệu - Tính đơn điệu hàm số (Buổi 1)_unlocked.pdf",
        "title": "1.1-Tài liệu - Tính đơn điệu hàm số (Buổi 1)",
        "sizeKb": 801.7,
        "path": "materials/12/Chương I. Hàm Số/1.1-Tài liệu - Tính đơn điệu hàm số (Buổi 1)_unlocked.pdf"
      },
      {
        "id": "mat12-0-2",
        "filename": "1.2-Tài liệu - Biện luận tính đơn điệu (Buổi 1)_unlocked.pdf",
        "title": "1.2-Tài liệu - Biện luận tính đơn điệu (Buổi 1)",
        "sizeKb": 542.1,
        "path": "materials/12/Chương I. Hàm Số/1.2-Tài liệu - Biện luận tính đơn điệu (Buổi 1)_unlocked.pdf"
      },
      {
        "id": "mat12-0-3",
        "filename": "1.3-Tài liệu - Biện luận tính đơn điệu (Buổi 2)_unlocked.pdf",
        "title": "1.3-Tài liệu - Biện luận tính đơn điệu (Buổi 2)",
        "sizeKb": 276.7,
        "path": "materials/12/Chương I. Hàm Số/1.3-Tài liệu - Biện luận tính đơn điệu (Buổi 2)_unlocked.pdf"
      },
      {
        "id": "mat12-0-4",
        "filename": "1.4-Ôn-tập-tinh-đơn-điệu-cỡ-15.pdf",
        "title": "1.4-Ôn-tập-tinh-đơn-điệu-cỡ-15",
        "sizeKb": 628.1,
        "path": "materials/12/Chương I. Hàm Số/1.4-Ôn-tập-tinh-đơn-điệu-cỡ-15.pdf"
      },
      {
        "id": "mat12-0-18",
        "filename": "2.1-Cực trị của hàm số (Tiết 1).pdf",
        "title": "2.1-Cực trị của hàm số (Tiết 1)",
        "sizeKb": 788.6,
        "path": "materials/12/Chương I. Hàm Số/2.1-Cực trị của hàm số (Tiết 1).pdf"
      },
      {
        "id": "mat12-0-19",
        "filename": "2.2-Tìm m để hàm số đạt CĐ CT tại 1 điểm.pdf",
        "title": "2.2-Tìm m để hàm số đạt CĐ CT tại 1 điểm",
        "sizeKb": 428.6,
        "path": "materials/12/Chương I. Hàm Số/2.2-Tìm m để hàm số đạt CĐ CT tại 1 điểm.pdf"
      },
      {
        "id": "mat12-0-20",
        "filename": "2.3-Luyện tập thêm cực trị.pdf",
        "title": "2.3-Luyện tập thêm cực trị",
        "sizeKb": 572.8,
        "path": "materials/12/Chương I. Hàm Số/2.3-Luyện tập thêm cực trị.pdf"
      },
      {
        "id": "mat12-0-21",
        "filename": "2.4-Tài liệu - Cực trị hàm trùng phương và cực trị hàm bậc ba.pdf",
        "title": "2.4-Tài liệu - Cực trị hàm trùng phương và cực trị hàm bậc ba",
        "sizeKb": 471.3,
        "path": "materials/12/Chương I. Hàm Số/2.4-Tài liệu - Cực trị hàm trùng phương và cực trị hàm bậc ba.pdf"
      },
      {
        "id": "mat12-0-22",
        "filename": "3.1-Tài liệu - Tìm GTLN - GTNN của hàm số (Buổi 1).pdf",
        "title": "3.1-Tài liệu - Tìm GTLN - GTNN của hàm số (Buổi 1)",
        "sizeKb": 908,
        "path": "materials/12/Chương I. Hàm Số/3.1-Tài liệu - Tìm GTLN - GTNN của hàm số (Buổi 1).pdf"
      },
      {
        "id": "mat12-0-23",
        "filename": "3.2-Tài liệu - Tìm GTLN - GTNN của hàm số (Buổi 2).pdf",
        "title": "3.2-Tài liệu - Tìm GTLN - GTNN của hàm số (Buổi 2)",
        "sizeKb": 146.2,
        "path": "materials/12/Chương I. Hàm Số/3.2-Tài liệu - Tìm GTLN - GTNN của hàm số (Buổi 2).pdf"
      },
      {
        "id": "mat12-0-24",
        "filename": "3.3-Tài liệu - ỨNG DỤNG ĐẠO HÀM TÌM MIN MAX BÀI TOÁN LIÊN QUAN ĐẾN THỰC TIỄN.pdf",
        "title": "3.3-Tài liệu - ỨNG DỤNG ĐẠO HÀM TÌM MIN MAX BÀI TOÁN LIÊN QUAN ĐẾN THỰC TIỄN",
        "sizeKb": 205.6,
        "path": "materials/12/Chương I. Hàm Số/3.3-Tài liệu - ỨNG DỤNG ĐẠO HÀM TÌM MIN MAX BÀI TOÁN LIÊN QUAN ĐẾN THỰC TIỄN.pdf"
      },
      {
        "id": "mat12-0-25",
        "filename": "4.1-Tài liệu - Đường tiệm cận (Buổi 1).pdf",
        "title": "4.1-Tài liệu - Đường tiệm cận (Buổi 1)",
        "sizeKb": 733,
        "path": "materials/12/Chương I. Hàm Số/4.1-Tài liệu - Đường tiệm cận (Buổi 1).pdf"
      },
      {
        "id": "mat12-0-26",
        "filename": "4.2-Tài liệu - Biện luận đường tiệm cận.pdf",
        "title": "4.2-Tài liệu - Biện luận đường tiệm cận",
        "sizeKb": 309.4,
        "path": "materials/12/Chương I. Hàm Số/4.2-Tài liệu - Biện luận đường tiệm cận.pdf"
      },
      {
        "id": "mat12-0-27",
        "filename": "4.3-Tài liệu - Tiệm cận xiên.pdf",
        "title": "4.3-Tài liệu - Tiệm cận xiên",
        "sizeKb": 626.7,
        "path": "materials/12/Chương I. Hàm Số/4.3-Tài liệu - Tiệm cận xiên.pdf"
      },
      {
        "id": "mat12-0-28",
        "filename": "5.1.Tài liệu - Làm quen với đồ thị hàm số.pdf",
        "title": "5.1.Tài liệu - Làm quen với đồ thị hàm số",
        "sizeKb": 216.2,
        "path": "materials/12/Chương I. Hàm Số/5.1.Tài liệu - Làm quen với đồ thị hàm số.pdf"
      },
      {
        "id": "mat12-0-29",
        "filename": "5.2-Đồ thị giá trị tuyệt đối.pdf",
        "title": "5.2-Đồ thị giá trị tuyệt đối",
        "sizeKb": 916.2,
        "path": "materials/12/Chương I. Hàm Số/5.2-Đồ thị giá trị tuyệt đối.pdf"
      },
      {
        "id": "mat12-0-30",
        "filename": "5.3-BTVN - Nhận biết hình dáng đồ thị trắc nghiệm.pdf",
        "title": "5.3-BTVN - Nhận biết hình dáng đồ thị trắc nghiệm",
        "sizeKb": 893.1,
        "path": "materials/12/Chương I. Hàm Số/5.3-BTVN - Nhận biết hình dáng đồ thị trắc nghiệm.pdf"
      },
      {
        "id": "mat12-0-31",
        "filename": "5.4-Tài liệu - Nhận Biết hệ số của hàm số dựa vào Đồ Thị.pdf",
        "title": "5.4-Tài liệu - Nhận Biết hệ số của hàm số dựa vào Đồ Thị",
        "sizeKb": 447.7,
        "path": "materials/12/Chương I. Hàm Số/5.4-Tài liệu - Nhận Biết hệ số của hàm số dựa vào Đồ Thị.pdf"
      },
      {
        "id": "mat12-0-32",
        "filename": "6.1-Tương giao đồ thị tiết 1.pdf",
        "title": "6.1-Tương giao đồ thị tiết 1",
        "sizeKb": 1453.8,
        "path": "materials/12/Chương I. Hàm Số/6.1-Tương giao đồ thị tiết 1.pdf"
      },
      {
        "id": "mat12-0-33",
        "filename": "6.2-Tài Liệu - Các bài toán tìm m.pdf",
        "title": "6.2-Tài Liệu - Các bài toán tìm m",
        "sizeKb": 241.4,
        "path": "materials/12/Chương I. Hàm Số/6.2-Tài Liệu - Các bài toán tìm m.pdf"
      },
      {
        "id": "mat12-0-34",
        "filename": "7.1-Làm quen đồ thị đạo hàm.pdf",
        "title": "7.1-Làm quen đồ thị đạo hàm",
        "sizeKb": 283.1,
        "path": "materials/12/Chương I. Hàm Số/7.1-Làm quen đồ thị đạo hàm.pdf"
      },
      {
        "id": "mat12-0-35",
        "filename": "7.2-Tài liệu - Tính Đơn điệu hàm hợp p1.pdf",
        "title": "7.2-Tài liệu - Tính Đơn điệu hàm hợp p1",
        "sizeKb": 553.7,
        "path": "materials/12/Chương I. Hàm Số/7.2-Tài liệu - Tính Đơn điệu hàm hợp p1.pdf"
      },
      {
        "id": "mat12-0-36",
        "filename": "7.3-Ôn-tập-đơn-điệu-hàm-hợp.pdf",
        "title": "7.3-Ôn-tập-đơn-điệu-hàm-hợp",
        "sizeKb": 380.8,
        "path": "materials/12/Chương I. Hàm Số/7.3-Ôn-tập-đơn-điệu-hàm-hợp.pdf"
      },
      {
        "id": "mat12-0-37",
        "filename": "7.4-Tài liệu - Tính Đơn điệu hàm hợp (Phần 2).pdf",
        "title": "7.4-Tài liệu - Tính Đơn điệu hàm hợp (Phần 2)",
        "sizeKb": 719.4,
        "path": "materials/12/Chương I. Hàm Số/7.4-Tài liệu - Tính Đơn điệu hàm hợp (Phần 2).pdf"
      },
      {
        "id": "mat12-0-38",
        "filename": "8.1-Tài liệu - Cực trị hàm hợp (Buổi 1).pdf",
        "title": "8.1-Tài liệu - Cực trị hàm hợp (Buổi 1)",
        "sizeKb": 300.3,
        "path": "materials/12/Chương I. Hàm Số/8.1-Tài liệu - Cực trị hàm hợp (Buổi 1).pdf"
      },
      {
        "id": "mat12-0-39",
        "filename": "8.2-Cực-trị-hàm-hợp-live.pdf",
        "title": "8.2-Cực-trị-hàm-hợp-live",
        "sizeKb": 487.3,
        "path": "materials/12/Chương I. Hàm Số/8.2-Cực-trị-hàm-hợp-live.pdf"
      },
      {
        "id": "mat12-0-40",
        "filename": "8.3-Tài liệu - Cực trị hàm hợp (Buổi 2).pdf",
        "title": "8.3-Tài liệu - Cực trị hàm hợp (Buổi 2)",
        "sizeKb": 416.2,
        "path": "materials/12/Chương I. Hàm Số/8.3-Tài liệu - Cực trị hàm hợp (Buổi 2).pdf"
      },
      {
        "id": "mat12-0-41",
        "filename": "9.Tài liệu - Minmax-hàm-hợp.pdf",
        "title": "9.Tài liệu - Minmax-hàm-hợp",
        "sizeKb": 724.4,
        "path": "materials/12/Chương I. Hàm Số/9.Tài liệu - Minmax-hàm-hợp.pdf"
      },
      {
        "id": "mat12-0-5",
        "filename": "10.1-Tài liệu - Đếm số nghiệm hàm hợp.pdf",
        "title": "10.1-Tài liệu - Đếm số nghiệm hàm hợp",
        "sizeKb": 302.4,
        "path": "materials/12/Chương I. Hàm Số/10.1-Tài liệu - Đếm số nghiệm hàm hợp.pdf"
      },
      {
        "id": "mat12-0-6",
        "filename": "10.2-Tài liệu - Biện luận số nghiệm.pdf",
        "title": "10.2-Tài liệu - Biện luận số nghiệm",
        "sizeKb": 398.6,
        "path": "materials/12/Chương I. Hàm Số/10.2-Tài liệu - Biện luận số nghiệm.pdf"
      },
      {
        "id": "mat12-0-7",
        "filename": "10.3-Tài liệu - PP ghép trục.pdf",
        "title": "10.3-Tài liệu - PP ghép trục",
        "sizeKb": 183.2,
        "path": "materials/12/Chương I. Hàm Số/10.3-Tài liệu - PP ghép trục.pdf"
      },
      {
        "id": "mat12-0-8",
        "filename": "10.4-Luyện tập thêm tương giao hàm hợp.pdf",
        "title": "10.4-Luyện tập thêm tương giao hàm hợp",
        "sizeKb": 657.5,
        "path": "materials/12/Chương I. Hàm Số/10.4-Luyện tập thêm tương giao hàm hợp.pdf"
      },
      {
        "id": "mat12-0-9",
        "filename": "11.1-Tài liệu - Cực trị hàm trị tuyệt đối (tiết 1).pdf",
        "title": "11.1-Tài liệu - Cực trị hàm trị tuyệt đối (tiết 1)",
        "sizeKb": 654.5,
        "path": "materials/12/Chương I. Hàm Số/11.1-Tài liệu - Cực trị hàm trị tuyệt đối (tiết 1).pdf"
      },
      {
        "id": "mat12-0-10",
        "filename": "11.2-Tài liệu - Cực trị hàm trị tuyệt đối phần 2.pdf",
        "title": "11.2-Tài liệu - Cực trị hàm trị tuyệt đối phần 2",
        "sizeKb": 500,
        "path": "materials/12/Chương I. Hàm Số/11.2-Tài liệu - Cực trị hàm trị tuyệt đối phần 2.pdf"
      },
      {
        "id": "mat12-0-11",
        "filename": "12.1-Tài liệu - PTTT tại điểm.pdf",
        "title": "12.1-Tài liệu - PTTT tại điểm",
        "sizeKb": 238.2,
        "path": "materials/12/Chương I. Hàm Số/12.1-Tài liệu - PTTT tại điểm.pdf"
      },
      {
        "id": "mat12-0-12",
        "filename": "12.2-Tài liệu - PTTT qua điểm.pdf",
        "title": "12.2-Tài liệu - PTTT qua điểm",
        "sizeKb": 463.5,
        "path": "materials/12/Chương I. Hàm Số/12.2-Tài liệu - PTTT qua điểm.pdf"
      },
      {
        "id": "mat12-0-13",
        "filename": "13 1 GTLN - GTNN chứa giá trị tuyệt đối.pdf",
        "title": "13 1 GTLN - GTNN chứa giá trị tuyệt đối",
        "sizeKb": 779.5,
        "path": "materials/12/Chương I. Hàm Số/13 1 GTLN - GTNN chứa giá trị tuyệt đối.pdf"
      },
      {
        "id": "mat12-0-14",
        "filename": "13 1 Luyện tập - Minmax hàm trị tuyệt đối.pdf",
        "title": "13 1 Luyện tập - Minmax hàm trị tuyệt đối",
        "sizeKb": 624.7,
        "path": "materials/12/Chương I. Hàm Số/13 1 Luyện tập - Minmax hàm trị tuyệt đối.pdf"
      },
      {
        "id": "mat12-0-15",
        "filename": "14 1 Ứng dụng bài toán thực tế (Buổi 1).pdf",
        "title": "14 1 Ứng dụng bài toán thực tế (Buổi 1)",
        "sizeKb": 386.4,
        "path": "materials/12/Chương I. Hàm Số/14 1 Ứng dụng bài toán thực tế (Buổi 1).pdf"
      },
      {
        "id": "mat12-0-16",
        "filename": "14 2 Ứng dụng bài toán thực tế tối ưu (Phần 2).pdf",
        "title": "14 2 Ứng dụng bài toán thực tế tối ưu (Phần 2)",
        "sizeKb": 381,
        "path": "materials/12/Chương I. Hàm Số/14 2 Ứng dụng bài toán thực tế tối ưu (Phần 2).pdf"
      },
      {
        "id": "mat12-0-17",
        "filename": "14 3 Minmax khối tròn xoay.pdf",
        "title": "14 3 Minmax khối tròn xoay",
        "sizeKb": 694,
        "path": "materials/12/Chương I. Hàm Số/14 3 Minmax khối tròn xoay.pdf"
      }
    ]
  },
  {
    "chapter": "Chương II. Hệ Trục Tọa Độ Không Gian",
    "icon": "box",
    "count": 19,
    "files": [
      {
        "id": "mat12-1-0",
        "filename": "1.1-Khái niệm và các quy tắc vectơ trong không gian.pdf",
        "title": "1.1-Khái niệm và các quy tắc vectơ trong không gian",
        "sizeKb": 663.3,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/1.1-Khái niệm và các quy tắc vectơ trong không gian.pdf"
      },
      {
        "id": "mat12-1-1",
        "filename": "1.2-Phép toán vectơ trong hình chóp, tứ diện.pdf",
        "title": "1.2-Phép toán vectơ trong hình chóp, tứ diện",
        "sizeKb": 619,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/1.2-Phép toán vectơ trong hình chóp, tứ diện.pdf"
      },
      {
        "id": "mat12-1-2",
        "filename": "1.3-Phép toán vectơ trong hình hộp, lăng trụ.pdf",
        "title": "1.3-Phép toán vectơ trong hình hộp, lăng trụ",
        "sizeKb": 803.8,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/1.3-Phép toán vectơ trong hình hộp, lăng trụ.pdf"
      },
      {
        "id": "mat12-1-3",
        "filename": "1.4-BTVN  - Vectơ trong không gian (Phần 1)(ok).pdf",
        "title": "1.4-BTVN  - Vectơ trong không gian (Phần 1)(ok)",
        "sizeKb": 502.6,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/1.4-BTVN  - Vectơ trong không gian (Phần 1)(ok).pdf"
      },
      {
        "id": "mat12-1-4",
        "filename": "1.5 Đề luyện tập - Ôn tập vectơ trong KG.pdf",
        "title": "1.5 Đề luyện tập - Ôn tập vectơ trong KG",
        "sizeKb": 782.4,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/1.5 Đề luyện tập - Ôn tập vectơ trong KG.pdf"
      },
      {
        "id": "mat12-1-5",
        "filename": "1.6 Tài liệu - Bài toán hợp lực - vectơ đồng phẳng.pdf",
        "title": "1.6 Tài liệu - Bài toán hợp lực - vectơ đồng phẳng",
        "sizeKb": 803,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/1.6 Tài liệu - Bài toán hợp lực - vectơ đồng phẳng.pdf"
      },
      {
        "id": "mat12-1-6",
        "filename": "2.2 Đề luyện tập - Góc giữa 2 vectơ - Tích vô hướng.pdf",
        "title": "2.2 Đề luyện tập - Góc giữa 2 vectơ - Tích vô hướng",
        "sizeKb": 699.3,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/2.2 Đề luyện tập - Góc giữa 2 vectơ - Tích vô hướng.pdf"
      },
      {
        "id": "mat12-1-7",
        "filename": "2.3 Ôn tập dạng bài đúng sai - điền đáp án.pdf",
        "title": "2.3 Ôn tập dạng bài đúng sai - điền đáp án",
        "sizeKb": 447.2,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/2.3 Ôn tập dạng bài đúng sai - điền đáp án.pdf"
      },
      {
        "id": "mat12-1-8",
        "filename": "3.1-Công thức điểm - vectơ.pdf",
        "title": "3.1-Công thức điểm - vectơ",
        "sizeKb": 916.2,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/3.1-Công thức điểm - vectơ.pdf"
      },
      {
        "id": "mat12-1-9",
        "filename": "3.2-Tích có hướng và ứng dụng.pdf",
        "title": "3.2-Tích có hướng và ứng dụng",
        "sizeKb": 770.7,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/3.2-Tích có hướng và ứng dụng.pdf"
      },
      {
        "id": "mat12-1-10",
        "filename": "3.3-Luyện tập thêm.pdf",
        "title": "3.3-Luyện tập thêm",
        "sizeKb": 773.3,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/3.3-Luyện tập thêm.pdf"
      },
      {
        "id": "mat12-1-11",
        "filename": "3.4 Luyện tập thêm.pdf",
        "title": "3.4 Luyện tập thêm",
        "sizeKb": 702.7,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/3.4 Luyện tập thêm.pdf"
      },
      {
        "id": "mat12-1-12",
        "filename": "3.4-HƯỚNG DẪN BẤM MÁY TÍNH TỌA ĐỘ VECTO TRONG KHÔNG GIAN (OXYZ).pdf",
        "title": "3.4-HƯỚNG DẪN BẤM MÁY TÍNH TỌA ĐỘ VECTO TRONG KHÔNG GIAN (OXYZ)",
        "sizeKb": 250.8,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/3.4-HƯỚNG DẪN BẤM MÁY TÍNH TỌA ĐỘ VECTO TRONG KHÔNG GIAN (OXYZ).pdf"
      },
      {
        "id": "mat12-1-13",
        "filename": "3.5 Ôn tập công thức vectơ trong KG.pdf",
        "title": "3.5 Ôn tập công thức vectơ trong KG",
        "sizeKb": 368.6,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/3.5 Ôn tập công thức vectơ trong KG.pdf"
      },
      {
        "id": "mat12-1-14",
        "filename": "4 Tài liệu - Tìm tọa độ điểm thỏa mãn tổng hiệu vectơ đạt GTLN-NN.pdf",
        "title": "4 Tài liệu - Tìm tọa độ điểm thỏa mãn tổng hiệu vectơ đạt GTLN-NN",
        "sizeKb": 315,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/4 Tài liệu - Tìm tọa độ điểm thỏa mãn tổng hiệu vectơ đạt GTLN-NN.pdf"
      },
      {
        "id": "mat12-1-15",
        "filename": "5 1 [TIẾT 1] BÀI TOÁN THỰC TẾ XÁC ĐỊNH TỌA ĐIỂM TRONG KG OXYZ.pdf",
        "title": "5 1 [TIẾT 1] BÀI TOÁN THỰC TẾ XÁC ĐỊNH TỌA ĐIỂM TRONG KG OXYZ",
        "sizeKb": 1069.7,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/5 1 [TIẾT 1] BÀI TOÁN THỰC TẾ XÁC ĐỊNH TỌA ĐIỂM TRONG KG OXYZ.pdf"
      },
      {
        "id": "mat12-1-16",
        "filename": "5 2 [TIẾT 2] Tài liệu - Đặt Oxyz vào chóp, lăng trụ, hộp.pdf",
        "title": "5 2 [TIẾT 2] Tài liệu - Đặt Oxyz vào chóp, lăng trụ, hộp",
        "sizeKb": 436.8,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/5 2 [TIẾT 2] Tài liệu - Đặt Oxyz vào chóp, lăng trụ, hộp.pdf"
      },
      {
        "id": "mat12-1-17",
        "filename": "5 3 [TIẾT 3] Tài liệu - Tính KC giữa 2 đt chéo nhau bằng PP đặt trục.pdf",
        "title": "5 3 [TIẾT 3] Tài liệu - Tính KC giữa 2 đt chéo nhau bằng PP đặt trục",
        "sizeKb": 384.5,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/5 3 [TIẾT 3] Tài liệu - Tính KC giữa 2 đt chéo nhau bằng PP đặt trục.pdf"
      },
      {
        "id": "mat12-1-18",
        "filename": "5 4 [TIẾT 4] Tính góc giữa 2ĐT - 2MP bằng PP đặt trục.pdf",
        "title": "5 4 [TIẾT 4] Tính góc giữa 2ĐT - 2MP bằng PP đặt trục",
        "sizeKb": 601.6,
        "path": "materials/12/Chương II. Hệ Trục Tọa Độ Không Gian/5 4 [TIẾT 4] Tính góc giữa 2ĐT - 2MP bằng PP đặt trục.pdf"
      }
    ]
  },
  {
    "chapter": "Chương III. Mẫu Số Liệu Nghép Nhóm",
    "icon": "bar-chart-2",
    "count": 3,
    "files": [
      {
        "id": "mat12-2-0",
        "filename": "1 KHOẢNG TỨ PHÂN VỊ - KHOẢNG BIẾN THIÊN_unlocked.pdf",
        "title": "1 KHOẢNG TỨ PHÂN VỊ - KHOẢNG BIẾN THIÊN",
        "sizeKb": 543.1,
        "path": "materials/12/Chương III. Mẫu Số Liệu Nghép Nhóm/1 KHOẢNG TỨ PHÂN VỊ - KHOẢNG BIẾN THIÊN_unlocked.pdf"
      },
      {
        "id": "mat12-2-1",
        "filename": "2 Số trung bình - Phương sai -  Độ lệch chuẩn_unlocked.pdf",
        "title": "2 Số trung bình - Phương sai -  Độ lệch chuẩn",
        "sizeKb": 238.2,
        "path": "materials/12/Chương III. Mẫu Số Liệu Nghép Nhóm/2 Số trung bình - Phương sai -  Độ lệch chuẩn_unlocked.pdf"
      },
      {
        "id": "mat12-2-2",
        "filename": "3 Ôn tập tổng hợp - kiến thức thống kê lớp 12_unlocked.pdf",
        "title": "3 Ôn tập tổng hợp - kiến thức thống kê lớp 12",
        "sizeKb": 566.9,
        "path": "materials/12/Chương III. Mẫu Số Liệu Nghép Nhóm/3 Ôn tập tổng hợp - kiến thức thống kê lớp 12_unlocked.pdf"
      }
    ]
  },
  {
    "chapter": "Chương IV. Nguyên Hàm Tích Phân",
    "icon": "infinity",
    "count": 20,
    "files": [
      {
        "id": "mat12-3-0",
        "filename": "1 1 Tài liệu - Nguyên hàm (Buổi 1).pdf",
        "title": "1 1 Tài liệu - Nguyên hàm (Buổi 1)",
        "sizeKb": 310.9,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/1 1 Tài liệu - Nguyên hàm (Buổi 1).pdf"
      },
      {
        "id": "mat12-3-1",
        "filename": "1 2 Tài liệu - Tiết 2 Nguyên hàm hàm hợp.pdf",
        "title": "1 2 Tài liệu - Tiết 2 Nguyên hàm hàm hợp",
        "sizeKb": 601.9,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/1 2 Tài liệu - Tiết 2 Nguyên hàm hàm hợp.pdf"
      },
      {
        "id": "mat12-3-2",
        "filename": "1 3 Tài liệu - Tiết 3 Nguyên hàm hữu tỉ.pdf",
        "title": "1 3 Tài liệu - Tiết 3 Nguyên hàm hữu tỉ",
        "sizeKb": 199.6,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/1 3 Tài liệu - Tiết 3 Nguyên hàm hữu tỉ.pdf"
      },
      {
        "id": "mat12-3-3",
        "filename": "1 4 Tài liệu - Tiết 4 Nguyên hàm lượng giác.pdf",
        "title": "1 4 Tài liệu - Tiết 4 Nguyên hàm lượng giác",
        "sizeKb": 135.1,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/1 4 Tài liệu - Tiết 4 Nguyên hàm lượng giác.pdf"
      },
      {
        "id": "mat12-3-4",
        "filename": "1 5 Tài-liệu-Bấm-máy-tính-nguyên-hàm.pdf",
        "title": "1 5 Tài-liệu-Bấm-máy-tính-nguyên-hàm",
        "sizeKb": 310.2,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/1 5 Tài-liệu-Bấm-máy-tính-nguyên-hàm.pdf"
      },
      {
        "id": "mat12-3-5",
        "filename": "2 1 Tính tích phân.pdf",
        "title": "2 1 Tính tích phân",
        "sizeKb": 422.6,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/2 1 Tính tích phân.pdf"
      },
      {
        "id": "mat12-3-6",
        "filename": "2 2 HƯỚNG DẪN BẤM MÁY TÍNH TÍCH PHÂN.pdf",
        "title": "2 2 HƯỚNG DẪN BẤM MÁY TÍNH TÍCH PHÂN",
        "sizeKb": 232.2,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/2 2 HƯỚNG DẪN BẤM MÁY TÍNH TÍCH PHÂN.pdf"
      },
      {
        "id": "mat12-3-7",
        "filename": "3 1 Ứng dụng thực tế Bài toán tốc độ.pdf",
        "title": "3 1 Ứng dụng thực tế Bài toán tốc độ",
        "sizeKb": 345.3,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/3 1 Ứng dụng thực tế Bài toán tốc độ.pdf"
      },
      {
        "id": "mat12-3-12",
        "filename": "3 2 Bài toán chuyển động.pdf",
        "title": "3 2 Bài toán chuyển động",
        "sizeKb": 231.4,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/3 2 Bài toán chuyển động.pdf"
      },
      {
        "id": "mat12-3-13",
        "filename": "3 3 Tính diện tích hình phẳng (bài toán không hình vẽ).pdf",
        "title": "3 3 Tính diện tích hình phẳng (bài toán không hình vẽ)",
        "sizeKb": 257.9,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/3 3 Tính diện tích hình phẳng (bài toán không hình vẽ).pdf"
      },
      {
        "id": "mat12-3-14",
        "filename": "3 4 Tính diện tích hình phẳng (có hình vẽ).pdf",
        "title": "3 4 Tính diện tích hình phẳng (có hình vẽ)",
        "sizeKb": 715.2,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/3 4 Tính diện tích hình phẳng (có hình vẽ).pdf"
      },
      {
        "id": "mat12-3-15",
        "filename": "3 5 Bài toán thực tế - tính diện tích.pdf",
        "title": "3 5 Bài toán thực tế - tính diện tích",
        "sizeKb": 613.2,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/3 5 Bài toán thực tế - tính diện tích.pdf"
      },
      {
        "id": "mat12-3-16",
        "filename": "3 6 Tính thể tích khối tròn xoay (bài toán không hình vẽ).pdf",
        "title": "3 6 Tính thể tích khối tròn xoay (bài toán không hình vẽ)",
        "sizeKb": 563.9,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/3 6 Tính thể tích khối tròn xoay (bài toán không hình vẽ).pdf"
      },
      {
        "id": "mat12-3-17",
        "filename": "3 7 Tính thể tích khối tròn xoay.pdf",
        "title": "3 7 Tính thể tích khối tròn xoay",
        "sizeKb": 1615.5,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/3 7 Tính thể tích khối tròn xoay.pdf"
      },
      {
        "id": "mat12-3-18",
        "filename": "3 8 Tính thể tích khối tròn xoay quanh Oy.pdf",
        "title": "3 8 Tính thể tích khối tròn xoay quanh Oy",
        "sizeKb": 263,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/3 8 Tính thể tích khối tròn xoay quanh Oy.pdf"
      },
      {
        "id": "mat12-3-19",
        "filename": "3 9 Ôn tập dạng bài đúng sai chuyển động.pdf",
        "title": "3 9 Ôn tập dạng bài đúng sai chuyển động",
        "sizeKb": 4073.6,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/3 9 Ôn tập dạng bài đúng sai chuyển động.pdf"
      },
      {
        "id": "mat12-3-8",
        "filename": "3 10 Ôn tập dạng bài đúng sai Ứng dụng tích phân.pdf",
        "title": "3 10 Ôn tập dạng bài đúng sai Ứng dụng tích phân",
        "sizeKb": 703.4,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/3 10 Ôn tập dạng bài đúng sai Ứng dụng tích phân.pdf"
      },
      {
        "id": "mat12-3-9",
        "filename": "3 11 Đề tổng ôn tập nguyên hàm - tích phân.pdf",
        "title": "3 11 Đề tổng ôn tập nguyên hàm - tích phân",
        "sizeKb": 599.8,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/3 11 Đề tổng ôn tập nguyên hàm - tích phân.pdf"
      },
      {
        "id": "mat12-3-10",
        "filename": "3 12 Trắc nghiệm Đúng sai Nguyên hàm - tích phân.pdf",
        "title": "3 12 Trắc nghiệm Đúng sai Nguyên hàm - tích phân",
        "sizeKb": 661,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/3 12 Trắc nghiệm Đúng sai Nguyên hàm - tích phân.pdf"
      },
      {
        "id": "mat12-3-11",
        "filename": "3 13 Trả lời ngắn Nguyên hàm - Tích phân.pdf",
        "title": "3 13 Trả lời ngắn Nguyên hàm - Tích phân",
        "sizeKb": 879.9,
        "path": "materials/12/Chương IV. Nguyên Hàm Tích Phân/3 13 Trả lời ngắn Nguyên hàm - Tích phân.pdf"
      }
    ]
  },
  {
    "chapter": "Chương V. Phương Pháp Tọa Độ Không Gian",
    "icon": "box",
    "count": 16,
    "files": [
      {
        "id": "mat12-4-0",
        "filename": "1 1 Tài liệu - Phương trình mặt phẳng (Phần 1).pdf",
        "title": "1 1 Tài liệu - Phương trình mặt phẳng (Phần 1)",
        "sizeKb": 428.6,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/1 1 Tài liệu - Phương trình mặt phẳng (Phần 1).pdf"
      },
      {
        "id": "mat12-4-1",
        "filename": "1 2 Tài liệu - Phương trình mặt phẳng (Phần 2).pdf",
        "title": "1 2 Tài liệu - Phương trình mặt phẳng (Phần 2)",
        "sizeKb": 338.1,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/1 2 Tài liệu - Phương trình mặt phẳng (Phần 2).pdf"
      },
      {
        "id": "mat12-4-2",
        "filename": "1 3 Tài liệu - Phương trình mặt phẳng (Phần 3).pdf",
        "title": "1 3 Tài liệu - Phương trình mặt phẳng (Phần 3)",
        "sizeKb": 279.1,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/1 3 Tài liệu - Phương trình mặt phẳng (Phần 3).pdf"
      },
      {
        "id": "mat12-4-3",
        "filename": "2 1 Tài liệu - Phương trình đường thẳng (Phần 1) -.pdf",
        "title": "2 1 Tài liệu - Phương trình đường thẳng (Phần 1) -",
        "sizeKb": 609.1,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/2 1 Tài liệu - Phương trình đường thẳng (Phần 1) -.pdf"
      },
      {
        "id": "mat12-4-4",
        "filename": "2 2 Tài liệu - Phương trình đường thẳng (Phần 2) -.pdf",
        "title": "2 2 Tài liệu - Phương trình đường thẳng (Phần 2) -",
        "sizeKb": 213.3,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/2 2 Tài liệu - Phương trình đường thẳng (Phần 2) -.pdf"
      },
      {
        "id": "mat12-4-5",
        "filename": "2 3 Tài liệu - Phương trình đường thẳng (Phần 3) -.pdf",
        "title": "2 3 Tài liệu - Phương trình đường thẳng (Phần 3) -",
        "sizeKb": 186.9,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/2 3 Tài liệu - Phương trình đường thẳng (Phần 3) -.pdf"
      },
      {
        "id": "mat12-4-6",
        "filename": "3 1 Tài liệu - Phương trình mặt cầu.pdf",
        "title": "3 1 Tài liệu - Phương trình mặt cầu",
        "sizeKb": 417.3,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/3 1 Tài liệu - Phương trình mặt cầu.pdf"
      },
      {
        "id": "mat12-4-7",
        "filename": "3 2 Tài liệu - Phương trình mặt cầu (Phần 2).pdf",
        "title": "3 2 Tài liệu - Phương trình mặt cầu (Phần 2)",
        "sizeKb": 282.4,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/3 2 Tài liệu - Phương trình mặt cầu (Phần 2).pdf"
      },
      {
        "id": "mat12-4-8",
        "filename": "3 3 Ôn tập phương trình mặt cầu - Dạng bài Đúng sai.pdf",
        "title": "3 3 Ôn tập phương trình mặt cầu - Dạng bài Đúng sai",
        "sizeKb": 397.2,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/3 3 Ôn tập phương trình mặt cầu - Dạng bài Đúng sai.pdf"
      },
      {
        "id": "mat12-4-9",
        "filename": "3 4 Tài liệu - Ứng dụng thực tế mặt cầu.pdf",
        "title": "3 4 Tài liệu - Ứng dụng thực tế mặt cầu",
        "sizeKb": 302.4,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/3 4 Tài liệu - Ứng dụng thực tế mặt cầu.pdf"
      },
      {
        "id": "mat12-4-10",
        "filename": "4 1 Tài liệu - Điểm thuộc đường thẳng.pdf",
        "title": "4 1 Tài liệu - Điểm thuộc đường thẳng",
        "sizeKb": 204,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/4 1 Tài liệu - Điểm thuộc đường thẳng.pdf"
      },
      {
        "id": "mat12-4-11",
        "filename": "4 2 Tài liệu - Hình chiếu - Điểm đối xứng.pdf",
        "title": "4 2 Tài liệu - Hình chiếu - Điểm đối xứng",
        "sizeKb": 405.6,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/4 2 Tài liệu - Hình chiếu - Điểm đối xứng.pdf"
      },
      {
        "id": "mat12-4-12",
        "filename": "4 3 Tài liệu - Bài toán Minmax liên quan đến hình chiếu của điểm_unlocked.pdf",
        "title": "4 3 Tài liệu - Bài toán Minmax liên quan đến hình chiếu của điểm",
        "sizeKb": 163,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/4 3 Tài liệu - Bài toán Minmax liên quan đến hình chiếu của điểm_unlocked.pdf"
      },
      {
        "id": "mat12-4-13",
        "filename": "4 4 Tài liệu - Điểm và đường đặc biệt trong tam giác -_unlocked.pdf",
        "title": "4 4 Tài liệu - Điểm và đường đặc biệt trong tam giác -",
        "sizeKb": 132.2,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/4 4 Tài liệu - Điểm và đường đặc biệt trong tam giác -_unlocked.pdf"
      },
      {
        "id": "mat12-4-14",
        "filename": "5.1-Phần 1 Đặt trục hình chóp.pdf",
        "title": "5.1-Phần 1 Đặt trục hình chóp",
        "sizeKb": 739.1,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/5.1-Phần 1 Đặt trục hình chóp.pdf"
      },
      {
        "id": "mat12-4-15",
        "filename": "5.2-Đặt trục lăng trụ.pdf",
        "title": "5.2-Đặt trục lăng trụ",
        "sizeKb": 182.4,
        "path": "materials/12/Chương V. Phương Pháp Tọa Độ Không Gian/5.2-Đặt trục lăng trụ.pdf"
      }
    ]
  },
  {
    "chapter": "Chương VI. Xác Suất Có Điều Kiện",
    "icon": "dice",
    "count": 8,
    "files": [
      {
        "id": "mat12-5-0",
        "filename": "0 Ôn tập xác suất L11.pdf",
        "title": "0 Ôn tập xác suất L11",
        "sizeKb": 858.4,
        "path": "materials/12/Chương VI. Xác Suất Có Điều Kiện/0 Ôn tập xác suất L11.pdf"
      },
      {
        "id": "mat12-5-1",
        "filename": "1 1 BTVN - Công thức tính xác suất có điều kiện.pdf",
        "title": "1 1 BTVN - Công thức tính xác suất có điều kiện",
        "sizeKb": 271.4,
        "path": "materials/12/Chương VI. Xác Suất Có Điều Kiện/1 1 BTVN - Công thức tính xác suất có điều kiện.pdf"
      },
      {
        "id": "mat12-5-2",
        "filename": "1 2 BTVN - Tính xác suất theo công thức.pdf",
        "title": "1 2 BTVN - Tính xác suất theo công thức",
        "sizeKb": 167.4,
        "path": "materials/12/Chương VI. Xác Suất Có Điều Kiện/1 2 BTVN - Tính xác suất theo công thức.pdf"
      },
      {
        "id": "mat12-5-3",
        "filename": "1 3 Tính xác suất theo định nghĩa và công thức (Phần 1).pdf",
        "title": "1 3 Tính xác suất theo định nghĩa và công thức (Phần 1)",
        "sizeKb": 635.2,
        "path": "materials/12/Chương VI. Xác Suất Có Điều Kiện/1 3 Tính xác suất theo định nghĩa và công thức (Phần 1).pdf"
      },
      {
        "id": "mat12-5-4",
        "filename": "1 4 Tính xác suất theo định nghĩa - theo công thức (Phần 2).pdf",
        "title": "1 4 Tính xác suất theo định nghĩa - theo công thức (Phần 2)",
        "sizeKb": 291,
        "path": "materials/12/Chương VI. Xác Suất Có Điều Kiện/1 4 Tính xác suất theo định nghĩa - theo công thức (Phần 2).pdf"
      },
      {
        "id": "mat12-5-5",
        "filename": "1 5 Tính xác suất theo bảng dữ liệu 2x2.pdf",
        "title": "1 5 Tính xác suất theo bảng dữ liệu 2x2",
        "sizeKb": 490,
        "path": "materials/12/Chương VI. Xác Suất Có Điều Kiện/1 5 Tính xác suất theo bảng dữ liệu 2x2.pdf"
      },
      {
        "id": "mat12-5-6",
        "filename": "2 1 Công thức xác suất toàn phần.pdf",
        "title": "2 1 Công thức xác suất toàn phần",
        "sizeKb": 538.4,
        "path": "materials/12/Chương VI. Xác Suất Có Điều Kiện/2 1 Công thức xác suất toàn phần.pdf"
      },
      {
        "id": "mat12-5-7",
        "filename": "2 2 Công thức Bayes.pdf",
        "title": "2 2 Công thức Bayes",
        "sizeKb": 345.4,
        "path": "materials/12/Chương VI. Xác Suất Có Điều Kiện/2 2 Công thức Bayes.pdf"
      }
    ]
  },
  {
    "chapter": "Chương VII. Đề",
    "icon": "file-text",
    "count": 0,
    "isCustom": true,
    "files": []
  }
];

// IndexedDB Storage for Chapter VII custom exams
const ExamStorage = {
  dbName: 'TutorHub_ExamsDB',
  storeName: 'exams',
  db: null,

  async getDB() {
    if (this.db) return this.db;
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, 1);
      request.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(this.storeName)) {
          db.createObjectStore(this.storeName, { keyPath: 'id' });
        }
      };
      request.onsuccess = (e) => {
        this.db = e.target.result;
        resolve(this.db);
      };
      request.onerror = (e) => {
        console.error('IndexedDB open error:', e);
        reject(e);
      };
    });
  },

  async getAllExams() {
    try {
      const db = await this.getDB();
      return new Promise((resolve) => {
        const tx = db.transaction(this.storeName, 'readonly');
        const store = tx.objectStore(this.storeName);
        const req = store.getAll();
        req.onsuccess = () => {
          const list = (req.result || []).map(item => ({
            id: item.id,
            filename: item.filename,
            title: item.title,
            sizeKb: item.sizeKb,
            path: item.path || `materials/12/Chương VII. Đề/${item.filename}`,
            date: item.date,
            isCustom: true
          }));
          resolve(list);
        };
        req.onerror = () => resolve([]);
      });
    } catch (err) {
      console.warn('ExamStorage getAllExams error:', err);
      return [];
    }
  },

  async saveExam(examObj) {
    try {
      const db = await this.getDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(this.storeName, 'readwrite');
        const store = tx.objectStore(this.storeName);
        const req = store.put(examObj);
        req.onsuccess = () => resolve(true);
        req.onerror = (e) => reject(e);
      });
    } catch (err) {
      console.error('ExamStorage saveExam error:', err);
      throw err;
    }
  },

  async getExamData(id) {
    try {
      const db = await this.getDB();
      return new Promise((resolve) => {
        const tx = db.transaction(this.storeName, 'readonly');
        const store = tx.objectStore(this.storeName);
        const req = store.get(id);
        req.onsuccess = () => {
          if (req.result && req.result.data) {
            resolve(req.result.data);
          } else {
            resolve(null);
          }
        };
        req.onerror = () => resolve(null);
      });
    } catch (err) {
      console.warn('ExamStorage getExamData error:', err);
      return null;
    }
  },

  async deleteExam(id) {
    try {
      const db = await this.getDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(this.storeName, 'readwrite');
        const store = tx.objectStore(this.storeName);
        const req = store.delete(id);
        req.onsuccess = () => resolve(true);
        req.onerror = (e) => reject(e);
      });
    } catch (err) {
      console.error('ExamStorage deleteExam error:', err);
      return false;
    }
  }
};

const LiveTeaching = {
  pdfDoc: null,
  currentDoc: null,
  currentPage: 1,
  totalPages: 1,
  zoom: 1.25,
  mode: 'pdf', // 'pdf' | 'whiteboard' | 'chalkboard'
  
  // Annotation Tool State
  currentTool: 'pen', // 'pen' | 'highlighter' | 'line' | 'arrow' | 'rect' | 'circle' | 'text' | 'eraser' | 'laser' | 'pan'
  currentColor: '#ef4444',
  currentWidth: 3,
  
  // Storage per page
  annotations: {}, // { [page]: [ { type, color, width, points, ... } ] }
  undoStacks: {},
  redoStacks: {},
  
  // Drawing runtime
  isDrawing: false,
  currentStroke: null,
  laserPos: null,
  isPanning: false,
  panStart: { x: 0, y: 0 },
  
  // DOM Elements cache
  elements: {},
  
  async init() {
    this.cacheElements();
    await this.loadCustomExams();
    this.renderCatalog(this.elements.chapterFilter?.value || 'all', this.elements.searchInput?.value || '');
    this.setupEventListeners();
    this.setupShortcuts();
    this.setupWindowListeners();
    
    // Auto-open first document if not yet loaded
    if (!this.currentDoc && MATH_12_CATALOG[0] && MATH_12_CATALOG[0].files[0]) {
      const firstDoc = MATH_12_CATALOG[0].files[0];
      this.openDocument(firstDoc.path, firstDoc.title, null, firstDoc.id);
    }
  },

  async loadCustomExams() {
    try {
      const exams = await ExamStorage.getAllExams();
      const ch7 = MATH_12_CATALOG.find(c => c.chapter === 'Chương VII. Đề');
      if (ch7) {
        ch7.files = exams;
        ch7.count = exams.length;
      }
      this.updateChapterBadge();
    } catch (err) {
      console.warn('Error loading custom exams:', err);
    }
  },

  updateChapterBadge() {
    const badge = document.getElementById('lt-chapter-badge');
    if (badge) {
      const ch7 = MATH_12_CATALOG.find(c => c.chapter === 'Chương VII. Đề');
      const examCount = ch7 ? ch7.files.length : 0;
      badge.textContent = `7 Chương (${108 + examCount} bài/đề)`;
    }
  },

  cacheElements() {
    this.elements = {
      container: document.getElementById('live-teaching-workspace'),
      sidebar: document.getElementById('lt-sidebar'),
      catalogList: document.getElementById('lt-catalog-list'),
      chapterFilter: document.getElementById('lt-chapter-filter'),
      searchInput: document.getElementById('lt-search-input'),
      currentDocTitle: document.getElementById('lt-doc-title'),
      viewport: document.getElementById('lt-canvas-viewport'),
      canvasWrapper: document.getElementById('lt-canvas-wrapper'),
      pdfCanvas: document.getElementById('lt-pdf-canvas'),
      drawCanvas: document.getElementById('lt-draw-canvas'),
      pageInfo: document.getElementById('lt-page-info'),
      pageNumInput: document.getElementById('lt-page-input'),
      pageTotalSpan: document.getElementById('lt-page-total'),
      zoomDisplay: document.getElementById('lt-zoom-display'),
      loadingIndicator: document.getElementById('lt-loading'),
      fileInput: document.getElementById('lt-file-input')
    };
  },

  // Render Catalog with Chapter Tabs and Search
  renderCatalog(filterChapter = 'all', searchQuery = '') {
    if (!this.elements.catalogList) return;
    
    const query = searchQuery.trim().toLowerCase();
    let html = '';
    let totalMatches = 0;

    MATH_12_CATALOG.forEach(ch => {
      if (filterChapter !== 'all' && ch.chapter !== filterChapter) return;
      
      const isCh7 = ch.chapter === 'Chương VII. Đề';

      const matchingFiles = ch.files.filter(f => {
        return !query || f.title.toLowerCase().includes(query) || ch.chapter.toLowerCase().includes(query);
      });

      // Special handling for Chapter VII: Đề
      if (isCh7) {
        if (query && !ch.chapter.toLowerCase().includes(query) && matchingFiles.length === 0) {
          return;
        }
        totalMatches += (matchingFiles.length || 1);

        html += `
          <div class="mb-4">
            <div class="flex items-center justify-between px-2 py-1.5 rounded-lg bg-indigo-50/80 dark:bg-indigo-950/60 mb-2 border border-indigo-200 dark:border-indigo-800">
              <span class="text-xs font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5 truncate">
                <i data-lucide="${ch.icon}" class="w-3.5 h-3.5 shrink-0"></i>
                <span class="truncate">${ch.chapter}</span>
              </span>
              <div class="flex items-center gap-1.5">
                <label class="cursor-pointer text-[10px] px-2 py-0.5 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center gap-1 shadow-2xs transition-all active:scale-95" title="Đẩy file đề thi PDF vào Chương VII">
                  <i data-lucide="plus" class="w-3 h-3"></i>
                  <span>Thêm Đề</span>
                  <input type="file" accept="application/pdf" multiple class="hidden" onchange="LiveTeaching.handleExamUpload(event)">
                </label>
                <span class="text-[10px] px-1.5 py-0.5 rounded-full bg-indigo-200 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 font-semibold">${ch.files.length} đề</span>
              </div>
            </div>
        `;

        if (matchingFiles.length === 0) {
          html += `
            <div class="p-4 rounded-xl border border-dashed border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-800/40 text-center space-y-2.5">
              <div class="w-9 h-9 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
                <i data-lucide="upload-cloud" class="w-4 h-4"></i>
              </div>
              <div>
                <p class="text-xs font-bold text-slate-800 dark:text-slate-200">Chưa có đề thi nào trong Chương VII</p>
                <p class="text-[11px] text-slate-500 mt-0.5">Bấm nút bên dưới để chọn các file đề PDF từ máy tính của bạn</p>
              </div>
              <label class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer transition-all shadow-xs active:scale-95">
                <i data-lucide="file-plus" class="w-3.5 h-3.5"></i>
                <span>+ Đẩy File Đề Lên Ngay</span>
                <input type="file" accept="application/pdf" multiple class="hidden" onchange="LiveTeaching.handleExamUpload(event)">
              </label>
            </div>
          </div>
          `;
          return;
        }

        html += `<div class="space-y-1.5">`;
        matchingFiles.forEach(f => {
          const isCurrent = this.currentDoc && (this.currentDoc.id === f.id || this.currentDoc.path === f.path);
          const safeTitle = f.title.replace(/'/g, "\'");
          html += `
            <div class="group flex items-center justify-between p-2 rounded-xl border transition-all text-xs cursor-pointer ${
              isCurrent 
                ? 'bg-indigo-50/80 border-indigo-400 dark:bg-indigo-950/40 dark:border-indigo-600 shadow-xs' 
                : 'bg-white dark:bg-slate-800/50 border-slate-200/80 dark:border-slate-700/60 hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }" onclick="LiveTeaching.openDocument('${f.path}', '${safeTitle}', null, '${f.id}')">
              <div class="flex-1 min-w-0 pr-2">
                <div class="font-medium text-slate-800 dark:text-slate-200 truncate ${isCurrent ? 'font-bold text-indigo-600 dark:text-indigo-400' : ''}" title="${f.title}">
                  ${f.title}
                </div>
                <div class="text-[10px] text-slate-400 mt-0.5 flex items-center gap-2">
                  <span>PDF • ${f.sizeKb} KB</span>
                  ${f.date ? `<span>• ${f.date}</span>` : ''}
                  ${isCurrent ? '<span class="text-emerald-600 dark:text-emerald-400 font-bold">● Đang mở</span>' : ''}
                </div>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button onclick="event.stopPropagation(); LiveTeaching.deleteExam('${f.id}')" class="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-all cursor-pointer" title="Xóa đề này khỏi danh mục">
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
                <button class="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/80 dark:text-indigo-300 hover:bg-indigo-600 hover:text-white transition-all" title="Mở dạy ngay">
                  <i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i>
                </button>
              </div>
            </div>
          `;
        });
        html += `</div></div>`;
        return;
      }

      // Normal Chapters I - VI
      if (matchingFiles.length === 0) return;
      totalMatches += matchingFiles.length;

      html += `
        <div class="mb-4">
          <div class="flex items-center justify-between px-2 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 mb-2 border border-slate-200 dark:border-slate-700">
            <span class="text-xs font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5 truncate">
              <i data-lucide="${ch.icon}" class="w-3.5 h-3.5 shrink-0"></i>
              <span class="truncate">${ch.chapter}</span>
            </span>
            <span class="text-[10px] px-1.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-semibold">${matchingFiles.length} bài</span>
          </div>
          <div class="space-y-1.5">
      `;

      matchingFiles.forEach(f => {
        const isCurrent = this.currentDoc && (this.currentDoc.id === f.id || this.currentDoc.path === f.path);
        const safeTitle = f.title.replace(/'/g, "\'");
        html += `
          <div class="group flex items-center justify-between p-2 rounded-xl border transition-all text-xs cursor-pointer ${
            isCurrent 
              ? 'bg-indigo-50/80 border-indigo-400 dark:bg-indigo-950/40 dark:border-indigo-600 shadow-xs' 
              : 'bg-white dark:bg-slate-800/50 border-slate-200/80 dark:border-slate-700/60 hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-slate-50 dark:hover:bg-slate-800'
          }" onclick="LiveTeaching.openDocument('${f.path}', '${safeTitle}', null, '${f.id}')">
            <div class="flex-1 min-w-0 pr-2">
              <div class="font-medium text-slate-800 dark:text-slate-200 truncate ${isCurrent ? 'font-bold text-indigo-600 dark:text-indigo-400' : ''}" title="${f.title}">
                ${f.title}
              </div>
              <div class="text-[10px] text-slate-400 mt-0.5 flex items-center gap-2">
                <span>PDF • ${f.sizeKb} KB</span>
                ${isCurrent ? '<span class="text-emerald-600 dark:text-emerald-400 font-bold">● Đang mở</span>' : ''}
              </div>
            </div>
            <button class="shrink-0 p-1.5 rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/80 dark:text-indigo-300 hover:bg-indigo-600 hover:text-white transition-all" title="Mở dạy ngay">
              <i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i>
            </button>
          </div>
        `;
      });

      html += `
          </div>
        </div>
      `;
    });

    if (totalMatches === 0) {
      html = `
        <div class="py-10 text-center text-slate-400 dark:text-slate-500 text-xs">
          <i data-lucide="file-question" class="w-8 h-8 mx-auto mb-2 opacity-50"></i>
          <p>Không tìm thấy tài liệu phù hợp.</p>
          <p class="text-[11px] text-slate-500 mt-1">Thử gõ từ khóa khác hoặc bấm nút đẩy đề thi lên.</p>
        </div>
      `;
    }

    this.elements.catalogList.innerHTML = html;
    if (window.lucide) lucide.createIcons();
  },

  loadPdfDataFromCacheOrScript(docId) {
    return new Promise((resolve) => {
      window.__PDF_CACHE__ = window.__PDF_CACHE__ || {};

      const decodeBase64ToBytes = (b64) => {
        try {
          const binary = atob(b64);
          const len = binary.length;
          const bytes = new Uint8Array(len);
          for (let i = 0; i < len; i++) {
            bytes[i] = binary.charCodeAt(i);
          }
          return bytes;
        } catch (e) {
          console.error('Lỗi giải mã base64 PDF:', e);
          return null;
        }
      };

      // Already in memory
      if (window.__PDF_CACHE__[docId]) {
        resolve(decodeBase64ToBytes(window.__PDF_CACHE__[docId]));
        return;
      }

      // Dynamically load script (works seamlessly with file:/// protocol!)
      const script = document.createElement('script');
      script.src = `materials/pdf_data/${docId}.js?v=20261129`;
      script.async = true;
      script.onload = () => {
        if (window.__PDF_CACHE__[docId]) {
          const bytes = decodeBase64ToBytes(window.__PDF_CACHE__[docId]);
          resolve(bytes);
        } else {
          resolve(null);
        }
        script.remove();
      };
      script.onerror = (e) => {
        console.warn(`Không thể nạp script cho ${docId}:`, e);
        resolve(null);
        script.remove();
      };
      document.head.appendChild(script);
    });
  },

  // Save Annotations to LocalStorage for persistence
  saveAnnotationsToStorage() {
    if (!this.currentDoc) return;
    const docKey = this.currentDoc.id || this.currentDoc.path || this.currentDoc.title || this.mode;
    if (!docKey) return;
    try {
      localStorage.setItem('tutorhub_annotations_' + docKey, JSON.stringify(this.annotations));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  },

  // Load Annotations from LocalStorage
  loadAnnotationsFromStorage() {
    if (!this.currentDoc) return false;
    const docKey = this.currentDoc.id || this.currentDoc.path || this.currentDoc.title || this.mode;
    if (!docKey) return false;
    try {
      const saved = localStorage.getItem('tutorhub_annotations_' + docKey);
      if (saved) {
        this.annotations = JSON.parse(saved) || {};
        return Object.keys(this.annotations).some(k => this.annotations[k]?.length > 0);
      }
    } catch (e) {
      console.warn('LocalStorage load failed:', e);
    }
    this.annotations = {};
    return false;
  },

  // Open Document (From path or arrayBuffer or docId)
  async openDocument(docPath, docTitle, fileBuffer = null, docId = null) {
    this.mode = 'pdf';
    this.showLoading(true);
    this.currentDoc = { path: docPath, title: docTitle, id: docId };
    if (this.elements.currentDocTitle) {
      this.elements.currentDocTitle.textContent = docTitle;
      this.elements.currentDocTitle.title = docTitle;
    }

    // Reset pagination & stacks
    this.currentPage = 1;
    this.undoStacks = {};
    this.redoStacks = {};
    const hasNotes = this.loadAnnotationsFromStorage();

    try {
      if (typeof pdfjsLib === 'undefined') {
        throw new Error('Thư viện PDF.js chưa sẵn sàng.');
      }

      let dataBuffer = fileBuffer;

      // Find docId if not provided
      if (!dataBuffer && !docId && docPath) {
        for (const ch of MATH_12_CATALOG) {
          const found = ch.files.find(f => f.path === docPath || f.title === docTitle);
          if (found) {
            docId = found.id;
            break;
          }
        }
      }

      // Check if custom exam from Chapter VII and retrieve data from ExamStorage
      if (!dataBuffer && docId && docId.startsWith('mat12-exam-')) {
        dataBuffer = await ExamStorage.getExamData(docId);
      }

      // Always try offline zero-CORS script loader first if docId exists
      if (!dataBuffer && docId) {
        dataBuffer = await this.loadPdfDataFromCacheOrScript(docId);
      }

      let loadingTask;
      if (dataBuffer) {
        loadingTask = pdfjsLib.getDocument({ data: dataBuffer });
      } else {
        // Fallback to fetch relative URL (works on http/https server)
        loadingTask = pdfjsLib.getDocument(docPath);
      }

      this.pdfDoc = await loadingTask.promise;
      this.totalPages = this.pdfDoc.numPages;
      if (this.elements.pageTotalSpan) this.elements.pageTotalSpan.textContent = this.totalPages;
      if (this.elements.pageNumInput) {
        this.elements.pageNumInput.value = 1;
        this.elements.pageNumInput.max = this.totalPages;
      }

      await this.renderPage(1);
      if (hasNotes) {
        this.showToast(`📖 Đã mở: ${docTitle} (Đã khôi phục chữ viết cũ)`, 'success', 3500);
      } else {
        this.showToast(`📖 Đã mở: ${docTitle} (${this.totalPages} trang)`, 'success');
      }
      this.renderCatalog(this.elements.chapterFilter?.value || 'all', this.elements.searchInput?.value || '');
    } catch (err) {
      console.warn('PDF Load Warning:', err);
      this.handleFileFetchError(docPath, docTitle, err);
    } finally {
      this.showLoading(false);
    }
  },

  handleFileFetchError(docPath, docTitle, error) {
    const isFileProto = window.location.protocol === 'file:';
    let msg = `Không thể tải trực tiếp file qua giao thức file:///. `;
    if (isFileProto) {
      msg += `Bạn có thể bấm nút "Mở PDF Từ Máy" để chọn file từ thư mục d:\\giasu\\12, hoặc nhấp đúp file CHAY_TUTORHUB_LOCAL.bat để tự động mở toàn bộ tài liệu!`;
    } else {
      msg += error.message || '';
    }
    
    // Switch to Chalkboard or Whiteboard gracefully
    this.openBoard('whiteboard', `Bảng Trắng - ${docTitle}`);
    this.showToast(msg, 'warning', 8000);
  },

  // Open Whiteboard or Chalkboard Mode
  openBoard(boardType = 'whiteboard', title = 'Bảng Viết Phấn Online') {
    this.mode = boardType;
    this.pdfDoc = null;
    this.currentDoc = { path: null, title: title };
    if (this.elements.currentDocTitle) this.elements.currentDocTitle.textContent = title;
    this.currentPage = 1;
    this.totalPages = 1;
    if (this.elements.pageTotalSpan) this.elements.pageTotalSpan.textContent = 1;
    if (this.elements.pageNumInput) {
      this.elements.pageNumInput.value = 1;
      this.elements.pageNumInput.max = 1;
    }

    // Default chalk colors
    if (boardType === 'chalkboard') {
      this.currentColor = '#ffffff';
      this.updateColorPalette();
    }

    this.renderBoardBackground();
    this.showToast(boardType === 'chalkboard' ? '🟩 Đã mở Bảng Xanh Phấn Học Đường' : '⬜ Đã mở Bảng Trắng Tương Tác', 'info');
  },

  updateColorPalette() {
    document.querySelectorAll('.lt-color-btn').forEach(btn => {
      btn.classList.toggle('ring-2', btn.getAttribute('data-color') === this.currentColor);
    });
  },

  renderBoardBackground() {
    const pdfCanvas = this.elements.pdfCanvas;
    const drawCanvas = this.elements.drawCanvas;
    if (!pdfCanvas || !drawCanvas) return;

    const viewport = this.elements.viewport;
    const availWidth = viewport && viewport.clientWidth > 100 ? (viewport.clientWidth - 40) : 1400;
    const baseWidth = Math.max(1200, availWidth);
    const width = Math.round(baseWidth * (this.zoom / 1.25));
    const height = Math.max(850, Math.round(width * 0.62));
    const dpr = window.devicePixelRatio || 1;

    pdfCanvas.width = width * dpr;
    pdfCanvas.height = height * dpr;
    pdfCanvas.style.width = `${width}px`;
    pdfCanvas.style.height = `${height}px`;

    drawCanvas.width = width * dpr;
    drawCanvas.height = height * dpr;
    drawCanvas.style.width = `${width}px`;
    drawCanvas.style.height = `${height}px`;

    const ctx = pdfCanvas.getContext('2d');
    ctx.scale(dpr, dpr);

    if (this.mode === 'chalkboard') {
      // Green school chalkboard
      ctx.fillStyle = '#164e33';
      ctx.fillRect(0, 0, width, height);

      // Grid lines (ô ly)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      const gridSize = 40 * this.zoom;
      for (let x = 0; x <= width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Border frame
      ctx.strokeStyle = '#854d0e';
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, width - 8, height - 8);
    } else {
      // Clean Whiteboard
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);

      // Subtle dot grid
      ctx.fillStyle = '#cbd5e1';
      const step = 30 * this.zoom;
      for (let x = 20; x < width; x += step) {
        for (let y = 20; y < height; y += step) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    this.redrawAnnotations();
  },

  // Render Page from PDF
  async renderPage(pageNumber) {
    if (!this.pdfDoc || this.mode !== 'pdf') return;
    this.showLoading(true);

    try {
      const page = await this.pdfDoc.getPage(pageNumber);
      const viewport = page.getViewport({ scale: this.zoom * 1.5 });
      const dpr = window.devicePixelRatio || 1;

      const pdfCanvas = this.elements.pdfCanvas;
      const drawCanvas = this.elements.drawCanvas;
      if (!pdfCanvas || !drawCanvas) return;

      pdfCanvas.width = viewport.width * dpr;
      pdfCanvas.height = viewport.height * dpr;
      pdfCanvas.style.width = `${viewport.width}px`;
      pdfCanvas.style.height = `${viewport.height}px`;

      drawCanvas.width = viewport.width * dpr;
      drawCanvas.height = viewport.height * dpr;
      drawCanvas.style.width = `${viewport.width}px`;
      drawCanvas.style.height = `${viewport.height}px`;

      const ctx = pdfCanvas.getContext('2d');
      ctx.scale(dpr, dpr);

      const renderContext = {
        canvasContext: ctx,
        viewport: viewport
      };

      await page.render(renderContext).promise;
      this.currentPage = pageNumber;
      if (this.elements.pageNumInput) this.elements.pageNumInput.value = pageNumber;

      this.redrawAnnotations();
    } catch (e) {
      console.error('Error rendering PDF page:', e);
    } finally {
      this.showLoading(false);
    }
  },

  // Redraw all annotations on top canvas
  redrawAnnotations() {
    const canvas = this.elements.drawCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(dpr, dpr);

    const pageStrokes = this.annotations[this.currentPage] || [];
    pageStrokes.forEach(stroke => this.renderSingleStroke(ctx, stroke));

    // Render in-progress stroke
    if (this.currentStroke) {
      this.renderSingleStroke(ctx, this.currentStroke);
    }

    // Laser pointer dot
    if (this.currentTool === 'laser' && this.laserPos) {
      ctx.beginPath();
      ctx.arc(this.laserPos.x, this.laserPos.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#ef4444';
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 10;
      ctx.fill();
    }

    ctx.restore();
  },

  renderSingleStroke(ctx, s) {
    ctx.save();
    ctx.strokeStyle = s.color || '#ef4444';
    ctx.fillStyle = s.color || '#ef4444';
    ctx.lineWidth = s.width || 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (s.type === 'highlighter') {
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = (s.width || 4) * 5;
    }

    if (s.type === 'pen' || s.type === 'highlighter') {
      if (s.points && s.points.length > 0) {
        ctx.beginPath();
        ctx.moveTo(s.points[0].x, s.points[0].y);
        for (let i = 1; i < s.points.length; i++) {
          const p1 = s.points[i - 1];
          const p2 = s.points[i];
          const midX = (p1.x + p2.x) / 2;
          const midY = (p1.y + p2.y) / 2;
          ctx.quadraticCurveTo(p1.x, p1.y, midX, midY);
        }
        ctx.stroke();
      }
    } else if (s.type === 'line') {
      ctx.beginPath();
      ctx.moveTo(s.start.x, s.start.y);
      ctx.lineTo(s.end.x, s.end.y);
      ctx.stroke();
    } else if (s.type === 'arrow') {
      this.drawArrow(ctx, s.start.x, s.start.y, s.end.x, s.end.y, s.width);
    } else if (s.type === 'rect') {
      const x = Math.min(s.start.x, s.end.x);
      const y = Math.min(s.start.y, s.end.y);
      const w = Math.abs(s.start.x - s.end.x);
      const h = Math.abs(s.start.y - s.end.y);
      ctx.strokeRect(x, y, w, h);
    } else if (s.type === 'circle') {
      const rx = Math.abs(s.end.x - s.start.x) / 2;
      const ry = Math.abs(s.end.y - s.start.y) / 2;
      const cx = (s.start.x + s.end.x) / 2;
      const cy = (s.start.y + s.end.y) / 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (s.type === 'text') {
      ctx.font = `bold ${s.fontSize || 16}px 'Plus Jakarta Sans', sans-serif`;
      ctx.fillText(s.text, s.x, s.y);
    }

    ctx.restore();
  },

  drawArrow(ctx, fromx, fromy, tox, toy, width) {
    const headlen = Math.max(12, width * 3);
    const dx = tox - fromx;
    const dy = toy - fromy;
    const angle = Math.atan2(dy, dx);
    ctx.beginPath();
    ctx.moveTo(fromx, fromy);
    ctx.lineTo(tox, toy);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(tox, toy);
    ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 6), toy - headlen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(tox - headlen * Math.cos(angle + Math.PI / 6), toy - headlen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
  },

  // Pointer & Touch Events
  setupEventListeners() {
    const canvas = this.elements.drawCanvas;
    const viewport = this.elements.viewport;
    if (!canvas) return;

    const getCanvasPoint = (e) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = parseFloat(canvas.style.width) / rect.width;
      const scaleY = parseFloat(canvas.style.height) / rect.height;
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY
      };
    };

    canvas.addEventListener('pointerdown', (e) => {
      if (this.currentTool === 'pan') {
        this.isPanning = true;
        this.panStart = { x: e.clientX, y: e.clientY };
        canvas.style.cursor = 'grabbing';
        return;
      }

      if (this.currentTool === 'eraser') {
        this.eraseAtPoint(getCanvasPoint(e));
        this.isDrawing = true;
        return;
      }

      if (this.currentTool === 'text') {
        this.promptTextAnnotation(getCanvasPoint(e));
        return;
      }

      if (this.currentTool === 'laser') {
        this.laserPos = getCanvasPoint(e);
        this.redrawAnnotations();
        return;
      }

      this.isDrawing = true;
      canvas.setPointerCapture(e.pointerId);
      const pt = getCanvasPoint(e);

      if (this.currentTool === 'pen' || this.currentTool === 'highlighter') {
        this.currentStroke = {
          type: this.currentTool,
          color: this.currentColor,
          width: this.currentWidth,
          points: [pt]
        };
      } else {
        // Shapes (line, arrow, rect, circle)
        this.currentStroke = {
          type: this.currentTool,
          color: this.currentColor,
          width: this.currentWidth,
          start: pt,
          end: pt
        };
      }
      this.redrawAnnotations();
    });

    canvas.addEventListener('pointermove', (e) => {
      if (this.isPanning && viewport) {
        const dx = e.clientX - this.panStart.x;
        const dy = e.clientY - this.panStart.y;
        viewport.scrollLeft -= dx;
        viewport.scrollTop -= dy;
        this.panStart = { x: e.clientX, y: e.clientY };
        return;
      }

      if (this.currentTool === 'laser') {
        this.laserPos = getCanvasPoint(e);
        this.redrawAnnotations();
        return;
      }

      if (!this.isDrawing) return;

      const pt = getCanvasPoint(e);
      if (this.currentTool === 'eraser') {
        this.eraseAtPoint(pt);
        return;
      }

      if (this.currentStroke) {
        if (this.currentStroke.points) {
          this.currentStroke.points.push(pt);
        } else {
          this.currentStroke.end = pt;
        }
        this.redrawAnnotations();
      }
    });

    const finishDrawing = (e) => {
      if (this.isPanning) {
        this.isPanning = false;
        canvas.style.cursor = 'grab';
        return;
      }

      if (!this.isDrawing) return;
      this.isDrawing = false;

      if (this.currentStroke) {
        if (!this.annotations[this.currentPage]) {
          this.annotations[this.currentPage] = [];
        }
        this.annotations[this.currentPage].push(this.currentStroke);
        this.currentStroke = null;

        // Clear redo stack on new action
        this.redoStacks[this.currentPage] = [];
        this.saveAnnotationsToStorage();
        this.redrawAnnotations();
      }
    };

    canvas.addEventListener('pointerup', finishDrawing);
    canvas.addEventListener('pointercancel', finishDrawing);

    // Search and Chapter Filter
    this.elements.searchInput?.addEventListener('input', (e) => {
      const chapter = this.elements.chapterFilter?.value || 'all';
      this.renderCatalog(chapter, e.target.value);
    });

    this.elements.chapterFilter?.addEventListener('change', (e) => {
      const query = this.elements.searchInput?.value || '';
      this.renderCatalog(e.target.value, query);
    });

    // Local PDF file picker
    this.elements.fileInput?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file && file.type === 'application/pdf') {
        const reader = new FileReader();
        reader.onload = (evt) => {
          this.openDocument(file.name, file.name.replace('.pdf', ''), evt.target.result);
        };
        reader.readAsArrayBuffer(file);
      }
    });
  },

  eraseAtPoint(pt) {
    const strokes = this.annotations[this.currentPage] || [];
    if (strokes.length === 0) return;

    const radius = Math.max(15, this.currentWidth * 4);
    const newStrokes = strokes.filter(s => {
      if (s.points) {
        return !s.points.some(p => Math.hypot(p.x - pt.x, p.y - pt.y) < radius);
      } else if (s.start && s.end) {
        const d = this.distToSegment(pt, s.start, s.end);
        return d > radius;
      }
      return true;
    });

    if (newStrokes.length !== strokes.length) {
      this.annotations[this.currentPage] = newStrokes;
      this.saveAnnotationsToStorage();
      this.redrawAnnotations();
    }
  },

  distToSegment(p, v, w) {
    const l2 = Math.hypot(v.x - w.x, v.y - w.y) ** 2;
    if (l2 === 0) return Math.hypot(p.x - v.x, p.y - v.y);
    let t = ((p.x - v.x) * (w.x - v.x) + (p.y - v.y) * (w.y - v.y)) / l2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(p.x - (v.x + t * (w.x - v.x)), p.y - (v.y + t * (w.y - v.y)));
  },

  promptTextAnnotation(pt) {
    const text = prompt('Nhập chữ/ghi chú muốn viết lên tài liệu:');
    if (text && text.trim()) {
      if (!this.annotations[this.currentPage]) this.annotations[this.currentPage] = [];
      this.annotations[this.currentPage].push({
        type: 'text',
        text: text.trim(),
        x: pt.x,
        y: pt.y,
        color: this.currentColor,
        fontSize: Math.max(14, this.currentWidth * 4)
      });
      this.saveAnnotationsToStorage();
      this.redrawAnnotations();
    }
  },

  // Tool & Color Selectors
  setTool(tool) {
    this.currentTool = tool;
    document.querySelectorAll('.lt-tool-btn').forEach(btn => {
      btn.classList.toggle('active-tool', btn.getAttribute('data-tool') === tool);
    });

    const canvas = this.elements.drawCanvas;
    if (canvas) {
      if (tool === 'pan') canvas.style.cursor = 'grab';
      else if (tool === 'eraser') canvas.style.cursor = 'cell';
      else if (tool === 'text') canvas.style.cursor = 'text';
      else if (tool === 'laser') canvas.style.cursor = 'none';
      else canvas.style.cursor = 'crosshair';
    }
  },

  setColor(color) {
    this.currentColor = color;
    document.querySelectorAll('.lt-color-btn').forEach(btn => {
      btn.classList.toggle('ring-2', btn.getAttribute('data-color') === color);
    });
  },

  setWidth(width) {
    this.currentWidth = width;
    document.querySelectorAll('.lt-width-btn').forEach(btn => {
      btn.classList.toggle('active-width', parseInt(btn.getAttribute('data-width'), 10) === width);
    });
  },

  // Pagination
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.renderPage(this.currentPage + 1);
    }
  },

  prevPage() {
    if (this.currentPage > 1) {
      this.renderPage(this.currentPage - 1);
    }
  },

  goToPage(num) {
    const p = parseInt(num, 10);
    if (!isNaN(p) && p >= 1 && p <= this.totalPages) {
      this.renderPage(p);
    }
  },

  // Zoom
  setZoom(z) {
    this.zoom = Math.max(0.6, Math.min(3.0, z));
    if (this.elements.zoomDisplay) {
      this.elements.zoomDisplay.textContent = `${Math.round(this.zoom * 100)}%`;
    }
    if (this.mode === 'pdf') {
      this.renderPage(this.currentPage);
    } else {
      this.renderBoardBackground();
    }
  },

  zoomIn() { this.setZoom(this.zoom + 0.2); },
  zoomOut() { this.setZoom(this.zoom - 0.2); },
  zoomReset() { this.setZoom(1.25); },

  async fitWidth() {
    const viewport = this.elements.viewport;
    if (!viewport) return;
    const availWidth = Math.max(600, (viewport.clientWidth > 100 ? viewport.clientWidth - 48 : 1200));

    if (this.mode === 'pdf' && this.pdfDoc) {
      try {
        const page = await this.pdfDoc.getPage(this.currentPage);
        const naturalWidth = page.getViewport({ scale: 1.0 }).width;
        const targetZoom = (availWidth / naturalWidth) / 1.5;
        this.setZoom(parseFloat(Math.max(0.6, Math.min(3.0, targetZoom)).toFixed(2)));
        this.showToast(`📐 Đã căn vừa chiều ngang (${Math.round(this.zoom * 100)}%)`, 'info');
      } catch (e) {
        this.setZoom(1.35);
      }
    } else {
      this.setZoom(1.25);
      this.renderBoardBackground();
      this.showToast('📐 Đã căn bảng vừa chiều rộng màn hình', 'info');
    }
  },

  // Undo & Redo
  undo() {
    const strokes = this.annotations[this.currentPage] || [];
    if (strokes.length > 0) {
      if (!this.redoStacks[this.currentPage]) this.redoStacks[this.currentPage] = [];
      const popped = strokes.pop();
      this.redoStacks[this.currentPage].push(popped);
      this.saveAnnotationsToStorage();
      this.redrawAnnotations();
    }
  },

  redo() {
    const redoStack = this.redoStacks[this.currentPage] || [];
    if (redoStack.length > 0) {
      const restored = redoStack.pop();
      if (!this.annotations[this.currentPage]) this.annotations[this.currentPage] = [];
      this.annotations[this.currentPage].push(restored);
      this.saveAnnotationsToStorage();
      this.redrawAnnotations();
    }
  },

  clearCurrentPage() {
    if (confirm('Xóa toàn bộ nét vẽ và ghi chú trên trang này?')) {
      this.annotations[this.currentPage] = [];
      this.redoStacks[this.currentPage] = [];
      this.saveAnnotationsToStorage();
      this.redrawAnnotations();
      this.showToast('Đã xóa nét vẽ trên trang hiện tại', 'info');
    }
  },

  // Export Full Multi-Page PDF with Handwritten Notes & Annotations
  async exportFullPdf() {
    if (this.mode === 'pdf' && !this.pdfDoc) {
      this.showToast('Vui lòng mở một tài liệu PDF để xuất file.', 'warning');
      return;
    }

    const { jsPDF } = window.jspdf || {};
    if (!jsPDF) {
      this.showToast('Thư viện tạo PDF đang chuẩn bị, chuyển sang lưu ảnh trang hiện tại.', 'info');
      this.exportPageImage();
      return;
    }

    const totalPages = (this.mode === 'pdf' && this.pdfDoc) ? this.totalPages : 1;
    this.showToast(`⏳ Đang kết xuất ${totalPages} trang bài giảng có chữ viết...`, 'info', 4000);
    this.showLoading(true);

    try {
      let pdfOut = null;
      const exportScale = this.zoom * 1.5;

      for (let p = 1; p <= totalPages; p++) {
        const offCanvas = document.createElement('canvas');
        const offCtx = offCanvas.getContext('2d');

        if (this.mode === 'pdf' && this.pdfDoc) {
          const page = await this.pdfDoc.getPage(p);
          const viewport = page.getViewport({ scale: exportScale });
          offCanvas.width = viewport.width;
          offCanvas.height = viewport.height;

          // Render original PDF page
          await page.render({
            canvasContext: offCtx,
            viewport: viewport
          }).promise;
        } else {
          // Whiteboard or Chalkboard
          const pdfCanvas = this.elements.pdfCanvas;
          offCanvas.width = pdfCanvas ? pdfCanvas.width : 1600;
          offCanvas.height = pdfCanvas ? pdfCanvas.height : 1000;
          
          if (this.mode === 'chalkboard') {
            offCtx.fillStyle = '#164e33';
            offCtx.fillRect(0, 0, offCanvas.width, offCanvas.height);
          } else {
            offCtx.fillStyle = '#ffffff';
            offCtx.fillRect(0, 0, offCanvas.width, offCanvas.height);
          }
        }

        // Draw annotations for this page
        const strokes = this.annotations[p] || [];
        if (strokes.length > 0) {
          strokes.forEach(stroke => {
            this.renderSingleStroke(offCtx, stroke);
          });
        }

        // Convert canvas to image
        const imgData = offCanvas.toDataURL('image/jpeg', 0.94);
        const orientation = offCanvas.width > offCanvas.height ? 'landscape' : 'portrait';

        if (p === 1) {
          pdfOut = new jsPDF({
            orientation: orientation,
            unit: 'px',
            format: [offCanvas.width, offCanvas.height]
          });
          pdfOut.addImage(imgData, 'JPEG', 0, 0, offCanvas.width, offCanvas.height);
        } else {
          pdfOut.addPage([offCanvas.width, offCanvas.height], orientation);
          pdfOut.addImage(imgData, 'JPEG', 0, 0, offCanvas.width, offCanvas.height);
        }
      }

      const safeTitle = (this.currentDoc?.title || 'Bai_Giang').replace(/[^a-zA-Z0-9_\u00C0-\u1EF9]/g, '_');
      const filename = `${safeTitle}_Co_Chu_Viet.pdf`;
      pdfOut.save(filename);

      this.showToast(`🎉 Đã lưu thành công file PDF có chữ viết: ${filename}`, 'success', 6000);
    } catch (err) {
      console.error('Error generating PDF:', err);
      this.showToast('Không thể tạo file PDF đầy đủ, đã tự động chuyển sang lưu ảnh trang hiện tại.', 'warning');
      this.exportPageImage();
    } finally {
      this.showLoading(false);
    }
  },

  // Export Combined Canvas Image
  exportPageImage() {
    const pdfCanvas = this.elements.pdfCanvas;
    const drawCanvas = this.elements.drawCanvas;
    if (!pdfCanvas || !drawCanvas) return;

    const outCanvas = document.createElement('canvas');
    outCanvas.width = pdfCanvas.width;
    outCanvas.height = pdfCanvas.height;
    const ctx = outCanvas.getContext('2d');

    // Draw background + annotations
    ctx.drawImage(pdfCanvas, 0, 0);
    ctx.drawImage(drawCanvas, 0, 0);

    const safeTitle = (this.currentDoc?.title || 'Bai_Giang').replace(/[^a-zA-Z0-9_\u00C0-\u1EF9]/g, '_');
    const filename = `${safeTitle}_Trang_${this.currentPage}.png`;

    outCanvas.toBlob(blob => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      this.showToast(`📸 Đã tải ảnh bài giảng: ${filename}`, 'success');
    }, 'image/png');
  },

  // Toggle Fullscreen Mode
  toggleFullscreen() {
    const container = this.elements.container;
    if (!container) return;

    if (!document.fullscreenElement) {
      container.requestFullscreen().catch(err => console.warn(err));
      container.classList.add('fullscreen-mode');
    } else {
      document.exitFullscreen().catch(err => console.warn(err));
      container.classList.remove('fullscreen-mode');
    }
  },

  toggleSidebar() {
    const sidebar = this.elements.sidebar;
    if (sidebar) {
      sidebar.classList.toggle('hidden');
      setTimeout(() => {
        if (this.mode !== 'pdf') {
          this.renderBoardBackground();
        }
      }, 150);
    }
  },

  setupWindowListeners() {
    document.addEventListener('fullscreenchange', () => {
      const container = this.elements.container;
      if (!document.fullscreenElement && container) {
        container.classList.remove('fullscreen-mode');
      }
      setTimeout(() => {
        if (this.mode !== 'pdf') this.renderBoardBackground();
      }, 100);
    });

    window.addEventListener('resize', () => {
      if (this.resizeTimer) clearTimeout(this.resizeTimer);
      this.resizeTimer = setTimeout(() => {
        const pane = document.getElementById('tab-content-live-teaching');
        if (pane && !pane.classList.contains('hidden') && this.mode !== 'pdf') {
          this.renderBoardBackground();
        }
      }, 250);
    });
  },

  setupShortcuts() {
    window.addEventListener('keydown', (e) => {
      // Only when live teaching tab is visible
      const pane = document.getElementById('tab-content-live-teaching');
      if (!pane || pane.classList.contains('hidden')) return;

      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        this.exportFullPdf();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        this.undo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        this.redo();
      } else if (e.key === 'p' || e.key === 'P' || e.key === 'b' || e.key === 'B') {
        this.setTool('pen');
      } else if (e.key === 'h' || e.key === 'H') {
        this.setTool('highlighter');
      } else if (e.key === 'e' || e.key === 'E') {
        this.setTool('eraser');
      } else if (e.key === 'l' || e.key === 'L') {
        this.setTool('line');
      } else if (e.key === 'a' || e.key === 'A') {
        this.setTool('arrow');
      } else if (e.key === 'r' || e.key === 'R') {
        this.setTool('rect');
      } else if (e.key === 'c' || e.key === 'C') {
        this.setTool('circle');
      } else if (e.key === 't' || e.key === 'T') {
        this.setTool('text');
      } else if (e.key === 'w' || e.key === 'W') {
        this.fitWidth();
      } else if (e.key === 'f' || e.key === 'F') {
        this.toggleFullscreen();
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        this.nextPage();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        this.prevPage();
      }
    });
  },

  async handleExamUpload(e) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const pdfFiles = files.filter(f => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf'));
    if (pdfFiles.length === 0) {
      this.showToast('Vui lòng chọn file tài liệu định dạng PDF (.pdf)', 'warning');
      return;
    }

    this.showLoading(true);
    let successCount = 0;
    let lastUploaded = null;

    for (const file of pdfFiles) {
      try {
        const buffer = await file.arrayBuffer();
        const id = `mat12-exam-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
        const title = file.name.replace(/\.pdf$/i, '').trim();
        const sizeKb = parseFloat((file.size / 1024).toFixed(1));
        const examObj = {
          id: id,
          filename: file.name,
          title: title,
          sizeKb: sizeKb,
          path: `materials/12/Chương VII. Đề/${file.name}`,
          date: new Date().toLocaleDateString('vi-VN'),
          data: buffer
        };

        await ExamStorage.saveExam(examObj);
        
        // Add to Chapter VII in MATH_12_CATALOG
        const ch7 = MATH_12_CATALOG.find(c => c.chapter === 'Chương VII. Đề');
        if (ch7) {
          ch7.files.push({
            id: examObj.id,
            filename: examObj.filename,
            title: examObj.title,
            sizeKb: examObj.sizeKb,
            path: examObj.path,
            date: examObj.date,
            isCustom: true
          });
          ch7.count = ch7.files.length;
        }

        successCount++;
        lastUploaded = examObj;
      } catch (err) {
        console.error('Error uploading exam file:', err);
      }
    }

    this.showLoading(false);
    e.target.value = ''; // Reset file input

    if (successCount > 0) {
      this.showToast(`✅ Đã đẩy ${successCount} file đề vào Chương VII thành công!`, 'success', 3500);
      this.updateChapterBadge();

      // Switch filter to Chapter VII to display the new exams
      if (this.elements.chapterFilter) {
        this.elements.chapterFilter.value = 'Chương VII. Đề';
      }
      this.renderCatalog('Chương VII. Đề', '');

      // Open the last uploaded exam right away
      if (lastUploaded) {
        this.openDocument(lastUploaded.path, lastUploaded.title, lastUploaded.data, lastUploaded.id);
      }
    } else {
      this.showToast('Không thể lưu file đề thi. Vui lòng thử lại.', 'warning');
    }
  },

  async deleteExam(id) {
    const ch7 = MATH_12_CATALOG.find(c => c.chapter === 'Chương VII. Đề');
    const exam = ch7?.files.find(f => f.id === id);
    const title = exam ? exam.title : 'đề thi';

    if (!confirm(`Bạn có chắc chắn muốn xóa "${title}" khỏi Chương VII không?`)) {
      return;
    }

    try {
      await ExamStorage.deleteExam(id);
      if (ch7) {
        ch7.files = ch7.files.filter(f => f.id !== id);
        ch7.count = ch7.files.length;
      }
      this.showToast(`🗑️ Đã xóa "${title}" khỏi Chương VII`, 'info');
      this.updateChapterBadge();
      this.renderCatalog(this.elements.chapterFilter?.value || 'all', this.elements.searchInput?.value || '');
    } catch (err) {
      console.error('Error deleting exam:', err);
      this.showToast('Lỗi khi xóa file đề thi', 'warning');
    }
  },

  showLoading(show) {
    if (this.elements.loadingIndicator) {
      this.elements.loadingIndicator.classList.toggle('hidden', !show);
    }
  },

  showToast(message, type = 'info', duration = 3000) {
    if (typeof showToast === 'function') {
      showToast(message, type);
    } else {
      console.log(`[Toast ${type}]`, message);
    }
  }
};

// Expose globally
window.LiveTeaching = LiveTeaching;
