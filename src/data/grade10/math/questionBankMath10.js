// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH TOÁN 10 LỚP 10
// CHUẨN CHƯƠNG TRÌNH GDPT 2018 (KẾT NỐI TRI THỨC / CÁNH DIỀU / CHÂN TRỜI SÁNG TẠO)
// 35 TUẦN HỌC - 350 BÀI TẬP CỤ THỂ, BÀI TOÁN TÍNH TOÁN, CÔNG THỨC & LỜI GIẢI CHI TIẾT

export const STAGES_MATH10 = [
  {
    "id": 1,
    "title": "Chặng 1: Mệnh Đề, Tập Hợp & Bất Phương Trình Bậc Nhất 2 Ẩn",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Mệnh đề toán học, các phép toán tập hợp và hệ bất phương trình bậc nhất 2 ẩn",
    "icon": "BookOpen",
    "color": "from-blue-600 to-indigo-700"
  },
  {
    "id": 2,
    "title": "Chặng 2: Hàm Số Bậc Hai, Parabol & Hệ Thức Lượng Tam Giác",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Hàm số y = ax² + bx + c, định lí sin, định lí cos và diện tích tam giác",
    "icon": "Compass",
    "color": "from-purple-600 to-pink-600"
  },
  {
    "id": 3,
    "title": "Chặng 3: Vectơ, Tọa Độ Mặt Phẳng Oxy & Ba Đường Conic",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Tích vô hướng, phương trình đường thẳng, đường tròn và Elip, Hypebol, Parabol",
    "icon": "Award",
    "color": "from-amber-600 to-orange-600"
  },
  {
    "id": 4,
    "title": "Chặng 4: Đại Số Tổ Hợp & Xác Suất Cổ Điển",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Quy tắc đếm, hoán vị, chỉnh hợp, tổ hợp, nhị thức Newton và xác suất",
    "icon": "GraduationCap",
    "color": "from-emerald-600 to-teal-700"
  }
];

export const TOPIC_CATEGORIES_MATH10 = [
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

export const WEEKS_METADATA_MATH10 = {
  "1": {
    "title": "Mệnh đề toán học và lượng từ ∀, ∃",
    "stageId": 1,
    "category": "theory",
    "desc": "Nhận biết mệnh đề, mệnh đề chứa biến, mệnh đề phủ định, kéo theo, tương đương và kí hiệu ∀, ∃"
  },
  "2": {
    "title": "Tập hợp, tập con và hai tập hợp bằng nhau",
    "stageId": 1,
    "category": "theory",
    "desc": "Biểu diễn tập hợp bằng liệt kê hoặc tính chất đặc trưng, số tập con và quan hệ bao hàm"
  },
  "3": {
    "title": "Các phép toán tập hợp và biểu đồ Ven",
    "stageId": 1,
    "category": "application",
    "desc": "Phép giao, hợp, hiệu, phần bù và giải bài toán đếm bằng công thức bao hàm – loại trừ"
  },
  "4": {
    "title": "Các tập con của ℝ (khoảng, đoạn, nửa khoảng)",
    "stageId": 1,
    "category": "application",
    "desc": "Biểu diễn trên trục số và thực hiện các phép giao, hợp, hiệu, phần bù của khoảng, đoạn, nửa khoảng"
  },
  "5": {
    "title": "Bất phương trình bậc nhất hai ẩn",
    "stageId": 1,
    "category": "theory",
    "desc": "Nhận dạng bất phương trình bậc nhất hai ẩn, kiểm tra cặp nghiệm và xác định miền nghiệm trên Oxy"
  },
  "6": {
    "title": "Hệ bất phương trình bậc nhất hai ẩn",
    "stageId": 1,
    "category": "application",
    "desc": "Xác định miền nghiệm đa giác, tìm tọa độ các đỉnh và tính diện tích miền nghiệm trên mặt phẳng Oxy"
  },
  "7": {
    "title": "Bài toán tối ưu tuyến tính trên miền đa giác",
    "stageId": 1,
    "category": "advanced",
    "desc": "Tìm giá trị lớn nhất, nhỏ nhất của biểu thức F(x; y) = ax + by và bài toán sản xuất tối ưu"
  },
  "8": {
    "title": "Ứng dụng thực tế chương 1 và 2",
    "stageId": 1,
    "category": "application",
    "desc": "Giải bài toán thực tế về khảo sát tập hợp, lập hệ bất phương trình và tối ưu chi phí, lợi nhuận"
  },
  "9": {
    "title": "Ôn tập tổng hợp Chặng 1 (Mệnh đề, Tập hợp & BPT 2 ẩn)",
    "stageId": 1,
    "category": "exam",
    "desc": "Đề kiểm tra tổng hợp kiến thức Chặng 1: Mệnh đề, tập hợp, khoảng đoạn và hệ BPT bậc nhất hai ẩn"
  },
  "10": {
    "title": "Hàm số, tập xác định và tính đơn điệu",
    "stageId": 2,
    "category": "theory",
    "desc": "Tìm tập xác định, tập giá trị, giá trị hàm số và xét khoảng đồng biến, nghịch biến cơ bản"
  },
  "11": {
    "title": "Hàm số bậc hai: đỉnh, trục đối xứng và biến thiên",
    "stageId": 2,
    "category": "application",
    "desc": "Xác định tọa độ đỉnh, trục đối xứng, khoảng đồng biến – nghịch biến và GTLN/GTNN của hàm bậc hai"
  },
  "12": {
    "title": "Xác định phương trình parabol và tương giao",
    "stageId": 2,
    "category": "application",
    "desc": "Lập phương trình parabol đi qua các điểm, biết đỉnh, trục đối xứng và bài toán tương giao với đường thẳng"
  },
  "13": {
    "title": "Dấu tam thức bậc hai và bất phương trình bậc hai",
    "stageId": 2,
    "category": "application",
    "desc": "Xét dấu tam thức bậc hai, giải BPT bậc hai một ẩn và bài toán tìm tham số m để BPT luôn đúng"
  },
  "14": {
    "title": "Phương trình quy về phương trình bậc hai",
    "stageId": 2,
    "category": "advanced",
    "desc": "Giải phương trình dạng √(ax² + bx + c) = √(dx² + ex + f) và √(ax² + bx + c) = dx + e"
  },
  "15": {
    "title": "Giá trị lượng giác của một góc từ 0° đến 180°",
    "stageId": 2,
    "category": "theory",
    "desc": "Tính sin, cos, tan, cot góc đặc biệt, hai góc bù nhau và vận dụng hệ thức lượng giác cơ bản"
  },
  "16": {
    "title": "Định lí côsin, định lí sin và giải tam giác",
    "stageId": 2,
    "category": "application",
    "desc": "Tính cạnh, góc, bán kính đường tròn ngoại tiếp R và độ dài đường trung tuyến tam giác"
  },
  "17": {
    "title": "Diện tích tam giác và ứng dụng đo đạc thực tế",
    "stageId": 2,
    "category": "application",
    "desc": "Áp dụng các công thức diện tích (Heron, 1/2 ab sin C, abc/(4R), pr) và bài toán khoảng cách, chiều cao"
  },
  "18": {
    "title": "Ôn tập tổng hợp Học kì I Toán 10",
    "stageId": 2,
    "category": "exam",
    "desc": "Đề kiểm tra học kì I bao quát: Mệnh đề, tập hợp, hàm bậc hai, tam thức, lượng giác và hệ thức lượng"
  },
  "19": {
    "title": "Khái niệm vectơ, cùng phương và bằng nhau",
    "stageId": 3,
    "category": "theory",
    "desc": "Nhận biết vectơ, giá của vectơ, độ dài, cùng phương, cùng hướng và hai vectơ bằng nhau/đối nhau"
  },
  "20": {
    "title": "Tổng, hiệu vectơ và tích vectơ với một số",
    "stageId": 3,
    "category": "application",
    "desc": "Quy tắc ba điểm, quy tắc hình bình hành, quy tắc trừ, tính chất trung điểm và trọng tâm tam giác"
  },
  "21": {
    "title": "Tọa độ vectơ và các phép toán tọa độ Oxy",
    "stageId": 3,
    "category": "application",
    "desc": "Tính tọa độ vectơ, độ dài đoạn thẳng, trung điểm, trọng tâm và điều kiện hai vectơ cùng phương"
  },
  "22": {
    "title": "Tích vô hướng của hai vectơ và góc giữa chúng",
    "stageId": 3,
    "category": "application",
    "desc": "Tính tích vô hướng theo định nghĩa và tọa độ, tìm góc giữa hai vectơ và điều kiện vuông góc"
  },
  "23": {
    "title": "Phương trình tổng quát và tham số của đường thẳng",
    "stageId": 3,
    "category": "application",
    "desc": "Viết phương trình đường thẳng từ VTPT/VTCP, chuyển đổi dạng phương trình và viết đường trung trực, đường cao"
  },
  "24": {
    "title": "Vị trí tương đối, góc và khoảng cách",
    "stageId": 3,
    "category": "application",
    "desc": "Xét hai đường thẳng song song, cắt nhau, vuông góc; tính góc và khoảng cách từ điểm đến đường thẳng"
  },
  "25": {
    "title": "Phương trình đường tròn và tiếp tuyến",
    "stageId": 3,
    "category": "application",
    "desc": "Tìm tâm, bán kính, điều kiện tồn tại đường tròn, lập phương trình đường tròn và tiếp tuyến"
  },
  "26": {
    "title": "Ba đường Conic: Elip, Hypebol và Parabol",
    "stageId": 3,
    "category": "advanced",
    "desc": "Nhận dạng phương trình chính tắc, tìm tiêu điểm, tiêu cự, trục lớn/nhỏ, đường chuẩn và tiệm cận"
  },
  "27": {
    "title": "Ôn tập tổng hợp Chặng 3 (Vectơ, Oxy & Conic)",
    "stageId": 3,
    "category": "exam",
    "desc": "Đề kiểm tra tổng hợp Chặng 3: Phép toán vectơ, tích vô hướng, đường thẳng, đường tròn và ba đường Conic"
  },
  "28": {
    "title": "Quy tắc cộng, quy tắc nhân và sơ đồ hình cây",
    "stageId": 4,
    "category": "theory",
    "desc": "Phân biệt và vận dụng quy tắc cộng, quy tắc nhân trong các bài toán đếm cơ bản"
  },
  "29": {
    "title": "Hoán vị và chỉnh hợp",
    "stageId": 4,
    "category": "application",
    "desc": "Tính P_n = n!, A_n^k và giải bài toán xếp hàng, xếp chỗ ngồi, lập số có điều kiện ràng buộc"
  },
  "30": {
    "title": "Tổ hợp và bài toán chọn nhóm",
    "stageId": 4,
    "category": "application",
    "desc": "Tính C_n^k, áp dụng tính chất đối xứng, bài toán chọn đại biểu có điều kiện và hình học tổ hợp"
  },
  "31": {
    "title": "Nhị thức Newton (mũ 4, mũ 5)",
    "stageId": 4,
    "category": "application",
    "desc": "Khai triển nhị thức Newton (a + b)⁴, (a + b)⁵, tìm hệ số, số hạng chứa xᵏ và tính tổng hệ số"
  },
  "32": {
    "title": "Số gần đúng, sai số và xu thế trung tâm",
    "stageId": 4,
    "category": "theory",
    "desc": "Quy tròn số gần đúng, sai số tuyệt đối/tương đối; tính số trung bình, trung vị, tứ phân vị và mốt"
  },
  "33": {
    "title": "Các số đặc trưng đo độ phân tán",
    "stageId": 4,
    "category": "application",
    "desc": "Tính khoảng biến thiên R, khoảng tứ phân vị ΔQ, phương sai s², độ lệch chuẩn s và nhận diện giá trị bất thường"
  },
  "34": {
    "title": "Không gian mẫu, biến cố và xác suất cổ điển",
    "stageId": 4,
    "category": "application",
    "desc": "Tính n(Ω), n(A), xác suất P(A) = n(A)/n(Ω), biến cố đối và bài toán tung xúc xắc, rút bi/thẻ"
  },
  "35": {
    "title": "Đề thi tổng hợp cuối năm Toán 10",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề kiểm tra tổng hợp toàn chương trình Toán 10 GDPT 2018 từ mệnh đề, hàm bậc hai, Oxy đến tổ hợp và xác suất"
  }
};

export const QUESTION_BANK_MATH10 = [
  {
    "id": "M10_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mệnh đề toán học và lượng từ ∀, ∃",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các câu sau, câu nào là một mệnh đề toán học?",
    "options": [
      "Số x là số chẵn.",
      "Môn Toán thật thú vị phải không?",
      "Hãy giải phương trình x² - 4 = 0!",
      "17 là số nguyên tố."
    ],
    "correctIndex": 3,
    "hint": "Mệnh đề là câu khẳng định có tính đúng hoặc sai xác định.",
    "explanation": "Bước 1: Xét tính đúng hoặc sai của từng câu: câu cảm thán, câu hỏi và câu mệnh lệnh không phải mệnh đề.\nBước 2: Câu \"Số x là số chẵn\" phụ thuộc vào biến x nên chỉ là mệnh đề chứa biến.\nBước 3: Câu \"17 là số nguyên tố\" là khẳng định đúng nên là một mệnh đề toán học."
  },
  {
    "id": "M10_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mệnh đề toán học và lượng từ ∀, ∃",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho mệnh đề P: \"Mọi số thực x đều thỏa mãn x² + 1 > 0\". Mệnh đề phủ định P̄ là:",
    "options": [
      "Tồn tại số thực x sao cho x² + 1 < 0.",
      "Mọi số thực x đều thỏa mãn x² + 1 ≤ 0.",
      "Mọi số thực x đều thỏa mãn x² + 1 < 0.",
      "Tồn tại số thực x sao cho x² + 1 ≤ 0."
    ],
    "correctIndex": 3,
    "hint": "Phủ định của ∀ là ∃, phủ định của > là ≤.",
    "explanation": "Bước 1: Kí hiệu lại mệnh đề P: ∀x ∈ ℝ, x² + 1 > 0.\nBước 2: Áp dụng quy tắc phủ định: đổi ∀ thành ∃ và đổi dấu > thành ≤.\nBước 3: Thu được P̄: \"∃x ∈ ℝ, x² + 1 ≤ 0\", tức là tồn tại số thực x sao cho x² + 1 ≤ 0."
  },
  {
    "id": "M10_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mệnh đề toán học và lượng từ ∀, ∃",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hai mệnh đề P và Q. Mệnh đề kéo theo P ⇒ Q chỉ sai khi nào?",
    "options": [
      "P đúng và Q đúng.",
      "P đúng và Q sai.",
      "P sai và Q sai.",
      "P sai và Q đúng."
    ],
    "correctIndex": 1,
    "hint": "Nhớ bảng chân trị của phép kéo theo trong logic mệnh đề.",
    "explanation": "Bước 1: Mệnh đề kéo theo P ⇒ Q có nghĩa là \"Nếu P thì Q\".\nBước 2: Theo quy ước logic, P ⇒ Q sai duy nhất trong trường hợp giả thiết P đúng nhưng kết luận Q sai.\nBước 3: Trong ba trường hợp còn lại (P đúng Q đúng, P sai Q đúng, P sai Q sai), mệnh đề P ⇒ Q đều đúng."
  },
  {
    "id": "M10_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mệnh đề toán học và lượng từ ∀, ∃",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các mệnh đề sau, mệnh đề nào có mệnh đề đảo là ĐÚNG?",
    "options": [
      "Nếu x = 2 thì x² = 4.",
      "Nếu tam giác ABC đều thì tam giác ABC có ba góc bằng 60°.",
      "Nếu số nguyên n chia hết cho 6 thì n chia hết cho 3.",
      "Nếu tứ giác là hình vuông thì tứ giác có hai đường chéo vuông góc."
    ],
    "correctIndex": 1,
    "hint": "Đổi chỗ giả thiết và kết luận rồi kiểm tra tính đúng của câu mới.",
    "explanation": "Bước 1: Đảo của \"x = 2 ⇒ x² = 4\" là \"x² = 4 ⇒ x = 2\" sai vì còn x = -2.\nBước 2: Đảo của \"hình vuông ⇒ hai đường chéo vuông góc\" sai (hình thoi cũng có); đảo của \"n ⋮ 6 ⇒ n ⋮ 3\" sai (n = 9 không chia hết cho 6).\nBước 3: Đảo của \"tam giác đều ⇒ có ba góc 60°\" là \"có ba góc 60° ⇒ tam giác đều\", đây là mệnh đề đúng."
  },
  {
    "id": "M10_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mệnh đề toán học và lượng từ ∀, ∃",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho mệnh đề chứa biến P(n): \"n² - 1 chia hết cho 8\" với n ∈ ℕ. Mệnh đề nào sau đây ĐÚNG?",
    "options": [
      "P(6)",
      "P(2)",
      "P(4)",
      "P(5)"
    ],
    "correctIndex": 3,
    "hint": "Thay lần lượt n = 2, 4, 5, 6 vào biểu thức n² - 1.",
    "explanation": "Bước 1: Tính n² - 1 tại các giá trị: n = 2 ⇒ 3; n = 4 ⇒ 15; n = 6 ⇒ 35 đều không chia hết cho 8.\nBước 2: Thay n = 5 vào biểu thức: 5² - 1 = 25 - 1 = 24.\nBước 3: Vì 24 chia hết cho 8 (24 = 3·8) nên P(5) là mệnh đề đúng."
  },
  {
    "id": "M10_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mệnh đề toán học và lượng từ ∀, ∃",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong các mệnh đề sau, mệnh đề nào ĐÚNG?",
    "options": [
      "∀x ∈ ℝ, x² - 2x + 3 > 0.",
      "∃x ∈ ℚ, x² = 2.",
      "∀x ∈ ℝ, x² > 0.",
      "∃n ∈ ℕ, n² + 1 chia hết cho 3."
    ],
    "correctIndex": 0,
    "hint": "Đưa tam thức về bình phương cộng số dương hoặc thử phản ví dụ.",
    "explanation": "Bước 1: Xét x² - 2x + 3 = (x - 1)² + 2 ≥ 2 > 0 với mọi x ∈ ℝ nên mệnh đề này đúng.\nBước 2: Kiểm tra các câu còn lại: x = 0 làm x² > 0 sai; √2 ∉ ℚ nên không tồn tại x ∈ ℚ có x² = 2.\nBước 3: Với mọi n ∈ ℕ, n² chia 3 dư 0 hoặc 1 nên n² + 1 chia 3 dư 1 hoặc 2, không chia hết cho 3."
  },
  {
    "id": "M10_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mệnh đề toán học và lượng từ ∀, ∃",
    "category": "application",
    "difficulty": "medium",
    "question": "Dùng thuật ngữ \"điều kiện cần\" hoặc \"điều kiện đủ\", phát biểu nào sau đây đúng cho định lí \"Nếu số tự nhiên n tận cùng bằng 0 thì n chia hết cho 5\"?",
    "options": [
      "n chia hết cho 5 là điều kiện cần để n tận cùng bằng 0.",
      "n chia hết cho 5 là điều kiện đủ để n tận cùng bằng 0.",
      "n tận cùng bằng 0 là điều kiện cần để n chia hết cho 5.",
      "n tận cùng bằng 0 là điều kiện cần và đủ để n chia hết cho 5."
    ],
    "correctIndex": 0,
    "hint": "Trong định lí P ⇒ Q, P là điều kiện đủ để có Q, còn Q là điều kiện cần để có P.",
    "explanation": "Bước 1: Xác định P: \"n tận cùng bằng 0\" và Q: \"n chia hết cho 5\".\nBước 2: Vì P ⇒ Q đúng nên P là điều kiện đủ để có Q, và Q là điều kiện cần để có P.\nBước 3: Mặt khác Q ⇒ P sai (ví dụ n = 15), do đó chỉ đúng khi nói \"n chia hết cho 5 là điều kiện cần để n tận cùng bằng 0\"."
  },
  {
    "id": "M10_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mệnh đề toán học và lượng từ ∀, ∃",
    "category": "application",
    "difficulty": "medium",
    "question": "Phủ định của mệnh đề \"∃x ∈ ℝ, 2x² - 5x + 2 = 0\" là mệnh đề nào?",
    "options": [
      "∀x ∈ ℝ, 2x² - 5x + 2 > 0.",
      "∃x ∈ ℝ, 2x² - 5x + 2 < 0.",
      "∀x ∈ ℝ, 2x² - 5x + 2 ≠ 0.",
      "∃x ∈ ℝ, 2x² - 5x + 2 ≠ 0."
    ],
    "correctIndex": 2,
    "hint": "Phủ định của \"∃x ∈ ℝ, P(x)\" là \"∀x ∈ ℝ, P̄(x)\".",
    "explanation": "Bước 1: Mệnh đề đã cho có dạng ∃x ∈ ℝ, P(x) với P(x): \"2x² - 5x + 2 = 0\".\nBước 2: Đổi lượng từ ∃ thành ∀ và phủ định dấu \"=\" thành \"≠\".\nBước 3: Mệnh đề phủ định là \"∀x ∈ ℝ, 2x² - 5x + 2 ≠ 0\"."
  },
  {
    "id": "M10_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mệnh đề toán học và lượng từ ∀, ∃",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Có bao nhiêu giá trị nguyên của m ∈ [-5; 5] để mệnh đề \"∀x ∈ ℝ, x² - 2mx + m + 2 > 0\" là mệnh đề ĐÚNG?",
    "options": [
      "2",
      "4",
      "5",
      "3"
    ],
    "correctIndex": 0,
    "hint": "Tam thức bậc hai có a = 1 > 0 luôn dương với mọi x ∈ ℝ khi và chỉ khi Δ' < 0.",
    "explanation": "Bước 1: Để x² - 2mx + m + 2 > 0 với mọi x ∈ ℝ (vì a = 1 > 0), cần Δ' < 0.\nBước 2: Tính Δ' = (-m)² - (m + 2) = m² - m - 2 = (m - 2)(m + 1) < 0 ⇔ -1 < m < 2.\nBước 3: Các giá trị nguyên của m là m ∈ {0; 1}, tức là có 2 giá trị."
  },
  {
    "id": "M10_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Mệnh đề toán học và lượng từ ∀, ∃",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Xét mệnh đề \"Với mọi số nguyên dương n, nếu n² chia hết cho 3 thì n chia hết cho 3\". Khẳng định nào về phương pháp chứng minh phản chứng là đúng?",
    "options": [
      "Thử kiểm tra với n = 3, n = 6, n = 9 thấy đúng nên kết luận đúng.",
      "Giả sử tồn tại n ∈ ℕ* sao cho n² ⋮ 3 và n không chia hết cho 3, từ đó suy ra mâu thuẫn.",
      "Giả sử tồn tại n ∈ ℕ* sao cho n² không chia hết cho 3 và n ⋮ 3.",
      "Giả sử với mọi n ∈ ℕ*, n² ⋮ 3 và n ⋮ 3."
    ],
    "correctIndex": 1,
    "hint": "Phủ định của kết luận P ⇒ Q là \"P đúng và Q sai\".",
    "explanation": "Bước 1: Mệnh đề có dạng ∀n ∈ ℕ*, P(n) ⇒ Q(n) với P(n): n² ⋮ 3, Q(n): n ⋮ 3.\nBước 2: Phủ định của mệnh đề là ∃n ∈ ℕ* sao cho P(n) đúng và Q(n) sai (n không chia hết cho 3).\nBước 3: Khi n = 3k ± 1 thì n² = 9k² ± 6k + 1 không chia hết cho 3, mâu thuẫn với giả thiết n² ⋮ 3."
  },
  {
    "id": "M10_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp, tập con và hai tập hợp bằng nhau",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho tập hợp A = {x ∈ ℕ | (x - 1)(x² - 4)(x + 3) = 0}. Viết A dưới dạng liệt kê phần tử:",
    "options": [
      "A = {1; 2}",
      "A = {-3; -2; 1; 2}",
      "A = {0; 1; 2}",
      "A = {-2; 1; 2}"
    ],
    "correctIndex": 0,
    "hint": "Giải phương trình tích rồi chỉ giữ lại các nghiệm là số tự nhiên ℕ.",
    "explanation": "Bước 1: Giải (x - 1)(x² - 4)(x + 3) = 0 được các nghiệm x = 1, x = 2, x = -2, x = -3.\nBước 2: Lọc điều kiện x ∈ ℕ (số tự nhiên không âm): loại x = -2 và x = -3.\nBước 3: Vậy A = {1; 2}."
  },
  {
    "id": "M10_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp, tập con và hai tập hợp bằng nhau",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho tập hợp X = {a; b; c}. Số tập con của tập hợp X là:",
    "options": [
      "7",
      "8",
      "9",
      "6"
    ],
    "correctIndex": 1,
    "hint": "Tập hợp có n phần tử thì có 2ⁿ tập con.",
    "explanation": "Bước 1: Đếm số phần tử của X là n = 3.\nBước 2: Áp dụng công thức số tập con của tập hợp n phần tử là 2ⁿ.\nBước 3: Vậy X có 2³ = 8 tập con (kể cả tập rỗng ∅ và chính tập X)."
  },
  {
    "id": "M10_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp, tập con và hai tập hợp bằng nhau",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kí hiệu nào sau đây viết ĐÚNG cho mối quan hệ giữa phần tử 2 và tập hợp A = {1; 2; 3}?",
    "options": [
      "2 ⊂ A",
      "{2} ∈ A",
      "2 ∈ A",
      "∅ ∈ A"
    ],
    "correctIndex": 2,
    "hint": "∈ dùng giữa phần tử và tập hợp; ⊂ dùng giữa hai tập hợp.",
    "explanation": "Bước 1: 2 là một phần tử của tập A nên phải dùng kí hiệu thuộc (∈).\nBước 2: Kí hiệu {2} là một tập con nên đúng phải là {2} ⊂ A, không phải {2} ∈ A.\nBước 3: Do đó chỉ có cách viết 2 ∈ A là đúng."
  },
  {
    "id": "M10_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp, tập con và hai tập hợp bằng nhau",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tập hợp nào sau đây là tập rỗng ∅?",
    "options": [
      "P = {x ∈ ℚ | 2x - 1 = 0}",
      "Q = {0}",
      "N = {x ∈ ℤ | |x| < 1}",
      "M = {x ∈ ℝ | x² + x + 1 = 0}"
    ],
    "correctIndex": 3,
    "hint": "Xét biệt thức Δ của phương trình x² + x + 1 = 0.",
    "explanation": "Bước 1: Tập Q = {0} có 1 phần tử; N = {0} có 1 phần tử; P = {1/2} có 1 phần tử.\nBước 2: Với tập M, phương trình x² + x + 1 = 0 có Δ = 1² - 4·1·1 = -3 < 0 nên vô nghiệm trên ℝ.\nBước 3: Vậy M = ∅."
  },
  {
    "id": "M10_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp, tập con và hai tập hợp bằng nhau",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tập hợp B = {x ∈ ℤ | -2 ≤ x ≤ 3}. Số tập con có đúng 2 phần tử của B là:",
    "options": [
      "6",
      "15",
      "30",
      "12"
    ],
    "correctIndex": 1,
    "hint": "Liệt kê B trước rồi tính số cách chọn 2 phần tử từ tập đó.",
    "explanation": "Bước 1: Liệt kê các phần tử nguyên của B: B = {-2; -1; 0; 1; 2; 3}, có 6 phần tử.\nBước 2: Số tập con có 2 phần tử bằng số cách chọn 2 phần tử không phân biệt thứ tự từ 6 phần tử.\nBước 3: Tính 6·5/2 = 15 tập con có 2 phần tử."
  },
  {
    "id": "M10_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp, tập con và hai tập hợp bằng nhau",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho A = {1; 2; 3; 4} và B = {x ∈ ℕ* | x ≤ 4}. Khẳng định nào sau đây đúng?",
    "options": [
      "A ⊂ B và A ≠ B",
      "A và B không có phần tử chung",
      "B ⊂ A và A ≠ B",
      "A = B"
    ],
    "correctIndex": 3,
    "hint": "ℕ* là tập các số tự nhiên khác 0.",
    "explanation": "Bước 1: Liệt kê tập B gồm các số nguyên dương ≤ 4: B = {1; 2; 3; 4}.\nBước 2: Ta thấy mọi phần tử của A đều thuộc B (A ⊂ B) và mọi phần tử của B đều thuộc A (B ⊂ A).\nBước 3: Vậy hai tập hợp bằng nhau: A = B."
  },
  {
    "id": "M10_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp, tập con và hai tập hợp bằng nhau",
    "category": "application",
    "difficulty": "medium",
    "question": "Tập hợp C = {0; 3; 6; 9; 12; 15} được viết dưới dạng chỉ ra tính chất đặc trưng là:",
    "options": [
      "C = {3k | k ∈ ℕ, k ≤ 5}",
      "C = {3k | k ∈ ℤ, k ≤ 5}",
      "C = {3k | k ∈ ℕ*, k ≤ 5}",
      "C = {3k + 1 | k ∈ ℕ, k ≤ 5}"
    ],
    "correctIndex": 0,
    "hint": "Thử lần lượt các giá trị k nhỏ nhất và lớn nhất.",
    "explanation": "Bước 1: Mỗi phần tử của C đều là bội của 3: 0 = 3·0, 3 = 3·1, ..., 15 = 3·5.\nBước 2: Do có chứa số 0 nên k phải bắt đầu từ 0 (k ∈ ℕ) và kết thúc ở 5 (k ≤ 5).\nBước 3: Vậy C = {3k | k ∈ ℕ, k ≤ 5}."
  },
  {
    "id": "M10_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp, tập con và hai tập hợp bằng nhau",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tập hợp D = {1; 2; 3; 4; 5}. Có bao nhiêu tập con X của D thỏa mãn {1; 2} ⊂ X ⊂ D?",
    "options": [
      "32",
      "4",
      "8",
      "6"
    ],
    "correctIndex": 2,
    "hint": "X luôn chứa 1 và 2; mỗi phần tử còn lại trong {3; 4; 5} có thể chọn hoặc không chọn.",
    "explanation": "Bước 1: Vì {1; 2} ⊂ X nên X có dạng {1; 2} ∪ Y, trong đó Y là một tập con tùy ý của {3; 4; 5}.\nBước 2: Tập {3; 4; 5} có 3 phần tử nên số tập con Y là 2³ = 8.\nBước 3: Do đó có đúng 8 tập con X thỏa mãn điều kiện."
  },
  {
    "id": "M10_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp, tập con và hai tập hợp bằng nhau",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hai tập hợp A = {x ∈ ℝ | x² - 5x + 6 = 0} và B = {x ∈ ℝ | x² - (m + 2)x + 2m = 0}. Có bao nhiêu giá trị của m để A = B?",
    "options": [
      "2",
      "0",
      "3",
      "1"
    ],
    "correctIndex": 3,
    "hint": "Phân tích phương trình của B thành nhân tử (x - 2)(x - m) = 0.",
    "explanation": "Bước 1: Giải x² - 5x + 6 = 0 ⇔ (x - 2)(x - 3) = 0 ⇒ A = {2; 3}.\nBước 2: Giải x² - (m + 2)x + 2m = 0 ⇔ (x - 2)(x - m) = 0 ⇒ B có nghiệm x = 2 và x = m.\nBước 3: Để A = B thì {2; m} = {2; 3} ⇒ m = 3 duy nhất (có 1 giá trị)."
  },
  {
    "id": "M10_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp, tập con và hai tập hợp bằng nhau",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho tập hợp S có n phần tử (n ≥ 1). Tổng số tập con thực sự (khác S và khác ∅) của S là 62. Giá trị của n bằng:",
    "options": [
      "7",
      "5",
      "8",
      "6"
    ],
    "correctIndex": 3,
    "hint": "Trừ đi 2 tập con là ∅ và chính S từ tổng số 2ⁿ tập con.",
    "explanation": "Bước 1: Số tập con khác ∅ và khác S của tập n phần tử là 2ⁿ - 2.\nBước 2: Theo đề bài: 2ⁿ - 2 = 62 ⇔ 2ⁿ = 64.\nBước 3: Vì 64 = 2⁶ nên n = 6."
  },
  {
    "id": "M10_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các phép toán tập hợp và biểu đồ Ven",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho A = {1; 2; 3; 5} và B = {2; 4; 5; 6}. Tập hợp A ∩ B là:",
    "options": [
      "{1; 3}",
      "{2; 5}",
      "{4; 6}",
      "{1; 2; 3; 4; 5; 6}"
    ],
    "correctIndex": 1,
    "hint": "Giao A ∩ B gồm các phần tử vừa thuộc A vừa thuộc B.",
    "explanation": "Bước 1: Đối chiếu từng phần tử của A = {1; 2; 3; 5} với B = {2; 4; 5; 6}.\nBước 2: Các phần tử xuất hiện ở cả hai tập là 2 và 5.\nBước 3: Vậy A ∩ B = {2; 5}."
  },
  {
    "id": "M10_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các phép toán tập hợp và biểu đồ Ven",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho A = {1; 3; 5; 7} và B = {3; 4; 5; 8}. Tập hợp A ∪ B có bao nhiêu phần tử?",
    "options": [
      "5",
      "8",
      "6",
      "4"
    ],
    "correctIndex": 2,
    "hint": "Liệt kê hợp A ∪ B không lặp lại phần tử chung.",
    "explanation": "Bước 1: Hợp của A và B gồm mọi phần tử thuộc A hoặc B.\nBước 2: A ∪ B = {1; 3; 4; 5; 7; 8}.\nBước 3: Đếm được 6 phần tử (hoặc dùng n(A ∪ B) = 4 + 4 - 2 = 6)."
  },
  {
    "id": "M10_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các phép toán tập hợp và biểu đồ Ven",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho A = {0; 1; 2; 3; 4} và B = {2; 3; 4; 5; 6}. Hiệu A \\ B là:",
    "options": [
      "{0; 1}",
      "{0; 1; 5; 6}",
      "{2; 3; 4}",
      "{5; 6}"
    ],
    "correctIndex": 0,
    "hint": "A \\ B gồm các phần tử thuộc A nhưng không thuộc B.",
    "explanation": "Bước 1: Lấy các phần tử thuộc A: 0, 1, 2, 3, 4.\nBước 2: Loại bỏ các phần tử cũng thuộc B là 2, 3, 4.\nBước 3: Còn lại A \\ B = {0; 1}."
  },
  {
    "id": "M10_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các phép toán tập hợp và biểu đồ Ven",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho E = {1; 2; 3; 4; 5; 6; 7} và A = {2; 4; 6}. Phần bù C_E A của A trong E là:",
    "options": [
      "{1; 3; 5}",
      "{1; 2; 3; 4; 5; 6; 7}",
      "{1; 3; 5; 7}",
      "{2; 4; 6}"
    ],
    "correctIndex": 2,
    "hint": "C_E A = E \\ A khi A ⊂ E.",
    "explanation": "Bước 1: Kiểm tra A ⊂ E: đúng vì 2, 4, 6 ∈ E.\nBước 2: Tính C_E A = E \\ A bằng cách bỏ 2, 4, 6 khỏi E.\nBước 3: Thu được C_E A = {1; 3; 5; 7}."
  },
  {
    "id": "M10_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các phép toán tập hợp và biểu đồ Ven",
    "category": "application",
    "difficulty": "medium",
    "question": "Lớp 10A có 40 học sinh, trong đó có 22 em thích bóng đá, 18 em thích bóng chuyền và 8 em thích cả hai môn. Số học sinh không thích môn nào trong hai môn trên là:",
    "options": [
      "12",
      "10",
      "8",
      "6"
    ],
    "correctIndex": 2,
    "hint": "Tính số học sinh thích ít nhất một môn bằng n(A ∪ B) = n(A) + n(B) - n(A ∩ B).",
    "explanation": "Bước 1: Gọi A là tập học sinh thích bóng đá (22), B là thích bóng chuyền (18), A ∩ B là thích cả hai (8).\nBước 2: Số học sinh thích ít nhất một môn là: n(A ∪ B) = 22 + 18 - 8 = 32.\nBước 3: Số học sinh không thích môn nào là: 40 - 32 = 8 em."
  },
  {
    "id": "M10_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các phép toán tập hợp và biểu đồ Ven",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tập hợp A và B bất kì. Đẳng thức nào sau đây luôn ĐÚNG (luật De Morgan)?",
    "options": [
      "A \\ (B ∩ C) = (A \\ B) ∩ (A \\ C)",
      "A ∩ (B ∪ C) = (A ∪ B) ∩ (A ∪ C)",
      "C_U(A ∪ B) = (C_U A) ∩ (C_U B)",
      "C_U(A ∪ B) = (C_U A) ∪ (C_U B)"
    ],
    "correctIndex": 2,
    "hint": "Phần bù của hợp bằng giao các phần bù.",
    "explanation": "Bước 1: Xét phần tử x ∈ C_U(A ∪ B) ⇔ x ∉ (A ∪ B).\nBước 2: x không thuộc hợp nghĩa là x ∉ A và đồng thời x ∉ B.\nBước 3: Suy ra x ∈ (C_U A) ∩ (C_U B), tức C_U(A ∪ B) = (C_U A) ∩ (C_U B)."
  },
  {
    "id": "M10_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các phép toán tập hợp và biểu đồ Ven",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong một kì thi, có 35 thí sinh đạt điểm giỏi Toán, 28 thí sinh đạt điểm giỏi Văn và tổng số thí sinh giỏi ít nhất một trong hai môn là 50. Số thí sinh giỏi cả hai môn Toán và Văn là:",
    "options": [
      "12",
      "15",
      "13",
      "7"
    ],
    "correctIndex": 2,
    "hint": "Dùng n(A ∩ B) = n(A) + n(B) - n(A ∪ B).",
    "explanation": "Bước 1: Áp dụng công thức cộng: n(T ∪ V) = n(T) + n(V) - n(T ∩ V).\nBước 2: Thay số: 50 = 35 + 28 - n(T ∩ V) = 63 - n(T ∩ V).\nBước 3: Suy ra n(T ∩ V) = 63 - 50 = 13 thí sinh."
  },
  {
    "id": "M10_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các phép toán tập hợp và biểu đồ Ven",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho A = {1; 2; 3; 4; 5}, B = {2; 4; 6}, C = {3; 4; 5; 6}. Tập hợp (A \\ B) ∩ C là:",
    "options": [
      "{3; 4; 5}",
      "{1; 3; 5}",
      "{4; 6}",
      "{3; 5}"
    ],
    "correctIndex": 3,
    "hint": "Tính hiệu A \\ B trước, sau đó lấy giao với C.",
    "explanation": "Bước 1: Tính A \\ B = {1; 2; 3; 4; 5} \\ {2; 4; 6} = {1; 3; 5}.\nBước 2: Lấy giao giữa {1; 3; 5} và C = {3; 4; 5; 6}.\nBước 3: Các phần tử chung là 3 và 5, vậy (A \\ B) ∩ C = {3; 5}."
  },
  {
    "id": "M10_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các phép toán tập hợp và biểu đồ Ven",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khảo sát 100 người: 45 người biết tiếng Anh, 38 người biết tiếng Pháp, 30 người biết tiếng Nhật; 15 người biết Anh và Pháp, 12 người biết Anh và Nhật, 10 người biết Pháp và Nhật; 5 người biết cả ba thứ tiếng. Hỏi có bao nhiêu người không biết thứ tiếng nào trong ba thứ tiếng đó?",
    "options": [
      "17",
      "21",
      "19",
      "24"
    ],
    "correctIndex": 2,
    "hint": "Dùng công thức bao hàm – loại trừ cho 3 tập hợp.",
    "explanation": "Bước 1: Số người biết ít nhất một thứ tiếng là: n(A ∪ P ∪ N) = 45 + 38 + 30 - (15 + 12 + 10) + 5.\nBước 2: Tính toán: 113 - 37 + 5 = 81 người.\nBước 3: Số người không biết thứ tiếng nào là: 100 - 81 = 19 người."
  },
  {
    "id": "M10_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các phép toán tập hợp và biểu đồ Ven",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hai tập hợp hữu hạn A, B thỏa mãn n(A \\ B) = 7, n(B \\ A) = 5 và n(A ∪ B) = 16. Giá trị của n(A) + n(B) bằng:",
    "options": [
      "22",
      "20",
      "16",
      "18"
    ],
    "correctIndex": 1,
    "hint": "Tìm n(A ∩ B) từ hiệu của hợp với hai phần riêng biệt.",
    "explanation": "Bước 1: Ta có A ∪ B là hợp rời của ba tập: A \\ B, B \\ A và A ∩ B.\nBước 2: Suy ra n(A ∩ B) = 16 - 7 - 5 = 4.\nBước 3: Khi đó n(A) = 7 + 4 = 11 và n(B) = 5 + 4 = 9 ⇒ n(A) + n(B) = 20."
  },
  {
    "id": "M10_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Các tập con của ℝ (khoảng, đoạn, nửa khoảng)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tập hợp A = {x ∈ ℝ | -3 < x ≤ 5} được viết dưới dạng kí hiệu nào?",
    "options": [
      "[-3; 5]",
      "(-3; 5]",
      "[-3; 5)",
      "(-3; 5)"
    ],
    "correctIndex": 1,
    "hint": "Dấu < dùng ngoặc tròn (, dấu ≤ dùng ngoặc vuông ].",
    "explanation": "Bước 1: Đầu mút -3 không lấy (dấu <) nên dùng ngoặc tròn \"(\".\nBước 2: Đầu mút 5 được lấy (dấu ≤) nên dùng ngoặc vuông \"]\".\nBước 3: Vậy A = (-3; 5]."
  },
  {
    "id": "M10_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Các tập con của ℝ (khoảng, đoạn, nửa khoảng)",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho hai tập hợp A = [-2; 4] và B = (1; 6]. Tập hợp A ∩ B là:",
    "options": [
      "[1; 4]",
      "(1; 4)",
      "[-2; 6]",
      "(1; 4]"
    ],
    "correctIndex": 3,
    "hint": "Lấy phần chung giữa hai đoạn/nửa khoảng trên trục số.",
    "explanation": "Bước 1: Trên trục số, A gồm các số từ -2 đến 4 (lấy cả hai đầu); B gồm các số lớn hơn 1 và ≤ 6.\nBước 2: Đầu trái của giao là max(-2; 1) = 1 (không lấy vì 1 ∉ B); đầu phải là min(4; 6) = 4 (lấy cả hai).\nBước 3: Vậy A ∩ B = (1; 4]."
  },
  {
    "id": "M10_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Các tập con của ℝ (khoảng, đoạn, nửa khoảng)",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho A = (-∞; 3] và B = (1; +∞). Tập hợp A ∪ B là:",
    "options": [
      "(-∞; 1]",
      "(1; 3]",
      "ℝ",
      "(3; +∞)"
    ],
    "correctIndex": 2,
    "hint": "Hai nửa đường thẳng này chồng lấn lên nhau trên (1; 3].",
    "explanation": "Bước 1: Mọi x ≤ 3 đều thuộc A, mọi x > 1 đều thuộc B.\nBước 2: Vì 1 < 3 nên hai tập phủ kín toàn bộ trục số thực không để trống khoảng nào.\nBước 3: Vậy A ∪ B = (-∞; +∞) = ℝ."
  },
  {
    "id": "M10_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Các tập con của ℝ (khoảng, đoạn, nửa khoảng)",
    "category": "application",
    "difficulty": "easy",
    "question": "Phần bù của tập hợp (-2; +∞) trong ℝ là:",
    "options": [
      "(-∞; -2]",
      "{-2}",
      "(-∞; -2)",
      "[-2; +∞)"
    ],
    "correctIndex": 0,
    "hint": "Phủ định của x > -2 là x ≤ -2.",
    "explanation": "Bước 1: Xác định C_ℝ(-2; +∞) = ℝ \\ (-2; +∞).\nBước 2: Gồm các số thực x không thỏa mãn x > -2, tức là x ≤ -2.\nBước 3: Viết lại dưới dạng nửa khoảng là (-∞; -2]."
  },
  {
    "id": "M10_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Các tập con của ℝ (khoảng, đoạn, nửa khoảng)",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho A = [-4; 5) và B = [2; 8]. Hiệu A \\ B là:",
    "options": [
      "[5; 8]",
      "(5; 8]",
      "[-4; 2)",
      "[-4; 2]"
    ],
    "correctIndex": 2,
    "hint": "Bỏ phần chung [2; 5) ra khỏi A; chú ý số 2 thuộc B nên bị bỏ đi.",
    "explanation": "Bước 1: Biểu diễn A = [-4; 5) và B = [2; 8] trên trục số.\nBước 2: Phần tử x ∈ A \\ B phải thỏa mãn -4 ≤ x < 5 và không thuộc [2; 8], tức x < 2.\nBước 3: Vậy A \\ B = [-4; 2)."
  },
  {
    "id": "M10_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Các tập con của ℝ (khoảng, đoạn, nửa khoảng)",
    "category": "application",
    "difficulty": "medium",
    "question": "Có bao nhiêu số nguyên thuộc tập hợp giao của A = (-5/2; 4] và B = [-1; 7/2)?",
    "options": [
      "3",
      "4",
      "6",
      "5"
    ],
    "correctIndex": 3,
    "hint": "Tìm A ∩ B trước rồi liệt kê các số nguyên trong đó.",
    "explanation": "Bước 1: Xác định A ∩ B = [-1; 7/2) = [-1; 3,5).\nBước 2: Liệt kê các số nguyên thỏa mãn -1 ≤ x < 3,5: {-1; 0; 1; 2; 3}.\nBước 3: Đếm được 5 số nguyên."
  },
  {
    "id": "M10_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Các tập con của ℝ (khoảng, đoạn, nửa khoảng)",
    "category": "application",
    "difficulty": "medium",
    "question": "Tập hợp {x ∈ ℝ | |x - 2| ≤ 3} viết dưới dạng đoạn là:",
    "options": [
      "[-1; 5]",
      "(-1; 5)",
      "[-5; 1]",
      "[-3; 3]"
    ],
    "correctIndex": 0,
    "hint": "|x - a| ≤ r ⇔ -r ≤ x - a ≤ r.",
    "explanation": "Bước 1: Giải bất phương trình |x - 2| ≤ 3 ⇔ -3 ≤ x - 2 ≤ 3.\nBước 2: Cộng 2 vào cả ba vế: -1 ≤ x ≤ 5.\nBước 3: Vậy tập hợp cần tìm là đoạn [-1; 5]."
  },
  {
    "id": "M10_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Các tập con của ℝ (khoảng, đoạn, nửa khoảng)",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho C_ℝ A = (-∞; 1) ∪ [4; +∞). Tập hợp A là:",
    "options": [
      "[1; 4)",
      "(1; 4)",
      "(1; 4]",
      "[1; 4]"
    ],
    "correctIndex": 0,
    "hint": "A = ℝ \\ (C_ℝ A), chú ý đổi ngoặc tròn ↔ ngoặc vuông ở các đầu mút.",
    "explanation": "Bước 1: Vì x ∈ A khi và chỉ khi x ∉ C_ℝ A.\nBước 2: Phủ định của (x < 1 hoặc x ≥ 4) là (1 ≤ x < 4).\nBước 3: Vậy A = [1; 4)."
  },
  {
    "id": "M10_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Các tập con của ℝ (khoảng, đoạn, nửa khoảng)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho A = [m; m + 2] và B = [-1; 3]. Tìm tất cả giá trị của tham số m để A ∩ B ≠ ∅.",
    "options": [
      "-1 ≤ m ≤ 1",
      "-3 ≤ m ≤ 3",
      "-1 ≤ m ≤ 3",
      "-3 < m < 3"
    ],
    "correctIndex": 1,
    "hint": "Dễ hơn nếu tìm điều kiện để A ∩ B = ∅ rồi lấy phần bù.",
    "explanation": "Bước 1: Hai đoạn A và B rời nhau (A ∩ B = ∅) khi m + 2 < -1 hoặc m > 3.\nBước 2: Giải ra m < -3 hoặc m > 3.\nBước 3: Lấy phủ định để A ∩ B ≠ ∅: -3 ≤ m ≤ 3."
  },
  {
    "id": "M10_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Các tập con của ℝ (khoảng, đoạn, nửa khoảng)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho A = (m - 1; 4] và B = (-2; 2m + 2) với m > -2. Tìm tất cả giá trị m để A ⊂ B.",
    "options": [
      "-1 ≤ m ≤ 1",
      "1 < m < 5",
      "m > 1",
      "1 ≤ m ≤ 5"
    ],
    "correctIndex": 1,
    "hint": "Để A ⊂ B (và A ≠ ∅) cần có -2 ≤ m - 1 < 4 và 4 < 2m + 2.",
    "explanation": "Bước 1: Điều kiện để A = (m - 1; 4] khác rỗng là m - 1 < 4 ⇔ m < 5.\nBước 2: Để A ⊂ B = (-2; 2m + 2) cần: -2 ≤ m - 1 và 4 < 2m + 2 (vì 4 ∈ A nên bắt buộc 4 ∈ B).\nBước 3: Giải hệ được m ≥ -1 và m > 1 ⇒ 1 < m < 5."
  },
  {
    "id": "M10_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bất phương trình bậc nhất hai ẩn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?",
    "options": [
      "x + y + z < 3",
      "xy - 2x > 1",
      "2x - 3y + 5 ≥ 0",
      "x² + y ≤ 4"
    ],
    "correctIndex": 2,
    "hint": "Dạng chuẩn: ax + by ≤ c (hoặc <, ≥, >) với a, b không đồng thời bằng 0.",
    "explanation": "Bước 1: x² + y ≤ 4 có bậc 2; xy - 2x > 1 có hạng tử tích xy (bậc 2).\nBước 2: x + y + z < 3 có 3 ẩn nên không phải hai ẩn.\nBước 3: 2x - 3y + 5 ≥ 0 ⇔ 2x - 3y ≥ -5 có đúng dạng bất phương trình bậc nhất hai ẩn."
  },
  {
    "id": "M10_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bất phương trình bậc nhất hai ẩn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cặp số (x; y) nào sau đây là một nghiệm của bất phương trình 2x + y - 3 < 0?",
    "options": [
      "(2; 0)",
      "(1; 0)",
      "(3; -1)",
      "(1; 2)"
    ],
    "correctIndex": 1,
    "hint": "Thay tọa độ từng điểm vào vế trái rồi so sánh với 0.",
    "explanation": "Bước 1: Thay (2; 0): 4 + 0 - 3 = 1 > 0 (loại); thay (1; 2): 2 + 2 - 3 = 1 > 0 (loại).\nBước 2: Thay (3; -1): 6 - 1 - 3 = 2 > 0 (loại).\nBước 3: Thay (1; 0): 2(1) + 0 - 3 = -1 < 0 (thỏa mãn). Vậy (1; 0) là nghiệm."
  },
  {
    "id": "M10_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bất phương trình bậc nhất hai ẩn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Miền nghiệm của bất phương trình x - y + 2 > 0 trên mặt phẳng tọa độ Oxy là:",
    "options": [
      "Nửa mặt phẳng bờ d: x - y + 2 = 0 không chứa gốc O(0; 0), không kể bờ d.",
      "Nửa mặt phẳng bờ d: x - y + 2 = 0 chứa gốc O(0; 0), kể cả bờ d.",
      "Nửa mặt phẳng bờ d: x - y + 2 = 0 chứa gốc O(0; 0), không kể bờ d.",
      "Nửa mặt phẳng bờ d: x - y + 2 = 0 không chứa gốc O(0; 0), kể cả bờ d."
    ],
    "correctIndex": 2,
    "hint": "Dấu > không lấy bờ; thử gốc tọa độ O(0; 0) vào bất phương trình.",
    "explanation": "Bước 1: Vì bất phương trình có dấu ngặt \">\" nên miền nghiệm không kể đường thẳng bờ d: x - y + 2 = 0.\nBước 2: Thay O(0; 0) vào vế trái: 0 - 0 + 2 = 2 > 0 (mệnh đề đúng).\nBước 3: Vậy miền nghiệm là nửa mặt phẳng bờ d chứa O(0; 0), không kể bờ d."
  },
  {
    "id": "M10_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bất phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "easy",
    "question": "Miền nghiệm của bất phương trình 3x - 2y ≤ -6 có chứa điểm nào sau đây?",
    "options": [
      "(0; 0)",
      "(-2; 1)",
      "(1; 1)",
      "(2; 5)"
    ],
    "correctIndex": 1,
    "hint": "Thay trực tiếp tọa độ từng điểm vào 3x - 2y ≤ -6.",
    "explanation": "Bước 1: Kiểm tra (0; 0): 0 ≤ -6 (sai); kiểm tra (1; 1): 1 ≤ -6 (sai).\nBước 2: Kiểm tra (2; 5): 6 - 10 = -4 ≤ -6 (sai).\nBước 3: Kiểm tra (-2; 1): 3(-2) - 2(1) = -8 ≤ -6 (đúng). Vậy (-2; 1) thuộc miền nghiệm."
  },
  {
    "id": "M10_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bất phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm O(0; 0) KHÔNG thuộc miền nghiệm của bất phương trình nào sau đây?",
    "options": [
      "3x + y - 2 < 0",
      "x + y ≤ 0",
      "-x + 4y + 5 ≥ 0",
      "2x - 3y > 1"
    ],
    "correctIndex": 3,
    "hint": "Thay x = 0, y = 0 vào từng bất phương trình để tìm bất phương trình sai.",
    "explanation": "Bước 1: Với x + y ≤ 0 được 0 ≤ 0 (đúng); với 3x + y - 2 < 0 được -2 < 0 (đúng).\nBước 2: Với -x + 4y + 5 ≥ 0 được 5 ≥ 0 (đúng).\nBước 3: Với 2x - 3y > 1 được 0 > 1 (sai). Vậy O(0; 0) không thuộc miền nghiệm của 2x - 3y > 1."
  },
  {
    "id": "M10_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bất phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Đường thẳng d đi qua hai điểm A(3; 0) và B(0; 2). Nửa mặt phẳng bờ d chứa gốc tọa độ O(0; 0) (kể cả bờ) là miền nghiệm của bất phương trình nào?",
    "options": [
      "3x + 2y ≤ 6",
      "2x + 3y ≤ 6",
      "2x + 3y ≥ 6",
      "2x + 3y < 6"
    ],
    "correctIndex": 1,
    "hint": "Dùng phương trình đoạn chắn x/3 + y/2 = 1.",
    "explanation": "Bước 1: Viết phương trình đường thẳng d theo đoạn chắn: x/3 + y/2 = 1 ⇔ 2x + 3y = 6.\nBước 2: Thay O(0; 0) vào vế trái: 2(0) + 3(0) = 0 < 6.\nBước 3: Vì lấy cả bờ d và chứa gốc O nên bất phương trình là 2x + 3y ≤ 6."
  },
  {
    "id": "M10_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bất phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Một bạn học sinh có 100 nghìn đồng để mua bút giá 5 nghìn đồng/chiếc (x chiếc) và vở giá 12 nghìn đồng/quyển (y quyển). Bất phương trình mô tả ràng buộc số tiền (với x, y ∈ ℕ) là:",
    "options": [
      "12x + 5y ≤ 100",
      "5x + 12y ≤ 100",
      "5x + 12y ≥ 100",
      "5x + 12y < 100"
    ],
    "correctIndex": 1,
    "hint": "Tổng số tiền mua không vượt quá 100 nghìn đồng.",
    "explanation": "Bước 1: Tiền mua x chiếc bút là 5x (nghìn đồng); tiền mua y quyển vở là 12y (nghìn đồng).\nBước 2: Tổng số tiền phải trả là 5x + 12y (nghìn đồng).\nBước 3: Vì có tối đa 100 nghìn đồng nên ta có bất phương trình 5x + 12y ≤ 100."
  },
  {
    "id": "M10_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bất phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Có bao nhiêu cặp số nguyên dương (x; y) thỏa mãn bất phương trình x + 2y ≤ 6?",
    "options": [
      "6",
      "4",
      "5",
      "7"
    ],
    "correctIndex": 0,
    "hint": "Xét lần lượt từng giá trị y = 1, 2, 3 rồi đếm số x nguyên dương.",
    "explanation": "Bước 1: Vì x ≥ 1 nên 2y ≤ 5 ⇒ y ∈ {1; 2}.\nBước 2: Với y = 1: x ≤ 4 ⇒ x ∈ {1; 2; 3; 4} (4 cặp). Với y = 2: x ≤ 2 ⇒ x ∈ {1; 2} (2 cặp).\nBước 3: Tổng cộng có 4 + 2 = 6 cặp số nguyên dương (x; y)."
  },
  {
    "id": "M10_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bất phương trình bậc nhất hai ẩn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm tất cả các giá trị thực của m để điểm M(1; -2) thuộc miền nghiệm của bất phương trình (m - 1)x + 2my - 3 ≥ 0.",
    "options": [
      "m ≤ 4/3",
      "m ≤ -4/3",
      "m ≥ -4/3",
      "m < -4/3"
    ],
    "correctIndex": 1,
    "hint": "Thay x = 1, y = -2 vào bất phương trình rồi giải theo m.",
    "explanation": "Bước 1: Thay M(1; -2) vào bất phương trình: (m - 1)·1 + 2m·(-2) - 3 ≥ 0.\nBước 2: Rút gọn: m - 1 - 4m - 3 ≥ 0 ⇔ -3m - 4 ≥ 0 ⇔ -3m ≥ 4.\nBước 3: Chia hai vế cho -3 (đổi chiều bất đẳng thức): m ≤ -4/3."
  },
  {
    "id": "M10_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bất phương trình bậc nhất hai ẩn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm điều kiện của m để hai điểm A(1; 2) và B(-1; 3) nằm về hai phía khác nhau của đường thẳng d: x + y - m = 0.",
    "options": [
      "2 < m < 3",
      "2 ≤ m ≤ 3",
      "-3 < m < -2",
      "m < 2 hoặc m > 3"
    ],
    "correctIndex": 0,
    "hint": "Hai điểm nằm khác phía bờ d khi giá trị vế trái tại A và B trái dấu nhau.",
    "explanation": "Bước 1: Đặt f(x; y) = x + y - m. Tính f(A) = 1 + 2 - m = 3 - m và f(B) = -1 + 3 - m = 2 - m.\nBước 2: Để A, B nằm khác phía bờ d cần f(A)·f(B) < 0 ⇔ (3 - m)(2 - m) < 0.\nBước 3: Giải ra 2 < m < 3."
  },
  {
    "id": "M10_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ bất phương trình bậc nhất hai ẩn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điểm nào sau đây thuộc miền nghiệm của hệ bất phương trình {x ≥ 0; y ≥ 0; x + y ≤ 4}?",
    "options": [
      "(1; 2)",
      "(-1; 2)",
      "(3; 2)",
      "(2; -1)"
    ],
    "correctIndex": 0,
    "hint": "Điểm thuộc miền nghiệm phải thỏa mãn đồng thời cả ba bất phương trình.",
    "explanation": "Bước 1: Loại (-1; 2) vì x = -1 < 0; loại (2; -1) vì y = -1 < 0.\nBước 2: Loại (3; 2) vì x + y = 5 > 4.\nBước 3: Kiểm tra (1; 2): 1 ≥ 0, 2 ≥ 0 và 1 + 2 = 3 ≤ 4 (đúng). Vậy (1; 2) là nghiệm."
  },
  {
    "id": "M10_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ bất phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "easy",
    "question": "Miền nghiệm của hệ {x ≥ 0; y ≥ 0; x + y ≤ 3} là miền tam giác có diện tích bằng:",
    "options": [
      "6",
      "3",
      "4,5",
      "9"
    ],
    "correctIndex": 2,
    "hint": "Ba đỉnh tam giác là O(0; 0), A(3; 0), B(0; 3).",
    "explanation": "Bước 1: Miền nghiệm là tam giác vuông tại O có ba đỉnh O(0; 0), A(3; 0) và B(0; 3).\nBước 2: Độ dài hai cạnh góc vuông là OA = 3 và OB = 3.\nBước 3: Diện tích S = (1/2)·OA·OB = (1/2)·3·3 = 4,5."
  },
  {
    "id": "M10_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ bất phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "easy",
    "question": "Miền nghiệm của hệ {0 ≤ x ≤ 4; -1 ≤ y ≤ 2} là hình gì?",
    "options": [
      "Hình chữ nhật có diện tích 8.",
      "Hình chữ nhật có diện tích 12.",
      "Hình thang có diện tích 10.",
      "Hình vuông có diện tích 16."
    ],
    "correctIndex": 1,
    "hint": "Tính độ dài theo trục Ox và trục Oy.",
    "explanation": "Bước 1: Chiều dài dọc trục Ox là 4 - 0 = 4.\nBước 2: Chiều rộng dọc trục Oy là 2 - (-1) = 3.\nBước 3: Miền nghiệm là hình chữ nhật kích thước 4 × 3 có diện tích S = 4·3 = 12."
  },
  {
    "id": "M10_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ bất phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Hệ bất phương trình {x ≥ 0; y ≥ 0; x + 2y ≤ 6; 2x + y ≤ 6} có miền nghiệm là tứ giác OABC. Tọa độ đỉnh B (giao của hai đường thẳng x + 2y = 6 và 2x + y = 6) là:",
    "options": [
      "(2; 3)",
      "(3; 1,5)",
      "(1; 2,5)",
      "(2; 2)"
    ],
    "correctIndex": 3,
    "hint": "Giải hệ phương trình x + 2y = 6 và 2x + y = 6.",
    "explanation": "Bước 1: Cộng hai phương trình: 3x + 3y = 12 ⇒ x + y = 4.\nBước 2: Lấy (x + 2y) - (x + y) = 6 - 4 ⇒ y = 2.\nBước 3: Thay vào x + y = 4 được x = 2. Vậy B(2; 2)."
  },
  {
    "id": "M10_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ bất phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Diện tích miền nghiệm tứ giác OABC của hệ {x ≥ 0; y ≥ 0; x + 2y ≤ 6; 2x + y ≤ 6} bằng:",
    "options": [
      "6",
      "9",
      "4,5",
      "7,5"
    ],
    "correctIndex": 0,
    "hint": "Chia tứ giác OABC theo đường chéo OB thành hai tam giác OAB và OCB.",
    "explanation": "Bước 1: Các đỉnh là O(0; 0), A(3; 0), B(2; 2), C(0; 3).\nBước 2: Diện tích tam giác OAB = (1/2)·OA·y_B = (1/2)·3·2 = 3; diện tích tam giác OCB = (1/2)·OC·x_B = (1/2)·3·2 = 3.\nBước 3: Tổng diện tích tứ giác OABC là 3 + 3 = 6."
  },
  {
    "id": "M10_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ bất phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Hệ bất phương trình nào sau đây có miền nghiệm là RỖNG?",
    "options": [
      "{x ≥ 0; y ≥ 0; 2x + y ≤ 6}",
      "{x - y ≤ 1; x + y ≥ 3}",
      "{x ≥ 1; y ≥ 1; x + y ≤ 4}",
      "{x + y ≤ 2; x + y ≥ 4}"
    ],
    "correctIndex": 3,
    "hint": "Hai điều kiện đối lập nhau trên cùng một biểu thức sẽ không có nghiệm chung.",
    "explanation": "Bước 1: Xét hệ {x + y ≤ 2; x + y ≥ 4}.\nBước 2: Không tồn tại số thực nào vừa ≤ 2 vừa ≥ 4.\nBước 3: Do đó hai nửa mặt phẳng không có điểm chung, miền nghiệm là tập rỗng ∅."
  },
  {
    "id": "M10_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ bất phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm diện tích miền nghiệm của hệ {x ≥ 0; y ≥ 0; y ≤ 2; x + y ≤ 5}.",
    "options": [
      "8",
      "9",
      "6",
      "10"
    ],
    "correctIndex": 0,
    "hint": "Miền nghiệm là hình thang vuông có hai đáy song song trục Ox.",
    "explanation": "Bước 1: Xác định 4 đỉnh của hình thang vuông: O(0; 0), A(5; 0), B(3; 2) và C(0; 2).\nBước 2: Hai đáy là OA = 5 và CB = 3; chiều cao là OC = 2.\nBước 3: Diện tích S = (OA + CB)·OC / 2 = (5 + 3)·2 / 2 = 8."
  },
  {
    "id": "M10_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ bất phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Miền tam giác với 3 đỉnh O(0; 0), A(4; 0), B(0; 2) là miền nghiệm của hệ bất phương trình nào?",
    "options": [
      "{x ≥ 0; y ≥ 0; x + y ≤ 4}",
      "{x ≥ 0; y ≥ 0; x + 2y ≥ 4}",
      "{x ≥ 0; y ≥ 0; 2x + y ≤ 4}",
      "{x ≥ 0; y ≥ 0; x + 2y ≤ 4}"
    ],
    "correctIndex": 3,
    "hint": "Viết phương trình đường thẳng AB đi qua (4; 0) và (0; 2).",
    "explanation": "Bước 1: Hai cạnh OA, OB tương ứng với x ≥ 0 và y ≥ 0.\nBước 2: Phương trình đoạn chắn của AB: x/4 + y/2 = 1 ⇔ x + 2y = 4.\nBước 3: Gốc O(0; 0) thỏa mãn 0 + 0 ≤ 4 nên hệ là {x ≥ 0; y ≥ 0; x + 2y ≤ 4}."
  },
  {
    "id": "M10_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ bất phương trình bậc nhất hai ẩn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Số điểm có tọa độ nguyên (x; y) nằm trong miền nghiệm (kể cả biên) của hệ {x ≥ 0; y ≥ 0; x + y ≤ 3} là:",
    "options": [
      "12",
      "10",
      "9",
      "6"
    ],
    "correctIndex": 1,
    "hint": "Đếm theo từng giá trị x = 0, 1, 2, 3.",
    "explanation": "Bước 1: Với x = 0: y ∈ {0; 1; 2; 3} (4 điểm). Với x = 1: y ∈ {0; 1; 2} (3 điểm).\nBước 2: Với x = 2: y ∈ {0; 1} (2 điểm). Với x = 3: y ∈ {0} (1 điểm).\nBước 3: Tổng cộng có 4 + 3 + 2 + 1 = 10 điểm nguyên."
  },
  {
    "id": "M10_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ bất phương trình bậc nhất hai ẩn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hệ bất phương trình {x ≥ 0; y ≥ 0; x + y ≤ 4; y ≤ x + 2} có miền nghiệm là tứ giác. Diện tích miền nghiệm bằng:",
    "options": [
      "7",
      "6",
      "7,5",
      "8"
    ],
    "correctIndex": 0,
    "hint": "Tính diện tích tam giác lớn {x ≥ 0; y ≥ 0; x + y ≤ 4} rồi trừ đi tam giác nhỏ bị cắt phía trên đường y = x + 2.",
    "explanation": "Bước 1: Tam giác lớn O(0;0), A(4;0), B(0;4) có diện tích (1/2)·4·4 = 8.\nBước 2: Đường thẳng y = x + 2 cắt Oy tại C(0; 2) và cắt AB (x + y = 4) tại D(1; 3).\nBước 3: Tam giác nhỏ bị cắt BCD có đáy BC = 4 - 2 = 2, chiều cao x_D = 1 nên S_BCD = (1/2)·2·1 = 1. Vậy diện tích cần tìm là 8 - 1 = 7."
  },
  {
    "id": "M10_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bài toán tối ưu tuyến tính trên miền đa giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Biểu thức F(x; y) = ax + by đạt giá trị lớn nhất và nhỏ nhất trên một miền đa giác lồi (bị chặn) tại:",
    "options": [
      "Một trong các đỉnh của đa giác đó.",
      "Gốc tọa độ O(0; 0).",
      "Trung điểm của cạnh dài nhất.",
      "Tâm của đa giác đó."
    ],
    "correctIndex": 0,
    "hint": "Định lí cơ bản của quy hoạch tuyến tính hai biến.",
    "explanation": "Bước 1: Với miền nghiệm là đa giác lồi bị chặn, tập các giá trị của F(x; y) = ax + by là một đoạn kín.\nBước 2: Theo định lí quy hoạch tuyến tính, giá trị lớn nhất và nhỏ nhất của F(x; y) luôn đạt được tại các đỉnh của miền đa giác.\nBước 3: Do đó để tối ưu, ta chỉ cần tính giá trị F tại tất cả các đỉnh rồi so sánh."
  },
  {
    "id": "M10_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bài toán tối ưu tuyến tính trên miền đa giác",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho miền nghiệm là tam giác ABC với A(0; 0), B(4; 0), C(0; 3). Giá trị lớn nhất của F(x; y) = 2x + 3y trên tam giác ABC là:",
    "options": [
      "9",
      "10",
      "12",
      "8"
    ],
    "correctIndex": 0,
    "hint": "Tính F(A), F(B), F(C) rồi chọn giá trị lớn nhất.",
    "explanation": "Bước 1: Tính F(0; 0) = 0.\nBước 2: Tính F(4; 0) = 2(4) + 3(0) = 8.\nBước 3: Tính F(0; 3) = 2(0) + 3(3) = 9. Vậy giá trị lớn nhất là 9 (tại C)."
  },
  {
    "id": "M10_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bài toán tối ưu tuyến tính trên miền đa giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Với điều kiện {x ≥ 0; y ≥ 0; x + y ≤ 5}, giá trị lớn nhất của biểu thức F(x; y) = 3x + 2y là:",
    "options": [
      "15",
      "10",
      "12",
      "13"
    ],
    "correctIndex": 0,
    "hint": "Xác định ba đỉnh của miền nghiệm tam giác.",
    "explanation": "Bước 1: Miền nghiệm là tam giác với 3 đỉnh O(0; 0), A(5; 0), B(0; 5).\nBước 2: Tính F(0; 0) = 0, F(5; 0) = 15, F(0; 5) = 10.\nBước 3: Giá trị lớn nhất của F là 15 tại (5; 0)."
  },
  {
    "id": "M10_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bài toán tối ưu tuyến tính trên miền đa giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Với điều kiện {x ≥ 1; y ≥ 2; x + y ≤ 6}, giá trị nhỏ nhất của biểu thức F(x; y) = 4x + 5y là:",
    "options": [
      "14",
      "26",
      "29",
      "18"
    ],
    "correctIndex": 0,
    "hint": "Ba đỉnh tam giác là (1; 2), (4; 2), (1; 5).",
    "explanation": "Bước 1: Tìm ba đỉnh: A(1; 2), B(4; 2) (khi y = 2, x = 4), C(1; 5) (khi x = 1, y = 5).\nBước 2: Tính F(1; 2) = 4 + 10 = 14; F(4; 2) = 16 + 10 = 26; F(1; 5) = 4 + 25 = 29.\nBước 3: Vậy giá trị nhỏ nhất của F là 14 tại A(1; 2)."
  },
  {
    "id": "M10_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bài toán tối ưu tuyến tính trên miền đa giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hệ {x ≥ 0; y ≥ 0; x + 2y ≤ 6; 2x + y ≤ 6}. Giá trị lớn nhất của F(x; y) = 4x + 3y là:",
    "options": [
      "16",
      "14",
      "12",
      "9"
    ],
    "correctIndex": 1,
    "hint": "Bốn đỉnh tứ giác là (0; 0), (3; 0), (2; 2), (0; 3).",
    "explanation": "Bước 1: Liệt kê các đỉnh: O(0; 0), A(3; 0), B(2; 2), C(0; 3).\nBước 2: Tính F(0; 0) = 0; F(3; 0) = 12; F(2; 2) = 4(2) + 3(2) = 14; F(0; 3) = 9.\nBước 3: Vậy max F = 14 đạt tại B(2; 2)."
  },
  {
    "id": "M10_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bài toán tối ưu tuyến tính trên miền đa giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho miền tứ giác có các đỉnh A(1; 1), B(5; 1), C(4; 4), D(1; 3). Giá trị nhỏ nhất của F(x; y) = 2x - y trên miền này là:",
    "options": [
      "1",
      "9",
      "4",
      "-1"
    ],
    "correctIndex": 3,
    "hint": "Chú ý hệ số của y âm (-1), nên cẩn thận tính đủ 4 đỉnh.",
    "explanation": "Bước 1: Tính F(1; 1) = 2 - 1 = 1; F(5; 1) = 10 - 1 = 9.\nBước 2: Tính F(4; 4) = 8 - 4 = 4; F(1; 3) = 2 - 3 = -1.\nBước 3: So sánh bốn giá trị, min F = -1 đạt tại D(1; 3)."
  },
  {
    "id": "M10_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bài toán tối ưu tuyến tính trên miền đa giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một xưởng sản xuất 2 loại sản phẩm A và B. Mỗi sản phẩm A cần 2 kg nguyên liệu và 1 giờ công, lãi 40 nghìn đồng; mỗi sản phẩm B cần 1 kg nguyên liệu và 2 giờ công, lãi 50 nghìn đồng. Xưởng có tối đa 8 kg nguyên liệu và 10 giờ công. Lợi nhuận lớn nhất xưởng thu được là:",
    "options": [
      "260 nghìn đồng",
      "240 nghìn đồng",
      "250 nghìn đồng",
      "280 nghìn đồng"
    ],
    "correctIndex": 3,
    "hint": "Lập hệ {x ≥ 0; y ≥ 0; 2x + y ≤ 8; x + 2y ≤ 10} và tối đa hóa F = 40x + 50y.",
    "explanation": "Bước 1: Gọi x, y ≥ 0 là số sản phẩm A, B. Hệ ràng buộc: 2x + y ≤ 8 và x + 2y ≤ 10; lợi nhuận F = 40x + 50y (nghìn đồng).\nBước 2: Tìm các đỉnh: O(0; 0), A(4; 0), C(0; 5) và giao B của 2x + y = 8 với x + 2y = 10 là B(2; 4).\nBước 3: Tính F(0; 0) = 0, F(4; 0) = 160, F(0; 5) = 250, F(2; 4) = 80 + 200 = 280. Vậy lợi nhuận lớn nhất là 280 nghìn đồng."
  },
  {
    "id": "M10_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bài toán tối ưu tuyến tính trên miền đa giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một hộ nông dân định trồng dứa và củ đậu trên diện tích 8 ha. Trồng 1 ha dứa cần 20 công, thu 3 triệu đồng; trồng 1 ha củ đậu cần 30 công, thu 4 triệu đồng. Tổng số công không quá 180. Thu nhập lớn nhất hộ có thể đạt là:",
    "options": [
      "24 triệu đồng",
      "25 triệu đồng",
      "26 triệu đồng",
      "32 triệu đồng"
    ],
    "correctIndex": 2,
    "hint": "Hệ ràng buộc: {x ≥ 0; y ≥ 0; x + y ≤ 8; 20x + 30y ≤ 180}.",
    "explanation": "Bước 1: Rút gọn hệ ràng buộc: x ≥ 0, y ≥ 0, x + y ≤ 8, 2x + 3y ≤ 18. Hàm mục tiêu F = 3x + 4y (triệu đồng).\nBước 2: Bốn đỉnh là O(0; 0), A(8; 0), C(0; 6) và giao B của x + y = 8 với 2x + 3y = 18: (8 - y) ⇒ 2(8-y)+3y=18 ⇒ y=2, x=6 ⇒ B(6; 2).\nBước 3: Tính F(0;0)=0, F(8;0)=24, F(0;6)=24, F(6;2)=18+8=26 triệu đồng."
  },
  {
    "id": "M10_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bài toán tối ưu tuyến tính trên miền đa giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với điều kiện {x ≥ 0; y ≥ 0; x + y ≤ 4; 2x - y ≤ 4}, tổng giá trị lớn nhất và nhỏ nhất của F(x; y) = x - 2y là:",
    "options": [
      "-4",
      "-5",
      "-8",
      "-6"
    ],
    "correctIndex": 3,
    "hint": "Các đỉnh của miền tứ giác là (0; 0), (2; 0), (8/3; 4/3), (0; 4).",
    "explanation": "Bước 1: Tìm giao của x + y = 4 và 2x - y = 4: cộng lại được 3x = 8 ⇒ x = 8/3, y = 4/3.\nBước 2: Tính F tại 4 đỉnh: F(0;0) = 0; F(2;0) = 2; F(8/3; 4/3) = 8/3 - 8/3 = 0; F(0; 4) = -8.\nBước 3: Vậy max F = 2, min F = -8 ⇒ tổng = 2 + (-8) = -6."
  },
  {
    "id": "M10_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bài toán tối ưu tuyến tính trên miền đa giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho miền nghiệm (D) của hệ {x ≥ 0; y ≥ 0; 2x + 3y ≤ 12; x + y ≤ 5}. Tìm giá trị lớn nhất của biểu thức P = 5x + 6y trên (D).",
    "options": [
      "27",
      "30",
      "24",
      "25"
    ],
    "correctIndex": 0,
    "hint": "Bốn đỉnh là (0; 0), (5; 0), (3; 2), (0; 4).",
    "explanation": "Bước 1: Tìm giao của 2x + 3y = 12 và x + y = 5: thay y = 5 - x ⇒ 2x + 15 - 3x = 12 ⇒ x = 3, y = 2.\nBước 2: Tính P tại 4 đỉnh: P(0;0) = 0; P(5;0) = 25; P(3;2) = 15 + 12 = 27; P(0;4) = 24.\nBước 3: Giá trị lớn nhất của P là 27 đạt tại (3; 2)."
  },
  {
    "id": "M10_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế chương 1 và 2",
    "category": "application",
    "difficulty": "easy",
    "question": "Một nhóm 30 học sinh tham gia câu lạc bộ ngoại ngữ: 20 em học tiếng Anh, 15 em học tiếng Trung, tất cả đều học ít nhất một trong hai thứ tiếng. Hỏi có bao nhiêu em học cả hai thứ tiếng?",
    "options": [
      "5",
      "7",
      "15",
      "10"
    ],
    "correctIndex": 0,
    "hint": "Dùng n(A ∩ T) = n(A) + n(T) - n(A ∪ T).",
    "explanation": "Bước 1: Theo đề bài, n(A) = 20, n(T) = 15 và n(A ∪ T) = 30.\nBước 2: Áp dụng công thức: n(A ∩ T) = n(A) + n(T) - n(A ∪ T).\nBước 3: Thay số: n(A ∩ T) = 20 + 15 - 30 = 5 em."
  },
  {
    "id": "M10_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế chương 1 và 2",
    "category": "application",
    "difficulty": "easy",
    "question": "Một người dùng không quá 300 nghìn đồng để mua thịt (120 nghìn/kg) và rau (20 nghìn/kg). Nếu mua x kg thịt và y kg rau (x, y ≥ 0), bất phương trình biểu diễn chi tiêu là:",
    "options": [
      "12x + 2y < 30",
      "6x + y ≥ 15",
      "x + 6y ≤ 15",
      "6x + y ≤ 15"
    ],
    "correctIndex": 3,
    "hint": "Viết 120x + 20y ≤ 300 rồi rút gọn cả hai vế cho 20.",
    "explanation": "Bước 1: Tổng số tiền mua là 120x + 20y (nghìn đồng).\nBước 2: Ràng buộc chi tiêu: 120x + 20y ≤ 300.\nBước 3: Chia hai vế cho 20 ta được dạng rút gọn 6x + y ≤ 15."
  },
  {
    "id": "M10_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế chương 1 và 2",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong một lớp có 45 học sinh, 25 bạn đạt học sinh giỏi, 18 bạn đạt giải thể thao và 7 bạn vừa là học sinh giỏi vừa đạt giải thể thao. Số bạn chỉ đạt học sinh giỏi (không đạt giải thể thao) là:",
    "options": [
      "25",
      "9",
      "18",
      "11"
    ],
    "correctIndex": 2,
    "hint": "Tính n(G \\ T) = n(G) - n(G ∩ T).",
    "explanation": "Bước 1: Tập học sinh chỉ đạt giỏi là hiệu G \\ T.\nBước 2: Áp dụng công thức: n(G \\ T) = n(G) - n(G ∩ T).\nBước 3: Thay số: n(G \\ T) = 25 - 7 = 18 bạn."
  },
  {
    "id": "M10_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế chương 1 và 2",
    "category": "application",
    "difficulty": "medium",
    "question": "Một gian hàng bán trà sữa (x ly, lãi 10 nghìn/ly) và cà phê (y ly, lãi 12 nghìn/ly). Để tổng tiền lãi ít nhất là 600 nghìn đồng mỗi ngày, cặp (x; y) nào sau đây ĐẠT mục tiêu?",
    "options": [
      "(20; 30)",
      "(25; 25)",
      "(30; 25)",
      "(10; 40)"
    ],
    "correctIndex": 2,
    "hint": "Kiểm tra bất phương trình 10x + 12y ≥ 600.",
    "explanation": "Bước 1: Kiểm tra (20; 30): 200 + 360 = 560 < 600 (chưa đạt); (25; 25): 250 + 300 = 550 < 600 (chưa đạt).\nBước 2: Kiểm tra (10; 40): 100 + 480 = 580 < 600 (chưa đạt).\nBước 3: Kiểm tra (30; 25): 300 + 300 = 600 ≥ 600 (đạt mục tiêu)."
  },
  {
    "id": "M10_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế chương 1 và 2",
    "category": "application",
    "difficulty": "medium",
    "question": "Một công ty cần mua ít nhất 10 máy tính gồm loại I (12 triệu/máy) và loại II (18 triệu/máy) với kinh phí tối đa 150 triệu đồng. Số máy loại II nhiều nhất công ty có thể mua là:",
    "options": [
      "6",
      "5",
      "4",
      "8"
    ],
    "correctIndex": 1,
    "hint": "Thay x ≥ 10 - y vào 12x + 18y ≤ 150 để tìm cận trên của y.",
    "explanation": "Bước 1: Hệ ràng buộc: x + y ≥ 10 và 12x + 18y ≤ 150 (⇔ 2x + 3y ≤ 25).\nBước 2: Từ x ≥ 10 - y thay vào: 2(10 - y) + 3y ≤ 25 ⇔ 20 + y ≤ 25 ⇔ y ≤ 5.\nBước 3: Với y = 5, x = 5 thỏa mãn x + y = 10 và chi phí 12(5) + 18(5) = 150 triệu. Vậy tối đa 5 máy loại II."
  },
  {
    "id": "M10_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế chương 1 và 2",
    "category": "application",
    "difficulty": "medium",
    "question": "Một lớp có 40 học sinh đăng kí dự thi văn nghệ: 18 em đăng kí hát, 16 em đăng kí múa, 14 em đăng kí kịch; 5 em đăng kí cả hát và múa, 4 em cả hát và kịch, 3 em cả múa và kịch, 2 em đăng kí cả ba. Biết ai cũng đăng kí ít nhất 1 tiết mục. Số học sinh chỉ đăng kí hát là:",
    "options": [
      "11",
      "10",
      "9",
      "13"
    ],
    "correctIndex": 0,
    "hint": "Vẽ biểu đồ Ven 3 vòng tròn, điền từ trong tâm ra ngoài.",
    "explanation": "Bước 1: Số em đăng kí đúng cả 3 tiết mục là 2.\nBước 2: Số em chỉ hát và múa: 5 - 2 = 3; chỉ hát và kịch: 4 - 2 = 2.\nBước 3: Số em chỉ đăng kí hát: 18 - (3 + 2 + 2) = 11 em."
  },
  {
    "id": "M10_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế chương 1 và 2",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong một đợt quyên góp, hai loại thùng thực phẩm A (giá 50 nghìn, chứa 4 kg gạo) và B (giá 80 nghìn, chứa 7 kg gạo). Với ngân sách 400 nghìn đồng, ta cần tối đa hóa lượng gạo G = 4x + 7y (kg) với x, y ∈ ℕ. Phương án nào mang lại nhiều gạo nhất?",
    "options": [
      "Mua 8 thùng A, 0 thùng B (32 kg)",
      "Mua 3 thùng A, 3 thùng B (33 kg)",
      "Mua 4 thùng A, 2 thùng B (30 kg)",
      "Mua 0 thùng A, 5 thùng B (35 kg)"
    ],
    "correctIndex": 3,
    "hint": "So sánh giá mỗi kg gạo của thùng A và thùng B.",
    "explanation": "Bước 1: Ràng buộc ngân sách: 50x + 80y ≤ 400 ⇔ 5x + 8y ≤ 40.\nBước 2: Giá 1 kg gạo ở thùng A là 12,5 nghìn; ở thùng B là 80/7 ≈ 11,4 nghìn (rẻ hơn).\nBước 3: Mua tối đa thùng B: 8y ≤ 40 ⇒ y = 5, x = 0 thu được 7·5 = 35 kg gạo (lớn nhất)."
  },
  {
    "id": "M10_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế chương 1 và 2",
    "category": "application",
    "difficulty": "medium",
    "question": "Khảo sát nhiệt độ (°C) trong một ngày ở Sa Pa người ta ghi nhận khoảng giá trị T ∈ [8; 19] và ở Đà Lạt là D ∈ [14; 26]. Khoảng nhiệt độ mà cả hai nơi đều có thể đạt tới trong ngày đó là:",
    "options": [
      "[14; 19]",
      "(19; 26]",
      "[8; 26]",
      "[8; 14)"
    ],
    "correctIndex": 0,
    "hint": "Tìm giao T ∩ D của hai đoạn nhiệt độ.",
    "explanation": "Bước 1: Khoảng nhiệt độ chung chính là tập hợp giao T ∩ D.\nBước 2: Lấy giao [8; 19] ∩ [14; 26].\nBước 3: Đầu trái max(8; 14) = 14, đầu phải min(19; 26) = 19 ⇒ [14; 19]."
  },
  {
    "id": "M10_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế chương 1 và 2",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một bác nông dân cần pha trộn phân bón X (chứa 20% đạm, 10% lân, giá 10 nghìn/kg) và phân bón Y (chứa 10% đạm, 30% lân, giá 15 nghìn/kg) để thu được tối thiểu 4 kg đạm và 4 kg lân. Chi phí thấp nhất bác cần bỏ ra là:",
    "options": [
      "250 nghìn đồng",
      "280 nghìn đồng",
      "260 nghìn đồng",
      "300 nghìn đồng"
    ],
    "correctIndex": 1,
    "hint": "Lập hệ {0,2x + 0,1y ≥ 4; 0,1x + 0,3y ≥ 4; x, y ≥ 0} và tối thiểu hóa C = 10x + 15y.",
    "explanation": "Bước 1: Nhân 10 cả hai bất phương trình: 2x + y ≥ 40 và x + 3y ≥ 40 (x, y ≥ 0). Hàm chi phí C = 10x + 15y.\nBước 2: Tìm các đỉnh của miền nghiệm không bị chặn: A(40; 0), B(0; 40) và giao I của 2x + y = 40 với x + 3y = 40 là 5y = 40 ⇒ y = 8, x = 16 ⇒ I(16; 8).\nBước 3: Tính C(40; 0) = 400; C(0; 40) = 600; C(16; 8) = 160 + 120 = 280. Vậy chi phí thấp nhất là 280 nghìn đồng."
  },
  {
    "id": "M10_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế chương 1 và 2",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một cuộc thi chọn đội tuyển có 60 học sinh. Số học sinh giỏi Toán là 32, giỏi Lí là 28, giỏi Hóa là 25. Biết có 10 em giỏi cả Toán và Lí, 9 em giỏi cả Toán và Hóa, 8 em giỏi cả Lí và Hóa, và mỗi em giỏi ít nhất một môn. Số học sinh giỏi cả ba môn là:",
    "options": [
      "4",
      "2",
      "3",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng n(T ∪ L ∪ H) = n(T) + n(L) + n(H) - n(T∩L) - n(T∩H) - n(L∩H) + n(T∩L∩H).",
    "explanation": "Bước 1: Thay các giá trị vào công thức bao hàm – loại trừ: 60 = 32 + 28 + 25 - (10 + 9 + 8) + n(T ∩ L ∩ H).\nBước 2: Tính gọn: 60 = 85 - 27 + n(T ∩ L ∩ H) = 58 + n(T ∩ L ∩ H).\nBước 3: Suy ra n(T ∩ L ∩ H) = 60 - 58 = 2 học sinh."
  },
  {
    "id": "M10_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp Chặng 1 (Mệnh đề, Tập hợp & BPT 2 ẩn)",
    "category": "exam",
    "difficulty": "easy",
    "question": "Mệnh đề phủ định của P: \"∀x ∈ ℝ, x² ≥ 0\" là:",
    "options": [
      "∀x ∈ ℝ, x² < 0",
      "∃x ∈ ℝ, x² ≤ 0",
      "∀x ∈ ℝ, x² > 0",
      "∃x ∈ ℝ, x² < 0"
    ],
    "correctIndex": 3,
    "hint": "Đổi ∀ → ∃ và ≥ → <.",
    "explanation": "Bước 1: Mệnh đề P có lượng từ ∀ và vị từ x² ≥ 0.\nBước 2: Đổi ∀ thành ∃, phủ định của \"≥\" là \"<\".\nBước 3: Vậy P̄: \"∃x ∈ ℝ, x² < 0\"."
  },
  {
    "id": "M10_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp Chặng 1 (Mệnh đề, Tập hợp & BPT 2 ẩn)",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cho A = {1; 2; 4; 6} và B = {2; 3; 4; 5}. Tập hợp A ∩ B là:",
    "options": [
      "{1; 2; 3; 4; 5; 6}",
      "{3; 5}",
      "{2; 4}",
      "{1; 6}"
    ],
    "correctIndex": 2,
    "hint": "Tìm các phần tử chung của A và B.",
    "explanation": "Bước 1: Đối chiếu các phần tử của A = {1; 2; 4; 6} và B = {2; 3; 4; 5}.\nBước 2: Hai phần tử chung là 2 và 4.\nBước 3: Vậy A ∩ B = {2; 4}."
  },
  {
    "id": "M10_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp Chặng 1 (Mệnh đề, Tập hợp & BPT 2 ẩn)",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cho hai tập hợp X = (-4; 2] và Y = (0; 5). Tập hợp X ∪ Y là:",
    "options": [
      "(-4; 5)",
      "(-4; 0]",
      "(0; 2]",
      "[-4; 5]"
    ],
    "correctIndex": 0,
    "hint": "Lấy hợp hai khoảng/nửa khoảng chồng nhau.",
    "explanation": "Bước 1: Đầu trái nhỏ nhất là -4 (ngoặc tròn), đầu phải lớn nhất là 5 (ngoặc tròn).\nBước 2: Vì (0; 2] là phần chung nên không bị đứt đoạn ở giữa.\nBước 3: Vậy X ∪ Y = (-4; 5)."
  },
  {
    "id": "M10_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp Chặng 1 (Mệnh đề, Tập hợp & BPT 2 ẩn)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho tập hợp A = (-∞; 2) và B = [-1; 4]. Hiệu B \\ A là:",
    "options": [
      "(-∞; -1)",
      "[-1; 2)",
      "(2; 4]",
      "[2; 4]"
    ],
    "correctIndex": 3,
    "hint": "Chú ý số 2 không thuộc A nên 2 vẫn còn trong B \\ A.",
    "explanation": "Bước 1: Các phần tử thuộc B = [-1; 4] thỏa mãn -1 ≤ x ≤ 4.\nBước 2: Để không thuộc A = (-∞; 2) thì cần x ≥ 2.\nBước 3: Giao hai điều kiện thu được B \\ A = [2; 4]."
  },
  {
    "id": "M10_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp Chặng 1 (Mệnh đề, Tập hợp & BPT 2 ẩn)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cặp số (x; y) nào sau đây là nghiệm của bất phương trình 3x - y + 4 ≤ 0?",
    "options": [
      "(-2; 0)",
      "(-1; 0)",
      "(1; 2)",
      "(0; 0)"
    ],
    "correctIndex": 0,
    "hint": "Thay lần lượt tọa độ các điểm vào vế trái.",
    "explanation": "Bước 1: Thử (0; 0) ⇒ 4 ≤ 0 (sai); thử (1; 2) ⇒ 5 ≤ 0 (sai).\nBước 2: Thử (-1; 0) ⇒ 1 ≤ 0 (sai).\nBước 3: Thử (-2; 0) ⇒ 3(-2) - 0 + 4 = -2 ≤ 0 (đúng)."
  },
  {
    "id": "M10_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp Chặng 1 (Mệnh đề, Tập hợp & BPT 2 ẩn)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong các câu sau, có bao nhiêu câu là mệnh đề ĐÚNG? (1) 2 + 3 = 6; (2) π > 3,14; (3) Số 2 là số nguyên tố chẵn duy nhất; (4) Phương trình x² + 1 = 0 có nghiệm thực.",
    "options": [
      "1",
      "4",
      "3",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Xét tính đúng/sai từng câu một.",
    "explanation": "Bước 1: Câu (1) sai (2 + 3 = 5); câu (4) sai (Δ = -4 < 0).\nBước 2: Câu (2) đúng (π ≈ 3,14159 > 3,14); câu (3) đúng.\nBước 3: Vậy có đúng 2 mệnh đề đúng."
  },
  {
    "id": "M10_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp Chặng 1 (Mệnh đề, Tập hợp & BPT 2 ẩn)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Lớp 10B có 42 học sinh. Có 24 em thích cầu lông, 20 em thích cờ vua, 6 em thích cả hai môn. Số học sinh chỉ thích đúng một trong hai môn là:",
    "options": [
      "38",
      "26",
      "18",
      "32"
    ],
    "correctIndex": 3,
    "hint": "Tính số em chỉ thích cầu lông cộng với số em chỉ thích cờ vua.",
    "explanation": "Bước 1: Số em chỉ thích cầu lông: 24 - 6 = 18 em.\nBước 2: Số em chỉ thích cờ vua: 20 - 6 = 14 em.\nBước 3: Tổng số em chỉ thích đúng một môn: 18 + 14 = 32 em."
  },
  {
    "id": "M10_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp Chặng 1 (Mệnh đề, Tập hợp & BPT 2 ẩn)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Miền nghiệm của hệ {x ≥ 0; y ≥ 0; 2x + 3y ≤ 6} là tam giác có diện tích bằng:",
    "options": [
      "1,5",
      "3",
      "4,5",
      "6"
    ],
    "correctIndex": 1,
    "hint": "Tìm giao điểm của đường thẳng 2x + 3y = 6 với hai trục tọa độ.",
    "explanation": "Bước 1: Giao với Ox tại A(3; 0); giao với Oy tại B(0; 2); đỉnh thứ ba là O(0; 0).\nBước 2: Hai cạnh góc vuông là OA = 3 và OB = 2.\nBước 3: Diện tích tam giác OAB: S = (1/2)·3·2 = 3."
  },
  {
    "id": "M10_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp Chặng 1 (Mệnh đề, Tập hợp & BPT 2 ẩn)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tìm giá trị lớn nhất của biểu thức F(x; y) = 2x + 5y với (x; y) thỏa mãn hệ {x ≥ 0; y ≥ 0; x + y ≤ 6; x + 2y ≤ 8}.",
    "options": [
      "12",
      "24",
      "18",
      "20"
    ],
    "correctIndex": 3,
    "hint": "Bốn đỉnh tứ giác là (0; 0), (6; 0), (4; 2), (0; 4).",
    "explanation": "Bước 1: Tìm giao của x + y = 6 và x + 2y = 8: trừ hai phương trình được y = 2, x = 4.\nBước 2: Tính F tại 4 đỉnh: F(0; 0) = 0; F(6; 0) = 12; F(4; 2) = 8 + 10 = 18; F(0; 4) = 20.\nBước 3: So sánh bốn giá trị, giá trị lớn nhất của F là 20 đạt tại (0; 4)."
  },
  {
    "id": "M10_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp Chặng 1 (Mệnh đề, Tập hợp & BPT 2 ẩn)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho A = [m; m + 3] và B = [-2; 5]. Có bao nhiêu giá trị nguyên của m để A ⊂ B?",
    "options": [
      "5",
      "4",
      "6",
      "7"
    ],
    "correctIndex": 0,
    "hint": "A ⊂ B khi và chỉ khi -2 ≤ m và m + 3 ≤ 5.",
    "explanation": "Bước 1: Để đoạn [m; m + 3] nằm trọn trong [-2; 5], cần hệ: m ≥ -2 và m + 3 ≤ 5.\nBước 2: Giải ra -2 ≤ m ≤ 2.\nBước 3: Các giá trị nguyên của m là {-2; -1; 0; 1; 2}, gồm 5 giá trị."
  },
  {
    "id": "M10_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số, tập xác định và tính đơn điệu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tập xác định của hàm số y = √(2x - 6) là:",
    "options": [
      "(3; +∞)",
      "(-∞; 3]",
      "[3; +∞)",
      "ℝ \\ {3}"
    ],
    "correctIndex": 2,
    "hint": "Biểu thức dưới dấu căn bậc hai phải không âm.",
    "explanation": "Bước 1: Điều kiện xác định của hàm số là 2x - 6 ≥ 0.\nBước 2: Giải bất phương trình: 2x ≥ 6 ⇔ x ≥ 3.\nBước 3: Vậy tập xác định D = [3; +∞)."
  },
  {
    "id": "M10_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số, tập xác định và tính đơn điệu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tập xác định của hàm số y = (x + 1)/(x - 4) là:",
    "options": [
      "(4; +∞)",
      "ℝ \\ {4}",
      "ℝ \\ {-1; 4}",
      "ℝ \\ {-1}"
    ],
    "correctIndex": 1,
    "hint": "Mẫu thức của phân thức phải khác 0.",
    "explanation": "Bước 1: Điều kiện xác định là x - 4 ≠ 0.\nBước 2: Giải ra x ≠ 4.\nBước 3: Vậy tập xác định là D = ℝ \\ {4}."
  },
  {
    "id": "M10_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số, tập xác định và tính đơn điệu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hàm số y = f(x) đồng biến trên khoảng (a; b). Với mọi x₁, x₂ ∈ (a; b), khẳng định nào sau đây đúng?",
    "options": [
      "x₁ < x₂ ⇒ f(x₁) ≤ f(x₂).",
      "x₁ < x₂ ⇒ f(x₁) > f(x₂).",
      "f(x₁) = f(x₂) ⇒ x₁ ≠ x₂.",
      "x₁ < x₂ ⇒ f(x₁) < f(x₂)."
    ],
    "correctIndex": 3,
    "hint": "Hàm số đồng biến thì x tăng kéo theo y tăng.",
    "explanation": "Bước 1: Nhắc lại định nghĩa hàm số đồng biến trên khoảng (a; b).\nBước 2: Hàm số f đồng biến trên (a; b) khi và chỉ khi với mọi x₁, x₂ ∈ (a; b), nếu x₁ < x₂ thì f(x₁) < f(x₂).\nBước 3: Đồ thị của hàm số đồng biến đi lên từ trái sang phải."
  },
  {
    "id": "M10_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số, tập xác định và tính đơn điệu",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho hàm số f(x) = {x² + 1 khi x ≥ 0; 2x - 3 khi x < 0}. Giá trị của biểu thức T = f(2) + f(-1) là:",
    "options": [
      "4",
      "10",
      "-2",
      "0"
    ],
    "correctIndex": 3,
    "hint": "Thay x = 2 vào nhánh x ≥ 0 và x = -1 vào nhánh x < 0.",
    "explanation": "Bước 1: Vì 2 ≥ 0 nên f(2) = 2² + 1 = 5.\nBước 2: Vì -1 < 0 nên f(-1) = 2(-1) - 3 = -5.\nBước 3: Tổng T = f(2) + f(-1) = 5 + (-5) = 0."
  },
  {
    "id": "M10_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số, tập xác định và tính đơn điệu",
    "category": "application",
    "difficulty": "medium",
    "question": "Tập xác định của hàm số y = √(x + 2) + 1/√(5 - x) là:",
    "options": [
      "[-2; 5)",
      "(-2; 5]",
      "(-2; 5)",
      "[-2; 5]"
    ],
    "correctIndex": 0,
    "hint": "Kết hợp x + 2 ≥ 0 và 5 - x > 0 (vì √(5 - x) ở mẫu).",
    "explanation": "Bước 1: Điều kiện xác định gồm hai bất phương trình: x + 2 ≥ 0 và 5 - x > 0.\nBước 2: Giải từng điều kiện được x ≥ -2 và x < 5.\nBước 3: Giao lại ta thu được D = [-2; 5)."
  },
  {
    "id": "M10_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số, tập xác định và tính đơn điệu",
    "category": "application",
    "difficulty": "medium",
    "question": "Tập xác định của hàm số y = (3x - 1)/(x² - 4x + 3) là:",
    "options": [
      "ℝ \\ {-1; -3}",
      "ℝ \\ {1/3; 1; 3}",
      "(1; 3)",
      "ℝ \\ {1; 3}"
    ],
    "correctIndex": 3,
    "hint": "Giải phương trình mẫu thức bằng 0.",
    "explanation": "Bước 1: Điều kiện xác định: x² - 4x + 3 ≠ 0.\nBước 2: Phân tích (x - 1)(x - 3) ≠ 0 ⇔ x ≠ 1 và x ≠ 3.\nBước 3: Vậy tập xác định D = ℝ \\ {1; 3}."
  },
  {
    "id": "M10_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số, tập xác định và tính đơn điệu",
    "category": "application",
    "difficulty": "medium",
    "question": "Tập giá trị của hàm số y = √(9 - x²) là:",
    "options": [
      "[0; 3]",
      "[-3; 0]",
      "[-3; 3]",
      "[0; 9]"
    ],
    "correctIndex": 0,
    "hint": "Tập xác định là [-3; 3], suy ra 0 ≤ 9 - x² ≤ 9.",
    "explanation": "Bước 1: Điều kiện xác định 9 - x² ≥ 0 ⇔ -3 ≤ x ≤ 3.\nBước 2: Vì x² ≥ 0 nên 0 ≤ 9 - x² ≤ 9.\nBước 3: Lấy căn bậc hai không âm hai vế được 0 ≤ y ≤ 3, vậy tập giá trị là [0; 3]."
  },
  {
    "id": "M10_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số, tập xác định và tính đơn điệu",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm nào sau đây thuộc đồ thị hàm số y = (2x - 1)/(x + 2)?",
    "options": [
      "(1; 1/3)",
      "(-2; 0)",
      "(2; 1)",
      "(0; 1/2)"
    ],
    "correctIndex": 0,
    "hint": "Thay x của từng điểm vào công thức hàm số để kiểm tra y.",
    "explanation": "Bước 1: Loại (-2; 0) vì x = -2 làm mẫu bằng 0.\nBước 2: Thử x = 0 ⇒ y = -1/2 ≠ 1/2; thử x = 2 ⇒ y = 3/4 ≠ 1.\nBước 3: Thử x = 1 ⇒ y = (2·1 - 1)/(1 + 2) = 1/3 (đúng). Vậy điểm (1; 1/3) thuộc đồ thị."
  },
  {
    "id": "M10_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số, tập xác định và tính đơn điệu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm tất cả các giá trị của tham số m để hàm số y = √(x - m + 1) + 1/(x - 2m) xác định trên khoảng (1; +∞).",
    "options": [
      "m < 1/2",
      "1/2 ≤ m ≤ 2",
      "m ≤ 1/2",
      "m ≤ 2"
    ],
    "correctIndex": 2,
    "hint": "Cần (1; +∞) ⊂ [m - 1; +∞) và 2m ∉ (1; +∞).",
    "explanation": "Bước 1: Điều kiện xác định: x ≥ m - 1 và x ≠ 2m.\nBước 2: Để hàm số xác định trên (1; +∞) cần đồng thời m - 1 ≤ 1 và 2m ≤ 1.\nBước 3: Giải hệ: m ≤ 2 và m ≤ 1/2 ⇒ kết quả chung là m ≤ 1/2."
  },
  {
    "id": "M10_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số, tập xác định và tính đơn điệu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hàm số y = -2x² + 4x + 1. Hàm số đồng biến trên khoảng nào sau đây?",
    "options": [
      "(-∞; 2)",
      "(-∞; 1)",
      "(1; +∞)",
      "(-1; +∞)"
    ],
    "correctIndex": 1,
    "hint": "Đưa về dạng -2(x - 1)² + 3 và xét dấu hệ số a < 0.",
    "explanation": "Bước 1: Viết lại y = -2(x - 1)² + 3.\nBước 2: Khi x₁ < x₂ < 1 thì x₁ - 1 < x₂ - 1 < 0 ⇒ (x₁ - 1)² > (x₂ - 1)².\nBước 3: Nhân với -2 (đổi chiều) rồi cộng 3 được y(x₁) < y(x₂). Vậy hàm số đồng biến trên (-∞; 1)."
  },
  {
    "id": "M10_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số bậc hai: đỉnh, trục đối xứng và biến thiên",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tọa độ đỉnh I của parabol (P): y = x² - 4x + 3 là:",
    "options": [
      "I(-2; 15)",
      "I(2; 1)",
      "I(4; 3)",
      "I(2; -1)"
    ],
    "correctIndex": 3,
    "hint": "Hoành độ đỉnh x_I = -b/(2a).",
    "explanation": "Bước 1: Xác định hệ số a = 1, b = -4, c = 3.\nBước 2: Tính hoành độ đỉnh x_I = -(-4)/(2·1) = 2.\nBước 3: Thay x = 2 vào hàm số: y_I = 2² - 4(2) + 3 = -1. Vậy I(2; -1)."
  },
  {
    "id": "M10_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số bậc hai: đỉnh, trục đối xứng và biến thiên",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trục đối xứng của đồ thị hàm số y = -2x² + 8x - 5 là đường thẳng:",
    "options": [
      "y = 3",
      "x = -2",
      "x = 4",
      "x = 2"
    ],
    "correctIndex": 3,
    "hint": "Phương trình trục đối xứng là x = -b/(2a).",
    "explanation": "Bước 1: Xác định a = -2, b = 8.\nBước 2: Áp dụng công thức trục đối xứng x = -b/(2a) = -8 / (2·(-2)).\nBước 3: Tính được x = -8/(-4) = 2."
  },
  {
    "id": "M10_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số bậc hai: đỉnh, trục đối xứng và biến thiên",
    "category": "application",
    "difficulty": "easy",
    "question": "Hàm số y = x² - 6x + 5 nghịch biến trên khoảng nào sau đây?",
    "options": [
      "(3; +∞)",
      "(-∞; 3)",
      "(-∞; 6)",
      "(-3; +∞)"
    ],
    "correctIndex": 1,
    "hint": "Với a > 0, hàm số nghịch biến trên (-∞; -b/(2a)).",
    "explanation": "Bước 1: Có a = 1 > 0 và hoành độ đỉnh x_I = -(-6)/(2·1) = 3.\nBước 2: Vì bề lõm hướng lên trên nên hàm số giảm từ -∞ đến đỉnh x_I = 3.\nBước 3: Vậy hàm số nghịch biến trên (-∞; 3)."
  },
  {
    "id": "M10_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số bậc hai: đỉnh, trục đối xứng và biến thiên",
    "category": "application",
    "difficulty": "easy",
    "question": "Giá trị lớn nhất của hàm số y = -x² + 4x + 1 trên ℝ là:",
    "options": [
      "1",
      "5",
      "2",
      "4"
    ],
    "correctIndex": 1,
    "hint": "Với a < 0, hàm số đạt GTLN tại đỉnh x_I = -b/(2a).",
    "explanation": "Bước 1: Vì a = -1 < 0 nên hàm số đạt giá trị lớn nhất tại đỉnh.\nBước 2: Hoành độ đỉnh x_I = -4/(2·(-1)) = 2.\nBước 3: Giá trị lớn nhất là y(2) = -2² + 4(2) + 1 = 5."
  },
  {
    "id": "M10_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số bậc hai: đỉnh, trục đối xứng và biến thiên",
    "category": "application",
    "difficulty": "medium",
    "question": "Hàm số y = 2x² - 4x + 5 có tập giá trị là:",
    "options": [
      "[3; +∞)",
      "(-∞; 3]",
      "[5; +∞)",
      "[1; +∞)"
    ],
    "correctIndex": 0,
    "hint": "Tìm tung độ đỉnh y_I rồi xét chiều mở của parabol (a > 0).",
    "explanation": "Bước 1: Hoành độ đỉnh x_I = 4/(2·2) = 1.\nBước 2: Tung độ đỉnh y_I = 2(1)² - 4(1) + 5 = 3.\nBước 3: Vì a = 2 > 0 nên y ≥ 3 với mọi x ∈ ℝ; tập giá trị là [3; +∞)."
  },
  {
    "id": "M10_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số bậc hai: đỉnh, trục đối xứng và biến thiên",
    "category": "application",
    "difficulty": "medium",
    "question": "Giá trị nhỏ nhất và lớn nhất của hàm số y = x² - 2x - 3 trên đoạn [0; 4] lần lượt là:",
    "options": [
      "-3 và 5",
      "-4 và 5",
      "-3 và 1",
      "-4 và -3"
    ],
    "correctIndex": 1,
    "hint": "So sánh giá trị tại đỉnh x = 1 (thuộc [0; 4]) và hai đầu mút x = 0, x = 4.",
    "explanation": "Bước 1: Hoành độ đỉnh x_I = 1 ∈ [0; 4].\nBước 2: Tính giá trị: y(0) = -3, y(1) = 1 - 2 - 3 = -4, y(4) = 16 - 8 - 3 = 5.\nBước 3: So sánh thu được GTNN bằng -4 và GTLN bằng 5."
  },
  {
    "id": "M10_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số bậc hai: đỉnh, trục đối xứng và biến thiên",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hàm số y = ax² + bx + c có đồ thị là parabol với bề lõm quay xuống dưới và đỉnh I(1; 4). Khẳng định nào đúng về dấu của a và Δ = b² - 4ac?",
    "options": [
      "a < 0 và Δ < 0",
      "a < 0 và Δ > 0",
      "a < 0 và Δ = 0",
      "a > 0 và Δ > 0"
    ],
    "correctIndex": 1,
    "hint": "Bề lõm quay xuống ⇒ a < 0; đỉnh nằm trên trục Ox và mở xuống ⇒ cắt Ox tại 2 điểm.",
    "explanation": "Bước 1: Vì bề lõm parabol quay xuống dưới nên hệ số a < 0.\nBước 2: Đỉnh I(1; 4) có y_I = 4 > 0, nên parabol cắt trục hoành Ox tại hai điểm phân biệt.\nBước 3: Do phương trình ax² + bx + c = 0 có 2 nghiệm phân biệt nên Δ > 0."
  },
  {
    "id": "M10_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số bậc hai: đỉnh, trục đối xứng và biến thiên",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hàm số y = -x² + 2x + 3. Khẳng định nào sau đây SAI?",
    "options": [
      "Hàm số đồng biến trên khoảng (1; +∞).",
      "Đồ thị có trục đối xứng x = 1.",
      "Đồ thị cắt trục Oy tại điểm (0; 3).",
      "Giá trị lớn nhất của hàm số là 4."
    ],
    "correctIndex": 0,
    "hint": "Với a = -1 < 0, hàm số nghịch biến bên phải đỉnh x = 1.",
    "explanation": "Bước 1: Hoành độ đỉnh x_I = -2/(-2) = 1; tung độ đỉnh y_I = -1 + 2 + 3 = 4.\nBước 2: Giao với Oy tại (0; 3). Tất cả các ý này đều đúng.\nBước 3: Vì a = -1 < 0 nên hàm số đồng biến trên (-∞; 1) và NGHỊCH biến trên (1; +∞), do đó ý đầu sai."
  },
  {
    "id": "M10_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số bậc hai: đỉnh, trục đối xứng và biến thiên",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm tất cả các giá trị của m để hàm số y = x² - 2(m + 1)x + 3 đồng biến trên khoảng (2; +∞).",
    "options": [
      "m ≤ 1",
      "m ≤ 2",
      "m < 1",
      "m ≥ 1"
    ],
    "correctIndex": 0,
    "hint": "Hàm bậc hai (a = 1 > 0) đồng biến trên (x_I; +∞), nên cần x_I ≤ 2.",
    "explanation": "Bước 1: Hệ số a = 1 > 0 nên hàm số đồng biến trên khoảng (x_I; +∞) với x_I = m + 1.\nBước 2: Để hàm số đồng biến trên (2; +∞) thì (2; +∞) ⊂ [m + 1; +∞).\nBước 3: Điều này tương đương m + 1 ≤ 2 ⇔ m ≤ 1."
  },
  {
    "id": "M10_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Hàm số bậc hai: đỉnh, trục đối xứng và biến thiên",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một bác nông dân có 40 m lưới thép để rào một mảnh vườn hình chữ nhật dựa vào một bức tường thẳng (chỉ rào 3 mặt). Diện tích lớn nhất của mảnh vườn rào được là:",
    "options": [
      "100 m²",
      "400 m²",
      "150 m²",
      "200 m²"
    ],
    "correctIndex": 3,
    "hint": "Gọi chiều rộng x, chiều dài là 40 - 2x, tối đa hóa S(x) = x(40 - 2x).",
    "explanation": "Bước 1: Gọi chiều rộng (vuông góc tường) là x (0 < x < 20), chiều dài song song tường là 40 - 2x.\nBước 2: Hàm diện tích S(x) = x(40 - 2x) = -2x² + 40x.\nBước 3: Đạt GTLN tại đỉnh x = -40/(2·(-2)) = 10 m ⇒ S_max = 10·20 = 200 m²."
  },
  {
    "id": "M10_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định phương trình parabol và tương giao",
    "category": "application",
    "difficulty": "easy",
    "question": "Parabol (P): y = ax² + bx + 2 đi qua hai điểm A(1; 5) và B(-1; 3). Giá trị của a và b là:",
    "options": [
      "a = -2, b = 1",
      "a = 2, b = 1",
      "a = 1, b = 2",
      "a = 2, b = -1"
    ],
    "correctIndex": 1,
    "hint": "Thay tọa độ A và B vào phương trình để lập hệ 2 ẩn a, b.",
    "explanation": "Bước 1: Thay A(1; 5): a + b + 2 = 5 ⇔ a + b = 3.\nBước 2: Thay B(-1; 3): a - b + 2 = 3 ⇔ a - b = 1.\nBước 3: Cộng hai phương trình được 2a = 4 ⇒ a = 2, suy ra b = 1."
  },
  {
    "id": "M10_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định phương trình parabol và tương giao",
    "category": "application",
    "difficulty": "easy",
    "question": "Tìm giao điểm của parabol (P): y = x² - 3x + 2 với trục hoành Ox.",
    "options": [
      "(1; 0) và (2; 0)",
      "(1; 0) và (3; 0)",
      "(0; 2) và (1; 0)",
      "(-1; 0) và (-2; 0)"
    ],
    "correctIndex": 0,
    "hint": "Cho y = 0 rồi giải phương trình bậc hai.",
    "explanation": "Bước 1: Giao điểm với trục Ox thỏa mãn y = 0 ⇔ x² - 3x + 2 = 0.\nBước 2: Phân tích (x - 1)(x - 2) = 0 ⇔ x = 1 hoặc x = 2.\nBước 3: Vậy các giao điểm là (1; 0) và (2; 0)."
  },
  {
    "id": "M10_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định phương trình parabol và tương giao",
    "category": "application",
    "difficulty": "medium",
    "question": "Parabol (P): y = x² + bx + c có đỉnh I(2; -3). Giá trị của biểu thức b + c bằng:",
    "options": [
      "-5",
      "-3",
      "5",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Từ x_I = -b/2 = 2 tìm được b, sau đó thay I(2; -3) tìm c.",
    "explanation": "Bước 1: Hoành độ đỉnh x_I = -b/(2·1) = 2 ⇒ b = -4.\nBước 2: Đỉnh I(2; -3) thuộc (P) nên: -3 = 2² - 4(2) + c = -4 + c ⇒ c = 1.\nBước 3: Vậy b + c = -4 + 1 = -3."
  },
  {
    "id": "M10_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định phương trình parabol và tương giao",
    "category": "application",
    "difficulty": "medium",
    "question": "Tọa độ các giao điểm của parabol (P): y = x² và đường thẳng d: y = 2x + 3 là:",
    "options": [
      "(-1; 1) và (2; 4)",
      "(-1; 1) và (3; 9)",
      "(0; 0) và (3; 9)",
      "(1; 1) và (-3; 9)"
    ],
    "correctIndex": 1,
    "hint": "Lập phương trình hoành độ giao điểm x² = 2x + 3.",
    "explanation": "Bước 1: Phương trình hoành độ giao điểm: x² - 2x - 3 = 0.\nBước 2: Giải được x = -1 hoặc x = 3.\nBước 3: Thay vào y = x² được y = 1 và y = 9. Giao điểm là (-1; 1) và (3; 9)."
  },
  {
    "id": "M10_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định phương trình parabol và tương giao",
    "category": "application",
    "difficulty": "medium",
    "question": "Parabol (P): y = ax² + bx + c đi qua gốc tọa độ O(0; 0), có trục đối xứng x = 1 và cắt đường thẳng y = 3 tại điểm có hoành độ x = 3. Tổng a + b + c bằng:",
    "options": [
      "-1",
      "3",
      "1",
      "-3"
    ],
    "correctIndex": 0,
    "hint": "c = 0 từ O(0; 0), -b/(2a) = 1 ⇒ b = -2a, rồi thay (3; 3).",
    "explanation": "Bước 1: Đi qua O(0; 0) ⇒ c = 0. Trục đối xứng x = 1 ⇒ -b/(2a) = 1 ⇒ b = -2a.\nBước 2: Đi qua (3; 3) ⇒ 9a + 3b = 3 ⇒ 9a - 6a = 3 ⇒ 3a = 3 ⇒ a = 1, suy ra b = -2.\nBước 3: Vậy a + b + c = 1 + (-2) + 0 = -1."
  },
  {
    "id": "M10_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định phương trình parabol và tương giao",
    "category": "application",
    "difficulty": "medium",
    "question": "Đường thẳng d: y = 2x + m tiếp xúc với parabol (P): y = x² khi giá trị của m bằng:",
    "options": [
      "-2",
      "-1",
      "0",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Tiếp xúc nghĩa là phương trình hoành độ giao điểm có nghiệm kép (Δ = 0).",
    "explanation": "Bước 1: Lập phương trình hoành độ giao điểm: x² - 2x - m = 0.\nBước 2: Để d tiếp xúc với (P) cần Δ' = (-1)² - 1·(-m) = 1 + m = 0.\nBước 3: Suy ra m = -1."
  },
  {
    "id": "M10_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định phương trình parabol và tương giao",
    "category": "application",
    "difficulty": "medium",
    "question": "Parabol (P): y = ax² + bx + c đi qua ba điểm A(0; 1), B(1; 0), C(2; 3). Giá trị của a bằng:",
    "options": [
      "3",
      "1",
      "-2",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Từ A(0; 1) suy ra ngay c = 1, sau đó giải hệ từ B và C.",
    "explanation": "Bước 1: Thay A(0; 1) ⇒ c = 1.\nBước 2: Thay B(1; 0): a + b + 1 = 0 ⇔ a + b = -1. Thay C(2; 3): 4a + 2b + 1 = 3 ⇔ 2a + b = 1.\nBước 3: Trừ hai phương trình: a = 1 - (-1) = 2."
  },
  {
    "id": "M10_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định phương trình parabol và tương giao",
    "category": "application",
    "difficulty": "medium",
    "question": "Khoảng cách giữa hai giao điểm A, B của parabol (P): y = x² - 4x và đường thẳng d: y = 0 bằng:",
    "options": [
      "2",
      "2√2",
      "8",
      "4"
    ],
    "correctIndex": 3,
    "hint": "Giải x² - 4x = 0 được hai điểm trên trục Ox.",
    "explanation": "Bước 1: Giải phương trình x² - 4x = 0 ⇔ x = 0 hoặc x = 4.\nBước 2: Hai giao điểm là A(0; 0) và B(4; 0).\nBước 3: Độ dài đoạn thẳng AB = |4 - 0| = 4."
  },
  {
    "id": "M10_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định phương trình parabol và tương giao",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Có bao nhiêu giá trị nguyên của m ∈ [-5; 5] để đường thẳng d: y = x + m cắt parabol (P): y = x² - 3x + 2 tại hai điểm phân biệt?",
    "options": [
      "7",
      "5",
      "8",
      "6"
    ],
    "correctIndex": 0,
    "hint": "Xét Δ > 0 của phương trình x² - 4x + (2 - m) = 0.",
    "explanation": "Bước 1: Phương trình hoành độ giao điểm: x² - 4x + 2 - m = 0.\nBước 2: Điều kiện cắt tại hai điểm phân biệt: Δ' = 4 - (2 - m) = m + 2 > 0 ⇔ m > -2.\nBước 3: Kết hợp m ∈ ℤ và m ∈ [-5; 5] ⇒ m ∈ {-1; 0; 1; 2; 3; 4; 5}, gồm 7 giá trị."
  },
  {
    "id": "M10_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định phương trình parabol và tương giao",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một cổng chào hình parabol có chiều rộng chân cổng là 8 m và chiều cao đỉnh cổng là 4 m. Một xe tải rộng 4 m muốn đi qua chính giữa cổng thì chiều cao tối đa của xe (không chạm cổng) phải nhỏ hơn bao nhiêu?",
    "options": [
      "2 m",
      "2,5 m",
      "3 m",
      "3,5 m"
    ],
    "correctIndex": 2,
    "hint": "Đặt trục tọa độ với đỉnh ở (0; 4) và chân cổng tại (-4; 0), (4; 0); tính y(2).",
    "explanation": "Bước 1: Chọn hệ trục Oxy sao cho parabol có dạng y = ax² + 4 đi qua (4; 0).\nBước 2: Thay (4; 0): 16a + 4 = 0 ⇒ a = -1/4. Vậy phương trình parabol là y = -(1/4)x² + 4.\nBước 3: Xe rộng 4 m đi chính giữa chiếm x ∈ [-2; 2], chiều cao cổng tại x = ±2 là y(2) = -(1/4)·4 + 4 = 3 m."
  },
  {
    "id": "M10_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Dấu tam thức bậc hai và bất phương trình bậc hai",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tập nghiệm của bất phương trình x² - 5x + 6 ≤ 0 là:",
    "options": [
      "(-∞; 2] ∪ [3; +∞)",
      "(2; 3)",
      "[2; 3]",
      "[-3; -2]"
    ],
    "correctIndex": 2,
    "hint": "Trong trái – ngoài cùng: a = 1 > 0 nên tam thức ≤ 0 giữa hai nghiệm.",
    "explanation": "Bước 1: Tìm nghiệm của x² - 5x + 6 = 0: x = 2 và x = 3.\nBước 2: Vì hệ số a = 1 > 0, tam thức âm/bằng 0 trong đoạn giữa hai nghiệm.\nBước 3: Vậy tập nghiệm là S = [2; 3]."
  },
  {
    "id": "M10_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Dấu tam thức bậc hai và bất phương trình bậc hai",
    "category": "application",
    "difficulty": "easy",
    "question": "Tập nghiệm của bất phương trình -x² + 4x - 4 ≥ 0 là:",
    "options": [
      "ℝ \\ {2}",
      "∅",
      "ℝ",
      "{2}"
    ],
    "correctIndex": 3,
    "hint": "Nhận xét -x² + 4x - 4 = -(x - 2)².",
    "explanation": "Bước 1: Biến đổi vế trái: -x² + 4x - 4 = -(x - 2)².\nBước 2: Vì (x - 2)² ≥ 0 với mọi x nên -(x - 2)² ≤ 0 với mọi x.\nBước 3: Do đó -(x - 2)² ≥ 0 chỉ xảy ra khi x - 2 = 0 ⇔ x = 2. Tập nghiệm S = {2}."
  },
  {
    "id": "M10_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Dấu tam thức bậc hai và bất phương trình bậc hai",
    "category": "application",
    "difficulty": "easy",
    "question": "Tam thức bậc hai f(x) = x² + 2x + 5 có dấu như thế nào trên ℝ?",
    "options": [
      "f(x) < 0 với mọi x ∈ ℝ.",
      "f(x) > 0 với mọi x ∈ ℝ.",
      "f(x) ≥ 0 và có nghiệm x = -1.",
      "Đổi dấu khi qua x = -1."
    ],
    "correctIndex": 1,
    "hint": "Tính Δ' của tam thức bậc hai.",
    "explanation": "Bước 1: Xác định a = 1 > 0 và Δ' = 1² - 1·5 = -4 < 0.\nBước 2: Khi Δ' < 0, tam thức luôn cùng dấu với hệ số a trên toàn bộ ℝ.\nBước 3: Vậy f(x) > 0 với mọi x ∈ ℝ."
  },
  {
    "id": "M10_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Dấu tam thức bậc hai và bất phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Có bao nhiêu số nguyên thỏa mãn bất phương trình 2x² - 7x - 4 < 0?",
    "options": [
      "5",
      "6",
      "4",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Giải hai nghiệm của 2x² - 7x - 4 = 0 là x = -1/2 và x = 4.",
    "explanation": "Bước 1: Giải 2x² - 7x - 4 = 0 được x = -1/2 và x = 4.\nBước 2: Vì a = 2 > 0 nên tập nghiệm là (-1/2; 4).\nBước 3: Các số nguyên trong khoảng này là {0; 1; 2; 3}, có 4 số."
  },
  {
    "id": "M10_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Dấu tam thức bậc hai và bất phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Tập nghiệm của bất phương trình -2x² + 3x + 5 ≥ 0 là:",
    "options": [
      "(-1; 5/2)",
      "(-∞; -1] ∪ [5/2; +∞)",
      "[-1; 5/2]",
      "[-5/2; 1]"
    ],
    "correctIndex": 2,
    "hint": "Nhớ a = -2 < 0 nên tam thức ≥ 0 (trái dấu a) trong đoạn giữa hai nghiệm.",
    "explanation": "Bước 1: Giải -2x² + 3x + 5 = 0 ⇔ 2x² - 3x - 5 = 0 ⇒ x = -1 hoặc x = 5/2.\nBước 2: Vì a = -2 < 0, biểu thức ≥ 0 trong đoạn giữa hai nghiệm.\nBước 3: Vậy tập nghiệm là [-1; 5/2]."
  },
  {
    "id": "M10_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Dấu tam thức bậc hai và bất phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Tập xác định của hàm số y = √(-x² + 6x - 8) là:",
    "options": [
      "(-∞; 2] ∪ [4; +∞)",
      "[-4; -2]",
      "(2; 4)",
      "[2; 4]"
    ],
    "correctIndex": 3,
    "hint": "Giải bất phương trình -x² + 6x - 8 ≥ 0.",
    "explanation": "Bước 1: Điều kiện xác định: -x² + 6x - 8 ≥ 0 ⇔ x² - 6x + 8 ≤ 0.\nBước 2: Tìm nghiệm x = 2 và x = 4.\nBước 3: Do a = 1 > 0 và dấu ≤ nên x ∈ [2; 4]."
  },
  {
    "id": "M10_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Dấu tam thức bậc hai và bất phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Tập nghiệm của bất phương trình (x² - 4)(x - 3) ≥ 0 là:",
    "options": [
      "[2; 3]",
      "(-∞; -2] ∪ [2; 3]",
      "[-2; 2] ∪ [3; +∞)",
      "[-2; 3]"
    ],
    "correctIndex": 2,
    "hint": "Lập bảng xét dấu qua ba nghiệm -2, 2, 3.",
    "explanation": "Bước 1: Các nghiệm của tích là x = -2, x = 2, x = 3.\nBước 2: Xét dấu trên từng khoảng: âm trên (-∞; -2), dương trên (-2; 2), âm trên (2; 3), dương trên (3; +∞).\nBước 3: Lấy các khoảng ≥ 0: S = [-2; 2] ∪ [3; +∞)."
  },
  {
    "id": "M10_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Dấu tam thức bậc hai và bất phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Bất phương trình nào sau đây có tập nghiệm là ℝ?",
    "options": [
      "x² - 4x + 5 > 0",
      "x² - 4x + 4 > 0",
      "-x² + 2x - 1 > 0",
      "x² + 2x - 3 > 0"
    ],
    "correctIndex": 0,
    "hint": "Cần a > 0 và Δ < 0.",
    "explanation": "Bước 1: Kiểm tra x² - 4x + 4 = (x - 2)² > 0 sai tại x = 2.\nBước 2: -x² + 2x - 1 = -(x - 1)² ≤ 0 vô nghiệm; x² + 2x - 3 có 2 nghiệm nên đổi dấu.\nBước 3: x² - 4x + 5 = (x - 2)² + 1 ≥ 1 > 0 đúng với mọi x ∈ ℝ."
  },
  {
    "id": "M10_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Dấu tam thức bậc hai và bất phương trình bậc hai",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm tất cả các giá trị của tham số m để bất phương trình x² - 2(m - 1)x + m + 5 > 0 nghiệm đúng với mọi x ∈ ℝ.",
    "options": [
      "m < -1 hoặc m > 4",
      "-1 ≤ m ≤ 4",
      "-1 < m < 4",
      "-4 < m < 1"
    ],
    "correctIndex": 2,
    "hint": "Vì a = 1 > 0 nên điều kiện là Δ' < 0.",
    "explanation": "Bước 1: Do hệ số a = 1 > 0, BPT luôn đúng với mọi x ∈ ℝ ⇔ Δ' < 0.\nBước 2: Tính Δ' = (m - 1)² - (m + 5) = m² - 3m - 4 < 0.\nBước 3: Phân tích (m + 1)(m - 4) < 0 ⇔ -1 < m < 4."
  },
  {
    "id": "M10_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Dấu tam thức bậc hai và bất phương trình bậc hai",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm tất cả giá trị của tham số m để (m - 1)x² - 2(m - 1)x + m + 2 ≥ 0 với mọi x ∈ ℝ.",
    "options": [
      "m > 1",
      "-2 ≤ m ≤ 1",
      "m ≥ 1",
      "m ≥ -2"
    ],
    "correctIndex": 2,
    "hint": "Đừng quên xét trường hợp riêng m = 1 (khi đó BPT suy biến thành hằng số)!",
    "explanation": "Bước 1: Trường hợp 1: m = 1 ⇒ BPT thành 3 ≥ 0 (luôn đúng với mọi x ∈ ℝ), nhận m = 1.\nBước 2: Trường hợp 2: m ≠ 1, cần a = m - 1 > 0 và Δ' = (m - 1)² - (m - 1)(m + 2) ≤ 0.\nBước 3: Rút gọn Δ' = (m - 1)(-3) ≤ 0 đúng với mọi m > 1. Hợp hai trường hợp được m ≥ 1."
  },
  {
    "id": "M10_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc hai",
    "category": "application",
    "difficulty": "easy",
    "question": "Số nghiệm của phương trình √(x² - 2x + 3) = √(x + 1) là:",
    "options": [
      "0",
      "3",
      "1",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Bình phương hai vế rồi thử lại nghiệm vào biểu thức dưới căn.",
    "explanation": "Bước 1: Bình phương hai vế: x² - 2x + 3 = x + 1 ⇔ x² - 3x + 2 = 0.\nBước 2: Giải ra x = 1 hoặc x = 2.\nBước 3: Thử lại: cả x = 1 (√2 = √2) và x = 2 (√3 = √3) đều thỏa mãn. Vậy có 2 nghiệm."
  },
  {
    "id": "M10_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc hai",
    "category": "application",
    "difficulty": "easy",
    "question": "Nghiệm của phương trình √(2x + 3) = x là:",
    "options": [
      "Vô nghiệm",
      "x = -1 và x = 3",
      "x = 3",
      "x = -1"
    ],
    "correctIndex": 2,
    "hint": "Điều kiện vế phải x ≥ 0 trước khi bình phương.",
    "explanation": "Bước 1: Đặt điều kiện x ≥ 0.\nBước 2: Bình phương hai vế: 2x + 3 = x² ⇔ x² - 2x - 3 = 0 ⇔ x = 3 hoặc x = -1.\nBước 3: Đối chiếu điều kiện x ≥ 0, loại x = -1, nhận duy nhất x = 3."
  },
  {
    "id": "M10_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Tổng các nghiệm của phương trình √(2x² - 3x + 1) = √(x² + 2x - 5) là:",
    "options": [
      "4",
      "5",
      "3",
      "2"
    ],
    "correctIndex": 1,
    "hint": "Giải phương trình bậc hai sau khi bình phương rồi kiểm tra điều kiện biểu thức trong căn ≥ 0.",
    "explanation": "Bước 1: Bình phương hai vế: 2x² - 3x + 1 = x² + 2x - 5 ⇔ x² - 5x + 6 = 0.\nBước 2: Giải được x = 2 hoặc x = 3.\nBước 3: Thử lại vào x² + 2x - 5: tại x = 2 được 4 + 4 - 5 = 3 > 0 (nhận); tại x = 3 được 9 + 6 - 5 = 10 > 0 (nhận). Tổng = 2 + 3 = 5."
  },
  {
    "id": "M10_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Tập nghiệm của phương trình √(x² + 3x - 4) = x + 2 là:",
    "options": [
      "{8}",
      "{-8}",
      "∅",
      "{2}"
    ],
    "correctIndex": 2,
    "hint": "Chú ý điều kiện x + 2 ≥ 0 sau khi giải ra x.",
    "explanation": "Bước 1: Điều kiện: x + 2 ≥ 0 ⇔ x ≥ -2.\nBước 2: Bình phương hai vế: x² + 3x - 4 = x² + 4x + 4 ⇔ -x = 8 ⇔ x = -8.\nBước 3: Vì x = -8 < -2 nên loại. Vậy phương trình vô nghiệm (S = ∅)."
  },
  {
    "id": "M10_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương trình √(3x² - 6x + 4) = 2x - 1 có nghiệm là:",
    "options": [
      "x = 3",
      "x = 1",
      "x = 1 và x = -3",
      "x = -3"
    ],
    "correctIndex": 1,
    "hint": "Điều kiện 2x - 1 ≥ 0 ⇔ x ≥ 1/2.",
    "explanation": "Bước 1: Điều kiện: x ≥ 1/2.\nBước 2: Bình phương hai vế: 3x² - 6x + 4 = 4x² - 4x + 1 ⇔ x² + 2x - 3 = 0 ⇔ x = 1 hoặc x = -3.\nBước 3: Đối chiếu điều kiện x ≥ 1/2: loại x = -3, nhận x = 1 (thử lại hai vế đều bằng 1). Vậy nghiệm là x = 1."
  },
  {
    "id": "M10_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Tổng tất cả các nghiệm của phương trình √(x² - 4x + 12) = x + 2 là:",
    "options": [
      "1",
      "3",
      "2",
      "-1"
    ],
    "correctIndex": 0,
    "hint": "Bình phương hai vế và chú ý rút gọn x².",
    "explanation": "Bước 1: Điều kiện: x ≥ -2.\nBước 2: Bình phương hai vế: x² - 4x + 12 = x² + 4x + 4 ⇔ 8x = 8 ⇔ x = 1.\nBước 3: Kiểm tra: x = 1 ≥ -2, hai vế đều bằng √9 = 3. Vậy chỉ có 1 nghiệm x = 1, tổng bằng 1."
  },
  {
    "id": "M10_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Số nghiệm thực của phương trình √(x² - 5x + 4) = √(-x² + 5x - 4) là:",
    "options": [
      "Vô số",
      "0",
      "2",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Biểu thức dưới hai căn đối nhau nên bắt buộc cả hai cùng bằng 0.",
    "explanation": "Bước 1: Điều kiện để cả hai căn có nghĩa: x² - 5x + 4 ≥ 0 và -(x² - 5x + 4) ≥ 0.\nBước 2: Điều này tương đương x² - 5x + 4 = 0.\nBước 3: Giải được x = 1 hoặc x = 4 (cả hai đều làm 2 vế bằng 0). Có 2 nghiệm."
  },
  {
    "id": "M10_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Tập nghiệm của phương trình √(2x² - 5x + 2) = x - 1 là:",
    "options": [
      "∅",
      "{(3 - √5)/2; (3 + √5)/2}",
      "{(3 - √5)/2}",
      "{(3 + √5)/2}"
    ],
    "correctIndex": 3,
    "hint": "Bình phương hai vế được x² - 3x + 1 = 0 rồi lọc điều kiện x ≥ 1.",
    "explanation": "Bước 1: Điều kiện: x ≥ 1.\nBước 2: Bình phương hai vế: 2x² - 5x + 2 = x² - 2x + 1 ⇔ x² - 3x + 1 = 0.\nBước 3: Giải được x = (3 ± √5)/2. Vì (3 - √5)/2 ≈ 0,38 < 1 (loại), còn (3 + √5)/2 ≈ 2,62 ≥ 1 (nhận)."
  },
  {
    "id": "M10_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc hai",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giải phương trình √(x² + x + 1) = x² + x - 1. Số nghiệm thực của phương trình là:",
    "options": [
      "0",
      "2",
      "4",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Đặt ẩn phụ t = √(x² + x + 1) ≥ 0 ⇒ x² + x - 1 = t² - 2.",
    "explanation": "Bước 1: Đặt t = √(x² + x + 1) ≥ √3/2 > 0 ⇒ phương trình trở thành t = t² - 2 ⇔ t² - t - 2 = 0.\nBước 2: Giải ra t = 2 (nhận) hoặc t = -1 (loại).\nBước 3: Với t = 2: x² + x + 1 = 4 ⇔ x² + x - 3 = 0 có Δ = 1 + 12 = 13 > 0 nên có 2 nghiệm phân biệt."
  },
  {
    "id": "M10_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc hai",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tích các nghiệm của phương trình (x - 1)√(x² - 4) = 0 là:",
    "options": [
      "4",
      "-4",
      "-2",
      "0"
    ],
    "correctIndex": 1,
    "hint": "Đừng quên kiểm tra điều kiện xác định x² - 4 ≥ 0 đối với nghiệm x = 1!",
    "explanation": "Bước 1: Điều kiện xác định: x² - 4 ≥ 0 ⇔ x ≤ -2 hoặc x ≥ 2.\nBước 2: Giải tích bằng 0: x = 1 (loại vì không thỏa mãn điều kiện) hoặc x = ±2 (nhận).\nBước 3: Tích các nghiệm nhận được là (-2)·2 = -4."
  },
  {
    "id": "M10_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Giá trị lượng giác của một góc từ 0° đến 180°",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với mọi góc α thỏa mãn 90° < α < 180° (góc tù), khẳng định nào sau đây ĐÚNG?",
    "options": [
      "tan α > 0 và cot α > 0.",
      "sin α > 0 và cos α > 0.",
      "sin α < 0 và cos α < 0.",
      "sin α > 0 và cos α < 0."
    ],
    "correctIndex": 3,
    "hint": "Trên nửa đường tròn đơn vị, góc tù nằm ở góc phần tư thứ II (x < 0, y > 0).",
    "explanation": "Bước 1: Điểm M(cos α; sin α) của góc tù α nằm ở góc phần tư thứ II.\nBước 2: Trong góc phần tư thứ II, hoành độ âm (cos α < 0) và tung độ dương (sin α > 0).\nBước 3: Do đó tan α = sin α / cos α < 0 và cot α < 0."
  },
  {
    "id": "M10_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Giá trị lượng giác của một góc từ 0° đến 180°",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giá trị của cos 120° bằng:",
    "options": [
      "-√3/2",
      "-1/2",
      "√3/2",
      "1/2"
    ],
    "correctIndex": 1,
    "hint": "Dùng công thức hai góc bù nhau: cos(180° - α) = -cos α.",
    "explanation": "Bước 1: Ta có 120° = 180° - 60°.\nBước 2: Áp dụng cos(180° - 60°) = -cos 60°.\nBước 3: Vì cos 60° = 1/2 nên cos 120° = -1/2."
  },
  {
    "id": "M10_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Giá trị lượng giác của một góc từ 0° đến 180°",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giá trị của biểu thức A = sin 30° + cos 60° + tan 45° là:",
    "options": [
      "√3",
      "2",
      "1",
      "3/2"
    ],
    "correctIndex": 1,
    "hint": "Thay các giá trị lượng giác đặc biệt: sin 30° = cos 60° = 1/2, tan 45° = 1.",
    "explanation": "Bước 1: Xác định từng giá trị: sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1.\nBước 2: Cộng lại: A = 1/2 + 1/2 + 1.\nBước 3: Kết quả A = 2."
  },
  {
    "id": "M10_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Giá trị lượng giác của một góc từ 0° đến 180°",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho sin α = 3/5 với 90° < α < 180°. Giá trị của cos α là:",
    "options": [
      "4/5",
      "-2/5",
      "-4/5",
      "2/5"
    ],
    "correctIndex": 2,
    "hint": "Dùng sin²α + cos²α = 1 và chú ý góc tù có cos α < 0.",
    "explanation": "Bước 1: Từ sin²α + cos²α = 1 ⇒ cos²α = 1 - (3/5)² = 1 - 9/25 = 16/25.\nBước 2: Suy ra cos α = ±4/5.\nBước 3: Vì 90° < α < 180° nên cos α < 0 ⇒ cos α = -4/5."
  },
  {
    "id": "M10_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Giá trị lượng giác của một góc từ 0° đến 180°",
    "category": "application",
    "difficulty": "medium",
    "question": "Rút gọn biểu thức B = sin²10° + sin²20° + sin²70° + sin²80°:",
    "options": [
      "2",
      "4",
      "0",
      "1"
    ],
    "correctIndex": 0,
    "hint": "Hai góc phụ nhau thì sin(90° - α) = cos α.",
    "explanation": "Bước 1: Áp dụng góc phụ nhau: sin 70° = cos 20° và sin 80° = cos 10°.\nBước 2: Nhóm cặp: B = (sin²10° + cos²10°) + (sin²20° + cos²20°).\nBước 3: Mỗi ngoặc bằng 1 nên B = 1 + 1 = 2."
  },
  {
    "id": "M10_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Giá trị lượng giác của một góc từ 0° đến 180°",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tan α = 2. Giá trị của biểu thức P = (3 sin α - cos α)/(sin α + 2 cos α) là:",
    "options": [
      "5/3",
      "7/4",
      "1",
      "5/4"
    ],
    "correctIndex": 3,
    "hint": "Chia cả tử và mẫu cho cos α (khác 0) để đưa về tan α.",
    "explanation": "Bước 1: Vì tan α = 2 nên cos α ≠ 0. Chia cả tử và mẫu của P cho cos α.\nBước 2: Thu được P = (3 tan α - 1)/(tan α + 2).\nBước 3: Thay tan α = 2: P = (3·2 - 1)/(2 + 2) = 5/4."
  },
  {
    "id": "M10_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Giá trị lượng giác của một góc từ 0° đến 180°",
    "category": "application",
    "difficulty": "medium",
    "question": "Giá trị của cos 150° + sin 135° - tan 135° là:",
    "options": [
      "(2 + √2 - √3)/2",
      "(√3 - √2)/2",
      "(-2 + √2 - √3)/2",
      "(√2 - √3)/2"
    ],
    "correctIndex": 0,
    "hint": "cos 150° = -√3/2, sin 135° = √2/2, tan 135° = -1.",
    "explanation": "Bước 1: Tính từng giá trị: cos 150° = -cos 30° = -√3/2; sin 135° = sin 45° = √2/2; tan 135° = -tan 45° = -1.\nBước 2: Thay vào biểu thức: -√3/2 + √2/2 - (-1) = 1 + √2/2 - √3/2.\nBước 3: Quy đồng mẫu 2 được (2 + √2 - √3)/2."
  },
  {
    "id": "M10_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Giá trị lượng giác của một góc từ 0° đến 180°",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho cot α = -3 (0° < α < 180°). Giá trị của sin α bằng:",
    "options": [
      "3/√10",
      "-3/√10",
      "-1/√10",
      "1/√10"
    ],
    "correctIndex": 3,
    "hint": "Dùng công thức 1 + cot²α = 1/sin²α và nhớ sin α > 0 với 0° < α < 180°.",
    "explanation": "Bước 1: Áp dụng 1 + cot²α = 1/sin²α ⇒ 1/sin²α = 1 + (-3)² = 10.\nBước 2: Suy ra sin²α = 1/10.\nBước 3: Vì 0° < α < 180° nên sin α > 0 ⇒ sin α = 1/√10."
  },
  {
    "id": "M10_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Giá trị lượng giác của một góc từ 0° đến 180°",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho sin α + cos α = 1/2 (với 0° < α < 180°). Giá trị của tích sin α · cos α bằng:",
    "options": [
      "-1/4",
      "3/8",
      "-3/8",
      "-5/8"
    ],
    "correctIndex": 2,
    "hint": "Bình phương hai vế của sin α + cos α = 1/2.",
    "explanation": "Bước 1: Bình phương hai vế: (sin α + cos α)² = 1/4.\nBước 2: Khai triển: sin²α + cos²α + 2 sin α · cos α = 1/4 ⇔ 1 + 2 sin α · cos α = 1/4.\nBước 3: Giải ra 2 sin α · cos α = -3/4 ⇒ sin α · cos α = -3/8."
  },
  {
    "id": "M10_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Giá trị lượng giác của một góc từ 0° đến 180°",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong tam giác ABC bất kì, đẳng thức nào sau đây luôn ĐÚNG?",
    "options": [
      "cos(A + B) = cos C",
      "tan(A + B) = tan C",
      "cos(A + B) = -cos C",
      "sin(A + B) = -sin C"
    ],
    "correctIndex": 2,
    "hint": "Trong tam giác ABC, A + B = 180° - C.",
    "explanation": "Bước 1: Vì A + B + C = 180° nên A + B và C là hai góc bù nhau (A + B = 180° - C).\nBước 2: Theo tính chất hai góc bù nhau: sin(A + B) = sin C và cos(A + B) = -cos C.\nBước 3: Do đó đẳng thức đúng là cos(A + B) = -cos C."
  },
  {
    "id": "M10_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Định lí côsin, định lí sin và giải tam giác",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho tam giác ABC có b = 7, c = 5 và góc A = 60°. Độ dài cạnh a bằng:",
    "options": [
      "√49",
      "√109",
      "6",
      "√39"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng định lí côsin: a² = b² + c² - 2bc·cos A.",
    "explanation": "Bước 1: Theo định lí côsin: a² = b² + c² - 2bc·cos A.\nBước 2: Thay số: a² = 7² + 5² - 2·7·5·cos 60° = 49 + 25 - 70·(1/2) = 74 - 35 = 39.\nBước 3: Vậy a = √39."
  },
  {
    "id": "M10_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Định lí côsin, định lí sin và giải tam giác",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho tam giác ABC có cạnh a = 10 và góc A = 30°. Bán kính đường tròn ngoại tiếp R của tam giác ABC là:",
    "options": [
      "20",
      "5",
      "5√3",
      "10"
    ],
    "correctIndex": 3,
    "hint": "Định lí sin: a / sin A = 2R.",
    "explanation": "Bước 1: Áp dụng định lí sin: 2R = a / sin A.\nBước 2: Thay số: 2R = 10 / sin 30° = 10 / (1/2) = 20.\nBước 3: Suy ra R = 10."
  },
  {
    "id": "M10_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Định lí côsin, định lí sin và giải tam giác",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho tam giác ABC có ba cạnh a = 5, b = 7, c = 8. Số đo góc B bằng:",
    "options": [
      "30°",
      "120°",
      "45°",
      "60°"
    ],
    "correctIndex": 3,
    "hint": "Dùng công thức cos B = (a² + c² - b²) / (2ac).",
    "explanation": "Bước 1: Áp dụng hệ quả định lí côsin: cos B = (a² + c² - b²) / (2ac).\nBước 2: Thay số: cos B = (5² + 8² - 7²) / (2·5·8) = (25 + 64 - 49) / 80 = 40/80 = 1/2.\nBước 3: Vì 0° < B < 180° nên góc B = 60°."
  },
  {
    "id": "M10_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Định lí côsin, định lí sin và giải tam giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC có a = 3, b = 5, c = 7. Góc lớn nhất của tam giác ABC có số đo là:",
    "options": [
      "90°",
      "150°",
      "120°",
      "135°"
    ],
    "correctIndex": 2,
    "hint": "Góc lớn nhất đối diện cạnh lớn nhất (c = 7).",
    "explanation": "Bước 1: Vì c = 7 lớn nhất nên góc C là góc lớn nhất.\nBước 2: Tính cos C = (a² + b² - c²) / (2ab) = (9 + 25 - 49) / (2·3·5) = -15/30 = -1/2.\nBước 3: Suy ra góc C = 120°."
  },
  {
    "id": "M10_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Định lí côsin, định lí sin và giải tam giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC có góc B = 45°, góc C = 75° và cạnh b = 6. Độ dài cạnh a bằng:",
    "options": [
      "6√2",
      "3√3",
      "4√3",
      "3√6"
    ],
    "correctIndex": 3,
    "hint": "Tìm góc A trước rồi dùng định lí sin: a / sin A = b / sin B.",
    "explanation": "Bước 1: Tính góc A = 180° - 45° - 75° = 60°.\nBước 2: Áp dụng định lí sin: a / sin A = b / sin B ⇒ a = b·sin 60° / sin 45°.\nBước 3: Thay số: a = 6·(√3/2) / (√2/2) = 6√3/√2 = 3√6."
  },
  {
    "id": "M10_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Định lí côsin, định lí sin và giải tam giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC có a = 6, b = 8, c = 10. Độ dài đường trung tuyến m_c ứng với cạnh c bằng:",
    "options": [
      "6",
      "5",
      "4",
      "√41"
    ],
    "correctIndex": 1,
    "hint": "Nhận xét bộ ba (6, 8, 10) tạo tam giác vuông tại C, trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền!",
    "explanation": "Bước 1: Kiểm tra: 6² + 8² = 36 + 64 = 100 = 10² nên tam giác ABC vuông tại C.\nBước 2: Áp dụng tính chất đường trung tuyến ứng với cạnh huyền (hoặc công thức m_c² = (2a²+2b²-c²)/4).\nBước 3: m_c = c/2 = 10/2 = 5."
  },
  {
    "id": "M10_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Định lí côsin, định lí sin và giải tam giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC có b = 6, c = 8 và góc A = 120°. Độ dài cạnh a bằng:",
    "options": [
      "2√37",
      "2√13",
      "14",
      "10"
    ],
    "correctIndex": 0,
    "hint": "Nhớ cos 120° = -1/2 (dấu trừ nhân dấu trừ thành dấu cộng).",
    "explanation": "Bước 1: Áp dụng định lí côsin: a² = b² + c² - 2bc·cos 120°.\nBước 2: Thay số: a² = 36 + 64 - 2·6·8·(-1/2) = 100 + 48 = 148.\nBước 3: Khai căn: a = √148 = 2√37."
  },
  {
    "id": "M10_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Định lí côsin, định lí sin và giải tam giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC có a = 8, b = 10, c = 12. Độ dài đường trung tuyến m_a ứng với cạnh a là:",
    "options": [
      "2√26",
      "√100",
      "√106",
      "√122"
    ],
    "correctIndex": 2,
    "hint": "Công thức đường trung tuyến: m_a² = (2b² + 2c² - a²) / 4.",
    "explanation": "Bước 1: Áp dụng công thức đường trung tuyến: m_a² = (2b² + 2c² - a²) / 4.\nBước 2: Thay số: m_a² = (2·100 + 2·144 - 64) / 4 = (200 + 288 - 64) / 4 = 424/4 = 106.\nBước 3: Vậy m_a = √106."
  },
  {
    "id": "M10_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Định lí côsin, định lí sin và giải tam giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho tam giác ABC thỏa mãn điều kiện a² = b² + c² + bc. Số đo góc A là:",
    "options": [
      "150°",
      "135°",
      "60°",
      "120°"
    ],
    "correctIndex": 3,
    "hint": "So sánh với định lí côsin a² = b² + c² - 2bc·cos A.",
    "explanation": "Bước 1: Từ định lí côsin: a² = b² + c² - 2bc·cos A.\nBước 2: So sánh với giả thiết a² = b² + c² + bc suy ra -2bc·cos A = bc.\nBước 3: Chia hai vế cho -2bc được cos A = -1/2 ⇒ góc A = 120°."
  },
  {
    "id": "M10_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Định lí côsin, định lí sin và giải tam giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho tam giác ABC có R = 6, góc A = 60° và góc B = 45°. Tỉ số a/b bằng:",
    "options": [
      "2/√6",
      "√2/√3",
      "√3",
      "√6/2"
    ],
    "correctIndex": 3,
    "hint": "Từ định lí sin: a/b = sin A / sin B.",
    "explanation": "Bước 1: Áp dụng định lí sin: a = 2R·sin A và b = 2R·sin B.\nBước 2: Suy ra a/b = sin 60° / sin 45° = (√3/2) / (√2/2) = √3/√2.\nBước 3: Trục căn thức ở mẫu: √3/√2 = √6/2."
  },
  {
    "id": "M10_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Diện tích tam giác và ứng dụng đo đạc thực tế",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho tam giác ABC có a = 6, b = 8 và góc C = 30°. Diện tích tam giác ABC bằng:",
    "options": [
      "12√3",
      "24",
      "12",
      "48"
    ],
    "correctIndex": 2,
    "hint": "Dùng công thức S = (1/2)ab·sin C.",
    "explanation": "Bước 1: Áp dụng công thức S = (1/2)·a·b·sin C.\nBước 2: Thay số: S = (1/2)·6·8·sin 30° = 24·(1/2).\nBước 3: Kết quả S = 12."
  },
  {
    "id": "M10_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Diện tích tam giác và ứng dụng đo đạc thực tế",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho tam giác ABC có ba cạnh a = 13, b = 14, c = 15. Diện tích tam giác ABC tính theo công thức Heron là:",
    "options": [
      "96",
      "70",
      "84",
      "42"
    ],
    "correctIndex": 2,
    "hint": "Tính nửa chu vi p = (a + b + c)/2 = 21.",
    "explanation": "Bước 1: Tính nửa chu vi p = (13 + 14 + 15)/2 = 21.\nBước 2: Áp dụng công thức Heron: S = √[p(p - a)(p - b)(p - c)] = √(21·8·7·6).\nBước 3: Tính 21·8·7·6 = 7056 ⇒ S = √7056 = 84."
  },
  {
    "id": "M10_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Diện tích tam giác và ứng dụng đo đạc thực tế",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC có ba cạnh a = 13, b = 14, c = 15 (biết diện tích S = 84). Bán kính đường tròn nội tiếp r bằng:",
    "options": [
      "5",
      "3",
      "4",
      "8,125"
    ],
    "correctIndex": 2,
    "hint": "Dùng công thức S = p·r ⇒ r = S/p.",
    "explanation": "Bước 1: Tính nửa chu vi p = (13 + 14 + 15)/2 = 21.\nBước 2: Từ công thức S = p·r suy ra r = S / p = 84 / 21.\nBước 3: Kết quả r = 4."
  },
  {
    "id": "M10_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Diện tích tam giác và ứng dụng đo đạc thực tế",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC có diện tích S = 24 và cạnh đáy a = 8. Độ dài đường cao h_a tương ứng với cạnh a là:",
    "options": [
      "12",
      "3",
      "8",
      "6"
    ],
    "correctIndex": 3,
    "hint": "S = (1/2)·a·h_a.",
    "explanation": "Bước 1: Áp dụng công thức S = (1/2)·a·h_a.\nBước 2: Suy ra h_a = 2S / a = 2·24 / 8.\nBước 3: Tính được h_a = 6."
  },
  {
    "id": "M10_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Diện tích tam giác và ứng dụng đo đạc thực tế",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác đều ABC cạnh a = 6. Diện tích của tam giác ABC là:",
    "options": [
      "18√3",
      "6√3",
      "9√3",
      "9"
    ],
    "correctIndex": 2,
    "hint": "S = (a²√3)/4.",
    "explanation": "Bước 1: Áp dụng công thức diện tích tam giác đều S = (a²√3)/4.\nBước 2: Thay a = 6: S = (36√3)/4.\nBước 3: Rút gọn được S = 9√3."
  },
  {
    "id": "M10_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Diện tích tam giác và ứng dụng đo đạc thực tế",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC có a = 5, b = 12, c = 13. Bán kính đường tròn ngoại tiếp R và nội tiếp r lần lượt là:",
    "options": [
      "R = 6,5 và r = 3",
      "R = 6 và r = 2,5",
      "R = 6,5 và r = 2",
      "R = 5 và r = 2"
    ],
    "correctIndex": 2,
    "hint": "5² + 12² = 13² nên tam giác vuông tại C.",
    "explanation": "Bước 1: Vì 5² + 12² = 13² nên tam giác vuông tại C, suy ra R = c/2 = 13/2 = 6,5.\nBước 2: Diện tích S = (1/2)·5·12 = 30; nửa chu vi p = (5 + 12 + 13)/2 = 15.\nBước 3: Bán kính nội tiếp r = S/p = 30/15 = 2."
  },
  {
    "id": "M10_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Diện tích tam giác và ứng dụng đo đạc thực tế",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ một điểm A trên mặt đất cách chân tháp 30 m, người ta nhìn thấy đỉnh tháp dưới góc nâng 60°. Bỏ qua chiều cao người quan sát, chiều cao của tháp bằng:",
    "options": [
      "15√3 m",
      "10√3 m",
      "60 m",
      "30√3 m"
    ],
    "correctIndex": 3,
    "hint": "h = d·tan 60°.",
    "explanation": "Bước 1: Xét tam giác vuông tạo bởi khoảng cách ngang d = 30 m và chiều cao tháp h.\nBước 2: Ta có tan 60° = h / d ⇒ h = 30·tan 60°.\nBước 3: Vì tan 60° = √3 nên h = 30√3 m."
  },
  {
    "id": "M10_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Diện tích tam giác và ứng dụng đo đạc thực tế",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC có a = 7, b = 8, c = 9. Diện tích của tam giác ABC là:",
    "options": [
      "24√5",
      "6√5",
      "18√2",
      "12√5"
    ],
    "correctIndex": 3,
    "hint": "p = 12, dùng Heron √(12·5·4·3).",
    "explanation": "Bước 1: Nửa chu vi p = (7 + 8 + 9)/2 = 12.\nBước 2: S = √[12·(12 - 7)·(12 - 8)·(12 - 9)] = √(12·5·4·3) = √720.\nBước 3: Tách √720 = √(144·5) = 12√5."
  },
  {
    "id": "M10_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Diện tích tam giác và ứng dụng đo đạc thực tế",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai tàu thủy xuất phát cùng lúc từ bến O đi theo hai hướng tạo với nhau góc 60°. Tàu thứ nhất chạy tốc độ 20 km/h, tàu thứ hai chạy tốc độ 30 km/h. Sau 2 giờ, hai tàu cách nhau bao xa?",
    "options": [
      "40 km",
      "50 km",
      "10√7 km",
      "20√7 km"
    ],
    "correctIndex": 3,
    "hint": "Tính quãng đường mỗi tàu sau 2 giờ (40 km và 60 km) rồi áp dụng định lí côsin.",
    "explanation": "Bước 1: Sau 2 giờ: OA = 20·2 = 40 km, OB = 30·2 = 60 km, góc AOB = 60°.\nBước 2: Áp dụng định lí côsin: AB² = 40² + 60² - 2·40·60·cos 60° = 1600 + 3600 - 2400 = 2800.\nBước 3: Suy ra AB = √2800 = 20√7 km."
  },
  {
    "id": "M10_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Diện tích tam giác và ứng dụng đo đạc thực tế",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để đo chiều cao h của một ngọn núi, người ta chọn hai điểm A, B thẳng hàng với chân núi H (B nằm giữa A và H) cách nhau 100 m. Góc nâng từ A là 30° và từ B là 45°. Chiều cao h của ngọn núi (làm tròn đến hàng đơn vị) xấp xỉ:",
    "options": [
      "137 m",
      "150 m",
      "173 m",
      "120 m"
    ],
    "correctIndex": 0,
    "hint": "BH = h (do góc 45°) và AH = h·√3 (do góc 30°); hiệu AH - BH = 100.",
    "explanation": "Bước 1: Trong tam giác vuông BHC có góc 45° ⇒ BH = h. Trong tam giác vuông AHC có góc 30° ⇒ AH = h/tan 30° = h√3.\nBước 2: Vì AB = AH - BH = 100 ⇒ h(√3 - 1) = 100.\nBước 3: Tính h = 100/(√3 - 1) = 50(√3 + 1) ≈ 50·2,732 ≈ 137 m."
  },
  {
    "id": "M10_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp Học kì I Toán 10",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tập xác định của hàm số y = √(x - 1) + 1/(x - 3) là:",
    "options": [
      "[1; +∞) \\ {3}",
      "[1; 3)",
      "(1; +∞) \\ {3}",
      "ℝ \\ {3}"
    ],
    "correctIndex": 0,
    "hint": "Kết hợp x ≥ 1 và x ≠ 3.",
    "explanation": "Bước 1: Điều kiện dưới căn: x - 1 ≥ 0 ⇔ x ≥ 1.\nBước 2: Điều kiện mẫu khác 0: x - 3 ≠ 0 ⇔ x ≠ 3.\nBước 3: Vậy tập xác định D = [1; +∞) \\ {3}."
  },
  {
    "id": "M10_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp Học kì I Toán 10",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tọa độ đỉnh của parabol y = -x² + 6x - 5 là:",
    "options": [
      "(6; -5)",
      "(3; -4)",
      "(-3; -32)",
      "(3; 4)"
    ],
    "correctIndex": 3,
    "hint": "x_I = -b/(2a) = 3.",
    "explanation": "Bước 1: Tính hoành độ đỉnh x_I = -6/(2·(-1)) = 3.\nBước 2: Thay vào hàm số: y_I = -3² + 6(3) - 5 = -9 + 18 - 5 = 4.\nBước 3: Vậy đỉnh parabol là (3; 4)."
  },
  {
    "id": "M10_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp Học kì I Toán 10",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tập nghiệm của bất phương trình x² - 7x + 12 < 0 là:",
    "options": [
      "(3; 4)",
      "(-∞; 3) ∪ (4; +∞)",
      "(-4; -3)",
      "[3; 4]"
    ],
    "correctIndex": 0,
    "hint": "Phương trình x² - 7x + 12 = 0 có nghiệm 3 và 4.",
    "explanation": "Bước 1: Phân tích x² - 7x + 12 = (x - 3)(x - 4).\nBước 2: Do a = 1 > 0, tam thức âm trong khoảng giữa hai nghiệm.\nBước 3: Vậy tập nghiệm là (3; 4)."
  },
  {
    "id": "M10_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp Học kì I Toán 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho cos α = -3/5 (0° < α < 180°). Giá trị của sin α bằng:",
    "options": [
      "16/25",
      "-4/5",
      "2/5",
      "4/5"
    ],
    "correctIndex": 3,
    "hint": "Với mọi α ∈ (0°; 180°), sin α luôn dương.",
    "explanation": "Bước 1: Áp dụng sin²α = 1 - cos²α = 1 - (-3/5)² = 1 - 9/25 = 16/25.\nBước 2: Vì 0° < α < 180° nên sin α > 0.\nBước 3: Khai căn dương thu được sin α = 4/5."
  },
  {
    "id": "M10_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp Học kì I Toán 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho tam giác ABC có a = 4, b = 6 và góc C = 60°. Diện tích tam giác ABC là:",
    "options": [
      "12",
      "12√3",
      "6√3",
      "6"
    ],
    "correctIndex": 2,
    "hint": "S = (1/2)ab·sin C.",
    "explanation": "Bước 1: Áp dụng công thức S = (1/2)·4·6·sin 60°.\nBước 2: Thay sin 60° = √3/2: S = 12·(√3/2).\nBước 3: Kết quả S = 6√3."
  },
  {
    "id": "M10_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp Học kì I Toán 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho hai tập hợp A = [-3; 2) và B = (0; 5]. Tập hợp A ∩ B là:",
    "options": [
      "(0; 2)",
      "(0; 2]",
      "[-3; 5]",
      "[0; 2]"
    ],
    "correctIndex": 0,
    "hint": "Cả hai đầu 0 và 2 đều dùng ngoặc tròn.",
    "explanation": "Bước 1: Đầu trái của giao là max(-3; 0) = 0, không lấy vì 0 ∉ B.\nBước 2: Đầu phải của giao là min(2; 5) = 2, không lấy vì 2 ∉ A.\nBước 3: Vậy A ∩ B = (0; 2)."
  },
  {
    "id": "M10_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp Học kì I Toán 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nghiệm của phương trình √(x² + 2x + 4) = x + 2 là:",
    "options": [
      "x = 0",
      "x = 0 và x = -2",
      "Vô nghiệm",
      "x = -2"
    ],
    "correctIndex": 0,
    "hint": "Điều kiện x ≥ -2 rồi bình phương hai vế.",
    "explanation": "Bước 1: Điều kiện: x + 2 ≥ 0 ⇔ x ≥ -2.\nBước 2: Bình phương hai vế: x² + 2x + 4 = x² + 4x + 4 ⇔ 2x = 0 ⇔ x = 0.\nBước 3: Kiểm tra x = 0 ≥ -2, hai vế đều bằng 2. Vậy nghiệm là x = 0."
  },
  {
    "id": "M10_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp Học kì I Toán 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho tam giác ABC có a = 7, b = 8, c = 5. Giá trị cos A bằng:",
    "options": [
      "1/4",
      "1/2",
      "√3/2",
      "-1/2"
    ],
    "correctIndex": 1,
    "hint": "cos A = (b² + c² - a²)/(2bc).",
    "explanation": "Bước 1: Áp dụng định lí côsin: cos A = (8² + 5² - 7²) / (2·8·5).\nBước 2: Tính tử số: 64 + 25 - 49 = 40; mẫu số: 80.\nBước 3: Vậy cos A = 40/80 = 1/2."
  },
  {
    "id": "M10_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp Học kì I Toán 10",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tìm tất cả giá trị của tham số m để phương trình x² - 2mx + m + 6 = 0 vô nghiệm:",
    "options": [
      "-2 < m < 3",
      "-2 ≤ m ≤ 3",
      "-3 < m < 2",
      "m < -2 hoặc m > 3"
    ],
    "correctIndex": 0,
    "hint": "Phương trình bậc hai vô nghiệm ⇔ Δ' < 0.",
    "explanation": "Bước 1: Tính Δ' = (-m)² - (m + 6) = m² - m - 6.\nBước 2: Điều kiện vô nghiệm: m² - m - 6 < 0 ⇔ (m + 2)(m - 3) < 0.\nBước 3: Giải ra -2 < m < 3."
  },
  {
    "id": "M10_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp Học kì I Toán 10",
    "category": "exam",
    "difficulty": "hard",
    "question": "Giá trị nhỏ nhất của hàm số f(x) = x² - 4x + 7 trên đoạn [0; 3] là:",
    "options": [
      "2",
      "3",
      "7",
      "4"
    ],
    "correctIndex": 1,
    "hint": "Đỉnh x_I = 2 thuộc đoạn [0; 3].",
    "explanation": "Bước 1: Hoành độ đỉnh x_I = 4/2 = 2 ∈ [0; 3].\nBước 2: Tính giá trị: f(0) = 7, f(2) = 4 - 8 + 7 = 3, f(3) = 9 - 12 + 7 = 4.\nBước 3: Giá trị nhỏ nhất là 3 đạt tại x = 2."
  },
  {
    "id": "M10_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm vectơ, cùng phương và bằng nhau",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với ba điểm phân biệt A, B, C, có thể lập được bao nhiêu vectơ khác vectơ-không có điểm đầu và điểm cuối là các điểm đã cho?",
    "options": [
      "6",
      "4",
      "3",
      "9"
    ],
    "correctIndex": 0,
    "hint": "Mỗi cặp điểm phân biệt (A, B) cho 2 vectơ ngược hướng AB→ và BA→.",
    "explanation": "Bước 1: Hai điểm phân biệt tạo ra một cặp vectơ ngược hướng (ví dụ AB→ và BA→).\nBước 2: Liệt kê tất cả: AB→, BA→, AC→, CA→, BC→, CB→.\nBước 3: Đếm được 6 vectơ khác vectơ-không."
  },
  {
    "id": "M10_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm vectơ, cùng phương và bằng nhau",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai vectơ a→ và b→ (khác vectơ-không) bằng nhau khi và chỉ khi:",
    "options": [
      "Chúng cùng phương và có cùng độ dài.",
      "Chúng có cùng độ dài.",
      "Chúng cùng nằm trên một đường thẳng.",
      "Chúng cùng hướng và có cùng độ dài."
    ],
    "correctIndex": 3,
    "hint": "Cùng phương gồm cả cùng hướng và ngược hướng; bằng nhau bắt buộc phải cùng hướng.",
    "explanation": "Bước 1: Theo định nghĩa, hai vectơ bằng nhau nếu chúng cùng hướng và cùng độ dài.\nBước 2: Hai vectơ cùng phương và cùng độ dài vẫn có thể ngược hướng (vectơ đối nhau).\nBước 3: Do đó điều kiện cần và đủ là cùng hướng và cùng độ dài."
  },
  {
    "id": "M10_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm vectơ, cùng phương và bằng nhau",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hình bình hành ABCD. Vectơ nào sau đây bằng vectơ AB→?",
    "options": [
      "DC→",
      "CD→",
      "AD→",
      "BC→"
    ],
    "correctIndex": 0,
    "hint": "Quan sát hướng từ A đến B tương ứng với hướng nào trên cạnh đối diện DC.",
    "explanation": "Bước 1: Trong hình bình hành ABCD, cạnh AB song song và bằng cạnh DC.\nBước 2: Tia AB cùng hướng với tia DC (đều đi từ trái sang phải theo thứ tự đỉnh A-B-C-D).\nBước 3: Vậy AB→ = DC→."
  },
  {
    "id": "M10_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm vectơ, cùng phương và bằng nhau",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vectơ-không (0→) có đặc điểm nào sau đây?",
    "options": [
      "Chỉ cùng phương với chính nó.",
      "Cùng phương và cùng hướng với mọi vectơ, có độ dài bằng 0.",
      "Có độ dài bằng 1.",
      "Không cùng phương với bất kì vectơ nào."
    ],
    "correctIndex": 1,
    "hint": "Đây là quy ước chuẩn của vectơ-không trong chương trình Toán 10.",
    "explanation": "Bước 1: Vectơ-không có điểm đầu trùng điểm cuối nên độ dài bằng 0.\nBước 2: Theo quy ước, vectơ-không cùng phương và cùng hướng với mọi vectơ.\nBước 3: Nhờ quy ước này, mọi vectơ-không đều bằng nhau."
  },
  {
    "id": "M10_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm vectơ, cùng phương và bằng nhau",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình vuông ABCD cạnh a. Độ dài của vectơ AC→ bằng:",
    "options": [
      "2a",
      "a",
      "a√3",
      "a√2"
    ],
    "correctIndex": 3,
    "hint": "Độ dài AC→ chính là độ dài đường chéo AC của hình vuông cạnh a.",
    "explanation": "Bước 1: Xét tam giác vuông ABC tại B với AB = BC = a.\nBước 2: Theo định lí Pythagore: AC² = AB² + BC² = a² + a² = 2a².\nBước 3: Vậy |AC→| = AC = a√2."
  },
  {
    "id": "M10_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm vectơ, cùng phương và bằng nhau",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho lục giác đều ABCDEF tâm O. Có bao nhiêu vectơ khác 0→ và khác OA→ có điểm đầu và cuối là các đỉnh hoặc tâm O và BẰNG vectơ OA→?",
    "options": [
      "2",
      "6",
      "3",
      "4"
    ],
    "correctIndex": 2,
    "hint": "Liệt kê các đoạn song song bằng OA và có cùng hướng từ O đến A.",
    "explanation": "Bước 1: Lục giác đều ABCDEF tâm O được chia thành 6 tam giác đều cạnh bằng R = OA.\nBước 2: Các vectơ khác OA→ cùng hướng và cùng độ dài với OA→ là DO→, CB→ và EF→.\nBước 3: Đếm được đúng 3 vectơ thỏa mãn yêu cầu."
  },
  {
    "id": "M10_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm vectơ, cùng phương và bằng nhau",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho ba điểm thẳng hàng A, B, C sao cho B nằm giữa A và C. Cặp vectơ nào sau đây NGƯỢC HƯỚNG nhau?",
    "options": [
      "AB→ và BC→",
      "BA→ và BC→",
      "CA→ và CB→",
      "AB→ và AC→"
    ],
    "correctIndex": 1,
    "hint": "Từ điểm B nằm giữa, đi về A và đi về C là hai hướng đối ngược nhau.",
    "explanation": "Bước 1: Vì B nằm giữa A và C nên ba điểm thẳng hàng, tất cả các vectơ lập từ chúng đều cùng phương.\nBước 2: Tia BA và tia BC là hai tia đối nhau.\nBước 3: Do đó hai vectơ BA→ và BC→ ngược hướng nhau."
  },
  {
    "id": "M10_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm vectơ, cùng phương và bằng nhau",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho bốn điểm phân biệt A, B, C, D thỏa mãn AB→ = DC→ và không có ba điểm nào thẳng hàng. Tứ giác ABCD là hình gì?",
    "options": [
      "Hình chữ nhật",
      "Hình thoi",
      "Hình bình hành",
      "Hình thang cân"
    ],
    "correctIndex": 2,
    "hint": "AB→ = DC→ cho biết AB // DC và AB = DC.",
    "explanation": "Bước 1: Từ AB→ = DC→ suy ra giá của hai vectơ song song (do không thẳng hàng), tức AB // DC.\nBước 2: Đồng thời độ dài |AB→| = |DC→| ⇔ AB = DC.\nBước 3: Tứ giác có một cặp cạnh đối song song và bằng nhau là hình bình hành."
  },
  {
    "id": "M10_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm vectơ, cùng phương và bằng nhau",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho n điểm phân biệt trên mặt phẳng. Số vectơ khác 0→ tạo bởi n điểm đó là 56. Giá trị của n bằng:",
    "options": [
      "9",
      "10",
      "7",
      "8"
    ],
    "correctIndex": 3,
    "hint": "Số vectơ khác 0→ lập từ n điểm là n(n - 1).",
    "explanation": "Bước 1: Chọn điểm đầu có n cách, chọn điểm cuối khác điểm đầu có n - 1 cách.\nBước 2: Tổng số vectơ khác 0→ là n(n - 1) = 56.\nBước 3: Vì 8·7 = 56 (n ∈ ℕ*) nên n = 8."
  },
  {
    "id": "M10_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm vectơ, cùng phương và bằng nhau",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho tam giác đều ABC cạnh 2a, gọi M là trung điểm cạnh BC. Độ dài của vectơ AM→ bằng:",
    "options": [
      "a",
      "2a",
      "a√3",
      "a√2"
    ],
    "correctIndex": 2,
    "hint": "AM là đường cao của tam giác đều cạnh 2a.",
    "explanation": "Bước 1: Trong tam giác đều ABC, trung tuyến AM đồng thời là đường cao (AM ⊥ BC).\nBước 2: Ta có BM = BC/2 = a và AB = 2a.\nBước 3: Theo Pythagore: AM = √(AB² - BM²) = √(4a² - a²) = a√3."
  },
  {
    "id": "M10_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tổng, hiệu vectơ và tích vectơ với một số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với ba điểm bất kì A, B, C, đẳng thức nào sau đây biểu diễn quy tắc ba điểm (cộng vectơ)?",
    "options": [
      "BA→ + BC→ = AC→",
      "AB→ + BC→ = AC→",
      "AB→ - AC→ = BC→",
      "AB→ + AC→ = BC→"
    ],
    "correctIndex": 1,
    "hint": "Điểm cuối vectơ thứ nhất nối tiếp điểm đầu vectơ thứ hai.",
    "explanation": "Bước 1: Theo quy tắc ba điểm, khi cộng hai vectơ nối tiếp AB→ và BC→.\nBước 2: Ta được vectơ có điểm đầu là A và điểm cuối là C.\nBước 3: Do đó AB→ + BC→ = AC→."
  },
  {
    "id": "M10_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tổng, hiệu vectơ và tích vectơ với một số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với ba điểm bất kì O, A, B, hiệu OB→ - OA→ bằng vectơ nào?",
    "options": [
      "OA→",
      "BA→",
      "AB→",
      "OB→"
    ],
    "correctIndex": 2,
    "hint": "Quy tắc trừ chung gốc O: sau trừ trước.",
    "explanation": "Bước 1: Áp dụng quy tắc hiệu hai vectơ cùng gốc O: OB→ - OA→.\nBước 2: Chuyển thành tổng: OB→ + AO→ = AO→ + OB→.\nBước 3: Theo quy tắc ba điểm thu được AB→."
  },
  {
    "id": "M10_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tổng, hiệu vectơ và tích vectơ với một số",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho I là trung điểm của đoạn thẳng AB và điểm M tùy ý. Đẳng thức nào sau đây luôn ĐÚNG?",
    "options": [
      "MA→ + MB→ = 2MI→",
      "MA→ + MB→ = MI→",
      "IA→ + IB→ = AB→",
      "MA→ - MB→ = 2MI→"
    ],
    "correctIndex": 0,
    "hint": "Dùng tính chất trung điểm IA→ + IB→ = 0→.",
    "explanation": "Bước 1: Chèn điểm I vào vế trái: MA→ + MB→ = (MI→ + IA→) + (MI→ + IB→).\nBước 2: Vì I là trung điểm AB nên IA→ + IB→ = 0→.\nBước 3: Thu gọn được MA→ + MB→ = 2MI→."
  },
  {
    "id": "M10_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tổng, hiệu vectơ và tích vectơ với một số",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho tam giác ABC có trọng tâm G. Với điểm O bất kì, khẳng định nào đúng?",
    "options": [
      "OA→ + OB→ + OC→ = OG→",
      "GA→ + GB→ + GC→ = 3OG→",
      "OA→ + OB→ + OC→ = 0→",
      "OA→ + OB→ + OC→ = 3OG→"
    ],
    "correctIndex": 3,
    "hint": "Chèn điểm G và sử dụng GA→ + GB→ + GC→ = 0→.",
    "explanation": "Bước 1: Chèn G: OA→ + OB→ + OC→ = 3OG→ + (GA→ + GB→ + GC→).\nBước 2: Vì G là trọng tâm tam giác ABC nên GA→ + GB→ + GC→ = 0→.\nBước 3: Vậy OA→ + OB→ + OC→ = 3OG→."
  },
  {
    "id": "M10_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tổng, hiệu vectơ và tích vectơ với một số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình vuông ABCD cạnh a. Độ dài của vectơ tổng AB→ + AD→ bằng:",
    "options": [
      "2a",
      "a",
      "a√2",
      "0"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng quy tắc hình bình hành: AB→ + AD→ = AC→.",
    "explanation": "Bước 1: Theo quy tắc hình bình hành (hình vuông là trường hợp đặc biệt): AB→ + AD→ = AC→.\nBước 2: Do đó |AB→ + AD→| = |AC→| = AC.\nBước 3: Đường chéo hình vuông cạnh a có độ dài AC = a√2."
  },
  {
    "id": "M10_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tổng, hiệu vectơ và tích vectơ với một số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hình chữ nhật ABCD có AB = 6 và AD = 8. Độ dài của vectơ AB→ - AD→ là:",
    "options": [
      "2√7",
      "10",
      "14",
      "2"
    ],
    "correctIndex": 1,
    "hint": "Quy tắc trừ: AB→ - AD→ = DB→.",
    "explanation": "Bước 1: Áp dụng quy tắc trừ chung gốc A: AB→ - AD→ = DB→.\nBước 2: Độ dài |DB→| = DB là đường chéo của hình chữ nhật.\nBước 3: Theo Pythagore: DB = √(AB² + AD²) = √(6² + 8²) = √100 = 10."
  },
  {
    "id": "M10_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tổng, hiệu vectơ và tích vectơ với một số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho đoạn thẳng AB và điểm M thỏa mãn 2MA→ + 3MB→ = 0→. Khi đó tỉ số MA/MB bằng:",
    "options": [
      "2/3",
      "3/2",
      "2/5",
      "3/5"
    ],
    "correctIndex": 1,
    "hint": "Từ 2MA→ = -3MB→, lấy độ dài hai vế.",
    "explanation": "Bước 1: Biến đổi: 2MA→ = -3MB→ (M nằm giữa A và B).\nBước 2: Lấy độ dài hai vế: 2·MA = 3·MB.\nBước 3: Suy ra tỉ số MA/MB = 3/2."
  },
  {
    "id": "M10_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tổng, hiệu vectơ và tích vectơ với một số",
    "category": "application",
    "difficulty": "medium",
    "question": "Rút gọn biểu thức vectơ u→ = AB→ + CD→ + BC→ + DE→:",
    "options": [
      "AD→",
      "0→",
      "EA→",
      "AE→"
    ],
    "correctIndex": 3,
    "hint": "Sắp xếp lại thứ tự phép cộng để các điểm đầu – cuối nối tiếp nhau.",
    "explanation": "Bước 1: Giao hoán các số hạng: u→ = (AB→ + BC→) + (CD→ + DE→).\nBước 2: Áp dụng quy tắc ba điểm cho từng ngoặc: u→ = AC→ + CE→.\nBước 3: Tiếp tục áp dụng quy tắc ba điểm: u→ = AE→."
  },
  {
    "id": "M10_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tổng, hiệu vectơ và tích vectơ với một số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho tam giác ABC có M thuộc cạnh BC sao cho BM = 2MC. Biểu diễn vectơ AM→ theo hai vectơ AB→ và AC→:",
    "options": [
      "AM→ = (2/3)AB→ + (1/3)AC→",
      "AM→ = (1/2)AB→ + (1/2)AC→",
      "AM→ = (1/3)AB→ + (2/3)AC→",
      "AM→ = (3/2)AB→ - (1/2)AC→"
    ],
    "correctIndex": 2,
    "hint": "Viết BM→ = (2/3)BC→ = (2/3)(AC→ - AB→).",
    "explanation": "Bước 1: Vì M nằm giữa B, C và BM = 2MC nên BM→ = (2/3)BC→.\nBước 2: Ta có AM→ = AB→ + BM→ = AB→ + (2/3)(AC→ - AB→).\nBước 3: Thu gọn: AM→ = (1 - 2/3)AB→ + (2/3)AC→ = (1/3)AB→ + (2/3)AC→."
  },
  {
    "id": "M10_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tổng, hiệu vectơ và tích vectơ với một số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho tam giác đều ABC cạnh 6, M là trung điểm BC. Giá trị của |AB→ + AC→| bằng:",
    "options": [
      "6",
      "6√3",
      "3√3",
      "12"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng tính chất trung điểm: AB→ + AC→ = 2AM→.",
    "explanation": "Bước 1: Vì M là trung điểm BC nên AB→ + AC→ = 2AM→.\nBước 2: Đường cao tam giác đều cạnh 6 là AM = 6·(√3/2) = 3√3.\nBước 3: Do đó |AB→ + AC→| = 2·AM = 2·3√3 = 6√3."
  },
  {
    "id": "M10_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tọa độ vectơ và các phép toán tọa độ Oxy",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong mặt phẳng Oxy, cho hai điểm A(1; -3) và B(4; 1). Tọa độ vectơ AB→ là:",
    "options": [
      "(5; -2)",
      "(-3; -4)",
      "(3; -2)",
      "(3; 4)"
    ],
    "correctIndex": 3,
    "hint": "AB→ = (x_B - x_A; y_B - y_A).",
    "explanation": "Bước 1: Áp dụng công thức AB→ = (x_B - x_A; y_B - y_A).\nBước 2: Tính hoành độ: 4 - 1 = 3; tung độ: 1 - (-3) = 4.\nBước 3: Vậy AB→ = (3; 4)."
  },
  {
    "id": "M10_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tọa độ vectơ và các phép toán tọa độ Oxy",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong mặt phẳng Oxy, khoảng cách giữa hai điểm A(1; -3) và B(4; 1) bằng:",
    "options": [
      "7",
      "5",
      "√7",
      "25"
    ],
    "correctIndex": 1,
    "hint": "AB = √[(x_B - x_A)² + (y_B - y_A)²].",
    "explanation": "Bước 1: Từ AB→ = (3; 4).\nBước 2: Áp dụng công thức độ dài: AB = √(3² + 4²) = √(9 + 16) = √25.\nBước 3: Vậy AB = 5."
  },
  {
    "id": "M10_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tọa độ vectơ và các phép toán tọa độ Oxy",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong mặt phẳng Oxy, cho hai vectơ u→ = (2; -1) và v→ = (-3; 4). Tọa độ vectơ w→ = 2u→ + v→ là:",
    "options": [
      "(-1; 3)",
      "(1; -2)",
      "(1; 2)",
      "(7; 2)"
    ],
    "correctIndex": 2,
    "hint": "Tính 2u→ = (4; -2) rồi cộng với v→.",
    "explanation": "Bước 1: Tính 2u→ = (2·2; 2·(-1)) = (4; -2).\nBước 2: Cộng với v→ = (-3; 4): (4 + (-3); -2 + 4).\nBước 3: Kết quả w→ = (1; 2)."
  },
  {
    "id": "M10_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tọa độ vectơ và các phép toán tọa độ Oxy",
    "category": "application",
    "difficulty": "easy",
    "question": "Tọa độ trung điểm M của đoạn thẳng AB với A(-2; 5) và B(6; -1) là:",
    "options": [
      "(2; 2)",
      "(2; 3)",
      "(4; 2)",
      "(4; -3)"
    ],
    "correctIndex": 0,
    "hint": "M((x_A + x_B)/2; (y_A + y_B)/2).",
    "explanation": "Bước 1: Hoành độ trung điểm: x_M = (-2 + 6)/2 = 4/2 = 2.\nBước 2: Tung độ trung điểm: y_M = (5 + (-1))/2 = 4/2 = 2.\nBước 3: Vậy M(2; 2)."
  },
  {
    "id": "M10_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tọa độ vectơ và các phép toán tọa độ Oxy",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC có A(1; 2), B(3; -1) và C(5; 5). Tọa độ trọng tâm G của tam giác ABC là:",
    "options": [
      "(9/2; 3)",
      "(3; 2)",
      "(3; 3)",
      "(2; 3)"
    ],
    "correctIndex": 1,
    "hint": "x_G = (x_A + x_B + x_C)/3, y_G = (y_A + y_B + y_C)/3.",
    "explanation": "Bước 1: Hoành độ trọng tâm: x_G = (1 + 3 + 5)/3 = 9/3 = 3.\nBước 2: Tung độ trọng tâm: y_G = (2 + (-1) + 5)/3 = 6/3 = 2.\nBước 3: Vậy G(3; 2)."
  },
  {
    "id": "M10_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tọa độ vectơ và các phép toán tọa độ Oxy",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hai vectơ a→ = (2; -3) và b→ = (-4; m). Tìm m để hai vectơ a→ và b→ cùng phương.",
    "options": [
      "m = -6",
      "m = 3/2",
      "m = -3/2",
      "m = 6"
    ],
    "correctIndex": 3,
    "hint": "Hai vectơ cùng phương khi x₁/x₂ = y₁/y₂ (hoặc x₁y₂ - x₂y₁ = 0).",
    "explanation": "Bước 1: Điều kiện hai vectơ cùng phương: 2·m - (-4)·(-3) = 0.\nBước 2: Giải phương trình: 2m - 12 = 0 ⇔ 2m = 12.\nBước 3: Suy ra m = 6 (khi đó b→ = -2a→)."
  },
  {
    "id": "M10_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tọa độ vectơ và các phép toán tọa độ Oxy",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho ba điểm A(1; 1), B(3; 2), C(2; 5). Tọa độ điểm D sao cho tứ giác ABCD là hình bình hành là:",
    "options": [
      "(0; 4)",
      "(0; 6)",
      "(4; 6)",
      "(2; 4)"
    ],
    "correctIndex": 0,
    "hint": "Tứ giác ABCD là hình bình hành ⇔ AB→ = DC→.",
    "explanation": "Bước 1: Tính AB→ = (3 - 1; 2 - 1) = (2; 1).\nBước 2: Gọi D(x; y), ta có DC→ = (2 - x; 5 - y).\nBước 3: Cho AB→ = DC→ ⇒ 2 - x = 2 ⇒ x = 0 và 5 - y = 1 ⇒ y = 4. Vậy D(0; 4)."
  },
  {
    "id": "M10_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tọa độ vectơ và các phép toán tọa độ Oxy",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho vectơ u→ = (-6; 8). Vectơ đơn vị cùng hướng với u→ là:",
    "options": [
      "(3/5; -4/5)",
      "(-3/4; 1)",
      "(-3/5; 4/5)",
      "(-6/10; -8/10)"
    ],
    "correctIndex": 2,
    "hint": "Chia mỗi tọa độ của u→ cho độ dài |u→| = √[(-6)² + 8²].",
    "explanation": "Bước 1: Tính độ dài |u→| = √(36 + 64) = √100 = 10.\nBước 2: Vectơ đơn vị cùng hướng với u→ là u→ / |u→| = (-6/10; 8/10).\nBước 3: Rút gọn được (-3/5; 4/5)."
  },
  {
    "id": "M10_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tọa độ vectơ và các phép toán tọa độ Oxy",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho ba điểm A(1; 2), B(2; 4), C(m; 10). Tìm m để ba điểm A, B, C thẳng hàng.",
    "options": [
      "m = 5",
      "m = 3",
      "m = 6",
      "m = 4"
    ],
    "correctIndex": 0,
    "hint": "A, B, C thẳng hàng ⇔ AB→ và AC→ cùng phương.",
    "explanation": "Bước 1: Tính AB→ = (1; 2) và AC→ = (m - 1; 8).\nBước 2: Điều kiện cùng phương: 1·8 - 2(m - 1) = 0 ⇔ 8 - 2m + 2 = 0.\nBước 3: Giải ra 2m = 10 ⇒ m = 5."
  },
  {
    "id": "M10_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tọa độ vectơ và các phép toán tọa độ Oxy",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phân tích vectơ w→ = (5; 0) theo hai vectơ a→ = (1; 2) và b→ = (2; -1) dưới dạng w→ = x·a→ + y·b→. Giá trị của x + y bằng:",
    "options": [
      "3",
      "4",
      "1",
      "2"
    ],
    "correctIndex": 0,
    "hint": "Lập hệ phương trình x + 2y = 5 và 2x - y = 0.",
    "explanation": "Bước 1: Từ w→ = xa→ + yb→ có hệ: x + 2y = 5 và 2x - y = 0 (⇒ y = 2x).\nBước 2: Thế y = 2x vào phương trình đầu: x + 4x = 5 ⇔ 5x = 5 ⇒ x = 1.\nBước 3: Suy ra y = 2·1 = 2 ⇒ x + y = 1 + 2 = 3."
  },
  {
    "id": "M10_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tích vô hướng của hai vectơ và góc giữa chúng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong mặt phẳng Oxy, cho u→ = (2; -3) và v→ = (4; 1). Tích vô hướng u→·v→ bằng:",
    "options": [
      "-5",
      "5",
      "8",
      "11"
    ],
    "correctIndex": 1,
    "hint": "u→·v→ = x₁x₂ + y₁y₂.",
    "explanation": "Bước 1: Áp dụng công thức tọa độ: u→·v→ = x₁x₂ + y₁y₂.\nBước 2: Thay số: 2·4 + (-3)·1 = 8 - 3.\nBước 3: Kết quả u→·v→ = 5."
  },
  {
    "id": "M10_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tích vô hướng của hai vectơ và góc giữa chúng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hai vectơ a→ và b→ đều khác 0→ có |a→| = 4, |b→| = 5 và góc (a→, b→) = 60°. Tích vô hướng a→·b→ bằng:",
    "options": [
      "20",
      "-10",
      "10",
      "10√3"
    ],
    "correctIndex": 2,
    "hint": "a→·b→ = |a→|·|b→|·cos(a→, b→).",
    "explanation": "Bước 1: Áp dụng định nghĩa: a→·b→ = 4·5·cos 60°.\nBước 2: Thay cos 60° = 1/2: 20·(1/2).\nBước 3: Kết quả a→·b→ = 10."
  },
  {
    "id": "M10_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tích vô hướng của hai vectơ và góc giữa chúng",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong mặt phẳng Oxy, cho a→ = (3; -2) và b→ = (4; m). Giá trị của m để a→ ⊥ b→ là:",
    "options": [
      "-3/2",
      "6",
      "-6",
      "2/3"
    ],
    "correctIndex": 1,
    "hint": "a→ ⊥ b→ ⇔ a→·b→ = 0.",
    "explanation": "Bước 1: Điều kiện vuông góc: a→·b→ = 0.\nBước 2: Thay tọa độ: 3·4 + (-2)·m = 0 ⇔ 12 - 2m = 0.\nBước 3: Giải ra m = 6."
  },
  {
    "id": "M10_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tích vô hướng của hai vectơ và góc giữa chúng",
    "category": "application",
    "difficulty": "medium",
    "question": "Góc giữa hai vectơ u→ = (1; 0) và v→ = (1; 1) là:",
    "options": [
      "45°",
      "135°",
      "30°",
      "60°"
    ],
    "correctIndex": 0,
    "hint": "Dùng công thức cos(u→, v→) = (u→·v→) / (|u→|·|v→|).",
    "explanation": "Bước 1: Tính u→·v→ = 1·1 + 0·1 = 1; |u→| = 1; |v→| = √(1 + 1) = √2.\nBước 2: Suy ra cos(u→, v→) = 1 / √2 = √2/2.\nBước 3: Vì 0° ≤ (u→, v→) ≤ 180° nên góc bằng 45°."
  },
  {
    "id": "M10_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tích vô hướng của hai vectơ và góc giữa chúng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác đều ABC cạnh a. Tích vô hướng AB→·AC→ bằng:",
    "options": [
      "-a²/2",
      "a²√3/2",
      "a²",
      "a²/2"
    ],
    "correctIndex": 3,
    "hint": "Góc giữa hai vectơ chung gốc A là 60°.",
    "explanation": "Bước 1: Ta có |AB→| = |AC→| = a và góc (AB→, AC→) = BAC = 60°.\nBước 2: Áp dụng định nghĩa: AB→·AC→ = a·a·cos 60°.\nBước 3: Kết quả AB→·AC→ = a²/2."
  },
  {
    "id": "M10_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tích vô hướng của hai vectơ và góc giữa chúng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cẩn thận hướng vectơ! Cho tam giác đều ABC cạnh a. Tích vô hướng AB→·BC→ bằng:",
    "options": [
      "-a²/2",
      "-a²√3/2",
      "a²√3/2",
      "a²/2"
    ],
    "correctIndex": 0,
    "hint": "Góc giữa AB→ và BC→ là góc ngoài tại B = 180° - 60° = 120°!",
    "explanation": "Bước 1: Hai vectơ AB→ và BC→ không chung gốc; góc giữa chúng là 180° - 60° = 120°.\nBước 2: Áp dụng định nghĩa: AB→·BC→ = a·a·cos 120°.\nBước 3: Vì cos 120° = -1/2 nên AB→·BC→ = -a²/2."
  },
  {
    "id": "M10_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tích vô hướng của hai vectơ và góc giữa chúng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hai điểm A(1; 1), B(4; 1) và C(1; 5). Tam giác ABC là tam giác gì?",
    "options": [
      "Tam giác đều.",
      "Tam giác vuông tại B.",
      "Tam giác tù tại A.",
      "Tam giác vuông tại A."
    ],
    "correctIndex": 3,
    "hint": "Tính AB→, AC→ và kiểm tra tích vô hướng AB→·AC→.",
    "explanation": "Bước 1: Tính AB→ = (3; 0) và AC→ = (0; 4).\nBước 2: Tích vô hướng AB→·AC→ = 3·0 + 0·4 = 0 ⇒ AB ⊥ AC.\nBước 3: Do |AB→| = 3 ≠ |AC→| = 4 nên tam giác ABC vuông tại A (không cân)."
  },
  {
    "id": "M10_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tích vô hướng của hai vectơ và góc giữa chúng",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hai vectơ a→, b→ thỏa mãn |a→| = 3, |b→| = 4 và a→·b→ = 2. Giá trị của |a→ + b→| bằng:",
    "options": [
      "√27",
      "5",
      "√21",
      "√29"
    ],
    "correctIndex": 3,
    "hint": "Bình phương: |a→ + b→|² = |a→|² + |b→|² + 2a→·b→.",
    "explanation": "Bước 1: Áp dụng hằng đẳng thức vectơ: |a→ + b→|² = |a→|² + 2a→·b→ + |b→|².\nBước 2: Thay số: 3² + 2·2 + 4² = 9 + 4 + 16 = 29.\nBước 3: Khai căn thu được |a→ + b→| = √29."
  },
  {
    "id": "M10_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tích vô hướng của hai vectơ và góc giữa chúng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hai vectơ u→ = (2; -1) và v→ = (x; 3). Giá trị của x để góc giữa u→ và v→ bằng 45° là:",
    "options": [
      "x = 9",
      "x = 3",
      "x = -1",
      "x = 9 hoặc x = -1"
    ],
    "correctIndex": 0,
    "hint": "Giải (2x - 3) / [√5·√(x² + 9)] = 1/√2, nhớ điều kiện 2x - 3 > 0!",
    "explanation": "Bước 1: Thiết lập cos 45° = (2x - 3) / [√5·√(x² + 9)] = 1/√2 (điều kiện x > 3/2).\nBước 2: Bình phương hai vế: 2(2x - 3)² = 5(x² + 9) ⇔ 8x² - 24x + 18 = 5x² + 45 ⇔ 3x² - 24x - 27 = 0 ⇔ x² - 8x - 9 = 0.\nBước 3: Giải được x = 9 (nhận vì > 3/2) hoặc x = -1 (loại vì góc sẽ là 135°). Vậy x = 9."
  },
  {
    "id": "M10_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tích vô hướng của hai vectơ và góc giữa chúng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một lực F→ có độ lớn 40 N kéo một vật di chuyển đoạn đường thẳng s = 10 m theo phương tạo với lực góc 60°. Công cơ học A = F→·s→ do lực thực hiện là:",
    "options": [
      "200 J",
      "400 J",
      "200√3 J",
      "100 J"
    ],
    "correctIndex": 0,
    "hint": "A = |F→|·|s→|·cos 60°.",
    "explanation": "Bước 1: Công thức công cơ học: A = F→·s→ = F·s·cos α.\nBước 2: Thay F = 40 N, s = 10 m, α = 60°: A = 40·10·cos 60°.\nBước 3: Vì cos 60° = 1/2 nên A = 400·(1/2) = 200 J."
  },
  {
    "id": "M10_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình tổng quát và tham số của đường thẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vectơ pháp tuyến n→ của đường thẳng d: 3x - 4y + 7 = 0 là:",
    "options": [
      "(4; 3)",
      "(3; 4)",
      "(-4; 3)",
      "(3; -4)"
    ],
    "correctIndex": 3,
    "hint": "Đường thẳng ax + by + c = 0 có VTPT là (a; b).",
    "explanation": "Bước 1: Dạng tổng quát của đường thẳng là ax + by + c = 0.\nBước 2: Đối chiếu với 3x - 4y + 7 = 0 ta có a = 3, b = -4.\nBước 3: Vậy vectơ pháp tuyến là n→ = (3; -4)."
  },
  {
    "id": "M10_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình tổng quát và tham số của đường thẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vectơ chỉ phương u→ của đường thẳng d: {x = 2 - 5t; y = 1 + 3t} là:",
    "options": [
      "(3; 5)",
      "(-5; 3)",
      "(5; 3)",
      "(2; 1)"
    ],
    "correctIndex": 1,
    "hint": "Hệ số đi với tham số t chính là tọa độ VTCP.",
    "explanation": "Bước 1: Phương trình tham số có dạng {x = x₀ + u₁t; y = y₀ + u₂t}.\nBước 2: Đọc hệ số của t trong phương trình đã cho: u₁ = -5, u₂ = 3.\nBước 3: Vậy u→ = (-5; 3)."
  },
  {
    "id": "M10_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình tổng quát và tham số của đường thẳng",
    "category": "application",
    "difficulty": "easy",
    "question": "Phương trình tổng quát của đường thẳng đi qua điểm M(1; 2) và có VTPT n→ = (3; -2) là:",
    "options": [
      "3x - 2y + 1 = 0",
      "3x - 2y - 1 = 0",
      "2x + 3y - 8 = 0",
      "3x + 2y - 7 = 0"
    ],
    "correctIndex": 0,
    "hint": "Dùng công thức a(x - x₀) + b(y - y₀) = 0.",
    "explanation": "Bước 1: Áp dụng công thức: 3(x - 1) - 2(y - 2) = 0.\nBước 2: Khai triển: 3x - 3 - 2y + 4 = 0.\nBước 3: Thu gọn được 3x - 2y + 1 = 0."
  },
  {
    "id": "M10_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình tổng quát và tham số của đường thẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương trình tổng quát của đường thẳng đi qua hai điểm A(2; 0) và B(0; -3) là:",
    "options": [
      "3x + 2y - 6 = 0",
      "3x - 2y + 6 = 0",
      "2x - 3y - 6 = 0",
      "3x - 2y - 6 = 0"
    ],
    "correctIndex": 3,
    "hint": "Phương trình đoạn chắn: x/a + y/b = 1.",
    "explanation": "Bước 1: Áp dụng phương trình đoạn chắn: x/2 + y/(-3) = 1.\nBước 2: Quy đồng mẫu số chung 6: 3x - 2y = 6.\nBước 3: Chuyển vế: 3x - 2y - 6 = 0."
  },
  {
    "id": "M10_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình tổng quát và tham số của đường thẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Đường thẳng d có VTCP u→ = (2; -5) thì có một VTPT n→ là:",
    "options": [
      "(5; 2)",
      "(2; -5)",
      "(2; 5)",
      "(-5; 2)"
    ],
    "correctIndex": 0,
    "hint": "Nếu u→ = (u₁; u₂) thì n→ = (-u₂; u₁) hoặc (u₂; -u₁).",
    "explanation": "Bước 1: Hai vectơ u→ và n→ vuông góc với nhau nên u→·n→ = 0.\nBước 2: Kiểm tra với n→ = (5; 2): 2·5 + (-5)·2 = 10 - 10 = 0.\nBước 3: Vậy n→ = (5; 2) là một vectơ pháp tuyến của d."
  },
  {
    "id": "M10_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình tổng quát và tham số của đường thẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Đường thẳng đi qua A(1; -1) và song song với đường thẳng Δ: 2x + y - 5 = 0 có phương trình là:",
    "options": [
      "x - 2y - 3 = 0",
      "2x - y - 3 = 0",
      "2x + y + 1 = 0",
      "2x + y - 1 = 0"
    ],
    "correctIndex": 3,
    "hint": "Hai đường thẳng song song có cùng VTPT n→ = (2; 1).",
    "explanation": "Bước 1: Vì d // Δ nên d có VTPT n→ = (2; 1).\nBước 2: Dạng của d: 2x + y + c = 0. Thay A(1; -1): 2(1) + (-1) + c = 0 ⇒ c = -1.\nBước 3: Vậy phương trình của d là 2x + y - 1 = 0."
  },
  {
    "id": "M10_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình tổng quát và tham số của đường thẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Đường thẳng đi qua B(2; 3) và vuông góc với đường thẳng Δ: x - 3y + 2 = 0 có phương trình là:",
    "options": [
      "x - 3y + 7 = 0",
      "3x + y + 9 = 0",
      "3x - y - 3 = 0",
      "3x + y - 9 = 0"
    ],
    "correctIndex": 3,
    "hint": "VTCP của Δ là VTPT của đường thẳng vuông góc với Δ.",
    "explanation": "Bước 1: Δ có VTPT n_Δ→ = (1; -3) nên đường thẳng vuông góc d có VTPT n_d→ = (3; 1).\nBước 2: Viết phương trình d qua B(2; 3): 3(x - 2) + 1(y - 3) = 0.\nBước 3: Rút gọn được 3x + y - 9 = 0."
  },
  {
    "id": "M10_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình tổng quát và tham số của đường thẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương trình đường trung trực của đoạn thẳng AB với A(1; 3) và B(5; 1) là:",
    "options": [
      "x + 2y - 7 = 0",
      "2x - y - 4 = 0",
      "2x + y - 8 = 0",
      "2x - y + 4 = 0"
    ],
    "correctIndex": 1,
    "hint": "Đường trung trực đi qua trung điểm M của AB và nhận AB→ làm VTPT.",
    "explanation": "Bước 1: Trung điểm M của AB là M((1+5)/2; (3+1)/2) = (3; 2).\nBước 2: Vectơ AB→ = (4; -2) = 2(2; -1), chọn VTPT n→ = (2; -1).\nBước 3: Phương trình: 2(x - 3) - 1(y - 2) = 0 ⇔ 2x - y - 4 = 0."
  },
  {
    "id": "M10_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình tổng quát và tham số của đường thẳng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho tam giác ABC có A(2; 1), B(0; 3), C(4; 5). Phương trình đường cao AH (kẻ từ A vuông góc BC) là:",
    "options": [
      "x + 2y - 4 = 0",
      "2x - y - 3 = 0",
      "2x + y - 5 = 0",
      "x - 2y = 0"
    ],
    "correctIndex": 2,
    "hint": "AH đi qua A(2; 1) và nhận BC→ làm VTPT.",
    "explanation": "Bước 1: Tính BC→ = (4 - 0; 5 - 3) = (4; 2) = 2(2; 1).\nBước 2: Vì AH ⊥ BC nên AH nhận n→ = (2; 1) làm VTPT.\nBước 3: Phương trình AH qua A(2; 1): 2(x - 2) + 1(y - 1) = 0 ⇔ 2x + y - 5 = 0."
  },
  {
    "id": "M10_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình tổng quát và tham số của đường thẳng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đường thẳng d đi qua M(1; 2) và cắt hai trục Ox, Oy lần lượt tại A, B sao cho M là trung điểm đoạn AB. Phương trình của d là:",
    "options": [
      "2x - y = 0",
      "x + 2y - 5 = 0",
      "x + y - 3 = 0",
      "2x + y - 4 = 0"
    ],
    "correctIndex": 3,
    "hint": "Từ M là trung điểm AB suy ra A(2; 0) và B(0; 4).",
    "explanation": "Bước 1: Gọi A(a; 0) và B(0; b). Vì M(1; 2) là trung điểm AB nên a/2 = 1 ⇒ a = 2 và b/2 = 2 ⇒ b = 4.\nBước 2: Áp dụng phương trình đoạn chắn: x/2 + y/4 = 1.\nBước 3: Nhân hai vế với 4 được 2x + y - 4 = 0."
  },
  {
    "id": "M10_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vị trí tương đối, góc và khoảng cách",
    "category": "application",
    "difficulty": "easy",
    "question": "Khoảng cách từ điểm M(1; -2) đến đường thẳng d: 3x - 4y + 4 = 0 bằng:",
    "options": [
      "5",
      "15",
      "1",
      "3"
    ],
    "correctIndex": 3,
    "hint": "d(M, d) = |ax₀ + by₀ + c| / √(a² + b²).",
    "explanation": "Bước 1: Thay M(1; -2) vào tử số: |3(1) - 4(-2) + 4| = |3 + 8 + 4| = 15.\nBước 2: Tính mẫu số: √(3² + (-4)²) = √(9 + 16) = 5.\nBước 3: Khoảng cách d(M, d) = 15/5 = 3."
  },
  {
    "id": "M10_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vị trí tương đối, góc và khoảng cách",
    "category": "application",
    "difficulty": "easy",
    "question": "Hai đường thẳng d₁: x - 2y + 3 = 0 và d₂: 2x + y - 1 = 0 có vị trí tương đối là:",
    "options": [
      "Song song với nhau.",
      "Trùng nhau.",
      "Cắt nhau nhưng không vuông góc.",
      "Cắt nhau và vuông góc với nhau."
    ],
    "correctIndex": 3,
    "hint": "Tính tích vô hướng hai VTPT n₁→·n₂→.",
    "explanation": "Bước 1: VTPT của d₁ là n₁→ = (1; -2); VTPT của d₂ là n₂→ = (2; 1).\nBước 2: Tính tích vô hướng n₁→·n₂→ = 1·2 + (-2)·1 = 0.\nBước 3: Do đó hai đường thẳng vuông góc (và cắt nhau tại một điểm)."
  },
  {
    "id": "M10_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vị trí tương đối, góc và khoảng cách",
    "category": "application",
    "difficulty": "easy",
    "question": "Góc giữa hai đường thẳng Δ₁: x + y - 2 = 0 và Δ₂: y = 3 là:",
    "options": [
      "30°",
      "45°",
      "60°",
      "90°"
    ],
    "correctIndex": 1,
    "hint": "cos φ = |n₁→·n₂→| / (|n₁→|·|n₂→|) với n₁→ = (1; 1), n₂→ = (0; 1).",
    "explanation": "Bước 1: Lấy VTPT n₁→ = (1; 1) và n₂→ = (0; 1).\nBước 2: Áp dụng công thức góc: cos φ = |1·0 + 1·1| / (√2·1) = 1/√2 = √2/2.\nBước 3: Suy ra φ = 45°."
  },
  {
    "id": "M10_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vị trí tương đối, góc và khoảng cách",
    "category": "application",
    "difficulty": "medium",
    "question": "Khoảng cách giữa hai đường thẳng song song d₁: 3x + 4y - 1 = 0 và d₂: 3x + 4y + 9 = 0 bằng:",
    "options": [
      "10",
      "5",
      "1,6",
      "2"
    ],
    "correctIndex": 3,
    "hint": "d(d₁, d₂) = |c₁ - c₂| / √(a² + b²) khi hai đường cùng hệ số a, b.",
    "explanation": "Bước 1: Hai đường cùng có a = 3, b = 4; c₁ = -1 và c₂ = 9.\nBước 2: Áp dụng công thức: d = |-1 - 9| / √(3² + 4²) = 10 / 5.\nBước 3: Kết quả d = 2."
  },
  {
    "id": "M10_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vị trí tương đối, góc và khoảng cách",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm giao điểm của hai đường thẳng d₁: x - y + 1 = 0 và d₂: 2x + y - 7 = 0.",
    "options": [
      "(2; -3)",
      "(3; 2)",
      "(2; 3)",
      "(-2; -1)"
    ],
    "correctIndex": 2,
    "hint": "Cộng hai phương trình để khử y.",
    "explanation": "Bước 1: Viết hệ {x - y = -1; 2x + y = 7}.\nBước 2: Cộng hai phương trình: 3x = 6 ⇒ x = 2.\nBước 3: Thay x = 2 vào x - y = -1 ⇒ y = 3. Vậy giao điểm là (2; 3)."
  },
  {
    "id": "M10_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vị trí tương đối, góc và khoảng cách",
    "category": "application",
    "difficulty": "medium",
    "question": "Với giá trị nào của m thì hai đường thẳng d₁: mx + y - 2 = 0 và d₂: 4x + my + 4 = 0 TRÙNG nhau?",
    "options": [
      "Không có giá trị m",
      "m = ±2",
      "m = -2",
      "m = 2"
    ],
    "correctIndex": 2,
    "hint": "Trùng nhau khi m/4 = 1/m = -2/4.",
    "explanation": "Bước 1: Điều kiện trùng nhau: m/4 = 1/m = -2/4 = -1/2.\nBước 2: Từ m/4 = -1/2 ⇒ m = -2.\nBước 3: Kiểm tra lại với m = -2: d₁: -2x + y - 2 = 0 ⇔ 4x - 2y + 4 = 0 trùng với d₂."
  },
  {
    "id": "M10_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vị trí tương đối, góc và khoảng cách",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm côsin của góc giữa hai đường thẳng d₁: 2x + y - 1 = 0 và d₂: x - 3y + 2 = 0.",
    "options": [
      "3√2/10",
      "1/5",
      "√2/10",
      "√5/10"
    ],
    "correctIndex": 2,
    "hint": "cos φ = |a₁a₂ + b₁b₂| / [√(a₁² + b₁²)·√(a₂² + b₂²)].",
    "explanation": "Bước 1: VTPT n₁→ = (2; 1), n₂→ = (1; -3).\nBước 2: Tử số: |2·1 + 1·(-3)| = |-1| = 1. Mẫu số: √5·√10 = √50 = 5√2.\nBước 3: Trục căn thức: cos φ = 1/(5√2) = √2/10."
  },
  {
    "id": "M10_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vị trí tương đối, góc và khoảng cách",
    "category": "application",
    "difficulty": "medium",
    "question": "Tọa độ hình chiếu vuông góc H của điểm M(3; 1) lên đường thẳng d: x - y + 2 = 0 là:",
    "options": [
      "(0; 2)",
      "(1; 3)",
      "(-1; 1)",
      "(2; 4)"
    ],
    "correctIndex": 1,
    "hint": "MH qua M vuông góc d nên có dạng x + y - 4 = 0; tìm giao của MH với d.",
    "explanation": "Bước 1: Đường thẳng MH qua M(3; 1) vuông góc d có VTPT (1; 1) ⇒ MH: x + y - 4 = 0.\nBước 2: Giải hệ {x - y = -2; x + y = 4}: cộng lại được 2x = 2 ⇒ x = 1.\nBước 3: Suy ra y = 3. Vậy H(1; 3)."
  },
  {
    "id": "M10_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vị trí tương đối, góc và khoảng cách",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm tọa độ điểm M trên trục Ox cách đường thẳng d: 3x - 4y + 6 = 0 một khoảng bằng 3.",
    "options": [
      "(3; 0) hoặc (-7; 0)",
      "(2; 0) hoặc (-6; 0)",
      "(3; 0) hoặc (-3; 0)",
      "(5; 0) hoặc (-5; 0)"
    ],
    "correctIndex": 0,
    "hint": "Đặt M(m; 0), giải |3m + 6| / 5 = 3.",
    "explanation": "Bước 1: Điểm M ∈ Ox có dạng M(m; 0).\nBước 2: d(M, d) = |3m - 0 + 6| / √(3² + 4²) = |3m + 6| / 5 = 3 ⇔ |3m + 6| = 15.\nBước 3: Giải 3m + 6 = 15 ⇒ m = 3 hoặc 3m + 6 = -15 ⇒ m = -7. Vậy M(3; 0) hoặc M(-7; 0)."
  },
  {
    "id": "M10_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vị trí tương đối, góc và khoảng cách",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm đối xứng của A(2; 1) qua đường thẳng d: x + y - 1 = 0 là:",
    "options": [
      "(0; -1)",
      "(-2; -1)",
      "(-1; 0)",
      "(1; 0)"
    ],
    "correctIndex": 0,
    "hint": "Tìm hình chiếu H của A lên d trước, rồi dùng H là trung điểm AA'.",
    "explanation": "Bước 1: Đường thẳng qua A(2; 1) vuông góc d có phương trình x - y - 1 = 0.\nBước 2: Giao với d (x + y = 1): 2x = 2 ⇒ x = 1, y = 0 ⇒ H(1; 0).\nBước 3: Vì H là trung điểm AA' ⇒ x_A' = 2(1) - 2 = 0, y_A' = 2(0) - 1 = -1. Vậy A'(0; -1)."
  },
  {
    "id": "M10_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình đường tròn và tiếp tuyến",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đường tròn (C): (x - 2)² + (y + 3)² = 16 có tâm I và bán kính R là:",
    "options": [
      "I(2; -3), R = 16",
      "I(-2; 3), R = 4",
      "I(-2; 3), R = 16",
      "I(2; -3), R = 4"
    ],
    "correctIndex": 3,
    "hint": "So sánh với phương trình chuẩn (x - a)² + (y - b)² = R².",
    "explanation": "Bước 1: Đọc tâm I(a; b) từ (x - 2)² + (y - (-3))² = 4².\nBước 2: Ta có a = 2, b = -3 ⇒ I(2; -3).\nBước 3: Bán kính R = √16 = 4."
  },
  {
    "id": "M10_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình đường tròn và tiếp tuyến",
    "category": "application",
    "difficulty": "easy",
    "question": "Tâm I và bán kính R của đường tròn (C): x² + y² - 4x + 6y - 3 = 0 là:",
    "options": [
      "I(-2; 3), R = 4",
      "I(4; -6), R = 7",
      "I(2; -3), R = 4",
      "I(2; -3), R = √10"
    ],
    "correctIndex": 2,
    "hint": "Với x² + y² - 2ax - 2by + c = 0, tâm I(a; b) và R = √(a² + b² - c).",
    "explanation": "Bước 1: Chia hệ số của x, y cho -2: a = 2, b = -3 ⇒ I(2; -3), c = -3.\nBước 2: Tính R² = a² + b² - c = 2² + (-3)² - (-3) = 4 + 9 + 3 = 16.\nBước 3: Vậy R = 4."
  },
  {
    "id": "M10_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình đường tròn và tiếp tuyến",
    "category": "application",
    "difficulty": "easy",
    "question": "Phương trình đường tròn có đường kính AB với A(1; 1) và B(5; 3) là:",
    "options": [
      "(x + 3)² + (y + 2)² = 5",
      "(x - 3)² + (y - 2)² = 20",
      "(x - 3)² + (y - 2)² = 5",
      "(x - 2)² + (y - 1)² = 5"
    ],
    "correctIndex": 2,
    "hint": "Tâm I là trung điểm AB, bán kính R = IA = AB/2.",
    "explanation": "Bước 1: Tâm I là trung điểm AB: I((1+5)/2; (1+3)/2) = (3; 2).\nBước 2: R² = IA² = (1 - 3)² + (1 - 2)² = 4 + 1 = 5.\nBước 3: Phương trình đường tròn là (x - 3)² + (y - 2)² = 5."
  },
  {
    "id": "M10_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình đường tròn và tiếp tuyến",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương trình đường tròn tâm I(1; -2) và tiếp xúc với đường thẳng Δ: 3x + 4y - 5 = 0 là:",
    "options": [
      "(x - 1)² + (y + 2)² = 2",
      "(x - 1)² + (y + 2)² = 16",
      "(x + 1)² + (y - 2)² = 4",
      "(x - 1)² + (y + 2)² = 4"
    ],
    "correctIndex": 3,
    "hint": "Đường tròn tiếp xúc Δ nên R = d(I, Δ).",
    "explanation": "Bước 1: Tính R = d(I, Δ) = |3(1) + 4(-2) - 5| / √(3² + 4²).\nBước 2: R = |3 - 8 - 5| / 5 = |-10| / 5 = 2 ⇒ R² = 4.\nBước 3: Vậy phương trình là (x - 1)² + (y + 2)² = 4."
  },
  {
    "id": "M10_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình đường tròn và tiếp tuyến",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương trình nào sau đây KHÔNG phải là phương trình đường tròn?",
    "options": [
      "x² + y² - 2x + 4y + 6 = 0",
      "x² + y² + 6x - 8y = 0",
      "x² + y² - 4x - 2y + 1 = 0",
      "2x² + 2y² - 4x + 8y - 2 = 0"
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra điều kiện a² + b² - c > 0.",
    "explanation": "Bước 1: Với x² + y² - 2x + 4y + 6 = 0, ta có a = 1, b = -2, c = 6.\nBước 2: Tính a² + b² - c = 1 + 4 - 6 = -1 < 0.\nBước 3: Vì không thỏa mãn a² + b² - c > 0 nên đây không phải phương trình đường tròn."
  },
  {
    "id": "M10_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình đường tròn và tiếp tuyến",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương trình tiếp tuyến của đường tròn (C): (x - 1)² + (y - 2)² = 5 tại điểm M(3; 3) là:",
    "options": [
      "x - 2y + 3 = 0",
      "2x - y - 3 = 0",
      "2x + y - 9 = 0",
      "2x + y + 9 = 0"
    ],
    "correctIndex": 2,
    "hint": "Tiếp tuyến tại M đi qua M và nhận IM→ làm VTPT.",
    "explanation": "Bước 1: Tâm I(1; 2), kiểm tra IM² = (3-1)² + (3-2)² = 5 nên M ∈ (C).\nBước 2: VTPT của tiếp tuyến là n→ = IM→ = (2; 1).\nBước 3: Phương trình: 2(x - 3) + 1(y - 3) = 0 ⇔ 2x + y - 9 = 0."
  },
  {
    "id": "M10_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình đường tròn và tiếp tuyến",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm tất cả các giá trị của tham số m để phương trình x² + y² - 2mx + 4y + 13 = 0 là phương trình đường tròn.",
    "options": [
      "-3 < m < 3",
      "m > 3",
      "m ≤ -3 hoặc m ≥ 3",
      "m < -3 hoặc m > 3"
    ],
    "correctIndex": 3,
    "hint": "Cần a² + b² - c > 0 với a = m, b = -2, c = 13.",
    "explanation": "Bước 1: Xác định a = m, b = -2, c = 13.\nBước 2: Điều kiện: a² + b² - c > 0 ⇔ m² + 4 - 13 > 0 ⇔ m² > 9.\nBước 3: Giải ra m < -3 hoặc m > 3."
  },
  {
    "id": "M10_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình đường tròn và tiếp tuyến",
    "category": "application",
    "difficulty": "medium",
    "question": "Đường tròn (C) đi qua 3 điểm O(0; 0), A(4; 0), B(0; 6) có bán kính R bằng:",
    "options": [
      "5",
      "√13",
      "√52",
      "10"
    ],
    "correctIndex": 1,
    "hint": "Tam giác OAB vuông tại O nên đường kính chính là cạnh huyền AB!",
    "explanation": "Bước 1: Vì OA ⊥ OB nên tam giác OAB vuông tại O, tâm đường tròn ngoại tiếp là trung điểm cạnh huyền AB.\nBước 2: Tính AB = √(4² + 6²) = √52 = 2√13.\nBước 3: Bán kính R = AB/2 = √13."
  },
  {
    "id": "M10_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình đường tròn và tiếp tuyến",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đường thẳng d: 3x + 4y - 5 = 0 cắt đường tròn (C): (x - 1)² + (y - 3)² = 9 theo một dây cung có độ dài bằng:",
    "options": [
      "2√5",
      "√5",
      "4√5",
      "4"
    ],
    "correctIndex": 0,
    "hint": "Tính khoảng cách d(I, d) rồi áp dụng Pythagore: độ dài dây cung = 2√(R² - d²).",
    "explanation": "Bước 1: Tâm I(1; 3), bán kính R = 3 ⇒ R² = 9.\nBước 2: Khoảng cách từ I đến d: d(I, d) = |3(1) + 4(3) - 5| / 5 = 10/5 = 2.\nBước 3: Độ dài dây cung AB = 2√(R² - d²) = 2√(9 - 4) = 2√5."
  },
  {
    "id": "M10_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình đường tròn và tiếp tuyến",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giá trị của bán kính R của đường tròn (C): x² + y² - 2x - 4y - 4 = 0 cộng với khoảng cách từ tâm I đến gốc tọa độ O bằng:",
    "options": [
      "3 + 5",
      "9 + √5",
      "2 + √5",
      "3 + √5"
    ],
    "correctIndex": 3,
    "hint": "Tìm tâm I(1; 2), R = 3, sau đó tính OI = √(1² + 2²).",
    "explanation": "Bước 1: Tâm I(1; 2), R = √(1² + 2² - (-4)) = √9 = 3.\nBước 2: Khoảng cách OI = √(1² + 2²) = √5.\nBước 3: Tổng R + OI = 3 + √5."
  },
  {
    "id": "M10_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Ba đường Conic: Elip, Hypebol và Parabol",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho elip (E): x²/25 + y²/16 = 1. Tiêu cự 2c của elip (E) bằng:",
    "options": [
      "10",
      "8",
      "6",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Trong elip: c² = a² - b².",
    "explanation": "Bước 1: Từ phương trình có a² = 25, b² = 16.\nBước 2: Tính c² = a² - b² = 25 - 16 = 9 ⇒ c = 3.\nBước 3: Tiêu cự là 2c = 2·3 = 6."
  },
  {
    "id": "M10_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Ba đường Conic: Elip, Hypebol và Parabol",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hypebol (H): x²/9 - y²/16 = 1. Tọa độ hai tiêu điểm F₁, F₂ của (H) là:",
    "options": [
      "(-√7; 0) và (√7; 0)",
      "(-3; 0) và (3; 0)",
      "(-5; 0) và (5; 0)",
      "(0; -5) và (0; 5)"
    ],
    "correctIndex": 2,
    "hint": "Trong hypebol: c² = a² + b².",
    "explanation": "Bước 1: Có a² = 9, b² = 16.\nBước 2: Áp dụng c² = a² + b² = 9 + 16 = 25 ⇒ c = 5.\nBước 3: Hai tiêu điểm trên trục Ox là F₁(-5; 0) và F₂(5; 0)."
  },
  {
    "id": "M10_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Ba đường Conic: Elip, Hypebol và Parabol",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho parabol (P): y² = 8x. Tọa độ tiêu điểm F và phương trình đường chuẩn Δ của (P) là:",
    "options": [
      "F(4; 0) và Δ: x = -4",
      "F(2; 0) và Δ: x = -2",
      "F(2; 0) và Δ: x = 2",
      "F(0; 2) và Δ: y = -2"
    ],
    "correctIndex": 1,
    "hint": "So sánh với y² = 2px: tiêu điểm F(p/2; 0), đường chuẩn x = -p/2.",
    "explanation": "Bước 1: Đối chiếu y² = 8x với y² = 2px ⇒ 2p = 8 ⇒ p = 4.\nBước 2: Tính p/2 = 2.\nBước 3: Tiêu điểm F(2; 0) và đường chuẩn Δ: x = -2."
  },
  {
    "id": "M10_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Ba đường Conic: Elip, Hypebol và Parabol",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương trình chính tắc của elip (E) có độ dài trục lớn bằng 10 và tiêu cự bằng 8 là:",
    "options": [
      "x²/100 + y²/64 = 1",
      "x²/9 + y²/25 = 1",
      "x²/25 + y²/16 = 1",
      "x²/25 + y²/9 = 1"
    ],
    "correctIndex": 3,
    "hint": "2a = 10 ⇒ a = 5; 2c = 8 ⇒ c = 4; b² = a² - c².",
    "explanation": "Bước 1: Từ 2a = 10 ⇒ a = 5 (a² = 25); từ 2c = 8 ⇒ c = 4 (c² = 16).\nBước 2: Tính b² = a² - c² = 25 - 16 = 9.\nBước 3: Phương trình chính tắc: x²/25 + y²/9 = 1."
  },
  {
    "id": "M10_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Ba đường Conic: Elip, Hypebol và Parabol",
    "category": "application",
    "difficulty": "medium",
    "question": "Với mọi điểm M thuộc elip (E): x²/36 + y²/20 = 1 có hai tiêu điểm F₁, F₂, tổng khoảng cách MF₁ + MF₂ luôn bằng:",
    "options": [
      "8",
      "12",
      "2√20",
      "6"
    ],
    "correctIndex": 1,
    "hint": "Theo định nghĩa elip: MF₁ + MF₂ = 2a.",
    "explanation": "Bước 1: Từ phương trình có a² = 36 ⇒ a = 6.\nBước 2: Theo định nghĩa hình học của elip, mọi điểm M ∈ (E) đều thỏa mãn MF₁ + MF₂ = 2a.\nBước 3: Do đó MF₁ + MF₂ = 2·6 = 12."
  },
  {
    "id": "M10_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Ba đường Conic: Elip, Hypebol và Parabol",
    "category": "application",
    "difficulty": "medium",
    "question": "Tâm sai e của elip (E): x²/25 + y²/9 = 1 bằng:",
    "options": [
      "3/5",
      "5/4",
      "16/25",
      "4/5"
    ],
    "correctIndex": 3,
    "hint": "e = c/a.",
    "explanation": "Bước 1: Xác định a² = 25 ⇒ a = 5; b² = 9.\nBước 2: Tính c = √(a² - b²) = √(25 - 9) = √16 = 4.\nBước 3: Tâm sai e = c/a = 4/5."
  },
  {
    "id": "M10_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Ba đường Conic: Elip, Hypebol và Parabol",
    "category": "application",
    "difficulty": "medium",
    "question": "Với mọi điểm M thuộc hypebol (H): x²/16 - y²/9 = 1 có hai tiêu điểm F₁, F₂, giá trị |MF₁ - MF₂| luôn bằng:",
    "options": [
      "6",
      "4",
      "10",
      "8"
    ],
    "correctIndex": 3,
    "hint": "Theo định nghĩa hypebol: |MF₁ - MF₂| = 2a.",
    "explanation": "Bước 1: Từ phương trình chuẩn có a² = 16 ⇒ a = 4.\nBước 2: Theo định nghĩa hypebol, mọi điểm M ∈ (H) đều thỏa mãn |MF₁ - MF₂| = 2a.\nBước 3: Vậy |MF₁ - MF₂| = 2·4 = 8."
  },
  {
    "id": "M10_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Ba đường Conic: Elip, Hypebol và Parabol",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm M(x₀; 4) nằm trên parabol (P): y² = 8x. Khoảng cách từ M đến tiêu điểm F của (P) bằng:",
    "options": [
      "6",
      "4",
      "√20",
      "2"
    ],
    "correctIndex": 1,
    "hint": "Bán kính qua tiêu: MF = x₀ + p/2.",
    "explanation": "Bước 1: Từ y₀ = 4 ⇒ 4² = 8x₀ ⇒ x₀ = 2. Mặt khác 2p = 8 ⇒ p/2 = 2.\nBước 2: Theo định nghĩa parabol, khoảng cách MF bằng khoảng cách từ M đến đường chuẩn x = -2.\nBước 3: Do đó MF = x₀ + p/2 = 2 + 2 = 4."
  },
  {
    "id": "M10_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Ba đường Conic: Elip, Hypebol và Parabol",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phương trình chính tắc của hypebol (H) đi qua điểm M(5; 0) và có tiêu cự bằng 2√34 là:",
    "options": [
      "x²/9 - y²/25 = 1",
      "x²/25 - y²/34 = 1",
      "x²/25 - y²/16 = 1",
      "x²/25 - y²/9 = 1"
    ],
    "correctIndex": 3,
    "hint": "M(5; 0) là đỉnh thực ⇒ a = 5; c = √34 ⇒ b² = c² - a².",
    "explanation": "Bước 1: Thay M(5; 0) vào x²/a² - y²/b² = 1 ⇒ 25/a² = 1 ⇒ a² = 25.\nBước 2: Tiêu cự 2c = 2√34 ⇒ c = √34 ⇒ c² = 34.\nBước 3: Tính b² = c² - a² = 34 - 25 = 9. Vậy (H): x²/25 - y²/9 = 1."
  },
  {
    "id": "M10_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Ba đường Conic: Elip, Hypebol và Parabol",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Diện tích hình chữ nhật cơ sở (tạo bởi hai đường thẳng x = ±a và y = ±b) của elip (E): x²/9 + y²/4 = 1 bằng:",
    "options": [
      "6",
      "12",
      "24",
      "36"
    ],
    "correctIndex": 2,
    "hint": "Chiều dài hình chữ nhật cơ sở là 2a, chiều rộng là 2b.",
    "explanation": "Bước 1: Từ phương trình elip: a² = 9 ⇒ a = 3; b² = 4 ⇒ b = 2.\nBước 2: Kích thước hình chữ nhật cơ sở là 2a = 6 và 2b = 4.\nBước 3: Diện tích S = 2a·2b = 6·4 = 24."
  },
  {
    "id": "M10_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp Chặng 3 (Vectơ, Oxy & Conic)",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cho hai điểm A(-1; 4) và B(3; 2). Tọa độ trung điểm I của đoạn thẳng AB là:",
    "options": [
      "(2; -1)",
      "(1; 3)",
      "(2; 3)",
      "(1; 1)"
    ],
    "correctIndex": 1,
    "hint": "Lấy trung bình cộng hoành độ và tung độ.",
    "explanation": "Bước 1: x_I = (-1 + 3)/2 = 2/2 = 1.\nBước 2: y_I = (4 + 2)/2 = 6/2 = 3.\nBước 3: Vậy I(1; 3)."
  },
  {
    "id": "M10_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp Chặng 3 (Vectơ, Oxy & Conic)",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tích vô hướng của u→ = (3; -2) và v→ = (2; 5) bằng:",
    "options": [
      "16",
      "-16",
      "-4",
      "4"
    ],
    "correctIndex": 2,
    "hint": "u→·v→ = x₁x₂ + y₁y₂.",
    "explanation": "Bước 1: Áp dụng u→·v→ = 3·2 + (-2)·5.\nBước 2: Tính toán: 6 - 10.\nBước 3: Kết quả bằng -4."
  },
  {
    "id": "M10_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp Chặng 3 (Vectơ, Oxy & Conic)",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khoảng cách từ gốc tọa độ O(0; 0) đến đường thẳng d: 6x - 8y + 20 = 0 là:",
    "options": [
      "20",
      "4",
      "2",
      "10"
    ],
    "correctIndex": 2,
    "hint": "d(O, d) = |c| / √(a² + b²).",
    "explanation": "Bước 1: Thay O(0; 0) vào tử số: |20| = 20.\nBước 2: Tính mẫu số: √(6² + (-8)²) = √100 = 10.\nBước 3: Khoảng cách d(O, d) = 20/10 = 2."
  },
  {
    "id": "M10_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp Chặng 3 (Vectơ, Oxy & Conic)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đường tròn (C): x² + y² + 6x - 2y + 1 = 0 có bán kính R bằng:",
    "options": [
      "9",
      "3",
      "2",
      "√11"
    ],
    "correctIndex": 1,
    "hint": "a = -3, b = 1, c = 1; tính R = √(a² + b² - c).",
    "explanation": "Bước 1: Xác định tâm I(-3; 1) và c = 1.\nBước 2: Tính R² = (-3)² + 1² - 1 = 9 + 1 - 1 = 9.\nBước 3: Suy ra R = 3."
  },
  {
    "id": "M10_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp Chặng 3 (Vectơ, Oxy & Conic)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho elip (E): x²/16 + y²/7 = 1. Độ dài trục lớn và tiêu cự lần lượt là:",
    "options": [
      "4 và 3",
      "16 và 9",
      "8 và 3",
      "8 và 6"
    ],
    "correctIndex": 3,
    "hint": "a = 4, c = √(16 - 7) = 3; hỏi độ dài 2a và 2c.",
    "explanation": "Bước 1: Từ phương trình: a² = 16 ⇒ a = 4 ⇒ độ dài trục lớn 2a = 8.\nBước 2: c² = a² - b² = 16 - 7 = 9 ⇒ c = 3.\nBước 3: Tiêu cự 2c = 6. Vậy kết quả là 8 và 6."
  },
  {
    "id": "M10_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp Chặng 3 (Vectơ, Oxy & Conic)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Phương trình đường thẳng đi qua M(-1; 2) và vuông góc với đường thẳng Δ: 2x - 3y + 4 = 0 là:",
    "options": [
      "3x - 2y + 7 = 0",
      "3x + 2y - 1 = 0",
      "3x + 2y + 1 = 0",
      "2x - 3y + 8 = 0"
    ],
    "correctIndex": 1,
    "hint": "Đổi chỗ và đổi dấu một tọa độ của VTPT (2; -3) thành (3; 2).",
    "explanation": "Bước 1: VTPT của Δ là (2; -3) nên VTPT của d là n→ = (3; 2).\nBước 2: Phương trình d qua M(-1; 2): 3(x + 1) + 2(y - 2) = 0.\nBước 3: Thu gọn: 3x + 2y - 1 = 0."
  },
  {
    "id": "M10_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp Chặng 3 (Vectơ, Oxy & Conic)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đường chuẩn của parabol (P): y² = 12x là đường thẳng:",
    "options": [
      "x = 3",
      "x = -6",
      "x = -3",
      "y = -3"
    ],
    "correctIndex": 2,
    "hint": "2p = 12 ⇒ p/2 = 3; đường chuẩn x = -p/2.",
    "explanation": "Bước 1: Đối chiếu y² = 12x với y² = 2px ⇒ p = 6.\nBước 2: Tính p/2 = 3.\nBước 3: Phương trình đường chuẩn là x = -p/2 = -3."
  },
  {
    "id": "M10_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp Chặng 3 (Vectơ, Oxy & Conic)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho hình chữ nhật ABCD có AB = 3, AD = 4. Giá trị của |AB→ + AD→| bằng:",
    "options": [
      "7",
      "1",
      "√7",
      "5"
    ],
    "correctIndex": 3,
    "hint": "Theo quy tắc hình bình hành, AB→ + AD→ = AC→.",
    "explanation": "Bước 1: AB→ + AD→ = AC→.\nBước 2: Độ dài đường chéo hình chữ nhật: AC = √(AB² + AD²) = √(9 + 16) = √25.\nBước 3: Vậy |AB→ + AD→| = 5."
  },
  {
    "id": "M10_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp Chặng 3 (Vectơ, Oxy & Conic)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tất cả các giá trị của m để hai vectơ u→ = (m; 2) và v→ = (8; m) cùng phương là:",
    "options": [
      "m = 4",
      "m = ±2",
      "m = ±4",
      "m = -4"
    ],
    "correctIndex": 2,
    "hint": "m·m - 2·8 = 0.",
    "explanation": "Bước 1: Điều kiện hai vectơ cùng phương: m·m - 2·8 = 0.\nBước 2: Giải m² = 16.\nBước 3: Suy ra m = 4 hoặc m = -4 (tức m = ±4)."
  },
  {
    "id": "M10_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp Chặng 3 (Vectơ, Oxy & Conic)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho đường tròn (C): (x - 2)² + (y + 1)² = 25 và điểm A(5; 3) thuộc (C). Phương trình tiếp tuyến của (C) tại A là:",
    "options": [
      "3x + 4y + 27 = 0",
      "3x + 4y - 27 = 0",
      "3x - 4y - 3 = 0",
      "4x - 3y - 11 = 0"
    ],
    "correctIndex": 1,
    "hint": "Tâm I(2; -1), VTPT của tiếp tuyến là IA→ = (3; 4).",
    "explanation": "Bước 1: Tâm I(2; -1), vectơ IA→ = (5 - 2; 3 - (-1)) = (3; 4).\nBước 2: Tiếp tuyến tại A nhận IA→ làm VTPT: 3(x - 5) + 4(y - 3) = 0.\nBước 3: Thu gọn: 3x - 15 + 4y - 12 = 0 ⇔ 3x + 4y - 27 = 0."
  },
  {
    "id": "M10_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng, quy tắc nhân và sơ đồ hình cây",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một hộp chứa 5 viên bi xanh và 7 viên bi đỏ đôi một khác nhau. Số cách chọn ra 1 viên bi bất kì từ hộp là:",
    "options": [
      "7",
      "12",
      "5",
      "35"
    ],
    "correctIndex": 1,
    "hint": "Chỉ chọn 1 viên bi: hoặc xanh hoặc đỏ (quy tắc cộng).",
    "explanation": "Bước 1: Chia hai phương án rời nhau: chọn bi xanh hoặc chọn bi đỏ.\nBước 2: Chọn 1 bi xanh có 5 cách; chọn 1 bi đỏ có 7 cách.\nBước 3: Áp dụng quy tắc cộng: 5 + 7 = 12 cách."
  },
  {
    "id": "M10_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng, quy tắc nhân và sơ đồ hình cây",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bạn An có 4 chiếc áo khác nhau và 3 chiếc quần khác nhau. Số cách để An chọn một bộ trang phục gồm 1 áo và 1 quần là:",
    "options": [
      "12",
      "7",
      "9",
      "16"
    ],
    "correctIndex": 0,
    "hint": "Thực hiện liên tiếp hai công đoạn: chọn áo rồi chọn quần (quy tắc nhân).",
    "explanation": "Bước 1: Công đoạn 1 (chọn 1 áo): có 4 cách.\nBước 2: Công đoạn 2 (chọn 1 quần): có 3 cách.\nBước 3: Áp dụng quy tắc nhân: 4·3 = 12 bộ trang phục."
  },
  {
    "id": "M10_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng, quy tắc nhân và sơ đồ hình cây",
    "category": "application",
    "difficulty": "easy",
    "question": "Từ thành phố A đến thành phố B có 3 con đường, từ B đến C có 4 con đường, từ C đến D có 2 con đường. Số cách đi từ A đến D qua B và C là:",
    "options": [
      "9",
      "24",
      "18",
      "14"
    ],
    "correctIndex": 1,
    "hint": "Đi liên tiếp 3 chặng nên áp dụng quy tắc nhân.",
    "explanation": "Bước 1: Chặng A → B có 3 cách; chặng B → C có 4 cách; chặng C → D có 2 cách.\nBước 2: Áp dụng quy tắc nhân cho 3 công đoạn liên tiếp.\nBước 3: Tổng số cách đi là 3·4·2 = 24 cách."
  },
  {
    "id": "M10_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng, quy tắc nhân và sơ đồ hình cây",
    "category": "application",
    "difficulty": "easy",
    "question": "Từ các chữ số {1; 2; 3; 4; 5}, lập được bao nhiêu số tự nhiên có 3 chữ số (có thể lặp lại chữ số)?",
    "options": [
      "125",
      "25",
      "60",
      "15"
    ],
    "correctIndex": 0,
    "hint": "Mỗi vị trí hàng trăm, chục, đơn vị đều có 5 cách chọn.",
    "explanation": "Bước 1: Gọi số có 3 chữ số là abc.\nBước 2: Chọn a có 5 cách, chọn b có 5 cách, chọn c có 5 cách (vì được lặp lại).\nBước 3: Áp dụng quy tắc nhân: 5·5·5 = 125 số."
  },
  {
    "id": "M10_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng, quy tắc nhân và sơ đồ hình cây",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ các chữ số {1; 2; 3; 4; 5}, lập được bao nhiêu số tự nhiên có 3 chữ số ĐÔI MỘT KHÁC NHAU?",
    "options": [
      "20",
      "60",
      "125",
      "120"
    ],
    "correctIndex": 1,
    "hint": "Số cách chọn giảm dần: 5, 4, 3.",
    "explanation": "Bước 1: Chọn chữ số hàng trăm có 5 cách.\nBước 2: Chọn chữ số hàng chục (khác hàng trăm) có 4 cách; hàng đơn vị có 3 cách.\nBước 3: Theo quy tắc nhân: 5·4·3 = 60 số."
  },
  {
    "id": "M10_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng, quy tắc nhân và sơ đồ hình cây",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ các chữ số {0; 1; 2; 3; 4}, lập được bao nhiêu số tự nhiên chẵn có 2 chữ số khác nhau?",
    "options": [
      "8",
      "12",
      "11",
      "10"
    ],
    "correctIndex": 3,
    "hint": "Chia 2 trường hợp: chữ số tận cùng bằng 0, và chữ số tận cùng thuộc {2; 4}.",
    "explanation": "Bước 1: TH1 (tận cùng là 0): hàng chục chọn từ {1; 2; 3; 4} có 4 cách ⇒ 4 số.\nBước 2: TH2 (tận cùng là 2 hoặc 4): có 2 cách chọn hàng đơn vị; hàng chục khác 0 và khác hàng đơn vị nên có 3 cách ⇒ 2·3 = 6 số.\nBước 3: Áp dụng quy tắc cộng: 4 + 6 = 10 số."
  },
  {
    "id": "M10_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng, quy tắc nhân và sơ đồ hình cây",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quán ăn có 3 món khai vị, 4 món chính và 2 món tráng miệng. Một khách chọn thực đơn gồm 1 món chính và 1 trong hai (khai vị hoặc tráng miệng). Số cách chọn là:",
    "options": [
      "14",
      "24",
      "9",
      "20"
    ],
    "correctIndex": 3,
    "hint": "Chọn món chính có 4 cách; chọn món kèm (khai vị HOẶC tráng miệng) có 3 + 2 = 5 cách.",
    "explanation": "Bước 1: Công đoạn 1 (chọn 1 món chính): có 4 cách.\nBước 2: Công đoạn 2 (chọn 1 khai vị hoặc 1 tráng miệng): theo quy tắc cộng có 3 + 2 = 5 cách.\nBước 3: Theo quy tắc nhân: 4·5 = 20 cách chọn thực đơn."
  },
  {
    "id": "M10_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng, quy tắc nhân và sơ đồ hình cây",
    "category": "application",
    "difficulty": "medium",
    "question": "Có bao nhiêu số tự nhiên có 4 chữ số mà tất cả các chữ số đều lẻ?",
    "options": [
      "500",
      "625",
      "120",
      "256"
    ],
    "correctIndex": 1,
    "hint": "Tập các chữ số lẻ là {1; 3; 5; 7; 9} (có 5 chữ số).",
    "explanation": "Bước 1: Tập chữ số lẻ gồm 5 phần tử {1; 3; 5; 7; 9} (không chứa số 0).\nBước 2: Mỗi vị trí trong 4 chữ số đều có 5 cách chọn.\nBước 3: Tổng số lập được là 5⁴ = 625 số."
  },
  {
    "id": "M10_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng, quy tắc nhân và sơ đồ hình cây",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một mã PIN gồm 4 kí tự, trong đó 2 kí tự đầu là chữ cái tiếng Anh in hoa (26 chữ, có thể lặp) và 2 kí tự sau là chữ số từ 0 đến 9 (khác nhau). Số mã PIN khác nhau có thể tạo ra là:",
    "options": [
      "67600",
      "60840",
      "58500",
      "65000"
    ],
    "correctIndex": 1,
    "hint": "26·26·10·9.",
    "explanation": "Bước 1: Chọn 2 chữ cái đầu (có lặp): 26·26 = 676 cách.\nBước 2: Chọn 2 chữ số cuối (khác nhau): 10·9 = 90 cách.\nBước 3: Áp dụng quy tắc nhân: 676·90 = 60840 mã PIN."
  },
  {
    "id": "M10_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Quy tắc cộng, quy tắc nhân và sơ đồ hình cây",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Số ước số nguyên dương của số 72 bằng:",
    "options": [
      "16",
      "12",
      "8",
      "10"
    ],
    "correctIndex": 1,
    "hint": "Phân tích ra thừa số nguyên tố 72 = 2³·3² rồi dùng công thức (α + 1)(β + 1).",
    "explanation": "Bước 1: Phân tích ra thừa số nguyên tố: 72 = 8·9 = 2³·3².\nBước 2: Mỗi ước nguyên dương có dạng 2^a·3^b với a ∈ {0; 1; 2; 3} (4 cách) và b ∈ {0; 1; 2} (3 cách).\nBước 3: Áp dụng quy tắc nhân: 4·3 = 12 ước nguyên dương."
  },
  {
    "id": "M10_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hoán vị và chỉnh hợp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số cách xếp 5 học sinh vào một hàng ngang gồm 5 ghế là:",
    "options": [
      "24",
      "120",
      "25",
      "60"
    ],
    "correctIndex": 1,
    "hint": "Hoán vị của 5 phần tử: P₅ = 5!.",
    "explanation": "Bước 1: Mỗi cách xếp thứ tự 5 học sinh là một hoán vị của 5 phần tử.\nBước 2: Áp dụng công thức P₅ = 5! = 5·4·3·2·1.\nBước 3: Tính được 120 cách."
  },
  {
    "id": "M10_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hoán vị và chỉnh hợp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giá trị của chỉnh hợp A₇² bằng:",
    "options": [
      "42",
      "14",
      "49",
      "21"
    ],
    "correctIndex": 0,
    "hint": "A_n^k = n! / (n - k)! = 7·6.",
    "explanation": "Bước 1: Áp dụng công thức chỉnh hợp: A₇² = 7! / (7 - 2)! = 7! / 5!.\nBước 2: Rút gọn: 7·6.\nBước 3: Kết quả bằng 42."
  },
  {
    "id": "M10_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hoán vị và chỉnh hợp",
    "category": "application",
    "difficulty": "easy",
    "question": "Một lớp có 10 học sinh ứng cử vào 3 vị trí khác nhau: Lớp trưởng, Lớp phó và Thủ quỹ (mỗi người giữ tối đa 1 vị trí). Số cách chọn là:",
    "options": [
      "720",
      "120",
      "1000",
      "30"
    ],
    "correctIndex": 0,
    "hint": "Các vị trí có phân biệt vai trò nên dùng chỉnh hợp A₁₀³.",
    "explanation": "Bước 1: Vì 3 vị trí khác nhau (có thứ tự vai trò) nên mỗi cách chọn là một chỉnh hợp chập 3 của 10.\nBước 2: Áp dụng công thức A₁₀³ = 10·9·8.\nBước 3: Kết quả là 720 cách."
  },
  {
    "id": "M10_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hoán vị và chỉnh hợp",
    "category": "application",
    "difficulty": "medium",
    "question": "Số cách xếp 4 bạn nam và 3 bạn nữ thành một hàng dọc sao cho các bạn nữ luôn đứng cạnh nhau là:",
    "options": [
      "288",
      "5040",
      "720",
      "144"
    ],
    "correctIndex": 2,
    "hint": "Buộc 3 bạn nữ thành 1 khối, xếp 5 đối tượng (4 nam + 1 khối) rồi hoán vị trong khối nữ.",
    "explanation": "Bước 1: Xem 3 bạn nữ là một nhóm X duy nhất.\nBước 2: Xếp 4 bạn nam và nhóm X thành hàng dọc có 5! = 120 cách.\nBước 3: Hoán vị 3 bạn nữ bên trong nhóm X có 3! = 6 cách. Tổng cộng: 120·6 = 720 cách."
  },
  {
    "id": "M10_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hoán vị và chỉnh hợp",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ các chữ số {1; 2; 3; 4; 5; 6}, lập được bao nhiêu số tự nhiên có 4 chữ số khác nhau và bắt đầu bằng chữ số 2?",
    "options": [
      "360",
      "24",
      "120",
      "60"
    ],
    "correctIndex": 3,
    "hint": "Cố định chữ số đầu là 2, chọn và xếp 3 chữ số còn lại từ 5 chữ số còn lại.",
    "explanation": "Bước 1: Chữ số hàng nghìn đã cố định là 2 (1 cách).\nBước 2: Chọn có thứ tự 3 chữ số còn lại từ tập {1; 3; 4; 5; 6} (5 phần tử).\nBước 3: Số cách là A₅³ = 5·4·3 = 60 số."
  },
  {
    "id": "M10_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hoán vị và chỉnh hợp",
    "category": "application",
    "difficulty": "medium",
    "question": "Giải phương trình A_n² = 30 với n ∈ ℕ, n ≥ 2:",
    "options": [
      "n = 15",
      "n = 6",
      "n = 5",
      "n = 7"
    ],
    "correctIndex": 1,
    "hint": "A_n² = n(n - 1) = 30.",
    "explanation": "Bước 1: Khai triển công thức: n(n - 1) = 30 ⇔ n² - n - 30 = 0.\nBước 2: Phân tích (n - 6)(n + 5) = 0 ⇒ n = 6 hoặc n = -5.\nBước 3: Vì n ≥ 2 nên nhận n = 6."
  },
  {
    "id": "M10_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hoán vị và chỉnh hợp",
    "category": "application",
    "difficulty": "medium",
    "question": "Có bao nhiêu cách xếp 6 quyển sách khác nhau lên một kệ ngang sao cho 2 quyển sách Toán và Lí KHÔNG đứng cạnh nhau?",
    "options": [
      "600",
      "240",
      "720",
      "480"
    ],
    "correctIndex": 3,
    "hint": "Lấy tổng số cách xếp (6!) trừ đi số cách mà 2 quyển đứng cạnh nhau (5!·2!).",
    "explanation": "Bước 1: Tổng số cách xếp tùy ý 6 quyển sách: 6! = 720 cách.\nBước 2: Số cách để Toán và Lí đứng cạnh nhau (buộc thành 1 nhóm): 5!·2! = 120·2 = 240 cách.\nBước 3: Số cách không đứng cạnh nhau: 720 - 240 = 480 cách."
  },
  {
    "id": "M10_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hoán vị và chỉnh hợp",
    "category": "application",
    "difficulty": "medium",
    "question": "Số cách xếp 3 bạn nam và 3 bạn nữ vào 6 ghế hàng ngang sao cho nam và nữ ngồi xen kẽ nhau là:",
    "options": [
      "144",
      "36",
      "120",
      "72"
    ],
    "correctIndex": 3,
    "hint": "Hai trường hợp vị trí: Nam-Nữ-Nam-Nữ-Nam-Nữ hoặc Nữ-Nam-Nữ-Nam-Nữ-Nam.",
    "explanation": "Bước 1: TH1 (Nam ngồi ghế lẻ 1, 3, 5; Nữ ngồi ghế chẵn 2, 4, 6): có 3!·3! = 36 cách.\nBước 2: TH2 (Nữ ngồi ghế lẻ; Nam ngồi ghế chẵn): có 3!·3! = 36 cách.\nBước 3: Áp dụng quy tắc cộng: 36 + 36 = 72 cách."
  },
  {
    "id": "M10_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hoán vị và chỉnh hợp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Xếp 5 người vào một bàn tròn gồm 5 ghế (chỉ tính vị trí tương đối giữa các người, hai cách xoay tròn trùng nhau là một). Số cách xếp là:",
    "options": [
      "12",
      "60",
      "120",
      "24"
    ],
    "correctIndex": 3,
    "hint": "Hoán vị vòng quanh của n phần tử là (n - 1)!.",
    "explanation": "Bước 1: Cố định vị trí 1 người bất kì để làm mốc chống trùng do xoay vòng.\nBước 2: Xếp 4 người còn lại vào 4 ghế trống theo chiều kim đồng hồ.\nBước 3: Số cách xếp là (5 - 1)! = 4! = 24 cách."
  },
  {
    "id": "M10_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hoán vị và chỉnh hợp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Số tự nhiên có 3 chữ số khác nhau lập từ {1; 2; 3; 4; 5} có tổng tất cả các số đó bằng:",
    "options": [
      "20000",
      "18600",
      "19980",
      "16650"
    ],
    "correctIndex": 2,
    "hint": "Mỗi chữ số xuất hiện A₄² = 12 lần ở mỗi hàng trăm, chục, đơn vị.",
    "explanation": "Bước 1: Có A₅³ = 60 số. Mỗi chữ số trong {1; 2; 3; 4; 5} xuất hiện 60/5 = 12 lần ở mỗi hàng.\nBước 2: Tổng các chữ số 1 + 2 + 3 + 4 + 5 = 15.\nBước 3: Tổng tất cả 60 số là 12·15·(100 + 10 + 1) = 180·111 = 19980."
  },
  {
    "id": "M10_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ hợp và bài toán chọn nhóm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giá trị của tổ hợp C₈³ bằng:",
    "options": [
      "336",
      "24",
      "28",
      "56"
    ],
    "correctIndex": 3,
    "hint": "C₈³ = (8·7·6) / (3·2·1).",
    "explanation": "Bước 1: Áp dụng công thức C_n^k = n! / [k!(n - k)!].\nBước 2: Tính C₈³ = (8·7·6) / (3·2·1) = 336 / 6.\nBước 3: Kết quả bằng 56."
  },
  {
    "id": "M10_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ hợp và bài toán chọn nhóm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một lớp có 20 học sinh. Số cách chọn ra một nhóm 3 học sinh đi trực nhật (không phân biệt nhiệm vụ) là:",
    "options": [
      "1140",
      "60",
      "2280",
      "6840"
    ],
    "correctIndex": 0,
    "hint": "Chọn không phân biệt thứ tự dùng tổ hợp C₂₀³.",
    "explanation": "Bước 1: Vì 3 học sinh có vai trò giống nhau nên dùng tổ hợp chập 3 của 20.\nBước 2: Tính C₂₀³ = (20·19·18) / (3·2·1) = 20·19·3.\nBước 3: Kết quả là 1140 cách."
  },
  {
    "id": "M10_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ hợp và bài toán chọn nhóm",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho 8 điểm phân biệt sao cho không có 3 điểm nào thẳng hàng. Số tam giác có 3 đỉnh là 3 trong 8 điểm đó là:",
    "options": [
      "56",
      "28",
      "336",
      "168"
    ],
    "correctIndex": 0,
    "hint": "Cứ 3 điểm không thẳng hàng tạo thành đúng 1 tam giác: C₈³.",
    "explanation": "Bước 1: Do không có 3 điểm nào thẳng hàng nên mọi cách chọn 3 điểm đều tạo thành 1 tam giác.\nBước 2: Số tam giác bằng C₈³ = (8·7·6)/6.\nBước 3: Tính được 56 tam giác."
  },
  {
    "id": "M10_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ hợp và bài toán chọn nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Một đa giác lồi có 10 cạnh (10 đỉnh). Số đường chéo của đa giác đó là:",
    "options": [
      "90",
      "35",
      "45",
      "40"
    ],
    "correctIndex": 1,
    "hint": "Số đường chéo = C₁₀² - 10 (trừ đi 10 cạnh của đa giác).",
    "explanation": "Bước 1: Số đoạn thẳng nối 2 đỉnh bất kì là C₁₀² = (10·9)/2 = 45.\nBước 2: Trừ đi 10 cạnh của đa giác lồi.\nBước 3: Số đường chéo là 45 - 10 = 35."
  },
  {
    "id": "M10_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ hợp và bài toán chọn nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Một tổ gồm 6 nam và 5 nữ. Số cách chọn ra 4 học sinh gồm đúng 2 nam và 2 nữ là:",
    "options": [
      "25",
      "150",
      "300",
      "330"
    ],
    "correctIndex": 1,
    "hint": "Chọn 2 nam trong 6 (C₆²) và 2 nữ trong 5 (C₅²) rồi nhân lại.",
    "explanation": "Bước 1: Số cách chọn 2 nam từ 6 nam: C₆² = 15.\nBước 2: Số cách chọn 2 nữ từ 5 nữ: C₅² = 10.\nBước 3: Áp dụng quy tắc nhân: 15·10 = 150 cách."
  },
  {
    "id": "M10_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ hợp và bài toán chọn nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hộp gồm 5 bi trắng và 4 bi đen. Số cách chọn ra 3 viên bi sao cho có ít nhất 1 viên bi đen là:",
    "options": [
      "74",
      "84",
      "10",
      "60"
    ],
    "correctIndex": 0,
    "hint": "Dùng phần bù: tổng số cách chọn 3 bi trừ đi số cách chọn cả 3 đều là bi trắng.",
    "explanation": "Bước 1: Tổng số cách chọn 3 bi bất kì từ 9 bi: C₉³ = (9·8·7)/6 = 84.\nBước 2: Số cách chọn 3 bi đều trắng (không có bi đen): C₅³ = 10.\nBước 3: Số cách có ít nhất 1 bi đen: 84 - 10 = 74 cách."
  },
  {
    "id": "M10_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ hợp và bài toán chọn nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong một giải bóng đá vòng tròn một lượt có 12 đội tham gia (hai đội bất kì gặp nhau đúng 1 lần). Tổng số trận đấu của giải là:",
    "options": [
      "55",
      "66",
      "132",
      "24"
    ],
    "correctIndex": 1,
    "hint": "Mỗi cặp 2 đội tạo ra đúng 1 trận đấu: C₁₂².",
    "explanation": "Bước 1: Mỗi trận đấu tương ứng với một cách chọn không thứ tự 2 đội trong 12 đội.\nBước 2: Áp dụng công thức C₁₂² = (12·11)/2.\nBước 3: Kết quả là 66 trận đấu."
  },
  {
    "id": "M10_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ hợp và bài toán chọn nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Đẳng thức nào sau đây đúng với mọi số nguyên k, n thỏa mãn 0 ≤ k ≤ n?",
    "options": [
      "C_n^k = A_n^k",
      "C_n^k = k! · A_n^k",
      "C_n^k = C_n^(n - k)",
      "C_n^k = C_n^(k + 1)"
    ],
    "correctIndex": 2,
    "hint": "Tính chất đối xứng của tổ hợp.",
    "explanation": "Bước 1: Theo công thức: C_n^k = n! / [k!(n - k)!].\nBước 2: Thay k bởi n - k được C_n^(n - k) = n! / [(n - k)!k!].\nBước 3: Hai vế hoàn toàn bằng nhau: C_n^k = C_n^(n - k)."
  },
  {
    "id": "M10_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ hợp và bài toán chọn nhóm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm số tự nhiên n thỏa mãn C_n² + C_n³ = 8·n (với n ≥ 3):",
    "options": [
      "n = 7",
      "n = 6",
      "n = 9",
      "n = 8"
    ],
    "correctIndex": 0,
    "hint": "Rút gọn vế trái thành n(n - 1)(n + 1)/6 rồi chia hai vế cho n.",
    "explanation": "Bước 1: Rút gọn vế trái: C_n² + C_n³ = n(n - 1)/2 + n(n - 1)(n - 2)/6 = n(n² - 1)/6.\nBước 2: Chia hai vế cho n > 0: (n² - 1)/6 = 8 ⇔ n² - 1 = 48 ⇔ n² = 49.\nBước 3: Vì n ∈ ℕ và n ≥ 3 nên n = 7 (kiểm tra: C₇² + C₇³ = 21 + 35 = 56 = 8·7)."
  },
  {
    "id": "M10_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ hợp và bài toán chọn nhóm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho 2 đường thẳng song song d₁ và d₂. Trên d₁ lấy 5 điểm phân biệt, trên d₂ lấy 4 điểm phân biệt. Số tam giác có 3 đỉnh là 3 trong 9 điểm trên là:",
    "options": [
      "84",
      "74",
      "64",
      "70"
    ],
    "correctIndex": 3,
    "hint": "Lấy tổng C₉³ trừ đi các bộ 3 điểm thẳng hàng trên d₁ (C₅³) và trên d₂ (C₄³).",
    "explanation": "Bước 1: Số cách chọn 3 điểm bất kì từ 9 điểm: C₉³ = 84.\nBước 2: Loại các bộ 3 điểm thẳng hàng: C₅³ = 10 (trên d₁) và C₄³ = 4 (trên d₂).\nBước 3: Số tam giác tạo thành: 84 - 10 - 4 = 70 tam giác."
  },
  {
    "id": "M10_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Nhị thức Newton (mũ 4, mũ 5)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khai triển biểu thức (x + 1)⁴ có tất cả bao nhiêu số hạng (sau khi rút gọn)?",
    "options": [
      "6",
      "5",
      "4",
      "3"
    ],
    "correctIndex": 1,
    "hint": "Khai triển (a + b)ⁿ có n + 1 số hạng.",
    "explanation": "Bước 1: Áp dụng công thức nhị thức Newton cho bậc n = 4.\nBước 2: Số số hạng trong khai triển (a + b)ⁿ là n + 1.\nBước 3: Vậy (x + 1)⁴ có 4 + 1 = 5 số hạng."
  },
  {
    "id": "M10_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Nhị thức Newton (mũ 4, mũ 5)",
    "category": "application",
    "difficulty": "easy",
    "question": "Hệ số của x³ trong khai triển nhị thức (x + 2)⁴ là:",
    "options": [
      "4",
      "12",
      "8",
      "24"
    ],
    "correctIndex": 2,
    "hint": "Số hạng chứa x³ là C₄¹·x³·2¹.",
    "explanation": "Bước 1: Số hạng tổng quát: C₄^k · x^(4 - k) · 2^k.\nBước 2: Để có x³ thì 4 - k = 3 ⇒ k = 1.\nBước 3: Hệ số là C₄¹ · 2¹ = 4·2 = 8."
  },
  {
    "id": "M10_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Nhị thức Newton (mũ 4, mũ 5)",
    "category": "application",
    "difficulty": "easy",
    "question": "Tổng tất cả các hệ số trong khai triển của nhị thức (2x - 1)⁵ bằng:",
    "options": [
      "-1",
      "32",
      "243",
      "1"
    ],
    "correctIndex": 3,
    "hint": "Thay x = 1 vào đa thức khai triển để tính tổng hệ số.",
    "explanation": "Bước 1: Tổng tất cả các hệ số của đa thức P(x) chính là giá trị P(1).\nBước 2: Thay x = 1 vào P(x) = (2x - 1)⁵.\nBước 3: Tính P(1) = (2·1 - 1)⁵ = 1⁵ = 1."
  },
  {
    "id": "M10_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Nhị thức Newton (mũ 4, mũ 5)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hệ số của x² trong khai triển (2x - 3)⁴ bằng:",
    "options": [
      "108",
      "216",
      "54",
      "-216"
    ],
    "correctIndex": 1,
    "hint": "k = 2: C₄² · (2x)² · (-3)².",
    "explanation": "Bước 1: Số hạng chứa x² ứng với 4 - k = 2 ⇒ k = 2.\nBước 2: Số hạng là C₄² · (2x)² · (-3)² = 6 · 4x² · 9.\nBước 3: Hệ số của x² là 6·4·9 = 216."
  },
  {
    "id": "M10_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Nhị thức Newton (mũ 4, mũ 5)",
    "category": "application",
    "difficulty": "medium",
    "question": "Số hạng chứa x³ trong khai triển (x - 2)⁵ là:",
    "options": [
      "40x³",
      "-80x³",
      "80x³",
      "-40x³"
    ],
    "correctIndex": 0,
    "hint": "Cẩn thận dấu trừ của (-2)² = +4!",
    "explanation": "Bước 1: Số hạng tổng quát: C₅^k · x^(5 - k) · (-2)^k.\nBước 2: Để có x³ thì 5 - k = 3 ⇒ k = 2.\nBước 3: Thay k = 2: C₅² · x³ · (-2)² = 10 · 4 · x³ = 40x³."
  },
  {
    "id": "M10_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Nhị thức Newton (mũ 4, mũ 5)",
    "category": "application",
    "difficulty": "medium",
    "question": "Số hạng không chứa x (hệ số tự do) trong khai triển (x + 2/x)⁴ là:",
    "options": [
      "24",
      "6",
      "16",
      "32"
    ],
    "correctIndex": 0,
    "hint": "Số mũ của x là (4 - k) - k = 4 - 2k = 0 ⇒ k = 2.",
    "explanation": "Bước 1: Số hạng tổng quát: C₄^k · x^(4 - k) · (2/x)^k = C₄^k · 2^k · x^(4 - 2k).\nBước 2: Số hạng không chứa x ⇔ 4 - 2k = 0 ⇔ k = 2.\nBước 3: Tính C₄² · 2² = 6·4 = 24."
  },
  {
    "id": "M10_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Nhị thức Newton (mũ 4, mũ 5)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hệ số của x⁴ trong khai triển (3x + 1)⁵ bằng:",
    "options": [
      "243",
      "405",
      "135",
      "81"
    ],
    "correctIndex": 1,
    "hint": "C₅¹ · (3x)⁴ · 1¹.",
    "explanation": "Bước 1: Số hạng chứa x⁴ ứng với k = 1.\nBước 2: Tính C₅¹ · (3x)⁴ · 1 = 5 · 81 · x⁴.\nBước 3: Hệ số của x⁴ là 5·81 = 405."
  },
  {
    "id": "M10_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Nhị thức Newton (mũ 4, mũ 5)",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính tổng S = C₅⁰ + C₅¹ + C₅² + C₅³ + C₅⁴ + C₅⁵:",
    "options": [
      "32",
      "16",
      "64",
      "31"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng khai triển (1 + 1)⁵.",
    "explanation": "Bước 1: Theo khai triển nhị thức Newton: (1 + x)⁵ = Σ C₅^k · x^k.\nBước 2: Thay x = 1 vào cả hai vế: (1 + 1)⁵ = C₅⁰ + C₅¹ + ... + C₅⁵.\nBước 3: Kết quả S = 2⁵ = 32."
  },
  {
    "id": "M10_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Nhị thức Newton (mũ 4, mũ 5)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hệ số của x² trong khai triển P(x) = (x + 1)⁴ + (x + 2)⁵ là:",
    "options": [
      "86",
      "74",
      "92",
      "80"
    ],
    "correctIndex": 0,
    "hint": "Tính riêng hệ số x² của (x + 1)⁴ và của (x + 2)⁵ rồi cộng lại.",
    "explanation": "Bước 1: Hệ số x² trong (x + 1)⁴ là C₄² · 1² = 6.\nBước 2: Hệ số x² trong (x + 2)⁵ là C₅³ · 2³ = 10 · 8 = 80.\nBước 3: Tổng hệ số x² trong P(x) là 6 + 80 = 86."
  },
  {
    "id": "M10_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Nhị thức Newton (mũ 4, mũ 5)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sử dụng khai triển nhị thức Newton, số hạng chứa x² trong khai triển (x² + 1/x)⁴ là:",
    "options": [
      "4x²",
      "12x²",
      "6x²",
      "x²"
    ],
    "correctIndex": 2,
    "hint": "Số mũ của x là 2(4 - k) - k = 8 - 3k = 2 ⇒ k = 2.",
    "explanation": "Bước 1: Số hạng tổng quát: C₄^k · (x²)^(4 - k) · x^(-k) = C₄^k · x^(8 - 3k).\nBước 2: Để có x² thì 8 - 3k = 2 ⇔ 3k = 6 ⇔ k = 2.\nBước 3: Thay k = 2: C₄² · x² = 6x²."
  },
  {
    "id": "M10_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Số gần đúng, sai số và xu thế trung tâm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quy tròn số gần đúng a = 123,456 đến hàng phần trăm ta được:",
    "options": [
      "123,46",
      "123,5",
      "123",
      "123,45"
    ],
    "correctIndex": 0,
    "hint": "Hàng phần trăm là chữ số thứ 2 sau dấu phẩy; xét chữ số thứ 3 là 6 ≥ 5.",
    "explanation": "Bước 1: Chữ số ở hàng phần trăm là 5, chữ số đứng ngay sau nó (hàng phần nghìn) là 6.\nBước 2: Vì 6 ≥ 5 nên ta cộng 1 vào hàng phần trăm (5 → 6).\nBước 3: Số quy tròn thu được là 123,46."
  },
  {
    "id": "M10_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Số gần đúng, sai số và xu thế trung tâm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho số gần đúng a = 37482 với độ chính xác d = 300. Số quy tròn của a là:",
    "options": [
      "37000",
      "37500",
      "37480",
      "38000"
    ],
    "correctIndex": 0,
    "hint": "Vì d = 300 thuộc hàng trăm nên ta quy tròn a đến hàng nghìn!",
    "explanation": "Bước 1: Độ chính xác d = 300 có hàng lớn nhất là hàng trăm.\nBước 2: Theo quy tắc, phải quy tròn số a đến hàng liền kề bên trái (hàng nghìn).\nBước 3: Chữ số hàng trăm là 4 < 5 nên làm tròn xuống thành 37000."
  },
  {
    "id": "M10_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Số gần đúng, sai số và xu thế trung tâm",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho mẫu số liệu: 4; 6; 8; 8; 10; 12. Số trung bình x̄ của mẫu số liệu là:",
    "options": [
      "8,5",
      "9",
      "8",
      "7"
    ],
    "correctIndex": 2,
    "hint": "Cộng tất cả 6 số rồi chia cho 6.",
    "explanation": "Bước 1: Tính tổng: 4 + 6 + 8 + 8 + 10 + 12 = 48.\nBước 2: Chia cho cỡ mẫu n = 6: x̄ = 48 / 6.\nBước 3: Kết quả x̄ = 8."
  },
  {
    "id": "M10_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Số gần đúng, sai số và xu thế trung tâm",
    "category": "application",
    "difficulty": "easy",
    "question": "Mốt (M₀) của mẫu số liệu: 3; 5; 7; 5; 8; 5; 9; 7 là:",
    "options": [
      "9",
      "7",
      "6",
      "5"
    ],
    "correctIndex": 3,
    "hint": "Mốt là giá trị xuất hiện với tần số lớn nhất trong mẫu.",
    "explanation": "Bước 1: Đếm tần số: số 3 (1 lần), 5 (3 lần), 7 (2 lần), 8 (1 lần), 9 (1 lần).\nBước 2: Giá trị xuất hiện nhiều nhất là 5 (3 lần).\nBước 3: Vậy mốt M₀ = 5."
  },
  {
    "id": "M10_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Số gần đúng, sai số và xu thế trung tâm",
    "category": "application",
    "difficulty": "medium",
    "question": "Trung vị (M_e) của mẫu số liệu: 12; 5; 8; 15; 7; 10; 20 là:",
    "options": [
      "10",
      "15",
      "12",
      "8"
    ],
    "correctIndex": 0,
    "hint": "Bước đầu tiên BẮT BUỘC phải sắp xếp mẫu theo thứ tự không giảm!",
    "explanation": "Bước 1: Sắp xếp mẫu tăng dần: 5; 7; 8; 10; 12; 15; 20.\nBước 2: Cỡ mẫu n = 7 (lẻ) nên trung vị là số hạng chính giữa (vị trí thứ 4).\nBước 3: Số hạng thứ 4 là 10, vậy M_e = 10."
  },
  {
    "id": "M10_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Số gần đúng, sai số và xu thế trung tâm",
    "category": "application",
    "difficulty": "medium",
    "question": "Trung vị (M_e) của mẫu số liệu đã sắp xếp: 2; 4; 6; 8; 10; 14 là:",
    "options": [
      "8",
      "7",
      "6",
      "7,3"
    ],
    "correctIndex": 1,
    "hint": "Với n = 6 (chẵn), trung vị là trung bình cộng hai số ở giữa (vị trí 3 và 4).",
    "explanation": "Bước 1: Mẫu đã được sắp xếp theo thứ tự tăng dần gồm n = 6 số.\nBước 2: Hai số chính giữa ở vị trí thứ 3 và thứ 4 là 6 và 8.\nBước 3: Trung vị M_e = (6 + 8) / 2 = 7."
  },
  {
    "id": "M10_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Số gần đúng, sai số và xu thế trung tâm",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm tứ phân vị thứ nhất Q₁ của mẫu số liệu: 2; 5; 7; 9; 11; 14; 18.",
    "options": [
      "6",
      "5",
      "7",
      "9"
    ],
    "correctIndex": 1,
    "hint": "Nửa bên trái (không kể trung vị 9) là {2; 5; 7}.",
    "explanation": "Bước 1: Trung vị Q₂ = 9 chia mẫu thành nửa trái {2; 5; 7} và nửa phải {11; 14; 18}.\nBước 2: Q₁ là trung vị của nửa số liệu bên trái {2; 5; 7}.\nBước 3: Phần tử chính giữa là 5, vậy Q₁ = 5."
  },
  {
    "id": "M10_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Số gần đúng, sai số và xu thế trung tâm",
    "category": "application",
    "difficulty": "medium",
    "question": "Đo chiều dài một chiếc bàn được kết quả l̄ = 120 cm ± 0,6 cm. Sai số tương đối của phép đo không vượt quá:",
    "options": [
      "0,6%",
      "1,2%",
      "0,2%",
      "0,5%"
    ],
    "correctIndex": 3,
    "hint": "δ_a ≤ d / |a|.",
    "explanation": "Bước 1: Xác định số gần đúng a = 120 cm và độ chính xác d = 0,6 cm.\nBước 2: Áp dụng công thức sai số tương đối: δ_a ≤ d / |a| = 0,6 / 120 = 0,005.\nBước 3: Đổi ra phần trăm: 0,005 = 0,5%."
  },
  {
    "id": "M10_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Số gần đúng, sai số và xu thế trung tâm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm tứ phân vị thứ ba Q₃ của mẫu số liệu (cỡ mẫu chẵn): 3; 5; 6; 8; 10; 12; 15; 20.",
    "options": [
      "12",
      "15",
      "13,5",
      "11"
    ],
    "correctIndex": 2,
    "hint": "Nửa bên phải gồm 4 số {10; 12; 15; 20}; Q₃ là trung bình cộng hai số giữa của nó.",
    "explanation": "Bước 1: Mẫu có n = 8 (đã tăng dần), nửa trái là {3; 5; 6; 8}, nửa phải là {10; 12; 15; 20}.\nBước 2: Q₃ là trung vị của nửa phải gồm 4 số: hai số giữa là 12 và 15.\nBước 3: Tính Q₃ = (12 + 15) / 2 = 13,5."
  },
  {
    "id": "M10_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Số gần đúng, sai số và xu thế trung tâm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một lớp có 20 học sinh nam có điểm trung bình Toán là 7,2 và 25 học sinh nữ có điểm trung bình Toán là 8,1. Điểm trung bình của cả lớp 45 học sinh là:",
    "options": [
      "7,65",
      "7,8",
      "7,7",
      "7,6"
    ],
    "correctIndex": 2,
    "hint": "Tổng điểm cả lớp = 20·7,2 + 25·8,1.",
    "explanation": "Bước 1: Tổng điểm nhóm nam: 20·7,2 = 144. Tổng điểm nhóm nữ: 25·8,1 = 202,5.\nBước 2: Tổng điểm cả lớp: 144 + 202,5 = 346,5.\nBước 3: Điểm trung bình cả lớp: 346,5 / 45 = 7,7."
  },
  {
    "id": "M10_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các số đặc trưng đo độ phân tán",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khoảng biến thiên R của mẫu số liệu: 12; 18; 9; 25; 14; 21 là:",
    "options": [
      "12",
      "25",
      "16",
      "9"
    ],
    "correctIndex": 2,
    "hint": "R = giá trị lớn nhất - giá trị nhỏ nhất.",
    "explanation": "Bước 1: Tìm giá trị lớn nhất max = 25 và giá trị nhỏ nhất min = 9.\nBước 2: Áp dụng công thức R = max - min.\nBước 3: Tính R = 25 - 9 = 16."
  },
  {
    "id": "M10_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các số đặc trưng đo độ phân tán",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một mẫu số liệu có phương sai s² = 16. Độ lệch chuẩn s của mẫu số liệu đó là:",
    "options": [
      "2",
      "8",
      "256",
      "4"
    ],
    "correctIndex": 3,
    "hint": "Độ lệch chuẩn s = √(s²).",
    "explanation": "Bước 1: Độ lệch chuẩn luôn là căn bậc hai không âm của phương sai.\nBước 2: Áp dụng s = √(s²) = √16.\nBước 3: Kết quả s = 4."
  },
  {
    "id": "M10_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các số đặc trưng đo độ phân tán",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho mẫu số liệu có Q₁ = 15 và Q₃ = 27. Khoảng tứ phân vị Δ_Q của mẫu là:",
    "options": [
      "21",
      "12",
      "6",
      "42"
    ],
    "correctIndex": 1,
    "hint": "Δ_Q = Q₃ - Q₁.",
    "explanation": "Bước 1: Áp dụng công thức khoảng tứ phân vị: Δ_Q = Q₃ - Q₁.\nBước 2: Thay số: 27 - 15.\nBước 3: Kết quả Δ_Q = 12."
  },
  {
    "id": "M10_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các số đặc trưng đo độ phân tán",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương sai s² (theo công thức chia cho n) của mẫu số liệu: 2; 4; 6; 8; 10 là:",
    "options": [
      "6",
      "8",
      "10",
      "4"
    ],
    "correctIndex": 1,
    "hint": "Số trung bình x̄ = 6; tính trung bình cộng của (x_i - x̄)².",
    "explanation": "Bước 1: Tính trung bình: x̄ = (2 + 4 + 6 + 8 + 10)/5 = 6.\nBước 2: Tính tổng bình phương độ lệch: (2-6)² + (4-6)² + (6-6)² + (8-6)² + (10-6)² = 16 + 4 + 0 + 4 + 16 = 40.\nBước 3: Phương sai s² = 40 / 5 = 8."
  },
  {
    "id": "M10_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các số đặc trưng đo độ phân tán",
    "category": "application",
    "difficulty": "medium",
    "question": "Độ lệch chuẩn s của mẫu số liệu: 4; 4; 4; 4; 4 là:",
    "options": [
      "4",
      "0",
      "2",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Mọi giá trị đều bằng số trung bình nên không có sự phân tán.",
    "explanation": "Bước 1: Số trung bình của mẫu là x̄ = 4.\nBước 2: Độ lệch của mỗi phần tử so với trung bình đều bằng 0.\nBước 3: Do đó phương sai s² = 0 và độ lệch chuẩn s = 0."
  },
  {
    "id": "M10_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các số đặc trưng đo độ phân tán",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm khoảng tứ phân vị Δ_Q của mẫu số liệu: 1; 3; 5; 7; 9; 11; 13.",
    "options": [
      "4",
      "12",
      "8",
      "6"
    ],
    "correctIndex": 2,
    "hint": "Q₁ = 3 (giữa {1; 3; 5}) và Q₃ = 11 (giữa {9; 11; 13}).",
    "explanation": "Bước 1: Trung vị Q₂ = 7; nửa trái {1; 3; 5} có Q₁ = 3; nửa phải {9; 11; 13} có Q₃ = 11.\nBước 2: Áp dụng công thức Δ_Q = Q₃ - Q₁ = 11 - 3.\nBước 3: Kết quả Δ_Q = 8."
  },
  {
    "id": "M10_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các số đặc trưng đo độ phân tán",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai lớp có cùng điểm trung bình Toán là 7,5. Lớp A có độ lệch chuẩn s_A = 0,8; lớp B có độ lệch chuẩn s_B = 1,9. Nhận xét nào đúng?",
    "options": [
      "Điểm số của lớp B đồng đều hơn lớp A.",
      "Lớp A học giỏi hơn lớp B nhiều.",
      "Điểm số của lớp A đồng đều hơn lớp B.",
      "Hai lớp có độ phân tán điểm như nhau."
    ],
    "correctIndex": 2,
    "hint": "Độ lệch chuẩn càng nhỏ thì số liệu càng tập trung quanh giá trị trung bình (càng đồng đều).",
    "explanation": "Bước 1: Độ lệch chuẩn đo mức độ phân tán quanh số trung bình.\nBước 2: So sánh thấy s_A = 0,8 < s_B = 1,9.\nBước 3: Vậy điểm của học sinh lớp A đồng đều (ít biến động) hơn lớp B."
  },
  {
    "id": "M10_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các số đặc trưng đo độ phân tán",
    "category": "application",
    "difficulty": "medium",
    "question": "Theo quy tắc phát hiện giá trị bất thường dựa trên Δ_Q, một giá trị x được coi là bất thường nếu:",
    "options": [
      "x < Q₁ - Δ_Q hoặc x > Q₃ + Δ_Q.",
      "x < Q₁ hoặc x > Q₃.",
      "x < Q₁ - 1,5·Δ_Q hoặc x > Q₃ + 1,5·Δ_Q.",
      "x < Q₂ - 2·Δ_Q hoặc x > Q₂ + 2·Δ_Q."
    ],
    "correctIndex": 2,
    "hint": "Công thức Tukey chuẩn trong SGK Toán 10 GDPT 2018 dùng hệ số 1,5.",
    "explanation": "Bước 1: Quy tắc phát hiện giá trị bất thường (ngoại lệ) dùng khoảng tứ phân vị Δ_Q = Q₃ - Q₁.\nBước 2: Ngưỡng dưới là Q₁ - 1,5·Δ_Q và ngưỡng trên là Q₃ + 1,5·Δ_Q.\nBước 3: Giá trị nào nằm ngoài đoạn [Q₁ - 1,5·Δ_Q; Q₃ + 1,5·Δ_Q] bị coi là bất thường."
  },
  {
    "id": "M10_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các số đặc trưng đo độ phân tán",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một mẫu số liệu có Q₁ = 20, Q₃ = 30. Trong các giá trị sau, giá trị nào bị coi là GIÁ TRỊ BẤT THƯỜNG?",
    "options": [
      "40",
      "48",
      "44",
      "10"
    ],
    "correctIndex": 1,
    "hint": "Δ_Q = 10 ⇒ ngưỡng là [20 - 15; 30 + 15] = [5; 45].",
    "explanation": "Bước 1: Tính Δ_Q = Q₃ - Q₁ = 30 - 20 = 10.\nBước 2: Ngưỡng dưới: 20 - 1,5·10 = 5; ngưỡng trên: 30 + 1,5·10 = 45.\nBước 3: So sánh: 10, 40, 44 đều nằm trong [5; 45]; chỉ có 48 > 45 là giá trị bất thường."
  },
  {
    "id": "M10_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các số đặc trưng đo độ phân tán",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu ta cộng thêm 5 vào mọi giá trị của một mẫu số liệu có độ lệch chuẩn s = 3,2 thì độ lệch chuẩn của mẫu số liệu mới bằng:",
    "options": [
      "5",
      "16",
      "8,2",
      "3,2"
    ],
    "correctIndex": 3,
    "hint": "Tịnh tiến toàn bộ dữ liệu không làm thay đổi độ phân tán.",
    "explanation": "Bước 1: Khi cộng thêm cùng một hằng số c = 5 vào mọi x_i, số trung bình mới là x̄' = x̄ + 5.\nBước 2: Hiệu mới (x_i + 5) - (x̄ + 5) = x_i - x̄ không đổi.\nBước 3: Vì vậy phương sai và độ lệch chuẩn không đổi: s' = s = 3,2."
  },
  {
    "id": "M10_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Không gian mẫu, biến cố và xác suất cổ điển",
    "category": "theory",
    "difficulty": "easy",
    "question": "Gieo hai con xúc xắc cân đối và đồng chất. Số phần tử của không gian mẫu n(Ω) bằng:",
    "options": [
      "12",
      "6",
      "36",
      "18"
    ],
    "correctIndex": 2,
    "hint": "Mỗi con xúc xắc có 6 kết quả khả năng.",
    "explanation": "Bước 1: Gieo con xúc xắc thứ nhất có 6 kết quả.\nBước 2: Gieo con xúc xắc thứ hai có 6 kết quả.\nBước 3: Theo quy tắc nhân: n(Ω) = 6·6 = 36."
  },
  {
    "id": "M10_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Không gian mẫu, biến cố và xác suất cổ điển",
    "category": "application",
    "difficulty": "easy",
    "question": "Gieo một đồng xu cân đối 3 lần liên tiếp. Xác suất để cả 3 lần đều xuất hiện mặt sấp là:",
    "options": [
      "1/6",
      "1/4",
      "3/8",
      "1/8"
    ],
    "correctIndex": 3,
    "hint": "n(Ω) = 2³ = 8; chỉ có 1 kết quả là (S, S, S).",
    "explanation": "Bước 1: Số phần tử không gian mẫu: n(Ω) = 2³ = 8.\nBước 2: Biến cố A = \"Cả 3 lần đều sấp\" = {(S; S; S)} ⇒ n(A) = 1.\nBước 3: Xác suất P(A) = n(A)/n(Ω) = 1/8."
  },
  {
    "id": "M10_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Không gian mẫu, biến cố và xác suất cổ điển",
    "category": "application",
    "difficulty": "easy",
    "question": "Một hộp chứa 4 bi đỏ và 6 bi xanh. Lấy ngẫu nhiên 1 viên bi. Xác suất để lấy được viên bi đỏ là:",
    "options": [
      "2/3",
      "2/5",
      "1/4",
      "3/5"
    ],
    "correctIndex": 1,
    "hint": "P(A) = số bi đỏ / tổng số bi.",
    "explanation": "Bước 1: Tổng số viên bi: n(Ω) = 4 + 6 = 10.\nBước 2: Số kết quả thuận lợi (lấy được bi đỏ): n(A) = 4.\nBước 3: Xác suất P(A) = 4/10 = 2/5."
  },
  {
    "id": "M10_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Không gian mẫu, biến cố và xác suất cổ điển",
    "category": "application",
    "difficulty": "medium",
    "question": "Gieo hai con xúc xắc cân đối. Xác suất để tổng số chấm trên hai con xúc xắc bằng 7 là:",
    "options": [
      "7/36",
      "1/9",
      "1/6",
      "5/36"
    ],
    "correctIndex": 2,
    "hint": "Liệt kê các cặp (a; b) có a + b = 7: (1;6), (2;5), (3;4), (4;3), (5;2), (6;1).",
    "explanation": "Bước 1: Không gian mẫu n(Ω) = 36.\nBước 2: Các cặp có tổng bằng 7 gồm 6 cặp: (1;6), (2;5), (3;4), (4;3), (5;2), (6;1) ⇒ n(A) = 6.\nBước 3: Xác suất P(A) = 6/36 = 1/6."
  },
  {
    "id": "M10_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Không gian mẫu, biến cố và xác suất cổ điển",
    "category": "application",
    "difficulty": "medium",
    "question": "Chọn ngẫu nhiên 1 số tự nhiên từ tập S = {1; 2; 3; ...; 20}. Xác suất để chọn được số chia hết cho 3 là:",
    "options": [
      "7/20",
      "3/10",
      "1/4",
      "1/3"
    ],
    "correctIndex": 1,
    "hint": "Các bội của 3 trong đoạn [1; 20] là {3; 6; 9; 12; 15; 18}.",
    "explanation": "Bước 1: n(Ω) = 20.\nBước 2: Liệt kê các số chia hết cho 3: {3; 6; 9; 12; 15; 18} ⇒ n(A) = 6.\nBước 3: Xác suất P(A) = 6/20 = 3/10."
  },
  {
    "id": "M10_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Không gian mẫu, biến cố và xác suất cổ điển",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hộp gồm 5 bi xanh và 3 bi đỏ. Lấy ngẫu nhiên đồng thời 2 viên bi. Xác suất để cả 2 viên bi đều màu xanh là:",
    "options": [
      "5/14",
      "3/28",
      "10/28",
      "5/8"
    ],
    "correctIndex": 0,
    "hint": "n(Ω) = C₈² = 28; n(A) = C₅² = 10.",
    "explanation": "Bước 1: Số cách chọn 2 bi bất kì: n(Ω) = C₈² = 28.\nBước 2: Số cách chọn 2 bi xanh từ 5 bi xanh: n(A) = C₅² = 10.\nBước 3: Xác suất P(A) = 10/28 = 5/14."
  },
  {
    "id": "M10_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Không gian mẫu, biến cố và xác suất cổ điển",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu xác suất của biến cố A là P(A) = 0,35 thì xác suất của biến cố đối Ā bằng:",
    "options": [
      "0,15",
      "0,35",
      "0,70",
      "0,65"
    ],
    "correctIndex": 3,
    "hint": "P(Ā) = 1 - P(A).",
    "explanation": "Bước 1: Áp dụng quy tắc biến cố đối: P(Ā) = 1 - P(A).\nBước 2: Thay P(A) = 0,35: 1 - 0,35.\nBước 3: Kết quả P(Ā) = 0,65."
  },
  {
    "id": "M10_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Không gian mẫu, biến cố và xác suất cổ điển",
    "category": "application",
    "difficulty": "medium",
    "question": "Rút ngẫu nhiên 1 lá bài từ bộ bài tây chuẩn 52 lá. Xác suất để rút được lá bài hình Át (A) hoặc lá cơ là:",
    "options": [
      "4/13",
      "1/4",
      "1/13",
      "17/52"
    ],
    "correctIndex": 0,
    "hint": "Có 4 lá Át, 13 lá cơ và trùng nhau đúng 1 lá Át cơ!",
    "explanation": "Bước 1: n(Ω) = 52.\nBước 2: Số lá Át hoặc cơ: 4 + 13 - 1 = 16 lá (trừ đi 1 lá Át cơ bị đếm 2 lần).\nBước 3: Xác suất P = 16/52 = 4/13."
  },
  {
    "id": "M10_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Không gian mẫu, biến cố và xác suất cổ điển",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một hộp gồm 4 bi trắng, 5 bi đen. Lấy ngẫu nhiên đồng thời 3 viên bi. Xác suất để có ít nhất 1 viên bi trắng là:",
    "options": [
      "37/42",
      "5/42",
      "4/9",
      "19/21"
    ],
    "correctIndex": 0,
    "hint": "Dùng biến cố đối: cả 3 viên đều đen.",
    "explanation": "Bước 1: n(Ω) = C₉³ = (9·8·7)/6 = 84.\nBước 2: Biến cố đối Ā = \"cả 3 bi đều đen\" ⇒ n(Ā) = C₅³ = 10.\nBước 3: P(A) = 1 - 10/84 = 74/84 = 37/42."
  },
  {
    "id": "M10_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Không gian mẫu, biến cố và xác suất cổ điển",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Xếp ngẫu nhiên 5 bạn (trong đó có An và Bình) vào một hàng ngang 5 ghế. Xác suất để An và Bình ngồi cạnh nhau là:",
    "options": [
      "1/4",
      "3/5",
      "2/5",
      "1/5"
    ],
    "correctIndex": 2,
    "hint": "n(Ω) = 5!; buộc An và Bình thành 1 khối ⇒ n(A) = 4!·2!.",
    "explanation": "Bước 1: Tổng số cách xếp tùy ý: n(Ω) = 5! = 120.\nBước 2: Xem An và Bình là một khối, xếp 4 đối tượng có 4! cách, đổi chỗ trong khối có 2! cách ⇒ n(A) = 4!·2! = 48.\nBước 3: Xác suất P(A) = 48/120 = 2/5."
  },
  {
    "id": "M10_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp cuối năm Toán 10",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cho hai tập hợp A = (-2; 4] và B = [1; 6). Tập hợp A ∩ B là:",
    "options": [
      "[1; 4]",
      "(-2; 6)",
      "[-2; 6]",
      "(1; 4]"
    ],
    "correctIndex": 0,
    "hint": "Lấy phần chung: đầu trái max(-2; 1) = 1 (lấy), đầu phải min(4; 6) = 4 (lấy).",
    "explanation": "Bước 1: Biểu diễn hai tập trên trục số: A = (-2; 4], B = [1; 6).\nBước 2: Xác định phần chung nằm giữa 1 và 4.\nBước 3: Cả hai đầu 1 và 4 đều thuộc cả A và B nên A ∩ B = [1; 4]."
  },
  {
    "id": "M10_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp cuối năm Toán 10",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tập nghiệm của bất phương trình -x² + 5x - 6 ≥ 0 là:",
    "options": [
      "[2; 3]",
      "(2; 3)",
      "[-3; -2]",
      "(-∞; 2] ∪ [3; +∞)"
    ],
    "correctIndex": 0,
    "hint": "a = -1 < 0, tam thức ≥ 0 (trái dấu a) trong đoạn giữa hai nghiệm 2 và 3.",
    "explanation": "Bước 1: Nghiệm của -x² + 5x - 6 = 0 là x = 2 và x = 3.\nBước 2: Vì hệ số a = -1 < 0 nên tam thức không âm trong đoạn [2; 3].\nBước 3: Vậy tập nghiệm là [2; 3]."
  },
  {
    "id": "M10_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp cuối năm Toán 10",
    "category": "exam",
    "difficulty": "easy",
    "question": "Giá trị của sin 150° + cos 180° bằng:",
    "options": [
      "-1/2",
      "-3/2",
      "3/2",
      "1/2"
    ],
    "correctIndex": 0,
    "hint": "sin 150° = sin 30° = 1/2 và cos 180° = -1.",
    "explanation": "Bước 1: Áp dụng góc bù: sin 150° = sin(180° - 30°) = sin 30° = 1/2.\nBước 2: Giá trị đặc biệt cos 180° = -1.\nBước 3: Cộng lại: 1/2 + (-1) = -1/2."
  },
  {
    "id": "M10_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp cuối năm Toán 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong mặt phẳng Oxy, cho A(2; -1), B(5; 3). Đường thẳng đi qua A và vuông góc với AB có phương trình là:",
    "options": [
      "3x + 4y + 2 = 0",
      "3x - 4y - 10 = 0",
      "3x + 4y - 2 = 0",
      "4x - 3y - 11 = 0"
    ],
    "correctIndex": 2,
    "hint": "Đường thẳng đi qua A(2; -1) và nhận AB→ = (3; 4) làm VTPT.",
    "explanation": "Bước 1: Tính AB→ = (5 - 2; 3 - (-1)) = (3; 4).\nBước 2: Đường thẳng vuông góc AB nhận n→ = (3; 4) làm VTPT: 3(x - 2) + 4(y + 1) = 0.\nBước 3: Rút gọn được 3x + 4y - 2 = 0."
  },
  {
    "id": "M10_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp cuối năm Toán 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đường tròn (C): x² + y² - 6x + 8y = 0 có tâm I và bán kính R là:",
    "options": [
      "I(-3; 4), R = 5",
      "I(6; -8), R = 10",
      "I(3; -4), R = 25",
      "I(3; -4), R = 5"
    ],
    "correctIndex": 3,
    "hint": "a = 3, b = -4, c = 0.",
    "explanation": "Bước 1: Xác định tâm I(3; -4) bằng cách chia hệ số của x, y cho -2.\nBước 2: Tính R = √(3² + (-4)² - 0) = √(9 + 16) = √25.\nBước 3: Vậy R = 5."
  },
  {
    "id": "M10_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp cuối năm Toán 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho elip (E): x²/100 + y²/64 = 1. Tiêu cự và tâm sai của elip (E) lần lượt là:",
    "options": [
      "20 và 4/5",
      "12 và 3/5",
      "12 và 4/5",
      "6 và 3/5"
    ],
    "correctIndex": 1,
    "hint": "a = 10, b = 8 ⇒ c = 6; tiêu cự 2c và tâm sai e = c/a.",
    "explanation": "Bước 1: Từ phương trình có a = 10, b = 8.\nBước 2: c = √(100 - 64) = √36 = 6 ⇒ tiêu cự 2c = 12.\nBước 3: Tâm sai e = c/a = 6/10 = 3/5."
  },
  {
    "id": "M10_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp cuối năm Toán 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một đội văn nghệ gồm 5 nam và 4 nữ. Số cách chọn 3 người gồm ít nhất 1 nữ là:",
    "options": [
      "64",
      "10",
      "84",
      "74"
    ],
    "correctIndex": 3,
    "hint": "C₉³ - C₅³.",
    "explanation": "Bước 1: Tổng số cách chọn 3 người bất kì: C₉³ = 84.\nBước 2: Số cách chọn cả 3 người đều nam (không có nữ): C₅³ = 10.\nBước 3: Số cách có ít nhất 1 nữ: 84 - 10 = 74 cách."
  },
  {
    "id": "M10_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp cuối năm Toán 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Hệ số của x³ trong khai triển nhị thức (2x + 1)⁵ là:",
    "options": [
      "160",
      "80",
      "10",
      "40"
    ],
    "correctIndex": 1,
    "hint": "C₅² · (2x)³ · 1².",
    "explanation": "Bước 1: Số hạng chứa x³ ứng với 5 - k = 3 ⇒ k = 2.\nBước 2: Số hạng là C₅² · (2x)³ · 1² = 10 · 8x³.\nBước 3: Hệ số của x³ là 80."
  },
  {
    "id": "M10_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp cuối năm Toán 10",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho mẫu số liệu: 3; 5; 7; 7; 9; 11. Phương sai s² của mẫu số liệu trên là:",
    "options": [
      "8",
      "20/3",
      "6",
      "40/3"
    ],
    "correctIndex": 1,
    "hint": "Số trung bình x̄ = 7; chia tổng bình phương độ lệch cho n = 6.",
    "explanation": "Bước 1: Tính trung bình: x̄ = (3 + 5 + 7 + 7 + 9 + 11)/6 = 42/6 = 7.\nBước 2: Tổng bình phương độ lệch: (3-7)² + (5-7)² + 0 + 0 + (9-7)² + (11-7)² = 16 + 4 + 4 + 16 = 40.\nBước 3: Phương sai s² = 40/6 = 20/3."
  },
  {
    "id": "M10_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp cuối năm Toán 10",
    "category": "exam",
    "difficulty": "hard",
    "question": "Gieo ngẫu nhiên một con xúc xắc cân đối 2 lần. Xác suất để tích số chấm trong 2 lần gieo là một số CHẴN bằng:",
    "options": [
      "5/6",
      "2/3",
      "3/4",
      "1/2"
    ],
    "correctIndex": 2,
    "hint": "Dùng biến cố đối: tích là số lẻ khi và chỉ khi cả 2 lần đều ra số lẻ!",
    "explanation": "Bước 1: Không gian mẫu n(Ω) = 36.\nBước 2: Biến cố đối Ā = \"Tích số chấm là số lẻ\" ⇔ cả hai lần đều ra số thuộc {1; 3; 5} ⇒ n(Ā) = 3·3 = 9.\nBước 3: Xác suất P(A) = 1 - 9/36 = 1 - 1/4 = 3/4."
  }
];

export const getQuestionsByWeekMath10 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_MATH10.filter(q => q.week === num);
};

export const getFilteredQuestionsMath10 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_MATH10];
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
