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
    "explanation": "Bước 1: Tập xác định D = ℝ. Tính đạo hàm của hàm số y = x³ - 3x² + 2.\nBước 2: Ta có y' = 3x² - 6x = 3x(x - 2). Giải y' > 0 ⇔ 3x(x - 2) > 0 ⇔ x < 0 hoặc x > 2.\nBước 3: Vậy hàm số đồng biến trên các khoảng (-∞; 0) và (2; +∞). Lưu ý không dùng dấu hợp (∪) khi kết luận khoảng đồng biến."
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
    "explanation": "Bước 1: Tập xác định D = ℝ \\ {-1}. Áp dụng công thức đạo hàm hàm phân thức bậc nhất trên bậc nhất y = (ax + b)/(cx + d).\nBước 2: Ta có y' = (2·1 - (-1)·1)/(x + 1)² = 3/(x + 1)² > 0 với mọi x ≠ -1.\nBước 3: Vậy hàm số đồng biến trên từng khoảng (-∞; -1) và (-1; +∞). Tránh nhầm lẫn chọn đáp án có ký hiệu hợp (∪) hoặc ℝ."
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
    "explanation": "Bước 1: Tập xác định D = ℝ. Tính đạo hàm y' của hàm số trùng phương y = -x⁴ + 2x² - 3 và giải bất phương trình y' < 0.\nBước 2: y' = -4x³ + 4x = -4x(x² - 1) = -4x(x - 1)(x + 1). Xét dấu y': y' < 0 ⇔ -1 < x < 0 hoặc x > 1.\nBước 3: Vậy hàm số nghịch biến trên các khoảng (-1; 0) và (1; +∞)."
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
    "explanation": "Bước 1: Xét dấu đạo hàm f'(x) = (x - 1)²(x + 3)(x - 4) để tìm các khoảng mà f'(x) > 0.\nBước 2: Vì (x - 1)² ≥ 0 với mọi x (nghiệm bội chẵn x = 1 không làm đổi dấu f'(x)), nên f'(x) > 0 ⇔ (x + 3)(x - 4) > 0 và x ≠ 1 ⇔ x < -3 hoặc x > 4.\nBước 3: Hàm số đồng biến trên (-∞; -3) và (4; +∞), tức có 2 khoảng đồng biến."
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
    "explanation": "Bước 1: Hàm bậc ba y = ax³ + bx² + cx + d (a > 0) đồng biến trên ℝ khi và chỉ khi y' ≥ 0 với mọi x ∈ ℝ (tức Δ' ≤ 0).\nBước 2: Ta có y' = 3x² - 6mx + 3(m² - 1). Tính Δ' = (-3m)² - 3·3(m² - 1) = 9m² - 9m² + 9 = 9 > 0 với mọi m ∈ ℝ.\nBước 3: Vì Δ' > 0 nên y' = 0 luôn có 2 nghiệm phân biệt, hàm số luôn có khoảng nghịch biến. Vậy không có m thỏa mãn."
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
    "explanation": "Bước 1: Hàm số y = (x + 2)/(x + m) nghịch biến trên (1; +∞) khi và chỉ khi y' < 0 và điều kiện xác định x ≠ -m không thuộc (1; +∞).\nBước 2: Tính y' = (1·m - 2·1)/(x + m)² = (m - 2)/(x + m)² < 0 ⇔ m < 2. Điều kiện -m ∉ (1; +∞) ⇔ -m ≤ 1 ⇔ m ≥ -1.\nBước 3: Kết hợp hai điều kiện ta được -1 ≤ m < 2. Chú ý dấu bằng m = -1 vẫn thỏa mãn vì khi đó x ≠ 1 không nằm trong khoảng mở (1; +∞)."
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
    "explanation": "Bước 1: Tìm tập xác định của hàm số căn thức y = √(4 - x²) và tính đạo hàm y'.\nBước 2: Điều kiện 4 - x² ≥ 0 ⇔ -2 ≤ x ≤ 2, nên TXĐ là D = [-2; 2]. Với x ∈ (-2; 2), y' = -2x / [2√(4 - x²)] = -x / √(4 - x²). Giải y' > 0 ⇔ -x > 0 ⇔ x < 0.\nBước 3: Kết hợp với TXĐ, hàm số đồng biến trên khoảng (-2; 0)."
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
    "explanation": "Bước 1: Tập xác định D = ℝ \\ {0}. Tính đạo hàm y' của hàm số y = x + 4/x.\nBước 2: y' = 1 - 4/x² = (x² - 4)/x². Giải y' < 0 ⇔ x² - 4 < 0 (với x ≠ 0) ⇔ -2 < x < 2 và x ≠ 0.\nBước 3: Vậy hàm số nghịch biến trên hai khoảng (-2; 0) và (0; 2). Không được gộp thành (-2; 2) vì hàm gián đoạn tại x = 0."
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
    "explanation": "Bước 1: Áp dụng công thức đạo hàm hàm hợp cho g(x) = f(x² - 2): g'(x) = 2x · f'(x² - 2).\nBước 2: Với x > 0, g'(x) > 0 ⇔ f'(x² - 2) > 0 ⇔ -(x² - 2 - 1)(x² - 2 - 3) > 0 ⇔ (x² - 3)(x² - 5) < 0 ⇔ 3 < x² < 5 ⇔ √3 < x < √5.\nBước 3: Vậy hàm số g(x) đồng biến trên khoảng (√3; √5)."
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
    "explanation": "Bước 1: Hàm bậc ba với hệ số a = 1 > 0 đồng biến trên ℝ khi và chỉ khi y' ≥ 0 với mọi x ∈ ℝ (Δ' ≤ 0).\nBước 2: y' = 3x² - 6x + m. Điều kiện Δ' = (-3)² - 3m = 9 - 3m ≤ 0 ⇔ m ≥ 3.\nBước 3: Kết hợp điều kiện m ∈ ℤ và m ∈ [-5; 5], ta có m ∈ {3; 4; 5}. Vậy có 3 giá trị nguyên thỏa mãn."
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
    "explanation": "Bước 1: Tính đạo hàm y' và giải phương trình y' = 0 để tìm các điểm tới hạn của hàm số y = x³ - 3x + 2.\nBước 2: y' = 3x² - 3 = 0 ⇔ x = -1 hoặc x = 1. Tính y'' = 6x: tại x = 1, y''(1) = 6 > 0 (y' đổi dấu từ âm sang dương qua x = 1).\nBước 3: Vậy x = 1 là điểm cực tiểu của hàm số. Lưu ý phân biệt 'điểm cực tiểu' (x = 1) với 'giá trị cực tiểu' (y = 0)."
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
    "explanation": "Bước 1: Tính đạo hàm y' của hàm số y = -x³ + 3x² - 1 và tìm nghiệm của y' = 0.\nBước 2: y' = -3x² + 6x = 0 ⇔ x = 0 hoặc x = 2. Tính y'' = -6x + 6: tại x = 2, y''(2) = -6 < 0 nên hàm số đạt cực đại tại x = 2.\nBước 3: Giá trị cực đại của hàm số là y(2) = -2³ + 3·2² - 1 = -8 + 12 - 1 = 3."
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
    "explanation": "Bước 1: Xét hàm số trùng phương y = ax⁴ + bx² + c với a = 1, b = -2.\nBước 2: Ta có a·b = 1·(-2) = -2 < 0 (hoặc tính y' = 4x³ - 4x = 4x(x² - 1) = 0 có 3 nghiệm phân biệt x = 0, x = ±1).\nBước 3: Đồ thị hàm số có đúng 3 điểm cực trị."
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
    "explanation": "Bước 1: Tìm tọa độ hai điểm cực trị A, B của đồ thị hàm số y = x³ - 3x + 1.\nBước 2: y' = 3x² - 3 = 0 ⇔ x = -1 (y = 3) hoặc x = 1 (y = -1). Suy ra A(-1; 3) và B(1; -1).\nBước 3: Độ dài đoạn thẳng AB = √[(1 - (-1))² + (-1 - 3)²] = √(4 + 16) = √20 = 2√5."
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
    "explanation": "Bước 1: Hàm bậc ba có 2 điểm cực trị phân biệt khi và chỉ khi phương trình y' = 0 có 2 nghiệm phân biệt (Δ' > 0).\nBước 2: y' = 3x² - 6mx + 3. Tính Δ' = (-3m)² - 3·3 = 9m² - 9 = 9(m² - 1).\nBước 3: Yêu cầu bài toán ⇔ 9(m² - 1) > 0 ⇔ m² > 1 ⇔ |m| > 1."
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
    "explanation": "Bước 1: Tính đạo hàm y' rồi thực hiện phép chia đa thức y cho y' để tìm phần dư (chính là đường thẳng đi qua 2 điểm cực trị).\nBước 2: y' = 3x² - 6x - 9. Chia y = x³ - 3x² - 9x + 1 cho y' ta được y = (x/3 - 1/3)y' + (-8x - 2). Tại các điểm cực trị, y' = 0 nên y = -8x - 2.\nBước 3: Vậy phương trình đường thẳng đi qua hai điểm cực trị là y = -8x - 2."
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
    "explanation": "Bước 1: Điểm uốn của đồ thị hàm bậc ba là nghiệm của phương trình y'' = 0.\nBước 2: Tính y' = 3x² - 6x, suy ra y'' = 6x - 6 = 0 ⇔ x = 1. Thay x = 1 vào hàm số: y(1) = 1³ - 3·1² + 2 = 0.\nBước 3: Vậy tọa độ điểm uốn là I(1; 0)."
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
    "explanation": "Bước 1: Điều kiện để hàm trùng phương y = ax⁴ + bx² + c có 3 điểm cực trị là a·b < 0, và để 3 điểm cực trị tạo thành tam giác vuông cân thì b³ + 8a = 0.\nBước 2: Ở đây a = 1, b = -2m. Điều kiện có 3 cực trị: 1·(-2m) < 0 ⇔ m > 0. Điều kiện tam giác vuông: (-2m)³ + 8·1 = 0 ⇔ -8m³ + 8 = 0 ⇔ m³ = 1 ⇔ m = 1 (nhận).\nBước 3: Vậy giá trị cần tìm là m = 1."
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
    "explanation": "Bước 1: Áp dụng công thức tính số điểm cực trị của hàm số y = |f(x)|: tổng số cực trị bằng số cực trị của f(x) cộng với số nghiệm đơn (bội lẻ) của phương trình f(x) = 0.\nBước 2: Xét f(x) = x³ - 3x. Ta có f'(x) = 3x² - 3 = 0 ⇔ x = ±1 (2 cực trị). Phương trình f(x) = 0 ⇔ x(x² - 3) = 0 có 3 nghiệm đơn x = 0, x = √3, x = -√3.\nBước 3: Tổng số điểm cực trị của hàm số y = |x³ - 3x| là 2 + 3 = 5."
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
    "explanation": "Bước 1: Tìm các nghiệm của f'(x) = 0 và xét dấu f'(x) qua các nghiệm bội lẻ.\nBước 2: f'(x) = x²(x - 1)³(x + 2) = 0 ⇔ x = 0 (nghiệm bội chẵn, không đổi dấu), x = 1 (bội lẻ), x = -2 (bội lẻ). Bảng xét dấu: với x < -2 thì f'(x) > 0; với -2 < x < 1 (x ≠ 0) thì f'(x) < 0; với x > 1 thì f'(x) > 0.\nBước 3: Qua x = -2, f'(x) đổi dấu từ dương (+) sang âm (-) nên x = -2 là điểm cực đại duy nhất. Vậy có 1 điểm cực đại."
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
    "explanation": "Bước 1: Tính đạo hàm y' của hàm số y = x³ - 3x + 5 và tìm các điểm tới hạn thuộc đoạn [0; 2].\nBước 2: y' = 3x² - 3 = 0 ⇔ x = 1 ∈ [0; 2] hoặc x = -1 ∉ [0; 2]. Tính giá trị tại các điểm: y(0) = 5, y(1) = 1 - 3 + 5 = 3, y(2) = 8 - 6 + 5 = 7.\nBước 3: So sánh các giá trị trên, giá trị lớn nhất của hàm số trên [0; 2] là 7."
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
    "explanation": "Bước 1: Tính đạo hàm y' của hàm phân thức y = (x - 1)/(x + 1) trên đoạn [0; 3] (hàm liên tục trên [0; 3]).\nBước 2: y' = [1·1 - (-1)·1]/(x + 1)² = 2/(x + 1)² > 0 với mọi x ∈ [0; 3], nên hàm số đồng biến trên [0; 3].\nBước 3: Do hàm đồng biến nên giá trị nhỏ nhất đạt tại đầu mút trái x = 0: y(0) = (0 - 1)/(0 + 1) = -1."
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
    "explanation": "Bước 1: Áp dụng bất đẳng thức Cauchy (AM-GM) hoặc khảo sát đạo hàm cho hàm số y = x + 4/x với x > 0.\nBước 2: Với x > 0, theo BĐT AM-GM: x + 4/x ≥ 2√(x · 4/x) = 2√4 = 4. Dấu bằng xảy ra khi x = 4/x ⇔ x² = 4 ⇔ x = 2 ∈ (0; +∞).\nBước 3: Vậy giá trị nhỏ nhất của hàm số trên (0; +∞) là 4."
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
    "explanation": "Bước 1: Tìm tập xác định D = [1; 5] và áp dụng bất đẳng thức Bunhiacopxki (Cauchy-Schwarz) cho y = 1·√(x - 1) + 1·√(5 - x).\nBước 2: Ta có y² ≤ (1² + 1²)[(x - 1) + (5 - x)] = 2 · 4 = 8, suy ra y ≤ √8 = 2√2. Dấu bằng xảy ra khi x - 1 = 5 - x ⇔ x = 3 ∈ [1; 5].\nBước 3: Vậy giá trị lớn nhất của hàm số là 2√2."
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
    "explanation": "Bước 1: Tìm các điểm tới hạn của hàm số y = x³ - 3x + m trên đoạn [0; 2].\nBước 2: y' = 3x² - 3 = 0 ⇔ x = 1 ∈ [0; 2] (loại x = -1). Tính giá trị tại các điểm: y(0) = m, y(1) = m - 2, y(2) = 8 - 6 + m = m + 2.\nBước 3: Do đó max_[0;2] y = m + 2. Theo đề bài, m + 2 = 10 ⇔ m = 8."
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
    "explanation": "Bước 1: Đặt x (m) là độ dài mỗi cạnh vuông góc với bờ tường (0 < x < 20). Cạnh song song với bờ tường có độ dài là 40 - 2x.\nBước 2: Diện tích khu đất là S(x) = x(40 - 2x) = -2x² + 40x. Tính S'(x) = -4x + 40 = 0 ⇔ x = 10 m.\nBước 3: Khi x = 10, S_max = 10·(40 - 20) = 200 m²."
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
    "explanation": "Bước 1: Biến đổi biểu thức y = sin⁴x + cos⁴x bằng hằng đẳng thức để đưa về hàm theo sin²(2x).\nBước 2: Ta có sin⁴x + cos⁴x = (sin²x + cos²x)² - 2sin²x·cos²x = 1 - (1/2)(2sinx·cosx)² = 1 - (1/2)sin²(2x).\nBước 3: Vì 0 ≤ sin²(2x) ≤ 1 nên y ≥ 1 - 1/2 = 1/2. Dấu bằng xảy ra khi sin²(2x) = 1. Vậy GTNN là 1/2."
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
    "explanation": "Bước 1: Đặt t = x². Với x ∈ [-1; 2] thì t ∈ [0; 4]. Hàm số trở thành g(t) = t² - 4t + 5 trên [0; 4].\nBước 2: Viết lại g(t) = (t - 2)² + 1 ≥ 1 với mọi t ∈ [0; 4] (hoặc tính g'(t) = 2t - 4 = 0 ⇔ t = 2 ∈ [0; 4]).\nBước 3: Giá trị nhỏ nhất của hàm số là 1, đạt tại t = 2 (tức x = √2 ∈ [-1; 2])."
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
    "explanation": "Bước 1: Tính đạo hàm của hàm phân thức y = (2x + 1)/(x - 2) trên đoạn [3; 5].\nBước 2: y' = [2·(-2) - 1·1]/(x - 2)² = -5/(x - 2)² < 0 với mọi x ∈ [3; 5], nên hàm số nghịch biến trên [3; 5].\nBước 3: Vì hàm nghịch biến trên [3; 5] nên giá trị lớn nhất đạt tại x = 3: M = y(3) = (2·3 + 1)/(3 - 2) = 7."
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
    "explanation": "Bước 1: Tính đạo hàm y' của hàm số y = x + 1/x và tìm điểm tới hạn trên đoạn [1/2; 2].\nBước 2: y' = 1 - 1/x² = 0 ⇔ x = 1 ∈ [1/2; 2] (loại x = -1). Tính y(1/2) = 1/2 + 2 = 5/2; y(1) = 1 + 1 = 2; y(2) = 2 + 1/2 = 5/2.\nBước 3: Suy ra GTLN M = 5/2 và GTNN m = 2. Tổng M + m = 5/2 + 2 = 9/2."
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
    "explanation": "Bước 1: Áp dụng định nghĩa đường tiệm cận ngang: đường thẳng y = y₀ là TCN nếu lim(x→+∞) y = y₀ hoặc lim(x→-∞) y = y₀.\nBước 2: Tính giới hạn: lim(x→±∞) (2x - 1)/(x + 3) = lim(x→±∞) (2 - 1/x)/(1 + 3/x) = 2/1 = 2.\nBước 3: Vậy đồ thị hàm số có đường tiệm cận ngang là y = 2."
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
    "explanation": "Bước 1: Tìm nghiệm của mẫu thức và kiểm tra giới hạn vô cực để xác định tiệm cận đứng.\nBước 2: Mẫu thức x - 4 = 0 ⇔ x = 4. Tại x = 4, tử thức 3(4) + 2 = 14 ≠ 0, nên lim(x→4⁺) y = +∞.\nBước 3: Vậy đường tiệm cận đứng của đồ thị hàm số là x = 4."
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
    "explanation": "Bước 1: Chia tử thức cho mẫu thức để tách phần tuyến tính ax + b và phần phân thức có bậc tử nhỏ hơn bậc mẫu.\nBước 2: Ta có (x² - 3x + 4)/(x - 1) = [(x - 1)(x - 2) + 2]/(x - 1) = x - 2 + 2/(x - 1).\nBước 3: Khi x → ±∞ thì 2/(x - 1) → 0, nên đường tiệm cận xiên của đồ thị là y = x - 2."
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
    "explanation": "Bước 1: Rút gọn phân thức để tránh nhầm lẫn nghiệm của mẫu bị triệt tiêu bởi tử.\nBước 2: Tập xác định D = ℝ \\ {-1; 1}. Với x ≠ ±1, y = (x + 1)/[(x - 1)(x + 1)] = 1/(x - 1). Khi x → -1, y → -1/2 (hữu hạn) nên x = -1 không phải TCĐ. Khi x → 1⁺, y → +∞ nên x = 1 là TCĐ. Khi x → ±∞, y → 0 nên y = 0 là TCN.\nBước 3: Vậy đồ thị có tổng cộng 2 đường tiệm cận (1 TCĐ và 1 TCN)."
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
    "explanation": "Bước 1: Thực hiện phép chia đa thức 2x² + x - 1 cho x + 2.\nBước 2: Ta có 2x² + x - 1 = (x + 2)(2x - 3) + 5, suy ra y = 2x - 3 + 5/(x + 2).\nBước 3: Vì lim(x→±∞) [y - (2x - 3)] = lim(x→±∞) 5/(x + 2) = 0, nên tiệm cận xiên là y = 2x - 3."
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
    "explanation": "Bước 1: Tính hai giới hạn khi x → +∞ và x → -∞ của hàm số y = √(x² + 1) / (x - 1).\nBước 2: Khi x → +∞, √(x² + 1) = x√(1 + 1/x²), nên lim(x→+∞) y = 1. Khi x → -∞, √(x² + 1) = -x√(1 + 1/x²), nên lim(x→-∞) y = -1.\nBước 3: Đồ thị có 2 đường tiệm cận ngang phân biệt là y = 1 và y = -1. Lưu ý không được quên dấu trừ khi đưa x ra khỏi căn bậc hai với x < 0."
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
    "explanation": "Bước 1: Xác định phương trình đường tiệm cận ngang của hàm phân thức y = (mx + 1)/(x - 2).\nBước 2: lim(x→±∞) (mx + 1)/(x - 2) = m, nên tiệm cận ngang là đường thẳng y = m.\nBước 3: Đường thẳng y = m đi qua điểm A(1; 3) khi và chỉ khi tung độ của A thỏa mãn phương trình: m = 3."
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
    "explanation": "Bước 1: Tìm phương trình hai đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số y = (3x - 5)/(x + 1).\nBước 2: Mẫu x + 1 = 0 ⇔ x = -1 (TCĐ vì tử tại -1 bằng -8 ≠ 0). TCN là y = 3/1 = 3.\nBước 3: Giao điểm I của hai đường tiệm cận x = -1 và y = 3 là I(-1; 3)."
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
    "explanation": "Bước 1: Đồ thị hàm số y = (x² - mx + 2)/(x - 1) không có tiệm cận đứng khi và chỉ khi tử thức chia hết cho mẫu thức (x - 1), tức x = 1 là nghiệm của tử thức.\nBước 2: Thay x = 1 vào tử thức: 1² - m·1 + 2 = 0 ⇔ 3 - m = 0 ⇔ m = 3.\nBước 3: Kiểm tra lại với m = 3: y = (x² - 3x + 2)/(x - 1) = x - 2 (với x ≠ 1), giới hạn tại x = 1 bằng -1 (hữu hạn). Vậy m = 3."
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
    "explanation": "Bước 1: Chia tử cho mẫu để tìm phương trình đường tiệm cận xiên Δ của đồ thị hàm số.\nBước 2: y = (x² + 2x + 3)/(x + 1) = x + 1 + 2/(x + 1), suy ra tiệm cận xiên Δ: y = x + 1 ⇔ x - y + 1 = 0.\nBước 3: Áp dụng công thức khoảng cách từ O(0; 0) đến Δ: d(O, Δ) = |0 - 0 + 1| / √(1² + (-1)²) = 1/√2 = √2 / 2."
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
    "explanation": "Bước 1: Tâm đối xứng của đồ thị hàm bậc ba là điểm uốn I(x₀; y₀), trong đó x₀ là nghiệm của y'' = 0.\nBước 2: Tính y' = 3x² - 6x + 4 ⇒ y'' = 6x - 6. Giải y'' = 0 ⇔ x = 1. Thay x = 1 vào y: y(1) = 1³ - 3·1² + 4·1 - 2 = 0.\nBước 3: Vậy tâm đối xứng của đồ thị là I(1; 0)."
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
    "explanation": "Bước 1: Điểm thuộc trục tung Oy luôn có hoành độ x = 0.\nBước 2: Thay x = 0 vào phương trình hàm số y = (2x - 3)/(x - 1) ta được y = (0 - 3)/(0 - 1) = (-3)/(-1) = 3.\nBước 3: Vậy tung độ giao điểm với trục tung bằng 3."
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
    "explanation": "Bước 1: Số giao điểm của hai đồ thị bằng số nghiệm của phương trình hoành độ giao điểm.\nBước 2: Xét phương trình x³ - 3x + 1 = 1 ⇔ x³ - 3x = 0 ⇔ x(x² - 3) = 0 ⇔ x = 0 hoặc x = √3 hoặc x = -√3.\nBước 3: Phương trình có 3 nghiệm phân biệt nên hai đồ thị có 3 giao điểm."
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
    "explanation": "Bước 1: Nhận xét giá trị biểu thức a + b + c + d chính là giá trị y(1) của hàm số y = ax³ + bx² + cx + d.\nBước 2: Theo giả thiết, đồ thị hàm số có điểm cực tiểu là (1; -2), tức điểm (1; -2) thuộc đồ thị hàm số.\nBước 3: Suy ra y(1) = a·1³ + b·1² + c·1 + d = -2. Vậy a + b + c + d = -2."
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
    "explanation": "Bước 1: Lập phương trình hoành độ giao điểm của đồ thị hàm số và đường thẳng (điều kiện x ≠ 1).\nBước 2: (2x + 1)/(x - 1) = x + 1 ⇔ 2x + 1 = (x + 1)(x - 1) = x² - 1 ⇔ x² - 2x - 2 = 0. Tính Δ' = (-1)² - 1·(-2) = 3 > 0 nên phương trình có 2 nghiệm phân biệt; thay x = 1 vào vế trái được -3 ≠ 0 nên hai nghiệm đều khác 1.\nBước 3: Vậy hai đồ thị có 2 giao điểm."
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
    "explanation": "Bước 1: Áp dụng công thức phương trình tiếp tuyến tại điểm M(x₀; y₀): y = y'(x₀)(x - x₀) + y₀.\nBước 2: Với x₀ = 1, ta có y₀ = y(1) = 1³ - 2·1 + 3 = 2. Đạo hàm y' = 3x² - 2 ⇒ hệ số góc k = y'(1) = 3·1² - 2 = 1.\nBước 3: Phương trình tiếp tuyến là y = 1(x - 1) + 2 ⇔ y = x + 1."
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
    "explanation": "Bước 1: Sử dụng các giả thiết về tiệm cận đứng, tiệm cận ngang và điểm thuộc đồ thị để tìm a, b, c.\nBước 2: Tiệm cận ngang y = a/1 = 2 ⇒ a = 2. Tiệm cận đứng x = -c = 1 ⇒ c = -1. Đồ thị đi qua A(2; 5) nên (2·2 + b)/(2 - 1) = 5 ⇔ 4 + b = 5 ⇒ b = 1.\nBước 3: Vậy tổng a + b + c = 2 + 1 + (-1) = 2."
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
    "explanation": "Bước 1: Khảo sát hàm số f(x) = x³ - 3x² + 2 để tìm giá trị cực đại và cực tiểu, từ đó biện luận số nghiệm phương trình f(x) = m.\nBước 2: f'(x) = 3x² - 6x = 0 ⇔ x = 0 hoặc x = 2. Tính f(0) = 2 (giá trị cực đại) và f(2) = 8 - 12 + 2 = -2 (giá trị cực tiểu).\nBước 3: Đường thẳng y = m cắt đồ thị f(x) tại 3 điểm phân biệt khi và chỉ khi -2 < m < 2."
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
    "explanation": "Bước 1: Tính đạo hàm y' của hàm số y = (x² + 2x + 5)/(x + 1) và tìm phương trình hoành độ hai điểm cực trị.\nBước 2: y' = [(2x + 2)(x + 1) - (x² + 2x + 5)·1]/(x + 1)² = (x² + 2x - 3)/(x + 1)². Phương trình y' = 0 ⇔ x² + 2x - 3 = 0 (có Δ' = 4 > 0 và x = -1 không phải nghiệm).\nBước 3: Theo định lý Vi-ét, tích hai hoành độ cực trị là x₁·x₂ = c/a = -3/1 = -3."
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
    "explanation": "Bước 1: Tìm phương trình tiệm cận đứng và tiệm cận xiên của đồ thị hàm số y = (x² + 3x + 3)/(x + 2).\nBước 2: Chia tử cho mẫu: (x² + 3x + 3)/(x + 2) = x + 1 + 1/(x + 2). Suy ra TCĐ là x = -2 và TCX là y = x + 1.\nBước 3: Tọa độ giao điểm I của hai tiệm cận là x = -2 và y = -2 + 1 = -1, tức I(-2; -1)."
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
    "explanation": "Bước 1: Vận tốc tức thời của vật tại thời điểm t là đạo hàm của quãng đường: v(t) = s'(t).\nBước 2: v(t) = -3t² + 12t + 9 trên đoạn [0; 5]. Tính v'(t) = -6t + 12 = 0 ⇔ t = 2 ∈ [0; 5]. Tính các giá trị: v(0) = 9, v(2) = -12 + 24 + 9 = 21, v(5) = -75 + 60 + 9 = -6.\nBước 3: Vậy vận tốc lớn nhất của vật trong khoảng thời gian từ t = 0 đến t = 5 giây là 21 m/s."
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
    "explanation": "Bước 1: Gọi chiều dài và chiều rộng hình chữ nhật là x và 12 - x (vì nửa chu vi là 24/2 = 12 cm, điều kiện 0 < x < 12).\nBước 2: Diện tích S(x) = x(12 - x) = 12x - x². Đạo hàm S'(x) = 12 - 2x = 0 ⇔ x = 6 ∈ (0; 12).\nBước 3: Diện tích lớn nhất đạt được tại x = 6 cm là S_max = 6·(12 - 6) = 36 cm²."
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
    "explanation": "Bước 1: Sau khi cắt 4 góc cạnh x (0 < x < 6), đáy hộp là hình vuông cạnh 12 - 2x và chiều cao hộp là x.\nBước 2: Thể tích hộp V(x) = x(12 - 2x)² = 4x(6 - x)² = 4(x³ - 12x² + 36x). Tính V'(x) = 4(3x² - 24x + 36) = 0 ⇔ x = 2 (nhận) hoặc x = 6 (loại).\nBước 3: Bảng biến thiên cho thấy V(x) đạt cực đại tại x = 2 cm."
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
    "explanation": "Bước 1: Chi phí trung bình trên một sản phẩm là c(x) = C(x)/x = x + 20 + 400/x với x > 0.\nBước 2: Tính đạo hàm c'(x) = 1 - 400/x². Giải c'(x) = 0 ⇔ x² = 400 ⇔ x = 20 (vì x > 0).\nBước 3: Qua x = 20, c'(x) đổi dấu từ âm sang dương nên chi phí trung bình thấp nhất khi sản xuất x = 20 sản phẩm."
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
    "explanation": "Bước 1: Gọi x (m) là độ dài cạnh vuông góc với bức tường (x > 0), suy ra cạnh song song với bức tường có độ dài 200/x (m).\nBước 2: Tổng chiều dài lưới rào 3 cạnh là L(x) = 2x + 200/x. Tính L'(x) = 2 - 200/x² = 0 ⇔ x² = 100 ⇔ x = 10 m.\nBước 3: Khi x = 10 m thì L(x) nhỏ nhất, khi đó cạnh song song với bức tường dài 200/10 = 20 m."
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
    "explanation": "Bước 1: Tính đạo hàm C'(t) của hàm nồng độ C(t) = 5t/(t² + 4) với t > 0.\nBước 2: C'(t) = [5(t² + 4) - 5t(2t)]/(t² + 4)² = 5(4 - t²)/(t² + 4)². Giải C'(t) = 0 ⇔ t = 2 (vì t > 0).\nBước 3: Qua t = 2, C'(t) đổi dấu từ dương sang âm nên nồng độ thuốc đạt cực đại sau 2 giờ."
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
    "explanation": "Bước 1: Lập hàm lợi nhuận L(x) = Doanh thu R(x) - Chi phí C(x), với R(x) = x·p(x).\nBước 2: L(x) = x(300 - 0.5x) - (100x + 2000) = -0.5x² + 200x - 2000. Tính L'(x) = -x + 200 = 0 ⇔ x = 200.\nBước 3: Vì hệ số bậc hai âm (-0.5 < 0) nên lợi nhuận đạt tối đa khi bán 200 chiếc áo."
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
    "explanation": "Bước 1: Biểu diễn chiều cao h theo bán kính đáy r từ công thức diện tích toàn phần S_tp = 2πr² + 2πrh = 6π (r > 0).\nBước 2: Suy ra r² + rh = 3 ⇔ h = (3 - r²)/r (điều kiện 0 < r < √3). Thể tích V(r) = πr²h = π(3r - r³). Đạo hàm V'(r) = π(3 - 3r²) = 0 ⇔ r = 1.\nBước 3: Tại r = 1, h = 2 và thể tích đạt cực đại V_max = π·1²·2 = 2π."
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
    "explanation": "Bước 1: Từ thể tích V = πr²h = 250π, rút ra h = 250/r² (r > 0) và thay vào công thức diện tích toàn phần.\nBước 2: S(r) = 2πr² + 2πrh = 2πr² + 500π/r. Đạo hàm S'(r) = 4πr - 500π/r² = 0 ⇔ r³ = 125 ⇔ r = 5 cm.\nBước 3: Qua r = 5, S'(r) đổi dấu từ âm sang dương nên diện tích toàn phần nhỏ nhất khi r = 5 cm."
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
    "explanation": "Bước 1: Gọi cạnh đáy hình vuông là x (m, x > 0) và chiều cao là h (m). Từ V = x²h = 32 ⇒ h = 32/x².\nBước 2: Vì bể không nắp nên diện tích toàn phần là S(x) = x² + 4xh = x² + 128/x. Đạo hàm S'(x) = 2x - 128/x² = 0 ⇔ x³ = 64 ⇔ x = 4 m.\nBước 3: Tại x = 4 m, S_min = 4² + 128/4 = 16 + 32 = 48 m²."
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
    "explanation": "Bước 1: Áp dụng quy tắc hình hộp cho hình hộp ABCD.A'B'C'D': ba cạnh xuất phát từ cùng một đỉnh A là AB, AD, AA'.\nBước 2: Theo quy tắc hình bình hành ở đáy: AB + AD = AC. Kết hợp với AA' = CC' ta có (AB + AD) + AA' = AC + CC' = AC'.\nBước 3: Vậy AB + AD + AA' = vectơ AC'."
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
    "explanation": "Bước 1: Đưa hai vectơ AB và A'D' về cùng điểm gốc bằng cách thay thế bằng vectơ bằng nó.\nBước 2: Trong hình lập phương ABCD.A'B'C'D', mặt ADD'A' là hình vuông nên vectơ A'D' = vectơ AD. Do đó góc (AB, A'D') = góc (AB, AD).\nBước 3: Vì ABCD là hình vuông nên AB ⊥ AD, suy ra góc giữa hai vectơ bằng 90°."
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
    "explanation": "Bước 1: Áp dụng công thức định nghĩa tích vô hướng của hai vectơ: a·b = |a|·|b|·cos(a, b).\nBước 2: Thay các giá trị |a| = 3, |b| = 4 và góc (a, b) = 60°: a·b = 3 × 4 × cos(60°) = 12 × (1/2) = 6.\nBước 3: Vậy tích vô hướng a·b = 6."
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
    "explanation": "Bước 1: Áp dụng tính chất trọng tâm G của tam giác BCD: GB + GC + GD = 0.\nBước 2: Chèn điểm G vào các vectơ MB, MC, MD theo quy tắc cộng vectơ: MB + MC + MD = (MG + GB) + (MG + GC) + (MG + GD) = 3MG + (GB + GC + GD).\nBước 3: Vì GB + GC + GD = 0 nên MB + MC + MD = 3MG với mọi điểm M."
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
    "explanation": "Bước 1: Dùng quy tắc hình hộp để thu gọn tổng vectơ u = AB + AD + AA'.\nBước 2: Ta có AB + AD + AA' = AC', với AC' là đường chéo của hình lập phương cạnh a.\nBước 3: Độ dài đường chéo hình lập phương là |u| = |AC'| = √(a² + a² + a²) = a√3."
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
    "explanation": "Bước 1: Trong tứ diện đều ABCD cạnh a, mọi mặt đều là tam giác đều cạnh a nên ∠BAC = 60°.\nBước 2: Áp dụng công thức tích vô hướng: AB·AC = |AB|·|AC|·cos(AB, AC) = a · a · cos(60°).\nBước 3: Vì cos(60°) = 1/2 nên AB·AC = a²/2."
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
    "explanation": "Bước 1: Tính tích vô hướng AB·CD bằng cách chèn điểm A vào vectơ CD: CD = AD - AC.\nBước 2: AB·CD = AB·(AD - AC) = AB·AD - AB·AC. Trong tứ diện đều cạnh a, AB·AD = a²·cos(60°) = a²/2 và AB·AC = a²/2.\nBước 3: Suy ra AB·CD = a²/2 - a²/2 = 0 ⇒ AB ⊥ CD. Vậy góc giữa hai vectơ bằng 90°."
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
    "explanation": "Bước 1: Đưa hai vectơ AC và DA' về có chung điểm đầu hoặc điểm cuối bằng tính chất hình lập phương.\nBước 2: Vì DA'B'C là hình bình hành nên vectơ DA' = vectơ CB'. Trong tam giác ACB', ba cạnh AC, CB', AB' đều là đường chéo của các mặt hình vuông cạnh a nên AC = CB' = AB' = a√2 (ΔACB' đều), suy ra ∠ACB' = 60°.\nBước 3: Góc giữa hai vectơ AC và CB' bằng 180° - ∠ACB' = 180° - 60° = 120° (vì một vectơ hướng vào C, một vectơ hướng ra từ C)."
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
    "explanation": "Bước 1: Tính bình phương vô hướng |a + 2b|² = (a + 2b)² = |a|² + 4a·b + 4|b|².\nBước 2: Tính a·b = |a|·|b|·cos(120°) = 2·1·(-1/2) = -1. Thay vào: |a + 2b|² = 2² + 4(-1) + 4(1²) = 4 - 4 + 4 = 4.\nBước 3: Lấy căn bậc hai ta được |a + 2b| = √4 = 2."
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
    "explanation": "Bước 1: Vì ABCD là hình bình hành nên theo quy tắc hình bình hành với điểm S bất kì ta có SA + SC = SB + SD ⇒ SD = SA + SC - SB.\nBước 2: Bình phương vô hướng hai vế: SD² = SA² + SC² + SB² + 2(SA·SC - SA·SB - SC·SB). Thay số: SA·SC = 1·3·cos90° = 0; SA·SB = 1·2·cos60° = 1; SC·SB = 3·2·cos60° = 3.\nBước 3: Suy ra SD² = 1 + 9 + 4 + 2(0 - 1 - 3) = 14 - 8 = 6 ⇒ SD = √6."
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
    "explanation": "Bước 1: Theo định nghĩa tọa độ vectơ trong không gian Oxyz, vectơ u = x·i + y·j + z·k có tọa độ là (x; y; z).\nBước 2: So sánh với u = 2i - 3j + 1k, ta xác định được x = 2, y = -3, z = 1.\nBước 3: Vậy tọa độ của vectơ u là (2; -3; 1)."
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
    "explanation": "Bước 1: Áp dụng công thức tọa độ trung điểm I của đoạn thẳng AB: I = ((x_A + x_B)/2; (y_A + y_B)/2; (z_A + z_B)/2).\nBước 2: Thay A(1; -2; 3) và B(3; 4; -1): x_I = (1 + 3)/2 = 2; y_I = (-2 + 4)/2 = 1; z_I = (3 + (-1))/2 = 1.\nBước 3: Vậy tọa độ trung điểm I là (2; 1; 1)."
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
    "explanation": "Bước 1: Áp dụng công thức tọa độ trọng tâm G của tam giác ABC: G = ((x_A + x_B + x_C)/3; (y_A + y_B + y_C)/3; (z_A + z_B + z_C)/3).\nBước 2: Thay tọa độ A(1; 2; -1), B(2; 0; 3), C(0; 4; 4): x_G = (1 + 2 + 0)/3 = 1; y_G = (2 + 0 + 4)/3 = 2; z_G = (-1 + 3 + 4)/3 = 2.\nBước 3: Vậy tọa độ trọng tâm G là (1; 2; 2)."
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
    "explanation": "Bước 1: Áp dụng công thức tọa độ tích vô hướng: a·b = x₁x₂ + y₁y₂ + z₁z₂.\nBước 2: Thay a = (1; -2; 2) và b = (2; 1; -2): a·b = 1·2 + (-2)·1 + 2·(-2) = 2 - 2 - 4 = -4.\nBước 3: Vậy giá trị tích vô hướng a·b = -4."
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
    "explanation": "Bước 1: Áp dụng công thức tính độ dài vectơ u = (x; y; z): |u| = √(x² + y² + z²).\nBước 2: Thay u = (2; -1; 2): |u| = √(2² + (-1)² + 2²) = √(4 + 1 + 4) = √9 = 3.\nBước 3: Vậy độ dài của vectơ u bằng 3."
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
    "explanation": "Bước 1: Hình chiếu vuông góc của điểm M(x; y; z) lên mặt phẳng (Oxy) sẽ giữ nguyên hoành độ x, tung độ y và có cao độ z = 0.\nBước 2: Với M(3; -4; 5), giữ nguyên x = 3, y = -4 và cho z = 0.\nBước 3: Vậy tọa độ hình chiếu là (3; -4; 0)."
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
    "explanation": "Bước 1: Hai vectơ a và b vuông góc với nhau khi và chỉ khi tích vô hướng a·b = 0.\nBước 2: Tính a·b = 1·2 + 2·(-3) + m·2 = 2 - 6 + 2m = 2m - 4.\nBước 3: Giải 2m - 4 = 0 ⇔ 2m = 4 ⇔ m = 2."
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
    "explanation": "Bước 1: Tứ giác ABCD là hình bình hành khi và chỉ khi vectơ AB = vectơ DC.\nBước 2: Ta có AB = (3 - 1; 2 - 0; -1 - 2) = (2; 2; -3). Gọi D(x; y; z), ta có DC = (0 - x; 1 - y; 4 - z).\nBước 3: Đồng nhất tọa độ: -x = 2 ⇒ x = -2; 1 - y = 2 ⇒ y = -1; 4 - z = -3 ⇒ z = 7. Vậy D(-2; -1; 7)."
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
    "explanation": "Bước 1: Áp dụng công thức cosin góc giữa hai vectơ: cos(a, b) = (a·b) / (|a|·|b|).\nBước 2: Tính a·b = 1·2 + 2·2 + 2·(-1) = 4. Tính độ dài |a| = √(1² + 2² + 2²) = 3 và |b| = √(2² + 2² + (-1)²) = 3.\nBước 3: Vậy cos(a, b) = 4 / (3·3) = 4/9."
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
    "explanation": "Bước 1: Điểm đối xứng với M(x; y; z) qua trục Ox sẽ giữ nguyên hoành độ x và đổi dấu tung độ y, cao độ z thành M'(x; -y; -z).\nBước 2: Với M(2; -3; 4), giữ nguyên x = 2, đổi dấu y = -3 thành 3 và z = 4 thành -4.\nBước 3: Vậy điểm đối xứng là M'(2; 3; -4)."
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
    "explanation": "Bước 1: Áp dụng công thức tích có hướng của a = (a₁; a₂; a₃) và b = (b₁; b₂; b₃): [a, b] = (a₂b₃ - a₃b₂; a₃b₁ - a₁b₃; a₁b₂ - a₂b₁).\nBước 2: Thay a = (1; 0; 2) và b = (0; 1; -1): hoành độ = 0·(-1) - 2·1 = -2; tung độ = 2·0 - 1·(-1) = 1; cao độ = 1·1 - 0·0 = 1.\nBước 3: Vậy [a, b] = (-2; 1; 1)."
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
    "explanation": "Bước 1: Nhớ lại ứng dụng hình học của tích có hướng: độ dài |[AB, AC]| bằng diện tích hình bình hành dựng trên hai cạnh AB và AC.\nBước 2: Diện tích tam giác ABC bằng một nửa diện tích hình bình hành đó.\nBước 3: Vậy công thức đúng là S = 1/2 |[AB, AC]|."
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
    "explanation": "Bước 1: Xét ý nghĩa hình học của tích hỗn tạp [a, b]·c.\nBước 2: Giá trị tuyệt đối |[a, b]·c| chính là thể tích khối hộp dựng trên ba vectơ a, b, c. Ba vectơ đồng phẳng khi và chỉ khi khối hộp suy biến có thể tích bằng 0.\nBước 3: Do đó điều kiện cần và đủ là [a, b]·c = 0."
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
    "explanation": "Bước 1: Tính tọa độ các vectơ AB, AC và tích có hướng [AB, AC].\nBước 2: AB = (-1; 2; 0), AC = (-1; 0; 3). Suy ra [AB, AC] = (2·3 - 0·0; 0·(-1) - (-1)·3; (-1)·0 - 2·(-1)) = (6; 3; 2).\nBước 3: Diện tích S = 1/2 |[AB, AC]| = 1/2 √(6² + 3² + 2²) = 1/2 √49 = 7/2."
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
    "explanation": "Bước 1: Áp dụng công thức thể tích tứ diện OABC: V = 1/6 |[OA, OB]·OC| (hoặc với OABC có 3 cạnh đôi một vuông góc trên 3 trục: V = 1/6 · OA · OB · OC).\nBước 2: Ta có OA = (3; 0; 0), OB = (0; 4; 0), OC = (0; 0; 5). Tính [OA, OB] = (0; 0; 12), suy ra [OA, OB]·OC = 0·0 + 0·0 + 12·5 = 60.\nBước 3: Vậy V = 1/6 · 60 = 10."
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
    "explanation": "Bước 1: Diện tích hình bình hành ABCD bằng độ dài tích có hướng |[AB, AD]|.\nBước 2: Tính AB = (2 - 1; 3 - 1; 1 - 0) = (1; 2; 1) và AD = (3 - 1; 2 - 1; 2 - 0) = (2; 1; 2). Suy ra [AB, AD] = (2·2 - 1·1; 1·2 - 1·2; 1·1 - 2·2) = (3; 0; -3).\nBước 3: Vậy S = |[AB, AD]| = √(3² + 0² + (-3)²) = √18 = 3√2."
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
    "explanation": "Bước 1: Bốn điểm A, B, C, D đồng phẳng khi và chỉ khi ba vectơ AB, AC, AD đồng phẳng, tức [AB, AC]·AD = 0.\nBước 2: AB = (1; 1; -1), AC = (-1; 1; 1), AD = (0; 2; m - 1). Tính [AB, AC] = (1·1 - (-1)·1; (-1)·(-1) - 1·1; 1·1 - 1·(-1)) = (2; 0; 2).\nBước 3: Giải [AB, AC]·AD = 2·0 + 0·2 + 2(m - 1) = 0 ⇔ 2(m - 1) = 0 ⇔ m = 1."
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
    "explanation": "Bước 1: Thể tích khối hộp dựng trên ba vectơ a, b, c là V = |[a, b]·c|.\nBước 2: Với a = (1; 1; 0), b = (0; 1; 1), ta có [a, b] = (1·1 - 0·1; 0·0 - 1·1; 1·1 - 1·0) = (1; -1; 1).\nBước 3: Tính tích hỗn tạp [a, b]·c = 1·1 + (-1)·0 + 1·1 = 2. Vậy V_hộp = |2| = 2."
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
    "explanation": "Bước 1: Áp dụng công thức khoảng cách từ điểm M đến đường thẳng đi qua A có vectơ chỉ phương u: d(M, d) = |[AM, u]| / |u|.\nBước 2: Ta có AM = (1; 2; 3), u = (1; 1; 1). Tính [AM, u] = (2·1 - 3·1; 3·1 - 1·1; 1·1 - 2·1) = (-1; 2; -1).\nBước 3: Suy ra |[AM, u]| = √((-1)² + 2² + (-1)²) = √6 và |u| = √(1² + 1² + 1²) = √3. Vậy d = √6 / √3 = √2."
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
    "explanation": "Bước 1: Đường cao hạ từ D của tứ diện ABCD bằng khoảng cách từ D đến mặt phẳng (ABC): h = 3V / S_ABC = |[AB, AC]·AD| / |[AB, AC]|.\nBước 2: Tính AB = (1; -1; 1), AC = (-2; -2; -1), AD = (-1; 2; 2). Suy ra [AB, AC] = (3; -1; -4) và |[AB, AC]| = √(3² + (-1)² + (-4)²) = √26.\nBước 3: Tính |[AB, AC]·AD| = |3(-1) + (-1)(2) + (-4)(2)| = |-13| = 13. Vậy h = 13 / √26 = √26 / 2."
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
    "explanation": "Bước 1: Mặt phẳng tổng quát (P): Ax + By + Cz + D = 0 có một vectơ pháp tuyến là n = (A; B; C).\nBước 2: Đối chiếu với (P): 2x - 3y + 1z - 5 = 0, ta có A = 2, B = -3, C = 1.\nBước 3: Vậy một vectơ pháp tuyến của (P) là n = (2; -3; 1). Lưu ý không lấy hệ số tự do D = -5."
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
    "explanation": "Bước 1: Áp dụng công thức phương trình mặt phẳng đi qua M(x₀; y₀; z₀) và có VTPT n = (A; B; C): A(x - x₀) + B(y - y₀) + C(z - z₀) = 0.\nBước 2: Thay M(1; 2; -1) và n = (2; -1; 3): 2(x - 1) - 1(y - 2) + 3(z + 1) = 0.\nBước 3: Rút gọn: 2x - 2 - y + 2 + 3z + 3 = 0 ⇔ 2x - y + 3z + 3 = 0."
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
    "explanation": "Bước 1: Áp dụng phương trình mặt phẳng theo đoạn chắn đi qua A(a; 0; 0), B(0; b; 0), C(0; 0; c) (với abc ≠ 0): x/a + y/b + z/c = 1.\nBước 2: Thay a = 2, b = -3, c = 4 vào công thức: x/2 + y/(-3) + z/4 = 1.\nBước 3: Viết gọn lại thành x/2 - y/3 + z/4 = 1. Lưu ý vế phải luôn bằng 1, không phải 0."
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
    "explanation": "Bước 1: Mặt phẳng tọa độ (Oyz) đi qua gốc tọa độ O(0; 0; 0) và vuông góc với trục Ox.\nBước 2: Do đó (Oyz) nhận vectơ đơn vị i = (1; 0; 0) làm vectơ pháp tuyến.\nBước 3: Phương trình của (Oyz) là 1(x - 0) + 0(y - 0) + 0(z - 0) = 0 ⇔ x = 0."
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
    "explanation": "Bước 1: Mặt phẳng trung trực của đoạn thẳng AB đi qua trung điểm I của AB và nhận vectơ AB làm vectơ pháp tuyến.\nBước 2: Tìm trung điểm I = ((1+3)/2; (-2+2)/2; (3-1)/2) = (2; 0; 1). Tính AB = (3 - 1; 2 - (-2); -1 - 3) = (2; 4; -4) = 2(1; 2; -2), chọn VTPT n = (1; 2; -2).\nBước 3: Phương trình mặt phẳng: 1(x - 2) + 2(y - 0) - 2(z - 1) = 0 ⇔ x + 2y - 2z = 0."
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
    "explanation": "Bước 1: Tính hai vectơ chỉ phương AB, AC rồi lấy tích có hướng [AB, AC] để tìm vectơ pháp tuyến của mặt phẳng (ABC).\nBước 2: AB = (0; 2; 0), AC = (-1; 0; 3). Suy ra [AB, AC] = (2·3 - 0·0; 0·(-1) - 0·3; 0·0 - 2·(-1)) = (6; 0; 2) = 2(3; 0; 1). Chọn n = (3; 0; 1).\nBước 3: Mặt phẳng đi qua A(1; 0; 0) có phương trình: 3(x - 1) + 0(y - 0) + 1(z - 0) = 0 ⇔ 3x + z - 3 = 0."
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
    "explanation": "Bước 1: Vì (P) song song với (Q): x - 2y + 2z - 1 = 0 nên (P) có dạng x - 2y + 2z + D = 0 (với D ≠ -1).\nBước 2: Thay tọa độ điểm M(1; -1; 2) ∈ (P) vào phương trình: 1 - 2(-1) + 2(2) + D = 0 ⇔ 1 + 2 + 4 + D = 0 ⇔ D = -7 (thỏa mãn D ≠ -1).\nBước 3: Vậy phương trình mặt phẳng (P) là x - 2y + 2z - 7 = 0."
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
    "explanation": "Bước 1: Gọi A(a; 0; 0), B(0; b; 0), C(0; 0; c) là giao điểm của (P) với các tia Ox, Oy, Oz (a, b, c > 0).\nBước 2: Vì M(2; 1; 3) là trọng tâm tam giác ABC nên x_M = a/3 = 2 ⇒ a = 6; y_M = b/3 = 1 ⇒ b = 3; z_M = c/3 = 3 ⇒ c = 9.\nBước 3: Áp dụng phương trình đoạn chắn, ta được (P): x/6 + y/3 + z/9 = 1."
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
    "explanation": "Bước 1: Mặt phẳng (P) đi qua H(1; 2; 2) và vuông góc với OH nên nhận vectơ OH = (1; 2; 2) làm vectơ pháp tuyến.\nBước 2: Viết phương trình mặt phẳng qua H(1; 2; 2) với VTPT n = (1; 2; 2): 1(x - 1) + 2(y - 2) + 2(z - 2) = 0.\nBước 3: Khai triển và rút gọn: x - 1 + 2y - 4 + 2z - 4 = 0 ⇔ x + 2y + 2z - 9 = 0."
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
    "explanation": "Bước 1: Một điểm thuộc mặt phẳng (P) khi và chỉ khi tọa độ của nó thỏa mãn phương trình 2x - y + 3z - 4 = 0.\nBước 2: Thử lần lượt các đáp án: với M(1; 1; 1), thay vào vế trái ta được 2(1) - 1 + 3(1) - 4 = 2 - 1 + 3 - 4 = 0 (đúng).\nBước 3: Vậy điểm M(1; 1; 1) thuộc mặt phẳng (P)."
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
    "explanation": "Bước 1: So sánh tỉ số các hệ số tương ứng của (P): A₁x + B₁y + C₁z + D₁ = 0 và (Q): A₂x + B₂y + C₂z + D₂ = 0.\nBước 2: Ta có 1/2 = (-2)/(-4) = 3/6 = 1/2, còn D₁/D₂ = -1/5 ≠ 1/2.\nBước 3: Vì A₁/A₂ = B₁/B₂ = C₁/C₂ ≠ D₁/D₂ nên hai mặt phẳng (P) và (Q) song song với nhau."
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
    "explanation": "Bước 1: Hai mặt phẳng (P) và (Q) vuông góc với nhau khi và chỉ khi tích vô hướng hai vectơ pháp tuyến bằng 0: n_P · n_Q = 0.\nBước 2: Ta có n_P = (2; m; 1) và n_Q = (1; -2; 4). Suy ra 2·1 + m·(-2) + 1·4 = 0 ⇔ 6 - 2m = 0.\nBước 3: Giải phương trình ta được 2m = 6 ⇔ m = 3."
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
    "explanation": "Bước 1: Áp dụng công thức tính góc φ giữa hai mặt phẳng (0° ≤ φ ≤ 90°): cos φ = |n_P · n_Q| / (|n_P| · |n_Q|).\nBước 2: Với n_P = (1; 1; 0) và n_Q = (0; 1; 1), ta có n_P · n_Q = 1·0 + 1·1 + 0·1 = 1; |n_P| = √2; |n_Q| = √2.\nBước 3: Suy ra cos φ = |1| / (√2 · √2) = 1/2, suy ra φ = 60°."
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
    "explanation": "Bước 1: Xác định vectơ pháp tuyến của hai mặt phẳng: n_P = (2; -1; 2) và n_Q = (1; 2; 2).\nBước 2: Tính tích vô hướng n_P · n_Q = 2·1 + (-1)·2 + 2·2 = 2 - 2 + 4 = 4. Tính độ dài |n_P| = √(2² + (-1)² + 2²) = 3 và |n_Q| = √(1² + 2² + 2²) = 3.\nBước 3: Vậy cos φ = |n_P · n_Q| / (|n_P| · |n_Q|) = 4 / (3 · 3) = 4/9."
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
    "explanation": "Bước 1: Hai mặt phẳng trùng nhau khi và chỉ khi các hệ số tương ứng tỉ lệ: 2/n = m/(-6) = 3/(-6) = (-5)/10.\nBước 2: Rút gọn tỉ số đã biết: 3/(-6) = -1/2 và (-5)/10 = -1/2. Từ đó giải 2/n = -1/2 ⇒ n = -4 và m/(-6) = -1/2 ⇒ m = 3.\nBước 3: Vậy m = 3 và n = -4."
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
    "explanation": "Bước 1: Xác định VTPT của (P) là n_P = (1; √2; 1) và VTPT của (Oxy) là k = (0; 0; 1).\nBước 2: Tính |n_P · k| = |1·0 + √2·0 + 1·1| = 1; |n_P| = √(1² + (√2)² + 1²) = √4 = 2; |k| = 1.\nBước 3: Suy ra cos φ = 1 / (2 · 1) = 1/2 ⇒ φ = 60°."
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
    "explanation": "Bước 1: Mặt phẳng (P) đi qua A, B và vuông góc với (Q) nên (P) có cặp vectơ chỉ phương là AB và n_Q, suy ra VTPT của (P) là n_P = [AB, n_Q].\nBước 2: Ta có AB = (1; 1; -1) và n_Q = (1; 1; 1). Tính [AB, n_Q] = (1·1 - (-1)·1; (-1)·1 - 1·1; 1·1 - 1·1) = (2; -2; 0) = 2(1; -1; 0).\nBước 3: Chọn VTPT (1; -1; 0) và cho đi qua A(1; 0; 1): 1(x - 1) - 1(y - 0) + 0(z - 1) = 0 ⇔ x - y - 1 = 0."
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
    "explanation": "Bước 1: Mặt phẳng phân giác của góc tạo bởi (P) và (Q) là tập hợp các điểm cách đều (P) và (Q): d(M, (P)) = d(M, (Q)).\nBước 2: Ta có |x + 2y - 2z + 1| / √(1+4+4) = |2x - y + 2z - 3| / √(4+1+4). Vì mẫu đều bằng 3 nên |x + 2y - 2z + 1| = |2x - y + 2z - 3|.\nBước 3: Xét trường hợp hai biểu thức bằng nhau: x + 2y - 2z + 1 = 2x - y + 2z - 3 ⇔ x - 3y + 4z - 4 = 0."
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
    "explanation": "Bước 1: Xác định n_P = (1; 1; 0) và n_Q = (1; m; 1), áp dụng công thức cos 60° = |n_P · n_Q| / (|n_P| · |n_Q|) = 1/2.\nBước 2: Ta có |1 + m| / [√2 · √(m² + 2)] = 1/2. Bình phương hai vế: (m + 1)² / [2(m² + 2)] = 1/4 ⇔ 2(m² + 2m + 1) = m² + 2.\nBước 3: Thu gọn được m² + 4m = 0 ⇔ m(m + 4) = 0 ⇔ m = 0 hoặc m = -4."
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
    "explanation": "Bước 1: Mặt phẳng (P) chứa trục Oz (tức đi qua O(0; 0; 0) và có vectơ chỉ phương k = (0; 0; 1)) nên phương trình có dạng Ax + By = 0.\nBước 2: Vì (P) vuông góc với (Q): 3x - 4y + 5z - 1 = 0 nên n_P · n_Q = 0 ⇔ 3A - 4B + 5·0 = 0 ⇔ 3A = 4B.\nBước 3: Chọn A = 4, B = 3 (thỏa mãn 3·4 = 4·3), ta được phương trình mặt phẳng (P): 4x + 3y = 0."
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
    "explanation": "Bước 1: Áp dụng công thức khoảng cách từ điểm M(x₀; y₀; z₀) đến (P): Ax + By + Cz + D = 0: d(M, (P)) = |Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²).\nBước 2: Thay M(1; 2; -1) và (P): 2x - 2y + z + 6 = 0: tử số = |2·1 - 2·2 + (-1) + 6| = |2 - 4 - 1 + 6| = 3; mẫu số = √(2² + (-2)² + 1²) = √9 = 3.\nBước 3: Vậy d(M, (P)) = 3 / 3 = 1."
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
    "explanation": "Bước 1: Áp dụng công thức khoảng cách từ gốc tọa độ O(0; 0; 0) đến (P): 3x - 4z - 15 = 0.\nBước 2: Thay x = 0, y = 0, z = 0: tử số = |3·0 + 0·0 - 4·0 - 15| = |-15| = 15; mẫu số = √(3² + 0² + (-4)²) = √25 = 5.\nBước 3: Vậy d(O, (P)) = 15 / 5 = 3."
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
    "explanation": "Bước 1: Hai mặt phẳng (P): Ax + By + Cz + D₁ = 0 và (Q): Ax + By + Cz + D₂ = 0 song song và cùng bộ hệ số (A; B; C) có khoảng cách d = |D₁ - D₂| / √(A² + B² + C²).\nBước 2: Với (P): x + 2y - 2z + 2 = 0 và (Q): x + 2y - 2z - 7 = 0, ta có |D₁ - D₂| = |2 - (-7)| = 9 và √(1² + 2² + (-2)²) = 3.\nBước 3: Vậy d((P), (Q)) = 9 / 3 = 3."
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
    "explanation": "Bước 1: Thiết lập phương trình khoảng cách từ A(1; 0; 2) đến (P): x - 2y + 2z + m = 0 bằng 2.\nBước 2: Ta có |1 - 2(0) + 2(2) + m| / √(1² + (-2)² + 2²) = 2 ⇔ |m + 5| / 3 = 2 ⇔ |m + 5| = 6.\nBước 3: Giải phương trình trị tuyệt đối: m + 5 = 6 ⇔ m = 1, hoặc m + 5 = -6 ⇔ m = -11. Vậy m = 1 hoặc m = -11."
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
    "explanation": "Bước 1: Điểm M thuộc trục Ox có hoành độ dương nên M(x; 0; 0) với x > 0. Khoảng cách từ M đến (Oyz): x = 0 là |x| = x.\nBước 2: Khoảng cách từ M(x; 0; 0) đến (P): x + 2y - 2z + 1 = 0 là |x + 1| / √(1² + 2² + (-2)²) = (x + 1)/3 (vì x > 0).\nBước 3: Theo đề bài (x + 1)/3 = x ⇔ x + 1 = 3x ⇔ 2x = 1 ⇔ x = 1/2. Vậy M(1/2; 0; 0)."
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
    "explanation": "Bước 1: Chia hai vế phương trình (Q): 4x - 2y + 4z + 10 = 0 cho 2 để đưa về cùng bộ hệ số (A; B; C) = (2; -1; 2) như (P).\nBước 2: (Q) trở thành 2x - y + 2z + 5 = 0. Áp dụng công thức khoảng cách giữa hai mặt phẳng song song: d = |-4 - 5| / √(2² + (-1)² + 2²).\nBước 3: Tính được d = 9 / √9 = 9 / 3 = 3."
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
    "explanation": "Bước 1: Viết phương trình mặt phẳng (ABC) theo đoạn chắn qua A(1; 0; 0), B(0; 2; 0), C(0; 0; 2).\nBước 2: (ABC): x/1 + y/2 + z/2 = 1 ⇔ 2x + y + z - 2 = 0.\nBước 3: Chiều cao hạ từ S(2; 2; 2) xuống (ABC) là d(S, (ABC)) = |2·2 + 2 + 2 - 2| / √(2² + 1² + 1²) = 6 / √6 = √6."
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
    "explanation": "Bước 1: Vì (P) // (Q) nên (P) có phương trình dạng 2x + y - 2z + D = 0 (D ≠ 3).\nBước 2: Khoảng cách từ A(1; 2; 1) đến (P) bằng 2: |2·1 + 2 - 2·1 + D| / √(2² + 1² + (-2)²) = 2 ⇔ |D + 2| / 3 = 2 ⇔ |D + 2| = 6.\nBước 3: Giải ra D + 2 = 6 ⇒ D = 4 hoặc D + 2 = -6 ⇒ D = -8 (đều thỏa D ≠ 3). Vậy có 2 mặt phẳng: 2x + y - 2z + 4 = 0 hoặc 2x + y - 2z - 8 = 0."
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
    "explanation": "Bước 1: Viết phương trình mặt phẳng trung trực (P) của AB: đi qua trung điểm I(2; 1; 1) và có VTPT AB = (2; -2; -4) = 2(1; -1; -2).\nBước 2: Phương trình (P): 1(x - 2) - 1(y - 1) - 2(z - 1) = 0 ⇔ x - y - 2z + 1 = 0.\nBước 3: Khoảng cách từ O(0; 0; 0) đến (P) là d(O, (P)) = |1| / √(1² + (-1)² + (-2)²) = 1 / √6."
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
    "explanation": "Bước 1: Gọi H là hình chiếu vuông góc của M lên mặt phẳng (P). Vì (P) luôn đi qua O nên theo quan hệ đường vuông góc và đường xiên, ta luôn có d(M, (P)) = MH ≤ MO.\nBước 2: Tính độ dài đoạn OM với M(1; 2; 2): OM = √(1² + 2² + 2²) = √9 = 3.\nBước 3: Dấu bằng xảy ra khi H ≡ O (tức mặt phẳng (P) qua O và vuông góc với OM). Vậy khoảng cách lớn nhất bằng 3."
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
    "explanation": "Bước 1: Mặt cầu dạng chuẩn (x - a)² + (y - b)² + (z - c)² = R² có tâm I(a; b; c) và bán kính R.\nBước 2: Đối chiếu với (S): (x - 1)² + (y - (-2))² + (z - 3)² = 16, ta có a = 1, b = -2, c = 3 và R² = 16.\nBước 3: Vậy tâm I(1; -2; 3) và bán kính R = √16 = 4."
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
    "explanation": "Bước 1: Phương trình x² + y² + z² - 2ax - 2by - 2cz + d = 0 có tâm I(a; b; c) và bán kính R = √(a² + b² + c² - d).\nBước 2: Từ (S): x² + y² + z² - 2x + 4y - 6z - 2 = 0, ta xác định a = 1, b = -2, c = 3, d = -2.\nBước 3: Tính R = √(1² + (-2)² + 3² - (-2)) = √(1 + 4 + 9 + 2) = √16 = 4."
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
    "explanation": "Bước 1: Mặt cầu tâm I(2; -1; 0) đi qua A(1; 1; 2) có bán kính R = IA.\nBước 2: Tính R² = IA² = (1 - 2)² + (1 - (-1))² + (2 - 0)² = (-1)² + 2² + 2² = 1 + 4 + 4 = 9.\nBước 3: Phương trình mặt cầu là (x - 2)² + (y + 1)² + z² = 9."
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
    "explanation": "Bước 1: Mặt cầu đường kính AB có tâm I là trung điểm của AB và bán kính R = AB / 2.\nBước 2: Trung điểm I = ((1+3)/2; (2+0)/2; (-1+3)/2) = (2; 1; 1). Vectơ AB = (2; -2; 4) ⇒ AB² = 2² + (-2)² + 4² = 24 ⇒ R² = AB²/4 = 6.\nBước 3: Vậy phương trình mặt cầu là (x - 2)² + (y - 1)² + (z - 1)² = 6."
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
    "explanation": "Bước 1: Phương trình x² + y² + z² - 2ax - 2by - 2cz + d = 0 là phương trình mặt cầu khi và chỉ khi a² + b² + c² - d > 0.\nBước 2: Xác định a = m, b = -2, c = 1, d = 6. Điều kiện trở thành: m² + (-2)² + 1² - 6 > 0 ⇔ m² - 1 > 0.\nBước 3: Giải bất phương trình: m² > 1 ⇔ m < -1 hoặc m > 1."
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
    "explanation": "Bước 1: Mặt cầu tâm I(x₀; y₀; z₀) tiếp xúc với mặt phẳng (Oxy): z = 0 có bán kính bằng khoảng cách từ tâm I đến (Oxy).\nBước 2: Ta có R = d(I, (Oxy)) = |z₀|.\nBước 3: Với I(2; -3; 4), z₀ = 4 nên bán kính R = |4| = 4."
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
    "explanation": "Bước 1: Mặt cầu tâm I(1; 2; -2) tiếp xúc với (P): 2x - 2y + z + 7 = 0 nên bán kính R = d(I, (P)).\nBước 2: Tính R = |2·1 - 2·2 + (-2) + 7| / √(2² + (-2)² + 1²) = |2 - 4 - 2 + 7| / 3 = 3 / 3 = 1.\nBước 3: Phương trình mặt cầu là (x - 1)² + (y - 2)² + (z + 2)² = 1² = 1."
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
    "explanation": "Bước 1: Tứ diện OABC có OA, OB, OC đôi một vuông góc nên mặt cầu ngoại tiếp có tâm I là trung điểm đường chéo hình hộp chữ nhật dựng trên 3 cạnh, tức I(x_A/2; y_B/2; z_C/2).\nBước 2: Suy ra tâm I(1; 2; 2). Bán kính R = OI = √(1² + 2² + 2²) = √9 = 3 (hoặc R = 1/2 √(2² + 4² + 4²) = 3).\nBước 3: Vậy bán kính mặt cầu ngoại tiếp bằng 3."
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
    "explanation": "Bước 1: Xác định tâm I và bán kính R của mặt cầu (S): I(1; 2; 2), R = 1.\nBước 2: Tính khoảng cách OI = √(1² + 2² + 2²) = 3 > R (nên O nằm ngoài mặt cầu). Theo bất đẳng thức tam giác, với mọi M ∈ (S) ta có OM ≤ OI + IM = OI + R.\nBước 3: Vậy khoảng cách OM lớn nhất là OM_max = 3 + 1 = 4."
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
    "explanation": "Bước 1: Xác định bán kính R từ phương trình mặt cầu (x + 1)² + (y - 2)² + z² = 9: R² = 9 ⇒ R = 3.\nBước 2: Áp dụng công thức thể tích khối cầu: V = (4/3)πR³.\nBước 3: Thay R = 3: V = (4/3)π · 3³ = 4π · 9 = 36π."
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
    "explanation": "Bước 1: So sánh khoảng cách d = d(I, (P)) với bán kính R của mặt cầu.\nBước 2: Vì d = 3 < R = 5 nên mặt phẳng (P) cắt mặt cầu (S) theo một đường tròn giao tuyến.\nBước 3: Bán kính r của đường tròn giao tuyến tính theo định lý Pytago: r = √(R² - d²) = √(5² - 3²) = √16 = 4."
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
    "explanation": "Bước 1: Xét vị trí tương đối giữa mặt cầu (S)(I; R) và mặt phẳng (P) dựa trên d = d(I, (P)).\nBước 2: Nếu d > R thì không có điểm chung; nếu d < R thì cắt theo đường tròn; nếu d = R thì có đúng 1 điểm chung (tiếp xúc).\nBước 3: Vậy (P) tiếp xúc với (S) khi và chỉ khi d(I, (P)) = R."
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
    "explanation": "Bước 1: Xác định tâm I(0; 0; 0) và bán kính R = √25 = 5 của mặt cầu (S).\nBước 2: Tính khoảng cách từ I đến (P): 2x + 2y - z + 9 = 0: d = |9| / √(2² + 2² + (-1)²) = 9 / 3 = 3.\nBước 3: Bán kính đường tròn giao tuyến là r = √(R² - d²) = √(5² - 3²) = 4."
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
    "explanation": "Bước 1: Mặt cầu (S) có tâm I(1; 2; 3). Mặt phẳng tiếp diện tại M(2; 4; 6) đi qua M và nhận vectơ IM làm vectơ pháp tuyến.\nBước 2: Tính IM = (2 - 1; 4 - 2; 6 - 3) = (1; 2; 3). Phương trình tiếp diện: 1(x - 2) + 2(y - 4) + 3(z - 6) = 0.\nBước 3: Rút gọn: x - 2 + 2y - 8 + 3z - 18 = 0 ⇔ x + 2y + 3z - 28 = 0."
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
    "explanation": "Bước 1: Xác định tâm I(1; -1; 0), bán kính R = √4 = 2 của (S). Để (P) tiếp xúc với (S) thì d(I, (P)) = R.\nBước 2: Ta có |2(1) - (-1) + 2(0) + m| / √(2² + (-1)² + 2²) = 2 ⇔ |m + 3| / 3 = 2 ⇔ |m + 3| = 6.\nBước 3: Giải ra m + 3 = 6 ⇒ m = 3 hoặc m + 3 = -6 ⇒ m = -9."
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
    "explanation": "Bước 1: Tìm tâm I(1; 0; -2) và R² = 13 của (S), sau đó tính khoảng cách d(I, (P)).\nBước 2: d(I, (P)) = |1 + 2(0) - 2(-2) + 1| / √(1² + 2² + (-2)²) = |1 + 4 + 1| / 3 = 6 / 3 = 2.\nBước 3: Bán kính đường tròn giao tuyến thỏa r² = R² - d² = 13 - 2² = 9. Diện tích hình tròn là S = πr² = 9π."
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
    "explanation": "Bước 1: Tâm H của đường tròn giao tuyến chính là hình chiếu vuông góc của tâm mặt cầu I lên mặt phẳng (P).\nBước 2: Mặt cầu (S) có tâm I(1; 2; -2). Đường thẳng Δ qua I vuông góc với (P) nhận n_P = (2; -1; 2) làm VTCP, có phương trình tham số: x = 1 + 2t, y = 2 - t, z = -2 + 2t.\nBước 3: Thay H ∈ Δ vào (P): 2(1 + 2t) - (2 - t) + 2(-2 + 2t) - 5 = 0 ⇔ 9t - 9 = 0 ⇔ t = 1. Suy ra H(3; 1; 0)."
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
    "explanation": "Bước 1: Mặt cầu (S) có tâm O(0; 0; 0), bán kính R = 2. Đường tròn giao tuyến có bán kính r = √(R² - d²) > √3.\nBước 2: Bình phương hai vế: 4 - d² > 3 ⇔ d² < 1 ⇔ d < 1. Với d = d(O, (P)) = |m| / √(1 + 4 + 4) = |m| / 3.\nBước 3: Suy ra |m|/3 < 1 ⇔ |m| < 3 ⇔ -3 < m < 3. Vì m ∈ ℤ nên m ∈ {-2; -1; 0; 1; 2}, có 5 giá trị nguyên."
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
    "explanation": "Bước 1: Chu vi đường tròn giao tuyến C = 2πr lớn nhất khi bán kính r lớn nhất.\nBước 2: Vì r = √(R² - d²) ≤ R nên r lớn nhất bằng R khi và chỉ khi d = d(I, (P)) = 0.\nBước 3: Điều này có nghĩa (P) phải đi qua tâm I(1; 1; 1) của mặt cầu (S)."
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
    "explanation": "Bước 1: Xác định tâm I(2; -1; 1) và bán kính R = √16 = 4 của mặt cầu (S).\nBước 2: Tính khoảng cách từ I đến (P): d(I, (P)) = |2(2) - 2(-1) + 1 + 11| / √(4 + 4 + 1) = 18 / 3 = 6 > R (nên (P) không cắt (S)).\nBước 3: Khoảng cách nhỏ nhất từ một điểm thuộc (S) đến (P) là d_min = d(I, (P)) - R = 6 - 4 = 2."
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
    "explanation": "Bước 1: Tính đạo hàm y' của hàm số bậc ba y = -x³ + 3x² - 4 và giải bất phương trình y' > 0.\nBước 2: y' = -3x² + 6x = -3x(x - 2). Giải -3x(x - 2) > 0 ⇔ x(x - 2) < 0 ⇔ 0 < x < 2.\nBước 3: Vậy hàm số đồng biến trên khoảng (0; 2)."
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
    "explanation": "Bước 1: Tính đạo hàm y' của hàm trùng phương y = x⁴ - 2x² + 5 và tìm các điểm cực trị.\nBước 2: y' = 4x³ - 4x = 4x(x² - 1) = 0 ⇔ x = 0 hoặc x = ±1. Vì hệ số a = 1 > 0 và b = -2 < 0 nên hàm số đạt cực tiểu tại x = ±1.\nBước 3: Giá trị cực tiểu là y(±1) = 1⁴ - 2·1² + 5 = 4."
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
    "explanation": "Bước 1: Tìm nghiệm mẫu thức để xác định tiệm cận đứng và tính giới hạn tại vô cực để tìm tiệm cận ngang.\nBước 2: Mẫu 2x + 4 = 0 ⇔ x = -2 (tử tại -2 bằng -9 ≠ 0) ⇒ TCĐ là x = -2. Giới hạn lim(x→±∞) (4x - 1)/(2x + 4) = 4/2 = 2 ⇒ TCN là y = 2.\nBước 3: Vậy TCĐ và TCN lần lượt là x = -2 và y = 2."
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
    "explanation": "Bước 1: Áp dụng công thức tọa độ vectơ AB = (x_B - x_A; y_B - y_A; z_B - z_A).\nBước 2: Thay A(1; -1; 2) và B(3; 1; 0): x = 3 - 1 = 2; y = 1 - (-1) = 2; z = 0 - 2 = -2.\nBước 3: Vậy tọa độ vectơ AB là (2; 2; -2)."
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
    "explanation": "Bước 1: Mặt phẳng vuông góc với trục Oy nhận vectơ đơn vị j = (0; 1; 0) làm vectơ pháp tuyến.\nBước 2: Viết phương trình mặt phẳng đi qua M(1; 0; -2) với VTPT j = (0; 1; 0): 0(x - 1) + 1(y - 0) + 0(z + 2) = 0.\nBước 3: Rút gọn ta được phương trình mặt phẳng là y = 0."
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
    "explanation": "Bước 1: Tính đạo hàm của hàm phân thức y = (x + 2)/(x - 1) trên đoạn [2; 4].\nBước 2: y' = [1·(-1) - 2·1]/(x - 1)² = -3/(x - 1)² < 0 với mọi x ∈ [2; 4], suy ra hàm số nghịch biến trên [2; 4].\nBước 3: Vì hàm nghịch biến trên [2; 4] nên giá trị lớn nhất đạt tại x = 2: y(2) = (2 + 2)/(2 - 1) = 4."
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
    "explanation": "Bước 1: Từ phương trình x² + y² + z² + 4x - 2y - 4 = 0, xác định tâm I(-A/2; -B/2; -C/2) và bán kính R = √(a² + b² + c² - d).\nBước 2: Ta có a = -2, b = 1, c = 0, d = -4. Suy ra tâm I(-2; 1; 0).\nBước 3: Tính bán kính R = √((-2)² + 1² + 0² - (-4)) = √(4 + 1 + 4) = √9 = 3."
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
    "explanation": "Bước 1: Chia tử cho mẫu để tìm phương trình đường tiệm cận xiên của đồ thị hàm số y = (x² + 2x - 2)/(x - 1).\nBước 2: (x² + 2x - 2)/(x - 1) = [(x - 1)(x + 3) + 1]/(x - 1) = x + 3 + 1/(x - 1). Vậy tiệm cận xiên là y = x + 3.\nBước 3: Thử các điểm: với (1; 4), thay x = 1 vào y = x + 3 được y = 4 (thỏa mãn). Vậy đường tiệm cận xiên đi qua (1; 4)."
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
    "explanation": "Bước 1: Tính cặp vectơ AB, AC rồi lấy tích có hướng để tìm VTPT của mặt phẳng (ABC).\nBước 2: AB = (1; -2; 1), AC = (-1; -1; 2). Suy ra [AB, AC] = (-2·2 - 1·(-1); 1·(-1) - 1·2; 1·(-1) - (-2)·(-1)) = (-3; -3; -3) = -3(1; 1; 1).\nBước 3: Chọn VTPT n = (1; 1; 1) và cho đi qua A(1; 2; 0): 1(x - 1) + 1(y - 2) + 1(z - 0) = 0 ⇔ x + y + z - 3 = 0."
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
    "explanation": "Bước 1: Hàm bậc ba có hệ số a = -1 < 0 nghịch biến trên ℝ khi và chỉ khi y' ≤ 0 với mọi x ∈ ℝ (tức Δ' ≤ 0).\nBước 2: Tính y' = -3x² + 6x + m. Tính Δ' = 3² - (-3)·m = 9 + 3m.\nBước 3: Điều kiện Δ' ≤ 0 ⇔ 9 + 3m ≤ 0 ⇔ 3m ≤ -9 ⇔ m ≤ -3."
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
    "explanation": "Bước 1: Áp dụng tính chất tuyến tính của nguyên hàm và công thức ∫xⁿ dx = x^(n+1)/(n + 1) + C (n ≠ -1).\nBước 2: ∫(x³ + 2x)dx = ∫x³ dx + 2∫x dx = x⁴/4 + 2·(x²/2) + C.\nBước 3: Rút gọn ta được họ nguyên hàm là x⁴/4 + x² + C."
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
    "explanation": "Bước 1: Áp dụng công thức nguyên hàm hàm lượng giác hợp bậc nhất: ∫cos(ax + b)dx = (1/a)sin(ax + b) + C.\nBước 2: Với a = 2, b = 0, ta có ∫cos(2x)dx = 1/2 sin(2x) + C.\nBước 3: Vậy nguyên hàm của f(x) = cos(2x) là 1/2 sin(2x) + C (tránh quên hệ số 1/2 hoặc nhầm dấu trừ)."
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
    "explanation": "Bước 1: Áp dụng công thức nguyên hàm hàm mũ cơ bản mở rộng: ∫e^(ax + b)dx = (1/a)e^(ax + b) + C.\nBước 2: Thay a = 3, b = 0 vào công thức: ∫e^(3x)dx = (1/3)e^(3x) + C.\nBước 3: Vậy họ nguyên hàm của f(x) = e^(3x) là 1/3 e^(3x) + C."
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
    "explanation": "Bước 1: Tìm họ nguyên hàm F(x) = ∫(3x² - 1/x²)dx, sử dụng ∫(1/x²)dx = -1/x + C.\nBước 2: F(x) = 3·(x³/3) - (-1/x) + C = x³ + 1/x + C.\nBước 3: Sử dụng giả thiết F(1) = 2: 1³ + 1/1 + C = 2 ⇔ 2 + C = 2 ⇒ C = 0. Vậy F(x) = x³ + 1/x."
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
    "explanation": "Bước 1: Áp dụng công thức nguyên hàm hàm số mũ tổng quát: ∫aˣ dx = aˣ / ln(a) + C (0 < a ≠ 1).\nBước 2: Thay cơ số a = 2 vào công thức.\nBước 3: Ta thu được nguyên hàm của f(x) = 2ˣ là 2ˣ / ln(2) + C."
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
    "explanation": "Bước 1: Áp dụng công thức ∫1/(ax + b)dx = (1/a)ln|ax + b| + C.\nBước 2: Ta có ∫1/(2x + 1)dx = 1/2 ln|2x + 1| + C.\nBước 3: Trên khoảng (-1/2; +∞) thì 2x + 1 > 0 nên bỏ dấu trị tuyệt đối, được 1/2 ln(2x + 1) + C."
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
    "explanation": "Bước 1: Dùng công thức hạ bậc lượng giác để đưa sin²(x) về bậc nhất: sin²(x) = (1 - cos(2x))/2.\nBước 2: Tính nguyên hàm: ∫(1/2 - 1/2 cos(2x))dx = x/2 - 1/2 · (1/2 sin(2x)) + C.\nBước 3: Rút gọn ta được kết quả x/2 - 1/4 sin(2x) + C."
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
    "explanation": "Bước 1: Tìm nguyên hàm F(x) = ∫(1/cos²(x))dx = tan(x) + C.\nBước 2: Từ F(π/4) = 2, thay x = π/4: tan(π/4) + C = 2 ⇔ 1 + C = 2 ⇒ C = 1.\nBước 3: Suy ra F(x) = tan(x) + 1. Thay x = 0: F(0) = tan(0) + 1 = 0 + 1 = 1."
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
    "explanation": "Bước 1: Vận tốc v(t) là một nguyên hàm của gia tốc a(t): v(t) = ∫a(t)dt.\nBước 2: Tính v(t) = ∫6t dt = 3t² + C. Do v(0) = 2 nên 3·0² + C = 2 ⇒ C = 2, suy ra v(t) = 3t² + 2.\nBước 3: Tại t = 3 giây, vận tốc là v(3) = 3·3² + 2 = 27 + 2 = 29 m/s."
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
    "explanation": "Bước 1: Theo định nghĩa, F(x) là một nguyên hàm của f(x) khi và chỉ khi F'(x) = f(x).\nBước 2: Áp dụng công thức đạo hàm hàm hợp (e^u)' = u'·e^u với u = x².\nBước 3: Ta có F'(x) = (x²)'·e^(x²) = 2x·e^(x²). Vậy f(x) = 2x·e^(x²)."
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
    "explanation": "Bước 1: Dùng phương pháp đổi biến số với u = x² + 1.\nBước 2: Tính vi phân du = 2x dx. Khi đó ∫2x(x² + 1)⁴ dx = ∫u⁴ du.\nBước 3: Tính nguyên hàm theo u: ∫u⁴ du = u⁵/5 + C = (x² + 1)⁵/5 + C."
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
    "explanation": "Bước 1: Đặt u = sin(x) để biến đổi tích phân về dạng đa thức theo u.\nBước 2: Vi phân du = cos(x)dx. Nguyên hàm trở thành ∫u³ du = u⁴/4 + C.\nBước 3: Trả lại biến x: ta được sin⁴(x)/4 + C."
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
    "explanation": "Bước 1: Đặt u = ln(x) (với x > 0).\nBước 2: Tính vi phân du = (1/x)dx. Khi đó ∫(ln x)/x dx = ∫u du.\nBước 3: Tính nguyên hàm: ∫u du = u²/2 + C = (ln x)²/2 + C."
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
    "explanation": "Bước 1: Đặt u = x² để đưa về nguyên hàm cơ bản của hàm mũ.\nBước 2: Tính du = 2x dx ⇒ x dx = (1/2)du. Nguyên hàm trở thành ∫(1/2)e^u du = (1/2)e^u + C.\nBước 3: Thay u = x² lại ta được 1/2 e^(x²) + C."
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
    "explanation": "Bước 1: Đặt u = √(x² + 3) (u > 0).\nBước 2: Bình phương hai vế: u² = x² + 3. Lấy vi phân hai vế: 2u du = 2x dx ⇒ x dx = u du.\nBước 3: Thay vào nguyên hàm: ∫(u du)/u = ∫du = u + C = √(x² + 3) + C."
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
    "explanation": "Bước 1: Viết tan(x) = sin(x)/cos(x) và đặt u = cos(x).\nBước 2: Trên khoảng (-π/2; π/2), cos(x) > 0 nên u > 0. Vi phân du = -sin(x)dx ⇒ sin(x)dx = -du.\nBước 3: Nguyên hàm trở thành ∫(-1/u)du = -ln|u| + C = -ln(cos x) + C."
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
    "explanation": "Bước 1: Đặt u = e^x + 1 (nhận xét u > 1 > 0 với mọi x ∈ ℝ).\nBước 2: Vi phân du = e^x dx. Nguyên hàm trở thành ∫(1/u)du = ln|u| + C.\nBước 3: Vì e^x + 1 > 0 nên kết quả là ln(e^x + 1) + C."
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
    "explanation": "Bước 1: Tìm họ nguyên hàm F(x) = ∫[2x/(x² + 1)]dx bằng cách đặt u = x² + 1 ⇒ du = 2x dx.\nBước 2: F(x) = ∫(1/u)du = ln(x² + 1) + C (vì x² + 1 > 0). Từ F(0) = 3 ⇒ ln(1) + C = 3 ⇒ C = 3.\nBước 3: Do đó F(x) = ln(x² + 1) + 3. Thay x = 1 ta được F(1) = ln(2) + 3."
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
    "explanation": "Bước 1: Đặt u = x + 1, suy ra x = u - 1 và dx = du.\nBước 2: Biến đổi nguyên hàm: ∫(u - 1)u⁵ du = ∫(u⁶ - u⁵)du = u⁷/7 - u⁶/6 + C.\nBước 3: Thay u = x + 1 lại ta được (x + 1)⁷/7 - (x + 1)⁶/6 + C."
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
    "explanation": "Bước 1: Đặt u = √x (x > 0).\nBước 2: Tính vi phân du = dx / (2√x) ⇒ dx / √x = 2 du.\nBước 3: Thay vào nguyên hàm: ∫e^u · 2 du = 2e^u + C = 2e^(√x) + C. Đối chiếu hệ số, ta được a = 2."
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
    "explanation": "Bước 1: Xuất phát từ quy tắc đạo hàm của tích hai hàm khả vi: (u·v)' = u'·v + u·v'.\nBước 2: Lấy nguyên hàm hai vế: u·v = ∫v du + ∫u dv.\nBước 3: Chuyển vế ta được công thức nguyên hàm từng phần: ∫u dv = uv - ∫v du."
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
    "explanation": "Bước 1: Áp dụng quy tắc thứ tự ưu tiên đặt u ('Nhất lô, nhì đa, tam lượng, tứ mũ').\nBước 2: Trong biểu thức x·cos(x), có hàm đa thức (x) và hàm lượng giác (cos x). Vì đa thức đứng trước lượng giác nên ưu tiên đặt u = x.\nBước 3: Phần còn lại đặt dv = cos(x)dx."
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
    "explanation": "Bước 1: Áp dụng nguyên hàm từng phần với u = x và dv = e^x dx.\nBước 2: Suy ra du = dx và chọn v = e^x. Theo công thức: ∫x·e^x dx = x·e^x - ∫e^x dx.\nBước 3: Tính tiếp: x·e^x - e^x + C = (x - 1)e^x + C."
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
    "explanation": "Bước 1: Đặt u = ln(x) và dv = dx (theo quy tắc 'Nhất lô').\nBước 2: Suy ra du = (1/x)dx và chọn v = x. Theo công thức từng phần: ∫ln(x)dx = x·ln(x) - ∫x·(1/x)dx.\nBước 3: Rút gọn tích phân sau: x·ln(x) - ∫1 dx = x·ln(x) - x + C."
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
    "explanation": "Bước 1: Đặt u = x và dv = sin(x)dx.\nBước 2: Suy ra du = dx và v = ∫sin(x)dx = -cos(x). Áp dụng công thức: ∫x·sin(x)dx = -x·cos(x) - ∫(-cos x)dx.\nBước 3: Đổi dấu thành cộng: -x·cos(x) + ∫cos(x)dx = -x·cos(x) + sin(x) + C."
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
    "explanation": "Bước 1: Đặt u = ln(x) và dv = x dx.\nBước 2: Suy ra du = (1/x)dx và v = x²/2. Áp dụng công thức từng phần: ∫x·ln(x)dx = (x²/2)ln(x) - ∫(x²/2)·(1/x)dx.\nBước 3: Rút gọn và tính tiếp: (x²/2)ln(x) - ∫(x/2)dx = (x²/2)ln(x) - x²/4 + C."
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
    "explanation": "Bước 1: Tìm họ nguyên hàm F(x) = ∫(2x + 1)e^x dx bằng phương pháp từng phần với u = 2x + 1, dv = e^x dx.\nBước 2: Suy ra du = 2dx, v = e^x. Ta có F(x) = (2x + 1)e^x - ∫2e^x dx = (2x + 1)e^x - 2e^x + C = (2x - 1)e^x + C.\nBước 3: Từ F(0) = 1: (0 - 1)e⁰ + C = 1 ⇒ -1 + C = 1 ⇒ C = 2. Vậy F(x) = (2x - 1)e^x + 2."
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
    "explanation": "Bước 1: Đặt u = x và dv = cos(2x)dx.\nBước 2: Suy ra du = dx và v = (1/2)sin(2x). Áp dụng từng phần: ∫x·cos(2x)dx = (x/2)sin(2x) - ∫(1/2)sin(2x)dx.\nBước 3: Vì ∫sin(2x)dx = -(1/2)cos(2x) nên kết quả là (x/2)sin(2x) + (1/4)cos(2x) + C. Vậy a = 1/4."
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
    "explanation": "Bước 1: Đặt u = x + 1 và dv = e^(-x)dx.\nBước 2: Suy ra du = dx và v = -e^(-x). Áp dụng công thức từng phần: ∫(x + 1)e^(-x)dx = -(x + 1)e^(-x) - ∫(-e^(-x))dx.\nBước 3: Tính tiếp: -(x + 1)e^(-x) + ∫e^(-x)dx = -(x + 1)e^(-x) - e^(-x) + C = -(x + 2)e^(-x) + C."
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
    "explanation": "Bước 1: Lấy đạo hàm của F(x) = (ax + b)e^(2x) rồi đồng nhất hệ số với f(x) = x·e^(2x) (do F'(x) = f(x)).\nBước 2: F'(x) = a·e^(2x) + (ax + b)·2e^(2x) = (2ax + a + 2b)e^(2x). Đồng nhất với x·e^(2x): 2a = 1 và a + 2b = 0.\nBước 3: Giải hệ: a = 1/2; thay vào phương trình sau: 1/2 + 2b = 0 ⇒ b = -1/4. Tổng a + b = 1/2 - 1/4 = 1/4."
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
    "explanation": "Bước 1: Tìm một nguyên hàm của hàm số f(x) = 3x² là F(x) = x³, rồi áp dụng công thức Newton-Leibniz.\nBước 2: I = [x³] từ 0 đến 2 = 2³ - 0³.\nBước 3: Tính được I = 8 - 0 = 8."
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
    "explanation": "Bước 1: Áp dụng tính chất tuyến tính của tích phân: ∫[a→b] [k·f(x) - g(x)]dx = k∫[a→b] f(x)dx - ∫[a→b] g(x)dx.\nBước 2: Thay ∫[0→3] f(x)dx = 5 và ∫[0→3] g(x)dx = 2: I = 2·5 - 2.\nBước 3: Tính được I = 10 - 2 = 8."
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
    "explanation": "Bước 1: Áp dụng tính chất cộng tính cận tích phân: ∫[a→c] f(x)dx = ∫[a→b] f(x)dx + ∫[b→c] f(x)dx.\nBước 2: Tách cận tại x = 2: ∫[1→5] f(x)dx = ∫[1→2] f(x)dx + ∫[2→5] f(x)dx = 3 + 7.\nBước 3: Vậy giá trị tích phân bằng 10."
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
    "explanation": "Bước 1: Tìm nguyên hàm của sin(x) là -cos(x) và áp dụng công thức Newton-Leibniz.\nBước 2: I = [-cos(x)] từ 0 đến π/2 = -cos(π/2) - (-cos(0)) = -0 + 1.\nBước 3: Vậy I = 1. Lưu ý cẩn thận dấu trừ khi lấy nguyên hàm của sin(x)."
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
    "explanation": "Bước 1: Áp dụng công thức ∫e^(ax)dx = (1/a)e^(ax) + C với a = 2.\nBước 2: I = [1/2 · e^(2x)] từ 0 đến 1 = 1/2 · (e^(2·1) - e^(2·0)) = 1/2 · (e² - 1).\nBước 3: Vậy I = (e² - 1)/2."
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
    "explanation": "Bước 1: Trên [1; e], x > 0 nên nguyên hàm của 1/x là ln(x).\nBước 2: I = [ln(x)] từ 1 đến e = ln(e) - ln(1).\nBước 3: Vì ln(e) = 1 và ln(1) = 0 nên I = 1 - 0 = 1."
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
    "explanation": "Bước 1: Tính tích phân vế trái theo tham số a (với a > 0).\nBước 2: ∫[0→a] (2x + 1)dx = [x² + x] từ 0 đến a = a² + a.\nBước 3: Giải phương trình a² + a = 6 ⇔ a² + a - 6 = 0 ⇔ (a - 2)(a + 3) = 0 ⇔ a = 2 (nhận) hoặc a = -3 (loại vì a > 0). Vậy a = 2."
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
    "explanation": "Bước 1: Áp dụng công thức Newton-Leibniz cho nguyên hàm của f'(x) là f(x): ∫[a→b] f'(x)dx = f(b) - f(a).\nBước 2: Thay a = 1, b = 4, f(1) = 2, f(4) = 10: ∫[1→4] f'(x)dx = f(4) - f(1) = 10 - 2.\nBước 3: Vậy giá trị tích phân bằng 8."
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
    "explanation": "Bước 1: Xét dấu biểu thức trong dấu giá trị tuyệt đối x - 1 trên đoạn [0; 2]: x - 1 ≤ 0 trên [0; 1] và x - 1 ≥ 0 trên [1; 2].\nBước 2: Tách tích phân thành hai đoạn: I = ∫[0→1] (1 - x)dx + ∫[1→2] (x - 1)dx = [x - x²/2] từ 0 đến 1 + [x²/2 - x] từ 1 đến 2.\nBước 3: Tính từng phần: (1 - 1/2 - 0) + (2 - 2 - (1/2 - 1)) = 1/2 + 1/2 = 1."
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
    "explanation": "Bước 1: Tìm thời điểm t mà ô tô dừng hẳn (khi vận tốc v(t) = 0).\nBước 2: Giải 10 - 2t = 0 ⇔ t = 5 giây. Quãng đường đi được từ t = 0 đến t = 5 là S = ∫[0→5] v(t)dt = ∫[0→5] (10 - 2t)dt.\nBước 3: Tính tích phân: S = [10t - t²] từ 0 đến 5 = 10·5 - 5² = 50 - 25 = 25 m."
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
    "explanation": "Bước 1: Đặt u = x² + 1, suy ra du = 2x dx.\nBước 2: Đổi cận tích phân: khi x = 0 thì u = 0² + 1 = 1; khi x = 1 thì u = 1² + 1 = 2.\nBước 3: Thay vào tích phân ban đầu ta thu được I = ∫[1→2] u³ du."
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
    "explanation": "Bước 1: Đặt u = sin(x) ⇒ du = cos(x)dx.\nBước 2: Đổi cận: x = 0 ⇒ u = sin(0) = 0; x = π/2 ⇒ u = sin(π/2) = 1.\nBước 3: Khi đó I = ∫[0→1] u² du = [u³/3] từ 0 đến 1 = 1/3 - 0 = 1/3."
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
    "explanation": "Bước 1: Áp dụng tích phân từng phần với u = x, dv = e^x dx.\nBước 2: Suy ra du = dx, v = e^x. Ta có I = [x·e^x] từ 0 đến 1 - ∫[0→1] e^x dx = (1·e¹ - 0) - [e^x] từ 0 đến 1.\nBước 3: Rút gọn: I = e - (e¹ - e⁰) = e - (e - 1) = 1."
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
    "explanation": "Bước 1: Áp dụng tích phân từng phần với u = ln(x), dv = dx.\nBước 2: Suy ra du = (1/x)dx, v = x. Khi đó I = [x·ln(x)] từ 1 đến e - ∫[1→e] 1 dx = (e·ln e - 1·ln 1) - [x] từ 1 đến e.\nBước 3: Tính được I = e - (e - 1) = 1."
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
    "explanation": "Bước 1: Đặt u = √(x² + 1) ⇒ u² = x² + 1 ⇒ 2u du = 2x dx ⇒ x dx = u du.\nBước 2: Đổi cận: x = 0 ⇒ u = √1 = 1; x = √3 ⇒ u = √(3 + 1) = 2.\nBước 3: Tích phân trở thành I = ∫[1→2] (u du)/u = ∫[1→2] du = [u] từ 1 đến 2 = 2 - 1 = 1."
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
    "explanation": "Bước 1: Đặt t = 2x ⇒ dt = 2dx ⇒ dx = (1/2)dt.\nBước 2: Đổi cận: x = 0 ⇒ t = 0; x = 1 ⇒ t = 2.\nBước 3: Khi đó ∫[0→1] f(2x)dx = (1/2) ∫[0→2] f(t)dt = (1/2) · 6 = 3."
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
    "explanation": "Bước 1: Áp dụng tích phân từng phần với u = x, dv = cos(x)dx.\nBước 2: Suy ra du = dx, v = sin(x). Ta có I = [x·sin(x)] từ 0 đến π/2 - ∫[0→π/2] sin(x)dx.\nBước 3: Tính từng phần: (π/2 · sin(π/2) - 0) - [-cos(x)] từ 0 đến π/2 = π/2 - (0 + 1) = π/2 - 1."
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
    "explanation": "Bước 1: Đặt u = ln(x) ⇒ du = (1/x)dx. Đổi cận: x = 1 ⇒ u = 0; x = e ⇒ u = 1.\nBước 2: Tích phân trở thành ∫[0→1] u du = [u²/2] từ 0 đến 1 = 1/2 - 0 = 1/2.\nBước 3: Đối chiếu với phân số tối giản a/b ta có a = 1, b = 2, suy ra a + b = 1 + 2 = 3."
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
    "explanation": "Bước 1: Đặt t = 3x² ⇒ dt = 6x dx ⇒ x dx = (1/6)dt.\nBước 2: Đổi cận: x = 0 ⇒ t = 0; x = 1 ⇒ t = 3.\nBước 3: Khi đó I = (1/6) ∫[0→3] f(t)dt = (1/6) · 8 = 8/6 = 4/3."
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
    "explanation": "Bước 1: Áp dụng tích phân từng phần cho I = ∫[0→1] x·f'(x)dx với u = x, dv = f'(x)dx.\nBước 2: Suy ra du = dx, v = f(x). Ta có 5 = [x·f(x)] từ 0 đến 1 - ∫[0→1] f(x)dx = (1·f(1) - 0·f(0)) - ∫[0→1] f(x)dx.\nBước 3: Thay f(1) = 8: 5 = 8 - ∫[0→1] f(x)dx ⇒ ∫[0→1] f(x)dx = 8 - 5 = 3."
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
    "explanation": "Bước 1: Diện tích hình phẳng giới hạn bởi đồ thị y = f(x) liên tục trên [a; b], trục Ox (y = 0) và hai đường thẳng x = a, x = b luôn là đại lượng không âm.\nBước 2: Do f(x) có thể âm hoặc dương trên [a; b] nên ta phải lấy giá trị tuyệt đối |f(x)| trong tích phân.\nBước 3: Vậy công thức đúng là S = ∫[a→b] |f(x)| dx."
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
    "explanation": "Bước 1: Thiết lập tích phân diện tích S = ∫[0→3] |x²| dx.\nBước 2: Vì x² ≥ 0 với mọi x ∈ [0; 3] nên S = ∫[0→3] x² dx = [x³/3] từ 0 đến 3.\nBước 3: Tính được S = 3³/3 - 0 = 27/3 = 9."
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
    "explanation": "Bước 1: Tìm hoành độ giao điểm của hai đường y = x² và y = 2x: x² = 2x ⇔ x(x - 2) = 0 ⇔ x = 0 hoặc x = 2.\nBước 2: Diện tích hình phẳng là S = ∫[0→2] |2x - x²|dx. Trên [0; 2], 2x - x² ≥ 0 nên S = ∫[0→2] (2x - x²)dx.\nBước 3: Tính tích phân: S = [x² - x³/3] từ 0 đến 2 = (4 - 8/3) - 0 = 4/3."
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
    "explanation": "Bước 1: Tìm hoành độ giao điểm với trục hoành: x³ - x = 0 ⇔ x(x² - 1) = 0 ⇔ x = -1, x = 0, x = 1.\nBước 2: Diện tích S = ∫[-1→1] |x³ - x|dx = ∫[-1→0] (x³ - x)dx + ∫[0→1] (x - x³)dx = 2 ∫[0→1] (x - x³)dx (do hàm |x³ - x| chẵn).\nBước 3: Tính được S = 2[x²/2 - x⁴/4] từ 0 đến 1 = 2(1/2 - 1/4) = 2 · (1/4) = 1/2."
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
    "explanation": "Bước 1: Tìm giao điểm của parabol y = 4 - x² và trục hoành: 4 - x² = 0 ⇔ x = -2 hoặc x = 2.\nBước 2: Trên [-2; 2], 4 - x² ≥ 0 nên S = ∫[-2→2] (4 - x²)dx = 2 ∫[0→2] (4 - x²)dx.\nBước 3: Tính được S = 2[4x - x³/3] từ 0 đến 2 = 2(8 - 8/3) = 2 · (16/3) = 32/3."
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
    "explanation": "Bước 1: Trên [0; 1], hàm số y = e^x > 0 nên không cần đổi dấu khi bỏ trị tuyệt đối.\nBước 2: Diện tích S = ∫[0→1] e^x dx = [e^x] từ 0 đến 1.\nBước 3: Thay cận: S = e¹ - e⁰ = e - 1."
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
    "explanation": "Bước 1: Giải phương trình hoành độ giao điểm: x² - 2x = x ⇔ x² - 3x = 0 ⇔ x = 0 hoặc x = 3.\nBước 2: Trên [0; 3], x² - 3x ≤ 0 nên S = ∫[0→3] |x² - 3x|dx = ∫[0→3] (3x - x²)dx.\nBước 3: Tính tích phân: S = [3x²/2 - x³/3] từ 0 đến 3 = (27/2 - 27/3) - 0 = 27/2 - 9 = 9/2."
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
    "explanation": "Bước 1: Xét dấu sin(x) trên [0; 2π]: sin(x) ≥ 0 trên [0; π] và sin(x) ≤ 0 trên [π; 2π].\nBước 2: Diện tích S = ∫[0→2π] |sin x|dx = ∫[0→π] sin(x)dx - ∫[π→2π] sin(x)dx = 2 ∫[0→π] sin(x)dx.\nBước 3: Tính được S = 2[-cos(x)] từ 0 đến π = 2(-cos π + cos 0) = 2(1 + 1) = 4."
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
    "explanation": "Bước 1: Trên [1; e²], 1/x > 0 nên diện tích S = ∫[1→e²] (1/x)dx.\nBước 2: Tìm nguyên hàm: S = [ln(x)] từ 1 đến e² = ln(e²) - ln(1).\nBước 3: Vì ln(e²) = 2 và ln(1) = 0 nên S = 2 - 0 = 2."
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
    "explanation": "Bước 1: Chọn hệ trục Oxy sao cho trục Ox trùng với mặt đáy và trục Oy là trục đối xứng của parabol. Khi đó parabol đi qua đỉnh (0; 4) và hai chân (-2; 0), (2; 0) nên có phương trình y = 4 - x².\nBước 2: Diện tích cổng vòm là S = ∫[-2→2] (4 - x²)dx = 2 ∫[0→2] (4 - x²)dx.\nBước 3: Tính được S = 2[4x - x³/3] từ 0 đến 2 = 2(8 - 8/3) = 32/3 m²."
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
    "explanation": "Bước 1: Khi quay hình thang cong giới hạn bởi y = f(x), y = 0, x = a, x = b quanh trục Ox, mỗi thiết diện vuông góc với Ox tại x là hình tròn bán kính R = |f(x)|.\nBước 2: Diện tích thiết diện là S(x) = πR² = πf²(x).\nBước 3: Lấy tích phân từ a đến b ta được công thức thể tích khối tròn xoay: V = π ∫[a→b] f²(x) dx."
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
    "explanation": "Bước 1: Áp dụng công thức thể tích khối tròn xoay quanh trục Ox: V = π ∫[0→2] x² dx.\nBước 2: Tính tích phân: V = π [x³/3] từ 0 đến 2 = π(2³/3 - 0).\nBước 3: Vậy V = 8π/3 (đây cũng là thể tích hình nón bán kính đáy r = 2, chiều cao h = 2)."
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
    "explanation": "Bước 1: Áp dụng công thức V = π ∫[1→4] (√x)² dx = π ∫[1→4] x dx.\nBước 2: Tính nguyên hàm: V = π [x²/2] từ 1 đến 4 = π(4²/2 - 1²/2).\nBước 3: Rút gọn: V = π(8 - 1/2) = 15π/2."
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
    "explanation": "Bước 1: Áp dụng công thức thể tích khối tròn xoay: V = π ∫[0→1] (e^x)² dx = π ∫[0→1] e^(2x) dx.\nBước 2: Tính nguyên hàm: V = π [1/2 · e^(2x)] từ 0 đến 1 = π · 1/2 · (e² - e⁰).\nBước 3: Vậy V = π(e² - 1)/2."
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
    "explanation": "Bước 1: Tìm giao điểm của đường cong y = √(4 - x²) với trục Ox: √(4 - x²) = 0 ⇔ x = -2 hoặc x = 2.\nBước 2: Áp dụng công thức V = π ∫[-2→2] (√(4 - x²))² dx = π ∫[-2→2] (4 - x²)dx = 2π ∫[0→2] (4 - x²)dx.\nBước 3: Tính được V = 2π [4x - x³/3] từ 0 đến 2 = 2π(8 - 8/3) = 32π/3 (chính là thể tích khối cầu bán kính R = 2)."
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
    "explanation": "Bước 1: Áp dụng công thức V = π ∫[1→2] (1/x)² dx = π ∫[1→2] (1/x²) dx.\nBước 2: Nguyên hàm của 1/x² là -1/x, nên V = π [-1/x] từ 1 đến 2 = π (-1/2 - (-1/1)).\nBước 3: Tính được V = π (1 - 1/2) = π/2."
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
    "explanation": "Bước 1: Áp dụng công thức V = π ∫[0→π] (√(sin x))² dx = π ∫[0→π] sin(x) dx (vì sin x ≥ 0 trên [0; π]).\nBước 2: Tính nguyên hàm: V = π [-cos(x)] từ 0 đến π = π (-cos π + cos 0).\nBước 3: Thay cos π = -1, cos 0 = 1: V = π(1 + 1) = 2π."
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
    "explanation": "Bước 1: Tìm giao điểm của y = x² và y = x: x² = x ⇔ x = 0 hoặc x = 1. Trên [0; 1], ta có 0 ≤ x² ≤ x.\nBước 2: Thể tích khối tròn xoay là V = π ∫[0→1] |x² - (x²)²|dx = π ∫[0→1] (x² - x⁴)dx.\nBước 3: Tính được V = π [x³/3 - x⁵/5] từ 0 đến 1 = π (1/3 - 1/5) = 2π/15."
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
    "explanation": "Bước 1: Áp dụng công thức tính thể tích vật thể theo diện tích thiết diện S(x): V = ∫[a→b] S(x)dx.\nBước 2: Thiết diện tại hoành độ x là hình vuông cạnh 2x nên S(x) = (2x)² = 4x².\nBước 3: Tính V = ∫[0→3] 4x² dx = [4x³/3] từ 0 đến 3 = 4·27/3 = 36."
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
    "explanation": "Bước 1: Áp dụng công thức V = π ∫[0→π/2] cos²(x) dx và hạ bậc cos²(x) = (1 + cos(2x))/2.\nBước 2: V = π ∫[0→π/2] (1/2 + 1/2 cos(2x))dx = π [x/2 + 1/4 sin(2x)] từ 0 đến π/2.\nBước 3: Thay cận: V = π [(π/4 + 1/4 sin π) - 0] = π · (π/4) = π²/4."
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
    "explanation": "Bước 1: Nhớ lại định nghĩa xác suất có điều kiện của biến cố A khi biết biến cố B đã xảy ra (với P(B) > 0).\nBước 2: Xác suất của A với điều kiện B bằng tỉ số giữa xác suất đồng thời xảy ra cả A và B với xác suất của B.\nBước 3: Công thức đúng là P(A|B) = P(AB) / P(B)."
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
    "explanation": "Bước 1: Áp dụng công thức xác suất có điều kiện: P(A|B) = P(AB) / P(B).\nBước 2: Thay P(AB) = 0.24 và P(B) = 0.6 vào công thức: P(A|B) = 0.24 / 0.6.\nBước 3: Tính được P(A|B) = 0.4."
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
    "explanation": "Bước 1: Khi A và B là hai biến cố độc lập, việc B xảy ra hay không không ảnh hưởng đến xác suất của A.\nBước 2: Do đó P(A|B) = P(A) (hoặc kiểm tra qua P(AB) = P(A)·P(B) ⇒ P(A|B) = P(A)·P(B)/P(B) = P(A)).\nBước 3: Với P(A) = 0.5, ta có P(A|B) = 0.5."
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
    "explanation": "Bước 1: Gọi B là biến cố 'mặt xuất hiện có số chấm chẵn' ⇒ B = {2; 4; 6}, và A là biến cố 'số chấm lớn hơn 3' ⇒ A = {4; 5; 6}.\nBước 2: Khi biết B đã xảy ra, không gian mẫu thu gọn còn 3 phần tử {2; 4; 6}, trong đó phần tử thuộc A ∩ B là {4; 6} (có 2 phần tử).\nBước 3: Vậy xác suất cần tìm là P(A|B) = 2/3."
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
    "explanation": "Bước 1: Gọi A là biến cố 'học sinh thích Toán' và B là biến cố 'học sinh thích Lý'.\nBước 2: Số học sinh thích Toán là n(A) = 24, số học sinh thích cả hai môn là n(A ∩ B) = 10.\nBước 3: Xác suất cần tìm là P(B|A) = n(A ∩ B) / n(A) = 10 / 24 = 5/12."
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
    "explanation": "Bước 1: Gọi A₁ là biến cố 'lần 1 rút được bi đỏ' và A₂ là biến cố 'lần 2 rút được bi đỏ'. Áp dụng công thức nhân xác suất: P(A₁A₂) = P(A₁)·P(A₂|A₁).\nBước 2: Ban đầu có 10 bi (6 đỏ) nên P(A₁) = 6/10. Sau khi rút 1 bi đỏ không hoàn lại, còn 9 bi (5 đỏ) nên P(A₂|A₁) = 5/9.\nBước 3: Vậy P(A₁A₂) = (6/10) × (5/9) = 30/90 = 1/3."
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
    "explanation": "Bước 1: Dùng công thức cộng xác suất để tìm P(AB): P(A ∪ B) = P(A) + P(B) - P(AB).\nBước 2: Suy ra P(AB) = P(A) + P(B) - P(A ∪ B) = 0.4 + 0.5 - 0.7 = 0.2.\nBước 3: Áp dụng công thức xác suất có điều kiện: P(A|B) = P(AB) / P(B) = 0.2 / 0.5 = 0.4."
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
    "explanation": "Bước 1: Không gian mẫu khi tung đồng xu 2 lần là Ω = {NN, NS, SN, SS}.\nBước 2: Biến cố điều kiện B 'có ít nhất 1 lần mặt ngửa' gồm 3 kết quả {NN, NS, SN}. Biến cố A 'cả 2 lần đều mặt ngửa' là {NN} ⊂ B.\nBước 3: Vậy xác suất có điều kiện là P(A|B) = 1/3."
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
    "explanation": "Bước 1: Với cùng một điều kiện B (P(B) > 0), hai biến cố đối lập A và A' luôn thỏa mãn tính chất P(A|B) + P(A'|B) = 1.\nBước 2: Thay P(A|B) = 0.5 vào hệ thức trên: P(A'|B) = 1 - P(A|B) = 1 - 0.5.\nBước 3: Vậy P(A'|B) = 0.5."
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
    "explanation": "Bước 1: Để phải lấy đúng 2 lần mới được bi trắng thì lần 1 phải lấy được bi đen (Đ₁) và lần 2 phải lấy được bi trắng (T₂).\nBước 2: Ban đầu có 8 bi (3 đen, 5 trắng) nên P(Đ₁) = 3/8. Sau lần 1 lấy bi đen không hoàn lại, còn 7 bi (5 trắng) nên P(T₂|Đ₁) = 5/7.\nBước 3: Vậy xác suất cần tìm là P = (3/8) × (5/7) = 15/56."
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
    "explanation": "Bước 1: Biến cố B và biến cố đối B' tạo thành một hệ đầy đủ (xung khắc và hợp lại bằng không gian mẫu).\nBước 2: Phân tích A = (A ∩ B) ∪ (A ∩ B'), trong đó P(AB) = P(B)·P(A|B) và P(AB') = P(B')·P(A|B').\nBước 3: Do đó công thức xác suất toàn phần là P(A) = P(B)·P(A|B) + P(B')·P(A|B')."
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
    "explanation": "Bước 1: Tính xác suất biến cố đối B': P(B') = 1 - P(B) = 1 - 0.4 = 0.6.\nBước 2: Áp dụng công thức xác suất toàn phần: P(A) = P(B)·P(A|B) + P(B')·P(A|B').\nBước 3: Thay số: P(A) = 0.4 × 0.5 + 0.6 × 0.2 = 0.20 + 0.12 = 0.32."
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
    "explanation": "Bước 1: Gọi B₁, B₂ lần lượt là biến cố sản phẩm thuộc phân xưởng I, II (P(B₁) = 0.6, P(B₂) = 0.4); A là biến cố sản phẩm là phế phẩm.\nBước 2: Theo đề bài, P(A|B₁) = 0.02 và P(A|B₂) = 0.05. Áp dụng công thức xác suất toàn phần: P(A) = P(B₁)·P(A|B₁) + P(B₂)·P(A|B₂).\nBước 3: Thay số: P(A) = 0.6 × 0.02 + 0.4 × 0.05 = 0.012 + 0.020 = 0.032."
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
    "explanation": "Bước 1: Áp dụng công thức Bayes để tính xác suất có điều kiện ngược P(B₁|A) = [P(B₁)·P(A|B₁)] / P(A).\nBước 2: Từ câu trước, P(B₁)·P(A|B₁) = 0.6 × 0.02 = 0.012 và xác suất toàn phần P(A) = 0.032.\nBước 3: Vậy P(B₁|A) = 0.012 / 0.032 = 12/32 = 3/8."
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
    "explanation": "Bước 1: Chọn ngẫu nhiên một hộp nên P(H₁) = P(H₂) = 1/2. Tỉ lệ bi đỏ ở hộp I là 3/5, ở hộp II là 4/5.\nBước 2: Áp dụng công thức xác suất toàn phần cho biến cố Đ 'rút được bi đỏ': P(Đ) = P(H₁)·P(Đ|H₁) + P(H₂)·P(Đ|H₂).\nBước 3: Thay số: P(Đ) = (1/2)×(3/5) + (1/2)×(4/5) = 3/10 + 4/10 = 7/10."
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
    "explanation": "Bước 1: Áp dụng công thức Bayes: P(H₁|Đ) = [P(H₁)·P(Đ|H₁)] / P(Đ).\nBước 2: Ta có P(H₁)·P(Đ|H₁) = (1/2)×(3/5) = 3/10 và P(Đ) = 7/10.\nBước 3: Suy ra P(H₁|Đ) = (3/10) / (7/10) = 3/7."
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
    "explanation": "Bước 1: Gọi B là biến cố 'người mắc bệnh' ⇒ P(B) = 0.02 và P(B') = 1 - 0.02 = 0.98. Gọi '+' là biến cố 'kết quả dương tính'.\nBước 2: Theo đề bài P(+|B) = 0.90 và P(+|B') = 0.05. Áp dụng công thức xác suất toàn phần: P(+) = P(B)·P(+|B) + P(B')·P(+|B').\nBước 3: Thay số: P(+) = 0.02 × 0.90 + 0.98 × 0.05 = 0.018 + 0.049 = 0.067."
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
    "explanation": "Bước 1: Áp dụng công thức Bayes để tính xác suất thực sự mắc bệnh khi có kết quả dương tính: P(B|+) = [P(B)·P(+|B)] / P(+).\nBước 2: Thay P(B)·P(+|B) = 0.018 và P(+) = 0.067 từ câu trước.\nBước 3: Tính được P(B|+) = 0.018 / 0.067 = 18/67 ≈ 0.2687 ≈ 26.9%."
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
    "explanation": "Bước 1: Gọi T₁, Đ₁ là biến cố lấy được bi trắng, bi đen từ hộp A bỏ sang hộp B. Ta có P(T₁) = 4/6 và P(Đ₁) = 2/6.\nBước 2: Sau khi thêm 1 bi, hộp B có 7 bi: nếu T₁ xảy ra thì hộp B có 4 bi trắng (P(T₂|T₁) = 4/7); nếu Đ₁ xảy ra thì hộp B có 3 bi trắng (P(T₂|Đ₁) = 3/7).\nBước 3: Theo công thức xác suất toàn phần: P(T₂) = (4/6)×(4/7) + (2/6)×(3/7) = 16/42 + 6/42 = 22/42 = 11/21."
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
    "explanation": "Bước 1: Chọn ngẫu nhiên một trong 3 xạ thủ nên P(A) = P(B) = P(C) = 1/3. Xác suất trúng bia toàn phần là P(Trúng) = (1/3)(0.7 + 0.8 + 0.9).\nBước 2: Áp dụng công thức Bayes: P(C|Trúng) = [P(C)·P(Trúng|C)] / P(Trúng) = [(1/3)×0.9] / [(1/3)(0.7 + 0.8 + 0.9)].\nBước 3: Rút gọn 1/3 ở tử và mẫu: P(C|Trúng) = 0.9 / 2.4 = 9/24 = 3/8."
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
    "explanation": "Bước 1: Nhớ lại định nghĩa khoảng biến thiên R của mẫu số liệu ghép nhóm: hiệu giữa đầu mút phải của nhóm cuối cùng và đầu mút trái của nhóm đầu tiên (cả hai đều có tần số khác 0).\nBước 2: Ở đây đầu mút trái nhỏ nhất là 10 và đầu mút phải lớn nhất là 70.\nBước 3: Vậy R = 70 - 10 = 60."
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
    "explanation": "Bước 1: Nhắc lại định nghĩa các tứ phân vị: Q₁ (tứ phân vị thứ nhất - 25%), Q₂ (trung vị - 50%), Q₃ (tứ phân vị thứ ba - 75%).\nBước 2: Khoảng tứ phân vị ΔQ đo độ trải rộng của 50% số liệu ở chính giữa mẫu, tức khoảng cách từ Q₁ đến Q₃.\nBước 3: Vậy công thức đúng là ΔQ = Q₃ - Q₁."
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
    "explanation": "Bước 1: Giá trị đại diện cᵢ của nhóm [aᵢ; aᵢ₊₁) là trung bình cộng của hai đầu mút.\nBước 2: Với nhóm [20; 30), ta tính c = (20 + 30) / 2 = 50 / 2.\nBước 3: Vậy giá trị đại diện bằng 25."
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
    "explanation": "Bước 1: Xác định vị trí của Q₁ trong mẫu có cỡ mẫu n = 40: n/4 = 40/4 = 10.\nBước 2: Tính tần số tích lũy (cf) của từng nhóm: nhóm [0; 10) có cf₁ = 8 (< 10); nhóm [10; 20) có cf₂ = 8 + 12 = 20 (≥ 10).\nBước 3: Vì cf₁ < 10 ≤ cf₂ nên Q₁ thuộc nhóm [10; 20)."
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
    "explanation": "Bước 1: Áp dụng công thức tính Q₁ cho nhóm chứa Q₁ là [10; 20): Q₁ = uₘ + [(n/4 - cfₘ₋₁) / nₘ] × (uₘ₊₁ - uₘ).\nBước 2: Thay số: uₘ = 10, n/4 = 10, cfₘ₋₁ = 8, nₘ = 12, độ dài nhóm = 20 - 10 = 10.\nBước 3: Q₁ = 10 + [(10 - 8)/12] × 10 = 10 + 20/12 = 10 + 5/3 = 35/3."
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
    "explanation": "Bước 1: Xác định nhóm chứa Q₂ (trung vị): với n = 40 thì n/2 = 20. Tần số tích lũy đến hết nhóm [10; 20) đúng bằng 8 + 12 = 20.\nBước 2: Áp dụng công thức Q₂ = 10 + [(20 - 8)/12] × 10.\nBước 3: Tính được Q₂ = 10 + (12/12) × 10 = 10 + 10 = 20."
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
    "explanation": "Bước 1: Xác định nhóm chứa Q₃: với n = 40 thì 3n/4 = 30. Tần số tích lũy nhóm [10; 20) là 20 (< 30), nhóm [20; 30) là 20 + 14 = 34 (≥ 30), nên Q₃ thuộc [20; 30).\nBước 2: Áp dụng công thức: Q₃ = 20 + [(30 - 20)/14] × 10.\nBước 3: Tính được Q₃ = 20 + 100/14 = 20 + 50/7 = 190/7."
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
    "explanation": "Bước 1: Áp dụng công thức khoảng tứ phân vị ΔQ = Q₃ - Q₁.\nBước 2: Thay Q₃ = 190/7 và Q₁ = 35/3 đã tính ở các câu trên: ΔQ = 190/7 - 35/3.\nBước 3: Quy đồng mẫu số chung 21: ΔQ = (570 - 245)/21 = 325/21."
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
    "explanation": "Bước 1: Nhóm có tần số lớn nhất là nhóm [20; 30) với nₘ = 14 (nhóm kề trước nₘ₋₁ = 12, nhóm kề sau nₘ₊₁ = 6).\nBước 2: Áp dụng công thức mốt: M₀ = uₘ + [(nₘ - nₘ₋₁) / ((nₘ - nₘ₋₁) + (nₘ - nₘ₊₁))] × (uₘ₊₁ - uₘ).\nBước 3: Thay số: M₀ = 20 + [(14 - 12) / (2 + 8)] × 10 = 20 + (2/10) × 10 = 22."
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
    "explanation": "Bước 1: So sánh cách tính khoảng biến thiên R = max - min và khoảng tứ phân vị ΔQ = Q₃ - Q₁.\nBước 2: R phụ thuộc hoàn toàn vào hai đầu mút ngoài cùng nên rất nhạy cảm nếu mẫu có giá trị ngoại lệ (quá lớn hoặc quá nhỏ). Ngược lại, ΔQ chỉ dựa trên 50% dữ liệu ở giữa.\nBước 3: Do đó ưu điểm nổi bật của ΔQ là không bị ảnh hưởng bởi các giá trị ngoại lệ."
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
    "explanation": "Bước 1: Nhớ lại định nghĩa phương sai s² (trung bình bình phương độ lệch so với số trung bình) và độ lệch chuẩn s.\nBước 2: Độ lệch chuẩn s được định nghĩa là căn bậc hai số học của phương sai s².\nBước 3: Vậy s = √(s²)."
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
    "explanation": "Bước 1: Tìm giá trị đại diện của từng nhóm: c₁ = (0 + 10)/2 = 5 (tần số n₁ = 4) và c₂ = (10 + 20)/2 = 15 (tần số n₂ = 6).\nBước 2: Cỡ mẫu n = 4 + 6 = 10. Áp dụng công thức số trung bình: x̄ = (n₁c₁ + n₂c₂) / n.\nBước 3: Thay số: x̄ = (4 × 5 + 6 × 15) / 10 = (20 + 90) / 10 = 110 / 10 = 11."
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
    "explanation": "Bước 1: Áp dụng công thức phương sai: s² = [n₁(c₁ - x̄)² + n₂(c₂ - x̄)²] / n.\nBước 2: Thay c₁ = 5, c₂ = 15, x̄ = 11, n₁ = 4, n₂ = 6, n = 10: s² = [4(5 - 11)² + 6(15 - 11)²] / 10 = [4·36 + 6·16] / 10.\nBước 3: Tính được s² = (144 + 96) / 10 = 240 / 10 = 24."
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
    "explanation": "Bước 1: Áp dụng mối liên hệ giữa độ lệch chuẩn s và phương sai s²: s = √(s²).\nBước 2: Thay s² = 12.25: s = √12.25.\nBước 3: Vì 3.5² = 12.25 nên độ lệch chuẩn s = 3.5."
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
    "explanation": "Bước 1: Xác định giá trị đại diện của các nhóm: c₁ = 3 (n₁ = 2), c₂ = 5 (n₂ = 6), c₃ = 7 (n₃ = 2). Tổng cỡ mẫu n = 2 + 6 + 2 = 10.\nBước 2: Tính số trung bình x̄ = (2×3 + 6×5 + 2×7) / 10.\nBước 3: x̄ = (6 + 30 + 14) / 10 = 50 / 10 = 5."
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
    "explanation": "Bước 1: Với x̄ = 5, tính các độ lệch (cᵢ - x̄)²: (3 - 5)² = 4, (5 - 5)² = 0, (7 - 5)² = 4.\nBước 2: Áp dụng công thức phương sai: s² = (2×4 + 6×0 + 2×4) / 10.\nBước 3: Tính được s² = (8 + 0 + 8) / 10 = 16 / 10 = 1.6."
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
    "explanation": "Bước 1: Độ lệch chuẩn s là số đo mức độ phân tán của dữ liệu quanh giá trị trung bình.\nBước 2: Hai lớp có cùng điểm trung bình (7.5), nhưng độ lệch chuẩn của 12A (1.1) nhỏ hơn của 12B (1.8).\nBước 3: Điều đó cho thấy điểm thi của lớp 12A ít phân tán (tức đồng đều) hơn lớp 12B."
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
    "explanation": "Bước 1: Áp dụng công thức rút gọn tính phương sai: s² = [∑(nᵢ·cᵢ²) / n] - x̄².\nBước 2: Thay ∑(nᵢ·cᵢ²)/n = 30 và x̄ = 5 vào công thức: s² = 30 - 5².\nBước 3: Tính được s² = 30 - 25 = 5."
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
    "explanation": "Bước 1: Khi cộng thêm 10 đơn vị vào tất cả đầu mút nhóm, mỗi giá trị đại diện cᵢ tăng thêm 10 và số trung bình x̄ cũng tăng thêm 10.\nBước 2: Do đó hiệu (cᵢ + 10) - (x̄ + 10) = cᵢ - x̄ hoàn toàn không thay đổi.\nBước 3: Vì vậy phương sai s² không thay đổi."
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
    "explanation": "Bước 1: Khi nhân tất cả đầu mút với k = 2, các giá trị đại diện mới là 2cᵢ và số trung bình mới là 2x̄.\nBước 2: Phương sai mới s'² = ∑nᵢ(2cᵢ - 2x̄)² / n = 4 · [∑nᵢ(cᵢ - x̄)² / n] = 4s².\nBước 3: Lấy căn bậc hai ta được độ lệch chuẩn mới s' = √(4s²) = 2s, tức tăng gấp 2 lần."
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
    "explanation": "Bước 1: Áp dụng công thức nguyên hàm từng hạng tử: ∫4x³ dx = x⁴ và ∫cos(x)dx = sin(x).\nBước 2: Kết hợp lại với dấu trừ ở giữa: ∫(4x³ - cos x)dx = x⁴ - sin(x) + C.\nBước 3: Vậy họ nguyên hàm là x⁴ - sin(x) + C."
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
    "explanation": "Bước 1: Tìm nguyên hàm của 3x² + 1 là F(x) = x³ + x.\nBước 2: Áp dụng công thức Newton-Leibniz: ∫[0→2] (3x² + 1)dx = [x³ + x] từ 0 đến 2.\nBước 3: Thay cận: (2³ + 2) - (0³ + 0) = 8 + 2 = 10."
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
    "explanation": "Bước 1: Trên đoạn [-1; 1], ta có x² - 1 ≤ 0 nên |x² - 1| = 1 - x².\nBước 2: Diện tích hình phẳng là S = ∫[-1→1] (1 - x²)dx = 2 ∫[0→1] (1 - x²)dx.\nBước 3: Tính được S = 2[x - x³/3] từ 0 đến 1 = 2(1 - 1/3) = 4/3."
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
    "explanation": "Bước 1: Áp dụng công thức thể tích khối tròn xoay quanh trục Ox: V = π ∫[0→1] (2x)² dx = π ∫[0→1] 4x² dx.\nBước 2: Tính nguyên hàm: V = π [4x³/3] từ 0 đến 1.\nBước 3: Thay cận ta được V = 4π/3."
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
    "explanation": "Bước 1: Áp dụng công thức nhân xác suất: P(AB) = P(A) · P(B|A).\nBước 2: Thay P(A) = 0.3 và P(B|A) = 0.6 vào công thức: P(AB) = 0.3 × 0.6.\nBước 3: Tính được P(AB) = 0.18."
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
    "explanation": "Bước 1: Tìm nguyên hàm của e^(2x) là (1/2)e^(2x).\nBước 2: I = [1/2 · e^(2x)] từ 0 đến ln(2) = 1/2 · (e^(2 ln 2) - e⁰).\nBước 3: Vì e^(2 ln 2) = e^(ln 4) = 4 và e⁰ = 1 nên I = 1/2 · (4 - 1) = 3/2."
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
    "explanation": "Bước 1: Giá trị đại diện các nhóm là 15, 25, 35; tổng cỡ mẫu n = 5 + 10 + 5 = 20. Số trung bình x̄ = (5·15 + 10·25 + 5·35)/20 = 25.\nBước 2: Tính phương sai s² = [5(15 - 25)² + 10(25 - 25)² + 5(35 - 25)²] / 20 = (5·100 + 0 + 5·100) / 20 = 1000 / 20 = 50.\nBước 3: Suy ra độ lệch chuẩn s = √50 = 5√2."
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
    "explanation": "Bước 1: Tính xác suất toàn phần P(A) = P(B)·P(A|B) + P(B')·P(A|B'), với P(B') = 1 - 0.5 = 0.5.\nBước 2: P(A) = 0.5 × 0.4 + 0.5 × 0.6 = 0.2 + 0.3 = 0.5.\nBước 3: Áp dụng công thức Bayes: P(B|A) = [P(B)·P(A|B)] / P(A) = (0.5 × 0.4) / 0.5 = 0.4."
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
    "explanation": "Bước 1: Sử dụng hằng đẳng thức lượng giác 1 + tan²(x) = 1 / cos²(x).\nBước 2: Nguyên hàm của 1/cos²(x) là tan(x), nên I = [tan(x)] từ 0 đến π/4.\nBước 3: Thay cận: a = tan(π/4) - tan(0) = 1 - 0 = 1."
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
    "explanation": "Bước 1: Áp dụng công thức Newton-Leibniz: ∫[0→2] f(x)dx = F(2) - F(0).\nBước 2: Thay ∫[0→2] f(x)dx = 5 và F(0) = 1 vào hệ thức: F(2) - 1 = 5.\nBước 3: Suy ra F(2) = 5 + 1 = 6."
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
    "explanation": "Bước 1: Tập xác định D = ℝ. Tính đạo hàm y' của hàm số y = x³ - 3x² - 9x + 5 và giải bất phương trình y' < 0.\nBước 2: y' = 3x² - 6x - 9 = 3(x² - 2x - 3) = 3(x + 1)(x - 3). Giải y' < 0 ⇔ (x + 1)(x - 3) < 0 ⇔ -1 < x < 3.\nBước 3: Vậy hàm số nghịch biến trên khoảng (-1; 3)."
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
    "explanation": "Bước 1: Xét hàm số trùng phương y = ax⁴ + bx² + c với a = -1, b = 4.\nBước 2: Vì a·b = (-1)·4 = -4 < 0 nên phương trình y' = -4x³ + 8x = -4x(x² - 2) = 0 có 3 nghiệm phân biệt x = 0 và x = ±√2.\nBước 3: Do đó hàm số có 3 điểm cực trị."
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
    "explanation": "Bước 1: Áp dụng công thức tìm tiệm cận ngang của hàm phân thức bậc nhất trên bậc nhất y = (ax + b)/(cx + d): TCN là y = a/c.\nBước 2: Tính giới hạn: lim(x→±∞) (3x - 2)/(x + 2) = 3/1 = 3.\nBước 3: Vậy đường tiệm cận ngang của đồ thị hàm số là y = 3."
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
    "explanation": "Bước 1: Tính đạo hàm y' của hàm số y = x³ - 3x² + 4 và tìm các điểm tới hạn trên đoạn [1; 3].\nBước 2: y' = 3x² - 6x = 0 ⇔ x = 0 (loại vì ∉ [1; 3]) hoặc x = 2 ∈ [1; 3]. Tính các giá trị: y(1) = 1 - 3 + 4 = 2; y(2) = 8 - 12 + 4 = 0; y(3) = 27 - 27 + 4 = 4.\nBước 3: So sánh các giá trị trên, giá trị nhỏ nhất của hàm số trên [1; 3] bằng 0."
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
    "explanation": "Bước 1: Thực hiện phép chia đa thức tử x² + x - 1 cho mẫu x - 2.\nBước 2: Ta có x² + x - 1 = (x - 2)(x + 3) + 5, suy ra y = x + 3 + 5/(x - 2).\nBước 3: Khi x → ±∞ thì 5/(x - 2) → 0, nên phương trình đường tiệm cận xiên của đồ thị là y = x + 3."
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
    "explanation": "Bước 1: Số điểm cực trị của hàm số f(x) bằng số nghiệm bội lẻ của phương trình f'(x) = 0 (những điểm mà f'(x) đổi dấu khi đi qua).\nBước 2: Xét f'(x) = (x - 1)(x + 2)²(x - 3)³ = 0: x = 1 (bội 1 - lẻ), x = -2 (bội 2 - chẵn, không đổi dấu), x = 3 (bội 3 - lẻ).\nBước 3: Vậy f'(x) chỉ đổi dấu qua x = 1 và x = 3, nên hàm số có 2 điểm cực trị."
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
    "explanation": "Bước 1: Số giao điểm của đồ thị với trục hoành bằng số nghiệm thực phân biệt của phương trình y = 0.\nBước 2: Giải x³ - 3x + 2 = 0: nhận thấy x = 1 là nghiệm nên phân tích thành (x - 1)(x² + x - 2) = 0 ⇔ (x - 1)²(x + 2) = 0.\nBước 3: Phương trình có 2 nghiệm phân biệt x = 1 (nghiệm kép) và x = -2, nên đồ thị cắt trục hoành tại 2 điểm phân biệt."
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
    "explanation": "Bước 1: Tính đạo hàm của hàm số y = (x + m)/(x + 2) (với x ≠ -2): y' = (1·2 - m·1)/(x + 2)² = (2 - m)/(x + 2)².\nBước 2: Hàm số đồng biến trên từng khoảng xác định khi và chỉ khi 2 - m > 0 ⇔ m < 2.\nBước 3: Vì m nguyên dương (m ∈ ℤ⁺) nên chỉ có m = 1 thỏa mãn. Vậy có 1 giá trị nguyên dương."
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
    "explanation": "Bước 1: Tính đạo hàm y' của hàm số y = x + 9/x và tìm điểm tới hạn trên đoạn [1; 4].\nBước 2: y' = 1 - 9/x² = 0 ⇔ x = 3 ∈ [1; 4] (loại x = -3). Tính giá trị tại các điểm: y(1) = 1 + 9 = 10; y(3) = 3 + 3 = 6; y(4) = 4 + 9/4 = 25/4 = 6.25.\nBước 3: Vậy giá trị lớn nhất của hàm số trên [1; 4] là 10."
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
    "explanation": "Bước 1: Hàm số đạt cực đại tại x = 3 khi và chỉ khi y'(3) = 0 và y''(3) < 0.\nBước 2: Tính y' = x² - 2mx + m² - 4 ⇒ y'(3) = 9 - 6m + m² - 4 = m² - 6m + 5 = 0 ⇔ m = 1 hoặc m = 5.\nBước 3: Tính y'' = 2x - 2m ⇒ y''(3) = 6 - 2m. Với m = 1: y''(3) = 4 > 0 (cực tiểu, loại); với m = 5: y''(3) = -4 < 0 (cực đại, nhận). Vậy m = 5."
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
    "explanation": "Bước 1: Tính tọa độ vectơ AB = (x_B - x_A; y_B - y_A; z_B - z_A).\nBước 2: Thay A(1; -2; 3) và B(3; 0; -1): AB = (3 - 1; 0 - (-2); -1 - 3) = (2; 2; -4).\nBước 3: Độ dài đoạn thẳng AB = |AB| = √(2² + 2² + (-4)²) = √(4 + 4 + 16) = √24 = 2√6."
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
    "explanation": "Bước 1: Mặt phẳng song song với mặt phẳng tọa độ (Oxz): y = 0 nên có phương trình dạng y + D = 0 (D ≠ 0).\nBước 2: Vì mặt phẳng đi qua M(2; -1; 3) nên thay y = -1 vào phương trình: -1 + D = 0 ⇔ D = 1.\nBước 3: Vậy phương trình mặt phẳng cần tìm là y + 1 = 0."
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
    "explanation": "Bước 1: Áp dụng công thức phương trình mặt cầu tâm I(a; b; c) bán kính R: (x - a)² + (y - b)² + (z - c)² = R².\nBước 2: Thay I(-1; 2; 1) và R = 3: (x - (-1))² + (y - 2)² + (z - 1)² = 3².\nBước 3: Rút gọn ta được (x + 1)² + (y - 2)² + (z - 1)² = 9. Tránh nhầm vế phải bằng R = 3."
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
    "explanation": "Bước 1: Đường thẳng Δ vuông góc với mặt phẳng (P) sẽ nhận vectơ pháp tuyến của (P) làm vectơ chỉ phương.\nBước 2: Mặt phẳng (P): 2x - y + 3z - 1 = 0 có vectơ pháp tuyến n = (2; -1; 3).\nBước 3: Vậy một vectơ chỉ phương của Δ là u = (2; -1; 3)."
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
    "explanation": "Bước 1: Áp dụng công thức khoảng cách từ M(x₀; y₀; z₀) đến (P): Ax + By + Cz + D = 0.\nBước 2: Thay M(2; -1; 2) và (P): 2x - y + 2z - 3 = 0: tử số = |2·2 - (-1) + 2·2 - 3| = |4 + 1 + 4 - 3| = 6; mẫu số = √(2² + (-1)² + 2²) = 3.\nBước 3: Vậy d(M, (P)) = 6 / 3 = 2."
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
    "explanation": "Bước 1: Xác định VTCP của đường thẳng d là u_d = (2; -1; 2) và VTPT của (P) là n_P = (2; 1; -1).\nBước 2: Tính tích vô hướng u_d · n_P = 2·2 + (-1)·1 + 2·(-1) = 4 - 1 - 2 = 1 ≠ 0.\nBước 3: Vì u_d · n_P ≠ 0 nên d và (P) cắt nhau (và vì u_d, n_P không cùng phương nên không vuông góc)."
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
    "explanation": "Bước 1: Áp dụng công thức sin góc φ giữa đường thẳng d (VTCP u) và mặt phẳng (P) (VTPT n_P): sin φ = |u · n_P| / (|u| · |n_P|).\nBước 2: Với u = (1; 0; 1) và n_P = (1; 1; 1), ta có |u · n_P| = |1·1 + 0·1 + 1·1| = 2; |u| = √2; |n_P| = √3.\nBước 3: Suy ra sin φ = 2 / (√2 · √3) = 2 / √6 = √6 / 3."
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
    "explanation": "Bước 1: Tham số hóa tọa độ hình chiếu H ∈ d: x/1 = y/1 = z/1 = t ⇒ H(t; t; t).\nBước 2: Đường thẳng d có VTCP u_d = (1; 1; 1) và vectơ AH = (t - 1; t - 2; t - 3). Vì AH ⊥ d nên AH · u_d = 0.\nBước 3: Giải (t - 1) + (t - 2) + (t - 3) = 0 ⇔ 3t - 6 = 0 ⇔ t = 2. Thay lại được H(2; 2; 2)."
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
    "explanation": "Bước 1: Tìm tâm I và bán kính R của mặt cầu (S): x² + y² + z² - 4x + 2y - 2z - 3 = 0.\nBước 2: Ta có a = 2, b = -1, c = 1, d = -3 ⇒ tâm I(2; -1; 1) và R = √(2² + (-1)² + 1² - (-3)) = √9 = 3. Khoảng cách từ I đến (Oxy): z = 0 là d = |1| = 1.\nBước 3: Bán kính đường tròn giao tuyến là r = √(R² - d²) = √(3² - 1²) = √8 = 2√2."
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
    "explanation": "Bước 1: Áp dụng công thức thể tích tứ diện ABCD: V = 1/6 |[AB, AC] · AD|.\nBước 2: Tính AB = (-1; 1; 0), AC = (-1; 0; 1), AD = (0; 1; 1). Suy ra [AB, AC] = (1·1 - 0·0; 0·(-1) - (-1)·1; (-1)·0 - 1·(-1)) = (1; 1; 1).\nBước 3: Tính |[AB, AC] · AD| = |1·0 + 1·1 + 1·1| = 2. Vậy V = 2/6 = 1/3."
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
    "explanation": "Bước 1: Tìm nguyên hàm của hàm đa thức 3x² + 2x + 1 là F(x) = x³ + x² + x.\nBước 2: Áp dụng công thức Newton-Leibniz: I = [x³ + x² + x] từ 0 đến 1.\nBước 3: Thay cận: I = (1³ + 1² + 1) - 0 = 3."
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
    "explanation": "Bước 1: Áp dụng công thức nhân xác suất: P(AB) = P(B) · P(A|B).\nBước 2: Thay P(B) = 0.4 và P(A|B) = 0.6 vào công thức: P(AB) = 0.4 × 0.6.\nBước 3: Tính được P(AB) = 0.24."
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
    "explanation": "Bước 1: Tìm hoành độ giao điểm của y = x² - 4x + 3 với trục hoành: x² - 4x + 3 = 0 ⇔ x = 1 hoặc x = 3.\nBước 2: Trên [1; 3], x² - 4x + 3 ≤ 0 nên S = ∫[1→3] |x² - 4x + 3|dx = ∫[1→3] (-x² + 4x - 3)dx.\nBước 3: Tính tích phân: S = [-x³/3 + 2x² - 3x] từ 1 đến 3 = (-9 + 18 - 9) - (-1/3 + 2 - 3) = 0 - (-4/3) = 4/3."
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
    "explanation": "Bước 1: Gọi A₁, A₂ là biến cố sản phẩm thuộc loại I, loại II (P(A₁) = 0.7, P(A₂) = 0.3); B là biến cố sản phẩm bị lỗi.\nBước 2: Theo đề bài P(B|A₁) = 0.01 và P(B|A₂) = 0.04. Áp dụng công thức xác suất toàn phần: P(B) = P(A₁)·P(B|A₁) + P(A₂)·P(B|A₂).\nBước 3: Thay số: P(B) = 0.7 × 0.01 + 0.3 × 0.04 = 0.007 + 0.012 = 0.019."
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
    "explanation": "Bước 1: Áp dụng công thức Bayes để tính P(A₂|B) = [P(A₂)·P(B|A₂)] / P(B).\nBước 2: Từ câu trước, P(A₂)·P(B|A₂) = 0.3 × 0.04 = 0.012 và P(B) = 0.019.\nBước 3: Suy ra P(A₂|B) = 0.012 / 0.019 = 12/19."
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
    "explanation": "Bước 1: Áp dụng công thức thể tích khối tròn xoay quanh trục Ox: V = π ∫[0→3] (√(x + 1))² dx = π ∫[0→3] (x + 1)dx.\nBước 2: Tìm nguyên hàm: V = π [x²/2 + x] từ 0 đến 3.\nBước 3: Thay cận: V = π (3²/2 + 3 - 0) = π (9/2 + 3) = 15π/2."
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
    "explanation": "Bước 1: Áp dụng tích phân từng phần với u = x + 1, dv = e^x dx.\nBước 2: Suy ra du = dx, v = e^x. Ta có I = [(x + 1)e^x] từ 0 đến 1 - ∫[0→1] e^x dx = (2e¹ - 1·e⁰) - [e^x] từ 0 đến 1.\nBước 3: Rút gọn: I = (2e - 1) - (e - 1) = e."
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
    "explanation": "Bước 1: Đặt t = 2x ⇒ dt = 2dx ⇒ dx = (1/2)dt.\nBước 2: Đổi cận: x = 0 ⇒ t = 0; x = 2 ⇒ t = 4.\nBước 3: Khi đó ∫[0→2] f(2x)dx = (1/2) ∫[0→4] f(t)dt = (1/2) · 12 = 6."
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
    "explanation": "Bước 1: Gọi A là biến cố 'tung xúc xắc ra mặt 6 chấm' ⇒ P(A) = 1/6 và P(A') = 5/6.\nBước 2: Nếu A xảy ra (rút từ hộp 1) thì P(Đỏ|A) = 4/10; nếu A' xảy ra (rút từ hộp 2) thì P(Đỏ|A') = 5/10.\nBước 3: Theo công thức xác suất toàn phần: P(Đỏ) = (1/6)×(4/10) + (5/6)×(5/10) = 4/60 + 25/60 = 29/60."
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
    "explanation": "Bước 1: Đặt u = sin(x) ⇒ du = cos(x)dx.\nBước 2: Đổi cận: x = 0 ⇒ u = sin(0) = 0; x = π/2 ⇒ u = sin(π/2) = 1.\nBước 3: Tích phân trở thành I = ∫[0→1] e^u du = [e^u] từ 0 đến 1 = e¹ - e⁰ = e - 1."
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
    "explanation": "Bước 1: Tính đạo hàm y' của hàm số y = x⁴ - 2x² + 1 và giải bất phương trình y' > 0.\nBước 2: y' = 4x³ - 4x = 4x(x - 1)(x + 1). Xét dấu y': y' > 0 ⇔ -1 < x < 0 hoặc x > 1.\nBước 3: Đối chiếu các đáp án, (1; +∞) là khoảng đồng biến của hàm số."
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
    "explanation": "Bước 1: Áp dụng công thức nguyên hàm cơ bản ∫(1/x)dx = ln|x| + C và ∫2x dx = x² + C.\nBước 2: Trên khoảng (0; +∞), x > 0 nên ln|x| = ln(x).\nBước 3: Vậy họ nguyên hàm là ln(x) + x² + C."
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
    "explanation": "Bước 1: Tính tọa độ vectơ tổng u + v = (x₁ + x₂; y₁ + y₂; z₁ + z₂).\nBước 2: Với u = (1; -2; 2) và v = (2; 1; 0), ta có u + v = (1 + 2; -2 + 1; 2 + 0) = (3; -1; 2).\nBước 3: Độ dài |u + v| = √(3² + (-1)² + 2²) = √(9 + 1 + 4) = √14."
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
    "explanation": "Bước 1: Tìm nghiệm của mẫu thức và kiểm tra giá trị tử thức tại nghiệm đó.\nBước 2: Mẫu 2x + 6 = 0 ⇔ x = -3. Tại x = -3, tử thức x - 2 = -3 - 2 = -5 ≠ 0.\nBước 3: Vậy đường tiệm cận đứng của đồ thị hàm số là x = -3."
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
    "explanation": "Bước 1: Tính tổng cỡ mẫu n = 3 + 7 + 6 + 4 = 20, suy ra vị trí trung vị là n/2 = 10.\nBước 2: Tính tần số tích lũy: nhóm [0; 5) có cf₁ = 3 (< 10); nhóm [5; 10) có cf₂ = 3 + 7 = 10 (≥ 10).\nBước 3: Vì cf₁ < 10 ≤ cf₂ nên nhóm chứa trung vị là [5; 10)."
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
    "explanation": "Bước 1: Áp dụng công thức phương trình mặt phẳng đi qua A(x₀; y₀; z₀) và có VTPT n = (A; B; C).\nBước 2: Thay A(1; 1; 1) và n = (1; -2; 3): 1(x - 1) - 2(y - 1) + 3(z - 1) = 0.\nBước 3: Khai triển và rút gọn: x - 1 - 2y + 2 + 3z - 3 = 0 ⇔ x - 2y + 3z - 2 = 0."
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
    "explanation": "Bước 1: Tìm nguyên hàm của 2x - 1/x² là x² + 1/x (vì ∫(-1/x²)dx = 1/x).\nBước 2: Áp dụng công thức Newton-Leibniz: I = [x² + 1/x] từ 1 đến 2.\nBước 3: Thay cận: (2² + 1/2) - (1² + 1/1) = 9/2 - 2 = 5/2."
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
    "explanation": "Bước 1: Kiểm tra điều kiện độc lập của hai biến cố A và B: P(AB) = P(A) · P(B).\nBước 2: Tính tích P(A) · P(B) = 0.6 × 0.5 = 0.3, đúng bằng P(AB) = 0.3 đã cho.\nBước 3: Vậy A và B là hai biến cố độc lập."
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
    "explanation": "Bước 1: Tìm tập xác định: 8 - x² ≥ 0 ⇔ -2√2 ≤ x ≤ 2√2. Áp dụng BĐT Bunhiacopxki cho y = 1·x + 1·√(8 - x²).\nBước 2: Với x ≥ 0 (để y lớn nhất), y² ≤ (1² + 1²)(x² + 8 - x²) = 2 · 8 = 16 ⇒ y ≤ 4.\nBước 3: Dấu bằng xảy ra khi x = √(8 - x²) ⇔ x = 2 ∈ [-2√2; 2√2]. Vậy GTLN là 4."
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
    "explanation": "Bước 1: Mặt cầu tâm I(1; -2; 3) tiếp xúc với trục Ox có bán kính R bằng khoảng cách từ tâm I đến trục Ox.\nBước 2: Hình chiếu vuông góc của I(1; -2; 3) lên trục Ox là H(1; 0; 0).\nBước 3: Tính R = IH = √((1 - 1)² + (0 - (-2))² + (0 - 3)²) = √(0 + 4 + 9) = √13."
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
    "explanation": "Bước 1: Tính đạo hàm y' và giải phương trình y' = 0 để tìm các điểm tới hạn của y = -x³ + 3x + 1.\nBước 2: y' = -3x² + 3 = 0 ⇔ x = -1 hoặc x = 1. Tính y'' = -6x: tại x = 1, y''(1) = -6 < 0 (y' đổi dấu từ + sang - qua x = 1).\nBước 3: Vậy x = 1 là điểm cực đại của hàm số."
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
    "explanation": "Bước 1: Hai vectơ vuông góc với nhau khi và chỉ khi tích vô hướng của chúng bằng 0.\nBước 2: Kiểm tra đáp án b = (2; 2; 2) với a = (1; 2; -3): a · b = 1·2 + 2·2 + (-3)·2 = 2 + 4 - 6 = 0.\nBước 3: Vậy vectơ b = (2; 2; 2) vuông góc với vectơ a."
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
    "explanation": "Bước 1: Áp dụng tính chất tuyến tính của tích phân: ∫[0→2] [3f(x) - 2]dx = 3∫[0→2] f(x)dx - ∫[0→2] 2 dx.\nBước 2: Thay ∫[0→2] f(x)dx = 4 và tính ∫[0→2] 2 dx = [2x] từ 0 đến 2 = 4.\nBước 3: Kết quả là 3·4 - 4 = 12 - 4 = 8."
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
    "explanation": "Bước 1: Khoảng biến thiên R của mẫu số liệu ghép nhóm bằng hiệu giữa đầu mút phải của nhóm cuối cùng và đầu mút trái của nhóm đầu tiên (cả hai đều có tần số dương).\nBước 2: Nhóm đầu tiên là [15; 25) (đầu mút trái 15) và nhóm cuối cùng là [45; 55) (đầu mút phải 55).\nBước 3: Vậy R = 55 - 15 = 40."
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
    "explanation": "Bước 1: Áp dụng công thức nguyên hàm hàm mũ hợp bậc nhất: ∫e^(ax + b)dx = (1/a)e^(ax + b) + C.\nBước 2: Với a = 2, b = -1, ta có ∫e^(2x - 1)dx = (1/2)e^(2x - 1) + C.\nBước 3: Vậy họ nguyên hàm là 1/2 e^(2x - 1) + C."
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
    "explanation": "Bước 1: Tìm hoành độ giao điểm của hai đường y = x² và y = 1: x² = 1 ⇔ x = -1 hoặc x = 1.\nBước 2: Trên [-1; 1], ta có 1 ≥ x² nên diện tích S = ∫[-1→1] (1 - x²)dx = 2 ∫[0→1] (1 - x²)dx.\nBước 3: Tính tích phân: S = 2[x - x³/3] từ 0 đến 1 = 2(1 - 1/3) = 4/3."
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
    "explanation": "Bước 1: Xác định vectơ pháp tuyến của hai mặt phẳng: n_P = (1; 1; 0) và n_Q = (1; -1; 0).\nBước 2: Tính tích vô hướng n_P · n_Q = 1·1 + 1·(-1) + 0·0 = 1 - 1 = 0.\nBước 3: Vì n_P · n_Q = 0 nên hai mặt phẳng vuông góc với nhau, góc giữa chúng bằng 90°."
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
    "explanation": "Bước 1: Xác định số bi còn lại trong hộp sau khi rút viên thứ nhất màu đỏ (không hoàn lại).\nBước 2: Ban đầu có 3 bi đỏ, 7 bi xanh. Sau khi rút 1 bi đỏ, trong hộp còn 2 bi đỏ và 7 bi xanh (tổng cộng 9 viên).\nBước 3: Xác suất rút được viên thứ hai màu xanh là P(Xanh₂ | Đỏ₁) = 7/9."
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
    "explanation": "Bước 1: Thực hiện phép chia đa thức tử 2x² - 3x + 2 cho mẫu x - 1.\nBước 2: Ta có 2x² - 3x + 2 = (x - 1)(2x - 1) + 1, suy ra y = 2x - 1 + 1/(x - 1).\nBước 3: Khi x → ±∞ thì 1/(x - 1) → 0, nên đường tiệm cận xiên là y = 2x - 1."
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
    "explanation": "Bước 1: Đặt u = x² + 1 ⇒ du = 2x dx ⇒ x dx = (1/2)du.\nBước 2: Đổi cận: x = 0 ⇒ u = 1; x = 1 ⇒ u = 2.\nBước 3: Tích phân trở thành I = (1/2) ∫[1→2] u² du = (1/2)[u³/3] từ 1 đến 2 = (1/6)(2³ - 1³) = (8 - 1)/6 = 7/6."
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
    "explanation": "Bước 1: Tập xác định D = ℝ \\ {2}. Tính đạo hàm y' của hàm số y = (x + 1)/(x - 2).\nBước 2: y' = [1·(-2) - 1·1]/(x - 2)² = -3/(x - 2)² < 0 với mọi x ≠ 2.\nBước 3: Vậy hàm số nghịch biến trên từng khoảng (-∞; 2) và (2; +∞). Lưu ý không viết dưới dạng hợp hay ℝ \\ {2}."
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
    "explanation": "Bước 1: Áp dụng công thức tọa độ trọng tâm G của tam giác ABC: G = ((x_A + x_B + x_C)/3; (y_A + y_B + y_C)/3; (z_A + z_B + z_C)/3).\nBước 2: Thay A(2; 1; 0), B(0; 3; 4), C(1; -1; 2): x_G = (2 + 0 + 1)/3 = 1; y_G = (1 + 3 - 1)/3 = 1; z_G = (0 + 4 + 2)/3 = 2.\nBước 3: Vậy tọa độ trọng tâm G là (1; 1; 2)."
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
    "explanation": "Bước 1: Tìm nguyên hàm của sin(x) là -cos(x).\nBước 2: Áp dụng công thức Newton-Leibniz: I = [-cos(x)] từ 0 đến π = -cos(π) - (-cos(0)).\nBước 3: Thay cos(π) = -1 và cos(0) = 1: I = -(-1) + 1 = 2."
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
    "explanation": "Bước 1: Tính đạo hàm y' của y = -x⁴ + 2x² + 3 và tìm các điểm tới hạn trên đoạn [0; 2].\nBước 2: y' = -4x³ + 4x = 0 ⇔ x = 0 ∈ [0; 2], x = 1 ∈ [0; 2], hoặc x = -1 ∉ [0; 2]. Tính giá trị: y(0) = 3; y(1) = -1 + 2 + 3 = 4; y(2) = -16 + 8 + 3 = -5.\nBước 3: Vậy giá trị lớn nhất của hàm số trên [0; 2] là 4."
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
    "explanation": "Bước 1: Xác định tọa độ tâm I của mặt cầu (S): (x - 2)² + (y + 1)² + (z - 1)² = 9 là I(2; -1; 1).\nBước 2: Áp dụng công thức khoảng cách từ I(2; -1; 1) đến (P): 2x - 2y + z + 5 = 0: d = |2·2 - 2(-1) + 1 + 5| / √(2² + (-2)² + 1²).\nBước 3: Tính được d = |4 + 2 + 1 + 5| / 3 = 12 / 3 = 4."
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
    "explanation": "Bước 1: Áp dụng công thức thể tích khối tròn xoay quanh trục Ox: V = π ∫[0→1] (x²)² dx = π ∫[0→1] x⁴ dx.\nBước 2: Tìm nguyên hàm: V = π [x⁵/5] từ 0 đến 1.\nBước 3: Thay cận: V = π (1⁵/5 - 0) = π/5."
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
    "explanation": "Bước 1: Tính xác suất biến cố đối B': P(B') = 1 - P(B) = 1 - 0.25 = 0.75.\nBước 2: Áp dụng công thức xác suất toàn phần: P(A) = P(B)·P(A|B) + P(B')·P(A|B').\nBước 3: Thay số: P(A) = 0.25 × 0.8 + 0.75 × 0.4 = 0.20 + 0.30 = 0.5."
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
    "explanation": "Bước 1: Quãng đường chất điểm đi được từ t = 1 s đến t = 3 s là tích phân của vận tốc: S = ∫[1→3] v(t)dt = ∫[1→3] (3t² + 2t)dt.\nBước 2: Tìm nguyên hàm: S = [t³ + t²] từ 1 đến 3.\nBước 3: Thay cận: S = (3³ + 3²) - (1³ + 1²) = (27 + 9) - (1 + 1) = 36 - 2 = 34 m."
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
    "explanation": "Bước 1: Giá trị đại diện các nhóm là 1, 3, 5; tổng cỡ mẫu n = 1 + 2 + 1 = 4. Số trung bình x̄ = (1·1 + 2·3 + 1·5)/4 = 12/4 = 3.\nBước 2: Áp dụng công thức phương sai: s² = [1(1 - 3)² + 2(3 - 3)² + 1(5 - 3)²] / 4.\nBước 3: Tính được s² = (4 + 0 + 4) / 4 = 8 / 4 = 2."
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
    "explanation": "Bước 1: Khảo sát hàm số f(x) = x⁴ - 2x² + 2 để tìm giá trị cực đại và cực tiểu.\nBước 2: f'(x) = 4x³ - 4x = 0 ⇔ x = 0 hoặc x = ±1. Ta có f(0) = 2 (giá trị cực đại) và f(±1) = 1 - 2 + 2 = 1 (giá trị cực tiểu).\nBước 3: Đường thẳng y = m cắt đồ thị hàm trùng phương (a > 0) tại đúng 4 điểm phân biệt khi và chỉ khi y_CT < m < y_CĐ ⇔ 1 < m < 2."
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
    "explanation": "Bước 1: Đồ thị hàm phân thức y = (ax + b)/(cx + d) đi lên từ trái sang phải trên từng khoảng xác định nghĩa là hàm số đồng biến trên từng khoảng xác định.\nBước 2: Tính đạo hàm y' = (ad - bc) / (cx + d)².\nBước 3: Vì (cx + d)² > 0 với mọi x ≠ -d/c nên y' > 0 ⇔ ad - bc > 0."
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
    "explanation": "Bước 1: Tứ diện OABC có OA, OB, OC đôi một vuông góc tại O nên OA là đường cao hạ từ A xuống mặt đáy (OBC).\nBước 2: Tam giác OBC vuông tại O có diện tích S_OBC = (1/2)·OB·OC = (1/2)bc.\nBước 3: Áp dụng công thức thể tích khối chóp: V = (1/3)·OA·S_OBC = (1/3)·a·(1/2 bc) = abc / 6."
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
    "explanation": "Bước 1: Diện tích hình phẳng giới hạn bởi parabol y = ax² + bx + c (có hai nghiệm phân biệt x₁ < x₂) và trục hoành là S = ∫[x₁→x₂] |a(x - x₁)(x - x₂)|dx.\nBước 2: Thực hiện phép tính tích phân thu gọn: ∫[x₁→x₂] (x - x₁)(x₂ - x)dx = (x₂ - x₁)³ / 6.\nBước 3: Nhân thêm |a| ta được công thức giải nhanh: S = |a|·(x₂ - x₁)³ / 6."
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
    "explanation": "Bước 1: Phương trình mặt cầu (S): x² + y² + z² - 2ax - 2by - 2cz + d = 0 là tập hợp các điểm M(x; y; z) có tọa độ thỏa mãn đúng phương trình đó.\nBước 2: Thay tọa độ điểm M(x₀; y₀; z₀) vào vế trái: nếu kết quả bằng 0 thì M nằm trên (S); nếu < 0 thì M nằm trong (S); nếu > 0 thì M nằm ngoài (S).\nBước 3: Vậy M thuộc (S) khi và chỉ khi thay tọa độ M vào vế trái được kết quả bằng 0."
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
    "explanation": "Bước 1: Nghiệm x₀ của mẫu thức Q(x) = 0 chỉ là tiệm cận đứng nếu lim(x→x₀+) y = ±∞ hoặc lim(x→x₀-) y = ±∞.\nBước 2: Nếu x₀ cũng đồng thời là nghiệm của tử thức P(x) (khiến nhân tử (x - x₀) bị triệt tiêu và giới hạn hữu hạn), thì x = x₀ không phải là tiệm cận đứng.\nBước 3: Do đó bước bắt buộc sau khi giải Q(x) = 0 là kiểm tra tử thức P(x) hoặc tính giới hạn một bên để loại bỏ nghiệm bị triệt tiêu."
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
    "explanation": "Bước 1: Nhớ lại định nghĩa hàm số lẻ: f(-x) = -f(x) với mọi x ∈ [-a; a].\nBước 2: Tách tích phân ∫[-a→a] f(x)dx = ∫[-a→0] f(x)dx + ∫[0→a] f(x)dx. Đặt t = -x ở tích phân đầu ta được ∫[-a→0] f(x)dx = -∫[0→a] f(t)dt.\nBước 3: Cộng hai phần lại, tổng luôn triệt tiêu bằng 0."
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
    "explanation": "Bước 1: Tách tích phân thành hai phần: I = ∫[-2→2] x⁵·cos(x)dx + ∫[-2→2] 3 dx.\nBước 2: Xét g(x) = x⁵·cos(x): g(-x) = (-x)⁵·cos(-x) = -x⁵·cos(x) = -g(x), nên g(x) là hàm lẻ trên [-2; 2] ⇒ ∫[-2→2] g(x)dx = 0.\nBước 3: Tính phần còn lại: ∫[-2→2] 3 dx = 3 × (2 - (-2)) = 12. Vậy I = 0 + 12 = 12."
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
    "explanation": "Bước 1: Với ab < 0, hàm trùng phương y = ax⁴ + bx² + c luôn có 3 điểm cực trị.\nBước 2: Vì hệ số a > 0 nên lim(x→±∞) y = +∞, đồ thị có dạng chữ W (hai nhánh ngoài cùng đi lên).\nBước 3: Do đó đồ thị có 2 điểm cực tiểu (ở hai đáy chữ W) và 1 điểm cực đại (ở đỉnh giữa tại x = 0)."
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
    "explanation": "Bước 1: Mặt phẳng (P) song song với (Q): Ax + By + Cz + D = 0 nên (P) nhận cùng vectơ pháp tuyến n = (A; B; C).\nBước 2: Áp dụng công thức phương trình mặt phẳng đi qua M(x₀; y₀; z₀) và có VTPT n = (A; B; C).\nBước 3: Ta thu được phương trình A(x - x₀) + B(y - y₀) + C(z - z₀) = 0."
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
    "explanation": "Bước 1: Theo định nghĩa nguyên hàm, F(x) là một nguyên hàm của f(x) khi và chỉ khi F'(x) = f(x) với mọi x thuộc miền xác định.\nBước 2: Trên máy tính Casio, phím d/dx cho phép tính gần đúng đạo hàm F'(x₀) tại một điểm x₀ bất kỳ.\nBước 3: Lấy d/dx[F(x)]|_{x=x₀} trừ đi f(x₀), nếu kết quả xấp xỉ 0 thì F(x) là đáp án đúng."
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
    "explanation": "Bước 1: Tìm tiệm cận đứng bằng cách cho mẫu bằng 0: cx + d = 0 ⇔ x = -d/c (tử khác 0 vì ad - bc ≠ 0).\nBước 2: Tìm tiệm cận ngang bằng giới hạn vô cực: lim(x→±∞) (ax + b)/(cx + d) = a/c.\nBước 3: Vậy đồ thị luôn có tiệm cận đứng x = -d/c và tiệm cận ngang y = a/c."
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
    "explanation": "Bước 1: Tâm mặt cầu ngoại tiếp hình lập phương chính là giao điểm các đường chéo (tâm đối xứng của hình lập phương).\nBước 2: Đường kính mặt cầu bằng độ dài đường chéo hình lập phương cạnh a: d = √(a² + a² + a²) = a√3.\nBước 3: Suy ra bán kính mặt cầu ngoại tiếp là R = d / 2 = a√3 / 2."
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
    "explanation": "Bước 1: Đổi cận tích phân của g(x): ∫[1→3] g(x)dx = -∫[3→1] g(x)dx = -2.\nBước 2: Áp dụng tính chất tuyến tính: ∫[1→3] [f(x) + g(x)]dx = ∫[1→3] f(x)dx + ∫[1→3] g(x)dx.\nBước 3: Thay số: 5 + (-2) = 3."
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
    "explanation": "Bước 1: Số phần tử không gian mẫu khi lấy đồng thời 2 quả cầu từ 10 quả (6 trắng, 4 đen) là n(Ω) = C(10, 2) = 45.\nBước 2: Số cách lấy 2 quả cầu cùng màu (2 trắng hoặc 2 đen) là n(A) = C(6, 2) + C(4, 2) = 15 + 6 = 21.\nBước 3: Xác suất cần tìm là P(A) = 21 / 45 = 7/15."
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
    "explanation": "Bước 1: Tính đạo hàm của hàm phân thức y = (2x - 1)/(x + 1) trên đoạn [0; 2].\nBước 2: y' = [2·1 - (-1)·1]/(x + 1)² = 3/(x + 1)² > 0 với mọi x ∈ [0; 2], nên hàm số đồng biến trên [0; 2].\nBước 3: Do hàm đồng biến nên giá trị lớn nhất đạt tại đầu mút phải x = 2: y(2) = (2·2 - 1)/(2 + 1) = 3/3 = 1."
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
    "explanation": "Bước 1: Mặt phẳng (P) vuông góc với đường thẳng AB nên nhận vectơ AB làm vectơ pháp tuyến.\nBước 2: Tính AB = (3 - 1; 2 - 0; 0 - 2) = (2; 2; -2) = 2(1; 1; -1). Chọn VTPT rút gọn n = (1; 1; -1).\nBước 3: Phương trình (P) đi qua M(1; 2; -1): 1(x - 1) + 1(y - 2) - 1(z + 1) = 0 ⇔ x + y - z - 4 = 0."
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
    "explanation": "Bước 1: Tách phân thức (2x + 1)/(x + 1) = [2(x + 1) - 1]/(x + 1) = 2 - 1/(x + 1).\nBước 2: Tính tích phân I = ∫[0→1] [2 - 1/(x + 1)]dx = [2x - ln(x + 1)] từ 0 đến 1 = (2 - ln 2) - (0 - ln 1) = 2 - ln(2).\nBước 3: Đối chiếu với a + b·ln(2), ta được a = 2, b = -1. Vậy tổng a + b = 2 + (-1) = 1."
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
    "explanation": "Bước 1: Hàm bậc ba có hai điểm cực trị khi và chỉ khi phương trình y' = 0 có hai nghiệm phân biệt (Δ' > 0).\nBước 2: Tính y' = 3x² - 6x + m. Điều kiện Δ' = (-3)² - 3m = 9 - 3m > 0 ⇔ m < 3.\nBước 3: Kết hợp m ∈ ℤ và m ∈ [-10; 10], ta có m ∈ {-10; -9; ...; 2}. Số giá trị nguyên là 2 - (-10) + 1 = 13."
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
    "explanation": "Bước 1: Tìm hoành độ giao điểm của hai đường y = x³ - x và y = 3x: x³ - x = 3x ⇔ x³ - 4x = 0 ⇔ x = -2, x = 0, x = 2.\nBước 2: Diện tích S = ∫[-2→2] |x³ - 4x|dx = 2 ∫[0→2] (4x - x³)dx (do hàm |x³ - 4x| chẵn và trên [0; 2] thì 4x - x³ ≥ 0).\nBước 3: Tính tích phân: S = 2[2x² - x⁴/4] từ 0 đến 2 = 2(8 - 4) = 8."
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
    "explanation": "Bước 1: Tính xác suất toàn phần P(B) = P(A)·P(B|A) + P(A')·P(B|A'), với P(A') = 1 - 0.4 = 0.6.\nBước 2: P(B) = 0.4 × 0.5 + 0.6 × 0.25 = 0.20 + 0.15 = 0.35.\nBước 3: Áp dụng công thức Bayes: P(A|B) = [P(A)·P(B|A)] / P(B) = 0.20 / 0.35 = 20/35 = 4/7."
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
