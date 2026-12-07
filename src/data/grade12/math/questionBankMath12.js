// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH TOÁN 12 LỚP 12
// CHUẨN ĐỀ THI TỐT NGHIỆP THPT 2026 (GDPT MỚI)
// DÀNH CHO HỌC SINH NGUYỄN NHẬT MINH (TRƯỜNG PTTH NGÔ GIA TỰ)
// 35 TUẦN - 350 BÀI TẬP CỤ THỂ, BÀI TOÁN TÍNH TOÁN, CÔNG THỨC & LỜI GIẢI CHI TIẾT

export const STAGES_MATH12 = [
  {
    "id": 1,
    "title": "Chặng 1: Ứng Dụng Đạo Hàm & Khảo Sát Đồ Thị Hàm Số",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Đơn điệu, cực trị, GTLN/GTNN, tiệm cận và đồ thị hàm số",
    "icon": "BookOpen",
    "color": "from-blue-600 to-indigo-700"
  },
  {
    "id": 2,
    "title": "Chặng 2: Vectơ & Phương Pháp Tọa Độ Trong Không Gian Oxyz",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Tọa độ vectơ, tích có hướng, phương trình mặt phẳng và mặt cầu",
    "icon": "Compass",
    "color": "from-purple-600 to-pink-600"
  },
  {
    "id": 3,
    "title": "Chặng 3: Nguyên Hàm, Tích Phân & Xác Suất Có Điều Kiện",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Tích phân đổi biến, diện tích, thể tích và công thức Bayes",
    "icon": "Award",
    "color": "from-amber-600 to-orange-600"
  },
  {
    "id": 4,
    "title": "Chặng 4: Thống Kê Ghép Nhóm & Luyện Đề Tốt Nghiệp THPT 2026",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Tổng ôn toàn diện ma trận đề thi Tốt nghiệp THPT mới",
    "icon": "GraduationCap",
    "color": "from-emerald-600 to-teal-700"
  }
];

export const TOPIC_CATEGORIES_MATH12 = [
  {
    "id": "theory",
    "name": "Nhận Biết & Định Lí",
    "color": "bg-blue-100 text-blue-800"
  },
  {
    "id": "application",
    "name": "Thông Hiểu & Tính Toán",
    "color": "bg-emerald-100 text-emerald-800"
  },
  {
    "id": "advanced",
    "name": "Vận Dụng Nâng Cao",
    "color": "bg-purple-100 text-purple-800"
  },
  {
    "id": "exam",
    "name": "Đề Thi Tốt Nghiệp THPT",
    "color": "bg-amber-100 text-amber-800"
  }
];

export const WEEKS_METADATA_MATH12 = {
  "1": {
    "title": "Tính đơn điệu và các khoảng đồng biến, nghịch biến của hàm số",
    "stageId": 1,
    "category": "theory",
    "desc": "Xét dấu đạo hàm y' để tìm khoảng tăng, giảm của hàm số."
  },
  "2": {
    "title": "Cực trị của hàm số và điểm uốn",
    "stageId": 1,
    "category": "theory",
    "desc": "Tìm cực đại, cực tiểu và các bài toán chứa tham số m."
  },
  "3": {
    "title": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "stageId": 1,
    "category": "application",
    "desc": "Tìm Max/Min trên đoạn [a; b] và bài toán tối ưu thực tế."
  },
  "4": {
    "title": "Đường tiệm cận đứng, tiệm cận ngang và tiệm cận xiên",
    "stageId": 1,
    "category": "theory",
    "desc": "Xác định tiệm cận của hàm phân thức bậc 1/bậc 1 và bậc 2/bậc 1 theo GDPT 2026."
  },
  "5": {
    "title": "Khảo sát sự biến thiên và vẽ đồ thị hàm số",
    "stageId": 1,
    "category": "application",
    "desc": "Nhận dạng đồ thị, bảng biến thiên và tương giao đồ thị."
  },
  "6": {
    "title": "Ứng dụng đạo hàm giải bài toán thực tế & tối ưu hóa",
    "stageId": 1,
    "category": "advanced",
    "desc": "Bài toán chi phí tối thiểu, thể tích cực đại trong đời sống."
  },
  "7": {
    "title": "Vectơ trong không gian và các phép toán vectơ",
    "stageId": 1,
    "category": "theory",
    "desc": "Quy tắc hình hộp, tích vô hướng của hai vectơ trong không gian."
  },
  "8": {
    "title": "Hệ trục tọa độ Oxyz và tọa độ của vectơ",
    "stageId": 1,
    "category": "application",
    "desc": "Tìm tọa độ điểm, trung điểm, trọng tâm tam giác, độ dài đoạn thẳng."
  },
  "9": {
    "title": "Tích có hướng của hai vectơ và ứng dụng tính diện tích, thể tích",
    "stageId": 1,
    "category": "advanced",
    "desc": "Công thức tích có hướng, diện tích tam giác và thể tích tứ diện."
  },
  "10": {
    "title": "Phương trình mặt phẳng trong không gian Oxyz",
    "stageId": 2,
    "category": "theory",
    "desc": "Vectơ pháp tuyến, viết phương trình mặt phẳng đi qua điểm hoặc 3 điểm."
  },
  "11": {
    "title": "Vị trí tương đối và góc giữa hai mặt phẳng",
    "stageId": 2,
    "category": "application",
    "desc": "Điều kiện song song, vuông góc và tính góc giữa 2 mặt phẳng."
  },
  "12": {
    "title": "Khoảng cách từ một điểm đến mặt phẳng trong không gian",
    "stageId": 2,
    "category": "application",
    "desc": "Công thức tính khoảng cách d(M, (P)) và khoảng cách 2 mp song song."
  },
  "13": {
    "title": "Phương trình mặt cầu trong không gian Oxyz",
    "stageId": 2,
    "category": "theory",
    "desc": "Xác định tâm I(a; b; c) và bán kính R, lập phương trình mặt cầu."
  },
  "14": {
    "title": "Vị trí tương đối của mặt phẳng và mặt cầu (Mặt phẳng tiếp diện)",
    "stageId": 2,
    "category": "advanced",
    "desc": "Điều kiện tiếp xúc d = R, cắt nhau theo đường tròn d < R."
  },
  "15": {
    "title": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Toán 12",
    "stageId": 2,
    "category": "exam",
    "desc": "Ma trận đề thi tổng hợp Học kỳ I chuẩn GDPT 2026."
  },
  "16": {
    "title": "Khái niệm nguyên hàm và bảng nguyên hàm cơ bản",
    "stageId": 2,
    "category": "theory",
    "desc": "Bảng nguyên hàm của đa thức, lượng giác, mũ, logarit."
  },
  "17": {
    "title": "Phương pháp đổi biến số để tìm nguyên hàm",
    "stageId": 2,
    "category": "application",
    "desc": "Đặt ẩn phụ u = u(x) để tìm nguyên hàm phức tạp."
  },
  "18": {
    "title": "Phương pháp nguyên hàm từng phần",
    "stageId": 2,
    "category": "advanced",
    "desc": "Công thức ∫u dv = uv - ∫v du và thứ tự chọn u."
  },
  "19": {
    "title": "Khái niệm tích phân và công thức Newton - Leibniz",
    "stageId": 3,
    "category": "theory",
    "desc": "Tính chất tích phân và tính tích phân cơ bản."
  },
  "20": {
    "title": "Phương pháp đổi biến số và từng phần trong tính tích phân",
    "stageId": 3,
    "category": "application",
    "desc": "Kỹ thuật đổi cận và tính tích phân hàm ẩn."
  },
  "21": {
    "title": "Ứng dụng tích phân tính diện tích hình phẳng",
    "stageId": 3,
    "category": "application",
    "desc": "Diện tích giới hạn bởi các đường cong và trục tọa độ."
  },
  "22": {
    "title": "Ứng dụng tích phân tính thể tích khối tròn xoay",
    "stageId": 3,
    "category": "advanced",
    "desc": "Công thức V = π ∫[f(x)]² dx khi quay quanh trục Ox."
  },
  "23": {
    "title": "Khái niệm xác suất có điều kiện và công thức nhân",
    "stageId": 3,
    "category": "theory",
    "desc": "Công thức P(A|B) = P(AB)/P(B) trong bài toán thực tế."
  },
  "24": {
    "title": "Công thức xác suất toàn phần và công thức Bayes",
    "stageId": 3,
    "category": "advanced",
    "desc": "Tính xác suất biến cố và suy diễn xác suất hậu nghiệm (Bayes)."
  },
  "25": {
    "title": "Mẫu số liệu ghép nhóm và khoảng biến thiên, tứ phân vị",
    "stageId": 3,
    "category": "theory",
    "desc": "Xác định nhóm, tần số, khoảng biến thiên R và khoảng tứ phân vị ΔQ."
  },
  "26": {
    "title": "Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm",
    "stageId": 3,
    "category": "application",
    "desc": "Tính giá trị đại diện, số trung bình, phương sai s² và độ lệch chuẩn s."
  },
  "27": {
    "title": "Ôn tập: Nguyên hàm, Tích phân & Thống kê Xác suất",
    "stageId": 3,
    "category": "advanced",
    "desc": "Tổng hợp các bài toán kết hợp giải tích và thống kê ghép nhóm."
  },
  "28": {
    "title": "Luyện đề Tốt nghiệp THPT: Hàm số & Đạo hàm",
    "stageId": 4,
    "category": "exam",
    "desc": "10 câu trắc nghiệm chuẩn cấu trúc đề thi Quốc gia phân môn Giải tích."
  },
  "29": {
    "title": "Luyện đề Tốt nghiệp THPT: Hình học không gian Oxyz",
    "stageId": 4,
    "category": "exam",
    "desc": "10 câu trắc nghiệm chuẩn cấu trúc đề thi Quốc gia phân môn Hình học Oxyz."
  },
  "30": {
    "title": "Luyện đề Tốt nghiệp THPT: Tích phân & Xác suất Bayes",
    "stageId": 4,
    "category": "exam",
    "desc": "10 câu trắc nghiệm Tích phân ứng dụng và Xác suất hiện đại."
  },
  "31": {
    "title": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 1",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề thi thử tổng hợp số 1 bao quát 4 chuyên đề trọng tâm."
  },
  "32": {
    "title": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 2",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề thi thử tổng hợp số 2 rèn kỹ năng phân bổ thời gian và chống bẫy."
  },
  "33": {
    "title": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 3",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề thi thử tổng hợp số 3 nâng cao tư duy vận dụng thực tiễn."
  },
  "34": {
    "title": "Chiến thuật giải nhanh & Tối ưu điểm số 9+ môn Toán",
    "stageId": 4,
    "category": "exam",
    "desc": "Phương pháp loại trừ, bấm máy tính Casio và kiểm tra ngược."
  },
  "35": {
    "title": "Tổng kết Toán 12 & Bí quyết thủ khoa kỳ thi Tốt nghiệp 2026",
    "stageId": 4,
    "category": "exam",
    "desc": "Bản đồ tư duy toàn bộ kiến thức 12 dành cho Nguyễn Nhật Minh."
  }
};

export const QUESTION_BANK_MATH12 = [
  {
    "id": "M12_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính đơn điệu và các khoảng đồng biến, nghịch biến của hàm số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hàm số y = x³ - 3x² + 2. Khoảng đồng biến của hàm số là:",
    "options": [
      "(-∞; 2)",
      "(0; 2)",
      "(-∞; 0) và (2; +∞)",
      "(0; +∞)"
    ],
    "correctIndex": 2,
    "hint": "Tính đạo hàm y' rồi xét dấu: hàm số đồng biến ở những khoảng mà y' > 0.",
    "explanation": "Bước 1 (kiến thức): hàm số đồng biến trên khoảng K khi y' ≥ 0 trên K (dấu '=' chỉ xảy ra tại hữu hạn điểm). Tập xác định D = ℝ.\nBước 2: y' = 3x² - 6x = 3x(x - 2), có hai nghiệm x = 0 và x = 2. Hệ số của x² là 3 > 0 nên y' > 0 ở phía ngoài hai nghiệm: y' > 0 ⇔ x < 0 hoặc x > 2; y' < 0 ⇔ 0 < x < 2.\nBước 3 (kiểm tra bằng số): y'(-1) = 9 > 0, y'(1) = -3 < 0, y'(3) = 9 > 0. Vậy hàm số đồng biến trên (-∞; 0) và (2; +∞).\nVì sao các phương án khác sai: (0; 2) là khoảng NGHỊCH biến vì y' < 0; (0; +∞) và (-∞; 2) đều chứa một phần của (0; 2) nên hàm không đơn điệu trên đó (y(0) = 2 > y(1) = 0).\nMẹo: hàm bậc ba có a > 0 có dạng tăng - giảm - tăng; đồng biến ở hai phía ngoài hai nghiệm của y'."
  },
  {
    "id": "M12_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính đơn điệu và các khoảng đồng biến, nghịch biến của hàm số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tìm tất cả các khoảng đồng biến của hàm số y = (2x - 1)/(x + 1).",
    "options": [
      "(-∞; 1) và (1; +∞)",
      "(-1; +∞)",
      "(-∞; +∞)",
      "(-∞; -1) và (-1; +∞)"
    ],
    "correctIndex": 3,
    "hint": "Dùng công thức đạo hàm của hàm phân thức bậc nhất trên bậc nhất, chú ý tập xác định.",
    "explanation": "Bước 1 (kiến thức): với y = (ax + b)/(cx + d), y' = (ad - bc)/(cx + d)². Dấu của y' chỉ phụ thuộc dấu của ad - bc, và hàm chỉ đơn điệu trên từng khoảng của tập xác định D = ℝ \\ {-1}.\nBước 2: a = 2, b = -1, c = 1, d = 1 nên ad - bc = 2·1 - (-1)·1 = 3. Do đó y' = 3/(x + 1)² > 0 với mọi x ≠ -1.\nBước 3: Vậy hàm số đồng biến trên từng khoảng (-∞; -1) và (-1; +∞).\nVì sao các phương án khác sai: ℝ sai vì hàm không xác định tại x = -1 (đồ thị đứt đoạn, y(-2) = 5 > y(0) = -1 nên không thể đồng biến trên cả hai khoảng gộp lại); (-1; +∞) thiếu khoảng (-∞; -1) nên chưa đủ 'tất cả'; (-∞; 1) và (1; +∞) lấy nhầm điểm gián đoạn x = 1 thay vì x = -1 (nghiệm của x + 1 = 0).\nMẹo: ad - bc > 0 thì đồng biến trên từng khoảng xác định, ad - bc < 0 thì nghịch biến."
  },
  {
    "id": "M12_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính đơn điệu và các khoảng đồng biến, nghịch biến của hàm số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hàm số y = -x⁴ + 2x² - 3 nghịch biến trên các khoảng nào?",
    "options": [
      "(-1; 1)",
      "(0; +∞)",
      "(-∞; -1) và (0; 1)",
      "(-1; 0) và (1; +∞)"
    ],
    "correctIndex": 3,
    "hint": "Phân tích y' = -4x³ + 4x thành nhân tử rồi lập bảng xét dấu; nghịch biến khi y' < 0.",
    "explanation": "Bước 1 (kiến thức): hàm số nghịch biến trên K khi y' ≤ 0 trên K. Hàm trùng phương có y' là đa thức bậc ba nên xét dấu theo các nghiệm đơn.\nBước 2: y' = -4x³ + 4x = -4x(x² - 1) = -4x(x - 1)(x + 1), nghiệm x = -1, 0, 1. Dấu y' trên các khoảng: x < -1: y'(-2) = 24 > 0; -1 < x < 0: y'(-0,5) = -1,5 < 0; 0 < x < 1: y'(0,5) = 1,5 > 0; x > 1: y'(2) = -24 < 0.\nBước 3: y' < 0 trên (-1; 0) và (1; +∞), đó là các khoảng nghịch biến.\nVì sao các phương án khác sai: (-∞; -1) và (0; 1) là các khoảng ĐỒNG biến (y' > 0) - lỗi hay gặp khi đảo dấu do hệ số a = -1 < 0; (0; +∞) và (-1; 1) chứa cả khoảng có y' > 0 nên không đơn điệu.\nMẹo: hệ số a < 0 thì khoảng ngoài cùng bên phải nghịch biến; các khoảng sau đó đan xen tăng - giảm."
  },
  {
    "id": "M12_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính đơn điệu và các khoảng đồng biến, nghịch biến của hàm số",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cho hàm số có đạo hàm f'(x) = (x - 1)²(x + 3)(x - 4). Số khoảng đồng biến của hàm số là:",
    "options": [
      "2",
      "4",
      "3",
      "1"
    ],
    "correctIndex": 0,
    "hint": "(x - 1)² ≥ 0 không làm đổi dấu f'(x); chỉ cần xét dấu (x + 3)(x - 4).",
    "explanation": "Bước 1 (kiến thức): nghiệm bội chẵn của f'(x) không làm f' đổi dấu; chỉ các nghiệm bội lẻ mới làm đổi dấu. Hàm đồng biến ở các khoảng f' > 0.\nBước 2: f'(x) có nghiệm x = 1 (bội 2, không đổi dấu), x = -3 và x = 4 (bội 1, đổi dấu). Với x ≠ 1 ta có (x - 1)² > 0 nên dấu của f' trùng dấu của (x + 3)(x - 4): dương khi x < -3 hoặc x > 4, âm khi -3 < x < 4 (kể cả hai phía của x = 1).\nBước 3: Hàm số đồng biến trên (-∞; -3) và (4; +∞), tức có 2 khoảng đồng biến.\nVì sao nhiễu sai: đáp án 3 hoặc 4 thường do tưởng x = 1 làm đổi dấu và chia thêm khoảng; đáp án 1 do chỉ tính một khoảng. Thực tế trên (-3; 4) hàm nghịch biến liên tục, x = 1 chỉ là điểm dừng của đạo hàm.\nMẹo: bội chẵn - dấu không đổi; bội lẻ - dấu đổi."
  },
  {
    "id": "M12_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính đơn điệu và các khoảng đồng biến, nghịch biến của hàm số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm m để hàm số y = x³ - 3mx² + 3(m² - 1)x đồng biến trên ℝ.",
    "options": [
      "m ∈ ℝ",
      "m ≥ 1",
      "m ≤ -1",
      "Không có m thỏa mãn"
    ],
    "correctIndex": 3,
    "hint": "Tính y' = 3x² - 6mx + 3(m² - 1) rồi xét biệt thức Δ' của tam thức này.",
    "explanation": "Bước 1 (kiến thức): hàm bậc ba có a = 1 > 0 đồng biến trên ℝ ⇔ y' ≥ 0 với mọi x ⇔ Δ' ≤ 0 (tam thức y' = Ax² + 2B'x + C có A > 0).\nBước 2: y' = 3x² - 6mx + 3(m² - 1) = 3[x² - 2mx + m² - 1] = 3[(x - m)² - 1]. Δ' của x² - 2mx + m² - 1 là m² - (m² - 1) = 1 > 0 với mọi m.\nBước 3: Vì Δ' luôn dương nên y' = 0 luôn có hai nghiệm phân biệt x = m ± 1 và y' < 0 trên khoảng (m - 1; m + 1). Vậy với mọi m hàm số đều có khoảng nghịch biến, không tồn tại m thỏa mãn.\nVì sao nhiễu sai: m ≥ 1, m ≤ -1 hay m ∈ ℝ đều không làm cho Δ' ≤ 0 vì Δ' không phụ thuộc m; chúng là kết quả của việc nhầm điều kiện giữa Δ' và tham số.\nMẹo: khi Δ' ra hằng số dương thì kết luận ngay 'không tồn tại m'."
  },
  {
    "id": "M12_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính đơn điệu và các khoảng đồng biến, nghịch biến của hàm số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm tất cả giá trị thực của tham số m để hàm số y = (x + 2)/(x + m) nghịch biến trên khoảng (1; +∞).",
    "options": [
      "m > 2",
      "-1 ≤ m < 2",
      "m < 2",
      "-1 < m < 2"
    ],
    "correctIndex": 1,
    "hint": "Cần hai điều kiện: dấu của y' và điểm gián đoạn x = -m không nằm trong khoảng (1; +∞).",
    "explanation": "Bước 1 (kiến thức): hàm phân thức nghịch biến trên một khoảng khi y' < 0 trên khoảng đó và khoảng đó nằm trong tập xác định (không chứa nghiệm của mẫu).\nBước 2: y' = (1·m - 2·1)/(x + m)² = (m - 2)/(x + m)². Điều kiện y' < 0 ⇔ m < 2. Điều kiện tập xác định: x = -m không thuộc (1; +∞) ⇔ -m ≤ 1 ⇔ m ≥ -1.\nBước 3: Kết hợp: -1 ≤ m < 2. Thử m = -1: y = (x + 2)/(x - 1) có tiệm cận đứng x = 1, y' = -3/(x - 1)² < 0 trên (1; +∞) nên thỏa mãn (khoảng mở không chứa x = 1).\nVì sao nhiễu sai: -1 < m < 2 bỏ sót m = -1 do khoảng (1; +∞) là khoảng mở; m < 2 thiếu điều kiện xác định (m = -2 chẳng hạn cho -m = 2 ∈ (1; +∞), hàm bị gián đoạn trong khoảng); m > 2 làm y' > 0 nên đồng biến.\nMẹo: với khoảng mở (a; +∞) thì điểm gián đoạn được phép trùng đầu mút a."
  },
  {
    "id": "M12_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính đơn điệu và các khoảng đồng biến, nghịch biến của hàm số",
    "category": "application",
    "difficulty": "medium",
    "question": "Hàm số y = √(4 - x²) đồng biến trên khoảng nào?",
    "options": [
      "(-2; 2)",
      "(-2; 0)",
      "(-∞; 0)",
      "(0; 2)"
    ],
    "correctIndex": 1,
    "hint": "Tìm tập xác định trước (biểu thức dưới căn ≥ 0), rồi xét dấu y' trong tập xác định đó.",
    "explanation": "Bước 1 (kiến thức): với hàm căn, phải tìm tập xác định rồi mới xét đơn điệu; (√u)' = u'/(2√u).\nBước 2: Điều kiện 4 - x² ≥ 0 ⇔ -2 ≤ x ≤ 2, D = [-2; 2]. Với x ∈ (-2; 2): y' = -2x/(2√(4 - x²)) = -x/√(4 - x²). Mẫu luôn dương nên y' > 0 ⇔ -x > 0 ⇔ x < 0.\nBước 3: Kết hợp D: hàm đồng biến trên (-2; 0) và nghịch biến trên (0; 2). Kiểm tra: y(-2) = 0 < y(-1) = √3 < y(0) = 2 > y(1) = √3.\nVì sao nhiễu sai: (-∞; 0) sai vì ngoài tập xác định; (0; 2) là khoảng nghịch biến; (-2; 2) chứa cả hai phần nên không đơn điệu. Đồ thị là nửa đường tròn tâm O bán kính 2 nằm phía trên trục hoành - tăng rồi giảm, đỉnh tại (0; 2).\nMẹo: luôn thu hẹp kết quả về tập xác định."
  },
  {
    "id": "M12_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính đơn điệu và các khoảng đồng biến, nghịch biến của hàm số",
    "category": "application",
    "difficulty": "hard",
    "question": "Tìm khoảng nghịch biến của hàm số y = x + 4/x.",
    "options": [
      "(-∞; 0)",
      "(-2; 0) và (0; 2)",
      "(-2; 2)",
      "(-∞; -2) và (2; +∞)"
    ],
    "correctIndex": 1,
    "hint": "Hàm không xác định tại x = 0; tính y' = 1 - 4/x² rồi giải y' < 0 với x ≠ 0.",
    "explanation": "Bước 1 (kiến thức): tập xác định D = ℝ \\ {0}; hàm nghịch biến trên từng khoảng của D nơi y' < 0.\nBước 2: y' = 1 - 4/x² = (x² - 4)/x². Mẫu x² > 0 với x ≠ 0 nên y' < 0 ⇔ x² - 4 < 0 ⇔ -2 < x < 2, loại x = 0.\nBước 3: Vậy hàm nghịch biến trên (-2; 0) và (0; 2). Kiểm tra: y(-1) = -5, y(-0,5) = -8,5 (giảm khi x tăng từ -1 đến -0,5); y(1) = 5, y(2) = 4 (giảm).\nVì sao nhiễu sai: (-2; 2) không được gộp vì hàm gián đoạn tại x = 0 (y(-0,5) = -8,5 < y(0,5) = 8,5, hàm không giảm); (-∞; -2) và (2; +∞) là các khoảng ĐỒNG biến (y' > 0); (-∞; 0) chứa cả phần đồng biến (-∞; -2).\nMẹo: hàm x + a/x (a > 0) nghịch biến trong (-√a; 0) và (0; √a), đồng biến ngoài khoảng đó."
  },
  {
    "id": "M12_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính đơn điệu và các khoảng đồng biến, nghịch biến của hàm số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hàm số y = f(x) có đạo hàm f'(x) = -(x - 1)(x - 3). Hàm số g(x) = f(x² - 2) đồng biến trên khoảng nào sau đây?",
    "options": [
      "x ∈ (√5; +∞)",
      "x ∈ (1; √5)",
      "x ∈ (√3; √5)",
      "x ∈ (-√5; -1)"
    ],
    "correctIndex": 2,
    "hint": "g'(x) = 2x·f'(x² - 2). Xét dấu từng thừa số theo x > 0 và x < 0.",
    "explanation": "Bước 1 (kiến thức): đạo hàm hàm hợp g'(x) = (x² - 2)'·f'(x² - 2) = 2x·f'(x² - 2). Với f'(u) = -(u - 1)(u - 3): f'(u) > 0 ⇔ 1 < u < 3 và f'(u) < 0 ⇔ u < 1 hoặc u > 3.\nBước 2: Thay u = x² - 2: f'(x² - 2) > 0 ⇔ 1 < x² - 2 < 3 ⇔ 3 < x² < 5 ⇔ √3 < |x| < √5. Lập bảng dấu g' = 2x·f'(x² - 2): g' > 0 trong các trường hợp (x > 0 và f' > 0) hoặc (x < 0 và f' < 0). Trường hợp 1: √3 < x < √5. Trường hợp 2: x < 0 và (|x| < √3 hoặc |x| > √5) tức -√3 < x < 0 hoặc x < -√5.\nBước 3: Vậy g đồng biến trên (√3; √5) (cùng (-√3; 0) và (-∞; -√5)). Đáp án (√3; √5) thuộc các khoảng này.\nVì sao nhiễu sai: (-√5; -1) chứa (-√5; -√3) nơi g' < 0; (√5; +∞) có f' < 0 và x > 0 nên g' < 0; (1; √5) chứa (1; √3) nơi g' < 0.\nMẹo: hàm hợp g(x) = f(u(x)) - xét dấu u' và f'(u) riêng rồi nhân dấu."
  },
  {
    "id": "M12_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính đơn điệu và các khoảng đồng biến, nghịch biến của hàm số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Có bao nhiêu giá trị nguyên của m thuộc [-5; 5] để hàm số y = x³ - 3x² + mx - 1 đồng biến trên ℝ?",
    "options": [
      "4",
      "6",
      "3",
      "5"
    ],
    "correctIndex": 2,
    "hint": "Cần y' = 3x² - 6x + m ≥ 0 với mọi x: dùng điều kiện về biệt thức Δ'.",
    "explanation": "Bước 1 (kiến thức): hàm bậc ba có a = 1 > 0 đồng biến trên ℝ ⇔ y' ≥ 0 ∀x ⇔ Δ' ≤ 0 (dấu bằng của y' chỉ tại một điểm nên vẫn thỏa mãn).\nBước 2: y' = 3x² - 6x + m, Δ' = (-3)² - 3m = 9 - 3m ≤ 0 ⇔ m ≥ 3.\nBước 3: m nguyên thuộc [-5; 5] và m ≥ 3 nên m ∈ {3; 4; 5}: có 3 giá trị. Kiểm tra m = 3: y' = 3(x - 1)² ≥ 0, chỉ bằng 0 tại x = 1 nên hàm vẫn đồng biến trên ℝ.\nVì sao nhiễu sai: nếu loại m = 3 vì cho rằng Δ' phải < 0 thì chỉ còn m ∈ {4; 5} (2 giá trị, kết quả sai); các kết quả 4, 5, 6 không khớp vì với m ≥ 3 trong đoạn [-5; 5] chỉ có đúng ba số nguyên 3, 4, 5.\nMẹo: đồng biến trên ℝ cho phép Δ' = 0 (y' = 0 tại một điểm); chỉ khi hàm hằng trên một khoảng mới bị loại."
  },
  {
    "id": "M12_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cực trị của hàm số và điểm uốn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điểm cực tiểu của hàm số y = x³ - 3x + 2 là:",
    "options": [
      "y = 4",
      "y = 0",
      "x = -1",
      "x = 1"
    ],
    "correctIndex": 3,
    "hint": "Giải y' = 0 rồi xét dấu y' (hoặc dấu y'') để biết điểm nào là cực tiểu.",
    "explanation": "Bước 1 (kiến thức): điểm cực tiểu x₀ là điểm mà y' đổi dấu từ âm sang dương; dùng y'' thì y'(x₀) = 0 và y''(x₀) > 0.\nBước 2: y' = 3x² - 3 = 0 ⇔ x = ±1; y'' = 6x. Tại x = 1: y''(1) = 6 > 0 nên x = 1 là điểm cực tiểu, với giá trị cực tiểu y(1) = 1 - 3 + 2 = 0. Tại x = -1: y''(-1) = -6 < 0, là điểm cực đại, giá trị cực đại y(-1) = -1 + 3 + 2 = 4.\nBước 3: Vậy điểm cực tiểu là x = 1.\nVì sao nhiễu sai: x = -1 là điểm cực ĐẠI; y = 0 là GIÁ TRỊ cực tiểu (không phải điểm cực tiểu); y = 4 là giá trị cực đại.\nMẹo: 'điểm cực trị' là hoành độ x₀; 'giá trị cực trị' là tung độ y(x₀); 'điểm cực trị của đồ thị' là cặp (x₀; y₀)."
  },
  {
    "id": "M12_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cực trị của hàm số và điểm uốn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giá trị cực đại của hàm số y = -x³ + 3x² - 1 là:",
    "options": [
      "x = 2",
      "x = 0",
      "y = -1",
      "y = 3"
    ],
    "correctIndex": 3,
    "hint": "Tìm nghiệm của y' = 0, xác định điểm cực đại rồi tính giá trị y tại điểm đó.",
    "explanation": "Bước 1 (kiến thức): giá trị cực đại là tung độ y(x₀) tại điểm cực đại x₀, nơi y' đổi dấu từ dương sang âm (hay y''(x₀) < 0).\nBước 2: y' = -3x² + 6x = -3x(x - 2) = 0 ⇔ x = 0 hoặc x = 2; y'' = -6x + 6. Tại x = 2: y''(2) = -6 < 0 nên x = 2 là điểm cực đại; tại x = 0: y''(0) = 6 > 0 nên x = 0 là điểm cực tiểu.\nBước 3: y(2) = -8 + 12 - 1 = 3. Vậy giá trị cực đại là y = 3.\nVì sao nhiễu sai: x = 2 là ĐIỂM cực đại (hoành độ), không phải giá trị cực đại; x = 0 là điểm cực tiểu; y = -1 = y(0) là giá trị cực tiểu.\nMẹo: hệ số a < 0 của bậc ba thì cực tiểu nằm bên trái, cực đại nằm bên phải."
  },
  {
    "id": "M12_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cực trị của hàm số và điểm uốn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồ thị hàm số y = x⁴ - 2x² + 3 có bao nhiêu điểm cực trị?",
    "options": [
      "1",
      "0",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Hàm trùng phương: xét tích hệ số a·b hoặc giải y' = 4x³ - 4x = 0.",
    "explanation": "Bước 1 (kiến thức): hàm trùng phương y = ax⁴ + bx² + c (a ≠ 0) có 3 điểm cực trị khi a·b < 0, có 1 điểm cực trị khi a·b ≥ 0.\nBước 2: a = 1, b = -2 nên a·b = -2 < 0. Kiểm tra trực tiếp: y' = 4x³ - 4x = 4x(x - 1)(x + 1) có 3 nghiệm đơn x = -1, 0, 1 nên y' đổi dấu ở cả ba điểm.\nBước 3: Đồ thị có 3 điểm cực trị: hai cực tiểu A(±1; 2) và một cực đại B(0; 3).\nVì sao nhiễu sai: đáp án 1 là trường hợp a·b ≥ 0 (ví dụ y = x⁴ + 2x² + 3); đáp án 2 thường do nhầm với hàm bậc ba có hai cực trị; đáp án 0 sai vì hàm bậc chẵn luôn có ít nhất một cực trị.\nMẹo: hàm bậc bốn trùng phương có số cực trị lẻ (1 hoặc 3)."
  },
  {
    "id": "M12_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cực trị của hàm số và điểm uốn",
    "category": "theory",
    "difficulty": "medium",
    "question": "Độ dài đoạn thẳng nối hai điểm cực trị của đồ thị hàm số y = x³ - 3x + 1 là:",
    "options": [
      "2√5",
      "5",
      "2√2",
      "4"
    ],
    "correctIndex": 0,
    "hint": "Tìm hoành độ hai điểm cực trị, tính tung độ tương ứng rồi dùng công thức khoảng cách giữa hai điểm.",
    "explanation": "Bước 1 (kiến thức): hai điểm cực trị là A(x₁; y(x₁)), B(x₂; y(x₂)) với x₁, x₂ là nghiệm của y' = 0; độ dài AB = √[(x₂ - x₁)² + (y₂ - y₁)²].\nBước 2: y' = 3x² - 3 = 0 ⇔ x = ±1. y(-1) = -1 + 3 + 1 = 3, y(1) = 1 - 3 + 1 = -1. Vậy A(-1; 3), B(1; -1).\nBước 3: AB = √[(1 + 1)² + (-1 - 3)²] = √(4 + 16) = √20 = 2√5.\nVì sao nhiễu sai: 2√2 = √8 là kết quả khi chỉ tính (Δx)² + (Δy)² với Δy = 2 (nhầm tung độ); 4 và 5 là khi chỉ lấy hiệu tung độ hoặc cộng hai hiệu mà không lấy căn.\nMẹo: tính tổng bình phương hai hiệu rồi mới khai căn: 4 + 16 = 20."
  },
  {
    "id": "M12_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cực trị của hàm số và điểm uốn",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm m để hàm số y = x³ - 3mx² + 3x có 2 điểm cực trị phân biệt.",
    "options": [
      "|m| < 1",
      "m < -1",
      "m > 1",
      "|m| > 1"
    ],
    "correctIndex": 3,
    "hint": "Hàm bậc ba có 2 cực trị khi y' = 0 có hai nghiệm phân biệt: xét Δ' > 0.",
    "explanation": "Bước 1 (kiến thức): hàm bậc ba có hai điểm cực trị ⇔ y' = 0 có hai nghiệm phân biệt ⇔ Δ' > 0 (hệ số của x² trong y' khác 0).\nBước 2: y' = 3x² - 6mx + 3, Δ' = (-3m)² - 3·3 = 9m² - 9 = 9(m² - 1).\nBước 3: Δ' > 0 ⇔ m² > 1 ⇔ m < -1 hoặc m > 1, tức |m| > 1. Thử m = 2: y' = 3x² - 12x + 3 có hai nghiệm x = 2 ± √3, đúng hai cực trị.\nVì sao nhiễu sai: |m| < 1 làm Δ' < 0 (hàm đơn điệu, không có cực trị); m < -1 hoặc m > 1 một mình đều thiếu một nửa tập nghiệm, vì m² > 1 gồm cả hai khả năng.\nMẹo: bất phương trình m² > 1 luôn cho hai nhánh, đừng quên nhánh còn lại."
  },
  {
    "id": "M12_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cực trị của hàm số và điểm uốn",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương trình đường thẳng đi qua hai điểm cực trị của đồ thị hàm số y = x³ - 3x² - 9x + 1 là:",
    "options": [
      "y = -6x + 1",
      "y = -8x + 2",
      "y = 8x + 2",
      "y = -8x - 2"
    ],
    "correctIndex": 3,
    "hint": "Chia y cho y' (hoặc tìm hai điểm cực trị rồi viết phương trình đường thẳng qua hai điểm).",
    "explanation": "Bước 1 (kiến thức): với hàm bậc ba, nếu y = q(x)·y' + r(x) thì tại hai điểm cực trị (y' = 0) ta có y = r(x), nên đường thẳng cần tìm là y = r(x).\nBước 2: y' = 3x² - 6x - 9 = 3(x + 1)(x - 3), cực trị tại x = -1 và x = 3. y = (x/3 - 1/3)·y' + (-8x - 2). Kiểm tra trực tiếp: y(-1) = -1 - 3 + 9 + 1 = 6 và y(3) = 27 - 27 - 27 + 1 = -26, tức hai điểm A(-1; 6), B(3; -26).\nBước 3: Hệ số góc k = (-26 - 6)/(3 + 1) = -8, đường thẳng qua A: y - 6 = -8(x + 1) ⇔ y = -8x - 2.\nVì sao nhiễu sai: y = -8x + 2 không đi qua A (-8·(-1) + 2 = 10 ≠ 6); y = 8x + 2 sai hệ số góc (đồ thị đi xuống từ A sang B nên k < 0); y = -6x + 1 không qua B (-18 + 1 = -17 ≠ -26).\nMẹo: thay tọa độ hai điểm cực trị vào phương trình để kiểm tra nhanh."
  },
  {
    "id": "M12_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cực trị của hàm số và điểm uốn",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm uốn của đồ thị hàm số y = x³ - 3x² + 2 có tọa độ là:",
    "options": [
      "I(1; 0)",
      "I(2; -2)",
      "I(-1; -2)",
      "I(0; 2)"
    ],
    "correctIndex": 0,
    "hint": "Điểm uốn có hoành độ là nghiệm của y'' = 0; sau đó thay vào hàm số để tìm tung độ.",
    "explanation": "Bước 1 (kiến thức): điểm uốn của đồ thị là điểm tại đó y'' đổi dấu; với hàm bậc ba, hoành độ điểm uốn là nghiệm duy nhất của y'' = 0 (và là trung điểm của hai điểm cực trị).\nBước 2: y' = 3x² - 6x, y'' = 6x - 6 = 0 ⇔ x = 1. Tung độ: y(1) = 1 - 3 + 2 = 0.\nBước 3: Điểm uốn I(1; 0). Kiểm tra: hai cực trị của hàm là A(0; 2) và B(2; -2), trung điểm của AB là (1; 0) trùng với I.\nVì sao nhiễu sai: I(0; 2) và I(2; -2) chính là hai điểm cực trị (nghiệm của y' = 0), không phải điểm uốn; I(-1; -2) có y(-1) = -1 - 3 + 2 = -2 nhưng x = -1 không là nghiệm của y'' = 0.\nMẹo: điểm uốn dùng y'', điểm cực trị dùng y'; đừng lẫn hai khái niệm."
  },
  {
    "id": "M12_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cực trị của hàm số và điểm uốn",
    "category": "application",
    "difficulty": "hard",
    "question": "Tìm m để đồ thị hàm số y = x⁴ - 2mx² + 2m có 3 điểm cực trị tạo thành tam giác vuông.",
    "options": [
      "m = 2",
      "m = 1",
      "m = 1/2",
      "m = √2"
    ],
    "correctIndex": 1,
    "hint": "Hàm trùng phương có 3 cực trị khi a·b < 0; tam giác cực trị luôn cân tại đỉnh trên trục Oy, nên vuông khi vuông cân tại đỉnh đó (dùng tích vô hướng hoặc công thức b³ + 8a = 0).",
    "explanation": "Bước 1 (kiến thức): hàm y = ax⁴ + bx² + c có 3 cực trị khi a·b < 0. Ba điểm cực trị là A(0; c) và B, C đối xứng nhau qua Oy nên tam giác ABC luôn cân tại A; nó vuông ⇔ vuông cân tại A ⇔ b³ + 8a = 0.\nBước 2: a = 1, b = -2m. Điều kiện có 3 cực trị: -2m < 0 ⇔ m > 0. Điều kiện vuông: (-2m)³ + 8 = 0 ⇔ m³ = 1 ⇔ m = 1 (thỏa m > 0).\nBước 3: Kiểm tra bằng tọa độ với m = 1: A(0; 2), B(1; 1), C(-1; 1). Vectơ AB = (1; -1), AC = (-1; -1), AB·AC = -1 + 1 = 0 nên góc A = 90°. Vậy m = 1.\nVì sao nhiễu sai: m = 2 cho A(0; 4), B(√2; 0), C(-√2; 0): AB·AC = (√2)(-√2) + (-4)(-4) = -2 + 16 = 14 ≠ 0; m = 1/2 và m = √2 cũng không làm tích vô hướng bằng 0.\nMẹo: tam giác cực trị của hàm trùng phương luôn cân, nên 'vuông' tương đương 'vuông cân'."
  },
  {
    "id": "M12_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cực trị của hàm số và điểm uốn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Số điểm cực trị của hàm số y = |x³ - 3x| là:",
    "options": [
      "2",
      "4",
      "5",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Số cực trị của y = |f(x)| bằng số cực trị của f(x) cộng số nghiệm đơn (bội lẻ) của f(x) = 0.",
    "explanation": "Bước 1 (kiến thức): đồ thị y = |f(x)| giữ phần trên Ox và lật phần dưới Ox lên trên, nên tại mỗi giao điểm 'cắt' trục Ox xuất hiện thêm một điểm nhọn là cực tiểu. Số cực trị của |f| = số cực trị của f + số nghiệm bội lẻ của f(x) = 0.\nBước 2: f(x) = x³ - 3x có f' = 3x² - 3 = 0 ⇔ x = ±1, tức 2 cực trị (f(-1) = 2, f(1) = -2). Phương trình f(x) = x(x - √3)(x + √3) = 0 có 3 nghiệm đơn x = 0, ±√3.\nBước 3: Tổng số cực trị của y = |x³ - 3x| là 2 + 3 = 5 (cực đại tại x = ±1 với giá trị 2; cực tiểu tại x = 0, ±√3 với giá trị 0).\nVì sao nhiễu sai: 2 là số cực trị của f (chưa tính các điểm nhọn); 3 chỉ tính các giao điểm với Ox; 4 do bỏ sót một điểm. Chú ý cực trị của f(x) tại x = -1 vẫn là cực trị của |f| vì f(-1) = 2 > 0.\nMẹo: vẽ nhanh đồ thị f rồi lật phần âm lên để đếm."
  },
  {
    "id": "M12_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cực trị của hàm số và điểm uốn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hàm số f(x) có f'(x) = x²(x - 1)³(x + 2). Hàm số f(x) có bao nhiêu điểm cực đại?",
    "options": [
      "2",
      "3",
      "0",
      "1"
    ],
    "correctIndex": 3,
    "hint": "x = 0 là nghiệm bội chẵn nên không đổi dấu; xét đổi dấu của f' tại x = -2 và x = 1.",
    "explanation": "Bước 1 (kiến thức): điểm cực đại là điểm mà f' đổi dấu từ dương sang âm; nghiệm bội chẵn của f' không làm f' đổi dấu nên không phải cực trị.\nBước 2: f' = 0 ⇔ x = 0 (bội 2), x = 1 (bội 3), x = -2 (bội 1). Dấu f': x < -2: x² > 0, (x - 1)³ < 0, (x + 2) < 0 nên f' > 0; -2 < x < 1 (x ≠ 0): x² > 0, (x - 1)³ < 0, (x + 2) > 0 nên f' < 0; x > 1: tất cả dương nên f' > 0.\nBước 3: Qua x = -2, f' đổi dấu + → -: điểm cực đại. Qua x = 1, f' đổi dấu - → +: điểm cực tiểu. Tại x = 0 không đổi dấu. Vậy chỉ có 1 điểm cực đại.\nVì sao nhiễu sai: đáp án 2 hoặc 3 do coi x = 0 (bội chẵn) hoặc x = 1 cũng là cực đại; đáp án 0 sai vì dấu f' đổi từ dương sang âm tại x = -2.\nMẹo: lập bảng dấu từ phải sang trái, mỗi nghiệm bội lẻ đảo dấu một lần."
  },
  {
    "id": "M12_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giá trị lớn nhất của hàm số y = x³ - 3x + 5 trên đoạn [0; 2] là:",
    "options": [
      "5",
      "3",
      "9",
      "7"
    ],
    "correctIndex": 3,
    "hint": "Tìm các nghiệm của y' thuộc đoạn [0; 2], rồi so sánh giá trị hàm tại các nghiệm đó và hai đầu mút.",
    "explanation": "Bước 1 (kiến thức): với hàm liên tục trên [a; b], GTLN và GTNN đạt tại điểm tới hạn thuộc (a; b) hoặc tại hai đầu mút a, b. Ta tính y tại các điểm đó rồi so sánh.\nBước 2: y' = 3x² - 3 = 0 ⇔ x = ±1; chỉ x = 1 thuộc [0; 2] (loại x = -1). Tính y(0) = 5, y(1) = 1 - 3 + 5 = 3, y(2) = 8 - 6 + 5 = 7.\nBước 3: So sánh 5, 3, 7: GTLN = 7 (tại x = 2), GTNN = 3 (tại x = 1).\nVì sao nhiễu sai: 3 là GTNN; 5 là giá trị tại x = 0 và không phải lớn nhất; 9 không phải giá trị của hàm tại điểm nào của đoạn (thường do tính nhầm 2³ - 3·2 + 5); lưu ý x = -1 không thuộc đoạn nên không được tính y(-1).\nMẹo: luôn loại các nghiệm nằm ngoài đoạn trước khi tính giá trị."
  },
  {
    "id": "M12_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giá trị nhỏ nhất của hàm số y = (x - 1)/(x + 1) trên đoạn [0; 3] là:",
    "options": [
      "-1",
      "0",
      "1/2",
      "-1/2"
    ],
    "correctIndex": 0,
    "hint": "Xét dấu y' để biết hàm đồng biến hay nghịch biến trên đoạn, từ đó chọn đầu mút thích hợp.",
    "explanation": "Bước 1 (kiến thức): hàm phân thức bậc nhất trên bậc nhất đơn điệu trên mỗi khoảng xác định, nên GTLN, GTNN trên đoạn nằm ở hai đầu mút. Hàm xác định trên [0; 3] vì x = -1 không thuộc đoạn.\nBước 2: y' = (1·1 - (-1)·1)/(x + 1)² = 2/(x + 1)² > 0 nên hàm đồng biến trên [0; 3].\nBước 3: GTNN = y(0) = (0 - 1)/(0 + 1) = -1; GTLN = y(3) = 2/4 = 1/2.\nVì sao nhiễu sai: 1/2 là GTLN (tại x = 3); 0 là y(1), giá trị ở giữa; -1/2 không là giá trị nào tại đầu mút (có thể do tính y(0) = -1/2 sai).\nMẹo: đồng biến thì min ở đầu mút trái, max ở đầu mút phải; nghịch biến thì ngược lại."
  },
  {
    "id": "M12_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giá trị nhỏ nhất của hàm số y = x + 4/x trên khoảng (0; +∞) là:",
    "options": [
      "5",
      "4",
      "8",
      "2"
    ],
    "correctIndex": 1,
    "hint": "Hai số x và 4/x đều dương với x > 0: nghĩ tới bất đẳng thức Cô-si.",
    "explanation": "Bước 1 (kiến thức): bất đẳng thức Cô-si (AM-GM): với a, b > 0 thì a + b ≥ 2√(ab), dấu '=' xảy ra khi a = b.\nBước 2: Với x > 0: x + 4/x ≥ 2√(x·4/x) = 2√4 = 4. Dấu '=' khi x = 4/x ⇔ x² = 4 ⇔ x = 2 ∈ (0; +∞), nên giá trị 4 đạt được. Kiểm tra bằng đạo hàm: y' = 1 - 4/x² = 0 ⇔ x = 2, y' < 0 trên (0; 2) và y' > 0 trên (2; +∞), y(2) = 4.\nBước 3: GTNN của hàm trên (0; +∞) là 4.\nVì sao nhiễu sai: 2 là kết quả khi quên nhân hệ số 4 (lấy √(x·1/x)); 5 = y(1) = 1 + 4 là giá trị tại một điểm bất kỳ; 8 là kết quả khi nhầm 2·4 = 8 (quên lấy căn bậc hai của 4).\nMẹo: x + a/x (a > 0, x > 0) có GTNN 2√a tại x = √a."
  },
  {
    "id": "M12_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "category": "theory",
    "difficulty": "medium",
    "question": "Giá trị lớn nhất của hàm số y = √(x - 1) + √(5 - x) là:",
    "options": [
      "4",
      "2",
      "2√2",
      "√10"
    ],
    "correctIndex": 2,
    "hint": "Tìm tập xác định rồi bình phương hai vế hoặc dùng bất đẳng thức Bunhiacopxki.",
    "explanation": "Bước 1 (kiến thức): Bunhiacopxki: (ac + bd)² ≤ (a² + b²)(c² + d²), dấu '=' khi a/c = b/d. Tập xác định: x - 1 ≥ 0 và 5 - x ≥ 0 ⇔ D = [1; 5].\nBước 2: y = 1·√(x - 1) + 1·√(5 - x) nên y² ≤ (1² + 1²)[(x - 1) + (5 - x)] = 2·4 = 8, suy ra y ≤ √8 = 2√2. Dấu '=' khi √(x - 1) = √(5 - x) ⇔ x = 3 ∈ D. Kiểm tra: y(3) = √2 + √2 = 2√2 ≈ 2,83.\nBước 3: GTLN = 2√2.\nVì sao nhiễu sai: 2 chính là GTNN (y(1) = y(5) = 2, tại đầu mút); 4 = y(1) + y(5) hoặc cộng nhầm hai căn; √10 = √(2·5) không đạt được vì y² ≤ 8 < 10.\nMẹo: tổng hai căn có tổng các biểu thức dưới căn không đổi thì max khi hai căn bằng nhau, min ở đầu mút."
  },
  {
    "id": "M12_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm m để giá trị lớn nhất của hàm số y = x³ - 3x + m trên đoạn [0; 2] bằng 10.",
    "options": [
      "m = 8",
      "m = 7",
      "m = 3",
      "m = 5"
    ],
    "correctIndex": 0,
    "hint": "Tìm GTLN của hàm theo m bằng cách so sánh giá trị tại x = 0, điểm tới hạn trong đoạn và x = 2.",
    "explanation": "Bước 1 (kiến thức): tham số m chỉ làm tịnh tiến đồ thị theo trục tung nên không đổi điểm đạt max; ta tìm điểm đạt max rồi cho giá trị bằng 10.\nBước 2: y' = 3x² - 3 = 0 ⇔ x = 1 ∈ [0; 2] (loại x = -1). Tính y(0) = m, y(1) = 1 - 3 + m = m - 2, y(2) = 8 - 6 + m = m + 2. So sánh: m + 2 > m > m - 2 nên max = y(2) = m + 2.\nBước 3: m + 2 = 10 ⇔ m = 8. Kiểm tra: với m = 8, giá trị tại 0, 1, 2 lần lượt là 8, 6, 10, max = 10.\nVì sao nhiễu sai: Với m = 7, 5, 3 thì y(2) = m + 2 lần lượt bằng 9, 7, 5 đều khác 10 nên GTLN không thể bằng 10. Nếu nhầm max tại x = 0 hoặc x = 1 sẽ cho m = 10 hoặc m = 12, cũng sai.\nMẹo: so sánh các giá trị theo m trước (hiệu không phụ thuộc m)."
  },
  {
    "id": "M12_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "category": "application",
    "difficulty": "medium",
    "question": "Người ta dùng 40 m lưới để rào một khu đất hình chữ nhật, trong đó một cạnh tận dụng bờ tường sẵn có (không cần rào cạnh này). Diện tích lớn nhất của khu đất có thể rào được là:",
    "options": [
      "400 m²",
      "200 m²",
      "100 m²",
      "150 m²"
    ],
    "correctIndex": 1,
    "hint": "Gọi x là độ dài mỗi cạnh vuông góc với tường; cạnh song song với tường là 40 - 2x. Lập hàm diện tích S(x).",
    "explanation": "Bước 1 (kiến thức): lập hàm một biến theo dữ kiện chu vi rồi tìm GTLN. Gọi x (m) là độ dài mỗi cạnh vuông góc với tường (0 < x < 20); lưới chỉ rào hai cạnh x và một cạnh song song nên cạnh song song dài 40 - 2x.\nBước 2: S(x) = x(40 - 2x) = -2x² + 40x. S'(x) = -4x + 40 = 0 ⇔ x = 10, và S' đổi dấu từ + sang - nên đó là điểm cực đại duy nhất trên (0; 20).\nBước 3: S_max = S(10) = 10·(40 - 20) = 200 m² (khu đất 10 m × 20 m).\nVì sao nhiễu sai: 100 m² là diện tích hình vuông 10 × 10 (quên cạnh song song dài 20 m); 400 m² là 20 × 20 không dùng hết điều kiện chiều dài lưới (cần 60 m); 150 m² là S(5) hoặc S(15) = 150, không phải cực đại.\nMẹo: khi tựa vào tường, cạnh song song với tường dài gấp đôi cạnh vuông góc."
  },
  {
    "id": "M12_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "category": "application",
    "difficulty": "medium",
    "question": "Giá trị nhỏ nhất của hàm số y = sin⁴x + cos⁴x là:",
    "options": [
      "1/4",
      "1",
      "1/2",
      "3/4"
    ],
    "correctIndex": 2,
    "hint": "Dùng hằng đẳng thức a² + b² = (a + b)² - 2ab với a = sin²x, b = cos²x để đưa về sin²(2x).",
    "explanation": "Bước 1 (kiến thức): sin²x + cos²x = 1 và sin 2x = 2 sin x cos x. Biến đổi: sin⁴x + cos⁴x = (sin²x + cos²x)² - 2sin²x·cos²x.\nBước 2: = 1 - 2(sin x cos x)² = 1 - (1/2)(2 sin x cos x)² = 1 - (1/2)sin²2x. Vì 0 ≤ sin²2x ≤ 1 nên 1/2 ≤ y ≤ 1.\nBước 3: GTNN = 1/2, đạt khi sin²2x = 1, chẳng hạn x = π/4 (sin⁴ = cos⁴ = 1/4, tổng 1/2). GTLN = 1 khi sin 2x = 0.\nVì sao nhiễu sai: 1 là GTLN (x = 0); 1/4 là giá trị của mỗi số hạng tại π/4, chưa cộng; 3/4 ứng với sin²2x = 1/2 (x = π/8), không phải cực trị.\nMẹo: a⁴ + b⁴ khi a² + b² = 1 thì nhỏ nhất khi a² = b² = 1/2."
  },
  {
    "id": "M12_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "category": "application",
    "difficulty": "hard",
    "question": "Tìm giá trị nhỏ nhất của hàm số y = x⁴ - 4x² + 5 trên đoạn [-1; 2].",
    "options": [
      "5",
      "1",
      "2",
      "0"
    ],
    "correctIndex": 1,
    "hint": "Đặt t = x² và tìm miền của t khi x ∈ [-1; 2] (chú ý x có thể âm).",
    "explanation": "Bước 1 (kiến thức): đặt t = x² thì hàm trở thành bậc hai theo t, nhưng phải xác định đúng miền của t. Với x ∈ [-1; 2]: x² nhỏ nhất bằng 0 (tại x = 0) và lớn nhất bằng 4 (tại x = 2, vì (-1)² = 1 < 4), nên t ∈ [0; 4].\nBước 2: g(t) = t² - 4t + 5 = (t - 2)² + 1 ≥ 1 với mọi t, dấu '=' tại t = 2 ∈ [0; 4].\nBước 3: t = 2 ⇔ x² = 2 ⇔ x = √2 ∈ [-1; 2] (x = -√2 không thuộc đoạn nhưng chỉ cần một giá trị x). Vậy GTNN = 1. Kiểm tra bằng đạo hàm: y' = 4x³ - 8x = 4x(x² - 2) có nghiệm 0, √2 trong đoạn; y(-1) = 2, y(0) = 5, y(√2) = 1, y(2) = 5.\nVì sao nhiễu sai: 5 là giá trị tại x = 0 và x = 2 (là GTLN); 2 là y(-1); 0 chỉ có nếu t² - 4t + 5 = 0 có nghiệm, nhưng Δ = 16 - 20 < 0.\nMẹo: hàm trùng phương dạng (x² - 2)² + 1 nhìn thấy ngay min = 1."
  },
  {
    "id": "M12_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm giá trị lớn nhất M của hàm số y = (2x + 1)/(x - 2) trên đoạn [3; 5].",
    "options": [
      "M = 11/3",
      "M = 5",
      "M = 3",
      "M = 7"
    ],
    "correctIndex": 3,
    "hint": "Hàm đơn điệu trên đoạn: xét dấu y' để biết đầu mút nào cho giá trị lớn nhất.",
    "explanation": "Bước 1 (kiến thức): hàm phân thức bậc nhất/bậc nhất đơn điệu trên mỗi khoảng xác định; đoạn [3; 5] không chứa x = 2 nên hàm liên tục trên đó.\nBước 2: y' = (2·(-2) - 1·1)/(x - 2)² = -5/(x - 2)² < 0, nên hàm nghịch biến trên [3; 5]. Do đó GTLN đạt ở đầu mút trái.\nBước 3: M = y(3) = (2·3 + 1)/(3 - 2) = 7; GTNN = y(5) = 11/3.\nVì sao nhiễu sai: 11/3 là GTNN (tại x = 5) - lỗi nhầm chiều biến thiên; 5 và 3 không là giá trị của hàm tại bất kỳ đầu mút nào (y(4) = 9/2 ≈ 4,5 nằm giữa).\nMẹo: ad - bc < 0 thì nghịch biến: max ở đầu mút trái, min ở đầu mút phải."
  },
  {
    "id": "M12_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tổng giá trị lớn nhất và giá trị nhỏ nhất của hàm số y = x + 1/x trên đoạn [1/2; 2] là:",
    "options": [
      "5",
      "7/2",
      "4",
      "9/2"
    ],
    "correctIndex": 3,
    "hint": "Giải y' = 0 trong đoạn, tính y tại điểm đó và tại hai đầu mút rồi lấy giá trị lớn nhất cộng nhỏ nhất.",
    "explanation": "Bước 1 (kiến thức): với hàm liên tục trên [a; b], so sánh giá trị tại điểm tới hạn trong đoạn và hai đầu mút. Hàm x + 1/x liên tục trên [1/2; 2] vì x = 0 không thuộc đoạn.\nBước 2: y' = 1 - 1/x² = 0 ⇔ x = ±1, chỉ x = 1 thuộc đoạn. Tính y(1/2) = 1/2 + 2 = 5/2; y(1) = 1 + 1 = 2; y(2) = 2 + 1/2 = 5/2.\nBước 3: M = 5/2, m = 2, tổng M + m = 5/2 + 2 = 9/2.\nVì sao nhiễu sai: 5 = 5/2 + 5/2 (cộng hai lần giá trị lớn nhất); 4 = 2 + 2 (cộng hai lần giá trị nhỏ nhất); 7/2 là kết quả khi nhầm M = 3/2 hoặc tính y(2) sai.\nMẹo: x + 1/x đối xứng qua x = 1 theo phép x ↔ 1/x nên y(1/2) = y(2); giá trị nhỏ nhất là 2 (Cô-si)."
  },
  {
    "id": "M12_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Đường tiệm cận đứng, tiệm cận ngang và tiệm cận xiên",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiệm cận ngang của đồ thị hàm số y = (2x - 1)/(x + 3) là đường thẳng:",
    "options": [
      "y = 2",
      "y = -3",
      "x = -3",
      "y = -1/3"
    ],
    "correctIndex": 0,
    "hint": "Tính giới hạn của hàm số khi x → ±∞ (chia cả tử và mẫu cho x).",
    "explanation": "Bước 1 (kiến thức): đường thẳng y = y₀ là tiệm cận ngang của đồ thị nếu lim(x→+∞) y = y₀ hoặc lim(x→-∞) y = y₀. Với hàm (ax + b)/(cx + d) (c ≠ 0), tiệm cận ngang là y = a/c.\nBước 2: lim(x→±∞) (2x - 1)/(x + 3) = lim (2 - 1/x)/(1 + 3/x) = 2/1 = 2.\nBước 3: Vậy tiệm cận ngang là y = 2.\nVì sao nhiễu sai: x = -3 là TIỆM CẬN ĐỨNG (nghiệm của mẫu x + 3 = 0), không phải tiệm cận ngang; y = -3 và y = -1/3 là do lấy nhầm hệ số (hệ số của hằng số hoặc tỉ số ngược -1/3 = b/d, trong khi cần a/c).\nMẹo: tiệm cận đứng có dạng x = -d/c (đường thẳng đứng), tiệm cận ngang có dạng y = a/c (đường nằm ngang)."
  },
  {
    "id": "M12_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Đường tiệm cận đứng, tiệm cận ngang và tiệm cận xiên",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiệm cận đứng của đồ thị hàm số y = (3x + 2)/(x - 4) là đường thẳng:",
    "options": [
      "y = 3",
      "x = 4",
      "x = -2/3",
      "x = -4"
    ],
    "correctIndex": 1,
    "hint": "Tìm nghiệm của mẫu thức và kiểm tra tử thức tại nghiệm đó khác 0.",
    "explanation": "Bước 1 (kiến thức): đường thẳng x = x₀ là tiệm cận đứng nếu ít nhất một trong các giới hạn một phía của y tại x₀ bằng +∞ hoặc -∞. Với phân thức, x₀ là nghiệm của mẫu mà tử khác 0 tại đó.\nBước 2: Mẫu x - 4 = 0 ⇔ x = 4. Tại x = 4, tử = 3·4 + 2 = 14 ≠ 0, nên lim(x→4⁺) y = +∞ (tử dương, mẫu dương nhỏ dần) và lim(x→4⁻) y = -∞.\nBước 3: Vậy tiệm cận đứng là x = 4.\nVì sao nhiễu sai: x = -4 là nhầm dấu khi giải x - 4 = 0; x = -2/3 là nghiệm của TỬ (3x + 2 = 0), tại đó đồ thị cắt trục hoành chứ không có tiệm cận; y = 3 là tiệm cận NGANG.\nMẹo: tiệm cận đứng lấy từ mẫu, tiệm cận ngang lấy từ tỉ số hệ số bậc cao nhất."
  },
  {
    "id": "M12_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Đường tiệm cận đứng, tiệm cận ngang và tiệm cận xiên",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đồ thị hàm số y = (x² - 3x + 4)/(x - 1) có đường tiệm cận xiên là:",
    "options": [
      "y = x + 2",
      "y = x - 3",
      "y = 2x - 1",
      "y = x - 2"
    ],
    "correctIndex": 3,
    "hint": "Chia đa thức tử cho mẫu để viết y = ax + b + (phần dư)/(x - 1).",
    "explanation": "Bước 1 (kiến thức): nếu y = ax + b + r(x) với r(x) → 0 khi x → ±∞ (a ≠ 0) thì đường thẳng y = ax + b là tiệm cận xiên. Với phân thức bậc 2 trên bậc 1, ta chia đa thức để tìm a, b.\nBước 2: x² - 3x + 4 = (x - 1)(x - 2) + 2 (vì (x - 1)(x - 2) = x² - 3x + 2). Do đó y = x - 2 + 2/(x - 1). Khi x → ±∞, 2/(x - 1) → 0.\nBước 3: Tiệm cận xiên là y = x - 2. Kiểm tra bằng giới hạn: a = lim y/x = 1, b = lim (y - x) = lim (-2x + 4)/(x - 1) = -2.\nVì sao nhiễu sai: y = x + 2 hoặc y = x - 3 là do sai dấu/số ở hệ số dư khi chia; y = 2x - 1 sai hệ số góc (a phải bằng tỉ số hệ số x² và x là 1, không phải 2).\nMẹo: có thể dùng sơ đồ Horner với nghiệm x = 1 để chia nhanh: các hệ số 1, -3, 4 cho thương 1, -2 và dư 2."
  },
  {
    "id": "M12_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Đường tiệm cận đứng, tiệm cận ngang và tiệm cận xiên",
    "category": "application",
    "difficulty": "medium",
    "question": "Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số y = (x + 1)/(x² - 1) là:",
    "options": [
      "1",
      "2",
      "3",
      "0"
    ],
    "correctIndex": 1,
    "hint": "Rút gọn phân thức với x ≠ ±1 rồi xét giới hạn tại từng nghiệm của mẫu và tại vô cực.",
    "explanation": "Bước 1 (kiến thức): nghiệm của mẫu chỉ cho tiệm cận đứng nếu nó không bị tử triệt tiêu (giới hạn tại đó phải là vô cực). Tập xác định D = ℝ \\ {-1; 1}.\nBước 2: Với x ≠ ±1, y = (x + 1)/[(x - 1)(x + 1)] = 1/(x - 1). Khi x → -1: y → 1/(-2) = -1/2 (hữu hạn) nên x = -1 KHÔNG là tiệm cận đứng. Khi x → 1⁺: y → +∞ nên x = 1 là TCĐ. Khi x → ±∞: y → 0 nên y = 0 là TCN.\nBước 3: Có 1 TCĐ và 1 TCN, tổng bằng 2.\nVì sao nhiễu sai: đáp án 3 do đếm cả x = -1 và x = 1 là TCĐ rồi cộng TCN (quên rút gọn); đáp án 1 do chỉ đếm một loại; đáp án 0 sai vì giới hạn tại x = 1 là vô cực.\nMẹo: luôn rút gọn các nhân tử chung trước khi đếm tiệm cận đứng; phân thức có bậc mẫu lớn hơn bậc tử thì có TCN y = 0."
  },
  {
    "id": "M12_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Đường tiệm cận đứng, tiệm cận ngang và tiệm cận xiên",
    "category": "application",
    "difficulty": "medium",
    "question": "Đồ thị hàm số y = (2x² + x - 1)/(x + 2) có tiệm cận xiên là:",
    "options": [
      "y = 2x - 3",
      "y = 2x + 3",
      "y = 2x - 1",
      "y = x - 3"
    ],
    "correctIndex": 0,
    "hint": "Chia 2x² + x - 1 cho x + 2 để tìm thương (phần bậc nhất).",
    "explanation": "Bước 1 (kiến thức): với hàm phân thức bậc 2/bậc 1, thương của phép chia là phương trình đường tiệm cận xiên (a = lim y/x, b = lim (y - ax)).\nBước 2: Đặt phép chia: 2x² ÷ x = 2x, 2x·(x + 2) = 2x² + 4x, dư -3x - 1; -3x ÷ x = -3, -3(x + 2) = -3x - 6, dư 5. Vậy 2x² + x - 1 = (x + 2)(2x - 3) + 5 và y = 2x - 3 + 5/(x + 2).\nBước 3: lim [y - (2x - 3)] = lim 5/(x + 2) = 0 nên tiệm cận xiên là y = 2x - 3. Tiệm cận đứng còn có x = -2.\nVì sao nhiễu sai: y = 2x + 3 sai dấu khi lấy hệ số tự do (-3x ÷ x = -3); y = x - 3 sai hệ số góc (phải là 2); y = 2x - 1 lấy luôn hệ số -1 của tử.\nMẹo: kiểm tra bằng cách thay x lớn, ví dụ x = 100: y = 20099/102 ≈ 197,05 còn 2x - 3 = 197, chênh lệch ≈ 0,05 = 5/102 rất nhỏ, đúng với tiệm cận xiên."
  },
  {
    "id": "M12_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Đường tiệm cận đứng, tiệm cận ngang và tiệm cận xiên",
    "category": "application",
    "difficulty": "medium",
    "question": "Số đường tiệm cận ngang của đồ thị hàm số y = √(x² + 1)/(x - 1) là:",
    "options": [
      "1",
      "3",
      "2",
      "0"
    ],
    "correctIndex": 2,
    "hint": "Tính riêng giới hạn khi x → +∞ và khi x → -∞; chú ý √(x²) = |x|.",
    "explanation": "Bước 1 (kiến thức): với hàm chứa căn, √(x²) = |x|, nên giới hạn khi x → +∞ và x → -∞ có thể khác nhau. Mỗi giới hạn hữu hạn cho một tiệm cận ngang.\nBước 2: Khi x → +∞: √(x² + 1) = x√(1 + 1/x²) nên y = √(1 + 1/x²)/(1 - 1/x) → 1. Khi x → -∞: √(x² + 1) = -x√(1 + 1/x²) (vì x < 0) nên y = -√(1 + 1/x²)/(1 - 1/x) → -1.\nBước 3: Có hai tiệm cận ngang y = 1 và y = -1. (Ngoài ra, x = 1 là tiệm cận đứng.)\nVì sao nhiễu sai: đáp án 1 do chỉ tính x → +∞ hoặc quên dấu trừ khi x < 0; đáp án 3 do cộng cả tiệm cận đứng x = 1 (câu hỏi chỉ hỏi tiệm cận ngang); đáp án 0 sai vì cả hai giới hạn đều hữu hạn.\nMẹo: gặp căn bậc hai của x², với x → -∞ thì đưa ra ngoài là -x."
  },
  {
    "id": "M12_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Đường tiệm cận đứng, tiệm cận ngang và tiệm cận xiên",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm m để đồ thị hàm số y = (mx + 1)/(x - 2) có tiệm cận ngang đi qua điểm A(1; 3).",
    "options": [
      "m = -3",
      "m = 1",
      "m = 2",
      "m = 3"
    ],
    "correctIndex": 3,
    "hint": "Tính lim y khi x → ∞ theo m; tiệm cận ngang có dạng y = hằng số.",
    "explanation": "Bước 1 (kiến thức): với y = (ax + b)/(cx + d), tiệm cận ngang là y = a/c. Một đường thẳng nằm ngang y = k đi qua A(x_A; y_A) khi k = y_A.\nBước 2: lim(x→±∞) (mx + 1)/(x - 2) = lim (m + 1/x)/(1 - 2/x) = m, nên tiệm cận ngang là y = m. Đường thẳng này qua A(1; 3) ⇔ m = 3 (tung độ của A).\nBước 3: Vậy m = 3. Kiểm tra: với m = 3, hàm y = (3x + 1)/(x - 2), tử tại x = 2 bằng 7 ≠ 0 nên vẫn là hàm phân thức thực sự (có tiệm cận đứng x = 2 và tiệm cận ngang y = 3).\nVì sao nhiễu sai: m = 1 lấy nhầm hoành độ của A; m = -3, m = 2 không làm y = m đi qua điểm có tung độ 3.\nMẹo: tiệm cận ngang là đường nằm ngang nên chỉ liên quan tung độ của điểm A, không dùng hoành độ."
  },
  {
    "id": "M12_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Đường tiệm cận đứng, tiệm cận ngang và tiệm cận xiên",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giao điểm của hai đường tiệm cận của đồ thị hàm số y = (3x - 5)/(x + 1) có tọa độ là:",
    "options": [
      "I(1; 3)",
      "I(-1; -5)",
      "I(-1; 3)",
      "I(3; -1)"
    ],
    "correctIndex": 2,
    "hint": "Xác định tiệm cận đứng x = -d/c và tiệm cận ngang y = a/c rồi lấy giao.",
    "explanation": "Bước 1 (kiến thức): với y = (ax + b)/(cx + d) (c ≠ 0, ad - bc ≠ 0), tiệm cận đứng x = -d/c, tiệm cận ngang y = a/c; giao điểm của chúng cũng là tâm đối xứng của đồ thị (hypebol).\nBước 2: a = 3, b = -5, c = 1, d = 1. Tiệm cận đứng x = -1 (tại x = -1 tử bằng -8 ≠ 0), tiệm cận ngang y = 3/1 = 3. Điều kiện ad - bc = 3 + 5 = 8 ≠ 0.\nBước 3: Giao điểm là I(-1; 3).\nVì sao nhiễu sai: I(-1; -5) lấy nhầm tung độ là hệ số tự do b = -5; I(1; 3) sai dấu hoành độ (nghiệm của x + 1 = 0 là -1 chứ không phải 1); I(3; -1) đảo tọa độ (đặt nhầm tiệm cận đứng là x = 3 và tiệm cận ngang là y = -1).\nMẹo: nhớ cặp (x = -d/c; y = a/c) = (hệ số tự do của mẫu đổi dấu chia c; hệ số x của tử chia c)."
  },
  {
    "id": "M12_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Đường tiệm cận đứng, tiệm cận ngang và tiệm cận xiên",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm tham số m để đồ thị hàm số y = (x² - mx + 2)/(x - 1) không có tiệm cận đứng.",
    "options": [
      "m = 3",
      "m = 1",
      "m = 2",
      "m = -3"
    ],
    "correctIndex": 0,
    "hint": "Không có tiệm cận đứng khi nghiệm x = 1 của mẫu cũng là nghiệm của tử (giới hạn tại 1 hữu hạn).",
    "explanation": "Bước 1 (kiến thức): x = 1 là tiệm cận đứng khi giới hạn tại 1 là vô cực, tức tử thức tại x = 1 khác 0. Không có tiệm cận đứng ⇔ tử thức triệt tiêu tại x = 1 (tử chia hết cho x - 1).\nBước 2: Tử tại x = 1: 1 - m + 2 = 3 - m = 0 ⇔ m = 3.\nBước 3: Thử lại với m = 3: x² - 3x + 2 = (x - 1)(x - 2) nên y = x - 2 với x ≠ 1; lim(x→1) y = -1 hữu hạn, đồ thị là đường thẳng bị khuyết một điểm, không có tiệm cận đứng. Vậy m = 3.\nVì sao nhiễu sai: m = 1, 2, -3 cho tử tại x = 1 lần lượt bằng 2, 1, 6 (đều khác 0), nên giới hạn tại x = 1 vẫn là vô cực và x = 1 vẫn là tiệm cận đứng.\nMẹo: đặt điều kiện 'tử có cùng nghiệm với mẫu' rồi thử lại để chắc chắn phân thức rút gọn được."
  },
  {
    "id": "M12_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Đường tiệm cận đứng, tiệm cận ngang và tiệm cận xiên",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khoảng cách từ gốc tọa độ O(0; 0) đến đường tiệm cận xiên của đồ thị hàm số y = (x² + 2x + 3)/(x + 1) bằng:",
    "options": [
      "√2/2",
      "1/2",
      "√2",
      "1"
    ],
    "correctIndex": 0,
    "hint": "Tìm tiệm cận xiên y = ax + b bằng phép chia, đưa về dạng tổng quát rồi dùng công thức khoảng cách từ điểm đến đường thẳng.",
    "explanation": "Bước 1 (kiến thức): khoảng cách từ M(x₀; y₀) đến đường thẳng Ax + By + C = 0 là d = |Ax₀ + By₀ + C|/√(A² + B²).\nBước 2: x² + 2x + 3 = (x + 1)² + 2 nên y = x + 1 + 2/(x + 1). Khi x → ±∞, 2/(x + 1) → 0 nên tiệm cận xiên Δ: y = x + 1 ⇔ x - y + 1 = 0.\nBước 3: d(O, Δ) = |0 - 0 + 1|/√(1² + (-1)²) = 1/√2 = √2/2.\nVì sao nhiễu sai: đáp án 1 do quên chia cho √(A² + B²) = √2; đáp án √2 do nhân thay vì chia; đáp án 1/2 do chia cho A² + B² = 2 mà không lấy căn.\nMẹo: đường thẳng y = x + 1 tạo góc 45° với trục, khoảng cách đến gốc là 1·sin 45° = √2/2."
  },
  {
    "id": "M12_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Khảo sát sự biến thiên và vẽ đồ thị hàm số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tâm đối xứng của đồ thị hàm số bậc ba y = x³ - 3x² + 4x - 2 là điểm:",
    "options": [
      "I(1; 0)",
      "I(0; -2)",
      "I(-1; 0)",
      "I(1; 2)"
    ],
    "correctIndex": 0,
    "hint": "Tâm đối xứng của đồ thị hàm bậc ba chính là điểm uốn: giải y'' = 0.",
    "explanation": "Bước 1 (kiến thức): đồ thị hàm bậc ba nhận điểm uốn I(x₀; y₀) làm tâm đối xứng, trong đó x₀ là nghiệm của y'' = 0 (x₀ = -b/(3a)).\nBước 2: y' = 3x² - 6x + 4, y'' = 6x - 6 = 0 ⇔ x = 1. Tung độ: y(1) = 1 - 3 + 4 - 2 = 0. (Công thức nhanh: x₀ = -b/(3a) = 3/3 = 1.)\nBước 3: Tâm đối xứng là I(1; 0). Lưu ý hàm này có y' = 3x² - 6x + 4 với Δ' = 9 - 12 < 0 nên luôn đồng biến, không có cực trị, nhưng vẫn có điểm uốn.\nVì sao nhiễu sai: I(-1; 0) sai dấu hoành độ; I(0; -2) là giao điểm với trục tung (x = 0), không phải điểm uốn; I(1; 2) đúng hoành độ nhưng sai tung độ (y(1) = 0 chứ không phải 2).\nMẹo: hoành độ tâm đối xứng của y = ax³ + bx² + ... là -b/(3a)."
  },
  {
    "id": "M12_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Khảo sát sự biến thiên và vẽ đồ thị hàm số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồ thị hàm số y = (2x - 3)/(x - 1) cắt trục tung tại điểm có tung độ bằng:",
    "options": [
      "3",
      "-3",
      "3/2",
      "2"
    ],
    "correctIndex": 0,
    "hint": "Giao điểm với trục tung Oy ứng với x = 0.",
    "explanation": "Bước 1 (kiến thức): mọi điểm nằm trên trục tung Oy có hoành độ x = 0; giao với trục hoành Ox ứng với y = 0.\nBước 2: Thay x = 0 vào y = (2x - 3)/(x - 1): y = (0 - 3)/(0 - 1) = (-3)/(-1) = 3. Hàm xác định tại x = 0 vì x - 1 = -1 ≠ 0.\nBước 3: Đồ thị cắt trục tung tại điểm (0; 3), tung độ bằng 3.\nVì sao nhiễu sai: -3 là kết quả khi quên dấu âm của mẫu (-3/1); 2 là tiệm cận ngang y = 2, không phải giao điểm với trục tung; 3/2 là hoành độ giao điểm với trục hoành (2x - 3 = 0 ⇔ x = 3/2).\nMẹo: giao với Oy chỉ cần thay x = 0 - tung độ chính là tỉ số hệ số tự do b/d của hàm (ax + b)/(cx + d)."
  },
  {
    "id": "M12_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Khảo sát sự biến thiên và vẽ đồ thị hàm số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số giao điểm của đồ thị hàm số y = x³ - 3x + 1 và đường thẳng y = 1 là:",
    "options": [
      "2",
      "3",
      "1",
      "0"
    ],
    "correctIndex": 1,
    "hint": "Lập phương trình hoành độ giao điểm x³ - 3x + 1 = 1 rồi phân tích thành nhân tử.",
    "explanation": "Bước 1 (kiến thức): số giao điểm của hai đồ thị bằng số nghiệm phân biệt của phương trình hoành độ giao điểm.\nBước 2: x³ - 3x + 1 = 1 ⇔ x³ - 3x = 0 ⇔ x(x² - 3) = 0 ⇔ x = 0 hoặc x = √3 hoặc x = -√3. Ba nghiệm phân biệt.\nBước 3: Vậy có 3 giao điểm: (0; 1), (√3; 1), (-√3; 1). Kiểm tra bằng cực trị: hàm có cực đại y(-1) = 3 và cực tiểu y(1) = -1; đường y = 1 nằm giữa -1 và 3 nên cắt đồ thị tại 3 điểm.\nVì sao nhiễu sai: đáp án 1 hoặc 2 do bỏ sót nghiệm âm -√3 hoặc nghiệm x = 0; đáp án 0 sai vì phương trình có nghiệm.\nMẹo: đường y = m cắt đồ thị bậc ba (có hai cực trị) tại 3 điểm khi y_CT < m < y_CĐ."
  },
  {
    "id": "M12_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Khảo sát sự biến thiên và vẽ đồ thị hàm số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hàm số y = ax³ + bx² + cx + d (a ≠ 0). Biết đồ thị đi qua O(0; 0), có điểm cực đại (-1; 2) và điểm cực tiểu (1; -2). Giá trị a + b + c + d bằng:",
    "options": [
      "4",
      "-2",
      "0",
      "2"
    ],
    "correctIndex": 1,
    "hint": "Biểu thức a + b + c + d chính là giá trị của hàm số tại một điểm đặc biệt; điểm nào trong đề cho giá trị của hàm tại đó?",
    "explanation": "Bước 1 (kiến thức): giá trị y(1) = a·1³ + b·1² + c·1 + d = a + b + c + d. Điểm cực trị (x₀; y₀) của đồ thị là điểm thuộc đồ thị nên y(x₀) = y₀.\nBước 2: Đề cho điểm cực tiểu (1; -2) thuộc đồ thị, tức y(1) = -2, vậy a + b + c + d = -2.\nBước 3 (kiểm chứng): đồ thị qua O nên d = 0; y' = 3ax² + 2bx + c có nghiệm ±1 nên 2b = 0 (tổng nghiệm bằng 0) và c = -3a. Từ y(1) = a + c = -2a = -2 ⇒ a = 1, c = -3. Hàm là y = x³ - 3x, kiểm tra y(-1) = 2 và y(1) = -2 đúng.\nVì sao nhiễu sai: 2 là y(-1) = -a + b - c + d (giá trị tại điểm cực đại); 0 và 4 không khớp với giá trị y(1) cho trong đề.\nMẹo: đọc đề tìm 'giá trị tại điểm nào' trước khi lập hệ phương trình dài."
  },
  {
    "id": "M12_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Khảo sát sự biến thiên và vẽ đồ thị hàm số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm số giao điểm của đồ thị hàm số y = (2x + 1)/(x - 1) và đường thẳng y = x + 1.",
    "options": [
      "2",
      "1",
      "3",
      "0"
    ],
    "correctIndex": 0,
    "hint": "Lập phương trình hoành độ giao điểm với điều kiện x ≠ 1, quy đồng rồi xét số nghiệm.",
    "explanation": "Bước 1 (kiến thức): số giao điểm bằng số nghiệm của phương trình hoành độ giao điểm thỏa điều kiện xác định (x ≠ 1).\nBước 2: (2x + 1)/(x - 1) = x + 1 ⇔ 2x + 1 = (x + 1)(x - 1) = x² - 1 ⇔ x² - 2x - 2 = 0. Δ' = (-1)² - 1·(-2) = 3 > 0 nên có hai nghiệm x = 1 ± √3. Cả hai nghiệm đều khác 1 (vì x = 1 làm vế x² - 2x - 2 = -3 ≠ 0).\nBước 3: Vậy có 2 giao điểm.\nVì sao nhiễu sai: đáp án 1 do loại nhầm một nghiệm; đáp án 0 do cho rằng Δ < 0 hoặc nhân sai thành x² - 2x + 2 = 0; đáp án 3 vượt quá bậc của phương trình sau quy đồng (bậc 2 nên tối đa 2 nghiệm).\nMẹo: sau khi quy đồng luôn kiểm tra nghiệm có làm mẫu bằng 0 không."
  },
  {
    "id": "M12_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Khảo sát sự biến thiên và vẽ đồ thị hàm số",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương trình tiếp tuyến của đồ thị hàm số y = x³ - 2x + 3 tại điểm có hoành độ x₀ = 1 là:",
    "options": [
      "y = x - 1",
      "y = 3x - 1",
      "y = x + 2",
      "y = x + 1"
    ],
    "correctIndex": 3,
    "hint": "Dùng công thức y = y'(x₀)(x - x₀) + y(x₀); tính y(1) và y'(1) trước.",
    "explanation": "Bước 1 (kiến thức): tiếp tuyến tại M(x₀; y₀) có hệ số góc k = y'(x₀) và phương trình y = k(x - x₀) + y₀.\nBước 2: y(1) = 1 - 2 + 3 = 2; y' = 3x² - 2 nên k = y'(1) = 3 - 2 = 1.\nBước 3: Tiếp tuyến: y = 1·(x - 1) + 2 ⇔ y = x + 1. Kiểm tra: điểm (1; 2) thỏa y = 1 + 1 = 2.\nVì sao nhiễu sai: y = 3x - 1 dùng k = 3 (là hệ số 3 của x² chưa trừ 2, tức nhầm y'(1)); y = x - 1 và y = x + 2 có đúng hệ số góc nhưng không đi qua điểm (1; 2) (1 - 1 = 0 và 1 + 2 = 3).\nMẹo: sau khi viết tiếp tuyến, thay lại tọa độ tiếp điểm để kiểm tra."
  },
  {
    "id": "M12_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Khảo sát sự biến thiên và vẽ đồ thị hàm số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hàm số y = (ax + b)/(x + c) có tiệm cận đứng x = 1, tiệm cận ngang y = 2 và đồ thị đi qua A(2; 5). Giá trị của a + b + c là:",
    "options": [
      "6",
      "4",
      "2",
      "0"
    ],
    "correctIndex": 2,
    "hint": "Dùng công thức tiệm cận: ngang y = a/1, đứng x = -c; sau đó thay tọa độ A vào hàm số để tìm b.",
    "explanation": "Bước 1 (kiến thức): với y = (ax + b)/(x + c), tiệm cận ngang là y = a và tiệm cận đứng là x = -c; điểm thuộc đồ thị thì tọa độ thỏa phương trình hàm số.\nBước 2: Tiệm cận ngang y = 2 ⇒ a = 2. Tiệm cận đứng x = 1 ⇒ -c = 1 ⇒ c = -1. Đồ thị qua A(2; 5): (2·2 + b)/(2 - 1) = 5 ⇔ 4 + b = 5 ⇔ b = 1.\nBước 3: a + b + c = 2 + 1 - 1 = 2. Kiểm tra: hàm y = (2x + 1)/(x - 1), ad - bc = 2·(-1) - 1·1 = -3 ≠ 0 nên là hypebol đúng nghĩa; y(2) = 5.\nVì sao nhiễu sai: đáp án 4 khi lấy c = +1 (nhầm dấu của tiệm cận đứng x = -c); đáp án 6 hoặc 0 xuất hiện khi tính sai b hoặc cộng sai dấu.\nMẹo: tiệm cận đứng là x = -c nên c luôn trái dấu với hoành độ tiệm cận đứng."
  },
  {
    "id": "M12_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Khảo sát sự biến thiên và vẽ đồ thị hàm số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm tất cả giá trị của m để phương trình x³ - 3x² + 2 = m có 3 nghiệm phân biệt.",
    "options": [
      "m > 2",
      "-2 < m < 2",
      "-2 ≤ m ≤ 2",
      "0 < m < 2"
    ],
    "correctIndex": 1,
    "hint": "Số nghiệm bằng số giao điểm của y = f(x) với đường ngang y = m; tìm giá trị cực đại và cực tiểu của f.",
    "explanation": "Bước 1 (kiến thức): phương trình f(x) = m có số nghiệm bằng số giao điểm của đồ thị y = f(x) với đường thẳng ngang y = m. Hàm bậc ba (a > 0) có hai cực trị cắt đường ngang tại 3 điểm khi y_CT < m < y_CĐ.\nBước 2: f' = 3x² - 6x = 3x(x - 2) = 0 ⇔ x = 0 hoặc x = 2. f(0) = 2 (cực đại), f(2) = 8 - 12 + 2 = -2 (cực tiểu).\nBước 3: Có 3 nghiệm phân biệt ⇔ -2 < m < 2.\nVì sao nhiễu sai: -2 ≤ m ≤ 2 bao gồm cả m = ±2 khi đó đường ngang tiếp xúc đồ thị tại cực trị, phương trình chỉ có 2 nghiệm (một nghiệm đơn và một nghiệm kép); 0 < m < 2 bỏ sót phần -2 < m ≤ 0; m > 2 chỉ có 1 nghiệm.\nMẹo: tại m bằng đúng giá trị cực trị phương trình bậc ba có nghiệm kép nên số nghiệm phân biệt giảm còn 2."
  },
  {
    "id": "M12_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Khảo sát sự biến thiên và vẽ đồ thị hàm số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đồ thị hàm số y = (x² + 2x + 5)/(x + 1) có hai điểm cực trị A, B. Tích các hoành độ của A và B bằng:",
    "options": [
      "-4",
      "-3",
      "5",
      "3"
    ],
    "correctIndex": 1,
    "hint": "Tính y' (quy tắc đạo hàm thương), tử thức của y' là tam thức bậc hai; dùng định lí Vi-ét.",
    "explanation": "Bước 1 (kiến thức): với y = u/v, y' = (u'v - uv')/v². Hoành độ cực trị là nghiệm của tử thức u'v - uv' = 0 (x ≠ -1). Tích hai nghiệm của ax² + bx + c = 0 là c/a (Vi-ét).\nBước 2: u = x² + 2x + 5, v = x + 1: u'v - uv' = (2x + 2)(x + 1) - (x² + 2x + 5) = 2x² + 4x + 2 - x² - 2x - 5 = x² + 2x - 3. Phương trình x² + 2x - 3 = 0 có Δ' = 1 + 3 = 4 > 0 nên có hai nghiệm x = 1 và x = -3 (cả hai khác -1).\nBước 3: Tích hai hoành độ x₁x₂ = c/a = -3/1 = -3. Kiểm tra: 1·(-3) = -3.\nVì sao nhiễu sai: 3 do quên dấu âm của hệ số tự do; -4 và 5 xuất hiện khi tính sai tử của y' (ví dụ quên trừ uv').\nMẹo: chỉ cần tử thức của y' để dùng Vi-ét, không cần giải nghiệm."
  },
  {
    "id": "M12_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Khảo sát sự biến thiên và vẽ đồ thị hàm số",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tâm đối xứng của đồ thị hàm số y = (x² + 3x + 3)/(x + 2) là giao điểm của tiệm cận đứng và tiệm cận xiên. Tọa độ tâm đối xứng đó là:",
    "options": [
      "I(-2; -1)",
      "I(-2; 3)",
      "I(-2; 1)",
      "I(2; -1)"
    ],
    "correctIndex": 0,
    "hint": "Chia tử cho mẫu để viết y = ax + b + c/(x + 2); tiệm cận đứng là x = -2, tiệm cận xiên là y = ax + b.",
    "explanation": "Bước 1 (kiến thức): đồ thị y = ax + b + c/(x - x₀) nhận giao điểm I của tiệm cận đứng x = x₀ và tiệm cận xiên y = ax + b làm tâm đối xứng.\nBước 2: x² + 3x + 3 = (x + 2)(x + 1) + 1 (vì (x + 2)(x + 1) = x² + 3x + 2) nên y = x + 1 + 1/(x + 2). Tiệm cận đứng x = -2, tiệm cận xiên y = x + 1.\nBước 3: Thay x = -2 vào y = x + 1 được y = -1, vậy I(-2; -1).\nVì sao nhiễu sai: I(2; -1) sai hoành độ (tiệm cận đứng là nghiệm của x + 2 = 0, tức -2); I(-2; 1) và I(-2; 3) sai tung độ (thay x = -2 vào x + 1 phải ra -1, còn 1 và 3 lần lượt là hệ số hay hằng số trong tử).\nMẹo: kiểm tra đối xứng: điểm (-1; 1) thuộc đồ thị (y(-1) = 1) có đối xứng qua I là (-3; -3) và y(-3) = (9 - 9 + 3)/(-1) = -3 đúng."
  },
  {
    "id": "M12_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng đạo hàm giải bài toán thực tế & tối ưu hóa",
    "category": "application",
    "difficulty": "easy",
    "question": "Một vật chuyển động theo quy luật s(t) = -t³ + 6t² + 9t (m), với t (giây) là thời gian. Vận tốc lớn nhất của vật trong khoảng thời gian từ t = 0 đến t = 5 giây là:",
    "options": [
      "24 m/s",
      "9 m/s",
      "21 m/s",
      "18 m/s"
    ],
    "correctIndex": 2,
    "hint": "Vận tốc v(t) = s'(t); tìm giá trị lớn nhất của v(t) trên đoạn [0; 5].",
    "explanation": "Bước 1 (kiến thức): vận tốc tức thời là đạo hàm của quãng đường theo thời gian: v(t) = s'(t). Tìm GTLN của v trên đoạn bằng cách so sánh giá trị tại điểm tới hạn và hai đầu mút.\nBước 2: v(t) = -3t² + 12t + 9. v'(t) = -6t + 12 = 0 ⇔ t = 2 ∈ [0; 5]. Tính v(0) = 9; v(2) = -12 + 24 + 9 = 21; v(5) = -75 + 60 + 9 = -6.\nBước 3: Vận tốc lớn nhất là 21 m/s tại t = 2 s.\nVì sao nhiễu sai: 9 m/s là vận tốc ban đầu v(0); 24 m/s hoặc 18 m/s thường do nhầm dấu khi tính v(2) (-3·4 + 24 + 9 = 21, không phải 24 hay 18); chú ý không được lấy giá trị s(t).\nMẹo: v(t) là parabol quay xuống nên max tại đỉnh t = -b/(2a) = -12/(-6) = 2 giây."
  },
  {
    "id": "M12_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng đạo hàm giải bài toán thực tế & tối ưu hóa",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong số các hình chữ nhật có chu vi bằng 24 cm, hình chữ nhật có diện tích lớn nhất có diện tích bằng:",
    "options": [
      "48 cm²",
      "32 cm²",
      "24 cm²",
      "36 cm²"
    ],
    "correctIndex": 3,
    "hint": "Nửa chu vi là 12 cm; đặt một cạnh là x thì cạnh kia là 12 - x, lập hàm diện tích S(x).",
    "explanation": "Bước 1 (kiến thức): với chu vi cố định thì lập diện tích theo một biến rồi tìm GTLN. Nửa chu vi là 24/2 = 12 cm nên hai cạnh là x và 12 - x (0 < x < 12).\nBước 2: S(x) = x(12 - x) = 12x - x². S'(x) = 12 - 2x = 0 ⇔ x = 6, và S' đổi dấu từ + sang - nên đó là điểm cực đại.\nBước 3: S_max = 6·6 = 36 cm² (hình vuông cạnh 6 cm).\nVì sao nhiễu sai: 48 cm² là 6 × 8 không có chu vi 24 cm (chu vi là 28); 32 cm² là 4 × 8 (chu vi 24 nhưng diện tích nhỏ hơn 36); 24 cm² trùng giá trị chu vi, nhầm đơn vị.\nMẹo: trong các hình chữ nhật cùng chu vi, hình vuông có diện tích lớn nhất (BĐT Cô-si: xy ≤ ((x + y)/2)²)."
  },
  {
    "id": "M12_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng đạo hàm giải bài toán thực tế & tối ưu hóa",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ một tấm bìa hình vuông cạnh 12 cm, người ta cắt bỏ 4 hình vuông nhỏ cạnh x ở 4 góc rồi gấp lại thành hộp chữ nhật không nắp. Thể tích lớn nhất của hộp đạt được khi x bằng:",
    "options": [
      "2 cm",
      "1,5 cm",
      "3 cm",
      "4 cm"
    ],
    "correctIndex": 0,
    "hint": "Đáy hộp là hình vuông cạnh 12 - 2x, chiều cao x; lập V(x) với 0 < x < 6 và tìm cực đại.",
    "explanation": "Bước 1 (kiến thức): hộp có đáy là hình vuông cạnh 12 - 2x, chiều cao x, với điều kiện 0 < x < 6; thể tích V = (diện tích đáy) × (chiều cao).\nBước 2: V(x) = x(12 - 2x)² = 4x(6 - x)² = 4(x³ - 12x² + 36x). V'(x) = 4(3x² - 24x + 36) = 12(x - 2)(x - 6) = 0 ⇔ x = 2 hoặc x = 6 (loại vì x < 6). V' > 0 trên (0; 2) và V' < 0 trên (2; 6) nên V cực đại tại x = 2.\nBước 3: x = 2 cm, V_max = 2·(12 - 4)² = 128 cm³. So sánh: x = 3 cho V = 3·36 = 108 < 128; x = 1,5 cho V = 1,5·81 = 121,5 < 128; x = 4 cho V = 4·16 = 64.\nVì sao nhiễu sai: x = 3 là trường hợp đáy 6 cm (thể tích 108 cm³); x = 4 làm đáy chỉ còn 4 cm; x = 1,5 là gần cực đại nhưng chưa phải giá trị lớn nhất.\nMẹo: hộp không nắp từ hình vuông cạnh a thì x tối ưu là a/6 (ở đây 12/6 = 2)."
  },
  {
    "id": "M12_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng đạo hàm giải bài toán thực tế & tối ưu hóa",
    "category": "application",
    "difficulty": "medium",
    "question": "Một doanh nghiệp sản xuất x sản phẩm với tổng chi phí C(x) = x² + 20x + 400 (triệu đồng). Số sản phẩm x để chi phí trung bình trên một sản phẩm thấp nhất là:",
    "options": [
      "20",
      "10",
      "25",
      "40"
    ],
    "correctIndex": 0,
    "hint": "Chi phí trung bình c(x) = C(x)/x; tìm giá trị nhỏ nhất của hàm này với x > 0.",
    "explanation": "Bước 1 (kiến thức): chi phí trung bình trên một sản phẩm là c(x) = C(x)/x = x + 20 + 400/x với x > 0. Bài toán đưa về tìm GTNN của hàm số trên khoảng (0; +∞).\nBước 2: c'(x) = 1 - 400/x² = 0 ⇔ x² = 400 ⇔ x = 20 (x > 0). c' < 0 trên (0; 20) và c' > 0 trên (20; +∞) nên c đạt cực tiểu tại x = 20, với c(20) = 20 + 20 + 20 = 60 (triệu đồng/sản phẩm).\nBước 3: Cách khác dùng Cô-si: x + 400/x ≥ 2√400 = 40, dấu '=' khi x = 20.\nVì sao nhiễu sai: x = 40 cho c(40) = 40 + 20 + 10 = 70 > 60; x = 10 cho c(10) = 10 + 20 + 40 = 70; x = 25 cho c(25) = 25 + 20 + 16 = 61; đều lớn hơn 60. Một lỗi hay gặp là tối thiểu hóa tổng chi phí C(x) thay vì chi phí trung bình.\nMẹo: chi phí trung bình nhỏ nhất xảy ra khi chi phí biên bằng chi phí trung bình: C'(x) = 2x + 20 = 60 = c(x) tại x = 20."
  },
  {
    "id": "M12_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng đạo hàm giải bài toán thực tế & tối ưu hóa",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hộ nông dân định làm chuồng gà hình chữ nhật có diện tích 200 m² và tận dụng một bức tường có sẵn làm một cạnh. Để tốn ít lưới rào 3 cạnh còn lại nhất, cạnh song song với bức tường phải dài:",
    "options": [
      "10 m",
      "20 m",
      "15 m",
      "25 m"
    ],
    "correctIndex": 1,
    "hint": "Gọi x là cạnh vuông góc với tường, khi đó cạnh song song với tường là 200/x; lập hàm chiều dài lưới L(x).",
    "explanation": "Bước 1 (kiến thức): gọi x (m) là độ dài mỗi cạnh vuông góc với tường (x > 0); từ diện tích 200 m² suy ra cạnh song song với tường dài 200/x. Lưới chỉ rào 3 cạnh nên L(x) = 2x + 200/x.\nBước 2: L'(x) = 2 - 200/x² = 0 ⇔ x² = 100 ⇔ x = 10. L' < 0 trên (0; 10) và L' > 0 trên (10; +∞) nên L nhỏ nhất tại x = 10 với L = 20 + 20 = 40 m.\nBước 3: Cạnh song song với tường dài 200/10 = 20 m. Kiểm tra bằng Cô-si: 2x + 200/x ≥ 2√400 = 40, dấu '=' khi 2x = 200/x ⇔ x = 10.\nVì sao nhiễu sai: 10 m là độ dài cạnh vuông góc (x), không phải cạnh song song; 25 m và 15 m cho L = 2·8 + 25 = 41 và 2·13,33 + 15 = 41,67 đều lớn hơn 40.\nMẹo: khi tựa vào tường, cạnh song song dài gấp đôi cạnh vuông góc (20 = 2·10) - đọc kỹ câu hỏi hỏi cạnh nào."
  },
  {
    "id": "M12_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng đạo hàm giải bài toán thực tế & tối ưu hóa",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Nồng độ thuốc C(t) trong máu sau t giờ tiêm được mô tả bởi C(t) = 5t/(t² + 4). Nồng độ thuốc trong máu đạt cực đại sau bao nhiêu giờ?",
    "options": [
      "2,5 giờ",
      "4 giờ",
      "2 giờ",
      "1 giờ"
    ],
    "correctIndex": 2,
    "hint": "Tính C'(t) theo quy tắc đạo hàm thương, giải C'(t) = 0 với t > 0 rồi xét đổi dấu.",
    "explanation": "Bước 1 (kiến thức): nồng độ cực đại tại thời điểm đạo hàm C'(t) = 0 và đổi dấu từ dương sang âm. Với C = u/v: C' = (u'v - uv')/v².\nBước 2: C'(t) = [5(t² + 4) - 5t·2t]/(t² + 4)² = 5(4 - t²)/(t² + 4)². C' = 0 ⇔ t = 2 (t > 0). C' > 0 trên (0; 2) và C' < 0 trên (2; +∞), nên C đạt cực đại tại t = 2, giá trị C(2) = 10/8 = 1,25.\nBước 3: Nồng độ lớn nhất sau 2 giờ. So sánh: C(1) = 5/5 = 1, C(4) = 20/20 = 1, C(2,5) = 12,5/10,25 ≈ 1,22; đều nhỏ hơn 1,25.\nVì sao nhiễu sai: 1 giờ và 4 giờ cho cùng nồng độ 1 (nhỏ hơn cực đại); 2,5 giờ gần cực đại nhưng vẫn thấp hơn; lỗi thường gặp là cho C(t) = 0 (nồng độ nhỏ nhất ở t = 0) thay vì giải C'(t) = 0.\nMẹo: cũng có thể dùng Cô-si cho 5/(t + 4/t): t + 4/t ≥ 4 đạt tại t = 2 nên C ≤ 5/4."
  },
  {
    "id": "M12_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng đạo hàm giải bài toán thực tế & tối ưu hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một công ty bán x chiếc áo với giá p(x) = 300 - 0,5x (nghìn đồng/chiếc) và chi phí sản xuất C(x) = 100x + 2000 (nghìn đồng). Để lợi nhuận tối đa, công ty cần bán bao nhiêu chiếc áo?",
    "options": [
      "200 chiếc",
      "300 chiếc",
      "100 chiếc",
      "150 chiếc"
    ],
    "correctIndex": 0,
    "hint": "Lợi nhuận L(x) = doanh thu x·p(x) trừ chi phí C(x); tìm đỉnh của hàm bậc hai này.",
    "explanation": "Bước 1 (kiến thức): lợi nhuận = doanh thu - chi phí, với doanh thu R(x) = x·p(x). Tìm x làm L(x) lớn nhất.\nBước 2: L(x) = x(300 - 0,5x) - (100x + 2000) = -0,5x² + 200x - 2000. L'(x) = -x + 200 = 0 ⇔ x = 200. Vì hệ số của x² là -0,5 < 0 nên L đạt cực đại tại x = 200, với L(200) = -20000 + 40000 - 2000 = 18000 (nghìn đồng).\nBước 3: Công ty cần bán 200 chiếc. Điều kiện giá: p(200) = 300 - 100 = 200 > 0 (hợp lý).\nVì sao nhiễu sai: 300 chiếc: L(300) = -45000 + 60000 - 2000 = 13000 < 18000; 100 chiếc: L(100) = -5000 + 20000 - 2000 = 13000; 150 chiếc: L(150) = -11250 + 30000 - 2000 = 16750; đều thấp hơn. Lỗi hay gặp là quên trừ chi phí hoặc tối đa hóa doanh thu (khi đó x = 300).\nMẹo: lợi nhuận tối đa khi doanh thu biên bằng chi phí biên: 300 - x = 100 ⇔ x = 200."
  },
  {
    "id": "M12_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng đạo hàm giải bài toán thực tế & tối ưu hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm thể tích lớn nhất của một khối trụ có diện tích toàn phần bằng 6π.",
    "options": [
      "3π",
      "2π",
      "2π√2",
      "π"
    ],
    "correctIndex": 1,
    "hint": "Biểu diễn chiều cao h theo bán kính r từ S_tp = 2πr² + 2πrh = 6π, rồi lập V(r) = πr²h.",
    "explanation": "Bước 1 (kiến thức): S_tp = 2πr² + 2πrh (hai đáy và xung quanh), V = πr²h. Dùng điều kiện S_tp để khử h.\nBước 2: 2πr² + 2πrh = 6π ⇔ r² + rh = 3 ⇔ h = (3 - r²)/r (0 < r < √3). V(r) = πr²·(3 - r²)/r = π(3r - r³). V'(r) = π(3 - 3r²) = 0 ⇔ r = 1 (r > 0). V' > 0 trên (0; 1) và V' < 0 trên (1; √3) nên cực đại tại r = 1.\nBước 3: Khi r = 1 thì h = (3 - 1)/1 = 2 và V_max = π·1²·2 = 2π.\nVì sao nhiễu sai: π là V khi r = 1 nhưng h = 1 (không thỏa S_tp = 6π, vì khi đó S_tp = 4π); 2π√2 và 3π lớn hơn mức tối đa: V(r) = π(3r - r³) ≤ 2π với mọi r ∈ (0; √3).\nMẹo: trụ có S_tp cho trước thì thể tích lớn nhất khi h = 2r (thiết diện qua trục là hình vuông)."
  },
  {
    "id": "M12_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng đạo hàm giải bài toán thực tế & tối ưu hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một lon nước ngọt hình trụ cần chứa đúng 250π cm³. Để tốn ít vật liệu làm vỏ lon nhất (diện tích toàn phần nhỏ nhất), bán kính đáy r phải bằng:",
    "options": [
      "4 cm",
      "10 cm",
      "5 cm",
      "2,5 cm"
    ],
    "correctIndex": 2,
    "hint": "Từ V = πr²h = 250π rút h theo r rồi lập hàm S(r) = 2πr² + 2πrh và tìm cực tiểu.",
    "explanation": "Bước 1 (kiến thức): vật liệu làm vỏ lon tỉ lệ với diện tích toàn phần S = 2πr² + 2πrh, với ràng buộc thể tích V = πr²h = 250π ⇒ h = 250/r².\nBước 2: S(r) = 2πr² + 2πr·250/r² = 2πr² + 500π/r (r > 0). S'(r) = 4πr - 500π/r² = 0 ⇔ r³ = 125 ⇔ r = 5. S' < 0 trên (0; 5) và S' > 0 trên (5; +∞) nên S nhỏ nhất tại r = 5.\nBước 3: r = 5 cm, khi đó h = 250/25 = 10 cm = 2r và S_min = 2π·25 + 100π = 150π cm².\nVì sao nhiễu sai: r = 10 cm cho h = 2,5 cm và S = 200π + 50π = 250π; r = 4 cm cho S = 32π + 125π = 157π; r = 2,5 cm cho S = 12,5π + 200π = 212,5π; đều lớn hơn 150π.\nMẹo: khối trụ tiết kiệm vật liệu nhất khi chiều cao bằng đường kính (h = 2r); nhớ kết quả này giúp kiểm tra nhanh."
  },
  {
    "id": "M12_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng đạo hàm giải bài toán thực tế & tối ưu hóa",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một bể chứa nước hình hộp chữ nhật không nắp, đáy vuông, có thể tích 32 m³. Diện tích toàn phần nhỏ nhất của bể là:",
    "options": [
      "24 m²",
      "64 m²",
      "48 m²",
      "36 m²"
    ],
    "correctIndex": 2,
    "hint": "Đặt cạnh đáy x, chiều cao h = 32/x²; bể không nắp nên chỉ tính một đáy và bốn mặt bên.",
    "explanation": "Bước 1 (kiến thức): bể không nắp có diện tích = đáy x² + 4 mặt bên 4xh, thể tích x²h = 32 ⇒ h = 32/x² (x > 0).\nBước 2: S(x) = x² + 4x·32/x² = x² + 128/x. S'(x) = 2x - 128/x² = 0 ⇔ x³ = 64 ⇔ x = 4. S' < 0 trên (0; 4) và S' > 0 trên (4; +∞) nên S nhỏ nhất tại x = 4.\nBước 3: S_min = 16 + 128/4 = 16 + 32 = 48 m² (khi h = 32/16 = 2 m).\nVì sao nhiễu sai: 64 m² là diện tích khi tính thêm nắp (2x² + 4xh = 32 + 32 = 64 tại x = 4), tức nhầm bể có nắp; 36 m² và 24 m² nhỏ hơn mức tối thiểu 48 m² nên không thể đạt được vì S(x) ≥ 48 với mọi x > 0.\nMẹo: bể không nắp đáy vuông tiết kiệm nhất khi h = x/2."
  },
  {
    "id": "M12_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vectơ trong không gian và các phép toán vectơ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hình hộp ABCD.A'B'C'D'. Theo quy tắc hình hộp, tổng các vectơ AB + AD + AA' bằng:",
    "options": [
      "Vectơ BD'",
      "Vectơ AC",
      "Vectơ CA'",
      "Vectơ AC'"
    ],
    "correctIndex": 3,
    "hint": "Quy tắc hình hộp: ba vectơ chung gốc A dọc theo ba cạnh có tổng là vectơ đường chéo xuất phát từ A.",
    "explanation": "Bước 1 (kiến thức): quy tắc hình hộp - nếu AB, AD, AA' là ba cạnh xuất phát từ đỉnh A của hình hộp ABCD.A'B'C'D' thì AB + AD + AA' = AC' (đường chéo của hình hộp đi qua A).\nBước 2: Ở mặt đáy ABCD là hình bình hành: AB + AD = AC. Vì AA' = CC' (hai cạnh bên bằng nhau và cùng hướng) nên (AB + AD) + AA' = AC + CC' = AC' (quy tắc ba điểm).\nBước 3: Vậy tổng bằng vectơ AC'.\nVì sao nhiễu sai: AC chỉ là tổng AB + AD (thiếu AA'); BD' không xuất phát từ A, có BD' = BA + BC + BB' khác tổng đã cho; CA' = -AC' là vectơ đối của kết quả đúng.\nMẹo: ba cạnh chung gốc cộng lại cho đường chéo chung gốc đó; đổi gốc thì phải đổi dấu các cạnh cho phù hợp."
  },
  {
    "id": "M12_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vectơ trong không gian và các phép toán vectơ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hình lập phương ABCD.A'B'C'D' có cạnh bằng a. Góc giữa hai vectơ AB và A'D' bằng:",
    "options": [
      "90°",
      "45°",
      "60°",
      "0°"
    ],
    "correctIndex": 0,
    "hint": "Vectơ A'D' cùng hướng và bằng vectơ AD; đưa hai vectơ về chung điểm đầu A.",
    "explanation": "Bước 1 (kiến thức): góc giữa hai vectơ trong không gian được xác định bằng cách đưa chúng về cùng điểm gốc (thay bằng các vectơ bằng chúng).\nBước 2: Mặt ADD'A' là hình vuông nên A'D' song song, cùng hướng và bằng AD, tức A'D' = AD. Vậy (AB, A'D') = (AB, AD).\nBước 3: ABCD là hình vuông nên AB ⊥ AD, suy ra góc giữa hai vectơ bằng 90°. Có thể kiểm tra bằng tích vô hướng: AB·A'D' = AB·AD = 0.\nVì sao nhiễu sai: 0° chỉ đúng khi hai vectơ cùng hướng (ví dụ AB và A'B'); 45° là góc giữa cạnh AB và đường chéo AC của mặt đáy; 60° là góc trong tam giác đều như ACB' (không liên quan hai vectơ này).\nMẹo: trong hình lập phương, hai cạnh chung đỉnh hoặc song song với hai cạnh chung đỉnh luôn tạo góc 0°, 90° hoặc 180°."
  },
  {
    "id": "M12_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vectơ trong không gian và các phép toán vectơ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong không gian, hai vectơ a và b đều khác vectơ-không thỏa mãn |a| = 3, |b| = 4 và góc giữa chúng bằng 60°. Tích vô hướng a·b bằng:",
    "options": [
      "12",
      "-6",
      "6√3",
      "6"
    ],
    "correctIndex": 3,
    "hint": "Sử dụng định nghĩa a·b = |a|·|b|·cos(a, b) và giá trị cos 60°.",
    "explanation": "Bước 1 (kiến thức): tích vô hướng của hai vectơ khác 0: a·b = |a|·|b|·cos(a, b), kết quả là một SỐ (không phải vectơ).\nBước 2: Thay số: a·b = 3·4·cos 60° = 12·(1/2) = 6.\nBước 3: Vậy a·b = 6. Kiểm tra dấu: góc nhọn nên tích vô hướng dương.\nVì sao nhiễu sai: -6 là kết quả khi dùng góc 120° (cos 120° = -1/2) - nhầm góc; 12 là khi quên nhân cos 60°; 6√3 là kết quả khi dùng sin 60° = √3/2 thay vì cos 60°.\nMẹo: nhớ bảng cos: 0° → 1, 60° → 1/2, 90° → 0, 120° → -1/2; tích vô hướng bằng 0 khi hai vectơ vuông góc."
  },
  {
    "id": "M12_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vectơ trong không gian và các phép toán vectơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tứ diện ABCD có G là trọng tâm tam giác BCD và M là điểm bất kì. Đẳng thức nào sau đây đúng?",
    "options": [
      "GB + GC + GD = AG",
      "AB + AC + AD = 2AG",
      "MB + MC + MD = 3MG",
      "MA + MB + MC = 3MG"
    ],
    "correctIndex": 2,
    "hint": "Dùng tính chất trọng tâm G của tam giác BCD: GB + GC + GD = 0, rồi chèn điểm G vào các vectơ.",
    "explanation": "Bước 1 (kiến thức): G là trọng tâm tam giác BCD ⇔ GB + GC + GD = 0 ⇔ với mọi điểm O: OB + OC + OD = 3OG.\nBước 2: Chèn điểm G: MB + MC + MD = (MG + GB) + (MG + GC) + (MG + GD) = 3MG + (GB + GC + GD) = 3MG + 0 = 3MG, đúng với mọi điểm M.\nBước 3: Vậy đẳng thức đúng là MB + MC + MD = 3MG.\nVì sao nhiễu sai: GB + GC + GD = 0 (không phải AG); MA + MB + MC = 3MG' với G' là trọng tâm tam giác ABC, không phải G; theo cùng cách chèn G ta có AB + AC + AD = 3AG (hệ số 3 chứ không phải 2).\nMẹo: tổng k vectơ từ một điểm M đến k đỉnh bằng k lần vectơ từ M đến trọng tâm của k đỉnh đó."
  },
  {
    "id": "M12_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vectơ trong không gian và các phép toán vectơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình lập phương ABCD.A'B'C'D' cạnh a. Độ dài của vectơ u = AB + AD + AA' bằng:",
    "options": [
      "2a",
      "a√3",
      "a√2",
      "3a"
    ],
    "correctIndex": 1,
    "hint": "Dùng quy tắc hình hộp để đưa u về một đường chéo, rồi tính độ dài đường chéo hình lập phương.",
    "explanation": "Bước 1 (kiến thức): quy tắc hình hộp cho AB + AD + AA' = AC'. Độ dài đường chéo của hình hộp chữ nhật kích thước a, b, c là √(a² + b² + c²).\nBước 2: Với hình lập phương cạnh a: |u| = |AC'| = √(a² + a² + a²) = √(3a²) = a√3. Cách khác: dùng tọa độ A(0; 0; 0), B(a; 0; 0), D(0; a; 0), A'(0; 0; a) thì u = (a; a; a) và |u| = a√3.\nBước 3: Vậy độ dài của u bằng a√3.\nVì sao nhiễu sai: a√2 là độ dài đường chéo của một MẶT (hình vuông cạnh a); 3a là tổng độ dài ba vectơ (|AB| + |AD| + |AA'|) - không dùng được vì ba vectơ không cùng phương; 2a không tương ứng với đại lượng hình học nào ở đây.\nMẹo: đường chéo lập phương = cạnh × √3; đường chéo mặt = cạnh × √2."
  },
  {
    "id": "M12_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vectơ trong không gian và các phép toán vectơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tứ diện đều ABCD cạnh a. Tích vô hướng AB·AC bằng:",
    "options": [
      "a²/2",
      "-a²/2",
      "a²√3/2",
      "a²"
    ],
    "correctIndex": 0,
    "hint": "Hai vectơ AB và AC chung gốc A; xác định góc ∠BAC của tam giác đều ABC.",
    "explanation": "Bước 1 (kiến thức): tích vô hướng AB·AC = |AB|·|AC|·cos(AB, AC), với hai vectơ chung gốc A thì góc giữa chúng là góc ∠BAC.\nBước 2: Tứ diện đều cạnh a có các mặt là tam giác đều cạnh a nên ∠BAC = 60°, |AB| = |AC| = a. Do đó AB·AC = a·a·cos 60° = a²/2.\nBước 3: Vậy AB·AC = a²/2.\nVì sao nhiễu sai: -a²/2 là kết quả khi nhầm góc 120° (góc giữa BA và AC, hai vectơ không chung gốc); a² ứng với cos = 1 (hai vectơ cùng hướng); a²√3/2 dùng sin 60° thay vì cos 60°.\nMẹo: hai vectơ chung gốc thì lấy góc của tam giác; nếu vectơ đầu-cuối nối tiếp phải lấy góc bù (180° trừ góc tam giác)."
  },
  {
    "id": "M12_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vectơ trong không gian và các phép toán vectơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tứ diện đều ABCD cạnh a. Góc giữa hai vectơ AB và CD bằng:",
    "options": [
      "45°",
      "120°",
      "60°",
      "90°"
    ],
    "correctIndex": 3,
    "hint": "Tính tích vô hướng AB·CD bằng cách viết CD = AD - AC.",
    "explanation": "Bước 1 (kiến thức): hai vectơ vuông góc ⇔ tích vô hướng bằng 0. Để tính AB·CD, ta chèn điểm A: CD = AD - AC.\nBước 2: AB·CD = AB·(AD - AC) = AB·AD - AB·AC. Trong tứ diện đều, ∠BAD = ∠BAC = 60° nên AB·AD = a²·cos 60° = a²/2 và AB·AC = a²/2.\nBước 3: AB·CD = a²/2 - a²/2 = 0 nên AB ⊥ CD, góc giữa hai vectơ bằng 90°. (Đây là tính chất quen thuộc: các cặp cạnh đối của tứ diện đều vuông góc nhau.)\nVì sao nhiễu sai: 60° và 120° là góc trong các mặt đều chứ không phải góc giữa hai cạnh đối (chéo nhau); 45° không xuất hiện trong tứ diện đều.\nMẹo: tứ diện đều có ba cặp cạnh đối đôi một vuông góc."
  },
  {
    "id": "M12_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vectơ trong không gian và các phép toán vectơ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hình lập phương ABCD.A'B'C'D' cạnh a. Góc giữa hai vectơ AC và DA' bằng:",
    "options": [
      "120°",
      "45°",
      "60°",
      "90°"
    ],
    "correctIndex": 0,
    "hint": "Chọn hệ trục tọa độ hoặc dùng tích vô hướng: tính cosin góc giữa AC và DA' từ AC·DA'.",
    "explanation": "Bước 1 (kiến thức): cos(u, v) = u·v/(|u|·|v|). Đặt hệ trục A(0; 0; 0), B(a; 0; 0), D(0; a; 0), A'(0; 0; a), khi đó C(a; a; 0).\nBước 2: AC = (a; a; 0), DA' = A' - D = (0; -a; a). Tích vô hướng AC·DA' = a·0 + a·(-a) + 0·a = -a². Độ dài |AC| = a√2 và |DA'| = a√2.\nBước 3: cos(AC, DA') = -a²/(a√2·a√2) = -1/2 nên góc giữa hai vectơ là 120°. (Cách hình học: DA' = CB' và ΔACB' đều nên ∠ACB' = 60°, góc giữa hai vectơ nối tiếp AC và CB' là 180° - 60° = 120°.)\nVì sao nhiễu sai: 60° là góc giữa hai ĐƯỜNG THẲNG AC và DA' (góc giữa đường thẳng luôn ≤ 90°) - bẫy phổ biến giữa vectơ và đường thẳng; 90° và 45° không khớp với cos = -1/2.\nMẹo: góc giữa hai vectơ có thể tù, còn góc giữa hai đường thẳng lấy theo |cos|."
  },
  {
    "id": "M12_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vectơ trong không gian và các phép toán vectơ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hai vectơ a, b thỏa mãn |a| = 2, |b| = 1 và góc giữa a và b bằng 120°. Độ dài của vectơ a + 2b bằng:",
    "options": [
      "2",
      "√6",
      "4",
      "2√3"
    ],
    "correctIndex": 0,
    "hint": "Tính bình phương độ vô hướng (a + 2b)² = |a|² + 4a·b + 4|b|² rồi lấy căn.",
    "explanation": "Bước 1 (kiến thức): |v|² = v·v, nên |a + 2b|² = a² + 4a·b + 4b² = |a|² + 4a·b + 4|b|².\nBước 2: a·b = |a|·|b|·cos 120° = 2·1·(-1/2) = -1. Thay vào: |a + 2b|² = 2² + 4·(-1) + 4·1² = 4 - 4 + 4 = 4.\nBước 3: |a + 2b| = √4 = 2.\nVì sao nhiễu sai: 4 là bình phương độ dài |a + 2b|² (quên lấy căn); 2√3 là kết quả khi nhầm góc 60° (a·b = +1 nên |a + 2b|² = 4 + 4 + 4 = 12); √6 là kết quả khi tính sai hệ số của a·b (dùng 2a·b thay vì 4a·b: 4 - 2 + 4 = 6).\nMẹo: không cộng độ dài trực tiếp |a| + 2|b| = 4 vì hai vectơ không cùng hướng; luôn bình phương rồi dùng tích vô hướng."
  },
  {
    "id": "M12_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vectơ trong không gian và các phép toán vectơ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho hình chóp S.ABCD có đáy là hình bình hành. Biết SA = 1, SB = 2, SC = 3, góc ASB = góc BSC = 60° và góc ASC = 90°. Độ dài cạnh SD bằng:",
    "options": [
      "2√2",
      "√6",
      "√5",
      "√10"
    ],
    "correctIndex": 1,
    "hint": "Với ABCD là hình bình hành, dùng SA + SC = SB + SD để biểu diễn SD, rồi bình phương vô hướng.",
    "explanation": "Bước 1 (kiến thức): ABCD là hình bình hành thì với mọi điểm S: SA + SC = SB + SD (hai đường chéo cắt nhau tại trung điểm chung). Suy ra SD = SA + SC - SB.\nBước 2: Bình phương vô hướng: SD² = SA² + SC² + SB² + 2(SA·SC - SA·SB - SC·SB). Tính: SA·SC = 1·3·cos 90° = 0; SA·SB = 1·2·cos 60° = 1; SC·SB = 3·2·cos 60° = 3.\nBước 3: SD² = 1 + 9 + 4 + 2(0 - 1 - 3) = 14 - 8 = 6 nên SD = √6.\nVì sao nhiễu sai: Nếu bỏ hết các tích vô hướng thì SD² = 14 (SD = √14), nếu nhầm dấu thành SD = SA + SB + SC thì SD² = 14 + 2(1 + 0 + 3) = 22; các giá trị √10, 2√2, √5 đều không khớp SD² = 6. Điều cần nhớ là dấu '-' trước SB làm đổi dấu các tích vô hướng có chứa SB.\nMẹo: sau khi viết SD = SA + SC - SB, liệt kê đủ 3 bình phương và 3 tích đôi (có dấu) rồi mới thay số."
  },
  {
    "id": "M12_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ trục tọa độ Oxyz và tọa độ của vectơ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong không gian Oxyz, cho vectơ u = 2i - 3j + k. Tọa độ của vectơ u là:",
    "options": [
      "(-2; 3; -1)",
      "(2; -3; 0)",
      "(2; 3; 1)",
      "(2; -3; 1)"
    ],
    "correctIndex": 3,
    "hint": "Vectơ u = xi + yj + zk có tọa độ (x; y; z): đọc hệ số của i, j, k (kể cả dấu).",
    "explanation": "Bước 1 (kiến thức): trong không gian Oxyz với ba vectơ đơn vị i, j, k, nếu u = x·i + y·j + z·k thì tọa độ của u là (x; y; z), duy nhất.\nBước 2: u = 2i - 3j + k = 2·i + (-3)·j + 1·k (hệ số của k là 1 khi ngầm hiểu). Do đó x = 2, y = -3, z = 1.\nBước 3: Tọa độ của u là (2; -3; 1).\nVì sao nhiễu sai: (-2; 3; -1) là tọa độ của vectơ ĐỐI -u; (2; -3; 0) bỏ sót k (cao độ khác 0); (2; 3; 1) sai dấu hệ số của j.\nMẹo: mỗi dấu trừ đứng trước i, j, k là dấu của tọa độ tương ứng; hệ số ngầm định của k là 1."
  },
  {
    "id": "M12_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ trục tọa độ Oxyz và tọa độ của vectơ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong không gian Oxyz, cho A(1; -2; 3) và B(3; 4; -1). Tọa độ trung điểm I của đoạn thẳng AB là:",
    "options": [
      "(2; 1; 1)",
      "(1; 3; -2)",
      "(4; 2; 2)",
      "(2; 3; 1)"
    ],
    "correctIndex": 0,
    "hint": "Tọa độ trung điểm là trung bình cộng các tọa độ tương ứng của hai đầu mút.",
    "explanation": "Bước 1 (kiến thức): trung điểm I của AB có tọa độ I = ((x_A + x_B)/2; (y_A + y_B)/2; (z_A + z_B)/2).\nBước 2: x_I = (1 + 3)/2 = 2; y_I = (-2 + 4)/2 = 1; z_I = (3 + (-1))/2 = 1.\nBước 3: I(2; 1; 1). Kiểm tra: IA = (-1; -3; 2), IB = (1; 3; -2) là hai vectơ đối nhau nên I đúng là trung điểm.\nVì sao nhiễu sai: (4; 2; 2) là A + B chưa chia 2; (2; 3; 1) sai tung độ do lấy giá trị tuyệt đối của y_A (|-2| + 4 = 6, chia 2 được 3); (1; 3; -2) là vectơ AB/2 hoặc lấy hiệu thay vì tổng (B - A = (2; 6; -4), chia 2 được (1; 3; -2)).\nMẹo: trung điểm dùng TỔNG chia 2, vectơ AB dùng HIỆU (B - A)."
  },
  {
    "id": "M12_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ trục tọa độ Oxyz và tọa độ của vectơ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong không gian Oxyz, cho A(1; 2; -1), B(2; 0; 3), C(0; 4; 4). Tọa độ trọng tâm G của tam giác ABC là:",
    "options": [
      "(1; 2; 2)",
      "(3; 6; 6)",
      "(1; -2; 2)",
      "(1; 2; 3)"
    ],
    "correctIndex": 0,
    "hint": "Trọng tâm có tọa độ là trung bình cộng tọa độ ba đỉnh.",
    "explanation": "Bước 1 (kiến thức): trọng tâm G của tam giác ABC: G = ((x_A + x_B + x_C)/3; (y_A + y_B + y_C)/3; (z_A + z_B + z_C)/3).\nBước 2: x_G = (1 + 2 + 0)/3 = 1; y_G = (2 + 0 + 4)/3 = 2; z_G = (-1 + 3 + 4)/3 = 6/3 = 2.\nBước 3: G(1; 2; 2). Kiểm tra: GA + GB + GC = (0; 0; -3) + (1; -2; 1) + (-1; 2; 2) = (0; 0; 0).\nVì sao nhiễu sai: (3; 6; 6) là tổng tọa độ chưa chia 3; (1; 2; 3) sai cao độ (tổng cao độ -1 + 3 + 4 = 6, chia 3 được 2 chứ không phải 3); (1; -2; 2) sai dấu tung độ.\nMẹo: trọng tâm chia cho 3 (ba đỉnh), trung điểm chia cho 2 (hai đầu mút)."
  },
  {
    "id": "M12_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ trục tọa độ Oxyz và tọa độ của vectơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong không gian Oxyz, cho hai vectơ a = (1; -2; 2) và b = (2; 1; -2). Giá trị của tích vô hướng a·b bằng:",
    "options": [
      "4",
      "0",
      "-4",
      "-2"
    ],
    "correctIndex": 2,
    "hint": "Dùng công thức tọa độ: nhân các tọa độ cùng vị trí rồi cộng lại.",
    "explanation": "Bước 1 (kiến thức): với a = (x₁; y₁; z₁), b = (x₂; y₂; z₂) thì a·b = x₁x₂ + y₁y₂ + z₁z₂.\nBước 2: a·b = 1·2 + (-2)·1 + 2·(-2) = 2 - 2 - 4 = -4.\nBước 3: Vậy a·b = -4 < 0, nên góc giữa hai vectơ là góc tù.\nVì sao nhiễu sai: 0 nếu hai vectơ vuông góc (không đúng ở đây, 2 - 2 = 0 chỉ là tổng hai số hạng đầu, còn thiếu số hạng thứ ba -4); 4 sai dấu của số hạng 2·(-2) (bị tính là +4); -2 do bỏ sót một số hạng hoặc cộng sai.\nMẹo: tích vô hướng là một số; đừng nhầm với tích có hướng (một vectơ)."
  },
  {
    "id": "M12_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ trục tọa độ Oxyz và tọa độ của vectơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Độ dài của vectơ u = (2; -1; 2) bằng:",
    "options": [
      "9",
      "5",
      "3",
      "√5"
    ],
    "correctIndex": 2,
    "hint": "|u| = √(x² + y² + z²); chú ý bình phương số âm thành số dương.",
    "explanation": "Bước 1 (kiến thức): độ dài vectơ u = (x; y; z) là |u| = √(x² + y² + z²).\nBước 2: |u| = √(2² + (-1)² + 2²) = √(4 + 1 + 4) = √9 = 3.\nBước 3: Vậy |u| = 3 (bộ ba (2; -1; 2) là 'bộ ba Pytago không gian' quen thuộc cho độ dài nguyên).\nVì sao nhiễu sai: 9 là |u|² (quên lấy căn); 5 là cộng nhầm độ dài 2 + 1 + 2 mà không bình phương; √5 là bỏ sót một số 2² (chỉ tính 4 + 1).\nMẹo: các bộ độ dài nguyên hay gặp: (1; 2; 2) → 3, (2; 3; 6) → 7, (2; 6; 9) → 11.\nKiểm tra: 3² = 9 = 4 + 1 + 4 nên √9 = 3 đúng; giá trị 9 chỉ là bình phương độ dài, không phải độ dài."
  },
  {
    "id": "M12_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ trục tọa độ Oxyz và tọa độ của vectơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình chiếu vuông góc của điểm M(3; -4; 5) lên mặt phẳng (Oxy) có tọa độ là:",
    "options": [
      "(0; -4; 5)",
      "(3; -4; 0)",
      "(0; 0; 5)",
      "(3; 0; 5)"
    ],
    "correctIndex": 1,
    "hint": "Mặt phẳng (Oxy) có phương trình z = 0; thành phần nào của M thay đổi khi chiếu vuông góc lên mặt phẳng đó?",
    "explanation": "Bước 1 (kiến thức): mặt phẳng (Oxy) là z = 0, mặt phẳng (Oxz) là y = 0, (Oyz) là x = 0. Hình chiếu vuông góc của M(x; y; z) lên (Oxy) là điểm cùng hoành độ, cùng tung độ và cao độ bằng 0.\nBước 2: M(3; -4; 5) có hình chiếu H(3; -4; 0). Kiểm tra: MH = (0; 0; -5) song song với trục Oz, vuông góc với mặt phẳng (Oxy).\nBước 3: Tọa độ hình chiếu là (3; -4; 0).\nVì sao nhiễu sai: (0; 0; 5) là hình chiếu lên trục Oz; (3; 0; 5) là hình chiếu lên mặt phẳng (Oxz); (0; -4; 5) là hình chiếu lên mặt phẳng (Oyz).\nMẹo: chiếu lên mặt phẳng nào thì 'xóa' (đặt bằng 0) tọa độ còn thiếu trong tên mặt phẳng; chiếu lên trục thì giữ lại đúng tọa độ của trục đó."
  },
  {
    "id": "M12_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ trục tọa độ Oxyz và tọa độ của vectơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm m để hai vectơ a = (1; 2; m) và b = (2; -3; 2) vuông góc với nhau.",
    "options": [
      "m = 2",
      "m = 4",
      "m = -2",
      "m = 1"
    ],
    "correctIndex": 0,
    "hint": "Hai vectơ vuông góc khi tích vô hướng bằng 0; lập phương trình ẩn m.",
    "explanation": "Bước 1 (kiến thức): a ⊥ b ⇔ a·b = 0 (với a, b khác 0).\nBước 2: a·b = 1·2 + 2·(-3) + m·2 = 2 - 6 + 2m = 2m - 4. Giải 2m - 4 = 0 ⇔ m = 2.\nBước 3: Vậy m = 2. Kiểm tra: a = (1; 2; 2), b = (2; -3; 2), a·b = 2 - 6 + 4 = 0 đúng.\nVì sao nhiễu sai: m = 4 là khi giải sai 2m - 4 = 0 thành m = 4 (quên chia cho 2); m = -2 do sai dấu khi chuyển vế; m = 1 không làm a·b = 0 (khi đó a·b = -2).\nMẹo: luôn thử lại bằng cách thay m vừa tìm vào tích vô hướng.\nLưu ý: a ⊥ b ⇔ a·b = 0 chỉ áp dụng khi cả hai vectơ khác vectơ không; ở đây a ≠ 0 và b ≠ 0 với mọi m nên điều kiện tích vô hướng bằng 0 là đủ."
  },
  {
    "id": "M12_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ trục tọa độ Oxyz và tọa độ của vectơ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong không gian Oxyz, cho ba điểm A(1; 0; 2), B(3; 2; -1), C(0; 1; 4). Tìm tọa độ điểm D để ABCD là hình bình hành.",
    "options": [
      "(-2; -1; 7)",
      "(4; 3; 1)",
      "(-2; 1; 7)",
      "(2; 1; -7)"
    ],
    "correctIndex": 0,
    "hint": "ABCD là hình bình hành (thứ tự đỉnh A, B, C, D) ⇔ AB = DC; gọi D(x; y; z) và so sánh tọa độ.",
    "explanation": "Bước 1 (kiến thức): tứ giác ABCD là hình bình hành ⇔ AB = DC (hai cạnh đối AB và DC song song, cùng hướng và bằng nhau). Tương đương: trung điểm AC trùng trung điểm BD.\nBước 2: AB = (3 - 1; 2 - 0; -1 - 2) = (2; 2; -3). Gọi D(x; y; z) thì DC = (0 - x; 1 - y; 4 - z). Đồng nhất: -x = 2 ⇒ x = -2; 1 - y = 2 ⇒ y = -1; 4 - z = -3 ⇒ z = 7. Vậy D(-2; -1; 7).\nBước 3: Kiểm tra bằng trung điểm: trung điểm AC = (1/2; 1/2; 3), trung điểm BD = ((3 - 2)/2; (2 - 1)/2; (-1 + 7)/2) = (1/2; 1/2; 3) trùng nhau.\nVì sao nhiễu sai: với (4; 3; 1) thì DC = (-4; -2; 3) ≠ AB; với (2; 1; -7) thì DC = (-2; 0; 11) ≠ AB (là điểm đối xứng của D qua gốc O); với (-2; 1; 7) thì DC = (2; 0; -3) ≠ AB (sai dấu tung độ).\nMẹo: quy tắc nhanh với thứ tự A, B, C, D: D = A + C - B."
  },
  {
    "id": "M12_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ trục tọa độ Oxyz và tọa độ của vectơ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cosin của góc giữa hai vectơ a = (1; 2; 2) và b = (2; 2; -1) bằng:",
    "options": [
      "2/3",
      "1/3",
      "-4/9",
      "4/9"
    ],
    "correctIndex": 3,
    "hint": "Dùng cos(a, b) = a·b/(|a|·|b|): tính tích vô hướng và hai độ dài.",
    "explanation": "Bước 1 (kiến thức): cos(a, b) = (a·b)/(|a|·|b|) với a, b khác 0; góc giữa hai vectơ thuộc [0°; 180°].\nBước 2: a·b = 1·2 + 2·2 + 2·(-1) = 2 + 4 - 2 = 4. |a| = √(1 + 4 + 4) = 3; |b| = √(4 + 4 + 1) = 3.\nBước 3: cos(a, b) = 4/(3·3) = 4/9 (≈ 0,444 nên góc ≈ 63,6°, góc nhọn).\nVì sao nhiễu sai: -4/9 là sai dấu của tích vô hướng (ở đây a·b = 4 > 0 nên góc nhọn, cos dương); 1/3 và 2/3 là kết quả khi chia sai mẫu số (chia cho 12 hoặc 6 thay vì 9, hoặc chia tích vô hướng cho |a| + |b|).\nMẹo: mẫu số là TÍCH hai độ dài |a|·|b| = 9, không phải tổng 3 + 3."
  },
  {
    "id": "M12_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ trục tọa độ Oxyz và tọa độ của vectơ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điểm đối xứng với điểm M(2; -3; 4) qua trục Ox có tọa độ là:",
    "options": [
      "(2; 3; -4)",
      "(-2; 3; -4)",
      "(2; 0; 0)",
      "(-2; -3; 4)"
    ],
    "correctIndex": 0,
    "hint": "Hình chiếu của M lên trục Ox là điểm H, và điểm đối xứng M' thỏa H là trung điểm của MM'.",
    "explanation": "Bước 1 (kiến thức): điểm M' đối xứng với M qua trục Ox khi trục Ox là đường trung trực của MM', tức hình chiếu H của M lên Ox là trung điểm của MM'.\nBước 2: Hình chiếu của M(2; -3; 4) lên Ox là H(2; 0; 0). Vì H là trung điểm của MM' nên M' = 2H - M = (4 - 2; 0 + 3; 0 - 4) = (2; 3; -4).\nBước 3: Vậy điểm đối xứng là M'(2; 3; -4): giữ nguyên hoành độ, đổi dấu tung độ và cao độ.\nVì sao nhiễu sai: (2; 0; 0) chính là hình chiếu H của M lên Ox, không phải điểm đối xứng; (-2; 3; -4) đổi dấu cả x và z là nhầm lẫn (điểm đối xứng qua Oy là (-2; -3; -4)); (-2; -3; 4) là điểm đối xứng qua trục Oz.\nMẹo: đối xứng qua trục Ox giữ x, qua Oy giữ y, qua Oz giữ z (hai tọa độ còn lại đổi dấu); đối xứng qua mặt phẳng (Oxy) chỉ đổi dấu z."
  },
  {
    "id": "M12_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tích có hướng của hai vectơ và ứng dụng tính diện tích, thể tích",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong không gian Oxyz, tích có hướng [a, b] của hai vectơ a = (1; 0; 2) và b = (0; 1; -1) có tọa độ là:",
    "options": [
      "(1; 1; 1)",
      "(2; -1; -1)",
      "(-2; -1; 1)",
      "(-2; 1; 1)"
    ],
    "correctIndex": 3,
    "hint": "Tính từng định thức cấp 2 theo công thức [a, b] = (y₁z₂ - z₁y₂; z₁x₂ - x₁z₂; x₁y₂ - y₁x₂).",
    "explanation": "Bước 1 (kiến thức): với a = (a₁; a₂; a₃), b = (b₁; b₂; b₃): [a, b] = (a₂b₃ - a₃b₂; a₃b₁ - a₁b₃; a₁b₂ - a₂b₁). Kết quả là một vectơ vuông góc với cả a và b.\nBước 2: Thay a = (1; 0; 2), b = (0; 1; -1): hoành độ = 0·(-1) - 2·1 = -2; tung độ = 2·0 - 1·(-1) = 1; cao độ = 1·1 - 0·0 = 1. Vậy [a, b] = (-2; 1; 1).\nBước 3: Kiểm tra vuông góc: [a, b]·a = -2 + 0 + 2 = 0 và [a, b]·b = 0 + 1 - 1 = 0, đúng.\nVì sao nhiễu sai: (2; -1; -1) là vectơ đối, tức [b, a] (đảo thứ tự); (-2; -1; 1) sai dấu ở tung độ; (1; 1; 1) không vuông góc với a (tích vô hướng với a bằng 3).\nMẹo: tích có hướng phản đối xứng: [a, b] = -[b, a]; luôn thử lại bằng điều kiện vuông góc."
  },
  {
    "id": "M12_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tích có hướng của hai vectơ và ứng dụng tính diện tích, thể tích",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công thức tính diện tích tam giác ABC trong không gian Oxyz là:",
    "options": [
      "S = 1/2 |AB·AC|",
      "S = |[AB, AC]|",
      "S = 1/6 |[AB, AC]|",
      "S = 1/2 |[AB, AC]|"
    ],
    "correctIndex": 3,
    "hint": "|[AB, AC]| là diện tích hình bình hành dựng trên AB và AC; tam giác bằng bao nhiêu phần của hình bình hành đó?",
    "explanation": "Bước 1 (kiến thức): độ dài tích có hướng |[AB, AC]| = |AB|·|AC|·sin A bằng diện tích hình bình hành dựng trên hai cạnh AB, AC.\nBước 2: Tam giác ABC có diện tích bằng một nửa hình bình hành đó, vì S = 1/2·|AB|·|AC|·sin A.\nBước 3: Vậy S = 1/2 |[AB, AC]|.\nVì sao nhiễu sai: S = |[AB, AC]| là diện tích hình bình hành (chưa chia 2); 1/6 |[AB, AC]| không có ý nghĩa - số 1/6 là hệ số trong công thức THỂ TÍCH tứ diện V = 1/6 |[AB, AC]·AD|; 1/2 |AB·AC| dùng tích vô hướng (cho |AB||AC||cos A|) chứ không phải sin A.\nMẹo: tích có hướng ↔ sin ↔ diện tích; tích vô hướng ↔ cos ↔ hình chiếu."
  },
  {
    "id": "M12_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tích có hướng của hai vectơ và ứng dụng tính diện tích, thể tích",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điều kiện cần và đủ để ba vectơ a, b, c đồng phẳng là:",
    "options": [
      "[a, b] = 0",
      "[a, b]·c = 0",
      "a·b + b·c = 0",
      "[a, b]·c ≠ 0"
    ],
    "correctIndex": 1,
    "hint": "Ba vectơ đồng phẳng khi khối hộp dựng trên chúng bị 'dẹt', tức thể tích bằng 0.",
    "explanation": "Bước 1 (kiến thức): |[a, b]·c| (tích hỗn tạp) là thể tích khối hộp dựng trên ba vectơ a, b, c.\nBước 2: Ba vectơ đồng phẳng khi và chỉ khi khối hộp dẹt về mặt phẳng, tức thể tích bằng 0, hay [a, b]·c = 0. Về mặt vectơ: [a, b] vuông góc với mặt phẳng chứa a, b nên [a, b]·c = 0 ⇔ c nằm trong mặt phẳng đó.\nBước 3: Vậy điều kiện cần và đủ là [a, b]·c = 0.\nVì sao nhiễu sai: [a, b] = 0 chỉ nói a, b cùng phương - đủ nhưng KHÔNG cần (a, b có thể không cùng phương mà vẫn đồng phẳng với c); [a, b]·c ≠ 0 là điều kiện KHÔNG đồng phẳng; a·b + b·c = 0 là tích vô hướng, không liên quan đến tính đồng phẳng.\nMẹo: đồng phẳng ↔ tích hỗn tạp bằng 0 ↔ định thức 3×3 của ba vectơ bằng 0."
  },
  {
    "id": "M12_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tích có hướng của hai vectơ và ứng dụng tính diện tích, thể tích",
    "category": "application",
    "difficulty": "medium",
    "question": "Diện tích tam giác ABC với A(1; 0; 0), B(0; 2; 0), C(0; 0; 3) bằng:",
    "options": [
      "√14/2",
      "6",
      "7/2",
      "7"
    ],
    "correctIndex": 2,
    "hint": "Tính AB, AC, tích có hướng [AB, AC] rồi lấy một nửa độ dài của nó.",
    "explanation": "Bước 1 (kiến thức): S_ABC = 1/2 |[AB, AC]|, với [a, b] = (a₂b₃ - a₃b₂; a₃b₁ - a₁b₃; a₁b₂ - a₂b₁).\nBước 2: AB = (-1; 2; 0), AC = (-1; 0; 3). [AB, AC] = (2·3 - 0·0; 0·(-1) - (-1)·3; (-1)·0 - 2·(-1)) = (6; 3; 2). Độ dài |[AB, AC]| = √(36 + 9 + 4) = √49 = 7.\nBước 3: S = 7/2 = 3,5. (Kiểm tra bằng công thức đoạn chắn: mặt phẳng x/1 + y/2 + z/3 = 1, diện tích tam giác chắn trục bằng 1/2·√(a²b² + b²c² + c²a²) = 1/2·√(4 + 36 + 9) = 7/2.)\nVì sao nhiễu sai: 7 là chưa nhân 1/2 (diện tích hình bình hành); 6 chỉ là một tọa độ của [AB, AC] (chưa lấy độ dài); √14/2 không khớp với |[AB, AC]| = 7 (xuất hiện khi tính sai tích có hướng).\nMẹo: các số 6; 3; 2 của tích có hướng tương ứng 6 = bc, 3 = ac, 2 = ab với a = 1, b = 2, c = 3."
  },
  {
    "id": "M12_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tích có hướng của hai vectơ và ứng dụng tính diện tích, thể tích",
    "category": "application",
    "difficulty": "medium",
    "question": "Thể tích khối tứ diện OABC với O(0; 0; 0), A(3; 0; 0), B(0; 4; 0), C(0; 0; 5) bằng:",
    "options": [
      "60",
      "30",
      "20",
      "10"
    ],
    "correctIndex": 3,
    "hint": "Dùng V = 1/6 |[OA, OB]·OC| (hoặc 1/6 tích ba cạnh vuông góc đôi một).",
    "explanation": "Bước 1 (kiến thức): thể tích tứ diện OABC là V = 1/6 |[OA, OB]·OC| (một phần sáu thể tích khối hộp dựng trên OA, OB, OC).\nBước 2: [OA, OB] = (0·0 - 0·4; 0·0 - 3·0; 3·4 - 0·0) = (0; 0; 12). Do đó [OA, OB]·OC = 0 + 0 + 12·5 = 60.\nBước 3: V = 1/6·60 = 10. (Cách nhanh vì OA ⊥ OB ⊥ OC: V = 1/3·S_OAB·OC = 1/3·(1/2·3·4)·5 = 10.)\nVì sao nhiễu sai: 60 là thể tích khối hộp chữ nhật 3×4×5 (chưa chia 6); 30 = 1/2 của 60, tức nhầm hệ số 1/2 thay vì 1/6; 20 = 1/3 của 60, nhầm công thức thể tích hình chóp mà quên diện tích đáy là 1/2·3·4.\nMẹo: tứ diện vuông tại O có V = OA·OB·OC/6."
  },
  {
    "id": "M12_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tích có hướng của hai vectơ và ứng dụng tính diện tích, thể tích",
    "category": "application",
    "difficulty": "medium",
    "question": "Diện tích hình bình hành ABCD biết A(1; 1; 0), B(2; 3; 1), D(3; 2; 2) bằng:",
    "options": [
      "√14",
      "5",
      "3√2",
      "3√2/2"
    ],
    "correctIndex": 2,
    "hint": "Diện tích hình bình hành ABCD bằng độ dài tích có hướng của hai cạnh kề AB và AD.",
    "explanation": "Bước 1 (kiến thức): diện tích hình bình hành dựng trên hai cạnh kề AB, AD là S = |[AB, AD]| (không có hệ số 1/2, vì 1/2 chỉ dùng cho tam giác).\nBước 2: AB = (1; 2; 1), AD = (2; 1; 2). [AB, AD] = (2·2 - 1·1; 1·2 - 1·2; 1·1 - 2·2) = (3; 0; -3). Độ dài = √(9 + 0 + 9) = √18 = 3√2.\nBước 3: S = 3√2 ≈ 4,24. Kiểm tra: |AB| = √6, |AD| = 3, AB·AD = 2 + 2 + 2 = 6 nên cos A = 6/(3√6) = 2/√6, sin A = √(1 - 4/6) = 1/√3, S = |AB|·|AD|·sin A = √6·3/√3 = 3√2 đúng.\nVì sao nhiễu sai: 3√2/2 là diện tích tam giác ABD (một nửa hình bình hành); √14 và 5 không khớp với độ dài |(3; 0; -3)| = √18 (chúng xuất hiện khi tính sai các thành phần của tích có hướng).\nMẹo: hình bình hành = |tích có hướng|; tam giác = một nửa."
  },
  {
    "id": "M12_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tích có hướng của hai vectơ và ứng dụng tính diện tích, thể tích",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm m để bốn điểm A(1; 0; 1), B(2; 1; 0), C(0; 1; 2), D(1; 2; m) đồng phẳng.",
    "options": [
      "m = 0",
      "m = 1",
      "m = 2",
      "m = -1"
    ],
    "correctIndex": 1,
    "hint": "Bốn điểm A, B, C, D đồng phẳng khi ba vectơ AB, AC, AD đồng phẳng, tức tích hỗn tạp [AB, AC]·AD = 0.",
    "explanation": "Bước 1 (kiến thức): A, B, C, D đồng phẳng ⇔ AB, AC, AD đồng phẳng ⇔ [AB, AC]·AD = 0 (thể tích tứ diện ABCD bằng 0).\nBước 2: AB = (1; 1; -1), AC = (-1; 1; 1), AD = (0; 2; m - 1). [AB, AC] = (1·1 - (-1)·1; (-1)·(-1) - 1·1; 1·1 - 1·(-1)) = (2; 0; 2).\nBước 3: [AB, AC]·AD = 2·0 + 0·2 + 2·(m - 1) = 2(m - 1) = 0 ⇔ m = 1. Kiểm tra: D(1; 2; 1) thỏa phương trình mặt phẳng (ABC): vectơ pháp tuyến (1; 0; 1) nên x + z = 2; D: 1 + 1 = 2 đúng.\nVì sao nhiễu sai: m = 2, m = 0, m = -1 cho cao độ của D lần lượt 2, 0, -1, không thỏa x + z = 2 (khi đó x + z = 3, 1, 0).\nMẹo: một khi có pháp tuyến n của (ABC), điều kiện thuộc mặt phẳng chính là n·(vectơ từ A tới D) = 0."
  },
  {
    "id": "M12_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tích có hướng của hai vectơ và ứng dụng tính diện tích, thể tích",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho ba vectơ a = (1; 1; 0), b = (0; 1; 1), c = (1; 0; 1). Thể tích khối hộp dựng trên ba vectơ đó là:",
    "options": [
      "2",
      "1",
      "6",
      "1/3"
    ],
    "correctIndex": 0,
    "hint": "Thể tích khối hộp dựng trên ba vectơ bằng giá trị tuyệt đối của tích hỗn tạp [a, b]·c.",
    "explanation": "Bước 1 (kiến thức): thể tích khối hộp dựng trên ba vectơ a, b, c là V = |[a, b]·c| (chính là giá trị tuyệt đối của định thức 3×3 ghép từ ba vectơ).\nBước 2: [a, b] = (1·1 - 0·1; 0·0 - 1·1; 1·1 - 1·0) = (1; -1; 1). Tích hỗn tạp [a, b]·c = 1·1 + (-1)·0 + 1·1 = 2.\nBước 3: V = |2| = 2. Kiểm tra bằng định thức: |1 1 0; 0 1 1; 1 0 1| = 1(1·1 - 1·0) - 1(0·1 - 1·1) + 0 = 1 + 1 = 2.\nVì sao nhiễu sai: 1/3 hay 1 không khớp (1/6 hoặc 1/3 chỉ xuất hiện trong thể tích tứ diện/hình chóp; tứ diện dựng trên ba vectơ này có V = 2/6 = 1/3); 6 là bội của 2 do nhầm với hệ số 6 trong 1/6.\nMẹo: hộp = |tích hỗn tạp|; tứ diện = hộp/6; lăng trụ tam giác = hộp/2."
  },
  {
    "id": "M12_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tích có hướng của hai vectơ và ứng dụng tính diện tích, thể tích",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khoảng cách từ điểm M(1; 2; 3) đến đường thẳng đi qua A(0; 0; 0) có vectơ chỉ phương u = (1; 1; 1) bằng:",
    "options": [
      "√2",
      "√6",
      "√3",
      "2"
    ],
    "correctIndex": 0,
    "hint": "Dùng công thức d(M, Δ) = |[AM, u]|/|u| với A là điểm trên đường thẳng.",
    "explanation": "Bước 1 (kiến thức): khoảng cách từ M đến đường thẳng Δ đi qua A với vectơ chỉ phương u là d = |[AM, u]|/|u| (diện tích hình bình hành chia cho đáy |u| bằng đường cao).\nBước 2: AM = (1; 2; 3), u = (1; 1; 1). [AM, u] = (2·1 - 3·1; 3·1 - 1·1; 1·1 - 2·1) = (-1; 2; -1), |[AM, u]| = √(1 + 4 + 1) = √6; |u| = √3.\nBước 3: d = √6/√3 = √2. Kiểm tra bằng hình chiếu: H = t·(1; 1; 1) với t = AM·u/|u|² = 6/3 = 2 nên H(2; 2; 2); MH = (1; 0; -1), |MH| = √2.\nVì sao nhiễu sai: √6 là |[AM, u]| chưa chia cho |u|; √3 là |u| hoặc nhầm; 2 không phải là độ dài MH = √2 vừa kiểm tra (hình chiếu H(2; 2; 2)).\nMẹo: có hai cách: tích có hướng (nhanh) hoặc tìm hình chiếu vuông góc H rồi tính MH."
  },
  {
    "id": "M12_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tích có hướng của hai vectơ và ứng dụng tính diện tích, thể tích",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho tứ diện ABCD với A(1; 1; 1), B(2; 0; 2), C(-1; -1; 0), D(0; 3; 3). Độ dài đường cao hạ từ D của tứ diện là:",
    "options": [
      "√26",
      "√26/2",
      "3",
      "2√13"
    ],
    "correctIndex": 1,
    "hint": "Đường cao hạ từ D bằng 3V/S_ABC = |[AB, AC]·AD|/|[AB, AC]|.",
    "explanation": "Bước 1 (kiến thức): V = 1/6 |[AB, AC]·AD| và S_ABC = 1/2 |[AB, AC]|, mà V = 1/3·S_ABC·h nên h = 3V/S_ABC = |[AB, AC]·AD|/|[AB, AC]| (chính là khoảng cách từ D đến mặt phẳng (ABC)).\nBước 2: AB = (1; -1; 1), AC = (-2; -2; -1), AD = (-1; 2; 2). [AB, AC] = ((-1)(-1) - 1·(-2); 1·(-2) - 1·(-1); 1·(-2) - (-1)(-2)) = (3; -1; -4), |[AB, AC]| = √(9 + 1 + 16) = √26. Tích hỗn tạp: [AB, AC]·AD = 3(-1) + (-1)(2) + (-4)(2) = -3 - 2 - 8 = -13.\nBước 3: h = 13/√26 = √26/2 (vì 13/√26 = 13√26/26 = √26/2). Kiểm tra bằng phương trình mặt phẳng: 3(x - 1) - (y - 1) - 4(z - 1) = 0 ⇔ 3x - y - 4z + 2 = 0; d(D, (ABC)) = |0 - 3 - 12 + 2|/√26 = 13/√26.\nVì sao nhiễu sai: √26 là |[AB, AC]| (chưa dùng đến AD); 3 và 2√13 không khớp với 13/√26 ≈ 2,55 (2√13 ≈ 7,2, còn 3 là giá trị làm tròn gần nhưng sai).\nMẹo: nhớ rút gọn 13/√26 = √26/2 bằng cách nhân tử và mẫu với √26."
  },
  {
    "id": "M12_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt phẳng trong không gian Oxyz",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong không gian Oxyz, một vectơ pháp tuyến của mặt phẳng (P): 2x - 3y + z - 5 = 0 là:",
    "options": [
      "n = (2; -3; -5)",
      "n = (2; -3; 1)",
      "n = (-3; 1; -5)",
      "n = (2; 3; 1)"
    ],
    "correctIndex": 1,
    "hint": "Với mặt phẳng dạng tổng quát Ax + By + Cz + D = 0, vectơ pháp tuyến lấy từ các hệ số của x, y, z (không lấy D).",
    "explanation": "Bước 1 (kiến thức): mặt phẳng (P): Ax + By + Cz + D = 0 (A² + B² + C² > 0) có một vectơ pháp tuyến là n = (A; B; C); mọi vectơ k·n (k ≠ 0) cũng là vectơ pháp tuyến.\nBước 2: Viết (P) dưới dạng 2x + (-3)y + 1·z + (-5) = 0, nên A = 2, B = -3, C = 1 và D = -5.\nBước 3: Vậy n = (2; -3; 1). Có thể kiểm tra: với hai điểm bất kì M, N thuộc (P) ta có n·MN = 0.\nVì sao nhiễu sai: (2; 3; 1) sai dấu hệ số của y; (2; -3; -5) lấy nhầm hệ số tự do D thay cho hệ số của z; (-3; 1; -5) bỏ hệ số của x và lấy thêm D, dịch chuyển sai vị trí.\nMẹo: vectơ pháp tuyến chỉ phụ thuộc ba hệ số của x, y, z; hệ số tự do D chỉ quyết định vị trí mặt phẳng so với gốc O."
  },
  {
    "id": "M12_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt phẳng trong không gian Oxyz",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mặt phẳng đi qua điểm M(1; 2; -1) và có vectơ pháp tuyến n = (2; -1; 3) có phương trình là:",
    "options": [
      "2x - y + 3z - 3 = 0",
      "2x - y + 3z + 3 = 0",
      "x + 2y - z + 3 = 0",
      "2x - y + 3z + 1 = 0"
    ],
    "correctIndex": 1,
    "hint": "Dùng A(x - x₀) + B(y - y₀) + C(z - z₀) = 0, chú ý dấu khi z₀ = -1.",
    "explanation": "Bước 1 (kiến thức): mặt phẳng đi qua M(x₀; y₀; z₀) với vectơ pháp tuyến n = (A; B; C) có phương trình A(x - x₀) + B(y - y₀) + C(z - z₀) = 0.\nBước 2: 2(x - 1) - 1(y - 2) + 3(z - (-1)) = 0 ⇔ 2x - 2 - y + 2 + 3z + 3 = 0 ⇔ 2x - y + 3z + 3 = 0.\nBước 3: Kiểm tra: thay M(1; 2; -1): 2 - 2 - 3 + 3 = 0 đúng.\nVì sao nhiễu sai: hằng số -3 xuất hiện khi lấy z + 1 thành z - 1 (nhầm dấu của z₀ = -1: 3(z - 1) cho -3); hằng số +1 do tính sai tổng -2 + 2 + 3; phương án x + 2y - z + 3 = 0 đảo vai trò tọa độ điểm M với vectơ pháp tuyến (dùng M làm vectơ pháp tuyến).\nMẹo: tính hằng số D = -(A·x₀ + B·y₀ + C·z₀) = -(2 - 2 - 3) = 3 rồi đối chiếu."
  },
  {
    "id": "M12_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt phẳng trong không gian Oxyz",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phương trình mặt phẳng theo đoạn chắn đi qua ba điểm A(2; 0; 0), B(0; -3; 0), C(0; 0; 4) là:",
    "options": [
      "2x - 3y + 4z = 1",
      "x/2 - y/3 + z/4 = 1",
      "x/2 + y/3 + z/4 = 1",
      "x/2 - y/3 + z/4 = 0"
    ],
    "correctIndex": 1,
    "hint": "Mặt phẳng đi qua (a; 0; 0), (0; b; 0), (0; 0; c) có phương trình x/a + y/b + z/c = 1; chú ý b âm.",
    "explanation": "Bước 1 (kiến thức): mặt phẳng cắt các trục tọa độ tại A(a; 0; 0), B(0; b; 0), C(0; 0; c) (abc ≠ 0) có phương trình đoạn chắn x/a + y/b + z/c = 1.\nBước 2: Với a = 2, b = -3, c = 4: x/2 + y/(-3) + z/4 = 1 ⇔ x/2 - y/3 + z/4 = 1. Quy đồng: 6x - 4y + 3z = 12.\nBước 3: Kiểm tra: A: 2/2 = 1; B: -(-3)/3 = 1; C: 4/4 = 1, đều thỏa.\nVì sao nhiễu sai: vế phải bằng 0 làm mặt phẳng đi qua gốc O, nhưng A cho 2/2 = 1 ≠ 0 nên A không thuộc mặt phẳng đó; x/2 + y/3 + z/4 = 1 bỏ dấu âm của b = -3 (điểm B(0; -3; 0) cho -3/3 = -1 ≠ 1); 2x - 3y + 4z = 1 viết tích thay vì chia cho đoạn chắn.\nMẹo: vế phải của phương trình đoạn chắn luôn là 1; đoạn chắn âm thì dấu của số hạng tương ứng đổi."
  },
  {
    "id": "M12_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt phẳng trong không gian Oxyz",
    "category": "application",
    "difficulty": "medium",
    "question": "Mặt phẳng (Oyz) trong hệ tọa độ Oxyz có phương trình là:",
    "options": [
      "z = 0",
      "y + z = 0",
      "y = 0",
      "x = 0"
    ],
    "correctIndex": 3,
    "hint": "Mọi điểm của (Oyz) đều thuộc cả hai trục Oy và Oz; xem điểm nào có tọa độ không đổi.",
    "explanation": "Bước 1 (kiến thức): mặt phẳng tọa độ (Oyz) chứa trục Oy và trục Oz, nên vuông góc với trục Ox và đi qua gốc O(0; 0; 0).\nBước 2: Vectơ pháp tuyến của (Oyz) là i = (1; 0; 0). Phương trình: 1(x - 0) + 0(y - 0) + 0(z - 0) = 0 ⇔ x = 0. Mọi điểm (0; y; z) thuộc (Oyz), ví dụ (0; 5; -2).\nBước 3: Phương trình của (Oyz) là x = 0.\nVì sao nhiễu sai: y = 0 là phương trình mặt phẳng (Oxz); z = 0 là phương trình mặt phẳng (Oxy); y + z = 0 là mặt phẳng chứa trục Ox (đi qua O và nhận (0; 1; 1) làm pháp tuyến), không phải mặt phẳng tọa độ.\nMẹo: mặt phẳng tọa độ nào có tên chứa hai trục thì tọa độ còn lại bằng 0: (Oyz) ⇒ x = 0, (Oxz) ⇒ y = 0, (Oxy) ⇒ z = 0."
  },
  {
    "id": "M12_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt phẳng trong không gian Oxyz",
    "category": "application",
    "difficulty": "medium",
    "question": "Mặt phẳng trung trực của đoạn thẳng AB với A(1; -2; 3) và B(3; 2; -1) có phương trình là:",
    "options": [
      "x + 2y - 2z + 2 = 0",
      "2x + 4y - 4z + 1 = 0",
      "x + 2y - 2z - 2 = 0",
      "x + 2y - 2z = 0"
    ],
    "correctIndex": 3,
    "hint": "Mặt phẳng trung trực đi qua trung điểm I của AB và nhận vectơ AB làm vectơ pháp tuyến.",
    "explanation": "Bước 1 (kiến thức): mặt phẳng trung trực của AB là mặt phẳng vuông góc với AB tại trung điểm I; nó nhận AB (hoặc vectơ cùng phương) làm vectơ pháp tuyến.\nBước 2: I = ((1 + 3)/2; (-2 + 2)/2; (3 - 1)/2) = (2; 0; 1). AB = (2; 4; -4) = 2(1; 2; -2), chọn n = (1; 2; -2). Phương trình: 1(x - 2) + 2(y - 0) - 2(z - 1) = 0 ⇔ x + 2y - 2z = 0.\nBước 3: Kiểm tra: A có x + 2y - 2z = 1 - 4 - 6 = -9, B có 3 + 4 + 2 = 9 (hai giá trị đối nhau nên A, B đối xứng qua mặt phẳng); O thuộc mặt phẳng này.\nVì sao nhiễu sai: x + 2y - 2z + 2 = 0, x + 2y - 2z - 2 = 0 và 2x + 4y - 4z + 1 = 0 cùng hướng pháp tuyến nhưng không đi qua I(2; 0; 1): thay I vào vế trái, phương án đúng cho 2 + 0 - 2 = 0, còn các phương án kia lần lượt cho 2, -2 và 1 (khác 0).\nMẹo: với mặt phẳng trung trực, có thể dùng điều kiện MA = MB ⇔ MA² = MB² để viết phương trình nhanh."
  },
  {
    "id": "M12_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt phẳng trong không gian Oxyz",
    "category": "application",
    "difficulty": "medium",
    "question": "Mặt phẳng đi qua ba điểm A(1; 0; 0), B(1; 2; 0), C(0; 0; 3) có phương trình là:",
    "options": [
      "3x - z - 3 = 0",
      "3x + y + z - 3 = 0",
      "3x + z - 3 = 0",
      "x + 3z - 3 = 0"
    ],
    "correctIndex": 2,
    "hint": "Dùng tích có hướng [AB, AC] làm vectơ pháp tuyến rồi viết phương trình qua A.",
    "explanation": "Bước 1 (kiến thức): mặt phẳng (ABC) có vectơ pháp tuyến n = [AB, AC] (với A, B, C không thẳng hàng).\nBước 2: AB = (0; 2; 0), AC = (-1; 0; 3). [AB, AC] = (2·3 - 0·0; 0·(-1) - 0·3; 0·0 - 2·(-1)) = (6; 0; 2) = 2(3; 0; 1), chọn n = (3; 0; 1). Qua A(1; 0; 0): 3(x - 1) + 0·y + 1·z = 0 ⇔ 3x + z - 3 = 0.\nBước 3: Kiểm tra cả ba điểm: A: 3 - 3 = 0; B(1; 2; 0): 3 + 0 - 3 = 0; C(0; 0; 3): 0 + 3 - 3 = 0.\nVì sao nhiễu sai: x + 3z - 3 = 0 đảo hai hệ số 3 và 1 (khi đó B cho 1 - 3 = -2 ≠ 0 hoặc A cho -2); 3x - z - 3 = 0 sai dấu của z (C cho -6 ≠ 0); 3x + y + z - 3 = 0 có thêm hệ số y nên B cho 3 + 2 - 3 = 2 ≠ 0.\nMẹo: AB nằm hoàn toàn theo trục Oy nên pháp tuyến không có thành phần y (n·AB = 0 ⇒ B_y = 0)."
  },
  {
    "id": "M12_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt phẳng trong không gian Oxyz",
    "category": "application",
    "difficulty": "medium",
    "question": "Mặt phẳng (P) đi qua M(1; -1; 2) và song song với mặt phẳng (Q): x - 2y + 2z - 1 = 0 có phương trình là:",
    "options": [
      "x + 2y + 2z - 3 = 0",
      "x - 2y + 2z - 7 = 0",
      "x - 2y + 2z - 3 = 0",
      "x - 2y + 2z + 7 = 0"
    ],
    "correctIndex": 1,
    "hint": "Hai mặt phẳng song song có cùng vectơ pháp tuyến, chỉ khác hệ số tự do; thay tọa độ M để tìm hệ số tự do.",
    "explanation": "Bước 1 (kiến thức): (P) // (Q): x - 2y + 2z - 1 = 0 ⇒ (P) có dạng x - 2y + 2z + D = 0 với D ≠ -1 (D = -1 là trùng).\nBước 2: M(1; -1; 2) ∈ (P) ⇒ 1 - 2(-1) + 2·2 + D = 0 ⇔ 1 + 2 + 4 + D = 0 ⇔ D = -7 (thỏa D ≠ -1).\nBước 3: (P): x - 2y + 2z - 7 = 0. Kiểm tra khoảng cách giữa hai mặt phẳng: |-7 - (-1)|/3 = 2 > 0 nên song song và phân biệt.\nVì sao nhiễu sai: x - 2y + 2z + 7 = 0 sai dấu hằng số (M cho 7 + 7 = 14 ≠ 0); x - 2y + 2z - 3 = 0 không đi qua M (M cho 7 - 3 = 4 ≠ 0); x + 2y + 2z - 3 = 0 đổi dấu hệ số của y nên không song song với (Q).\nMẹo: tính nhanh D = -(A·x₀ + B·y₀ + C·z₀) với (A; B; C) là pháp tuyến chung: D = -(1 + 2 + 4) = -7."
  },
  {
    "id": "M12_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt phẳng trong không gian Oxyz",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho điểm M(2; 1; 3). Mặt phẳng (P) đi qua M và cắt các tia Ox, Oy, Oz lần lượt tại A, B, C sao cho M là trọng tâm tam giác ABC có phương trình là:",
    "options": [
      "x/3 + y/6 + z/9 = 1",
      "x/4 + y/2 + z/6 = 1",
      "x/6 + y/3 + z/9 = 1",
      "x/2 + y/1 + z/3 = 1"
    ],
    "correctIndex": 2,
    "hint": "Gọi A(a; 0; 0), B(0; b; 0), C(0; 0; c) rồi dùng công thức tọa độ trọng tâm để tìm a, b, c.",
    "explanation": "Bước 1 (kiến thức): với A(a; 0; 0), B(0; b; 0), C(0; 0; c), trọng tâm G = (a/3; b/3; c/3), mặt phẳng (ABC): x/a + y/b + z/c = 1 (a, b, c > 0 vì cắt các tia dương).\nBước 2: M(2; 1; 3) là trọng tâm nên a/3 = 2 ⇒ a = 6; b/3 = 1 ⇒ b = 3; c/3 = 3 ⇒ c = 9. Do đó (P): x/6 + y/3 + z/9 = 1.\nBước 3: Kiểm tra M ∈ (P): 2/6 + 1/3 + 3/9 = 1/3 + 1/3 + 1/3 = 1 đúng.\nVì sao nhiễu sai: x/2 + y/1 + z/3 = 1 dùng chính tọa độ M làm đoạn chắn (khi đó M cho 1 + 1 + 1 = 3 ≠ 1); x/3 + y/6 + z/9 = 1 và x/4 + y/2 + z/6 = 1 hoán đổi/hay tính sai đoạn chắn nên M không thuộc mặt phẳng (cho 2/3 + 1/6 + 1/3 = 7/6 và 1/2 + 1/2 + 1/2 = 3/2).\nMẹo: M là trọng tâm thì đoạn chắn gấp 3 lần tọa độ M: (3x_M; 3y_M; 3z_M)."
  },
  {
    "id": "M12_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt phẳng trong không gian Oxyz",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho điểm H(1; 2; 2). Mặt phẳng (P) đi qua H và vuông góc với đường thẳng OH có phương trình là:",
    "options": [
      "x + 2y + 2z - 3 = 0",
      "x + 2y + 2z + 9 = 0",
      "2x + y + 2z - 8 = 0",
      "x + 2y + 2z - 9 = 0"
    ],
    "correctIndex": 3,
    "hint": "Mặt phẳng vuông góc với đường thẳng OH nhận vectơ OH làm vectơ pháp tuyến.",
    "explanation": "Bước 1 (kiến thức): mặt phẳng vuông góc với đường thẳng OH thì vectơ chỉ phương OH của đường thẳng là vectơ pháp tuyến của mặt phẳng.\nBước 2: OH = (1; 2; 2). (P) qua H(1; 2; 2): 1(x - 1) + 2(y - 2) + 2(z - 2) = 0 ⇔ x - 1 + 2y - 4 + 2z - 4 = 0 ⇔ x + 2y + 2z - 9 = 0.\nBước 3: Kiểm tra: H thuộc (P) vì 1 + 4 + 4 - 9 = 0; khoảng cách từ O đến (P) bằng |-9|/3 = 3 = OH, đúng vì (P) tiếp xúc mặt cầu tâm O bán kính OH tại H.\nVì sao nhiễu sai: x + 2y + 2z + 9 = 0 sai dấu hằng số (H cho 9 + 9 = 18); x + 2y + 2z - 3 = 0 tính hằng số bằng OH = 3 thay vì OH² = 9 (hằng số = -(1 + 4 + 4) = -9); 2x + y + 2z - 8 = 0 đảo hệ số của x và y nên pháp tuyến không cùng phương OH.\nMẹo: với H làm tiếp điểm thì phương trình có dạng x·x_H + y·y_H + z·z_H = OH²."
  },
  {
    "id": "M12_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt phẳng trong không gian Oxyz",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điểm nào sau đây thuộc mặt phẳng (P): 2x - y + 3z - 4 = 0?",
    "options": [
      "N(2; 0; 1)",
      "Q(1; -1; 0)",
      "M(1; 1; 1)",
      "P(0; 1; 1)"
    ],
    "correctIndex": 2,
    "hint": "Thay tọa độ từng điểm vào vế trái phương trình (P); điểm nào cho kết quả 0 thì thuộc mặt phẳng.",
    "explanation": "Bước 1 (kiến thức): điểm M₀(x₀; y₀; z₀) thuộc mặt phẳng Ax + By + Cz + D = 0 khi và chỉ khi Ax₀ + By₀ + Cz₀ + D = 0.\nBước 2: Thử từng điểm với F(x; y; z) = 2x - y + 3z - 4. M(1; 1; 1): 2 - 1 + 3 - 4 = 0 (thuộc). P(0; 1; 1): 0 - 1 + 3 - 4 = -2 ≠ 0. Q(1; -1; 0): 2 + 1 + 0 - 4 = -1 ≠ 0. N(2; 0; 1): 4 - 0 + 3 - 4 = 3 ≠ 0.\nBước 3: Chỉ có M(1; 1; 1) thuộc (P).\nVì sao nhiễu sai: P, Q, N cho giá trị -2, -1, 3 khác 0 nên không nằm trên mặt phẳng; các giá trị này cũng cho biết điểm nằm ở phía nào của (P) (âm hay dương).\nMẹo: khi thay số hãy chú ý dấu của -y: với y = -1 thì -y = +1; kiểm tra từng bước trước khi kết luận."
  },
  {
    "id": "M12_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối và góc giữa hai mặt phẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai mặt phẳng (P): x - 2y + 3z - 1 = 0 và (Q): 2x - 4y + 6z + 5 = 0 có vị trí tương đối là:",
    "options": [
      "Song song",
      "Trùng nhau",
      "Vuông góc",
      "Cắt nhau không vuông góc"
    ],
    "correctIndex": 0,
    "hint": "So sánh tỉ số các hệ số tương ứng A₁/A₂, B₁/B₂, C₁/C₂ và D₁/D₂.",
    "explanation": "Bước 1 (kiến thức): với (P): A₁x + B₁y + C₁z + D₁ = 0 và (Q): A₂x + B₂y + C₂z + D₂ = 0: nếu A₁/A₂ = B₁/B₂ = C₁/C₂ ≠ D₁/D₂ thì song song; nếu cả bốn tỉ số bằng nhau thì trùng nhau; nếu ba tỉ số đầu không bằng nhau thì cắt nhau.\nBước 2: 1/2 = (-2)/(-4) = 3/6 = 1/2, trong khi D₁/D₂ = (-1)/5 = -1/5 ≠ 1/2. Vậy hai pháp tuyến cùng phương, nhưng hằng số không cùng tỉ lệ.\nBước 3: Hai mặt phẳng song song (phân biệt).\nVì sao nhiễu sai: 'trùng nhau' cần cả D₁/D₂ = 1/2 (khi đó (Q) phải là 2x - 4y + 6z - 2 = 0); 'vuông góc' cần n_P·n_Q = 2 + 8 + 18 = 28 ≠ 0; 'cắt nhau' chỉ khi pháp tuyến không cùng phương.\nMẹo: khoảng cách giữa hai mặt phẳng song song này là |(-1) - 5/2|/√14 = 3,5/√14 > 0, xác nhận chúng không trùng."
  },
  {
    "id": "M12_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối và góc giữa hai mặt phẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tìm m để hai mặt phẳng (P): 2x + my + z - 1 = 0 và (Q): x - 2y + 4z + 3 = 0 vuông góc với nhau.",
    "options": [
      "m = 2",
      "m = -1",
      "m = 3",
      "m = -3"
    ],
    "correctIndex": 2,
    "hint": "Hai mặt phẳng vuông góc khi hai vectơ pháp tuyến vuông góc, tức tích vô hướng bằng 0.",
    "explanation": "Bước 1 (kiến thức): (P) ⊥ (Q) ⇔ n_P ⊥ n_Q ⇔ n_P·n_Q = 0.\nBước 2: n_P = (2; m; 1), n_Q = (1; -2; 4). Tích vô hướng: 2·1 + m·(-2) + 1·4 = 6 - 2m. Cho bằng 0: 6 - 2m = 0 ⇔ m = 3.\nBước 3: Kiểm tra: m = 3 thì n_P = (2; 3; 1), n_P·n_Q = 2 - 6 + 4 = 0.\nVì sao nhiễu sai: m = -3 sai dấu khi chuyển vế (6 - 2m = 0 cho m dương); m = 2 làm tích vô hướng bằng 2 - 4 + 4 = 2 ≠ 0; m = -1 cho 2 + 2 + 4 = 8 ≠ 0.\nMẹo: chỉ dùng vectơ pháp tuyến, không dùng hằng số D khi xét vuông góc."
  },
  {
    "id": "M12_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối và góc giữa hai mặt phẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Góc giữa hai mặt phẳng (P): x + y - 1 = 0 và (Q): y + z + 2 = 0 bằng:",
    "options": [
      "45°",
      "90°",
      "30°",
      "60°"
    ],
    "correctIndex": 3,
    "hint": "Dùng cos φ = |n_P·n_Q|/(|n_P|·|n_Q|), với φ là góc giữa hai mặt phẳng (0° ≤ φ ≤ 90°).",
    "explanation": "Bước 1 (kiến thức): góc φ giữa hai mặt phẳng bằng góc giữa hai vectơ pháp tuyến nếu góc đó nhọn (hoặc bù với nó): cos φ = |n_P·n_Q|/(|n_P|·|n_Q|), 0° ≤ φ ≤ 90°.\nBước 2: n_P = (1; 1; 0), n_Q = (0; 1; 1). n_P·n_Q = 0 + 1 + 0 = 1; |n_P| = √2, |n_Q| = √2. Suy ra cos φ = 1/(√2·√2) = 1/2.\nBước 3: φ = 60°.\nVì sao nhiễu sai: 30° là kết quả nhầm cos φ = √3/2 hoặc dùng sin thay cos; 45° ứng với cos = √2/2 (quên một nhân tử √2 ở mẫu); 90° chỉ xảy ra khi n_P·n_Q = 0 (ở đây bằng 1).\nMẹo: nhớ cos 60° = 1/2; luôn lấy giá trị tuyệt đối ở tử số vì góc giữa hai mặt phẳng không vượt quá 90°."
  },
  {
    "id": "M12_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối và góc giữa hai mặt phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hai mặt phẳng (P): 2x - y + 2z - 3 = 0 và (Q): x + 2y + 2z + 1 = 0. Cosin góc giữa (P) và (Q) là:",
    "options": [
      "2/3",
      "1/9",
      "4/9",
      "5/9"
    ],
    "correctIndex": 2,
    "hint": "Lấy vectơ pháp tuyến của hai mặt phẳng, tính tích vô hướng và độ dài hai vectơ.",
    "explanation": "Bước 1 (kiến thức): cos((P), (Q)) = |n_P·n_Q|/(|n_P|·|n_Q|).\nBước 2: n_P = (2; -1; 2), n_Q = (1; 2; 2). n_P·n_Q = 2·1 + (-1)·2 + 2·2 = 2 - 2 + 4 = 4. |n_P| = √(4 + 1 + 4) = 3, |n_Q| = √(1 + 4 + 4) = 3.\nBước 3: cos φ = 4/(3·3) = 4/9 (≈ 0,444).\nVì sao nhiễu sai: 5/9 và 1/9 xuất hiện khi tính sai tích vô hướng thành 5 hoặc 1 (đúng là 2 - 2 + 4 = 4); 2/3 = 6/9 là khi nhầm tích vô hướng thành 6 hoặc chia cho 6 thay vì 9. Mẫu số luôn là |n_P|·|n_Q| = 3·3 = 9.\nMẹo: kiểm tra |n_P·n_Q| ≤ |n_P|·|n_Q| = 9 để chắc kết quả cos ≤ 1."
  },
  {
    "id": "M12_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối và góc giữa hai mặt phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm m và n để hai mặt phẳng (P): 2x + my + 3z - 5 = 0 và (Q): nx - 6y - 6z + 10 = 0 trùng nhau.",
    "options": [
      "m = 3, n = 4",
      "m = -3, n = 4",
      "m = -3, n = -4",
      "m = 3, n = -4"
    ],
    "correctIndex": 3,
    "hint": "Hai mặt phẳng trùng nhau khi tất cả các hệ số (kể cả hệ số tự do) tương ứng tỉ lệ; tìm tỉ số từ cặp hệ số đã biết đủ cả hai.",
    "explanation": "Bước 1 (kiến thức): (P) ≡ (Q) ⇔ 2/n = m/(-6) = 3/(-6) = (-5)/10 (cả bốn tỉ số bằng nhau).\nBước 2: Tỉ số đã biết: 3/(-6) = -1/2 và (-5)/10 = -1/2 (khớp nhau nên tỉ số chung là -1/2). Từ 2/n = -1/2 ⇒ n = -4; từ m/(-6) = -1/2 ⇒ m = 3.\nBước 3: m = 3, n = -4. Kiểm tra: (Q) = nx - 6y - 6z + 10 = -4x - 6y - 6z + 10 = -2(2x + 3y + 3z - 5) = -2·(P).\nVì sao nhiễu sai: m = -3 (sai dấu: m/(-6) phải bằng -1/2 nên m = 3); n = 4 (sai dấu: 2/n phải bằng -1/2 nên n = -4); tổ hợp còn lại là sai ít nhất một dấu.\nMẹo: khi hai mặt phẳng trùng, phương trình này là bội số của phương trình kia: hệ số nhân ở đây là -2."
  },
  {
    "id": "M12_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối và góc giữa hai mặt phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Góc giữa mặt phẳng (P): x + √2y + z - 3 = 0 và mặt phẳng tọa độ (Oxy) bằng:",
    "options": [
      "30°",
      "90°",
      "60°",
      "45°"
    ],
    "correctIndex": 2,
    "hint": "Mặt phẳng (Oxy) là z = 0 nên có vectơ pháp tuyến k = (0; 0; 1); dùng công thức cosin giữa hai pháp tuyến.",
    "explanation": "Bước 1 (kiến thức): góc giữa hai mặt phẳng có cos φ = |n_P·n_Q|/(|n_P|·|n_Q|). Mặt phẳng (Oxy): z = 0 có pháp tuyến k = (0; 0; 1).\nBước 2: n_P = (1; √2; 1), |n_P| = √(1 + 2 + 1) = 2, |n_P·k| = |1| = 1, |k| = 1. Do đó cos φ = 1/(2·1) = 1/2.\nBước 3: φ = 60°.\nVì sao nhiễu sai: 45° ứng với cos = √2/2 (nhầm khi thấy √2 trong phương trình); 30° ứng với cos = √3/2; 90° chỉ xảy ra khi n_P·k = 0, tức hệ số của z bằng 0 (ở đây bằng 1).\nMẹo: góc giữa mặt phẳng với (Oxy) chỉ phụ thuộc hệ số của z so với độ dài pháp tuyến: cos φ = |C|/√(A² + B² + C²) = 1/2."
  },
  {
    "id": "M12_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối và góc giữa hai mặt phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Mặt phẳng (P) đi qua A(1; 0; 1), B(2; 1; 0) và vuông góc với mặt phẳng (Q): x + y + z - 1 = 0 có phương trình là:",
    "options": [
      "x - y - 1 = 0",
      "x - y + 1 = 0",
      "2x - y - 2 = 0",
      "x + y - 1 = 0"
    ],
    "correctIndex": 0,
    "hint": "Vectơ pháp tuyến của (P) vuông góc với cả AB và n_Q, nên lấy n_P = [AB, n_Q].",
    "explanation": "Bước 1 (kiến thức): (P) chứa A, B nên n_P ⊥ AB; (P) ⊥ (Q) nên n_P ⊥ n_Q. Do đó n_P = [AB, n_Q] (với AB và n_Q không cùng phương).\nBước 2: AB = (1; 1; -1), n_Q = (1; 1; 1). [AB, n_Q] = (1·1 - (-1)·1; (-1)·1 - 1·1; 1·1 - 1·1) = (2; -2; 0) = 2(1; -1; 0). Chọn n_P = (1; -1; 0), qua A(1; 0; 1): 1(x - 1) - 1(y - 0) = 0 ⇔ x - y - 1 = 0.\nBước 3: Kiểm tra: B(2; 1; 0): 2 - 1 - 1 = 0 đúng; n_P·n_Q = 1 - 1 + 0 = 0 nên (P) ⊥ (Q).\nVì sao nhiễu sai: x - y + 1 = 0 không đi qua A (1 - 0 + 1 = 2); 2x - y - 2 = 0 đi qua A (2 - 0 - 2 = 0) nhưng B cho 4 - 1 - 2 = 1 ≠ 0; x + y - 1 = 0 đi qua A (1 + 0 - 1 = 0) nhưng không đi qua B (2 + 1 - 1 = 2 ≠ 0), và pháp tuyến (1; 1; 0) không vuông góc với (1; 1; 1).\nMẹo: với yêu cầu 'qua hai điểm và vuông góc mặt phẳng' hãy kiểm tra cả hai điểm vào phương trình cuối cùng."
  },
  {
    "id": "M12_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối và góc giữa hai mặt phẳng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hai mặt phẳng (P): x + 2y - 2z + 1 = 0 và (Q): 2x - y + 2z - 3 = 0. Phương trình một mặt phẳng phân giác của góc tạo bởi (P) và (Q) là:",
    "options": [
      "3x - y + 4z - 2 = 0",
      "3x + y + 4 = 0",
      "x - 3y + 4z - 4 = 0",
      "x + y - 2 = 0"
    ],
    "correctIndex": 2,
    "hint": "Điểm nằm trên mặt phẳng phân giác cách đều (P) và (Q); do |n_P| = |n_Q| nên có thể bỏ mẫu và xét hai dấu.",
    "explanation": "Bước 1 (kiến thức): mặt phẳng phân giác của góc tạo bởi (P), (Q) là tập các điểm M(x; y; z) với d(M, (P)) = d(M, (Q)), tức |x + 2y - 2z + 1|/√9 = |2x - y + 2z - 3|/√9; có hai mặt phẳng phân giác (ứng với hai dấu).\nBước 2: Vì hai mẫu bằng nhau (3) nên |x + 2y - 2z + 1| = |2x - y + 2z - 3|. Trường hợp dấu '=': x + 2y - 2z + 1 = 2x - y + 2z - 3 ⇔ x - 3y + 4z - 4 = 0. Trường hợp dấu đối: x + 2y - 2z + 1 = -(2x - y + 2z - 3) ⇔ 3x + y - 2 = 0.\nBước 3: Vậy một mặt phẳng phân giác là x - 3y + 4z - 4 = 0 (mặt còn lại là 3x + y - 2 = 0, không có trong các phương án).\nVì sao nhiễu sai: 3x - y + 4z - 2 = 0 trộn lẫn các dấu của hai trường hợp; 3x + y + 4 = 0 có hằng số sai (đúng phải là 3x + y - 2 = 0); x + y - 2 = 0 không suy ra được từ phương trình nào ở trên.\nMẹo: nếu hai pháp tuyến cùng độ dài, hai mặt phân giác là (P) - (Q) = 0 và (P) + (Q) = 0 (cộng hoặc trừ trực tiếp)."
  },
  {
    "id": "M12_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối và góc giữa hai mặt phẳng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm các giá trị của m để góc giữa (P): x + y - m = 0 và (Q): x + my + z - 1 = 0 bằng 60°.",
    "options": [
      "m = 0 hoặc m = 4",
      "m = 0",
      "m = 1 hoặc m = -3",
      "m = 0 hoặc m = -4"
    ],
    "correctIndex": 3,
    "hint": "Thiết lập cos 60° = 1/2 = |n_P·n_Q|/(|n_P|·|n_Q|), bình phương hai vế để khử căn và giải phương trình bậc hai theo m.",
    "explanation": "Bước 1 (kiến thức): cos φ = |n_P·n_Q|/(|n_P|·|n_Q|) với φ = 60°, cos φ = 1/2. Ở đây n_P = (1; 1; 0), n_Q = (1; m; 1).\nBước 2: n_P·n_Q = 1 + m, |n_P| = √2, |n_Q| = √(m² + 2). Phương trình |1 + m|/(√2·√(m² + 2)) = 1/2. Bình phương: (m + 1)²/(2(m² + 2)) = 1/4 ⇔ 2(m² + 2m + 1) = m² + 2 ⇔ m² + 4m = 0 ⇔ m(m + 4) = 0.\nBước 3: m = 0 hoặc m = -4. Kiểm tra m = -4: |1 - 4| = 3, √2·√18 = 6, tỉ số 3/6 = 1/2 đúng; m = 0: |1|/(√2·√2) = 1/2 đúng.\nVì sao nhiễu sai: m = 0 (một mình) mất nghiệm m = -4; m = 0 hoặc m = 4 sai dấu nghiệm thứ hai (m = 4 cho 5/(√2·√18) = 5/6 ≠ 1/2); m = 1 hoặc m = -3 không thỏa phương trình m² + 4m = 0.\nMẹo: bình phương hai vế rồi phải thử lại; ở đây hai vế không âm nên cả hai nghiệm đều nhận."
  },
  {
    "id": "M12_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối và góc giữa hai mặt phẳng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Mặt phẳng (P) chứa trục Oz và vuông góc với mặt phẳng (Q): 3x - 4y + 5z - 1 = 0 có phương trình là:",
    "options": [
      "3x - 4y = 0",
      "3x + 4y = 0",
      "4x - 3y = 0",
      "4x + 3y = 0"
    ],
    "correctIndex": 3,
    "hint": "Mặt phẳng chứa Oz nên đi qua O và không chứa biến z; dùng điều kiện n_P·n_Q = 0.",
    "explanation": "Bước 1 (kiến thức): (P) chứa trục Oz thì (P) đi qua O và chứa vectơ k = (0; 0; 1), nên n_P ⊥ k ⇒ C = 0. Do đó (P): Ax + By = 0.\nBước 2: (P) ⊥ (Q) ⇔ n_P·n_Q = 0 ⇔ 3A - 4B + 5·0 = 0 ⇔ 3A = 4B. Chọn A = 4, B = 3 (thỏa 3·4 = 4·3).\nBước 3: (P): 4x + 3y = 0. Kiểm tra: n_P = (4; 3; 0), n_P·n_Q = 12 - 12 + 0 = 0, và n_P·k = 0.\nVì sao nhiễu sai: 4x - 3y = 0 cho n_P·n_Q = 12 + 12 = 24 ≠ 0; 3x + 4y = 0 cho 9 - 16 = -7 ≠ 0; 3x - 4y = 0 cho 9 + 16 = 25 ≠ 0 (đây chính là pháp tuyến của (Q) bỏ thành phần z, không vuông góc với (Q)).\nMẹo: pháp tuyến (Q) chiếu xuống (Oxy) là (3; -4); mặt phẳng chứa Oz và vuông góc (Q) có pháp tuyến (4; 3) vuông góc với (3; -4) trong (Oxy)."
  },
  {
    "id": "M12_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khoảng cách từ một điểm đến mặt phẳng trong không gian",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khoảng cách từ điểm M(1; 2; -1) đến mặt phẳng (P): 2x - 2y + z + 6 = 0 bằng:",
    "options": [
      "5/3",
      "1",
      "3",
      "1/3"
    ],
    "correctIndex": 1,
    "hint": "Dùng d(M, (P)) = |Ax₀ + By₀ + Cz₀ + D|/√(A² + B² + C²); chú ý z₀ = -1.",
    "explanation": "Bước 1 (kiến thức): khoảng cách từ M(x₀; y₀; z₀) đến (P): Ax + By + Cz + D = 0 là d = |Ax₀ + By₀ + Cz₀ + D|/√(A² + B² + C²).\nBước 2: Tử số: |2·1 - 2·2 + 1·(-1) + 6| = |2 - 4 - 1 + 6| = 3. Mẫu số: √(2² + (-2)² + 1²) = √9 = 3.\nBước 3: d = 3/3 = 1.\nVì sao nhiễu sai: 3 là tử số (quên chia cho độ dài pháp tuyến); 5/3 xuất hiện khi coi z₀ = +1 (tử số 2 - 4 + 1 + 6 = 5, chia 3); 1/3 ứng với tử số 1, là kết quả của việc tính sai các số hạng trong tử.\nMẹo: tử số là |F(M)| (thay tọa độ vào vế trái), mẫu số là độ dài vectơ pháp tuyến."
  },
  {
    "id": "M12_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khoảng cách từ một điểm đến mặt phẳng trong không gian",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khoảng cách từ gốc tọa độ O(0; 0; 0) đến mặt phẳng (P): 3x - 4z - 15 = 0 bằng:",
    "options": [
      "4",
      "3",
      "15",
      "5"
    ],
    "correctIndex": 1,
    "hint": "Với O(0; 0; 0), tử số của công thức khoảng cách chỉ còn |D|; mẫu số là độ dài pháp tuyến.",
    "explanation": "Bước 1 (kiến thức): khoảng cách từ O đến Ax + By + Cz + D = 0 là |D|/√(A² + B² + C²).\nBước 2: Ở đây A = 3, B = 0, C = -4, D = -15. Tử số: |-15| = 15. Mẫu số: √(9 + 0 + 16) = √25 = 5.\nBước 3: d(O, (P)) = 15/5 = 3.\nVì sao nhiễu sai: 15 là |D| (chưa chia cho 5); 5 là độ dài pháp tuyến (mẫu số) bị nhầm làm kết quả; 4 không xuất hiện trong phép tính (là giá trị |C|).\nMẹo: (P) ở dạng 3x - 4z = 15; chia hai vế cho 5 được (3/5)x - (4/5)z = 3 là dạng chuẩn với pháp tuyến đơn vị, vế phải chính là khoảng cách từ O."
  },
  {
    "id": "M12_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khoảng cách từ một điểm đến mặt phẳng trong không gian",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khoảng cách giữa hai mặt phẳng song song (P): x + 2y - 2z + 2 = 0 và (Q): x + 2y - 2z - 7 = 0 bằng:",
    "options": [
      "5/3",
      "2",
      "9",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Hai mặt phẳng song song có cùng hệ số (A; B; C); khoảng cách phụ thuộc hiệu của hai hệ số tự do.",
    "explanation": "Bước 1 (kiến thức): với (P): Ax + By + Cz + D₁ = 0 và (Q): Ax + By + Cz + D₂ = 0 (cùng A, B, C), d((P), (Q)) = |D₁ - D₂|/√(A² + B² + C²).\nBước 2: |D₁ - D₂| = |2 - (-7)| = 9; √(1² + 2² + (-2)²) = 3.\nBước 3: d = 9/3 = 3. Kiểm tra bằng cách lấy điểm A(-2; 0; 0) ∈ (P): d(A, (Q)) = |-2 - 7|/3 = 3.\nVì sao nhiễu sai: 9 là |D₁ - D₂| chưa chia cho độ dài pháp tuyến; 5/3 là khi lấy |D₁ + D₂| = 5 chia 3 (nhầm dấu của D₂); 2 là |D₁| hoặc chia sai.\nMẹo: hai hệ số tự do cùng dấu thì trừ, trái dấu thì cộng giá trị tuyệt đối; luôn thử lại bằng khoảng cách từ một điểm."
  },
  {
    "id": "M12_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khoảng cách từ một điểm đến mặt phẳng trong không gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm m để khoảng cách từ A(1; 0; 2) đến mặt phẳng (P): x - 2y + 2z + m = 0 bằng 2.",
    "options": [
      "m = -1 hoặc m = 11",
      "m = 3 hoặc m = -9",
      "m = 1 hoặc m = 11",
      "m = 1 hoặc m = -11"
    ],
    "correctIndex": 3,
    "hint": "Lập phương trình d(A, (P)) = 2 theo m; phương trình chứa trị tuyệt đối cho hai nghiệm.",
    "explanation": "Bước 1 (kiến thức): d(A, (P)) = |x₀ - 2y₀ + 2z₀ + m|/√(1² + (-2)² + 2²) = 2.\nBước 2: Tử số: |1 - 0 + 4 + m| = |m + 5|; mẫu số: √9 = 3. Phương trình |m + 5|/3 = 2 ⇔ |m + 5| = 6 ⇔ m + 5 = 6 hoặc m + 5 = -6 ⇔ m = 1 hoặc m = -11.\nBước 3: Kiểm tra: m = 1: |6|/3 = 2 đúng; m = -11: |-6|/3 = 2 đúng.\nVì sao nhiễu sai: m = -1 hoặc m = 11 là khi sai dấu (dùng |m - 5| = 6); m = 1 hoặc m = 11 chỉ giải đúng một nhánh và sai nhánh còn lại (m + 5 = 6 → 1; nhánh âm phải cho -11, không phải 11); m = 3 hoặc m = -9 dùng tử số m + 3 (tính nhầm 2z₀ = 4 thành 2).\nMẹo: |u| = k có hai nghiệm u = ±k; nhớ giải cả hai nhánh."
  },
  {
    "id": "M12_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khoảng cách từ một điểm đến mặt phẳng trong không gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm M thuộc trục Ox sao cho M cách đều mặt phẳng (P): x + 2y - 2z + 1 = 0 và mặt phẳng (Oyz), biết M có hoành độ dương. Tọa độ của M là:",
    "options": [
      "M(1; 0; 0)",
      "M(2; 0; 0)",
      "M(1/4; 0; 0)",
      "M(1/2; 0; 0)"
    ],
    "correctIndex": 3,
    "hint": "M(x; 0; 0) với x > 0; khoảng cách từ M đến mặt phẳng (Oyz): x = 0 chính là |x|.",
    "explanation": "Bước 1 (kiến thức): M ∈ Ox ⇒ M(x; 0; 0). Mặt phẳng (Oyz): x = 0 nên d(M, (Oyz)) = |x| = x (x > 0).\nBước 2: d(M, (P)) = |x + 0 - 0 + 1|/√(1 + 4 + 4) = (x + 1)/3 (vì x > 0). Cho hai khoảng cách bằng nhau: (x + 1)/3 = x ⇔ x + 1 = 3x ⇔ x = 1/2.\nBước 3: M(1/2; 0; 0). Kiểm tra: d(M, (Oyz)) = 1/2; d(M, (P)) = (1/2 + 1)/3 = 1/2 đúng.\nVì sao nhiễu sai: M(1; 0; 0) cho d(M, (P)) = 2/3 ≠ 1 = d(M, (Oyz)); M(2; 0; 0) cho 1 ≠ 2; M(1/4; 0; 0) cho 5/12 ≠ 1/4. (Nếu không giới hạn x > 0 còn có thêm nghiệm x = -1/4 với -1 < x < 0, nên đề phải yêu cầu hoành độ dương để có nghiệm duy nhất.)\nMẹo: khoảng cách từ điểm đến mặt phẳng tọa độ là giá trị tuyệt đối của tọa độ còn lại."
  },
  {
    "id": "M12_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khoảng cách từ một điểm đến mặt phẳng trong không gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Khoảng cách giữa hai mặt phẳng (P): 2x - y + 2z - 4 = 0 và (Q): 4x - 2y + 4z + 10 = 0 bằng:",
    "options": [
      "2",
      "3",
      "9",
      "14/3"
    ],
    "correctIndex": 1,
    "hint": "Hai mặt phẳng song song nhưng hệ số chưa cùng bộ; chia phương trình (Q) cho 2 trước khi áp dụng công thức.",
    "explanation": "Bước 1 (kiến thức): công thức d = |D₁ - D₂|/√(A² + B² + C²) chỉ dùng khi hai phương trình có CÙNG (A; B; C). Ở đây (Q) = 2·(2x - y + 2z + 5), nên chia (Q) cho 2.\nBước 2: (Q): 2x - y + 2z + 5 = 0. Với (P): 2x - y + 2z - 4 = 0: |D₁ - D₂| = |-4 - 5| = 9 và √(4 + 1 + 4) = 3, d = 9/3 = 3.\nBước 3: d = 3. Kiểm tra bằng điểm: A(2; 0; 0) ∈ (P), d(A, (Q)) = |8 + 10|/√(16 + 4 + 16) = 18/6 = 3.\nVì sao nhiễu sai: 14/3 là khi dùng |-4 - 10| = 14 với mẫu 3 (không chia (Q) cho 2); 9 chưa chia cho √9; 2 không khớp (đúng là 9/3 = 3).\nMẹo: luôn đưa về cùng hệ số trước; hoặc lấy một điểm trên mặt phẳng này và tính khoảng cách đến mặt phẳng kia."
  },
  {
    "id": "M12_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khoảng cách từ một điểm đến mặt phẳng trong không gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABC có A(1; 0; 0), B(0; 2; 0), C(0; 0; 2) và S(2; 2; 2). Chiều cao hạ từ S xuống mặt phẳng (ABC) là:",
    "options": [
      "2√2",
      "3",
      "4/3",
      "√6"
    ],
    "correctIndex": 3,
    "hint": "Viết phương trình mặt phẳng (ABC) bằng phương trình đoạn chắn rồi tính khoảng cách từ S đến mặt phẳng đó.",
    "explanation": "Bước 1 (kiến thức): chiều cao hạ từ S xuống đáy (ABC) bằng khoảng cách từ S đến mặt phẳng (ABC). Vì A, B, C nằm trên các trục nên dùng phương trình đoạn chắn.\nBước 2: (ABC): x/1 + y/2 + z/2 = 1 ⇔ 2x + y + z - 2 = 0. Tử số: |2·2 + 2 + 2 - 2| = 6; mẫu số: √(4 + 1 + 1) = √6.\nBước 3: h = 6/√6 = √6 (≈ 2,45). Kiểm tra mặt phẳng: A: 2 - 2 = 0; B: 2 - 2 = 0; C: 2 - 2 = 0.\nVì sao nhiễu sai: 3, 4/3 và 2√2 không khớp với tử số 6 và mẫu số √6; chúng thường là kết quả của việc viết sai phương trình mặt phẳng (ví dụ lấy x + y + z - 2 = 0 cho tử số |2 + 2 + 2 - 2| = 4, mẫu √3).\nMẹo: 6/√6 rút gọn bằng cách nhân tử và mẫu với √6 được 6√6/6 = √6."
  },
  {
    "id": "M12_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khoảng cách từ một điểm đến mặt phẳng trong không gian",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mặt phẳng (P) song song với (Q): 2x + y - 2z + 3 = 0 và cách điểm A(1; 2; 1) một khoảng bằng 2 có phương trình là:",
    "options": [
      "2x + y - 2z + 4 = 0 hoặc 2x + y - 2z - 8 = 0",
      "2x + y - 2z - 4 = 0",
      "2x + y - 2z + 6 = 0",
      "2x + y - 2z + 2 = 0 hoặc 2x + y - 2z - 6 = 0"
    ],
    "correctIndex": 0,
    "hint": "Mặt phẳng song song với (Q) có dạng 2x + y - 2z + D = 0 (D ≠ 3); dùng khoảng cách từ A để tìm D (hai nghiệm).",
    "explanation": "Bước 1 (kiến thức): (P) // (Q) ⇒ (P): 2x + y - 2z + D = 0 với D ≠ 3 (D = 3 là chính (Q)).\nBước 2: d(A, (P)) = |2·1 + 2 - 2·1 + D|/√(4 + 1 + 4) = |D + 2|/3 = 2 ⇔ |D + 2| = 6 ⇔ D = 4 hoặc D = -8 (cả hai khác 3).\nBước 3: Có hai mặt phẳng thỏa mãn: 2x + y - 2z + 4 = 0 và 2x + y - 2z - 8 = 0. Kiểm tra: A cho 2 + 2 - 2 + 4 = 6 và 2 + 2 - 2 - 8 = -6; |±6|/3 = 2.\nVì sao nhiễu sai: với D = 2 hoặc D = -6 khoảng cách chỉ là |2 + 2|/3 = |-6 + 2|/3 = 4/3 ≠ 2; D = -4 cho |-4 + 2|/3 = 2/3 và D = 6 cho |6 + 2|/3 = 8/3, đều khác 2 (tử số đúng là D + 2 vì A cho 2 + 2 - 2 = 2).\nMẹo: các mặt phẳng song song cách A khoảng d nằm ở hai phía của A nên có hai nghiệm."
  },
  {
    "id": "M12_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khoảng cách từ một điểm đến mặt phẳng trong không gian",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mặt phẳng trung trực của đoạn thẳng AB với A(1; 2; 3) và B(3; 0; -1) cách gốc tọa độ O một khoảng bằng:",
    "options": [
      "1/√6",
      "2/√6",
      "1",
      "√6"
    ],
    "correctIndex": 0,
    "hint": "Viết phương trình mặt phẳng trung trực (qua trung điểm AB, pháp tuyến AB) rồi tính khoảng cách từ O.",
    "explanation": "Bước 1 (kiến thức): mặt phẳng trung trực của AB đi qua trung điểm I và nhận AB làm vectơ pháp tuyến.\nBước 2: I = ((1 + 3)/2; (2 + 0)/2; (3 - 1)/2) = (2; 1; 1). AB = (2; -2; -4) = 2(1; -1; -2). Phương trình: 1(x - 2) - 1(y - 1) - 2(z - 1) = 0 ⇔ x - y - 2z + 1 = 0.\nBước 3: d(O, (P)) = |1|/√(1 + 1 + 4) = 1/√6 (≈ 0,41). Kiểm tra: thay A vào vế trái được 1 - 2 - 6 + 1 = -6, thay B được 3 - 0 + 2 + 1 = 6 (hai giá trị đối nhau nên A, B đối xứng qua mặt phẳng, đúng là mặt trung trực).\nVì sao nhiễu sai: 2/√6 là khi lấy tử số 2 (nhầm hằng số khi rút gọn); 1 là khi lấy mẫu √1; √6 là khi lấy mẫu số làm kết quả hoặc nhân thay chia.\nMẹo: giá trị vế trái tại A và B là hai số đối nhau thì mặt phẳng trung trực đúng."
  },
  {
    "id": "M12_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khoảng cách từ một điểm đến mặt phẳng trong không gian",
    "category": "exam",
    "difficulty": "hard",
    "question": "Giá trị lớn nhất của khoảng cách từ điểm M(1; 2; 2) đến mặt phẳng (P) đi qua O(0; 0; 0) là:",
    "options": [
      "5",
      "√5",
      "3",
      "2√2"
    ],
    "correctIndex": 2,
    "hint": "Đường vuông góc ngắn hơn hoặc bằng đường xiên: so sánh d(M, (P)) với đoạn OM.",
    "explanation": "Bước 1 (kiến thức): gọi H là hình chiếu vuông góc của M lên (P). Vì O ∈ (P) nên tam giác MHO vuông tại H (nếu H ≠ O) và MH ≤ MO (đường vuông góc không dài hơn đường xiên).\nBước 2: OM = √(1² + 2² + 2²) = √9 = 3 nên d(M, (P)) ≤ 3 với mọi mặt phẳng (P) qua O.\nBước 3: Dấu '=' xảy ra khi H ≡ O, tức (P) qua O và vuông góc với OM: (P): x + 2y + 2z = 0, khi đó d(M, (P)) = |1 + 4 + 4|/3 = 3. Vậy giá trị lớn nhất là 3.\nVì sao nhiễu sai: √5 và 2√2 nhỏ hơn 3 nên chưa phải giá trị lớn nhất (vì có mặt phẳng cho khoảng cách 3); 5 lớn hơn OM = 3 nên không thể đạt được (khoảng cách đến mặt phẳng qua O không vượt quá OM).\nMẹo: mặt phẳng qua O cách M xa nhất là mặt phẳng vuông góc với OM tại O; tương tự, mặt phẳng qua A cách M xa nhất là mặt phẳng vuông góc với AM tại A."
  },
  {
    "id": "M12_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt cầu trong không gian Oxyz",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mặt cầu (S): (x - 1)² + (y + 2)² + (z - 3)² = 16 có tâm I và bán kính R là:",
    "options": [
      "I(-1; 2; -3), R = 4",
      "I(-1; 2; -3), R = 16",
      "I(1; -2; 3), R = 16",
      "I(1; -2; 3), R = 4"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với dạng (x - a)² + (y - b)² + (z - c)² = R²; chú ý dấu và vế phải là R².",
    "explanation": "Bước 1 (kiến thức): mặt cầu có phương trình chuẩn (x - a)² + (y - b)² + (z - c)² = R² thì tâm là I(a; b; c) và bán kính là R (vế phải là R², không phải R).\nBước 2: Viết (S) thành (x - 1)² + (y - (-2))² + (z - 3)² = 16. Suy ra a = 1, b = -2, c = 3 và R² = 16 nên R = √16 = 4.\nBước 3: Tâm I(1; -2; 3), bán kính R = 4.\nVì sao nhiễu sai: các phương án có tâm (-1; 2; -3) lấy nguyên các số trong ngoặc mà không đổi dấu (x - 1 cho a = +1, y + 2 cho b = -2); các phương án R = 16 lấy vế phải làm bán kính, trong khi 16 = R².\nMẹo: dấu của tọa độ tâm ngược với dấu trong ngoặc; vế phải phải khai căn."
  },
  {
    "id": "M12_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt cầu trong không gian Oxyz",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mặt cầu (S): x² + y² + z² - 2x + 4y - 6z - 2 = 0 có bán kính R bằng:",
    "options": [
      "4",
      "16",
      "√14",
      "√12"
    ],
    "correctIndex": 0,
    "hint": "Đưa về dạng x² + y² + z² - 2ax - 2by - 2cz + d = 0, xác định a, b, c, d rồi dùng R = √(a² + b² + c² - d).",
    "explanation": "Bước 1 (kiến thức): phương trình x² + y² + z² - 2ax - 2by - 2cz + d = 0 (với a² + b² + c² - d > 0) là mặt cầu tâm I(a; b; c), bán kính R = √(a² + b² + c² - d).\nBước 2: So sánh hệ số: -2a = -2 ⇒ a = 1; -2b = 4 ⇒ b = -2; -2c = -6 ⇒ c = 3; d = -2. Khi đó R² = 1 + 4 + 9 - (-2) = 16 nên R = 4. (Cách khác: hoàn thành bình phương (x - 1)² + (y + 2)² + (z - 3)² = 16.)\nBước 3: R = 4.\nVì sao nhiễu sai: √14 = √(a² + b² + c²) khi quên trừ d (tức quên cộng 2); √12 = √(14 - 2) khi trừ thay vì cộng d âm (dấu của d bị nhầm); 16 là R² chưa lấy căn.\nMẹo: d = -2 nên 'trừ d' nghĩa là cộng thêm 2 vào 14."
  },
  {
    "id": "M12_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt cầu trong không gian Oxyz",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phương trình mặt cầu tâm I(2; -1; 0) và đi qua điểm A(1; 1; 2) là:",
    "options": [
      "(x - 2)² + (y + 1)² + z² = 9",
      "(x - 2)² + (y + 1)² + z² = 3",
      "(x + 2)² + (y - 1)² + z² = 9",
      "(x - 1)² + (y - 1)² + (z - 2)² = 9"
    ],
    "correctIndex": 0,
    "hint": "Bán kính của mặt cầu là khoảng cách IA; vế phải của phương trình là R² = IA².",
    "explanation": "Bước 1 (kiến thức): mặt cầu tâm I đi qua A có bán kính R = IA, phương trình (x - x_I)² + (y - y_I)² + (z - z_I)² = IA².\nBước 2: IA² = (1 - 2)² + (1 - (-1))² + (2 - 0)² = 1 + 4 + 4 = 9. Vậy phương trình: (x - 2)² + (y + 1)² + z² = 9.\nBước 3: Kiểm tra: thay A(1; 1; 2): (1 - 2)² + (1 + 1)² + 2² = 1 + 4 + 4 = 9 đúng.\nVì sao nhiễu sai: vế phải bằng 3 là R = IA = 3 viết thay cho R² = 9; (x + 2)² + (y - 1)² + z² = 9 đổi dấu tâm, thành mặt cầu tâm (-2; 1; 0) (không đi qua A: (1 + 2)² + 0 + 4 = 13 ≠ 9); (x - 1)² + (y - 1)² + (z - 2)² = 9 lấy A làm tâm.\nMẹo: luôn kiểm tra bằng cách thay lại tọa độ điểm đã cho."
  },
  {
    "id": "M12_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt cầu trong không gian Oxyz",
    "category": "application",
    "difficulty": "medium",
    "question": "Mặt cầu đường kính AB với A(1; 2; -1) và B(3; 0; 3) có phương trình là:",
    "options": [
      "(x - 2)² + (y - 1)² + (z - 1)² = 6",
      "(x - 2)² + (y - 1)² + (z - 1)² = √6",
      "(x - 2)² + (y - 1)² + (z - 1)² = 24",
      "(x + 2)² + (y + 1)² + (z + 1)² = 6"
    ],
    "correctIndex": 0,
    "hint": "Tâm là trung điểm của AB; bán kính bằng một nửa độ dài AB (nhớ vế phải là R²).",
    "explanation": "Bước 1 (kiến thức): mặt cầu đường kính AB có tâm I là trung điểm AB và bán kính R = AB/2; phương trình có vế phải R² = AB²/4.\nBước 2: I = ((1 + 3)/2; (2 + 0)/2; (-1 + 3)/2) = (2; 1; 1). AB = (2; -2; 4) nên AB² = 4 + 4 + 16 = 24, suy ra R² = 24/4 = 6.\nBước 3: (S): (x - 2)² + (y - 1)² + (z - 1)² = 6. Kiểm tra: A cho (1 - 2)² + (2 - 1)² + (-1 - 1)² = 1 + 1 + 4 = 6 đúng; B cho 1 + 1 + 4 = 6 đúng.\nVì sao nhiễu sai: vế phải 24 là AB² (độ dài đường kính bình phương, không phải bán kính bình phương); vế phải √6 là R viết thay cho R²; tâm (-2; -1; -1) là điểm đối xứng với I qua gốc O, sai dấu.\nMẹo: R² = AB²/4 (chia 4 vì chia đôi độ dài thì bình phương chia 4)."
  },
  {
    "id": "M12_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt cầu trong không gian Oxyz",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm tất cả giá trị của m để phương trình x² + y² + z² - 2mx + 4y - 2z + 6 = 0 là phương trình của một mặt cầu.",
    "options": [
      "-1 < m < 1",
      "m ≤ -1 hoặc m ≥ 1",
      "m ≥ 1",
      "m < -1 hoặc m > 1"
    ],
    "correctIndex": 3,
    "hint": "Điều kiện là a² + b² + c² - d > 0 (bán kính thực dương); xác định a, b, c, d từ phương trình.",
    "explanation": "Bước 1 (kiến thức): x² + y² + z² - 2ax - 2by - 2cz + d = 0 là phương trình mặt cầu ⇔ a² + b² + c² - d > 0 (dấu bằng chỉ cho một điểm, không phải mặt cầu).\nBước 2: -2a = -2m ⇒ a = m; -2b = 4 ⇒ b = -2; -2c = -2 ⇒ c = 1; d = 6. Điều kiện: m² + 4 + 1 - 6 > 0 ⇔ m² - 1 > 0 ⇔ m² > 1.\nBước 3: m < -1 hoặc m > 1. Kiểm tra: m = 1 cho R² = 0 (một điểm duy nhất); m = 0 cho R² = -1 < 0 (không có điểm nào).\nVì sao nhiễu sai: m ≤ -1 hoặc m ≥ 1 gồm cả m = ±1 khi R = 0, khi đó tập nghiệm chỉ là một điểm; m ≥ 1 mất nửa m < -1; -1 < m < 1 là miền làm R² < 0.\nMẹo: bất đẳng thức m² > 1 luôn cho hai khoảng ở hai phía; bất đẳng thức chặt vì R > 0."
  },
  {
    "id": "M12_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt cầu trong không gian Oxyz",
    "category": "application",
    "difficulty": "medium",
    "question": "Mặt cầu tâm I(2; -3; 4) và tiếp xúc với mặt phẳng (Oxy) có bán kính R bằng:",
    "options": [
      "3",
      "2",
      "√13",
      "4"
    ],
    "correctIndex": 3,
    "hint": "Mặt phẳng (Oxy) là z = 0; bán kính bằng khoảng cách từ tâm đến mặt phẳng đó.",
    "explanation": "Bước 1 (kiến thức): mặt cầu tiếp xúc mặt phẳng (P) thì bán kính bằng khoảng cách từ tâm đến (P): R = d(I, (P)). Khoảng cách từ I(x₀; y₀; z₀) đến (Oxy): z = 0 là |z₀|.\nBước 2: I(2; -3; 4) nên R = |4| = 4.\nBước 3: Phương trình mặt cầu: (x - 2)² + (y + 3)² + (z - 4)² = 16. Kiểm tra: tiếp điểm là hình chiếu H(2; -3; 0), IH = 4 = R.\nVì sao nhiễu sai: 2 và 3 là khoảng cách từ I đến (Oyz) (|x₀| = 2) và đến (Oxz) (|y₀| = 3), tức tiếp xúc với mặt phẳng tọa độ khác; √13 = √(2² + 3²) là khoảng cách từ I đến trục Oz.\nMẹo: tiếp xúc (Oxy) lấy |z|, tiếp xúc (Oxz) lấy |y|, tiếp xúc (Oyz) lấy |x|."
  },
  {
    "id": "M12_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt cầu trong không gian Oxyz",
    "category": "application",
    "difficulty": "medium",
    "question": "Mặt cầu tâm I(1; 2; -2) và tiếp xúc với mặt phẳng (P): 2x - 2y + z + 7 = 0 có phương trình là:",
    "options": [
      "(x - 1)² + (y - 2)² + (z + 2)² = 1",
      "(x + 1)² + (y + 2)² + (z - 2)² = 1",
      "(x - 1)² + (y - 2)² + (z + 2)² = 9",
      "(x - 1)² + (y - 2)² + (z + 2)² = 3"
    ],
    "correctIndex": 0,
    "hint": "Bán kính bằng khoảng cách từ tâm I đến (P); tính d(I, (P)) rồi bình phương.",
    "explanation": "Bước 1 (kiến thức): mặt cầu tâm I tiếp xúc (P) khi R = d(I, (P)) = |Ax₀ + By₀ + Cz₀ + D|/√(A² + B² + C²).\nBước 2: Tử số: |2·1 - 2·2 + (-2) + 7| = |2 - 4 - 2 + 7| = 3; mẫu số: √(4 + 4 + 1) = 3. Vậy R = 3/3 = 1 và R² = 1.\nBước 3: (S): (x - 1)² + (y - 2)² + (z + 2)² = 1. Kiểm tra: tâm I(1; 2; -2) đúng ở dạng (x - 1), (y - 2), (z + 2).\nVì sao nhiễu sai: vế phải 3 là tử số (quên chia cho độ dài pháp tuyến) và 9 là 3² - tức R = 3 sai; phương án (x + 1)² + (y + 2)² + (z - 2)² = 1 có tâm (-1; -2; 2), đối xứng với I qua O, sai dấu.\nMẹo: nếu R² = 1 thì vế phải là 1 (không cần bình phương thêm vì 1² = 1)."
  },
  {
    "id": "M12_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt cầu trong không gian Oxyz",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mặt cầu ngoại tiếp tứ diện OABC với O(0; 0; 0), A(2; 0; 0), B(0; 4; 0), C(0; 0; 4) có bán kính bằng:",
    "options": [
      "6",
      "√14",
      "√10",
      "3"
    ],
    "correctIndex": 3,
    "hint": "OA, OB, OC đôi một vuông góc nên tâm mặt cầu là đỉnh đối diện O của hình hộp chữ nhật dựng trên ba cạnh, nên tâm là trung điểm đường chéo hộp.",
    "explanation": "Bước 1 (kiến thức): tứ diện OABC có OA, OB, OC đôi một vuông góc thì mặt cầu ngoại tiếp cũng là mặt cầu ngoại tiếp hình hộp chữ nhật OA·OB·OC; tâm I là trung điểm đường chéo OD của hộp, với D(2; 4; 4); bán kính R = OD/2 = (1/2)√(OA² + OB² + OC²).\nBước 2: I = (1; 2; 2), R = OI = √(1 + 4 + 4) = 3. Cũng có R = (1/2)√(4 + 16 + 16) = (1/2)·6 = 3.\nBước 3: Kiểm tra IA = √((2 - 1)² + 4 + 4) = 3, IB = √(1 + (4 - 2)² + 4) = 3, IC = 3, IO = 3: bốn điểm cách đều I.\nVì sao nhiễu sai: 6 là độ dài đường chéo hộp (đường kính), không phải bán kính; √14 và √10 không cho IA = IB = IC = IO (ví dụ IO² = 9 ≠ 14, ≠ 10).\nMẹo: tâm mặt cầu ngoại tiếp tứ diện vuông ở O là điểm (a/2; b/2; c/2)."
  },
  {
    "id": "M12_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt cầu trong không gian Oxyz",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho điểm M thuộc mặt cầu (S): (x - 1)² + (y - 2)² + (z - 2)² = 1. Khoảng cách OM lớn nhất bằng:",
    "options": [
      "4",
      "2",
      "5",
      "3"
    ],
    "correctIndex": 0,
    "hint": "Dùng bất đẳng thức tam giác với tâm I của mặt cầu: OM ≤ OI + IM.",
    "explanation": "Bước 1 (kiến thức): với M thuộc mặt cầu tâm I, bán kính R và O là điểm cho trước, ta có |OI - R| ≤ OM ≤ OI + R. Dấu bằng bên phải xảy ra khi M nằm trên tia đối của IO tính từ I, tức O, I, M thẳng hàng và I nằm giữa O và M.\nBước 2: Tâm I(1; 2; 2), R = 1. OI = √(1 + 4 + 4) = 3 > R nên O nằm ngoài mặt cầu.\nBước 3: OM_max = OI + R = 3 + 1 = 4 (đạt tại M = (4/3; 8/3; 8/3), cũng là OM_min = 3 - 1 = 2).\nVì sao nhiễu sai: 2 = OI - R là giá trị NHỎ nhất; 3 = OI chỉ là khoảng cách đến tâm; 5 vượt quá OI + R = 4 nên không thể đạt được.\nMẹo: lớn nhất = OI + R, nhỏ nhất = |OI - R| (khi O nằm ngoài mặt cầu)."
  },
  {
    "id": "M12_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt cầu trong không gian Oxyz",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thể tích của khối cầu có phương trình (x + 1)² + (y - 2)² + z² = 9 bằng:",
    "options": [
      "36π",
      "108π",
      "27π",
      "12π"
    ],
    "correctIndex": 0,
    "hint": "Xác định bán kính R từ vế phải (R² = 9), rồi dùng V = (4/3)πR³.",
    "explanation": "Bước 1 (kiến thức): khối cầu bán kính R có thể tích V = (4/3)πR³; từ phương trình mặt cầu, vế phải là R².\nBước 2: R² = 9 ⇒ R = 3. Thay vào: V = (4/3)π·3³ = (4/3)π·27 = 36π.\nBước 3: V = 36π (đơn vị thể tích). Diện tích mặt cầu tương ứng là 4πR² = 36π (trùng giá trị số).\nVì sao nhiễu sai: 108π = 4π·27 là khi quên chia 3 (dùng 4πR³); 27π = πR³ là khi quên hệ số 4/3; 12π = (4/3)π·9 là khi dùng R² thay cho R³.\nMẹo: V = (4/3)πR³, S = 4πR²; không lẫn hai công thức."
  },
  {
    "id": "M12_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của mặt phẳng và mặt cầu (Mặt phẳng tiếp diện)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho mặt cầu (S) tâm I, bán kính R = 5 và mặt phẳng (P). Biết khoảng cách từ I đến (P) là d = 3. Kết luận nào đúng?",
    "options": [
      "(P) cắt (S) theo đường tròn bán kính r = 4",
      "(P) và (S) không có điểm chung",
      "(P) cắt (S) theo đường tròn bán kính r = 3",
      "(P) tiếp xúc với (S)"
    ],
    "correctIndex": 0,
    "hint": "So sánh d với R; nếu d < R thì giao là đường tròn có bán kính r = √(R² - d²).",
    "explanation": "Bước 1 (kiến thức): với d = d(I, (P)): d > R thì (P) và (S) không giao nhau; d = R thì tiếp xúc; d < R thì (P) cắt (S) theo đường tròn tâm H (hình chiếu của I) bán kính r = √(R² - d²).\nBước 2: d = 3 < R = 5 nên (P) cắt (S) theo một đường tròn.\nBước 3: r = √(5² - 3²) = √16 = 4 (bộ ba Pytago 3 - 4 - 5: tam giác IHM vuông tại H với IM = R = 5, IH = d = 3, HM = r).\nVì sao nhiễu sai: 'không có điểm chung' và 'tiếp xúc' trái với d < R; r = 3 là nhầm r = d; chú ý r luôn nhỏ hơn R và khác d trừ trường hợp đặc biệt.\nMẹo: nhớ tam giác vuông IHM: R² = d² + r²."
  },
  {
    "id": "M12_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của mặt phẳng và mặt cầu (Mặt phẳng tiếp diện)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mặt phẳng (P) tiếp xúc với mặt cầu (S) tâm I, bán kính R khi và chỉ khi:",
    "options": [
      "d(I, (P)) = 0",
      "d(I, (P)) = R",
      "d(I, (P)) < R",
      "d(I, (P)) > R"
    ],
    "correctIndex": 1,
    "hint": "Tiếp xúc nghĩa là mặt phẳng và mặt cầu có đúng một điểm chung (tiếp điểm là hình chiếu của I lên (P)).",
    "explanation": "Bước 1 (kiến thức): xét d = d(I, (P)). Nếu d > R: (P) nằm ngoài (S), không có điểm chung. Nếu d = R: (P) và (S) có đúng một điểm chung H (hình chiếu của I lên (P)). Nếu d < R: (P) cắt (S) theo một đường tròn.\nBước 2: Tiếp xúc ứng với đúng một điểm chung, tức d = R.\nBước 3: Vậy điều kiện là d(I, (P)) = R. Khi đó IH ⊥ (P) và IH = R, nên (P) vuông góc với bán kính IH tại tiếp điểm H.\nVì sao nhiễu sai: d > R là không giao nhau; d < R là cắt theo đường tròn; d = 0 là (P) đi qua tâm I, cắt (S) theo đường tròn lớn (bán kính R).\nMẹo: 'tiếp xúc' ↔ 'khoảng cách bằng bán kính'; áp dụng tương tự cho đường thẳng tiếp xúc đường tròn trong mặt phẳng."
  },
  {
    "id": "M12_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của mặt phẳng và mặt cầu (Mặt phẳng tiếp diện)",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho mặt cầu (S): x² + y² + z² = 25 và mặt phẳng (P): 2x + 2y - z + 9 = 0. Bán kính đường tròn giao tuyến là:",
    "options": [
      "5",
      "3",
      "4",
      "√34"
    ],
    "correctIndex": 2,
    "hint": "Tâm O, R = 5. Tính d(O, (P)) rồi dùng r = √(R² - d²).",
    "explanation": "Bước 1 (kiến thức): nếu d(I, (P)) = d < R thì (P) cắt (S) theo đường tròn bán kính r = √(R² - d²).\nBước 2: Tâm I(0; 0; 0), R = 5. d(I, (P)) = |2·0 + 2·0 - 0 + 9|/√(4 + 4 + 1) = 9/3 = 3 < 5.\nBước 3: r = √(25 - 9) = √16 = 4. Kiểm tra bằng bộ ba Pytago 3 - 4 - 5.\nVì sao nhiễu sai: 3 là khoảng cách d (không phải bán kính đường tròn); 5 là bán kính mặt cầu R (đường tròn lớn chỉ khi d = 0); √34 = √(R² + d²) là nhầm dấu cộng thay cho trừ trong định lý Pytago.\nMẹo: r² = R² - d²; mặt phẳng càng xa tâm, đường tròn càng nhỏ."
  },
  {
    "id": "M12_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của mặt phẳng và mặt cầu (Mặt phẳng tiếp diện)",
    "category": "application",
    "difficulty": "medium",
    "question": "Mặt phẳng tiếp diện của mặt cầu (S): (x - 1)² + (y - 2)² + (z - 3)² = 14 tại điểm M(2; 4; 6) có phương trình là:",
    "options": [
      "x + 2y + 3z - 28 = 0",
      "x + 2y + 3z - 14 = 0",
      "2x + 4y + 6z - 14 = 0",
      "x + 2y + 3z + 28 = 0"
    ],
    "correctIndex": 0,
    "hint": "Tiếp diện tại M đi qua M và nhận vectơ IM (từ tâm đến tiếp điểm) làm vectơ pháp tuyến.",
    "explanation": "Bước 1 (kiến thức): tiếp diện của mặt cầu tại M thuộc (S) vuông góc với bán kính IM tại M, nên nhận IM làm vectơ pháp tuyến. (Kiểm tra M ∈ (S): 1 + 4 + 9 = 14 đúng.)\nBước 2: I(1; 2; 3), IM = (1; 2; 3). Phương trình: 1(x - 2) + 2(y - 4) + 3(z - 6) = 0 ⇔ x + 2y + 3z - 28 = 0.\nBước 3: Kiểm tra: M cho 2 + 8 + 18 - 28 = 0; khoảng cách từ I đến mặt phẳng: |1 + 4 + 9 - 28|/√14 = 14/√14 = √14 = R, đúng điều kiện tiếp xúc.\nVì sao nhiễu sai: x + 2y + 3z + 28 = 0 sai dấu hằng số (M cho 56 ≠ 0); x + 2y + 3z - 14 = 0 và 2x + 4y + 6z - 14 = 0 không đi qua M (x + 2y + 3z - 14 = 0 cho 2 + 8 + 18 - 14 = 14 ≠ 0 và 2x + 4y + 6z - 14 = 0 cho 4 + 16 + 36 - 14 = 42 ≠ 0).\nMẹo: có thể dùng công thức phân cực: (x₀ - a)(x - a) + (y₀ - b)(y - b) + (z₀ - c)(z - c) = R²."
  },
  {
    "id": "M12_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của mặt phẳng và mặt cầu (Mặt phẳng tiếp diện)",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm m để mặt phẳng (P): 2x - y + 2z + m = 0 tiếp xúc với mặt cầu (S): (x - 1)² + (y + 1)² + z² = 4.",
    "options": [
      "m = 3",
      "m = 6 hoặc m = -6",
      "m = -3 hoặc m = 9",
      "m = 3 hoặc m = -9"
    ],
    "correctIndex": 3,
    "hint": "Điều kiện tiếp xúc: d(I, (P)) = R, với tâm I và bán kính R đọc từ phương trình mặt cầu; giải phương trình chứa trị tuyệt đối.",
    "explanation": "Bước 1 (kiến thức): (P) tiếp xúc (S) ⇔ d(I, (P)) = R. Tâm I(1; -1; 0), R = √4 = 2.\nBước 2: d(I, (P)) = |2·1 - (-1) + 2·0 + m|/√(4 + 1 + 4) = |m + 3|/3 = 2 ⇔ |m + 3| = 6 ⇔ m + 3 = 6 hoặc m + 3 = -6 ⇔ m = 3 hoặc m = -9.\nBước 3: Kiểm tra: m = 3: |6|/3 = 2; m = -9: |-6|/3 = 2, đều bằng R.\nVì sao nhiễu sai: 'm = 3' mất nghiệm thứ hai m = -9 (có hai mặt phẳng tiếp diện song song nằm hai phía của tâm); 'm = -3 hoặc m = 9' là hai giá trị làm |m - 3| = 6, sai dấu hằng số; 'm = 6 hoặc m = -6' không thỏa |m + 3| = 6 (|9| = 9 và |-3| = 3).\nMẹo: có hai mặt phẳng tiếp xúc song song với một mặt phẳng cho trước."
  },
  {
    "id": "M12_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của mặt phẳng và mặt cầu (Mặt phẳng tiếp diện)",
    "category": "application",
    "difficulty": "medium",
    "question": "Diện tích hình tròn giao tuyến của mặt cầu (S): (x - 1)² + y² + (z + 2)² = 13 và mặt phẳng (P): x + 2y - 2z + 1 = 0 là:",
    "options": [
      "4π",
      "16π",
      "9π",
      "13π"
    ],
    "correctIndex": 2,
    "hint": "Tính khoảng cách d từ tâm đến (P), dùng r² = R² - d², rồi diện tích S = πr².",
    "explanation": "Bước 1 (kiến thức): hình tròn giao tuyến có bán kính r thỏa r² = R² - d², diện tích S = πr² = π(R² - d²).\nBước 2: Tâm I(1; 0; -2), R² = 13. d(I, (P)) = |1 + 0 - 2·(-2) + 1|/√(1 + 4 + 4) = |1 + 4 + 1|/3 = 6/3 = 2.\nBước 3: r² = 13 - 4 = 9, S = 9π. Có thể thấy r = 3.\nVì sao nhiễu sai: 13π = πR² là diện tích hình tròn lớn của mặt cầu (khi d = 0); 4π = πd² dùng nhầm d thay cho r; 16π ứng với r² = 16 không khớp với r² = R² - d² = 13 - 4 = 9; ba giá trị 13π, 4π, 16π đều không khớp r² = 9.\nMẹo: không cần tìm r, chỉ cần r² = R² - d² để tính diện tích."
  },
  {
    "id": "M12_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của mặt phẳng và mặt cầu (Mặt phẳng tiếp diện)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho mặt cầu (S): x² + y² + z² - 2x - 4y + 4z - 7 = 0 và mặt phẳng (P): 2x - y + 2z - 5 = 0. Tâm H của đường tròn giao tuyến có tọa độ là:",
    "options": [
      "(-1; 3; -4)",
      "(5; 0; 2)",
      "(1; 2; -2)",
      "(3; 1; 0)"
    ],
    "correctIndex": 3,
    "hint": "H là hình chiếu vuông góc của tâm I lên (P): lập đường thẳng qua I vuông góc (P) rồi tìm giao với (P).",
    "explanation": "Bước 1 (kiến thức): tâm đường tròn giao tuyến là hình chiếu vuông góc H của tâm mặt cầu I lên mặt phẳng (P). Từ phương trình, I(1; 2; -2) và R² = 1 + 4 + 4 + 7 = 16 (R = 4).\nBước 2: Đường thẳng qua I vuông góc (P) có VTCP n_P = (2; -1; 2): x = 1 + 2t, y = 2 - t, z = -2 + 2t. Thay vào (P): 2(1 + 2t) - (2 - t) + 2(-2 + 2t) - 5 = 2 + 4t - 2 + t - 4 + 4t - 5 = 9t - 9 = 0 ⇒ t = 1. Vậy H = (3; 1; 0).\nBước 3: Kiểm tra: d(I, (P)) = |2 - 2 - 4 - 5|/3 = 3 = IH = |t|·|n_P| = 3 và 3 < R = 4 nên (P) cắt (S); H thuộc (P): 6 - 1 + 0 - 5 = 0.\nVì sao nhiễu sai: (1; 2; -2) là chính tâm I (t = 0), không nằm trên (P) (cho 2 - 2 - 4 - 5 = -9 ≠ 0); (5; 0; 2) ứng với t = 2 nên không thuộc (P) (10 - 0 + 4 - 5 = 9 ≠ 0); (-1; 3; -4) ứng với t = -1 (cho -2 - 3 - 8 - 5 = -18 ≠ 0).\nMẹo: các điểm trên đường thẳng IH ứng với các giá trị t khác nhau; chỉ t = 1 thỏa phương trình (P)."
  },
  {
    "id": "M12_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của mặt phẳng và mặt cầu (Mặt phẳng tiếp diện)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Có bao nhiêu giá trị nguyên của m để mặt phẳng (P): x + 2y + 2z + m = 0 cắt mặt cầu (S): x² + y² + z² = 4 theo một đường tròn có bán kính lớn hơn √3?",
    "options": [
      "7",
      "3",
      "5",
      "6"
    ],
    "correctIndex": 2,
    "hint": "Từ r = √(R² - d²) > √3 suy ra điều kiện cho d; sau đó d = |m|/3.",
    "explanation": "Bước 1 (kiến thức): (P) cắt (S) theo đường tròn bán kính r = √(R² - d²) với d = d(O, (P)). Tâm O(0; 0; 0), R = 2.\nBước 2: r > √3 ⇔ 4 - d² > 3 ⇔ d² < 1 ⇔ d < 1. Với d = |m|/√(1 + 4 + 4) = |m|/3, điều kiện là |m|/3 < 1 ⇔ |m| < 3 ⇔ -3 < m < 3.\nBước 3: m nguyên: m ∈ {-2; -1; 0; 1; 2}, có 5 giá trị. Kiểm tra biên: m = ±3 cho d = 1, r = √3 (không lớn hơn √3, nên bị loại).\nVì sao nhiễu sai: 7 giá trị (m từ -3 đến 3) là khi bao cả hai biên m = ±3 (khi đó r = √3, không thỏa r > √3); 3 hoặc 6 do đếm sai khoảng.\nMẹo: bất đẳng thức chặt (r > √3) loại hai giá trị biên."
  },
  {
    "id": "M12_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của mặt phẳng và mặt cầu (Mặt phẳng tiếp diện)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho mặt cầu (S): (x - 1)² + (y - 1)² + (z - 1)² = 9. Mặt phẳng (P) cắt (S) theo đường tròn có chu vi lớn nhất thì (P) phải đi qua điểm nào sau đây?",
    "options": [
      "A(1; 1; 4)",
      "O(0; 0; 0)",
      "B(4; 1; 1)",
      "I(1; 1; 1)"
    ],
    "correctIndex": 3,
    "hint": "Chu vi 2πr lớn nhất khi r lớn nhất, tức khoảng cách từ tâm đến (P) nhỏ nhất.",
    "explanation": "Bước 1 (kiến thức): chu vi đường tròn giao tuyến là C = 2πr với r = √(R² - d²), nên C lớn nhất khi d nhỏ nhất.\nBước 2: d(I, (P)) ≥ 0, đạt d = 0 khi (P) đi qua tâm I(1; 1; 1); khi đó r = R = 3 và đường tròn là đường tròn lớn của mặt cầu, chu vi 6π.\nBước 3: Vậy (P) phải đi qua tâm I(1; 1; 1).\nVì sao nhiễu sai: A(1; 1; 4) và B(4; 1; 1) đều nằm trên mặt cầu (cách tâm đúng 3); một mặt phẳng đi qua A (hoặc B) mà không đi qua I có d > 0 nên r < R; tương tự điểm O không bắt buộc (OI = √3 < 3 nên O nằm trong mặt cầu; mặt phẳng qua O không nhất thiết qua I).\nMẹo: chu vi lớn nhất ↔ mặt phẳng đi qua tâm ↔ đường tròn lớn."
  },
  {
    "id": "M12_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của mặt phẳng và mặt cầu (Mặt phẳng tiếp diện)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho mặt cầu (S): (x - 2)² + (y + 1)² + (z - 1)² = 16 và mặt phẳng (P): 2x - 2y + z + 11 = 0. Khoảng cách nhỏ nhất từ một điểm thuộc (S) đến (P) bằng:",
    "options": [
      "4",
      "2",
      "10",
      "6"
    ],
    "correctIndex": 1,
    "hint": "Tính d(I, (P)) và so sánh với R; nếu d > R thì khoảng cách nhỏ nhất từ điểm thuộc (S) đến (P) là d - R.",
    "explanation": "Bước 1 (kiến thức): với điểm M thuộc (S), khoảng cách d(M, (P)) nhỏ nhất bằng d(I, (P)) - R nếu (P) nằm ngoài mặt cầu (d(I, (P)) > R); lớn nhất bằng d(I, (P)) + R.\nBước 2: I(2; -1; 1), R = 4. d(I, (P)) = |2·2 - 2·(-1) + 1 + 11|/√(4 + 4 + 1) = |4 + 2 + 1 + 11|/3 = 18/3 = 6 > 4.\nBước 3: d_min = 6 - 4 = 2 (đạt tại giao điểm của mặt cầu với đường thẳng qua I vuông góc (P), nằm giữa I và (P)). Còn d_max = 6 + 4 = 10.\nVì sao nhiễu sai: 10 = d + R là khoảng cách LỚN nhất; 6 chỉ là khoảng cách từ tâm đến (P); 4 là bán kính R.\nMẹo: min = d - R, max = d + R khi mặt phẳng ở ngoài mặt cầu."
  },
  {
    "id": "M12_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Toán 12",
    "category": "exam",
    "difficulty": "easy",
    "question": "Hàm số y = -x³ + 3x² - 4 đồng biến trên khoảng nào?",
    "options": [
      "(-∞; 2)",
      "(2; +∞)",
      "(0; 2)",
      "(-∞; 0)"
    ],
    "correctIndex": 2,
    "hint": "Tính y' rồi giải bất phương trình y' > 0 (hệ số a < 0 nên dấu của y' đảo ngược so với hàm a > 0).",
    "explanation": "Bước 1 (kiến thức): hàm số đồng biến trên khoảng nơi y' > 0.\nBước 2: y' = -3x² + 6x = -3x(x - 2). Giải -3x(x - 2) > 0 ⇔ x(x - 2) < 0 ⇔ 0 < x < 2. Kiểm tra: y'(1) = 3 > 0; y'(-1) = -9 < 0; y'(3) = -9 < 0.\nBước 3: Hàm đồng biến trên (0; 2), nghịch biến trên (-∞; 0) và (2; +∞). Giá trị: y(0) = -4 (cực tiểu), y(2) = -8 + 12 - 4 = 0 (cực đại).\nVì sao nhiễu sai: (-∞; 0) và (2; +∞) là các khoảng NGHỊCH biến (y' < 0) - lỗi hay gặp do coi a < 0 như a > 0; (-∞; 2) chứa cả (-∞; 0) nơi hàm giảm.\nMẹo: bậc ba có a < 0 thì dạng giảm - tăng - giảm: đồng biến ở khoảng giữa hai nghiệm."
  },
  {
    "id": "M12_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Toán 12",
    "category": "exam",
    "difficulty": "easy",
    "question": "Giá trị cực tiểu của hàm số y = x⁴ - 2x² + 5 là:",
    "options": [
      "1",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 2,
    "hint": "Giải y' = 0; hàm trùng phương a > 0 có hai cực tiểu đối xứng; tính y tại điểm cực tiểu (giá trị cực tiểu là tung độ).",
    "explanation": "Bước 1 (kiến thức): y = ax⁴ + bx² + c với a > 0, b < 0 có ba cực trị: một cực đại ở x = 0 và hai cực tiểu đối xứng.\nBước 2: y' = 4x³ - 4x = 4x(x - 1)(x + 1) = 0 ⇔ x = 0, x = ±1. y'' = 12x² - 4: y''(±1) = 8 > 0 (cực tiểu), y''(0) = -4 < 0 (cực đại).\nBước 3: Giá trị cực tiểu y(±1) = 1 - 2 + 5 = 4; giá trị cực đại y(0) = 5.\nVì sao nhiễu sai: 5 là giá trị CỰC ĐẠI (tại x = 0); 1 là x tại điểm cực tiểu (hoành độ), không phải giá trị cực tiểu; 3 không là giá trị cực trị nào (y(±1) = 4).\nMẹo: giá trị cực tiểu là tung độ y_CT; điểm cực tiểu là hoành độ x_CT."
  },
  {
    "id": "M12_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Toán 12",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tiệm cận đứng và tiệm cận ngang của đồ thị hàm số y = (4x - 1)/(2x + 4) lần lượt là:",
    "options": [
      "x = 2 và y = 2",
      "x = -2 và y = -1/4",
      "x = 4 và y = 2",
      "x = -2 và y = 2"
    ],
    "correctIndex": 3,
    "hint": "Tiệm cận đứng lấy từ nghiệm của mẫu; tiệm cận ngang là tỉ số hệ số của x ở tử và mẫu.",
    "explanation": "Bước 1 (kiến thức): với y = (ax + b)/(cx + d), tiệm cận đứng x = -d/c và tiệm cận ngang y = a/c (khi ad - bc ≠ 0).\nBước 2: Mẫu 2x + 4 = 0 ⇔ x = -2; tử tại x = -2 bằng 4·(-2) - 1 = -9 ≠ 0 nên x = -2 là tiệm cận đứng. lim(x→±∞) (4x - 1)/(2x + 4) = 4/2 = 2 nên tiệm cận ngang là y = 2.\nBước 3: Vậy tiệm cận đứng x = -2 và tiệm cận ngang y = 2.\nVì sao nhiễu sai: y = -1/4 là tỉ số b/d (hệ số tự do) chứ không phải a/c; x = 4 lấy hệ số của x ở tử làm hoành độ; x = 2 sai dấu của nghiệm mẫu (2x + 4 = 0 cho x = -2).\nMẹo: nhớ cặp (-d/c; a/c) = (-2; 2)."
  },
  {
    "id": "M12_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Toán 12",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong không gian Oxyz, cho A(1; -1; 2), B(3; 1; 0). Tọa độ vectơ AB là:",
    "options": [
      "(-2; -2; 2)",
      "(2; 2; -2)",
      "(2; 0; -2)",
      "(4; 0; 2)"
    ],
    "correctIndex": 1,
    "hint": "Vectơ AB có tọa độ bằng tọa độ điểm cuối B trừ tọa độ điểm đầu A.",
    "explanation": "Bước 1 (kiến thức): với A(x_A; y_A; z_A), B(x_B; y_B; z_B) thì AB = (x_B - x_A; y_B - y_A; z_B - z_A) (điểm cuối trừ điểm đầu).\nBước 2: x = 3 - 1 = 2; y = 1 - (-1) = 2; z = 0 - 2 = -2. Vậy AB = (2; 2; -2).\nBước 3: Kiểm tra: A + AB = (1 + 2; -1 + 2; 2 - 2) = (3; 1; 0) = B đúng; độ dài |AB| = √(4 + 4 + 4) = 2√3.\nVì sao nhiễu sai: (-2; -2; 2) là vectơ BA = A - B (đảo thứ tự); (4; 0; 2) là tổng A + B (tọa độ vectơ tổng OA + OB, không phải hiệu); (2; 0; -2) tính sai thành phần y (1 - 1 thay vì 1 + 1).\nMẹo: nhớ 'cuối trừ đầu'; trung điểm mới là 'tổng chia 2'."
  },
  {
    "id": "M12_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Toán 12",
    "category": "exam",
    "difficulty": "medium",
    "question": "Mặt phẳng đi qua M(1; 0; -2) và vuông góc với trục Oy có phương trình là:",
    "options": [
      "x + z + 1 = 0",
      "y = 0",
      "z = -2",
      "x = 1"
    ],
    "correctIndex": 1,
    "hint": "Mặt phẳng vuông góc với trục Oy nhận vectơ chỉ phương của trục Oy làm vectơ pháp tuyến.",
    "explanation": "Bước 1 (kiến thức): mặt phẳng vuông góc với đường thẳng thì vectơ chỉ phương của đường thẳng là vectơ pháp tuyến của mặt phẳng. Trục Oy có vectơ chỉ phương j = (0; 1; 0).\nBước 2: Mặt phẳng qua M(1; 0; -2) với pháp tuyến j: 0(x - 1) + 1(y - 0) + 0(z + 2) = 0 ⇔ y = 0.\nBước 3: Đây chính là mặt phẳng tọa độ (Oxz) (vì M có tung độ 0 nên M thuộc (Oxz)). Kiểm tra: M(1; 0; -2) thỏa y = 0.\nVì sao nhiễu sai: x = 1 vuông góc với trục Ox; z = -2 vuông góc với trục Oz; x + z + 1 = 0 có pháp tuyến (1; 0; 1) vuông góc với j = (0; 1; 0), tức mặt phẳng này SONG SONG với trục Oy chứ không vuông góc với Oy (nó đi qua M vì 1 - 2 + 1 = 0 nhưng sai hướng).\nMẹo: vuông góc trục nào thì phương trình chỉ chứa biến của trục đó: vuông góc Oy ⇒ y = hằng số."
  },
  {
    "id": "M12_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Toán 12",
    "category": "exam",
    "difficulty": "medium",
    "question": "Giá trị lớn nhất của hàm số y = (x + 2)/(x - 1) trên đoạn [2; 4] là:",
    "options": [
      "2",
      "3",
      "4",
      "6"
    ],
    "correctIndex": 2,
    "hint": "Xét dấu y' để biết hàm đơn điệu trên đoạn, từ đó chọn đầu mút cho giá trị lớn nhất.",
    "explanation": "Bước 1 (kiến thức): hàm phân thức bậc nhất đơn điệu trên từng khoảng xác định; đoạn [2; 4] không chứa x = 1 nên liên tục trên đó và GTLN, GTNN nằm ở hai đầu mút.\nBước 2: y' = (1·(-1) - 2·1)/(x - 1)² = -3/(x - 1)² < 0 nên hàm nghịch biến trên [2; 4]. Do đó GTLN đạt tại đầu mút trái.\nBước 3: max y = y(2) = (2 + 2)/(2 - 1) = 4; min y = y(4) = 6/3 = 2.\nVì sao nhiễu sai: 2 là GTNN (tại x = 4); y(3) = 5/2 nằm giữa nên không phải max; 3 và 6 không phải giá trị của hàm tại đầu mút nào (6 là tử số tại x = 4 chưa chia cho 3).\nMẹo: hệ số ad - bc = -3 < 0 nên nghịch biến, max ở đầu mút trái."
  },
  {
    "id": "M12_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Toán 12",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tâm và bán kính của mặt cầu (S): x² + y² + z² + 4x - 2y - 4 = 0 là:",
    "options": [
      "I(-2; 1; 0), R = 3",
      "I(2; -1; 0), R = 3",
      "I(-2; 1; 0), R = 9",
      "I(-2; 1; 0), R = 1"
    ],
    "correctIndex": 0,
    "hint": "Tâm có tọa độ bằng nửa hệ số của x, y, z đổi dấu; R = √(a² + b² + c² - d).",
    "explanation": "Bước 1 (kiến thức): phương trình x² + y² + z² - 2ax - 2by - 2cz + d = 0 có tâm I(a; b; c), bán kính R = √(a² + b² + c² - d).\nBước 2: -2a = 4 ⇒ a = -2; -2b = -2 ⇒ b = 1; -2c = 0 ⇒ c = 0; d = -4. Tâm I(-2; 1; 0). R² = 4 + 1 + 0 - (-4) = 9 nên R = 3. (Hoàn thành bình phương: (x + 2)² + (y - 1)² + z² = 9.)\nBước 3: Kết luận I(-2; 1; 0), R = 3.\nVì sao nhiễu sai: I(2; -1; 0) lấy nguyên nửa hệ số mà không đổi dấu; R = 9 là R² chưa lấy căn; R = 1 xuất hiện khi tính R² = a² + b² + c² + d = 5 - 4 = 1 (nhầm dấu của d).\nMẹo: -d nghĩa là cộng thêm 4 vì d = -4."
  },
  {
    "id": "M12_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Toán 12",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tiệm cận xiên của đồ thị hàm số y = (x² + 2x - 2)/(x - 1) đi qua điểm nào dưới đây?",
    "options": [
      "(0; 2)",
      "(1; 4)",
      "(-1; 1)",
      "(2; 4)"
    ],
    "correctIndex": 1,
    "hint": "Chia đa thức để tìm phương trình tiệm cận xiên y = ax + b, rồi thử tọa độ từng điểm.",
    "explanation": "Bước 1 (kiến thức): với phân thức bậc 2 trên bậc 1, phần thương của phép chia là tiệm cận xiên.\nBước 2: x² + 2x - 2 = (x - 1)(x + 3) + 1 (vì (x - 1)(x + 3) = x² + 2x - 3). Do đó y = x + 3 + 1/(x - 1), và 1/(x - 1) → 0 khi x → ±∞, nên tiệm cận xiên là y = x + 3.\nBước 3: Thử các điểm vào y = x + 3: (1; 4): 1 + 3 = 4 đúng; (-1; 1): -1 + 3 = 2 ≠ 1; (0; 2): 0 + 3 = 3 ≠ 2; (2; 4): 2 + 3 = 5 ≠ 4. Chỉ (1; 4) thuộc tiệm cận xiên (lưu ý điểm này có x = 1 là tiệm cận đứng của đồ thị nhưng vẫn thuộc đường thẳng y = x + 3).\nVì sao nhiễu sai: các điểm còn lại không thỏa y = x + 3 như đã thử; phương án (0; 2) là điểm trên đồ thị y(0) = 2 nhưng không phải trên tiệm cận xiên.\nMẹo: kiểm tra y(0) = 2 của đồ thị khác với y = x + 3 tại x = 0 (3), nên đừng lẫn điểm của đồ thị với điểm của tiệm cận."
  },
  {
    "id": "M12_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Toán 12",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong không gian Oxyz, cho A(1; 2; 0), B(2; 0; 1), C(0; 1; 2). Phương trình mặt phẳng (ABC) là:",
    "options": [
      "x + 2y + 2z - 5 = 0",
      "x + y + z + 3 = 0",
      "2x + y + z - 4 = 0",
      "x + y + z - 3 = 0"
    ],
    "correctIndex": 3,
    "hint": "Tìm vectơ pháp tuyến bằng tích có hướng [AB, AC] rồi viết phương trình qua A; hoặc thử tọa độ cả ba điểm vào từng phương án.",
    "explanation": "Bước 1 (kiến thức): mặt phẳng (ABC) có vectơ pháp tuyến n = [AB, AC] khi A, B, C không thẳng hàng.\nBước 2: AB = (1; -2; 1), AC = (-1; -1; 2). [AB, AC] = ((-2)·2 - 1·(-1); 1·(-1) - 1·2; 1·(-1) - (-2)·(-1)) = (-4 + 1; -1 - 2; -1 - 2) = (-3; -3; -3) = -3(1; 1; 1). Chọn n = (1; 1; 1), qua A(1; 2; 0): (x - 1) + (y - 2) + z = 0 ⇔ x + y + z - 3 = 0.\nBước 3: Kiểm tra: A: 1 + 2 + 0 = 3; B: 2 + 0 + 1 = 3; C: 0 + 1 + 2 = 3, tổng tọa độ đều bằng 3.\nVì sao nhiễu sai: x + y + z + 3 = 0 sai dấu hằng số (A cho 6 ≠ 0); 2x + y + z - 4 = 0: A cho 2 + 2 + 0 - 4 = 0 nhưng B cho 4 + 0 + 1 - 4 = 1 ≠ 0; x + 2y + 2z - 5 = 0: A cho 1 + 4 - 5 = 0 nhưng B cho 2 + 0 + 2 - 5 = -1 ≠ 0.\nMẹo: một phương án đúng phải thỏa cả ba điểm; thử hai điểm đã loại được phần lớn nhiễu."
  },
  {
    "id": "M12_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & Kiểm tra Học kỳ I môn Toán 12",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tìm tất cả giá trị của tham số m để hàm số y = -x³ + 3x² + mx - 1 nghịch biến trên ℝ.",
    "options": [
      "m ≥ -3",
      "m ≤ -3",
      "m ≤ 3",
      "m < -3"
    ],
    "correctIndex": 1,
    "hint": "Hàm bậc ba có a < 0 nghịch biến trên ℝ khi y' ≤ 0 với mọi x, tức Δ' ≤ 0.",
    "explanation": "Bước 1 (kiến thức): hàm bậc ba y = ax³ + ... với a = -1 < 0 nghịch biến trên ℝ ⇔ y' ≤ 0 ∀x ∈ ℝ ⇔ Δ' ≤ 0 (tam thức y' có hệ số của x² là -3 < 0).\nBước 2: y' = -3x² + 6x + m. Δ' = 3² - (-3)·m = 9 + 3m. Điều kiện: 9 + 3m ≤ 0 ⇔ m ≤ -3.\nBước 3: Kiểm tra m = -3: y' = -3x² + 6x - 3 = -3(x - 1)² ≤ 0, chỉ bằng 0 tại x = 1 nên hàm vẫn nghịch biến trên ℝ (nhận dấu bằng).\nVì sao nhiễu sai: m < -3 loại nhầm giá trị m = -3; m ≥ -3 và m ≤ 3 sai chiều hoặc sai ngưỡng (ví dụ m = 0 cho y' = -3x² + 6x có dấu dương trên (0; 2), hàm không nghịch biến).\nMẹo: 'đơn điệu trên ℝ' nhận dấu bằng (Δ' = 0) vì y' chỉ triệt tiêu tại một điểm."
  },
  {
    "id": "M12_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khái niệm nguyên hàm và bảng nguyên hàm cơ bản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Họ nguyên hàm của hàm số f(x) = x³ + 2x là:",
    "options": [
      "x⁴/4 + 2x² + C",
      "x⁴ + x² + C",
      "x⁴/4 + x² + C",
      "3x² + 2 + C"
    ],
    "correctIndex": 2,
    "hint": "Dùng công thức ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C cho từng số hạng, nhớ chia cho số mũ mới.",
    "explanation": "Bước 1 (kiến thức): nguyên hàm có tính tuyến tính ∫[f + g]dx = ∫f dx + ∫g dx và ∫k·f dx = k∫f dx; với n ≠ -1: ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C.\nBước 2: ∫x³ dx = x⁴/4; ∫2x dx = 2·x²/2 = x². Do đó ∫(x³ + 2x)dx = x⁴/4 + x² + C.\nBước 3: Kiểm tra bằng đạo hàm: (x⁴/4 + x² + C)' = x³ + 2x đúng.\nVì sao nhiễu sai: x⁴ + x² + C quên chia cho 4; x⁴/4 + 2x² + C quên chia cho 2 ở số hạng 2x (đạo hàm cho x³ + 4x ≠ f); 3x² + 2 + C là ĐẠO HÀM của hàm số, không phải nguyên hàm.\nMẹo: nguyên hàm tăng số mũ lên 1 rồi chia cho số mũ mới; đạo hàm làm ngược lại."
  },
  {
    "id": "M12_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khái niệm nguyên hàm và bảng nguyên hàm cơ bản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên hàm của hàm số f(x) = cos(2x) là:",
    "options": [
      "sin(2x) + C",
      "2 sin(2x) + C",
      "-1/2 sin(2x) + C",
      "1/2 sin(2x) + C"
    ],
    "correctIndex": 3,
    "hint": "Dùng ∫cos(ax + b)dx = (1/a)sin(ax + b) + C; chú ý hệ số a của x.",
    "explanation": "Bước 1 (kiến thức): ∫cos(ax + b)dx = (1/a)sin(ax + b) + C (a ≠ 0), vì đạo hàm hàm hợp sin(ax + b) nhân thêm hệ số a.\nBước 2: Với a = 2, b = 0: ∫cos(2x)dx = (1/2)sin(2x) + C.\nBước 3: Kiểm tra: ((1/2)sin(2x))' = (1/2)·cos(2x)·2 = cos(2x) đúng.\nVì sao nhiễu sai: sin(2x) + C có đạo hàm 2cos(2x) (thừa hệ số 2); 2 sin(2x) + C có đạo hàm 4cos(2x); -(1/2)sin(2x) + C có đạo hàm -cos(2x) (sai dấu: dấu trừ chỉ xuất hiện khi nguyên hàm của sin).\nMẹo: nguyên hàm của cos là sin (không dấu trừ), nguyên hàm của sin là -cos; hàm hợp bậc nhất thì chia cho hệ số a."
  },
  {
    "id": "M12_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khái niệm nguyên hàm và bảng nguyên hàm cơ bản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Họ nguyên hàm của hàm số f(x) = e^(3x) là:",
    "options": [
      "e^(3x+1)/(3x+1) + C",
      "3 e^(3x) + C",
      "1/3 e^(3x) + C",
      "e^(3x) + C"
    ],
    "correctIndex": 2,
    "hint": "Dùng ∫e^(ax)dx = (1/a)e^(ax) + C; kiểm tra bằng cách lấy đạo hàm kết quả.",
    "explanation": "Bước 1 (kiến thức): ∫e^(ax + b)dx = (1/a)e^(ax + b) + C (a ≠ 0), vì (e^(ax))' = a·e^(ax).\nBước 2: Với a = 3, b = 0: ∫e^(3x)dx = (1/3)e^(3x) + C.\nBước 3: Kiểm tra: ((1/3)e^(3x))' = (1/3)·3·e^(3x) = e^(3x) đúng.\nVì sao nhiễu sai: 3e^(3x) + C có đạo hàm 9e^(3x) (nhân thay vì chia); e^(3x) + C có đạo hàm 3e^(3x) (quên hệ số 1/3); e^(3x+1)/(3x+1) là nhầm với công thức nguyên hàm của lũy thừa xⁿ, áp dụng sai cho hàm mũ.\nMẹo: đối với hàm mũ e^u, số mũ không tăng lên 1 như xⁿ; chỉ chia cho hệ số của x."
  },
  {
    "id": "M12_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khái niệm nguyên hàm và bảng nguyên hàm cơ bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm nguyên hàm F(x) của hàm số f(x) = 3x² - 1/x² thỏa mãn F(1) = 2.",
    "options": [
      "F(x) = x³ + 1/x",
      "F(x) = x³ - 1/x + 2",
      "F(x) = x³ + 1/x + 2",
      "F(x) = x³ - 1/x"
    ],
    "correctIndex": 0,
    "hint": "Tìm họ nguyên hàm (nhớ ∫ 1/x² dx = -1/x + C), rồi dùng F(1) = 2 để tìm hằng số C.",
    "explanation": "Bước 1 (kiến thức): ∫x² dx = x³/3 và ∫(1/x²)dx = ∫x⁻² dx = -1/x + C. Do đó với f(x) = 3x² - 1/x²: F(x) = 3·(x³/3) - (-1/x) + C = x³ + 1/x + C.\nBước 2: Điều kiện F(1) = 2: 1³ + 1/1 + C = 2 ⇔ 2 + C = 2 ⇒ C = 0. Vậy F(x) = x³ + 1/x.\nBước 3: Kiểm tra: F'(x) = 3x² - 1/x² = f(x) và F(1) = 1 + 1 = 2 đúng.\nVì sao nhiễu sai: F(x) = x³ - 1/x có đạo hàm 3x² + 1/x² (sai dấu số hạng thứ hai); các phương án có '+ 2' sai vì khi đó F(1) = 4 (phương án x³ + 1/x + 2) hoặc F(1) = 2 nhưng đạo hàm sai dấu (x³ - 1/x + 2).\nMẹo: -(−1/x) = +1/x; thử lại bằng đạo hàm của 1/x là -1/x²."
  },
  {
    "id": "M12_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khái niệm nguyên hàm và bảng nguyên hàm cơ bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Nguyên hàm của hàm số f(x) = 2ˣ là:",
    "options": [
      "2ˣ + C",
      "2^(x+1)/(x+1) + C",
      "2ˣ·ln(2) + C",
      "2ˣ/ln(2) + C"
    ],
    "correctIndex": 3,
    "hint": "Nhớ công thức đạo hàm (aˣ)' = aˣ·ln(a) rồi suy ngược lại nguyên hàm.",
    "explanation": "Bước 1 (kiến thức): vì (aˣ)' = aˣ·ln(a) nên ∫aˣ dx = aˣ/ln(a) + C (0 < a ≠ 1).\nBước 2: Với a = 2: ∫2ˣ dx = 2ˣ/ln(2) + C.\nBước 3: Kiểm tra: (2ˣ/ln 2)' = (2ˣ·ln 2)/ln 2 = 2ˣ đúng.\nVì sao nhiễu sai: 2ˣ·ln(2) + C có đạo hàm 2ˣ·(ln 2)² (nhân thay vì chia - đây là công thức ĐẠO HÀM); 2ˣ + C có đạo hàm 2ˣ·ln 2 (≠ 2ˣ); 2^(x+1)/(x+1) là sai khi áp dụng công thức lũy thừa xⁿ cho hàm mũ có biến ở số mũ.\nMẹo: hàm mũ aˣ: đạo hàm nhân ln a, nguyên hàm chia ln a."
  },
  {
    "id": "M12_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khái niệm nguyên hàm và bảng nguyên hàm cơ bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Họ nguyên hàm của hàm số f(x) = 1/(2x + 1) trên khoảng (-1/2; +∞) là:",
    "options": [
      "2 ln(2x + 1) + C",
      "-1/(2x + 1)² + C",
      "ln(2x + 1) + C",
      "1/2 ln(2x + 1) + C"
    ],
    "correctIndex": 3,
    "hint": "Dùng ∫1/(ax + b)dx = (1/a)ln|ax + b| + C; trên khoảng đã cho 2x + 1 > 0.",
    "explanation": "Bước 1 (kiến thức): ∫1/(ax + b)dx = (1/a)ln|ax + b| + C (a ≠ 0), vì (ln|ax + b|)' = a/(ax + b).\nBước 2: Với a = 2, b = 1: ∫1/(2x + 1)dx = (1/2)ln|2x + 1| + C. Trên (-1/2; +∞) ta có 2x + 1 > 0 nên bỏ dấu trị tuyệt đối: (1/2)ln(2x + 1) + C.\nBước 3: Kiểm tra: ((1/2)ln(2x + 1))' = (1/2)·2/(2x + 1) = 1/(2x + 1) đúng.\nVì sao nhiễu sai: ln(2x + 1) + C có đạo hàm 2/(2x + 1) (thừa 2); 2ln(2x + 1) + C có đạo hàm 4/(2x + 1); -1/(2x + 1)² có đạo hàm 4/(2x + 1)³ (nó là nguyên hàm của 2/(2x + 1)², không liên quan).\nMẹo: ∫ 1/u dx = (1/u')·ln|u| khi u là hàm bậc nhất."
  },
  {
    "id": "M12_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khái niệm nguyên hàm và bảng nguyên hàm cơ bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm nguyên hàm của hàm số f(x) = sin²(x).",
    "options": [
      "x/2 + 1/4 sin(2x) + C",
      "1/3 sin³(x) + C",
      "x/2 - 1/4 sin(2x) + C",
      "-cos²(x) + C"
    ],
    "correctIndex": 2,
    "hint": "Hạ bậc: sin²(x) = (1 - cos(2x))/2 rồi lấy nguyên hàm từng số hạng.",
    "explanation": "Bước 1 (kiến thức): công thức hạ bậc sin²x = (1 - cos 2x)/2 đưa hàm về dạng có thể lấy nguyên hàm trực tiếp.\nBước 2: ∫sin²x dx = ∫(1/2 - (1/2)cos 2x)dx = x/2 - (1/2)·(1/2)sin 2x + C = x/2 - (1/4)sin 2x + C.\nBước 3: Kiểm tra: (x/2 - (1/4)sin 2x)' = 1/2 - (1/4)·2cos 2x = (1 - cos 2x)/2 = sin²x đúng.\nVì sao nhiễu sai: x/2 + (1/4)sin 2x + C là nguyên hàm của cos²x (vì cos²x = (1 + cos 2x)/2), không phải của sin²x; (1/3)sin³x + C có đạo hàm sin²x·cos x (không đúng); -cos²x + C có đạo hàm 2cos x·sin x = sin 2x.\nMẹo: sin² trừ, cos² cộng: sin²x = (1 - cos 2x)/2, cos²x = (1 + cos 2x)/2."
  },
  {
    "id": "M12_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khái niệm nguyên hàm và bảng nguyên hàm cơ bản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biết F(x) là một nguyên hàm của f(x) = 1/cos²(x) trên khoảng (-π/2; π/2) và F(π/4) = 2. Giá trị F(0) bằng:",
    "options": [
      "0",
      "-1",
      "2",
      "1"
    ],
    "correctIndex": 3,
    "hint": "Nhớ (tan x)' = 1/cos²x để tìm họ nguyên hàm, rồi dùng F(π/4) = 2 để tìm hằng số.",
    "explanation": "Bước 1 (kiến thức): vì (tan x)' = 1/cos²x trên (-π/2; π/2) nên ∫(1/cos²x)dx = tan x + C.\nBước 2: Từ F(π/4) = 2: tan(π/4) + C = 2 ⇔ 1 + C = 2 ⇒ C = 1. Vậy F(x) = tan x + 1.\nBước 3: F(0) = tan 0 + 1 = 0 + 1 = 1.\nVì sao nhiễu sai: 2 là giá trị F(π/4) cho trước (không phải F(0)); 0 là kết quả khi quên hằng số C (tan 0 = 0); -1 là kết quả khi tính C = -3 hay sai dấu khi thế tan(π/4) = -1.\nMẹo: nhớ tan(π/4) = 1 và tan 0 = 0; hằng số C quyết định giá trị của F tại mọi điểm."
  },
  {
    "id": "M12_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khái niệm nguyên hàm và bảng nguyên hàm cơ bản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một vật chuyển động với gia tốc a(t) = 6t (m/s²). Biết vận tốc ban đầu v(0) = 2 m/s, vận tốc của vật tại thời điểm t = 3 giây là:",
    "options": [
      "29 m/s",
      "20 m/s",
      "11 m/s",
      "27 m/s"
    ],
    "correctIndex": 0,
    "hint": "Vận tốc v(t) là một nguyên hàm của gia tốc a(t); dùng v(0) = 2 để xác định hằng số.",
    "explanation": "Bước 1 (kiến thức): gia tốc là đạo hàm của vận tốc nên v(t) = ∫a(t)dt.\nBước 2: v(t) = ∫6t dt = 3t² + C. Điều kiện v(0) = 2 cho C = 2, vậy v(t) = 3t² + 2 (m/s).\nBước 3: v(3) = 3·9 + 2 = 29 m/s. Kiểm tra: v'(t) = 6t = a(t) và v(0) = 2.\nVì sao nhiễu sai: 27 m/s là kết quả khi quên cộng vận tốc ban đầu 2 m/s (C = 0); 11 m/s là v(3) khi lấy v = 3t + 2 hay nhầm 6t thành tích phân sai; 20 m/s không khớp với công thức v(t) = 3t² + 2.\nMẹo: vận tốc ban đầu chính là hằng số C khi tích phân gia tốc không có điều kiện khác."
  },
  {
    "id": "M12_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khái niệm nguyên hàm và bảng nguyên hàm cơ bản",
    "category": "exam",
    "difficulty": "hard",
    "question": "Hàm số F(x) = e^(x²) là một nguyên hàm của hàm số nào sau đây?",
    "options": [
      "f(x) = e^(x²)",
      "f(x) = 2x·e^(x²)",
      "f(x) = e^(x²)/(2x)",
      "f(x) = x²·e^(x²-1)"
    ],
    "correctIndex": 1,
    "hint": "F là nguyên hàm của f khi F'(x) = f(x): hãy tính đạo hàm hàm hợp của F.",
    "explanation": "Bước 1 (kiến thức): F(x) là nguyên hàm của f(x) trên K ⇔ F'(x) = f(x) với mọi x ∈ K.\nBước 2: Đạo hàm hàm hợp (e^u)' = u'·e^u với u = x²: F'(x) = (x²)'·e^(x²) = 2x·e^(x²).\nBước 3: Vậy f(x) = 2x·e^(x²).\nVì sao nhiễu sai: x²·e^(x²-1) là kết quả khi áp dụng sai công thức (xⁿ)' cho hàm mũ (như đạo hàm của 'u^x'); e^(x²) là quên nhân đạo hàm của số mũ (2x); e^(x²)/(2x) chia thay vì nhân đạo hàm của số mũ.\nMẹo: đạo hàm của e^u là u'·e^u; nguyên hàm của u'·e^u là e^u."
  },
  {
    "id": "M12_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đổi biến số để tìm nguyên hàm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tìm nguyên hàm ∫ 2x(x² + 1)⁴ dx bằng cách đặt u = x² + 1, ta thu được:",
    "options": [
      "(x² + 1)⁴/4 + C",
      "2(x² + 1)⁵/5 + C",
      "(x² + 1)⁵/5 + C",
      "(x² + 1)⁵ + C"
    ],
    "correctIndex": 2,
    "hint": "u = x² + 1 ⇒ du = 2x dx; viết lại nguyên hàm theo u rồi trả về biến x.",
    "explanation": "Bước 1 (kiến thức): phương pháp đổi biến - đặt u = u(x) thì du = u'(x)dx, đưa nguyên hàm về dạng ∫g(u)du rồi thay lại u = u(x).\nBước 2: u = x² + 1 ⇒ du = 2x dx nên ∫2x(x² + 1)⁴ dx = ∫u⁴ du = u⁵/5 + C = (x² + 1)⁵/5 + C.\nBước 3: Kiểm tra: ((x² + 1)⁵/5)' = (1/5)·5(x² + 1)⁴·2x = 2x(x² + 1)⁴ đúng.\nVì sao nhiễu sai: (x² + 1)⁵ + C quên chia cho 5; 2(x² + 1)⁵/5 + C nhân dư hệ số 2 (đã dùng 2x dx = du); (x² + 1)⁴/4 + C hạ nhầm số mũ.\nMẹo: nếu phần ngoài đúng bằng đạo hàm của biểu thức trong ngoặc, đặt u là biểu thức trong ngoặc."
  },
  {
    "id": "M12_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đổi biến số để tìm nguyên hàm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Họ nguyên hàm của hàm số f(x) = cos(x)·sin³(x) là:",
    "options": [
      "-sin⁴(x)/4 + C",
      "cos⁴(x)/4 + C",
      "3sin²(x)cos(x) + C",
      "sin⁴(x)/4 + C"
    ],
    "correctIndex": 3,
    "hint": "Đặt u = sin x thì du = cos x dx, đưa về nguyên hàm lũy thừa.",
    "explanation": "Bước 1 (kiến thức): khi có dạng u'·uⁿ, đặt u là hàm bên trong. Ở đây u = sin x có u' = cos x xuất hiện sẵn.\nBước 2: du = cos x dx nên ∫cos x·sin³x dx = ∫u³ du = u⁴/4 + C = sin⁴x/4 + C.\nBước 3: Kiểm tra: (sin⁴x/4)' = (1/4)·4sin³x·cos x = sin³x·cos x đúng.\nVì sao nhiễu sai: -sin⁴x/4 + C sai dấu (dấu âm chỉ xuất hiện khi đặt u = cos x, có du = -sin x dx); cos⁴x/4 + C có đạo hàm -cos³x·sin x (≠ f); 3sin²x·cos x là ĐẠO HÀM của sin³x, không phải nguyên hàm.\nMẹo: ∫uⁿ·u' dx = uⁿ⁺¹/(n + 1) + C."
  },
  {
    "id": "M12_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đổi biến số để tìm nguyên hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm họ nguyên hàm ∫ (ln x)/x dx (x > 0).",
    "options": [
      "(ln x)²/2 + C",
      "2(ln x)² + C",
      "ln²(x) + C",
      "1/x² + C"
    ],
    "correctIndex": 0,
    "hint": "Đặt u = ln x thì du = (1/x)dx.",
    "explanation": "Bước 1 (kiến thức): vì (ln x)' = 1/x nên dx/x = d(ln x); đặt u = ln x để chuyển về nguyên hàm của u.\nBước 2: ∫(ln x)/x dx = ∫u du = u²/2 + C = (ln x)²/2 + C.\nBước 3: Kiểm tra: ((ln x)²/2)' = (1/2)·2·ln x·(1/x) = (ln x)/x đúng.\nVì sao nhiễu sai: ln²(x) + C có đạo hàm 2·ln x/x (thừa 2); 2(ln x)² + C có đạo hàm 4·ln x/x; 1/x² + C có đạo hàm -2/x³ (không liên quan).\nMẹo: ln²x = (ln x)² chứ không phải ln(ln x) hay ln(x²); phải chia 2 khi tích phân u.\nKiểm tra thêm: với u = ln x, khi x chạy từ 1 đến e thì u chạy từ 0 đến 1 và ∫[1→e] (ln x)/x dx = ∫[0→1] u du = 1/2, khớp công thức (ln x)²/2 tại hai cận."
  },
  {
    "id": "M12_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đổi biến số để tìm nguyên hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm nguyên hàm ∫ x·e^(x²) dx.",
    "options": [
      "1/2 e^(x²) + C",
      "e^(x²) + C",
      "x²e^(x²)/2 + C",
      "2e^(x²) + C"
    ],
    "correctIndex": 0,
    "hint": "Đặt u = x² thì du = 2x dx nên x dx = du/2.",
    "explanation": "Bước 1 (kiến thức): hàm dưới dấu tích phân có dạng u'·e^u (sai khác hằng số): đặt u = x², du = 2x dx ⇒ x dx = (1/2)du.\nBước 2: ∫x·e^(x²)dx = (1/2)∫e^u du = (1/2)e^u + C = (1/2)e^(x²) + C.\nBước 3: Kiểm tra: ((1/2)e^(x²))' = (1/2)·2x·e^(x²) = x·e^(x²) đúng.\nVì sao nhiễu sai: e^(x²) + C có đạo hàm 2x·e^(x²) (thừa 2); 2e^(x²) + C có đạo hàm 4x·e^(x²); x²e^(x²)/2 + C có đạo hàm chứa thêm số hạng x·e^(x²) + x³e^(x²) (không khớp).\nMẹo: thiếu 2 trong 2x dx thì bù bằng hệ số 1/2 ở ngoài."
  },
  {
    "id": "M12_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đổi biến số để tìm nguyên hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm nguyên hàm ∫ x/√(x² + 3) dx.",
    "options": [
      "1/2 √(x² + 3) + C",
      "2√(x² + 3) + C",
      "√(x² + 3) + C",
      "-√(x² + 3) + C"
    ],
    "correctIndex": 2,
    "hint": "Đặt u = √(x² + 3) hoặc u = x² + 3 và tính vi phân tương ứng.",
    "explanation": "Bước 1 (kiến thức): đặt u = √(x² + 3) thì u² = x² + 3, lấy vi phân hai vế: 2u du = 2x dx ⇒ x dx = u du.\nBước 2: ∫x/√(x² + 3)dx = ∫(u du)/u = ∫du = u + C = √(x² + 3) + C.\nBước 3: Kiểm tra: (√(x² + 3))' = 2x/(2√(x² + 3)) = x/√(x² + 3) đúng. (Cách khác: đặt t = x² + 3, dt = 2x dx, ∫(1/2)t^(-1/2)dt = t^(1/2) + C.)\nVì sao nhiễu sai: 2√(x² + 3) + C có đạo hàm 2x/√(x² + 3) (thừa 2); (1/2)√(x² + 3) + C có đạo hàm x/(2√(x² + 3)) (thiếu); -√(x² + 3) + C sai dấu.\nMẹo: (√u)' = u'/(2√u): số 2 ở mẫu triệt tiêu với 2 trong u' = 2x."
  },
  {
    "id": "M12_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đổi biến số để tìm nguyên hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Họ nguyên hàm của hàm số f(x) = tan(x) trên khoảng (-π/2; π/2) là:",
    "options": [
      "ln(sin x) + C",
      "ln(cos x) + C",
      "1/cos²(x) + C",
      "-ln(cos x) + C"
    ],
    "correctIndex": 3,
    "hint": "Viết tan x = sin x / cos x rồi đặt u = cos x (chú ý du = -sin x dx).",
    "explanation": "Bước 1 (kiến thức): tan x = sin x/cos x; đặt u = cos x thì du = -sin x dx ⇒ sin x dx = -du. Trên (-π/2; π/2) có cos x > 0.\nBước 2: ∫tan x dx = ∫(sin x dx)/cos x = ∫(-du)/u = -ln|u| + C = -ln(cos x) + C.\nBước 3: Kiểm tra: (-ln(cos x))' = -(-sin x)/cos x = tan x đúng.\nVì sao nhiễu sai: ln(cos x) + C có đạo hàm -tan x (sai dấu); ln(sin x) + C có đạo hàm cot x (đó là nguyên hàm của cot); 1/cos²x + C là ĐẠO HÀM của tan x, không phải nguyên hàm của tan x.\nMẹo: ∫tan x dx = -ln|cos x| + C và ∫cot x dx = ln|sin x| + C."
  },
  {
    "id": "M12_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đổi biến số để tìm nguyên hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm nguyên hàm ∫ eˣ/(eˣ + 1) dx.",
    "options": [
      "eˣ·ln(eˣ + 1) + C",
      "ln(eˣ + 1) + C",
      "-ln(eˣ + 1) + C",
      "1/(eˣ + 1) + C"
    ],
    "correctIndex": 1,
    "hint": "Đặt u = eˣ + 1 thì du = eˣ dx, nguyên hàm trở thành ∫du/u.",
    "explanation": "Bước 1 (kiến thức): tử số là đạo hàm của mẫu (eˣ)' = (eˣ + 1)', nên dạng u'/u có nguyên hàm ln|u| + C.\nBước 2: Đặt u = eˣ + 1 > 1 > 0 với mọi x, du = eˣ dx: ∫eˣ/(eˣ + 1)dx = ∫du/u = ln u + C = ln(eˣ + 1) + C.\nBước 3: Kiểm tra: (ln(eˣ + 1))' = eˣ/(eˣ + 1) đúng.\nVì sao nhiễu sai: -ln(eˣ + 1) + C có đạo hàm -eˣ/(eˣ + 1) (sai dấu); 1/(eˣ + 1) + C có đạo hàm -eˣ/(eˣ + 1)²; eˣ·ln(eˣ + 1) có đạo hàm eˣ·ln(eˣ + 1) + e²ˣ/(eˣ + 1) (không khớp).\nMẹo: gặp tử là đạo hàm của mẫu thì ngay lập tức ra ln|mẫu|."
  },
  {
    "id": "M12_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đổi biến số để tìm nguyên hàm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biết F(x) là một nguyên hàm của f(x) = 2x/(x² + 1) và F(0) = 3. Giá trị F(1) bằng:",
    "options": [
      "ln(2) - 3",
      "3",
      "2 ln(2) + 3",
      "ln(2) + 3"
    ],
    "correctIndex": 3,
    "hint": "Tử số là đạo hàm của mẫu; tìm họ nguyên hàm rồi dùng F(0) = 3 để xác định hằng số.",
    "explanation": "Bước 1 (kiến thức): tử 2x là đạo hàm của mẫu x² + 1 nên ∫2x/(x² + 1)dx = ln|x² + 1| + C = ln(x² + 1) + C (vì x² + 1 > 0).\nBước 2: F(0) = ln 1 + C = C = 3 nên F(x) = ln(x² + 1) + 3.\nBước 3: F(1) = ln 2 + 3. Kiểm tra: F'(x) = 2x/(x² + 1) = f(x).\nVì sao nhiễu sai: đáp án 3 là F(0) (quên tính F(1)); ln 2 - 3 có hằng số C = -3 sai dấu; 2 ln 2 + 3 là kết quả khi nhân đôi ln(x² + 1) do dùng hệ số 2 của tử (nhưng 2 đã nằm trong du).\nMẹo: ln(x² + 1) = ln 2 khi x = 1 và = 0 khi x = 0."
  },
  {
    "id": "M12_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đổi biến số để tìm nguyên hàm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm nguyên hàm ∫ x(x + 1)⁵ dx.",
    "options": [
      "(x + 1)⁶/6 + (x + 1)⁵/5 + C",
      "(x + 1)⁷/7 + (x + 1)⁶/6 + C",
      "x²(x + 1)⁶/12 + C",
      "(x + 1)⁷/7 - (x + 1)⁶/6 + C"
    ],
    "correctIndex": 3,
    "hint": "Đặt u = x + 1, khi đó x = u - 1 và dx = du; khai triển rồi lấy nguyên hàm từng số hạng.",
    "explanation": "Bước 1 (kiến thức): khi một thừa số là đa thức bậc nhất lũy thừa, đặt u = x + 1 ⇒ x = u - 1, dx = du để biến thành đa thức theo u.\nBước 2: ∫x(x + 1)⁵dx = ∫(u - 1)u⁵du = ∫(u⁶ - u⁵)du = u⁷/7 - u⁶/6 + C = (x + 1)⁷/7 - (x + 1)⁶/6 + C.\nBước 3: Kiểm tra bằng đạo hàm: [(x + 1)⁷/7 - (x + 1)⁶/6]' = (x + 1)⁶ - (x + 1)⁵ = (x + 1)⁵(x + 1 - 1) = x(x + 1)⁵ đúng.\nVì sao nhiễu sai: (x + 1)⁷/7 + (x + 1)⁶/6 có đạo hàm (x + 1)⁶ + (x + 1)⁵ = (x + 1)⁵(x + 2) (sai dấu); x²(x + 1)⁶/12 và phương án cuối có đạo hàm không bằng x(x + 1)⁵ (ví dụ phương án cuối có đạo hàm (x + 1)⁵ + (x + 1)⁴).\nMẹo: x = u - 1 nên dấu giữa hai số hạng là dấu trừ."
  },
  {
    "id": "M12_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đổi biến số để tìm nguyên hàm",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho ∫ (e^(√x)/√x) dx = a·e^(√x) + C. Giá trị của a bằng:",
    "options": [
      "1/2",
      "2",
      "4",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Đặt u = √x thì du = dx/(2√x); biểu diễn dx/√x theo du.",
    "explanation": "Bước 1 (kiến thức): đặt u = √x (x > 0) thì du = dx/(2√x), suy ra dx/√x = 2 du.\nBước 2: ∫e^(√x)/√x dx = ∫e^u·2 du = 2e^u + C = 2e^(√x) + C.\nBước 3: So sánh với a·e^(√x) + C được a = 2. Kiểm tra: (2e^(√x))' = 2·e^(√x)·1/(2√x) = e^(√x)/√x đúng.\nVì sao nhiễu sai: a = 1 có đạo hàm e^(√x)/(2√x) (thiếu hệ số 2); a = 1/2 có đạo hàm e^(√x)/(4√x); a = 4 có đạo hàm 2e^(√x)/√x (thừa).\nMẹo: (√x)' = 1/(2√x), nên cần nhân 2 để bù lại số 2 ở mẫu.\nCách khác: viết e^(√x)/√x = 2·(e^(√x))' vì (e^(√x))' = e^(√x)/(2√x); do đó nguyên hàm trực tiếp là 2e^(√x) và a = 2."
  },
  {
    "id": "M12_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp nguyên hàm từng phần",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công thức nguyên hàm từng phần đúng là:",
    "options": [
      "∫u dv = uv - ∫u dv",
      "∫u dv = uv - ∫v du",
      "∫u dv = uv + ∫v du",
      "∫u dv = u'v' - ∫v du"
    ],
    "correctIndex": 1,
    "hint": "Suy ra từ quy tắc đạo hàm của tích (uv)' = u'v + uv' bằng cách lấy nguyên hàm hai vế.",
    "explanation": "Bước 1 (kiến thức): quy tắc đạo hàm của tích (u·v)' = u'v + uv', hay d(uv) = v du + u dv.\nBước 2: Lấy nguyên hàm hai vế: uv = ∫v du + ∫u dv. Chuyển vế: ∫u dv = uv - ∫v du.\nBước 3: Đây là công thức nguyên hàm từng phần, thường viết ∫u(x)v'(x)dx = u(x)v(x) - ∫u'(x)v(x)dx.\nVì sao nhiễu sai: ∫u dv = uv + ∫v du sai dấu (phải trừ); ∫u dv = uv - ∫u dv là vòng lặp vô nghĩa (chuyển vế ra 2∫u dv = uv, không đúng); ∫u dv = u'v' - ∫v du dùng tích hai đạo hàm, không đúng với quy tắc đạo hàm của tích.\nMẹo: nhớ 'uv trừ nguyên hàm của v du'."
  },
  {
    "id": "M12_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp nguyên hàm từng phần",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi tính nguyên hàm ∫x·cos(x)dx bằng phương pháp từng phần, ta nên đặt:",
    "options": [
      "u = x, dv = cos(x)dx",
      "u = x·cos(x), dv = dx",
      "u = cos(x), dv = x dx",
      "u = 1, dv = x·cos(x)dx"
    ],
    "correctIndex": 0,
    "hint": "Chọn u là hàm sẽ đơn giản đi khi lấy đạo hàm (đa thức bậc cao hạ bậc), và dv là phần dễ lấy nguyên hàm.",
    "explanation": "Bước 1 (kiến thức): chọn u sao cho du đơn giản hơn u và v = ∫dv dễ tính. Quy tắc ưu tiên đặt u: logarit, đa thức, lượng giác, mũ ('nhất lô, nhì đa, tam lượng, tứ mũ').\nBước 2: Với x·cos x: đa thức x ưu tiên hơn lượng giác nên u = x, dv = cos x dx; khi đó du = dx, v = sin x và ∫x cos x dx = x sin x - ∫sin x dx = x sin x + cos x + C.\nBước 3: Kiểm tra: (x sin x + cos x)' = sin x + x cos x - sin x = x cos x đúng.\nVì sao nhiễu sai: u = cos x, dv = x dx cho v = x²/2 và tích phân sau ∫(x²/2)sin x dx phức tạp hơn (bậc cao hơn); u = 1 hoặc u = x·cos x, dv = dx chỉ vòng lại bài toán ban đầu mà không đơn giản hơn.\nMẹo: đa thức luôn nên là u (trừ khi đi cùng logarit, thì logarit là u)."
  },
  {
    "id": "M12_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp nguyên hàm từng phần",
    "category": "application",
    "difficulty": "medium",
    "question": "Họ nguyên hàm của hàm số f(x) = x·eˣ là:",
    "options": [
      "(1 - x)eˣ + C",
      "x·eˣ + C",
      "(x - 1)eˣ + C",
      "(x + 1)eˣ + C"
    ],
    "correctIndex": 2,
    "hint": "Đặt u = x, dv = eˣ dx rồi áp dụng công thức từng phần một lần.",
    "explanation": "Bước 1 (kiến thức): dạng đa thức nhân hàm mũ thì đặt u = đa thức, dv = hàm mũ dx.\nBước 2: u = x, dv = eˣ dx ⇒ du = dx, v = eˣ. Do đó ∫x·eˣ dx = x·eˣ - ∫eˣ dx = x·eˣ - eˣ + C = (x - 1)eˣ + C.\nBước 3: Kiểm tra: ((x - 1)eˣ)' = eˣ + (x - 1)eˣ = x·eˣ đúng.\nVì sao nhiễu sai: (x + 1)eˣ có đạo hàm (x + 2)eˣ; x·eˣ + C có đạo hàm (x + 1)eˣ (quên số hạng -eˣ); (1 - x)eˣ có đạo hàm -x·eˣ (sai dấu toàn bộ).\nMẹo: ∫x·eˣ dx = (x - 1)eˣ + C là kết quả nên nhớ; thử lại bằng đạo hàm chỉ mất vài giây."
  },
  {
    "id": "M12_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp nguyên hàm từng phần",
    "category": "application",
    "difficulty": "medium",
    "question": "Họ nguyên hàm của hàm số f(x) = ln(x) trên khoảng (0; +∞) là:",
    "options": [
      "1/x + C",
      "ln²(x)/2 + C",
      "x·ln(x) - x + C",
      "x·ln(x) + x + C"
    ],
    "correctIndex": 2,
    "hint": "Đặt u = ln x, dv = dx (coi ln x = ln x · 1) rồi dùng từng phần.",
    "explanation": "Bước 1 (kiến thức): nguyên hàm của ln x không có trong bảng cơ bản nên dùng từng phần với u = ln x, dv = dx.\nBước 2: du = (1/x)dx, v = x. ∫ln x dx = x·ln x - ∫x·(1/x)dx = x·ln x - ∫dx = x·ln x - x + C.\nBước 3: Kiểm tra: (x ln x - x)' = ln x + x·(1/x) - 1 = ln x đúng.\nVì sao nhiễu sai: x ln x + x có đạo hàm ln x + 2 (sai dấu); 1/x + C là ĐẠO HÀM của ln x; ln²x/2 + C có đạo hàm (ln x)/x (là nguyên hàm của (ln x)/x, không phải của ln x).\nMẹo: ∫ln x dx = x ln x - x + C; ∫ln x dx khác ∫(ln x)/x dx."
  },
  {
    "id": "M12_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp nguyên hàm từng phần",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm nguyên hàm ∫x·sin(x)dx.",
    "options": [
      "-x·cos(x) + sin(x) + C",
      "-x·cos(x) - sin(x) + C",
      "x·cos(x) - sin(x) + C",
      "x·cos(x) + sin(x) + C"
    ],
    "correctIndex": 0,
    "hint": "Đặt u = x, dv = sin x dx (khi đó v = -cos x), chú ý dấu khi trừ một số âm.",
    "explanation": "Bước 1 (kiến thức): dạng đa thức nhân lượng giác: u = đa thức, dv = lượng giác dx.\nBước 2: u = x, dv = sin x dx ⇒ du = dx, v = -cos x. ∫x sin x dx = -x cos x - ∫(-cos x)dx = -x cos x + ∫cos x dx = -x cos x + sin x + C.\nBước 3: Kiểm tra: (-x cos x + sin x)' = -cos x + x sin x + cos x = x sin x đúng.\nVì sao nhiễu sai: x cos x + sin x có đạo hàm 2cos x - x sin x; -x cos x - sin x có đạo hàm -2cos x + x sin x; x cos x - sin x có đạo hàm x(-sin x) = -x sin x (sai dấu toàn bộ).\nMẹo: v = -cos x nên 'trừ ∫v du' trở thành '+ ∫cos x dx'."
  },
  {
    "id": "M12_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp nguyên hàm từng phần",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm nguyên hàm ∫x·ln(x)dx (x > 0).",
    "options": [
      "x²/2·ln(x) - x²/4 + C",
      "x²/2·ln(x) - x + C",
      "x²·ln(x) - x²/2 + C",
      "x²/2·ln(x) + x²/4 + C"
    ],
    "correctIndex": 0,
    "hint": "Đặt u = ln x, dv = x dx (ưu tiên u là logarit).",
    "explanation": "Bước 1 (kiến thức): có logarit nhân đa thức thì u = ln x (ưu tiên logarit), dv = đa thức dx.\nBước 2: u = ln x, dv = x dx ⇒ du = dx/x, v = x²/2. ∫x ln x dx = (x²/2)ln x - ∫(x²/2)(1/x)dx = (x²/2)ln x - ∫(x/2)dx = (x²/2)ln x - x²/4 + C.\nBước 3: Kiểm tra: ((x²/2)ln x - x²/4)' = x ln x + x/2 - x/2 = x ln x đúng.\nVì sao nhiễu sai: (x²/2)ln x + x²/4 có đạo hàm x ln x + x (sai dấu); x² ln x - x²/2 có đạo hàm 2x ln x (gấp đôi ở số hạng đầu); (x²/2)ln x - x có đạo hàm x ln x + x/2 - 1 (không khớp).\nMẹo: kết quả hay nhớ: ∫xⁿ ln x dx = xⁿ⁺¹/(n + 1)·(ln x - 1/(n + 1)) + C."
  },
  {
    "id": "M12_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp nguyên hàm từng phần",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm nguyên hàm F(x) của f(x) = (2x + 1)eˣ thỏa mãn F(0) = 1.",
    "options": [
      "F(x) = (2x + 3)eˣ - 2",
      "F(x) = (2x - 1)eˣ + 2",
      "F(x) = (2x + 1)eˣ",
      "F(x) = (2x - 1)eˣ + 1"
    ],
    "correctIndex": 1,
    "hint": "Dùng từng phần với u = 2x + 1, dv = eˣ dx để tìm họ nguyên hàm; sau đó dùng F(0) = 1 để tìm C.",
    "explanation": "Bước 1 (kiến thức): đa thức nhân hàm mũ: u = 2x + 1, dv = eˣ dx ⇒ du = 2dx, v = eˣ.\nBước 2: ∫(2x + 1)eˣ dx = (2x + 1)eˣ - ∫2eˣ dx = (2x + 1)eˣ - 2eˣ + C = (2x - 1)eˣ + C. Điều kiện F(0) = 1: (0 - 1)·1 + C = 1 ⇒ C = 2. Vậy F(x) = (2x - 1)eˣ + 2.\nBước 3: Kiểm tra: F'(x) = 2eˣ + (2x - 1)eˣ = (2x + 1)eˣ và F(0) = -1 + 2 = 1 đúng.\nVì sao nhiễu sai: (2x - 1)eˣ + 1 có F(0) = 0 (sai C); (2x + 3)eˣ - 2 có đạo hàm (2x + 5)eˣ (không khớp); (2x + 1)eˣ có F(0) = 1 nhưng đạo hàm (2x + 3)eˣ ≠ f(x).\nMẹo: tìm họ nguyên hàm trước rồi mới dùng điều kiện đầu để xác định C; thử lại cả hai điều kiện."
  },
  {
    "id": "M12_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp nguyên hàm từng phần",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biết ∫x·cos(2x)dx = (x/2)sin(2x) + a·cos(2x) + C. Giá trị của a là:",
    "options": [
      "1/4",
      "-1/4",
      "1/2",
      "-1/2"
    ],
    "correctIndex": 0,
    "hint": "Đặt u = x, dv = cos 2x dx ⇒ v = (1/2)sin 2x; hoặc đạo hàm vế phải và so với x cos 2x.",
    "explanation": "Bước 1 (kiến thức): từng phần với u = x, dv = cos 2x dx ⇒ du = dx, v = (1/2)sin 2x.\nBước 2: ∫x cos 2x dx = (x/2)sin 2x - ∫(1/2)sin 2x dx = (x/2)sin 2x - (1/2)·(-(1/2)cos 2x) + C = (x/2)sin 2x + (1/4)cos 2x + C. Vậy a = 1/4.\nBước 3: Kiểm tra bằng đạo hàm: [(x/2)sin 2x + a cos 2x]' = (1/2)sin 2x + x cos 2x - 2a sin 2x. Để bằng x cos 2x cần 1/2 - 2a = 0 ⇒ a = 1/4.\nVì sao nhiễu sai: a = -1/4 hay -1/2 ra từ sai dấu khi lấy nguyên hàm của sin 2x (∫sin 2x dx = -(1/2)cos 2x, đã có dấu trừ nên '- ∫' trở thành '+'); a = 1/2 là quên hệ số 1/2 của nguyên hàm sin 2x.\nMẹo: đạo hàm vế phải rồi đồng nhất hệ số là cách kiểm tra nhanh."
  },
  {
    "id": "M12_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp nguyên hàm từng phần",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tính nguyên hàm ∫(x + 1)e^(-x) dx.",
    "options": [
      "(x + 2)e^(-x) + C",
      "-(x + 1)e^(-x) + C",
      "-x·e^(-x) + C",
      "-(x + 2)e^(-x) + C"
    ],
    "correctIndex": 3,
    "hint": "Đặt u = x + 1, dv = e^(-x) dx ⇒ v = -e^(-x); chú ý hai dấu trừ liên tiếp.",
    "explanation": "Bước 1 (kiến thức): ∫e^(-x)dx = -e^(-x). Đặt u = x + 1, dv = e^(-x)dx ⇒ du = dx, v = -e^(-x).\nBước 2: ∫(x + 1)e^(-x)dx = -(x + 1)e^(-x) - ∫(-e^(-x))dx = -(x + 1)e^(-x) + ∫e^(-x)dx = -(x + 1)e^(-x) - e^(-x) + C = -(x + 2)e^(-x) + C.\nBước 3: Kiểm tra: [-(x + 2)e^(-x)]' = -e^(-x) + (x + 2)e^(-x) = (x + 1)e^(-x) đúng.\nVì sao nhiễu sai: -(x + 1)e^(-x) + C có đạo hàm x·e^(-x) (thiếu); -x·e^(-x) có đạo hàm (x - 1)e^(-x); (x + 2)e^(-x) có đạo hàm -(x + 1)e^(-x) (sai dấu toàn bộ).\nMẹo: với e^(-x) mỗi lần tích phân thêm một dấu trừ; kết quả thường có dạng -(đa thức)·e^(-x)."
  },
  {
    "id": "M12_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp nguyên hàm từng phần",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho F(x) = (ax + b)e^(2x) là một nguyên hàm của hàm số f(x) = x·e^(2x). Tổng a + b bằng:",
    "options": [
      "3/4",
      "1/2",
      "-1/4",
      "1/4"
    ],
    "correctIndex": 3,
    "hint": "Lấy đạo hàm F'(x), đồng nhất với x·e^(2x) để lập hệ phương trình cho a và b.",
    "explanation": "Bước 1 (kiến thức): F là nguyên hàm của f ⇔ F' = f. Dùng đạo hàm của tích: [(ax + b)e^(2x)]' = a·e^(2x) + (ax + b)·2e^(2x) = (2ax + a + 2b)e^(2x).\nBước 2: Đồng nhất với x·e^(2x): 2a = 1 và a + 2b = 0. Suy ra a = 1/2, b = -a/2 = -1/4.\nBước 3: a + b = 1/2 - 1/4 = 1/4. Kiểm tra: F(x) = (x/2 - 1/4)e^(2x), F'(x) = (1/2)e^(2x) + (x/2 - 1/4)·2e^(2x) = (1/2 + x - 1/2)e^(2x) = x·e^(2x) đúng.\nVì sao nhiễu sai: 3/4 = 1/2 + 1/4 là khi lấy b = +1/4 (sai dấu); 1/2 là a (quên b); -1/4 là b (quên a).\nMẹo: nghiệm của hệ 2a = 1, a + 2b = 0 cho nhận xét nhanh: a và b trái dấu, |b| = |a|/2."
  },
  {
    "id": "M12_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm tích phân và công thức Newton - Leibniz",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính tích phân I = ∫[0→2] 3x² dx.",
    "options": [
      "4",
      "8",
      "12",
      "6"
    ],
    "correctIndex": 1,
    "hint": "Nguyên hàm của 3x² là x³.",
    "explanation": "Bước 1: Kiến thức nền: nếu F'(x) = f(x) thì ∫[a→b] f(x)dx = F(b) - F(a) (công thức Newton-Leibniz). Với f(x) = 3x² ta chọn F(x) = x³ vì (x³)' = 3x².\nBước 2: Thay cận: I = [x³] từ 0 đến 2 = 2³ - 0³ = 8 - 0 = 8.\nBước 3: Lỗi thường gặp: kết quả 12 chính là f(2) = 3·2² (nhầm giá trị hàm số với tích phân); kết quả 6 xuất hiện khi lấy nhầm nguyên hàm của 3x² là 3x.\nMẹo: luôn đạo hàm lại F(x) để chắc chắn F'(x) = f(x) trước khi thay cận.\nKiểm tra: giá trị trung bình của f(x) = 3x² trên [0; 2] là 8/2 = 4, nằm giữa f(0) = 0 và f(2) = 12 nên hợp lý."
  },
  {
    "id": "M12_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm tích phân và công thức Newton - Leibniz",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho ∫[0→3] f(x)dx = 5 và ∫[0→3] g(x)dx = 2. Giá trị của ∫[0→3] [2f(x) - g(x)]dx bằng:",
    "options": [
      "12",
      "7",
      "3",
      "8"
    ],
    "correctIndex": 3,
    "hint": "Sử dụng tính chất tuyến tính của tích phân.",
    "explanation": "Bước 1: Kiến thức nền: tích phân có tính chất tuyến tính: ∫[a→b] [k·f(x) ± g(x)]dx = k·∫[a→b] f(x)dx ± ∫[a→b] g(x)dx (k là hằng số).\nBước 2: Thay ∫[0→3] f(x)dx = 5 và ∫[0→3] g(x)dx = 2: I = 2·5 - 2 = 10 - 2 = 8.\nBước 3: Lỗi thường gặp: kết quả 12 là cộng thay vì trừ (2·5 + 2); kết quả 3 là quên nhân hệ số 2 cho f(x) (5 - 2); kết quả 7 là lấy 5 + 2.\nMẹo: hệ số đứng trước hàm nào thì chỉ nhân cho tích phân của đúng hàm đó.\nKiểm tra: lấy f(x) = 5/3 và g(x) = 2/3 (hằng số trên [0; 3] cho đúng tích phân 5 và 2): 2f - g = 8/3 và ∫[0→3] (8/3)dx = 8, khớp."
  },
  {
    "id": "M12_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm tích phân và công thức Newton - Leibniz",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho ∫[1→2] f(x)dx = 3 và ∫[2→5] f(x)dx = 7. Giá trị của ∫[1→5] f(x)dx bằng:",
    "options": [
      "10",
      "4",
      "21",
      "-4"
    ],
    "correctIndex": 0,
    "hint": "Tính chất cộng tính cận: ∫[a→c] = ∫[a→b] + ∫[b→c].",
    "explanation": "Bước 1: Kiến thức nền: tính chất cộng tính theo cận: ∫[a→c] f(x)dx = ∫[a→b] f(x)dx + ∫[b→c] f(x)dx với mọi điểm b nằm giữa hai cận (hai đoạn phải nối liền nhau).\nBước 2: Hai đoạn [1; 2] và [2; 5] nối liền tại x = 2 nên ∫[1→5] f(x)dx = 3 + 7 = 10.\nBước 3: Lỗi thường gặp: kết quả 21 là nhân 3·7 (nhầm cộng với nhân); kết quả 4 hoặc -4 là lấy hiệu 7 - 3 hoặc 3 - 7 do nhầm với phép đổi cận.\nMẹo: cận cuối của tích phân trước phải trùng cận đầu của tích phân sau thì mới cộng được."
  },
  {
    "id": "M12_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm tích phân và công thức Newton - Leibniz",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính tích phân I = ∫[0→π/2] sin(x)dx.",
    "options": [
      "0",
      "2",
      "-1",
      "1"
    ],
    "correctIndex": 3,
    "hint": "Nguyên hàm của sin(x) là -cos(x).",
    "explanation": "Bước 1: Kiến thức nền: ∫sin(x)dx = -cos(x) + C (vì đạo hàm của cos x là -sin x nên phải có dấu trừ).\nBước 2: I = [-cos x] từ 0 đến π/2 = -cos(π/2) - (-cos 0) = -0 + 1 = 1.\nBước 3: Lỗi thường gặp: kết quả -1 xuất hiện khi lấy nguyên hàm của sin x là cos x (quên dấu trừ): cos(π/2) - cos 0 = -1; kết quả 0 là nhầm cos(π/2) = 1.\nMẹo: sin x ≥ 0 trên [0; π/2] nên tích phân phải dương; kết quả âm là vô lý. Đây là diện tích dưới nửa đầu của một cung sin và bằng 1."
  },
  {
    "id": "M12_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm tích phân và công thức Newton - Leibniz",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính tích phân I = ∫[0→1] e^(2x) dx.",
    "options": [
      "2(e² - 1)",
      "(e² - 1)/2",
      "e²/2",
      "e² - 1"
    ],
    "correctIndex": 1,
    "hint": "∫e^(2x)dx = 1/2 e^(2x).",
    "explanation": "Bước 1: Kiến thức nền: ∫e^(ax)dx = (1/a)·e^(ax) + C (a ≠ 0). Ở đây a = 2 nên nguyên hàm là (1/2)e^(2x).\nBước 2: I = [(1/2)e^(2x)] từ 0 đến 1 = (1/2)(e² - e⁰) = (e² - 1)/2.\nBước 3: Lỗi thường gặp: kết quả e² - 1 là quên hệ số 1/a; kết quả 2(e² - 1) là nhân với 2 thay vì chia cho 2 (nhầm với quy tắc đạo hàm hàm hợp); kết quả e²/2 là quên trừ giá trị tại cận dưới e⁰ = 1.\nMẹo: tích phân hàm hợp bậc nhất luôn có hệ số 1/a, tức chia cho hệ số của x trong số mũ."
  },
  {
    "id": "M12_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm tích phân và công thức Newton - Leibniz",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính tích phân I = ∫[1→e] (1/x) dx.",
    "options": [
      "e - 1",
      "1",
      "0",
      "e"
    ],
    "correctIndex": 1,
    "hint": "Nguyên hàm của 1/x trên (0; +∞) là ln(x).",
    "explanation": "Bước 1: Kiến thức nền: ∫(1/x)dx = ln|x| + C; trên đoạn [1; e] có x > 0 nên nguyên hàm là ln x.\nBước 2: I = [ln x] từ 1 đến e = ln e - ln 1 = 1 - 0 = 1.\nBước 3: Lỗi thường gặp: kết quả e - 1 là coi nguyên hàm của 1/x là x; kết quả e là lấy ln e = e; kết quả 0 là quên ln e = 1.\nMẹo: nhớ ln e = 1 và ln 1 = 0. Nguyên hàm của 1/x là hàm logarit chứ không phải một hàm phân thức.\nKiểm tra: trên [1; e] hàm 1/x giảm từ 1 xuống 1/e nên diện tích dưới đồ thị nằm giữa (1/e)(e - 1) ≈ 0,63 và 1·(e - 1) ≈ 1,72; giá trị 1 thỏa."
  },
  {
    "id": "M12_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm tích phân và công thức Newton - Leibniz",
    "category": "application",
    "difficulty": "medium",
    "question": "Biết ∫[0→a] (2x + 1)dx = 6 với a > 0. Giá trị của a là:",
    "options": [
      "1",
      "3",
      "4",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Tính tích phân theo a rồi giải phương trình bậc hai.",
    "explanation": "Bước 1: Kiến thức nền: tính tích phân với cận chứa tham số a cho ra một biểu thức theo a, sau đó giải phương trình để tìm a. Nguyên hàm của 2x + 1 là x² + x.\nBước 2: ∫[0→a] (2x + 1)dx = [x² + x] từ 0 đến a = a² + a. Giải a² + a = 6 ⇔ a² + a - 6 = 0 ⇔ (a - 2)(a + 3) = 0 ⇔ a = 2 hoặc a = -3.\nBước 3: Đề cho a > 0 nên loại a = -3, nhận a = 2. Kiểm tra: 2² + 2 = 6 đúng.\nLỗi thường gặp: thử a = 3 cho 3² + 3 = 12 ≠ 6; a = 1 cho 2; a = 4 cho 20. Luôn kiểm tra điều kiện của tham số để loại nghiệm không phù hợp."
  },
  {
    "id": "M12_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm tích phân và công thức Newton - Leibniz",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hàm số f(x) có đạo hàm liên tục trên [1; 4], f(1) = 2 và f(4) = 10. Giá trị của ∫[1→4] f'(x)dx bằng:",
    "options": [
      "5",
      "-8",
      "8",
      "12"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức Newton - Leibniz: ∫[a→b] f'(x)dx = f(b) - f(a).",
    "explanation": "Bước 1: Kiến thức nền: f(x) là một nguyên hàm của f'(x) nên ∫[a→b] f'(x)dx = f(b) - f(a). Ta không cần biết công thức cụ thể của f.\nBước 2: Thay a = 1, b = 4: ∫[1→4] f'(x)dx = f(4) - f(1) = 10 - 2 = 8.\nBước 3: Lỗi thường gặp: kết quả -8 do đảo thứ tự f(a) - f(b); kết quả 12 là cộng 10 + 2; kết quả 5 là lấy 10 chia 2.\nMẹo: tích phân của đạo hàm chính là độ biến thiên của hàm số: giá trị ở cận cuối trừ giá trị ở cận đầu.\nKiểm tra: lấy f(x) = (8/3)x - 2/3 thì f(1) = 2, f(4) = 10 và f'(x) = 8/3, ∫[1→4] (8/3)dx = (8/3)·3 = 8, khớp với f(4) - f(1)."
  },
  {
    "id": "M12_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm tích phân và công thức Newton - Leibniz",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tính tích phân I = ∫[0→2] |x - 1| dx.",
    "options": [
      "0",
      "2",
      "1",
      "1/2"
    ],
    "correctIndex": 2,
    "hint": "Tách cận tại x = 1: ∫[0→1] (1 - x)dx + ∫[1→2] (x - 1)dx.",
    "explanation": "Bước 1: Kiến thức nền: với tích phân chứa giá trị tuyệt đối, ta xét dấu biểu thức bên trong rồi tách đoạn tại điểm đổi dấu. Ở đây x - 1 đổi dấu tại x = 1.\nBước 2: Trên [0; 1] có |x - 1| = 1 - x, trên [1; 2] có |x - 1| = x - 1. Do đó I = ∫[0→1] (1 - x)dx + ∫[1→2] (x - 1)dx = [x - x²/2] từ 0 đến 1 + [x²/2 - x] từ 1 đến 2 = 1/2 + 1/2 = 1.\nBước 3: Lỗi thường gặp: kết quả 0 là bỏ dấu giá trị tuyệt đối (∫[0→2] (x - 1)dx = 0 vì hai phần triệt tiêu); kết quả 1/2 là chỉ tính một nửa.\nMẹo hình học: |x - 1| trên [0; 2] tạo hai tam giác vuông cân cạnh 1, mỗi cái có diện tích 1/2."
  },
  {
    "id": "M12_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm tích phân và công thức Newton - Leibniz",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một ô tô đang chạy với vận tốc 10 m/s thì người lái đạp phanh; từ thời điểm đó ô tô chuyển động chậm dần đều với vận tốc v(t) = 10 - 2t (m/s). Quãng đường ô tô đi được từ lúc đạp phanh đến khi dừng hẳn là:",
    "options": [
      "20 m",
      "25 m",
      "50 m",
      "12,5 m"
    ],
    "correctIndex": 1,
    "hint": "Ô tô dừng hẳn khi v(t) = 0 ⇔ t = 5 s. Quãng đường S = ∫[0→5] v(t)dt.",
    "explanation": "Bước 1: Kiến thức nền: quãng đường là tích phân của vận tốc: S = ∫[t₁→t₂] v(t)dt (khi v ≥ 0). Ô tô dừng hẳn khi v(t) = 0.\nBước 2: 10 - 2t = 0 ⇔ t = 5 s. Khi đó S = ∫[0→5] (10 - 2t)dt = [10t - t²] từ 0 đến 5 = 50 - 25 = 25 m.\nBước 3: Lỗi thường gặp: kết quả 50 m là lấy 10·5 (coi như chuyển động đều, quên trừ t²); kết quả 20 m do tính sai thời gian dừng (lấy t = 4); kết quả 12,5 m là chia đôi nhầm.\nKiểm tra bằng vật lí: S = v₀²/(2a) = 10²/(2·2) = 25 m, khớp."
  },
  {
    "id": "M12_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương pháp đổi biến số và từng phần trong tính tích phân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính tích phân I = ∫[0→1] 2x(x² + 1)³ dx bằng cách đặt u = x² + 1, ta được:",
    "options": [
      "2∫[1→2] u³ du",
      "∫[0→1] u³ du",
      "∫[1→2] u³ du",
      "1/2 ∫[1→2] u³ du"
    ],
    "correctIndex": 2,
    "hint": "Đổi cận: x = 0 ⇒ u = 1; x = 1 ⇒ u = 2.",
    "explanation": "Bước 1: Kiến thức nền: khi đổi biến u = u(x) thì du = u'(x)dx và phải đổi cả hai cận: x = a ⇒ u(a), x = b ⇒ u(b).\nBước 2: Đặt u = x² + 1 ⇒ du = 2x dx, nên 2x(x² + 1)³dx = u³ du. Cận: x = 0 ⇒ u = 1; x = 1 ⇒ u = 2. Vậy I = ∫[1→2] u³ du (= 15/4).\nBước 3: Lỗi thường gặp: giữ nguyên cận [0; 1] sau khi đã đổi sang biến u là sai; thêm hệ số 2 hoặc 1/2 là nhầm vì 2x dx đã bằng đúng du.\nMẹo: thấy u' = 2x đứng cạnh hàm của u là dấu hiệu đổi biến; hệ số khớp sẵn thì không cần thêm hệ số."
  },
  {
    "id": "M12_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương pháp đổi biến số và từng phần trong tính tích phân",
    "category": "application",
    "difficulty": "medium",
    "question": "Giá trị của tích phân I = ∫[0→π/2] sin²(x)·cos(x) dx bằng:",
    "options": [
      "2/3",
      "1/3",
      "1/4",
      "1/2"
    ],
    "correctIndex": 1,
    "hint": "Đặt u = sin(x) ⇒ du = cos(x)dx.",
    "explanation": "Bước 1: Kiến thức nền: dạng ∫ uⁿ·u' dx thì đặt u = hàm bên trong. Ở đây u = sin x ⇒ du = cos x dx.\nBước 2: Đổi cận: x = 0 ⇒ u = 0; x = π/2 ⇒ u = 1. Khi đó I = ∫[0→1] u² du = [u³/3] từ 0 đến 1 = 1/3.\nBước 3: Lỗi thường gặp: kết quả 2/3 là lấy đạo hàm (2u) thay vì nguyên hàm; kết quả 1/2 là coi nguyên hàm của u² là u²/2; kết quả 1/4 là dùng u⁴/4.\nMẹo: nguyên hàm của uⁿ là uⁿ⁺¹/(n + 1); với n = 2 thì phải chia cho 3.\nKiểm tra: nguyên hàm trực tiếp là sin³x/3 vì (sin³x/3)' = sin²x·cos x; thay cận được sin³(π/2)/3 - sin³(0)/3 = 1/3 - 0 = 1/3."
  },
  {
    "id": "M12_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương pháp đổi biến số và từng phần trong tính tích phân",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính tích phân I = ∫[0→1] x·e^x dx.",
    "options": [
      "1",
      "e - 1",
      "e",
      "2"
    ],
    "correctIndex": 0,
    "hint": "Dùng tích phân từng phần với u = x, dv = e^x dx.",
    "explanation": "Bước 1: Kiến thức nền: tích phân từng phần ∫[a→b] u dv = [uv] từ a đến b - ∫[a→b] v du. Với x·e^x chọn u = x (đa thức, đạo hàm đơn giản hơn) và dv = e^x dx.\nBước 2: du = dx, v = e^x. I = [x·e^x] từ 0 đến 1 - ∫[0→1] e^x dx = e - (e - 1) = 1.\nBước 3: Lỗi thường gặp: kết quả e - 1 là quên số hạng [x·e^x] ở cận trên (chỉ tính ∫e^x dx); kết quả e là bỏ phần trừ ∫e^x dx.\nKiểm tra: (x·e^x - e^x)' = x·e^x nên nguyên hàm là (x - 1)e^x, thay cận được 0 - (-1) = 1."
  },
  {
    "id": "M12_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương pháp đổi biến số và từng phần trong tính tích phân",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính tích phân I = ∫[1→e] ln(x) dx.",
    "options": [
      "e",
      "1",
      "e - 1",
      "2"
    ],
    "correctIndex": 1,
    "hint": "Đặt u = ln(x), dv = dx.",
    "explanation": "Bước 1: Kiến thức nền: với hàm ln x, ta dùng tích phân từng phần và đặt u = ln x (đạo hàm 1/x đơn giản), dv = dx.\nBước 2: du = dx/x, v = x. I = [x·ln x] từ 1 đến e - ∫[1→e] 1 dx = (e·1 - 1·0) - (e - 1) = e - e + 1 = 1.\nBước 3: Lỗi thường gặp: kết quả e - 1 là chỉ tính ∫dx mà quên số hạng [x·ln x]; kết quả e là bỏ phần trừ ∫dx.\nMẹo: nên nhớ nguyên hàm của ln x là x·ln x - x + C. Thay cận: (e - e) - (0 - 1) = 1.\nKiểm tra: F(x) = x·ln x - x có F'(x) = ln x + 1 - 1 = ln x. Ước lượng: trên [1; e] có 0 ≤ ln x ≤ 1 và độ dài đoạn e - 1 ≈ 1,72 nên I < 1,72; giá trị 1 hợp lý."
  },
  {
    "id": "M12_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương pháp đổi biến số và từng phần trong tính tích phân",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính tích phân I = ∫[0→√3] x / √(x² + 1) dx.",
    "options": [
      "2",
      "1/2",
      "√3 - 1",
      "1"
    ],
    "correctIndex": 3,
    "hint": "Đặt u = √(x² + 1) ⇒ u du = x dx.",
    "explanation": "Bước 1: Kiến thức nền: dạng ∫ x dx/√(x² + k) thì đặt u = √(x² + 1) ⇒ u² = x² + 1 ⇒ u du = x dx.\nBước 2: Cận: x = 0 ⇒ u = 1; x = √3 ⇒ u = 2. I = ∫[1→2] (u du)/u = ∫[1→2] du = 2 - 1 = 1.\nCách khác: (√(x² + 1))' = x/√(x² + 1) nên nguyên hàm chính là √(x² + 1), do đó I = √4 - √1 = 1.\nBước 3: Lỗi thường gặp: kết quả 2 là chỉ lấy giá trị tại cận trên mà quên trừ giá trị tại cận dưới; kết quả √3 - 1 là lấy hiệu hai cận của x mà không tính tích phân.\nKiểm tra: x/√(x² + 1) ≥ 0 trên [0; √3] và lớn nhất tại x = √3 là √3/2 ≈ 0,87 nên I < 0,87·√3 ≈ 1,5; giá trị 1 thỏa."
  },
  {
    "id": "M12_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương pháp đổi biến số và từng phần trong tính tích phân",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho ∫[0→2] f(x)dx = 6. Giá trị của ∫[0→1] f(2x)dx bằng:",
    "options": [
      "12",
      "3",
      "3/2",
      "6"
    ],
    "correctIndex": 1,
    "hint": "Đặt t = 2x ⇒ dt = 2dx.",
    "explanation": "Bước 1: Kiến thức nền: đổi biến t = ax thì dx = dt/a và cận đổi tương ứng: ∫[α→β] f(ax)dx = (1/a)·∫[aα→aβ] f(t)dt.\nBước 2: Đặt t = 2x ⇒ dx = dt/2; x = 0 ⇒ t = 0, x = 1 ⇒ t = 2. Suy ra ∫[0→1] f(2x)dx = (1/2)·∫[0→2] f(t)dt = (1/2)·6 = 3.\nBước 3: Lỗi thường gặp: kết quả 6 là quên hệ số 1/2; kết quả 12 là nhân với 2 thay vì chia 2; kết quả 3/2 là chia 4 (dùng hệ số 1/2 hai lần).\nMẹo: biến bị nén hệ số a thì khoảng lấy tích phân co lại a lần nên kết quả bị chia cho a."
  },
  {
    "id": "M12_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương pháp đổi biến số và từng phần trong tính tích phân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tính tích phân I = ∫[0→π/2] x·cos(x) dx.",
    "options": [
      "1",
      "π/2 - 1",
      "π - 1",
      "π/2 + 1"
    ],
    "correctIndex": 1,
    "hint": "Đặt u = x, dv = cos(x)dx ⇒ v = sin(x).",
    "explanation": "Bước 1: Kiến thức nền: ∫u dv = uv - ∫v du. Với tích của đa thức và lượng giác, chọn u = x, dv = cos x dx.\nBước 2: du = dx, v = sin x. I = [x·sin x] từ 0 đến π/2 - ∫[0→π/2] sin x dx = π/2 - [-cos x] từ 0 đến π/2 = π/2 - 1.\nBước 3: Lỗi thường gặp: kết quả π/2 + 1 là sai dấu khi tính ∫sin x dx; kết quả 1 là quên số hạng [x·sin x]; kết quả π - 1 là tính nhầm [x·sin x] thành π.\nKiểm tra: (x·sin x + cos x)' = x·cos x, thay cận: (π/2 + 0) - (0 + 1) = π/2 - 1."
  },
  {
    "id": "M12_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương pháp đổi biến số và từng phần trong tính tích phân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biết ∫[1→e] (ln x)/x dx = a/b (a/b tối giản). Giá trị của a + b bằng:",
    "options": [
      "5",
      "2",
      "4",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Đặt u = ln(x) ⇒ du = (1/x)dx.",
    "explanation": "Bước 1: Kiến thức nền: biểu thức chứa ln x đi kèm 1/x gợi ý đặt u = ln x vì (ln x)' = 1/x, tức du = dx/x.\nBước 2: Cận: x = 1 ⇒ u = 0; x = e ⇒ u = 1. I = ∫[0→1] u du = [u²/2] từ 0 đến 1 = 1/2. Phân số 1/2 đã tối giản nên a = 1, b = 2.\nBước 3: Vậy a + b = 3.\nLỗi thường gặp: nếu tính nhầm tích phân bằng 1/3 sẽ ra 4, bằng 2/3 sẽ ra 5, bằng 1 sẽ ra 2.\nMẹo: nhớ ∫u du = u²/2 và luôn rút gọn phân số trước khi cộng a + b.\nKiểm tra: trên [1; e] có 0 ≤ ln x/x ≤ 1/e ≈ 0,37 và độ dài đoạn e - 1 ≈ 1,72 nên I ≤ 0,63; giá trị 1/2 thỏa. Nguyên hàm trực tiếp là (ln x)²/2, thay cận được 1/2 - 0."
  },
  {
    "id": "M12_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương pháp đổi biến số và từng phần trong tính tích phân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hàm số f(x) liên tục trên ℝ thỏa mãn ∫[0→3] f(x)dx = 8. Tính I = ∫[0→1] x·f(3x²) dx.",
    "options": [
      "16/3",
      "4",
      "8/3",
      "4/3"
    ],
    "correctIndex": 3,
    "hint": "Đặt t = 3x² ⇒ dt = 6x dx.",
    "explanation": "Bước 1: Kiến thức nền: với tích phân ∫ f(g(x))·g'(x)dx ta đặt t = g(x). Ở đây g(x) = 3x² có g'(x) = 6x nên x dx = dt/6.\nBước 2: Đổi cận: x = 0 ⇒ t = 0; x = 1 ⇒ t = 3. Khi đó I = (1/6)·∫[0→3] f(t)dt = 8/6 = 4/3.\nBước 3: Lỗi thường gặp: kết quả 8/3 là dùng hệ số 1/3 (đạo hàm sai); kết quả 4 là dùng 1/2 (nhầm với đạo hàm của x²); kết quả 16/3 là nhân nhầm với 2/3.\nMẹo: luôn tính đúng dt = (hệ số đạo hàm)·x dx rồi mới quy đổi.\nKiểm tra: chọn f(t) = 8/3 (hằng số, ∫[0→3] f = 8); khi đó I = ∫[0→1] x·(8/3)dx = (8/3)·(1/2) = 4/3, khớp."
  },
  {
    "id": "M12_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương pháp đổi biến số và từng phần trong tính tích phân",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho ∫[0→1] x·f'(x)dx = 5 và f(1) = 8. Giá trị của ∫[0→1] f(x)dx bằng:",
    "options": [
      "3",
      "13",
      "5",
      "-3"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng tích phân từng phần cho ∫[0→1] x·f'(x)dx với u = x, dv = f'(x)dx.",
    "explanation": "Bước 1: Kiến thức nền: ∫[a→b] u dv = [uv] từ a đến b - ∫[a→b] v du. Chọn u = x, dv = f'(x)dx ⇒ du = dx, v = f(x).\nBước 2: 5 = ∫[0→1] x·f'(x)dx = [x·f(x)] từ 0 đến 1 - ∫[0→1] f(x)dx = (1·f(1) - 0·f(0)) - ∫[0→1] f(x)dx = 8 - ∫[0→1] f(x)dx.\nBước 3: Suy ra ∫[0→1] f(x)dx = 8 - 5 = 3.\nLỗi thường gặp: kết quả 13 là cộng nhầm 8 + 5; kết quả -3 là đảo dấu; kết quả 5 là coi hai tích phân bằng nhau. Số hạng 0·f(0) bằng 0 nên chỉ còn f(1).\nKiểm tra bằng ví dụ: f(x) = 10x - 2 có f(1) = 8, ∫[0→1] x·10 dx = 5 đúng giả thiết; còn ∫[0→1] (10x - 2)dx = 5 - 2 = 3, khớp."
  },
  {
    "id": "M12_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính diện tích hình phẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Diện tích hình phẳng giới hạn bởi đồ thị hàm số y = f(x) liên tục trên [a; b], trục hoành và hai đường thẳng x = a, x = b được tính bởi công thức:",
    "options": [
      "S = ∫[a→b] f(x) dx",
      "S = ∫[a→b] |f(x)| dx",
      "S = π ∫[a→b] f²(x) dx",
      "S = π ∫[a→b] |f(x)| dx"
    ],
    "correctIndex": 1,
    "hint": "Diện tích luôn không âm nên phải có dấu giá trị tuyệt đối.",
    "explanation": "Bước 1: Kiến thức nền: diện tích luôn không âm. Khi f(x) đổi dấu trên [a; b], phần đồ thị nằm dưới trục Ox cho tích phân âm nên phải dùng |f(x)|.\nBước 2: Hình phẳng giới hạn bởi y = f(x), y = 0, x = a, x = b có diện tích S = ∫[a→b] |f(x)| dx.\nBước 3: Lỗi thường gặp: ∫f(x)dx không có giá trị tuyệt đối chỉ cho diện tích đại số (có thể bằng 0 hoặc âm); công thức có thừa số π và f² là thể tích khối tròn xoay quanh Ox chứ không phải diện tích.\nMẹo: diện tích thì dùng |f|; thể tích quay quanh Ox thì dùng π·f²."
  },
  {
    "id": "M12_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính diện tích hình phẳng",
    "category": "application",
    "difficulty": "easy",
    "question": "Diện tích hình phẳng giới hạn bởi đồ thị y = x², trục hoành và hai đường thẳng x = 0, x = 3 bằng:",
    "options": [
      "9/2",
      "27",
      "9",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Vì x² ≥ 0 nên S = ∫[0→3] x² dx.",
    "explanation": "Bước 1: Kiến thức nền: S = ∫[a→b] |f(x)|dx; khi f(x) ≥ 0 trên đoạn đang xét thì bỏ được dấu giá trị tuyệt đối.\nBước 2: Vì x² ≥ 0 nên S = ∫[0→3] x² dx = [x³/3] từ 0 đến 3 = 27/3 - 0 = 9.\nBước 3: Lỗi thường gặp: kết quả 9/2 là lấy nguyên hàm của x² là x²/2 (nhầm với nguyên hàm của x); kết quả 27 là quên chia 3 (dùng x³).\nMẹo: ∫xⁿ dx = xⁿ⁺¹/(n + 1); với n = 2 phải chia cho 3.\nKiểm tra bằng ước lượng: parabol lồi nằm dưới dây cung nên S < diện tích tam giác 3·9/2 = 13,5; ngoài ra S bằng một phần ba hình chữ nhật 3 × 9 = 27, tức 9."
  },
  {
    "id": "M12_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính diện tích hình phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Diện tích hình phẳng giới hạn bởi hai đường y = x² và y = 2x bằng:",
    "options": [
      "2/3",
      "8/3",
      "4/3",
      "2"
    ],
    "correctIndex": 2,
    "hint": "Tìm giao điểm x² = 2x ⇔ x = 0, x = 2.",
    "explanation": "Bước 1: Kiến thức nền: diện tích giữa hai đường là S = ∫[a→b] |f(x) - g(x)|dx, trong đó a, b là hai nghiệm liên tiếp của f(x) = g(x).\nBước 2: x² = 2x ⇔ x = 0 hoặc x = 2. Trên [0; 2] có 2x ≥ x² (ví dụ x = 1: 2 > 1) nên S = ∫[0→2] (2x - x²)dx = [x² - x³/3] từ 0 đến 2 = 4 - 8/3 = 4/3.\nBước 3: Lỗi thường gặp: kết quả 8/3 chỉ là diện tích dưới parabol ∫[0→2] x² dx, quên trừ đi.\nMẹo nhanh: công thức |a|(x₂ - x₁)³/6 cho hiệu x² - 2x (a = 1) là 8/6 = 4/3."
  },
  {
    "id": "M12_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính diện tích hình phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Diện tích hình phẳng giới hạn bởi y = x³ - x và trục hoành bằng:",
    "options": [
      "1/4",
      "2",
      "1/2",
      "1"
    ],
    "correctIndex": 2,
    "hint": "x³ - x = 0 có 3 nghiệm x = -1, 0, 1. Tận dụng tính đối xứng.",
    "explanation": "Bước 1: Kiến thức nền: diện tích giữa đồ thị và trục Ox là S = ∫|f(x)|dx trên các đoạn giữa các nghiệm liên tiếp; phải xét dấu f để bỏ dấu giá trị tuyệt đối.\nBước 2: x³ - x = 0 ⇔ x = -1, 0, 1. Trên [-1; 0] có f ≥ 0, trên [0; 1] có f ≤ 0. Hàm lẻ nên hai phần bằng nhau: S = 2∫[0→1] (x - x³)dx = 2[x²/2 - x⁴/4] từ 0 đến 1 = 2(1/2 - 1/4) = 1/2.\nBước 3: Lỗi thường gặp: kết quả 1/4 chỉ là diện tích một phần (trên [0; 1]); nếu tính ∫[-1→1] (x³ - x)dx không có giá trị tuyệt đối sẽ ra 0 vì hai phần triệt tiêu nhau."
  },
  {
    "id": "M12_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính diện tích hình phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Diện tích hình phẳng giới hạn bởi parabol y = 4 - x² và trục hoành bằng:",
    "options": [
      "16/3",
      "16",
      "8/3",
      "32/3"
    ],
    "correctIndex": 3,
    "hint": "Giao điểm với trục hoành là x = ±2.",
    "explanation": "Bước 1: Kiến thức nền: giao điểm với trục hoành cho cận lấy tích phân; xét dấu hàm trên đoạn để bỏ giá trị tuyệt đối. 4 - x² = 0 ⇔ x = ±2.\nBước 2: Trên [-2; 2] có 4 - x² ≥ 0 nên S = ∫[-2→2] (4 - x²)dx = 2∫[0→2] (4 - x²)dx = 2[4x - x³/3] từ 0 đến 2 = 2(8 - 8/3) = 32/3.\nBước 3: Lỗi thường gặp: kết quả 16/3 là quên nhân 2 (chỉ tính nửa [0; 2]); kết quả 16 là diện tích hình chữ nhật bao ngoài 4×4.\nMẹo: diện tích hình parabol bằng 2/3 diện tích hình chữ nhật bao ngoài: (2/3)·4·4 = 32/3."
  },
  {
    "id": "M12_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính diện tích hình phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Diện tích hình phẳng giới hạn bởi các đường y = e^x, trục hoành, x = 0 và x = 1 bằng:",
    "options": [
      "1",
      "e - 1",
      "e",
      "e + 1"
    ],
    "correctIndex": 1,
    "hint": "e^x > 0 trên [0; 1].",
    "explanation": "Bước 1: Kiến thức nền: ∫e^x dx = e^x + C. Trên [0; 1] có e^x > 0 nên không cần đổi dấu khi bỏ giá trị tuyệt đối.\nBước 2: Diện tích S = ∫[0→1] e^x dx = [e^x] từ 0 đến 1 = e¹ - e⁰ = e - 1 (khoảng 1,718).\nBước 3: Lỗi thường gặp: kết quả e là quên trừ giá trị tại cận dưới e⁰ = 1; kết quả e + 1 là cộng thay vì trừ.\nMẹo: nhớ e⁰ = 1 chứ không phải 0. Kiểm tra bằng ước lượng: e^x nằm giữa 1 và e trên [0; 1] nên diện tích nằm giữa 1 và 2,718, khoảng 1,718 hợp lí."
  },
  {
    "id": "M12_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính diện tích hình phẳng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Diện tích hình phẳng giới hạn bởi hai đường y = x² - 2x và y = x bằng:",
    "options": [
      "3/2",
      "9/2",
      "9",
      "27/2"
    ],
    "correctIndex": 1,
    "hint": "Giải x² - 2x = x ⇔ x = 0 hoặc x = 3.",
    "explanation": "Bước 1: Kiến thức nền: S = ∫[a→b] |f(x) - g(x)|dx giữa hai nghiệm liên tiếp của f(x) = g(x).\nBước 2: x² - 2x = x ⇔ x² - 3x = 0 ⇔ x = 0 hoặc x = 3. Trên [0; 3], đường thẳng y = x nằm trên parabol vì x - (x² - 2x) = 3x - x² ≥ 0. Do đó S = ∫[0→3] (3x - x²)dx = [3x²/2 - x³/3] từ 0 đến 3 = 27/2 - 9 = 9/2.\nBước 3: Lỗi thường gặp: kết quả 27/2 là quên trừ phần x³/3 (chỉ tính ∫3x dx); kết quả 9 là nhân đôi.\nMẹo nhanh: |a|(x₂ - x₁)³/6 = 27/6 = 9/2.\nKiểm tra: hiệu 3x - x² có giá trị lớn nhất 9/4 tại x = 3/2; diện tích viên phân parabol bằng 2/3 · đáy · cao = (2/3)·3·(9/4) = 9/2, khớp."
  },
  {
    "id": "M12_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính diện tích hình phẳng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Diện tích hình phẳng giới hạn bởi y = sin(x), trục hoành trên đoạn [0; 2π] bằng:",
    "options": [
      "2π",
      "0",
      "4",
      "2"
    ],
    "correctIndex": 2,
    "hint": "Trên [0; π] sin(x) ≥ 0, trên [π; 2π] sin(x) ≤ 0.",
    "explanation": "Bước 1: Kiến thức nền: S = ∫|f(x)|dx. Xét dấu sin x trên [0; 2π]: sin x ≥ 0 trên [0; π] và sin x ≤ 0 trên [π; 2π].\nBước 2: S = ∫[0→π] sin x dx - ∫[π→2π] sin x dx = 2∫[0→π] sin x dx = 2[-cos x] từ 0 đến π = 2(1 + 1) = 4.\nBước 3: Lỗi thường gặp: kết quả 0 là tính ∫[0→2π] sin x dx không có giá trị tuyệt đối (hai nửa chu kì triệt tiêu nhau); kết quả 2 là chỉ tính một nửa chu kì; kết quả 2π là nhầm với độ dài đoạn.\nMẹo: mỗi bụng sin có diện tích 2; trên [0; 2π] có hai bụng nên diện tích là 4."
  },
  {
    "id": "M12_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính diện tích hình phẳng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Diện tích hình phẳng giới hạn bởi đường cong y = 1/x, trục hoành và hai đường thẳng x = 1, x = e² bằng:",
    "options": [
      "ln(2)",
      "2",
      "1",
      "e² - 1"
    ],
    "correctIndex": 1,
    "hint": "S = ∫[1→e²] (1/x)dx.",
    "explanation": "Bước 1: Kiến thức nền: ∫(1/x)dx = ln|x| + C và ln(eᵏ) = k. Trên [1; e²] có 1/x > 0 nên S = ∫[1→e²] (1/x)dx.\nBước 2: S = [ln x] từ 1 đến e² = ln(e²) - ln(1) = 2 - 0 = 2.\nBước 3: Lỗi thường gặp: kết quả ln 2 là nhầm ln(e²) thành ln 2; kết quả e² - 1 là coi nguyên hàm của 1/x là x; kết quả 1 là nhầm ln(e²) = 1.\nMẹo: ln(eᵏ) = k, nên ln(e²) = 2. Đồ thị 1/x giảm dần nhưng vẫn dương nên diện tích dương.\nKiểm tra: ln(e²) = 2·ln e = 2. Ước lượng: 1/x giảm từ 1 xuống 1/e² ≈ 0,135 trên đoạn dài e² - 1 ≈ 6,39 nên S nằm giữa 0,86 và 6,39; giá trị 2 hợp lý."
  },
  {
    "id": "M12_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính diện tích hình phẳng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một cổng vòm hình parabol có chiều rộng đáy 4 m và chiều cao 4 m. Diện tích của cổng vòm đó bằng:",
    "options": [
      "16/3 m²",
      "16 m²",
      "8 m²",
      "32/3 m²"
    ],
    "correctIndex": 3,
    "hint": "Gắn hệ trục tọa độ với đỉnh parabol (0; 4), hai chân (-2; 0) và (2; 0), phương trình y = 4 - x².",
    "explanation": "Bước 1: Mô hình hóa: chọn hệ Oxy có Ox trùng mặt đáy, Oy là trục đối xứng. Parabol có đỉnh (0; 4) nên y = ax² + 4, đi qua (2; 0) nên 0 = 4a + 4 ⇒ a = -1, tức y = 4 - x².\nBước 2: Diện tích cổng vòm S = ∫[-2→2] (4 - x²)dx = 2[4x - x³/3] từ 0 đến 2 = 2(8 - 8/3) = 32/3 m².\nBước 3: Lỗi thường gặp: kết quả 16 m² là diện tích hình chữ nhật bao ngoài 4×4; kết quả 8 m² là diện tích tam giác ngoại tiếp 4·4/2; kết quả 16/3 m² là chỉ một nửa.\nMẹo: S parabol = (2/3)·đáy·cao = (2/3)·4·4 = 32/3 m²."
  },
  {
    "id": "M12_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính thể tích khối tròn xoay",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi y = f(x), y = 0, x = a, x = b quanh trục Ox là:",
    "options": [
      "V = π ∫[a→b] |f(x)| dx",
      "V = π ∫[a→b] f²(x) dx",
      "V = 2π ∫[a→b] f²(x) dx",
      "V = ∫[a→b] f²(x) dx"
    ],
    "correctIndex": 1,
    "hint": "Công thức thể tích khối tròn xoay quay quanh Ox.",
    "explanation": "Bước 1: Kiến thức nền: khi quay hình thang cong quanh Ox, mặt cắt vuông góc với Ox tại hoành độ x là hình tròn bán kính R = |f(x)|, nên diện tích mặt cắt là S(x) = πR² = π·f²(x).\nBước 2: Cộng các lát cắt từ a đến b: V = ∫[a→b] S(x)dx = π∫[a→b] f²(x) dx.\nBước 3: Lỗi thường gặp: thiếu π (V = ∫f² dx) là quên diện tích hình tròn; hệ số 2π là nhầm với chu vi đường tròn; π∫|f| dx là quên bình phương bán kính.\nMẹo: π (bán kính)² là diện tích hình tròn, nên công thức luôn có π và bình phương."
  },
  {
    "id": "M12_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính thể tích khối tròn xoay",
    "category": "application",
    "difficulty": "easy",
    "question": "Quay hình phẳng giới hạn bởi y = x, y = 0, x = 0, x = 2 quanh trục Ox ta được khối tròn xoay có thể tích bằng:",
    "options": [
      "4π/3",
      "8π/3",
      "8/3",
      "4π"
    ],
    "correctIndex": 1,
    "hint": "V = π ∫[0→2] x² dx.",
    "explanation": "Bước 1: Kiến thức nền: V = π∫[a→b] f²(x) dx với f(x) = x, a = 0, b = 2.\nBước 2: V = π∫[0→2] x² dx = π·[x³/3] từ 0 đến 2 = π·(8/3 - 0) = 8π/3.\nBước 3: Kiểm tra bằng hình học: khối tạo thành là hình nón có bán kính đáy r = 2 và chiều cao h = 2, nên V = (1/3)πr²h = (1/3)π·4·2 = 8π/3, khớp.\nLỗi thường gặp: kết quả 8/3 thiếu thừa số π; kết quả 4π/3 hay 4π có được khi dùng sai bán kính hoặc sai nguyên hàm của x².\nVì sao dùng công thức này: lát cắt vuông góc với Ox tại hoành độ x là hình tròn bán kính f(x), diện tích πf²(x); cộng các lát từ a đến b chính là tích phân."
  },
  {
    "id": "M12_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính thể tích khối tròn xoay",
    "category": "application",
    "difficulty": "medium",
    "question": "Thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi y = √x, y = 0, x = 1, x = 4 quanh trục Ox bằng:",
    "options": [
      "15/2",
      "8π",
      "7π",
      "15π/2"
    ],
    "correctIndex": 3,
    "hint": "V = π ∫[1→4] (√x)² dx = π ∫[1→4] x dx.",
    "explanation": "Bước 1: Kiến thức nền: V = π∫[a→b] f²(x) dx. Với f(x) = √x thì f²(x) = x (x ≥ 0), căn thức biến mất.\nBước 2: V = π∫[1→4] x dx = π·[x²/2] từ 1 đến 4 = π(16/2 - 1/2) = π(8 - 1/2) = 15π/2.\nBước 3: Lỗi thường gặp: kết quả 8π là quên trừ giá trị tại cận dưới (chỉ lấy 4²/2 = 8); kết quả 15/2 thiếu thừa số π; nếu quên bình phương và tích phân √x sẽ ra kết quả sai hoàn toàn.\nMẹo: bình phương căn thức làm mất căn: (√x)² = x.\nKiểm tra: ∫[1→4] x dx = 15/2 = 7,5 chính là diện tích hình thang dưới y = x (đáy 1 và 4, cao 3: (1 + 4)/2·3 = 7,5); nhân với π được 15π/2."
  },
  {
    "id": "M12_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính thể tích khối tròn xoay",
    "category": "application",
    "difficulty": "medium",
    "question": "Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi y = e^x, y = 0, x = 0, x = 1 quanh trục Ox là:",
    "options": [
      "π(e² - 1)",
      "πe²/2",
      "π(e - 1)",
      "π(e² - 1)/2"
    ],
    "correctIndex": 3,
    "hint": "V = π ∫[0→1] e^(2x) dx.",
    "explanation": "Bước 1: Kiến thức nền: V = π∫[a→b] f²(x) dx và (e^x)² = e^(2x).\nBước 2: V = π∫[0→1] e^(2x) dx = π·[e^(2x)/2] từ 0 đến 1 = π·(e² - e⁰)/2 = π(e² - 1)/2.\nBước 3: Lỗi thường gặp: kết quả π(e² - 1) là quên hệ số 1/2 khi lấy nguyên hàm e^(2x); kết quả πe²/2 là quên trừ e⁰ = 1; kết quả π(e - 1) là quên bình phương (dùng e^x thay vì e^(2x)).\nMẹo: ∫e^(ax)dx = e^(ax)/a nên với a = 2 phải chia cho 2.\nKiểm tra: e² ≈ 7,389 nên π(e² - 1)/2 ≈ 10,0; vì e^x nằm giữa 1 và e trên [0; 1], thể tích phải nằm giữa π ≈ 3,14 và πe² ≈ 23,2, giá trị 10,0 thỏa."
  },
  {
    "id": "M12_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính thể tích khối tròn xoay",
    "category": "application",
    "difficulty": "medium",
    "question": "Quay hình phẳng giới hạn bởi y = √(4 - x²) và trục hoành quanh trục Ox thu được khối cầu có thể tích bằng:",
    "options": [
      "64π/3",
      "32π/3",
      "8π/3",
      "16π/3"
    ],
    "correctIndex": 1,
    "hint": "Cận là x = -2 đến x = 2, hoặc dùng công thức thể tích mặt cầu bán kính R = 2.",
    "explanation": "Bước 1: Kiến thức nền: y = √(4 - x²) là nửa đường tròn x² + y² = 4 (y ≥ 0) bán kính 2; quay quanh Ox cho khối cầu bán kính 2. Giao điểm với Ox: x = ±2.\nBước 2: V = π∫[-2→2] (4 - x²)dx = 2π·[4x - x³/3] từ 0 đến 2 = 2π(8 - 8/3) = 32π/3.\nBước 3: Kiểm tra: V = (4/3)πR³ = (4/3)π·8 = 32π/3, khớp.\nLỗi thường gặp: kết quả 16π/3 là quên nhân 2 (chỉ tính bán cầu [0; 2]); các kết quả 64π/3 và 8π/3 do dùng R² hoặc R thay cho R³ trong công thức (4/3)πR³.\nKiểm tra: quay nửa đường tròn bán kính 2 tạo cả khối cầu (không phải nửa khối cầu) nên cận chạy từ -2 đến 2 và V = 32π/3 ≈ 33,5, đúng bằng (4/3)πR³."
  },
  {
    "id": "M12_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính thể tích khối tròn xoay",
    "category": "application",
    "difficulty": "medium",
    "question": "Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi y = 1/x, y = 0, x = 1, x = 2 quanh trục Ox bằng:",
    "options": [
      "π/2",
      "π/4",
      "π",
      "π ln(2)"
    ],
    "correctIndex": 0,
    "hint": "V = π ∫[1→2] (1/x²) dx.",
    "explanation": "Bước 1: Kiến thức nền: V = π∫[a→b] f²(x) dx với f(x) = 1/x nên f²(x) = 1/x² = x⁻².\nBước 2: Nguyên hàm của 1/x² là -1/x, nên V = π·[-1/x] từ 1 đến 2 = π(-1/2 - (-1)) = π(1 - 1/2) = π/2.\nBước 3: Lỗi thường gặp: kết quả π ln 2 là dùng nguyên hàm của 1/x thay vì 1/x² (quên bình phương); kết quả π là chỉ lấy giá trị -1/x tại cận dưới.\nMẹo: nguyên hàm của x⁻² là -x⁻¹ (dấu trừ); thay cận cần đúng thứ tự cận trên trừ cận dưới.\nKiểm tra: 1/x² dương và giảm từ 1 xuống 1/4 trên [1; 2] nên ∫[1→2] dx/x² nằm giữa 1/4 và 1; giá trị 1/2 thỏa, vậy V = π/2 ≈ 1,57."
  },
  {
    "id": "M12_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính thể tích khối tròn xoay",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Quay hình phẳng giới hạn bởi y = √(sin x), y = 0, x = 0, x = π quanh trục Ox thu được khối tròn xoay có thể tích:",
    "options": [
      "π²",
      "4π",
      "2π",
      "π"
    ],
    "correctIndex": 2,
    "hint": "V = π ∫[0→π] sin(x) dx.",
    "explanation": "Bước 1: Kiến thức nền: V = π∫[a→b] f²(x) dx. Với f(x) = √(sin x) (sin x ≥ 0 trên [0; π]) thì f²(x) = sin x.\nBước 2: V = π∫[0→π] sin x dx = π·[-cos x] từ 0 đến π = π(-cos π + cos 0) = π(1 + 1) = 2π.\nBước 3: Lỗi thường gặp: kết quả π là chỉ tính một nửa (đoạn [0; π/2]); kết quả 4π là nhân đôi nhầm; kết quả π² là nhầm π·π.\nMẹo: ∫[0→π] sin x dx = 2 là diện tích một bụng sin; nhân thêm π được 2π.\nĐiều kiện cần chú ý: y = √(sin x) xác định vì sin x ≥ 0 trên [0; π]; khi bình phương căn biến mất. Kiểm tra: ∫[0→π] sin x dx = 2 > 0 nên V = 2π > 0."
  },
  {
    "id": "M12_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính thể tích khối tròn xoay",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi y = x² và y = x quanh trục Ox là:",
    "options": [
      "2π/15",
      "π/6",
      "π/15",
      "π/3"
    ],
    "correctIndex": 0,
    "hint": "Giao điểm x = 0, x = 1. Trên [0; 1] thì x ≥ x² ≥ 0 nên V = π ∫[0→1] (x² - x⁴)dx.",
    "explanation": "Bước 1: Kiến thức nền: quay hình phẳng giới hạn bởi hai đồ thị 0 ≤ g(x) ≤ f(x) quanh Ox: V = π∫[a→b] (f²(x) - g²(x))dx (thể tích khối ngoài trừ khối trong).\nBước 2: x² = x ⇔ x = 0 hoặc x = 1, trên [0; 1] có x ≥ x² ≥ 0. V = π∫[0→1] (x² - x⁴)dx = π·[x³/3 - x⁵/5] từ 0 đến 1 = π(1/3 - 1/5) = 2π/15.\nBước 3: Lỗi thường gặp: không được lấy hiệu rồi bình phương (f - g)²; kết quả π/6 là π∫(x - x²)dx (lấy hiệu không bình phương); kết quả π/3 chỉ là thể tích khối nón của y = x."
  },
  {
    "id": "M12_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính thể tích khối tròn xoay",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một vật thể nằm giữa hai mặt phẳng x = 0 và x = 3. Thiết diện cắt vật thể bởi mặt phẳng vuông góc với trục Ox tại x là hình vuông cạnh 2x. Thể tích vật thể đó bằng:",
    "options": [
      "36",
      "12",
      "27",
      "18"
    ],
    "correctIndex": 0,
    "hint": "Diện tích thiết diện S(x) = (2x)² = 4x². Thể tích V = ∫[0→3] S(x)dx.",
    "explanation": "Bước 1: Kiến thức nền: thể tích vật thể có diện tích thiết diện S(x) tại hoành độ x là V = ∫[a→b] S(x)dx. Không có thừa số π vì thiết diện là hình vuông chứ không phải hình tròn.\nBước 2: Thiết diện là hình vuông cạnh 2x nên S(x) = (2x)² = 4x². V = ∫[0→3] 4x² dx = [4x³/3] từ 0 đến 3 = 4·27/3 = 36.\nBước 3: Lỗi thường gặp: quên bình phương cạnh hình vuông (dùng S(x) = 2x), chia sai cho 3 hoặc thêm π đều dẫn đến kết quả sai.\nMẹo: luôn viết rõ S(x) trước, rồi mới tích phân; nhớ ∫x² dx = x³/3."
  },
  {
    "id": "M12_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng tích phân tính thể tích khối tròn xoay",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho hình phẳng giới hạn bởi y = cos(x), y = 0, x = 0, x = π/2. Khi quay quanh Ox, thể tích khối tròn xoay thu được là:",
    "options": [
      "π/4",
      "π²/2",
      "π/2",
      "π²/4"
    ],
    "correctIndex": 3,
    "hint": "V = π ∫[0→π/2] cos²(x) dx, dùng công thức hạ bậc cos²(x) = (1 + cos(2x))/2.",
    "explanation": "Bước 1: Kiến thức nền: V = π∫[a→b] f²(x) dx và công thức hạ bậc cos²x = (1 + cos 2x)/2.\nBước 2: V = π∫[0→π/2] (1/2 + (1/2)cos 2x)dx = π·[x/2 + (1/4)sin 2x] từ 0 đến π/2 = π·(π/4 + 0) = π²/4.\nBước 3: Lỗi thường gặp: kết quả π/4 là quên nhân π của công thức thể tích (chỉ tính ∫cos² dx); kết quả π²/2 là quên chia 2 khi hạ bậc; kết quả π/2 vừa quên π vừa hạ bậc sai.\nMẹo: ∫[0→π/2] cos²x dx = ∫[0→π/2] sin²x dx = π/4 (hai hàm đối xứng nhau trên đoạn này)."
  },
  {
    "id": "M12_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm xác suất có điều kiện và công thức nhân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với hai biến cố A và B có P(B) > 0, công thức xác suất có điều kiện P(A|B) là:",
    "options": [
      "P(A|B) = P(AB) / P(B)",
      "P(A|B) = P(AB) / P(A)",
      "P(A|B) = P(A) + P(B)",
      "P(A|B) = P(A) · P(B)"
    ],
    "correctIndex": 0,
    "hint": "Xác suất của A khi biết B đã xảy ra.",
    "explanation": "Bước 1: Kiến thức nền: P(A|B) là xác suất của A khi đã biết B xảy ra, nên không gian mẫu thu hẹp lại chỉ còn các kết quả thuộc B.\nBước 2: Phần thuận lợi nằm trong B là A ∩ B, nên P(A|B) = P(AB)/P(B) (điều kiện P(B) > 0).\nBước 3: Lỗi thường gặp: P(AB)/P(A) là P(B|A) (nhầm chiều điều kiện); P(A)·P(B) chỉ bằng P(AB) khi A, B độc lập; P(A) + P(B) là một phần của công thức cộng chứ không phải xác suất có điều kiện.\nMẹo: mẫu số luôn là biến cố đứng SAU dấu gạch đứng."
  },
  {
    "id": "M12_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm xác suất có điều kiện và công thức nhân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hai biến cố A và B có P(B) = 0.6 và P(AB) = 0.24. Giá trị của P(A|B) bằng:",
    "options": [
      "0.144",
      "0.6",
      "0.4",
      "0.36"
    ],
    "correctIndex": 2,
    "hint": "P(A|B) = P(AB) / P(B).",
    "explanation": "Bước 1: Kiến thức nền: P(A|B) = P(AB)/P(B), với P(B) > 0.\nBước 2: Thay P(AB) = 0.24 và P(B) = 0.6: P(A|B) = 0.24/0.6 = 0.4.\nBước 3: Lỗi thường gặp: kết quả 0.144 là nhân 0.24·0.6 thay vì chia; kết quả 0.36 là lấy hiệu 0.6 - 0.24; kết quả 0.6 chỉ là P(B).\nMẹo: kết quả là một xác suất nên phải nằm trong [0; 1]; ngoài ra P(A|B) luôn lớn hơn hoặc bằng P(AB) vì ta chia cho số không vượt quá 1.\nKiểm tra ngược: P(A|B)·P(B) = 0.4·0.6 = 0.24 = P(AB), đúng với dữ kiện của đề."
  },
  {
    "id": "M12_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm xác suất có điều kiện và công thức nhân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu A và B là hai biến cố độc lập với P(A) = 0.5 và P(B) = 0.3 thì P(A|B) bằng:",
    "options": [
      "0.3",
      "0.5",
      "0.15",
      "0.8"
    ],
    "correctIndex": 1,
    "hint": "Khi A và B độc lập, việc B xảy ra không ảnh hưởng đến xác suất của A.",
    "explanation": "Bước 1: Kiến thức nền: A, B độc lập ⇔ P(AB) = P(A)·P(B), tức việc B xảy ra hay không không ảnh hưởng đến xác suất của A.\nBước 2: Suy ra P(A|B) = P(AB)/P(B) = P(A)·P(B)/P(B) = P(A) = 0.5.\nBước 3: Lỗi thường gặp: kết quả 0.3 là nhầm vai trò của A và B (đó là P(B)); kết quả 0.15 là P(AB) = P(A)·P(B), nhầm xác suất đồng thời với xác suất có điều kiện; kết quả 0.8 là cộng hai xác suất.\nMẹo: độc lập nghĩa là biết thêm B cũng không làm thay đổi xác suất của A."
  },
  {
    "id": "M12_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm xác suất có điều kiện và công thức nhân",
    "category": "application",
    "difficulty": "medium",
    "question": "Gieo một con xúc xắc cân đối đồng chất một lần. Biết rằng mặt xuất hiện có số chấm là số chẵn, xác suất để số chấm đó lớn hơn 3 là:",
    "options": [
      "1/3",
      "1/2",
      "1/6",
      "2/3"
    ],
    "correctIndex": 3,
    "hint": "Không gian mẫu thu gọn B = {2, 4, 6}, biến cố A ∩ B = {4, 6}.",
    "explanation": "Bước 1: Kiến thức nền: biết B xảy ra thì không gian mẫu thu hẹp còn các kết quả của B. Ở đây B = 'mặt chẵn' = {2; 4; 6} (3 kết quả đồng khả năng), A = 'số chấm lớn hơn 3' = {4; 5; 6}.\nBước 2: A ∩ B = {4; 6} có 2 phần tử nên P(A|B) = n(AB)/n(B) = 2/3. Cách khác: (2/6)/(3/6) = 2/3.\nBước 3: Lỗi thường gặp: kết quả 1/2 là P(A) không điều kiện (3/6); kết quả 1/3 là P(AB) = 2/6, chưa chia cho P(B).\nMẹo: liệt kê các kết quả của B rồi đếm trong đó có bao nhiêu kết quả thỏa A."
  },
  {
    "id": "M12_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm xác suất có điều kiện và công thức nhân",
    "category": "application",
    "difficulty": "medium",
    "question": "Một lớp có 40 học sinh, trong đó có 24 học sinh thích Toán, 18 học sinh thích Lý và 10 học sinh thích cả hai môn. Chọn ngẫu nhiên một học sinh thích Toán, xác suất để học sinh đó cũng thích Lý là:",
    "options": [
      "1/4",
      "5/9",
      "9/20",
      "5/12"
    ],
    "correctIndex": 3,
    "hint": "P(Lý | Toán) = n(Toán ∩ Lý) / n(Toán).",
    "explanation": "Bước 1: Kiến thức nền: P(B|A) = n(A ∩ B)/n(A). Cụm 'chọn một học sinh thích Toán' cho biết điều kiện là Toán, nên không gian mẫu thu hẹp còn 24 học sinh.\nBước 2: Trong 24 học sinh đó có 10 em thích cả Lý, vậy P = 10/24 = 5/12.\nBước 3: Lỗi thường gặp: kết quả 5/9 = 10/18 là chia cho số học sinh thích Lý (đó là P(Toán | Lý)); kết quả 1/4 = 10/40 là P(thích cả hai) chia cho cả lớp; kết quả 9/20 = 18/40 là P(thích Lý).\nMẹo: mẫu số luôn là số phần tử của biến cố điều kiện."
  },
  {
    "id": "M12_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm xác suất có điều kiện và công thức nhân",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hộp có 6 bi đỏ và 4 bi xanh. Rút ngẫu nhiên lần lượt không hoàn lại 2 viên bi. Xác suất để cả 2 viên đều màu đỏ là:",
    "options": [
      "2/5",
      "9/25",
      "1/3",
      "3/5"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức nhân xác suất: P(A₁A₂) = P(A₁) · P(A₂|A₁).",
    "explanation": "Bước 1: Kiến thức nền: công thức nhân P(A₁A₂) = P(A₁)·P(A₂|A₁). Rút không hoàn lại nên thành phần hộp thay đổi sau lần rút đầu.\nBước 2: P(A₁) = 6/10. Sau khi rút một bi đỏ còn 9 bi, trong đó 5 bi đỏ nên P(A₂|A₁) = 5/9. Vậy P = (6/10)·(5/9) = 30/90 = 1/3.\nBước 3: Lỗi thường gặp: kết quả 9/25 = (3/5)·(3/5) là coi như rút có hoàn lại (hai lần độc lập); kết quả 3/5 chỉ là P(A₁).\nKiểm tra bằng tổ hợp: C(6,2)/C(10,2) = 15/45 = 1/3, khớp.\nGhi nhớ: mẫu số giảm theo cả hai lần rút (10 rồi 9); nếu rút có hoàn lại thì xác suất mỗi lần đều là 6/10 và kết quả là 9/25."
  },
  {
    "id": "M12_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm xác suất có điều kiện và công thức nhân",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho P(A) = 0.4, P(B) = 0.5 và P(A ∪ B) = 0.7. Giá trị của P(A|B) bằng:",
    "options": [
      "0.4",
      "0.6",
      "0.5",
      "0.2"
    ],
    "correctIndex": 0,
    "hint": "Tính P(AB) = P(A) + P(B) - P(A ∪ B) trước.",
    "explanation": "Bước 1: Kiến thức nền: công thức cộng P(A ∪ B) = P(A) + P(B) - P(AB), suy ra P(AB) = 0.4 + 0.5 - 0.7 = 0.2.\nBước 2: Áp dụng công thức xác suất có điều kiện: P(A|B) = P(AB)/P(B) = 0.2/0.5 = 0.4.\nBước 3: Lỗi thường gặp: kết quả 0.2 là dừng lại ở P(AB) mà quên chia cho P(B); kết quả 0.5 chỉ là P(B); kết quả 0.6 là P(A') = 1 - 0.4.\nNhận xét: P(A|B) = 0.4 = P(A) và P(A)·P(B) = 0.2 = P(AB), nên A và B còn là hai biến cố độc lập.\nKiểm tra ngược: P(A|B)·P(B) = 0.4·0.5 = 0.2 = P(AB), khớp với kết quả ở bước 1."
  },
  {
    "id": "M12_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm xác suất có điều kiện và công thức nhân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tung một đồng xu cân đối 2 lần. Biết rằng có ít nhất 1 lần xuất hiện mặt ngửa (N), xác suất để cả 2 lần đều xuất hiện mặt ngửa là:",
    "options": [
      "1/3",
      "1/2",
      "2/3",
      "1/4"
    ],
    "correctIndex": 0,
    "hint": "Không gian mẫu thu gọn B = {NN, NS, SN}.",
    "explanation": "Bước 1: Kiến thức nền: không gian mẫu Ω = {NN, NS, SN, SS} gồm 4 kết quả đồng khả năng. Biến cố điều kiện B = 'có ít nhất một mặt ngửa' = {NN, NS, SN}; biến cố A = 'cả hai ngửa' = {NN} ⊂ B.\nBước 2: P(A|B) = P(AB)/P(B) = (1/4)/(3/4) = 1/3.\nBước 3: Lỗi thường gặp: kết quả 1/4 là P(NN) không có điều kiện; kết quả 1/2 là nhầm với bài toán 'biết lần đầu ngửa' (khi đó lần thứ hai độc lập nên là 1/2).\nMẹo: 'ít nhất một ngửa' chỉ loại duy nhất kết quả SS, còn lại 3 kết quả đồng khả năng."
  },
  {
    "id": "M12_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm xác suất có điều kiện và công thức nhân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho P(B) = 0.8 và P(AB) = 0.2. Giá trị của P(A'|B) (với A' là biến cố đối của A) bằng:",
    "options": [
      "0.6",
      "0.8",
      "0.25",
      "0.75"
    ],
    "correctIndex": 3,
    "hint": "Tính P(A|B) = P(AB)/P(B) rồi dùng P(A'|B) = 1 - P(A|B), hoặc tính P(A'B) = P(B) - P(AB).",
    "explanation": "Bước 1: Kiến thức nền: với điều kiện B cố định, A và A' là hai biến cố đối nhau nên P(A|B) + P(A'|B) = 1.\nBước 2: P(A|B) = P(AB)/P(B) = 0.2/0.8 = 0.25, suy ra P(A'|B) = 1 - 0.25 = 0.75. Cách khác: P(A'B) = P(B) - P(AB) = 0.6 rồi P(A'|B) = 0.6/0.8 = 0.75.\nBước 3: Lỗi thường gặp: kết quả 0.6 là P(A'B) chưa chia cho P(B); kết quả 0.25 là P(A|B), nhầm biến cố đối; kết quả 0.8 chỉ là P(B).\nMẹo: công thức P(A|B) + P(A'|B) = 1 chỉ đúng khi cùng điều kiện B, không đúng cho P(A|B) + P(A|B')."
  },
  {
    "id": "M12_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm xác suất có điều kiện và công thức nhân",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một hộp chứa 5 bi trắng và 3 bi đen. Lấy ngẫu nhiên lần lượt không hoàn lại từng viên cho đến khi được bi trắng thì dừng. Xác suất để phải lấy đúng 2 lần là:",
    "options": [
      "15/64",
      "3/8",
      "5/14",
      "15/56"
    ],
    "correctIndex": 3,
    "hint": "Lần 1 lấy được bi đen, lần 2 lấy được bi trắng.",
    "explanation": "Bước 1: Kiến thức nền: phải lấy đúng 2 lần nghĩa là lần 1 ra bi đen (chưa dừng) và lần 2 ra bi trắng (dừng). Dùng công thức nhân P(Đ₁T₂) = P(Đ₁)·P(T₂|Đ₁).\nBước 2: P(Đ₁) = 3/8. Sau khi bỏ đi một bi đen còn 7 bi, trong đó 5 bi trắng nên P(T₂|Đ₁) = 5/7. Vậy P = (3/8)·(5/7) = 15/56.\nBước 3: Lỗi thường gặp: kết quả 15/64 = (3/8)·(5/8) là coi như có hoàn lại; kết quả 3/8 chỉ tính lần lấy đầu.\nMẹo: không hoàn lại thì mẫu số của lần sau giảm xuống 7.\nKiểm tra: xác suất dừng ở lần 1 là 5/8 = 35/56, ở lần 2 là 15/56, ở lần 3 là (3/8)(2/7)(5/6) = 5/56 và ở lần 4 là 1/56; tổng 35 + 15 + 5 + 1 = 56 nên bằng 1."
  },
  {
    "id": "M12_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Công thức xác suất toàn phần và công thức Bayes",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hai biến cố A, B với 0 < P(B) < 1. Công thức xác suất toàn phần tính P(A) là:",
    "options": [
      "P(A) = P(B)·P(B|A) + P(B')·P(B'|A)",
      "P(A) = P(B)·P(A|B) - P(B')·P(A|B')",
      "P(A) = P(B)·P(A|B) + P(B')·P(A|B')",
      "P(A) = P(A|B) + P(A|B')"
    ],
    "correctIndex": 2,
    "hint": "Phân hoạch không gian mẫu theo B và biến cố đối B'.",
    "explanation": "Bước 1: Kiến thức nền: B và B' tạo thành một hệ đầy đủ (không giao nhau và hợp lại bằng Ω), nên A = (A ∩ B) ∪ (A ∩ B').\nBước 2: Hai phần xung khắc nên P(A) = P(AB) + P(AB') = P(B)·P(A|B) + P(B')·P(A|B') (công thức nhân cho từng phần).\nBước 3: Lỗi thường gặp: P(A|B) + P(A|B') thiếu trọng số P(B), P(B'); dấu trừ là sai vì xác suất toàn phần là tổng; biểu thức dùng P(B|A) là nhầm chiều điều kiện.\nMẹo: xác suất toàn phần là cộng các nhánh, mỗi nhánh bằng (xác suất đi vào nhánh) × (xác suất xảy ra A trong nhánh)."
  },
  {
    "id": "M12_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Công thức xác suất toàn phần và công thức Bayes",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho P(B) = 0.4, P(A|B) = 0.5 và P(A|B') = 0.2. Giá trị của P(A) bằng:",
    "options": [
      "0.7",
      "0.38",
      "0.32",
      "0.2"
    ],
    "correctIndex": 2,
    "hint": "P(B') = 1 - 0.4 = 0.6. Áp dụng công thức xác suất toàn phần.",
    "explanation": "Bước 1: Kiến thức nền: P(A) = P(B)·P(A|B) + P(B')·P(A|B'), với P(B') = 1 - P(B) = 0.6.\nBước 2: P(A) = 0.4·0.5 + 0.6·0.2 = 0.20 + 0.12 = 0.32.\nBước 3: Lỗi thường gặp: kết quả 0.7 là cộng thẳng 0.5 + 0.2; kết quả 0.2 là bỏ qua nhánh B; kết quả 0.38 là đổi nhầm trọng số (0.4·0.2 + 0.6·0.5).\nMẹo kiểm tra: P(A) là trung bình có trọng số của 0.5 và 0.2 nên phải nằm giữa hai số này; 0.32 thỏa điều kiện và gần 0.2 hơn vì B' có trọng số lớn hơn.\nKiểm tra: P(A) = 0.32 nằm giữa 0.2 và 0.5 (đúng với trung bình có trọng số); đổi chỗ trọng số sẽ cho 0.38, nên phải ghép đúng P(B) với P(A|B)."
  },
  {
    "id": "M12_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Công thức xác suất toàn phần và công thức Bayes",
    "category": "application",
    "difficulty": "medium",
    "question": "Một nhà máy có hai phân xưởng I và II. Phân xưởng I sản xuất 60% sản phẩm với tỉ lệ phế phẩm 2%; phân xưởng II sản xuất 40% sản phẩm với tỉ lệ phế phẩm 5%. Chọn ngẫu nhiên 1 sản phẩm, xác suất để sản phẩm đó là phế phẩm là:",
    "options": [
      "0.038",
      "0.035",
      "0.07",
      "0.032"
    ],
    "correctIndex": 3,
    "hint": "P(Phế phẩm) = 0.6 × 0.02 + 0.4 × 0.05.",
    "explanation": "Bước 1: Kiến thức nền: gọi B₁, B₂ là biến cố sản phẩm thuộc phân xưởng I, II (P(B₁) = 0.6, P(B₂) = 0.4) và A là biến cố phế phẩm. Công thức xác suất toàn phần: P(A) = P(B₁)·P(A|B₁) + P(B₂)·P(A|B₂).\nBước 2: P(A) = 0.6·0.02 + 0.4·0.05 = 0.012 + 0.020 = 0.032.\nBước 3: Lỗi thường gặp: kết quả 0.035 là trung bình cộng đơn giản (0.02 + 0.05)/2, bỏ qua trọng số 60%/40%; kết quả 0.07 là cộng thẳng hai tỉ lệ; kết quả 0.038 là đổi nhầm trọng số (0.4·0.02 + 0.6·0.05).\nMẹo: kết quả phải nằm giữa 2% và 5% và gần 2% hơn vì phân xưởng I sản xuất nhiều hơn."
  },
  {
    "id": "M12_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Công thức xác suất toàn phần và công thức Bayes",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở bài toán nhà máy trên (PX I: 60%, phế phẩm 2%; PX II: 40%, phế phẩm 5%), nếu chọn ngẫu nhiên được một phế phẩm thì xác suất nó do phân xưởng I sản xuất là:",
    "options": [
      "1/2",
      "3/8",
      "5/8",
      "3/5"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức Bayes: P(I | Phế phẩm) = [P(I)·P(PP|I)] / P(PP).",
    "explanation": "Bước 1: Kiến thức nền: biết sản phẩm là phế phẩm, hỏi nó đến từ phân xưởng nào nên dùng công thức Bayes: P(B₁|A) = P(B₁)·P(A|B₁)/P(A).\nBước 2: Tử số: 0.6·0.02 = 0.012; mẫu số là xác suất toàn phần P(A) = 0.032. Vậy P(B₁|A) = 0.012/0.032 = 3/8.\nBước 3: Lỗi thường gặp: kết quả 3/5 chính là 60%, tức xác suất tiên nghiệm, quên rằng việc có phế phẩm làm thay đổi xác suất; kết quả 5/8 là xác suất do phân xưởng II (0.020/0.032).\nNhận xét: phân xưởng II sản xuất ít hơn nhưng tỉ lệ lỗi cao gấp 2,5 lần nên gây ra 5/8 số phế phẩm."
  },
  {
    "id": "M12_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Công thức xác suất toàn phần và công thức Bayes",
    "category": "application",
    "difficulty": "medium",
    "question": "Hộp I có 3 bi đỏ, 2 bi xanh; hộp II có 4 bi đỏ, 1 bi xanh. Chọn ngẫu nhiên một hộp rồi rút 1 bi. Xác suất rút được bi đỏ là:",
    "options": [
      "4/5",
      "7/10",
      "3/5",
      "1/2"
    ],
    "correctIndex": 1,
    "hint": "Xác suất chọn mỗi hộp là 1/2.",
    "explanation": "Bước 1: Kiến thức nền: chọn ngẫu nhiên một hộp nên P(H₁) = P(H₂) = 1/2. Tỉ lệ bi đỏ ở hộp I là 3/5, ở hộp II là 4/5.\nBước 2: Công thức xác suất toàn phần: P(Đ) = P(H₁)·P(Đ|H₁) + P(H₂)·P(Đ|H₂) = (1/2)(3/5) + (1/2)(4/5) = 3/10 + 4/10 = 7/10.\nBước 3: Lỗi thường gặp: kết quả 1/2 chỉ là xác suất chọn hộp; kết quả 4/5 hay 3/5 chỉ xét một hộp mà bỏ qua hộp còn lại.\nMẹo: vì hai hộp được chọn với xác suất bằng nhau nên kết quả là trung bình của hai tỉ lệ (3/5 + 4/5)/2 = 7/10."
  },
  {
    "id": "M12_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Công thức xác suất toàn phần và công thức Bayes",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở bài toán 2 hộp bi trên, biết rằng viên bi rút ra màu đỏ, xác suất viên bi đó thuộc hộp I là:",
    "options": [
      "4/7",
      "3/5",
      "3/7",
      "1/2"
    ],
    "correctIndex": 2,
    "hint": "Dùng công thức Bayes: P(Hộp I | Đỏ) = P(Hộp I ∩ Đỏ) / P(Đỏ).",
    "explanation": "Bước 1: Kiến thức nền: biết kết quả (bi đỏ) rồi hỏi nguồn gốc (hộp nào) nên dùng công thức Bayes: P(H₁|Đ) = P(H₁)·P(Đ|H₁)/P(Đ).\nBước 2: Tử số: (1/2)(3/5) = 3/10; mẫu số: P(Đ) = 7/10. Vậy P(H₁|Đ) = (3/10)/(7/10) = 3/7.\nBước 3: Lỗi thường gặp: kết quả 3/5 là P(Đ|H₁), nhầm chiều điều kiện; kết quả 4/7 là xác suất bi đó thuộc hộp II; kết quả 1/2 là xác suất tiên nghiệm.\nNhận xét: hộp II có nhiều bi đỏ hơn nên một bi đỏ thường nhiều khả năng đến từ hộp II hơn (4/7 > 3/7)."
  },
  {
    "id": "M12_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Công thức xác suất toàn phần và công thức Bayes",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một xét nghiệm bệnh có độ nhạy 90% (người bệnh cho kết quả dương tính 90%) và tỉ lệ dương tính giả là 5% (người không bệnh dương tính 5%). Biết tỉ lệ mắc bệnh trong dân số là 2%. Xác suất một người ngẫu nhiên có kết quả dương tính là:",
    "options": [
      "0.049",
      "0.067",
      "0.018",
      "0.095"
    ],
    "correctIndex": 1,
    "hint": "P(+) = P(Bệnh)·P(+|Bệnh) + P(Không bệnh)·P(+|Không bệnh).",
    "explanation": "Bước 1: Kiến thức nền: gọi B là 'mắc bệnh' với P(B) = 0.02, P(B') = 0.98. Công thức xác suất toàn phần: P(+) = P(B)·P(+|B) + P(B')·P(+|B').\nBước 2: P(+|B) = 0.90 và P(+|B') = 0.05, nên P(+) = 0.02·0.90 + 0.98·0.05 = 0.018 + 0.049 = 0.067.\nBước 3: Lỗi thường gặp: kết quả 0.018 chỉ tính người bệnh, quên các ca dương tính giả; kết quả 0.049 chỉ tính dương tính giả; kết quả 0.095 là cộng nhầm các nhánh của cây xác suất.\nMẹo: vẽ cây xác suất hai nhánh (bệnh, không bệnh) rồi cộng mọi đường dẫn tới kết quả dương tính."
  },
  {
    "id": "M12_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Công thức xác suất toàn phần và công thức Bayes",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với dữ kiện xét nghiệm y tế ở câu trên (P(Bệnh)=0.02, P(+|Bệnh)=0.9, P(+|Không bệnh)=0.05), nếu một người có kết quả dương tính thì xác suất thực sự mắc bệnh là khoảng:",
    "options": [
      "90.0%",
      "18.0%",
      "26.9%",
      "50.0%"
    ],
    "correctIndex": 2,
    "hint": "P(Bệnh | +) = 0.018 / 0.067.",
    "explanation": "Bước 1: Kiến thức nền: biết kết quả dương tính, hỏi xác suất thực sự mắc bệnh nên dùng công thức Bayes: P(B|+) = P(B)·P(+|B)/P(+).\nBước 2: P(B)·P(+|B) = 0.02·0.9 = 0.018 và P(+) = 0.067 (câu trước). Vậy P(B|+) = 0.018/0.067 = 18/67 ≈ 0.2687 ≈ 26.9%.\nBước 3: Lỗi thường gặp: kết quả 90% là độ nhạy P(+|B), nhầm chiều điều kiện; kết quả 18% là tử số 0.018 mà chưa chia cho P(+).\nÝ nghĩa: bệnh hiếm (2%) nên dù xét nghiệm tốt, khoảng 73% ca dương tính vẫn là dương tính giả."
  },
  {
    "id": "M12_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Công thức xác suất toàn phần và công thức Bayes",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hộp A có 4 bi trắng, 2 bi đen. Hộp B có 3 bi trắng, 3 bi đen. Lấy ngẫu nhiên 1 bi từ hộp A bỏ sang hộp B, rồi lấy ngẫu nhiên 1 bi từ hộp B. Xác suất bi lấy ra từ hộp B là bi trắng bằng:",
    "options": [
      "1/2",
      "4/7",
      "11/21",
      "10/21"
    ],
    "correctIndex": 2,
    "hint": "Chia 2 trường hợp bi chuyển từ A sang B là trắng (4/6) hoặc đen (2/6).",
    "explanation": "Bước 1: Kiến thức nền: màu bi chuyển từ A sang B quyết định thành phần hộp B, nên phân hoạch theo T₁ (chuyển bi trắng, xác suất 4/6) và Đ₁ (chuyển bi đen, xác suất 2/6) rồi dùng công thức xác suất toàn phần.\nBước 2: Hộp B sau khi nhận thêm 1 bi có 7 bi: nếu chuyển bi trắng thì có 4 bi trắng, P(T₂|T₁) = 4/7; nếu chuyển bi đen thì có 3 bi trắng, P(T₂|Đ₁) = 3/7.\nBước 3: P(T₂) = (4/6)(4/7) + (2/6)(3/7) = 16/42 + 6/42 = 22/42 = 11/21.\nLỗi thường gặp: kết quả 1/2 là tỉ lệ ban đầu 3/6 (bỏ qua việc bi đã được thêm vào); kết quả 4/7 chỉ xét nhánh chuyển bi trắng."
  },
  {
    "id": "M12_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Công thức xác suất toàn phần và công thức Bayes",
    "category": "exam",
    "difficulty": "hard",
    "question": "Có 3 xạ thủ A, B, C bắn độc lập vào bia với xác suất trúng lần lượt là 0.7; 0.8; 0.9. Chọn ngẫu nhiên một xạ thủ để bắn 1 phát và thấy trúng bia. Xác suất đó là xạ thủ C là:",
    "options": [
      "5/8",
      "3/8",
      "7/24",
      "1/3"
    ],
    "correctIndex": 1,
    "hint": "P(C | Trúng) = (1/3 × 0.9) / [1/3 × (0.7 + 0.8 + 0.9)].",
    "explanation": "Bước 1: Kiến thức nền: mỗi xạ thủ được chọn với xác suất 1/3, nên P(Trúng) = (1/3)(0.7 + 0.8 + 0.9) = 0.8 (xác suất toàn phần). Biết đã trúng rồi hỏi là ai nên dùng công thức Bayes.\nBước 2: P(C|Trúng) = P(C)·P(Trúng|C)/P(Trúng) = (1/3·0.9)/(1/3·2.4) = 0.9/2.4 = 9/24 = 3/8.\nBước 3: Lỗi thường gặp: kết quả 1/3 là xác suất tiên nghiệm (chưa dùng thông tin trúng bia); kết quả 7/24 là xác suất của xạ thủ A (0.7/2.4); kết quả 5/8 = 1 - 3/8 là xác suất không phải C.\nNhận xét: C bắn giỏi nhất nên xác suất 3/8 lớn hơn 1/3."
  },
  {
    "id": "M12_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mẫu số liệu ghép nhóm và khoảng biến thiên, tứ phân vị",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho mẫu số liệu ghép nhóm có nhóm đầu tiên [10; 20) và nhóm cuối cùng [60; 70) đều có tần số khác 0. Khoảng biến thiên R của mẫu số liệu ghép nhóm là:",
    "options": [
      "50",
      "70",
      "40",
      "60"
    ],
    "correctIndex": 3,
    "hint": "R = đầu mút phải của nhóm cuối cùng - đầu mút trái của nhóm đầu tiên.",
    "explanation": "Bước 1: Kiến thức nền: khoảng biến thiên R của mẫu số liệu ghép nhóm là hiệu giữa đầu mút phải của nhóm cuối cùng và đầu mút trái của nhóm đầu tiên (cả hai nhóm đều có tần số khác 0).\nBước 2: Đầu mút trái của nhóm đầu [10; 20) là 10, đầu mút phải của nhóm cuối [60; 70) là 70. Vậy R = 70 - 10 = 60.\nBước 3: Lỗi thường gặp: kết quả 50 là lấy đầu mút trái của nhóm cuối (60) trừ 10; kết quả 70 chỉ là đầu mút phải; kết quả 40 là tính sai hiệu.\nMẹo: R cho biết độ rộng của toàn bộ khoảng chứa dữ liệu."
  },
  {
    "id": "M12_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mẫu số liệu ghép nhóm và khoảng biến thiên, tứ phân vị",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khoảng tứ phân vị ΔQ của mẫu số liệu ghép nhóm được tính bởi công thức:",
    "options": [
      "ΔQ = Q₂ - Q₁",
      "ΔQ = (Q₃ - Q₁)/2",
      "ΔQ = Q₃ - Q₁",
      "ΔQ = Q₃ + Q₁"
    ],
    "correctIndex": 2,
    "hint": "Hiệu giữa tứ phân vị thứ ba và tứ phân vị thứ nhất.",
    "explanation": "Bước 1: Kiến thức nền: Q₁, Q₂, Q₃ chia mẫu số liệu thành 4 phần có số liệu bằng nhau (mỗi phần 25%): Q₁ là tứ phân vị thứ nhất, Q₂ là trung vị, Q₃ là tứ phân vị thứ ba.\nBước 2: Khoảng tứ phân vị đo độ trải rộng của 50% số liệu ở giữa mẫu, tức khoảng cách từ Q₁ đến Q₃: ΔQ = Q₃ - Q₁.\nBước 3: Lỗi thường gặp: (Q₃ - Q₁)/2 chia thêm 2 không có trong định nghĩa; Q₂ - Q₁ chỉ là một nửa phần dưới; Q₃ + Q₁ là tổng nên không đo độ phân tán.\nMẹo: 'khoảng' luôn là hiệu của hai giá trị."
  },
  {
    "id": "M12_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mẫu số liệu ghép nhóm và khoảng biến thiên, tứ phân vị",
    "category": "application",
    "difficulty": "medium",
    "question": "Giá trị đại diện của nhóm [20; 30) trong bảng phân bố tần số ghép nhóm là:",
    "options": [
      "25",
      "30",
      "10",
      "20"
    ],
    "correctIndex": 0,
    "hint": "Giá trị đại diện bằng trung bình cộng hai đầu mút.",
    "explanation": "Bước 1: Kiến thức nền: khi ghép nhóm, ta không biết giá trị cụ thể từng số liệu nên lấy điểm giữa của nhóm làm đại diện: cᵢ = (aᵢ + aᵢ₊₁)/2.\nBước 2: Với nhóm [20; 30): c = (20 + 30)/2 = 25.\nBước 3: Lỗi thường gặp: giá trị 20 và 30 chỉ là các đầu mút của nhóm; giá trị 10 là độ dài nhóm (30 - 20).\nMẹo: giá trị đại diện luôn nằm chính giữa nhóm và được dùng để tính số trung bình, phương sai, độ lệch chuẩn của mẫu ghép nhóm.\nKiểm tra: giá trị đại diện 25 thuộc [20; 30) và cách đều hai đầu mút (25 - 20 = 30 - 25 = 5)."
  },
  {
    "id": "M12_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mẫu số liệu ghép nhóm và khoảng biến thiên, tứ phân vị",
    "category": "application",
    "difficulty": "medium",
    "question": "Một mẫu số liệu ghép nhóm gồm 40 số liệu chia làm 4 nhóm: [0; 10): 8, [10; 20): 12, [20; 30): 14, [30; 40): 6. Tứ phân vị thứ nhất Q₁ nằm ở nhóm nào?",
    "options": [
      "[30; 40)",
      "[0; 10)",
      "[20; 30)",
      "[10; 20)"
    ],
    "correctIndex": 3,
    "hint": "Vị trí Q₁ ứng với n/4 = 40/4 = 10.",
    "explanation": "Bước 1: Kiến thức nền: Q₁ ứng với vị trí n/4 = 40/4 = 10 trong dãy số liệu đã sắp xếp. Nhóm chứa Q₁ là nhóm đầu tiên có tần số tích lũy ≥ n/4.\nBước 2: Tần số tích lũy: [0; 10): 8; [10; 20): 8 + 12 = 20; [20; 30): 34; [30; 40): 40. Nhóm [0; 10) có 8 < 10 nên chưa đủ; nhóm [10; 20) có 20 ≥ 10.\nBước 3: Vậy Q₁ thuộc nhóm [10; 20).\nLỗi thường gặp: chọn nhóm có tần số lớn nhất [20; 30) (nhầm với mốt) hoặc nhóm [0; 10) vì nhầm 'thứ nhất' với 'nhóm đầu tiên'."
  },
  {
    "id": "M12_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mẫu số liệu ghép nhóm và khoảng biến thiên, tứ phân vị",
    "category": "application",
    "difficulty": "medium",
    "question": "Với bảng số liệu ở câu trên ([0; 10): 8, [10; 20): 12, [20; 30): 14, [30; 40): 6), giá trị của Q₁ bằng:",
    "options": [
      "11",
      "35/3",
      "12",
      "40/3"
    ],
    "correctIndex": 1,
    "hint": "Q₁ = uₘ + [(n/4 - C) / nₘ] · (uₘ₊₁ - uₘ).",
    "explanation": "Bước 1: Kiến thức nền: Q₁ = uₘ + ((n/4 - C)/nₘ)·h, trong đó [uₘ; uₘ₊₁) là nhóm chứa Q₁, C là tần số tích lũy của các nhóm đứng trước, nₘ là tần số của nhóm, h là độ dài nhóm.\nBước 2: Nhóm [10; 20): uₘ = 10, C = 8, nₘ = 12, h = 10, n/4 = 10. Vậy Q₁ = 10 + ((10 - 8)/12)·10 = 10 + 20/12 = 10 + 5/3 = 35/3 (khoảng 11,67).\nBước 3: Lưu ý lấy C = 8 (tần số tích lũy TRƯỚC nhóm), không lấy 20. Các kết quả 12 và 11 chỉ là số làm tròn của 35/3 nên không chính xác; kết quả 40/3 do dùng sai tử số."
  },
  {
    "id": "M12_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mẫu số liệu ghép nhóm và khoảng biến thiên, tứ phân vị",
    "category": "application",
    "difficulty": "medium",
    "question": "Với bảng số liệu trên (n = 40), trung vị Mₑ (tức Q₂) bằng:",
    "options": [
      "20",
      "22",
      "15",
      "18"
    ],
    "correctIndex": 0,
    "hint": "Vị trí n/2 = 20 trùng với tần số tích lũy cuối nhóm [10; 20).",
    "explanation": "Bước 1: Kiến thức nền: Q₂ ứng với vị trí n/2 = 20. Tần số tích lũy hết nhóm [10; 20) đúng bằng 8 + 12 = 20 nên Q₂ thuộc nhóm [10; 20) (nhóm đầu tiên có tích lũy ≥ 20).\nBước 2: Q₂ = 10 + ((20 - 8)/12)·10 = 10 + (12/12)·10 = 20, chính là đầu mút phải của nhóm.\nBước 3: Lỗi thường gặp: kết quả 22 là giá trị của mốt M₀ (câu sau), không phải trung vị; kết quả 15 là giá trị đại diện của nhóm [10; 20); kết quả 18 là tính sai.\nMẹo: khi n/2 trùng đúng với tần số tích lũy cuối một nhóm thì trung vị nằm đúng ở đầu mút phải của nhóm đó."
  },
  {
    "id": "M12_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mẫu số liệu ghép nhóm và khoảng biến thiên, tứ phân vị",
    "category": "application",
    "difficulty": "medium",
    "question": "Với bảng số liệu trên (n = 40), tứ phân vị thứ ba Q₃ bằng:",
    "options": [
      "190/7",
      "180/7",
      "25",
      "28"
    ],
    "correctIndex": 0,
    "hint": "Vị trí 3n/4 = 30 thuộc nhóm [20; 30) với C = 20, nₘ = 14.",
    "explanation": "Bước 1: Kiến thức nền: Q₃ ứng với vị trí 3n/4 = 30. Tần số tích lũy nhóm [10; 20) là 20 (< 30), nhóm [20; 30) là 34 (≥ 30) nên Q₃ thuộc [20; 30).\nBước 2: Q₃ = uₘ + ((3n/4 - C)/nₘ)·h = 20 + ((30 - 20)/14)·10 = 20 + 100/14 = 20 + 50/7 = 190/7 (khoảng 27,14).\nBước 3: Lỗi thường gặp: kết quả 25 là giá trị đại diện của nhóm [20; 30); kết quả 28 là số làm tròn thiếu chính xác; kết quả 180/7 do lấy sai tử số.\nKiểm tra: Q₃ phải thuộc [20; 30) và lớn hơn Q₂ = 20, đúng với 190/7."
  },
  {
    "id": "M12_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mẫu số liệu ghép nhóm và khoảng biến thiên, tứ phân vị",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với bảng số liệu trên, khoảng tứ phân vị ΔQ bằng:",
    "options": [
      "325/21",
      "20",
      "315/21",
      "340/21"
    ],
    "correctIndex": 0,
    "hint": "ΔQ = Q₃ - Q₁ = 190/7 - 35/3.",
    "explanation": "Bước 1: Kiến thức nền: ΔQ = Q₃ - Q₁, với Q₃ = 190/7 và Q₁ = 35/3 đã tính ở các câu trước.\nBước 2: Quy đồng mẫu số chung 21: 190/7 = 570/21 và 35/3 = 245/21. Vậy ΔQ = (570 - 245)/21 = 325/21 (khoảng 15,48).\nBước 3: Lỗi thường gặp: các kết quả 315/21 và 340/21 đến từ sai sót khi quy đồng hoặc trừ tử số; kết quả 20 là nhầm với Q₂ hoặc lấy hiệu hai đầu mút.\nMẹo: ΔQ phải nhỏ hơn khoảng biến thiên R = 40; giá trị 15,48 hợp lí với độ trải rộng của 50% số liệu ở giữa."
  },
  {
    "id": "M12_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mẫu số liệu ghép nhóm và khoảng biến thiên, tứ phân vị",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mốt M₀ của mẫu số liệu ghép nhóm ([0; 10): 8, [10; 20): 12, [20; 30): 14, [30; 40): 6) bằng:",
    "options": [
      "22",
      "25",
      "21",
      "24"
    ],
    "correctIndex": 0,
    "hint": "Nhóm chứa mốt là [20; 30) có tần số lớn nhất là 14. M₀ = uₘ + [(nₘ - nₘ₋₁) / (2nₘ - nₘ₋₁ - nₘ₊₁)] · h.",
    "explanation": "Bước 1: Kiến thức nền: nhóm chứa mốt là nhóm có tần số lớn nhất: [20; 30) với nₘ = 14, nhóm trước nₘ₋₁ = 12, nhóm sau nₘ₊₁ = 6, h = 10.\nBước 2: M₀ = uₘ + ((nₘ - nₘ₋₁)/((nₘ - nₘ₋₁) + (nₘ - nₘ₊₁)))·h = 20 + (2/(2 + 8))·10 = 20 + 2 = 22.\nBước 3: Lỗi thường gặp: kết quả 25 là giá trị đại diện (điểm giữa nhóm), mốt không phải điểm giữa; các kết quả 24 và 21 do dùng sai hiệu tần số.\nMẹo: mốt lệch về phía nhóm kề có tần số lớn hơn: nhóm trước (12) lớn hơn nhóm sau (6) nên M₀ gần 20 hơn gần 30."
  },
  {
    "id": "M12_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mẫu số liệu ghép nhóm và khoảng biến thiên, tứ phân vị",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ưu điểm nổi bật của khoảng tứ phân vị ΔQ so với khoảng biến thiên R là:",
    "options": [
      "Luôn lớn hơn khoảng biến thiên R",
      "Dùng tất cả các giá trị trong mẫu để tính",
      "Không bị ảnh hưởng bởi các giá trị ngoại lệ (quá lớn hoặc quá nhỏ)",
      "Luôn bằng một nửa khoảng biến thiên R"
    ],
    "correctIndex": 2,
    "hint": "Xem xét 25% số liệu hai đầu mút của mẫu.",
    "explanation": "Bước 1: Kiến thức nền: R = max - min phụ thuộc trực tiếp vào hai giá trị ngoài cùng; còn ΔQ = Q₃ - Q₁ chỉ dựa vào 50% số liệu ở giữa mẫu.\nBước 2: Một giá trị ngoại lệ (quá lớn hoặc quá nhỏ) làm R tăng mạnh nhưng gần như không làm thay đổi Q₁, Q₃, nên ΔQ ổn định hơn.\nBước 3: Lỗi thường gặp: ΔQ luôn nhỏ hơn hoặc bằng R chứ không lớn hơn; ΔQ không luôn bằng R/2 (tùy phân bố); ΔQ không dùng toàn bộ số liệu mà chỉ dựa vào vị trí tứ phân vị.\nMẹo: ΔQ là thước đo bền vững với giá trị ngoại lệ, còn R rất nhạy với chúng."
  },
  {
    "id": "M12_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mối quan hệ giữa phương sai s² và độ lệch chuẩn s của mẫu số liệu ghép nhóm là:",
    "options": [
      "s = √(s²)",
      "s = s² / n",
      "s = (s²)²",
      "s = 2s²"
    ],
    "correctIndex": 0,
    "hint": "Độ lệch chuẩn là căn bậc hai số học của phương sai.",
    "explanation": "Bước 1: Kiến thức nền: phương sai s² = (1/n)·Σnᵢ(cᵢ - x̄)² là trung bình bình phương độ lệch so với số trung bình, nên có đơn vị là bình phương đơn vị của dữ liệu.\nBước 2: Để đưa về cùng đơn vị với dữ liệu, ta lấy căn bậc hai số học: s = √(s²).\nBước 3: Lỗi thường gặp: s²/n và 2s² không có ý nghĩa thống kê; (s²)² bình phương thêm một lần nữa, ngược với phép lấy căn.\nMẹo: độ lệch chuẩn ứng với phép căn, phương sai ứng với phép bình phương.\nVí dụ: nếu s² = 16 (cm²) thì s = 4 (cm); độ lệch chuẩn cùng đơn vị với dữ liệu, còn phương sai mang đơn vị bình phương."
  },
  {
    "id": "M12_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho mẫu số liệu ghép nhóm gồm 2 nhóm: [0; 10) có tần số 4 và [10; 20) có tần số 6. Số trung bình cộng của mẫu là:",
    "options": [
      "10,5",
      "12",
      "10",
      "11"
    ],
    "correctIndex": 3,
    "hint": "Giá trị đại diện lần lượt là 5 và 15.",
    "explanation": "Bước 1: Kiến thức nền: x̄ = (n₁c₁ + n₂c₂)/n với cᵢ là giá trị đại diện (điểm giữa nhóm). Ở đây c₁ = 5, c₂ = 15 và n = 4 + 6 = 10.\nBước 2: x̄ = (4·5 + 6·15)/10 = (20 + 90)/10 = 11.\nBước 3: Lỗi thường gặp: kết quả 10 là trung bình cộng đơn giản (5 + 15)/2, bỏ qua trọng số tần số; các kết quả 10,5 và 12 là tính sai tử số.\nMẹo: nhóm có tần số lớn hơn (6 > 4) sẽ kéo số trung bình về phía nó, nên x̄ phải lớn hơn 10 và gần 15 hơn.\nKiểm tra: x̄ = 11 nằm trong [5; 15] và lệch về phía 15 vì nhóm sau chiếm 60% mẫu: 5 + 0,6·10 = 11."
  },
  {
    "id": "M12_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Với mẫu số liệu ghép nhóm ở câu trên ([0; 10): 4 và [10; 20): 6, x̄ = 11), phương sai s² bằng:",
    "options": [
      "20",
      "16",
      "24",
      "25"
    ],
    "correctIndex": 2,
    "hint": "s² = [4(5 - 11)² + 6(15 - 11)²] / 10.",
    "explanation": "Bước 1: Kiến thức nền: s² = (1/n)·Σnᵢ(cᵢ - x̄)² với cᵢ là giá trị đại diện.\nBước 2: Thay c₁ = 5, c₂ = 15, x̄ = 11, n₁ = 4, n₂ = 6, n = 10: s² = [4·(5 - 11)² + 6·(15 - 11)²]/10 = (4·36 + 6·16)/10 = (144 + 96)/10 = 24.\nBước 3: Lưu ý phải bình phương độ lệch (cᵢ - x̄)² và chia cho cỡ mẫu n = 10, không chia cho số nhóm; sai một trong hai điều này sẽ cho các kết quả khác 24.\nKiểm tra: độ lệch chuẩn s = √24 ≈ 4,9 hợp lí vì dữ liệu trải trên đoạn dài 20."
  },
  {
    "id": "M12_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu một mẫu số liệu ghép nhóm có phương sai s² = 12.25 thì độ lệch chuẩn s bằng:",
    "options": [
      "6.125",
      "4.5",
      "2.5",
      "3.5"
    ],
    "correctIndex": 3,
    "hint": "Độ lệch chuẩn s là căn bậc hai của phương sai, tính √12.25.",
    "explanation": "Bước 1: Kiến thức nền: độ lệch chuẩn là căn bậc hai số học của phương sai: s = √(s²).\nBước 2: Thay s² = 12.25: s = √12.25 = 3.5 vì 3.5² = 12.25.\nBước 3: Lỗi thường gặp: kết quả 6.125 là chia phương sai cho 2 thay vì lấy căn; kết quả 4.5 và 2.5 là nhầm số (4.5² = 20.25 còn 2.5² = 6.25).\nMẹo: kiểm tra bằng cách bình phương ngược lại: số nào bình phương lên bằng 12.25 thì mới đúng.\nKiểm tra: 3.5·3.5 = 12.25 đúng. Lưu ý: độ lệch chuẩn luôn không âm và cùng đơn vị với số liệu; nếu s² = 12.25 (cm²) thì s = 3.5 (cm)."
  },
  {
    "id": "M12_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho bảng số liệu: [2; 4): 2, [4; 6): 6, [6; 8): 2. Số trung bình x̄ bằng:",
    "options": [
      "4",
      "5.5",
      "5",
      "4.5"
    ],
    "correctIndex": 2,
    "hint": "Giá trị đại diện lần lượt là 3, 5, 7.",
    "explanation": "Bước 1: Kiến thức nền: x̄ = Σnᵢcᵢ/n, với giá trị đại diện c₁ = 3, c₂ = 5, c₃ = 7 và cỡ mẫu n = 2 + 6 + 2 = 10.\nBước 2: x̄ = (2·3 + 6·5 + 2·7)/10 = (6 + 30 + 14)/10 = 50/10 = 5.\nBước 3: Nhận xét: bảng tần số đối xứng (2 - 6 - 2) quanh nhóm giữa nên số trung bình trùng với giá trị đại diện của nhóm giữa là 5. Các kết quả 4; 4,5; 5,5 lệch về một phía nên không phù hợp với bảng đối xứng.\nMẹo: nhận ra tính đối xứng của tần số giúp kiểm tra nhanh kết quả."
  },
  {
    "id": "M12_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Với bảng số liệu ở câu trên ([2; 4): 2, [4; 6): 6, [6; 8): 2), phương sai s² bằng:",
    "options": [
      "1.6",
      "2.0",
      "3.2",
      "1.2"
    ],
    "correctIndex": 0,
    "hint": "s² = [2(3-5)² + 6(5-5)² + 2(7-5)²] / 10.",
    "explanation": "Bước 1: Kiến thức nền: s² = Σnᵢ(cᵢ - x̄)²/n. Với x̄ = 5 ta có các bình phương độ lệch: (3 - 5)² = 4, (5 - 5)² = 0, (7 - 5)² = 4.\nBước 2: s² = (2·4 + 6·0 + 2·4)/10 = 16/10 = 1.6.\nBước 3: Lỗi thường gặp: chia cho 5 hoặc 8 thay vì cỡ mẫu n = 10 cho các kết quả 3.2 và 2.0; quên nhân tần số cho các độ lệch sẽ cho kết quả sai khác.\nMẹo: nhóm giữa trùng x̄ nên đóng góp bằng 0 vào phương sai; chỉ hai nhóm biên đóng góp.\nKiểm tra: phương sai 1.6 khá nhỏ vì đa số dữ liệu (6 trên 10) tập trung ở nhóm giữa trùng x̄; nếu dồn hết vào hai nhóm biên thì s² = 4."
  },
  {
    "id": "M12_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai lớp 12A và 12B có cùng điểm trung bình môn Toán là 7.5. Độ lệch chuẩn của 12A là 1.1 và của 12B là 1.8. Nhận xét nào sau đây đúng?",
    "options": [
      "Điểm thi của lớp 12B đồng đều hơn lớp 12A",
      "Hai lớp có mức độ phân tán điểm như nhau",
      "Lớp 12B học giỏi hơn lớp 12A",
      "Điểm thi của lớp 12A đồng đều hơn lớp 12B"
    ],
    "correctIndex": 3,
    "hint": "Độ lệch chuẩn càng nhỏ thì số liệu càng tập trung gần giá trị trung bình.",
    "explanation": "Bước 1: Kiến thức nền: độ lệch chuẩn s đo mức độ phân tán của dữ liệu quanh số trung bình; s càng nhỏ thì số liệu càng tập trung, tức càng đồng đều.\nBước 2: Hai lớp có cùng điểm trung bình 7.5, nhưng s của 12A (1.1) nhỏ hơn s của 12B (1.8) nên điểm lớp 12A ít phân tán hơn, tức đồng đều hơn.\nBước 3: Lỗi thường gặp: không thể kết luận 'học giỏi hơn' vì điểm trung bình hai lớp bằng nhau; kết luận lớp 12B đồng đều hơn là đảo ngược; hai lớp không phân tán như nhau vì s khác nhau.\nMẹo: so sánh độ đồng đều thì nhìn độ lệch chuẩn, so sánh trình độ chung thì nhìn số trung bình."
  },
  {
    "id": "M12_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho mẫu số liệu ghép nhóm có ∑(nᵢ·cᵢ²) / n = 30 và số trung bình x̄ = 5. Phương sai s² bằng:",
    "options": [
      "25",
      "6",
      "5",
      "√5"
    ],
    "correctIndex": 2,
    "hint": "Công thức rút gọn: s² = [∑(nᵢ·cᵢ²)/n] - x̄².",
    "explanation": "Bước 1: Kiến thức nền: khai triển Σnᵢ(cᵢ - x̄)² = Σnᵢcᵢ² - 2x̄·Σnᵢcᵢ + n·x̄² = Σnᵢcᵢ² - n·x̄², suy ra s² = (Σnᵢcᵢ²)/n - x̄² (trung bình của bình phương trừ bình phương của trung bình).\nBước 2: Thay (Σnᵢcᵢ²)/n = 30 và x̄ = 5: s² = 30 - 5² = 30 - 25 = 5.\nBước 3: Lỗi thường gặp: kết quả √5 là độ lệch chuẩn chứ không phải phương sai; kết quả 25 chỉ là x̄²; kết quả 6 là chia 30 cho 5 thay vì trừ 25.\nMẹo: phương sai luôn không âm nên trung bình của bình phương luôn lớn hơn hoặc bằng bình phương của trung bình."
  },
  {
    "id": "M12_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu cộng thêm 10 đơn vị vào tất cả các đầu mút của các nhóm trong một mẫu số liệu ghép nhóm thì phương sai s² thay đổi thế nào?",
    "options": [
      "Tăng thêm 100",
      "Tăng thêm 10",
      "Giảm đi 10",
      "Không thay đổi"
    ],
    "correctIndex": 3,
    "hint": "Độ lệch (cᵢ - x̄) không đổi khi tịnh tiến toàn bộ dữ liệu.",
    "explanation": "Bước 1: Kiến thức nền: phương sai đo độ phân tán quanh số trung bình, chỉ phụ thuộc vào các độ lệch (cᵢ - x̄).\nBước 2: Cộng thêm 10 vào mọi đầu mút thì mỗi giá trị đại diện cᵢ tăng 10 và số trung bình x̄ cũng tăng 10, nên (cᵢ + 10) - (x̄ + 10) = cᵢ - x̄ không đổi. Vậy phương sai không đổi.\nBước 3: Lỗi thường gặp: nghĩ rằng phương sai tăng 10 hoặc 100 là nhầm với số trung bình (x̄ tăng 10) hoặc với phép nhân.\nMẹo: tịnh tiến dữ liệu chỉ làm dịch chuyển số trung bình, không làm thay đổi độ phân tán."
  },
  {
    "id": "M12_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nếu nhân tất cả các đầu mút của các nhóm trong một mẫu số liệu ghép nhóm với 2 thì độ lệch chuẩn s sẽ:",
    "options": [
      "Không thay đổi",
      "Tăng gấp 2 lần",
      "Tăng gấp 4 lần",
      "Tăng thêm 2"
    ],
    "correctIndex": 1,
    "hint": "Phương sai tăng 2² = 4 lần nên độ lệch chuẩn tăng 2 lần.",
    "explanation": "Bước 1: Kiến thức nền: khi nhân mọi đầu mút với k = 2 thì giá trị đại diện mới là 2cᵢ và số trung bình mới là 2x̄.\nBước 2: Phương sai mới s'² = Σnᵢ(2cᵢ - 2x̄)²/n = 4·[Σnᵢ(cᵢ - x̄)²/n] = 4s². Lấy căn bậc hai: s' = √(4s²) = 2s, tức tăng gấp 2 lần.\nBước 3: Lỗi thường gặp: 'tăng gấp 4 lần' là hệ quả của phương sai chứ không phải độ lệch chuẩn; 'tăng thêm 2' là nhầm với phép cộng; 'không đổi' là nhầm với phép tịnh tiến.\nVí dụ: s = 3 thì sau khi nhân đôi s' = 6."
  },
  {
    "id": "M12_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: Nguyên hàm, Tích phân & Thống kê Xác suất",
    "category": "exam",
    "difficulty": "easy",
    "question": "Họ nguyên hàm của hàm số f(x) = 4x³ - cos(x) là:",
    "options": [
      "x⁴ - sin(x) + C",
      "12x² + sin(x) + C",
      "x⁴/4 - sin(x) + C",
      "x⁴ + sin(x) + C"
    ],
    "correctIndex": 0,
    "hint": "∫cos(x)dx = sin(x) + C.",
    "explanation": "Bước 1: Kiến thức nền: ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C và ∫cos x dx = sin x + C.\nBước 2: ∫4x³ dx = 4·x⁴/4 = x⁴; ∫cos x dx = sin x. Giữ dấu trừ ở giữa: ∫(4x³ - cos x)dx = x⁴ - sin x + C.\nBước 3: Lỗi thường gặp: x⁴/4 - sin x là quên nhân hệ số 4; x⁴ + sin x là sai dấu; 12x² + sin x là lấy đạo hàm thay vì nguyên hàm.\nMẹo: luôn kiểm tra bằng cách đạo hàm kết quả: (x⁴ - sin x)' = 4x³ - cos x, khớp với f(x).\nKiểm tra từng hạng tử: (x⁴)' = 4x³ và (-sin x)' = -cos x, ghép lại đúng bằng f(x). Mọi nguyên hàm khác chỉ khác nhau hằng số C."
  },
  {
    "id": "M12_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: Nguyên hàm, Tích phân & Thống kê Xác suất",
    "category": "exam",
    "difficulty": "easy",
    "question": "Giá trị của ∫[0→2] (3x² + 1) dx bằng:",
    "options": [
      "10",
      "12",
      "6",
      "8"
    ],
    "correctIndex": 0,
    "hint": "Nguyên hàm là x³ + x.",
    "explanation": "Bước 1: Kiến thức nền: nguyên hàm của 3x² + 1 là F(x) = x³ + x, rồi áp dụng công thức Newton-Leibniz: ∫[a→b] f(x)dx = F(b) - F(a).\nBước 2: ∫[0→2] (3x² + 1)dx = [x³ + x] từ 0 đến 2 = (2³ + 2) - (0 + 0) = 8 + 2 = 10.\nBước 3: Lỗi thường gặp: kết quả 8 là quên số hạng +1 (chỉ tính ∫3x² dx); kết quả 6 hoặc 12 là nhầm nguyên hàm hoặc nhầm với giá trị hàm số.\nMẹo: hằng số 1 có nguyên hàm là x, đóng góp 2 khi lấy cận từ 0 đến 2.\nKiểm tra: f(x) = 3x² + 1 tăng từ 1 đến 13 trên đoạn dài 2 nên tích phân nằm giữa 2 và 26; giá trị 10 hợp lý (trung bình hàm là 5)."
  },
  {
    "id": "M12_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: Nguyên hàm, Tích phân & Thống kê Xác suất",
    "category": "exam",
    "difficulty": "medium",
    "question": "Diện tích hình phẳng giới hạn bởi y = x² - 1 và trục hoành trên [-1; 1] bằng:",
    "options": [
      "4/3",
      "-4/3",
      "8/3",
      "2/3"
    ],
    "correctIndex": 0,
    "hint": "Trên [-1; 1], x² - 1 ≤ 0 nên |x² - 1| = 1 - x².",
    "explanation": "Bước 1: Kiến thức nền: S = ∫|f(x)|dx. Trên [-1; 1] có x² - 1 ≤ 0 nên |x² - 1| = 1 - x².\nBước 2: S = ∫[-1→1] (1 - x²)dx = 2∫[0→1] (1 - x²)dx = 2[x - x³/3] từ 0 đến 1 = 2(1 - 1/3) = 4/3.\nBước 3: Lỗi thường gặp: kết quả -4/3 là tích phân đại số ∫(x² - 1)dx không lấy giá trị tuyệt đối, mà diện tích không thể âm; kết quả 8/3 là nhân đôi thêm; kết quả 2/3 là chỉ tính một nửa [0; 1].\nMẹo: diện tích luôn là số dương.\nKiểm tra: parabol y = x² - 1 cắt Ox tại x = ±1, đáy 2, độ sâu tối đa 1 nên diện tích = (2/3)·2·1 = 4/3 (công thức viên phân parabol)."
  },
  {
    "id": "M12_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: Nguyên hàm, Tích phân & Thống kê Xác suất",
    "category": "exam",
    "difficulty": "medium",
    "question": "Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi y = 2x, y = 0, x = 0, x = 1 quanh trục Ox là:",
    "options": [
      "4π",
      "2π/3",
      "4π/3",
      "2π"
    ],
    "correctIndex": 2,
    "hint": "V = π ∫[0→1] (2x)² dx = π ∫[0→1] 4x² dx.",
    "explanation": "Bước 1: Kiến thức nền: V = π∫[a→b] f²(x) dx với f(x) = 2x nên f²(x) = 4x².\nBước 2: V = π∫[0→1] 4x² dx = π·[4x³/3] từ 0 đến 1 = 4π/3.\nBước 3: Kiểm tra bằng hình học: khối là hình nón có bán kính đáy r = 2 (tại x = 1, y = 2) và chiều cao h = 1, nên V = (1/3)πr²h = (1/3)π·4·1 = 4π/3, khớp.\nLỗi thường gặp: kết quả 4π là quên chia 3; kết quả 2π/3 là bình phương sai (dùng 2x² thay vì 4x²).\nLưu ý: y = 2x đi qua gốc tọa độ nên quay quanh Ox tạo hình nón đỉnh O; thể tích 4π/3 ≈ 4,19 bằng đúng 1/3 hình trụ cùng đáy (bán kính 2, cao 1, thể tích 4π)."
  },
  {
    "id": "M12_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: Nguyên hàm, Tích phân & Thống kê Xác suất",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho P(A) = 0.3, P(B|A) = 0.6. Giá trị của P(AB) là:",
    "options": [
      "0.18",
      "0.5",
      "0.9",
      "0.3"
    ],
    "correctIndex": 0,
    "hint": "Công thức nhân xác suất: P(AB) = P(A) · P(B|A).",
    "explanation": "Bước 1: Kiến thức nền: từ P(B|A) = P(AB)/P(A) suy ra công thức nhân xác suất P(AB) = P(A)·P(B|A).\nBước 2: Thay số: P(AB) = 0.3 × 0.6 = 0.18.\nBước 3: Lỗi thường gặp: kết quả 0.9 là cộng 0.3 + 0.6; kết quả 0.3 chỉ là P(A); kết quả 0.5 không có cơ sở tính toán.\nMẹo kiểm tra: P(AB) không thể lớn hơn P(A) = 0.3 nên có thể loại ngay kết quả 0.9 và 0.5.\nÝ nghĩa: nếu làm 100 phép thử thì A xảy ra khoảng 30 lần, trong số đó B xảy ra khoảng 60%, tức 18 lần; vậy A và B cùng xảy ra khoảng 18/100 = 0.18."
  },
  {
    "id": "M12_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: Nguyên hàm, Tích phân & Thống kê Xác suất",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tính tích phân I = ∫[0→ln2] e^(2x) dx.",
    "options": [
      "2",
      "3/2",
      "1/2",
      "3"
    ],
    "correctIndex": 1,
    "hint": "e^(2 ln 2) = e^(ln 4) = 4.",
    "explanation": "Bước 1: Kiến thức nền: ∫e^(2x)dx = (1/2)e^(2x) + C và e^(ln a) = a.\nBước 2: I = [(1/2)e^(2x)] từ 0 đến ln 2 = (1/2)(e^(2 ln 2) - e⁰). Vì e^(2 ln 2) = e^(ln 4) = 4 và e⁰ = 1 nên I = (1/2)(4 - 1) = 3/2.\nBước 3: Lỗi thường gặp: kết quả 3 là quên hệ số 1/2; kết quả 1/2 là nhầm e^(2 ln 2) = 2, khi đó (2 - 1)/2 = 1/2.\nMẹo: 2 ln 2 = ln 4 nên e^(2 ln 2) = 4, không phải 2.\nKiểm tra: e^(2x) tăng từ 1 đến 4 trên đoạn [0; ln 2] dài ≈ 0,693 nên I nằm giữa 0,69 và 2,77; giá trị 1,5 hợp lý. Cách khác: đặt t = e^x thì I = ∫[1→2] t dt = (4 - 1)/2 = 3/2."
  },
  {
    "id": "M12_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: Nguyên hàm, Tích phân & Thống kê Xác suất",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho mẫu số liệu ghép nhóm: [10; 20): 5, [20; 30): 10, [30; 40): 5. Độ lệch chuẩn s của mẫu bằng:",
    "options": [
      "50",
      "5",
      "5√2",
      "10"
    ],
    "correctIndex": 2,
    "hint": "x̄ = 25. Tính phương sai s² rồi lấy căn bậc hai.",
    "explanation": "Bước 1: Kiến thức nền: giá trị đại diện là 15, 25, 35; cỡ mẫu n = 20; số trung bình x̄ = (5·15 + 10·25 + 5·35)/20 = 500/20 = 25.\nBước 2: Phương sai s² = [5·(15 - 25)² + 10·0 + 5·(35 - 25)²]/20 = (500 + 0 + 500)/20 = 50. Độ lệch chuẩn s = √50 = 5√2 (khoảng 7,07).\nBước 3: Lỗi thường gặp: kết quả 50 là phương sai, chưa lấy căn; kết quả 10 là độ lệch cᵢ - x̄ chứ không phải độ lệch chuẩn; kết quả 5 là tính sai.\nMẹo: s ≈ 7,07 cùng bậc độ lớn với độ rộng nhóm (10) nên hợp lí."
  },
  {
    "id": "M12_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: Nguyên hàm, Tích phân & Thống kê Xác suất",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho P(B) = 0.2, P(A|B) = 0.9, P(A|B') = 0.3. Giá trị của P(B|A) bằng:",
    "options": [
      "3/7",
      "9/50",
      "21/50",
      "9/10"
    ],
    "correctIndex": 0,
    "hint": "Tính P(A) bằng xác suất toàn phần với P(B') = 0.8, rồi áp dụng công thức Bayes.",
    "explanation": "Bước 1: Kiến thức nền: công thức Bayes P(B|A) = P(B)·P(A|B)/P(A), trong đó P(A) tính bằng xác suất toàn phần P(A) = P(B)·P(A|B) + P(B')·P(A|B').\nBước 2: P(B') = 0.8 nên P(A) = 0.2·0.9 + 0.8·0.3 = 0.18 + 0.24 = 0.42. Vậy P(B|A) = 0.18/0.42 = 3/7.\nBước 3: Lỗi thường gặp: kết quả 9/10 là P(A|B), nhầm chiều điều kiện; kết quả 9/50 = 0.18 là P(AB), chưa chia cho P(A); kết quả 21/50 = 0.42 là P(A) chứ không phải P(B|A).\nMẹo: hai chiều điều kiện P(A|B) và P(B|A) thường khác nhau; Bayes là cầu nối giữa chúng."
  },
  {
    "id": "M12_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: Nguyên hàm, Tích phân & Thống kê Xác suất",
    "category": "exam",
    "difficulty": "hard",
    "question": "Biết ∫[0→π/4] (1 + tan²x) dx = a. Giá trị của a là:",
    "options": [
      "1",
      "π/4",
      "1/2",
      "2"
    ],
    "correctIndex": 0,
    "hint": "1 + tan²x = 1/cos²x có nguyên hàm là tan(x).",
    "explanation": "Bước 1: Kiến thức nền: đẳng thức lượng giác 1 + tan²x = 1/cos²x, và nguyên hàm của 1/cos²x là tan x + C.\nBước 2: a = [tan x] từ 0 đến π/4 = tan(π/4) - tan 0 = 1 - 0 = 1.\nBước 3: Lỗi thường gặp: kết quả π/4 là chỉ tính ∫1 dx, quên tan²x; kết quả 2 là cộng nhầm 1 + 1; kết quả 1/2 là nhầm giá trị của tan(π/4).\nKiểm tra: ∫tan²x dx = tan x - x nên ∫(1 + tan²x)dx = x + tan x - x = tan x, nhất quán.\nKiểm tra số học: trên [0; π/4] hàm 1 + tan²x tăng từ 1 đến 2 nên tích phân nằm giữa π/4 ≈ 0,785 và π/2 ≈ 1,57; giá trị 1 hợp lý."
  },
  {
    "id": "M12_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: Nguyên hàm, Tích phân & Thống kê Xác suất",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho hàm số f(x) có F(x) là một nguyên hàm trên ℝ, F(0) = 1 và ∫[0→2] f(x)dx = 5. Giá trị của F(2) là:",
    "options": [
      "6",
      "5",
      "-4",
      "4"
    ],
    "correctIndex": 0,
    "hint": "∫[0→2] f(x)dx = F(2) - F(0).",
    "explanation": "Bước 1: Kiến thức nền: công thức Newton-Leibniz: ∫[0→2] f(x)dx = F(2) - F(0), với F là một nguyên hàm của f.\nBước 2: Thay số: F(2) - 1 = 5 nên F(2) = 5 + 1 = 6.\nBước 3: Lỗi thường gặp: kết quả 4 là trừ nhầm 5 - 1; kết quả 5 là quên F(0); kết quả -4 là đảo thứ tự 1 - 5.\nMẹo: F(cận trên) = F(cận dưới) + giá trị tích phân.\nKiểm tra: lấy f(x) = 5/2, F(x) = (5/2)x + 1 thỏa F(0) = 1 và ∫[0→2] f = 5, khi đó F(2) = 6 đúng. Chú ý F(2) khác giá trị tích phân vì F còn chứa hằng số F(0) = 1; đó chính là bẫy quên F(0)."
  },
  {
    "id": "M12_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hàm số & Đạo hàm",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cho hàm số y = x³ - 3x² - 9x + 5. Hàm số nghịch biến trên khoảng nào sau đây?",
    "options": [
      "(-1; 3)",
      "(-1; +∞)",
      "(3; +∞)",
      "(-∞; -1)"
    ],
    "correctIndex": 0,
    "hint": "y' = 3x² - 6x - 9 < 0.",
    "explanation": "Bước 1: Kiến thức nền: hàm số nghịch biến trên khoảng K khi y' ≤ 0 trên K (y' = 0 chỉ tại hữu hạn điểm). Tập xác định D = ℝ và y' = 3x² - 6x - 9 = 3(x + 1)(x - 3).\nBước 2: y' < 0 ⇔ (x + 1)(x - 3) < 0 ⇔ -1 < x < 3 (tam thức bậc hai có a > 0 thì âm trong khoảng giữa hai nghiệm).\nBước 3: Vậy hàm số nghịch biến trên (-1; 3). Lỗi thường gặp: (-∞; -1) và (3; +∞) là các khoảng đồng biến; khoảng (-1; +∞) chứa cả (3; +∞) nơi hàm đồng biến nên không thể nghịch biến.\nMẹo: bậc ba có hệ số a > 0 thì có dạng tăng - giảm - tăng."
  },
  {
    "id": "M12_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hàm số & Đạo hàm",
    "category": "exam",
    "difficulty": "easy",
    "question": "Số điểm cực trị của hàm số y = -x⁴ + 4x² - 1 là:",
    "options": [
      "0",
      "3",
      "2",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Hàm trùng phương có ab = (-1)(4) = -4 < 0.",
    "explanation": "Bước 1: Kiến thức nền: hàm trùng phương y = ax⁴ + bx² + c có 3 cực trị khi ab < 0 và chỉ có 1 cực trị khi ab ≥ 0.\nBước 2: Ở đây a = -1, b = 4 nên ab = -4 < 0. Kiểm tra: y' = -4x³ + 8x = -4x(x² - 2) = 0 ⇔ x = 0 hoặc x = ±√2, ba nghiệm đơn nên y' đổi dấu ở cả ba điểm.\nBước 3: Vậy hàm số có 3 điểm cực trị.\nLỗi thường gặp: chọn 1 cực trị là nhầm điều kiện ab > 0; còn 0 hay 2 cực trị không thể xảy ra với hàm trùng phương (chỉ có 1 hoặc 3).\nKiểm tra bằng đồ thị: -x⁴ + 4x² - 1 có hệ số a < 0, dạng chữ M: hai cực đại tại x = ±√2 với y = 3 và một cực tiểu tại x = 0 với y = -1."
  },
  {
    "id": "M12_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hàm số & Đạo hàm",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đồ thị hàm số y = (3x - 2)/(x + 2) có đường tiệm cận ngang là:",
    "options": [
      "x = -2",
      "y = -2",
      "y = 3",
      "y = -1"
    ],
    "correctIndex": 2,
    "hint": "lim(x→±∞) (3x - 2)/(x + 2) = 3.",
    "explanation": "Bước 1: Kiến thức nền: với hàm y = (ax + b)/(cx + d) (c ≠ 0) tiệm cận ngang là y = a/c và tiệm cận đứng là x = -d/c.\nBước 2: lim(x→±∞) (3x - 2)/(x + 2) = lim (3 - 2/x)/(1 + 2/x) = 3/1 = 3. Vậy tiệm cận ngang là y = 3.\nBước 3: Lỗi thường gặp: x = -2 là tiệm cận đứng (không phải ngang); y = -2 là lấy nhầm hệ số tự do ở tử số; y = -1 là lấy b/d = -2/2.\nMẹo: tiệm cận ngang chỉ phụ thuộc hệ số của x ở tử và mẫu.\nKiểm tra: y = (3x - 2)/(x + 2) = 3 - 8/(x + 2); khi x → ±∞ thì 8/(x + 2) → 0 nên y → 3 nhưng không bao giờ bằng 3."
  },
  {
    "id": "M12_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hàm số & Đạo hàm",
    "category": "exam",
    "difficulty": "medium",
    "question": "Giá trị nhỏ nhất của hàm số y = x³ - 3x² + 4 trên đoạn [1; 3] bằng:",
    "options": [
      "1",
      "0",
      "2",
      "4"
    ],
    "correctIndex": 1,
    "hint": "Tính y tại các điểm dừng trong [1; 3] và tại hai đầu mút x = 1, x = 3.",
    "explanation": "Bước 1: Kiến thức nền: GTLN, GTNN của hàm liên tục trên đoạn [a; b] đạt tại các điểm tới hạn thuộc đoạn hoặc tại hai đầu mút.\nBước 2: y' = 3x² - 6x = 0 ⇔ x = 0 (loại vì không thuộc [1; 3]) hoặc x = 2 (nhận). Tính y(1) = 1 - 3 + 4 = 2; y(2) = 8 - 12 + 4 = 0; y(3) = 27 - 27 + 4 = 4.\nBước 3: So sánh: giá trị nhỏ nhất là 0 (tại x = 2).\nLỗi thường gặp: kết quả 2 và 4 là giá trị tại hai đầu mút (quên tính tại điểm tới hạn x = 2); x = 0 nằm ngoài đoạn nên phải loại."
  },
  {
    "id": "M12_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hàm số & Đạo hàm",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tiệm cận xiên của đồ thị hàm số y = (x² + x - 1)/(x - 2) có phương trình là:",
    "options": [
      "y = x + 1",
      "y = x - 1",
      "y = x + 3",
      "y = x - 3"
    ],
    "correctIndex": 2,
    "hint": "Chia (x² + x - 1) cho (x - 2).",
    "explanation": "Bước 1: Kiến thức nền: nếu bậc tử lớn hơn bậc mẫu một bậc, chia đa thức được y = ax + b + r/(x - x₀) thì y = ax + b là tiệm cận xiên.\nBước 2: (x - 2)(x + 3) = x² + x - 6 nên x² + x - 1 = (x - 2)(x + 3) + 5, suy ra y = x + 3 + 5/(x - 2). Khi x → ±∞ thì 5/(x - 2) → 0.\nBước 3: Vậy tiệm cận xiên là y = x + 3. Kiểm tra: a = lim y/x = 1 và b = lim (y - x) = lim (3x - 1)/(x - 2) = 3.\nLỗi thường gặp: y = x - 1, y = x + 1, y = x - 3 do tính sai hằng số khi chia hoặc sai dấu."
  },
  {
    "id": "M12_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hàm số & Đạo hàm",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho hàm số y = f(x) có f'(x) = (x - 1)(x + 2)²(x - 3)³. Số điểm cực trị của hàm số f(x) là:",
    "options": [
      "1",
      "2",
      "3",
      "6"
    ],
    "correctIndex": 1,
    "hint": "Số điểm cực trị bằng số nghiệm bội lẻ của f'(x) = 0.",
    "explanation": "Bước 1: Kiến thức nền: x₀ là điểm cực trị khi f'(x) đổi dấu qua x₀, tức x₀ là nghiệm bội lẻ của f'(x) = 0; nghiệm bội chẵn không làm đổi dấu.\nBước 2: Xét f'(x) = 0: x = 1 (bội 1, lẻ), x = -2 (bội 2, chẵn, không đổi dấu), x = 3 (bội 3, lẻ). Vậy f'(x) chỉ đổi dấu qua x = 1 và x = 3.\nBước 3: Hàm số có 2 điểm cực trị.\nLỗi thường gặp: kết quả 3 là đếm cả x = -2 (bội chẵn); kết quả 6 là cộng các số bội 1 + 2 + 3; kết quả 1 là bỏ sót một nghiệm bội lẻ.\nKiểm tra: dấu của f'(x) trùng dấu của (x - 1)(x - 3) (trừ tại x = -2) vì (x + 2)² ≥ 0 và (x - 3)³ cùng dấu x - 3; vậy f' đổi dấu đúng hai lần."
  },
  {
    "id": "M12_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hàm số & Đạo hàm",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đồ thị hàm số y = x³ - 3x + 2 cắt trục hoành tại bao nhiêu điểm phân biệt?",
    "options": [
      "1",
      "2",
      "3",
      "0"
    ],
    "correctIndex": 1,
    "hint": "Phân tích x³ - 3x + 2 = (x - 1)²(x + 2).",
    "explanation": "Bước 1: Kiến thức nền: số giao điểm của đồ thị với trục hoành bằng số nghiệm thực phân biệt của y = 0.\nBước 2: x = 1 là nghiệm nên x³ - 3x + 2 = (x - 1)(x² + x - 2) = (x - 1)²(x + 2) = 0 ⇔ x = 1 (nghiệm kép) hoặc x = -2.\nBước 3: Có 2 nghiệm phân biệt nên có 2 giao điểm.\nLỗi thường gặp: kết quả 3 là đếm nghiệm kép x = 1 hai lần; kết quả 1 hoặc 0 là sai khi phân tích. Kiểm tra: y(-1) = 4 là cực đại, y(1) = 0 là cực tiểu nên đồ thị tiếp xúc trục Ox tại x = 1."
  },
  {
    "id": "M12_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hàm số & Đạo hàm",
    "category": "exam",
    "difficulty": "hard",
    "question": "Có bao nhiêu giá trị nguyên dương của m để hàm số y = (x + m)/(x + 2) đồng biến trên từng khoảng xác định?",
    "options": [
      "1",
      "0",
      "Vô số",
      "2"
    ],
    "correctIndex": 0,
    "hint": "y' = (2 - m)/(x + 2)² > 0 ⇔ m < 2.",
    "explanation": "Bước 1: Kiến thức nền: hàm y = (ax + b)/(cx + d) có y' = (ad - bc)/(cx + d)²; đồng biến trên từng khoảng xác định khi ad - bc > 0.\nBước 2: Với y = (x + m)/(x + 2): y' = (1·2 - m·1)/(x + 2)² = (2 - m)/(x + 2)². Điều kiện 2 - m > 0 ⇔ m < 2.\nBước 3: m nguyên dương nên chỉ có m = 1. Vậy có 1 giá trị.\nLỗi thường gặp: chọn m = 2 là sai vì khi đó y = 1 là hàm hằng (ad - bc = 0); chọn 'vô số' là quên điều kiện m nguyên dương; chọn 0 là loại nhầm m = 1.\nKiểm tra: m = 1 cho y = (x + 1)/(x + 2) có y' = 1/(x + 2)² > 0 với mọi x ≠ -2, đồng biến trên từng khoảng; m ≤ 0 cũng thỏa nhưng không nguyên dương."
  },
  {
    "id": "M12_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hàm số & Đạo hàm",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tìm giá trị lớn nhất của hàm số y = x + 9/x trên đoạn [1; 4].",
    "options": [
      "8",
      "10",
      "6",
      "25/4"
    ],
    "correctIndex": 1,
    "hint": "y' = 1 - 9/x² = 0 ⇔ x = 3 ∈ [1; 4].",
    "explanation": "Bước 1: Kiến thức nền: tìm GTLN trên đoạn bằng cách so sánh giá trị tại điểm tới hạn thuộc đoạn và tại hai đầu mút.\nBước 2: y' = 1 - 9/x² = 0 ⇔ x = 3 (nhận), x = -3 (loại). Tính y(1) = 1 + 9 = 10; y(3) = 3 + 3 = 6; y(4) = 4 + 9/4 = 25/4 = 6,25.\nBước 3: Giá trị lớn nhất là 10 tại x = 1.\nLỗi thường gặp: kết quả 6 là giá trị tại điểm cực tiểu x = 3 (đó là GTNN); kết quả 25/4 chỉ là giá trị tại đầu mút x = 4. Theo AM-GM, x + 9/x ≥ 6 nên điểm x = 3 cho cực tiểu, GTLN phải ở đầu mút."
  },
  {
    "id": "M12_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hàm số & Đạo hàm",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tìm m để hàm số y = (1/3)x³ - mx² + (m² - 4)x + 3 đạt cực đại tại x = 3.",
    "options": [
      "m = -1",
      "m = 1",
      "m = 5",
      "m = 1 hoặc m = 5"
    ],
    "correctIndex": 2,
    "hint": "Điều kiện cần y'(3) = 0, điều kiện đủ y''(3) < 0.",
    "explanation": "Bước 1: Kiến thức nền: hàm đạt cực đại tại x₀ khi y'(x₀) = 0 (điều kiện cần) và y''(x₀) < 0 (điều kiện đủ).\nBước 2: y' = x² - 2mx + m² - 4 nên y'(3) = 9 - 6m + m² - 4 = m² - 6m + 5 = 0 ⇔ m = 1 hoặc m = 5.\nBước 3: y'' = 2x - 2m nên y''(3) = 6 - 2m. Với m = 1: y''(3) = 4 > 0 (cực tiểu, loại); với m = 5: y''(3) = -4 < 0 (cực đại, nhận). Vậy m = 5.\nLỗi thường gặp: chọn 'm = 1 hoặc m = 5' là chỉ dùng điều kiện cần mà quên kiểm tra điều kiện đủ.\nKiểm tra: với m = 5, y' = x² - 10x + 21 = (x - 3)(x - 7) đổi dấu từ dương sang âm qua x = 3 nên x = 3 là điểm cực đại, khớp."
  },
  {
    "id": "M12_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hình học không gian Oxyz",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong không gian Oxyz, cho hai điểm A(1; -2; 3) và B(3; 0; -1). Độ dài đoạn thẳng AB bằng:",
    "options": [
      "4",
      "24",
      "2√6",
      "√6"
    ],
    "correctIndex": 2,
    "hint": "AB = √[(x_B - x_A)² + (y_B - y_A)² + (z_B - z_A)²].",
    "explanation": "Bước 1: Kiến thức nền: AB = (x_B - x_A; y_B - y_A; z_B - z_A) và |AB| = √(Δx² + Δy² + Δz²).\nBước 2: AB = (3 - 1; 0 - (-2); -1 - 3) = (2; 2; -4), nên |AB| = √(4 + 4 + 16) = √24 = 2√6.\nBước 3: Lỗi thường gặp: kết quả 24 là quên lấy căn; kết quả √6 là chia đôi vectơ (dùng (1; 1; -2)); kết quả 4 là lấy |z| hoặc cộng trị tuyệt đối các tọa độ sai.\nMẹo: nhớ tính hiệu tọa độ theo đúng thứ tự điểm cuối trừ điểm đầu, dấu âm đã bị bình phương nên không ảnh hưởng độ dài."
  },
  {
    "id": "M12_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hình học không gian Oxyz",
    "category": "exam",
    "difficulty": "easy",
    "question": "Phương trình mặt phẳng đi qua M(2; -1; 3) và song song với (Oxz) là:",
    "options": [
      "y + 1 = 0",
      "x - 2 = 0",
      "z - 3 = 0",
      "y - 1 = 0"
    ],
    "correctIndex": 0,
    "hint": "Mặt phẳng song song với (Oxz) có dạng y = b.",
    "explanation": "Bước 1: Kiến thức nền: (Oxz) có phương trình y = 0 nên mặt phẳng song song với nó có dạng y + D = 0 (vectơ pháp tuyến là (0; 1; 0)).\nBước 2: Mặt phẳng đi qua M(2; -1; 3) nên thay y = -1: -1 + D = 0 ⇔ D = 1. Phương trình là y + 1 = 0, tức y = -1.\nBước 3: Lỗi thường gặp: y - 1 = 0 là sai dấu (mặt phẳng y = 1 không đi qua M); z - 3 = 0 song song với (Oxy); x - 2 = 0 song song với (Oyz).\nMẹo: mặt phẳng song song với (Oxz) giữ nguyên tung độ y của điểm đã cho."
  },
  {
    "id": "M12_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hình học không gian Oxyz",
    "category": "exam",
    "difficulty": "easy",
    "question": "Mặt cầu tâm I(-1; 2; 1) và bán kính R = 3 có phương trình là:",
    "options": [
      "(x - 1)² + (y - 2)² + (z - 1)² = 9",
      "(x + 1)² + (y - 2)² + (z - 1)² = 3",
      "(x + 1)² + (y - 2)² + (z - 1)² = 9",
      "(x - 1)² + (y + 2)² + (z + 1)² = 9"
    ],
    "correctIndex": 2,
    "hint": "Thay a = -1, b = 2, c = 1, R = 3 vào phương trình chuẩn.",
    "explanation": "Bước 1: Kiến thức nền: mặt cầu tâm I(a; b; c) bán kính R có phương trình (x - a)² + (y - b)² + (z - c)² = R².\nBước 2: Thay a = -1, b = 2, c = 1, R = 3: (x + 1)² + (y - 2)² + (z - 1)² = 9.\nBước 3: Lỗi thường gặp: đổi dấu toàn bộ tâm sẽ cho tâm (1; -2; -1); chỉ sai dấu hoành độ sẽ cho tâm (1; 2; 1); vế phải bằng 3 là quên bình phương bán kính.\nMẹo: trong dạng chuẩn, dấu trong ngoặc ngược với dấu tọa độ tâm, còn vế phải là R² chứ không phải R.\nKiểm tra: phương trình tìm được khai triển thành x² + y² + z² + 2x - 4y - 2z - 3 = 0, tâm (-1; 2; 1) và R² = 1 + 4 + 1 + 3 = 9, đúng với đề."
  },
  {
    "id": "M12_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hình học không gian Oxyz",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong không gian Oxyz, đường thẳng Δ đi qua A(1; 2; -1) và vuông góc với mặt phẳng (P): 2x - y + 3z - 1 = 0 có vectơ chỉ phương là:",
    "options": [
      "u = (2; 1; 3)",
      "u = (1; 2; -1)",
      "u = (2; -1; 3)",
      "u = (-2; 1; 3)"
    ],
    "correctIndex": 2,
    "hint": "Đường thẳng vuông góc với mặt phẳng nhận vectơ pháp tuyến của mặt phẳng làm vectơ chỉ phương.",
    "explanation": "Bước 1: Kiến thức nền: đường thẳng vuông góc với mặt phẳng thì vectơ chỉ phương của nó cùng phương với vectơ pháp tuyến của mặt phẳng.\nBước 2: Mặt phẳng (P): 2x - y + 3z - 1 = 0 có vectơ pháp tuyến n = (2; -1; 3), nên một vectơ chỉ phương của Δ là u = (2; -1; 3).\nBước 3: Lỗi thường gặp: u = (1; 2; -1) là tọa độ điểm A (nhầm điểm với vectơ); các vectơ (-2; 1; 3) và (2; 1; 3) đổi dấu một số thành phần nên không cùng phương với n.\nMẹo: tọa độ điểm A chỉ dùng để viết phương trình đường thẳng, không liên quan đến vectơ chỉ phương."
  },
  {
    "id": "M12_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hình học không gian Oxyz",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khoảng cách từ điểm M(2; -1; 2) đến mặt phẳng (P): 2x - y + 2z - 3 = 0 bằng:",
    "options": [
      "2",
      "6",
      "4/3",
      "3"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức khoảng cách từ điểm đến mặt phẳng.",
    "explanation": "Bước 1: Kiến thức nền: d(M, (P)) = |Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²) với (P): Ax + By + Cz + D = 0.\nBước 2: Tử số: |2·2 - (-1) + 2·2 - 3| = |4 + 1 + 4 - 3| = 6. Mẫu số: √(2² + (-1)² + 2²) = √9 = 3. Vậy d = 6/3 = 2.\nBước 3: Lỗi thường gặp: kết quả 6 là quên chia cho mẫu số √(A² + B² + C²); kết quả 3 là lấy nhầm mẫu số; kết quả 4/3 do sai dấu khi thay tọa độ (ví dụ tính 4 - 1 + 4 - 3 = 4).\nMẹo: chú ý dấu của y₀ = -1 khi thay vào hạng tử -y.\nKiểm tra: vectơ pháp tuyến (2; -1; 2) có độ dài 3 và trùng với tọa độ của M, nên 2x - y + 2z tại M bằng 9; hơn hằng số 3 là 6 và khoảng cách bằng 6/3 = 2."
  },
  {
    "id": "M12_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hình học không gian Oxyz",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho đường thẳng d: (x - 1)/2 = (y + 2)/(-1) = (z - 3)/2 và mặt phẳng (P): 2x + y - z + 5 = 0. Đường thẳng d và mặt phẳng (P) có vị trí tương đối là:",
    "options": [
      "Cắt nhau",
      "Song song",
      "Vuông góc",
      "d nằm trong (P)"
    ],
    "correctIndex": 0,
    "hint": "Tính tích vô hướng u_d · n_P.",
    "explanation": "Bước 1: Kiến thức nền: đường thẳng d (vectơ chỉ phương u) và mặt phẳng (P) (vectơ pháp tuyến n): nếu u·n ≠ 0 thì cắt nhau; nếu u·n = 0 thì song song hoặc d nằm trong (P); nếu u cùng phương n thì d vuông góc với (P).\nBước 2: u_d = (2; -1; 2) và n_P = (2; 1; -1), u_d·n_P = 4 - 1 - 2 = 1 ≠ 0. Hai vectơ cũng không cùng phương (2/2 ≠ -1/1).\nBước 3: Vậy d cắt (P) nhưng không vuông góc.\nLỗi thường gặp: chọn 'song song' hoặc 'd nằm trong (P)' là nhầm với trường hợp u·n = 0; chọn 'vuông góc' cần u và n cùng phương."
  },
  {
    "id": "M12_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hình học không gian Oxyz",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sin của góc giữa đường thẳng d có vectơ chỉ phương u = (1; 0; 1) và mặt phẳng (P): x + y + z - 2 = 0 bằng:",
    "options": [
      "√3 / 3",
      "√6 / 3",
      "2/3",
      "√2 / 2"
    ],
    "correctIndex": 1,
    "hint": "sin(d, (P)) = |u · n_P| / (|u| · |n_P|).",
    "explanation": "Bước 1: Kiến thức nền: sin của góc φ giữa đường thẳng (vectơ chỉ phương u) và mặt phẳng (vectơ pháp tuyến n) là sin φ = |u·n| / (|u|·|n|).\nBước 2: u = (1; 0; 1), n = (1; 1; 1): |u·n| = 2, |u| = √2, |n| = √3. Vậy sin φ = 2/(√2·√3) = 2/√6 = √6/3.\nBước 3: Lỗi thường gặp: kết quả √3/3 chính là cos φ (nhầm sin với cos, vì cos² = 1 - 6/9 = 1/3); kết quả 2/3 là coi |u|·|n| = 3 (quên căn từng thừa số); kết quả √2/2 do tính sai độ dài.\nMẹo: góc giữa đường và mặt dùng sin với tích vô hướng u·n, còn góc giữa hai đường dùng cos."
  },
  {
    "id": "M12_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hình học không gian Oxyz",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong không gian Oxyz, cho điểm A(1; 2; 3). Hình chiếu vuông góc của A lên đường thẳng d: x/1 = y/1 = z/1 có tọa độ là:",
    "options": [
      "(1; 1; 1)",
      "(2; 2; 2)",
      "(3; 3; 3)",
      "(0; 0; 0)"
    ],
    "correctIndex": 1,
    "hint": "Gọi H(t; t; t) ∈ d, giải AH · u_d = 0.",
    "explanation": "Bước 1: Kiến thức nền: hình chiếu H của A lên d thuộc d và AH vuông góc với vectơ chỉ phương của d. Tham số hóa H(t; t; t), u_d = (1; 1; 1).\nBước 2: AH = (t - 1; t - 2; t - 3). Từ AH·u_d = 0: (t - 1) + (t - 2) + (t - 3) = 0 ⇔ 3t - 6 = 0 ⇔ t = 2.\nBước 3: Vậy H(2; 2; 2).\nLỗi thường gặp: (0; 0; 0) là gốc tọa độ (chỉ đúng nếu A vuông góc với d tại O); (1; 1; 1) và (3; 3; 3) là các điểm của d nhưng AH·u_d ≠ 0 (lần lượt bằng 3 và -3).\nKiểm tra: t = 2 là trung bình cộng của 1, 2, 3."
  },
  {
    "id": "M12_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hình học không gian Oxyz",
    "category": "exam",
    "difficulty": "hard",
    "question": "Mặt cầu (S): x² + y² + z² - 4x + 2y - 2z - 3 = 0 cắt mặt phẳng (Oxy) theo đường tròn có bán kính bằng:",
    "options": [
      "3",
      "√10",
      "√5",
      "2√2"
    ],
    "correctIndex": 3,
    "hint": "Tìm tâm I, bán kính R và khoảng cách d = d(I, (Oxy)) = |z_I|, rồi tính r = √(R² - d²).",
    "explanation": "Bước 1: Kiến thức nền: mặt cầu x² + y² + z² - 2ax - 2by - 2cz + d = 0 có tâm I(a; b; c) và R = √(a² + b² + c² - d). Mặt phẳng cắt mặt cầu theo đường tròn bán kính r = √(R² - h²), với h là khoảng cách từ tâm đến mặt phẳng.\nBước 2: Ở đây a = 2, b = -1, c = 1, d = -3 nên I(2; -1; 1) và R = √(4 + 1 + 1 + 3) = 3. Khoảng cách từ I đến (Oxy): z = 0 là h = |1| = 1.\nBước 3: r = √(9 - 1) = √8 = 2√2.\nLỗi thường gặp: kết quả 3 là quên trừ h² (lấy r = R); kết quả √10 là cộng R² + h² thay vì trừ."
  },
  {
    "id": "M12_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Hình học không gian Oxyz",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thể tích tứ diện ABCD với A(1; 0; 0), B(0; 1; 0), C(0; 0; 1), D(1; 1; 1) bằng:",
    "options": [
      "1/3",
      "1/2",
      "1/6",
      "1"
    ],
    "correctIndex": 0,
    "hint": "V = 1/6 |[AB, AC]·AD|.",
    "explanation": "Bước 1: Kiến thức nền: thể tích tứ diện V = (1/6)·|[AB, AC]·AD| (tích hỗn tạp của ba vectơ cạnh xuất phát từ A).\nBước 2: AB = (-1; 1; 0), AC = (-1; 0; 1), AD = (0; 1; 1). [AB, AC] = (1·1 - 0·0; 0·(-1) - (-1)·1; (-1)·0 - 1·(-1)) = (1; 1; 1). Khi đó [AB, AC]·AD = 0 + 1 + 1 = 2.\nBước 3: V = 2/6 = 1/3.\nLỗi thường gặp: kết quả 1/6 là thể tích tứ diện OABC (ba đỉnh A, B, C cùng với gốc O), không phải ABCD; kết quả 1/2 là chia cho 4 thay vì 6; kết quả 1 là quên hệ số 1/6 hoặc lấy sai tích hỗn tạp."
  },
  {
    "id": "M12_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Tích phân & Xác suất Bayes",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tính tích phân I = ∫[0→1] (3x² + 2x + 1) dx.",
    "options": [
      "2",
      "3",
      "6",
      "4"
    ],
    "correctIndex": 1,
    "hint": "Nguyên hàm là x³ + x² + x.",
    "explanation": "Bước 1: Kiến thức nền: nguyên hàm của đa thức tính từng hạng tử: ∫3x² dx = x³, ∫2x dx = x², ∫1 dx = x. Vậy F(x) = x³ + x² + x.\nBước 2: Áp dụng Newton-Leibniz: I = [x³ + x² + x] từ 0 đến 1 = (1 + 1 + 1) - 0 = 3.\nBước 3: Lỗi thường gặp: kết quả 6 là f(1) = 3 + 2 + 1 (lấy giá trị hàm số thay vì nguyên hàm); các kết quả 2 và 4 là bỏ sót hoặc tính sai một hạng tử của nguyên hàm.\nMẹo: kiểm tra bằng cách đạo hàm F(x): (x³ + x² + x)' = 3x² + 2x + 1.\nKiểm tra ước lượng: f(x) = 3x² + 2x + 1 tăng từ 1 đến 6 trên [0; 1] (độ dài 1) nên tích phân nằm giữa 1 và 6; giá trị 3 hợp lý."
  },
  {
    "id": "M12_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Tích phân & Xác suất Bayes",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cho P(A) = 0.5, P(B) = 0.4 và P(A|B) = 0.6. Giá trị P(AB) bằng:",
    "options": [
      "0.3",
      "0.9",
      "0.2",
      "0.24"
    ],
    "correctIndex": 3,
    "hint": "P(AB) = P(B) · P(A|B).",
    "explanation": "Bước 1: Kiến thức nền: từ P(A|B) = P(AB)/P(B) suy ra P(AB) = P(B)·P(A|B).\nBước 2: P(AB) = 0.4 × 0.6 = 0.24.\nBước 3: Lỗi thường gặp: kết quả 0.2 là P(A)·P(B) = 0.5·0.4 (coi A, B độc lập); kết quả 0.3 là P(A)·P(A|B) = 0.5·0.6 (nhân nhầm xác suất); kết quả 0.9 là cộng 0.4 + 0.5.\nMẹo: dữ kiện P(A) = 0.5 ở đây là thông tin thừa; với điều kiện B thì chỉ cần P(B) và P(A|B).\nKiểm tra ngược: 0.24 ≤ min(P(A), P(B)) = 0.4 nên hợp lý. Nếu A, B độc lập thì P(AB) = 0.2; vì P(A|B) = 0.6 > P(A) = 0.5 nên P(AB) = 0.24 > 0.2, tức A và B không độc lập."
  },
  {
    "id": "M12_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Tích phân & Xác suất Bayes",
    "category": "exam",
    "difficulty": "medium",
    "question": "Diện tích hình phẳng giới hạn bởi y = x² - 4x + 3 và trục hoành bằng:",
    "options": [
      "2",
      "4/3",
      "2/3",
      "8/3"
    ],
    "correctIndex": 1,
    "hint": "x² - 4x + 3 = 0 có nghiệm x = 1 và x = 3.",
    "explanation": "Bước 1: Kiến thức nền: diện tích giữa parabol và trục Ox là S = ∫|f(x)|dx giữa hai nghiệm liên tiếp. x² - 4x + 3 = 0 ⇔ x = 1 hoặc x = 3.\nBước 2: Trên [1; 3] có x² - 4x + 3 ≤ 0 nên S = ∫[1→3] (-x² + 4x - 3)dx = [-x³/3 + 2x² - 3x] từ 1 đến 3 = 0 - (-4/3) = 4/3.\nBước 3: Kiểm tra bằng công thức nhanh: S = |a|(x₂ - x₁)³/6 = 8/6 = 4/3.\nLỗi thường gặp: kết quả 2/3 là chỉ một nửa; kết quả 8/3 là nhân đôi; kết quả 2 là lấy (x₂ - x₁) hoặc tính sai nguyên hàm."
  },
  {
    "id": "M12_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Tích phân & Xác suất Bayes",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một lô hàng có 70% sản phẩm loại I (tỉ lệ lỗi 1%) và 30% sản phẩm loại II (tỉ lệ lỗi 4%). Lấy ngẫu nhiên 1 sản phẩm, xác suất sản phẩm đó bị lỗi là:",
    "options": [
      "0.012",
      "0.050",
      "0.019",
      "0.025"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức xác suất toàn phần.",
    "explanation": "Bước 1: Kiến thức nền: gọi A₁, A₂ là biến cố sản phẩm thuộc loại I, loại II (P(A₁) = 0.7, P(A₂) = 0.3) và B là biến cố bị lỗi. Công thức xác suất toàn phần: P(B) = P(A₁)·P(B|A₁) + P(A₂)·P(B|A₂).\nBước 2: P(B) = 0.7·0.01 + 0.3·0.04 = 0.007 + 0.012 = 0.019.\nBước 3: Lỗi thường gặp: kết quả 0.050 là cộng thẳng 1% + 4%; kết quả 0.025 là trung bình cộng đơn giản (1% + 4%)/2, bỏ qua trọng số 70%/30%; kết quả 0.012 chỉ tính nhánh loại II.\nMẹo: kết quả phải nằm giữa 1% và 4% và gần 1% hơn vì loại I chiếm đa số."
  },
  {
    "id": "M12_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Tích phân & Xác suất Bayes",
    "category": "exam",
    "difficulty": "medium",
    "question": "Với bài toán lô hàng trên, nếu sản phẩm lấy ra bị lỗi thì xác suất nó là sản phẩm loại II bằng:",
    "options": [
      "3/10",
      "4/5",
      "12/19",
      "7/19"
    ],
    "correctIndex": 2,
    "hint": "P(Loại II | Lỗi) = (0.3 × 0.04) / 0.019.",
    "explanation": "Bước 1: Kiến thức nền: biết sản phẩm lỗi rồi hỏi nó thuộc loại nào nên dùng công thức Bayes: P(A₂|B) = P(A₂)·P(B|A₂)/P(B).\nBước 2: Tử số: 0.3·0.04 = 0.012; mẫu số: P(B) = 0.019 (câu trước). Vậy P(A₂|B) = 0.012/0.019 = 12/19.\nBước 3: Lỗi thường gặp: kết quả 3/10 là xác suất tiên nghiệm 30% (chưa dùng thông tin bị lỗi); kết quả 7/19 là xác suất sản phẩm lỗi thuộc loại I (0.007/0.019); kết quả 4/5 là nhầm thành tỉ lệ khác.\nNhận xét: loại II chỉ chiếm 30% nhưng gây ra khoảng 63% số sản phẩm lỗi vì tỉ lệ lỗi cao gấp 4 lần."
  },
  {
    "id": "M12_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Tích phân & Xác suất Bayes",
    "category": "exam",
    "difficulty": "medium",
    "question": "Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi y = √(x + 1), y = 0, x = 0, x = 3 quanh trục Ox là:",
    "options": [
      "15π/2",
      "9π/2",
      "7π",
      "15/2"
    ],
    "correctIndex": 0,
    "hint": "V = π ∫[0→3] (x + 1)dx.",
    "explanation": "Bước 1: Kiến thức nền: V = π∫[a→b] f²(x) dx, với f(x) = √(x + 1) thì f²(x) = x + 1 (căn biến mất).\nBước 2: V = π∫[0→3] (x + 1)dx = π·[x²/2 + x] từ 0 đến 3 = π(9/2 + 3) = 15π/2.\nBước 3: Lỗi thường gặp: kết quả 15/2 thiếu thừa số π; kết quả 9π/2 là quên hạng tử +x (chỉ lấy x²/2); kết quả 7π là tính sai nguyên hàm hoặc cận.\nMẹo: khối tròn xoay luôn có π trong công thức thể tích.\nKiểm tra: ∫[0→3] (x + 1)dx = 15/2 là diện tích hình thang dưới y = x + 1 (đáy 1 và 4, cao 3: (1 + 4)/2·3 = 7,5); nhân với π được 15π/2 ≈ 23,56."
  },
  {
    "id": "M12_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Tích phân & Xác suất Bayes",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tính tích phân I = ∫[0→1] (x + 1)e^x dx.",
    "options": [
      "e + 1",
      "e - 1",
      "2e - 1",
      "e"
    ],
    "correctIndex": 3,
    "hint": "Đặt u = x + 1, dv = e^x dx.",
    "explanation": "Bước 1: Kiến thức nền: tích phân từng phần ∫u dv = uv - ∫v du. Chọn u = x + 1 (đạo hàm đơn giản) và dv = e^x dx.\nBước 2: du = dx, v = e^x. I = [(x + 1)e^x] từ 0 đến 1 - ∫[0→1] e^x dx = (2e - 1) - (e - 1) = e.\nBước 3: Kiểm tra: (x·e^x)' = e^x + x·e^x = (x + 1)e^x nên nguyên hàm là x·e^x, và I = [x·e^x] từ 0 đến 1 = e.\nLỗi thường gặp: kết quả 2e - 1 là quên trừ phần ∫e^x dx; kết quả e - 1 là chỉ tính ∫e^x dx; kết quả e + 1 là cộng thay vì trừ.\nLưu ý: nguyên hàm trực tiếp x·e^x cho kết quả nhanh hơn; giá trị e ≈ 2,72 hợp lý vì (x + 1)e^x tăng từ 1 đến 2e ≈ 5,4 trên đoạn dài 1."
  },
  {
    "id": "M12_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Tích phân & Xác suất Bayes",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho ∫[0→4] f(x)dx = 12. Giá trị của ∫[0→2] f(2x)dx bằng:",
    "options": [
      "6",
      "3",
      "12",
      "24"
    ],
    "correctIndex": 0,
    "hint": "Đặt t = 2x ⇒ dx = dt/2.",
    "explanation": "Bước 1: Kiến thức nền: đổi biến t = ax thì dx = dt/a và cận đổi tương ứng: ∫[α→β] f(ax)dx = (1/a)·∫[aα→aβ] f(t)dt.\nBước 2: Đặt t = 2x ⇒ dx = dt/2; x = 0 ⇒ t = 0, x = 2 ⇒ t = 4. Khi đó ∫[0→2] f(2x)dx = (1/2)·∫[0→4] f(t)dt = 12/2 = 6.\nBước 3: Lỗi thường gặp: kết quả 12 là quên hệ số 1/2; kết quả 24 là nhân đôi thay vì chia đôi; kết quả 3 là dùng hệ số 1/4 (chia hai lần).\nMẹo: khi biến bị nén hệ số a thì kết quả bị chia cho a, và cận mới là a lần cận cũ."
  },
  {
    "id": "M12_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Tích phân & Xác suất Bayes",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một người có 2 hộp: hộp 1 có 4 bi đỏ, 6 bi xanh; hộp 2 có 5 bi đỏ, 5 bi xanh. Tung một con xúc xắc, nếu ra mặt 6 chấm thì rút 1 bi từ hộp 1, ngược lại rút 1 bi từ hộp 2. Xác suất rút được bi đỏ là:",
    "options": [
      "1/2",
      "5/12",
      "29/60",
      "9/20"
    ],
    "correctIndex": 2,
    "hint": "P(Hộp 1) = 1/6, P(Hộp 2) = 5/6.",
    "explanation": "Bước 1: Kiến thức nền: gọi A là biến cố 'ra mặt 6 chấm' với P(A) = 1/6 và P(A') = 5/6. Công thức xác suất toàn phần: P(Đỏ) = P(A)·P(Đỏ|A) + P(A')·P(Đỏ|A').\nBước 2: P(Đỏ|A) = 4/10 và P(Đỏ|A') = 5/10, nên P(Đỏ) = (1/6)(4/10) + (5/6)(5/10) = 4/60 + 25/60 = 29/60.\nBước 3: Lỗi thường gặp: kết quả 9/20 là trung bình cộng đơn giản (4/10 + 5/10)/2, bỏ qua trọng số 1/6 và 5/6; kết quả 5/12 là đổi nhầm trọng số (5/6·4/10 + 1/6·5/10 = 25/60); kết quả 1/2 chỉ là P(Đỏ|hộp 2).\nMẹo: hộp 2 được chọn nhiều hơn nên kết quả gần 1/2 hơn gần 2/5."
  },
  {
    "id": "M12_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề Tốt nghiệp THPT: Tích phân & Xác suất Bayes",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tính tích phân I = ∫[0→π/2] cos(x) · e^(sin x) dx.",
    "options": [
      "e",
      "e - 1",
      "1",
      "e + 1"
    ],
    "correctIndex": 1,
    "hint": "Đặt u = sin(x) ⇒ du = cos(x)dx.",
    "explanation": "Bước 1: Kiến thức nền: biểu thức cos x·e^(sin x) có dạng u'·e^u với u = sin x, nên đặt u = sin x ⇒ du = cos x dx.\nBước 2: Đổi cận: x = 0 ⇒ u = 0; x = π/2 ⇒ u = 1. I = ∫[0→1] e^u du = [e^u] từ 0 đến 1 = e - e⁰ = e - 1.\nBước 3: Lỗi thường gặp: kết quả e là quên trừ e⁰ = 1; kết quả e + 1 là cộng thay vì trừ; kết quả 1 là tính ∫cos x dx = 1 (bỏ hàm mũ).\nMẹo: nguyên hàm trực tiếp là e^(sin x), vì đạo hàm của nó là cos x·e^(sin x).\nKiểm tra: nguyên hàm trực tiếp e^(sin x) có đạo hàm cos x·e^(sin x) theo quy tắc hàm hợp; thay cận: e^(sin(π/2)) - e^(sin 0) = e - 1 ≈ 1,72."
  },
  {
    "id": "M12_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Hàm số y = x⁴ - 2x² + 1 đồng biến trên khoảng nào?",
    "options": [
      "(1; +∞)",
      "(-1; 1)",
      "(-∞; 0)",
      "(-∞; -1)"
    ],
    "correctIndex": 0,
    "hint": "y' = 4x(x² - 1) > 0.",
    "explanation": "Bước 1: Kiến thức nền: hàm số đồng biến trên khoảng K khi y' ≥ 0 trên K. Tính y' = 4x³ - 4x = 4x(x - 1)(x + 1).\nBước 2: Xét dấu y': y' > 0 ⇔ -1 < x < 0 hoặc x > 1; y' < 0 ⇔ x < -1 hoặc 0 < x < 1. Vậy hàm số đồng biến trên (-1; 0) và (1; +∞).\nBước 3: Trong các khoảng đã cho chỉ có (1; +∞) nằm trọn trong khoảng đồng biến.\nLỗi thường gặp: (-∞; -1) là khoảng nghịch biến; (-1; 1) và (-∞; 0) chứa cả khoảng đồng biến lẫn nghịch biến nên không đơn điệu.\nKiểm tra: y = (x² - 1)² có hai cực tiểu tại x = ±1 (y = 0) và một cực đại tại x = 0 (y = 1), dạng chữ W nên đồng biến trên (-1; 0) và (1; +∞)."
  },
  {
    "id": "M12_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nguyên hàm của hàm số f(x) = 1/x + 2x trên (0; +∞) là:",
    "options": [
      "1/x² + x² + C",
      "ln(x) + 2x² + C",
      "-1/x² + 2 + C",
      "ln(x) + x² + C"
    ],
    "correctIndex": 3,
    "hint": "∫(1/x)dx = ln|x| + C.",
    "explanation": "Bước 1: Kiến thức nền: ∫(1/x)dx = ln|x| + C và ∫2x dx = x² + C.\nBước 2: Trên khoảng (0; +∞) có x > 0 nên ln|x| = ln x. Vậy họ nguyên hàm là ln x + x² + C.\nBước 3: Lỗi thường gặp: ln x + 2x² là quên chia cho 2 khi lấy nguyên hàm của 2x; -1/x² + 2 là lấy đạo hàm thay vì nguyên hàm; 1/x² + x² là coi nguyên hàm của 1/x là 1/x².\nMẹo: kiểm tra bằng cách đạo hàm kết quả: (ln x + x²)' = 1/x + 2x.\nLưu ý: trên (0; +∞) viết ln x thay cho ln|x| là hợp lệ; trên (-∞; 0) nguyên hàm của 1/x vẫn là ln|x|. Số hạng 2x bậc 1 nên nguyên hàm có bậc 2 (x²)."
  },
  {
    "id": "M12_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong không gian Oxyz, cho u = (1; -2; 2) và v = (2; 1; 0). Giá trị |u + v| bằng:",
    "options": [
      "4",
      "√14",
      "√10",
      "3"
    ],
    "correctIndex": 1,
    "hint": "Tính tọa độ u + v trước rồi lấy độ dài.",
    "explanation": "Bước 1: Kiến thức nền: u + v = (x₁ + x₂; y₁ + y₂; z₁ + z₂) và |a| = √(x² + y² + z²).\nBước 2: u + v = (1 + 2; -2 + 1; 2 + 0) = (3; -1; 2), nên |u + v| = √(9 + 1 + 4) = √14.\nBước 3: Lỗi thường gặp: kết quả 3 là độ dài |u| = √(1 + 4 + 4) = 3 (chỉ tính một vectơ); không được cộng độ dài vì |u + v| ≠ |u| + |v|; kết quả √10 và 4 do cộng tọa độ sai.\nMẹo: cộng tọa độ tương ứng trước rồi mới lấy độ dài.\nKiểm tra số học: |u + v| = √14 ≈ 3,74, còn |u| + |v| = 3 + √5 ≈ 5,24, khác nhau; điều này minh họa bất đẳng thức tam giác |u + v| ≤ |u| + |v|."
  },
  {
    "id": "M12_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tiệm cận đứng của đồ thị hàm số y = (x - 2)/(2x + 6) là:",
    "options": [
      "x = -3",
      "x = 3",
      "y = 1/2",
      "x = 2"
    ],
    "correctIndex": 0,
    "hint": "Giải mẫu 2x + 6 = 0.",
    "explanation": "Bước 1: Kiến thức nền: nghiệm của mẫu mà không triệt tiêu tử là tiệm cận đứng.\nBước 2: Mẫu 2x + 6 = 0 ⇔ x = -3. Tại x = -3, tử thức x - 2 = -5 ≠ 0 nên giới hạn tiến tới vô cực.\nBước 3: Vậy tiệm cận đứng là x = -3.\nLỗi thường gặp: x = 3 là sai dấu khi giải 2x + 6 = 0; y = 1/2 là tiệm cận ngang (a/c = 1/2); x = 2 là nghiệm của tử số chứ không phải của mẫu.\nKiểm tra bằng giới hạn: khi x → -3⁺ thì mẫu 2x + 6 → 0⁺ còn tử → -5 nên y → -∞; khi x → -3⁻ thì y → +∞. Hai giới hạn vô cực xác nhận x = -3 là tiệm cận đứng."
  },
  {
    "id": "M12_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho mẫu số liệu ghép nhóm: [0; 5): 3, [5; 10): 6, [10; 15): 7, [15; 20): 4. Nhóm chứa trung vị là:",
    "options": [
      "[10; 15)",
      "[0; 5)",
      "[15; 20)",
      "[5; 10)"
    ],
    "correctIndex": 0,
    "hint": "Tổng số liệu n = 20, tìm nhóm đầu tiên có tần số tích lũy ≥ n/2 = 10.",
    "explanation": "Bước 1: Kiến thức nền: trung vị ứng với vị trí n/2; nhóm chứa trung vị là nhóm đầu tiên có tần số tích lũy ≥ n/2. Ở đây n = 3 + 6 + 7 + 4 = 20 nên n/2 = 10.\nBước 2: Tần số tích lũy: [0; 5): 3; [5; 10): 3 + 6 = 9; [10; 15): 9 + 7 = 16; [15; 20): 20. Nhóm [5; 10) có 9 < 10 nên chưa đủ; nhóm [10; 15) có 16 ≥ 10.\nBước 3: Vậy nhóm chứa trung vị là [10; 15).\nLỗi thường gặp: chọn [5; 10) là nhầm với nhóm có tần số tích lũy gần 10 nhất (9 < 10); chọn [0; 5) là nhóm đầu; chọn [15; 20) là nhóm cuối."
  },
  {
    "id": "M12_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Mặt phẳng (P) đi qua A(1; 1; 1) và có vectơ pháp tuyến n = (1; -2; 3) có phương trình là:",
    "options": [
      "x - 2y + 3z + 2 = 0",
      "x - 2y + 3z - 2 = 0",
      "x - 2y + 3z - 6 = 0",
      "x + y + z - 3 = 0"
    ],
    "correctIndex": 1,
    "hint": "1(x - 1) - 2(y - 1) + 3(z - 1) = 0.",
    "explanation": "Bước 1: Kiến thức nền: mặt phẳng qua A(x₀; y₀; z₀) có vectơ pháp tuyến n = (A; B; C) là A(x - x₀) + B(y - y₀) + C(z - z₀) = 0.\nBước 2: 1(x - 1) - 2(y - 1) + 3(z - 1) = 0 ⇔ x - 1 - 2y + 2 + 3z - 3 = 0 ⇔ x - 2y + 3z - 2 = 0.\nBước 3: Kiểm tra bằng cách thay A(1; 1; 1): 1 - 2 + 3 - 2 = 0 đúng.\nLỗi thường gặp: x - 2y + 3z + 2 = 0 và x - 2y + 3z - 6 = 0 không qua A (thay vào ra 4 và -4); x + y + z - 3 = 0 có vectơ pháp tuyến sai.\nKiểm tra thêm: hệ số tự do D = -(A·x₀ + B·y₀ + C·z₀) = -(1 - 2 + 3) = -2, nên phương trình tổng quát là x - 2y + 3z - 2 = 0 (cách làm nhanh hơn)."
  },
  {
    "id": "M12_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Giá trị của tích phân I = ∫[1→2] (2x - 1/x²) dx bằng:",
    "options": [
      "3",
      "7/2",
      "3/2",
      "5/2"
    ],
    "correctIndex": 3,
    "hint": "Nguyên hàm là x² + 1/x.",
    "explanation": "Bước 1: Kiến thức nền: ∫2x dx = x² và ∫(-1/x²)dx = 1/x (vì (1/x)' = -1/x²). Vậy nguyên hàm là x² + 1/x.\nBước 2: I = [x² + 1/x] từ 1 đến 2 = (4 + 1/2) - (1 + 1) = 9/2 - 2 = 5/2.\nBước 3: Lỗi thường gặp: kết quả 7/2 là sai dấu nguyên hàm của -1/x² (lấy -1/x), khi đó (4 - 1/2) - (1 - 1) = 7/2; các kết quả 3 và 3/2 do tính sai giá trị tại cận.\nMẹo: nguyên hàm của x⁻² là -x⁻¹, nên nguyên hàm của -x⁻² là +x⁻¹.\nKiểm tra: hàm 2x - 1/x² dương trên [1; 2] (từ 1 đến 3,75) nên I > 0; ước lượng trung bình khoảng 2,5 trên đoạn dài 1, khớp với 5/2."
  },
  {
    "id": "M12_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho P(A) = 0.6, P(B) = 0.5 và P(AB) = 0.3. Kết luận nào sau đây đúng về A và B?",
    "options": [
      "A và B độc lập",
      "P(A ∪ B) = 1.1",
      "P(A|B) = 0.5",
      "A và B xung khắc"
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra xem P(AB) có bằng P(A)·P(B) hay không.",
    "explanation": "Bước 1: Kiến thức nền: A, B độc lập ⇔ P(AB) = P(A)·P(B); A, B xung khắc ⇔ P(AB) = 0.\nBước 2: P(A)·P(B) = 0.6·0.5 = 0.3 = P(AB) nên A và B độc lập.\nBước 3: Kiểm tra các phương án còn lại: P(AB) = 0.3 ≠ 0 nên không xung khắc; P(A|B) = 0.3/0.5 = 0.6 chứ không phải 0.5; P(A ∪ B) = 0.6 + 0.5 - 0.3 = 0.8 chứ không phải 1.1 (xác suất không thể vượt quá 1).\nMẹo: độc lập khác xung khắc: biến cố xung khắc có P(AB) = 0 nên không thể độc lập nếu xác suất mỗi biến cố khác 0."
  },
  {
    "id": "M12_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Giá trị lớn nhất của hàm số y = x + √(8 - x²) bằng:",
    "options": [
      "4",
      "3√2",
      "2√2",
      "8"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng BĐT Bunhiacopxki: (x + √(8 - x²))² ≤ 2(x² + 8 - x²) = 16.",
    "explanation": "Bước 1: Kiến thức nền: tập xác định 8 - x² ≥ 0 ⇔ -2√2 ≤ x ≤ 2√2. Bất đẳng thức Bunhiacopxki: (1·x + 1·√(8 - x²))² ≤ (1² + 1²)(x² + 8 - x²) = 16.\nBước 2: Suy ra y ≤ |y| ≤ 4. Dấu bằng xảy ra khi x = √(8 - x²) ⇔ x² = 4 ⇔ x = 2 (thuộc tập xác định), khi đó y(2) = 2 + 2 = 4.\nBước 3: Vậy giá trị lớn nhất là 4.\nLỗi thường gặp: kết quả 2√2 là giá trị tại x = 0; kết quả 3√2 ≈ 4,24 vượt quá cận trên 4 nên không thể đạt được; kết quả 8 không có cơ sở.\nKiểm tra bằng đạo hàm: y' = 1 - x/√(8 - x²) = 0 ⇔ x = √(8 - x²) ⇔ x = 2; y' > 0 trước x = 2 và y' < 0 sau x = 2 nên x = 2 là điểm cực đại, y(2) = 4."
  },
  {
    "id": "M12_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Mặt cầu (S) có tâm I(1; -2; 3) và tiếp xúc với trục Ox có bán kính R bằng:",
    "options": [
      "√5",
      "√13",
      "1",
      "√10"
    ],
    "correctIndex": 1,
    "hint": "Khoảng cách từ I(a; b; c) đến trục Ox bằng √(b² + c²).",
    "explanation": "Bước 1: Kiến thức nền: mặt cầu tiếp xúc với đường thẳng thì bán kính bằng khoảng cách từ tâm đến đường thẳng đó. Khoảng cách từ I(a; b; c) đến trục Ox bằng √(b² + c²).\nBước 2: Hình chiếu của I(1; -2; 3) lên Ox là H(1; 0; 0), nên R = IH = √(0² + 2² + 3²) = √13.\nBước 3: Lỗi thường gặp: kết quả √5 = √(1 + 4) là khoảng cách đến trục Oz (chỉ dùng x, y); kết quả √10 = √(1 + 9) là khoảng cách đến trục Oy (dùng x, z); kết quả 1 là lấy hoành độ của tâm.\nMẹo: khoảng cách đến trục nào thì bỏ tọa độ của chính trục đó."
  },
  {
    "id": "M12_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Điểm cực đại của hàm số y = -x³ + 3x + 1 là:",
    "options": [
      "y = 3",
      "x = -1",
      "x = 1",
      "y = -1"
    ],
    "correctIndex": 2,
    "hint": "y' = -3x² + 3 = 0 ⇔ x = ±1.",
    "explanation": "Bước 1: Kiến thức nền: điểm cực đại x₀ là điểm mà y' đổi dấu từ dương sang âm (hoặc y'(x₀) = 0 và y''(x₀) < 0). Giá trị y(x₀) gọi là giá trị cực đại.\nBước 2: y' = -3x² + 3 = 0 ⇔ x = ±1. y'' = -6x nên y''(1) = -6 < 0 (cực đại) và y''(-1) = 6 > 0 (cực tiểu). Vậy x = 1 là điểm cực đại.\nBước 3: Lỗi thường gặp: y = 3 chính là giá trị cực đại y(1) = -1 + 3 + 1 = 3 (không phải điểm cực đại); y = -1 là giá trị cực tiểu y(-1); x = -1 là điểm cực tiểu.\nMẹo: 'điểm cực đại' hỏi hoành độ x, còn 'giá trị cực đại' hỏi tung độ y."
  },
  {
    "id": "M12_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong không gian Oxyz, vectơ nào dưới đây vuông góc với vectơ a = (1; 2; -3)?",
    "options": [
      "b = (2; 2; 2)",
      "c = (1; 2; 3)",
      "d = (2; -1; 1)",
      "e = (1; 1; 2)"
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra tích vô hướng a · v = 0.",
    "explanation": "Bước 1: Kiến thức nền: hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng 0: a·v = x₁x₂ + y₁y₂ + z₁z₂ = 0.\nBước 2: a·b = 1·2 + 2·2 + (-3)·2 = 2 + 4 - 6 = 0, nên b ⊥ a.\nBước 3: Kiểm tra các vectơ còn lại: a·e = 1 + 2 - 6 = -3; a·c = 1 + 4 - 9 = -4; a·d = 2 - 2 - 3 = -3, đều khác 0 nên không vuông góc.\nLỗi thường gặp: cộng hai vectơ thay vì nhân tọa độ tương ứng; đổi dấu thành phần z (c = (1; 2; 3) cho tích vô hướng -4, còn a·(1; 2; 3) = 1 + 4 - 9)."
  },
  {
    "id": "M12_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cho ∫[0→2] f(x)dx = 4. Giá trị của ∫[0→2] [3f(x) - 2]dx bằng:",
    "options": [
      "4",
      "8",
      "12",
      "10"
    ],
    "correctIndex": 1,
    "hint": "∫[0→2] 2 dx = 4.",
    "explanation": "Bước 1: Kiến thức nền: tính chất tuyến tính: ∫[0→2] [3f(x) - 2]dx = 3·∫[0→2] f(x)dx - ∫[0→2] 2 dx.\nBước 2: ∫[0→2] f(x)dx = 4 và ∫[0→2] 2 dx = [2x] từ 0 đến 2 = 4. Vậy tích phân bằng 3·4 - 4 = 8.\nBước 3: Lỗi thường gặp: kết quả 12 là quên trừ ∫2 dx (chỉ nhân 3 cho f); kết quả 10 là trừ 2 thay vì 4 (coi ∫[0→2] 2 dx = 2); kết quả 4 là chỉ lấy ∫f dx.\nMẹo: hằng số 2 cũng phải lấy tích phân trên đoạn [0; 2], được 2·(2 - 0) = 4.\nKiểm tra: chọn f(x) = 2 (hằng số, ∫[0→2] f = 4): khi đó 3f - 2 = 4 và ∫[0→2] 4 dx = 8, khớp."
  },
  {
    "id": "M12_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khoảng biến thiên của mẫu số liệu ghép nhóm gồm các nhóm [15; 25), [25; 35), [35; 45), [45; 55) (tất cả đều có tần số dương) là:",
    "options": [
      "55",
      "30",
      "40",
      "10"
    ],
    "correctIndex": 2,
    "hint": "Lấy đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu; chú ý cả hai nhóm đều có tần số dương.",
    "explanation": "Bước 1: Kiến thức nền: khoảng biến thiên R của mẫu ghép nhóm bằng hiệu giữa đầu mút phải của nhóm cuối cùng và đầu mút trái của nhóm đầu tiên (cả hai nhóm đều có tần số dương).\nBước 2: Nhóm đầu [15; 25) có đầu mút trái 15 và nhóm cuối [45; 55) có đầu mút phải 55. Vậy R = 55 - 15 = 40.\nBước 3: Lỗi thường gặp: kết quả 10 là độ dài một nhóm; kết quả 55 chỉ là đầu mút phải; kết quả 30 là lấy đầu mút trái của nhóm cuối (45) trừ 15.\nMẹo: R luôn bằng tổng độ dài các nhóm khi các nhóm liền nhau: 4 nhóm × 10 = 40."
  },
  {
    "id": "M12_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Họ nguyên hàm của hàm số f(x) = e^(2x - 1) là:",
    "options": [
      "1/2 e^(2x) + C",
      "1/2 e^(2x - 1) + C",
      "2 e^(2x - 1) + C",
      "e^(2x - 1) + C"
    ],
    "correctIndex": 1,
    "hint": "∫e^(ax+b)dx = (1/a)e^(ax+b) + C.",
    "explanation": "Bước 1: Kiến thức nền: ∫e^(ax + b)dx = (1/a)·e^(ax + b) + C (a ≠ 0), vì đạo hàm của e^(ax + b) là a·e^(ax + b).\nBước 2: Với a = 2, b = -1: ∫e^(2x - 1)dx = (1/2)e^(2x - 1) + C.\nBước 3: Lỗi thường gặp: 2e^(2x - 1) là nhân với a thay vì chia cho a; e^(2x - 1) + C là quên hệ số 1/a; (1/2)e^(2x) + C là bỏ mất phần -1 trong số mũ (sai hàm gốc).\nMẹo: kiểm tra bằng đạo hàm: ((1/2)e^(2x - 1))' = e^(2x - 1).\nKiểm tra: theo quy tắc hàm hợp (e^(2x - 1))' = 2·e^(2x - 1), nên phải nhân 1/2 để bù hệ số 2 và thu lại đúng f(x). Hằng số C đại diện cho mọi nguyên hàm."
  },
  {
    "id": "M12_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Diện tích hình phẳng giới hạn bởi các đường y = x², y = 1 là:",
    "options": [
      "1/3",
      "4/3",
      "8/3",
      "2/3"
    ],
    "correctIndex": 1,
    "hint": "x² = 1 ⇔ x = ±1.",
    "explanation": "Bước 1: Kiến thức nền: S = ∫|f(x) - g(x)|dx giữa hai nghiệm liên tiếp của f(x) = g(x). x² = 1 ⇔ x = -1 hoặc x = 1.\nBước 2: Trên [-1; 1] có 1 ≥ x² nên S = ∫[-1→1] (1 - x²)dx = 2∫[0→1] (1 - x²)dx = 2[x - x³/3] từ 0 đến 1 = 2(1 - 1/3) = 4/3.\nBước 3: Lỗi thường gặp: kết quả 2/3 là chỉ tính nửa [0; 1]; kết quả 8/3 là nhân đôi nhầm; kết quả 1/3 là ∫[0→1] x² dx (diện tích dưới parabol).\nMẹo: công thức nhanh |a|(x₂ - x₁)³/6 = 8/6 = 4/3.\nKiểm tra: viên phân parabol có đáy 2, chiều cao 1 nên diện tích bằng 2/3 hình chữ nhật 2 × 1 = 2, tức 4/3."
  },
  {
    "id": "M12_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Góc giữa hai mặt phẳng (P): x + y - 1 = 0 và (Q): x - y + 2 = 0 bằng:",
    "options": [
      "45°",
      "90°",
      "60°",
      "0°"
    ],
    "correctIndex": 1,
    "hint": "Tính tích vô hướng n_P · n_Q.",
    "explanation": "Bước 1: Kiến thức nền: góc φ giữa hai mặt phẳng thỏa cos φ = |n_P·n_Q|/(|n_P|·|n_Q|), với 0° ≤ φ ≤ 90°.\nBước 2: n_P = (1; 1; 0) và n_Q = (1; -1; 0) nên n_P·n_Q = 1 - 1 + 0 = 0. Suy ra cos φ = 0, φ = 90°.\nBước 3: Lỗi thường gặp: 0° chỉ xảy ra khi hai vectơ pháp tuyến cùng phương (song song hoặc trùng nhau); 45° và 60° ứng với cos φ = √2/2 và 1/2, không phải trường hợp này.\nMẹo: tích vô hướng hai vectơ pháp tuyến bằng 0 thì hai mặt phẳng vuông góc."
  },
  {
    "id": "M12_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một hộp có 3 bi đỏ, 7 bi xanh. Rút ngẫu nhiên lần lượt không hoàn lại 2 viên. Biết viên thứ nhất màu đỏ, xác suất viên thứ hai màu xanh là:",
    "options": [
      "7/9",
      "21/90",
      "3/10",
      "7/10"
    ],
    "correctIndex": 0,
    "hint": "Sau khi rút 1 bi đỏ, trong hộp còn 2 bi đỏ và 7 bi xanh.",
    "explanation": "Bước 1: Kiến thức nền: xác suất có điều kiện: biết viên thứ nhất đỏ thì thành phần hộp đã thay đổi, ta tính xác suất trên hộp mới (không hoàn lại).\nBước 2: Sau khi rút một bi đỏ, hộp còn 2 bi đỏ và 7 bi xanh (tổng 9 viên). Vậy P(Xanh₂|Đỏ₁) = 7/9.\nBước 3: Lỗi thường gặp: kết quả 7/10 là quên rằng hộp đã mất một viên (vẫn chia cho 10); kết quả 21/90 = 7/30 là xác suất đồng thời P(Đỏ₁ và Xanh₂) = (3/10)(7/9), chưa phải xác suất có điều kiện; kết quả 3/10 là P(Đỏ₁).\nMẹo: gặp từ 'biết rằng' thì thu hẹp không gian mẫu theo điều kiện."
  },
  {
    "id": "M12_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Đồ thị hàm số y = (2x² - 3x + 2)/(x - 1) có tiệm cận xiên là:",
    "options": [
      "y = 2x - 1",
      "y = 2x + 1",
      "y = 2x - 3",
      "y = x - 1"
    ],
    "correctIndex": 0,
    "hint": "2x² - 3x + 2 = (x - 1)(2x - 1) + 1.",
    "explanation": "Bước 1: Kiến thức nền: chia đa thức tử cho mẫu được y = ax + b + r/(x - 1) thì tiệm cận xiên là y = ax + b.\nBước 2: (x - 1)(2x - 1) = 2x² - 3x + 1 nên 2x² - 3x + 2 = (x - 1)(2x - 1) + 1, suy ra y = 2x - 1 + 1/(x - 1). Khi x → ±∞ thì 1/(x - 1) → 0.\nBước 3: Vậy tiệm cận xiên là y = 2x - 1. Kiểm tra: a = lim y/x = 2 và b = lim (y - 2x) = lim (-x + 2)/(x - 1) = -1.\nLỗi thường gặp: y = 2x - 3 là lấy nhầm hệ số của x trong tử; y = 2x + 1 và y = x - 1 là sai hệ số hoặc sai dấu."
  },
  {
    "id": "M12_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tính tích phân I = ∫[0→1] x(x² + 1)² dx.",
    "options": [
      "3/2",
      "5/6",
      "7/6",
      "7/3"
    ],
    "correctIndex": 2,
    "hint": "Đặt u = x² + 1 ⇒ x dx = du/2.",
    "explanation": "Bước 1: Kiến thức nền: đặt u = x² + 1 ⇒ du = 2x dx ⇒ x dx = du/2, và đổi cận x = 0 ⇒ u = 1; x = 1 ⇒ u = 2.\nBước 2: I = (1/2)·∫[1→2] u² du = (1/2)·[u³/3] từ 1 đến 2 = (1/6)(8 - 1) = 7/6.\nBước 3: Lỗi thường gặp: kết quả 7/3 là quên hệ số 1/2; kết quả 3/2 hoặc 5/6 là tính sai nguyên hàm hoặc cận.\nKiểm tra bằng khai triển: x(x² + 1)² = x⁵ + 2x³ + x có nguyên hàm x⁶/6 + x⁴/2 + x²/2, thay cận 1 được 1/6 + 1/2 + 1/2 = 7/6.\nLưu ý: sau khi đổi biến phải đổi cận (1 và 2) hoặc quay lại biến x; nếu giữ cận cũ 0 và 1 sẽ ra kết quả sai. Ước lượng: x(x² + 1)² tăng từ 0 đến 4 trên [0; 1] nên I < 4; giá trị 7/6 ≈ 1,17 hợp lý."
  },
  {
    "id": "M12_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "easy",
    "question": "Hàm số y = (x + 1)/(x - 2) nghịch biến trên khoảng nào?",
    "options": [
      "(-2; 2)",
      "ℝ \\ {2}",
      "(-∞; +∞)",
      "(-∞; 2) và (2; +∞)"
    ],
    "correctIndex": 3,
    "hint": "y' = -3/(x - 2)² < 0 ∀x ≠ 2.",
    "explanation": "Bước 1: Kiến thức nền: tập xác định D = ℝ \\ {2}. Với y = (ax + b)/(cx + d), y' = (ad - bc)/(cx + d)².\nBước 2: y' = (1·(-2) - 1·1)/(x - 2)² = -3/(x - 2)² < 0 với mọi x ≠ 2. Vậy hàm số nghịch biến trên từng khoảng (-∞; 2) và (2; +∞).\nBước 3: Lỗi thường gặp: hàm không xác định tại x = 2 nên không nghịch biến trên (-∞; +∞) hay trên khoảng (-2; 2) chứa điểm 2; còn ℝ \\ {2} là hợp của hai khoảng, hàm số không nghịch biến trên cả hợp (ví dụ f(1) = -2 < f(3) = 4 dù 1 < 3).\nMẹo: hàm phân thức bậc nhất chỉ đơn điệu trên từng khoảng xác định."
  },
  {
    "id": "M12_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong không gian Oxyz, trọng tâm G của tam giác ABC với A(2; 1; 0), B(0; 3; 4), C(1; -1; 2) có tọa độ là:",
    "options": [
      "(3; 3; 6)",
      "(1; 1; 2)",
      "(1; 1; 3)",
      "(1; -1; 2)"
    ],
    "correctIndex": 1,
    "hint": "Cộng tọa độ 3 đỉnh rồi chia 3.",
    "explanation": "Bước 1: Kiến thức nền: trọng tâm tam giác ABC có tọa độ G = ((x_A + x_B + x_C)/3; (y_A + y_B + y_C)/3; (z_A + z_B + z_C)/3).\nBước 2: x_G = (2 + 0 + 1)/3 = 1; y_G = (1 + 3 - 1)/3 = 1; z_G = (0 + 4 + 2)/3 = 2. Vậy G(1; 1; 2).\nBước 3: Lỗi thường gặp: (3; 3; 6) là tổng tọa độ nhưng quên chia 3; (1; -1; 2) là tọa độ điểm C; (1; 1; 3) là chia sai thành phần z.\nMẹo: trọng tâm là trung bình cộng tọa độ ba đỉnh.\nKiểm tra: tổng ba hoành độ 2 + 0 + 1 = 3 chia 3 được 1; tổng ba tung độ 1 + 3 - 1 = 3 chia 3 được 1; tổng ba cao độ 0 + 4 + 2 = 6 chia 3 được 2. Mỗi tọa độ của G nằm giữa giá trị nhỏ nhất và lớn nhất của ba đỉnh."
  },
  {
    "id": "M12_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "easy",
    "question": "Giá trị của tích phân I = ∫[0→π] sin(x)dx bằng:",
    "options": [
      "2",
      "0",
      "1",
      "-2"
    ],
    "correctIndex": 0,
    "hint": "I = [-cos(x)] từ 0 đến π.",
    "explanation": "Bước 1: Kiến thức nền: ∫sin x dx = -cos x + C (dấu trừ vì (cos x)' = -sin x).\nBước 2: I = [-cos x] từ 0 đến π = -cos π - (-cos 0) = -(-1) + 1 = 2.\nBước 3: Lỗi thường gặp: kết quả -2 là quên dấu trừ của nguyên hàm; kết quả 0 là nhầm với ∫[0→2π] sin x dx; kết quả 1 là giá trị của ∫[0→π/2] sin x dx (nửa đoạn).\nMẹo: một bụng sin trên [0; π] có diện tích bằng 2.\nKiểm tra: bụng sin trên [0; π] có diện tích lớn hơn tam giác đáy π cao 1 (≈ 1,57) và nhỏ hơn hình chữ nhật π × 1 (≈ 3,14); giá trị 2 nằm giữa hai số này."
  },
  {
    "id": "M12_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Giá trị lớn nhất của hàm số y = -x⁴ + 2x² + 3 trên đoạn [0; 2] là:",
    "options": [
      "-5",
      "5",
      "3",
      "4"
    ],
    "correctIndex": 3,
    "hint": "y' = -4x³ + 4x = 0 ⇔ x = 0, x = 1 (trên [0; 2]).",
    "explanation": "Bước 1: Kiến thức nền: GTLN trên đoạn đạt tại điểm tới hạn thuộc đoạn hoặc tại đầu mút. y' = -4x³ + 4x = -4x(x - 1)(x + 1) = 0 ⇔ x = 0, x = 1 (x = -1 ∉ [0; 2]).\nBước 2: y(0) = 3; y(1) = -1 + 2 + 3 = 4; y(2) = -16 + 8 + 3 = -5.\nBước 3: So sánh: giá trị lớn nhất là 4 (tại x = 1).\nLỗi thường gặp: kết quả 3 là giá trị tại đầu mút x = 0 (quên điểm tới hạn x = 1); kết quả -5 là giá trị nhỏ nhất; kết quả 5 không đạt được tại điểm nào.\nKiểm tra: y = 4 - (x² - 1)² nên y ≤ 4 với mọi x và bằng 4 khi x = ±1; điều này khẳng định giá trị lớn nhất là 4, đạt tại x = 1 thuộc [0; 2]."
  },
  {
    "id": "M12_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Mặt cầu (S): (x - 2)² + (y + 1)² + (z - 1)² = 9 và mặt phẳng (P): 2x - 2y + z + 5 = 0. Khoảng cách từ tâm I đến (P) bằng:",
    "options": [
      "2",
      "3",
      "4",
      "12"
    ],
    "correctIndex": 2,
    "hint": "Tâm I(2; -1; 1); dùng công thức khoảng cách từ điểm đến mặt phẳng.",
    "explanation": "Bước 1: Kiến thức nền: từ phương trình (x - a)² + (y - b)² + (z - c)² = R² suy ra tâm I(a; b; c); với (S) này I(2; -1; 1) và R = 3.\nBước 2: d(I, (P)) = |2·2 - 2·(-1) + 1 + 5|/√(2² + (-2)² + 1²) = |4 + 2 + 1 + 5|/3 = 12/3 = 4.\nBước 3: Lỗi thường gặp: kết quả 12 là quên chia cho mẫu số 3; kết quả 3 là bán kính R của mặt cầu (nhầm khoảng cách với bán kính); kết quả 2 là sai dấu khi thay y = -1.\nNhận xét: d = 4 > R = 3 nên mặt phẳng không cắt mặt cầu."
  },
  {
    "id": "M12_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi y = x², y = 0, x = 0, x = 1 quanh trục Ox bằng:",
    "options": [
      "1/5",
      "π/2",
      "π/5",
      "π/3"
    ],
    "correctIndex": 2,
    "hint": "V = π ∫[0→1] (x²)² dx = π ∫[0→1] x⁴ dx.",
    "explanation": "Bước 1: Kiến thức nền: V = π∫[a→b] f²(x) dx với f(x) = x² nên f²(x) = x⁴.\nBước 2: V = π∫[0→1] x⁴ dx = π·[x⁵/5] từ 0 đến 1 = π/5.\nBước 3: Lỗi thường gặp: kết quả 1/5 thiếu thừa số π; kết quả π/3 là π∫x² dx (quên bình phương hàm); kết quả π/2 là π∫x dx.\nMẹo: bình phương hàm f(x) = x² cho x⁴, nên nguyên hàm là x⁵/5.\nKiểm tra: y = x² nằm giữa 0 và 1 trên [0; 1] nên thể tích nhỏ hơn hình trụ bán kính 1, cao 1 (π). Ngoài ra quay y = x cho π/3 (hình nón) mà x² ≤ x nên thể tích phải nhỏ hơn π/3, đúng với π/5."
  },
  {
    "id": "M12_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho P(B) = 0.25, P(A|B) = 0.8, P(A|B') = 0.4. Giá trị của P(A) bằng:",
    "options": [
      "0.5",
      "0.2",
      "0.3",
      "0.6"
    ],
    "correctIndex": 0,
    "hint": "P(A) = P(B)·P(A|B) + P(B')·P(A|B').",
    "explanation": "Bước 1: Kiến thức nền: công thức xác suất toàn phần P(A) = P(B)·P(A|B) + P(B')·P(A|B'), với P(B') = 1 - 0.25 = 0.75.\nBước 2: P(A) = 0.25·0.8 + 0.75·0.4 = 0.20 + 0.30 = 0.5.\nBước 3: Lỗi thường gặp: kết quả 0.6 là trung bình cộng đơn giản (0.8 + 0.4)/2, bỏ qua trọng số 0.25/0.75; kết quả 0.2 chỉ là nhánh B; kết quả 0.3 chỉ là nhánh B'.\nMẹo: kết quả nằm giữa 0.4 và 0.8, gần 0.4 hơn vì B' có trọng số lớn hơn.\nKiểm tra: 0.5 nằm giữa 0.4 và 0.8; cách 0.4 là 0.1 và cách 0.8 là 0.3, tỉ lệ 1 : 3 ngược với tỉ lệ trọng số 0.75 : 0.25, đúng tính chất trung bình có trọng số."
  },
  {
    "id": "M12_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một chất điểm chuyển động với vận tốc v(t) = 3t² + 2t (m/s). Quãng đường chất điểm đi được trong khoảng thời gian từ t = 1 s đến t = 3 s là:",
    "options": [
      "18 m",
      "34 m",
      "30 m",
      "26 m"
    ],
    "correctIndex": 1,
    "hint": "S = ∫[1→3] (3t² + 2t)dt.",
    "explanation": "Bước 1: Kiến thức nền: quãng đường là tích phân của vận tốc: S = ∫[t₁→t₂] v(t)dt (v ≥ 0 trên đoạn nên không cần giá trị tuyệt đối).\nBước 2: Nguyên hàm của 3t² + 2t là t³ + t². S = [t³ + t²] từ 1 đến 3 = (27 + 9) - (1 + 1) = 36 - 2 = 34 m.\nBước 3: Lỗi thường gặp: kết quả 26 m là chỉ tính ∫3t² dt = 27 - 1 (bỏ hạng tử 2t); các kết quả 30 m và 18 m do tính sai giá trị tại cận.\nMẹo: nhớ ghi đơn vị mét; có thể ước lượng: v(1) = 5, v(3) = 33 nên quãng đường trong 2 giây phải lớn hơn 10 m và nhỏ hơn 66 m."
  },
  {
    "id": "M12_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho mẫu số liệu ghép nhóm có 3 nhóm [0; 2): 1, [2; 4): 2, [4; 6): 1. Phương sai s² của mẫu bằng:",
    "options": [
      "4",
      "2",
      "√2",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Giá trị đại diện là 1, 3, 5; x̄ = 3.",
    "explanation": "Bước 1: Kiến thức nền: s² = Σnᵢ(cᵢ - x̄)²/n với cᵢ là giá trị đại diện. Ở đây c = 1, 3, 5; cỡ mẫu n = 1 + 2 + 1 = 4; x̄ = (1·1 + 2·3 + 1·5)/4 = 12/4 = 3.\nBước 2: s² = [1·(1 - 3)² + 2·(3 - 3)² + 1·(5 - 3)²]/4 = (4 + 0 + 4)/4 = 2.\nBước 3: Lỗi thường gặp: kết quả √2 là độ lệch chuẩn, không phải phương sai; kết quả 4 là quên chia cho n = 4 (chia cho 2); kết quả 1 là chia 8 cho 8 hoặc bỏ tần số.\nMẹo: nhóm giữa trùng x̄ nên không đóng góp vào tổng.\nKiểm tra: dữ liệu đại diện 1, 3, 3, 5 đối xứng quanh 3 nên x̄ = 3; bình phương độ lệch lần lượt 4, 0, 0, 4 cộng được 8, chia n = 4 được 2."
  },
  {
    "id": "M12_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tìm m để đường thẳng y = m cắt đồ thị hàm số y = x⁴ - 2x² + 2 tại đúng 4 điểm phân biệt.",
    "options": [
      "0 < m < 2",
      "m > 2",
      "1 ≤ m ≤ 2",
      "1 < m < 2"
    ],
    "correctIndex": 3,
    "hint": "Đồ thị hàm trùng phương có y_CT = 1 (tại x = ±1) và y_CĐ = 2 (tại x = 0).",
    "explanation": "Bước 1: Kiến thức nền: số giao điểm của y = m với đồ thị y = f(x) là số nghiệm của f(x) = m. Với hàm trùng phương dạng chữ W (a > 0), đường thẳng ngang cắt tại đúng 4 điểm khi y_CT < m < y_CĐ.\nBước 2: f'(x) = 4x³ - 4x = 0 ⇔ x = 0 hoặc x = ±1. f(0) = 2 (cực đại), f(±1) = 1 - 2 + 2 = 1 (cực tiểu).\nBước 3: Vậy cần 1 < m < 2.\nLỗi thường gặp: với m = 1 phương trình trở thành (x² - 1)² = 0 chỉ có 2 giao điểm (x = ±1, nghiệm kép); với m = 2 có 3 giao điểm (x = 0 kép và x = ±√2), nên các dấu ≤ là sai; khoảng 0 < m < 2 chứa cả các giá trị m < 1 (khi đó vô nghiệm) nên cũng sai."
  },
  {
    "id": "M12_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật giải nhanh & Tối ưu điểm số 9+ môn Toán",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Giải nhanh: Cho hàm phân thức y = (ax + b)/(cx + d) có đồ thị đi lên từ trái sang phải trên từng khoảng xác định. Điều kiện nhanh của ad - bc là:",
    "options": [
      "ad - bc < 0",
      "a/c > 0",
      "ad - bc > 0",
      "ad - bc = 0"
    ],
    "correctIndex": 2,
    "hint": "y' = (ad - bc)/(cx + d)².",
    "explanation": "Bước 1: Kiến thức nền: đồ thị đi lên từ trái sang phải trên từng khoảng xác định nghĩa là hàm số đồng biến trên từng khoảng đó, tức y' > 0.\nBước 2: y' = (ad - bc)/(cx + d)². Vì (cx + d)² > 0 với mọi x ≠ -d/c nên dấu của y' chính là dấu của ad - bc. Vậy y' > 0 ⇔ ad - bc > 0.\nBước 3: Lỗi thường gặp: ad - bc < 0 là điều kiện nghịch biến (đồ thị đi xuống); ad - bc = 0 làm hàm suy biến thành hằng số; a/c > 0 chỉ cho biết vị trí tiệm cận ngang, không liên quan đến chiều biến thiên.\nMẹo: ad - bc > 0 ⇒ đồng biến, ad - bc < 0 ⇒ nghịch biến."
  },
  {
    "id": "M12_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật giải nhanh & Tối ưu điểm số 9+ môn Toán",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Công thức giải nhanh: Tứ diện vuông OABC có OA = a, OB = b, OC = c. Thể tích V bằng:",
    "options": [
      "abc",
      "abc / 6",
      "abc / 2",
      "abc / 3"
    ],
    "correctIndex": 1,
    "hint": "Ba cạnh OA, OB, OC đôi một vuông góc.",
    "explanation": "Bước 1: Kiến thức nền: thể tích khối chóp V = (1/3)·(diện tích đáy)·(chiều cao). Tứ diện OABC có OA, OB, OC đôi một vuông góc nên OA ⊥ (OBC), tức OA là đường cao.\nBước 2: Đáy OBC vuông tại O có diện tích (1/2)·b·c. Vậy V = (1/3)·a·(1/2)·b·c = abc/6.\nBước 3: Lỗi thường gặp: abc là thể tích hình hộp chữ nhật cùng ba cạnh; abc/2 là quên hệ số 1/3 của khối chóp; abc/3 là quên hệ số 1/2 của diện tích tam giác.\nKiểm tra với a = b = c = 1: V = 1/6, khớp với kết quả của câu thể tích tứ diện OABC trong không gian Oxyz."
  },
  {
    "id": "M12_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật giải nhanh & Tối ưu điểm số 9+ môn Toán",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Giải nhanh: Diện tích hình phẳng giới hạn bởi parabol y = ax² + bx + c (a ≠ 0) và trục hoành (khi Δ = b² - 4ac > 0) có thể tính nhanh theo hai nghiệm x₁ < x₂ bằng:",
    "options": [
      "|a|·(x₂ - x₁)² / 6",
      "|a|·(x₂ - x₁)³ / 12",
      "|a|·(x₂ - x₁)³ / 6",
      "|a|·(x₂ - x₁)³ / 3"
    ],
    "correctIndex": 2,
    "hint": "Thử với y = x² - 1 có a = 1, x₁ = -1, x₂ = 1, S = 4/3.",
    "explanation": "Bước 1: Kiến thức nền: y = a(x - x₁)(x - x₂) nên S = ∫[x₁→x₂] |a|(x - x₁)(x₂ - x)dx.\nBước 2: Tính ∫[x₁→x₂] (x - x₁)(x₂ - x)dx = (x₂ - x₁)³/6 (đặt t = x - x₁ rồi tích phân t(h - t) trên [0; h] được h³/6). Nhân thêm |a| được S = |a|(x₂ - x₁)³/6.\nBước 3: Kiểm tra với y = x² - 1: a = 1, x₂ - x₁ = 2 nên S = 8/6 = 4/3, đúng với kết quả tính trực tiếp.\nLỗi thường gặp: chia 12 hoặc 3 là nhầm hệ số của tích phân; dùng mũ 2 thay vì mũ 3 là sai bậc (tích phân t(h - t) trên [0; h] cho h³/6, không phải h²/6)."
  },
  {
    "id": "M12_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật giải nhanh & Tối ưu điểm số 9+ môn Toán",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Giải nhanh: Để kiểm tra một điểm M(x₀; y₀; z₀) có thuộc mặt cầu (S): x² + y² + z² - 2ax - 2by - 2cz + d = 0 hay không, ta chỉ cần:",
    "options": [
      "Kiểm tra x₀ + y₀ + z₀ = R",
      "Thay tọa độ M vào vế trái, nếu bằng 0 thì M thuộc (S)",
      "Tính tích có hướng OM với tâm I",
      "Thay tọa độ M vào, nếu dương thì M thuộc (S)"
    ],
    "correctIndex": 1,
    "hint": "Phương trình mặt cầu là f(x, y, z) = 0.",
    "explanation": "Bước 1: Kiến thức nền: mặt cầu (S) là tập hợp các điểm có tọa độ thỏa mãn đúng phương trình f(x; y; z) = x² + y² + z² - 2ax - 2by - 2cz + d = 0. Ta có f(M) = IM² - R².\nBước 2: Thay tọa độ M vào vế trái: nếu f(M) = 0 thì IM = R nên M thuộc (S); nếu f(M) < 0 thì M nằm trong mặt cầu; nếu f(M) > 0 thì M nằm ngoài.\nBước 3: Lỗi thường gặp: kết quả dương chỉ cho biết M nằm ngoài mặt cầu; tích có hướng và biểu thức x₀ + y₀ + z₀ = R không liên quan đến định nghĩa mặt cầu.\nMẹo: dấu của f(M) cho biết vị trí của M so với mặt cầu: âm - trong, 0 - trên, dương - ngoài."
  },
  {
    "id": "M12_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật giải nhanh & Tối ưu điểm số 9+ môn Toán",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mẹo chống bẫy: Khi tìm tiệm cận đứng của đồ thị y = P(x)/Q(x), bước BẮT BUỘC sau khi giải Q(x) = 0 là:",
    "options": [
      "Chỉ lấy nghiệm dương của Q(x) = 0",
      "Kiểm tra tử thức P(x) hoặc tính giới hạn một bên xem có triệt tiêu nghiệm mẫu không",
      "Kết luận ngay tất cả nghiệm của Q(x) = 0 đều là tiệm cận đứng",
      "Tính đạo hàm Q'(x) = 0"
    ],
    "correctIndex": 1,
    "hint": "Nếu x₀ là nghiệm của cả tử và mẫu thì có thể bị triệt tiêu (không là TCĐ).",
    "explanation": "Bước 1: Kiến thức nền: x = x₀ là tiệm cận đứng khi lim(x→x₀⁺) y hoặc lim(x→x₀⁻) y bằng ±∞. Nghiệm của mẫu chỉ là điều kiện cần.\nBước 2: Nếu x₀ cũng là nghiệm của tử thì nhân tử (x - x₀) có thể được rút gọn và giới hạn hữu hạn, khi đó x = x₀ không phải tiệm cận đứng. Ví dụ y = (x² - 1)/(x - 1) = x + 1 không có tiệm cận đứng.\nBước 3: Vậy bước bắt buộc là kiểm tra tử thức hoặc tính giới hạn một bên.\nLỗi thường gặp: kết luận ngay mọi nghiệm của mẫu đều là tiệm cận đứng; chỉ lấy nghiệm dương hoặc xét Q'(x) đều không có cơ sở lí thuyết."
  },
  {
    "id": "M12_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật giải nhanh & Tối ưu điểm số 9+ môn Toán",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giải nhanh tích phân: Nếu hàm số f(x) là hàm LẺ và liên tục trên [-a; a] thì giá trị của ∫[-a→a] f(x)dx luôn bằng:",
    "options": [
      "f(a) - f(-a)",
      "0",
      "2 ∫[0→a] f(x)dx",
      "2a"
    ],
    "correctIndex": 1,
    "hint": "Đồ thị hàm lẻ đối xứng qua gốc tọa độ O.",
    "explanation": "Bước 1: Kiến thức nền: hàm lẻ thỏa f(-x) = -f(x) với mọi x ∈ [-a; a], đồ thị đối xứng qua gốc O.\nBước 2: Tách ∫[-a→a] f(x)dx = ∫[-a→0] f(x)dx + ∫[0→a] f(x)dx. Đặt t = -x ở tích phân đầu: ∫[-a→0] f(x)dx = ∫[0→a] f(-t)dt = -∫[0→a] f(t)dt. Hai phần triệt tiêu nhau nên tổng bằng 0.\nBước 3: Lỗi thường gặp: 2∫[0→a] f(x)dx là công thức của hàm CHẴN; f(a) - f(-a) = 2f(a) thường khác 0 với hàm lẻ; 2a không liên quan.\nMẹo: hàm lẻ → 0, hàm chẵn → gấp đôi nửa đoạn."
  },
  {
    "id": "M12_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật giải nhanh & Tối ưu điểm số 9+ môn Toán",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Áp dụng tính chất hàm lẻ: Tính nhanh tích phân I = ∫[-2→2] (x⁵·cos(x) + 3) dx.",
    "options": [
      "6",
      "0",
      "12",
      "24"
    ],
    "correctIndex": 2,
    "hint": "x⁵·cos(x) là hàm lẻ trên [-2; 2].",
    "explanation": "Bước 1: Kiến thức nền: tích phân của hàm lẻ trên đoạn đối xứng [-a; a] bằng 0. Tách I = ∫[-2→2] x⁵·cos x dx + ∫[-2→2] 3 dx.\nBước 2: g(x) = x⁵·cos x có g(-x) = (-x)⁵·cos(-x) = -x⁵·cos x = -g(x) nên g là hàm lẻ, ∫[-2→2] g(x)dx = 0. Phần còn lại: ∫[-2→2] 3 dx = 3·(2 - (-2)) = 12.\nBước 3: Vậy I = 0 + 12 = 12.\nLỗi thường gặp: kết quả 24 là nhân đôi nhầm (coi cả hàm là chẵn); kết quả 6 là chỉ tính nửa đoạn [0; 2]; kết quả 0 là cho rằng cả hàm là hàm lẻ (quên hằng số 3 là hàm chẵn)."
  },
  {
    "id": "M12_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật giải nhanh & Tối ưu điểm số 9+ môn Toán",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giải nhanh cực trị hàm trùng phương y = ax⁴ + bx² + c (a ≠ 0): Nếu ab < 0 và a > 0 thì đồ thị có:",
    "options": [
      "Chỉ có 1 điểm cực tiểu",
      "Chỉ có 1 điểm cực đại",
      "2 điểm cực tiểu và 1 điểm cực đại",
      "2 điểm cực đại và 1 điểm cực tiểu"
    ],
    "correctIndex": 2,
    "hint": "Hình dáng chữ W khi a > 0, ab < 0.",
    "explanation": "Bước 1: Kiến thức nền: y' = 4ax³ + 2bx = 2x(2ax² + b) = 0. Khi ab < 0 thì -b/(2a) > 0 nên có thêm hai nghiệm x = ±√(-b/(2a)), tổng cộng 3 điểm cực trị.\nBước 2: Vì a > 0 nên lim(x→±∞) y = +∞, đồ thị có dạng chữ W: hai nhánh ngoài cùng đi lên.\nBước 3: Do đó có 2 điểm cực tiểu ở hai đáy chữ W và 1 điểm cực đại ở giữa (tại x = 0).\nLỗi thường gặp: '2 cực đại và 1 cực tiểu' ứng với a < 0 và ab < 0 (chữ M); '1 cực tiểu' hoặc '1 cực đại' ứng với trường hợp ab ≥ 0."
  },
  {
    "id": "M12_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật giải nhanh & Tối ưu điểm số 9+ môn Toán",
    "category": "exam",
    "difficulty": "hard",
    "question": "Giải nhanh phương trình mặt phẳng (P) đi qua M(x₀; y₀; z₀) và song song với (Q): Ax + By + Cz + D = 0 là:",
    "options": [
      "A(x - x₀) + B(y - y₀) + C(z - z₀) = 0",
      "x₀x + y₀y + z₀z + D = 0",
      "Ax + By + Cz + D = 0",
      "A(x + x₀) + B(y + y₀) + C(z + z₀) = 0"
    ],
    "correctIndex": 0,
    "hint": "Giữ nguyên vectơ pháp tuyến (A; B; C), thay tọa độ điểm M vào.",
    "explanation": "Bước 1: Kiến thức nền: hai mặt phẳng song song có cùng (cùng phương) vectơ pháp tuyến, nên (P) nhận n = (A; B; C) làm vectơ pháp tuyến.\nBước 2: Mặt phẳng qua M(x₀; y₀; z₀) với vectơ pháp tuyến n = (A; B; C) có phương trình A(x - x₀) + B(y - y₀) + C(z - z₀) = 0.\nBước 3: Lỗi thường gặp: giữ nguyên Ax + By + Cz + D = 0 chính là (Q), chưa chắc đi qua M; dùng dấu + trong ngoặc là sai dấu; x₀x + y₀y + z₀z + D = 0 dùng tọa độ điểm làm hệ số (nhầm điểm với vectơ pháp tuyến).\nMẹo: giữ A, B, C và thay hằng số D bằng -(Ax₀ + By₀ + Cz₀)."
  },
  {
    "id": "M12_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật giải nhanh & Tối ưu điểm số 9+ môn Toán",
    "category": "exam",
    "difficulty": "hard",
    "question": "Để kiểm tra nhanh bằng máy tính cầm tay (chức năng tính đạo hàm tại một điểm d/dx) xem F(x) có là nguyên hàm của f(x) hay không, ta tính d/dx F(x) tại một điểm x = x₀ rồi so sánh với giá trị nào? Nếu hiệu xấp xỉ 0 thì F(x) là nguyên hàm đúng.",
    "options": [
      "F(x₀)",
      "f'(x₀)",
      "f(x₀)",
      "F(x₀ + 1)"
    ],
    "correctIndex": 2,
    "hint": "Theo định nghĩa, F(x) là nguyên hàm của f(x) khi đạo hàm F'(x) bằng hàm nào?",
    "explanation": "Bước 1: Kiến thức nền: F(x) là một nguyên hàm của f(x) khi và chỉ khi F'(x) = f(x) với mọi x trong miền xác định.\nBước 2: Máy tính cầm tay tính gần đúng đạo hàm F'(x₀) bằng chức năng d/dx. Ta lấy d/dx F(x) tại x = x₀ trừ đi f(x₀); nếu hiệu xấp xỉ 0 (với vài giá trị x₀ khác nhau) thì F là nguyên hàm của f.\nBước 3: Lỗi thường gặp: so sánh với F(x₀) hoặc F(x₀ + 1) là so sánh đạo hàm với chính giá trị hàm gốc, không liên quan đến định nghĩa; so sánh với f'(x₀) là nhầm giữa f và đạo hàm của f.\nMẹo: nên thử ít nhất hai giá trị x₀ khác nhau và chọn x₀ không làm hàm bị lỗi."
  },
  {
    "id": "M12_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Toán 12 & Bí quyết thủ khoa kỳ thi Tốt nghiệp 2026",
    "category": "exam",
    "difficulty": "easy",
    "question": "Hàm số y = (ax + b)/(cx + d) (c ≠ 0, ad - bc ≠ 0) luôn có hai đường tiệm cận là:",
    "options": [
      "TCĐ x = a/c và TCN y = -d/c",
      "TCĐ x = d/c và TCN y = a/c",
      "TCĐ x = -d/c và TCN y = a/c",
      "TCĐ x = -d/c và TCN y = b/d"
    ],
    "correctIndex": 2,
    "hint": "Nghiệm mẫu cx + d = 0 và tỉ số hệ số bậc cao nhất của x.",
    "explanation": "Bước 1: Kiến thức nền: tiệm cận đứng tìm từ nghiệm của mẫu, tiệm cận ngang tìm từ giới hạn tại vô cực.\nBước 2: Mẫu cx + d = 0 ⇔ x = -d/c (tử khác 0 vì ad - bc ≠ 0). Giới hạn: lim(x→±∞) (ax + b)/(cx + d) = a/c.\nBước 3: Vậy TCĐ là x = -d/c và TCN là y = a/c.\nLỗi thường gặp: x = d/c là sai dấu; hoán đổi TCĐ = a/c và TCN = -d/c là nhầm vai trò của hai tiệm cận; y = b/d là giá trị của hàm tại x = 0, không phải tiệm cận.\nVí dụ: y = (3x - 2)/(x + 2) có TCĐ x = -2 và TCN y = 3."
  },
  {
    "id": "M12_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Toán 12 & Bí quyết thủ khoa kỳ thi Tốt nghiệp 2026",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong không gian Oxyz, bán kính mặt cầu ngoại tiếp hình lập phương cạnh a bằng:",
    "options": [
      "a / 2",
      "a√2 / 2",
      "a√3",
      "a√3 / 2"
    ],
    "correctIndex": 3,
    "hint": "Đường kính mặt cầu ngoại tiếp bằng đường chéo hình lập phương.",
    "explanation": "Bước 1: Kiến thức nền: tâm mặt cầu ngoại tiếp hình lập phương là tâm đối xứng của nó (giao điểm các đường chéo), đường chéo hình lập phương là một đường kính.\nBước 2: Đường chéo hình lập phương cạnh a có độ dài d = √(a² + a² + a²) = a√3.\nBước 3: Bán kính R = d/2 = a√3/2.\nLỗi thường gặp: a√3 là đường kính chứ không phải bán kính; a/2 là bán kính mặt cầu nội tiếp; a√2/2 là bán kính đường tròn ngoại tiếp một mặt (hình vuông) chứ không phải mặt cầu ngoại tiếp khối.\nMẹo: cầu nội tiếp cạnh a có R = a/2, cầu ngoại tiếp có R = a√3/2."
  },
  {
    "id": "M12_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Toán 12 & Bí quyết thủ khoa kỳ thi Tốt nghiệp 2026",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho ∫[1→3] f(x)dx = 5 và ∫[3→1] g(x)dx = 2. Giá trị của ∫[1→3] [f(x) + g(x)]dx bằng:",
    "options": [
      "3",
      "10",
      "7",
      "-3"
    ],
    "correctIndex": 0,
    "hint": "Đổi cận: ∫[1→3] g(x)dx = -∫[3→1] g(x)dx = -2.",
    "explanation": "Bước 1: Kiến thức nền: đổi thứ tự cận thì tích phân đổi dấu: ∫[a→b] g(x)dx = -∫[b→a] g(x)dx. Do đó ∫[1→3] g(x)dx = -∫[3→1] g(x)dx = -2.\nBước 2: Tính chất tuyến tính: ∫[1→3] [f(x) + g(x)]dx = ∫[1→3] f(x)dx + ∫[1→3] g(x)dx = 5 + (-2) = 3.\nBước 3: Lỗi thường gặp: kết quả 7 là quên đổi dấu (5 + 2); kết quả -3 là đổi dấu nhầm cho cả f; kết quả 10 là nhân 5·2.\nMẹo: luôn đưa các tích phân về cùng chiều cận (từ nhỏ đến lớn) trước khi cộng.\nKiểm tra: chọn hằng số f = 5/2 và g = -1 trên [1; 3] (độ dài 2) cho tích phân 5 và -2 đúng giả thiết; khi đó f + g = 3/2 và tích phân bằng 3."
  },
  {
    "id": "M12_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Toán 12 & Bí quyết thủ khoa kỳ thi Tốt nghiệp 2026",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một hộp có 6 quả cầu trắng và 4 quả cầu đen. Lấy ngẫu nhiên đồng thời 2 quả cầu. Xác suất để 2 quả cầu lấy ra cùng màu là:",
    "options": [
      "1/3",
      "7/15",
      "2/5",
      "8/15"
    ],
    "correctIndex": 1,
    "hint": "Số cách chọn 2 quả cùng màu là C(6,2) + C(4,2), tổng số cách là C(10,2).",
    "explanation": "Bước 1: Kiến thức nền: xác suất cổ điển P = n(A)/n(Ω). Lấy đồng thời 2 quả từ 10 quả nên n(Ω) = C(10, 2) = 45.\nBước 2: Hai quả cùng màu gồm hai trường hợp xung khắc: cùng trắng C(6, 2) = 15 hoặc cùng đen C(4, 2) = 6, nên n(A) = 15 + 6 = 21. Vậy P = 21/45 = 7/15.\nBước 3: Lỗi thường gặp: kết quả 8/15 = 24/45 là xác suất khác màu (6·4/45), tức biến cố đối; kết quả 1/3 = 15/45 là chỉ tính trường hợp cùng trắng mà quên cùng đen; kết quả 2/5 là tính sai số tổ hợp.\nKiểm tra: P(cùng màu) + P(khác màu) = 7/15 + 8/15 = 1."
  },
  {
    "id": "M12_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Toán 12 & Bí quyết thủ khoa kỳ thi Tốt nghiệp 2026",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tìm giá trị lớn nhất của hàm số y = (2x - 1)/(x + 1) trên đoạn [0; 2].",
    "options": [
      "2",
      "-1",
      "1",
      "3"
    ],
    "correctIndex": 2,
    "hint": "y' = 3/(x + 1)² > 0 nên hàm đồng biến trên [0; 2].",
    "explanation": "Bước 1: Kiến thức nền: với y = (ax + b)/(cx + d) có y' = (ad - bc)/(cx + d)². Ở đây y' = (2·1 - (-1)·1)/(x + 1)² = 3/(x + 1)² > 0 trên [0; 2] (hàm xác định trên đoạn vì x + 1 ≠ 0).\nBước 2: Hàm đồng biến nên GTLN đạt tại đầu mút phải: y(2) = (4 - 1)/(2 + 1) = 1; còn GTNN là y(0) = -1.\nBước 3: Vậy giá trị lớn nhất là 1.\nLỗi thường gặp: kết quả -1 là GTNN y(0); kết quả 2 là hệ số a của tử số (tiệm cận ngang y = 2 không đạt được); kết quả 3 là lấy nhầm tử số của y'."
  },
  {
    "id": "M12_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Toán 12 & Bí quyết thủ khoa kỳ thi Tốt nghiệp 2026",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong không gian Oxyz, mặt phẳng (P) đi qua M(1; 2; -1) và vuông góc với đường thẳng AB với A(1; 0; 2), B(3; 2; 0) có phương trình là:",
    "options": [
      "2x + 2y - 2z - 4 = 0",
      "x + y + z - 2 = 0",
      "x + y - z + 4 = 0",
      "x + y - z - 4 = 0"
    ],
    "correctIndex": 3,
    "hint": "Vectơ pháp tuyến của (P) là AB = (2; 2; -2) = 2(1; 1; -1).",
    "explanation": "Bước 1: Kiến thức nền: mặt phẳng vuông góc với đường thẳng AB nhận vectơ AB làm vectơ pháp tuyến. AB = (3 - 1; 2 - 0; 0 - 2) = (2; 2; -2) = 2(1; 1; -1), chọn n = (1; 1; -1).\nBước 2: Phương trình qua M(1; 2; -1): 1(x - 1) + 1(y - 2) - 1(z + 1) = 0 ⇔ x + y - z - 4 = 0.\nBước 3: Kiểm tra bằng cách thay M: 1 + 2 + 1 - 4 = 0 đúng.\nLỗi thường gặp: 2x + 2y - 2z - 4 = 0 có đúng vectơ pháp tuyến nhưng không đi qua M (thay vào ra 4 ≠ 0); x + y - z + 4 = 0 sai hằng số; x + y + z - 2 = 0 sai dấu của z."
  },
  {
    "id": "M12_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Toán 12 & Bí quyết thủ khoa kỳ thi Tốt nghiệp 2026",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho ∫[0→1] (2x + 1)/(x + 1) dx = a + b·ln(2) với a, b ∈ ℤ. Giá trị của a + b bằng:",
    "options": [
      "2",
      "1",
      "3",
      "0"
    ],
    "correctIndex": 1,
    "hint": "Chia tử cho mẫu: (2x + 1)/(x + 1) = 2 - 1/(x + 1).",
    "explanation": "Bước 1: Kiến thức nền: với phân thức bậc nhất trên bậc nhất, tách phần nguyên: (2x + 1)/(x + 1) = (2(x + 1) - 1)/(x + 1) = 2 - 1/(x + 1).\nBước 2: I = [2x - ln|x + 1|] từ 0 đến 1 = (2 - ln 2) - (0 - ln 1) = 2 - ln 2. So sánh với a + b·ln 2 ta được a = 2, b = -1.\nBước 3: Vậy a + b = 2 + (-1) = 1.\nLỗi thường gặp: kết quả 3 là lấy b = +1 (quên dấu trừ trước ln 2); kết quả 2 chỉ là a; kết quả 0 là lấy a = 1 hoặc nhầm tách phân thức.\nKiểm tra: 2 - ln 2 ≈ 2 - 0,693 = 1,307; hàm (2x + 1)/(x + 1) tăng từ 1 đến 1,5 trên [0; 1] nên tích phân nằm giữa 1 và 1,5; giá trị 1,307 thỏa."
  },
  {
    "id": "M12_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Toán 12 & Bí quyết thủ khoa kỳ thi Tốt nghiệp 2026",
    "category": "exam",
    "difficulty": "hard",
    "question": "Có bao nhiêu giá trị nguyên của m ∈ [-10; 10] để hàm số y = x³ - 3x² + mx + 2 có hai điểm cực trị?",
    "options": [
      "14",
      "10",
      "13",
      "12"
    ],
    "correctIndex": 2,
    "hint": "y' = 3x² - 6x + m = 0 có 2 nghiệm phân biệt ⇔ Δ' = 9 - 3m > 0 ⇔ m < 3.",
    "explanation": "Bước 1: Kiến thức nền: hàm bậc ba có hai điểm cực trị khi y' = 0 có hai nghiệm phân biệt, tức Δ' > 0.\nBước 2: y' = 3x² - 6x + m có Δ' = (-3)² - 3m = 9 - 3m > 0 ⇔ m < 3. Kết hợp m nguyên và m ∈ [-10; 10] ta được m ∈ {-10; -9; ...; 2}.\nBước 3: Số giá trị nguyên là 2 - (-10) + 1 = 13.\nLỗi thường gặp: kết quả 14 là lấy cả m = 3 (khi đó Δ' = 0, y' có nghiệm kép nên hàm đơn điệu, không có cực trị); kết quả 10 hoặc 12 là đếm sai số phần tử.\nMẹo: số số nguyên từ p đến q là q - p + 1."
  },
  {
    "id": "M12_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Toán 12 & Bí quyết thủ khoa kỳ thi Tốt nghiệp 2026",
    "category": "exam",
    "difficulty": "hard",
    "question": "Diện tích hình phẳng giới hạn bởi hai đường y = x³ - x và y = 3x bằng:",
    "options": [
      "8",
      "12",
      "16",
      "4"
    ],
    "correctIndex": 0,
    "hint": "x³ - x = 3x ⇔ x³ - 4x = 0 có nghiệm x = -2, 0, 2.",
    "explanation": "Bước 1: Kiến thức nền: S = ∫|f(x) - g(x)|dx giữa các nghiệm liên tiếp của f(x) = g(x). x³ - x = 3x ⇔ x³ - 4x = 0 ⇔ x = -2, 0, 2.\nBước 2: Hàm |x³ - 4x| là hàm chẵn (x³ - 4x là hàm lẻ) và trên [0; 2] có 4x - x³ ≥ 0, nên S = 2∫[0→2] (4x - x³)dx = 2[2x² - x⁴/4] từ 0 đến 2 = 2(8 - 4) = 8.\nBước 3: Lỗi thường gặp: kết quả 4 là chỉ tính một nửa [0; 2]; kết quả 16 là nhân đôi nhầm; kết quả 0 sẽ xảy ra nếu bỏ giá trị tuyệt đối vì hàm lẻ triệt tiêu trên [-2; 2].\nMẹo: hai phần diện tích đối xứng qua gốc O nên bằng nhau."
  },
  {
    "id": "M12_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết Toán 12 & Bí quyết thủ khoa kỳ thi Tốt nghiệp 2026",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho hai biến cố A, B với P(A) = 0.4, P(B|A) = 0.5 và P(B|A') = 0.25. Giá trị của P(A|B) bằng:",
    "options": [
      "5/7",
      "4/7",
      "2/7",
      "3/7"
    ],
    "correctIndex": 1,
    "hint": "Tính P(B) theo công thức xác suất toàn phần rồi áp dụng công thức Bayes.",
    "explanation": "Bước 1: Kiến thức nền: xác suất toàn phần P(B) = P(A)·P(B|A) + P(A')·P(B|A'), với P(A') = 1 - 0.4 = 0.6.\nBước 2: P(B) = 0.4·0.5 + 0.6·0.25 = 0.20 + 0.15 = 0.35. Công thức Bayes: P(A|B) = P(A)·P(B|A)/P(B) = 0.20/0.35 = 20/35 = 4/7.\nBước 3: Lỗi thường gặp: kết quả 3/7 là xác suất của nhánh A' (0.15/0.35), tức P(A'|B) = 1 - 4/7; kết quả 5/7 và 2/7 do tính sai tử số hoặc mẫu số.\nKiểm tra: P(A|B) + P(A'|B) = 4/7 + 3/7 = 1.\nKiểm tra bằng số: giả sử 1000 phép thử, A xảy ra 400 lần, trong đó B xảy ra 200 lần; A' xảy ra 600 lần, trong đó B xảy ra 150 lần. Tổng B = 350 nên P(A|B) = 200/350 = 4/7."
  }
];

export const getQuestionsByWeekMath12 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_MATH12.filter(q => q.week === num);
};

export const getFilteredQuestionsMath12 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_MATH12];
  if (semester && semester !== 'all') {
    list = list.filter(q => q.semester === parseInt(semester, 10));
  }
  if (stage && stage !== 'all') {
    list = list.filter(q => q.stage === parseInt(stage, 10));
  }
  if (category && category !== 'all') {
    list = list.filter(q => q.category === category);
  }
  if (difficulty && difficulty !== 'all') {
    list = list.filter(q => q.difficulty === difficulty);
  }
  return list.slice(0, count);
};
