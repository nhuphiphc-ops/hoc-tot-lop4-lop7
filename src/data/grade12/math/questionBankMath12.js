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
      "(0; +∞)",
      "(0; 2)",
      "(-∞; 2)",
      "(-∞; 0) và (2; +∞)"
    ],
    "correctIndex": 3,
    "hint": "Tính đạo hàm y' = 3x² - 6x và xét dấu.",
    "explanation": "y' = 3x(x - 2) > 0 ⇔ x < 0 hoặc x > 2. Do đó hàm số đồng biến trên (-∞; 0) và (2; +∞)."
  },
  {
    "id": "M12_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính đơn điệu và các khoảng đồng biến, nghịch biến của hàm số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hàm số y = (2x - 1)/(x + 1) đồng biến trên khoảng nào sau đây?",
    "options": [
      "(-∞; 1)",
      "(-∞; -1) và (-1; +∞)",
      "(-∞; -1) ∪ (-1; +∞)",
      "(-∞; +∞)"
    ],
    "correctIndex": 1,
    "hint": "D = ℝ \\ {-1}. y' = [2(1) - (-1)(1)]/(x + 1)² = 3/(x+1)² > 0.",
    "explanation": "Đạo hàm y' = 3/(x + 1)² > 0 ∀x ≠ -1 nên hàm số đồng biến trên từng khoảng (-∞; -1) và (-1; +∞)."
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
      "(0; +∞)",
      "(-∞; -1) và (0; 1)",
      "(-1; 1)",
      "(-1; 0) và (1; +∞)"
    ],
    "correctIndex": 3,
    "hint": "y' = -4x³ + 4x = -4x(x² - 1).",
    "explanation": "y' < 0 ⇔ -4x(x - 1)(x + 1) < 0 ⇔ x ∈ (-1; 0) ∪ (1; +∞)."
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
      "1",
      "2",
      "4",
      "3"
    ],
    "correctIndex": 1,
    "hint": "(x - 1)² ≥ 0 không đổi dấu, xét dấu (x + 3)(x - 4).",
    "explanation": "f'(x) > 0 ⇔ (x + 3)(x - 4) > 0 ⇔ x < -3 hoặc x > 4 (với x ≠ 1). Hàm số đồng biến trên 2 khoảng (-∞; -3) và (4; +∞)."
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
      "Không có m thỏa mãn",
      "m ≥ 1",
      "m ∈ ℝ",
      "m ≤ -1"
    ],
    "correctIndex": 0,
    "hint": "y' = 3x² - 6mx + 3(m² - 1). Yêu cầu Δ' ≤ 0.",
    "explanation": "Δ' = 9m² - 9(m² - 1) = 9 > 0 với mọi m. Do đó y' = 0 luôn có 2 nghiệm phân biệt, không tồn tại m để hàm đồng biến trên ℝ."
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
      "-1 < m < 2",
      "-1 ≤ m < 2",
      "m < 2",
      "m > 2"
    ],
    "correctIndex": 1,
    "hint": "y' = (m - 2)/(x + m)² < 0 và điều kiện xác định -m ≤ 1.",
    "explanation": "y' = (m - 2)/(x + m)² < 0 ⇔ m < 2. Hàm số xác định trên (1; +∞) khi -m ∉ (1; +∞) ⇔ -m ≤ 1 ⇔ m ≥ -1. Kết hợp lại ta được -1 ≤ m < 2."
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
      "(-∞; 0)",
      "(-2; 2)",
      "(0; 2)",
      "(-2; 0)"
    ],
    "correctIndex": 3,
    "hint": "Tập xác định [-2; 2]. y' = -x / √(4 - x²).",
    "explanation": "y' > 0 ⇔ -x > 0 ⇔ x < 0. Kết hợp TXĐ suy ra khoảng đồng biến là (-2; 0)."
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
      "(-2; 0) và (0; 2)",
      "(-2; 2)",
      "(-∞; -2) và (2; +∞)",
      "(-∞; 0)"
    ],
    "correctIndex": 0,
    "hint": "y' = 1 - 4/x² = (x² - 4)/x².",
    "explanation": "y' < 0 ⇔ x² - 4 < 0 (x ≠ 0) ⇔ x ∈ (-2; 0) ∪ (0; 2)."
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
      "x ∈ (-√5; -1)",
      "x ∈ (√3; √5)",
      "x ∈ (√5; +∞)",
      "x ∈ (1; √5)"
    ],
    "correctIndex": 1,
    "hint": "g'(x) = 2x·f'(x² - 2) > 0 với f'(u) > 0 ⇔ 1 < u < 3.",
    "explanation": "Với x > 0, g'(x) > 0 ⇔ f'(x² - 2) > 0 ⇔ 1 < x² - 2 < 3 ⇔ 3 < x² < 5 ⇔ √3 < x < √5."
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
    "hint": "y' = 3x² - 6x + m ≥ 0 ∀x ⇔ Δ' = 9 - 3m ≤ 0 ⇔ m ≥ 3.",
    "explanation": "m ∈ {3, 4, 5} có 3 giá trị nguyên thỏa mãn."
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
      "x = -1",
      "x = 1",
      "y = 0"
    ],
    "correctIndex": 2,
    "hint": "y' = 3x² - 3 = 0 ⇔ x = ±1.",
    "explanation": "y'(1) = 0 và y' đổi dấu từ âm sang dương qua x = 1 nên x = 1 là điểm cực tiểu."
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
      "y = 3",
      "y = -1"
    ],
    "correctIndex": 2,
    "hint": "y' = -3x² + 6x = 0 ⇔ x = 0 hoặc x = 2.",
    "explanation": "Tại x = 2 hàm đạt cực đại với y(2) = -(8) + 3(4) - 1 = 3."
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
      "0",
      "3",
      "2",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Hàm trùng phương có ab = 1(-2) = -2 < 0.",
    "explanation": "Vì a.b < 0 nên đồ thị hàm số có đúng 3 điểm cực trị."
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
      "5",
      "2√5",
      "2√2",
      "4"
    ],
    "correctIndex": 1,
    "hint": "Hai điểm cực trị A(-1; 3) và B(1; -1).",
    "explanation": "AB = √[(1 - (-1))² + (-1 - 3)²] = √[4 + 16] = √20 = 2√5."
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
      "|m| > 1",
      "|m| < 1",
      "m < -1",
      "m > 1"
    ],
    "correctIndex": 0,
    "hint": "y' = 3x² - 6mx + 3. Cần Δ' = 9m² - 9 > 0.",
    "explanation": "9(m² - 1) > 0 ⇔ m² > 1 ⇔ |m| > 1."
  },
  {
    "id": "M12_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cực trị của hàm số và điểm uốn",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương trình đường thẳng đi qua hai điểm cực trị của y = x³ - 3x² - 9x + 1 là:",
    "options": [
      "y = -8x - 2",
      "y = -6x + 1",
      "y = 8x + 2",
      "y = -8x + 2"
    ],
    "correctIndex": 0,
    "hint": "Lấy y chia cho y' lấy phần dư.",
    "explanation": "y = (x/3 - 1/3)y' + (-8x - 2). Vậy phương trình đường thẳng qua 2 cực trị là y = -8x - 2."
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
      "I(-1; -2)",
      "I(0; 2)",
      "I(2; -2)",
      "I(1; 0)"
    ],
    "correctIndex": 3,
    "hint": "y'' = 6x - 6 = 0 ⇔ x = 1.",
    "explanation": "Với x = 1 thì y = 1 - 3 + 2 = 0. Tọa độ điểm uốn là I(1; 0)."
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
      "m = √2",
      "m = 1/2",
      "m = 2",
      "m = 1"
    ],
    "correctIndex": 3,
    "hint": "Tam giác cực trị vuông cân khi b³ + 8a = 0 ⇔ (-2m)³ + 8(1) = 0.",
    "explanation": "-8m³ + 8 = 0 ⇔ m³ = 1 ⇔ m = 1."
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
      "3",
      "4",
      "5",
      "2"
    ],
    "correctIndex": 2,
    "hint": "Số cực trị của y = |f(x)| bằng số cực trị của f(x) + số nghiệm đơn của f(x)=0.",
    "explanation": "f(x) = x³ - 3x có 2 cực trị và 3 nghiệm đơn (x=0, ±√3). Tổng số cực trị là 2 + 3 = 5."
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
      "1",
      "0",
      "2",
      "3"
    ],
    "correctIndex": 0,
    "hint": "x = 0 nghiệm bội chẵn không đổi dấu. Xét đổi dấu tại x = -2 và x = 1.",
    "explanation": "Bảng xét dấu f'(x): qua x = -2 đổi dấu (+) sang (-): Cực đại; qua x = 1 đổi dấu (-) sang (+): Cực tiểu. Có 1 điểm cực đại."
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
      "9",
      "7",
      "3",
      "5"
    ],
    "correctIndex": 1,
    "hint": "y' = 3x² - 3 = 0 ⇔ x = 1 ∈ [0; 2].",
    "explanation": "y(0) = 5; y(1) = 3; y(2) = 8 - 6 + 5 = 7. Max = 7 tại x = 2."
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
      "1/2",
      "-1/2",
      "-1",
      "0"
    ],
    "correctIndex": 2,
    "hint": "y' = 2/(x + 1)² > 0 (đồng biến).",
    "explanation": "Hàm đồng biến nên min đạt tại x = 0: y(0) = -1."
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
      "2",
      "5",
      "8",
      "4"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng bất đẳng thức Cô-si: x + 4/x ≥ 2√(x . 4/x) = 4.",
    "explanation": "Dấu bằng xảy ra khi x = 4/x ⇔ x = 2. Min = 4."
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
      "√10",
      "4",
      "2√2",
      "2"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng bất đẳng thức Bunhiacopxki hoặc đạo hàm.",
    "explanation": "y² ≤ (1² + 1²)(x - 1 + 5 - x) = 2 . 4 = 8 ⇔ y ≤ 2√2 tại x = 3."
  },
  {
    "id": "M12_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm m để giá trị lớn nhất của hàm số y = x³ - 3x + m trên [0; 2] bằng 10.",
    "options": [
      "m = 5",
      "m = 3",
      "m = 7",
      "m = 8"
    ],
    "correctIndex": 3,
    "hint": "Max trên [0; 2] đạt tại x = 2: y(2) = 2 + m = 10.",
    "explanation": "Trên [0; 2], y' = 3x² - 3 = 0 ⇔ x = 1. Ta có y(0) = m, y(1) = m - 2, y(2) = m + 2. Vậy max = m + 2 = 10 ⇔ m = 8."
  },
  {
    "id": "M12_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "category": "application",
    "difficulty": "medium",
    "question": "Một người muốn rào một khu đất hình chữ nhật có một cạnh giáp bờ tường với chiều dài lưới rào 40m. Diện tích lớn nhất có thể rào được là:",
    "options": [
      "150 m²",
      "200 m²",
      "100 m²",
      "400 m²"
    ],
    "correctIndex": 1,
    "hint": "Gọi 2 cạnh vuông góc với tường là x (x > 0). Cạnh còn lại là 40 - 2x.",
    "explanation": "S = x(40 - 2x) = -2x² + 40x đạt Max tại x = 10: S_max = 10(20) = 200 m²."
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
      "1",
      "3/4",
      "1/2",
      "1/4"
    ],
    "correctIndex": 2,
    "hint": "sin⁴x + cos⁴x = 1 - 1/2 sin²(2x).",
    "explanation": "Vì 0 ≤ sin²(2x) ≤ 1 nên Min = 1 - 1/2(1) = 1/2 tại 2x = π/2."
  },
  {
    "id": "M12_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "category": "application",
    "difficulty": "hard",
    "question": "Tìm GTNN của y = x⁴ - 4x² + 5 trên [-1; 2].",
    "options": [
      "0",
      "5",
      "2",
      "1"
    ],
    "correctIndex": 3,
    "hint": "Đặt t = x² (0 ≤ t ≤ 4). y = t² - 4t + 5.",
    "explanation": "y = (t - 2)² + 1 ≥ 1. Đạt min = 1 khi t = 2 ⇔ x = ±√2 ∈ [-1; 2]."
  },
  {
    "id": "M12_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm giá trị lớn nhất M của hàm số y = (2x + 1)/(x - 2) trên [3; 5].",
    "options": [
      "M = 3",
      "M = 7",
      "M = 11/3",
      "M = 5"
    ],
    "correctIndex": 1,
    "hint": "y' = -5/(x - 2)² < 0 (nghịch biến).",
    "explanation": "Hàm nghịch biến nên Max đạt tại x = 3: y(3) = (6 + 1)/(3 - 2) = 7."
  },
  {
    "id": "M12_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tổng giá trị lớn nhất và giá trị nhỏ nhất của y = x + 1/x trên [1/2; 2] là:",
    "options": [
      "9/2",
      "7/2",
      "5",
      "4"
    ],
    "correctIndex": 0,
    "hint": "Max = y(1/2) = y(2) = 5/2. Min = y(1) = 2.",
    "explanation": "Tổng M + m = 5/2 + 2 = 9/2."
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
      "x = -3",
      "y = -3",
      "y = -1/3",
      "y = 2"
    ],
    "correctIndex": 3,
    "hint": "Tính giới hạn lim(x→±∞) (2x - 1)/(x + 3).",
    "explanation": "lim(x→±∞) (2x - 1)/(x + 3) = 2/1 = 2, nên đồ thị có tiệm cận ngang y = 2."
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
      "x = 4",
      "x = -4",
      "x = -2/3",
      "y = 3"
    ],
    "correctIndex": 0,
    "hint": "Tìm nghiệm của mẫu thức x - 4 = 0 mà không làm tử thức bằng 0.",
    "explanation": "Tại x = 4, mẫu bằng 0 và tử bằng 14 ≠ 0, lim(x→4⁺) y = +∞ nên x = 4 là tiệm cận đứng."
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
      "y = x - 2",
      "y = x - 3",
      "y = 2x - 1"
    ],
    "correctIndex": 1,
    "hint": "Chia đa thức tử cho mẫu: (x² - 3x + 4)/(x - 1) = ax + b + c/(x - 1).",
    "explanation": "Ta có (x² - 3x + 4)/(x - 1) = x - 2 + 2/(x - 1). Khi x → ±∞, 2/(x - 1) → 0 nên tiệm cận xiên là y = x - 2."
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
      "3",
      "2",
      "0",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Rút gọn phân thức với x ≠ ±1 trước khi kết luận tiệm cận đứng.",
    "explanation": "Với x ≠ ±1, y = 1/(x - 1). Do đó đồ thị có 1 tiệm cận đứng x = 1 (không có x = -1) và 1 tiệm cận ngang y = 0. Tổng cộng có 2 đường tiệm cận."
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
      "y = 2x - 1",
      "y = 2x + 3",
      "y = x - 3",
      "y = 2x - 3"
    ],
    "correctIndex": 3,
    "hint": "Thực hiện phép chia (2x² + x - 1) cho (x + 2).",
    "explanation": "2x² + x - 1 = (x + 2)(2x - 3) + 5, nên y = 2x - 3 + 5/(x + 2). Tiệm cận xiên là y = 2x - 3."
  },
  {
    "id": "M12_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Đường tiệm cận đứng, tiệm cận ngang và tiệm cận xiên",
    "category": "application",
    "difficulty": "medium",
    "question": "Số đường tiệm cận ngang của đồ thị hàm số y = √(x² + 1) / (x - 1) là:",
    "options": [
      "2",
      "1",
      "0",
      "3"
    ],
    "correctIndex": 0,
    "hint": "Tính riêng lim khi x → +∞ và lim khi x → -∞.",
    "explanation": "Khi x → +∞: y → 1. Khi x → -∞: √(x² + 1) ≈ -x nên y → -1. Vậy có 2 tiệm cận ngang là y = 1 và y = -1."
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
      "m = 3",
      "m = 1",
      "m = 2",
      "m = -3"
    ],
    "correctIndex": 0,
    "hint": "Tiệm cận ngang của đồ thị là y = m.",
    "explanation": "Đồ thị hàm số có tiệm cận ngang y = m. Đường thẳng này đi qua A(1; 3) khi và chỉ khi m = 3."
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
      "I(-1; -5)",
      "I(-1; 3)",
      "I(1; 3)",
      "I(3; -1)"
    ],
    "correctIndex": 1,
    "hint": "Tìm phương trình tiệm cận đứng x = x₀ và tiệm cận ngang y = y₀.",
    "explanation": "Tiệm cận đứng x = -1 và tiệm cận ngang y = 3 cắt nhau tại tâm đối xứng I(-1; 3)."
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
      "m = 1",
      "m = 2",
      "m = -3",
      "m = 3"
    ],
    "correctIndex": 3,
    "hint": "Đồ thị không có tiệm cận đứng khi tử thức chia hết cho (x - 1).",
    "explanation": "Tử thức nhận x = 1 làm nghiệm khi 1² - m(1) + 2 = 0 ⇔ m = 3. Khi đó y = x - 2 (với x ≠ 1), không có tiệm cận đứng."
  },
  {
    "id": "M12_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Đường tiệm cận đứng, tiệm cận ngang và tiệm cận xiên",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khoảng cách từ gốc tọa độ O(0; 0) đến đường tiệm cận xiên của đồ thị y = (x² + 2x + 3)/(x + 1) bằng:",
    "options": [
      "1",
      "√2",
      "1/2",
      "√2 / 2"
    ],
    "correctIndex": 3,
    "hint": "Tìm phương trình tiệm cận xiên y = ax + b rồi dùng công thức d(O, Δ) = |c|/√(a² + 1).",
    "explanation": "Ta có y = x + 1 + 2/(x + 1) nên tiệm cận xiên là x - y + 1 = 0. Khoảng cách d(O, Δ) = |1|/√(1² + (-1)²) = 1/√2 = √2 / 2."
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
      "I(-1; 0)",
      "I(0; -2)",
      "I(1; 0)",
      "I(1; 2)"
    ],
    "correctIndex": 2,
    "hint": "Tâm đối xứng của đồ thị hàm bậc ba là điểm uốn thỏa mãn y'' = 0.",
    "explanation": "y' = 3x² - 6x + 4, y'' = 6x - 6 = 0 ⇔ x = 1. Khi đó y(1) = 1 - 3 + 4 - 2 = 0. Vậy tâm đối xứng là I(1; 0)."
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
      "2",
      "3",
      "-3",
      "3/2"
    ],
    "correctIndex": 1,
    "hint": "Giao điểm với trục tung ứng với x = 0.",
    "explanation": "Thay x = 0 vào hàm số ta được y = (0 - 3)/(0 - 1) = 3."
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
      "0",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Giải phương trình hoành độ giao điểm x³ - 3x + 1 = 1.",
    "explanation": "x³ - 3x = 0 ⇔ x(x² - 3) = 0 có 3 nghiệm phân biệt x = 0, x = √3, x = -√3 nên có 3 giao điểm."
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
      "-2",
      "2",
      "4",
      "0"
    ],
    "correctIndex": 0,
    "hint": "Điểm (1; -2) thuộc đồ thị nên y(1) = a + b + c + d.",
    "explanation": "Vì đồ thị đi qua điểm cực tiểu (1; -2) nên y(1) = a + b + c + d = -2."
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
      "1",
      "0",
      "3",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Giải phương trình (2x + 1)/(x - 1) = x + 1 với điều kiện x ≠ 1.",
    "explanation": "2x + 1 = (x + 1)(x - 1) = x² - 1 ⇔ x² - 2x - 2 = 0. Phương trình có Δ' = 1 + 2 = 3 > 0 và x = 1 không là nghiệm nên có 2 giao điểm."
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
    "hint": "Công thức tiếp tuyến: y = y'(x₀)(x - x₀) + y(x₀).",
    "explanation": "Tại x₀ = 1: y(1) = 2, y'(x) = 3x² - 2 ⇒ y'(1) = 1. Tiếp tuyến là y = 1(x - 1) + 2 = x + 1."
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
      "2",
      "0",
      "6",
      "4"
    ],
    "correctIndex": 0,
    "hint": "Từ tiệm cận ngang suy ra a = 2, tiệm cận đứng suy ra c = -1.",
    "explanation": "TCN y = a = 2; TCĐ x = -c = 1 ⇒ c = -1. Thay A(2; 5): (4 + b)/(2 - 1) = 5 ⇒ b = 1. Vậy a + b + c = 2 + 1 - 1 = 2."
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
      "-2 ≤ m ≤ 2",
      "-2 < m < 2",
      "0 < m < 2",
      "m > 2"
    ],
    "correctIndex": 1,
    "hint": "Tìm giá trị cực đại y_CĐ và cực tiểu y_CT của f(x) = x³ - 3x² + 2.",
    "explanation": "f'(x) = 3x² - 6x = 0 ⇔ x = 0 hoặc x = 2. f(0) = 2 (CĐ), f(2) = -2 (CT). Phương trình có 3 nghiệm phân biệt khi -2 < m < 2."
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
      "3",
      "-4",
      "-3",
      "5"
    ],
    "correctIndex": 2,
    "hint": "Tính y' = 0 rồi áp dụng định lí Vi-ét cho phương trình tử thức bằng 0.",
    "explanation": "y' = [(2x + 2)(x + 1) - (x² + 2x + 5)]/(x + 1)² = (x² + 2x - 3)/(x + 1)². Phương trình x² + 2x - 3 = 0 có x₁.x₂ = -3."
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
      "I(2; -1)",
      "I(-2; 1)",
      "I(-2; 3)"
    ],
    "correctIndex": 0,
    "hint": "Viết y = ax + b + c/(x + 2), tâm đối xứng là giao của x = -2 và y = ax + b.",
    "explanation": "Ta có (x² + 3x + 3)/(x + 2) = x + 1 + 1/(x + 2). TCĐ x = -2, TCX y = x + 1. Giao điểm I có x = -2, y = -2 + 1 = -1, tức I(-2; -1)."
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
      "21 m/s",
      "18 m/s",
      "9 m/s"
    ],
    "correctIndex": 1,
    "hint": "Vận tốc v(t) = s'(t). Tìm GTLN của v(t) trên [0; 5].",
    "explanation": "v(t) = s'(t) = -3t² + 12t + 9. Ta có v'(t) = -6t + 12 = 0 ⇔ t = 2 ∈ [0; 5]. v(0) = 9, v(2) = -12 + 24 + 9 = 21, v(5) = -6. Vậy v_max = 21 m/s."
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
    "hint": "Nửa chu vi x + y = 12, diện tích S = x(12 - x).",
    "explanation": "S(x) = 12x - x² (0 < x < 12). S'(x) = 12 - 2x = 0 ⇔ x = 6. Khi đó S_max = 6 × 6 = 36 cm²."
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
      "1.5 cm",
      "2 cm",
      "4 cm",
      "3 cm"
    ],
    "correctIndex": 1,
    "hint": "Thể tích V(x) = x(12 - 2x)² với 0 < x < 6.",
    "explanation": "V(x) = 4x(6 - x)² = 4(x³ - 12x² + 36x). V'(x) = 4(3x² - 24x + 36) = 0 ⇔ x = 2 (nhận) hoặc x = 6 (loại). Vậy x = 2 cm."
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
      "40",
      "10",
      "25",
      "20"
    ],
    "correctIndex": 3,
    "hint": "Chi phí trung bình c(x) = C(x)/x = x + 20 + 400/x.",
    "explanation": "c'(x) = 1 - 400/x² = 0 ⇔ x = 20 (vì x > 0). Tại x = 20, chi phí trung bình nhỏ nhất bằng 60 triệu đồng/sản phẩm."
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
      "20 m",
      "10 m",
      "25 m",
      "15 m"
    ],
    "correctIndex": 0,
    "hint": "Gọi 2 cạnh vuông góc tường là x, cạnh song song là y = 200/x. Chu vi lưới L = 2x + 200/x.",
    "explanation": "L'(x) = 2 - 200/x² = 0 ⇔ x = 10 m. Khi đó cạnh song song với tường là y = 200/10 = 20 m."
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
      "1 giờ",
      "2 giờ",
      "2.5 giờ",
      "4 giờ"
    ],
    "correctIndex": 1,
    "hint": "Tính đạo hàm C'(t) và giải phương trình C'(t) = 0 với t > 0.",
    "explanation": "C'(t) = 5(4 - t²)/(t² + 4)² = 0 ⇔ t = 2 giờ (vì t > 0). C'(t) đổi dấu từ + sang - qua t = 2 nên nồng độ đạt cực đại tại t = 2 giờ."
  },
  {
    "id": "M12_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng đạo hàm giải bài toán thực tế & tối ưu hóa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một công ty bán x chiếc áo với giá p(x) = 300 - 0.5x (nghìn đồng/chiếc) và chi phí sản xuất C(x) = 100x + 2000 (nghìn đồng). Để lợi nhuận tối đa, công ty cần bán bao nhiêu chiếc áo?",
    "options": [
      "100 chiếc",
      "300 chiếc",
      "150 chiếc",
      "200 chiếc"
    ],
    "correctIndex": 3,
    "hint": "Lợi nhuận L(x) = x·p(x) - C(x).",
    "explanation": "L(x) = x(300 - 0.5x) - (100x + 2000) = -0.5x² + 200x - 2000. L'(x) = -x + 200 = 0 ⇔ x = 200 chiếc."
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
      "2π√2",
      "2π",
      "π",
      "3π"
    ],
    "correctIndex": 1,
    "hint": "S_tp = 2πr² + 2πrh = 6π ⇒ h = (3 - r²)/r. Thể tích V = πr²h = π(3r - r³).",
    "explanation": "V'(r) = π(3 - 3r²) = 0 ⇔ r = 1 (vì r > 0). Khi đó h = 2 và V_max = π(1²)(2) = 2π."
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
      "5 cm",
      "10 cm",
      "4 cm",
      "2.5 cm"
    ],
    "correctIndex": 0,
    "hint": "πr²h = 250π ⇒ h = 250/r². S_tp = 2πr² + 500π/r.",
    "explanation": "S'(r) = 4πr - 500π/r² = 0 ⇔ r³ = 125 ⇔ r = 5 cm."
  },
  {
    "id": "M12_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng đạo hàm giải bài toán thực tế & tối ưu hóa",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một bể chứa nước hình hộp chữ nhật không nắp đáy vuông có thể tích 32 m³. Diện tích toàn phần nhỏ nhất của bể là:",
    "options": [
      "24 m²",
      "64 m²",
      "36 m²",
      "48 m²"
    ],
    "correctIndex": 3,
    "hint": "Đáy vuông cạnh x, chiều cao h = 32/x². S_tp = x² + 4xh = x² + 128/x.",
    "explanation": "S'(x) = 2x - 128/x² = 0 ⇔ x³ = 64 ⇔ x = 4 m. Khi đó S_min = 4² + 128/4 = 16 + 32 = 48 m²."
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
      "Vectơ AC'",
      "Vectơ CA'"
    ],
    "correctIndex": 2,
    "hint": "Quy tắc hình hộp: ba vectơ chung gốc A dọc theo 3 cạnh có tổng là vectơ đường chéo xuất phát từ A.",
    "explanation": "Theo quy tắc hình hộp trong không gian, AB + AD + AA' = AC'."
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
      "0°",
      "90°",
      "45°",
      "60°"
    ],
    "correctIndex": 1,
    "hint": "Vectơ A'D' cùng hướng và bằng vectơ AD.",
    "explanation": "Vì A'D' = AD và AB ⊥ AD nên góc giữa hai vectơ AB và A'D' bằng 90°."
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
      "6",
      "-6",
      "12",
      "6√3"
    ],
    "correctIndex": 0,
    "hint": "Sử dụng công thức a·b = |a|·|b|·cos(a, b).",
    "explanation": "a·b = 3 × 4 × cos(60°) = 12 × (1/2) = 6."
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
      "MB + MC + MD = 3MG",
      "MA + MB + MC = 3MG",
      "AB + AC + AD = 2AG"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng tính chất trọng tâm G của tam giác BCD.",
    "explanation": "Vì G là trọng tâm tam giác BCD nên GB + GC + GD = 0, suy ra MB + MC + MD = 3MG với mọi điểm M."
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
      "a√3",
      "2a",
      "3a",
      "a√2"
    ],
    "correctIndex": 0,
    "hint": "AB + AD + AA' = AC', chính là đường chéo hình lập phương.",
    "explanation": "|u| = |AC'| = √(a² + a² + a²) = a√3."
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
      "a²",
      "-a²/2",
      "a²√3/2",
      "a²/2"
    ],
    "correctIndex": 3,
    "hint": "Tam giác ABC đều nên góc (AB, AC) = 60°.",
    "explanation": "AB·AC = |AB|·|AC|·cos(60°) = a·a·(1/2) = a²/2."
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
      "90°",
      "60°",
      "120°",
      "45°"
    ],
    "correctIndex": 0,
    "hint": "Tính tích vô hướng AB·CD = AB·(AD - AC).",
    "explanation": "AB·CD = AB·AD - AB·AC = a²/2 - a²/2 = 0 ⇒ AB ⊥ CD. Vậy góc giữa chúng bằng 90°."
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
      "90°",
      "45°",
      "120°",
      "60°"
    ],
    "correctIndex": 2,
    "hint": "DA' = CB' = -(B'C). Xét tam giác đều ACB'.",
    "explanation": "DA' = C'B? Không, DA' cùng hướng với CB'. Trong tam giác đều ACB' (3 đường chéo các mặt bằng a√2), góc (CA, CB') = 60°, suy ra góc (AC, CB') = 180° - 60° = 120°."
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
      "√6",
      "2√3",
      "4",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Tính (a + 2b)² = |a|² + 4a·b + 4|b|².",
    "explanation": "a·b = 2·1·cos(120°) = -1. Do đó (a + 2b)² = 4 + 4(-1) + 4(1) = 4 ⇒ |a + 2b| = 2."
  },
  {
    "id": "M12_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vectơ trong không gian và các phép toán vectơ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho hình chóp S.ABCD có đáy là hình bình hành. Biết SA = 1, SB = 2, SC = 3 và góc ASB = BSC = 60°, góc ASC = 90°. Độ dài cạnh SD bằng:",
    "options": [
      "2√2",
      "√6",
      "√10",
      "√5"
    ],
    "correctIndex": 1,
    "hint": "Dùng đẳng thức SD = SA + SC - SB rồi bình phương hai vế.",
    "explanation": "Vì ABCD là hình bình hành nên SA + SC = SB + SD ⇒ SD = SA + SC - SB. Bình phương hai vế: SD² = 1 + 9 + 4 + 2(0 - 1·2·cos60° - 3·2·cos60°) = 14 + 2(-1 - 3) = 6 ⇒ SD = √6."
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
      "(2; -3; 1)",
      "(2; 3; 1)"
    ],
    "correctIndex": 2,
    "hint": "u = xi + yj + zk ⇒ u = (x; y; z).",
    "explanation": "Hệ số của i, j, k lần lượt là 2, -3, 1 nên tọa độ vectơ u là (2; -3; 1)."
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
      "(2; 3; 1)",
      "(4; 2; 2)",
      "(1; 3; -2)",
      "(2; 1; 1)"
    ],
    "correctIndex": 3,
    "hint": "Tọa độ trung điểm I = ((x_A + x_B)/2; (y_A + y_B)/2; (z_A + z_B)/2).",
    "explanation": "I = ((1+3)/2; (-2+4)/2; (3-1)/2) = (2; 1; 1)."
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
      "(1; 2; 3)",
      "(1; -2; 2)",
      "(3; 6; 6)",
      "(1; 2; 2)"
    ],
    "correctIndex": 3,
    "hint": "G = ((x_A + x_B + x_C)/3; ...).",
    "explanation": "G = ((1+2+0)/3; (2+0+4)/3; (-1+3+4)/3) = (1; 2; 2)."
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
      "0",
      "4",
      "-4",
      "-2"
    ],
    "correctIndex": 2,
    "hint": "a·b = x₁x₂ + y₁y₂ + z₁z₂.",
    "explanation": "a·b = 1·2 + (-2)·1 + 2·(-2) = 2 - 2 - 4 = -4."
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
    "hint": "|u| = √(x² + y² + z²).",
    "explanation": "|u| = √(2² + (-1)² + 2²) = √(4 + 1 + 4) = √9 = 3."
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
      "(0; 0; 5)",
      "(3; -4; 0)",
      "(3; 0; 5)",
      "(0; -4; 5)"
    ],
    "correctIndex": 1,
    "hint": "Chiếu lên mặt phẳng nào thì giữ nguyên các tọa độ thuộc mặt phẳng đó, tọa độ còn lại bằng 0.",
    "explanation": "Hình chiếu của M(3; -4; 5) lên (Oxy) có z = 0, giữ nguyên x, y nên là (3; -4; 0)."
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
      "m = 4",
      "m = 2",
      "m = -2",
      "m = 1"
    ],
    "correctIndex": 1,
    "hint": "a ⊥ b ⇔ a·b = 0.",
    "explanation": "a·b = 1·2 + 2·(-3) + m·2 = 2 - 6 + 2m = 0 ⇔ 2m = 4 ⇔ m = 2."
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
      "(4; 3; 1)",
      "(2; 1; -7)",
      "(-2; -1; 7)",
      "(-2; 1; 7)"
    ],
    "correctIndex": 2,
    "hint": "ABCD là hình bình hành ⇔ AB = DC.",
    "explanation": "AB = (2; 2; -3). Gọi D(x; y; z), ta có DC = (-x; 1 - y; 4 - z). Suy ra -x = 2 ⇒ x = -2; 1 - y = 2 ⇒ y = -1; 4 - z = -3 ⇒ z = 7. Vậy D(-2; -1; 7)."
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
      "1/3",
      "-4/9",
      "2/3",
      "4/9"
    ],
    "correctIndex": 3,
    "hint": "cos(a, b) = (a·b) / (|a|·|b|).",
    "explanation": "a·b = 1·2 + 2·2 + 2·(-1) = 4. |a| = √(1+4+4) = 3, |b| = √(4+4+1) = 3. Vậy cos(a, b) = 4/(3·3) = 4/9."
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
      "(-2; -3; 4)",
      "(2; 0; 0)"
    ],
    "correctIndex": 0,
    "hint": "Đối xứng qua trục Ox thì giữ nguyên hoành độ x, đổi dấu tung độ y và cao độ z.",
    "explanation": "Điểm đối xứng của M(2; -3; 4) qua Ox là M'(2; 3; -4)."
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
      "(-2; 1; 1)",
      "(1; 1; 1)",
      "(-2; -1; 1)",
      "(2; -1; -1)"
    ],
    "correctIndex": 0,
    "hint": "Tính từng định thức cấp 2 theo công thức [a, b] = (y₁z₂ - z₁y₂; z₁x₂ - x₁z₂; x₁y₂ - y₁x₂).",
    "explanation": "[a, b] = (0·(-1) - 2·1; 2·0 - 1·(-1); 1·1 - 0·0) = (-2; 1; 1)."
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
      "S = 1/2 |[AB, AC]|",
      "S = 1/6 |[AB, AC]|",
      "S = |[AB, AC]|",
      "S = 1/2 |AB·AC|"
    ],
    "correctIndex": 0,
    "hint": "Diện tích tam giác bằng một nửa diện tích hình bình hành dựng trên AB và AC.",
    "explanation": "Diện tích tam giác ABC bằng 1/2 độ dài tích có hướng của hai vectơ AB và AC: S = 1/2 |[AB, AC]|."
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
      "[a, b]·c = 0",
      "[a, b] = 0",
      "[a, b]·c ≠ 0",
      "a·b + b·c = 0"
    ],
    "correctIndex": 0,
    "hint": "Ba vectơ đồng phẳng khi thể tích khối hộp dựng trên chúng bằng 0.",
    "explanation": "Ba vectơ a, b, c đồng phẳng khi và chỉ khi tích hỗn tạp [a, b]·c = 0."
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
      "6",
      "√14 / 2",
      "7",
      "7/2"
    ],
    "correctIndex": 3,
    "hint": "AB = (-1; 2; 0), AC = (-1; 0; 3). Tính 1/2 |[AB, AC]|.",
    "explanation": "[AB, AC] = (6; 3; 2). S = 1/2 √(6² + 3² + 2²) = 1/2 √49 = 7/2."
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
      "20",
      "60",
      "30",
      "10"
    ],
    "correctIndex": 3,
    "hint": "V = 1/6 |[OA, OB]·OC|.",
    "explanation": "[OA, OB] = (0; 0; 12). [OA, OB]·OC = 60. Vậy V = 1/6 × 60 = 10."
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
      "3√2",
      "5",
      "3√2 / 2"
    ],
    "correctIndex": 1,
    "hint": "Diện tích hình bình hành ABCD bằng |[AB, AD]|.",
    "explanation": "AB = (1; 2; 1), AD = (2; 1; 2). [AB, AD] = (3; 0; -3) nên |[AB, AD]| = √(9 + 0 + 9) = 3√2."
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
      "m = 2",
      "m = -1",
      "m = 0",
      "m = 1"
    ],
    "correctIndex": 3,
    "hint": "Tính [AB, AC]·AD = 0.",
    "explanation": "AB = (1; 1; -1), AC = (-1; 1; 1), AD = (0; 2; m - 1). [AB, AC] = (2; 0; 2). Tích vô hướng: 2·0 + 0·2 + 2(m - 1) = 0 ⇔ m = 1."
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
      "1/3",
      "6"
    ],
    "correctIndex": 0,
    "hint": "V_hộp = |[a, b]·c|.",
    "explanation": "[a, b] = (1; -1; 1). [a, b]·c = 1·1 + (-1)·0 + 1·1 = 2. Vậy V_hộp = 2."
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
      "√6",
      "2",
      "√2",
      "√3"
    ],
    "correctIndex": 2,
    "hint": "d(M, Δ) = |[AM, u]| / |u|.",
    "explanation": "AM = (1; 2; 3), u = (1; 1; 1). [AM, u] = (-1; 2; -1) có độ dài √6. |u| = √3. Vậy d = √6 / √3 = √2."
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
      "3",
      "2√13",
      "√26 / 2",
      "√26"
    ],
    "correctIndex": 2,
    "hint": "h = 3V / S_ABC = |[AB, AC]·AD| / |[AB, AC]|.",
    "explanation": "AB = (1; -1; 1), AC = (-2; -2; -1), AD = (-1; 2; 2). [AB, AC] = (3; -1; -4), độ dài √26. |[AB, AC]·AD| = |3(-1) + (-1)(2) + (-4)(2)| = 13 ⇒ h = 13/√26 = √26 / 2."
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
      "n = (-3; 1; -5)",
      "n = (2; -3; 1)",
      "n = (2; 3; 1)",
      "n = (2; -3; -5)"
    ],
    "correctIndex": 1,
    "hint": "Mặt phẳng Ax + By + Cz + D = 0 có vectơ pháp tuyến n = (A; B; C).",
    "explanation": "Hệ số của x, y, z lần lượt là 2, -3, 1 nên một vectơ pháp tuyến của (P) là n = (2; -3; 1)."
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
      "2x - y + 3z + 1 = 0",
      "x + 2y - z + 3 = 0"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức A(x - x₀) + B(y - y₀) + C(z - z₀) = 0.",
    "explanation": "2(x - 1) - 1(y - 2) + 3(z + 1) = 0 ⇔ 2x - y + 3z + 3 = 0."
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
      "x/2 - y/3 + z/4 = 1",
      "x/2 - y/3 + z/4 = 0",
      "2x - 3y + 4z = 1",
      "x/2 + y/3 + z/4 = 1"
    ],
    "correctIndex": 0,
    "hint": "Mặt phẳng đi qua (a;0;0), (0;b;0), (0;0;c) là x/a + y/b + z/c = 1.",
    "explanation": "Thay a = 2, b = -3, c = 4 vào phương trình đoạn chắn ta được x/2 - y/3 + z/4 = 1."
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
      "y = 0",
      "x = 0",
      "z = 0",
      "y + z = 0"
    ],
    "correctIndex": 1,
    "hint": "Mọi điểm thuộc (Oyz) đều có hoành độ bằng 0.",
    "explanation": "Mặt phẳng (Oyz) đi qua O(0; 0; 0) và có vectơ pháp tuyến i = (1; 0; 0) nên có phương trình x = 0."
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
      "x + 2y - 2z = 0",
      "x + 2y - 2z + 2 = 0",
      "2x + 4y - 4z + 1 = 0",
      "x + 2y - 2z - 2 = 0"
    ],
    "correctIndex": 0,
    "hint": "Mặt phẳng trung trực đi qua trung điểm I của AB và nhận AB làm vectơ pháp tuyến.",
    "explanation": "Trung điểm I(2; 0; 1), AB = (2; 4; -4) = 2(1; 2; -2). Phương trình: 1(x - 2) + 2(y - 0) - 2(z - 1) = 0 ⇔ x + 2y - 2z = 0."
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
      "3x + z - 3 = 0",
      "x + 3z - 3 = 0",
      "3x - z - 3 = 0",
      "3x + y + z - 3 = 0"
    ],
    "correctIndex": 0,
    "hint": "Tính [AB, AC] làm vectơ pháp tuyến.",
    "explanation": "AB = (0; 2; 0), AC = (-1; 0; 3). [AB, AC] = (6; 0; 2) = 2(3; 0; 1). Qua A(1; 0; 0) nên 3(x - 1) + z = 0 ⇔ 3x + z - 3 = 0."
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
      "x - 2y + 2z - 3 = 0",
      "x - 2y + 2z - 7 = 0",
      "x - 2y + 2z + 7 = 0",
      "x + 2y + 2z - 3 = 0"
    ],
    "correctIndex": 1,
    "hint": "Hai mặt phẳng song song có cùng vectơ pháp tuyến.",
    "explanation": "(P) có dạng x - 2y + 2z + D = 0 (D ≠ -1). Thay M(1; -1; 2): 1 - 2(-1) + 2(2) + D = 0 ⇒ D = -7."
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
      "x/2 + y/1 + z/3 = 1",
      "x/6 + y/3 + z/9 = 1",
      "x/3 + y/6 + z/9 = 1",
      "x/4 + y/2 + z/6 = 1"
    ],
    "correctIndex": 1,
    "hint": "M là trọng tâm tam giác ABC ⇒ A(3x_M; 0; 0), B(0; 3y_M; 0), C(0; 0; 3z_M).",
    "explanation": "Gọi A(a; 0; 0), B(0; b; 0), C(0; 0; c). Vì M(2; 1; 3) là trọng tâm nên a = 6, b = 3, c = 9. Phương trình: x/6 + y/3 + z/9 = 1."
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
      "x + 2y + 2z + 9 = 0",
      "x + 2y + 2z - 9 = 0",
      "x + 2y + 2z - 3 = 0",
      "2x + y + 2z - 8 = 0"
    ],
    "correctIndex": 1,
    "hint": "Vectơ pháp tuyến của (P) là OH = (1; 2; 2).",
    "explanation": "1(x - 1) + 2(y - 2) + 2(z - 2) = 0 ⇔ x + 2y + 2z - 9 = 0."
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
      "P(0; 1; 1)",
      "M(1; 1; 1)",
      "Q(1; -1; 0)",
      "N(2; 0; 1)"
    ],
    "correctIndex": 1,
    "hint": "Thay tọa độ từng điểm vào vế trái phương trình (P).",
    "explanation": "Thay M(1; 1; 1): 2(1) - 1 + 3(1) - 4 = 0. Vậy M thuộc (P)."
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
      "Vuông góc",
      "Trùng nhau",
      "Cắt nhau không vuông góc"
    ],
    "correctIndex": 0,
    "hint": "So sánh tỉ số các hệ số A₁/A₂, B₁/B₂, C₁/C₂, D₁/D₂.",
    "explanation": "1/2 = (-2)/(-4) = 3/6 ≠ (-1)/5 nên hai mặt phẳng song song."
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
      "m = 3",
      "m = -3",
      "m = 2",
      "m = -1"
    ],
    "correctIndex": 0,
    "hint": "(P) ⊥ (Q) ⇔ n_P · n_Q = 0.",
    "explanation": "2·1 + m·(-2) + 1·4 = 0 ⇔ 6 - 2m = 0 ⇔ m = 3."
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
      "30°",
      "45°",
      "90°",
      "60°"
    ],
    "correctIndex": 3,
    "hint": "cos φ = |n_P · n_Q| / (|n_P| · |n_Q|).",
    "explanation": "n_P = (1; 1; 0), n_Q = (0; 1; 1). cos φ = |1| / (√2 · √2) = 1/2 ⇒ φ = 60°."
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
      "4/9",
      "5/9",
      "2/3",
      "1/9"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức cos((P), (Q)) = |n_P · n_Q| / (|n_P| · |n_Q|).",
    "explanation": "n_P · n_Q = 2·1 + (-1)·2 + 2·2 = 4. |n_P| = 3, |n_Q| = 3. Vậy cos φ = 4/9."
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
      "m = -3, n = -4",
      "m = 3, n = 4",
      "m = 3, n = -4",
      "m = -3, n = 4"
    ],
    "correctIndex": 2,
    "hint": "(P) ≡ (Q) ⇔ 2/n = m/(-6) = 3/(-6) = (-5)/10.",
    "explanation": "Từ 3/(-6) = (-5)/10 = -1/2, suy ra 2/n = -1/2 ⇒ n = -4 và m/(-6) = -1/2 ⇒ m = 3."
  },
  {
    "id": "M12_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối và góc giữa hai mặt phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Góc giữa mặt phẳng (P): x + √2 y + z - 3 = 0 và mặt phẳng tọa độ (Oxy) bằng:",
    "options": [
      "60°",
      "90°",
      "30°",
      "45°"
    ],
    "correctIndex": 0,
    "hint": "Mặt phẳng (Oxy) có vectơ pháp tuyến k = (0; 0; 1).",
    "explanation": "n_P = (1; √2; 1) có |n_P| = √(1 + 2 + 1) = 2. cos φ = |1| / (2 · 1) = 1/2 ⇒ φ = 60°."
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
      "x - y + 1 = 0",
      "x - y - 1 = 0",
      "2x - y - 2 = 0",
      "x + y - 1 = 0"
    ],
    "correctIndex": 1,
    "hint": "n_P = [AB, n_Q].",
    "explanation": "AB = (1; 1; -1), n_Q = (1; 1; 1). [AB, n_Q] = (2; -2; 0) = 2(1; -1; 0). Phương trình (P) qua A(1; 0; 1): 1(x - 1) - 1(y - 0) = 0 ⇔ x - y - 1 = 0."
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
    "hint": "Hai mặt phẳng phân giác có phương trình |x + 2y - 2z + 1|/3 = |2x - y + 2z - 3|/3.",
    "explanation": "Vì |n_P| = |n_Q| = 3 nên (x + 2y - 2z + 1) = ±(2x - y + 2z - 3). Trường hợp dấu (+): x - 3y + 4z - 4 = 0."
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
      "m = 0 hoặc m = -4",
      "m = 0",
      "m = 1 hoặc m = -3",
      "m = 0 hoặc m = 4"
    ],
    "correctIndex": 0,
    "hint": "Giải phương trình |1 + m| / (√2 · √(m² + 2)) = 1/2.",
    "explanation": "Bình phương hai vế: (m + 1)² / [2(m² + 2)] = 1/4 ⇔ 2(m² + 2m + 1) = m² + 2 ⇔ m² + 4m = 0 ⇔ m = 0 hoặc m = -4."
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
      "4x - 3y = 0",
      "3x + 4y = 0",
      "3x - 4y = 0",
      "4x + 3y = 0"
    ],
    "correctIndex": 3,
    "hint": "(P) chứa Oz nên có dạng Ax + By = 0 và n_P · n_Q = 0.",
    "explanation": "(P): Ax + By = 0. Vì (P) ⊥ (Q) nên 3A - 4B = 0. Chọn A = 4, B = 3 ta được 4x + 3y = 0."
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
      "1/3",
      "3"
    ],
    "correctIndex": 1,
    "hint": "d(M, (P)) = |Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²).",
    "explanation": "d(M, (P)) = |2(1) - 2(2) + (-1) + 6| / √(4 + 4 + 1) = |3| / 3 = 1."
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
    "hint": "d(O, (P)) = |D| / √(A² + B² + C²).",
    "explanation": "d(O, (P)) = |-15| / √(3² + 0² + (-4)²) = 15 / 5 = 3."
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
      "3",
      "2",
      "5/3",
      "9"
    ],
    "correctIndex": 0,
    "hint": "d((P), (Q)) = |D₁ - D₂| / √(A² + B² + C²).",
    "explanation": "d((P), (Q)) = |2 - (-7)| / √(1 + 4 + 4) = 9 / 3 = 3."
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
      "m = 1 hoặc m = -11",
      "m = 1 hoặc m = 11",
      "m = 3 hoặc m = -9"
    ],
    "correctIndex": 1,
    "hint": "Giải phương trình |1 - 0 + 4 + m| / 3 = 2.",
    "explanation": "|m + 5| = 6 ⇔ m + 5 = 6 hoặc m + 5 = -6 ⇔ m = 1 hoặc m = -11."
  },
  {
    "id": "M12_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khoảng cách từ một điểm đến mặt phẳng trong không gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm M thuộc trục Ox sao cho M cách đều mặt phẳng (P): x + 2y - 2z + 1 = 0 và mặt phẳng (Oyz) có hoành độ dương là:",
    "options": [
      "M(1/4; 0; 0)",
      "M(1/2; 0; 0)",
      "M(2; 0; 0)",
      "M(1; 0; 0)"
    ],
    "correctIndex": 1,
    "hint": "M(x; 0; 0) với x > 0. Khoảng cách đến (Oyz) là x.",
    "explanation": "|x + 1|/3 = x (với x > 0) ⇒ x + 1 = 3x ⇒ x = 1/2. Vậy M(1/2; 0; 0)."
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
      "14/3",
      "3",
      "9",
      "2"
    ],
    "correctIndex": 1,
    "hint": "Chia cả hai vế phương trình (Q) cho 2 trước khi áp dụng công thức khoảng cách.",
    "explanation": "(Q) tương đương 2x - y + 2z + 5 = 0. Khi đó d((P), (Q)) = |-4 - 5| / √(4 + 1 + 4) = 9 / 3 = 3."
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
      "√6",
      "3",
      "4/3",
      "2√2"
    ],
    "correctIndex": 0,
    "hint": "Viết phương trình (ABC): x/1 + y/2 + z/2 = 1 ⇔ 2x + y + z - 2 = 0.",
    "explanation": "d(S, (ABC)) = |2(2) + 2 + 2 - 2| / √(4 + 1 + 1) = 6 / √6 = √6."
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
      "2x + y - 2z + 2 = 0 hoặc 2x + y - 2z - 6 = 0",
      "2x + y - 2z - 4 = 0",
      "2x + y - 2z + 6 = 0"
    ],
    "correctIndex": 0,
    "hint": "(P): 2x + y - 2z + D = 0, giải |2(1) + 2 - 2(1) + D| / 3 = 2.",
    "explanation": "|D + 2| = 6 ⇔ D = 4 hoặc D = -8. Vậy có 2 mặt phẳng thỏa mãn: 2x + y - 2z + 4 = 0 và 2x + y - 2z - 8 = 0."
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
      "2/√6",
      "1/√6",
      "1",
      "√6"
    ],
    "correctIndex": 1,
    "hint": "Viết phương trình mặt phẳng trung trực của AB rồi tính d(O, (P)).",
    "explanation": "Trung điểm I(2; 1; 1), AB = (2; -2; -4) = 2(1; -1; -2). Phương trình: x - 2 - (y - 1) - 2(z - 1) = 0 ⇔ x - y - 2z + 1 = 0. d(O, (P)) = 1/√(1+1+4) = 1/√6."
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
      "2√2",
      "√5",
      "5",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Với mọi mặt phẳng (P) qua O, ta luôn có d(M, (P)) ≤ OM.",
    "explanation": "Khoảng cách từ M đến (P) qua O không vượt quá độ dài đoạn OM = √(1² + 2² + 2²) = 3. Dấu bằng đạt được khi (P) ⊥ OM."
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
      "I(1; -2; 3), R = 4",
      "I(-1; 2; -3), R = 16",
      "I(1; -2; 3), R = 16"
    ],
    "correctIndex": 1,
    "hint": "(x - a)² + (y - b)² + (z - c)² = R² có tâm I(a; b; c), bán kính R.",
    "explanation": "Đối chiếu phương trình chuẩn ta có tâm I(1; -2; 3) và bán kính R = √16 = 4."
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
      "√14",
      "16",
      "4",
      "√12"
    ],
    "correctIndex": 2,
    "hint": "Tâm I(a; b; c) với a = 1, b = -2, c = 3 và R = √(a² + b² + c² - d).",
    "explanation": "a = 1, b = -2, c = 3, d = -2 ⇒ R = √(1 + 4 + 9 - (-2)) = √16 = 4."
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
    "hint": "Bán kính R = IA.",
    "explanation": "R² = IA² = (1 - 2)² + (1 + 1)² + (2 - 0)² = 1 + 4 + 4 = 9. Vậy (S): (x - 2)² + (y + 1)² + z² = 9."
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
      "(x + 2)² + (y + 1)² + (z + 1)² = 6",
      "(x - 2)² + (y - 1)² + (z - 1)² = 24",
      "(x - 2)² + (y - 1)² + (z - 1)² = √6"
    ],
    "correctIndex": 0,
    "hint": "Tâm I là trung điểm AB, bán kính R = AB / 2.",
    "explanation": "Trung điểm I(2; 1; 1). AB = (2; -2; 4) ⇒ AB² = 4 + 4 + 16 = 24 ⇒ R² = 24/4 = 6."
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
      "m < -1 hoặc m > 1",
      "m ≤ -1 hoặc m ≥ 1",
      "m ≥ 1",
      "-1 < m < 1"
    ],
    "correctIndex": 0,
    "hint": "Điều kiện để là mặt cầu: a² + b² + c² - d > 0.",
    "explanation": "a = m, b = -2, c = 1, d = 6. Điều kiện: m² + 4 + 1 - 6 > 0 ⇔ m² > 1 ⇔ |m| > 1."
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
      "√13",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 3,
    "hint": "Khoảng cách từ tâm I(a; b; c) đến (Oxy) bằng |c|.",
    "explanation": "Vì mặt cầu tiếp xúc với (Oxy) nên R = d(I, (Oxy)) = |4| = 4."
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
      "(x - 1)² + (y - 2)² + (z + 2)² = 3",
      "(x - 1)² + (y - 2)² + (z + 2)² = 9",
      "(x + 1)² + (y + 2)² + (z - 2)² = 1"
    ],
    "correctIndex": 0,
    "hint": "Bán kính R = d(I, (P)).",
    "explanation": "R = |2(1) - 2(2) + (-2) + 7| / √(4 + 4 + 1) = 3 / 3 = 1. Vậy R² = 1."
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
      "3",
      "√14",
      "√10"
    ],
    "correctIndex": 1,
    "hint": "Với tứ diện vuông OABC có OA=a, OB=b, OC=c thì R = 1/2 √(a² + b² + c²).",
    "explanation": "Tâm I(1; 2; 2), bán kính R = 1/2 √(2² + 4² + 4²) = 1/2 √36 = 3."
  },
  {
    "id": "M12_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình mặt cầu trong không gian Oxyz",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm điểm M thuộc mặt cầu (S): (x - 1)² + (y - 2)² + (z - 2)² = 1 sao cho khoảng cách OM lớn nhất. Khoảng cách OM lớn nhất đó bằng:",
    "options": [
      "2",
      "5",
      "3",
      "4"
    ],
    "correctIndex": 3,
    "hint": "OM_max = OI + R.",
    "explanation": "Tâm I(1; 2; 2), R = 1. Độ dài OI = √(1 + 4 + 4) = 3. Vậy OM_max = OI + R = 3 + 1 = 4."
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
      "27π",
      "36π",
      "108π",
      "12π"
    ],
    "correctIndex": 1,
    "hint": "V = (4/3)πR³ với R² = 9.",
    "explanation": "R = 3 ⇒ V = (4/3)π(3³) = 36π."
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
      "(P) và (S) không có điểm chung",
      "(P) cắt (S) theo đường tròn bán kính r = 3",
      "(P) tiếp xúc với (S)",
      "(P) cắt (S) theo đường tròn bán kính r = 4"
    ],
    "correctIndex": 3,
    "hint": "Khi d < R, giao tuyến là đường tròn có bán kính r = √(R² - d²).",
    "explanation": "Vì d = 3 < R = 5 nên (P) cắt (S) theo đường tròn có bán kính r = √(5² - 3²) = 4."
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
      "d(I, (P)) > R",
      "d(I, (P)) = 0",
      "d(I, (P)) < R",
      "d(I, (P)) = R"
    ],
    "correctIndex": 3,
    "hint": "Điều kiện tiếp xúc giữa mặt phẳng và mặt cầu.",
    "explanation": "Mặt phẳng (P) là tiếp diện của (S) khi và chỉ khi khoảng cách từ tâm I đến (P) đúng bằng bán kính R."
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
      "√16 / 2",
      "4",
      "3",
      "5"
    ],
    "correctIndex": 1,
    "hint": "Tâm I(0; 0; 0), R = 5. Tính d = d(I, (P)) rồi tính r = √(R² - d²).",
    "explanation": "d = |9| / √(4 + 4 + 1) = 9/3 = 3. Do đó r = √(25 - 9) = 4."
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
      "2x + 4y + 6z - 14 = 0",
      "x + 2y + 3z - 14 = 0",
      "x + 2y + 3z + 28 = 0",
      "x + 2y + 3z - 28 = 0"
    ],
    "correctIndex": 3,
    "hint": "Tiếp diện tại M đi qua M và có vectơ pháp tuyến IM.",
    "explanation": "Tâm I(1; 2; 3), IM = (1; 2; 3). Phương trình tiếp diện: 1(x - 2) + 2(y - 4) + 3(z - 6) = 0 ⇔ x + 2y + 3z - 28 = 0."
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
      "m = 3 hoặc m = -9",
      "m = -3 hoặc m = 9"
    ],
    "correctIndex": 2,
    "hint": "Giải d(I, (P)) = R = 2 với I(1; -1; 0).",
    "explanation": "|2(1) - (-1) + 0 + m| / 3 = 2 ⇔ |m + 3| = 6 ⇔ m = 3 hoặc m = -9."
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
      "13π",
      "4π",
      "9π",
      "16π"
    ],
    "correctIndex": 2,
    "hint": "Tính r² = R² - d², diện tích S = πr².",
    "explanation": "Tâm I(1; 0; -2), R² = 13. d(I, (P)) = |1 + 0 + 4 + 1| / 3 = 2. Suy ra r² = 13 - 4 = 9 ⇒ S = 9π."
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
      "(5; 0; 2)",
      "(-1; 3; -4)",
      "(1; 2; -2)",
      "(3; 1; 0)"
    ],
    "correctIndex": 3,
    "hint": "H là hình chiếu vuông góc của tâm I(1; 2; -2) lên (P), dạng H = I + t·n_P.",
    "explanation": "Tâm I(1; 2; -2), n_P = (2; -1; 2). Thay H(1+2t; 2-t; -2+2t) vào (P): 2(1+2t) - (2-t) + 2(-2+2t) - 5 = 0 ⇔ 9t - 9 = 0 ⇔ t = 1 ⇒ H(3; 1; 0)."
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
      "3",
      "7",
      "5",
      "6"
    ],
    "correctIndex": 2,
    "hint": "r > √3 ⇔ R² - d² > 3 ⇔ d² < 1 ⇔ d < 1.",
    "explanation": "R = 2, r > √3 ⇔ d = |m|/3 < 1 ⇔ |m| < 3. Các giá trị nguyên m ∈ {-2, -1, 0, 1, 2}, có 5 giá trị."
  },
  {
    "id": "M12_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của mặt phẳng và mặt cầu (Mặt phẳng tiếp diện)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho mặt cầu (S): (x - 1)² + (y - 1)² + (z - 1)² = 9. Mặt phẳng (P) cắt (S) theo đường tròn có chu vi lớn nhất khi (P) đi qua điểm nào?",
    "options": [
      "A(1; 1; 4)",
      "O(0; 0; 0)",
      "B(4; 1; 1)",
      "I(1; 1; 1)"
    ],
    "correctIndex": 3,
    "hint": "Đường tròn giao tuyến có chu vi lớn nhất khi là đường tròn lớn (đi qua tâm mặt cầu).",
    "explanation": "Chu vi lớn nhất khi bán kính r = R = 3, tức mặt phẳng (P) đi qua tâm I(1; 1; 1) của mặt cầu."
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
      "6",
      "4",
      "10",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Tính d = d(I, (P)). Nếu d > R thì d_min = d - R.",
    "explanation": "Tâm I(2; -1; 1), R = 4. d(I, (P)) = |4 + 2 + 1 + 11| / 3 = 6 > R. Vậy khoảng cách nhỏ nhất từ một điểm thuộc (S) đến (P) là d - R = 6 - 4 = 2."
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
      "(-∞; 0)",
      "(-∞; 2)",
      "(0; 2)",
      "(2; +∞)"
    ],
    "correctIndex": 2,
    "hint": "y' = -3x² + 6x > 0.",
    "explanation": "y' = -3x(x - 2) > 0 ⇔ 0 < x < 2. Hàm số đồng biến trên (0; 2)."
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
      "3",
      "4",
      "1",
      "5"
    ],
    "correctIndex": 1,
    "hint": "y' = 4x³ - 4x = 0 ⇔ x = 0, x = ±1.",
    "explanation": "Vì a = 1 > 0 nên hàm đạt cực tiểu tại x = ±1 với y_CT = 1 - 2 + 5 = 4."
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
      "x = -2 và y = 2",
      "x = -2 và y = -1/4",
      "x = 4 và y = 2",
      "x = 2 và y = 2"
    ],
    "correctIndex": 0,
    "hint": "Mẫu 2x + 4 = 0 ⇔ x = -2; hệ số bậc cao nhất 4/2 = 2.",
    "explanation": "Đồ thị có tiệm cận đứng x = -2 và tiệm cận ngang y = 4/2 = 2."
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
      "(2; 2; -2)",
      "(4; 0; 2)",
      "(-2; -2; 2)",
      "(2; 0; -2)"
    ],
    "correctIndex": 0,
    "hint": "AB = (x_B - x_A; y_B - y_A; z_B - z_A).",
    "explanation": "AB = (3 - 1; 1 - (-1); 0 - 2) = (2; 2; -2)."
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
      "x = 1",
      "z = -2"
    ],
    "correctIndex": 1,
    "hint": "Mặt phẳng vuông góc trục Oy có vectơ pháp tuyến j = (0; 1; 0).",
    "explanation": "0(x - 1) + 1(y - 0) + 0(z + 2) = 0 ⇔ y = 0."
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
      "4",
      "3",
      "2",
      "6"
    ],
    "correctIndex": 0,
    "hint": "y' = -3/(x - 1)² < 0 (hàm nghịch biến trên [2; 4]).",
    "explanation": "Hàm nghịch biến trên [2; 4] nên max đạt tại x = 2: y(2) = (2 + 2)/(2 - 1) = 4."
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
      "I(-2; 1; 0), R = 1",
      "I(-2; 1; 0), R = 9",
      "I(-2; 1; 0), R = 3",
      "I(2; -1; 0), R = 3"
    ],
    "correctIndex": 2,
    "hint": "Chia đôi đổi dấu hệ số x, y, z để tìm tâm; R = √(a² + b² + c² - d).",
    "explanation": "I(-2; 1; 0), R = √((-2)² + 1² + 0² - (-4)) = √9 = 3."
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
      "(-1; 1)",
      "(1; 4)",
      "(0; 2)",
      "(2; 4)"
    ],
    "correctIndex": 1,
    "hint": "Chia đa thức để tìm phương trình tiệm cận xiên y = ax + b.",
    "explanation": "(x² + 2x - 2)/(x - 1) = x + 3 + 1/(x - 1) nên tiệm cận xiên là y = x + 3. Thay x = 1 ta được y = 4, nên đi qua (1; 4)."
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
      "x + y + z - 3 = 0",
      "2x + y + z - 4 = 0",
      "x + 2y + 2z - 5 = 0",
      "x + y + z + 3 = 0"
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra tổng x + y + z của cả ba điểm A, B, C.",
    "explanation": "Cả ba điểm A, B, C đều thỏa mãn x + y + z = 3 nên mặt phẳng (ABC) là x + y + z - 3 = 0."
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
      "m ≤ 3",
      "m ≥ -3",
      "m < -3",
      "m ≤ -3"
    ],
    "correctIndex": 3,
    "hint": "y' = -3x² + 6x + m ≤ 0 ∀x ⇔ Δ' ≤ 0.",
    "explanation": "Δ' = 9 + 3m ≤ 0 ⇔ m ≤ -3."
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
      "x⁴ + x² + C",
      "x⁴/4 + 2x² + C",
      "x⁴/4 + x² + C",
      "3x² + 2 + C"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C.",
    "explanation": "∫(x³ + 2x)dx = x⁴/4 + 2·(x²/2) + C = x⁴/4 + x² + C."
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
      "1/2 sin(2x) + C",
      "sin(2x) + C",
      "-1/2 sin(2x) + C",
      "2 sin(2x) + C"
    ],
    "correctIndex": 0,
    "hint": "∫cos(ax + b)dx = (1/a)sin(ax + b) + C.",
    "explanation": "∫cos(2x)dx = 1/2 sin(2x) + C."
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
      "3 e^(3x) + C",
      "e^(3x) + C",
      "1/3 e^(3x) + C",
      "e^(3x+1)/(3x+1) + C"
    ],
    "correctIndex": 2,
    "hint": "∫e^(ax)dx = (1/a)e^(ax) + C.",
    "explanation": "∫e^(3x)dx = 1/3 e^(3x) + C."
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
      "F(x) = x³ - 1/x",
      "F(x) = x³ - 1/x + 2",
      "F(x) = x³ + 1/x",
      "F(x) = x³ + 1/x + 2"
    ],
    "correctIndex": 2,
    "hint": "∫(1/x²)dx = -1/x + C.",
    "explanation": "F(x) = x³ + 1/x + C. Vì F(1) = 1 + 1 + C = 2 ⇒ C = 0. Vậy F(x) = x³ + 1/x."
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
      "2ˣ / ln(2) + C",
      "2ˣ + C",
      "2^(x+1)/(x+1) + C",
      "2ˣ · ln(2) + C"
    ],
    "correctIndex": 0,
    "hint": "∫aˣ dx = aˣ / ln(a) + C.",
    "explanation": "Áp dụng công thức nguyên hàm hàm mũ: ∫2ˣ dx = 2ˣ / ln(2) + C."
  },
  {
    "id": "M12_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khái niệm nguyên hàm và bảng nguyên hàm cơ bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Họ nguyên hàm của hàm số f(x) = 1/(2x + 1) trên (-1/2; +∞) là:",
    "options": [
      "ln(2x + 1) + C",
      "1/2 ln(2x + 1) + C",
      "2 ln(2x + 1) + C",
      "-1/(2x + 1)² + C"
    ],
    "correctIndex": 1,
    "hint": "∫1/(ax + b) dx = (1/a)ln|ax + b| + C.",
    "explanation": "Với x > -1/2 thì 2x + 1 > 0, do đó ∫1/(2x + 1)dx = 1/2 ln(2x + 1) + C."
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
      "-cos²(x) + C",
      "x/2 - 1/4 sin(2x) + C"
    ],
    "correctIndex": 3,
    "hint": "Hạ bậc sin²(x) = (1 - cos(2x))/2.",
    "explanation": "∫(1/2 - 1/2 cos(2x))dx = x/2 - 1/4 sin(2x) + C."
  },
  {
    "id": "M12_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khái niệm nguyên hàm và bảng nguyên hàm cơ bản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biết F(x) là một nguyên hàm của f(x) = 1/cos²(x) và F(π/4) = 2. Giá trị F(0) bằng:",
    "options": [
      "-1",
      "2",
      "1",
      "0"
    ],
    "correctIndex": 2,
    "hint": "∫1/cos²(x) dx = tan(x) + C.",
    "explanation": "F(x) = tan(x) + C. F(π/4) = 1 + C = 2 ⇒ C = 1. Do đó F(0) = tan(0) + 1 = 1."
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
      "11 m/s",
      "29 m/s",
      "20 m/s",
      "27 m/s"
    ],
    "correctIndex": 1,
    "hint": "v(t) là một nguyên hàm của a(t).",
    "explanation": "v(t) = ∫6t dt = 3t² + C. Vì v(0) = 2 nên C = 2. Vậy v(3) = 3(9) + 2 = 29 m/s."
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
      "f(x) = 2x·e^(x²)",
      "f(x) = x²·e^(x²-1)",
      "f(x) = e^(x²)",
      "f(x) = e^(x²)/(2x)"
    ],
    "correctIndex": 0,
    "hint": "F(x) là nguyên hàm của f(x) ⇔ F'(x) = f(x).",
    "explanation": "F'(x) = (x²)'·e^(x²) = 2x·e^(x²)."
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
      "(x² + 1)⁵ + C",
      "2(x² + 1)⁵/5 + C",
      "(x² + 1)⁵/5 + C",
      "(x² + 1)⁴/4 + C"
    ],
    "correctIndex": 2,
    "hint": "u = x² + 1 ⇒ du = 2x dx.",
    "explanation": "∫u⁴ du = u⁵/5 + C = (x² + 1)⁵/5 + C."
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
      "sin⁴(x)/4 + C",
      "-sin⁴(x)/4 + C",
      "cos⁴(x)/4 + C",
      "3sin²(x)cos(x) + C"
    ],
    "correctIndex": 0,
    "hint": "Đặt u = sin(x) ⇒ du = cos(x)dx.",
    "explanation": "∫u³ du = u⁴/4 + C = sin⁴(x)/4 + C."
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
      "ln²(x) + C",
      "2(ln x)² + C",
      "1/x² + C"
    ],
    "correctIndex": 0,
    "hint": "Đặt u = ln(x) ⇒ du = (1/x)dx.",
    "explanation": "∫u du = u²/2 + C = (ln x)²/2 + C."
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
      "e^(x²) + C",
      "1/2 e^(x²) + C",
      "x²e^(x²)/2 + C",
      "2e^(x²) + C"
    ],
    "correctIndex": 1,
    "hint": "Đặt u = x² ⇒ du = 2x dx ⇒ x dx = du/2.",
    "explanation": "∫(1/2)e^u du = 1/2 e^u + C = 1/2 e^(x²) + C."
  },
  {
    "id": "M12_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đổi biến số để tìm nguyên hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm nguyên hàm ∫ x / √(x² + 3) dx.",
    "options": [
      "2√(x² + 3) + C",
      "√(x² + 3) + C",
      "-√(x² + 3) + C",
      "1/2 √(x² + 3) + C"
    ],
    "correctIndex": 1,
    "hint": "Đặt u = √(x² + 3) ⇒ u² = x² + 3 ⇒ u du = x dx.",
    "explanation": "∫(u/u) du = ∫du = u + C = √(x² + 3) + C."
  },
  {
    "id": "M12_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đổi biến số để tìm nguyên hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Họ nguyên hàm của hàm số f(x) = tan(x) trên (-π/2; π/2) là:",
    "options": [
      "-ln(cos x) + C",
      "ln(sin x) + C",
      "ln(cos x) + C",
      "1/cos²(x) + C"
    ],
    "correctIndex": 0,
    "hint": "tan(x) = sin(x)/cos(x), đặt u = cos(x).",
    "explanation": "Đặt u = cos(x) > 0 ⇒ du = -sin(x)dx. Suy ra ∫(-1/u)du = -ln(u) + C = -ln(cos x) + C."
  },
  {
    "id": "M12_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đổi biến số để tìm nguyên hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm nguyên hàm ∫ e^x / (e^x + 1) dx.",
    "options": [
      "-ln(e^x + 1) + C",
      "ln(e^x + 1) + C",
      "1/(e^x + 1) + C",
      "e^x ln(e^x + 1) + C"
    ],
    "correctIndex": 1,
    "hint": "Đặt u = e^x + 1 ⇒ du = e^x dx.",
    "explanation": "∫(1/u)du = ln|u| + C = ln(e^x + 1) + C (vì e^x + 1 > 0)."
  },
  {
    "id": "M12_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đổi biến số để tìm nguyên hàm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biết F(x) là một nguyên hàm của f(x) = 2x / (x² + 1) và F(0) = 3. Giá trị F(1) bằng:",
    "options": [
      "ln(2) + 3",
      "3",
      "ln(2) - 3",
      "2 ln(2) + 3"
    ],
    "correctIndex": 0,
    "hint": "Đặt u = x² + 1 ⇒ F(x) = ln(x² + 1) + C.",
    "explanation": "F(x) = ln(x² + 1) + C. F(0) = ln(1) + C = 3 ⇒ C = 3. Vậy F(1) = ln(2) + 3."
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
      "(x + 1)⁷/7 + (x + 1)⁶/6 + C",
      "x²(x + 1)⁶/12 + C",
      "(x + 1)⁶/6 + (x + 1)⁵/5 + C",
      "(x + 1)⁷/7 - (x + 1)⁶/6 + C"
    ],
    "correctIndex": 3,
    "hint": "Đặt u = x + 1 ⇒ x = u - 1, dx = du.",
    "explanation": "∫(u - 1)u⁵ du = ∫(u⁶ - u⁵)du = u⁷/7 - u⁶/6 + C = (x + 1)⁷/7 - (x + 1)⁶/6 + C."
  },
  {
    "id": "M12_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp đổi biến số để tìm nguyên hàm",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho ∫ (e^(√x) / √x) dx = a·e^(√x) + C. Giá trị của a bằng:",
    "options": [
      "1/2",
      "2",
      "1",
      "4"
    ],
    "correctIndex": 1,
    "hint": "Đặt u = √x ⇒ du = dx / (2√x).",
    "explanation": "dx / √x = 2 du nên ∫ e^u · 2 du = 2e^u + C = 2e^(√x) + C. Vậy a = 2."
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
    "hint": "Suy ra từ quy tắc đạo hàm của tích (uv)' = u'v + uv'.",
    "explanation": "Theo định lí nguyên hàm từng phần: ∫u dv = uv - ∫v du."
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
      "u = cos(x), dv = x dx",
      "u = x, dv = cos(x)dx",
      "u = 1, dv = x·cos(x)dx",
      "u = x·cos(x), dv = dx"
    ],
    "correctIndex": 1,
    "hint": "Thứ tự ưu tiên đặt u: Nhất lô, nhì đa, tam lượng, tứ mũ.",
    "explanation": "Đa thức (x) đứng trước lượng giác (cos x) nên đặt u = x, dv = cos(x)dx."
  },
  {
    "id": "M12_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp nguyên hàm từng phần",
    "category": "application",
    "difficulty": "medium",
    "question": "Họ nguyên hàm của hàm số f(x) = x·e^x là:",
    "options": [
      "x·e^x + C",
      "(x + 1)e^x + C",
      "(x - 1)e^x + C",
      "(1 - x)e^x + C"
    ],
    "correctIndex": 2,
    "hint": "Đặt u = x, dv = e^x dx.",
    "explanation": "du = dx, v = e^x ⇒ ∫x·e^x dx = x·e^x - ∫e^x dx = (x - 1)e^x + C."
  },
  {
    "id": "M12_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp nguyên hàm từng phần",
    "category": "application",
    "difficulty": "medium",
    "question": "Họ nguyên hàm của hàm số f(x) = ln(x) trên (0; +∞) là:",
    "options": [
      "1/x + C",
      "x·ln(x) + x + C",
      "x·ln(x) - x + C",
      "ln²(x)/2 + C"
    ],
    "correctIndex": 2,
    "hint": "Đặt u = ln(x), dv = dx.",
    "explanation": "du = (1/x)dx, v = x ⇒ ∫ln(x)dx = x·ln(x) - ∫dx = x·ln(x) - x + C."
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
      "x·cos(x) + sin(x) + C",
      "-x·cos(x) - sin(x) + C",
      "x·cos(x) - sin(x) + C",
      "-x·cos(x) + sin(x) + C"
    ],
    "correctIndex": 3,
    "hint": "Đặt u = x, dv = sin(x)dx ⇒ v = -cos(x).",
    "explanation": "∫x·sin(x)dx = -x·cos(x) - ∫(-cos x)dx = -x·cos(x) + sin(x) + C."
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
      "x² · ln(x) - x²/2 + C",
      "x²/2 · ln(x) + x²/4 + C",
      "x²/2 · ln(x) - x²/4 + C",
      "x²/2 · ln(x) - x + C"
    ],
    "correctIndex": 2,
    "hint": "Đặt u = ln(x), dv = x dx.",
    "explanation": "du = (1/x)dx, v = x²/2 ⇒ ∫x·ln(x)dx = (x²/2)ln(x) - ∫(x/2)dx = (x²/2)ln(x) - x²/4 + C."
  },
  {
    "id": "M12_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Phương pháp nguyên hàm từng phần",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm nguyên hàm F(x) của f(x) = (2x + 1)e^x thỏa mãn F(0) = 1.",
    "options": [
      "F(x) = (2x + 3)e^x - 2",
      "F(x) = (2x - 1)e^x + 2",
      "F(x) = (2x - 1)e^x + 1",
      "F(x) = (2x + 1)e^x"
    ],
    "correctIndex": 1,
    "hint": "Đặt u = 2x + 1, dv = e^x dx.",
    "explanation": "F(x) = (2x + 1)e^x - ∫2e^x dx = (2x - 1)e^x + C. F(0) = -1 + C = 1 ⇒ C = 2."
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
      "-1/2",
      "-1/4",
      "1/4",
      "1/2"
    ],
    "correctIndex": 2,
    "hint": "Đặt u = x, dv = cos(2x)dx ⇒ v = 1/2 sin(2x).",
    "explanation": "∫x·cos(2x)dx = (x/2)sin(2x) - ∫(1/2)sin(2x)dx = (x/2)sin(2x) + 1/4 cos(2x) + C. Vậy a = 1/4."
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
      "-(x + 1)e^(-x) + C",
      "-x·e^(-x) + C",
      "(x + 2)e^(-x) + C",
      "-(x + 2)e^(-x) + C"
    ],
    "correctIndex": 3,
    "hint": "Đặt u = x + 1, dv = e^(-x)dx ⇒ v = -e^(-x).",
    "explanation": "∫(x + 1)e^(-x)dx = -(x + 1)e^(-x) + ∫e^(-x)dx = -(x + 1)e^(-x) - e^(-x) + C = -(x + 2)e^(-x) + C."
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
    "hint": "Lấy đạo hàm F'(x) và đồng nhất hệ số với x·e^(2x).",
    "explanation": "F'(x) = (2ax + a + 2b)e^(2x) = x·e^(2x) ⇒ 2a = 1 và a + 2b = 0 ⇒ a = 1/2, b = -1/4. Tổng a + b = 1/4."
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
      "6",
      "12",
      "4",
      "8"
    ],
    "correctIndex": 3,
    "hint": "Nguyên hàm của 3x² là x³.",
    "explanation": "I = [x³] từ 0 đến 2 = 2³ - 0³ = 8."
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
      "8",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Sử dụng tính chất tuyến tính của tích phân.",
    "explanation": "∫[0→3] [2f(x) - g(x)]dx = 2·5 - 2 = 8."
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
      "21",
      "10",
      "4",
      "-4"
    ],
    "correctIndex": 1,
    "hint": "Tính chất cộng tính cận: ∫[a→c] = ∫[a→b] + ∫[b→c].",
    "explanation": "∫[1→5] f(x)dx = ∫[1→2] f(x)dx + ∫[2→5] f(x)dx = 3 + 7 = 10."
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
      "-1",
      "2",
      "1"
    ],
    "correctIndex": 3,
    "hint": "Nguyên hàm của sin(x) là -cos(x).",
    "explanation": "I = [-cos(x)] từ 0 đến π/2 = -cos(π/2) + cos(0) = 0 + 1 = 1."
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
      "e² - 1",
      "e²/2",
      "(e² - 1)/2",
      "2(e² - 1)"
    ],
    "correctIndex": 2,
    "hint": "∫e^(2x)dx = 1/2 e^(2x).",
    "explanation": "I = [1/2 e^(2x)] từ 0 đến 1 = 1/2 (e² - e⁰) = (e² - 1)/2."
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
    "explanation": "I = [ln(x)] từ 1 đến e = ln(e) - ln(1) = 1 - 0 = 1."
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
    "explanation": "∫[0→a] (2x + 1)dx = [x² + x] từ 0 đến a = a² + a = 6 ⇔ a² + a - 6 = 0 ⇒ a = 2 (do a > 0)."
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
      "8",
      "-8",
      "12",
      "5"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức Newton - Leibniz: ∫[a→b] f'(x)dx = f(b) - f(a).",
    "explanation": "∫[1→4] f'(x)dx = f(4) - f(1) = 10 - 2 = 8."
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
      "1",
      "2",
      "1/2"
    ],
    "correctIndex": 1,
    "hint": "Tách cận tại x = 1: ∫[0→1] (1 - x)dx + ∫[1→2] (x - 1)dx.",
    "explanation": "I = ∫[0→1] (1 - x)dx + ∫[1→2] (x - 1)dx = 1/2 + 1/2 = 1."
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
      "50 m",
      "25 m",
      "12.5 m"
    ],
    "correctIndex": 2,
    "hint": "Ô tô dừng hẳn khi v(t) = 0 ⇔ t = 5 s. Quãng đường S = ∫[0→5] v(t)dt.",
    "explanation": "S = ∫[0→5] (10 - 2t)dt = [10t - t²] từ 0 đến 5 = 50 - 25 = 25 m."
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
      "∫[0→1] u³ du",
      "∫[1→2] u³ du",
      "2∫[1→2] u³ du",
      "1/2 ∫[1→2] u³ du"
    ],
    "correctIndex": 1,
    "hint": "Đổi cận: x = 0 ⇒ u = 1; x = 1 ⇒ u = 2.",
    "explanation": "u = x² + 1 ⇒ du = 2x dx. Với x = 0 ⇒ u = 1, x = 1 ⇒ u = 2. Vậy I = ∫[1→2] u³ du."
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
      "1/4",
      "1/3",
      "1/2"
    ],
    "correctIndex": 2,
    "hint": "Đặt u = sin(x) ⇒ du = cos(x)dx.",
    "explanation": "I = ∫[0→1] u² du = [u³/3] từ 0 đến 1 = 1/3."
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
      "e - 1",
      "e",
      "2",
      "1"
    ],
    "correctIndex": 3,
    "hint": "Dùng tích phân từng phần với u = x, dv = e^x dx.",
    "explanation": "I = [x·e^x] từ 0 đến 1 - ∫[0→1] e^x dx = e - (e - 1) = 1."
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
      "1",
      "e",
      "2",
      "e - 1"
    ],
    "correctIndex": 0,
    "hint": "Đặt u = ln(x), dv = dx.",
    "explanation": "I = [x·ln(x) - x] từ 1 đến e = (e·1 - e) - (0 - 1) = 1."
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
      "1",
      "2",
      "√3 - 1",
      "1/2"
    ],
    "correctIndex": 0,
    "hint": "Đặt u = √(x² + 1) ⇒ u du = x dx.",
    "explanation": "Đổi cận x = 0 ⇒ u = 1, x = √3 ⇒ u = 2. I = ∫[1→2] du = 2 - 1 = 1."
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
      "3",
      "6",
      "3/2",
      "12"
    ],
    "correctIndex": 0,
    "hint": "Đặt t = 2x ⇒ dt = 2dx.",
    "explanation": "∫[0→1] f(2x)dx = 1/2 ∫[0→2] f(t)dt = 1/2 × 6 = 3."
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
      "π/2 + 1",
      "1",
      "π - 1",
      "π/2 - 1"
    ],
    "correctIndex": 3,
    "hint": "Đặt u = x, dv = cos(x)dx ⇒ v = sin(x).",
    "explanation": "I = [x·sin(x)] từ 0 đến π/2 - ∫[0→π/2] sin(x)dx = π/2 - 1."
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
      "3",
      "5",
      "4",
      "2"
    ],
    "correctIndex": 0,
    "hint": "Đặt u = ln(x) ⇒ du = (1/x)dx.",
    "explanation": "I = ∫[0→1] u du = [u²/2] từ 0 đến 1 = 1/2. Vậy a = 1, b = 2 ⇒ a + b = 3."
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
      "4/3",
      "8/3",
      "4",
      "16/3"
    ],
    "correctIndex": 0,
    "hint": "Đặt t = 3x² ⇒ dt = 6x dx.",
    "explanation": "I = 1/6 ∫[0→3] f(t)dt = 8/6 = 4/3."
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
      "13",
      "5",
      "-3",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng tích phân từng phần cho ∫[0→1] x·f'(x)dx với u = x, dv = f'(x)dx.",
    "explanation": "5 = [x·f(x)] từ 0 đến 1 - ∫[0→1] f(x)dx = f(1) - ∫[0→1] f(x)dx = 8 - ∫[0→1] f(x)dx ⇒ ∫[0→1] f(x)dx = 3."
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
      "S = π ∫[a→b] f²(x) dx",
      "S = ∫[a→b] |f(x)| dx",
      "S = π ∫[a→b] |f(x)| dx",
      "S = ∫[a→b] f(x) dx"
    ],
    "correctIndex": 1,
    "hint": "Diện tích luôn không âm nên phải có dấu giá trị tuyệt đối.",
    "explanation": "Công thức chuẩn tính diện tích hình phẳng là S = ∫[a→b] |f(x)| dx."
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
      "9",
      "9/2",
      "3",
      "27"
    ],
    "correctIndex": 0,
    "hint": "Vì x² ≥ 0 nên S = ∫[0→3] x² dx.",
    "explanation": "S = [x³/3] từ 0 đến 3 = 27/3 = 9."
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
      "2",
      "2/3",
      "4/3",
      "8/3"
    ],
    "correctIndex": 2,
    "hint": "Tìm giao điểm x² = 2x ⇔ x = 0, x = 2.",
    "explanation": "S = ∫[0→2] (2x - x²)dx = [x² - x³/3] từ 0 đến 2 = 4 - 8/3 = 4/3."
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
      "2",
      "1/2",
      "1",
      "1/4"
    ],
    "correctIndex": 1,
    "hint": "x³ - x = 0 có 3 nghiệm x = -1, 0, 1. Tận dụng tính đối xứng.",
    "explanation": "S = ∫[-1→1] |x³ - x|dx = 2 ∫[0→1] (x - x³)dx = 2[x²/2 - x⁴/4] từ 0 đến 1 = 2(1/2 - 1/4) = 1/2."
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
      "16",
      "16/3",
      "32/3",
      "8/3"
    ],
    "correctIndex": 2,
    "hint": "Giao điểm với trục hoành là x = ±2.",
    "explanation": "S = ∫[-2→2] (4 - x²)dx = 2[4x - x³/3] từ 0 đến 2 = 2(8 - 8/3) = 32/3."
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
      "e + 1",
      "e - 1",
      "1",
      "e"
    ],
    "correctIndex": 1,
    "hint": "e^x > 0 trên [0; 1].",
    "explanation": "S = ∫[0→1] e^x dx = [e^x] từ 0 đến 1 = e - 1."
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
      "27/2",
      "9/2",
      "9",
      "3/2"
    ],
    "correctIndex": 1,
    "hint": "Giải x² - 2x = x ⇔ x = 0 hoặc x = 3.",
    "explanation": "S = ∫[0→3] |x² - 3x|dx = ∫[0→3] (3x - x²)dx = [3x²/2 - x³/3] từ 0 đến 3 = 27/2 - 9 = 9/2."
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
      "2",
      "0",
      "4"
    ],
    "correctIndex": 3,
    "hint": "Trên [0; π] sin(x) ≥ 0, trên [π; 2π] sin(x) ≤ 0.",
    "explanation": "S = ∫[0→2π] |sin x|dx = 2 ∫[0→π] sin(x)dx = 2[-cos x] từ 0 đến π = 2(1 + 1) = 4."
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
      "e² - 1",
      "1",
      "2"
    ],
    "correctIndex": 3,
    "hint": "S = ∫[1→e²] (1/x)dx.",
    "explanation": "S = [ln(x)] từ 1 đến e² = ln(e²) - ln(1) = 2."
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
      "8 m²",
      "16 m²",
      "16/3 m²",
      "32/3 m²"
    ],
    "correctIndex": 3,
    "hint": "Gắn hệ trục tọa độ với đỉnh parabol (0; 4), hai chân (-2; 0) và (2; 0), phương trình y = 4 - x².",
    "explanation": "Diện tích cổng vòm là S = ∫[-2→2] (4 - x²)dx = 32/3 m²."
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
      "V = π ∫[a→b] f²(x) dx",
      "V = 2π ∫[a→b] f²(x) dx",
      "V = ∫[a→b] f²(x) dx",
      "V = π ∫[a→b] |f(x)| dx"
    ],
    "correctIndex": 0,
    "hint": "Công thức thể tích khối tròn xoay quay quanh Ox.",
    "explanation": "Theo công thức chuẩn: V = π ∫[a→b] [f(x)]² dx."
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
      "8π/3",
      "8/3",
      "4π/3",
      "4π"
    ],
    "correctIndex": 0,
    "hint": "V = π ∫[0→2] x² dx.",
    "explanation": "V = π [x³/3] từ 0 đến 2 = 8π/3 (chính là thể tích hình nón bán kính 2, chiều cao 2)."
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
      "15π/2",
      "8π",
      "7π",
      "15/2"
    ],
    "correctIndex": 0,
    "hint": "V = π ∫[1→4] (√x)² dx = π ∫[1→4] x dx.",
    "explanation": "V = π [x²/2] từ 1 đến 4 = π (16/2 - 1/2) = 15π/2."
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
      "π(e² - 1)/2",
      "πe²/2",
      "π(e² - 1)",
      "π(e - 1)"
    ],
    "correctIndex": 0,
    "hint": "V = π ∫[0→1] e^(2x) dx.",
    "explanation": "V = π [1/2 e^(2x)] từ 0 đến 1 = π(e² - 1)/2."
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
      "16π/3",
      "64π/3",
      "8π/3",
      "32π/3"
    ],
    "correctIndex": 3,
    "hint": "Cận là x = -2 đến x = 2, hoặc dùng công thức thể tích mặt cầu bán kính R = 2.",
    "explanation": "V = π ∫[-2→2] (4 - x²)dx = π · (32/3) = 32π/3."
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
      "π",
      "π/2",
      "π ln(2)",
      "π/4"
    ],
    "correctIndex": 1,
    "hint": "V = π ∫[1→2] (1/x²) dx.",
    "explanation": "V = π [-1/x] từ 1 đến 2 = π (-1/2 + 1) = π/2."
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
      "2π",
      "π²",
      "4π",
      "π"
    ],
    "correctIndex": 0,
    "hint": "V = π ∫[0→π] sin(x) dx.",
    "explanation": "V = π [-cos x] từ 0 đến π = π (1 + 1) = 2π."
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
      "π/3",
      "π/6",
      "π/15",
      "2π/15"
    ],
    "correctIndex": 3,
    "hint": "Giao điểm x = 0, x = 1. Trên [0; 1] thì x ≥ x² ≥ 0 nên V = π ∫[0→1] (x² - x⁴)dx.",
    "explanation": "V = π [x³/3 - x⁵/5] từ 0 đến 1 = π (1/3 - 1/5) = 2π/15."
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
      "18",
      "27"
    ],
    "correctIndex": 0,
    "hint": "Diện tích thiết diện S(x) = (2x)² = 4x². Thể tích V = ∫[0→3] S(x)dx.",
    "explanation": "V = ∫[0→3] 4x² dx = [4x³/3] từ 0 đến 3 = 4(27)/3 = 36."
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
      "π²/4",
      "π/4",
      "π²/2",
      "π/2"
    ],
    "correctIndex": 0,
    "hint": "V = π ∫[0→π/2] cos²(x) dx, dùng công thức hạ bậc cos²(x) = (1 + cos(2x))/2.",
    "explanation": "V = π ∫[0→π/2] (1 + cos 2x)/2 dx = π [x/2 + (sin 2x)/4] từ 0 đến π/2 = π · (π/4) = π²/4."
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
      "P(A|B) = P(A) · P(B)",
      "P(A|B) = P(AB) / P(B)",
      "P(A|B) = P(A) + P(B)",
      "P(A|B) = P(AB) / P(A)"
    ],
    "correctIndex": 1,
    "hint": "Xác suất của A khi biết B đã xảy ra.",
    "explanation": "Theo định nghĩa, P(A|B) = P(A ∩ B) / P(B) với P(B) > 0."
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
      "0.36",
      "0.144",
      "0.4",
      "0.6"
    ],
    "correctIndex": 2,
    "hint": "P(A|B) = P(AB) / P(B).",
    "explanation": "P(A|B) = 0.24 / 0.6 = 0.4."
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
      "0.15",
      "0.5",
      "0.8"
    ],
    "correctIndex": 2,
    "hint": "Khi A và B độc lập, việc B xảy ra không ảnh hưởng đến xác suất của A.",
    "explanation": "Vì A, B độc lập nên P(A|B) = P(A) = 0.5."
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
      "1/2",
      "1/6",
      "2/3",
      "1/3"
    ],
    "correctIndex": 2,
    "hint": "Không gian mẫu thu gọn B = {2, 4, 6}, biến cố A ∩ B = {4, 6}.",
    "explanation": "Trong 3 kết quả chẵn {2, 4, 6} có 2 kết quả lớn hơn 3 là {4, 6}. Vậy P(A|B) = 2/3."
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
      "5/12",
      "5/9",
      "1/4",
      "9/20"
    ],
    "correctIndex": 0,
    "hint": "P(Lý | Toán) = n(Toán ∩ Lý) / n(Toán).",
    "explanation": "P(Lý | Toán) = 10 / 24 = 5/12."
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
      "3/5",
      "1/3"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức nhân xác suất: P(A₁A₂) = P(A₁) · P(A₂|A₁).",
    "explanation": "P = (6/10) × (5/9) = 30/90 = 1/3."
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
      "0.6",
      "0.4",
      "0.5",
      "0.2"
    ],
    "correctIndex": 1,
    "hint": "Tính P(AB) = P(A) + P(B) - P(A ∪ B) trước.",
    "explanation": "P(AB) = 0.4 + 0.5 - 0.7 = 0.2. Do đó P(A|B) = 0.2 / 0.5 = 0.4."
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
      "1/4",
      "1/3",
      "1/2",
      "2/3"
    ],
    "correctIndex": 1,
    "hint": "Không gian mẫu thu gọn B = {NN, NS, SN}.",
    "explanation": "Trong 3 kết quả có ít nhất 1 mặt ngửa {NN, NS, SN}, chỉ có 1 kết quả cả 2 đều ngửa {NN}. Vậy xác suất là 1/3."
  },
  {
    "id": "M12_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm xác suất có điều kiện và công thức nhân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho P(B) = 0.8 và P(A|B) = 0.5, P(A'|B) bằng:",
    "options": [
      "0.2",
      "0.4",
      "0.5",
      "0.3"
    ],
    "correctIndex": 2,
    "hint": "P(A'|B) = 1 - P(A|B).",
    "explanation": "Với cùng điều kiện B, biến cố đối A' thỏa mãn P(A'|B) = 1 - P(A|B) = 1 - 0.5 = 0.5."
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
      "3/8",
      "15/64",
      "15/56",
      "5/14"
    ],
    "correctIndex": 2,
    "hint": "Lần 1 lấy được bi đen, lần 2 lấy được bi trắng.",
    "explanation": "P = P(Đ₁) · P(T₂|Đ₁) = (3/8) × (5/7) = 15/56."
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
      "P(A) = P(B)·P(A|B) + P(B')·P(A|B')",
      "P(A) = P(A|B) + P(A|B')",
      "P(A) = P(B)·P(A|B) - P(B')·P(A|B')",
      "P(A) = P(B)·P(B|A) + P(B')·P(B'|A)"
    ],
    "correctIndex": 0,
    "hint": "Phân hoạch không gian mẫu theo B và biến cố đối B'.",
    "explanation": "Theo công thức xác suất toàn phần: P(A) = P(B)·P(A|B) + P(B')·P(A|B')."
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
      "0.2",
      "0.32",
      "0.38"
    ],
    "correctIndex": 2,
    "hint": "P(B') = 1 - 0.4 = 0.6. Áp dụng công thức xác suất toàn phần.",
    "explanation": "P(A) = 0.4 × 0.5 + 0.6 × 0.2 = 0.20 + 0.12 = 0.32."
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
      "0.035",
      "0.032",
      "0.028",
      "0.07"
    ],
    "correctIndex": 1,
    "hint": "P(Phế phẩm) = 0.6 × 0.02 + 0.4 × 0.05.",
    "explanation": "P = 0.6 × 0.02 + 0.4 × 0.05 = 0.012 + 0.020 = 0.032."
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
      "5/8",
      "3/8",
      "1/2",
      "3/5"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức Bayes: P(I | Phế phẩm) = [P(I)·P(PP|I)] / P(PP).",
    "explanation": "P(I | PP) = (0.6 × 0.02) / 0.032 = 0.012 / 0.032 = 12/32 = 3/8."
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
      "7/10",
      "1/2",
      "4/5",
      "3/5"
    ],
    "correctIndex": 0,
    "hint": "Xác suất chọn mỗi hộp là 1/2.",
    "explanation": "P(Đỏ) = 1/2 × (3/5) + 1/2 × (4/5) = 7/10."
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
    "explanation": "P(Hộp I | Đỏ) = (1/2 × 3/5) / (7/10) = (3/10) / (7/10) = 3/7."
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
      "0.067",
      "0.095",
      "0.018",
      "0.049"
    ],
    "correctIndex": 0,
    "hint": "P(+) = P(Bệnh)·P(+|Bệnh) + P(Không bệnh)·P(+|Không bệnh).",
    "explanation": "P(+) = 0.02 × 0.90 + 0.98 × 0.05 = 0.018 + 0.049 = 0.067."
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
      "18.0%",
      "90.0%",
      "26.9%",
      "50.0%"
    ],
    "correctIndex": 2,
    "hint": "P(Bệnh | +) = 0.018 / 0.067.",
    "explanation": "Theo công thức Bayes: P(Bệnh | +) = 0.018 / 0.067 = 18/67 ≈ 0.2687 = 26.9%."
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
      "10/21",
      "11/21",
      "1/2",
      "4/7"
    ],
    "correctIndex": 1,
    "hint": "Chia 2 trường hợp bi chuyển từ A sang B là trắng (4/6) hoặc đen (2/6).",
    "explanation": "P = (4/6)×(4/7) + (2/6)×(3/7) = 16/42 + 6/42 = 22/42 = 11/21."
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
      "3/8",
      "5/8",
      "1/3",
      "7/24"
    ],
    "correctIndex": 0,
    "hint": "P(C | Trúng) = (1/3 × 0.9) / [1/3 × (0.7 + 0.8 + 0.9)].",
    "explanation": "P(C | Trúng) = 0.9 / (0.7 + 0.8 + 0.9) = 0.9 / 2.4 = 9/24 = 3/8."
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
      "40",
      "50",
      "70",
      "60"
    ],
    "correctIndex": 3,
    "hint": "R = đầu mút phải của nhóm cuối cùng - đầu mút trái của nhóm đầu tiên.",
    "explanation": "R = 70 - 10 = 60."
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
      "ΔQ = (Q₃ - Q₁)/2",
      "ΔQ = Q₂ - Q₁",
      "ΔQ = Q₃ + Q₁",
      "ΔQ = Q₃ - Q₁"
    ],
    "correctIndex": 3,
    "hint": "Hiệu giữa tứ phân vị thứ ba và tứ phân vị thứ nhất.",
    "explanation": "Khoảng tứ phân vị là ΔQ = Q₃ - Q₁, đo mức độ phân tán của 50% số liệu ở giữa."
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
      "20",
      "10",
      "30"
    ],
    "correctIndex": 0,
    "hint": "Giá trị đại diện bằng trung bình cộng hai đầu mút.",
    "explanation": "c = (20 + 30)/2 = 25."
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
      "[20; 30)",
      "[10; 20)",
      "[0; 10)"
    ],
    "correctIndex": 2,
    "hint": "Vị trí Q₁ ứng với n/4 = 40/4 = 10.",
    "explanation": "Tần số tích lũy nhóm 1 là 8 (< 10), đến nhóm 2 là 8 + 12 = 20 (≥ 10). Vậy Q₁ thuộc nhóm [10; 20)."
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
      "12",
      "11",
      "35/3",
      "40/3"
    ],
    "correctIndex": 2,
    "hint": "Q₁ = uₘ + [(n/4 - C) / nₘ] · (uₘ₊₁ - uₘ).",
    "explanation": "Q₁ = 10 + [(10 - 8)/12] × 10 = 10 + 20/12 = 10 + 5/3 = 35/3."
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
      "22",
      "20",
      "15",
      "18"
    ],
    "correctIndex": 1,
    "hint": "Vị trí n/2 = 20 trùng với tần số tích lũy cuối nhóm [10; 20).",
    "explanation": "Vì tần số tích lũy đến hết nhóm [10; 20) là 8 + 12 = 20 = n/2 nên Q₂ = 10 + [(20 - 8)/12]×10 = 20."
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
      "180/7",
      "25",
      "28",
      "190/7"
    ],
    "correctIndex": 3,
    "hint": "Vị trí 3n/4 = 30 thuộc nhóm [20; 30) với C = 20, nₘ = 14.",
    "explanation": "Q₃ = 20 + [(30 - 20)/14] × 10 = 20 + 50/7 = 190/7."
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
      "315/21",
      "340/21",
      "15",
      "325/21"
    ],
    "correctIndex": 3,
    "hint": "ΔQ = Q₃ - Q₁ = 190/7 - 35/3.",
    "explanation": "ΔQ = 190/7 - 35/3 = (570 - 245)/21 = 325/21."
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
      "25",
      "22",
      "24",
      "21"
    ],
    "correctIndex": 1,
    "hint": "Nhóm chứa mốt là [20; 30) có tần số lớn nhất là 14. M₀ = uₘ + [(nₘ - nₘ₋₁) / (2nₘ - nₘ₋₁ - nₘ₊₁)] · h.",
    "explanation": "M₀ = 20 + [(14 - 12) / (28 - 12 - 6)] × 10 = 20 + (2/10) × 10 = 22."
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
      "Không bị ảnh hưởng bởi các giá trị ngoại lệ (quá lớn hoặc quá nhỏ)",
      "Luôn lớn hơn khoảng biến thiên R",
      "Dùng tất cả các giá trị trong mẫu để tính",
      "Luôn bằng một nửa khoảng biến thiên R"
    ],
    "correctIndex": 0,
    "hint": "Xem xét 25% số liệu hai đầu mút của mẫu.",
    "explanation": "Khoảng tứ phân vị ΔQ chỉ xét 50% số liệu ở giữa nên không bị ảnh hưởng bởi các giá trị bất thường (ngoại lệ)."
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
      "s = s² / n",
      "s = √(s²)",
      "s = 2s²",
      "s = (s²)²"
    ],
    "correctIndex": 1,
    "hint": "Độ lệch chuẩn là căn bậc hai số học của phương sai.",
    "explanation": "Độ lệch chuẩn s = √(s²) và có cùng đơn vị đo với dữ liệu ban đầu."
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
      "10",
      "12",
      "11",
      "10.5"
    ],
    "correctIndex": 2,
    "hint": "Giá trị đại diện lần lượt là 5 và 15.",
    "explanation": "x̄ = (4×5 + 6×15) / (4 + 6) = (20 + 90) / 10 = 11."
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
      "24",
      "20",
      "16",
      "25"
    ],
    "correctIndex": 0,
    "hint": "s² = [4(5 - 11)² + 6(15 - 11)²] / 10.",
    "explanation": "s² = [4(36) + 6(16)] / 10 = (144 + 96) / 10 = 240 / 10 = 24."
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
      "4.5",
      "6.125",
      "3.5",
      "2.5"
    ],
    "correctIndex": 2,
    "hint": "Tính √12.25.",
    "explanation": "s = √12.25 = 3.5."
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
      "5",
      "5.5",
      "4.5",
      "4"
    ],
    "correctIndex": 0,
    "hint": "Giá trị đại diện lần lượt là 3, 5, 7.",
    "explanation": "x̄ = (2×3 + 6×5 + 2×7) / 10 = (6 + 30 + 14) / 10 = 5."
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
      "2.0",
      "3.2",
      "1.6",
      "1.2"
    ],
    "correctIndex": 2,
    "hint": "s² = [2(3-5)² + 6(5-5)² + 2(7-5)²] / 10.",
    "explanation": "s² = (2×4 + 6×0 + 2×4) / 10 = 16 / 10 = 1.6."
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
      "Lớp 12B học giỏi hơn lớp 12A",
      "Điểm thi của lớp 12B đồng đều hơn lớp 12A",
      "Điểm thi của lớp 12A đồng đều hơn lớp 12B",
      "Hai lớp có mức độ phân tán điểm như nhau"
    ],
    "correctIndex": 2,
    "hint": "Độ lệch chuẩn càng nhỏ thì số liệu càng tập trung gần giá trị trung bình.",
    "explanation": "Vì s(12A) = 1.1 < s(12B) = 1.8 nên điểm của lớp 12A ít phân tán (đồng đều) hơn lớp 12B."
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
      "5",
      "√5",
      "25",
      "6"
    ],
    "correctIndex": 0,
    "hint": "Công thức rút gọn: s² = [∑(nᵢ·cᵢ²)/n] - x̄².",
    "explanation": "s² = 30 - 5² = 30 - 25 = 5."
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
      "Không thay đổi",
      "Tăng thêm 10",
      "Giảm đi 10",
      "Tăng thêm 100"
    ],
    "correctIndex": 0,
    "hint": "Độ lệch (cᵢ - x̄) không đổi khi tịnh tiến toàn bộ dữ liệu.",
    "explanation": "Khi cộng cùng một hằng số vào mọi giá trị, x̄ tăng thêm 10 nhưng (cᵢ - x̄) giữ nguyên nên phương sai s² không đổi."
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
      "Tăng thêm 2",
      "Không thay đổi",
      "Tăng gấp 4 lần",
      "Tăng gấp 2 lần"
    ],
    "correctIndex": 3,
    "hint": "Phương sai tăng 2² = 4 lần nên độ lệch chuẩn tăng 2 lần.",
    "explanation": "Khi nhân dữ liệu với k = 2, phương sai mới là k²s² = 4s², suy ra độ lệch chuẩn mới là 2s."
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
      "x⁴ + sin(x) + C",
      "x⁴ - sin(x) + C",
      "x⁴/4 - sin(x) + C",
      "12x² + sin(x) + C"
    ],
    "correctIndex": 1,
    "hint": "∫cos(x)dx = sin(x) + C.",
    "explanation": "∫(4x³ - cos x)dx = x⁴ - sin(x) + C."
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
      "8",
      "6",
      "12"
    ],
    "correctIndex": 0,
    "hint": "Nguyên hàm là x³ + x.",
    "explanation": "[x³ + x] từ 0 đến 2 = 8 + 2 = 10."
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
      "-4/3",
      "4/3",
      "8/3",
      "2/3"
    ],
    "correctIndex": 1,
    "hint": "Trên [-1; 1], x² - 1 ≤ 0 nên |x² - 1| = 1 - x².",
    "explanation": "S = ∫[-1→1] (1 - x²)dx = 2[x - x³/3] từ 0 đến 1 = 2(2/3) = 4/3."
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
      "4π/3",
      "4π",
      "2π/3",
      "2π"
    ],
    "correctIndex": 0,
    "hint": "V = π ∫[0→1] (2x)² dx = π ∫[0→1] 4x² dx.",
    "explanation": "V = π [4x³/3] từ 0 đến 1 = 4π/3."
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
      "0.9",
      "0.5",
      "0.18",
      "0.3"
    ],
    "correctIndex": 2,
    "hint": "Công thức nhân xác suất: P(AB) = P(A) · P(B|A).",
    "explanation": "P(AB) = 0.3 × 0.6 = 0.18."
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
      "3",
      "1/2",
      "3/2",
      "2"
    ],
    "correctIndex": 2,
    "hint": "e^(2 ln 2) = e^(ln 4) = 4.",
    "explanation": "I = [1/2 e^(2x)] từ 0 đến ln2 = 1/2 (4 - 1) = 3/2."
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
      "5√2",
      "10",
      "50",
      "5"
    ],
    "correctIndex": 0,
    "hint": "x̄ = 25. Tính phương sai s² rồi lấy căn bậc hai.",
    "explanation": "x̄ = 25. s² = [5(15-25)² + 10(25-25)² + 5(35-25)²]/20 = (500 + 500)/20 = 50 ⇒ s = √50 = 5√2."
  },
  {
    "id": "M12_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: Nguyên hàm, Tích phân & Thống kê Xác suất",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho P(B) = 0.5, P(A|B) = 0.4, P(A|B') = 0.6. Giá trị của P(B|A) bằng:",
    "options": [
      "0.2",
      "0.6",
      "0.5",
      "0.4"
    ],
    "correctIndex": 3,
    "hint": "Tính P(A) = 0.5×0.4 + 0.5×0.6 = 0.5 rồi dùng công thức Bayes.",
    "explanation": "P(A) = 0.2 + 0.3 = 0.5. P(B|A) = (0.5 × 0.4) / 0.5 = 0.4."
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
      "2",
      "1/2",
      "π/4"
    ],
    "correctIndex": 0,
    "hint": "1 + tan²x = 1/cos²x có nguyên hàm là tan(x).",
    "explanation": "I = [tan(x)] từ 0 đến π/4 = tan(π/4) - tan(0) = 1."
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
      "4",
      "5",
      "-4"
    ],
    "correctIndex": 0,
    "hint": "∫[0→2] f(x)dx = F(2) - F(0).",
    "explanation": "F(2) - F(0) = 5 ⇒ F(2) = 5 + F(0) = 5 + 1 = 6."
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
      "(-∞; -1)",
      "(3; +∞)",
      "(-1; +∞)"
    ],
    "correctIndex": 0,
    "hint": "y' = 3x² - 6x - 9 < 0.",
    "explanation": "y' = 3(x² - 2x - 3) < 0 ⇔ -1 < x < 3. Vậy hàm số nghịch biến trên (-1; 3)."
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
      "1",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Hàm trùng phương có ab = (-1)(4) = -4 < 0.",
    "explanation": "Vì a·b < 0 nên phương trình y' = 0 có 3 nghiệm phân biệt, hàm số có 3 điểm cực trị."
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
      "y = -1",
      "x = -2",
      "y = -2",
      "y = 3"
    ],
    "correctIndex": 3,
    "hint": "lim(x→±∞) (3x - 2)/(x + 2) = 3.",
    "explanation": "Tiệm cận ngang của đồ thị hàm phân thức bậc 1/bậc 1 là y = 3/1 = 3."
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
      "2",
      "0",
      "4",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Tính y tại các điểm dừng trong [1; 3] và tại hai đầu mút x = 1, x = 3.",
    "explanation": "y' = 3x² - 6x = 0 ⇔ x = 0 (loại) hoặc x = 2 ∈ [1; 3]. y(1) = 2, y(2) = 0, y(3) = 4. Vậy min = 0."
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
      "y = x - 1",
      "y = x + 1",
      "y = x + 3",
      "y = x - 3"
    ],
    "correctIndex": 2,
    "hint": "Chia (x² + x - 1) cho (x - 2).",
    "explanation": "x² + x - 1 = (x - 2)(x + 3) + 5 nên y = x + 3 + 5/(x - 2). Tiệm cận xiên là y = x + 3."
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
      "6",
      "2",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Số điểm cực trị bằng số nghiệm bội lẻ của f'(x) = 0.",
    "explanation": "f'(x) đổi dấu qua x = 1 (bội 1) và x = 3 (bội 3), không đổi dấu qua x = -2 (bội 2). Vậy có 2 điểm cực trị."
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
      "0",
      "2",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Phân tích x³ - 3x + 2 = (x - 1)²(x + 2).",
    "explanation": "Phương trình x³ - 3x + 2 = 0 ⇔ (x - 1)²(x + 2) = 0 có 2 nghiệm phân biệt x = 1 và x = -2, nên có 2 giao điểm."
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
      "2",
      "1",
      "Vô số",
      "0"
    ],
    "correctIndex": 1,
    "hint": "y' = (2 - m)/(x + 2)² > 0 ⇔ m < 2.",
    "explanation": "Hàm đồng biến khi 2 - m > 0 ⇔ m < 2. Vì m nguyên dương nên m = 1 (có 1 giá trị)."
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
      "10",
      "25/4",
      "6",
      "8"
    ],
    "correctIndex": 0,
    "hint": "y' = 1 - 9/x² = 0 ⇔ x = 3 ∈ [1; 4].",
    "explanation": "y(1) = 10, y(3) = 6, y(4) = 4 + 9/4 = 25/4 = 6.25. Vậy Max = 10 tại x = 1."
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
      "m = 5",
      "m = 1 hoặc m = 5",
      "m = -1",
      "m = 1"
    ],
    "correctIndex": 0,
    "hint": "Điều kiện cần y'(3) = 0, điều kiện đủ y''(3) < 0.",
    "explanation": "y'(x) = x² - 2mx + m² - 4. y'(3) = 9 - 6m + m² - 4 = 0 ⇔ m² - 6m + 5 = 0 ⇔ m = 1 hoặc m = 5. Với y''(3) = 6 - 2m < 0 ⇔ m > 3 nên chọn m = 5."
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
      "2√6",
      "4",
      "24",
      "√6"
    ],
    "correctIndex": 0,
    "hint": "AB = √[(x_B - x_A)² + (y_B - y_A)² + (z_B - z_A)²].",
    "explanation": "AB = (2; 2; -4) ⇒ |AB| = √(4 + 4 + 16) = √24 = 2√6."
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
      "z - 3 = 0",
      "y + 1 = 0",
      "x - 2 = 0",
      "y - 1 = 0"
    ],
    "correctIndex": 1,
    "hint": "Mặt phẳng song song với (Oxz) có dạng y = b.",
    "explanation": "Mặt phẳng song song (Oxz) có vectơ pháp tuyến j = (0; 1; 0) và đi qua M có y = -1, nên phương trình là y + 1 = 0."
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
      "(x + 1)² + (y - 2)² + (z - 1)² = 9",
      "(x - 1)² + (y + 2)² + (z + 1)² = 9",
      "(x - 1)² + (y - 2)² + (z - 1)² = 9",
      "(x + 1)² + (y - 2)² + (z - 1)² = 3"
    ],
    "correctIndex": 0,
    "hint": "Thay a = -1, b = 2, c = 1, R = 3 vào phương trình chuẩn.",
    "explanation": "(x - (-1))² + (y - 2)² + (z - 1)² = 3² ⇔ (x + 1)² + (y - 2)² + (z - 1)² = 9."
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
      "u = (-2; 1; 3)",
      "u = (1; 2; -1)",
      "u = (2; 1; 3)",
      "u = (2; -1; 3)"
    ],
    "correctIndex": 3,
    "hint": "Đường thẳng vuông góc với mặt phẳng nhận vectơ pháp tuyến của mặt phẳng làm vectơ chỉ phương.",
    "explanation": "Vectơ pháp tuyến của (P) là n = (2; -1; 3) cũng chính là vectơ chỉ phương của Δ."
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
      "3",
      "4/3",
      "6",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức khoảng cách từ điểm đến mặt phẳng.",
    "explanation": "d(M, (P)) = |2(2) - (-1) + 2(2) - 3| / √(4 + 1 + 4) = |4 + 1 + 4 - 3| / 3 = 6/3 = 2."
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
    "explanation": "u_d = (2; -1; 2), n_P = (2; 1; -1). u_d · n_P = 4 - 1 - 2 = 1 ≠ 0 nên d cắt (P) (không vuông góc)."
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
      "√2 / 2",
      "√6 / 3",
      "√3 / 3",
      "1 / √3"
    ],
    "correctIndex": 1,
    "hint": "sin(d, (P)) = |u · n_P| / (|u| · |n_P|).",
    "explanation": "u = (1; 0; 1), n_P = (1; 1; 1). sin φ = |1 + 0 + 1| / (√2 · √3) = 2 / √6 = √6 / 3."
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
      "(0; 0; 0)",
      "(1; 1; 1)",
      "(3; 3; 3)",
      "(2; 2; 2)"
    ],
    "correctIndex": 3,
    "hint": "Gọi H(t; t; t) ∈ d, giải AH · u_d = 0.",
    "explanation": "AH = (t - 1; t - 2; t - 3), u_d = (1; 1; 1). AH · u_d = 3t - 6 = 0 ⇔ t = 2 ⇒ H(2; 2; 2)."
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
      "√5",
      "√10",
      "2√2"
    ],
    "correctIndex": 3,
    "hint": "Tìm tâm I, bán kính R và khoảng cách d = d(I, (Oxy)) = |z_I|, rồi tính r = √(R² - d²).",
    "explanation": "Tâm I(2; -1; 1), R = √(4 + 1 + 1 + 3) = 3. Khoảng cách đến (Oxy) là d = |1| = 1. Do đó bán kính đường tròn giao tuyến là r = √(3² - 1²) = √8 = 2√2."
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
      "1/6",
      "1/2",
      "1",
      "1/3"
    ],
    "correctIndex": 3,
    "hint": "V = 1/6 |[AB, AC]·AD|.",
    "explanation": "AB = (-1; 1; 0), AC = (-1; 0; 1), AD = (0; 1; 1). [AB, AC] = (1; 1; 1). [AB, AC]·AD = 0 + 1 + 1 = 2 ⇒ V = 2/6 = 1/3."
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
      "6",
      "4",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Nguyên hàm là x³ + x² + x.",
    "explanation": "I = [x³ + x² + x] từ 0 đến 1 = 1 + 1 + 1 = 3."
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
      "0.24",
      "0.2",
      "0.3",
      "0.9"
    ],
    "correctIndex": 0,
    "hint": "P(AB) = P(B) · P(A|B).",
    "explanation": "P(AB) = 0.4 × 0.6 = 0.24."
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
      "8/3",
      "4/3",
      "2/3"
    ],
    "correctIndex": 2,
    "hint": "x² - 4x + 3 = 0 có nghiệm x = 1 và x = 3.",
    "explanation": "S = ∫[1→3] |x² - 4x + 3|dx = ∫[1→3] (-x² + 4x - 3)dx = 4/3."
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
      "0.050",
      "0.019",
      "0.012",
      "0.025"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức xác suất toàn phần.",
    "explanation": "P(Lỗi) = 0.7 × 0.01 + 0.3 × 0.04 = 0.007 + 0.012 = 0.019."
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
      "12/19",
      "4/5",
      "7/19",
      "3/10"
    ],
    "correctIndex": 0,
    "hint": "P(Loại II | Lỗi) = (0.3 × 0.04) / 0.019.",
    "explanation": "P(Loại II | Lỗi) = 0.012 / 0.019 = 12/19."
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
      "7π",
      "15/2",
      "15π/2",
      "9π/2"
    ],
    "correctIndex": 2,
    "hint": "V = π ∫[0→3] (x + 1)dx.",
    "explanation": "V = π [x²/2 + x] từ 0 đến 3 = π (9/2 + 3) = 15π/2."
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
    "explanation": "I = [(x + 1)e^x] từ 0 đến 1 - ∫[0→1] e^x dx = (2e - 1) - (e - 1) = e."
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
      "3",
      "12",
      "24",
      "6"
    ],
    "correctIndex": 3,
    "hint": "Đặt t = 2x ⇒ dx = dt/2.",
    "explanation": "∫[0→2] f(2x)dx = 1/2 ∫[0→4] f(t)dt = 12/2 = 6."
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
      "29/60",
      "9/20",
      "31/60"
    ],
    "correctIndex": 1,
    "hint": "P(Hộp 1) = 1/6, P(Hộp 2) = 5/6.",
    "explanation": "P(Đỏ) = (1/6)×(4/10) + (5/6)×(5/10) = 4/60 + 25/60 = 29/60."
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
      "1",
      "e + 1",
      "e",
      "e - 1"
    ],
    "correctIndex": 3,
    "hint": "Đặt u = sin(x) ⇒ du = cos(x)dx.",
    "explanation": "I = ∫[0→1] e^u du = e^1 - e^0 = e - 1."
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
      "(-1; 1)",
      "(1; +∞)",
      "(-∞; -1)",
      "(-∞; 0)"
    ],
    "correctIndex": 1,
    "hint": "y' = 4x(x² - 1) > 0.",
    "explanation": "y' > 0 ⇔ x ∈ (-1; 0) ∪ (1; +∞). Trong các phương án, (1; +∞) là khoảng đồng biến."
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
      "ln(x) + 2x² + C",
      "-1/x² + 2 + C",
      "ln(x) + x² + C",
      "1/x² + x² + C"
    ],
    "correctIndex": 2,
    "hint": "∫(1/x)dx = ln|x| + C.",
    "explanation": "Với x > 0, ∫(1/x + 2x)dx = ln(x) + x² + C."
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
      "√10",
      "3",
      "√14"
    ],
    "correctIndex": 3,
    "hint": "Tính tọa độ u + v trước rồi lấy độ dài.",
    "explanation": "u + v = (3; -1; 2) ⇒ |u + v| = √(9 + 1 + 4) = √14."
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
      "y = 1/2",
      "x = 3",
      "x = 2"
    ],
    "correctIndex": 0,
    "hint": "Giải mẫu 2x + 6 = 0.",
    "explanation": "Mẫu bằng 0 tại x = -3 (tử bằng -5 ≠ 0) nên tiệm cận đứng là x = -3."
  },
  {
    "id": "M12_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho mẫu số liệu ghép nhóm: [0; 5): 3, [5; 10): 7, [10; 15): 6, [15; 20): 4. Nhóm chứa trung vị là:",
    "options": [
      "[5; 10)",
      "[0; 5)",
      "[10; 15)",
      "[15; 20)"
    ],
    "correctIndex": 0,
    "hint": "Tổng số liệu n = 20, tìm nhóm chứa vị trí n/2 = 10.",
    "explanation": "Tần số tích lũy: nhóm 1 là 3, nhóm 2 là 3 + 7 = 10 ≥ 10. Vậy nhóm chứa trung vị là [5; 10)."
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
      "x - 2y + 3z - 6 = 0",
      "x + y + z - 3 = 0",
      "x - 2y + 3z + 2 = 0",
      "x - 2y + 3z - 2 = 0"
    ],
    "correctIndex": 3,
    "hint": "1(x - 1) - 2(y - 1) + 3(z - 1) = 0.",
    "explanation": "x - 1 - 2y + 2 + 3z - 3 = 0 ⇔ x - 2y + 3z - 2 = 0."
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
      "5/2",
      "7/2",
      "3/2"
    ],
    "correctIndex": 1,
    "hint": "Nguyên hàm là x² + 1/x.",
    "explanation": "I = [x² + 1/x] từ 1 đến 2 = (4 + 1/2) - (1 + 1) = 9/2 - 2 = 5/2."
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
      "A và B xung khắc",
      "A và B độc lập",
      "P(A|B) = 0.5",
      "P(A ∪ B) = 1.1"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra xem P(AB) có bằng P(A)·P(B) hay không.",
    "explanation": "P(A)·P(B) = 0.6 × 0.5 = 0.3 = P(AB), suy ra A và B là hai biến cố độc lập."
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
      "8",
      "2√2",
      "4",
      "3√2"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng BĐT Bunhiacopxki: (x + √(8 - x²))² ≤ 2(x² + 8 - x²) = 16.",
    "explanation": "Tập xác định [-2√2; 2√2]. Ta có y ≤ √(2·8) = 4, dấu bằng tại x = 2."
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
      "1",
      "√13",
      "√10"
    ],
    "correctIndex": 2,
    "hint": "Khoảng cách từ I(a; b; c) đến trục Ox bằng √(b² + c²).",
    "explanation": "Hình chiếu của I lên Ox là H(1; 0; 0). R = IH = √(0 + (-2)² + 3²) = √13."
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
      "x = 1",
      "y = -1",
      "x = -1",
      "y = 3"
    ],
    "correctIndex": 0,
    "hint": "y' = -3x² + 3 = 0 ⇔ x = ±1.",
    "explanation": "y' đổi dấu từ (+) sang (-) khi qua x = 1, nên x = 1 là điểm cực đại."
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
      "e = (1; 1; 1)",
      "c = (1; 2; 3)",
      "d = (2; -1; 1)"
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra tích vô hướng a · v = 0.",
    "explanation": "a · b = 1·2 + 2·2 + (-3)·2 = 2 + 4 - 6 = 0 nên b ⊥ a."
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
      "10",
      "8",
      "12",
      "4"
    ],
    "correctIndex": 1,
    "hint": "∫[0→2] 2 dx = 4.",
    "explanation": "3·4 - 2(2 - 0) = 12 - 4 = 8."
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
      "10",
      "40",
      "55",
      "30"
    ],
    "correctIndex": 1,
    "hint": "R = 55 - 15.",
    "explanation": "Khoảng biến thiên R = 55 - 15 = 40."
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
      "2 e^(2x - 1) + C",
      "e^(2x - 1) + C",
      "1/2 e^(2x) + C",
      "1/2 e^(2x - 1) + C"
    ],
    "correctIndex": 3,
    "hint": "∫e^(ax+b)dx = (1/a)e^(ax+b) + C.",
    "explanation": "∫e^(2x - 1)dx = 1/2 e^(2x - 1) + C."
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
      "2/3",
      "4/3",
      "8/3",
      "1/3"
    ],
    "correctIndex": 1,
    "hint": "x² = 1 ⇔ x = ±1.",
    "explanation": "S = ∫[-1→1] (1 - x²)dx = 2(1 - 1/3) = 4/3."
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
      "0°",
      "45°",
      "90°",
      "60°"
    ],
    "correctIndex": 2,
    "hint": "Tính tích vô hướng n_P · n_Q.",
    "explanation": "n_P = (1; 1; 0), n_Q = (1; -1; 0). n_P · n_Q = 1 - 1 + 0 = 0 ⇒ (P) ⊥ (Q), góc bằng 90°."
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
      "3/10",
      "21/90",
      "7/10"
    ],
    "correctIndex": 0,
    "hint": "Sau khi rút 1 bi đỏ, trong hộp còn 2 bi đỏ và 7 bi xanh.",
    "explanation": "P(Xanh₂ | Đỏ₁) = 7 / (2 + 7) = 7/9."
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
      "y = x - 1",
      "y = 2x + 1",
      "y = 2x - 1",
      "y = 2x - 3"
    ],
    "correctIndex": 2,
    "hint": "2x² - 3x + 2 = (x - 1)(2x - 1) + 1.",
    "explanation": "y = 2x - 1 + 1/(x - 1) nên tiệm cận xiên là y = 2x - 1."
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
      "7/6",
      "7/3",
      "5/6"
    ],
    "correctIndex": 1,
    "hint": "Đặt u = x² + 1 ⇒ x dx = du/2.",
    "explanation": "I = 1/2 ∫[1→2] u² du = 1/6 [u³] từ 1 đến 2 = (8 - 1)/6 = 7/6."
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
      "(-∞; +∞)",
      "(-2; 2)",
      "(-∞; 2) và (2; +∞)",
      "ℝ \\ {2}"
    ],
    "correctIndex": 2,
    "hint": "y' = -3/(x - 2)² < 0 ∀x ≠ 2.",
    "explanation": "Đạo hàm âm trên từng khoảng xác định nên hàm số nghịch biến trên (-∞; 2) và (2; +∞)."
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
      "(1; -1; 2)",
      "(1; 1; 2)",
      "(1; 1; 3)"
    ],
    "correctIndex": 2,
    "hint": "Cộng tọa độ 3 đỉnh rồi chia 3.",
    "explanation": "G = ((2+0+1)/3; (1+3-1)/3; (0+4+2)/3) = (1; 1; 2)."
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
      "0",
      "2",
      "1",
      "-2"
    ],
    "correctIndex": 1,
    "hint": "I = [-cos(x)] từ 0 đến π.",
    "explanation": "I = -cos(π) + cos(0) = 1 + 1 = 2."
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
      "3",
      "4",
      "5",
      "-5"
    ],
    "correctIndex": 1,
    "hint": "y' = -4x³ + 4x = 0 ⇔ x = 0, x = 1 (trên [0; 2]).",
    "explanation": "y(0) = 3, y(1) = -1 + 2 + 3 = 4, y(2) = -16 + 8 + 3 = -5. Vậy Max = 4."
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
      "12",
      "4",
      "3"
    ],
    "correctIndex": 2,
    "hint": "I(2; -1; 1).",
    "explanation": "d(I, (P)) = |4 + 2 + 1 + 5| / √(4 + 4 + 1) = 12 / 3 = 4."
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
      "π/2",
      "π/5",
      "π/3",
      "1/5"
    ],
    "correctIndex": 1,
    "hint": "V = π ∫[0→1] (x²)² dx = π ∫[0→1] x⁴ dx.",
    "explanation": "V = π [x⁵/5] từ 0 đến 1 = π/5."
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
      "0.3",
      "0.6",
      "0.2"
    ],
    "correctIndex": 0,
    "hint": "P(A) = P(B)·P(A|B) + P(B')·P(A|B').",
    "explanation": "P(A) = 0.25×0.8 + 0.75×0.4 = 0.2 + 0.3 = 0.5."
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
      "34 m",
      "26 m",
      "30 m",
      "18 m"
    ],
    "correctIndex": 0,
    "hint": "S = ∫[1→3] (3t² + 2t)dt.",
    "explanation": "S = [t³ + t²] từ 1 đến 3 = (27 + 9) - (1 + 1) = 36 - 2 = 34 m."
  },
  {
    "id": "M12_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử Tốt nghiệp THPT Toán 2026 - Đề số 3",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho mẫu số liệu ghép nhóm có 4 nhóm [0; 2): 1, [2; 4): 2, [4; 6): 1. Phương sai s² của mẫu bằng:",
    "options": [
      "4",
      "√2",
      "2",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Giá trị đại diện là 1, 3, 5; x̄ = 3.",
    "explanation": "s² = [1(1-3)² + 2(3-3)² + 1(5-3)²] / 4 = (4 + 0 + 4)/4 = 2."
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
      "1 < m < 2",
      "0 < m < 2",
      "m > 2",
      "1 ≤ m ≤ 2"
    ],
    "correctIndex": 0,
    "hint": "Đồ thị hàm trùng phương có y_CT = 1 (tại x = ±1) và y_CĐ = 2 (tại x = 0).",
    "explanation": "Đường thẳng y = m cắt đồ thị tại 4 điểm phân biệt khi y_CT < m < y_CĐ ⇔ 1 < m < 2."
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
      "ad - bc > 0",
      "ad - bc = 0",
      "ad - bc < 0",
      "a/c > 0"
    ],
    "correctIndex": 0,
    "hint": "y' = (ad - bc)/(cx + d)².",
    "explanation": "Đồ thị đi lên nghĩa là hàm đồng biến ⇒ y' > 0 ⇔ ad - bc > 0."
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
      "abc / 2",
      "abc / 3",
      "abc / 6"
    ],
    "correctIndex": 3,
    "hint": "Ba cạnh OA, OB, OC đôi một vuông góc.",
    "explanation": "V = 1/3 · OA · S_OBC = 1/3 · a · (1/2 bc) = abc / 6."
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
      "|a|·(x₂ - x₁)³ / 12",
      "|a|·(x₂ - x₁)² / 6",
      "|a|·(x₂ - x₁)³ / 3",
      "|a|·(x₂ - x₁)³ / 6"
    ],
    "correctIndex": 3,
    "hint": "Thử với y = x² - 1 có a = 1, x₁ = -1, x₂ = 1, S = 4/3.",
    "explanation": "Công thức tính nhanh diện tích parabol: S = |a|(x₂ - x₁)³ / 6. Kiểm tra với y = x² - 1: 1·2³/6 = 8/6 = 4/3."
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
      "Tính tích có hướng OM với tâm I",
      "Thay tọa độ M vào, nếu dương thì M thuộc (S)",
      "Thay tọa độ M vào vế trái, nếu bằng 0 thì M thuộc (S)",
      "Kiểm tra x₀ + y₀ + z₀ = R"
    ],
    "correctIndex": 2,
    "hint": "Phương trình mặt cầu là f(x, y, z) = 0.",
    "explanation": "M ∈ (S) khi và chỉ khi tọa độ M thỏa mãn phương trình của (S), tức vế trái bằng 0."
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
      "Tính đạo hàm Q'(x) = 0",
      "Kiểm tra tử thức P(x) hoặc tính giới hạn một bên xem có triệt tiêu nghiệm mẫu không",
      "Kết luận ngay tất cả nghiệm của Q(x) = 0 đều là tiệm cận đứng",
      "Chỉ lấy nghiệm dương của Q(x) = 0"
    ],
    "correctIndex": 1,
    "hint": "Nếu x₀ là nghiệm của cả tử và mẫu thì có thể bị triệt tiêu (không là TCĐ).",
    "explanation": "Phải rút gọn hoặc tính lim(x→x₀±) y; nếu giới hạn hữu hạn thì x = x₀ không phải tiệm cận đứng."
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
      "2a",
      "2 ∫[0→a] f(x)dx",
      "f(a) - f(-a)",
      "0"
    ],
    "correctIndex": 3,
    "hint": "Đồ thị hàm lẻ đối xứng qua gốc tọa độ O.",
    "explanation": "Với hàm lẻ f(-x) = -f(x) trên đoạn đối xứng [-a; a], ta luôn có ∫[-a→a] f(x)dx = 0."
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
      "24",
      "6",
      "0",
      "12"
    ],
    "correctIndex": 3,
    "hint": "x⁵·cos(x) là hàm lẻ trên [-2; 2].",
    "explanation": "∫[-2→2] x⁵·cos(x)dx = 0 (hàm lẻ), còn ∫[-2→2] 3 dx = 3 × (2 - (-2)) = 12."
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
      "2 điểm cực đại và 1 điểm cực tiểu",
      "2 điểm cực tiểu và 1 điểm cực đại",
      "Chỉ có 1 điểm cực đại"
    ],
    "correctIndex": 2,
    "hint": "Hình dáng chữ W khi a > 0, ab < 0.",
    "explanation": "Với a > 0 và ab < 0, đồ thị có dạng chữ W nên có 2 cực tiểu và 1 cực đại (tại x = 0)."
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
      "x₀x + y₀y + z₀z + D = 0",
      "A(x + x₀) + B(y + y₀) + C(z + z₀) = 0",
      "A(x - x₀) + B(y - y₀) + C(z - z₀) = 0",
      "Ax + By + Cz + D = 0"
    ],
    "correctIndex": 2,
    "hint": "Giữ nguyên véc-tơ pháp tuyến (A; B; C), thay tọa độ điểm M vào.",
    "explanation": "Mặt phẳng song song với (Q) có cùng vectơ pháp tuyến n = (A; B; C) và đi qua M nên có dạng A(x - x₀) + B(y - y₀) + C(z - z₀) = 0."
  },
  {
    "id": "M12_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Chiến thuật giải nhanh & Tối ưu điểm số 9+ môn Toán",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bấm máy Casio kiểm tra kết quả nguyên hàm F(x) của f(x): Ta tính [d/dx F(x)] tại x = x₀ bất kỳ rồi trừ đi giá trị nào sau đây? Nếu xấp xỉ 0 là ĐÚNG.",
    "options": [
      "F(x₀ + 1)",
      "f'(x₀)",
      "F(x₀)",
      "f(x₀)"
    ],
    "correctIndex": 3,
    "hint": "Định nghĩa nguyên hàm: F'(x) = f(x).",
    "explanation": "Vì F'(x) = f(x) nên tại x = x₀ thuộc miền xác định, hiệu d/dx[F(x)]|_{x=x₀} - f(x₀) phải bằng 0."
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
      "TCĐ x = -d/c và TCN y = b/d",
      "TCĐ x = -d/c và TCN y = a/c",
      "TCĐ x = d/c và TCN y = a/c"
    ],
    "correctIndex": 2,
    "hint": "Nghiệm mẫu cx + d = 0 và tỉ số hệ số bậc cao nhất của x.",
    "explanation": "Đồ thị hàm phân thức bậc 1/bậc 1 có tiệm cận đứng x = -d/c và tiệm cận ngang y = a/c."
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
      "a√3 / 2",
      "a√3",
      "a / 2",
      "a√2 / 2"
    ],
    "correctIndex": 0,
    "hint": "Đường kính mặt cầu ngoại tiếp bằng đường chéo hình lập phương.",
    "explanation": "Đường chéo hình lập phương cạnh a là a√3, nên bán kính mặt cầu ngoại tiếp R = a√3 / 2."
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
      "-3",
      "3",
      "7",
      "10"
    ],
    "correctIndex": 1,
    "hint": "Đổi cận: ∫[1→3] g(x)dx = -∫[3→1] g(x)dx = -2.",
    "explanation": "∫[1→3] [f(x) + g(x)]dx = 5 + (-2) = 3."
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
      "7/15",
      "8/15",
      "2/5",
      "1/3"
    ],
    "correctIndex": 0,
    "hint": "Số cách chọn 2 quả cùng màu là C(6,2) + C(4,2), tổng số cách là C(10,2).",
    "explanation": "P = (15 + 6) / 45 = 21 / 45 = 7/15."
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
    "explanation": "Max đạt tại x = 2: y(2) = (4 - 1)/(2 + 1) = 1."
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
      "x + y - z + 4 = 0",
      "x + y + z - 2 = 0",
      "x + y - z - 4 = 0"
    ],
    "correctIndex": 3,
    "hint": "Vectơ pháp tuyến của (P) là AB = (2; 2; -2) = 2(1; 1; -1).",
    "explanation": "1(x - 1) + 1(y - 2) - 1(z + 1) = 0 ⇔ x + y - z - 4 = 0."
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
      "0",
      "2",
      "1",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Chia tử cho mẫu: (2x + 1)/(x + 1) = 2 - 1/(x + 1).",
    "explanation": "I = [2x - ln(x + 1)] từ 0 đến 1 = 2 - ln(2). Vậy a = 2, b = -1 ⇒ a + b = 1."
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
      "13",
      "14",
      "10",
      "12"
    ],
    "correctIndex": 0,
    "hint": "y' = 3x² - 6x + m = 0 có 2 nghiệm phân biệt ⇔ Δ' = 9 - 3m > 0 ⇔ m < 3.",
    "explanation": "m ∈ [-10; 2] ∩ ℤ gồm các số từ -10 đến 2, có 2 - (-10) + 1 = 13 giá trị nguyên."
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
      "16",
      "8",
      "12",
      "4"
    ],
    "correctIndex": 1,
    "hint": "x³ - x = 3x ⇔ x³ - 4x = 0 có nghiệm x = -2, 0, 2.",
    "explanation": "S = 2 ∫[0→2] (4x - x³)dx = 2[2x² - x⁴/4] từ 0 đến 2 = 2(8 - 4) = 8."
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
      "3/7",
      "5/7",
      "2/7",
      "4/7"
    ],
    "correctIndex": 3,
    "hint": "Tính P(B) theo công thức xác suất toàn phần rồi áp dụng công thức Bayes.",
    "explanation": "P(B) = 0.4×0.5 + 0.6×0.25 = 0.20 + 0.15 = 0.35. P(A|B) = 0.20 / 0.35 = 4/7."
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
