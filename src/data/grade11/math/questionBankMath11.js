// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH TOÁN 11 (CHƯƠNG TRÌNH GDPT 2018)
// 35 TUẦN HỌC - 350 BÀI TẬP ĐẦY ĐỦ, CÔNG THỨC & LỜI GIẢI CHI TIẾT TỪNG BƯỚC

export const STAGES_MATH11 = [
  {
    "id": 1,
    "title": "Chặng 1: Hàm Số Lượng Giác, Cấp Số Cộng & Cấp Số Nhân",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Phương trình lượng giác cơ bản, quy luật dãy số và cấp số",
    "icon": "BookOpen",
    "color": "from-blue-600 to-indigo-700"
  },
  {
    "id": 2,
    "title": "Chặng 2: Giới Hạn, Hàm Số Liên Tục & Hình Học Không Gian",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Giới hạn dãy số/hàm số và quan hệ song song trong không gian",
    "icon": "Compass",
    "color": "from-purple-600 to-pink-600"
  },
  {
    "id": 3,
    "title": "Chặng 3: Hàm Số Mũ, Logarit & Quan Hệ Vuông Góc Không Gian",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Đồ thị mũ - logarit, góc và khoảng cách trong không gian",
    "icon": "Award",
    "color": "from-amber-600 to-orange-600"
  },
  {
    "id": 4,
    "title": "Chặng 4: Đạo Hàm, Xác Suất Cổ Điển & Ôn Tập Tổng Hợp 11",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Quy tắc tính đạo hàm, tiếp tuyến đồ thị và biến cố hợp/giao",
    "icon": "GraduationCap",
    "color": "from-emerald-600 to-teal-700"
  }
];

export const TOPIC_CATEGORIES_MATH11 = [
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
    "name": "Đề Thi Tổng Hợp",
    "color": "bg-amber-100 text-amber-800"
  }
];

export const WEEKS_METADATA_MATH11 = {
  "1": {
    "title": "Góc lượng giác và giá trị lượng giác",
    "stageId": 1,
    "category": "theory",
    "desc": "Đổi đơn vị độ và radian, đường tròn lượng giác và giá trị sin, cos, tan, cot"
  },
  "2": {
    "title": "Công thức lượng giác",
    "stageId": 1,
    "category": "application",
    "desc": "Công thức cộng, công thức nhân đôi, hạ bậc và biến đổi tích thành tổng, tổng thành tích"
  },
  "3": {
    "title": "Hàm số lượng giác",
    "stageId": 1,
    "category": "theory",
    "desc": "Tập xác định, tính chẵn lẻ, tính tuần hoàn và tập giá trị của các hàm số lượng giác"
  },
  "4": {
    "title": "Phương trình lượng giác cơ bản",
    "stageId": 1,
    "category": "application",
    "desc": "Giải phương trình sin x = m, cos x = m, tan x = m, cot x = m và điều kiện có nghiệm"
  },
  "5": {
    "title": "Phương trình lượng giác nâng cao & ứng dụng",
    "stageId": 1,
    "category": "advanced",
    "desc": "Phương trình quy về bậc hai, phương trình tích, hạ bậc và ứng dụng thực tiễn"
  },
  "6": {
    "title": "Dãy số",
    "stageId": 1,
    "category": "theory",
    "desc": "Cách cho dãy số, số hạng tổng quát, tính tăng giảm và tính bị chặn của dãy số"
  },
  "7": {
    "title": "Cấp số cộng",
    "stageId": 1,
    "category": "application",
    "desc": "Công sai, số hạng tổng quát uₙ, tính chất ba số hạng liên tiếp và tổng n số hạng đầu Sₙ"
  },
  "8": {
    "title": "Cấp số nhân",
    "stageId": 1,
    "category": "application",
    "desc": "Công bội q, số hạng tổng quát uₙ, tổng n số hạng đầu Sₙ và bài toán tăng trưởng"
  },
  "9": {
    "title": "Ôn tập Chặng 1: Lượng giác, Dãy số và Cấp số",
    "stageId": 1,
    "category": "exam",
    "desc": "Tổng hợp kiến thức hàm số lượng giác, phương trình lượng giác, cấp số cộng và cấp số nhân"
  },
  "10": {
    "title": "Giới hạn của dãy số",
    "stageId": 2,
    "category": "theory",
    "desc": "Giới hạn hữu hạn, giới hạn vô cực và tổng của cấp số nhân lùi vô hạn"
  },
  "11": {
    "title": "Giới hạn của hàm số",
    "stageId": 2,
    "category": "application",
    "desc": "Giới hạn tại một điểm, giới hạn một bên, khử dạng vô định 0/0 và ∞/∞"
  },
  "12": {
    "title": "Hàm số liên tục",
    "stageId": 2,
    "category": "application",
    "desc": "Hàm số liên tục tại một điểm, trên khoảng/đoạn và định lí giá trị trung gian"
  },
  "13": {
    "title": "Điểm, đường thẳng và mặt phẳng trong không gian",
    "stageId": 2,
    "category": "theory",
    "desc": "Các tính chất thừa nhận, cách xác định mặt phẳng, giao tuyến hai mặt phẳng và thiết diện"
  },
  "14": {
    "title": "Hai đường thẳng chéo nhau và hai đường thẳng song song",
    "stageId": 2,
    "category": "application",
    "desc": "Vị trí tương đối của hai đường thẳng trong không gian và định lí ba đường giao tuyến"
  },
  "15": {
    "title": "Đường thẳng và mặt phẳng song song",
    "stageId": 2,
    "category": "application",
    "desc": "Điều kiện đường thẳng song song mặt phẳng, tính chất giao tuyến và bài toán thiết diện"
  },
  "16": {
    "title": "Hai mặt phẳng song song & Định lí Thalès",
    "stageId": 2,
    "category": "advanced",
    "desc": "Điều kiện hai mặt phẳng song song, tính chất hình lăng trụ, hình hộp và định lí Thalès"
  },
  "17": {
    "title": "Số đặc trưng đo xu thế trung tâm mẫu số liệu ghép nhóm",
    "stageId": 2,
    "category": "application",
    "desc": "Số trung bình cộng, trung vị, tứ phân vị và mốt của mẫu số liệu ghép nhóm"
  },
  "18": {
    "title": "Ôn tập Học kì 1: Giới hạn, Liên tục & Quan hệ song song",
    "stageId": 2,
    "category": "exam",
    "desc": "Tổng hợp kiến thức giới hạn dãy số, giới hạn hàm số, liên tục, hình không gian song song và thống kê"
  },
  "19": {
    "title": "Lũy thừa với số mũ thực",
    "stageId": 3,
    "category": "theory",
    "desc": "Tính chất lũy thừa với số mũ nguyên, hữu tỉ, thực, căn bậc n và rút gọn biểu thức"
  },
  "20": {
    "title": "Logarit",
    "stageId": 3,
    "category": "theory",
    "desc": "Định nghĩa logarit, tính chất, quy tắc tính logarit của tích, thương, lũy thừa và đổi cơ số"
  },
  "21": {
    "title": "Hàm số mũ và hàm số logarit",
    "stageId": 3,
    "category": "application",
    "desc": "Tập xác định, tính đồng biến - nghịch biến, đồ thị và so sánh giá trị hàm mũ - logarit"
  },
  "22": {
    "title": "Phương trình, bất phương trình mũ và logarit",
    "stageId": 3,
    "category": "application",
    "desc": "Giải phương trình và bất phương trình mũ, logarit cơ bản, đặt ẩn phụ và bài toán thực tế"
  },
  "23": {
    "title": "Hai đường thẳng vuông góc & Đường thẳng vuông góc mặt phẳng",
    "stageId": 3,
    "category": "theory",
    "desc": "Góc giữa hai đường thẳng, điều kiện đường thẳng vuông góc mặt phẳng và định lí ba đường vuông góc"
  },
  "24": {
    "title": "Phép chiếu vuông góc & Góc giữa đường thẳng và mặt phẳng",
    "stageId": 3,
    "category": "application",
    "desc": "Hình chiếu vuông góc, góc giữa đường thẳng và mặt phẳng, bài toán hình chóp và lăng trụ"
  },
  "25": {
    "title": "Hai mặt phẳng vuông góc & Góc nhị diện",
    "stageId": 3,
    "category": "application",
    "desc": "Điều kiện hai mặt phẳng vuông góc, góc nhị diện, góc giữa hai mặt phẳng và hình lăng trụ đứng"
  },
  "26": {
    "title": "Khoảng cách và Thể tích khối lăng trụ, khối chóp",
    "stageId": 3,
    "category": "advanced",
    "desc": "Khoảng cách từ điểm đến mặt phẳng, giữa hai đường thẳng chéo nhau và thể tích khối chóp, lăng trụ"
  },
  "27": {
    "title": "Ôn tập Chặng 3: Mũ - Logarit & Quan hệ vuông góc",
    "stageId": 3,
    "category": "exam",
    "desc": "Tổng hợp kiến thức hàm số mũ, logarit, phương trình - bất phương trình và quan hệ vuông góc trong không gian"
  },
  "28": {
    "title": "Định nghĩa và ý nghĩa hình học của đạo hàm",
    "stageId": 4,
    "category": "theory",
    "desc": "Định nghĩa đạo hàm tại một điểm, ý nghĩa hình học (tiếp tuyến) và ý nghĩa vật lí (vận tốc tức thời)"
  },
  "29": {
    "title": "Các quy tắc tính đạo hàm",
    "stageId": 4,
    "category": "application",
    "desc": "Đạo hàm của tổng, hiệu, tích, thương và đạo hàm của hàm hợp"
  },
  "30": {
    "title": "Đạo hàm của hàm số lượng giác, mũ và logarit",
    "stageId": 4,
    "category": "application",
    "desc": "Công thức đạo hàm của sin x, cos x, tan x, cot x, eˣ, aˣ, ln x, logₐx và hàm hợp"
  },
  "31": {
    "title": "Đạo hàm cấp hai và ứng dụng",
    "stageId": 4,
    "category": "advanced",
    "desc": "Tính đạo hàm cấp hai, gia tốc tức thời và bài toán tiếp tuyến nâng cao"
  },
  "32": {
    "title": "Biến cố hợp, biến cố giao và biến cố độc lập",
    "stageId": 4,
    "category": "theory",
    "desc": "Khái niệm biến cố hợp A ∪ B, biến cố giao A ∩ B, biến cố xung khắc và biến cố độc lập"
  },
  "33": {
    "title": "Quy tắc cộng xác suất",
    "stageId": 4,
    "category": "application",
    "desc": "Công thức cộng xác suất P(A ∪ B) = P(A) + P(B) - P(A ∩ B) và trường hợp hai biến cố xung khắc"
  },
  "34": {
    "title": "Quy tắc nhân xác suất",
    "stageId": 4,
    "category": "application",
    "desc": "Công thức nhân xác suất cho hai biến cố độc lập P(A ∩ B) = P(A)·P(B) và bài toán ứng dụng"
  },
  "35": {
    "title": "Ôn tập & Đề thi tổng hợp cuối năm Toán 11",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề kiểm tra tổng hợp kiến thức trọng tâm Toán 11 (GDPT 2018): Lượng giác, Cấp số, Giới hạn, Mũ - Logarit, Hình không gian, Đạo hàm & Xác suất"
  }
};

export const QUESTION_BANK_MATH11 = [
  {
    "id": "M11_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Góc lượng giác và giá trị lượng giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đổi số đo góc α = 120° sang đơn vị radian ta được kết quả nào?",
    "options": [
      "2π/3",
      "3π/4",
      "5π/6",
      "π/3"
    ],
    "correctIndex": 0,
    "hint": "Sử dụng công thức đổi từ độ sang radian: α (rad) = α° · π / 180°.",
    "explanation": "Bước 1: Áp dụng công thức quy đổi từ độ sang radian: α = (120 · π) / 180.\nBước 2: Rút gọn phân số 120/180 bằng cách chia cả tử và mẫu cho 60.\nBước 3: Ta được kết quả α = 2π/3 rad."
  },
  {
    "id": "M11_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Góc lượng giác và giá trị lượng giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Góc có số đo 3π/4 rad tương ứng với bao nhiêu độ?",
    "options": [
      "120°",
      "225°",
      "150°",
      "135°"
    ],
    "correctIndex": 3,
    "hint": "Thay π rad = 180° vào biểu thức góc.",
    "explanation": "Bước 1: Áp dụng công thức đổi radian sang độ: α° = (3π/4) · (180°/π).\nBước 2: Rút gọn π và thực hiện phép tính (3 · 180°) / 4 = 540° / 4.\nBước 3: Kết quả thu được là 135°."
  },
  {
    "id": "M11_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Góc lượng giác và giá trị lượng giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho góc lượng giác α thỏa mãn π/2 < α < π. Khẳng định nào sau đây đúng về dấu của sin α và cos α?",
    "options": [
      "sin α < 0 và cos α < 0",
      "sin α > 0 và cos α > 0",
      "sin α > 0 và cos α < 0",
      "sin α < 0 và cos α > 0"
    ],
    "correctIndex": 2,
    "hint": "Xác định góc phần tư thứ II trên đường tròn lượng giác.",
    "explanation": "Bước 1: Với π/2 < α < π, điểm biểu diễn góc α nằm ở góc phần tư thứ II.\nBước 2: Ở góc phần tư thứ II, tung độ dương nên sin α > 0.\nBước 3: Hoành độ âm nên cos α < 0. Vậy sin α > 0 và cos α < 0."
  },
  {
    "id": "M11_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Góc lượng giác và giá trị lượng giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Trên đường tròn có bán kính R = 12 cm, độ dài cung tròn có số đo π/3 rad là:",
    "options": [
      "12π cm",
      "6π cm",
      "4π cm",
      "3π cm"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức độ dài cung tròn l = R · |α| với α tính bằng radian.",
    "explanation": "Bước 1: Xác định bán kính R = 12 cm và số đo cung α = π/3 rad.\nBước 2: Áp dụng công thức tính độ dài cung tròn l = R · α = 12 · (π/3).\nBước 3: Tính ra kết quả l = 4π cm."
  },
  {
    "id": "M11_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Góc lượng giác và giá trị lượng giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho sin α = 3/5 và π/2 < α < π. Giá trị của cos α bằng:",
    "options": [
      "4/5",
      "16/25",
      "-4/5",
      "-3/4"
    ],
    "correctIndex": 2,
    "hint": "Dùng hằng đẳng thức sin²α + cos²α = 1 và xét dấu cos α ở góc phần tư thứ II.",
    "explanation": "Bước 1: Từ sin²α + cos²α = 1 suy ra cos²α = 1 - (3/5)² = 1 - 9/25 = 16/25.\nBước 2: Lấy căn bậc hai được cos α = ±4/5.\nBước 3: Vì π/2 < α < π nên cos α < 0, do đó cos α = -4/5."
  },
  {
    "id": "M11_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Góc lượng giác và giá trị lượng giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tan α = -2. Giá trị của biểu thức A = (2sin α + cos α) / (sin α - 3cos α) là:",
    "options": [
      "1/5",
      "-3/5",
      "3/5",
      "5/3"
    ],
    "correctIndex": 2,
    "hint": "Chia cả tử và mẫu của A cho cos α (với cos α ≠ 0) để đưa về tan α.",
    "explanation": "Bước 1: Do tan α = -2 xác định nên cos α ≠ 0. Chia tử và mẫu cho cos α.\nBước 2: Biểu thức trở thành A = (2tan α + 1) / (tan α - 3).\nBước 3: Thay tan α = -2 vào ta được A = (2(-2) + 1) / (-2 - 3) = -3 / (-5) = 3/5."
  },
  {
    "id": "M11_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Góc lượng giác và giá trị lượng giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giá trị của biểu thức P = cos(π/3) + sin(π/6) là:",
    "options": [
      "0",
      "1/2",
      "√3",
      "1"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại giá trị lượng giác của các góc đặc biệt π/3 (60°) và π/6 (30°).",
    "explanation": "Bước 1: Ta có cos(π/3) = 1/2.\nBước 2: Ta có sin(π/6) = 1/2.\nBước 3: Cộng hai giá trị lại: P = 1/2 + 1/2 = 1."
  },
  {
    "id": "M11_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Góc lượng giác và giá trị lượng giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Rút gọn biểu thức M = sin(π - x) + cos(π/2 - x) - 2sin x ta được:",
    "options": [
      "-2sin x",
      "2sin x",
      "0",
      "2cos x"
    ],
    "correctIndex": 2,
    "hint": "Sử dụng công thức góc bù sin(π - x) = sin x và góc phụ cos(π/2 - x) = sin x.",
    "explanation": "Bước 1: Áp dụng quan hệ góc bù: sin(π - x) = sin x.\nBước 2: Áp dụng quan hệ góc phụ: cos(π/2 - x) = sin x.\nBước 3: Thay vào M = sin x + sin x - 2sin x = 0."
  },
  {
    "id": "M11_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Góc lượng giác và giá trị lượng giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho cos α = -1/3 với π < α < 3π/2. Giá trị của tan α là:",
    "options": [
      "√2/4",
      "-2√2",
      "2√2",
      "-√2/4"
    ],
    "correctIndex": 2,
    "hint": "Tính sin α < 0 ở góc phần tư thứ III rồi lấy tan α = sin α / cos α.",
    "explanation": "Bước 1: Vì π < α < 3π/2 nên α thuộc góc phần tư thứ III, suy ra sin α < 0 và tan α > 0.\nBước 2: Ta có sin²α = 1 - cos²α = 1 - (-1/3)² = 8/9 ⇒ sin α = -2√2/3.\nBước 3: Suy ra tan α = sin α / cos α = (-2√2/3) / (-1/3) = 2√2."
  },
  {
    "id": "M11_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Góc lượng giác và giá trị lượng giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong một đồng hồ kim, khi kim phút quay được đúng 25 phút, nó quét một góc lượng giác có số đo theo radian là:",
    "options": [
      "-5π/6",
      "-2π/3",
      "5π/12",
      "5π/6"
    ],
    "correctIndex": 0,
    "hint": "Kim phút quay cùng chiều kim đồng hồ (chiều âm) và hết 1 vòng (-2π) trong 60 phút.",
    "explanation": "Bước 1: Kim phút chuyển động theo chiều kim đồng hồ nên góc lượng giác có giá trị âm.\nBước 2: Trong 60 phút kim quay được -2π rad, vậy trong 25 phút góc quét là (-2π) · (25/60).\nBước 3: Rút gọn (-50π)/60 ta được -5π/6 rad."
  },
  {
    "id": "M11_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Công thức lượng giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khẳng định nào sau đây đúng với mọi góc lượng giác a, b?",
    "options": [
      "cos(a + b) = sin a·cos b + cos a·sin b",
      "cos(a + b) = cos a·cos b + sin a·sin b",
      "cos(a + b) = sin a·cos b - cos a·sin b",
      "cos(a + b) = cos a·cos b - sin a·sin b"
    ],
    "correctIndex": 3,
    "hint": "Nhớ quy tắc 'cos thì cos cos sin sin, dấu ngược lại'.",
    "explanation": "Bước 1: Theo công thức cộng lượng giác đối với hàm cosin, cos(a + b) khai triển thành tích của các cos và các sin.\nBước 2: Dấu giữa hai tích ngược với dấu trong ngoặc.\nBước 3: Vậy cos(a + b) = cos a·cos b - sin a·sin b."
  },
  {
    "id": "M11_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Công thức lượng giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công thức nhân đôi của sin 2a là:",
    "options": [
      "cos²a - sin²a",
      "2sin a·cos a",
      "1 - 2sin²a",
      "sin a·cos a"
    ],
    "correctIndex": 1,
    "hint": "Thay b = a vào công thức sin(a + b).",
    "explanation": "Bước 1: Áp dụng công thức cộng: sin(a + b) = sin a·cos b + cos a·sin b.\nBước 2: Cho b = a, ta có sin(2a) = sin a·cos a + cos a·sin a.\nBước 3: Thu gọn ta được sin 2a = 2sin a·cos a."
  },
  {
    "id": "M11_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Công thức lượng giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho sin α = 1/4. Giá trị của cos 2α bằng:",
    "options": [
      "-7/8",
      "15/16",
      "7/8",
      "3/4"
    ],
    "correctIndex": 2,
    "hint": "Sử dụng công thức nhân đôi cos 2α = 1 - 2sin²α.",
    "explanation": "Bước 1: Áp dụng công thức cos 2α = 1 - 2sin²α.\nBước 2: Thay sin α = 1/4 vào: cos 2α = 1 - 2·(1/4)² = 1 - 2/16.\nBước 3: Rút gọn 1 - 1/8 = 7/8."
  },
  {
    "id": "M11_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Công thức lượng giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Giá trị của sin 15° là:",
    "options": [
      "(√2 - √6)/4",
      "(√6 - √2)/4",
      "(√3 - 1)/2",
      "(√6 + √2)/4"
    ],
    "correctIndex": 1,
    "hint": "Viết 15° = 45° - 30° rồi dùng công thức sin(a - b).",
    "explanation": "Bước 1: Phân tích 15° = 45° - 30°, áp dụng sin(45° - 30°) = sin 45°·cos 30° - cos 45°·sin 30°.\nBước 2: Thay giá trị đặc biệt: (√2/2)·(√3/2) - (√2/2)·(1/2).\nBước 3: Thu gọn kết quả được (√6 - √2)/4."
  },
  {
    "id": "M11_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Công thức lượng giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Biết tan a = 2 và tan b = 3. Giá trị của tan(a + b) là:",
    "options": [
      "-1",
      "1",
      "-5/6",
      "5"
    ],
    "correctIndex": 0,
    "hint": "Dùng công thức tan(a + b) = (tan a + tan b) / (1 - tan a·tan b).",
    "explanation": "Bước 1: Áp dụng công thức tan(a + b) = (tan a + tan b) / (1 - tan a·tan b).\nBước 2: Thay tan a = 2, tan b = 3 vào: (2 + 3) / (1 - 2·3).\nBước 3: Tính 5 / (-5) = -1."
  },
  {
    "id": "M11_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Công thức lượng giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Rút gọn biểu thức S = cos 7x·cos 2x + sin 7x·sin 2x ta được:",
    "options": [
      "cos 9x",
      "cos 5x",
      "sin 9x",
      "sin 5x"
    ],
    "correctIndex": 1,
    "hint": "Nhận dạng vế phải của công thức cos(a - b).",
    "explanation": "Bước 1: Đặt a = 7x, b = 2x, biểu thức có dạng cos a·cos b + sin a·sin b.\nBước 2: Theo công thức cộng, cos a·cos b + sin a·sin b = cos(a - b).\nBước 3: Do đó S = cos(7x - 2x) = cos 5x."
  },
  {
    "id": "M11_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Công thức lượng giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công thức hạ bậc nào sau đây đúng?",
    "options": [
      "cos²x = (1 - cos 2x)/2",
      "sin²x = 1 - cos 2x",
      "sin²x = (1 + cos 2x)/2",
      "sin²x = (1 - cos 2x)/2"
    ],
    "correctIndex": 3,
    "hint": "Rút sin²x từ công thức cos 2x = 1 - 2sin²x.",
    "explanation": "Bước 1: Xuất phát từ công thức nhân đôi cos 2x = 1 - 2sin²x.\nBước 2: Chuyển vế: 2sin²x = 1 - cos 2x.\nBước 3: Chia cả hai vế cho 2 ta được sin²x = (1 - cos 2x)/2."
  },
  {
    "id": "M11_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Công thức lượng giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tính giá trị của biểu thức P = cos(π/8)·cos(3π/8):",
    "options": [
      "√2/2",
      "√2/4",
      "1/4",
      "1/2"
    ],
    "correctIndex": 1,
    "hint": "Dùng công thức biến đổi tích thành tổng: cos a·cos b = [cos(a + b) + cos(a - b)] / 2.",
    "explanation": "Bước 1: Áp dụng công thức cos a·cos b = [cos(a + b) + cos(a - b)] / 2 với a = 3π/8, b = π/8.\nBước 2: Ta có a + b = π/2 và a - b = π/4, suy ra P = [cos(π/2) + cos(π/4)] / 2.\nBước 3: Thay cos(π/2) = 0, cos(π/4) = √2/2 ta được P = √2/4."
  },
  {
    "id": "M11_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Công thức lượng giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho sin α + cos α = 1/2. Giá trị của sin 2α bằng:",
    "options": [
      "-3/4",
      "1/4",
      "3/4",
      "-1/4"
    ],
    "correctIndex": 0,
    "hint": "Bình phương hai vế của đẳng thức sin α + cos α = 1/2.",
    "explanation": "Bước 1: Bình phương hai vế: (sin α + cos α)² = (1/2)² = 1/4.\nBước 2: Khai triển vế trái: sin²α + 2sin α·cos α + cos²α = 1 + sin 2α.\nBước 3: Suy ra 1 + sin 2α = 1/4 ⇒ sin 2α = -3/4."
  },
  {
    "id": "M11_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Công thức lượng giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Rút gọn biểu thức Q = (sin x + sin 3x) / (cos x + cos 3x) (khi mẫu khác 0) ta được:",
    "options": [
      "tan 2x",
      "cot 2x",
      "tan x",
      "2tan 2x"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức biến đổi tổng thành tích cho cả tử và mẫu.",
    "explanation": "Bước 1: Tử số sin 3x + sin x = 2sin 2x·cos x.\nBước 2: Mẫu số cos 3x + cos x = 2cos 2x·cos x.\nBước 3: Rút gọn 2cos x ở cả tử và mẫu được sin 2x / cos 2x = tan 2x."
  },
  {
    "id": "M11_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Hàm số lượng giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tập xác định của hàm số y = tan x là:",
    "options": [
      "ℝ \\ {π/2 + k2π, k ∈ ℤ}",
      "ℝ \\ {π/2 + kπ, k ∈ ℤ}",
      "ℝ",
      "ℝ \\ {kπ, k ∈ ℤ}"
    ],
    "correctIndex": 1,
    "hint": "tan x = sin x / cos x xác định khi cos x ≠ 0.",
    "explanation": "Bước 1: Hàm số y = tan x = sin x / cos x xác định khi và chỉ khi cos x ≠ 0.\nBước 2: Giải cos x = 0 ta được x = π/2 + kπ (k ∈ ℤ).\nBước 3: Vậy tập xác định là D = ℝ \\ {π/2 + kπ, k ∈ ℤ}."
  },
  {
    "id": "M11_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Hàm số lượng giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các hàm số sau, hàm số nào là hàm số chẵn trên tập xác định của nó?",
    "options": [
      "y = cot x",
      "y = tan x",
      "y = sin x",
      "y = cos x"
    ],
    "correctIndex": 3,
    "hint": "Hàm số chẵn thỏa mãn f(-x) = f(x) với mọi x thuộc tập xác định.",
    "explanation": "Bước 1: Kiểm tra y = cos x có tập xác định D = ℝ đối xứng.\nBước 2: Với mọi x ∈ ℝ, ta có cos(-x) = cos x.\nBước 3: Ba hàm sin x, tan x, cot x đều là hàm lẻ, chỉ có y = cos x là hàm số chẵn."
  },
  {
    "id": "M11_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Hàm số lượng giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chu kì tuần hoàn nhỏ nhất (chu kì cơ sở) của hàm số y = sin 2x là:",
    "options": [
      "4π",
      "2π",
      "π",
      "π/2"
    ],
    "correctIndex": 2,
    "hint": "Hàm số y = sin(ax + b) có chu kì T = 2π / |a|.",
    "explanation": "Bước 1: Áp dụng công thức chu kì của y = sin(ax + b) là T = 2π / |a|.\nBước 2: Với hàm y = sin 2x, ta có a = 2.\nBước 3: Vậy chu kì T = 2π / 2 = π."
  },
  {
    "id": "M11_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Hàm số lượng giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm tập giá trị của hàm số y = 3sin x - 2:",
    "options": [
      "[-2; 1]",
      "[-5; 1]",
      "[-1; 1]",
      "[-3; 3]"
    ],
    "correctIndex": 1,
    "hint": "Xuất phát từ đánh giá -1 ≤ sin x ≤ 1 với mọi x ∈ ℝ.",
    "explanation": "Bước 1: Với mọi x ∈ ℝ, ta luôn có -1 ≤ sin x ≤ 1.\nBước 2: Nhân cả ba vế với 3: -3 ≤ 3sin x ≤ 3.\nBước 3: Trừ đi 2 ở cả ba vế: -5 ≤ 3sin x - 2 ≤ 1. Vậy tập giá trị là [-5; 1]."
  },
  {
    "id": "M11_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Hàm số lượng giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Tập xác định của hàm số y = 1 / (sin x - 1) là:",
    "options": [
      "ℝ \\ {π/2 + k2π, k ∈ ℤ}",
      "ℝ \\ {-π/2 + k2π, k ∈ ℤ}",
      "ℝ \\ {k2π, k ∈ ℤ}",
      "ℝ \\ {kπ, k ∈ ℤ}"
    ],
    "correctIndex": 0,
    "hint": "Điều kiện xác định là mẫu số sin x - 1 ≠ 0.",
    "explanation": "Bước 1: Hàm số xác định khi sin x - 1 ≠ 0 ⇔ sin x ≠ 1.\nBước 2: Phương trình sin x = 1 có nghiệm x = π/2 + k2π (k ∈ ℤ).\nBước 3: Suy ra tập xác định D = ℝ \\ {π/2 + k2π, k ∈ ℤ}."
  },
  {
    "id": "M11_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Hàm số lượng giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Hàm số y = sin x đồng biến trên khoảng nào dưới đây?",
    "options": [
      "(0; π)",
      "(π/2; 3π/2)",
      "(-π/2; π/2)",
      "(π; 2π)"
    ],
    "correctIndex": 2,
    "hint": "Quan sát chiều biến thiên của sin x trên đường tròn lượng giác từ -π/2 đến π/2.",
    "explanation": "Bước 1: Trên khoảng (-π/2; π/2), khi góc x tăng từ -π/2 lên π/2 thì tung độ điểm biểu diễn tăng từ -1 lên 1.\nBước 2: Do đó hàm số y = sin x đồng biến trên (-π/2; π/2).\nBước 3: Trên (π/2; 3π/2) hàm nghịch biến; trên (0; π) và (π; 2π) hàm vừa đồng biến vừa nghịch biến."
  },
  {
    "id": "M11_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Hàm số lượng giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Giá trị lớn nhất M và giá trị nhỏ nhất m của hàm số y = 2cos²x + 1 là:",
    "options": [
      "M = 1, m = -1",
      "M = 3, m = 1",
      "M = 3, m = -1",
      "M = 2, m = 0"
    ],
    "correctIndex": 1,
    "hint": "Với mọi x ∈ ℝ, ta có 0 ≤ cos²x ≤ 1.",
    "explanation": "Bước 1: Vì -1 ≤ cos x ≤ 1 nên 0 ≤ cos²x ≤ 1 với mọi x ∈ ℝ.\nBước 2: Nhân 2 và cộng 1: 1 ≤ 2cos²x + 1 ≤ 3.\nBước 3: Vậy giá trị lớn nhất M = 3 và giá trị nhỏ nhất m = 1."
  },
  {
    "id": "M11_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Hàm số lượng giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chu kì tuần hoàn của hàm số y = tan(x/2) là:",
    "options": [
      "2π",
      "4π",
      "π/2",
      "π"
    ],
    "correctIndex": 0,
    "hint": "Hàm số y = tan(ax + b) có chu kì T = π / |a|.",
    "explanation": "Bước 1: Công thức chu kì của y = tan(ax + b) là T = π / |a|.\nBước 2: Ở đây a = 1/2.\nBước 3: Tính được T = π / (1/2) = 2π."
  },
  {
    "id": "M11_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Hàm số lượng giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm giá trị lớn nhất của hàm số y = 3sin x + 4cos x - 1:",
    "options": [
      "6",
      "5",
      "4",
      "2"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng bất đẳng thức Bunyakovsky (a·sin x + b·cos x)² ≤ a² + b².",
    "explanation": "Bước 1: Theo bất đẳng thức Bunyakovsky, |3sin x + 4cos x| ≤ √(3² + 4²) = 5.\nBước 2: Suy ra -5 ≤ 3sin x + 4cos x ≤ 5.\nBước 3: Trừ đi 1 ở các vế: -6 ≤ y ≤ 4. Vậy giá trị lớn nhất là 4."
  },
  {
    "id": "M11_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Hàm số lượng giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tập xác định của hàm số y = √(1 - sin x) + cot x là:",
    "options": [
      "ℝ",
      "ℝ \\ {kπ, k ∈ ℤ}",
      "ℝ \\ {π/2 + k2π, k ∈ ℤ}",
      "ℝ \\ {π/2 + kπ, k ∈ ℤ}"
    ],
    "correctIndex": 1,
    "hint": "Xét đồng thời điều kiện trong căn ≥ 0 và điều kiện xác định của cot x.",
    "explanation": "Bước 1: Biểu thức √(1 - sin x) xác định với mọi x ∈ ℝ vì sin x ≤ 1 ⇒ 1 - sin x ≥ 0 luôn đúng.\nBước 2: Hàm cot x = cos x / sin x xác định khi sin x ≠ 0 ⇔ x ≠ kπ (k ∈ ℤ).\nBước 3: Giao hai điều kiện ta được tập xác định D = ℝ \\ {kπ, k ∈ ℤ}."
  },
  {
    "id": "M11_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác cơ bản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phương trình sin x = m có nghiệm khi và chỉ khi tham số m thỏa mãn:",
    "options": [
      "m ∈ ℝ",
      "m ≥ -1",
      "m ≤ 1",
      "-1 ≤ m ≤ 1"
    ],
    "correctIndex": 3,
    "hint": "Tập giá trị của hàm số sin x là đoạn [-1; 1].",
    "explanation": "Bước 1: Với mọi x ∈ ℝ, giá trị của sin x luôn thuộc đoạn [-1; 1].\nBước 2: Do đó phương trình sin x = m có nghiệm khi và chỉ khi m nằm trong [-1; 1].\nBước 3: Điều kiện tương đương là -1 ≤ m ≤ 1."
  },
  {
    "id": "M11_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác cơ bản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nghiệm của phương trình cos x = 1 là:",
    "options": [
      "x = k2π (k ∈ ℤ)",
      "x = π/2 + k2π (k ∈ ℤ)",
      "x = π + k2π (k ∈ ℤ)",
      "x = kπ (k ∈ ℤ)"
    ],
    "correctIndex": 0,
    "hint": "Trên đường tròn lượng giác, cos x = 1 tại điểm có hoành độ bằng 1.",
    "explanation": "Bước 1: Điểm trên đường tròn lượng giác có hoành độ bằng 1 ứng với góc 0 rad.\nBước 2: Vì hàm cos x tuần hoàn với chu kì 2π nên các nghiệm lặp lại sau mỗi vòng 2π.\nBước 3: Vậy nghiệm là x = k2π (k ∈ ℤ)."
  },
  {
    "id": "M11_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác cơ bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Tất cả các nghiệm của phương trình sin x = 1/2 là:",
    "options": [
      "x = π/6 + kπ (k ∈ ℤ)",
      "x = π/6 + k2π hoặc x = 5π/6 + k2π (k ∈ ℤ)",
      "x = π/3 + k2π hoặc x = 2π/3 + k2π (k ∈ ℤ)",
      "x = ±π/6 + k2π (k ∈ ℤ)"
    ],
    "correctIndex": 1,
    "hint": "Ta có sin(π/6) = 1/2, áp dụng công thức nghiệm sin x = sin α.",
    "explanation": "Bước 1: Đưa phương trình về dạng sin x = sin(π/6).\nBước 2: Áp dụng công thức nghiệm: x = π/6 + k2π hoặc x = π - π/6 + k2π.\nBước 3: Thu gọn nghiệm thứ hai được x = 5π/6 + k2π (k ∈ ℤ)."
  },
  {
    "id": "M11_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác cơ bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Nghiệm của phương trình tan x = √3 là:",
    "options": [
      "x = π/6 + kπ (k ∈ ℤ)",
      "x = ±π/3 + kπ (k ∈ ℤ)",
      "x = π/3 + kπ (k ∈ ℤ)",
      "x = π/3 + k2π (k ∈ ℤ)"
    ],
    "correctIndex": 2,
    "hint": "Ta có tan(π/3) = √3 và chu kì của hàm tan là π.",
    "explanation": "Bước 1: Viết phương trình thành tan x = tan(π/3).\nBước 2: Áp dụng công thức nghiệm phương trình tan x = tan α: x = α + kπ.\nBước 3: Suy ra x = π/3 + kπ (k ∈ ℤ)."
  },
  {
    "id": "M11_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác cơ bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Giải phương trình cos 2x = -1/2:",
    "options": [
      "x = ±π/3 + k2π (k ∈ ℤ)",
      "x = ±2π/3 + k2π (k ∈ ℤ)",
      "x = ±π/6 + kπ (k ∈ ℤ)",
      "x = ±π/3 + kπ (k ∈ ℤ)"
    ],
    "correctIndex": 3,
    "hint": "Viết -1/2 = cos(2π/3), giải 2x = ±2π/3 + k2π rồi chia hai vế cho 2.",
    "explanation": "Bước 1: Phương trình tương đương cos 2x = cos(2π/3).\nBước 2: Suy ra 2x = ±2π/3 + k2π (k ∈ ℤ).\nBước 3: Chia hai vế cho 2 ta được x = ±π/3 + kπ (k ∈ ℤ)."
  },
  {
    "id": "M11_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác cơ bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Số nghiệm của phương trình sin x = 0 trên đoạn [0; 2π] là:",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "correctIndex": 2,
    "hint": "Giải sin x = 0 ⇒ x = kπ và liệt kê các giá trị k nguyên sao cho 0 ≤ kπ ≤ 2π.",
    "explanation": "Bước 1: Phương trình sin x = 0 có nghiệm x = kπ (k ∈ ℤ).\nBước 2: Với x ∈ [0; 2π], ta có 0 ≤ kπ ≤ 2π ⇔ 0 ≤ k ≤ 2.\nBước 3: Các giá trị nguyên k = 0, 1, 2 cho 3 nghiệm là 0, π, 2π."
  },
  {
    "id": "M11_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác cơ bản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nghiệm của phương trình cot x = -1 là:",
    "options": [
      "x = 3π/4 + k2π (k ∈ ℤ)",
      "x = π/4 + kπ (k ∈ ℤ)",
      "x = -π/4 + k2π (k ∈ ℤ)",
      "x = -π/4 + kπ (k ∈ ℤ)"
    ],
    "correctIndex": 3,
    "hint": "Ta có cot(-π/4) = -1 và họ nghiệm có chu kì kπ.",
    "explanation": "Bước 1: Đưa về dạng cot x = cot(-π/4).\nBước 2: Áp dụng công thức nghiệm cot x = cot α ⇔ x = α + kπ.\nBước 3: Kết quả là x = -π/4 + kπ (k ∈ ℤ)."
  },
  {
    "id": "M11_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác cơ bản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm tất cả giá trị của m để phương trình cos(x - π/4) = 2m - 1 có nghiệm:",
    "options": [
      "0 < m < 1",
      "m ≥ 0",
      "0 ≤ m ≤ 1",
      "-1 ≤ m ≤ 1"
    ],
    "correctIndex": 2,
    "hint": "Điều kiện có nghiệm của cos u = a là -1 ≤ a ≤ 1.",
    "explanation": "Bước 1: Phương trình cos(x - π/4) = 2m - 1 có nghiệm khi và chỉ khi -1 ≤ 2m - 1 ≤ 1.\nBước 2: Cộng 1 vào cả ba vế: 0 ≤ 2m ≤ 2.\nBước 3: Chia cho 2 ta được 0 ≤ m ≤ 1."
  },
  {
    "id": "M11_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác cơ bản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tổng các nghiệm của phương trình sin(2x - π/3) = 0 trên đoạn [0; π] là:",
    "options": [
      "2π/3",
      "4π/3",
      "π",
      "5π/6"
    ],
    "correctIndex": 3,
    "hint": "Giải 2x - π/3 = kπ ⇒ x = π/6 + kπ/2, rồi tìm các nghiệm thuộc [0; π].",
    "explanation": "Bước 1: Phương trình cho 2x - π/3 = kπ ⇔ x = π/6 + kπ/2 (k ∈ ℤ).\nBước 2: Xét 0 ≤ π/6 + kπ/2 ≤ π ⇔ -1/3 ≤ k ≤ 5/3 ⇒ k ∈ {0; 1}.\nBước 3: Hai nghiệm là π/6 và 2π/3; tổng của chúng là π/6 + 2π/3 = 5π/6."
  },
  {
    "id": "M11_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác cơ bản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Số nghiệm của phương trình tan(x + π/4) = 1 trong khoảng (0; 2π) là:",
    "options": [
      "3",
      "1",
      "2",
      "4"
    ],
    "correctIndex": 1,
    "hint": "Giải x + π/4 = π/4 + kπ ⇒ x = kπ, sau đó đếm các nghiệm nằm trong khoảng mở (0; 2π).",
    "explanation": "Bước 1: Giải tan(x + π/4) = tan(π/4) ⇔ x + π/4 = π/4 + kπ ⇔ x = kπ (k ∈ ℤ).\nBước 2: Với x ∈ (0; 2π), ta có 0 < kπ < 2π ⇔ 0 < k < 2.\nBước 3: Chỉ có k = 1 thỏa mãn, cho nghiệm duy nhất x = π. Vậy có 1 nghiệm."
  },
  {
    "id": "M11_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác nâng cao & ứng dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương trình 2sin²x - 3sin x + 1 = 0 có bao nhiêu nghiệm thuộc đoạn [0; 2π]?",
    "options": [
      "1",
      "4",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Đặt t = sin x (-1 ≤ t ≤ 1) để giải phương trình bậc hai theo t.",
    "explanation": "Bước 1: Giải phương trình 2t² - 3t + 1 = 0 được t = 1 hoặc t = 1/2 (đều thỏa mãn [-1; 1]).\nBước 2: Với sin x = 1 trên [0; 2π] có 1 nghiệm x = π/2.\nBước 3: Với sin x = 1/2 trên [0; 2π] có 2 nghiệm x = π/6 và x = 5π/6. Tổng cộng có 3 nghiệm."
  },
  {
    "id": "M11_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác nâng cao & ứng dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Giải phương trình sin 2x = cos x:",
    "options": [
      "x = π/2 + kπ hoặc x = ±π/3 + k2π",
      "x = kπ hoặc x = π/6 + k2π",
      "x = π/2 + kπ hoặc x = π/6 + k2π hoặc x = 5π/6 + k2π",
      "x = π/2 + k2π hoặc x = ±π/6 + k2π"
    ],
    "correctIndex": 2,
    "hint": "Dùng công thức sin 2x = 2sin x·cos x rồi đặt nhân tử chung cos x.",
    "explanation": "Bước 1: Biến đổi phương trình thành 2sin x·cos x - cos x = 0 ⇔ cos x(2sin x - 1) = 0.\nBước 2: Trường hợp cos x = 0 cho x = π/2 + kπ (k ∈ ℤ).\nBước 3: Trường hợp sin x = 1/2 cho x = π/6 + k2π hoặc x = 5π/6 + k2π (k ∈ ℤ)."
  },
  {
    "id": "M11_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác nâng cao & ứng dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Nghiệm dương nhỏ nhất của phương trình cos 2x + sin x = 1 là:",
    "options": [
      "π/3",
      "π",
      "π/2",
      "π/6"
    ],
    "correctIndex": 3,
    "hint": "Thay cos 2x = 1 - 2sin²x để đưa về phương trình chỉ chứa sin x.",
    "explanation": "Bước 1: Thay cos 2x = 1 - 2sin²x vào phương trình: 1 - 2sin²x + sin x = 1 ⇔ sin x(1 - 2sin x) = 0.\nBước 2: Suy ra sin x = 0 (x = kπ) hoặc sin x = 1/2 (x = π/6 + k2π; 5π/6 + k2π).\nBước 3: Trong các nghiệm dương (x > 0), nghiệm nhỏ nhất là π/6."
  },
  {
    "id": "M11_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác nâng cao & ứng dụng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một vật dao động điều hòa có li độ x(t) = 4cos(2πt) (cm, t tính bằng giây). Thời điểm đầu tiên (t > 0) vật ở vị trí cân bằng x = 0 là:",
    "options": [
      "t = 1 giây",
      "t = 0,5 giây",
      "t = 0,125 giây",
      "t = 0,25 giây"
    ],
    "correctIndex": 3,
    "hint": "Giải phương trình cos(2πt) = 0 và chọn nghiệm t > 0 nhỏ nhất.",
    "explanation": "Bước 1: Cho x(t) = 0 ⇔ cos(2πt) = 0 ⇔ 2πt = π/2 + kπ (k ∈ ℤ).\nBước 2: Chia cho 2π ta được t = 1/4 + k/2.\nBước 3: Với t > 0, chọn k = 0 ta được thời điểm đầu tiên t = 1/4 = 0,25 giây."
  },
  {
    "id": "M11_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác nâng cao & ứng dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương trình tan²x - 1 = 0 có các nghiệm là:",
    "options": [
      "x = π/4 + kπ (k ∈ ℤ)",
      "x = ±π/4 + k2π (k ∈ ℤ)",
      "x = π/2 + kπ (k ∈ ℤ)",
      "x = ±π/4 + kπ (k ∈ ℤ)"
    ],
    "correctIndex": 3,
    "hint": "Phương trình tương đương tan x = 1 hoặc tan x = -1.",
    "explanation": "Bước 1: Phương trình tan²x = 1 ⇔ tan x = 1 hoặc tan x = -1.\nBước 2: Giải tan x = 1 ta được x = π/4 + kπ (k ∈ ℤ).\nBước 3: Giải tan x = -1 ta được x = -π/4 + kπ (k ∈ ℤ). Gộp lại là x = ±π/4 + kπ."
  },
  {
    "id": "M11_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác nâng cao & ứng dụng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Số nghiệm của phương trình sin 3x = sin x trên đoạn [0; π] là:",
    "options": [
      "4",
      "2",
      "3",
      "5"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng sin 3x = sin x ⇔ 3x = x + k2π hoặc 3x = π - x + k2π.",
    "explanation": "Bước 1: Ta có 3x = x + k2π ⇒ x = kπ (trên [0; π] có 2 nghiệm: 0, π).\nBước 2: Hoặc 3x = π - x + k2π ⇒ 4x = π + k2π ⇒ x = π/4 + kπ/2.\nBước 3: Trên [0; π], họ nghiệm thứ hai cho k = 0 (x = π/4) và k = 1 (x = 3π/4). Tổng cộng có 4 nghiệm."
  },
  {
    "id": "M11_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác nâng cao & ứng dụng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hằng ngày mực nước của một con kênh lên xuống theo thủy triều. Độ sâu h (mét) của mực nước tính theo thời gian t (giờ, 0 ≤ t ≤ 24) là h = 3cos(πt/6) + 12. Mực nước sâu nhất là bao nhiêu mét?",
    "options": [
      "12 m",
      "9 m",
      "15 m",
      "18 m"
    ],
    "correctIndex": 2,
    "hint": "Giá trị lớn nhất của cos(πt/6) bằng 1.",
    "explanation": "Bước 1: Với mọi t, ta có cos(πt/6) ≤ 1.\nBước 2: Do đó h = 3cos(πt/6) + 12 ≤ 3(1) + 12 = 15.\nBước 3: Dấu bằng xảy ra khi t = 0, 12, 24. Vậy mực nước sâu nhất là 15 m."
  },
  {
    "id": "M11_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác nâng cao & ứng dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Giải phương trình √3·sin x + cos x = √2:",
    "options": [
      "x = π/4 + k2π hoặc x = 3π/4 + k2π",
      "x = π/12 + k2π hoặc x = 7π/12 + k2π",
      "x = -π/12 + k2π hoặc x = 5π/12 + k2π",
      "x = π/6 + k2π hoặc x = 5π/6 + k2π"
    ],
    "correctIndex": 1,
    "hint": "Chia hai vế cho √(3 + 1) = 2 để đưa về dạng sin(x + π/6) = √2/2.",
    "explanation": "Bước 1: Chia cả hai vế cho 2: (√3/2)sin x + (1/2)cos x = √2/2.\nBước 2: Viết thành sin(x + π/6) = sin(π/4).\nBước 3: Suy ra x + π/6 = π/4 + k2π ⇒ x = π/12 + k2π, hoặc x + π/6 = 3π/4 + k2π ⇒ x = 7π/12 + k2π."
  },
  {
    "id": "M11_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác nâng cao & ứng dụng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm tất cả giá trị của tham số m để phương trình m·sin x + 2cos x = √5 có nghiệm:",
    "options": [
      "m ≤ 3",
      "m ≥ 1",
      "m ≤ -1 hoặc m ≥ 1",
      "-1 ≤ m ≤ 1"
    ],
    "correctIndex": 2,
    "hint": "Phương trình a·sin x + b·cos x = c có nghiệm khi và chỉ khi a² + b² ≥ c².",
    "explanation": "Bước 1: Áp dụng điều kiện có nghiệm a² + b² ≥ c² với a = m, b = 2, c = √5.\nBước 2: Ta có m² + 2² ≥ (√5)² ⇔ m² + 4 ≥ 5 ⇔ m² ≥ 1.\nBước 3: Giải bất phương trình thu được m ≤ -1 hoặc m ≥ 1."
  },
  {
    "id": "M11_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phương trình lượng giác nâng cao & ứng dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương trình cos²x + 2cos x - 3 = 0 có tập nghiệm là:",
    "options": [
      "{π + k2π | k ∈ ℤ}",
      "{k2π | k ∈ ℤ}",
      "{kπ | k ∈ ℤ}",
      "∅"
    ],
    "correctIndex": 1,
    "hint": "Giải phương trình bậc hai theo cos x, chú ý điều kiện -1 ≤ cos x ≤ 1.",
    "explanation": "Bước 1: Đặt t = cos x (-1 ≤ t ≤ 1), ta có t² + 2t - 3 = 0.\nBước 2: Phương trình có hai nghiệm t = 1 (nhận) và t = -3 (loại).\nBước 3: Với cos x = 1 ta được x = k2π (k ∈ ℤ)."
  },
  {
    "id": "M11_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho dãy số (uₙ) với uₙ = 3n - 1. Số hạng thứ 5 của dãy số là:",
    "options": [
      "14",
      "11",
      "17",
      "15"
    ],
    "correctIndex": 0,
    "hint": "Thay n = 5 vào công thức số hạng tổng quát uₙ.",
    "explanation": "Bước 1: Công thức số hạng tổng quát là uₙ = 3n - 1.\nBước 2: Thay n = 5 vào công thức: u₅ = 3·5 - 1.\nBước 3: Tính được u₅ = 15 - 1 = 14."
  },
  {
    "id": "M11_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho dãy số (uₙ) xác định bởi hệ thức truy hồi u₁ = 2 và uₙ₊₁ = 2uₙ + 1 với n ≥ 1. Giá trị của u₃ bằng:",
    "options": [
      "11",
      "5",
      "7",
      "23"
    ],
    "correctIndex": 0,
    "hint": "Tính lần lượt u₂ từ u₁, sau đó tính u₃ từ u₂.",
    "explanation": "Bước 1: Với n = 1, ta có u₂ = 2u₁ + 1 = 2·2 + 1 = 5.\nBước 2: Với n = 2, ta có u₃ = 2u₂ + 1 = 2·5 + 1.\nBước 3: Kết quả u₃ = 11."
  },
  {
    "id": "M11_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dãy số nào sau đây là dãy số tăng?",
    "options": [
      "uₙ = -n + 5",
      "uₙ = (-1)ⁿ",
      "uₙ = 1/n",
      "uₙ = 2n + 3"
    ],
    "correctIndex": 3,
    "hint": "Dãy số tăng khi uₙ₊₁ - uₙ > 0 với mọi n ≥ 1.",
    "explanation": "Bước 1: Xét dãy uₙ = 2n + 3, ta có uₙ₊₁ - uₙ = [2(n + 1) + 3] - (2n + 3) = 2 > 0.\nBước 2: Các dãy -n + 5 và 1/n đều giảm; dãy (-1)ⁿ đan dấu không tăng không giảm.\nBước 3: Vậy dãy tăng là uₙ = 2n + 3."
  },
  {
    "id": "M11_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho dãy số (uₙ) với uₙ = (2n + 1) / (n + 1). Số 13/7 là số hạng thứ mấy của dãy số?",
    "options": [
      "Thứ 6",
      "Thứ 8",
      "Thứ 7",
      "Thứ 5"
    ],
    "correctIndex": 0,
    "hint": "Giải phương trình (2n + 1) / (n + 1) = 13/7 tìm số tự nhiên n ≥ 1.",
    "explanation": "Bước 1: Thiết lập phương trình (2n + 1) / (n + 1) = 13/7.\nBước 2: Nhân chéo: 7(2n + 1) = 13(n + 1) ⇔ 14n + 7 = 13n + 13.\nBước 3: Giải ra n = 6. Vậy 13/7 là số hạng thứ 6."
  },
  {
    "id": "M11_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số",
    "category": "application",
    "difficulty": "medium",
    "question": "Xét tính bị chặn của dãy số (uₙ) với uₙ = 1 / (n² + 1):",
    "options": [
      "Chỉ bị chặn dưới",
      "Bị chặn cả trên và dưới",
      "Không bị chặn",
      "Chỉ bị chặn trên"
    ],
    "correctIndex": 1,
    "hint": "Đánh giá 0 < 1/(n² + 1) ≤ 1/2 với mọi n ≥ 1.",
    "explanation": "Bước 1: Với mọi n ≥ 1, ta có n² + 1 ≥ 2 > 0.\nBước 2: Lấy nghịch đảo suy ra 0 < 1/(n² + 1) ≤ 1/2.\nBước 3: Vì 0 < uₙ ≤ 1/2 với mọi n ≥ 1 nên dãy số bị chặn (bị chặn cả trên và dưới)."
  },
  {
    "id": "M11_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho dãy số (uₙ) có uₙ = (-1)ⁿ · n. Ba số hạng đầu tiên của dãy là:",
    "options": [
      "-1; -2; -3",
      "1; -2; 3",
      "1; 2; 3",
      "-1; 2; -3"
    ],
    "correctIndex": 3,
    "hint": "Lần lượt thay n = 1, 2, 3 vào công thức uₙ.",
    "explanation": "Bước 1: Với n = 1: u₁ = (-1)¹ · 1 = -1.\nBước 2: Với n = 2: u₂ = (-1)² · 2 = 2.\nBước 3: Với n = 3: u₃ = (-1)³ · 3 = -3. Vậy ba số hạng đầu là -1; 2; -3."
  },
  {
    "id": "M11_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dãy số nào sau đây bị chặn trên bởi số 3?",
    "options": [
      "uₙ = n + 2",
      "uₙ = n²",
      "uₙ = 3 - 1/n",
      "uₙ = 2ⁿ"
    ],
    "correctIndex": 2,
    "hint": "Dãy bị chặn trên bởi 3 khi uₙ ≤ 3 với mọi n ≥ 1.",
    "explanation": "Bước 1: Với uₙ = 3 - 1/n, vì 1/n > 0 với mọi n ≥ 1 nên 3 - 1/n < 3.\nBước 2: Các dãy n + 2, 2ⁿ, n² đều tiến ra vô cực khi n tăng nên không bị chặn trên.\nBước 3: Do đó dãy uₙ = 3 - 1/n bị chặn trên bởi 3."
  },
  {
    "id": "M11_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho dãy số (uₙ) với uₙ = (n + 1) / (n + 2). Khẳng định nào sau đây đúng?",
    "options": [
      "Dãy số giảm và bị chặn",
      "Dãy số tăng và bị chặn",
      "Dãy số tăng và không bị chặn trên",
      "Dãy số giảm và không bị chặn dưới"
    ],
    "correctIndex": 1,
    "hint": "Xét hiệu uₙ₊₁ - uₙ và đánh giá uₙ < 1.",
    "explanation": "Bước 1: Viết uₙ = 1 - 1/(n + 2). Khi n tăng thì n + 2 tăng ⇒ 1/(n + 2) giảm ⇒ uₙ tăng.\nBước 2: Mặt khác với mọi n ≥ 1, ta có u₁ = 2/3 ≤ uₙ < 1.\nBước 3: Vậy dãy số tăng và bị chặn."
  },
  {
    "id": "M11_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho dãy số (uₙ) xác định bởi u₁ = 1 và uₙ₊₁ = uₙ + 2n + 1 (n ≥ 1). Công thức số hạng tổng quát của uₙ là:",
    "options": [
      "uₙ = n² + 1",
      "uₙ = n(n + 1)/2",
      "uₙ = n²",
      "uₙ = 2n - 1"
    ],
    "correctIndex": 2,
    "hint": "Tính vài số hạng đầu u₁, u₂, u₃, u₄ để dự đoán công thức rồi kiểm tra.",
    "explanation": "Bước 1: Tính các số hạng đầu: u₁ = 1; u₂ = 1 + 2(1) + 1 = 4; u₃ = 4 + 2(2) + 1 = 9.\nBước 2: Ta thấy u₁ = 1², u₂ = 2², u₃ = 3², dự đoán uₙ = n².\nBước 3: Kiểm tra lại: (n + 1)² - n² = 2n + 1 đúng với hệ thức truy hồi. Vậy uₙ = n²."
  },
  {
    "id": "M11_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong các dãy số dưới đây, dãy số nào là dãy số giảm?",
    "options": [
      "uₙ = n² - n",
      "uₙ = √(n + 1)",
      "uₙ = 3 / 2ⁿ",
      "uₙ = 2ⁿ / 3"
    ],
    "correctIndex": 2,
    "hint": "Với dãy số dương, xét tỉ số uₙ₊₁ / uₙ < 1.",
    "explanation": "Bước 1: Xét dãy uₙ = 3 / 2ⁿ > 0 với mọi n ≥ 1.\nBước 2: Lập tỉ số uₙ₊₁ / uₙ = (3 / 2ⁿ⁺¹) / (3 / 2ⁿ) = 1/2 < 1.\nBước 3: Suy ra uₙ₊₁ < uₙ với mọi n ≥ 1, nên dãy số giảm."
  },
  {
    "id": "M11_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số cộng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho cấp số cộng (uₙ) có số hạng đầu u₁ = 3 và công sai d = -2. Số hạng thứ 6 (u₆) bằng:",
    "options": [
      "13",
      "-5",
      "-7",
      "-9"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức uₙ = u₁ + (n - 1)d.",
    "explanation": "Bước 1: Áp dụng công thức số hạng tổng quát uₙ = u₁ + (n - 1)d.\nBước 2: Thay n = 6, u₁ = 3, d = -2: u₆ = 3 + (6 - 1)(-2).\nBước 3: Tính được u₆ = 3 - 10 = -7."
  },
  {
    "id": "M11_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số cộng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dãy số nào sau đây là một cấp số cộng?",
    "options": [
      "1; 3; 6; 10; 15",
      "1; 2; 4; 8; 16",
      "1; 4; 7; 10; 13",
      "2; -2; 2; -2; 2"
    ],
    "correctIndex": 2,
    "hint": "Hiệu hai số hạng liên tiếp uₙ₊₁ - uₙ phải là một hằng số không đổi.",
    "explanation": "Bước 1: Xét dãy 1; 4; 7; 10; 13: 4 - 1 = 3, 7 - 4 = 3, 10 - 7 = 3, 13 - 10 = 3.\nBước 2: Hiệu hai số hạng liên tiếp luôn bằng d = 3.\nBước 3: Các dãy còn lại không có hiệu không đổi, nên đáp án là 1; 4; 7; 10; 13."
  },
  {
    "id": "M11_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số cộng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho cấp số cộng (uₙ) có u₂ = 5 và u₅ = 17. Công sai d của cấp số cộng này là:",
    "options": [
      "3",
      "12",
      "4",
      "6"
    ],
    "correctIndex": 2,
    "hint": "Sử dụng u₅ - u₂ = 3d.",
    "explanation": "Bước 1: Ta có u₅ = u₁ + 4d và u₂ = u₁ + d.\nBước 2: Trừ vế theo vế: u₅ - u₂ = 3d ⇔ 17 - 5 = 3d.\nBước 3: Suy ra 3d = 12 ⇔ d = 4."
  },
  {
    "id": "M11_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số cộng",
    "category": "application",
    "difficulty": "medium",
    "question": "Ba số x - 1; 2x + 1; 5x - 1 theo thứ tự lập thành một cấp số cộng. Giá trị của x là:",
    "options": [
      "1",
      "3",
      "2",
      "-2"
    ],
    "correctIndex": 2,
    "hint": "Ba số a, b, c lập thành cấp số cộng khi và chỉ khi a + c = 2b.",
    "explanation": "Bước 1: Áp dụng tính chất cấp số cộng: (x - 1) + (5x - 1) = 2(2x + 1).\nBước 2: Rút gọn hai vế: 6x - 2 = 4x + 2.\nBước 3: Chuyển vế giải được 2x = 4 ⇔ x = 2."
  },
  {
    "id": "M11_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số cộng",
    "category": "application",
    "difficulty": "medium",
    "question": "Tổng 10 số hạng đầu tiên (S₁₀) của cấp số cộng có u₁ = 2 và d = 3 là:",
    "options": [
      "160",
      "155",
      "310",
      "145"
    ],
    "correctIndex": 1,
    "hint": "Dùng công thức Sₙ = n·[2u₁ + (n - 1)d] / 2.",
    "explanation": "Bước 1: Áp dụng công thức tổng n số hạng đầu: Sₙ = n·[2u₁ + (n - 1)d] / 2.\nBước 2: Thay n = 10, u₁ = 2, d = 3: S₁₀ = 10·[4 + 9·3] / 2.\nBước 3: Tính được S₁₀ = 5 · 31 = 155."
  },
  {
    "id": "M11_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số cộng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho cấp số cộng (uₙ) biết u₁ = -5 và u₁₀ = 31. Tổng 10 số hạng đầu S₁₀ bằng:",
    "options": [
      "130",
      "155",
      "180",
      "260"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức Sₙ = n·(u₁ + uₙ) / 2.",
    "explanation": "Bước 1: Áp dụng công thức S₁₀ = 10·(u₁ + u₁₀) / 2.\nBước 2: Thay u₁ = -5 và u₁₀ = 31: S₁₀ = 5·(-5 + 31).\nBước 3: Tính được S₁₀ = 5 · 26 = 130."
  },
  {
    "id": "M11_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số cộng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho cấp số cộng (uₙ) có u₃ = 8 và u₅ = 14. Giá trị của u₄ là:",
    "options": [
      "22",
      "11",
      "12",
      "10"
    ],
    "correctIndex": 1,
    "hint": "Với mọi k ≥ 2, uₖ = (uₖ₋₁ + uₖ₊₁) / 2.",
    "explanation": "Bước 1: Theo tính chất cấp số cộng, u₄ là trung bình cộng của u₃ và u₅.\nBước 2: Ta có u₄ = (u₃ + u₅) / 2 = (8 + 14) / 2.\nBước 3: Kết quả u₄ = 11."
  },
  {
    "id": "M11_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số cộng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một rạp hát có 20 hàng ghế, hàng đầu tiên có 15 ghế, mỗi hàng sau nhiều hơn hàng ngay trước 2 ghế. Tổng số ghế trong rạp hát là:",
    "options": [
      "680",
      "640",
      "700",
      "720"
    ],
    "correctIndex": 0,
    "hint": "Số ghế mỗi hàng lập thành cấp số cộng với u₁ = 15, d = 2, n = 20.",
    "explanation": "Bước 1: Gọi uₙ là số ghế ở hàng thứ n, đây là cấp số cộng có u₁ = 15, d = 2.\nBước 2: Tổng số ghế của 20 hàng là S₂₀ = 20·[2·15 + (20 - 1)·2] / 2.\nBước 3: Tính được S₂₀ = 10 · (30 + 38) = 680 ghế."
  },
  {
    "id": "M11_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số cộng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho cấp số cộng (uₙ) có u₄ + u₇ = 25. Giá trị của u₁ + u₁₀ bằng:",
    "options": [
      "12,5",
      "25",
      "30",
      "50"
    ],
    "correctIndex": 1,
    "hint": "Trong cấp số cộng, nếu p + q = r + s thì uₚ + u_q = uᵣ + uₛ.",
    "explanation": "Bước 1: Biểu diễn theo u₁ và d: u₄ + u₇ = (u₁ + 3d) + (u₁ + 6d) = 2u₁ + 9d.\nBước 2: Ta cũng có u₁ + u₁₀ = u₁ + (u₁ + 9d) = 2u₁ + 9d.\nBước 3: Do đó u₁ + u₁₀ = u₄ + u₇ = 25."
  },
  {
    "id": "M11_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số cộng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Số 100 là số hạng thứ bao nhiêu của cấp số cộng có u₁ = 4 và d = 6?",
    "options": [
      "Thứ 18",
      "Thứ 15",
      "Thứ 17",
      "Thứ 16"
    ],
    "correctIndex": 2,
    "hint": "Giải phương trình uₙ = u₁ + (n - 1)d = 100.",
    "explanation": "Bước 1: Thay uₙ = 100, u₁ = 4, d = 6 vào công thức uₙ = u₁ + (n - 1)d.\nBước 2: Ta có 100 = 4 + (n - 1)·6 ⇔ 96 = 6(n - 1).\nBước 3: Suy ra n - 1 = 16 ⇔ n = 17. Vậy 100 là số hạng thứ 17."
  },
  {
    "id": "M11_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số nhân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho cấp số nhân (uₙ) có u₁ = 2 và công bội q = 3. Số hạng thứ 4 (u₄) bằng:",
    "options": [
      "11",
      "54",
      "18",
      "162"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức uₙ = u₁ · qⁿ⁻¹.",
    "explanation": "Bước 1: Sử dụng công thức số hạng tổng quát uₙ = u₁ · qⁿ⁻¹.\nBước 2: Thay n = 4, u₁ = 2, q = 3: u₄ = 2 · 3⁴⁻¹ = 2 · 3³.\nBước 3: Tính được u₄ = 2 · 27 = 54."
  },
  {
    "id": "M11_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số nhân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho cấp số nhân (uₙ) với u₁ = -3 và u₂ = 6. Công bội q của cấp số nhân là:",
    "options": [
      "9",
      "2",
      "-1/2",
      "-2"
    ],
    "correctIndex": 3,
    "hint": "Công bội q = u₂ / u₁.",
    "explanation": "Bước 1: Theo định nghĩa cấp số nhân, u₂ = u₁ · q.\nBước 2: Suy ra q = u₂ / u₁ = 6 / (-3).\nBước 3: Tính được q = -2."
  },
  {
    "id": "M11_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số nhân",
    "category": "application",
    "difficulty": "medium",
    "question": "Tổng 5 số hạng đầu tiên (S₅) của cấp số nhân có u₁ = 1 và công bội q = 2 là:",
    "options": [
      "31",
      "15",
      "63",
      "32"
    ],
    "correctIndex": 0,
    "hint": "Dùng công thức Sₙ = u₁ · (qⁿ - 1) / (q - 1) với q ≠ 1.",
    "explanation": "Bước 1: Áp dụng công thức S₅ = u₁ · (q⁵ - 1) / (q - 1).\nBước 2: Thay u₁ = 1, q = 2: S₅ = 1 · (2⁵ - 1) / (2 - 1).\nBước 3: Tính được S₅ = 32 - 1 = 31."
  },
  {
    "id": "M11_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số nhân",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho cấp số nhân (uₙ) gồm các số hạng dương có u₂ = 4 và u₄ = 36. Giá trị của u₃ là:",
    "options": [
      "9",
      "18",
      "12",
      "20"
    ],
    "correctIndex": 2,
    "hint": "Tính chất cấp số nhân: u₃² = u₂ · u₄.",
    "explanation": "Bước 1: Áp dụng tính chất u₃² = u₂ · u₄ = 4 · 36 = 144.\nBước 2: Lấy căn bậc hai được u₃ = ±12.\nBước 3: Vì các số hạng đều dương nên u₃ = 12."
  },
  {
    "id": "M11_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số nhân",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho cấp số nhân (uₙ) có u₁ = 5 và u₄ = 40. Công bội q bằng:",
    "options": [
      "2",
      "-2",
      "4",
      "8"
    ],
    "correctIndex": 0,
    "hint": "Từ u₄ = u₁ · q³ suy ra q³ = u₄ / u₁.",
    "explanation": "Bước 1: Ta có u₄ = u₁ · q³ ⇔ 40 = 5 · q³.\nBước 2: Suy ra q³ = 8.\nBước 3: Giải ra được q = 2."
  },
  {
    "id": "M11_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số nhân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dãy số nào sau đây là một cấp số nhân?",
    "options": [
      "1; 4; 9; 16; 25",
      "2; 4; 6; 8; 10",
      "3; -6; 12; -24; 48",
      "1; 3; 5; 7; 9"
    ],
    "correctIndex": 2,
    "hint": "Tỉ số hai số hạng liên tiếp uₙ₊₁ / uₙ phải là một hằng số không đổi.",
    "explanation": "Bước 1: Xét dãy 3; -6; 12; -24; 48, ta có (-6)/3 = -2, 12/(-6) = -2, (-24)/12 = -2, 48/(-24) = -2.\nBước 2: Tỉ số luôn bằng q = -2.\nBước 3: Vậy đây là một cấp số nhân."
  },
  {
    "id": "M11_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số nhân",
    "category": "application",
    "difficulty": "medium",
    "question": "Tổng S = 1 + 1/3 + 1/9 + 1/27 + 1/81 bằng:",
    "options": [
      "121/81",
      "80/81",
      "3/2",
      "40/27"
    ],
    "correctIndex": 0,
    "hint": "Đây là tổng 5 số hạng đầu của cấp số nhân có u₁ = 1 và q = 1/3.",
    "explanation": "Bước 1: Nhận dạng tổng 5 số hạng đầu của cấp số nhân với u₁ = 1, q = 1/3.\nBước 2: Áp dụng công thức S₅ = 1 · [1 - (1/3)⁵] / (1 - 1/3) = (1 - 1/243) / (2/3).\nBước 3: Tính được S₅ = (242/243) · (3/2) = 121/81."
  },
  {
    "id": "M11_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số nhân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một loại vi khuẩn cứ sau mỗi giờ lại nhân đôi số lượng. Nếu ban đầu có 100 con vi khuẩn thì sau 6 giờ có bao nhiêu con?",
    "options": [
      "1200",
      "6400",
      "3200",
      "12800"
    ],
    "correctIndex": 1,
    "hint": "Sau mỗi giờ số lượng nhân với 2, sau 6 giờ là 100 · 2⁶.",
    "explanation": "Bước 1: Số lượng vi khuẩn sau t giờ là u(t) = 100 · 2ᵗ (tính từ t = 0).\nBước 2: Thay t = 6 vào công thức: u(6) = 100 · 2⁶.\nBước 3: Vì 2⁶ = 64 nên số vi khuẩn là 100 · 64 = 6400 con."
  },
  {
    "id": "M11_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số nhân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một người gửi 50 triệu đồng vào ngân hàng theo thể thức lãi kép kì hạn 1 năm với lãi suất 6%/năm. Sau 3 năm người đó nhận được tổng số tiền (cả vốn lẫn lãi) gần nhất với giá trị nào?",
    "options": [
      "59,00 triệu đồng",
      "60,12 triệu đồng",
      "59,55 triệu đồng",
      "56,18 triệu đồng"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức lãi kép Tₙ = A · (1 + r)ⁿ với A = 50, r = 0,06, n = 3.",
    "explanation": "Bước 1: Công thức tổng số tiền sau n năm gửi lãi kép là Tₙ = A · (1 + r)ⁿ.\nBước 2: Thay A = 50, r = 0,06, n = 3: T₃ = 50 · (1,06)³.\nBước 3: Tính (1,06)³ = 1,191016 ⇒ T₃ = 50 · 1,191016 = 59,5508 ≈ 59,55 triệu đồng."
  },
  {
    "id": "M11_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Cấp số nhân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho cấp số nhân (uₙ) có u₁ + u₂ = 12 và u₃ + u₄ = 48. Giá trị của u₅ + u₆ là:",
    "options": [
      "384",
      "192",
      "144",
      "96"
    ],
    "correctIndex": 1,
    "hint": "Biểu diễn u₃ + u₄ = q²(u₁ + u₂) để tìm q².",
    "explanation": "Bước 1: Ta có u₃ + u₄ = q²(u₁ + u₂) ⇒ 48 = q² · 12 ⇒ q² = 4.\nBước 2: Tiếp tục có u₅ + u₆ = q²(u₃ + u₄).\nBước 3: Thay q² = 4 và u₃ + u₄ = 48 ta được u₅ + u₆ = 4 · 48 = 192."
  },
  {
    "id": "M11_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Lượng giác, Dãy số và Cấp số",
    "category": "exam",
    "difficulty": "easy",
    "question": "Giá trị nhỏ nhất của hàm số y = 5cos x - 3 là:",
    "options": [
      "2",
      "-2",
      "-5",
      "-8"
    ],
    "correctIndex": 3,
    "hint": "Sử dụng -1 ≤ cos x ≤ 1.",
    "explanation": "Bước 1: Với mọi x ∈ ℝ, ta có -1 ≤ cos x ≤ 1.\nBước 2: Nhân 5 và trừ 3: -5 - 3 ≤ 5cos x - 3 ≤ 5 - 3.\nBước 3: Vậy -8 ≤ y ≤ 2, giá trị nhỏ nhất bằng -8."
  },
  {
    "id": "M11_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Lượng giác, Dãy số và Cấp số",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cho góc α thỏa mãn tan α = 3. Giá trị của cot α bằng:",
    "options": [
      "-3",
      "1/3",
      "3",
      "-1/3"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng hằng đẳng thức tan α · cot α = 1.",
    "explanation": "Bước 1: Với tan α ≠ 0, ta có hệ thức tan α · cot α = 1.\nBước 2: Suy ra cot α = 1 / tan α.\nBước 3: Thay tan α = 3 được cot α = 1/3."
  },
  {
    "id": "M11_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Lượng giác, Dãy số và Cấp số",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nghiệm của phương trình 2cos x + √2 = 0 là:",
    "options": [
      "x = 3π/4 + k2π (k ∈ ℤ)",
      "x = ±3π/4 + kπ (k ∈ ℤ)",
      "x = ±π/4 + k2π (k ∈ ℤ)",
      "x = ±3π/4 + k2π (k ∈ ℤ)"
    ],
    "correctIndex": 3,
    "hint": "Biến đổi về cos x = -√2/2 = cos(3π/4).",
    "explanation": "Bước 1: Phương trình tương đương cos x = -√2/2.\nBước 2: Viết -√2/2 = cos(3π/4).\nBước 3: Áp dụng công thức nghiệm cos x = cos α ta được x = ±3π/4 + k2π (k ∈ ℤ)."
  },
  {
    "id": "M11_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Lượng giác, Dãy số và Cấp số",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho cấp số cộng (uₙ) có u₁ = 7 và u₁₂ = 51. Công sai d của cấp số cộng đó là:",
    "options": [
      "3",
      "44/12",
      "5",
      "4"
    ],
    "correctIndex": 3,
    "hint": "Dùng công thức u₁₂ = u₁ + 11d.",
    "explanation": "Bước 1: Áp dụng u₁₂ = u₁ + 11d.\nBước 2: Thay số: 51 = 7 + 11d ⇔ 11d = 44.\nBước 3: Suy ra d = 4."
  },
  {
    "id": "M11_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Lượng giác, Dãy số và Cấp số",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho cấp số nhân (uₙ) có u₁ = 3 và q = -2. Số hạng u₅ bằng:",
    "options": [
      "-24",
      "48",
      "24",
      "-48"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng u₅ = u₁ · q⁴.",
    "explanation": "Bước 1: Ta có u₅ = u₁ · q⁴.\nBước 2: Thay u₁ = 3, q = -2: u₅ = 3 · (-2)⁴.\nBước 3: Vì (-2)⁴ = 16 nên u₅ = 3 · 16 = 48."
  },
  {
    "id": "M11_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Lượng giác, Dãy số và Cấp số",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tập xác định của hàm số y = cot(2x) là:",
    "options": [
      "ℝ \\ {π/2 + kπ, k ∈ ℤ}",
      "ℝ \\ {kπ, k ∈ ℤ}",
      "ℝ \\ {kπ/2, k ∈ ℤ}",
      "ℝ \\ {π/4 + kπ/2, k ∈ ℤ}"
    ],
    "correctIndex": 2,
    "hint": "cot(2x) xác định khi sin(2x) ≠ 0.",
    "explanation": "Bước 1: Hàm cot(2x) xác định khi sin(2x) ≠ 0.\nBước 2: Giải sin(2x) = 0 ⇔ 2x = kπ ⇔ x = kπ/2 (k ∈ ℤ).\nBước 3: Vậy tập xác định là ℝ \\ {kπ/2, k ∈ ℤ}."
  },
  {
    "id": "M11_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Lượng giác, Dãy số và Cấp số",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho sin α = 4/5 với 0 < α < π/2. Giá trị của sin 2α là:",
    "options": [
      "24/25",
      "7/25",
      "-24/25",
      "12/25"
    ],
    "correctIndex": 0,
    "hint": "Tính cos α > 0 rồi dùng sin 2α = 2sin α·cos α.",
    "explanation": "Bước 1: Vì 0 < α < π/2 nên cos α > 0. Ta có cos α = √(1 - (4/5)²) = 3/5.\nBước 2: Áp dụng công thức sin 2α = 2sin α·cos α.\nBước 3: Thay số: sin 2α = 2 · (4/5) · (3/5) = 24/25."
  },
  {
    "id": "M11_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Lượng giác, Dãy số và Cấp số",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tính tổng T = 2 + 5 + 8 + ... + 59 (tổng các số hạng của một cấp số cộng):",
    "options": [
      "600",
      "610",
      "590",
      "620"
    ],
    "correctIndex": 1,
    "hint": "Tìm số số hạng n từ công thức uₙ = u₁ + (n - 1)d rồi tính Sₙ.",
    "explanation": "Bước 1: Cấp số cộng có u₁ = 2, d = 3 và số hạng cuối uₙ = 59.\nBước 2: Từ 59 = 2 + (n - 1)·3 ⇒ n - 1 = 19 ⇒ n = 20.\nBước 3: Tổng T = 20 · (2 + 59) / 2 = 10 · 61 = 610."
  },
  {
    "id": "M11_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Lượng giác, Dãy số và Cấp số",
    "category": "exam",
    "difficulty": "hard",
    "question": "Số nghiệm của phương trình 2cos²x - 1 = 0 trên khoảng (0; 2π) là:",
    "options": [
      "3",
      "1",
      "4",
      "2"
    ],
    "correctIndex": 2,
    "hint": "Đưa về cos 2x = 0 rồi tìm x ∈ (0; 2π).",
    "explanation": "Bước 1: Sử dụng công thức cos 2x = 2cos²x - 1, phương trình trở thành cos 2x = 0.\nBước 2: Suy ra 2x = π/2 + kπ ⇔ x = π/4 + kπ/2 (k ∈ ℤ).\nBước 3: Trên (0; 2π), k ∈ {0; 1; 2; 3} cho 4 nghiệm: π/4, 3π/4, 5π/4, 7π/4."
  },
  {
    "id": "M11_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Lượng giác, Dãy số và Cấp số",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ba số theo thứ tự 2; a; b lập thành cấp số nhân, còn ba số a; b; 12 theo thứ tự lập thành cấp số cộng (với a, b > 0). Tổng a + b bằng:",
    "options": [
      "10",
      "8",
      "12",
      "14"
    ],
    "correctIndex": 2,
    "hint": "Lập hệ phương trình a² = 2b và a + 12 = 2b.",
    "explanation": "Bước 1: Từ tính chất cấp số nhân ta có a² = 2b; từ cấp số cộng có a + 12 = 2b.\nBước 2: Suy ra a² = a + 12 ⇔ a² - a - 12 = 0 ⇒ a = 4 (vì a > 0).\nBước 3: Thay a = 4 vào 2b = a² = 16 ⇒ b = 8. Vậy a + b = 4 + 8 = 12."
  },
  {
    "id": "M11_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của dãy số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giới hạn lim (1 / n²) khi n → +∞ bằng:",
    "options": [
      "+∞",
      "0",
      "1",
      "-∞"
    ],
    "correctIndex": 1,
    "hint": "Với k nguyên dương, lim (1 / nᵏ) = 0 khi n → +∞.",
    "explanation": "Bước 1: Áp dụng giới hạn cơ bản lim (1 / nᵏ) = 0 với k ∈ ℕ*.\nBước 2: Ở đây k = 2 > 0.\nBước 3: Vậy lim (1 / n²) = 0."
  },
  {
    "id": "M11_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của dãy số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các giới hạn sau, giới hạn nào bằng 0?",
    "options": [
      "lim (2/3)ⁿ",
      "lim (3/2)ⁿ",
      "lim (-3)ⁿ",
      "lim 2ⁿ"
    ],
    "correctIndex": 0,
    "hint": "Giới hạn lim qⁿ = 0 khi và chỉ khi |q| < 1.",
    "explanation": "Bước 1: Áp dụng định lí: lim qⁿ = 0 nếu |q| < 1.\nBước 2: Trong các cơ số trên, chỉ có |2/3| = 2/3 < 1.\nBước 3: Các dãy còn lại có |q| > 1 nên không tiến về 0. Vậy đáp án là lim (2/3)ⁿ."
  },
  {
    "id": "M11_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của dãy số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính giới hạn I = lim (3n - 2) / (n + 1) khi n → +∞:",
    "options": [
      "-2",
      "0",
      "1",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Chia cả tử và mẫu cho lũy thừa bậc cao nhất của n là n.",
    "explanation": "Bước 1: Chia cả tử và mẫu cho n: I = lim (3 - 2/n) / (1 + 1/n).\nBước 2: Khi n → +∞, ta có lim (2/n) = 0 và lim (1/n) = 0.\nBước 3: Vậy I = (3 - 0) / (1 + 0) = 3."
  },
  {
    "id": "M11_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của dãy số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính giới hạn L = lim (2n² + 5n - 1) / (4n² - 3) khi n → +∞:",
    "options": [
      "1/2",
      "2",
      "0",
      "1/4"
    ],
    "correctIndex": 0,
    "hint": "Chia cả tử và mẫu cho n².",
    "explanation": "Bước 1: Chia cả tử và mẫu cho n²: L = lim (2 + 5/n - 1/n²) / (4 - 3/n²).\nBước 2: Các số hạng 5/n, 1/n², 3/n² đều có giới hạn bằng 0 khi n → +∞.\nBước 3: Do đó L = 2 / 4 = 1/2."
  },
  {
    "id": "M11_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của dãy số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tổng của cấp số nhân lùi vô hạn có u₁ = 4 và công bội q = 1/2 là:",
    "options": [
      "8",
      "4",
      "6",
      "16"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức S = u₁ / (1 - q) với |q| < 1.",
    "explanation": "Bước 1: Kiểm tra |q| = 1/2 < 1 nên đây là cấp số nhân lùi vô hạn.\nBước 2: Áp dụng công thức S = u₁ / (1 - q) = 4 / (1 - 1/2).\nBước 3: Tính được S = 4 / (1/2) = 8."
  },
  {
    "id": "M11_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của dãy số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính giới hạn lim (3ⁿ + 2ⁿ) / (3ⁿ⁺¹ - 1) khi n → +∞:",
    "options": [
      "0",
      "2/3",
      "1/3",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Chia cả tử và mẫu cho 3ⁿ (cơ số lớn nhất).",
    "explanation": "Bước 1: Chia cả tử và mẫu cho 3ⁿ: [1 + (2/3)ⁿ] / [3 - (1/3)ⁿ].\nBước 2: Vì |2/3| < 1 và |1/3| < 1 nên lim (2/3)ⁿ = 0 và lim (1/3)ⁿ = 0.\nBước 3: Kết quả giới hạn bằng (1 + 0) / (3 - 0) = 1/3."
  },
  {
    "id": "M11_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của dãy số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giới hạn lim (n³ - 2n² + 5) khi n → +∞ bằng:",
    "options": [
      "0",
      "-∞",
      "+∞",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Đặt n³ làm nhân tử chung: n³(1 - 2/n + 5/n³).",
    "explanation": "Bước 1: Viết biểu thức dưới dạng n³(1 - 2/n + 5/n³).\nBước 2: Khi n → +∞, lim n³ = +∞ và lim (1 - 2/n + 5/n³) = 1 > 0.\nBước 3: Theo quy tắc giới hạn vô cực, tích có giới hạn là +∞."
  },
  {
    "id": "M11_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của dãy số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tính giới hạn K = lim [√(n² + 4n) - n] khi n → +∞:",
    "options": [
      "2",
      "4",
      "0",
      "+∞"
    ],
    "correctIndex": 0,
    "hint": "Nhân và chia với biểu thức liên hợp √(n² + 4n) + n.",
    "explanation": "Bước 1: Nhân liên hợp: K = lim (n² + 4n - n²) / [√(n² + 4n) + n] = lim 4n / [√(n² + 4n) + n].\nBước 2: Chia cả tử và mẫu cho n > 0: K = lim 4 / [√(1 + 4/n) + 1].\nBước 3: Khi n → +∞, K = 4 / (√1 + 1) = 4 / 2 = 2."
  },
  {
    "id": "M11_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của dãy số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biểu diễn số thập phân vô hạn tuần hoàn 0,(3) = 0,333... dưới dạng phân số tối giản:",
    "options": [
      "1/9",
      "1/3",
      "3/10",
      "3/11"
    ],
    "correctIndex": 1,
    "hint": "Viết 0,333... = 3/10 + 3/100 + 3/1000 + ... là tổng cấp số nhân lùi vô hạn.",
    "explanation": "Bước 1: Viết 0,(3) = 3/10 + 3/10² + 3/10³ + ... với u₁ = 3/10 và q = 1/10.\nBước 2: Áp dụng công thức S = u₁ / (1 - q) = (3/10) / (1 - 1/10).\nBước 3: Tính được S = (3/10) / (9/10) = 3/9 = 1/3."
  },
  {
    "id": "M11_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của dãy số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biết lim (an² + 3n - 1) / (2n² + n) = 5 khi n → +∞. Giá trị của tham số a là:",
    "options": [
      "5",
      "10",
      "3",
      "2,5"
    ],
    "correctIndex": 1,
    "hint": "Chia tử và mẫu cho n², giới hạn bằng a / 2.",
    "explanation": "Bước 1: Chia cả tử và mẫu cho n² ta được lim (a + 3/n - 1/n²) / (2 + 1/n) = a / 2.\nBước 2: Theo đề bài, giới hạn bằng 5 nên a / 2 = 5.\nBước 3: Giải ra được a = 10."
  },
  {
    "id": "M11_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của hàm số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính giới hạn lim (x² - 3x + 5) khi x → 2:",
    "options": [
      "3",
      "7",
      "1",
      "5"
    ],
    "correctIndex": 0,
    "hint": "Hàm đa thức xác định tại x = 2 nên thay trực tiếp x = 2 vào biểu thức.",
    "explanation": "Bước 1: Hàm số f(x) = x² - 3x + 5 liên tục trên ℝ.\nBước 2: Thay trực tiếp x = 2 vào f(x): 2² - 3·2 + 5.\nBước 3: Tính được 4 - 6 + 5 = 3."
  },
  {
    "id": "M11_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của hàm số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính giới hạn lim (x² - 9) / (x - 3) khi x → 3:",
    "options": [
      "0",
      "+∞",
      "6",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Đây là dạng vô định 0/0, phân tích tử thức thành (x - 3)(x + 3).",
    "explanation": "Bước 1: Phân tích tử thức: x² - 9 = (x - 3)(x + 3).\nBước 2: Với x ≠ 3, rút gọn nhân tử chung (x - 3) ta được biểu thức x + 3.\nBước 3: Thay x = 3 vào: lim (x + 3) = 3 + 3 = 6."
  },
  {
    "id": "M11_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của hàm số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính giới hạn lim (2x - 1) / (x + 2) khi x → +∞:",
    "options": [
      "2",
      "0",
      "-1/2",
      "1"
    ],
    "correctIndex": 0,
    "hint": "Chia cả tử và mẫu cho x.",
    "explanation": "Bước 1: Chia cả tử và mẫu cho x: lim (2 - 1/x) / (1 + 2/x).\nBước 2: Khi x → +∞ thì 1/x → 0 và 2/x → 0.\nBước 3: Giới hạn bằng (2 - 0) / (1 + 0) = 2."
  },
  {
    "id": "M11_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của hàm số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính giới hạn một bên lim (x + 3) / (x - 1) khi x → 1⁺:",
    "options": [
      "+∞",
      "4",
      "-∞",
      "0"
    ],
    "correctIndex": 0,
    "hint": "Khi x → 1⁺ thì tử tiến về 4 > 0 và mẫu tiến về 0⁺ (dương).",
    "explanation": "Bước 1: Khi x → 1⁺, tử thức x + 3 → 4 > 0.\nBước 2: Mẫu thức x - 1 → 0 và x - 1 > 0 với mọi x > 1.\nBước 3: Thương của số dương chia cho 0⁺ có giới hạn là +∞."
  },
  {
    "id": "M11_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của hàm số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính giới hạn lim [√(x + 3) - 2] / (x - 1) khi x → 1:",
    "options": [
      "1/2",
      "0",
      "4",
      "1/4"
    ],
    "correctIndex": 3,
    "hint": "Nhân cả tử và mẫu với biểu thức liên hợp √(x + 3) + 2.",
    "explanation": "Bước 1: Nhân liên hợp tử thức: [ (x + 3) - 4 ] / [ (x - 1)(√(x + 3) + 2) ] = (x - 1) / [ (x - 1)(√(x + 3) + 2) ].\nBước 2: Rút gọn (x - 1) với x ≠ 1 được 1 / [√(x + 3) + 2].\nBước 3: Thay x = 1 vào: 1 / (√4 + 2) = 1 / 4."
  },
  {
    "id": "M11_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của hàm số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giới hạn lim (5x - 1) / (x² + 1) khi x → -∞ bằng:",
    "options": [
      "+∞",
      "-∞",
      "0",
      "5"
    ],
    "correctIndex": 2,
    "hint": "Bậc của tử nhỏ hơn bậc của mẫu nên giới hạn khi x → ±∞ bằng 0.",
    "explanation": "Bước 1: Chia cả tử và mẫu cho x²: lim (5/x - 1/x²) / (1 + 1/x²).\nBước 2: Khi x → -∞, các số hạng 5/x, 1/x² đều tiến về 0.\nBước 3: Vậy giới hạn bằng 0 / 1 = 0."
  },
  {
    "id": "M11_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của hàm số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính giới hạn lim (x² - 4x + 3) / (x² - 1) khi x → 1:",
    "options": [
      "1",
      "0",
      "2",
      "-1"
    ],
    "correctIndex": 3,
    "hint": "Phân tích tử thành (x - 1)(x - 3) và mẫu thành (x - 1)(x + 1).",
    "explanation": "Bước 1: Phân tích tử và mẫu: (x - 1)(x - 3) / [(x - 1)(x + 1)].\nBước 2: Rút gọn (x - 1) khi x ≠ 1 được (x - 3) / (x + 1).\nBước 3: Thay x = 1 vào: (1 - 3) / (1 + 1) = -2 / 2 = -1."
  },
  {
    "id": "M11_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của hàm số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tính giới hạn lim [√(x² + 2x) + x] khi x → -∞:",
    "options": [
      "0",
      "-∞",
      "-1",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Nhân liên hợp, chú ý khi x → -∞ thì √(x²) = |x| = -x.",
    "explanation": "Bước 1: Nhân liên hợp: lim (x² + 2x - x²) / [√(x² + 2x) - x] = lim 2x / [√(x² + 2x) - x].\nBước 2: Với x < 0, √(x² + 2x) = -x·√(1 + 2/x), nên mẫu là -x[√(1 + 2/x) + 1].\nBước 3: Chia tử và mẫu cho x: lim 2 / [-(√(1 + 2/x) + 1)] = 2 / (-2) = -1."
  },
  {
    "id": "M11_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của hàm số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hàm số f(x) = { 2x + a nếu x ≥ 1; x² + 3 nếu x < 1 }. Tìm a để tồn tại lim f(x) khi x → 1:",
    "options": [
      "2",
      "1",
      "4",
      "0"
    ],
    "correctIndex": 0,
    "hint": "Tồn tại lim f(x) khi x → 1 khi và chỉ khi lim f(x) (x → 1⁺) = lim f(x) (x → 1⁻).",
    "explanation": "Bước 1: Tính giới hạn phải: lim (x → 1⁺) f(x) = 2(1) + a = 2 + a.\nBước 2: Tính giới hạn trái: lim (x → 1⁻) f(x) = 1² + 3 = 4.\nBước 3: Để giới hạn tồn tại thì 2 + a = 4 ⇔ a = 2."
  },
  {
    "id": "M11_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giới hạn của hàm số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biết lim (x² + ax + b) / (x - 2) = 5 khi x → 2 (với a, b ∈ ℝ). Giá trị của a + b bằng:",
    "options": [
      "-5",
      "1",
      "3",
      "-3"
    ],
    "correctIndex": 0,
    "hint": "Để giới hạn hữu hạn khi mẫu → 0 thì tử phải có nghiệm x = 2.",
    "explanation": "Bước 1: Vì mẫu (x - 2) → 0 khi x → 2 và giới hạn hữu hạn bằng 5, tử số phải triệt tiêu tại x = 2: 4 + 2a + b = 0 ⇒ b = -2a - 4.\nBước 2: Phân tích x² + ax - 2a - 4 = (x - 2)(x + a + 2). Rút gọn (x - 2) được lim (x + a + 2) = 4 + a = 5 ⇒ a = 1.\nBước 3: Thay a = 1 suy ra b = -2(1) - 4 = -6. Vậy a + b = 1 + (-6) = -5."
  },
  {
    "id": "M11_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số liên tục",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hàm số y = f(x) xác định trên khoảng (a; b) chứa x₀ được gọi là liên tục tại điểm x₀ khi nào?",
    "options": [
      "lim (x → x₀) f(x) = f(x₀)",
      "f(x₀) xác định",
      "lim (x → x₀) f(x) tồn tại hữu hạn",
      "lim (x → x₀⁺) f(x) = lim (x → x₀⁻) f(x)"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại định nghĩa hàm số liên tục tại một điểm.",
    "explanation": "Bước 1: Hàm số y = f(x) liên tục tại x₀ khi f(x₀) xác định.\nBước 2: Đồng thời giới hạn của f(x) khi x → x₀ phải tồn tại và bằng đúng giá trị f(x₀).\nBước 3: Tức là lim (x → x₀) f(x) = f(x₀)."
  },
  {
    "id": "M11_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số liên tục",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hàm số nào sau đây liên tục trên toàn bộ tập số thực ℝ?",
    "options": [
      "y = (x + 1) / (x - 2)",
      "y = √(x - 1)",
      "y = tan x",
      "y = x³ - 2x + 1"
    ],
    "correctIndex": 3,
    "hint": "Mọi hàm đa thức đều liên tục trên ℝ.",
    "explanation": "Bước 1: Hàm số y = x³ - 2x + 1 là hàm đa thức có tập xác định D = ℝ nên liên tục trên ℝ.\nBước 2: Hàm phân thức (x + 1)/(x - 2) gián đoạn tại x = 2; tan x gián đoạn tại π/2 + kπ.\nBước 3: Hàm √(x - 1) chỉ xác định và liên tục trên [1; +∞)."
  },
  {
    "id": "M11_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số liên tục",
    "category": "application",
    "difficulty": "medium",
    "question": "Hàm số f(x) = (x² + 1) / (x² - 4) gián đoạn tại những điểm nào?",
    "options": [
      "x = 2 và x = -2",
      "x = 2",
      "Không có điểm gián đoạn",
      "x = 4 và x = -4"
    ],
    "correctIndex": 0,
    "hint": "Hàm phân thức hữu tỉ liên tục trên từng khoảng xác định và gián đoạn tại điểm làm mẫu bằng 0.",
    "explanation": "Bước 1: Tìm điều kiện xác định của hàm số: x² - 4 ≠ 0.\nBước 2: Giải x² - 4 = 0 ta được x = 2 hoặc x = -2.\nBước 3: Vậy hàm số gián đoạn tại x = 2 và x = -2."
  },
  {
    "id": "M11_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số liên tục",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hàm số f(x) = { (x² - 4)/(x - 2) khi x ≠ 2; m khi x = 2 }. Tìm m để hàm số liên tục tại x = 2:",
    "options": [
      "m = 4",
      "m = -4",
      "m = 0",
      "m = 2"
    ],
    "correctIndex": 0,
    "hint": "Tính lim (x → 2) f(x) rồi cho bằng f(2) = m.",
    "explanation": "Bước 1: Với x ≠ 2, f(x) = (x - 2)(x + 2)/(x - 2) = x + 2.\nBước 2: Suy ra lim (x → 2) f(x) = 2 + 2 = 4.\nBước 3: Để hàm số liên tục tại x = 2 thì m = f(2) = 4."
  },
  {
    "id": "M11_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số liên tục",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm giá trị của k để hàm số f(x) = { 3x + k nếu x ≤ 1; x² + 5 nếu x > 1 } liên tục tại x = 1:",
    "options": [
      "k = 6",
      "k = 3",
      "k = 4",
      "k = 2"
    ],
    "correctIndex": 1,
    "hint": "Cho f(1) = lim (x → 1⁻) f(x) = lim (x → 1⁺) f(x).",
    "explanation": "Bước 1: Ta có f(1) = lim (x → 1⁻) f(x) = 3(1) + k = 3 + k.\nBước 2: Giới hạn phải lim (x → 1⁺) f(x) = 1² + 5 = 6.\nBước 3: Để liên tục tại x = 1 thì 3 + k = 6 ⇔ k = 3."
  },
  {
    "id": "M11_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số liên tục",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho phương trình x³ - 3x + 1 = 0. Khoảng nào dưới đây chắc chắn chứa ít nhất một nghiệm của phương trình?",
    "options": [
      "(2; 3)",
      "(1; 2)",
      "(-1; 0)",
      "(0; 1)"
    ],
    "correctIndex": 3,
    "hint": "Tính f(a)·f(b) < 0 tại hai đầu mút của từng khoảng.",
    "explanation": "Bước 1: Đặt f(x) = x³ - 3x + 1, hàm số liên tục trên ℝ.\nBước 2: Tính f(0) = 1 > 0 và f(1) = 1 - 3 + 1 = -1 < 0.\nBước 3: Vì f(0)·f(1) = -1 < 0 nên theo định lí giá trị trung gian, phương trình có ít nhất 1 nghiệm trong (0; 1)."
  },
  {
    "id": "M11_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số liên tục",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu hàm số y = f(x) liên tục trên đoạn [a; b] và f(a)·f(b) < 0 thì khẳng định nào sau đây đúng?",
    "options": [
      "Hàm số đồng biến trên (a; b)",
      "Phương trình f(x) = 0 có ít nhất một nghiệm thuộc (a; b)",
      "Phương trình f(x) = 0 có đúng một nghiệm thuộc (a; b)",
      "Phương trình f(x) = 0 vô nghiệm trên (a; b)"
    ],
    "correctIndex": 1,
    "hint": "Đây là nội dung hệ quả của định lí về giá trị trung gian.",
    "explanation": "Bước 1: Theo hệ quả định lí giá trị trung gian của hàm số liên tục trên [a; b].\nBước 2: Khi f(a) và f(b) trái dấu (f(a)·f(b) < 0), đồ thị cắt trục hoành ít nhất 1 lần trên (a; b).\nBước 3: Do đó phương trình f(x) = 0 có ít nhất một nghiệm thuộc khoảng (a; b)."
  },
  {
    "id": "M11_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số liên tục",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm a để hàm số f(x) = { [√(x + 1) - 1] / x khi x ≠ 0; a khi x = 0 } liên tục tại x = 0:",
    "options": [
      "a = 0",
      "a = 2",
      "a = 1/2",
      "a = 1"
    ],
    "correctIndex": 2,
    "hint": "Nhân liên hợp ở tử số để tính lim (x → 0) f(x).",
    "explanation": "Bước 1: Với x ≠ 0, nhân liên hợp: f(x) = (x + 1 - 1) / [x(√(x + 1) + 1)] = 1 / (√(x + 1) + 1).\nBước 2: Tính giới hạn: lim (x → 0) f(x) = 1 / (√1 + 1) = 1/2.\nBước 3: Để hàm số liên tục tại x = 0 thì a = f(0) = 1/2."
  },
  {
    "id": "M11_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số liên tục",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phương trình x⁵ - 5x - 1 = 0 có ít nhất bao nhiêu nghiệm thực trên đoạn [-2; 2]?",
    "options": [
      "3",
      "2",
      "1",
      "4"
    ],
    "correctIndex": 0,
    "hint": "Xét dấu f(x) tại các điểm -2, -1, 0, 1, 2.",
    "explanation": "Bước 1: Đặt f(x) = x⁵ - 5x - 1 liên tục trên ℝ. Tính f(-2) = -32 + 10 - 1 = -23 < 0; f(-1) = -1 + 5 - 1 = 3 > 0.\nBước 2: Tính f(0) = -1 < 0; f(2) = 32 - 10 - 1 = 21 > 0.\nBước 3: Vì f(-2)·f(-1) < 0, f(-1)·f(0) < 0 và f(0)·f(2) < 0 nên phương trình có ít nhất 3 nghiệm trên [-2; 2]."
  },
  {
    "id": "M11_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số liên tục",
    "category": "application",
    "difficulty": "medium",
    "question": "Hàm số y = (2x + 1) / (x² + 2x + 5) liên tục trên tập nào sau đây?",
    "options": [
      "(0; +∞)",
      "ℝ \\ {-1}",
      "ℝ",
      "(-∞; 5)"
    ],
    "correctIndex": 2,
    "hint": "Kiểm tra xem mẫu thức x² + 2x + 5 có nghiệm thực hay không.",
    "explanation": "Bước 1: Xét mẫu thức x² + 2x + 5 = (x + 1)² + 4 ≥ 4 > 0 với mọi x ∈ ℝ.\nBước 2: Hàm số có tập xác định là ℝ.\nBước 3: Vì là hàm phân thức hữu tỉ nên liên tục trên toàn bộ ℝ."
  },
  {
    "id": "M11_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm, đường thẳng và mặt phẳng trong không gian",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong không gian, có bao nhiêu mặt phẳng đi qua ba điểm không thẳng hàng cho trước?",
    "options": [
      "Đúng một",
      "Không có",
      "Vô số",
      "Hai"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại tiên đề xác định mặt phẳng trong hình học không gian.",
    "explanation": "Bước 1: Theo tính chất thừa nhận về cách xác định mặt phẳng.\nBước 2: Qua ba điểm phân biệt không thẳng hàng, ta xác định được một mặt phẳng.\nBước 3: Mặt phẳng đó là duy nhất, tức là có đúng một mặt phẳng."
  },
  {
    "id": "M11_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm, đường thẳng và mặt phẳng trong không gian",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu một đường thẳng đi qua hai điểm phân biệt thuộc một mặt phẳng (P) thì:",
    "options": [
      "Đường thẳng chỉ có 2 điểm chung với (P)",
      "Đường thẳng cắt (P) tại hai điểm",
      "Mọi điểm của đường thẳng đều nằm trong (P)",
      "Đường thẳng song song với (P)"
    ],
    "correctIndex": 2,
    "hint": "Đây là tính chất thừa nhận thứ 3 trong hình học không gian.",
    "explanation": "Bước 1: Nếu một đường thẳng có hai điểm phân biệt cùng thuộc mặt phẳng (P).\nBước 2: Thì đường thẳng đó nằm hoàn toàn trong mặt phẳng (P).\nBước 3: Tức là mọi điểm của đường thẳng đều thuộc (P)."
  },
  {
    "id": "M11_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm, đường thẳng và mặt phẳng trong không gian",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hình chóp tam giác (tứ diện) ABCD có tất cả bao nhiêu mặt?",
    "options": [
      "4 mặt",
      "5 mặt",
      "6 mặt",
      "3 mặt"
    ],
    "correctIndex": 0,
    "hint": "Tứ diện có 4 đỉnh không đồng phẳng, mỗi 3 đỉnh tạo thành một mặt.",
    "explanation": "Bước 1: Tứ diện ABCD gồm 4 đỉnh A, B, C, D.\nBước 2: Các mặt của tứ diện là (ABC), (ABD), (ACD) và (BCD).\nBước 3: Vậy tứ diện có 4 mặt (đều là các tam giác)."
  },
  {
    "id": "M11_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm, đường thẳng và mặt phẳng trong không gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có đáy ABCD là hình bình hành. Giao tuyến của hai mặt phẳng (SAC) và (SBD) là:",
    "options": [
      "SO (với O là giao điểm của AC và BD)",
      "SC",
      "SA",
      "AC"
    ],
    "correctIndex": 0,
    "hint": "Tìm hai điểm chung phân biệt của hai mặt phẳng (SAC) và (SBD).",
    "explanation": "Bước 1: Điểm S là điểm chung thứ nhất của (SAC) và (SBD).\nBước 2: Trong mặt phẳng đáy (ABCD), gọi O = AC ∩ BD. Khi đó O ∈ AC ⊂ (SAC) và O ∈ BD ⊂ (SBD) nên O là điểm chung thứ hai.\nBước 3: Vậy giao tuyến của (SAC) và (SBD) là đường thẳng SO."
  },
  {
    "id": "M11_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm, đường thẳng và mặt phẳng trong không gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tứ diện ABCD. Gọi M, N lần lượt là trung điểm của AB và AC. Điểm chung của hai mặt phẳng (BCD) và (DMN) là:",
    "options": [
      "Điểm A",
      "Điểm D",
      "Điểm N",
      "Điểm M"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra xem đỉnh nào nằm trong cả hai mặt phẳng (BCD) và (DMN).",
    "explanation": "Bước 1: Ta thấy điểm D thuộc mặt phẳng (BCD) và D cũng thuộc mặt phẳng (DMN).\nBước 2: Trong (ABC), MN ∥ BC nên MN không cắt BC.\nBước 3: Do đó D là một điểm chung của (BCD) và (DMN)."
  },
  {
    "id": "M11_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm, đường thẳng và mặt phẳng trong không gian",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bốn điểm không đồng phẳng tạo thành tối đa bao nhiêu mặt phẳng phân biệt?",
    "options": [
      "6",
      "3",
      "4",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Cứ 3 điểm trong 4 điểm không đồng phẳng xác định một mặt phẳng.",
    "explanation": "Bước 1: Vì 4 điểm không đồng phẳng nên không có 3 điểm nào thẳng hàng.\nBước 2: Số cách chọn 3 điểm từ 4 điểm là C(4, 3) = 4.\nBước 3: Vậy tạo thành 4 mặt phẳng phân biệt."
  },
  {
    "id": "M11_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm, đường thẳng và mặt phẳng trong không gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có đáy là tứ giác lồi ABCD với AB cắt CD tại E. Giao tuyến của hai mặt phẳng (SAB) và (SCD) là:",
    "options": [
      "SE",
      "SA",
      "BD",
      "SC"
    ],
    "correctIndex": 0,
    "hint": "Tìm hai điểm chung của (SAB) và (SCD), trong đó điểm thứ hai là giao điểm của AB và CD.",
    "explanation": "Bước 1: S là điểm chung thứ nhất của (SAB) và (SCD).\nBước 2: Vì E = AB ∩ CD nên E ∈ AB ⊂ (SAB) và E ∈ CD ⊂ (SCD), suy ra E là điểm chung thứ hai.\nBước 3: Vậy giao tuyến của (SAB) và (SCD) là đường thẳng SE."
  },
  {
    "id": "M11_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm, đường thẳng và mặt phẳng trong không gian",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hình chóp S.ABCD có đáy là hình thang (AB ∥ CD, AB > CD). Giao tuyến của (SAD) và (SBC) là:",
    "options": [
      "SI (với I là giao điểm của AD và BC)",
      "SO (O là giao điểm AC và BD)",
      "SC",
      "Đường thẳng qua S song song với AB"
    ],
    "correctIndex": 0,
    "hint": "Trong mặt phẳng đáy (ABCD), hai cạnh bên AD và BC của hình thang không song song nên cắt nhau.",
    "explanation": "Bước 1: S là điểm chung thứ nhất của (SAD) và (SBC).\nBước 2: Trong (ABCD), vì ABCD là hình thang có AB ∥ CD nên hai cạnh bên AD và BC cắt nhau tại điểm I.\nBước 3: Khi đó I ∈ (SAD) ∩ (SBC), nên giao tuyến của (SAD) và (SBC) là SI."
  },
  {
    "id": "M11_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm, đường thẳng và mặt phẳng trong không gian",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho tứ diện ABCD. Gọi I, J lần lượt là trung điểm của AD và BC. Giao tuyến của hai mặt phẳng (IBC) và (JAD) là:",
    "options": [
      "Đường thẳng AD",
      "Đường thẳng IJ",
      "Đường thẳng AB",
      "Đường thẳng CD"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra hai điểm I và J có thuộc cả hai mặt phẳng hay không.",
    "explanation": "Bước 1: Ta có I ∈ AD ⊂ (JAD) và I ∈ (IBC) nên I là điểm chung thứ nhất.\nBước 2: Tương tự J ∈ BC ⊂ (IBC) và J ∈ (JAD) nên J là điểm chung thứ hai.\nBước 3: Do I ≠ J, giao tuyến của (IBC) và (JAD) là đường thẳng IJ."
  },
  {
    "id": "M11_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm, đường thẳng và mặt phẳng trong không gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có đáy là tứ giác ABCD. Một mặt phẳng (P) cắt các cạnh SA, SB, SC, SD lần lượt tại A', B', C', D' (không trùng đỉnh). Thiết diện tạo bởi (P) và hình chóp là:",
    "options": [
      "Tứ giác A'B'C'D'",
      "Ngũ giác",
      "Hình bình hành",
      "Tam giác A'B'C'"
    ],
    "correctIndex": 0,
    "hint": "Mặt phẳng (P) cắt 4 mặt bên của hình chóp theo 4 đoạn giao tuyến khép kín.",
    "explanation": "Bước 1: Mặt phẳng (P) cắt mặt (SAB) theo đoạn A'B', (SBC) theo B'C', (SCD) theo C'D', (SDA) theo D'A'.\nBước 2: Bốn đoạn giao tuyến này nối tiếp khép kín thành một đa giác có 4 cạnh.\nBước 3: Vậy thiết diện là tứ giác A'B'C'D'."
  },
  {
    "id": "M11_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hai đường thẳng chéo nhau và hai đường thẳng song song",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong không gian, hai đường thẳng không có điểm chung và không cùng nằm trong một mặt phẳng gọi là:",
    "options": [
      "Hai đường thẳng trùng nhau",
      "Hai đường thẳng cắt nhau",
      "Hai đường thẳng song song",
      "Hai đường thẳng chéo nhau"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt định nghĩa hai đường thẳng song song và hai đường thẳng chéo nhau.",
    "explanation": "Bước 1: Hai đường thẳng đồng phẳng không có điểm chung là hai đường thẳng song song.\nBước 2: Nếu hai đường thẳng không cùng nằm trong bất kì mặt phẳng nào (không đồng phẳng).\nBước 3: Chúng được gọi là hai đường thẳng chéo nhau."
  },
  {
    "id": "M11_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hai đường thẳng chéo nhau và hai đường thẳng song song",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho tứ diện ABCD. Cặp đường thẳng nào sau đây chéo nhau?",
    "options": [
      "AB và AC",
      "AC và AD",
      "AB và CD",
      "AB và BC"
    ],
    "correctIndex": 2,
    "hint": "Hai đường thẳng chéo nhau trong tứ diện là hai cạnh đối diện không có đỉnh chung.",
    "explanation": "Bước 1: Các cặp (AB, AC), (AB, BC), (AC, AD) đều có chung một đỉnh nên chúng cắt nhau.\nBước 2: Hai cạnh đối diện AB và CD không có điểm chung và 4 điểm A, B, C, D không đồng phẳng.\nBước 3: Do đó AB và CD chéo nhau."
  },
  {
    "id": "M11_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hai đường thẳng chéo nhau và hai đường thẳng song song",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong không gian, cho hai đường thẳng phân biệt a, b cùng song song với đường thẳng c. Khẳng định nào đúng?",
    "options": [
      "a trùng b",
      "a chéo b",
      "a song song với b",
      "a cắt b"
    ],
    "correctIndex": 2,
    "hint": "Tính chất bắc cầu của quan hệ song song trong không gian.",
    "explanation": "Bước 1: Theo định lí về tính chất bắc cầu trong không gian.\nBước 2: Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau.\nBước 3: Vậy a ∥ b."
  },
  {
    "id": "M11_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hai đường thẳng chéo nhau và hai đường thẳng song song",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có đáy ABCD là hình bình hành. Giao tuyến của hai mặt phẳng (SAB) và (SCD) là đường thẳng d thỏa mãn:",
    "options": [
      "d đi qua S và song song với AD",
      "d đi qua S và cắt AB",
      "d trùng với đường thẳng AC",
      "d đi qua S và song song với AB, CD"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng định lí về giao tuyến của hai mặt phẳng chứa hai đường thẳng song song.",
    "explanation": "Bước 1: Hai mặt phẳng (SAB) và (SCD) có điểm chung S.\nBước 2: Lại có AB ⊂ (SAB), CD ⊂ (SCD) và AB ∥ CD.\nBước 3: Theo định lí, giao tuyến d của (SAB) và (SCD) đi qua S và song song với AB, CD."
  },
  {
    "id": "M11_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hai đường thẳng chéo nhau và hai đường thẳng song song",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tứ diện ABCD. Gọi M, N lần lượt là trung điểm của AB và AD. Khẳng định nào đúng về đường thẳng MN?",
    "options": [
      "MN song song với BD",
      "MN chéo nhau với BD",
      "MN song song với CD",
      "MN cắt BD"
    ],
    "correctIndex": 0,
    "hint": "Xét tam giác ABD có MN là đường trung bình.",
    "explanation": "Bước 1: Trong mặt phẳng (ABD), M là trung điểm AB và N là trung điểm AD.\nBước 2: Suy ra MN là đường trung bình của tam giác ABD.\nBước 3: Do đó MN ∥ BD."
  },
  {
    "id": "M11_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hai đường thẳng chéo nhau và hai đường thẳng song song",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình lăng trụ tam giác ABC.A'B'C'. Cặp đường thẳng nào sau đây song song với nhau?",
    "options": [
      "BC' và AA'",
      "AA' và BB'",
      "AB' và A'C",
      "AC và B'C'"
    ],
    "correctIndex": 1,
    "hint": "Các cạnh bên của hình lăng trụ đôi một song song và bằng nhau.",
    "explanation": "Bước 1: Trong hình lăng trụ ABC.A'B'C', các mặt bên ABB'A', BCC'B', CAA'C' là các hình bình hành.\nBước 2: Do đó các cạnh bên AA', BB', CC' song song và bằng nhau.\nBước 3: Vậy AA' ∥ BB'."
  },
  {
    "id": "M11_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hai đường thẳng chéo nhau và hai đường thẳng song song",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến đó:",
    "options": [
      "Luôn đôi một song song",
      "Luôn đồng quy tại một điểm",
      "Đôi một chéo nhau",
      "Hoặc đôi một song song, hoặc đồng quy tại một điểm"
    ],
    "correctIndex": 3,
    "hint": "Đây là nội dung Định lí ba đường giao tuyến.",
    "explanation": "Bước 1: Theo Định lí về giao tuyến của ba mặt phẳng (Định lí ba đường giao tuyến).\nBước 2: Nếu ba mặt phẳng cắt nhau theo ba giao tuyến phân biệt.\nBước 3: Thì ba giao tuyến đó hoặc đôi một song song, hoặc cùng đi qua một điểm (đồng quy)."
  },
  {
    "id": "M11_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hai đường thẳng chéo nhau và hai đường thẳng song song",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho tứ diện ABCD. Gọi M, N, P, Q lần lượt là trung điểm của AB, BC, CD, DA. Tứ giác MNPQ là hình gì?",
    "options": [
      "Hình vuông",
      "Hình bình hành",
      "Hình thang không cân",
      "Tứ giác không có cặp cạnh song song"
    ],
    "correctIndex": 1,
    "hint": "Chứng minh MN ∥ PQ và MN = PQ (cùng song song và bằng 1/2 AC).",
    "explanation": "Bước 1: Trong ΔABC, MN là đường trung bình nên MN ∥ AC và MN = AC/2.\nBước 2: Trong ΔADC, PQ là đường trung bình nên PQ ∥ AC và PQ = AC/2.\nBước 3: Suy ra MN ∥ PQ và MN = PQ, vậy tứ giác MNPQ là hình bình hành."
  },
  {
    "id": "M11_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hai đường thẳng chéo nhau và hai đường thẳng song song",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hình chóp S.ABCD có đáy ABCD là hình thang (AD ∥ BC, AD = 2BC). Gọi M là trung điểm của SA. Mặt phẳng (MBC) cắt SD tại N. Tỉ số SN / SD bằng:",
    "options": [
      "1/2",
      "2/3",
      "1/4",
      "1/3"
    ],
    "correctIndex": 0,
    "hint": "Tìm giao tuyến của (MBC) và (SAD) đi qua M và song song với BC, AD.",
    "explanation": "Bước 1: Ta có M là điểm chung của (MBC) và (SAD); lại có BC ⊂ (MBC), AD ⊂ (SAD) và BC ∥ AD.\nBước 2: Do đó giao tuyến của (MBC) và (SAD) là đường thẳng qua M song song với AD, cắt SD tại N.\nBước 3: Trong ΔSAD, MN ∥ AD và M là trung điểm SA nên N là trung điểm SD, tức SN/SD = 1/2."
  },
  {
    "id": "M11_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hai đường thẳng chéo nhau và hai đường thẳng song song",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình hộp ABCD.A'B'C'D'. Đường thẳng A'B' song song với bao nhiêu cạnh khác của hình hộp?",
    "options": [
      "1 cạnh",
      "3 cạnh",
      "2 cạnh",
      "4 cạnh"
    ],
    "correctIndex": 1,
    "hint": "Liệt kê các cạnh song song với A'B' trong hai đáy và các mặt bên.",
    "explanation": "Bước 1: Trong mặt phẳng (A'B'C'D'), A'B' ∥ C'D'.\nBước 2: Trong mặt phẳng (ABB'A'), A'B' ∥ AB. Mặt khác AB ∥ CD nên A'B' ∥ CD.\nBước 3: Vậy A'B' song song với 3 cạnh khác là C'D', AB và CD."
  },
  {
    "id": "M11_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Đường thẳng và mặt phẳng song song",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đường thẳng d không nằm trong mặt phẳng (P). Điều kiện đủ để d song song với (P) là:",
    "options": [
      "d không cắt một đường thẳng nằm trong (P)",
      "d song song với một đường thẳng a nằm trong (P)",
      "d song song với một đường thẳng cắt (P)",
      "d và (P) có một điểm chung"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại dấu hiệu nhận biết đường thẳng song song với mặt phẳng.",
    "explanation": "Bước 1: Theo định lí điều kiện đường thẳng song song với mặt phẳng.\nBước 2: Nếu đường thẳng d không nằm trong (P) và song song với một đường thẳng a nằm trong (P).\nBước 3: Thì đường thẳng d song song với mặt phẳng (P)."
  },
  {
    "id": "M11_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Đường thẳng và mặt phẳng song song",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho đường thẳng a song song với mặt phẳng (P). Mặt phẳng (Q) chứa a và cắt (P) theo giao tuyến b. Vị trí tương đối của a và b là:",
    "options": [
      "a trùng b",
      "a chéo b",
      "a song song với b",
      "a cắt b"
    ],
    "correctIndex": 2,
    "hint": "Đây là định lí tính chất cơ bản của đường thẳng song song mặt phẳng.",
    "explanation": "Bước 1: Vì a ∥ (P) nên a và (P) không có điểm chung, suy ra a và b (nằm trong (P)) không có điểm chung.\nBước 2: Mặt khác a và b cùng nằm trong mặt phẳng (Q).\nBước 3: Hai đường thẳng đồng phẳng không có điểm chung nên a ∥ b."
  },
  {
    "id": "M11_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Đường thẳng và mặt phẳng song song",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tứ diện ABCD. Gọi G là trọng tâm tam giác ABC, M là điểm trên cạnh BC sao cho BM = 2MC. Đường thẳng MG song song với mặt phẳng nào sau đây?",
    "options": [
      "(ABD)",
      "Không song song với mặt nào chứa đỉnh D",
      "(BCD)",
      "(ACD)"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra tỉ số vị trí của G và M trong tam giác ABC. Chú ý: nếu gọi N là trung điểm BC thì AG/AN = 2/3.",
    "explanation": "Bước 1: Gọi N là trung điểm BC, ta có AG/AN = 2/3. Vì BM = 2MC nên M không trùng N.\nBước 2: Đường thẳng MG nằm trong (ABC) cắt cả AB, BC, AC (do không song song với cạnh nào của ΔABC).\nBước 3: Vì MG cắt cả AB, AC, BC nên MG cắt cả (ABD), (ACD), (BCD), không song song với mặt nào chứa đỉnh D."
  },
  {
    "id": "M11_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Đường thẳng và mặt phẳng song song",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có đáy ABCD là hình bình hành. Gọi M, N lần lượt là trung điểm của SA và SD. Đường thẳng MN song song với mặt phẳng nào dưới đây?",
    "options": [
      "(SAD)",
      "(SAB)",
      "(SCD)",
      "(SBC)"
    ],
    "correctIndex": 3,
    "hint": "MN là đường trung bình của ΔSAD nên MN ∥ AD, mà AD ∥ BC.",
    "explanation": "Bước 1: Trong ΔSAD, MN là đường trung bình nên MN ∥ AD.\nBước 2: Vì ABCD là hình bình hành nên AD ∥ BC, suy ra MN ∥ BC.\nBước 3: Vì MN không nằm trong (SBC) và BC ⊂ (SBC) nên MN ∥ (SBC)."
  },
  {
    "id": "M11_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Đường thẳng và mặt phẳng song song",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tứ diện ABCD. Gọi I, J lần lượt là trọng tâm của các tam giác ABC và ABD. Đường thẳng IJ song song với mặt phẳng nào?",
    "options": [
      "(ABC)",
      "Không song song với mặt nào",
      "(ABD)",
      "(BCD) và (ACD)"
    ],
    "correctIndex": 3,
    "hint": "Gọi M là trung điểm AB, xét tỉ số MI/MC = MJ/MD = 1/3 trong tam giác MCD.",
    "explanation": "Bước 1: Gọi M là trung điểm AB. Theo tính chất trọng tâm, MI/MC = 1/3 và MJ/MD = 1/3.\nBước 2: Theo định lí Thalès đảo trong ΔMCD, ta có IJ ∥ CD.\nBước 3: Vì CD là giao tuyến của (BCD) và (ACD), và IJ không nằm trong hai mặt này nên IJ ∥ (BCD) và IJ ∥ (ACD)."
  },
  {
    "id": "M11_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Đường thẳng và mặt phẳng song song",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hai đường thẳng chéo nhau a và b. Có bao nhiêu mặt phẳng chứa đường thẳng a và song song với đường thẳng b?",
    "options": [
      "Đúng một",
      "Không có",
      "Vô số",
      "Hai"
    ],
    "correctIndex": 0,
    "hint": "Lấy một điểm trên a, kẻ đường thẳng b' ∥ b thì mặt phẳng (a, b') là duy nhất.",
    "explanation": "Bước 1: Lấy điểm M ∈ a, qua M dựng đường thẳng b' ∥ b.\nBước 2: Hai đường thẳng cắt nhau a và b' xác định duy nhất một mặt phẳng (P).\nBước 3: Mặt phẳng (P) chứa a và song song với b (vì chứa b' ∥ b). Vậy có đúng một mặt phẳng."
  },
  {
    "id": "M11_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Đường thẳng và mặt phẳng song song",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có đáy là hình thang (AD ∥ BC). Gọi O là giao điểm của AC và BD, I là trung điểm của SC. Mặt phẳng (α) qua O và song song với SA, BC cắt SB tại K. Khẳng định nào đúng?",
    "options": [
      "OK song song với BC",
      "Mặt phẳng (α) cắt AD",
      "IK song song với BC",
      "OK song song với SA không đúng, mà giao tuyến với (ABCD) qua O song song BC"
    ],
    "correctIndex": 3,
    "hint": "Vì (α) ∥ BC nên (α) cắt (ABCD) theo giao tuyến qua O song song với BC, cắt AB tại E và CD tại F.",
    "explanation": "Bước 1: Vì (α) chứa O ∈ (ABCD) và (α) ∥ BC nên giao tuyến của (α) và (ABCD) là đường thẳng d qua O song song với BC.\nBước 2: Đường thẳng d nằm trong (ABCD) và song song với hai đáy AD, BC của hình thang nên cắt hai cạnh bên AB, CD.\nBước 3: Vậy (α) cắt mặt phẳng (ABCD) theo giao tuyến qua O song song với BC."
  },
  {
    "id": "M11_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Đường thẳng và mặt phẳng song song",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hình chóp S.ABCD có đáy là hình thang (AD ∥ BC, AD > BC). Gọi M là điểm trên cạnh AB (M khác A, B). Mặt phẳng (P) đi qua M và song song với (SAD) cắt CD, SC, SB lần lượt tại N, P, Q. Tứ giác MNPQ là hình gì?",
    "options": [
      "Tam giác",
      "Hình chữ nhật",
      "Hình bình hành",
      "Hình thang"
    ],
    "correctIndex": 3,
    "hint": "Vì (P) ∥ (SAD) nên MN ∥ AD và PQ ∥ SA? Không, giao tuyến của (P) với (ABCD) là MN ∥ AD, với (SBC) là PQ ∥ BC.",
    "explanation": "Bước 1: Vì (P) ∥ (SAD), giao tuyến của (P) và (ABCD) qua M song song với AD (cắt CD tại N), suy ra MN ∥ AD.\nBước 2: Vì AD ∥ BC và BC ⊂ (SBC), giao tuyến của (P) và (SBC) là PQ ∥ BC, suy ra PQ ∥ MN.\nBước 3: Mặt khác MQ cắt NP (do hai mặt bên (SAB) và (SCD) cắt nhau), nên tứ giác MNPQ là hình thang."
  },
  {
    "id": "M11_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Đường thẳng và mặt phẳng song song",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho tứ diện ABCD. Gọi M là trung điểm của AB. Mặt phẳng (P) qua M và song song với AC, BD cắt các cạnh BC, CD, DA lần lượt tại N, P, Q. Chu vi tứ giác MNPQ biết AC = 6, BD = 8 là:",
    "options": [
      "14",
      "10",
      "28",
      "7"
    ],
    "correctIndex": 0,
    "hint": "Chứng minh MNPQ là hình bình hành có các cạnh bằng AC/2 và BD/2.",
    "explanation": "Bước 1: Vì (P) ∥ AC nên MN ∥ AC và PQ ∥ AC. M là trung điểm AB nên N là trung điểm BC, suy ra MN = AC/2 = 3.\nBước 2: Tương tự (P) ∥ BD nên MQ ∥ BD và NP ∥ BD. Do đó MQ = NP = BD/2 = 4.\nBước 3: Chu vi tứ giác MNPQ là 2(MN + MQ) = 2(3 + 4) = 14."
  },
  {
    "id": "M11_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Đường thẳng và mặt phẳng song song",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hai đường thẳng song song a và b. Nếu một mặt phẳng (P) song song với a và cắt b thì khẳng định nào đúng? (Thực tế không thể xảy ra trường hợp này nếu (P) ∥ a và b ∥ a? Không, nếu b ∥ a mà (P) cắt b thì (P) phải cắt a!)",
    "options": [
      "(P) song song với b",
      "Không tồn tại trường hợp đó vì nếu (P) cắt b và a ∥ b thì (P) cũng cắt a",
      "a nằm trong (P)",
      "(P) chứa b"
    ],
    "correctIndex": 1,
    "hint": "Nếu a ∥ b và một mặt phẳng cắt đường thẳng này thì nó cũng cắt đường thẳng kia.",
    "explanation": "Bước 1: Theo tính chất, nếu hai đường thẳng a và b song song với nhau.\nBước 2: Một mặt phẳng (P) cắt b tại điểm I thì (P) cũng phải cắt a.\nBước 3: Do đó không thể có chuyện (P) vừa song song với a lại vừa cắt b."
  },
  {
    "id": "M11_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hai mặt phẳng song song & Định lí Thalès",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu mặt phẳng (P) chứa hai đường thẳng cắt nhau a, b và cả hai đường thẳng này đều song song với mặt phẳng (Q) thì:",
    "options": [
      "(P) cắt (Q)",
      "(P) trùng (Q)",
      "(P) song song với (Q)",
      "(P) vuông góc với (Q)"
    ],
    "correctIndex": 2,
    "hint": "Đây là định lí dấu hiệu nhận biết hai mặt phẳng song song.",
    "explanation": "Bước 1: Hai đường thẳng a, b cắt nhau cùng nằm trong mặt phẳng (P).\nBước 2: Cả a và b đều song song với mặt phẳng (Q).\nBước 3: Theo định lí nhận biết hai mặt phẳng song song, ta kết luận (P) ∥ (Q)."
  },
  {
    "id": "M11_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hai mặt phẳng song song & Định lí Thalès",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hai mặt phẳng song song (P) và (Q). Một mặt phẳng (R) cắt (P) theo giao tuyến a và cắt (Q) theo giao tuyến b. Vị trí tương đối của a và b là:",
    "options": [
      "a song song với b",
      "a chéo b",
      "a vuông góc b",
      "a cắt b"
    ],
    "correctIndex": 0,
    "hint": "Hai mặt phẳng song song bị cắt bởi mặt phẳng thứ ba cho hai giao tuyến song song.",
    "explanation": "Bước 1: Vì (P) ∥ (Q) nên a ⊂ (P) và b ⊂ (Q) không có điểm chung.\nBước 2: Lại có a và b cùng nằm trong mặt phẳng (R).\nBước 3: Vậy a và b song song với nhau."
  },
  {
    "id": "M11_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hai mặt phẳng song song & Định lí Thalès",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình hộp ABCD.A'B'C'D'. Mặt phẳng (AB'D') song song với mặt phẳng nào sau đây?",
    "options": [
      "(BC'D)",
      "(ACD')",
      "(BDD'B')",
      "(A'BC')"
    ],
    "correctIndex": 0,
    "hint": "Chứng minh AB' ∥ DC' và AD' ∥ BC' (hoặc B'D' ∥ BD).",
    "explanation": "Bước 1: Trong hình hộp, AB'D'C là tứ diện có B'D' ∥ BD (vì BB'D'D là hình bình hành).\nBước 2: Lại có AD'C'B là hình bình hành nên AD' ∥ BC'.\nBước 3: Hai đường thẳng cắt nhau B'D', AD' trong (AB'D') lần lượt song song với BD, BC' trong (BC'D) nên (AB'D') ∥ (BC'D)."
  },
  {
    "id": "M11_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hai mặt phẳng song song & Định lí Thalès",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có đáy ABCD là hình bình hành tâm O. Gọi M, N lần lượt là trung điểm của SA và SD. Mặt phẳng (OMN) song song với mặt phẳng nào?",
    "options": [
      "(SCD)",
      "(SAB)",
      "(SBC)",
      "(ABCD)"
    ],
    "correctIndex": 2,
    "hint": "Chứng minh MN ∥ BC và OM ∥ SC.",
    "explanation": "Bước 1: Trong ΔSAD, MN là đường trung bình nên MN ∥ AD ∥ BC.\nBước 2: Trong ΔSAC, O là trung điểm AC và M là trung điểm SA nên OM ∥ SC.\nBước 3: Vì MN, OM cắt nhau trong (OMN) và song song với BC, SC trong (SBC) nên (OMN) ∥ (SBC)."
  },
  {
    "id": "M11_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hai mặt phẳng song song & Định lí Thalès",
    "category": "theory",
    "difficulty": "easy",
    "question": "Qua một điểm nằm ngoài một mặt phẳng cho trước, có bao nhiêu mặt phẳng song song với mặt phẳng đó?",
    "options": [
      "Hai",
      "Không có",
      "Vô số",
      "Đúng một"
    ],
    "correctIndex": 3,
    "hint": "Tương tự tiên đề Euclid trong không gian cho điểm và mặt phẳng.",
    "explanation": "Bước 1: Theo tính chất thừa nhận (hệ quả của định lí hai mặt phẳng song song).\nBước 2: Qua một điểm nằm ngoài mặt phẳng (P).\nBước 3: Có duy nhất một mặt phẳng song song với (P)."
  },
  {
    "id": "M11_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hai mặt phẳng song song & Định lí Thalès",
    "category": "application",
    "difficulty": "medium",
    "question": "Ba mặt phẳng đôi một song song (P), (Q), (R) chắn trên hai cát tuyến d₁, d₂ lần lượt các đoạn AB, BC và A'B', B'C'. Biết AB = 4 cm, BC = 6 cm, A'B' = 6 cm. Độ dài đoạn B'C' bằng:",
    "options": [
      "12 cm",
      "8 cm",
      "4 cm",
      "9 cm"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng định lí Thalès trong không gian: AB / BC = A'B' / B'C'.",
    "explanation": "Bước 1: Theo định lí Thalès trong không gian, ba mặt phẳng song song chắn trên hai cát tuyến các đoạn thẳng tương ứng tỉ lệ.\nBước 2: Ta có AB / BC = A'B' / B'C' ⇔ 4 / 6 = 6 / B'C'.\nBước 3: Suy ra B'C' = (6 · 6) / 4 = 9 cm."
  },
  {
    "id": "M11_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hai mặt phẳng song song & Định lí Thalès",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong phép chiếu song song lên mặt phẳng (P) theo phương l (l không song song với (P)), hình chiếu của hai đường thẳng song song (không cùng phương với l) là:",
    "options": [
      "Luôn là hai đường thẳng cắt nhau",
      "Luôn là hai đường thẳng vuông góc",
      "Hai điểm phân biệt",
      "Hai đường thẳng song song hoặc trùng nhau"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại tính chất cơ bản của phép chiếu song song.",
    "explanation": "Bước 1: Phép chiếu song song bảo toàn tính thẳng hàng và quan hệ song song của các đường thẳng không song song với phương chiếu.\nBước 2: Nếu mặt phẳng chứa hai đường thẳng song song đó cũng song song với phương chiếu l thì hình chiếu của chúng trùng nhau.\nBước 3: Trường hợp còn lại hình chiếu của chúng song song. Vậy hình chiếu song song hoặc trùng nhau."
  },
  {
    "id": "M11_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hai mặt phẳng song song & Định lí Thalès",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho tứ diện ABCD. Gọi G₁, G₂, G₃ lần lượt là trọng tâm các tam giác ABC, ACD, ABD. Mặt phẳng (G₁G₂G₃) song song với mặt phẳng nào?",
    "options": [
      "(BCD)",
      "(ABD)",
      "(ABC)",
      "(ACD)"
    ],
    "correctIndex": 0,
    "hint": "Gọi M, N, P là trung điểm BC, CD, DB; chứng minh G₁G₂ ∥ MN ∥ BD và G₁G₃ ∥ MP ∥ CD.",
    "explanation": "Bước 1: Gọi M, N, P lần lượt là trung điểm của BC, CD, DB.\nBước 2: Trong ΔAMN, AG₁/AM = AG₂/AN = 2/3 ⇒ G₁G₂ ∥ MN ∥ BD. Tương tự G₁G₃ ∥ MP ∥ CD.\nBước 3: Do đó (G₁G₂G₃) ∥ (BCD)."
  },
  {
    "id": "M11_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hai mặt phẳng song song & Định lí Thalès",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hình lăng trụ ABC.A'B'C'. Gọi M là trung điểm của A'B', N là trung điểm của B'C'. Thiết diện của hình lăng trụ cắt bởi mặt phẳng (AMN) là:",
    "options": [
      "Ngũ giác",
      "Tam giác",
      "Hình bình hành",
      "Hình thang"
    ],
    "correctIndex": 3,
    "hint": "Mặt phẳng (AMN) cắt (ABC) theo giao tuyến đi qua A và song song với MN (tức song song với A'C' và AC).",
    "explanation": "Bước 1: Trong (A'B'C'), MN là đường trung bình nên MN ∥ A'C' ∥ AC.\nBước 2: Giao tuyến của (AMN) và (ABC) đi qua A và song song với MN, tức chính là cạnh AC.\nBước 3: Bốn đỉnh của thiết diện là A, C, N, M với MN ∥ AC và MN = AC/2, nên thiết diện là hình thang ACNM."
  },
  {
    "id": "M11_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hai mặt phẳng song song & Định lí Thalès",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình biểu diễn của một hình bình hành qua phép chiếu song song (mặt phẳng hình bình hành không song song với phương chiếu) là:",
    "options": [
      "Tam giác",
      "Hình bình hành",
      "Đoạn thẳng",
      "Hình thang"
    ],
    "correctIndex": 1,
    "hint": "Phép chiếu song song biến các cặp cạnh đối song song thành các cặp cạnh đối song song.",
    "explanation": "Bước 1: Vì mặt phẳng hình bình hành không song song với phương chiếu nên hình chiếu không suy biến thành đoạn thẳng.\nBước 2: Phép chiếu song song bảo toàn tính song song giữa hai cặp cạnh đối.\nBước 3: Do đó hình biểu diễn của hình bình hành là một hình bình hành."
  },
  {
    "id": "M11_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Số đặc trưng đo xu thế trung tâm mẫu số liệu ghép nhóm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho nhóm số liệu [a; b). Giá trị đại diện c của nhóm này được tính bằng công thức:",
    "options": [
      "c = a + b",
      "c = b - a",
      "c = √(a·b)",
      "c = (a + b) / 2"
    ],
    "correctIndex": 3,
    "hint": "Giá trị đại diện là trung bình cộng của hai đầu mút nhóm.",
    "explanation": "Bước 1: Trong mẫu số liệu ghép nhóm, mỗi nhóm [a; b) được đại diện bởi trung điểm của đoạn [a; b].\nBước 2: Công thức tính giá trị đại diện là c = (a + b) / 2.\nBước 3: Đây là giá trị dùng để tính số trung bình cộng."
  },
  {
    "id": "M11_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Số đặc trưng đo xu thế trung tâm mẫu số liệu ghép nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Thời gian tự học mỗi ngày (phút) của 20 học sinh được thống kê: [20; 40): 4 em; [40; 60): 10 em; [60; 80): 6 em. Số trung bình cộng của mẫu số liệu ghép nhóm này là:",
    "options": [
      "50 phút",
      "48 phút",
      "54 phút",
      "52 phút"
    ],
    "correctIndex": 3,
    "hint": "Tính giá trị đại diện các nhóm là 30, 50, 70 rồi nhân với tần số và chia cho 20.",
    "explanation": "Bước 1: Giá trị đại diện các nhóm lần lượt là 30, 50, 70.\nBước 2: Tính tổng: 4·30 + 10·50 + 6·70 = 120 + 500 + 420 = 1040.\nBước 3: Số trung bình cộng là 1040 / 20 = 52 phút."
  },
  {
    "id": "M11_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Số đặc trưng đo xu thế trung tâm mẫu số liệu ghép nhóm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhóm chứa mốt (M₀) của một mẫu số liệu ghép nhóm là:",
    "options": [
      "Nhóm có giá trị đại diện lớn nhất",
      "Nhóm đầu tiên",
      "Nhóm có tần số lớn nhất",
      "Nhóm chứa trung vị"
    ],
    "correctIndex": 2,
    "hint": "Mốt biểu thị giá trị xuất hiện nhiều nhất trong mẫu số liệu.",
    "explanation": "Bước 1: Mốt của mẫu số liệu ghép nhóm đặc trưng cho giá trị phổ biến nhất.\nBước 2: Nhóm chứa mốt là nhóm có tần số (số lượng phần tử) lớn nhất.\nBước 3: Nếu có nhiều nhóm có cùng tần số lớn nhất thì mẫu có thể có nhiều mốt."
  },
  {
    "id": "M11_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Số đặc trưng đo xu thế trung tâm mẫu số liệu ghép nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho bảng phân bố tần số ghép nhóm chiều cao (cm) của 40 học sinh: [150; 155): 6; [155; 160): 12; [160; 165): 14; [165; 170): 8. Nhóm chứa trung vị (Mₑ) là:",
    "options": [
      "[150; 155)",
      "[160; 165)",
      "[165; 170)",
      "[155; 160)"
    ],
    "correctIndex": 1,
    "hint": "Tổng số liệu n = 40, tìm nhóm đầu tiên có tần số tích lũy ≥ n/2 = 20.",
    "explanation": "Bước 1: Tính n/2 = 40/2 = 20.\nBước 2: Tần số tích lũy đến hết nhóm 1 là 6; đến hết nhóm 2 là 6 + 12 = 18 < 20; đến hết nhóm 3 là 18 + 14 = 32 ≥ 20.\nBước 3: Vậy nhóm chứa trung vị là [160; 165)."
  },
  {
    "id": "M11_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Số đặc trưng đo xu thế trung tâm mẫu số liệu ghép nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bảng số liệu trên ([150; 155): 6; [155; 160): 12; [160; 165): 14; [165; 170): 8), giá trị trung vị Mₑ gần nhất với số nào?",
    "options": [
      "159,50 cm",
      "160,71 cm",
      "161,43 cm",
      "162,50 cm"
    ],
    "correctIndex": 1,
    "hint": "Dùng công thức Mₑ = uₘ + [(n/2 - C) / nₘ] · (uₘ₊₁ - uₘ) với uₘ = 160, C = 18, nₘ = 14, độ dài = 5.",
    "explanation": "Bước 1: Nhóm chứa trung vị là [160; 165) có uₘ = 160, độ dài h = 5, nₘ = 14, tần số tích lũy trước đó C = 6 + 12 = 18.\nBước 2: Áp dụng công thức: Mₑ = 160 + [(20 - 18) / 14] · 5 = 160 + 10/14.\nBước 3: Tính được Mₑ ≈ 160,71 cm."
  },
  {
    "id": "M11_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Số đặc trưng đo xu thế trung tâm mẫu số liệu ghép nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho mẫu số liệu ghép nhóm: [0; 10): 3; [10; 20): 9; [20; 30): 6; [30; 40): 2. Tính mốt M₀ của mẫu số liệu:",
    "options": [
      "15,00",
      "16,67",
      "16,00",
      "17,50"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức M₀ = uₘ + [(nₘ - nₘ₋₁) / ((nₘ - nₘ₋₁) + (nₘ - nₘ₊₁))] · h.",
    "explanation": "Bước 1: Nhóm chứa mốt là [10; 20) vì có tần số lớn nhất nₘ = 9; nhóm trước nₘ₋₁ = 3, nhóm sau nₘ₊₁ = 6, độ dài h = 10.\nBước 2: Thay vào công thức: M₀ = 10 + [(9 - 3) / ((9 - 3) + (9 - 6))] · 10 = 10 + (6 / 9) · 10.\nBước 3: Tính được M₀ = 10 + 20/3 ≈ 16,67."
  },
  {
    "id": "M11_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Số đặc trưng đo xu thế trung tâm mẫu số liệu ghép nhóm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các tứ phân vị Q₁, Q₂, Q₃ của một mẫu số liệu ghép nhóm, khẳng định nào luôn đúng?",
    "options": [
      "Q₁ bằng số trung bình cộng",
      "Q₃ bằng mốt M₀",
      "Q₂ bằng trung vị Mₑ",
      "Q₂ = (Q₁ + Q₃) / 2 luôn đúng"
    ],
    "correctIndex": 2,
    "hint": "Tứ phân vị thứ hai chia mẫu số liệu thành hai phần có số phần tử bằng nhau.",
    "explanation": "Bước 1: Tứ phân vị Q₁, Q₂, Q₃ chia mẫu số liệu đã sắp xếp thành 4 phần bằng nhau.\nBước 2: Tứ phân vị thứ hai Q₂ nằm chính giữa, chia mẫu thành 2 phần 50% - 50%.\nBước 3: Do đó Q₂ chính là trung vị Mₑ của mẫu số liệu."
  },
  {
    "id": "M11_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Số đặc trưng đo xu thế trung tâm mẫu số liệu ghép nhóm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho mẫu số liệu ghép nhóm có n = 60 phần tử: [10; 20): 10; [20; 30): 18; [30; 40): 20; [40; 50): 12. Tứ phân vị thứ nhất Q₁ bằng:",
    "options": [
      "21,50",
      "25,00",
      "22,78",
      "23,33"
    ],
    "correctIndex": 2,
    "hint": "Tìm nhóm chứa Q₁ ứng với vị trí n/4 = 15, rồi áp dụng công thức nội suy.",
    "explanation": "Bước 1: Tính n/4 = 60/4 = 15. Tần số tích lũy nhóm 1 là 10 < 15, nhóm 2 là 10 + 18 = 28 ≥ 15 nên Q₁ thuộc [20; 30).\nBước 2: Áp dụng công thức: Q₁ = 20 + [(15 - 10) / 18] · 10 = 20 + 50/18.\nBước 3: Tính được Q₁ = 20 + 2,777... ≈ 22,78."
  },
  {
    "id": "M11_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Số đặc trưng đo xu thế trung tâm mẫu số liệu ghép nhóm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với mẫu số liệu ở câu trên (n = 60: [10; 20): 10; [20; 30): 18; [30; 40): 20; [40; 50): 12), tứ phân vị thứ ba Q₃ bằng:",
    "options": [
      "38,5",
      "36,5",
      "37,5",
      "39,0"
    ],
    "correctIndex": 0,
    "hint": "Vị trí của Q₃ ứng với 3n/4 = 45.",
    "explanation": "Bước 1: Tính 3n/4 = 180/4 = 45. Tần số tích lũy đến hết nhóm 2 là 28 < 45; đến hết nhóm 3 là 28 + 20 = 48 ≥ 45 nên Q₃ ∈ [30; 40).\nBước 2: Áp dụng công thức: Q₃ = 30 + [(45 - 28) / 20] · 10 = 30 + (17 / 20) · 10.\nBước 3: Tính được Q₃ = 30 + 8,5 = 38,5."
  },
  {
    "id": "M11_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Số đặc trưng đo xu thế trung tâm mẫu số liệu ghép nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi dữ liệu có nhiều giá trị ngoại lệ (quá lớn hoặc quá nhỏ bất thường), số đặc trưng nào phản ánh xu thế trung tâm chính xác và ít bị ảnh hưởng nhất?",
    "options": [
      "Số trung bình cộng",
      "Khoảng biến thiên",
      "Trung vị",
      "Giá trị lớn nhất"
    ],
    "correctIndex": 2,
    "hint": "Số trung bình cộng bị kéo lệch mạnh bởi giá trị ngoại lệ, còn số đặc trưng vị trí thì không.",
    "explanation": "Bước 1: Số trung bình cộng tính bằng tổng các giá trị nên rất nhạy cảm với các giá trị ngoại lệ quá lớn hoặc quá nhỏ.\nBước 2: Trung vị chỉ phụ thuộc vào thứ tự sắp xếp của các số liệu.\nBước 3: Vì vậy trung vị ít bị ảnh hưởng bởi giá trị ngoại lệ nhất."
  },
  {
    "id": "M11_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Học kì 1: Giới hạn, Liên tục & Quan hệ song song",
    "category": "exam",
    "difficulty": "easy",
    "question": "Giới hạn lim (5n² - 3n + 1) / (2n² + 4) khi n → +∞ bằng:",
    "options": [
      "5/2",
      "0",
      "+∞",
      "3/2"
    ],
    "correctIndex": 0,
    "hint": "Chia cả tử và mẫu cho n².",
    "explanation": "Bước 1: Chia tử và mẫu cho n²: lim (5 - 3/n + 1/n²) / (2 + 4/n²).\nBước 2: Các phân số có mẫu chứa n đều tiến về 0 khi n → +∞.\nBước 3: Kết quả giới hạn là 5/2."
  },
  {
    "id": "M11_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Học kì 1: Giới hạn, Liên tục & Quan hệ song song",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cho cấp số nhân lùi vô hạn có u₁ = 6 và công bội q = -1/2. Tổng S của cấp số nhân đó là:",
    "options": [
      "4",
      "12",
      "3",
      "6"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng S = u₁ / (1 - q).",
    "explanation": "Bước 1: Vì |-1/2| < 1 nên cấp số nhân lùi vô hạn có tổng S = u₁ / (1 - q).\nBước 2: Thay u₁ = 6, q = -1/2: S = 6 / (1 - (-1/2)) = 6 / (3/2).\nBước 3: Tính được S = 4."
  },
  {
    "id": "M11_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Học kì 1: Giới hạn, Liên tục & Quan hệ song song",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tính giới hạn lim (x³ - 8) / (x - 2) khi x → 2:",
    "options": [
      "12",
      "4",
      "8",
      "0"
    ],
    "correctIndex": 0,
    "hint": "Phân tích x³ - 8 = (x - 2)(x² + 2x + 4).",
    "explanation": "Bước 1: Khai triển tử thức: x³ - 8 = (x - 2)(x² + 2x + 4).\nBước 2: Rút gọn (x - 2) với x ≠ 2 ta được x² + 2x + 4.\nBước 3: Thay x = 2 vào: 2² + 2·2 + 4 = 12."
  },
  {
    "id": "M11_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Học kì 1: Giới hạn, Liên tục & Quan hệ song song",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho hàm số f(x) = { (x² - 1)/(x - 1) khi x ≠ 1; 3a - 1 khi x = 1 }. Giá trị của a để f(x) liên tục tại x = 1 là:",
    "options": [
      "a = 2/3",
      "a = 1",
      "a = 0",
      "a = 2"
    ],
    "correctIndex": 1,
    "hint": "Tính lim (x → 1) f(x) = 2 rồi giải 3a - 1 = 2.",
    "explanation": "Bước 1: Với x ≠ 1, f(x) = x + 1 ⇒ lim (x → 1) f(x) = 1 + 1 = 2.\nBước 2: Để hàm số liên tục tại x = 1 thì f(1) = lim (x → 1) f(x) ⇔ 3a - 1 = 2.\nBước 3: Giải ra 3a = 3 ⇔ a = 1."
  },
  {
    "id": "M11_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Học kì 1: Giới hạn, Liên tục & Quan hệ song song",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có đáy ABCD là hình bình hành. Đường thẳng AB song song với mặt phẳng nào sau đây?",
    "options": [
      "(SAD)",
      "(SCD)",
      "(SBC)",
      "(SAC)"
    ],
    "correctIndex": 1,
    "hint": "Trong đáy có AB ∥ CD, mà CD nằm trong (SCD).",
    "explanation": "Bước 1: Vì ABCD là hình bình hành nên AB ∥ CD.\nBước 2: Đường thẳng AB không nằm trong (SCD) và CD ⊂ (SCD).\nBước 3: Vậy AB ∥ (SCD)."
  },
  {
    "id": "M11_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Học kì 1: Giới hạn, Liên tục & Quan hệ song song",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho hình hộp ABCD.A'B'C'D'. Khẳng định nào sau đây SAI?",
    "options": [
      "AC song song với A'C'",
      "Mặt phẳng (ABCD) song song với (A'B'C'D')",
      "Hai mặt phẳng (ABB'A') và (BCC'B') song song với nhau",
      "AA' song song với CC'"
    ],
    "correctIndex": 2,
    "hint": "Hai mặt bên kề nhau (ABB'A') và (BCC'B') có cạnh chung BB'.",
    "explanation": "Bước 1: Hai mặt phẳng (ABB'A') và (BCC'B') cắt nhau theo giao tuyến BB' nên chúng không thể song song.\nBước 2: Các khẳng định AA' ∥ CC', (ABCD) ∥ (A'B'C'D') và AC ∥ A'C' đều đúng.\nBước 3: Vậy khẳng định sai là (ABB'A') ∥ (BCC'B')."
  },
  {
    "id": "M11_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Học kì 1: Giới hạn, Liên tục & Quan hệ song song",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tính giới hạn lim [√(4x² + x) + 2x] khi x → -∞:",
    "options": [
      "-1/4",
      "0",
      "1/4",
      "-∞"
    ],
    "correctIndex": 0,
    "hint": "Nhân liên hợp, chú ý √(4x²) = -2x khi x < 0.",
    "explanation": "Bước 1: Nhân liên hợp: lim (4x² + x - 4x²) / [√(4x² + x) - 2x] = lim x / [√(4x² + x) - 2x].\nBước 2: Với x < 0, √(4x² + x) = -x·√(4 + 1/x). Chia tử và mẫu cho x ta được 1 / [-√(4 + 1/x) - 2].\nBước 3: Khi x → -∞, giới hạn bằng 1 / (-2 - 2) = -1/4."
  },
  {
    "id": "M11_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Học kì 1: Giới hạn, Liên tục & Quan hệ song song",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho tứ diện ABCD có AB = 10, CD = 12. Gọi M, N lần lượt là trung điểm của AD và BC. Một mặt phẳng (P) chứa MN và song song với AB cắt AC, BD tại P, Q. Chu vi tứ giác MPNQ bằng:",
    "options": [
      "11",
      "20",
      "44",
      "22"
    ],
    "correctIndex": 3,
    "hint": "Không dùng CD nếu không song song: kiểm tra lại! (P) chứa MN và song song AB, giao tuyến với (ABD) qua M song song AB cắt BD tại Q; giao tuyến với (ABC) qua N song song AB cắt AC tại P.",
    "explanation": "Bước 1: Vì (P) ∥ AB nên MQ ∥ AB (Q là trung điểm BD) và NP ∥ AB (P là trung điểm AC), suy ra MQ = NP = AB/2 = 5.\nBước 2: Lại có M, P là trung điểm AD, AC ⇒ MP ∥ CD và MP = CD/2 = 6; tương tự NQ = CD/2 = 6.\nBước 3: Chu vi MPNQ = 5 + 5 + 6 + 6 = 22."
  },
  {
    "id": "M11_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Học kì 1: Giới hạn, Liên tục & Quan hệ song song",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khảo sát cân nặng (kg) của 30 học sinh: [40; 45): 5; [45; 50): 11; [50; 55): 9; [55; 60): 5. Số trung bình cộng cân nặng là:",
    "options": [
      "49,83 kg",
      "48,50 kg",
      "50,00 kg",
      "51,25 kg"
    ],
    "correctIndex": 0,
    "hint": "Giá trị đại diện là 42,5; 47,5; 52,5; 57,5.",
    "explanation": "Bước 1: Giá trị đại diện các nhóm là 42,5; 47,5; 52,5; 57,5.\nBước 2: Tổng = 5·42,5 + 11·47,5 + 9·52,5 + 5·57,5 = 212,5 + 522,5 + 472,5 + 287,5 = 1495.\nBước 3: Số trung bình cộng = 1495 / 30 ≈ 49,83 kg."
  },
  {
    "id": "M11_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Học kì 1: Giới hạn, Liên tục & Quan hệ song song",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho phương trình x⁴ - 3x² - 1 = 0. Khẳng định nào sau đây đúng?",
    "options": [
      "Phương trình chỉ có nghiệm dương",
      "Phương trình có nghiệm duy nhất",
      "Phương trình có ít nhất 2 nghiệm thực phân biệt",
      "Phương trình vô nghiệm"
    ],
    "correctIndex": 2,
    "hint": "Xét f(x) = x⁴ - 3x² - 1 tại x = -2, x = 0, x = 2.",
    "explanation": "Bước 1: Hàm số f(x) = x⁴ - 3x² - 1 liên tục trên ℝ.\nBước 2: Tính f(-2) = 16 - 12 - 1 = 3 > 0; f(0) = -1 < 0; f(2) = 3 > 0.\nBước 3: Vì f(-2)·f(0) < 0 và f(0)·f(2) < 0 nên phương trình có ít nhất 2 nghiệm phân biệt (một âm thuộc (-2; 0) và một dương thuộc (0; 2))."
  },
  {
    "id": "M11_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Lũy thừa với số mũ thực",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với a > 0, m, n ∈ ℝ, khẳng định nào sau đây là SAI?",
    "options": [
      "(aᵐ)ⁿ = aᵐ⁺ⁿ",
      "aᵐ / aⁿ = aᵐ⁻ⁿ",
      "(a · b)ⁿ = aⁿ · bⁿ (b > 0)",
      "aᵐ · aⁿ = aᵐ⁺ⁿ"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại quy tắc lũy thừa của lũy thừa: (aᵐ)ⁿ = aᵐ·ⁿ.",
    "explanation": "Bước 1: Theo tính chất lũy thừa với số mũ thực, (aᵐ)ⁿ = aᵐ·ⁿ.\nBước 2: Các công thức aᵐ · aⁿ = aᵐ⁺ⁿ, aᵐ / aⁿ = aᵐ⁻ⁿ và (a · b)ⁿ = aⁿ · bⁿ đều đúng.\nBước 3: Do đó khẳng định sai là (aᵐ)ⁿ = aᵐ⁺ⁿ."
  },
  {
    "id": "M11_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Lũy thừa với số mũ thực",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho số thực dương a. Biểu thức ³√(a²) viết dưới dạng lũy thừa với số mũ hữu tỉ là:",
    "options": [
      "a^(3/2)",
      "a^(1/6)",
      "a^(2/3)",
      "a⁶"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức ⁿ√(aᵐ) = a^(m/n) với a > 0.",
    "explanation": "Bước 1: Áp dụng định nghĩa lũy thừa với số mũ hữu tỉ: ⁿ√(aᵐ) = a^(m/n).\nBước 2: Với m = 2, n = 3, ta có ³√(a²) = a^(2/3).\nBước 3: Vậy đáp án đúng là a^(2/3)."
  },
  {
    "id": "M11_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Lũy thừa với số mũ thực",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính giá trị của biểu thức P = 27^(2/3) + 16^(-1/4):",
    "options": [
      "10",
      "17/2",
      "19/2",
      "9/2"
    ],
    "correctIndex": 2,
    "hint": "Đưa 27 = 3³ và 16 = 2⁴ về cơ số nguyên tố.",
    "explanation": "Bước 1: Ta có 27^(2/3) = (3³)^(2/3) = 3² = 9.\nBước 2: Tiếp theo 16^(-1/4) = (2⁴)^(-1/4) = 2⁻¹ = 1/2.\nBước 3: Cộng lại: P = 9 + 1/2 = 19/2."
  },
  {
    "id": "M11_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Lũy thừa với số mũ thực",
    "category": "application",
    "difficulty": "medium",
    "question": "Rút gọn biểu thức A = a^(1/3) · √a (với a > 0):",
    "options": [
      "a^(1/5)",
      "a^(1/6)",
      "a^(5/6)",
      "a^(2/3)"
    ],
    "correctIndex": 2,
    "hint": "Viết √a = a^(1/2) rồi cộng hai số mũ.",
    "explanation": "Bước 1: Đưa √a về dạng lũy thừa: √a = a^(1/2).\nBước 2: Áp dụng nhân hai lũy thừa cùng cơ số: A = a^(1/3) · a^(1/2) = a^(1/3 + 1/2).\nBước 3: Quy đồng 1/3 + 1/2 = 5/6, thu được A = a^(5/6)."
  },
  {
    "id": "M11_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Lũy thừa với số mũ thực",
    "category": "application",
    "difficulty": "medium",
    "question": "Biết a^(1/2) + a^(-1/2) = 3 (với a > 0). Giá trị của biểu thức a + a⁻¹ bằng:",
    "options": [
      "11",
      "9",
      "7",
      "5"
    ],
    "correctIndex": 2,
    "hint": "Bình phương hai vế của đẳng thức a^(1/2) + a^(-1/2) = 3.",
    "explanation": "Bước 1: Bình phương hai vế: (a^(1/2) + a^(-1/2))² = 3² = 9.\nBước 2: Khai triển vế trái: a + 2·a^(1/2)·a^(-1/2) + a⁻¹ = a + 2 + a⁻¹.\nBước 3: Suy ra a + a⁻¹ = 9 - 2 = 7."
  },
  {
    "id": "M11_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Lũy thừa với số mũ thực",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tìm tập xác định của biểu thức (x - 2)^(-3):",
    "options": [
      "[2; +∞)",
      "(2; +∞)",
      "ℝ",
      "ℝ \\ {2}"
    ],
    "correctIndex": 3,
    "hint": "Với số mũ nguyên âm, cơ số chỉ cần khác 0.",
    "explanation": "Bước 1: Biểu thức (x - 2)^(-3) = 1 / (x - 2)³ có số mũ là số nguyên âm (-3).\nBước 2: Điều kiện xác định là cơ số x - 2 ≠ 0 ⇔ x ≠ 2.\nBước 3: Vậy tập xác định là ℝ \\ {2}."
  },
  {
    "id": "M11_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Lũy thừa với số mũ thực",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho x > 0. Biểu thức √(x · ³√x) viết dưới dạng lũy thừa của x là:",
    "options": [
      "x^(1/3)",
      "x^(1/6)",
      "x^(5/6)",
      "x^(2/3)"
    ],
    "correctIndex": 3,
    "hint": "Thu gọn từ căn trong ra căn ngoài: x · x^(1/3) = x^(4/3).",
    "explanation": "Bước 1: Thu gọn bên trong căn bậc hai: x · ³√x = x¹ · x^(1/3) = x^(4/3).\nBước 2: Lấy căn bậc hai: √(x^(4/3)) = (x^(4/3))^(1/2).\nBước 3: Nhân hai số mũ (4/3)·(1/2) = 2/3, kết quả là x^(2/3)."
  },
  {
    "id": "M11_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Lũy thừa với số mũ thực",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho 4ˣ + 4⁻ˣ = 23. Giá trị của biểu thức 2ˣ + 2⁻ˣ bằng:",
    "options": [
      "√21",
      "25",
      "5",
      "4"
    ],
    "correctIndex": 2,
    "hint": "Đặt t = 2ˣ + 2⁻ˣ > 0, tính t² = 4ˣ + 4⁻ˣ + 2.",
    "explanation": "Bước 1: Đặt t = 2ˣ + 2⁻ˣ (với t > 0).\nBước 2: Bình phương: t² = (2ˣ + 2⁻ˣ)² = 4ˣ + 2 + 4⁻ˣ = 23 + 2 = 25.\nBước 3: Vì t > 0 nên t = √25 = 5."
  },
  {
    "id": "M11_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Lũy thừa với số mũ thực",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh hai số mũ sau: (√2)^(-3) và (√2)^(-5):",
    "options": [
      "(√2)^(-3) < (√2)^(-5)",
      "(√2)^(-3) > (√2)^(-5)",
      "Không so sánh được",
      "(√2)^(-3) = (√2)^(-5)"
    ],
    "correctIndex": 1,
    "hint": "Cơ số √2 > 1 nên lũy thừa nào có số mũ lớn hơn thì lớn hơn.",
    "explanation": "Bước 1: Nhận xét cơ số a = √2 ≈ 1,414 > 1.\nBước 2: So sánh hai số mũ: -3 > -5.\nBước 3: Vì cơ số lớn hơn 1 nên (√2)^(-3) > (√2)^(-5)."
  },
  {
    "id": "M11_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Lũy thừa với số mũ thực",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho a, b > 0. Rút gọn biểu thức M = (a^(2/3)·b^(1/3) + a^(1/3)·b^(2/3)) / (³√a + ³√b):",
    "options": [
      "a + b",
      "ab",
      "³√(a²b²)",
      "³√(ab)"
    ],
    "correctIndex": 3,
    "hint": "Đặt nhân tử chung a^(1/3)·b^(1/3) ở tử số.",
    "explanation": "Bước 1: Đặt nhân tử chung a^(1/3)·b^(1/3) ở tử số: a^(1/3)·b^(1/3)·(a^(1/3) + b^(1/3)).\nBước 2: Rút gọn (a^(1/3) + b^(1/3)) với mẫu số (³√a + ³√b).\nBước 3: Kết quả còn lại là a^(1/3)·b^(1/3) = ³√(ab)."
  },
  {
    "id": "M11_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Logarit",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với a > 0, a ≠ 1 và b > 0, giá trị của logₐ(a³) bằng:",
    "options": [
      "3",
      "a",
      "1",
      "3a"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng tính chất cơ bản logₐ(a^α) = α.",
    "explanation": "Bước 1: Theo định nghĩa logarit, logₐ(a^α) = α với mọi α ∈ ℝ.\nBước 2: Ở đây α = 3.\nBước 3: Vậy logₐ(a³) = 3."
  },
  {
    "id": "M11_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Logarit",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với các số thực dương a, b và a ≠ 1, khẳng định nào sau đây đúng?",
    "options": [
      "logₐ(a + b) = 1 + logₐb",
      "logₐ(a·b) = 1 - logₐb",
      "logₐ(a·b) = 1 + logₐb",
      "logₐ(a·b) = logₐb"
    ],
    "correctIndex": 2,
    "hint": "Dùng quy tắc logarit của một tích: logₐ(x·y) = logₐx + logₐy.",
    "explanation": "Bước 1: Áp dụng quy tắc logarit của tích: logₐ(a·b) = logₐa + logₐb.\nBước 2: Vì logₐa = 1.\nBước 3: Ta được logₐ(a·b) = 1 + logₐb."
  },
  {
    "id": "M11_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính giá trị của biểu thức A = log₂8 + log₃(1/9):",
    "options": [
      "3",
      "5",
      "1",
      "-1"
    ],
    "correctIndex": 2,
    "hint": "Viết 8 = 2³ và 1/9 = 3⁻².",
    "explanation": "Bước 1: Ta có log₂8 = log₂(2³) = 3.\nBước 2: Ta có log₃(1/9) = log₃(3⁻²) = -2.\nBước 3: Cộng lại: A = 3 + (-2) = 1."
  },
  {
    "id": "M11_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Với a > 0, a ≠ 1, giá trị của biểu thức P = a^(2·logₐ5) bằng:",
    "options": [
      "10",
      "5",
      "25",
      "32"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng a^(2·logₐ5) = (a^(logₐ5))² và a^(logₐb) = b.",
    "explanation": "Bước 1: Viết lại biểu thức P = (a^(logₐ5))².\nBước 2: Theo định nghĩa logarit, a^(logₐ5) = 5.\nBước 3: Vậy P = 5² = 25."
  },
  {
    "id": "M11_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho log₂5 = a. Biểu diễn log₄25 theo a là:",
    "options": [
      "a",
      "a²",
      "2a",
      "a/2"
    ],
    "correctIndex": 0,
    "hint": "Viết log₄25 = log_(2²)(5²) và dùng công thức log_(a^m)(b^n) = (n/m)·logₐb.",
    "explanation": "Bước 1: Viết 4 = 2² và 25 = 5², nên log₄25 = log_(2²)(5²).\nBước 2: Áp dụng công thức đưa số mũ ra ngoài: (2/2) · log₂5 = log₂5.\nBước 3: Thay log₂5 = a, kết quả là a."
  },
  {
    "id": "M11_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Logarit",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giá trị của log(1000) (logarit thập phân của 1000) bằng:",
    "options": [
      "10",
      "3",
      "2",
      "100"
    ],
    "correctIndex": 1,
    "hint": "log x là logarit cơ số 10 của x, và 1000 = 10³.",
    "explanation": "Bước 1: Logarit thập phân log(1000) chính là log₁₀(1000).\nBước 2: Vì 1000 = 10³ nên log₁₀(10³) = 3.\nBước 3: Kết quả bằng 3."
  },
  {
    "id": "M11_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Với a, b > 0 và a ≠ 1, rút gọn biểu thức B = logₐ(a²·√b) - logₐ(√b):",
    "options": [
      "2",
      "0",
      "1",
      "2 + logₐb"
    ],
    "correctIndex": 0,
    "hint": "Dùng công thức logₐx - logₐy = logₐ(x / y).",
    "explanation": "Bước 1: Áp dụng hiệu hai logarit cùng cơ số: B = logₐ[(a²·√b) / √b].\nBước 2: Rút gọn √b ở tử và mẫu được B = logₐ(a²).\nBước 3: Tính ra B = 2."
  },
  {
    "id": "M11_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Logarit",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho a = log₂3 và b = log₃5. Biểu diễn log₂15 theo a và b là:",
    "options": [
      "a + b/a",
      "a + b",
      "ab",
      "a + ab"
    ],
    "correctIndex": 3,
    "hint": "Phân tích 15 = 3 · 5 và dùng công thức đổi cơ số log₂5 = log₂3 · log₃5.",
    "explanation": "Bước 1: Tách log₂15 = log₂(3 · 5) = log₂3 + log₂5.\nBước 2: Áp dụng công thức nhân nối: log₂5 = log₂3 · log₃5 = a · b.\nBước 3: Thay vào ta được log₂15 = a + ab."
  },
  {
    "id": "M11_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Logarit",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tính giá trị biểu thức T = log₂3 · log₃4 · log₄5 · ... · log₁₅16:",
    "options": [
      "8",
      "2",
      "4",
      "16"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng liên tiếp công thức đổi cơ số logₐb · log_b c = logₐc.",
    "explanation": "Bước 1: Áp dụng tính chất bắc cầu logₐb · log_b c = logₐc liên tiếp cho cả tích.\nBước 2: T = log₂3 · log₃4 · ... · log₁₅16 = log₂16.\nBước 3: Vì 16 = 2⁴ nên T = log₂(2⁴) = 4."
  },
  {
    "id": "M11_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Biết ln x = 2 và ln y = 3 (với x, y > 0). Giá trị của ln(x² / y) bằng:",
    "options": [
      "4/3",
      "-1",
      "7",
      "1"
    ],
    "correctIndex": 3,
    "hint": "Dùng ln(x² / y) = 2ln x - ln y.",
    "explanation": "Bước 1: Áp dụng quy tắc logarit của thương và lũy thừa: ln(x² / y) = 2ln x - ln y.\nBước 2: Thay ln x = 2 và ln y = 3 vào biểu thức.\nBước 3: Tính được 2·2 - 3 = 1."
  },
  {
    "id": "M11_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số mũ và hàm số logarit",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tập xác định của hàm số y = log₃(x - 1) là:",
    "options": [
      "(1; +∞)",
      "[1; +∞)",
      "ℝ \\ {1}",
      "(0; +∞)"
    ],
    "correctIndex": 0,
    "hint": "Hàm số y = logₐ[u(x)] xác định khi u(x) > 0.",
    "explanation": "Bước 1: Điều kiện xác định của logarit là biểu thức bên trong phải dương.\nBước 2: Giải x - 1 > 0 ⇔ x > 1.\nBước 3: Vậy tập xác định là D = (1; +∞)."
  },
  {
    "id": "M11_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số mũ và hàm số logarit",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hàm số nào sau đây nghịch biến trên toàn bộ ℝ?",
    "options": [
      "y = log₂x",
      "y = eˣ",
      "y = 2ˣ",
      "y = (1/2)ˣ"
    ],
    "correctIndex": 3,
    "hint": "Hàm số mũ y = aˣ nghịch biến trên ℝ khi 0 < a < 1.",
    "explanation": "Bước 1: Hàm số y = aˣ có tập xác định là ℝ và nghịch biến khi 0 < a < 1.\nBước 2: Trong các hàm số đã cho, y = (1/2)ˣ có cơ số a = 1/2 thỏa mãn 0 < 1/2 < 1.\nBước 3: Do đó hàm số y = (1/2)ˣ nghịch biến trên ℝ."
  },
  {
    "id": "M11_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số mũ và hàm số logarit",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồ thị của mọi hàm số mũ y = aˣ (a > 0, a ≠ 1) luôn đi qua điểm nào sau đây?",
    "options": [
      "(0; 0)",
      "(1; 1)",
      "(0; 1)",
      "(1; 0)"
    ],
    "correctIndex": 2,
    "hint": "Thay x = 0 vào y = aˣ ta luôn được a⁰ = 1.",
    "explanation": "Bước 1: Thay x = 0 vào phương trình hàm số y = aˣ.\nBước 2: Với mọi a > 0, a ≠ 1, ta luôn có a⁰ = 1.\nBước 3: Vậy đồ thị luôn đi qua điểm (0; 1)."
  },
  {
    "id": "M11_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số mũ và hàm số logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm tập xác định D của hàm số y = ln(4 - x²):",
    "options": [
      "(-∞; -2) ∪ (2; +∞)",
      "[-2; 2]",
      "(-2; 2)",
      "(2; +∞)"
    ],
    "correctIndex": 2,
    "hint": "Giải bất phương trình 4 - x² > 0.",
    "explanation": "Bước 1: Hàm số xác định khi 4 - x² > 0 ⇔ x² < 4.\nBước 2: Giải bất phương trình bậc hai được -2 < x < 2.\nBước 3: Vậy tập xác định là D = (-2; 2)."
  },
  {
    "id": "M11_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số mũ và hàm số logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Tập giá trị của hàm số y = 2ˣ + 3 là:",
    "options": [
      "(0; +∞)",
      "(3; +∞)",
      "ℝ",
      "[3; +∞)"
    ],
    "correctIndex": 1,
    "hint": "Với mọi x ∈ ℝ, ta luôn có 2ˣ > 0.",
    "explanation": "Bước 1: Vì cơ số 2 > 0 nên 2ˣ > 0 với mọi x ∈ ℝ.\nBước 2: Cộng 3 vào hai vế: 2ˣ + 3 > 3.\nBước 3: Vậy tập giá trị của hàm số là (3; +∞)."
  },
  {
    "id": "M11_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số mũ và hàm số logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm tất cả các giá trị thực của tham số m để hàm số y = log₂(x² - 2x + m) có tập xác định là ℝ:",
    "options": [
      "m ≥ 1",
      "m > 0",
      "m < 1",
      "m > 1"
    ],
    "correctIndex": 3,
    "hint": "Cần x² - 2x + m > 0 với mọi x ∈ ℝ, tức ∆' < 0.",
    "explanation": "Bước 1: Để tập xác định là ℝ thì x² - 2x + m > 0 với mọi x ∈ ℝ.\nBước 2: Tam thức bậc hai có hệ số a = 1 > 0 nên luôn dương khi ∆' = 1 - m < 0.\nBước 3: Giải ra m > 1."
  },
  {
    "id": "M11_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số mũ và hàm số logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong các số sau, số nào lớn hơn 1?",
    "options": [
      "log₂3",
      "log₃2",
      "(0,5)²",
      "log_(1/2)3"
    ],
    "correctIndex": 0,
    "hint": "Hàm logₐx (với a > 1) lớn hơn 1 khi x > a.",
    "explanation": "Bước 1: Với cơ số 2 > 1, hàm y = log₂x đồng biến trên (0; +∞).\nBước 2: Vì 3 > 2 nên log₂3 > log₂2 = 1.\nBước 3: Các số log₃2 < 1, log_(1/2)3 < 0 và (0,5)² = 0,25 < 1. Vậy chọn log₂3."
  },
  {
    "id": "M11_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số mũ và hàm số logarit",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho ba số thực dương a, b, c khác 1. Biết rằng đồ thị hàm số y = aˣ nằm trên đồ thị y = bˣ khi x > 0, và hàm số y = cˣ nghịch biến trên ℝ. Thứ tự đúng của a, b, c là:",
    "options": [
      "c < b < a",
      "c < a < b",
      "a < b < c",
      "b < a < c"
    ],
    "correctIndex": 0,
    "hint": "Hàm nghịch biến có cơ số < 1; khi x > 0, cơ số càng lớn thì aˣ càng lớn.",
    "explanation": "Bước 1: Vì y = cˣ nghịch biến trên ℝ nên 0 < c < 1.\nBước 2: Với x > 0, giả sử a, b > 1 (nếu có < 1 cũng vậy: tại x = 1 thì a¹ > b¹ ⇒ a > b).\nBước 3: Kết hợp lại ta có thứ tự c < b < a (nếu b > 1 thì hiển nhiên c < 1 < b < a)."
  },
  {
    "id": "M11_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số mũ và hàm số logarit",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm giá trị lớn nhất của hàm số y = log₂(x) trên đoạn [1; 8]:",
    "options": [
      "0",
      "8",
      "3",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Hàm số y = log₂x đồng biến trên [1; 8] nên đạt giá trị lớn nhất tại x = 8.",
    "explanation": "Bước 1: Vì cơ số 2 > 1 nên hàm số y = log₂x đồng biến trên đoạn [1; 8].\nBước 2: Do đó giá trị lớn nhất đạt được tại đầu mút x = 8.\nBước 3: Tính max y = log₂8 = 3."
  },
  {
    "id": "M11_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số mũ và hàm số logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Tập xác định của hàm số y = √(2ˣ - 4) là:",
    "options": [
      "(-∞; 2]",
      "ℝ",
      "(2; +∞)",
      "[2; +∞)"
    ],
    "correctIndex": 3,
    "hint": "Điều kiện biểu thức trong căn bậc hai không âm: 2ˣ - 4 ≥ 0.",
    "explanation": "Bước 1: Hàm số xác định khi 2ˣ - 4 ≥ 0 ⇔ 2ˣ ≥ 4 = 2².\nBước 2: Vì cơ số 2 > 1 nên x ≥ 2.\nBước 3: Tập xác định là [2; +∞)."
  },
  {
    "id": "M11_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình, bất phương trình mũ và logarit",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nghiệm của phương trình 3^(x - 1) = 27 là:",
    "options": [
      "x = 4",
      "x = 10",
      "x = 3",
      "x = 2"
    ],
    "correctIndex": 0,
    "hint": "Viết 27 = 3³ rồi cho hai số mũ bằng nhau.",
    "explanation": "Bước 1: Đưa về cùng cơ số 3: 3^(x - 1) = 3³.\nBước 2: Cho hai số mũ bằng nhau: x - 1 = 3.\nBước 3: Giải ra được x = 4."
  },
  {
    "id": "M11_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình, bất phương trình mũ và logarit",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nghiệm của phương trình log₂(x + 3) = 3 là:",
    "options": [
      "x = 5",
      "x = 9",
      "x = 3",
      "x = 6"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng logₐ[u(x)] = b ⇔ u(x) = aᵇ.",
    "explanation": "Bước 1: Điều kiện x + 3 > 0 ⇔ x > -3.\nBước 2: Phương trình tương đương x + 3 = 2³ = 8.\nBước 3: Giải ra x = 5 (thỏa mãn điều kiện)."
  },
  {
    "id": "M11_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình, bất phương trình mũ và logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Tập nghiệm của bất phương trình (1/2)^x ≥ 8 là:",
    "options": [
      "[3; +∞)",
      "[-3; +∞)",
      "(-∞; 3]",
      "(-∞; -3]"
    ],
    "correctIndex": 3,
    "hint": "Viết 8 = (1/2)⁻³, chú ý cơ số 1/2 < 1 nên đổi chiều bất đẳng thức.",
    "explanation": "Bước 1: Viết lại bất phương trình: (1/2)^x ≥ (1/2)⁻³.\nBước 2: Vì cơ số 0 < 1/2 < 1 nên bất phương trình đổi chiều: x ≤ -3.\nBước 3: Tập nghiệm là (-∞; -3]."
  },
  {
    "id": "M11_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình, bất phương trình mũ và logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Giải bất phương trình log₃(2x - 1) < 2:",
    "options": [
      "x > 5",
      "1/2 < x < 5",
      "1/2 ≤ x < 5",
      "x < 5"
    ],
    "correctIndex": 1,
    "hint": "Đừng quên điều kiện xác định 2x - 1 > 0.",
    "explanation": "Bước 1: Điều kiện xác định: 2x - 1 > 0 ⇔ x > 1/2.\nBước 2: Vì cơ số 3 > 1, bất phương trình tương đương 2x - 1 < 3² = 9 ⇔ x < 5.\nBước 3: Kết hợp điều kiện ta được tập nghiệm 1/2 < x < 5."
  },
  {
    "id": "M11_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình, bất phương trình mũ và logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Tổng các nghiệm của phương trình 4ˣ - 5·2ˣ + 4 = 0 bằng:",
    "options": [
      "5",
      "4",
      "1",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Đặt t = 2ˣ > 0 để giải phương trình bậc hai t² - 5t + 4 = 0.",
    "explanation": "Bước 1: Đặt t = 2ˣ (t > 0), phương trình trở thành t² - 5t + 4 = 0.\nBước 2: Giải ra t = 1 hoặc t = 4 (đều thỏa mãn t > 0).\nBước 3: Với 2ˣ = 1 ⇒ x = 0; với 2ˣ = 4 ⇒ x = 2. Tổng các nghiệm là 0 + 2 = 2."
  },
  {
    "id": "M11_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình, bất phương trình mũ và logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương trình log₂x + log₂(x - 2) = 3 có nghiệm là:",
    "options": [
      "x = 2",
      "x = 4 và x = -2",
      "x = 4",
      "x = 5"
    ],
    "correctIndex": 2,
    "hint": "Đặt điều kiện x > 2, gộp hai logarit thành log₂[x(x - 2)] = 3.",
    "explanation": "Bước 1: Điều kiện xác định: x > 0 và x - 2 > 0 ⇔ x > 2.\nBước 2: Gộp logarit: log₂[x(x - 2)] = 3 ⇔ x² - 2x = 8 ⇔ x² - 2x - 8 = 0.\nBước 3: Giải được x = 4 (nhận) hoặc x = -2 (loại). Vậy nghiệm là x = 4."
  },
  {
    "id": "M11_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình, bất phương trình mũ và logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Số nghiệm của phương trình 2^(x² - 3x) = 1/4 là:",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Đưa 1/4 = 2⁻² rồi giải phương trình bậc hai x² - 3x = -2.",
    "explanation": "Bước 1: Phương trình tương đương 2^(x² - 3x) = 2⁻².\nBước 2: Suy ra x² - 3x = -2 ⇔ x² - 3x + 2 = 0.\nBước 3: Phương trình có 2 nghiệm phân biệt x = 1 và x = 2."
  },
  {
    "id": "M11_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình, bất phương trình mũ và logarit",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một chất phóng xạ có chu kì bán rã là 10 năm, tức là cứ sau 10 năm khối lượng giảm đi một nửa: m(t) = m₀ · (1/2)^(t/10). Hỏi sau bao nhiêu năm thì khối lượng còn lại bằng 1/8 khối lượng ban đầu?",
    "options": [
      "40 năm",
      "20 năm",
      "30 năm",
      "80 năm"
    ],
    "correctIndex": 2,
    "hint": "Giải phương trình (1/2)^(t/10) = 1/8 = (1/2)³.",
    "explanation": "Bước 1: Theo đề bài ta có m₀ · (1/2)^(t/10) = (1/8)m₀ ⇔ (1/2)^(t/10) = 1/8.\nBước 2: Viết 1/8 = (1/2)³, suy ra t / 10 = 3.\nBước 3: Giải ra t = 30 năm."
  },
  {
    "id": "M11_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình, bất phương trình mũ và logarit",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tập nghiệm của bất phương trình log²₂x - 3log₂x + 2 ≤ 0 là:",
    "options": [
      "[2; 4]",
      "[2; 8]",
      "(0; 2] ∪ [4; +∞)",
      "[1; 2]"
    ],
    "correctIndex": 0,
    "hint": "Đặt t = log₂x, giải bất phương trình bậc hai t² - 3t + 2 ≤ 0.",
    "explanation": "Bước 1: Điều kiện x > 0. Đặt t = log₂x, ta có t² - 3t + 2 ≤ 0 ⇔ 1 ≤ t ≤ 2.\nBước 2: Thay lại 1 ≤ log₂x ≤ 2.\nBước 3: Vì cơ số 2 > 1 nên 2¹ ≤ x ≤ 2², tức là tập nghiệm [2; 4]."
  },
  {
    "id": "M11_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình, bất phương trình mũ và logarit",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một người gửi 100 triệu đồng với lãi suất kép 0,5%/tháng. Hỏi sau ít nhất bao nhiêu tháng người đó thu được tổng số tiền vượt quá 120 triệu đồng? (Biết log_(1,005)(1,2) ≈ 36,55)",
    "options": [
      "35 tháng",
      "40 tháng",
      "36 tháng",
      "37 tháng"
    ],
    "correctIndex": 3,
    "hint": "Giải 100 · (1,005)ⁿ > 120 ⇔ (1,005)ⁿ > 1,2.",
    "explanation": "Bước 1: Số tiền sau n tháng là Tₙ = 100 · (1 + 0,005)ⁿ = 100 · (1,005)ⁿ.\nBước 2: Yêu cầu Tₙ > 120 ⇔ (1,005)ⁿ > 1,2 ⇔ n > log_(1,005)(1,2) ≈ 36,55.\nBước 3: Vì n là số nguyên dương nên cần ít nhất n = 37 tháng."
  },
  {
    "id": "M11_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Hai đường thẳng vuông góc & Đường thẳng vuông góc mặt phẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong không gian, điều kiện đủ để một đường thẳng d vuông góc với mặt phẳng (P) là:",
    "options": [
      "d vuông góc với hai đường thẳng cắt nhau nằm trong (P)",
      "d vuông góc với một đường thẳng nằm trong (P)",
      "d vuông góc với hai đường thẳng song song nằm trong (P)",
      "d cắt (P) tại một điểm"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại định lí dấu hiệu nhận biết đường thẳng vuông góc với mặt phẳng.",
    "explanation": "Bước 1: Nếu đường thẳng d vuông góc với hai đường thẳng cắt nhau a và b cùng nằm trong (P).\nBước 2: Thì d vuông góc với mọi đường thẳng trong (P).\nBước 3: Do đó d ⊥ (P)."
  },
  {
    "id": "M11_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Hai đường thẳng vuông góc & Đường thẳng vuông góc mặt phẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hình lập phương ABCD.A'B'C'D'. Góc giữa hai đường thẳng AB và B'C' bằng:",
    "options": [
      "0°",
      "90°",
      "45°",
      "60°"
    ],
    "correctIndex": 1,
    "hint": "Vì B'C' ∥ BC nên góc giữa AB và B'C' bằng góc giữa AB và BC.",
    "explanation": "Bước 1: Trong hình lập phương, B'C' ∥ BC.\nBước 2: Do đó góc giữa AB và B'C' bằng góc giữa AB và BC.\nBước 3: Vì ABCD là hình vuông nên AB ⊥ BC, suy ra góc bằng 90°."
  },
  {
    "id": "M11_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Hai đường thẳng vuông góc & Đường thẳng vuông góc mặt phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình lập phương ABCD.A'B'C'D'. Góc giữa hai đường thẳng AC và A'D' bằng:",
    "options": [
      "90°",
      "60°",
      "45°",
      "30°"
    ],
    "correctIndex": 2,
    "hint": "Thay A'D' bằng đường thẳng song song AD trong mặt phẳng (ABCD).",
    "explanation": "Bước 1: Vì A'D' ∥ AD nên góc giữa AC và A'D' bằng góc giữa AC và AD.\nBước 2: Trong hình vuông ABCD, đường chéo AC tạo với cạnh AD một góc ∠CAD = 45°.\nBước 3: Vậy góc giữa AC và A'D' bằng 45°."
  },
  {
    "id": "M11_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Hai đường thẳng vuông góc & Đường thẳng vuông góc mặt phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có SA ⊥ (ABCD) và đáy ABCD là hình chữ nhật. Đường thẳng BC vuông góc với mặt phẳng nào sau đây?",
    "options": [
      "(SCD)",
      "(SAC)",
      "(SAB)",
      "(SAD)"
    ],
    "correctIndex": 2,
    "hint": "Chứng minh BC ⊥ AB và BC ⊥ SA.",
    "explanation": "Bước 1: Vì ABCD là hình chữ nhật nên BC ⊥ AB.\nBước 2: Vì SA ⊥ (ABCD) và BC ⊂ (ABCD) nên SA ⊥ BC.\nBước 3: Vì BC vuông góc với hai đường thẳng cắt nhau AB và SA trong (SAB) nên BC ⊥ (SAB)."
  },
  {
    "id": "M11_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Hai đường thẳng vuông góc & Đường thẳng vuông góc mặt phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABC có SA ⊥ (ABC) và đáy ABC là tam giác vuông tại B. Khẳng định nào sau đây đúng?",
    "options": [
      "BC ⊥ SB",
      "AB ⊥ SC",
      "BC ⊥ SA sai",
      "AC ⊥ SB"
    ],
    "correctIndex": 0,
    "hint": "Chứng minh BC ⊥ (SAB) suy ra BC ⊥ SB (hoặc dùng định lí ba đường vuông góc).",
    "explanation": "Bước 1: Ta có SA ⊥ (ABC) ⇒ SA ⊥ BC.\nBước 2: Lại có ΔABC vuông tại B ⇒ AB ⊥ BC. Suy ra BC ⊥ (SAB).\nBước 3: Vì SB ⊂ (SAB) nên BC ⊥ SB."
  },
  {
    "id": "M11_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Hai đường thẳng vuông góc & Đường thẳng vuông góc mặt phẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong không gian, cho đường thẳng a vuông góc với mặt phẳng (P) và đường thẳng b song song với (P). Góc giữa hai đường thẳng a và b bằng:",
    "options": [
      "45°",
      "0°",
      "90°",
      "60°"
    ],
    "correctIndex": 2,
    "hint": "Nếu a ⊥ (P) thì a vuông góc với mọi đường thẳng nằm trong (P), mà b ∥ b' với b' ⊂ (P).",
    "explanation": "Bước 1: Vì b ∥ (P) nên tồn tại đường thẳng b' ⊂ (P) sao cho b ∥ b'.\nBước 2: Vì a ⊥ (P) và b' ⊂ (P) nên a ⊥ b'.\nBước 3: Suy ra a ⊥ b, tức góc giữa a và b bằng 90°."
  },
  {
    "id": "M11_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Hai đường thẳng vuông góc & Đường thẳng vuông góc mặt phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tứ diện đều ABCD (tất cả các cạnh bằng nhau). Góc giữa hai đường thẳng AB và CD bằng:",
    "options": [
      "90°",
      "60°",
      "30°",
      "45°"
    ],
    "correctIndex": 0,
    "hint": "Gọi M là trung điểm CD, chứng minh CD ⊥ (ABM) suy ra CD ⊥ AB.",
    "explanation": "Bước 1: Gọi M là trung điểm của CD.\nBước 2: Vì ΔACD và ΔBCD là các tam giác đều nên AM ⊥ CD và BM ⊥ CD.\nBước 3: Suy ra CD ⊥ (ABM) ⇒ CD ⊥ AB. Vậy góc giữa AB và CD bằng 90°."
  },
  {
    "id": "M11_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Hai đường thẳng vuông góc & Đường thẳng vuông góc mặt phẳng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hình chóp S.ABCD có SA ⊥ (ABCD), đáy ABCD là hình vuông tâm O. Gọi H là hình chiếu vuông góc của A trên SO. Khẳng định nào sau đây đúng?",
    "options": [
      "SO ⊥ (ABCD)",
      "BD ⊥ (SAC)",
      "AH ⊥ (SCD)",
      "SC ⊥ (ABD)"
    ],
    "correctIndex": 1,
    "hint": "Trong hình vuông có BD ⊥ AC, kết hợp với SA ⊥ BD.",
    "explanation": "Bước 1: Trong hình vuông ABCD, hai đường chéo vuông góc: BD ⊥ AC.\nBước 2: Mặt khác SA ⊥ (ABCD) nên SA ⊥ BD.\nBước 3: Vì BD vuông góc với hai đường thẳng cắt nhau AC và SA trong (SAC) nên BD ⊥ (SAC)."
  },
  {
    "id": "M11_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Hai đường thẳng vuông góc & Đường thẳng vuông góc mặt phẳng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hình chóp S.ABCD có đáy là hình thoi tâm O, cạnh bên SA = SC và SB = SD. Đường thẳng SO vuông góc với mặt phẳng nào?",
    "options": [
      "(SCD)",
      "(SAB)",
      "(ABCD)",
      "(SBC)"
    ],
    "correctIndex": 2,
    "hint": "Tam giác SAC cân tại S có O là trung điểm AC nên SO ⊥ AC; tương tự với tam giác SBD.",
    "explanation": "Bước 1: Vì SA = SC và O là trung điểm AC nên ΔSAC cân tại S có trung tuyến SO đồng thời là đường cao ⇒ SO ⊥ AC.\nBước 2: Tương tự vì SB = SD và O là trung điểm BD nên SO ⊥ BD.\nBước 3: Suy ra SO ⊥ (ABCD)."
  },
  {
    "id": "M11_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Hai đường thẳng vuông góc & Đường thẳng vuông góc mặt phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABC có SA ⊥ (ABC), đáy ABC là tam giác vuông cân tại A. Gọi M là trung điểm BC. Đường thẳng BC vuông góc với mặt phẳng nào?",
    "options": [
      "(SAC)",
      "(SAB)",
      "(SAM)",
      "(SBC)"
    ],
    "correctIndex": 2,
    "hint": "Chứng minh BC ⊥ AM và BC ⊥ SA.",
    "explanation": "Bước 1: Vì ΔABC cân tại A và M là trung điểm BC nên đường trung tuyến AM đồng thời là đường cao: AM ⊥ BC.\nBước 2: Vì SA ⊥ (ABC) nên SA ⊥ BC.\nBước 3: Do đó BC ⊥ (SAM)."
  },
  {
    "id": "M11_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Phép chiếu vuông góc & Góc giữa đường thẳng và mặt phẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hình chóp S.ABCD có SA ⊥ (ABCD). Hình chiếu vuông góc của cạnh bên SC trên mặt phẳng đáy (ABCD) là:",
    "options": [
      "BC",
      "SA",
      "DC",
      "AC"
    ],
    "correctIndex": 3,
    "hint": "Điểm C nằm trên (ABCD) nên hình chiếu của C là chính nó; hình chiếu của S là A.",
    "explanation": "Bước 1: Vì SA ⊥ (ABCD) nên A là hình chiếu vuông góc của S lên (ABCD).\nBước 2: Điểm C thuộc (ABCD) nên hình chiếu của C là chính C.\nBước 3: Do đó hình chiếu vuông góc của SC lên (ABCD) là đoạn AC."
  },
  {
    "id": "M11_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Phép chiếu vuông góc & Góc giữa đường thẳng và mặt phẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Góc giữa đường thẳng d và mặt phẳng (P) luôn nằm trong phạm vi nào?",
    "options": [
      "(0°; 90°)",
      "[0°; 180°]",
      "[0°; 90°]",
      "(0°; 180°)"
    ],
    "correctIndex": 2,
    "hint": "Góc giữa đường thẳng và mặt phẳng là góc nhọn hoặc 0° hoặc 90°.",
    "explanation": "Bước 1: Nếu d ∥ (P) hoặc d ⊂ (P) thì góc giữa d và (P) bằng 0°.\nBước 2: Nếu d ⊥ (P) thì góc giữa d và (P) bằng 90°.\nBước 3: Trường hợp còn lại là góc nhọn giữa d và hình chiếu d' của nó trên (P), nên nằm trong [0°; 90°]."
  },
  {
    "id": "M11_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Phép chiếu vuông góc & Góc giữa đường thẳng và mặt phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABC có SA ⊥ (ABC), SA = a√3, đáy ABC là tam giác đều cạnh a. Góc giữa đường thẳng SB và mặt phẳng (ABC) bằng:",
    "options": [
      "30°",
      "90°",
      "60°",
      "45°"
    ],
    "correctIndex": 2,
    "hint": "Hình chiếu của SB trên (ABC) là AB, tính tan ∠SBA = SA / AB.",
    "explanation": "Bước 1: Vì SA ⊥ (ABC) nên hình chiếu của SB lên (ABC) là AB, suy ra góc giữa SB và (ABC) là ∠SBA.\nBước 2: Trong ΔSAB vuông tại A, ta có tan ∠SBA = SA / AB = (a√3) / a = √3.\nBước 3: Suy ra ∠SBA = 60°."
  },
  {
    "id": "M11_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Phép chiếu vuông góc & Góc giữa đường thẳng và mặt phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có đáy ABCD là hình vuông cạnh a, SA ⊥ (ABCD) và SA = a√2. Góc giữa đường thẳng SC và mặt phẳng (ABCD) là:",
    "options": [
      "45°",
      "30°",
      "90°",
      "60°"
    ],
    "correctIndex": 0,
    "hint": "Hình chiếu của SC lên (ABCD) là AC = a√2.",
    "explanation": "Bước 1: Góc giữa SC và (ABCD) là góc ∠SCA (vì SA ⊥ (ABCD)).\nBước 2: Trong hình vuông ABCD cạnh a, đường chéo AC = a√2.\nBước 3: Trong ΔSAC vuông tại A, tan ∠SCA = SA / AC = (a√2) / (a√2) = 1 ⇒ ∠SCA = 45°."
  },
  {
    "id": "M11_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Phép chiếu vuông góc & Góc giữa đường thẳng và mặt phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình lăng trụ đứng ABC.A'B'C' có đáy ABC là tam giác vuông cân tại A với AB = a, cạnh bên AA' = a. Góc giữa đường thẳng A'B và mặt phẳng (ABC) bằng:",
    "options": [
      "90°",
      "45°",
      "30°",
      "60°"
    ],
    "correctIndex": 1,
    "hint": "Vì lăng trụ đứng nên A'A ⊥ (ABC), hình chiếu của A'B là AB.",
    "explanation": "Bước 1: Do A'A ⊥ (ABC) nên hình chiếu của A'B lên (ABC) là AB.\nBước 2: Góc giữa A'B và (ABC) là ∠A'BA.\nBước 3: Trong ΔA'AB vuông tại A có AA' = AB = a nên là tam giác vuông cân, suy ra ∠A'BA = 45°."
  },
  {
    "id": "M11_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Phép chiếu vuông góc & Góc giữa đường thẳng và mặt phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABC có SA ⊥ (ABC), đáy ABC là tam giác vuông tại B với AB = a, BC = a√3, SA = 2a. Sin của góc giữa đường thẳng SC và mặt phẳng (SAB) là:",
    "options": [
      "√3 / 2",
      "√6 / 4",
      "1 / 2",
      "√2 / 2"
    ],
    "correctIndex": 1,
    "hint": "Chứng minh BC ⊥ (SAB) nên hình chiếu của SC lên (SAB) là SB, góc là ∠CSB.",
    "explanation": "Bước 1: Vì BC ⊥ AB và BC ⊥ SA nên BC ⊥ (SAB). Vậy hình chiếu của SC lên (SAB) là SB, góc cần tìm là ∠CSB.\nBước 2: Trong ΔSAB vuông tại A: SB = √(SA² + AB²) = √(4a² + a²) = a√5. Trong ΔSBC vuông tại B: SC = √(SB² + BC²) = √(5a² + 3a²) = 2a√2.\nBước 3: Suy ra sin ∠CSB = BC / SC = (a√3) / (2a√2) = √6 / 4."
  },
  {
    "id": "M11_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Phép chiếu vuông góc & Góc giữa đường thẳng và mặt phẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hình lập phương ABCD.A'B'C'D' cạnh a. Tang của góc giữa đường chéo A'C và mặt phẳng đáy (ABCD) bằng:",
    "options": [
      "√2",
      "1",
      "1 / √2",
      "√3"
    ],
    "correctIndex": 2,
    "hint": "A'A ⊥ (ABCD), góc là ∠A'CA với AA' = a và AC = a√2.",
    "explanation": "Bước 1: Vì AA' ⊥ (ABCD) nên góc giữa A'C và (ABCD) là ∠A'CA.\nBước 2: Ta có AA' = a và đường chéo đáy AC = a√2.\nBước 3: Trong ΔA'AC vuông tại A, tan ∠A'CA = AA' / AC = a / (a√2) = 1 / √2."
  },
  {
    "id": "M11_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Phép chiếu vuông góc & Góc giữa đường thẳng và mặt phẳng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hình chóp đều S.ABCD có cạnh đáy bằng a, cạnh bên bằng a√2. Góc giữa cạnh bên SA và mặt phẳng đáy (ABCD) bằng:",
    "options": [
      "30°",
      "75°",
      "60°",
      "45°"
    ],
    "correctIndex": 2,
    "hint": "Chân đường cao từ S xuống (ABCD) là tâm O của hình vuông, AO = a√2 / 2.",
    "explanation": "Bước 1: Gọi O là tâm hình vuông ABCD, ta có SO ⊥ (ABCD) nên góc giữa SA và (ABCD) là ∠SAO.\nBước 2: Đường chéo AC = a√2 ⇒ AO = AC/2 = a√2 / 2.\nBước 3: Trong ΔSAO vuông tại O, cos ∠SAO = AO / SA = (a√2/2) / (a√2) = 1/2 ⇒ ∠SAO = 60°."
  },
  {
    "id": "M11_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Phép chiếu vuông góc & Góc giữa đường thẳng và mặt phẳng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hình chóp S.ABC có đáy ABC là tam giác vuông cân tại B, AC = 2a, SA ⊥ (ABC) và SA = a. Gọi φ là góc giữa SC và mặt phẳng (SAB). Giá trị cos φ là:",
    "options": [
      "√3 / 5",
      "√10 / 5",
      "√15 / 5",
      "2 / 5"
    ],
    "correctIndex": 2,
    "hint": "Tính AB = BC = a√2, SB = √(SA² + AB²) = a√3, SC = √(SA² + AC²) = a√5.",
    "explanation": "Bước 1: Tam giác ABC vuông cân tại B có AC = 2a nên AB = BC = AC/√2 = a√2.\nBước 2: Vì BC ⊥ (SAB) nên góc giữa SC và (SAB) là φ = ∠CSB (tam giác SBC vuông tại B).\nBước 3: Ta có SB = √(SA² + AB²) = √(a² + 2a²) = a√3; SC = √(SA² + AC²) = √(a² + 4a²) = a√5. Vậy cos φ = SB / SC = √3 / √5 = √15 / 5."
  },
  {
    "id": "M11_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Phép chiếu vuông góc & Góc giữa đường thẳng và mặt phẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Một cột điện cao 6 m dựng vuông góc trên mặt đất phẳng. Khi tia nắng mặt trời tạo với mặt đất một góc 60°, độ dài bóng của cột điện trên mặt đất bằng:",
    "options": [
      "2√3 m",
      "6√3 m",
      "3√2 m",
      "3 m"
    ],
    "correctIndex": 0,
    "hint": "Bóng cột điện là cạnh kề của góc 60° trong tam giác vuông có cạnh đối bằng 6 m.",
    "explanation": "Bước 1: Mô hình hóa thành tam giác vuông tại chân cột điện, chiều cao h = 6 m, góc nâng mặt trời α = 60°.\nBước 2: Độ dài bóng l thỏa mãn tan 60° = h / l ⇒ l = h / tan 60°.\nBước 3: Tính được l = 6 / √3 = 2√3 m."
  },
  {
    "id": "M11_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hai mặt phẳng vuông góc & Góc nhị diện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điều kiện đủ để hai mặt phẳng (P) và (Q) vuông góc với nhau là:",
    "options": [
      "Mặt phẳng (P) chứa một đường thẳng vuông góc với (Q)",
      "(P) và (Q) cắt nhau",
      "Mọi đường thẳng trong (P) đều vuông góc với (Q)",
      "Mặt phẳng (P) chứa một đường thẳng song song với (Q)"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại định lí dấu hiệu nhận biết hai mặt phẳng vuông góc.",
    "explanation": "Bước 1: Theo định lí về điều kiện hai mặt phẳng vuông góc.\nBước 2: Nếu mặt phẳng này chứa một đường thẳng vuông góc với mặt phẳng kia.\nBước 3: Thì hai mặt phẳng đó vuông góc với nhau."
  },
  {
    "id": "M11_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hai mặt phẳng vuông góc & Góc nhị diện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu hai mặt phẳng (P) và (Q) vuông góc với nhau và cắt nhau theo giao tuyến d, thì đường thẳng nào nằm trong (P) sẽ vuông góc với (Q)?",
    "options": [
      "Bất kì đường thẳng nào nằm trong (P)",
      "Đường thẳng nằm trong (P) và song song với d",
      "Đường thẳng nằm trong (P) và vuông góc với giao tuyến d",
      "Đường thẳng đi qua một điểm trên d"
    ],
    "correctIndex": 2,
    "hint": "Đây là tính chất cơ bản rất hay dùng để dựng đường cao từ hai mặt phẳng vuông góc.",
    "explanation": "Bước 1: Cho (P) ⊥ (Q) và (P) ∩ (Q) = d.\nBước 2: Đường thẳng a ⊂ (P) thỏa mãn a ⊥ d.\nBước 3: Theo định lí tính chất, ta suy ra a ⊥ (Q)."
  },
  {
    "id": "M11_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hai mặt phẳng vuông góc & Góc nhị diện",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có SA ⊥ (ABCD) và đáy ABCD là hình vuông. Mặt phẳng (SAC) vuông góc với mặt phẳng nào sau đây?",
    "options": [
      "(SBD)",
      "(SBC)",
      "(SAD)",
      "(SAB)"
    ],
    "correctIndex": 0,
    "hint": "Chứng minh BD ⊥ (SAC), mà BD ⊂ (SBD).",
    "explanation": "Bước 1: Trong hình vuông ABCD, BD ⊥ AC.\nBước 2: Vì SA ⊥ (ABCD) nên SA ⊥ BD, suy ra BD ⊥ (SAC).\nBước 3: Vì BD ⊂ (SBD) nên mặt phẳng (SBD) ⊥ (SAC)."
  },
  {
    "id": "M11_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hai mặt phẳng vuông góc & Góc nhị diện",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABC có SA ⊥ (ABC), đáy ABC là tam giác vuông tại B. Mặt phẳng (SBC) vuông góc với mặt phẳng nào?",
    "options": [
      "(SAB)",
      "(ABC)",
      "(SAC)",
      "Không vuông góc với mặt nào trong các mặt trên"
    ],
    "correctIndex": 0,
    "hint": "Ta đã biết BC ⊥ (SAB), mà BC nằm trong (SBC).",
    "explanation": "Bước 1: Ta có BC ⊥ AB (do ΔABC vuông tại B) và BC ⊥ SA (do SA ⊥ (ABC)).\nBước 2: Suy ra BC ⊥ (SAB).\nBước 3: Vì BC ⊂ (SBC) nên (SBC) ⊥ (SAB)."
  },
  {
    "id": "M11_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hai mặt phẳng vuông góc & Góc nhị diện",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có đáy ABCD là hình vuông cạnh a, SA ⊥ (ABCD) và SA = a. Số đo góc nhị diện [S, CD, A] bằng:",
    "options": [
      "30°",
      "90°",
      "45°",
      "60°"
    ],
    "correctIndex": 2,
    "hint": "Tìm hai tia thuộc (SCD) và (ABCD) cùng vuông góc với giao tuyến CD tại D.",
    "explanation": "Bước 1: Giao tuyến của (SCD) và (ABCD) là CD. Ta có AD ⊥ CD và SD ⊥ CD (do CD ⊥ (SAD)).\nBước 2: Do đó góc phẳng nhị diện của [S, CD, A] là ∠SDA.\nBước 3: Trong ΔSAD vuông tại A có SA = AD = a nên ∠SDA = 45°."
  },
  {
    "id": "M11_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hai mặt phẳng vuông góc & Góc nhị diện",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp đều S.ABCD có tất cả các cạnh đều bằng a. Gọi O là tâm đáy ABCD. Số đo góc giữa mặt bên (SCD) và mặt đáy (ABCD) có tang bằng:",
    "options": [
      "√2 / 2",
      "√3",
      "√2",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Gọi M là trung điểm CD, góc cần tìm là ∠SMO. Tính SO từ tam giác vuông SAO và OM = a/2.",
    "explanation": "Bước 1: Gọi M là trung điểm CD, ta có OM ⊥ CD và SM ⊥ CD ⇒ góc cần tìm là ∠SMO.\nBước 2: Ta có AO = a√2/2, SA = a ⇒ SO = √(SA² - AO²) = √(a² - a²/2) = a√2/2.\nBước 3: Lại có OM = a/2, suy ra tan ∠SMO = SO / OM = (a√2/2) / (a/2) = √2."
  },
  {
    "id": "M11_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hai mặt phẳng vuông góc & Góc nhị diện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hình lăng trụ có các cạnh bên vuông góc với mặt phẳng đáy và có đáy là đa giác đều được gọi là:",
    "options": [
      "Hình lập phương",
      "Hình lăng trụ đều",
      "Hình lăng trụ xiên",
      "Hình hộp chữ nhật"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại định nghĩa hình lăng trụ đứng và hình lăng trụ đều.",
    "explanation": "Bước 1: Hình lăng trụ có cạnh bên vuông góc với đáy là hình lăng trụ đứng.\nBước 2: Hình lăng trụ đứng có đáy là đa giác đều.\nBước 3: Được gọi là hình lăng trụ đều."
  },
  {
    "id": "M11_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hai mặt phẳng vuông góc & Góc nhị diện",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hình chóp S.ABC có đáy ABC là tam giác đều cạnh a, tam giác SAB đều và nằm trong mặt phẳng vuông góc với đáy (ABC). Gọi M là trung điểm AB. Khẳng định nào sau đây đúng?",
    "options": [
      "SA ⊥ (ABC)",
      "SC ⊥ (ABC)",
      "SB ⊥ (ABC)",
      "SM ⊥ (ABC) và SM = a√3 / 2"
    ],
    "correctIndex": 3,
    "hint": "Vì (SAB) ⊥ (ABC) theo giao tuyến AB, đường cao SM của ΔSAB vuông góc với AB nên SM ⊥ (ABC).",
    "explanation": "Bước 1: Tam giác SAB đều cạnh a có M là trung điểm AB ⇒ SM ⊥ AB và SM = a√3 / 2.\nBước 2: Lại có (SAB) ⊥ (ABC) theo giao tuyến AB.\nBước 3: Theo tính chất hai mặt phẳng vuông góc, suy ra SM ⊥ (ABC)."
  },
  {
    "id": "M11_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hai mặt phẳng vuông góc & Góc nhị diện",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hình lập phương ABCD.A'B'C'D' cạnh a. Tang của góc giữa mặt phẳng (A'BD) và mặt phẳng đáy (ABCD) bằng:",
    "options": [
      "1 / √2",
      "1",
      "√3",
      "√2"
    ],
    "correctIndex": 3,
    "hint": "Gọi O là tâm đáy ABCD, góc là ∠A'OA với AA' = a và AO = a√2/2.",
    "explanation": "Bước 1: Giao tuyến của (A'BD) và (ABCD) là BD. Gọi O = AC ∩ BD, ta có AO ⊥ BD và A'O ⊥ BD.\nBước 2: Do đó góc giữa hai mặt phẳng là ∠A'OA.\nBước 3: Trong ΔA'AO vuông tại A, AA' = a và AO = a√2/2 ⇒ tan ∠A'OA = a / (a√2/2) = √2."
  },
  {
    "id": "M11_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hai mặt phẳng vuông góc & Góc nhị diện",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai bức tường của một căn phòng giao nhau theo một đường thẳng đứng và cùng vuông góc với sàn nhà. Góc nhị diện tạo bởi hai bức tường đó nếu chúng vuông góc với nhau bằng:",
    "options": [
      "180°",
      "60°",
      "90°",
      "45°"
    ],
    "correctIndex": 2,
    "hint": "Hai mặt phẳng vuông góc có số đo góc nhị diện bằng 90°.",
    "explanation": "Bước 1: Hai bức tường vuông góc với sàn nhà nên giao tuyến của chúng vuông góc với sàn.\nBước 2: Khi hai bức tường vuông góc với nhau, góc phẳng nhị diện nằm trên sàn nhà bằng 90°.\nBước 3: Vậy số đo góc nhị diện bằng 90°."
  },
  {
    "id": "M11_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Khoảng cách và Thể tích khối lăng trụ, khối chóp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công thức tính thể tích V của khối chóp có diện tích đáy B và chiều cao h là:",
    "options": [
      "V = B·h",
      "V = (1/3)·B·h",
      "V = (1/2)·B·h",
      "V = (4/3)·B·h"
    ],
    "correctIndex": 1,
    "hint": "Thể tích khối chóp bằng 1/3 thể tích khối lăng trụ cùng đáy và chiều cao.",
    "explanation": "Bước 1: Thể tích khối lăng trụ là B · h.\nBước 2: Thể tích khối chóp có diện tích đáy B và chiều cao h bằng một phần ba tích của B và h.\nBước 3: Công thức là V = (1/3)·B·h."
  },
  {
    "id": "M11_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Khoảng cách và Thể tích khối lăng trụ, khối chóp",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho khối lăng trụ đứng ABC.A'B'C' có đáy ABC là tam giác vuông tại A, AB = 3, AC = 4, cạnh bên AA' = 5. Thể tích của khối lăng trụ là:",
    "options": [
      "60",
      "20",
      "10",
      "30"
    ],
    "correctIndex": 3,
    "hint": "Tính diện tích đáy B = (1/2)·AB·AC rồi nhân với chiều cao h = AA'.",
    "explanation": "Bước 1: Diện tích tam giác đáy ABC vuông tại A là B = (1/2)·3·4 = 6.\nBước 2: Vì là lăng trụ đứng nên chiều cao h = AA' = 5.\nBước 3: Thể tích khối lăng trụ V = B · h = 6 · 5 = 30."
  },
  {
    "id": "M11_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Khoảng cách và Thể tích khối lăng trụ, khối chóp",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có đáy ABCD là hình chữ nhật với AB = 4, AD = 6, SA ⊥ (ABCD) và SA = 5. Thể tích khối chóp S.ABCD bằng:",
    "options": [
      "20",
      "120",
      "40",
      "60"
    ],
    "correctIndex": 2,
    "hint": "Tính B = AB · AD và dùng V = (1/3)·B·SA.",
    "explanation": "Bước 1: Diện tích đáy hình chữ nhật là B = 4 · 6 = 24.\nBước 2: Chiều cao khối chóp là h = SA = 5.\nBước 3: Thể tích V = (1/3) · 24 · 5 = 40."
  },
  {
    "id": "M11_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Khoảng cách và Thể tích khối lăng trụ, khối chóp",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có SA ⊥ (ABCD), đáy ABCD là hình vuông cạnh a, SA = a. Khoảng cách từ điểm S đến mặt phẳng (ABCD) bằng:",
    "options": [
      "a/2",
      "a√2",
      "a√3",
      "a"
    ],
    "correctIndex": 3,
    "hint": "Vì SA ⊥ (ABCD) nên SA chính là khoảng cách từ S đến (ABCD).",
    "explanation": "Bước 1: Khoảng cách từ điểm S đến mặt phẳng (ABCD) là độ dài đoạn vuông góc hạ từ S xuống (ABCD).\nBước 2: Theo giả thiết, SA ⊥ (ABCD) với A ∈ (ABCD).\nBước 3: Vậy d(S, (ABCD)) = SA = a."
  },
  {
    "id": "M11_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Khoảng cách và Thể tích khối lăng trụ, khối chóp",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABC có SA ⊥ (ABC), đáy ABC là tam giác vuông tại B với AB = a, SA = a. Khoảng cách từ điểm A đến mặt phẳng (SBC) bằng:",
    "options": [
      "a / 2",
      "a",
      "a√3 / 2",
      "a√2 / 2"
    ],
    "correctIndex": 3,
    "hint": "Kẻ AH ⊥ SB (H ∈ SB). Chứng minh AH ⊥ (SBC) vì BC ⊥ (SAB).",
    "explanation": "Bước 1: Ta có BC ⊥ (SAB). Trong (SAB), kẻ AH ⊥ SB tại H thì AH ⊥ BC, suy ra AH ⊥ (SBC).\nBước 2: Vậy d(A, (SBC)) = AH.\nBước 3: Trong ΔSAB vuông cân tại A (SA = AB = a), đường cao AH = a / √2 = a√2 / 2."
  },
  {
    "id": "M11_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Khoảng cách và Thể tích khối lăng trụ, khối chóp",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình lập phương ABCD.A'B'C'D' cạnh a. Khoảng cách giữa hai đường thẳng chéo nhau AA' và BC là:",
    "options": [
      "a",
      "a/2",
      "a√3",
      "a√2"
    ],
    "correctIndex": 0,
    "hint": "Đoạn vuông góc chung của AA' và BC chính là cạnh AB.",
    "explanation": "Bước 1: Ta có AB ⊥ AA' (vì ABB'A' là hình vuông) và AB ⊥ BC (vì ABCD là hình vuông).\nBước 2: Do đó AB là đoạn vuông góc chung của hai đường thẳng chéo nhau AA' và BC.\nBước 3: Vậy d(AA', BC) = AB = a."
  },
  {
    "id": "M11_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Khoảng cách và Thể tích khối lăng trụ, khối chóp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thể tích của khối lập phương có cạnh bằng 3a là:",
    "options": [
      "18a³",
      "27a³",
      "9a³",
      "3a³"
    ],
    "correctIndex": 1,
    "hint": "Thể tích khối lập phương cạnh x là x³.",
    "explanation": "Bước 1: Khối lập phương có cạnh x = 3a.\nBước 2: Áp dụng công thức V = x³ = (3a)³.\nBước 3: Tính được V = 27a³."
  },
  {
    "id": "M11_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Khoảng cách và Thể tích khối lăng trụ, khối chóp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho tứ diện đều ABCD có cạnh bằng a. Thể tích của khối tứ diện đều ABCD là:",
    "options": [
      "a³√2 / 12",
      "a³√3 / 12",
      "a³√2 / 4",
      "a³√3 / 4"
    ],
    "correctIndex": 0,
    "hint": "Diện tích đáy S = a²√3 / 4, chiều cao h = √(a² - R²) với R = a√3 / 3.",
    "explanation": "Bước 1: Diện tích tam giác đều BCD cạnh a là B = a²√3 / 4.\nBước 2: Gọi G là trọng tâm ΔBCD, ta có BG = a√3 / 3 ⇒ chiều cao AG = √(a² - a²/3) = a√6 / 3.\nBước 3: Thể tích V = (1/3) · (a²√3 / 4) · (a√6 / 3) = a³√18 / 36 = a³√2 / 12."
  },
  {
    "id": "M11_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Khoảng cách và Thể tích khối lăng trụ, khối chóp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hình chóp S.ABCD có đáy ABCD là hình vuông cạnh a, SA ⊥ (ABCD) và SA = a√2. Khoảng cách giữa hai đường thẳng chéo nhau SD và AB bằng:",
    "options": [
      "a√3 / 2",
      "a√2 / 2",
      "a√6 / 3",
      "a"
    ],
    "correctIndex": 2,
    "hint": "Vì AB ∥ CD nên AB ∥ (SCD), suy ra d(AB, SD) = d(A, (SCD)).",
    "explanation": "Bước 1: Vì AB ∥ CD nên AB ∥ (SCD), suy ra d(AB, SD) = d(AB, (SCD)) = d(A, (SCD)).\nBước 2: Kẻ AH ⊥ SD tại H. Vì CD ⊥ (SAD) nên CD ⊥ AH, suy ra AH ⊥ (SCD), tức d(A, (SCD)) = AH.\nBước 3: Trong ΔSAD vuông tại A: 1/AH² = 1/SA² + 1/AD² = 1/(2a²) + 1/a² = 3/(2a²) ⇒ AH = a√6 / 3."
  },
  {
    "id": "M11_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Khoảng cách và Thể tích khối lăng trụ, khối chóp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một khối chóp cụt tứ giác đều có cạnh đáy lớn bằng 4 cm, cạnh đáy nhỏ bằng 2 cm và chiều cao bằng 3 cm. Thể tích của khối chóp cụt này là:",
    "options": [
      "36 cm³",
      "28 cm³",
      "20 cm³",
      "84 cm³"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức V = (h/3)·(B₁ + B₂ + √(B₁·B₂)).",
    "explanation": "Bước 1: Diện tích hai đáy hình vuông lần lượt là B₁ = 4² = 16 cm² và B₂ = 2² = 4 cm².\nBước 2: Áp dụng công thức thể tích chóp cụt: V = (3/3) · (16 + 4 + √(16·4)).\nBước 3: Tính được V = 1 · (20 + 8) = 28 cm³."
  },
  {
    "id": "M11_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Mũ - Logarit & Quan hệ vuông góc",
    "category": "exam",
    "difficulty": "easy",
    "question": "Rút gọn biểu thức Q = b^(5/3) : ³√b (với b > 0):",
    "options": [
      "b^(4/3)",
      "b^(5/9)",
      "b²",
      "b^(2/3)"
    ],
    "correctIndex": 0,
    "hint": "Viết ³√b = b^(1/3) rồi trừ hai số mũ.",
    "explanation": "Bước 1: Đưa về lũy thừa: ³√b = b^(1/3).\nBước 2: Chia hai lũy thừa cùng cơ số: Q = b^(5/3 - 1/3).\nBước 3: Kết quả thu được là b^(4/3)."
  },
  {
    "id": "M11_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Mũ - Logarit & Quan hệ vuông góc",
    "category": "exam",
    "difficulty": "easy",
    "question": "Với a > 0, a ≠ 1, giá trị của logₐ(1 / a²) bằng:",
    "options": [
      "1/2",
      "2",
      "-1/2",
      "-2"
    ],
    "correctIndex": 3,
    "hint": "Viết 1 / a² = a⁻².",
    "explanation": "Bước 1: Biến đổi 1 / a² = a⁻².\nBước 2: Áp dụng logₐ(a^α) = α.\nBước 3: Ta được logₐ(a⁻²) = -2."
  },
  {
    "id": "M11_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Mũ - Logarit & Quan hệ vuông góc",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tập nghiệm của phương trình log₃(x² - 7) = 2 là:",
    "options": [
      "{√13; -√13}",
      "{-3; 3}",
      "{-4; 4}",
      "{4}"
    ],
    "correctIndex": 2,
    "hint": "Giải x² - 7 = 3² = 9 và kiểm tra điều kiện x² - 7 > 0.",
    "explanation": "Bước 1: Điều kiện x² - 7 > 0.\nBước 2: Phương trình cho x² - 7 = 3² = 9 ⇔ x² = 16.\nBước 3: Suy ra x = 4 hoặc x = -4 (cả hai đều thỏa mãn điều kiện). Tập nghiệm là {-4; 4}."
  },
  {
    "id": "M11_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Mũ - Logarit & Quan hệ vuông góc",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tập nghiệm của bất phương trình 5^(2x - 1) > 25 là:",
    "options": [
      "(3/2; +∞)",
      "[3/2; +∞)",
      "(-∞; 3/2)",
      "(1/2; +∞)"
    ],
    "correctIndex": 0,
    "hint": "Viết 25 = 5², cơ số 5 > 1 giữ nguyên chiều bất đẳng thức.",
    "explanation": "Bước 1: Viết lại bất phương trình: 5^(2x - 1) > 5².\nBước 2: Vì cơ số 5 > 1 nên 2x - 1 > 2 ⇔ 2x > 3.\nBước 3: Suy ra x > 3/2, tập nghiệm là (3/2; +∞)."
  },
  {
    "id": "M11_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Mũ - Logarit & Quan hệ vuông góc",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có SA ⊥ (ABCD), đáy ABCD là hình chữ nhật với AB = 3a, AD = 4a, SA = 5a. Thể tích khối chóp S.ABCD bằng:",
    "options": [
      "30a³",
      "20a³",
      "15a³",
      "60a³"
    ],
    "correctIndex": 1,
    "hint": "Tính diện tích hình chữ nhật ABCD rồi nhân với (1/3)·SA.",
    "explanation": "Bước 1: Diện tích đáy hình chữ nhật B = 3a · 4a = 12a².\nBước 2: Chiều cao khối chóp là SA = 5a.\nBước 3: Thể tích V = (1/3) · 12a² · 5a = 20a³."
  },
  {
    "id": "M11_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Mũ - Logarit & Quan hệ vuông góc",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho hình lăng trụ đều ABC.A'B'C' có cạnh đáy bằng a, cạnh bên bằng 2a. Thể tích khối lăng trụ đó là:",
    "options": [
      "a³√3 / 2",
      "a³√3 / 6",
      "a³√3 / 4",
      "a³√3"
    ],
    "correctIndex": 0,
    "hint": "Diện tích tam giác đều cạnh a là a²√3 / 4.",
    "explanation": "Bước 1: Đáy ABC là tam giác đều cạnh a nên diện tích đáy B = a²√3 / 4.\nBước 2: Vì là lăng trụ đều (lăng trụ đứng) nên chiều cao h = AA' = 2a.\nBước 3: Thể tích V = B · h = (a²√3 / 4) · 2a = a³√3 / 2."
  },
  {
    "id": "M11_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Mũ - Logarit & Quan hệ vuông góc",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho hàm số y = log_(1/2)(x² - 4x + 3). Khoảng đồng biến của hàm số là:",
    "options": [
      "(1; 2)",
      "(2; 3)",
      "(3; +∞)",
      "(-∞; 1)"
    ],
    "correctIndex": 3,
    "hint": "Tìm điều kiện xác định x < 1 hoặc x > 3; vì cơ số 1/2 < 1 nên hàm log nghịch biến theo u(x) = x² - 4x + 3.",
    "explanation": "Bước 1: Điều kiện xác định: x² - 4x + 3 > 0 ⇔ x < 1 hoặc x > 3.\nBước 2: Vì cơ số 1/2 < 1 nên hàm số y = log_(1/2)[u(x)] đồng biến khi u(x) nghịch biến (và u(x) > 0).\nBước 3: Parabol u(x) = x² - 4x + 3 nghịch biến trên (-∞; 2). Giao với điều kiện xác định ta được khoảng đồng biến là (-∞; 1)."
  },
  {
    "id": "M11_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Mũ - Logarit & Quan hệ vuông góc",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho hình chóp S.ABC có SA ⊥ (ABC), đáy ABC là tam giác đều cạnh a, SA = a. Tang của góc giữa đường thẳng SC và mặt phẳng (SAB) bằng:",
    "options": [
      "1 / 2",
      "√3 / 2",
      "√5 / 3",
      "√15 / 5"
    ],
    "correctIndex": 3,
    "hint": "Chú ý √3/√7 = √21/7! Cần giữ 1 giá trị duy nhất khác nhau. Gọi M là trung điểm AB, CM ⊥ (SAB), hình chiếu SC là SM.",
    "explanation": "Bước 1: Gọi M là trung điểm AB, vì ΔABC đều và SA ⊥ (ABC) nên CM ⊥ (SAB). Vậy góc giữa SC và (SAB) là ∠CSM.\nBước 2: Ta có CM = a√3 / 2 và SM = √(SA² + AM²) = √(a² + a²/4) = a√5 / 2.\nBước 3: Trong ΔSMC vuông tại M, tan ∠CSM = CM / SM = (a√3/2) / (a√5/2) = √15 / 5."
  },
  {
    "id": "M11_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Mũ - Logarit & Quan hệ vuông góc",
    "category": "exam",
    "difficulty": "hard",
    "question": "Phương trình 9ˣ - 4·3ˣ + 3 = 0 có hai nghiệm x₁, x₂. Tích x₁ · x₂ bằng:",
    "options": [
      "1",
      "3",
      "0",
      "log₃3"
    ],
    "correctIndex": 2,
    "hint": "Đặt t = 3ˣ > 0, tìm hai nghiệm t rồi suy ra x₁, x₂.",
    "explanation": "Bước 1: Đặt t = 3ˣ (t > 0), phương trình trở thành t² - 4t + 3 = 0.\nBước 2: Giải ra t = 1 hoặc t = 3.\nBước 3: Suy ra x₁ = log₃1 = 0 và x₂ = log₃3 = 1. Vậy tích x₁ · x₂ = 0 · 1 = 0."
  },
  {
    "id": "M11_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Chặng 3: Mũ - Logarit & Quan hệ vuông góc",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho hình chóp S.ABCD có đáy là hình thoi cạnh a, góc ∠BAD = 60°, SA ⊥ (ABCD) và SA = a. Khoảng cách từ điểm A đến mặt phẳng (SBD) bằng:",
    "options": [
      "a / 2",
      "a√3 / 4",
      "a√21 / 7",
      "a√2 / 2"
    ],
    "correctIndex": 2,
    "hint": "Gọi O = AC ∩ BD. Kẻ AH ⊥ SO thì AH ⊥ (SBD) vì BD ⊥ (SAC). Tính AO = a√3 / 2.",
    "explanation": "Bước 1: Vì ΔABD đều cạnh a (góc 60°) nên AO = a√3 / 2. Lại có BD ⊥ (SAC) nên (SBD) ⊥ (SAC) theo giao tuyến SO.\nBước 2: Kẻ AH ⊥ SO tại H thì AH ⊥ (SBD), suy ra d(A, (SBD)) = AH.\nBước 3: Trong ΔSAO vuông tại A: 1/AH² = 1/SA² + 1/AO² = 1/a² + 4/(3a²) = 7/(3a²) ⇒ AH = a√21 / 7."
  },
  {
    "id": "M11_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Định nghĩa và ý nghĩa hình học của đạo hàm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hàm số y = f(x) có đạo hàm tại điểm x₀. Hệ số góc k của tiếp tuyến với đồ thị hàm số tại điểm M(x₀; f(x₀)) là:",
    "options": [
      "k = f(x₀)",
      "k = f'(x₀)",
      "k = f'(x₀) · x₀",
      "k = -1 / f'(x₀)"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại ý nghĩa hình học của đạo hàm tại một điểm.",
    "explanation": "Bước 1: Theo ý nghĩa hình học của đạo hàm, đạo hàm f'(x₀) biểu thị độ dốc của đồ thị tại điểm x₀.\nBước 2: Tiếp tuyến của đồ thị hàm số y = f(x) tại điểm M(x₀; f(x₀)) có hệ số góc k.\nBước 3: Giá trị của hệ số góc đó chính là k = f'(x₀)."
  },
  {
    "id": "M11_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Định nghĩa và ý nghĩa hình học của đạo hàm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phương trình tiếp tuyến của đồ thị hàm số y = f(x) tại điểm M(x₀; y₀) (với y₀ = f(x₀)) là:",
    "options": [
      "y = f(x₀)(x - x₀) + f'(x₀)",
      "y = f'(x₀)(x - x₀) - y₀",
      "y = f'(x₀)(x - x₀) + y₀",
      "y = f'(x₀)(x + x₀) + y₀"
    ],
    "correctIndex": 2,
    "hint": "Đường thẳng đi qua (x₀; y₀) có hệ số góc k = f'(x₀) có dạng y - y₀ = k(x - x₀).",
    "explanation": "Bước 1: Tiếp tuyến đi qua tiếp điểm M(x₀; y₀) và có hệ số góc k = f'(x₀).\nBước 2: Áp dụng phương trình đường thẳng y - y₀ = k(x - x₀).\nBước 3: Chuyển vế ta được y = f'(x₀)(x - x₀) + y₀."
  },
  {
    "id": "M11_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Định nghĩa và ý nghĩa hình học của đạo hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hàm số y = x³ - 2x + 1. Hệ số góc của tiếp tuyến tại điểm có hoành độ x₀ = 2 bằng:",
    "options": [
      "10",
      "5",
      "8",
      "12"
    ],
    "correctIndex": 0,
    "hint": "Tính đạo hàm y' = 3x² - 2 rồi thay x = 2.",
    "explanation": "Bước 1: Tính đạo hàm của hàm số: y' = 3x² - 2.\nBước 2: Hệ số góc tiếp tuyến tại x₀ = 2 là k = y'(2) = 3·2² - 2.\nBước 3: Tính được k = 12 - 2 = 10."
  },
  {
    "id": "M11_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Định nghĩa và ý nghĩa hình học của đạo hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Viết phương trình tiếp tuyến của đồ thị hàm số y = x² + 2x - 1 tại điểm có hoành độ x₀ = 1:",
    "options": [
      "y = 4x - 6",
      "y = 4x - 2",
      "y = 2x",
      "y = 4x + 2"
    ],
    "correctIndex": 1,
    "hint": "Tính y₀ = f(1) = 2 và k = f'(1) = 4, rồi thay vào y = k(x - 1) + y₀.",
    "explanation": "Bước 1: Tại x₀ = 1, tung độ tiếp điểm là y₀ = 1² + 2·1 - 1 = 2.\nBước 2: Đạo hàm y' = 2x + 2 ⇒ hệ số góc k = y'(1) = 2·1 + 2 = 4.\nBước 3: Phương trình tiếp tuyến là y = 4(x - 1) + 2 ⇔ y = 4x - 2."
  },
  {
    "id": "M11_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Định nghĩa và ý nghĩa hình học của đạo hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Một chất điểm chuyển động theo phương trình s(t) = t² + 3t (s tính bằng mét, t tính bằng giây). Vận tốc tức thời của chất điểm tại thời điểm t = 4 giây là:",
    "options": [
      "7 m/s",
      "11 m/s",
      "8 m/s",
      "28 m/s"
    ],
    "correctIndex": 1,
    "hint": "Vận tốc tức thời tại thời điểm t là v(t) = s'(t).",
    "explanation": "Bước 1: Theo ý nghĩa vật lí của đạo hàm, vận tốc tức thời v(t) = s'(t).\nBước 2: Tính đạo hàm v(t) = 2t + 3.\nBước 3: Tại t = 4 giây: v(4) = 2·4 + 3 = 11 m/s."
  },
  {
    "id": "M11_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Định nghĩa và ý nghĩa hình học của đạo hàm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hàm số y = f(x) có đạo hàm tại x₀. Giới hạn lim [f(x) - f(x₀)] / (x - x₀) khi x → x₀ bằng:",
    "options": [
      "f(x₀)",
      "f'(x₀)",
      "0",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Đây chính là định nghĩa đạo hàm của hàm số y = f(x) tại điểm x₀.",
    "explanation": "Bước 1: Theo định nghĩa đạo hàm tại một điểm x₀.\nBước 2: Đạo hàm f'(x₀) là giới hạn hữu hạn của tỉ số [f(x) - f(x₀)] / (x - x₀) khi x → x₀.\nBước 3: Do đó giới hạn trên bằng f'(x₀)."
  },
  {
    "id": "M11_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Định nghĩa và ý nghĩa hình học của đạo hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Số gia Δy của hàm số y = x² - 1 ứng với số gia Δx tại điểm x₀ = 2 là:",
    "options": [
      "(Δx)²",
      "4 + Δx",
      "4Δx - (Δx)²",
      "4Δx + (Δx)²"
    ],
    "correctIndex": 3,
    "hint": "Tính Δy = f(2 + Δx) - f(2).",
    "explanation": "Bước 1: Áp dụng công thức số gia hàm số: Δy = f(x₀ + Δx) - f(x₀).\nBước 2: Thay x₀ = 2: Δy = [(2 + Δx)² - 1] - (2² - 1) = (4 + 4Δx + (Δx)² - 1) - 3.\nBước 3: Rút gọn ta được Δy = 4Δx + (Δx)²."
  },
  {
    "id": "M11_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Định nghĩa và ý nghĩa hình học của đạo hàm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một vật rơi tự do theo phương trình s(t) = 5t² (m). Khi vật chạm đất sau 3 giây, vận tốc tức thời của vật ngay trước khi chạm đất là:",
    "options": [
      "45 m/s",
      "30 m/s",
      "15 m/s",
      "10 m/s"
    ],
    "correctIndex": 1,
    "hint": "Tính v(t) = s'(t) = 10t tại t = 3 giây.",
    "explanation": "Bước 1: Tính hàm vận tốc tức thời: v(t) = s'(t) = (5t²)' = 10t.\nBước 2: Thay thời điểm t = 3 giây vào v(t).\nBước 3: Vận tốc là v(3) = 10 · 3 = 30 m/s."
  },
  {
    "id": "M11_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Định nghĩa và ý nghĩa hình học của đạo hàm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho đồ thị (C) của hàm số y = (2x + 1) / (x - 1). Tiếp tuyến của (C) tại giao điểm của (C) với trục tung có phương trình là:",
    "options": [
      "y = -3x - 1",
      "y = -3x + 1",
      "y = 3x - 1",
      "y = -x - 1"
    ],
    "correctIndex": 0,
    "hint": "Giao điểm với trục tung có x₀ = 0 ⇒ y₀ = -1. Tính y' = -3 / (x - 1)².",
    "explanation": "Bước 1: Giao điểm với trục tung ứng với x₀ = 0, thay vào hàm số được y₀ = (0 + 1) / (0 - 1) = -1.\nBước 2: Tính đạo hàm y' = [2(x - 1) - (2x + 1)·1] / (x - 1)² = -3 / (x - 1)² ⇒ k = y'(0) = -3.\nBước 3: Phương trình tiếp tuyến là y = -3(x - 0) - 1 = -3x - 1."
  },
  {
    "id": "M11_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Định nghĩa và ý nghĩa hình học của đạo hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hàm số y = √x. Đạo hàm của hàm số tại x₀ = 9 bằng:",
    "options": [
      "1/18",
      "1/6",
      "3",
      "1/3"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức (√x)' = 1 / (2√x).",
    "explanation": "Bước 1: Tính đạo hàm: y' = 1 / (2√x) với x > 0.\nBước 2: Thay x = 9 vào: y'(9) = 1 / (2√9) = 1 / (2·3).\nBước 3: Kết quả y'(9) = 1/6."
  },
  {
    "id": "M11_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Các quy tắc tính đạo hàm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với u = u(x) và v = v(x) có đạo hàm trên khoảng K (v(x) ≠ 0), công thức đạo hàm của thương (u / v)' là:",
    "options": [
      "(uv' - u'v) / v²",
      "u' / v'",
      "(u'v + uv') / v²",
      "(u'v - uv') / v²"
    ],
    "correctIndex": 3,
    "hint": "Nhớ quy tắc 'tử đạo nhân mẫu trừ mẫu đạo nhân tử, chia cho mẫu bình phương'.",
    "explanation": "Bước 1: Theo quy tắc tính đạo hàm của thương hai hàm số.\nBước 2: Tử số là hiệu u'v - uv'.\nBước 3: Mẫu số là v², nên (u / v)' = (u'v - uv') / v²."
  },
  {
    "id": "M11_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Các quy tắc tính đạo hàm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đạo hàm của hàm số y = x⁴ - 3x² + 5x - 7 là:",
    "options": [
      "y' = 4x³ - 6x + 5",
      "y' = x³ - 6x + 5",
      "y' = 4x³ - 6x - 7",
      "y' = 4x³ - 3x + 5"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng (xⁿ)' = n·xⁿ⁻¹ và đạo hàm hằng số bằng 0.",
    "explanation": "Bước 1: Tính đạo hàm từng số hạng: (x⁴)' = 4x³; (-3x²)' = -6x; (5x)' = 5; (-7)' = 0.\nBước 2: Cộng các kết quả lại.\nBước 3: Ta được y' = 4x³ - 6x + 5."
  },
  {
    "id": "M11_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Các quy tắc tính đạo hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính đạo hàm của hàm số y = (x + 2) / (x - 1) (với x ≠ 1):",
    "options": [
      "-1 / (x - 1)²",
      "3 / (x - 1)²",
      "1 / (x - 1)²",
      "-3 / (x - 1)²"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức nhanh [(ax + b)/(cx + d)]' = (ad - bc) / (cx + d)².",
    "explanation": "Bước 1: Áp dụng quy tắc đạo hàm hàm phân thức bậc nhất: (ad - bc) / (x - 1)².\nBước 2: Với a = 1, b = 2, c = 1, d = -1, ta có ad - bc = 1·(-1) - 2·1 = -3.\nBước 3: Vậy y' = -3 / (x - 1)²."
  },
  {
    "id": "M11_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Các quy tắc tính đạo hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Đạo hàm của hàm số y = (2x - 1)⁵ là:",
    "options": [
      "10(2x - 1)⁴",
      "2(2x - 1)⁴",
      "5(2x - 1)⁴",
      "10(2x - 1)⁵"
    ],
    "correctIndex": 0,
    "hint": "Dùng công thức đạo hàm hàm hợp (uⁿ)' = n·uⁿ⁻¹·u'.",
    "explanation": "Bước 1: Đặt u = 2x - 1 ⇒ u' = 2.\nBước 2: Áp dụng công thức (u⁵)' = 5·u⁴·u' = 5(2x - 1)⁴ · 2.\nBước 3: Thu gọn kết quả được y' = 10(2x - 1)⁴."
  },
  {
    "id": "M11_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Các quy tắc tính đạo hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hàm số y = √(x² + 3). Giá trị của y'(1) bằng:",
    "options": [
      "1",
      "1/4",
      "2",
      "1/2"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng (√u)' = u' / (2√u).",
    "explanation": "Bước 1: Tính đạo hàm hàm hợp: y' = (x² + 3)' / [2√(x² + 3)] = 2x / [2√(x² + 3)] = x / √(x² + 3).\nBước 2: Thay x = 1 vào biểu thức y': 1 / √(1² + 3) = 1 / √4.\nBước 3: Kết quả y'(1) = 1/2."
  },
  {
    "id": "M11_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Các quy tắc tính đạo hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính đạo hàm của hàm số y = (x² + 1)(2x - 3):",
    "options": [
      "2x² - 6x + 2",
      "6x² + 6x + 2",
      "6x² - 6x + 2",
      "4x² - 6x + 2"
    ],
    "correctIndex": 2,
    "hint": "Dùng quy tắc đạo hàm tích (uv)' = u'v + uv' (hoặc khai triển thành đa thức rồi lấy đạo hàm).",
    "explanation": "Bước 1: Áp dụng (uv)' = u'v + uv' với u = x² + 1 (u' = 2x) và v = 2x - 3 (v' = 2).\nBước 2: y' = 2x(2x - 3) + (x² + 1)·2 = 4x² - 6x + 2x² + 2.\nBước 3: Thu gọn được y' = 6x² - 6x + 2."
  },
  {
    "id": "M11_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Các quy tắc tính đạo hàm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đạo hàm của hàm số y = 1 / x (x ≠ 0) là:",
    "options": [
      "1 / x²",
      "-1 / x²",
      "ln x",
      "-1 / x"
    ],
    "correctIndex": 1,
    "hint": "Viết 1 / x = x⁻¹ rồi áp dụng công thức lũy thừa.",
    "explanation": "Bước 1: Viết y = x⁻¹.\nBước 2: Áp dụng (xⁿ)' = n·xⁿ⁻¹ với n = -1: y' = -1 · x⁻².\nBước 3: Đưa về phân thức được y' = -1 / x²."
  },
  {
    "id": "M11_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Các quy tắc tính đạo hàm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hàm số f(x) = x³ - 3x² - 9x + 5. Tập nghiệm của bất phương trình f'(x) ≤ 0 là:",
    "options": [
      "[-1; 3]",
      "(-∞; -1] ∪ [3; +∞)",
      "(-1; 3)",
      "[1; 3]"
    ],
    "correctIndex": 0,
    "hint": "Tính f'(x) = 3x² - 6x - 9 rồi giải 3x² - 6x - 9 ≤ 0.",
    "explanation": "Bước 1: Tính đạo hàm f'(x) = 3x² - 6x - 9.\nBước 2: Giải f'(x) = 0 ⇔ x² - 2x - 3 = 0 ⇔ x = -1 hoặc x = 3.\nBước 3: Vì hệ số a = 3 > 0 nên f'(x) ≤ 0 trên đoạn [-1; 3]."
  },
  {
    "id": "M11_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Các quy tắc tính đạo hàm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hàm số y = (x² + x + 1) / (x + 1). Giá trị của y'(0) bằng:",
    "options": [
      "1",
      "2",
      "-1",
      "0"
    ],
    "correctIndex": 3,
    "hint": "Dùng quy tắc (u / v)' rồi thay x = 0 vào.",
    "explanation": "Bước 1: Tính y' = [(2x + 1)(x + 1) - (x² + x + 1)·1] / (x + 1)².\nBước 2: Thu gọn tử số: (2x² + 3x + 1) - (x² + x + 1) = x² + 2x.\nBước 3: Thay x = 0 vào y' = (x² + 2x) / (x + 1)² được y'(0) = 0 / 1 = 0."
  },
  {
    "id": "M11_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Các quy tắc tính đạo hàm",
    "category": "application",
    "difficulty": "medium",
    "question": "Biết hàm số y = (mx + 1) / (x + 2) có y'(1) = 1. Giá trị của tham số m là:",
    "options": [
      "2",
      "3",
      "5",
      "4"
    ],
    "correctIndex": 2,
    "hint": "Tính y' = (2m - 1) / (x + 2)², thay x = 1 vào rồi giải phương trình.",
    "explanation": "Bước 1: Tính đạo hàm y' = (2m - 1) / (x + 2)².\nBước 2: Tại x = 1, y'(1) = (2m - 1) / (1 + 2)² = (2m - 1) / 9.\nBước 3: Theo đề bài (2m - 1) / 9 = 1 ⇔ 2m - 1 = 9 ⇔ m = 5."
  },
  {
    "id": "M11_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm của hàm số lượng giác, mũ và logarit",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đạo hàm của hàm số y = sin x là:",
    "options": [
      "sin x",
      "-sin x",
      "-cos x",
      "cos x"
    ],
    "correctIndex": 3,
    "hint": "Nhớ công thức đạo hàm lượng giác cơ bản.",
    "explanation": "Bước 1: Theo bảng đạo hàm các hàm số sơ cấp cơ bản.\nBước 2: Đạo hàm của sin x là cos x (mang dấu dương).\nBước 3: Vậy (sin x)' = cos x."
  },
  {
    "id": "M11_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm của hàm số lượng giác, mũ và logarit",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đạo hàm của hàm số y = eˣ là:",
    "options": [
      "eˣ · ln e²",
      "eˣ",
      "x·eˣ⁻¹",
      "1 / eˣ"
    ],
    "correctIndex": 1,
    "hint": "Hàm số y = eˣ có đạo hàm bằng chính nó.",
    "explanation": "Bước 1: Áp dụng công thức (aˣ)' = aˣ · ln a.\nBước 2: Với a = e, ta có ln e = 1.\nBước 3: Vậy (eˣ)' = eˣ."
  },
  {
    "id": "M11_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm của hàm số lượng giác, mũ và logarit",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với x > 0, đạo hàm của hàm số y = ln x là:",
    "options": [
      "eˣ",
      "-1 / x²",
      "1 / (x · ln 10)",
      "1 / x"
    ],
    "correctIndex": 3,
    "hint": "Công thức đạo hàm logarit tự nhiên.",
    "explanation": "Bước 1: Theo công thức (logₐx)' = 1 / (x · ln a).\nBước 2: Với logarit tự nhiên a = e, ta có ln e = 1.\nBước 3: Suy ra (ln x)' = 1 / x."
  },
  {
    "id": "M11_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm của hàm số lượng giác, mũ và logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính đạo hàm của hàm số y = cos(3x - π/4):",
    "options": [
      "-3sin(3x - π/4)",
      "3sin(3x - π/4)",
      "-sin(3x - π/4)",
      "3cos(3x - π/4)"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng [cos u]' = -u' · sin u.",
    "explanation": "Bước 1: Đặt u = 3x - π/4 ⇒ u' = 3.\nBước 2: Áp dụng đạo hàm hàm hợp (cos u)' = -u' · sin u.\nBước 3: Thu được y' = -3sin(3x - π/4)."
  },
  {
    "id": "M11_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm của hàm số lượng giác, mũ và logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Đạo hàm của hàm số y = 2ˣ là:",
    "options": [
      "2ˣ",
      "x · 2ˣ⁻¹",
      "2ˣ / ln 2",
      "2ˣ · ln 2"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức (aˣ)' = aˣ · ln a.",
    "explanation": "Bước 1: Áp dụng công thức đạo hàm hàm số mũ: (aˣ)' = aˣ · ln a.\nBước 2: Thay cơ số a = 2.\nBước 3: Kết quả là y' = 2ˣ · ln 2."
  },
  {
    "id": "M11_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm của hàm số lượng giác, mũ và logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính đạo hàm của hàm số y = log₃(x² + 1):",
    "options": [
      "2x / [(x² + 1) · ln 3]",
      "2x / (x² + 1)",
      "1 / [(x² + 1) · ln 3]",
      "(2x · ln 3) / (x² + 1)"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng (logₐu)' = u' / (u · ln a).",
    "explanation": "Bước 1: Đặt u = x² + 1 ⇒ u' = 2x.\nBước 2: Áp dụng công thức (log₃u)' = u' / (u · ln 3).\nBước 3: Thay vào được y' = 2x / [(x² + 1) · ln 3]."
  },
  {
    "id": "M11_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm của hàm số lượng giác, mũ và logarit",
    "category": "application",
    "difficulty": "medium",
    "question": "Đạo hàm của hàm số y = tan(2x) (khi xác định) là:",
    "options": [
      "2 / cos²(2x)",
      "1 / cos²(2x)",
      "-2 / sin²(2x)",
      "2 / sin²(2x)"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng (tan u)' = u' / cos²u.",
    "explanation": "Bước 1: Đặt u = 2x ⇒ u' = 2.\nBước 2: Áp dụng công thức (tan u)' = u' / cos²u.\nBước 3: Ta được y' = 2 / cos²(2x)."
  },
  {
    "id": "M11_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm của hàm số lượng giác, mũ và logarit",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hàm số y = x · eˣ. Giá trị của y'(1) bằng:",
    "options": [
      "e",
      "3e",
      "2e",
      "0"
    ],
    "correctIndex": 2,
    "hint": "Dùng quy tắc đạo hàm tích (u·v)' = u'v + uv'.",
    "explanation": "Bước 1: Áp dụng quy tắc tích: y' = (x)'·eˣ + x·(eˣ)' = eˣ + x·eˣ = (x + 1)eˣ.\nBước 2: Thay x = 1 vào biểu thức y'.\nBước 3: Tính được y'(1) = (1 + 1)·e¹ = 2e."
  },
  {
    "id": "M11_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm của hàm số lượng giác, mũ và logarit",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hàm số y = sin²x. Tính y'(π/4):",
    "options": [
      "0",
      "1/2",
      "1",
      "-1"
    ],
    "correctIndex": 2,
    "hint": "Dùng (sin²x)' = 2sin x·cos x = sin 2x.",
    "explanation": "Bước 1: Tính đạo hàm hàm hợp: y' = 2sin x · (sin x)' = 2sin x·cos x = sin 2x.\nBước 2: Thay x = π/4 vào y'.\nBước 3: Tính được y'(π/4) = sin(2 · π/4) = sin(π/2) = 1."
  },
  {
    "id": "M11_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm của hàm số lượng giác, mũ và logarit",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nghiệm của phương trình y' = 0 với hàm số y = ln x - x (x > 0) là:",
    "options": [
      "x = e",
      "x = 1",
      "Vô nghiệm",
      "x = 0"
    ],
    "correctIndex": 1,
    "hint": "Tính y' = 1/x - 1 rồi giải 1/x - 1 = 0.",
    "explanation": "Bước 1: Với x > 0, tính đạo hàm y' = 1/x - 1.\nBước 2: Giải phương trình y' = 0 ⇔ 1/x - 1 = 0 ⇔ 1/x = 1.\nBước 3: Suy ra x = 1 (thỏa mãn điều kiện x > 0)."
  },
  {
    "id": "M11_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm cấp hai và ứng dụng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đạo hàm cấp hai y'' của hàm số y = x⁴ - 2x² + 5 là:",
    "options": [
      "24x",
      "12x² - 4",
      "4x³ - 4x",
      "12x² + 5"
    ],
    "correctIndex": 1,
    "hint": "Tính y' trước, sau đó lấy đạo hàm của y' để được y''.",
    "explanation": "Bước 1: Tính đạo hàm cấp một: y' = 4x³ - 4x.\nBước 2: Lấy đạo hàm của y' để tìm đạo hàm cấp hai: y'' = (4x³ - 4x)'.\nBước 3: Kết quả y'' = 12x² - 4."
  },
  {
    "id": "M11_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm cấp hai và ứng dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hàm số y = sin 2x. Đạo hàm cấp hai y'' bằng:",
    "options": [
      "4sin 2x",
      "-2cos 2x",
      "-4cos 2x",
      "-4sin 2x"
    ],
    "correctIndex": 3,
    "hint": "Tính y' = 2cos 2x rồi lấy đạo hàm thêm một lần nữa.",
    "explanation": "Bước 1: Đạo hàm cấp một: y' = (sin 2x)' = 2cos 2x.\nBước 2: Đạo hàm cấp hai: y'' = (2cos 2x)' = 2 · (-2sin 2x).\nBước 3: Thu gọn được y'' = -4sin 2x."
  },
  {
    "id": "M11_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm cấp hai và ứng dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Một chất điểm chuyển động theo quy luật s(t) = t³ - 3t² + 5t (mét). Gia tốc tức thời của chất điểm tại thời điểm t = 2 giây là:",
    "options": [
      "0 m/s²",
      "6 m/s²",
      "5 m/s²",
      "12 m/s²"
    ],
    "correctIndex": 1,
    "hint": "Gia tốc tức thời a(t) là đạo hàm cấp hai của quãng đường: a(t) = s''(t).",
    "explanation": "Bước 1: Tính vận tốc v(t) = s'(t) = 3t² - 6t + 5.\nBước 2: Tính gia tốc a(t) = v'(t) = s''(t) = 6t - 6.\nBước 3: Tại t = 2 giây, a(2) = 6·2 - 6 = 6 m/s²."
  },
  {
    "id": "M11_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm cấp hai và ứng dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hàm số y = e^(2x). Giá trị của y''(0) bằng:",
    "options": [
      "2",
      "1",
      "4",
      "0"
    ],
    "correctIndex": 2,
    "hint": "Tính y' = 2e^(2x) và y'' = 4e^(2x).",
    "explanation": "Bước 1: Đạo hàm cấp một: y' = 2e^(2x).\nBước 2: Đạo hàm cấp hai: y'' = 4e^(2x).\nBước 3: Thay x = 0 được y''(0) = 4·e⁰ = 4."
  },
  {
    "id": "M11_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm cấp hai và ứng dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hàm số y = x³ - 3x + 2. Phương trình tiếp tuyến của đồ thị hàm số song song với đường thẳng d: y = 9x + 1 là:",
    "options": [
      "y = 9x - 14",
      "y = 9x - 2 và y = 9x + 2",
      "y = 9x - 14 và y = 9x + 18",
      "y = 9x + 18"
    ],
    "correctIndex": 2,
    "hint": "Tiếp tuyến song song với y = 9x + 1 nên có hệ số góc k = y'(x₀) = 9.",
    "explanation": "Bước 1: Giải y'(x₀) = 3x₀² - 3 = 9 ⇔ x₀² = 4 ⇔ x₀ = 2 hoặc x₀ = -2.\nBước 2: Với x₀ = 2 ⇒ y₀ = 4, tiếp tuyến: y = 9(x - 2) + 4 = 9x - 14 (thỏa mãn ≠ d).\nBước 3: Với x₀ = -2 ⇒ y₀ = 0, tiếp tuyến: y = 9(x + 2) + 0 = 9x + 18 (thỏa mãn ≠ d)."
  },
  {
    "id": "M11_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm cấp hai và ứng dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hàm số y = ln(x + 1). Đạo hàm cấp hai y''(1) bằng:",
    "options": [
      "-1/4",
      "1/4",
      "-1/2",
      "1/2"
    ],
    "correctIndex": 0,
    "hint": "Tính y' = 1 / (x + 1), suy ra y'' = -1 / (x + 1)².",
    "explanation": "Bước 1: Đạo hàm cấp một: y' = 1 / (x + 1) = (x + 1)⁻¹.\nBước 2: Đạo hàm cấp hai: y'' = -1 / (x + 1)².\nBước 3: Thay x = 1 vào: y''(1) = -1 / (1 + 1)² = -1/4."
  },
  {
    "id": "M11_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm cấp hai và ứng dụng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu một chất điểm chuyển động thẳng với vận tốc v(t), thì đạo hàm v'(t) biểu thị đại lượng vật lí nào?",
    "options": [
      "Quãng đường đi được tại thời điểm t",
      "Động lượng của chất điểm",
      "Gia tốc tức thời tại thời điểm t",
      "Vận tốc trung bình"
    ],
    "correctIndex": 2,
    "hint": "Gia tốc là tốc độ biến thiên tức thời của vận tốc theo thời gian.",
    "explanation": "Bước 1: Theo ý nghĩa cơ học của đạo hàm cấp hai.\nBước 2: Gia tốc tức thời a(t) là đạo hàm của vận tốc v(t) theo thời gian t.\nBước 3: Do đó v'(t) biểu thị gia tốc tức thời tại thời điểm t."
  },
  {
    "id": "M11_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm cấp hai và ứng dụng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hàm số y = x · cos x. Giá trị của biểu thức y''(0) + y(0) bằng:",
    "options": [
      "2",
      "0",
      "1",
      "-1"
    ],
    "correctIndex": 1,
    "hint": "Tính y' = cos x - x·sin x, rồi tính y'' = -2sin x - x·cos x.",
    "explanation": "Bước 1: Tính y' = (x)'·cos x + x·(cos x)' = cos x - x·sin x.\nBước 2: Tính y'' = -sin x - (sin x + x·cos x) = -2sin x - x·cos x.\nBước 3: Thay x = 0: y''(0) = 0 và y(0) = 0 ⇒ y''(0) + y(0) = 0."
  },
  {
    "id": "M11_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm cấp hai và ứng dụng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một vật chuyển động theo phương trình s(t) = -t³ + 6t² + 9t (m). Vận tốc lớn nhất của vật đạt được trong khoảng thời gian chuyển động là:",
    "options": [
      "12 m/s",
      "21 m/s",
      "9 m/s",
      "18 m/s"
    ],
    "correctIndex": 1,
    "hint": "Tìm vận tốc v(t) = s'(t) = -3t² + 12t + 9, đây là tam thức bậc hai có hệ số a < 0.",
    "explanation": "Bước 1: Biểu thức vận tốc là v(t) = s'(t) = -3t² + 12t + 9.\nBước 2: Viết lại dưới dạng bình phương: v(t) = -3(t - 2)² + 21 ≤ 21.\nBước 3: Vận tốc đạt giá trị lớn nhất bằng 21 m/s tại thời điểm t = 2 giây (khi gia tốc a(2) = 0)."
  },
  {
    "id": "M11_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đạo hàm cấp hai và ứng dụng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Có bao nhiêu tiếp tuyến của đồ thị hàm số y = x³ - 3x² + 2 đi qua điểm A(0; 2)?",
    "options": [
      "3",
      "2",
      "0",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Gọi tiếp điểm M(x₀; x₀³ - 3x₀² + 2), viết phương trình tiếp tuyến và cho đi qua A(0; 2).",
    "explanation": "Bước 1: Hệ số góc tại x₀ là k = 3x₀² - 6x₀. Phương trình tiếp tuyến là y = (3x₀² - 6x₀)(x - x₀) + x₀³ - 3x₀² + 2.\nBước 2: Tiếp tuyến đi qua A(0; 2) ⇔ 2 = -3x₀³ + 6x₀² + x₀³ - 3x₀² + 2 ⇔ -2x₀³ + 3x₀² = 0.\nBước 3: Giải ra x₀ = 0 hoặc x₀ = 3/2, cho 2 tiếp tuyến phân biệt."
  },
  {
    "id": "M11_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Biến cố hợp, biến cố giao và biến cố độc lập",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hai biến cố A và B. Biến cố 'Cả A và B đều xảy ra' được gọi là:",
    "options": [
      "Biến cố giao của A và B (kí hiệu A ∩ B)",
      "Biến cố xung khắc",
      "Biến cố đối của A",
      "Biến cố hợp của A và B (kí hiệu A ∪ B)"
    ],
    "correctIndex": 0,
    "hint": "Từ 'và' tương ứng với phép giao (∩).",
    "explanation": "Bước 1: Biến cố xảy ra khi và chỉ khi cả hai biến cố A và B cùng xảy ra.\nBước 2: Trong lí thuyết tập hợp biến cố, đó là giao của hai biến cố A và B.\nBước 3: Kí hiệu là A ∩ B (hoặc AB)."
  },
  {
    "id": "M11_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Biến cố hợp, biến cố giao và biến cố độc lập",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai biến cố A và B được gọi là xung khắc nhau nếu:",
    "options": [
      "P(A ∩ B) = P(A)·P(B)",
      "A ∪ B = Ω",
      "A ∩ B = ∅",
      "A = B"
    ],
    "correctIndex": 2,
    "hint": "Hai biến cố xung khắc không thể đồng thời xảy ra trong cùng một phép thử.",
    "explanation": "Bước 1: Hai biến cố xung khắc là hai biến cố không bao giờ cùng xảy ra.\nBước 2: Điều này có nghĩa là tập hợp kết quả thuận lợi của A và B không có phần tử chung.\nBước 3: Tức là A ∩ B = ∅."
  },
  {
    "id": "M11_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Biến cố hợp, biến cố giao và biến cố độc lập",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai biến cố A và B được gọi là độc lập với nhau nếu:",
    "options": [
      "P(A) + P(B) = 1",
      "A và B không có kết quả chung nào",
      "Việc xảy ra hay không xảy ra của biến cố này không làm ảnh hưởng tới xác suất xảy ra của biến cố kia",
      "A ∪ B = Ω"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt rõ khái niệm 'xung khắc' và 'độc lập'.",
    "explanation": "Bước 1: Hai biến cố A và B độc lập khi sự xuất hiện của A không làm thay đổi xác suất xuất hiện của B và ngược lại.\nBước 2: Về mặt công thức, A và B độc lập ⇔ P(A ∩ B) = P(A)·P(B).\nBước 3: Chú ý hai biến cố có xác suất dương mà xung khắc thì không thể độc lập."
  },
  {
    "id": "M11_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Biến cố hợp, biến cố giao và biến cố độc lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Gieo một con xúc xắc cân đối và đồng chất một lần. Gọi A là biến cố 'Số chấm xuất hiện là số chẵn', B là biến cố 'Số chấm xuất hiện chia hết cho 3'. Biến cố giao A ∩ B là:",
    "options": [
      "{6}",
      "{2; 4}",
      "{3; 6}",
      "{2; 3; 4; 6}"
    ],
    "correctIndex": 0,
    "hint": "Liệt kê tập hợp kết quả của A và B rồi lấy phần chung.",
    "explanation": "Bước 1: Biến cố A = {2; 4; 6}, biến cố B = {3; 6}.\nBước 2: Biến cố giao A ∩ B gồm các phần tử thuộc cả A và B.\nBước 3: Vậy A ∩ B = {6}."
  },
  {
    "id": "M11_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Biến cố hợp, biến cố giao và biến cố độc lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Với hai biến cố A = {2; 4; 6} và B = {3; 6} khi gieo xúc xắc 1 lần, biến cố hợp A ∪ B có bao nhiêu phần tử?",
    "options": [
      "4",
      "5",
      "6",
      "3"
    ],
    "correctIndex": 0,
    "hint": "Liệt kê tất cả phần tử thuộc A hoặc thuộc B.",
    "explanation": "Bước 1: Ta có A = {2; 4; 6} và B = {3; 6}.\nBước 2: Hợp hai tập hợp là A ∪ B = {2; 3; 4; 6}.\nBước 3: Vậy biến cố hợp A ∪ B có 4 phần tử."
  },
  {
    "id": "M11_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Biến cố hợp, biến cố giao và biến cố độc lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hộp chứa 5 bi xanh và 4 bi đỏ. Lấy ngẫu nhiên đồng thời 2 viên bi. Xét các biến cố: A = 'Cả 2 bi lấy ra đều màu xanh', B = 'Cả 2 bi lấy ra đều màu đỏ', C = 'Số bi xanh khác số bi đỏ'. Cặp biến cố nào sau đây xung khắc?",
    "options": [
      "B và C",
      "A và C",
      "A và B",
      "Không có cặp nào"
    ],
    "correctIndex": 2,
    "hint": "Hai biến cố xung khắc không thể cùng xảy ra trong một phép thử.",
    "explanation": "Bước 1: Khi lấy 2 bi, A và B không thể đồng thời xảy ra vì 2 bi không thể vừa toàn xanh vừa toàn đỏ, nên A ∩ B = ∅ (xung khắc).\nBước 2: Nếu xảy ra A (2 xanh, 0 đỏ) thì số bi xanh khác số bi đỏ nên C cũng xảy ra, vậy A và C không xung khắc.\nBước 3: Tương tự nếu xảy ra B (0 xanh, 2 đỏ) thì C cũng xảy ra, vậy B và C không xung khắc."
  },
  {
    "id": "M11_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Biến cố hợp, biến cố giao và biến cố độc lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Tung một đồng xu cân đối hai lần liên tiếp. Xét biến cố A = 'Lần thứ nhất xuất hiện mặt sấp' và B = 'Lần thứ hai xuất hiện mặt ngửa'. Khẳng định nào sau đây đúng?",
    "options": [
      "A và B là hai biến cố độc lập",
      "A và B là hai biến cố đối nhau",
      "A và B là hai biến cố xung khắc",
      "A ∩ B = ∅"
    ],
    "correctIndex": 0,
    "hint": "Kết quả lần tung thứ nhất hoàn toàn không ảnh hưởng đến lần tung thứ hai.",
    "explanation": "Bước 1: Hai lần tung đồng xu là hai phép thử độc lập nhau.\nBước 2: Kết quả mặt sấp ở lần 1 không làm thay đổi xác suất ra mặt ngửa ở lần 2.\nBước 3: Vậy A và B là hai biến cố độc lập."
  },
  {
    "id": "M11_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Biến cố hợp, biến cố giao và biến cố độc lập",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai xạ thủ A và B mỗi người bắn một viên đạn vào bia một cách độc lập. Gọi X là biến cố 'Xạ thủ A bắn trúng bia', Y là biến cố 'Xạ thủ B bắn trúng bia'. Biến cố 'Có đúng một xạ thủ bắn trúng bia' được biểu diễn là:",
    "options": [
      "(X ∩ Ȳ) ∪ (X̄ ∩ Y)",
      "X ∪ Y",
      "X ∩ Y",
      "X̄ ∩ Ȳ"
    ],
    "correctIndex": 0,
    "hint": "Có đúng một người trúng nghĩa là (A trúng và B trượt) hoặc (A trượt và B trúng).",
    "explanation": "Bước 1: Trường hợp 1: A trúng và B trượt được biểu diễn là X ∩ Ȳ.\nBước 2: Trường hợp 2: A trượt và B trúng được biểu diễn là X̄ ∩ Y.\nBước 3: Hợp hai trường hợp trên ta được biến cố (X ∩ Ȳ) ∪ (X̄ ∩ Y)."
  },
  {
    "id": "M11_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Biến cố hợp, biến cố giao và biến cố độc lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Chọn ngẫu nhiên một số tự nhiên từ 1 đến 10. Gọi A là biến cố 'Số được chọn là số nguyên tố', B là biến cố 'Số được chọn là số lẻ'. Số phần tử của biến cố A ∩ B là:",
    "options": [
      "4",
      "5",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Các số nguyên tố từ 1 đến 10 là 2, 3, 5, 7.",
    "explanation": "Bước 1: Tập số nguyên tố từ 1 đến 10 là A = {2; 3; 5; 7}.\nBước 2: Tập số lẻ từ 1 đến 10 là B = {1; 3; 5; 7; 9}.\nBước 3: Giao của hai biến cố là A ∩ B = {3; 5; 7}, gồm 3 phần tử."
  },
  {
    "id": "M11_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Biến cố hợp, biến cố giao và biến cố độc lập",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hai biến cố A và B có P(A) = 0,4 và P(B) = 0,5. Nếu A và B độc lập thì khẳng định nào sau đây đúng?",
    "options": [
      "P(A ∩ B) = 0,2",
      "P(A ∩ B) = 0,9",
      "P(A ∩ B) = 0",
      "P(A ∪ B) = 0,9"
    ],
    "correctIndex": 0,
    "hint": "Nếu A, B độc lập thì P(A ∩ B) = P(A) · P(B).",
    "explanation": "Bước 1: Vì A và B là hai biến cố độc lập nên P(A ∩ B) = P(A) · P(B).\nBước 2: Thay số: P(A ∩ B) = 0,4 · 0,5 = 0,2.\nBước 3: Chú ý P(A ∪ B) = 0,4 + 0,5 - 0,2 = 0,7 ≠ 0,9."
  },
  {
    "id": "M11_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng xác suất",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với hai biến cố bất kì A và B, công thức tính xác suất của biến cố hợp A ∪ B là:",
    "options": [
      "P(A ∪ B) = P(A) + P(B) + P(A ∩ B)",
      "P(A ∪ B) = P(A) + P(B) - P(A ∩ B)",
      "P(A ∪ B) = P(A) + P(B)",
      "P(A ∪ B) = P(A) · P(B)"
    ],
    "correctIndex": 1,
    "hint": "Nhớ trừ đi phần giao P(A ∩ B) để không bị đếm lặp.",
    "explanation": "Bước 1: Theo quy tắc cộng xác suất tổng quát cho hai biến cố A và B.\nBước 2: Khi cộng P(A) + P(B), phần giao A ∩ B được tính hai lần.\nBước 3: Do đó P(A ∪ B) = P(A) + P(B) - P(A ∩ B)."
  },
  {
    "id": "M11_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng xác suất",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu A và B là hai biến cố xung khắc thì P(A ∪ B) bằng:",
    "options": [
      "P(A) + P(B)",
      "1",
      "P(A) + P(B) - P(A)·P(B)",
      "P(A) · P(B)"
    ],
    "correctIndex": 0,
    "hint": "Khi A và B xung khắc thì A ∩ B = ∅ nên P(A ∩ B) = 0.",
    "explanation": "Bước 1: Vì A và B xung khắc nên A ∩ B = ∅, suy ra P(A ∩ B) = 0.\nBước 2: Thay vào công thức cộng: P(A ∪ B) = P(A) + P(B) - 0.\nBước 3: Vậy P(A ∪ B) = P(A) + P(B)."
  },
  {
    "id": "M11_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng xác suất",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hai biến cố A và B có P(A) = 0,5; P(B) = 0,6 và P(A ∩ B) = 0,25. Tính P(A ∪ B):",
    "options": [
      "0,95",
      "0,35",
      "1,10",
      "0,85"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng P(A ∪ B) = P(A) + P(B) - P(A ∩ B).",
    "explanation": "Bước 1: Áp dụng công thức cộng xác suất: P(A ∪ B) = P(A) + P(B) - P(A ∩ B).\nBước 2: Thay số: P(A ∪ B) = 0,5 + 0,6 - 0,25.\nBước 3: Kết quả là 0,85."
  },
  {
    "id": "M11_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng xác suất",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hai biến cố xung khắc A và B biết P(A) = 1/3 và P(B) = 1/4. Xác suất của biến cố A ∪ B bằng:",
    "options": [
      "1/12",
      "1/2",
      "7/12",
      "5/12"
    ],
    "correctIndex": 2,
    "hint": "Vì A, B xung khắc nên P(A ∪ B) = P(A) + P(B).",
    "explanation": "Bước 1: Vì A và B xung khắc nên P(A ∪ B) = P(A) + P(B).\nBước 2: Thay số: 1/3 + 1/4 = 4/12 + 3/12.\nBước 3: Tính được P(A ∪ B) = 7/12."
  },
  {
    "id": "M11_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng xác suất",
    "category": "application",
    "difficulty": "medium",
    "question": "Một lớp học có 40 học sinh, trong đó có 25 học sinh thích Toán, 20 học sinh thích Tiếng Anh và 10 học sinh thích cả hai môn. Chọn ngẫu nhiên 1 học sinh trong lớp. Xác suất để học sinh đó thích ít nhất một trong hai môn Toán hoặc Tiếng Anh là:",
    "options": [
      "7/8",
      "1/4",
      "3/4",
      "5/8"
    ],
    "correctIndex": 0,
    "hint": "Tính P(A) = 25/40, P(B) = 20/40, P(A ∩ B) = 10/40 rồi dùng công thức cộng.",
    "explanation": "Bước 1: Gọi A là biến cố thích Toán (P(A) = 25/40), B là biến cố thích Tiếng Anh (P(B) = 20/40), P(A ∩ B) = 10/40.\nBước 2: Xác suất thích ít nhất một môn là P(A ∪ B) = 25/40 + 20/40 - 10/40 = 35/40.\nBước 3: Rút gọn phân số 35/40 = 7/8."
  },
  {
    "id": "M11_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng xác suất",
    "category": "application",
    "difficulty": "medium",
    "question": "Rút ngẫu nhiên một lá bài từ bộ bài tây 52 lá. Xác suất để rút được lá bài mang số 7 hoặc mang chất Cơ là:",
    "options": [
      "15/52",
      "4/13",
      "17/52",
      "1/4"
    ],
    "correctIndex": 1,
    "hint": "Có 4 lá số 7, 13 lá chất Cơ và 1 lá vừa là số 7 vừa là chất Cơ (7 Cơ).",
    "explanation": "Bước 1: Gọi A là biến cố rút được lá số 7 (P(A) = 4/52), B là biến cố rút được lá Cơ (P(B) = 13/52).\nBước 2: Lá 7 Cơ thuộc cả A và B nên P(A ∩ B) = 1/52.\nBước 3: Theo quy tắc cộng: P(A ∪ B) = 4/52 + 13/52 - 1/52 = 16/52 = 4/13."
  },
  {
    "id": "M11_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng xác suất",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho P(A) = 0,4; P(B) = 0,5 và P(A ∪ B) = 0,7. Giá trị của P(A ∩ B) là:",
    "options": [
      "0,2",
      "0,9",
      "0,3",
      "0,1"
    ],
    "correctIndex": 0,
    "hint": "Rút P(A ∩ B) = P(A) + P(B) - P(A ∪ B).",
    "explanation": "Bước 1: Từ công thức P(A ∪ B) = P(A) + P(B) - P(A ∩ B).\nBước 2: Suy ra P(A ∩ B) = P(A) + P(B) - P(A ∪ B) = 0,4 + 0,5 - 0,7.\nBước 3: Tính được P(A ∩ B) = 0,2."
  },
  {
    "id": "M11_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng xác suất",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chọn ngẫu nhiên một số nguyên dương từ 1 đến 30. Xác suất để số được chọn chia hết cho 3 hoặc chia hết cho 5 là:",
    "options": [
      "7/15",
      "8/15",
      "1/2",
      "2/5"
    ],
    "correctIndex": 0,
    "hint": "Đếm số chia hết cho 3 (10 số), chia hết cho 5 (6 số) và chia hết cho 15 (2 số).",
    "explanation": "Bước 1: Từ 1 đến 30 có 10 số chia hết cho 3, 6 số chia hết cho 5 và 2 số chia hết cho 15 (là 15 và 30).\nBước 2: Số kết quả thuận lợi là 10 + 6 - 2 = 14.\nBước 3: Xác suất cần tìm là 14 / 30 = 7/15."
  },
  {
    "id": "M11_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng xác suất",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một hộp có 6 bi trắng, 5 bi đen và 4 bi vàng. Lấy ngẫu nhiên đồng thời 3 viên bi. Xác suất để lấy được 3 viên bi cùng màu là:",
    "options": [
      "20 / 455",
      "34 / 455",
      "1 / 15",
      "44 / 455"
    ],
    "correctIndex": 1,
    "hint": "Ba biến cố '3 trắng', '3 đen', '3 vàng' đôi một xung khắc. Tổng số cách chọn C(15, 3) = 455.",
    "explanation": "Bước 1: Không gian mẫu có số phần tử n(Ω) = C(15, 3) = 455.\nBước 2: Số cách lấy 3 bi cùng màu là C(6, 3) + C(5, 3) + C(4, 3) = 20 + 10 + 4 = 34.\nBước 3: Vì các trường hợp xung khắc nên xác suất là 34 / 455."
  },
  {
    "id": "M11_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng xác suất",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hai biến cố A, B biết P(A) = 0,6; P(B) = 0,7. Giá trị nhỏ nhất có thể của P(A ∩ B) là:",
    "options": [
      "0,42",
      "0,3",
      "0",
      "0,1"
    ],
    "correctIndex": 1,
    "hint": "Sử dụng P(A ∪ B) ≤ 1 để chặn dưới P(A ∩ B).",
    "explanation": "Bước 1: Ta luôn có P(A ∪ B) ≤ 1.\nBước 2: Thay P(A ∪ B) = P(A) + P(B) - P(A ∩ B) ≤ 1 ⇔ 0,6 + 0,7 - P(A ∩ B) ≤ 1.\nBước 3: Suy ra P(A ∩ B) ≥ 1,3 - 1 = 0,3. Vậy giá trị nhỏ nhất là 0,3."
  },
  {
    "id": "M11_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc nhân xác suất",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu A và B là hai biến cố độc lập thì xác suất của biến cố giao A ∩ B được tính bởi công thức:",
    "options": [
      "P(A ∩ B) = P(A) + P(B)",
      "P(A ∩ B) = 1 - P(A)·P(B)",
      "P(A ∩ B) = P(A) / P(B)",
      "P(A ∩ B) = P(A) · P(B)"
    ],
    "correctIndex": 3,
    "hint": "Đây là quy tắc nhân xác suất cho hai biến cố độc lập.",
    "explanation": "Bước 1: Hai biến cố A và B độc lập nghĩa là việc xảy ra biến cố này không ảnh hưởng đến biến cố kia.\nBước 2: Theo quy tắc nhân xác suất, P(A ∩ B) bằng tích hai xác suất thành phần.\nBước 3: Tức là P(A ∩ B) = P(A) · P(B)."
  },
  {
    "id": "M11_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc nhân xác suất",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hai biến cố độc lập A và B với P(A) = 0,7 và P(B) = 0,4. Xác suất để cả A và B đều xảy ra là:",
    "options": [
      "0,82",
      "0,28",
      "0,30",
      "0,11"
    ],
    "correctIndex": 1,
    "hint": "Tính P(A ∩ B) = P(A) · P(B).",
    "explanation": "Bước 1: Vì A và B độc lập nên P(A ∩ B) = P(A) · P(B).\nBước 2: Thay số: P(A ∩ B) = 0,7 · 0,4.\nBước 3: Kết quả bằng 0,28."
  },
  {
    "id": "M11_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc nhân xác suất",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai người bắn súng độc lập vào một mục tiêu. Xác suất bắn trúng của người thứ nhất là 0,8 và của người thứ hai là 0,6. Xác suất để cả hai người cùng bắn trượt là:",
    "options": [
      "0,08",
      "0,12",
      "0,48",
      "0,32"
    ],
    "correctIndex": 0,
    "hint": "Xác suất bắn trượt của người thứ nhất là 0,2; của người thứ hai là 0,4.",
    "explanation": "Bước 1: Xác suất người thứ nhất trượt là 1 - 0,8 = 0,2; người thứ hai trượt là 1 - 0,6 = 0,4.\nBước 2: Vì hai người bắn độc lập nên hai biến cố bắn trượt cũng độc lập.\nBước 3: Xác suất cả hai cùng trượt là 0,2 · 0,4 = 0,08."
  },
  {
    "id": "M11_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc nhân xác suất",
    "category": "application",
    "difficulty": "medium",
    "question": "Với dữ kiện câu trên (P(A) = 0,8; P(B) = 0,6 độc lập), xác suất để mục tiêu bị bắn trúng (ít nhất một người bắn trúng) là:",
    "options": [
      "0,48",
      "0,68",
      "0,92",
      "0,88"
    ],
    "correctIndex": 2,
    "hint": "Dùng biến cố đối: 1 - P(cả hai cùng trượt).",
    "explanation": "Bước 1: Biến cố đối của 'ít nhất một người trúng' là 'cả hai người cùng trượt'.\nBước 2: Xác suất cả hai cùng trượt là 0,2 · 0,4 = 0,08.\nBước 3: Vậy xác suất mục tiêu bị bắn trúng là 1 - 0,08 = 0,92."
  },
  {
    "id": "M11_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc nhân xác suất",
    "category": "application",
    "difficulty": "medium",
    "question": "Gieo một con xúc xắc cân đối đồng chất hai lần liên tiếp. Xác suất để cả hai lần đều xuất hiện mặt có số chấm chẵn là:",
    "options": [
      "1/6",
      "1/3",
      "1/4",
      "1/2"
    ],
    "correctIndex": 2,
    "hint": "Xác suất ra mặt chẵn ở mỗi lần gieo là 3/6 = 1/2.",
    "explanation": "Bước 1: Ở mỗi lần gieo, xác suất ra số chấm chẵn là 3/6 = 1/2.\nBước 2: Hai lần gieo độc lập với nhau.\nBước 3: Xác suất cả hai lần đều ra số chẵn là (1/2) · (1/2) = 1/4."
  },
  {
    "id": "M11_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc nhân xác suất",
    "category": "application",
    "difficulty": "medium",
    "question": "Một học sinh làm 3 câu hỏi trắc nghiệm, mỗi câu có 4 đáp án và chỉ có 1 đáp án đúng. Do không học bài nên bạn đó chọn ngẫu nhiên đáp án cho cả 3 câu. Xác suất để bạn đó trả lời đúng cả 3 câu là:",
    "options": [
      "3/4",
      "1/64",
      "1/12",
      "1/16"
    ],
    "correctIndex": 1,
    "hint": "Xác suất đúng mỗi câu là 1/4 và việc chọn đáp án các câu là độc lập.",
    "explanation": "Bước 1: Xác suất trả lời đúng 1 câu khi chọn ngẫu nhiên là 1/4.\nBước 2: Vì chọn ngẫu nhiên độc lập 3 câu nên xác suất đúng cả 3 câu là (1/4)³.\nBước 3: Tính được (1/4)³ = 1/64."
  },
  {
    "id": "M11_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc nhân xác suất",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hai biến cố độc lập A và B biết P(A) = 0,5 và P(A ∪ B) = 0,8. Giá trị của P(B) là:",
    "options": [
      "0,6",
      "0,5",
      "0,4",
      "0,3"
    ],
    "correctIndex": 0,
    "hint": "Dùng P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
    "explanation": "Bước 1: Vì A, B độc lập nên P(A ∩ B) = P(A)·P(B) = 0,5·P(B).\nBước 2: Thay vào công thức cộng: 0,8 = 0,5 + P(B) - 0,5·P(B) ⇔ 0,3 = 0,5·P(B).\nBước 3: Giải ra P(B) = 0,3 / 0,5 = 0,6."
  },
  {
    "id": "M11_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc nhân xác suất",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một mạch điện gồm 2 bóng đèn mắc nối tiếp hoạt động độc lập. Xác suất mỗi bóng đèn bị hỏng trong 1 năm lần lượt là 0,1 và 0,2. Xác suất để mạch điện vẫn hoạt động bình thường (cả 2 bóng đều không hỏng) sau 1 năm là:",
    "options": [
      "0,98",
      "0,70",
      "0,28",
      "0,72"
    ],
    "correctIndex": 3,
    "hint": "Xác suất mỗi bóng không hỏng là 0,9 và 0,8.",
    "explanation": "Bước 1: Xác suất bóng 1 không hỏng là 1 - 0,1 = 0,9; bóng 2 không hỏng là 1 - 0,2 = 0,8.\nBước 2: Vì hai bóng mắc nối tiếp, mạch hoạt động khi cả hai cùng không hỏng.\nBước 3: Do độc lập nên xác suất cần tìm là 0,9 · 0,8 = 0,72."
  },
  {
    "id": "M11_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc nhân xác suất",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ba cầu thủ sút phạt đền 11m độc lập với xác suất thành công lần lượt là 0,7; 0,8 và 0,9. Xác suất để có đúng một cầu thủ sút thành công là:",
    "options": [
      "0,504",
      "0,092",
      "0,006",
      "0,154"
    ],
    "correctIndex": 1,
    "hint": "Tính tổng xác suất 3 trường hợp: (1 trúng, 2&3 trượt) + (2 trúng, 1&3 trượt) + (3 trúng, 1&2 trượt).",
    "explanation": "Bước 1: Trường hợp chỉ người 1 trúng: 0,7 · 0,2 · 0,1 = 0,014.\nBước 2: Chỉ người 2 trúng: 0,3 · 0,8 · 0,1 = 0,024. Chỉ người 3 trúng: 0,3 · 0,2 · 0,9 = 0,054.\nBước 3: Cộng ba trường hợp xung khắc: 0,014 + 0,024 + 0,054 = 0,092."
  },
  {
    "id": "M11_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc nhân xác suất",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một hộp thứ nhất chứa 4 bi đỏ, 6 bi xanh; hộp thứ hai chứa 5 bi đỏ, 5 bi xanh. Lấy ngẫu nhiên từ mỗi hộp 1 viên bi. Xác suất để 2 viên bi lấy ra cùng màu là:",
    "options": [
      "0,2",
      "0,5",
      "0,4",
      "0,3"
    ],
    "correctIndex": 1,
    "hint": "Cùng màu gồm (2 bi đỏ) hoặc (2 bi xanh).",
    "explanation": "Bước 1: Xác suất lấy được 2 bi đỏ là (4/10) · (5/10) = 0,4 · 0,5 = 0,2.\nBước 2: Xác suất lấy được 2 bi xanh là (6/10) · (5/10) = 0,6 · 0,5 = 0,3.\nBước 3: Cộng hai trường hợp xung khắc được 0,2 + 0,3 = 0,5."
  },
  {
    "id": "M11_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập & Đề thi tổng hợp cuối năm Toán 11",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cho cấp số cộng (uₙ) có u₁ = -2 và công sai d = 5. Giá trị của u₇ bằng:",
    "options": [
      "28",
      "23",
      "35",
      "33"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng u₇ = u₁ + 6d.",
    "explanation": "Bước 1: Công thức số hạng tổng quát uₙ = u₁ + (n - 1)d.\nBước 2: Thay n = 7, u₁ = -2, d = 5: u₇ = -2 + 6·5.\nBước 3: Tính được u₇ = -2 + 30 = 28."
  },
  {
    "id": "M11_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập & Đề thi tổng hợp cuối năm Toán 11",
    "category": "exam",
    "difficulty": "easy",
    "question": "Giới hạn lim (4n + 1) / (2n - 3) khi n → +∞ bằng:",
    "options": [
      "-1/3",
      "4",
      "0",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Chia cả tử và mẫu cho n.",
    "explanation": "Bước 1: Chia tử và mẫu cho n: lim (4 + 1/n) / (2 - 3/n).\nBước 2: Khi n → +∞, 1/n → 0 và 3/n → 0.\nBước 3: Giới hạn bằng 4 / 2 = 2."
  },
  {
    "id": "M11_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập & Đề thi tổng hợp cuối năm Toán 11",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tập nghiệm của phương trình log₂(x - 1) = 4 là:",
    "options": [
      "{15}",
      "{9}",
      "{17}",
      "{5}"
    ],
    "correctIndex": 2,
    "hint": "Điều kiện x > 1, giải x - 1 = 2⁴.",
    "explanation": "Bước 1: Điều kiện x - 1 > 0 ⇔ x > 1.\nBước 2: Phương trình tương đương x - 1 = 2⁴ = 16.\nBước 3: Giải ra x = 17 (thỏa mãn). Tập nghiệm là {17}."
  },
  {
    "id": "M11_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập & Đề thi tổng hợp cuối năm Toán 11",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đạo hàm của hàm số y = x³ - 2cos x là:",
    "options": [
      "3x² + 2sin x",
      "x² + 2sin x",
      "3x² - 2sin x",
      "3x² + 2cos x"
    ],
    "correctIndex": 0,
    "hint": "Nhớ (cos x)' = -sin x.",
    "explanation": "Bước 1: Tính (x³)' = 3x².\nBước 2: Tính (-2cos x)' = -2·(-sin x) = 2sin x.\nBước 3: Cộng lại được y' = 3x² + 2sin x."
  },
  {
    "id": "M11_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập & Đề thi tổng hợp cuối năm Toán 11",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho hình chóp S.ABCD có đáy ABCD là hình vuông cạnh a, SA ⊥ (ABCD) và SA = a√3. Thể tích khối chóp S.ABCD bằng:",
    "options": [
      "a³ / 3",
      "a³√3 / 3",
      "a³√3",
      "a³√3 / 2"
    ],
    "correctIndex": 1,
    "hint": "Diện tích đáy B = a², chiều cao h = a√3.",
    "explanation": "Bước 1: Diện tích đáy hình vuông là B = a².\nBước 2: Chiều cao khối chóp là h = SA = a√3.\nBước 3: Thể tích V = (1/3) · B · h = (1/3) · a² · a√3 = a³√3 / 3."
  },
  {
    "id": "M11_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập & Đề thi tổng hợp cuối năm Toán 11",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho hai biến cố độc lập A và B với P(A) = 0,3 và P(B) = 0,5. Xác suất P(A ∪ B) bằng:",
    "options": [
      "0,65",
      "0,55",
      "0,15",
      "0,80"
    ],
    "correctIndex": 0,
    "hint": "Tính P(A ∩ B) = 0,3 · 0,5 = 0,15 rồi áp dụng quy tắc cộng.",
    "explanation": "Bước 1: Vì A, B độc lập nên P(A ∩ B) = P(A)·P(B) = 0,3 · 0,5 = 0,15.\nBước 2: Áp dụng quy tắc cộng: P(A ∪ B) = P(A) + P(B) - P(A ∩ B).\nBước 3: Tính được P(A ∪ B) = 0,3 + 0,5 - 0,15 = 0,65."
  },
  {
    "id": "M11_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập & Đề thi tổng hợp cuối năm Toán 11",
    "category": "exam",
    "difficulty": "hard",
    "question": "Số nghiệm của phương trình sin(2x) = √3 / 2 trên đoạn [0; π] là:",
    "options": [
      "1",
      "3",
      "4",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Giải 2x = π/3 + k2π hoặc 2x = 2π/3 + k2π rồi chọn x ∈ [0; π].",
    "explanation": "Bước 1: Phương trình cho 2x = π/3 + k2π ⇒ x = π/6 + kπ, hoặc 2x = 2π/3 + k2π ⇒ x = π/3 + kπ.\nBước 2: Với x ∈ [0; π], họ nghiệm thứ nhất cho x = π/6 (k = 0).\nBước 3: Họ nghiệm thứ hai cho x = π/3 (k = 0). Vậy có 2 nghiệm trên [0; π]."
  },
  {
    "id": "M11_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập & Đề thi tổng hợp cuối năm Toán 11",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho hình lăng trụ đứng ABC.A'B'C' có đáy ABC là tam giác vuông tại B, AB = a, BC = a√3, AA' = 2a. Khoảng cách từ điểm A đến mặt phẳng (BCC'B') bằng:",
    "options": [
      "a/2",
      "a",
      "2a",
      "a√3"
    ],
    "correctIndex": 1,
    "hint": "Chứng minh AB ⊥ (BCC'B') vì AB ⊥ BC và AB ⊥ BB'.",
    "explanation": "Bước 1: Ta có AB ⊥ BC (vì ΔABC vuông tại B) và AB ⊥ BB' (vì lăng trụ đứng).\nBước 2: Suy ra AB ⊥ (BCC'B') tại điểm B.\nBước 3: Do đó khoảng cách từ A đến (BCC'B') chính là AB = a."
  },
  {
    "id": "M11_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập & Đề thi tổng hợp cuối năm Toán 11",
    "category": "exam",
    "difficulty": "hard",
    "question": "Phương trình tiếp tuyến của đồ thị hàm số y = eˣ - 2x tại điểm có hoành độ x₀ = 0 là:",
    "options": [
      "y = x + 1",
      "y = -x + 1",
      "y = -x - 1",
      "y = 2x + 1"
    ],
    "correctIndex": 1,
    "hint": "Tính y₀ = f(0) = 1 và k = f'(0) với f'(x) = eˣ - 2.",
    "explanation": "Bước 1: Tại x₀ = 0, tung độ tiếp điểm là y₀ = e⁰ - 0 = 1.\nBước 2: Đạo hàm y' = eˣ - 2 ⇒ hệ số góc k = y'(0) = e⁰ - 2 = 1 - 2 = -1.\nBước 3: Phương trình tiếp tuyến là y = -1(x - 0) + 1 = -x + 1."
  },
  {
    "id": "M11_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập & Đề thi tổng hợp cuối năm Toán 11",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một hộp chứa 4 bi đỏ và 6 bi xanh. Lấy ngẫu nhiên đồng thời 2 viên bi. Xác suất để 2 viên bi lấy ra khác màu là:",
    "options": [
      "2/5",
      "3/5",
      "7/15",
      "8/15"
    ],
    "correctIndex": 3,
    "hint": "Số cách chọn 1 đỏ và 1 xanh là 4 · 6 = 24, tổng số cách chọn C(10, 2) = 45.",
    "explanation": "Bước 1: Số phần tử không gian mẫu là n(Ω) = C(10, 2) = 45.\nBước 2: Số cách chọn 2 viên bi khác màu (1 đỏ, 1 xanh) là C(4, 1) · C(6, 1) = 4 · 6 = 24.\nBước 3: Xác suất cần tìm là 24 / 45 = 8/15."
  }
];

export const getQuestionsByWeekMath11 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_MATH11.filter(q => q.week === num);
};

export const getFilteredQuestionsMath11 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_MATH11];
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
