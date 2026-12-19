// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH TOÁN 9 LỚP 9
// CHUẨN CHƯƠNG TRÌNH GDPT 2018 (KẾT NỐI TRI THỨC / CÁNH DIỀU / CHÂN TRỜI SÁNG TẠO)
// 35 TUẦN HỌC - 350 BÀI TẬP CỤ THỂ, BÀI TOÁN TÍNH TOÁN, CÔNG THỨC & LỜI GIẢI CHI TIẾT

export const STAGES_MATH9 = [
  {
    "id": 1,
    "title": "Chặng 1: Căn Bậc Hai, Căn Bậc Ba & Hệ Thức Lượng",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Biến đổi căn thức, rút gọn biểu thức và hệ thức lượng tam giác vuông",
    "icon": "BookOpen",
    "color": "from-blue-600 to-indigo-700"
  },
  {
    "id": 2,
    "title": "Chặng 2: Hệ Phương Trình & Đường Tròn O",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Hệ phương trình bậc nhất 2 ẩn và các tính chất tiếp tuyến đường tròn",
    "icon": "Compass",
    "color": "from-indigo-600 to-purple-700"
  },
  {
    "id": 3,
    "title": "Chặng 3: Phương Trình Bậc Hai & Hệ Thức Vi-ét",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Phương trình ax² + bx + c = 0, định lí Vi-ét và góc với đường tròn",
    "icon": "Award",
    "color": "from-amber-600 to-orange-600"
  },
  {
    "id": 4,
    "title": "Chặng 4: Hình Khối Không Gian & Luyện Đề Thi Vào 10",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Hình trụ, nón, cầu và bộ đề luyện thi chính thức vào Lớp 10",
    "icon": "GraduationCap",
    "color": "from-emerald-600 to-teal-700"
  }
];

export const TOPIC_CATEGORIES_MATH9 = [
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

export const WEEKS_METADATA_MATH9 = {
  "1": {
    "title": "Căn bậc hai và căn thức bậc hai",
    "stageId": 1,
    "category": "theory",
    "desc": "Khái niệm căn bậc hai số học, điều kiện xác định của √A và hằng đẳng thức √(A²) = |A|."
  },
  "2": {
    "title": "Khai căn bậc hai với phép nhân và phép chia",
    "stageId": 1,
    "category": "application",
    "desc": "Quy tắc khai phương một tích, nhân các căn bậc hai, khai phương một thương và chia các căn bậc hai."
  },
  "3": {
    "title": "Biến đổi đơn giản biểu thức chứa căn bậc hai",
    "stageId": 1,
    "category": "application",
    "desc": "Đưa thừa số ra ngoài/vào trong dấu căn, khử mẫu của biểu thức lấy căn và trục căn thức ở mẫu."
  },
  "4": {
    "title": "Căn bậc ba và căn thức bậc ba",
    "stageId": 1,
    "category": "application",
    "desc": "Khái niệm căn bậc ba của số thực, tính chất, rút gọn biểu thức chứa căn bậc ba và ứng dụng thực tế."
  },
  "5": {
    "title": "Rút gọn biểu thức chứa căn và bài toán phụ thi vào 10",
    "stageId": 1,
    "category": "advanced",
    "desc": "Tổng hợp rút gọn biểu thức chứa biến, tính giá trị, tìm x để biểu thức nguyên hoặc đạt GTNN/GTLN."
  },
  "6": {
    "title": "Tỉ số lượng giác của góc nhọn",
    "stageId": 1,
    "category": "theory",
    "desc": "Định nghĩa sin, cos, tan, cot của góc nhọn, tỉ số hai góc phụ nhau và các góc đặc biệt 30°, 45°, 60°."
  },
  "7": {
    "title": "Hệ thức giữa cạnh và góc trong tam giác vuông",
    "stageId": 1,
    "category": "application",
    "desc": "Tính cạnh góc vuông theo cạnh huyền/cạnh góc vuông còn lại, giải tam giác vuông và hệ thức đường cao."
  },
  "8": {
    "title": "Ứng dụng thực tế tỉ số lượng giác và hệ thức lượng",
    "stageId": 1,
    "category": "application",
    "desc": "Bài toán thực tế đo chiều cao cây, tháp, góc nâng, góc hạ, độ dốc đường và khoảng cách qua sông."
  },
  "9": {
    "title": "Ôn tập và kiểm tra giữa học kì 1",
    "stageId": 1,
    "category": "exam",
    "desc": "Đề tổng hợp kiểm tra Chặng 1: Căn bậc hai, căn bậc ba, rút gọn biểu thức và hệ thức lượng tam giác vuông."
  },
  "10": {
    "title": "Phương trình quy về phương trình bậc nhất một ẩn",
    "stageId": 2,
    "category": "theory",
    "desc": "Giải phương trình tích (ax + b)(cx + d) = 0 và phương trình chứa ẩn ở mẫu (điều kiện xác định, đối chiếu nghiệm)."
  },
  "11": {
    "title": "Phương trình và hệ hai phương trình bậc nhất hai ẩn",
    "stageId": 2,
    "category": "theory",
    "desc": "Nhận biết phương trình bậc nhất hai ẩn ax + by = c, cặp số nghiệm và ý nghĩa hình học của hệ phương trình."
  },
  "12": {
    "title": "Giải hệ phương trình bằng phương pháp thế và cộng đại số",
    "stageId": 2,
    "category": "application",
    "desc": "Thành thạo giải hệ phương trình bậc nhất hai ẩn bằng phương pháp thế, cộng đại số và đặt ẩn phụ."
  },
  "13": {
    "title": "Giải bài toán bằng cách lập hệ phương trình",
    "stageId": 2,
    "category": "application",
    "desc": "Bài toán chuyển động, năng suất/làm chung - làm riêng, tỉ lệ phần trăm, hình học và tìm số có hai chữ số."
  },
  "14": {
    "title": "Bất đẳng thức và bất phương trình bậc nhất một ẩn",
    "stageId": 2,
    "category": "theory",
    "desc": "Tính chất bất đẳng thức với phép cộng/nhân, giải bất phương trình ax + b > 0 (<, ≥, ≤) và ứng dụng thực tế."
  },
  "15": {
    "title": "Mở đầu về đường tròn, dây và cung của đường tròn",
    "stageId": 2,
    "category": "theory",
    "desc": "Tính đối xứng của đường tròn, đường kính là dây lớn nhất, liên hệ giữa dây và khoảng cách từ tâm đến dây."
  },
  "16": {
    "title": "Vị trí tương đối của đường thẳng và đường tròn, tiếp tuyến",
    "stageId": 2,
    "category": "application",
    "desc": "So sánh d và R, dấu hiệu nhận biết tiếp tuyến, tính chất hai tiếp tuyến cắt nhau."
  },
  "17": {
    "title": "Vị trí tương đối của hai đường tròn và độ dài cung, diện tích quạt",
    "stageId": 2,
    "category": "application",
    "desc": "Năm vị trí tương đối của hai đường tròn (O; R) và (O'; r), công thức tính độ dài cung l = πRn/180 và diện tích hình quạt."
  },
  "18": {
    "title": "Ôn tập và kiểm tra cuối học kì 1",
    "stageId": 2,
    "category": "exam",
    "desc": "Đề tổng hợp học kì 1: Căn thức, hệ thức lượng, phương trình/hệ phương trình, bất phương trình và đường tròn."
  },
  "19": {
    "title": "Hàm số y = ax² (a ≠ 0) và đồ thị parabol",
    "stageId": 3,
    "category": "theory",
    "desc": "Tính chất đồng biến/nghịch biến, giá trị lớn nhất/nhỏ nhất, đồ thị parabol (P) và tương giao với đường thẳng (d)."
  },
  "20": {
    "title": "Phương trình bậc hai một ẩn và công thức nghiệm",
    "stageId": 3,
    "category": "application",
    "desc": "Dạng ax² + bx + c = 0 (a ≠ 0), biệt thức ∆ = b² - 4ac, ∆' = b'² - ac và công thức nghiệm."
  },
  "21": {
    "title": "Định lí Vi-ét và ứng dụng nhẩm nghiệm, tìm hai số",
    "stageId": 3,
    "category": "application",
    "desc": "Tổng x₁ + x₂ = -b/a, tích x₁x₂ = c/a, nhẩm nghiệm a + b + c = 0 hoặc a - b + c = 0 và tìm hai số biết tổng, tích."
  },
  "22": {
    "title": "Ứng dụng nâng cao hệ thức Vi-ét và bài toán tham số m",
    "stageId": 3,
    "category": "advanced",
    "desc": "Tìm tham số m thỏa mãn điều kiện dấu nghiệm, biểu thức đối xứng và biểu thức không đối xứng (dạng thi vào 10)."
  },
  "23": {
    "title": "Giải bài toán bằng cách lập phương trình bậc hai",
    "stageId": 3,
    "category": "application",
    "desc": "Bài toán hình học (diện tích, Pythagore), chuyển động, năng suất và bài toán thực tế dẫn đến phương trình bậc hai."
  },
  "24": {
    "title": "Góc ở tâm, góc nội tiếp và đường tròn ngoại tiếp, nội tiếp tam giác",
    "stageId": 3,
    "category": "theory",
    "desc": "Liên hệ số đo cung và góc ở tâm, góc nội tiếp, góc nội tiếp chắn nửa đường tròn, tâm đường tròn ngoại tiếp và nội tiếp."
  },
  "25": {
    "title": "Tứ giác nội tiếp và dấu hiệu nhận biết",
    "stageId": 3,
    "category": "application",
    "desc": "Tính chất tổng hai góc đối bằng 180°, các dấu hiệu nhận biết tứ giác nội tiếp thường dùng trong đề thi vào 10."
  },
  "26": {
    "title": "Đa giác đều, phép quay và bài toán hình học tổng hợp thi vào 10",
    "stageId": 3,
    "category": "advanced",
    "desc": "Tính chất lục giác đều, ngũ giác đều, phép quay giữ nguyên đa giác đều và hệ thức hình học trong đề thi vào 10."
  },
  "27": {
    "title": "Ôn tập và kiểm tra giữa học kì 2",
    "stageId": 3,
    "category": "exam",
    "desc": "Đề tổng hợp Chặng 3: Hàm số y = ax², phương trình bậc hai, định lí Vi-ét, góc với đường tròn và tứ giác nội tiếp."
  },
  "28": {
    "title": "Hình trụ: diện tích xung quanh và thể tích",
    "stageId": 4,
    "category": "theory",
    "desc": "Công thức diện tích xung quanh Sxq = 2πRh, diện tích toàn phần Stp = 2πRh + 2πR² và thể tích hình trụ V = πR²h."
  },
  "29": {
    "title": "Hình nón và hình cầu: diện tích và thể tích",
    "stageId": 4,
    "category": "application",
    "desc": "Công thức diện tích xung quanh, thể tích hình nón (liên hệ l² = R² + h²) và diện tích mặt cầu, thể tích hình cầu."
  },
  "30": {
    "title": "Bảng tần số, tần số tương đối và biểu đồ thống kê",
    "stageId": 4,
    "category": "application",
    "desc": "Tính tần số, tần số tương đối f = (n/N)·100%, đọc và phân tích biểu đồ cột, biểu đồ hình quạt tròn."
  },
  "31": {
    "title": "Tần số ghép nhóm và tần số tương đối ghép nhóm",
    "stageId": 4,
    "category": "application",
    "desc": "Phân nhóm số liệu [a; b), độ dài nhóm, giá trị đại diện và biểu đồ tần số/tần số tương đối ghép nhóm."
  },
  "32": {
    "title": "Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố",
    "stageId": 4,
    "category": "application",
    "desc": "Liệt kê không gian mẫu Ω, biến cố đồng khả năng và tính xác suất P(A) = n(A) / n(Ω) (xúc xắc, đồng xu, rút thẻ)."
  },
  "33": {
    "title": "Ôn tập và kiểm tra cuối học kì 2",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề tổng hợp học kì 2: Hàm số y = ax², phương trình bậc hai, Vi-ét, tứ giác nội tiếp, hình khối và thống kê xác suất."
  },
  "34": {
    "title": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 1",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề luyện thi vào lớp 10 cấu trúc chuẩn GDPT 2018: Đại số, phương trình, hệ thức Vi-ét, hình học, khối tròn xoay và xác suất."
  },
  "35": {
    "title": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 2",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề luyện thi vào lớp 10 nâng cao: Rút gọn căn thức, bài toán thực tế, phương trình Vi-ét, hình tròn và thống kê - xác suất."
  }
};

export const QUESTION_BANK_MATH9 = [
  {
    "id": "M9_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc hai và căn thức bậc hai",
    "category": "theory",
    "difficulty": "easy",
    "question": "Căn bậc hai số học của 81 là:",
    "options": [
      "9",
      "9 và -9",
      "√9",
      "-9"
    ],
    "correctIndex": 0,
    "hint": "Căn bậc hai số học của số không âm a là số không âm x sao cho x² = a.",
    "explanation": "Bước 1: Nhắc lại định nghĩa: với a ≥ 0, căn bậc hai số học của a là số x ≥ 0 sao cho x² = a.\nBước 2: Ta có 9 ≥ 0 và 9² = 81.\nBước 3: Vậy căn bậc hai số học của 81 là 9."
  },
  {
    "id": "M9_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc hai và căn thức bậc hai",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tất cả các căn bậc hai của 49 là:",
    "options": [
      "7",
      "24,5",
      "7 và -7",
      "-7"
    ],
    "correctIndex": 2,
    "hint": "Mỗi số dương a có đúng hai căn bậc hai là hai số đối nhau.",
    "explanation": "Bước 1: Số dương 49 có đúng hai căn bậc hai là √49 và -√49.\nBước 2: Ta có 7² = 49 và (-7)² = 49.\nBước 3: Vậy các căn bậc hai của 49 là 7 và -7."
  },
  {
    "id": "M9_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc hai và căn thức bậc hai",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điều kiện xác định của căn thức √(x - 5) là:",
    "options": [
      "x > 5",
      "x ≠ 5",
      "x ≥ 5",
      "x ≤ 5"
    ],
    "correctIndex": 2,
    "hint": "Biểu thức √A xác định khi và chỉ khi A ≥ 0.",
    "explanation": "Bước 1: Căn thức bậc hai √(x - 5) xác định khi và chỉ khi biểu thức dưới dấu căn không âm.\nBước 2: Giải bất phương trình x - 5 ≥ 0 ⇒ x ≥ 5.\nBước 3: Vậy điều kiện xác định là x ≥ 5."
  },
  {
    "id": "M9_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc hai và căn thức bậc hai",
    "category": "application",
    "difficulty": "easy",
    "question": "Điều kiện xác định của biểu thức √(6 - 2x) là:",
    "options": [
      "x ≥ -3",
      "x ≥ 3",
      "x < 3",
      "x ≤ 3"
    ],
    "correctIndex": 3,
    "hint": "Giải bất phương trình 6 - 2x ≥ 0, nhớ đổi chiều khi chia cho số âm.",
    "explanation": "Bước 1: Biểu thức √(6 - 2x) xác định khi và chỉ khi 6 - 2x ≥ 0.\nBước 2: Chuyển vế ta được -2x ≥ -6.\nBước 3: Chia hai vế cho -2 và đổi chiều bất đẳng thức: x ≤ 3."
  },
  {
    "id": "M9_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc hai và căn thức bậc hai",
    "category": "application",
    "difficulty": "easy",
    "question": "Giá trị của biểu thức √((-7)²) + √(4²) bằng:",
    "options": [
      "3",
      "-3",
      "11",
      "-11"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng hằng đẳng thức √(A²) = |A|.",
    "explanation": "Bước 1: Áp dụng hằng đẳng thức √(A²) = |A| cho từng hạng tử.\nBước 2: Ta có √((-7)²) = |-7| = 7 và √(4²) = |4| = 4.\nBước 3: Tính tổng: 7 + 4 = 11."
  },
  {
    "id": "M9_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc hai và căn thức bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Rút gọn biểu thức A = √((2 - √5)²) - √5, ta được:",
    "options": [
      "2 - 2√5",
      "2",
      "2√5 - 2",
      "-2"
    ],
    "correctIndex": 3,
    "hint": "So sánh 2 và √5 trước khi bỏ dấu giá trị tuyệt đối.",
    "explanation": "Bước 1: Áp dụng √(A²) = |A|, ta có A = |2 - √5| - √5.\nBước 2: Vì 2 = √4 < √5 nên 2 - √5 < 0, suy ra |2 - √5| = √5 - 2.\nBước 3: Thay vào biểu thức: A = (√5 - 2) - √5 = -2."
  },
  {
    "id": "M9_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc hai và căn thức bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Với x < 3, kết quả rút gọn biểu thức B = √(x² - 6x + 9) + x là:",
    "options": [
      "3 - 2x",
      "-3",
      "2x - 3",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Nhận dạng hằng đẳng thức bình phương của một hiệu rồi xét dấu với x < 3.",
    "explanation": "Bước 1: Nhận dạng x² - 6x + 9 = (x - 3)² nên B = √((x - 3)²) + x = |x - 3| + x.\nBước 2: Vì x < 3 nên x - 3 < 0, do đó |x - 3| = 3 - x.\nBước 3: Suy ra B = (3 - x) + x = 3."
  },
  {
    "id": "M9_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc hai và căn thức bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Điều kiện xác định của biểu thức √(3 / (2x - 4)) là:",
    "options": [
      "x ≥ 2",
      "x ≠ 2",
      "x > 2",
      "x < 2"
    ],
    "correctIndex": 2,
    "hint": "Kết hợp điều kiện mẫu số khác 0 và phân thức không âm.",
    "explanation": "Bước 1: Biểu thức xác định khi 3 / (2x - 4) ≥ 0 và 2x - 4 ≠ 0.\nBước 2: Vì tử số 3 > 0 nên phân thức dương khi mẫu số dương: 2x - 4 > 0.\nBước 3: Giải bất phương trình ta được x > 2."
  },
  {
    "id": "M9_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc hai và căn thức bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm giá trị x thỏa mãn √(4x² - 4x + 1) = 5:",
    "options": [
      "x = 2,5 hoặc x = -2,5",
      "x = 3",
      "x = 2 hoặc x = -3",
      "x = 3 hoặc x = -2"
    ],
    "correctIndex": 3,
    "hint": "Đưa biểu thức trong căn về (2x - 1)² rồi giải phương trình |2x - 1| = 5.",
    "explanation": "Bước 1: Ta có 4x² - 4x + 1 = (2x - 1)² nên phương trình trở thành |2x - 1| = 5.\nBước 2: Chia hai trường hợp: 2x - 1 = 5 ⇒ x = 3; hoặc 2x - 1 = -5 ⇒ x = -2.\nBước 3: Vậy nghiệm là x = 3 hoặc x = -2."
  },
  {
    "id": "M9_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc hai và căn thức bậc hai",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một hình vuông có diện tích bằng 196 cm². Chu vi của hình vuông đó là:",
    "options": [
      "28 cm",
      "14 cm",
      "49 cm",
      "56 cm"
    ],
    "correctIndex": 3,
    "hint": "Cạnh hình vuông là căn bậc hai số học của diện tích.",
    "explanation": "Bước 1: Gọi độ dài cạnh hình vuông là a (cm), với a > 0. Ta có a² = 196.\nBước 2: Suy ra a = √196 = 14 (cm).\nBước 3: Chu vi hình vuông là 4a = 4 · 14 = 56 (cm)."
  },
  {
    "id": "M9_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Khai căn bậc hai với phép nhân và phép chia",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với hai số không âm a và b, khẳng định nào sau đây là đúng?",
    "options": [
      "√(a + b) = √a + √b",
      "√(a · b) = a · √b",
      "√(a - b) = √a - √b",
      "√(a · b) = √a · √b"
    ],
    "correctIndex": 3,
    "hint": "Nhớ định lí liên hệ giữa phép nhân và phép khai phương.",
    "explanation": "Bước 1: Theo quy tắc khai phương một tích, với a ≥ 0 và b ≥ 0 thì √(a · b) = √a · √b.\nBước 2: Các phép cộng, trừ không có tính chất tách căn tương tự (ví dụ √(9 + 16) = 5 ≠ 3 + 4).\nBước 3: Vậy khẳng định đúng là √(a · b) = √a · √b."
  },
  {
    "id": "M9_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Khai căn bậc hai với phép nhân và phép chia",
    "category": "application",
    "difficulty": "easy",
    "question": "Giá trị của biểu thức √(16 · 25 · 9) là:",
    "options": [
      "60",
      "50",
      "30",
      "120"
    ],
    "correctIndex": 0,
    "hint": "Khai phương từng thừa số rồi nhân các kết quả lại với nhau.",
    "explanation": "Bước 1: Áp dụng quy tắc khai phương một tích: √(16 · 25 · 9) = √16 · √25 · √9.\nBước 2: Tính từng căn: √16 = 4, √25 = 5, √9 = 3.\nBước 3: Nhân các kết quả: 4 · 5 · 3 = 60."
  },
  {
    "id": "M9_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Khai căn bậc hai với phép nhân và phép chia",
    "category": "application",
    "difficulty": "easy",
    "question": "Kết quả của phép tính √12 · √27 là:",
    "options": [
      "36",
      "18",
      "9√2",
      "15"
    ],
    "correctIndex": 1,
    "hint": "Gộp hai căn vào một tích rồi khai phương.",
    "explanation": "Bước 1: Áp dụng quy tắc nhân các căn bậc hai: √12 · √27 = √(12 · 27).\nBước 2: Tính tích dưới căn: 12 · 27 = 324.\nBước 3: Khai phương: √324 = 18."
  },
  {
    "id": "M9_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Khai căn bậc hai với phép nhân và phép chia",
    "category": "application",
    "difficulty": "easy",
    "question": "Giá trị của biểu thức √150 / √6 bằng:",
    "options": [
      "5√6",
      "15",
      "5",
      "25"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng quy tắc chia hai căn bậc hai: √a / √b = √(a / b).",
    "explanation": "Bước 1: Với a ≥ 0, b > 0 ta có √150 / √6 = √(150 / 6).\nBước 2: Thực hiện phép chia trong căn: 150 / 6 = 25.\nBước 3: Khai phương: √25 = 5."
  },
  {
    "id": "M9_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Khai căn bậc hai với phép nhân và phép chia",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức M = √(49 / 144) + √(25 / 36):",
    "options": [
      "5/4",
      "19/12",
      "7/12",
      "17/12"
    ],
    "correctIndex": 3,
    "hint": "Khai phương từng phân số rồi quy đồng mẫu số để cộng.",
    "explanation": "Bước 1: Khai phương từng thương: √(49 / 144) = 7/12 và √(25 / 36) = 5/6.\nBước 2: Quy đồng mẫu số chung là 12: 5/6 = 10/12.\nBước 3: Tính tổng: M = 7/12 + 10/12 = 17/12."
  },
  {
    "id": "M9_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Khai căn bậc hai với phép nhân và phép chia",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính nhanh giá trị của √(52² - 48²):",
    "options": [
      "4",
      "20",
      "40",
      "10"
    ],
    "correctIndex": 1,
    "hint": "Dùng hằng đẳng thức hiệu hai bình phương a² - b² = (a - b)(a + b).",
    "explanation": "Bước 1: Áp dụng hằng đẳng thức: 52² - 48² = (52 - 48)(52 + 48) = 4 · 100.\nBước 2: Thay vào căn: √(4 · 100) = √4 · √100.\nBước 3: Tính kết quả: 2 · 10 = 20."
  },
  {
    "id": "M9_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Khai căn bậc hai với phép nhân và phép chia",
    "category": "application",
    "difficulty": "medium",
    "question": "Với a < 0, rút gọn biểu thức P = √(25a²) · √(16 / a⁴) (a ≠ 0):",
    "options": [
      "-20/a²",
      "-20/a",
      "20/a",
      "20/a²"
    ],
    "correctIndex": 1,
    "hint": "Chú ý √(a²) = |a| = -a khi a < 0, và a⁴ = (a²)².",
    "explanation": "Bước 1: Khai phương từng căn: √(25a²) = 5|a| và √(16 / a⁴) = 4 / a².\nBước 2: Vì a < 0 nên |a| = -a, do đó P = (-5a) · (4 / a²).\nBước 3: Rút gọn ta được P = -20/a."
  },
  {
    "id": "M9_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Khai căn bậc hai với phép nhân và phép chia",
    "category": "application",
    "difficulty": "medium",
    "question": "Kết quả của phép tính (√28 - √63 + √112) : √7 là:",
    "options": [
      "2",
      "5",
      "3",
      "7"
    ],
    "correctIndex": 2,
    "hint": "Chia từng hạng tử trong ngoặc cho √7.",
    "explanation": "Bước 1: Áp dụng tính chất phân phối: √(28/7) - √(63/7) + √(112/7).\nBước 2: Thực hiện phép chia trong căn: √4 - √9 + √16.\nBước 3: Khai phương và tính: 2 - 3 + 4 = 3."
  },
  {
    "id": "M9_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Khai căn bậc hai với phép nhân và phép chia",
    "category": "application",
    "difficulty": "medium",
    "question": "Với x ≥ 0, y > 0, rút gọn biểu thức Q = √(9x³y) / √(xy³) (với x > 0):",
    "options": [
      "3y/x",
      "3x/y",
      "3√(x/y)",
      "9x/y"
    ],
    "correctIndex": 1,
    "hint": "Gộp vào một căn chung và rút gọn phân thức trước khi khai phương.",
    "explanation": "Bước 1: Gộp thương hai căn: Q = √((9x³y) / (xy³)).\nBước 2: Rút gọn phân thức bên trong căn (với x > 0, y > 0): (9x³y)/(xy³) = 9x²/y².\nBước 3: Khai phương: Q = √(9x²/y²) = 3x/y."
  },
  {
    "id": "M9_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Khai căn bậc hai với phép nhân và phép chia",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm x ≥ 0 biết √(2x) · √(8x) = 24:",
    "options": [
      "x = 3",
      "x = 6",
      "x = 36",
      "x = 12"
    ],
    "correctIndex": 1,
    "hint": "Nhân hai căn lại để được √(16x²), sau đó giải theo điều kiện x ≥ 0.",
    "explanation": "Bước 1: Với x ≥ 0, ta có √(2x) · √(8x) = √(16x²) = 4|x| = 4x.\nBước 2: Phương trình trở thành 4x = 24.\nBước 3: Giải ra x = 6 (thỏa mãn x ≥ 0)."
  },
  {
    "id": "M9_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Biến đổi đơn giản biểu thức chứa căn bậc hai",
    "category": "application",
    "difficulty": "easy",
    "question": "Đưa thừa số ra ngoài dấu căn của √75, ta được:",
    "options": [
      "5√3",
      "25√3",
      "15√5",
      "3√5"
    ],
    "correctIndex": 0,
    "hint": "Phân tích 75 = 25 · 3.",
    "explanation": "Bước 1: Phân tích số dưới căn thành tích có thừa số chính phương: 75 = 25 · 3 = 5² · 3.\nBước 2: Áp dụng quy tắc khai phương một tích: √75 = √(5² · 3) = 5√3.\nBước 3: Vậy kết quả là 5√3."
  },
  {
    "id": "M9_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Biến đổi đơn giản biểu thức chứa căn bậc hai",
    "category": "application",
    "difficulty": "easy",
    "question": "Đưa thừa số vào trong dấu căn của -3√5, ta được:",
    "options": [
      "-√45",
      "-√15",
      "√45",
      "√15"
    ],
    "correctIndex": 0,
    "hint": "Giữ dấu trừ bên ngoài dấu căn khi đưa số dương 3 vào trong.",
    "explanation": "Bước 1: Vì -3 < 0, ta giữ dấu trừ bên ngoài dấu căn: -3√5 = -√(3² · 5).\nBước 2: Tính tích trong căn: 3² · 5 = 9 · 5 = 45.\nBước 3: Vậy -3√5 = -√45."
  },
  {
    "id": "M9_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Biến đổi đơn giản biểu thức chứa căn bậc hai",
    "category": "application",
    "difficulty": "easy",
    "question": "Trục căn thức ở mẫu của biểu thức 6 / √3 được kết quả là:",
    "options": [
      "√3",
      "6√3",
      "3√2",
      "2√3"
    ],
    "correctIndex": 3,
    "hint": "Nhân cả tử và mẫu với √3.",
    "explanation": "Bước 1: Nhân cả tử và mẫu với √3: (6 · √3) / (√3 · √3).\nBước 2: Mẫu số trở thành 3, ta được 6√3 / 3.\nBước 3: Rút gọn: 2√3."
  },
  {
    "id": "M9_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Biến đổi đơn giản biểu thức chứa căn bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Trục căn thức ở mẫu của biểu thức 4 / (√5 - 1), ta được:",
    "options": [
      "√5 - 1",
      "(√5 + 1) / 2",
      "√5 + 1",
      "4(√5 + 1)"
    ],
    "correctIndex": 2,
    "hint": "Nhân cả tử và mẫu với biểu thức liên hợp của (√5 - 1) là (√5 + 1).",
    "explanation": "Bước 1: Biểu thức liên hợp của √5 - 1 là √5 + 1.\nBước 2: Nhân cả tử và mẫu với (√5 + 1): 4(√5 + 1) / ((√5)² - 1²) = 4(√5 + 1) / (5 - 1).\nBước 3: Rút gọn 4 với 4, ta được √5 + 1."
  },
  {
    "id": "M9_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Biến đổi đơn giản biểu thức chứa căn bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Rút gọn biểu thức K = 2√18 - 3√8 + √50:",
    "options": [
      "5√2",
      "3√2",
      "11√2",
      "7√2"
    ],
    "correctIndex": 0,
    "hint": "Đưa thừa số ra ngoài dấu căn để xuất hiện căn đồng dạng √2.",
    "explanation": "Bước 1: Tách từng căn: √18 = 3√2; √8 = 2√2; √50 = 5√2.\nBước 2: Thay vào K: K = 2(3√2) - 3(2√2) + 5√2 = 6√2 - 6√2 + 5√2.\nBước 3: Thu gọn ta được K = 5√2."
  },
  {
    "id": "M9_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Biến đổi đơn giản biểu thức chứa căn bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Sắp xếp các số 3√5, 2√11, 7 theo thứ tự tăng dần:",
    "options": [
      "2√11 < 3√5 < 7",
      "3√5 < 2√11 < 7",
      "7 < 2√11 < 3√5",
      "2√11 < 7 < 3√5"
    ],
    "correctIndex": 0,
    "hint": "Đưa tất cả các số vào trong dấu căn để so sánh.",
    "explanation": "Bước 1: Đưa vào trong căn: 3√5 = √(9 · 5) = √45; 2√11 = √(4 · 11) = √44; 7 = √49.\nBước 2: So sánh các số dưới căn: 44 < 45 < 49 ⇒ √44 < √45 < √49.\nBước 3: Vậy thứ tự tăng dần là 2√11 < 3√5 < 7."
  },
  {
    "id": "M9_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Biến đổi đơn giản biểu thức chứa căn bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Khử mẫu của biểu thức lấy căn √(5 / 12) (dạng tối giản):",
    "options": [
      "√60 / 12",
      "√15 / 12",
      "√15 / 6",
      "√5 / 6"
    ],
    "correctIndex": 2,
    "hint": "Nhân tử và mẫu bên trong căn với 3 để mẫu thành số chính phương 36.",
    "explanation": "Bước 1: Nhân cả tử và mẫu của phân số trong căn với 3: √((5 · 3) / (12 · 3)) = √(15 / 36).\nBước 2: Khai phương mẫu số: √36 = 6.\nBước 3: Vậy kết quả là √15 / 6."
  },
  {
    "id": "M9_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Biến đổi đơn giản biểu thức chứa căn bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức T = 1 / (√3 - √2) - 1 / (√3 + √2):",
    "options": [
      "0",
      "2√6",
      "2√2",
      "2√3"
    ],
    "correctIndex": 2,
    "hint": "Trục căn thức ở mẫu cho từng phân thức rồi trừ.",
    "explanation": "Bước 1: Trục căn thức: 1/(√3 - √2) = √3 + √2 (vì 3 - 2 = 1) và 1/(√3 + √2) = √3 - √2.\nBước 2: Thay vào T: T = (√3 + √2) - (√3 - √2).\nBước 3: Phá ngoặc và rút gọn: T = √3 + √2 - √3 + √2 = 2√2."
  },
  {
    "id": "M9_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Biến đổi đơn giản biểu thức chứa căn bậc hai",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Rút gọn biểu thức S = √(7 + 4√3) - √(7 - 4√3):",
    "options": [
      "2√3",
      "4√3",
      "4",
      "2"
    ],
    "correctIndex": 0,
    "hint": "Viết 7 ± 4√3 = (2 ± √3)².",
    "explanation": "Bước 1: Nhận thấy 7 + 4√3 = 4 + 2·2·√3 + 3 = (2 + √3)² và 7 - 4√3 = (2 - √3)².\nBước 2: Suy ra S = |2 + √3| - |2 - √3|. Vì 2 > √3 nên S = (2 + √3) - (2 - √3).\nBước 3: Phá ngoặc và thu gọn: S = 2 + √3 - 2 + √3 = 2√3."
  },
  {
    "id": "M9_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Biến đổi đơn giản biểu thức chứa căn bậc hai",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tính giá trị biểu thức H = √(4 + 2√3) + √(4 - 2√3):",
    "options": [
      "2√3",
      "√6",
      "2",
      "4"
    ],
    "correctIndex": 0,
    "hint": "Biến đổi 4 ± 2√3 = (√3 ± 1)².",
    "explanation": "Bước 1: Ta có 4 + 2√3 = 3 + 2√3 + 1 = (√3 + 1)² và 4 - 2√3 = (√3 - 1)².\nBước 2: Vì √3 > 1 nên H = (√3 + 1) + (√3 - 1).\nBước 3: Thu gọn ta được H = 2√3."
  },
  {
    "id": "M9_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc ba và căn thức bậc ba",
    "category": "theory",
    "difficulty": "easy",
    "question": "Căn bậc ba của -64 là:",
    "options": [
      "Không tồn tại",
      "-4 và 4",
      "4",
      "-4"
    ],
    "correctIndex": 3,
    "hint": "Mọi số thực đều có duy nhất một căn bậc ba, cùng dấu với nó.",
    "explanation": "Bước 1: Nhắc lại định nghĩa: ∛a = x khi và chỉ khi x³ = a.\nBước 2: Ta kiểm tra (-4)³ = (-4)·(-4)·(-4) = -64.\nBước 3: Vậy ∛(-64) = -4."
  },
  {
    "id": "M9_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc ba và căn thức bậc ba",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khẳng định nào sau đây là đúng với mọi số thực x?",
    "options": [
      "∛(x³) = x",
      "(∛x)³ = |x|",
      "∛(x³) = |x|",
      "∛x chỉ xác định khi x ≥ 0"
    ],
    "correctIndex": 0,
    "hint": "Căn bậc ba xác định với mọi số thực x và giữ nguyên dấu.",
    "explanation": "Bước 1: Khác với căn bậc hai, căn thức bậc ba ∛A xác định với mọi giá trị của A ∈ R.\nBước 2: Ta có hằng đẳng thức ∛(x³) = (∛x)³ = x với mọi x ∈ R.\nBước 3: Do đó khẳng định đúng là ∛(x³) = x."
  },
  {
    "id": "M9_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc ba và căn thức bậc ba",
    "category": "application",
    "difficulty": "easy",
    "question": "Giá trị của biểu thức ∛27 - ∛(-8) + ∛125 là:",
    "options": [
      "10",
      "8",
      "4",
      "6"
    ],
    "correctIndex": 0,
    "hint": "Tính từng căn bậc ba rồi cộng trừ chú ý dấu âm.",
    "explanation": "Bước 1: Tính từng căn: ∛27 = 3; ∛(-8) = -2; ∛125 = 5.\nBước 2: Thay vào biểu thức: 3 - (-2) + 5 = 3 + 2 + 5.\nBước 3: Kết quả bằng 10."
  },
  {
    "id": "M9_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc ba và căn thức bậc ba",
    "category": "application",
    "difficulty": "easy",
    "question": "So sánh hai số 3 và ∛26:",
    "options": [
      "3 > ∛26",
      "3 < ∛26",
      "3 = ∛26",
      "Không so sánh được"
    ],
    "correctIndex": 0,
    "hint": "Viết 3 dưới dạng căn bậc ba là ∛27.",
    "explanation": "Bước 1: Viết số 3 thành căn bậc ba: 3 = ∛(3³) = ∛27.\nBước 2: Vì 27 > 26 nên theo tính chất đơn điệu của căn bậc ba: ∛27 > ∛26.\nBước 3: Vậy 3 > ∛26."
  },
  {
    "id": "M9_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc ba và căn thức bậc ba",
    "category": "application",
    "difficulty": "medium",
    "question": "Kết quả rút gọn biểu thức ∛54 - ∛16 + ∛(-2) là:",
    "options": [
      "∛2",
      "-∛2",
      "2∛2",
      "0"
    ],
    "correctIndex": 3,
    "hint": "Đưa thừa số ra ngoài dấu căn bậc ba để đưa về dạng k∛2.",
    "explanation": "Bước 1: Tách các lập phương đúng: ∛54 = ∛(27·2) = 3∛2; ∛16 = ∛(8·2) = 2∛2; ∛(-2) = -∛2.\nBước 2: Thay vào biểu thức: 3∛2 - 2∛2 - ∛2.\nBước 3: Thu gọn: (3 - 2 - 1)∛2 = 0."
  },
  {
    "id": "M9_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc ba và căn thức bậc ba",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức ∛4 · ∛16 + ∛24 / ∛3:",
    "options": [
      "4",
      "10",
      "8",
      "6"
    ],
    "correctIndex": 3,
    "hint": "Dùng quy tắc nhân và chia hai căn bậc ba.",
    "explanation": "Bước 1: Áp dụng quy tắc nhân: ∛4 · ∛16 = ∛(4 · 16) = ∛64 = 4.\nBước 2: Áp dụng quy tắc chia: ∛24 / ∛3 = ∛(24 / 3) = ∛8 = 2.\nBước 3: Cộng hai kết quả: 4 + 2 = 6."
  },
  {
    "id": "M9_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc ba và căn thức bậc ba",
    "category": "application",
    "difficulty": "medium",
    "question": "Nghiệm của phương trình ∛(2x - 1) = -3 là:",
    "options": [
      "x = -13",
      "x = -14",
      "x = 14",
      "x = -4"
    ],
    "correctIndex": 0,
    "hint": "Lập phương hai vế của phương trình.",
    "explanation": "Bước 1: Lập phương hai vế: 2x - 1 = (-3)³ = -27.\nBước 2: Chuyển vế: 2x = -27 + 1 = -26.\nBước 3: Chia hai vế cho 2 ta được x = -13."
  },
  {
    "id": "M9_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc ba và căn thức bậc ba",
    "category": "application",
    "difficulty": "medium",
    "question": "Rút gọn biểu thức A = ∛(8x³ - 12x² + 6x - 1) + 2x:",
    "options": [
      "4x - 1",
      "4x + 1",
      "1",
      "-1"
    ],
    "correctIndex": 0,
    "hint": "Nhận dạng hằng đẳng thức (a - b)³ = a³ - 3a²b + 3ab² - b³.",
    "explanation": "Bước 1: Nhận thấy 8x³ - 12x² + 6x - 1 = (2x - 1)³.\nBước 2: Áp dụng ∛(A³) = A, ta được ∛((2x - 1)³) = 2x - 1.\nBước 3: Do đó A = (2x - 1) + 2x = 4x - 1."
  },
  {
    "id": "M9_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc ba và căn thức bậc ba",
    "category": "application",
    "difficulty": "medium",
    "question": "Một bể nước hình lập phương có thể tích 216 m³. Độ dài cạnh của bể nước là:",
    "options": [
      "9 m",
      "6 m",
      "8 m",
      "12 m"
    ],
    "correctIndex": 1,
    "hint": "Thể tích hình lập phương cạnh a là V = a³.",
    "explanation": "Bước 1: Gọi độ dài cạnh bể nước là a (m), a > 0. Ta có a³ = 216.\nBước 2: Suy ra a = ∛216.\nBước 3: Vì 6³ = 216 nên độ dài cạnh bể nước là 6 m."
  },
  {
    "id": "M9_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Căn bậc ba và căn thức bậc ba",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giá trị của biểu thức ∛(x³ + 3x² + 3x + 1) tại x = 9 là:",
    "options": [
      "11",
      "10",
      "8",
      "9"
    ],
    "correctIndex": 1,
    "hint": "Đưa biểu thức dưới căn về dạng lập phương của một tổng trước khi thay số.",
    "explanation": "Bước 1: Nhận dạng hằng đẳng thức: x³ + 3x² + 3x + 1 = (x + 1)³.\nBước 2: Rút gọn biểu thức: ∛((x + 1)³) = x + 1.\nBước 3: Thay x = 9 vào kết quả ta được 9 + 1 = 10."
  },
  {
    "id": "M9_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Rút gọn biểu thức chứa căn và bài toán phụ thi vào 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Với x ≥ 0, x ≠ 4, rút gọn biểu thức A = (x - 4) / (√x - 2):",
    "options": [
      "√x - 2",
      "x + 2",
      "√x + 2",
      "1 / (√x + 2)"
    ],
    "correctIndex": 2,
    "hint": "Phân tích x - 4 = (√x - 2)(√x + 2).",
    "explanation": "Bước 1: Viết x - 4 = (√x)² - 2² = (√x - 2)(√x + 2).\nBước 2: Thay vào A: A = ((√x - 2)(√x + 2)) / (√x - 2).\nBước 3: Với x ≠ 4 thì √x - 2 ≠ 0, rút gọn được A = √x + 2."
  },
  {
    "id": "M9_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Rút gọn biểu thức chứa căn và bài toán phụ thi vào 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho biểu thức P = (√x + 3) / (√x - 1) với x ≥ 0, x ≠ 1. Giá trị của P tại x = 9 là:",
    "options": [
      "2",
      "6",
      "3",
      "4"
    ],
    "correctIndex": 2,
    "hint": "Thay √9 = 3 vào biểu thức P.",
    "explanation": "Bước 1: Kiểm tra x = 9 thỏa mãn điều kiện x ≥ 0, x ≠ 1. Khi đó √x = √9 = 3.\nBước 2: Thay √x = 3 vào P: P = (3 + 3) / (3 - 1) = 6 / 2.\nBước 3: Tính được P = 3."
  },
  {
    "id": "M9_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Rút gọn biểu thức chứa căn và bài toán phụ thi vào 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Với x ≥ 0, x ≠ 1, kết quả rút gọn biểu thức B = (1 / (√x - 1) - 1 / (√x + 1)) · (x - 1) là:",
    "options": [
      "2",
      "2√x",
      "-2",
      "√x - 1"
    ],
    "correctIndex": 0,
    "hint": "Quy đồng mẫu chung là (√x - 1)(√x + 1) = x - 1.",
    "explanation": "Bước 1: Quy đồng biểu thức trong ngoặc: ((√x + 1) - (√x - 1)) / ((√x - 1)(√x + 1)).\nBước 2: Thu gọn tử số: √x + 1 - √x + 1 = 2; mẫu số là x - 1.\nBước 3: Nhân với (x - 1): B = (2 / (x - 1)) · (x - 1) = 2."
  },
  {
    "id": "M9_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Rút gọn biểu thức chứa căn và bài toán phụ thi vào 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho A = (√x - 2) / (√x + 1) (với x ≥ 0). Tìm x để A = 1/2:",
    "options": [
      "x = 25",
      "x = 5",
      "x = 16",
      "x = 9"
    ],
    "correctIndex": 0,
    "hint": "Nhân chéo rồi giải phương trình theo ẩn √x.",
    "explanation": "Bước 1: Đặt (√x - 2) / (√x + 1) = 1/2.\nBước 2: Nhân chéo: 2(√x - 2) = √x + 1 ⇒ 2√x - 4 = √x + 1 ⇒ √x = 5.\nBước 3: Bình phương hai vế ta được x = 25 (thỏa mãn x ≥ 0)."
  },
  {
    "id": "M9_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Rút gọn biểu thức chứa căn và bài toán phụ thi vào 10",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho P = 4 / (√x + 2) (với x ≥ 0). Giá trị lớn nhất của P là:",
    "options": [
      "0",
      "4",
      "1",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Đánh giá mẫu số √x + 2 ≥ 2 với mọi x ≥ 0.",
    "explanation": "Bước 1: Với mọi x ≥ 0 ta có √x ≥ 0 ⇒ √x + 2 ≥ 2 > 0.\nBước 2: Nghịch đảo bất đẳng thức cùng dấu dương và nhân với 4: P = 4 / (√x + 2) ≤ 4 / 2 = 2.\nBước 3: Dấu '=' xảy ra khi √x = 0 ⇔ x = 0. Vậy max P = 2."
  },
  {
    "id": "M9_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Rút gọn biểu thức chứa căn và bài toán phụ thi vào 10",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho M = (√x + 5) / (√x + 1) (với x ≥ 0). Có bao nhiêu giá trị nguyên của x để M nhận giá trị nguyên?",
    "options": [
      "2",
      "4",
      "3",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Tách M = 1 + 4 / (√x + 1) rồi tìm ước dương của 4 lớn hơn hoặc bằng 1.",
    "explanation": "Bước 1: Tách phần nguyên: M = (√x + 1 + 4) / (√x + 1) = 1 + 4 / (√x + 1).\nBước 2: Để M nguyên thì √x + 1 ∈ Ư(4). Do √x ≥ 0 nên √x + 1 ≥ 1, suy ra √x + 1 ∈ {1; 2; 4}.\nBước 3: Giải ra √x ∈ {0; 1; 3} ⇒ x ∈ {0; 1; 9}. Vậy có 3 giá trị nguyên của x."
  },
  {
    "id": "M9_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Rút gọn biểu thức chứa căn và bài toán phụ thi vào 10",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với x > 0, áp dụng bất đẳng thức AM-GM (Cô-si), giá trị nhỏ nhất của biểu thức Q = √x + 9 / √x là:",
    "options": [
      "9",
      "6",
      "3",
      "10"
    ],
    "correctIndex": 1,
    "hint": "Với a, b > 0 thì a + b ≥ 2√(ab).",
    "explanation": "Bước 1: Vì x > 0 nên √x > 0 và 9/√x > 0.\nBước 2: Áp dụng bất đẳng thức AM-GM: √x + 9/√x ≥ 2√(√x · 9/√x) = 2√9 = 6.\nBước 3: Dấu '=' xảy ra khi √x = 9/√x ⇔ x = 9. Vậy min Q = 6."
  },
  {
    "id": "M9_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Rút gọn biểu thức chứa căn và bài toán phụ thi vào 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm tất cả các giá trị x ≥ 0 sao cho (√x - 3) / (√x + 2) < 0:",
    "options": [
      "x > 9",
      "0 ≤ x ≤ 9",
      "0 ≤ x < 9",
      "x < 9"
    ],
    "correctIndex": 2,
    "hint": "Nhận xét mẫu số √x + 2 > 0 với mọi x ≥ 0.",
    "explanation": "Bước 1: Với mọi x ≥ 0 ta luôn có mẫu số √x + 2 ≥ 2 > 0.\nBước 2: Do đó phân thức âm khi và chỉ khi tử số âm: √x - 3 < 0 ⇔ √x < 3 ⇔ x < 9.\nBước 3: Kết hợp điều kiện x ≥ 0, ta được 0 ≤ x < 9."
  },
  {
    "id": "M9_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Rút gọn biểu thức chứa căn và bài toán phụ thi vào 10",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với x ≥ 0, x ≠ 9, rút gọn biểu thức R = (√x / (√x - 3) - 3 / (√x + 3)) · (x - 9) / (x + 9):",
    "options": [
      "2",
      "-1",
      "√x",
      "1"
    ],
    "correctIndex": 3,
    "hint": "Quy đồng biểu thức trong ngoặc thứ nhất để nhận được tử số x + 9.",
    "explanation": "Bước 1: Quy đồng ngoặc đầu: (√x(√x + 3) - 3(√x - 3)) / (x - 9) = (x + 3√x - 3√x + 9) / (x - 9) = (x + 9) / (x - 9).\nBước 2: Nhân với phân thức còn lại: R = ((x + 9)/(x - 9)) · ((x - 9)/(x + 9)).\nBước 3: Rút gọn cả tử và mẫu (do x ≠ 9 và x + 9 > 0), ta được R = 1."
  },
  {
    "id": "M9_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Rút gọn biểu thức chứa căn và bài toán phụ thi vào 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm điều kiện của x để biểu thức C = (√x + 1) / (x - 4) có nghĩa:",
    "options": [
      "x ≥ 0 và x ≠ 4",
      "x ≠ 4",
      "x > 0 và x ≠ 4",
      "x ≥ 0 và x ≠ ±2"
    ],
    "correctIndex": 0,
    "hint": "Cần căn thức có nghĩa và mẫu số khác 0.",
    "explanation": "Bước 1: Căn thức √x có nghĩa khi x ≥ 0.\nBước 2: Mẫu số khác 0 khi x - 4 ≠ 0 ⇔ x ≠ 4.\nBước 3: Kết hợp hai điều kiện ta được x ≥ 0 và x ≠ 4."
  },
  {
    "id": "M9_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tỉ số lượng giác của góc nhọn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho tam giác ABC vuông tại A. Tỉ số lượng giác sin B được định nghĩa là:",
    "options": [
      "AB / BC",
      "AB / AC",
      "AC / AB",
      "AC / BC"
    ],
    "correctIndex": 3,
    "hint": "Nhớ khẩu quyết: sin đi học (đối / huyền).",
    "explanation": "Bước 1: Trong tam giác ABC vuông tại A, cạnh huyền là BC, cạnh đối với góc B là AC, cạnh kề với góc B là AB.\nBước 2: Theo định nghĩa: sin B = (cạnh đối) / (cạnh huyền).\nBước 3: Do đó sin B = AC / BC."
  },
  {
    "id": "M9_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tỉ số lượng giác của góc nhọn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với góc nhọn α bất kì, đẳng thức nào sau đây luôn đúng?",
    "options": [
      "tan α · sin α = 1",
      "sin²α - cos²α = 1",
      "sin α + cos α = 1",
      "sin²α + cos²α = 1"
    ],
    "correctIndex": 3,
    "hint": "Liên hệ với định lí Pythagore trong tam giác vuông.",
    "explanation": "Bước 1: Xét tam giác ABC vuông tại A có góc nhọn B = α.\nBước 2: Ta có sin²α + cos²α = (AC/BC)² + (AB/BC)² = (AC² + AB²) / BC².\nBước 3: Theo định lí Pythagore, AC² + AB² = BC² nên sin²α + cos²α = 1."
  },
  {
    "id": "M9_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tỉ số lượng giác của góc nhọn",
    "category": "application",
    "difficulty": "easy",
    "question": "Giá trị của biểu thức sin 30° + cos 60° là:",
    "options": [
      "1",
      "√3",
      "√3 / 2",
      "1/2"
    ],
    "correctIndex": 0,
    "hint": "Hai góc 30° và 60° phụ nhau nên sin 30° = cos 60° = 1/2.",
    "explanation": "Bước 1: Nhớ bảng giá trị lượng giác góc đặc biệt: sin 30° = 1/2 và cos 60° = 1/2.\nBước 2: Cộng hai giá trị: 1/2 + 1/2 = 1.\nBước 3: Vậy kết quả là 1."
  },
  {
    "id": "M9_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tỉ số lượng giác của góc nhọn",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho tam giác MNP vuông tại M có MN = 6 cm, MP = 8 cm. Giá trị tan N là:",
    "options": [
      "4/3",
      "4/5",
      "3/5",
      "3/4"
    ],
    "correctIndex": 0,
    "hint": "tan N = (cạnh đối) / (cạnh kề) = MP / MN.",
    "explanation": "Bước 1: Trong tam giác MNP vuông tại M, cạnh đối của góc N là MP = 8 cm, cạnh kề là MN = 6 cm.\nBước 2: Áp dụng định nghĩa: tan N = MP / MN = 8 / 6.\nBước 3: Rút gọn phân số ta được tan N = 4/3."
  },
  {
    "id": "M9_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tỉ số lượng giác của góc nhọn",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức A = sin²25° + sin²65° - tan 35° · cot 35°:",
    "options": [
      "2",
      "-1",
      "0",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Dùng tính chất sin 65° = cos 25° và tan α · cot α = 1.",
    "explanation": "Bước 1: Vì 25° + 65° = 90° nên sin 65° = cos 25°, suy ra sin²25° + sin²65° = sin²25° + cos²25° = 1.\nBước 2: Ta có tan 35° · cot 35° = 1.\nBước 3: Vậy A = 1 - 1 = 0."
  },
  {
    "id": "M9_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tỉ số lượng giác của góc nhọn",
    "category": "application",
    "difficulty": "medium",
    "question": "Biết góc nhọn α có sin α = 3/5. Giá trị của cos α là:",
    "options": [
      "√34 / 5",
      "3/4",
      "2/5",
      "4/5"
    ],
    "correctIndex": 3,
    "hint": "Sử dụng hệ thức sin²α + cos²α = 1 và cos α > 0 với góc nhọn.",
    "explanation": "Bước 1: Ta có cos²α = 1 - sin²α = 1 - (3/5)² = 1 - 9/25 = 16/25.\nBước 2: Vì α là góc nhọn nên cos α > 0.\nBước 3: Khai phương dương ta được cos α = 4/5."
  },
  {
    "id": "M9_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tỉ số lượng giác của góc nhọn",
    "category": "application",
    "difficulty": "medium",
    "question": "Biết tan α = 2 (α là góc nhọn). Giá trị của biểu thức P = (sin α + cos α) / (sin α - cos α) bằng:",
    "options": [
      "-3",
      "2",
      "1",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Chia cả tử và mẫu của P cho cos α > 0.",
    "explanation": "Bước 1: Vì α nhọn nên cos α > 0. Chia cả tử và mẫu của P cho cos α ta được P = (tan α + 1) / (tan α - 1).\nBước 2: Thay tan α = 2 vào biểu thức: P = (2 + 1) / (2 - 1).\nBước 3: Tính được P = 3 / 1 = 3."
  },
  {
    "id": "M9_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tỉ số lượng giác của góc nhọn",
    "category": "theory",
    "difficulty": "medium",
    "question": "Sắp xếp các tỉ số lượng giác sin 20°, cos 40°, sin 70° theo thứ tự tăng dần:",
    "options": [
      "sin 70° < cos 40° < sin 20°",
      "sin 20° < cos 40° < sin 70°",
      "sin 20° < sin 70° < cos 40°",
      "cos 40° < sin 20° < sin 70°"
    ],
    "correctIndex": 1,
    "hint": "Đổi cos 40° về sin của góc phụ nhau là sin 50°.",
    "explanation": "Bước 1: Vì 40° + 50° = 90° nên cos 40° = sin 50°.\nBước 2: Trong khoảng từ 0° đến 90°, khi góc tăng thì sin tăng. Ta có 20° < 50° < 70°.\nBước 3: Suy ra sin 20° < sin 50° < sin 70°, tức sin 20° < cos 40° < sin 70°."
  },
  {
    "id": "M9_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tỉ số lượng giác của góc nhọn",
    "category": "application",
    "difficulty": "medium",
    "question": "Giá trị của biểu thức B = tan 45° · cos 30° · sin 60° là:",
    "options": [
      "√3/2",
      "1/4",
      "3/4",
      "1/2"
    ],
    "correctIndex": 2,
    "hint": "Thay tan 45° = 1, cos 30° = √3/2, sin 60° = √3/2.",
    "explanation": "Bước 1: Ta có tan 45° = 1; cos 30° = √3/2; sin 60° = √3/2.\nBước 2: Thay vào biểu thức: B = 1 · (√3/2) · (√3/2).\nBước 3: Tính kết quả: B = 3/4."
  },
  {
    "id": "M9_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tỉ số lượng giác của góc nhọn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho α là góc nhọn thỏa mãn cos α = 5/13. Giá trị của tan α bằng:",
    "options": [
      "8/13",
      "12/5",
      "5/12",
      "12/13"
    ],
    "correctIndex": 1,
    "hint": "Tìm sin α từ sin²α + cos²α = 1, sau đó tính tan α = sin α / cos α.",
    "explanation": "Bước 1: Từ sin²α = 1 - cos²α = 1 - 25/169 = 144/169, do sin α > 0 nên sin α = 12/13.\nBước 2: Áp dụng công thức tan α = sin α / cos α = (12/13) : (5/13).\nBước 3: Rút gọn ta được tan α = 12/5."
  },
  {
    "id": "M9_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thức giữa cạnh và góc trong tam giác vuông",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho tam giác ABC vuông tại A, cạnh huyền BC = a, góc B nhọn. Độ dài cạnh AC bằng:",
    "options": [
      "a · tan B",
      "a · cot B",
      "a · sin B",
      "a · cos B"
    ],
    "correctIndex": 2,
    "hint": "Cạnh góc vuông bằng cạnh huyền nhân sin góc đối hoặc cos góc kề.",
    "explanation": "Bước 1: Trong tam giác ABC vuông tại A, cạnh AC đối diện với góc B.\nBước 2: Theo định nghĩa sin B = AC / BC = AC / a.\nBước 3: Suy ra AC = a · sin B."
  },
  {
    "id": "M9_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thức giữa cạnh và góc trong tam giác vuông",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho tam giác ABC vuông tại A có BC = 10 cm, góc B = 30°. Độ dài cạnh AC là:",
    "options": [
      "5√3 cm",
      "20 cm",
      "10√3 cm",
      "5 cm"
    ],
    "correctIndex": 3,
    "hint": "Trong tam giác vuông, cạnh đối diện góc 30° bằng nửa cạnh huyền.",
    "explanation": "Bước 1: Áp dụng hệ thức cạnh và góc: AC = BC · sin B = 10 · sin 30°.\nBước 2: Ta biết sin 30° = 1/2.\nBước 3: Tính được AC = 10 · (1/2) = 5 (cm)."
  },
  {
    "id": "M9_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thức giữa cạnh và góc trong tam giác vuông",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho tam giác ABC vuông tại A có AB = 6 cm, góc C = 45°. Độ dài cạnh AC là:",
    "options": [
      "3√2 cm",
      "6 cm",
      "12 cm",
      "6√2 cm"
    ],
    "correctIndex": 1,
    "hint": "Tam giác vuông có một góc 45° là tam giác vuông cân.",
    "explanation": "Bước 1: Áp dụng hệ thức AC = AB · cot C = 6 · cot 45°.\nBước 2: Vì cot 45° = 1 nên AC = 6 · 1.\nBước 3: Vậy AC = 6 cm (tam giác ABC vuông cân tại A)."
  },
  {
    "id": "M9_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thức giữa cạnh và góc trong tam giác vuông",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC vuông tại A có AB = 5 cm, góc B = 60°. Độ dài cạnh huyền BC là:",
    "options": [
      "2,5 cm",
      "10√3 / 3 cm",
      "10 cm",
      "5√3 cm"
    ],
    "correctIndex": 2,
    "hint": "Ta có AB = BC · cos B ⇒ BC = AB / cos B.",
    "explanation": "Bước 1: Trong tam giác ABC vuông tại A, AB = BC · cos B.\nBước 2: Suy ra BC = AB / cos 60° = 5 : (1/2).\nBước 3: Tính được BC = 10 cm."
  },
  {
    "id": "M9_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thức giữa cạnh và góc trong tam giác vuông",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC vuông tại A, đường cao AH. Biết BH = 4 cm, CH = 9 cm. Độ dài AH là:",
    "options": [
      "6 cm",
      "6,5 cm",
      "36 cm",
      "13 cm"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng hệ thức AH² = BH · CH (từ hai tam giác đồng dạng ΔHBA ~ ΔHAC).",
    "explanation": "Bước 1: Xét hai tam giác vuông ΔHBA và ΔHAC có ∠BAH = ∠ACH (cùng phụ với ∠ABC) nên ΔHBA ~ ΔHAC.\nBước 2: Suy ra HB / HA = HA / HC ⇒ AH² = BH · CH = 4 · 9 = 36.\nBước 3: Vì AH > 0 nên AH = √36 = 6 (cm)."
  },
  {
    "id": "M9_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thức giữa cạnh và góc trong tam giác vuông",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC vuông tại A, đường cao AH. Biết AB = 6 cm, BC = 10 cm. Độ dài đoạn thẳng BH là:",
    "options": [
      "4,8 cm",
      "6,4 cm",
      "4 cm",
      "3,6 cm"
    ],
    "correctIndex": 3,
    "hint": "Dùng hệ thức AB² = BH · BC.",
    "explanation": "Bước 1: Áp dụng hệ thức lượng (từ ΔHBA ~ ΔABC): AB² = BH · BC.\nBước 2: Thay số: 6² = BH · 10 ⇒ 36 = 10 · BH.\nBước 3: Giải ra BH = 36 / 10 = 3,6 (cm)."
  },
  {
    "id": "M9_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thức giữa cạnh và góc trong tam giác vuông",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC vuông tại A có AB = 9 cm, AC = 12 cm. Độ dài đường cao AH là:",
    "options": [
      "6,4 cm",
      "8 cm",
      "7,2 cm",
      "7,5 cm"
    ],
    "correctIndex": 2,
    "hint": "Tính BC bằng định lí Pythagore rồi dùng AB · AC = BC · AH.",
    "explanation": "Bước 1: Theo định lí Pythagore: BC = √(9² + 12²) = √(81 + 144) = √225 = 15 (cm).\nBước 2: Dùng công thức diện tích tam giác vuông: AB · AC = BC · AH ⇒ AH = (9 · 12) / 15.\nBước 3: Tính được AH = 108 / 15 = 7,2 (cm)."
  },
  {
    "id": "M9_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thức giữa cạnh và góc trong tam giác vuông",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC vuông tại A có AC = 8 cm, góc B = 30°. Diện tích tam giác ABC là:",
    "options": [
      "64√3 cm²",
      "32√3 cm²",
      "16√3 cm²",
      "32 cm²"
    ],
    "correctIndex": 1,
    "hint": "Tính AB = AC · cot B rồi áp dụng S = (1/2) · AB · AC.",
    "explanation": "Bước 1: Trong tam giác vuông ABC: AB = AC · cot 30° = 8√3 (cm).\nBước 2: Diện tích tam giác vuông ABC là S = (1/2) · AB · AC = (1/2) · 8√3 · 8.\nBước 3: Tính được S = 32√3 (cm²)."
  },
  {
    "id": "M9_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thức giữa cạnh và góc trong tam giác vuông",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho tam giác ABC có AB = 6 cm, AC = 10 cm và góc A = 60°. Diện tích tam giác ABC là:",
    "options": [
      "15√3 cm²",
      "30√3 cm²",
      "15 cm²",
      "30 cm²"
    ],
    "correctIndex": 0,
    "hint": "Kẻ đường cao BH xuống AC, khi đó BH = AB · sin A.",
    "explanation": "Bước 1: Kẻ đường cao BH ⊥ AC. Trong tam giác vuông ABH: BH = AB · sin 60° = 6 · (√3/2) = 3√3 (cm).\nBước 2: Diện tích tam giác ABC là S = (1/2) · AC · BH.\nBước 3: Thay số: S = (1/2) · 10 · 3√3 = 15√3 (cm²)."
  },
  {
    "id": "M9_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thức giữa cạnh và góc trong tam giác vuông",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một hình chữ nhật có đường chéo dài 12 cm và tạo với chiều dài một góc 30°. Diện tích hình chữ nhật là:",
    "options": [
      "18√3 cm²",
      "72√3 cm²",
      "36 cm²",
      "36√3 cm²"
    ],
    "correctIndex": 3,
    "hint": "Tính chiều dài = 12 · cos 30° và chiều rộng = 12 · sin 30°.",
    "explanation": "Bước 1: Chiều dài hình chữ nhật là a = 12 · cos 30° = 12 · (√3/2) = 6√3 (cm).\nBước 2: Chiều rộng hình chữ nhật là b = 12 · sin 30° = 12 · (1/2) = 6 (cm).\nBước 3: Diện tích là S = a · b = 6√3 · 6 = 36√3 (cm²)."
  },
  {
    "id": "M9_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế tỉ số lượng giác và hệ thức lượng",
    "category": "application",
    "difficulty": "easy",
    "question": "Một cái thang dài 6 m tựa vào tường tạo với mặt đất một góc 60°. Chân thang cách chân tường bao nhiêu mét?",
    "options": [
      "3 m",
      "4 m",
      "3√3 m",
      "6√3 m"
    ],
    "correctIndex": 0,
    "hint": "Khoảng cách chân thang đến tường là cạnh kề với góc 60°.",
    "explanation": "Bước 1: Mô hình hóa thành tam giác vuông có cạnh huyền là chiều dài thang l = 6 m, góc hợp với mặt đất α = 60°.\nBước 2: Khoảng cách từ chân thang đến tường là d = l · cos 60°.\nBước 3: Thay số: d = 6 · (1/2) = 3 (m)."
  },
  {
    "id": "M9_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế tỉ số lượng giác và hệ thức lượng",
    "category": "application",
    "difficulty": "easy",
    "question": "Tại một thời điểm, tia nắng mặt trời tạo với mặt đất góc 45°. Bóng của một cột cờ trên mặt đất dài 12 m. Chiều cao cột cờ là:",
    "options": [
      "12√2 m",
      "12 m",
      "12√3 m",
      "6√2 m"
    ],
    "correctIndex": 1,
    "hint": "Chiều cao h = d · tan 45°.",
    "explanation": "Bước 1: Cột cờ vuông góc với mặt đất nên tạo thành tam giác vuông có cạnh kề d = 12 m, góc đối diện cột cờ là 45°.\nBước 2: Áp dụng hệ thức h = d · tan 45° = 12 · 1.\nBước 3: Vậy chiều cao cột cờ là 12 m."
  },
  {
    "id": "M9_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế tỉ số lượng giác và hệ thức lượng",
    "category": "application",
    "difficulty": "medium",
    "question": "Một cái cây bị gió bão gãy ngang thân. Ngọn cây chạm đất cách gốc 4 m, phần thân gãy dài 5 m và tạo góc vuông tại gốc. Chiều cao ban đầu của cây là:",
    "options": [
      "9 m",
      "7 m",
      "6 m",
      "8 m"
    ],
    "correctIndex": 3,
    "hint": "Tính đoạn thân cây còn đứng bằng Pythagore rồi cộng với phần bị gãy.",
    "explanation": "Bước 1: Gọi độ cao phần thân còn đứng là h (m). Tam giác vuông tạo bởi h, mặt đất 4 m và phần gãy 5 m.\nBước 2: Theo định lí Pythagore: h = √(5² - 4²) = √(25 - 16) = √9 = 3 (m).\nBước 3: Chiều cao ban đầu của cây là 3 + 5 = 8 (m)."
  },
  {
    "id": "M9_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế tỉ số lượng giác và hệ thức lượng",
    "category": "application",
    "difficulty": "medium",
    "question": "Một chiếc diều được thả với sợi dây dài 40 m (coi dây căng thẳng). Dây diều tạo với phương ngang góc 30°. Độ cao của diều so với tay người thả là:",
    "options": [
      "30 m",
      "20√3 m",
      "20 m",
      "40√3 / 3 m"
    ],
    "correctIndex": 2,
    "hint": "Độ cao là cạnh đối diện góc 30°.",
    "explanation": "Bước 1: Mô hình tam giác vuông có cạnh huyền 40 m và góc nâng 30°.\nBước 2: Độ cao của diều là h = 40 · sin 30° = 40 · (1/2).\nBước 3: Kết quả là h = 20 m."
  },
  {
    "id": "M9_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế tỉ số lượng giác và hệ thức lượng",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ mặt đất, cách chân tháp 20 m, người ta nhìn thấy đỉnh tháp dưới góc nâng 60° (bỏ qua chiều cao mắt). Chiều cao tháp là:",
    "options": [
      "20√3 / 3 m",
      "10√3 m",
      "20√3 m",
      "40 m"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng h = d · tan 60°.",
    "explanation": "Bước 1: Chiều cao tháp là cạnh đối của góc 60°, khoảng cách 20 m là cạnh kề.\nBước 2: Ta có h = 20 · tan 60° = 20 · √3.\nBước 3: Vậy chiều cao tháp là 20√3 m (xấp xỉ 34,6 m)."
  },
  {
    "id": "M9_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế tỉ số lượng giác và hệ thức lượng",
    "category": "application",
    "difficulty": "medium",
    "question": "Một máy bay cất cánh với tốc độ 180 km/h theo đường bay tạo với mặt đất góc 30°. Sau 1 phút (đổi sang giờ), máy bay đạt độ cao bao nhiêu?",
    "options": [
      "1000 m",
      "3000 m",
      "1500 m",
      "2500 m"
    ],
    "correctIndex": 2,
    "hint": "Tính quãng đường bay được trong 1 phút (đổi ra mét) rồi nhân sin 30°.",
    "explanation": "Bước 1: Đổi tốc độ: 180 km/h = 180 000 m / 60 phút = 3000 m/phút.\nBước 2: Sau 1 phút, quãng đường bay được là 3000 m (cạnh huyền).\nBước 3: Độ cao máy bay là h = 3000 · sin 30° = 3000 · (1/2) = 1500 (m)."
  },
  {
    "id": "M9_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế tỉ số lượng giác và hệ thức lượng",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ đỉnh một ngọn hải đăng cao 50 m so với mực nước biển, người gác nhìn thấy một con tàu dưới góc hạ 30°. Khoảng cách từ tàu đến chân hải đăng là:",
    "options": [
      "50√3 m",
      "50√3 / 3 m",
      "100 m",
      "25√3 m"
    ],
    "correctIndex": 0,
    "hint": "Góc hạ bằng góc nâng nhìn từ tàu lên đỉnh hải đăng (so le trong).",
    "explanation": "Bước 1: Vì tia ngang song song với mặt nước nên góc tạo bởi đường ngắm và mặt nước bằng 30°.\nBước 2: Trong tam giác vuông, chiều cao hải đăng 50 m là cạnh đối, khoảng cách d là cạnh kề.\nBước 3: Ta có d = 50 · cot 30° = 50√3 (m)."
  },
  {
    "id": "M9_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế tỉ số lượng giác và hệ thức lượng",
    "category": "application",
    "difficulty": "medium",
    "question": "Một con dốc dài 200 m có độ cao chênh lệch giữa đỉnh và chân dốc là 100 m. Góc nghiêng của con dốc so với phương ngang là:",
    "options": [
      "30°",
      "45°",
      "15°",
      "60°"
    ],
    "correctIndex": 0,
    "hint": "Tính sin α = (độ cao) / (chiều dài dốc).",
    "explanation": "Bước 1: Gọi α là góc nghiêng của con dốc. Ta có sin α = 100 / 200 = 1/2.\nBước 2: Tra bảng góc đặc biệt: sin 30° = 1/2.\nBước 3: Vậy góc nghiêng của con dốc là 30°."
  },
  {
    "id": "M9_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế tỉ số lượng giác và hệ thức lượng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một người có mắt cao 1,5 m đứng cách gốc cây 10 m, nhìn thấy ngọn cây dưới góc nâng 45°. Chiều cao của cây là:",
    "options": [
      "10 m",
      "13 m",
      "11,5 m",
      "8,5 m"
    ],
    "correctIndex": 2,
    "hint": "Đừng quên cộng thêm chiều cao mắt 1,5 m của người quan sát.",
    "explanation": "Bước 1: Chiều cao phần cây tính từ ngang tầm mắt lên đến ngọn là h₁ = 10 · tan 45° = 10 · 1 = 10 (m).\nBước 2: Chiều cao thực tế của cây phải cộng thêm chiều cao tầm mắt người quan sát.\nBước 3: Tổng chiều cao cây: h = 10 + 1,5 = 11,5 (m)."
  },
  {
    "id": "M9_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Ứng dụng thực tế tỉ số lượng giác và hệ thức lượng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một người bơi qua sông rộng 60 m. Do nước chảy nên đường bơi thực tế tạo với bờ bên xuất phát góc 60° (so với hướng vuông góc là 30°). Quãng đường bơi thực tế dài bao nhiêu mét?",
    "options": [
      "30√3 m",
      "60√2 m",
      "40√3 m",
      "120 m"
    ],
    "correctIndex": 2,
    "hint": "Bề rộng sông 60 m là cạnh đối của góc 60° (hoặc cạnh kề của góc 30°).",
    "explanation": "Bước 1: Mô hình tam giác vuông có cạnh đối của góc 60° là bề rộng sông 60 m, cạnh huyền là quãng đường bơi l.\nBước 2: Áp dụng sin 60° = 60 / l ⇒ l = 60 / sin 60° = 60 : (√3/2).\nBước 3: Trục căn thức: l = 120 / √3 = 40√3 (m)."
  },
  {
    "id": "M9_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập và kiểm tra giữa học kì 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Điều kiện xác định của biểu thức √(2x - 8) là:",
    "options": [
      "x ≥ 4",
      "x ≤ 4",
      "x > 4",
      "x ≠ 4"
    ],
    "correctIndex": 0,
    "hint": "Biểu thức trong căn phải không âm.",
    "explanation": "Bước 1: Biểu thức √(2x - 8) xác định khi 2x - 8 ≥ 0.\nBước 2: Chuyển vế: 2x ≥ 8.\nBước 3: Chia cả hai vế cho 2 ta được x ≥ 4."
  },
  {
    "id": "M9_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập và kiểm tra giữa học kì 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Giá trị của biểu thức √36 - ∛(-27) bằng:",
    "options": [
      "-3",
      "6",
      "3",
      "9"
    ],
    "correctIndex": 3,
    "hint": "Tính riêng căn bậc hai số học và căn bậc ba.",
    "explanation": "Bước 1: Ta có √36 = 6 và ∛(-27) = -3.\nBước 2: Thay vào biểu thức: 6 - (-3) = 6 + 3.\nBước 3: Kết quả bằng 9."
  },
  {
    "id": "M9_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập và kiểm tra giữa học kì 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Kết quả rút gọn biểu thức √((3 - √10)²) + 3 là:",
    "options": [
      "6 - √10",
      "√10 - 6",
      "√10",
      "-√10"
    ],
    "correctIndex": 2,
    "hint": "So sánh 3 = √9 với √10 để phá dấu giá trị tuyệt đối.",
    "explanation": "Bước 1: Áp dụng hằng đẳng thức √(A²) = |A|, ta được |3 - √10| + 3.\nBước 2: Vì 3 = √9 < √10 nên 3 - √10 < 0 ⇒ |3 - √10| = √10 - 3.\nBước 3: Cộng thêm 3: (√10 - 3) + 3 = √10."
  },
  {
    "id": "M9_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập và kiểm tra giữa học kì 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Giá trị của biểu thức A = √(18) · √(2) - 10 / √5 + 2√5 là:",
    "options": [
      "6 - 2√5",
      "3",
      "6",
      "6 + 4√5"
    ],
    "correctIndex": 2,
    "hint": "Nhân √18·√2 trước và trục căn thức 10/√5.",
    "explanation": "Bước 1: Tính từng hạng tử: √18 · √2 = √36 = 6; 10 / √5 = 10√5 / 5 = 2√5.\nBước 2: Thay vào A: A = 6 - 2√5 + 2√5.\nBước 3: Thu gọn ta được A = 6."
  },
  {
    "id": "M9_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập và kiểm tra giữa học kì 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Với x ≥ 0, x ≠ 1, kết quả rút gọn biểu thức P = (x - 1) / (√x + 1) - (√x - 1) là:",
    "options": [
      "2√x",
      "2√x - 2",
      "0",
      "-2"
    ],
    "correctIndex": 2,
    "hint": "Phân tích tử số x - 1 = (√x - 1)(√x + 1).",
    "explanation": "Bước 1: Ta có (x - 1) / (√x + 1) = ((√x - 1)(√x + 1)) / (√x + 1) = √x - 1.\nBước 2: Thay vào P: P = (√x - 1) - (√x - 1).\nBước 3: Vậy P = 0."
  },
  {
    "id": "M9_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập và kiểm tra giữa học kì 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho tam giác ABC vuông tại A, AB = 5 cm, AC = 12 cm. Giá trị sin B là:",
    "options": [
      "12/5",
      "12/13",
      "5/12",
      "5/13"
    ],
    "correctIndex": 1,
    "hint": "Tính BC bằng Pythagore rồi dùng sin B = AC / BC.",
    "explanation": "Bước 1: Áp dụng định lí Pythagore: BC = √(5² + 12²) = √(25 + 144) = √169 = 13 (cm).\nBước 2: Cạnh đối của góc B là AC = 12 cm, cạnh huyền BC = 13 cm.\nBước 3: Suy ra sin B = AC / BC = 12/13."
  },
  {
    "id": "M9_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập và kiểm tra giữa học kì 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Giá trị của biểu thức cos²15° + cos²75° + tan 20° · tan 70° bằng:",
    "options": [
      "3",
      "1",
      "0",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Hai góc phụ nhau có cos góc này bằng sin góc kia, tan góc này bằng cot góc kia.",
    "explanation": "Bước 1: Vì 15° + 75° = 90° nên cos 75° = sin 15° ⇒ cos²15° + cos²75° = cos²15° + sin²15° = 1.\nBước 2: Vì 20° + 70° = 90° nên tan 70° = cot 20° ⇒ tan 20° · tan 70° = tan 20° · cot 20° = 1.\nBước 3: Cộng hai kết quả: 1 + 1 = 2."
  },
  {
    "id": "M9_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập và kiểm tra giữa học kì 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một cái thang dài 4 m tựa vào tường sao cho góc giữa thang và mặt đất là 45°. Độ cao đỉnh thang chạm tường là:",
    "options": [
      "2 m",
      "2√3 m",
      "4√2 m",
      "2√2 m"
    ],
    "correctIndex": 3,
    "hint": "Độ cao h = 4 · sin 45°.",
    "explanation": "Bước 1: Mô hình tam giác vuông có cạnh huyền 4 m và góc nhọn 45°.\nBước 2: Độ cao đỉnh thang là h = 4 · sin 45° = 4 · (√2 / 2).\nBước 3: Rút gọn ta được h = 2√2 m."
  },
  {
    "id": "M9_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập và kiểm tra giữa học kì 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tìm x biết √(9x - 18) - √(4x - 8) + √(x - 2) = 8 (với x ≥ 2):",
    "options": [
      "x = 16",
      "x = 18",
      "x = 10",
      "x = 6"
    ],
    "correctIndex": 1,
    "hint": "Đặt thừa số chung (x - 2) dưới mỗi căn thức để thu gọn.",
    "explanation": "Bước 1: Đưa thừa số ra ngoài căn: 3√(x - 2) - 2√(x - 2) + √(x - 2) = 8.\nBước 2: Thu gọn vế trái: (3 - 2 + 1)√(x - 2) = 8 ⇒ 2√(x - 2) = 8 ⇒ √(x - 2) = 4.\nBước 3: Bình phương hai vế: x - 2 = 16 ⇒ x = 18 (thỏa mãn x ≥ 2)."
  },
  {
    "id": "M9_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập và kiểm tra giữa học kì 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho biểu thức Q = (2√x + 7) / (√x + 2) với x ≥ 0. Giá trị lớn nhất của Q bằng:",
    "options": [
      "2",
      "5/2",
      "3",
      "7/2"
    ],
    "correctIndex": 3,
    "hint": "Tách Q = 2 + 3 / (√x + 2) rồi đánh giá mẫu số với x ≥ 0.",
    "explanation": "Bước 1: Tách phần nguyên: Q = (2(√x + 2) + 3) / (√x + 2) = 2 + 3 / (√x + 2).\nBước 2: Với mọi x ≥ 0, √x + 2 ≥ 2 ⇒ 3 / (√x + 2) ≤ 3/2 ⇒ Q ≤ 2 + 3/2 = 7/2.\nBước 3: Dấu '=' xảy ra khi x = 0. Vậy giá trị lớn nhất của Q là 7/2."
  },
  {
    "id": "M9_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc nhất một ẩn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tập nghiệm của phương trình tích (x - 3)(2x + 4) = 0 là:",
    "options": [
      "{-3; 2}",
      "{-3; -2}",
      "{3; 2}",
      "{3; -2}"
    ],
    "correctIndex": 3,
    "hint": "A · B = 0 ⇔ A = 0 hoặc B = 0.",
    "explanation": "Bước 1: Giải phương trình tích bằng cách cho từng nhân tử bằng 0: x - 3 = 0 hoặc 2x + 4 = 0.\nBước 2: Từ x - 3 = 0 suy ra x = 3; từ 2x + 4 = 0 suy ra 2x = -4 ⇒ x = -2.\nBước 3: Vậy tập nghiệm là S = {3; -2}."
  },
  {
    "id": "M9_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc nhất một ẩn",
    "category": "application",
    "difficulty": "easy",
    "question": "Điều kiện xác định của phương trình 3 / (x - 2) + 1 / (x + 5) = 2 là:",
    "options": [
      "x ≠ 2 và x ≠ -5",
      "x ≠ -5",
      "x ≠ 2",
      "x ≠ -2 và x ≠ 5"
    ],
    "correctIndex": 0,
    "hint": "Cho tất cả các mẫu thức khác 0.",
    "explanation": "Bước 1: Phương trình chứa ẩn ở mẫu xác định khi mọi mẫu thức đều khác 0.\nBước 2: Ta có x - 2 ≠ 0 ⇔ x ≠ 2 và x + 5 ≠ 0 ⇔ x ≠ -5.\nBước 3: Vậy điều kiện xác định là x ≠ 2 và x ≠ -5."
  },
  {
    "id": "M9_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc nhất một ẩn",
    "category": "application",
    "difficulty": "easy",
    "question": "Nghiệm của phương trình x² - 5x = 0 là:",
    "options": [
      "x = 0 hoặc x = 5",
      "x = -5",
      "x = 5",
      "x = 0 hoặc x = -5"
    ],
    "correctIndex": 0,
    "hint": "Đặt nhân tử chung x để đưa về phương trình tích.",
    "explanation": "Bước 1: Phân tích vế trái thành nhân tử: x(x - 5) = 0.\nBước 2: Cho từng nhân tử bằng 0: x = 0 hoặc x - 5 = 0.\nBước 3: Suy ra x = 0 hoặc x = 5."
  },
  {
    "id": "M9_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc nhất một ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Tổng tất cả các nghiệm của phương trình (x - 1)(x + 4) - 2(x - 1) = 0 là:",
    "options": [
      "-1",
      "-3",
      "3",
      "1"
    ],
    "correctIndex": 0,
    "hint": "Đặt nhân tử chung (x - 1) rồi giải phương trình tích.",
    "explanation": "Bước 1: Đặt nhân tử chung (x - 1): (x - 1)[(x + 4) - 2] = 0 ⇔ (x - 1)(x + 2) = 0.\nBước 2: Giải được hai nghiệm: x₁ = 1 và x₂ = -2.\nBước 3: Tổng hai nghiệm là 1 + (-2) = -1."
  },
  {
    "id": "M9_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc nhất một ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Nghiệm của phương trình (x + 1) / (x - 2) = 2 (với x ≠ 2) là:",
    "options": [
      "x = 5",
      "x = 1",
      "x = -3",
      "x = 3"
    ],
    "correctIndex": 0,
    "hint": "Quy đồng khử mẫu rồi đối chiếu điều kiện x ≠ 2.",
    "explanation": "Bước 1: Với điều kiện x ≠ 2, nhân cả hai vế với (x - 2): x + 1 = 2(x - 2).\nBước 2: Khai triển và thu gọn: x + 1 = 2x - 4 ⇒ x = 5.\nBước 3: Đối chiếu điều kiện thấy x = 5 ≠ 2 (thỏa mãn). Vậy x = 5."
  },
  {
    "id": "M9_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc nhất một ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Số nghiệm của phương trình (x² - 4) / (x - 2) = 0 là:",
    "options": [
      "1",
      "0",
      "2",
      "3"
    ],
    "correctIndex": 0,
    "hint": "Cẩn thận loại nghiệm làm mẫu thức x - 2 bằng 0.",
    "explanation": "Bước 1: Điều kiện xác định: x - 2 ≠ 0 ⇔ x ≠ 2.\nBước 2: Cho tử số bằng 0: x² - 4 = 0 ⇔ x = 2 hoặc x = -2.\nBước 3: Loại x = 2 (không thỏa mãn ĐKXĐ), chỉ nhận x = -2. Vậy phương trình có 1 nghiệm."
  },
  {
    "id": "M9_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc nhất một ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Nghiệm của phương trình 2 / (x - 1) - 3 / (x + 1) = 0 (với x ≠ ±1) là:",
    "options": [
      "x = 1",
      "x = 5",
      "x = -5",
      "x = 0"
    ],
    "correctIndex": 1,
    "hint": "Chuyển vế hai phân thức rồi nhân chéo.",
    "explanation": "Bước 1: Với x ≠ ±1, phương trình tương đương 2 / (x - 1) = 3 / (x + 1).\nBước 2: Nhân chéo: 2(x + 1) = 3(x - 1) ⇔ 2x + 2 = 3x - 3 ⇔ x = 5.\nBước 3: Đối chiếu x = 5 ≠ ±1 (thỏa mãn). Vậy nghiệm là x = 5."
  },
  {
    "id": "M9_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc nhất một ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Tích các nghiệm của phương trình (2x - 1)² - (x + 2)² = 0 là:",
    "options": [
      "-3",
      "-1",
      "1",
      "3"
    ],
    "correctIndex": 1,
    "hint": "Dùng hằng đẳng thức hiệu hai bình phương a² - b² = (a - b)(a + b).",
    "explanation": "Bước 1: Áp dụng hiệu hai bình phương: [(2x - 1) - (x + 2)][(2x - 1) + (x + 2)] = 0.\nBước 2: Thu gọn: (x - 3)(3x + 1) = 0 ⇒ x₁ = 3 hoặc x₂ = -1/3.\nBước 3: Tích hai nghiệm là 3 · (-1/3) = -1."
  },
  {
    "id": "M9_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc nhất một ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm nghiệm của phương trình 1 / (x - 3) + 2 = (x - 1) / (x - 3):",
    "options": [
      "x = 2",
      "x = 4",
      "Vô nghiệm",
      "x = 3"
    ],
    "correctIndex": 1,
    "hint": "Giải xong nhớ đối chiếu điều kiện xác định x ≠ 3.",
    "explanation": "Bước 1: Điều kiện xác định: x ≠ 3. Quy đồng khử mẫu: 1 + 2(x - 3) = x - 1.\nBước 2: Giải phương trình: 1 + 2x - 6 = x - 1 ⇔ 2x - 5 = x - 1 ⇔ x = 4.\nBước 3: Kiểm tra ĐKXĐ thấy x = 4 ≠ 3 (thỏa mãn). Vậy nghiệm là x = 4."
  },
  {
    "id": "M9_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình quy về phương trình bậc nhất một ẩn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giải phương trình 2x / (x² - 9) = 1 / (x - 3) - 1 / (x + 3):",
    "options": [
      "Vô nghiệm",
      "x = 3",
      "x = 0",
      "x = -3"
    ],
    "correctIndex": 0,
    "hint": "Mẫu chung là (x - 3)(x + 3) = x² - 9; rút gọn vế phải trước.",
    "explanation": "Bước 1: Điều kiện xác định: x ≠ 3 và x ≠ -3.\nBước 2: Quy đồng vế phải: ((x + 3) - (x - 3)) / (x² - 9) = 6 / (x² - 9).\nBước 3: Khử mẫu: 2x = 6 ⇒ x = 3. Đối chiếu ĐKXĐ thì x = 3 bị loại, vậy phương trình vô nghiệm."
  },
  {
    "id": "M9_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình và hệ hai phương trình bậc nhất hai ẩn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phương trình nào sau đây là phương trình bậc nhất hai ẩn x và y?",
    "options": [
      "2x - 3y = 5",
      "0x + 0y = 3",
      "xy + x = 2",
      "x² + y = 4"
    ],
    "correctIndex": 0,
    "hint": "Dạng ax + by = c với a và b không đồng thời bằng 0.",
    "explanation": "Bước 1: Phương trình bậc nhất hai ẩn có dạng ax + by = c, trong đó a, b, c là số đã biết, a và b không đồng thời bằng 0.\nBước 2: Phương trình x² + y = 4 có bậc 2; xy + x = 2 có tích xy; 0x + 0y = 3 có a = b = 0.\nBước 3: Vậy phương trình bậc nhất hai ẩn là 2x - 3y = 5."
  },
  {
    "id": "M9_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình và hệ hai phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "easy",
    "question": "Cặp số (x; y) nào sau đây là một nghiệm của phương trình 3x - y = 7?",
    "options": [
      "(3; -2)",
      "(2; -1)",
      "(1; 4)",
      "(2; 1)"
    ],
    "correctIndex": 1,
    "hint": "Thay lần lượt x và y vào vế trái để kiểm tra kết quả có bằng 7 hay không.",
    "explanation": "Bước 1: Thay cặp số (2; -1) vào vế trái: 3 · 2 - (-1) = 6 + 1 = 7 (bằng vế phải).\nBước 2: Kiểm tra các cặp còn lại: (2; 1) → 5; (1; 4) → -1; (3; -2) → 11.\nBước 3: Vậy (2; -1) là nghiệm của phương trình."
  },
  {
    "id": "M9_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình và hệ hai phương trình bậc nhất hai ẩn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hệ hai phương trình { x + y = 5 ; 2x - y = 1 }. Cặp số nào là nghiệm của hệ?",
    "options": [
      "(2; 3)",
      "(3; 2)",
      "(1; 4)",
      "(4; 1)"
    ],
    "correctIndex": 0,
    "hint": "Cặp nghiệm của hệ phải thỏa mãn đồng thời cả hai phương trình.",
    "explanation": "Bước 1: Thay (2; 3) vào phương trình thứ nhất: 2 + 3 = 5 (đúng).\nBước 2: Thay (2; 3) vào phương trình thứ hai: 2 · 2 - 3 = 4 - 3 = 1 (đúng).\nBước 3: Vậy (2; 3) là nghiệm của hệ phương trình."
  },
  {
    "id": "M9_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình và hệ hai phương trình bậc nhất hai ẩn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong mặt phẳng tọa độ Oxy, tập nghiệm của phương trình 2x + y = 4 được biểu diễn bởi đường thẳng nào?",
    "options": [
      "y = 2x + 4",
      "y = 2x - 4",
      "y = -2x + 4",
      "y = -2x - 4"
    ],
    "correctIndex": 2,
    "hint": "Biểu diễn y theo x từ phương trình đã cho.",
    "explanation": "Bước 1: Từ phương trình 2x + y = 4, chuyển 2x sang vế phải.\nBước 2: Ta được y = -2x + 4.\nBước 3: Tập nghiệm là đường thẳng có phương trình y = -2x + 4."
  },
  {
    "id": "M9_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình và hệ hai phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm giá trị của m để cặp số (1; 2) là nghiệm của phương trình mx + y = 5:",
    "options": [
      "m = 3",
      "m = 2",
      "m = 7",
      "m = -3"
    ],
    "correctIndex": 0,
    "hint": "Thay x = 1, y = 2 vào phương trình để tìm m.",
    "explanation": "Bước 1: Vì (1; 2) là nghiệm nên thay x = 1, y = 2 vào phương trình mx + y = 5.\nBước 2: Ta được m · 1 + 2 = 5 ⇒ m + 2 = 5.\nBước 3: Giải ra m = 3."
  },
  {
    "id": "M9_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình và hệ hai phương trình bậc nhất hai ẩn",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hệ hai phương trình { x - 2y = 3 ; 2x - 4y = 5 } có bao nhiêu nghiệm?",
    "options": [
      "2 nghiệm",
      "Vô nghiệm",
      "Vô số nghiệm",
      "1 nghiệm duy nhất"
    ],
    "correctIndex": 1,
    "hint": "So sánh tỉ số a/a', b/b', c/c' của hai đường thẳng.",
    "explanation": "Bước 1: Xét tỉ số các hệ số: a/a' = 1/2, b/b' = (-2)/(-4) = 1/2, c/c' = 3/5.\nBước 2: Ta thấy 1/2 = 1/2 ≠ 3/5 nên hai đường thẳng biểu diễn song song với nhau.\nBước 3: Do đó hệ phương trình vô nghiệm."
  },
  {
    "id": "M9_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình và hệ hai phương trình bậc nhất hai ẩn",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hệ hai phương trình { 3x + y = 2 ; 6x + 2y = 4 } có bao nhiêu nghiệm?",
    "options": [
      "Vô nghiệm",
      "Vô số nghiệm",
      "2 nghiệm",
      "1 nghiệm duy nhất"
    ],
    "correctIndex": 1,
    "hint": "Nhân phương trình thứ nhất với 2 rồi so sánh với phương trình thứ hai.",
    "explanation": "Bước 1: Xét tỉ số các hệ số: 3/6 = 1/2 = 2/4 = 1/2.\nBước 2: Hai phương trình hoàn toàn tương đương nhau (hai đường thẳng trùng nhau).\nBước 3: Vậy hệ phương trình có vô số nghiệm."
  },
  {
    "id": "M9_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình và hệ hai phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Đường thẳng biểu diễn nghiệm của phương trình 3x - 2y = 6 cắt trục tung tại điểm có tọa độ:",
    "options": [
      "(-3; 0)",
      "(2; 0)",
      "(0; -3)",
      "(0; 3)"
    ],
    "correctIndex": 2,
    "hint": "Điểm nằm trên trục tung luôn có hoành độ x = 0.",
    "explanation": "Bước 1: Cho x = 0, thay vào phương trình 3x - 2y = 6.\nBước 2: Ta được -2y = 6 ⇒ y = -3.\nBước 3: Vậy giao điểm với trục tung là (0; -3)."
  },
  {
    "id": "M9_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình và hệ hai phương trình bậc nhất hai ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Nghiệm tổng quát của phương trình 2x - y = 3 là:",
    "options": [
      "(x; 3 - 2x) với x ∈ R",
      "(x; 2x - 3) với x ∈ R",
      "(x; 2x + 3) với x ∈ R",
      "(2y + 3; y) với y ∈ R"
    ],
    "correctIndex": 1,
    "hint": "Rút y theo x từ phương trình 2x - y = 3.",
    "explanation": "Bước 1: Từ 2x - y = 3, chuyển y sang vế phải và 3 sang vế trái.\nBước 2: Ta thu được y = 2x - 3 với x tùy ý thuộc R.\nBước 3: Vậy nghiệm tổng quát là (x; 2x - 3), x ∈ R."
  },
  {
    "id": "M9_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phương trình và hệ hai phương trình bậc nhất hai ẩn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm m để hệ phương trình { mx + 2y = 4 ; x + y = 3 } có nghiệm duy nhất:",
    "options": [
      "m = 2",
      "m ≠ 1",
      "m ≠ -2",
      "m ≠ 2"
    ],
    "correctIndex": 3,
    "hint": "Hệ có nghiệm duy nhất khi hai đường thẳng cắt nhau, tức a/a' ≠ b/b'.",
    "explanation": "Bước 1: Hệ { ax + by = c ; a'x + b'y = c' } có nghiệm duy nhất khi a/a' ≠ b/b'.\nBước 2: Áp dụng vào hệ đã cho: m / 1 ≠ 2 / 1.\nBước 3: Vậy điều kiện là m ≠ 2."
  },
  {
    "id": "M9_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Giải hệ phương trình bằng phương pháp thế và cộng đại số",
    "category": "application",
    "difficulty": "easy",
    "question": "Nghiệm (x; y) của hệ phương trình { x + y = 7 ; x - y = 3 } là:",
    "options": [
      "(6; 1)",
      "(4; 3)",
      "(2; 5)",
      "(5; 2)"
    ],
    "correctIndex": 3,
    "hint": "Cộng hai phương trình vế theo vế để khử y.",
    "explanation": "Bước 1: Cộng hai phương trình vế theo vế: (x + y) + (x - y) = 7 + 3 ⇒ 2x = 10 ⇒ x = 5.\nBước 2: Thay x = 5 vào x + y = 7 ⇒ y = 7 - 5 = 2.\nBước 3: Vậy nghiệm của hệ là (5; 2)."
  },
  {
    "id": "M9_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Giải hệ phương trình bằng phương pháp thế và cộng đại số",
    "category": "application",
    "difficulty": "easy",
    "question": "Giải hệ phương trình { y = 2x - 1 ; x + y = 5 }. Nghiệm của hệ là:",
    "options": [
      "(2; 5)",
      "(3; 2)",
      "(1; 4)",
      "(2; 3)"
    ],
    "correctIndex": 3,
    "hint": "Dùng phương pháp thế: thay y = 2x - 1 vào phương trình thứ hai.",
    "explanation": "Bước 1: Thế y = 2x - 1 vào x + y = 5: x + (2x - 1) = 5.\nBước 2: Thu gọn: 3x = 6 ⇒ x = 2.\nBước 3: Thay x = 2 vào y = 2x - 1 ta được y = 3. Nghiệm là (2; 3)."
  },
  {
    "id": "M9_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Giải hệ phương trình bằng phương pháp thế và cộng đại số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hệ phương trình { 2x + y = 5 ; 3x - 2y = 4 }. Giá trị của tổng x + y là:",
    "options": [
      "3",
      "2",
      "5",
      "4"
    ],
    "correctIndex": 0,
    "hint": "Nhân phương trình đầu với 2 rồi cộng với phương trình thứ hai.",
    "explanation": "Bước 1: Nhân phương trình (1) với 2: 4x + 2y = 10.\nBước 2: Cộng với phương trình (2): 7x = 14 ⇒ x = 2.\nBước 3: Thay x = 2 vào (1): 4 + y = 5 ⇒ y = 1. Tổng x + y = 2 + 1 = 3."
  },
  {
    "id": "M9_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Giải hệ phương trình bằng phương pháp thế và cộng đại số",
    "category": "application",
    "difficulty": "medium",
    "question": "Nghiệm của hệ phương trình { 3x + 2y = 1 ; 2x - y = 3 } là:",
    "options": [
      "(1; 1)",
      "(2; -2)",
      "(1; -1)",
      "(-1; 1)"
    ],
    "correctIndex": 2,
    "hint": "Nhân phương trình thứ hai với 2 để hệ số y đối nhau (+2 và -2).",
    "explanation": "Bước 1: Nhân phương trình (2) với 2 được 4x - 2y = 6.\nBước 2: Cộng với phương trình (1): 7x = 7 ⇒ x = 1.\nBước 3: Thay x = 1 vào (2): 2 - y = 3 ⇒ y = -1. Vậy nghiệm là (1; -1)."
  },
  {
    "id": "M9_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Giải hệ phương trình bằng phương pháp thế và cộng đại số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hệ phương trình { 2x - 3y = 1 ; 4x - 5y = 3 }. Giá trị của x · y bằng:",
    "options": [
      "-2",
      "1",
      "3",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Nhân phương trình (1) với 2 rồi trừ hai phương trình cho nhau.",
    "explanation": "Bước 1: Nhân phương trình (1) với 2: 4x - 6y = 2.\nBước 2: Lấy phương trình (2) trừ phương trình mới: y = 3 - 2 = 1.\nBước 3: Thay y = 1 vào (1): 2x - 3 = 1 ⇒ 2x = 4 ⇒ x = 2. Tích x · y = 2 · 1 = 2."
  },
  {
    "id": "M9_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Giải hệ phương trình bằng phương pháp thế và cộng đại số",
    "category": "application",
    "difficulty": "medium",
    "question": "Nghiệm (x; y) của hệ phương trình { 1/x + 1/y = 3 ; 1/x - 1/y = 1 } (với x, y ≠ 0) là:",
    "options": [
      "(1/2; 1)",
      "(2; 1)",
      "(1; 2)",
      "(1; 1/2)"
    ],
    "correctIndex": 0,
    "hint": "Đặt ẩn phụ u = 1/x và v = 1/y.",
    "explanation": "Bước 1: Đặt u = 1/x, v = 1/y. Hệ trở thành { u + v = 3 ; u - v = 1 }.\nBước 2: Cộng hai phương trình: 2u = 4 ⇒ u = 2 ⇒ v = 1.\nBước 3: Suy ra 1/x = 2 ⇒ x = 1/2 và 1/y = 1 ⇒ y = 1. Nghiệm là (1/2; 1)."
  },
  {
    "id": "M9_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Giải hệ phương trình bằng phương pháp thế và cộng đại số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm hai số a và b biết đường thẳng y = ax + b đi qua hai điểm A(1; 3) và B(2; 5):",
    "options": [
      "a = 3; b = 0",
      "a = 2; b = -1",
      "a = 1; b = 2",
      "a = 2; b = 1"
    ],
    "correctIndex": 3,
    "hint": "Thay tọa độ A và B vào y = ax + b để lập hệ phương trình.",
    "explanation": "Bước 1: Vì đường thẳng đi qua A(1; 3) và B(2; 5) nên ta có hệ { a + b = 3 ; 2a + b = 5 }.\nBước 2: Trừ phương trình (2) cho (1): a = 2.\nBước 3: Thay a = 2 vào (1): 2 + b = 3 ⇒ b = 1."
  },
  {
    "id": "M9_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Giải hệ phương trình bằng phương pháp thế và cộng đại số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hệ phương trình { 3(x + 1) - 2y = 5 ; x + 2(y - 1) = 4 }. Nghiệm của hệ là:",
    "options": [
      "(2; 1)",
      "(1; 2)",
      "(2; 2)",
      "(3; 1)"
    ],
    "correctIndex": 2,
    "hint": "Phá ngoặc đưa hệ về dạng chuẩn ax + by = c.",
    "explanation": "Bước 1: Thu gọn hệ phương trình: { 3x - 2y = 2 ; x + 2y = 6 }.\nBước 2: Cộng hai phương trình vế theo vế: 4x = 8 ⇒ x = 2.\nBước 3: Thay x = 2 vào x + 2y = 6 ⇒ 2y = 4 ⇒ y = 2. Vậy nghiệm là (2; 2)."
  },
  {
    "id": "M9_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Giải hệ phương trình bằng phương pháp thế và cộng đại số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hệ phương trình { mx + y = 3 ; x + y = 2 }. Tìm giá trị m để hệ có nghiệm (x; y) với x = 1:",
    "options": [
      "m = 2",
      "m = 1",
      "m = 0",
      "m = 3"
    ],
    "correctIndex": 0,
    "hint": "Từ phương trình thứ hai tìm y khi x = 1, sau đó thay vào phương trình thứ nhất.",
    "explanation": "Bước 1: Thay x = 1 vào phương trình thứ hai: 1 + y = 2 ⇒ y = 1.\nBước 2: Thay x = 1, y = 1 vào phương trình thứ nhất: m · 1 + 1 = 3.\nBước 3: Giải ra m = 2."
  },
  {
    "id": "M9_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Giải hệ phương trình bằng phương pháp thế và cộng đại số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nghiệm (x; y) của hệ phương trình { 2/(x - 1) + 1/y = 3 ; 1/(x - 1) - 1/y = 0 } là:",
    "options": [
      "(1; 2)",
      "(2; 1)",
      "(3; 1)",
      "(2; -1)"
    ],
    "correctIndex": 1,
    "hint": "Đặt u = 1/(x - 1) và v = 1/y (điều kiện x ≠ 1, y ≠ 0).",
    "explanation": "Bước 1: Đặt u = 1/(x - 1), v = 1/y. Ta có hệ { 2u + v = 3 ; u - v = 0 }.\nBước 2: Cộng hai phương trình: 3u = 3 ⇒ u = 1, suy ra v = u = 1.\nBước 3: Ta được 1/(x - 1) = 1 ⇒ x = 2 và 1/y = 1 ⇒ y = 1 (thỏa mãn). Nghiệm là (2; 1)."
  },
  {
    "id": "M9_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Giải bài toán bằng cách lập hệ phương trình",
    "category": "application",
    "difficulty": "easy",
    "question": "Tổng hai số là 25 và hiệu của chúng là 7. Hai số đó là:",
    "options": [
      "17 và 8",
      "15 và 10",
      "18 và 7",
      "16 và 9"
    ],
    "correctIndex": 3,
    "hint": "Lập hệ { x + y = 25 ; x - y = 7 }.",
    "explanation": "Bước 1: Gọi số lớn là x, số bé là y. Ta có hệ { x + y = 25 ; x - y = 7 }.\nBước 2: Cộng hai phương trình: 2x = 32 ⇒ x = 16.\nBước 3: Thay x = 16 vào x + y = 25 ⇒ y = 9. Hai số là 16 và 9."
  },
  {
    "id": "M9_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Giải bài toán bằng cách lập hệ phương trình",
    "category": "application",
    "difficulty": "easy",
    "question": "Một hình chữ nhật có chu vi 36 cm, chiều dài hơn chiều rộng 4 cm. Diện tích hình chữ nhật là:",
    "options": [
      "80 cm²",
      "63 cm²",
      "77 cm²",
      "72 cm²"
    ],
    "correctIndex": 2,
    "hint": "Nửa chu vi bằng tổng chiều dài và chiều rộng: x + y = 18.",
    "explanation": "Bước 1: Gọi chiều dài là x, chiều rộng là y (cm, x > y > 0). Ta có hệ { x + y = 18 ; x - y = 4 }.\nBước 2: Giải hệ: 2x = 22 ⇒ x = 11 và y = 7.\nBước 3: Diện tích hình chữ nhật là 11 · 7 = 77 (cm²)."
  },
  {
    "id": "M9_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Giải bài toán bằng cách lập hệ phương trình",
    "category": "application",
    "difficulty": "medium",
    "question": "Mua 3 quyển vở và 2 chiếc bút hết 36 000 đồng. Mua 2 quyển vở và 4 chiếc bút cùng loại hết 40 000 đồng. Giá mỗi quyển vở là:",
    "options": [
      "9 000 đồng",
      "6 000 đồng",
      "10 000 đồng",
      "8 000 đồng"
    ],
    "correctIndex": 3,
    "hint": "Gọi giá vở là x, giá bút là y (nghìn đồng).",
    "explanation": "Bước 1: Gọi giá 1 quyển vở là x, 1 chiếc bút là y (nghìn đồng). Hệ: { 3x + 2y = 36 ; 2x + 4y = 40 }.\nBước 2: Nhân phương trình (1) với 2: 6x + 4y = 72. Trừ cho (2): 4x = 32 ⇒ x = 8.\nBước 3: Vậy giá mỗi quyển vở là 8 000 đồng (và mỗi bút là 6 000 đồng)."
  },
  {
    "id": "M9_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Giải bài toán bằng cách lập hệ phương trình",
    "category": "application",
    "difficulty": "medium",
    "question": "Một số tự nhiên có hai chữ số. Tổng hai chữ số bằng 9. Nếu đổi chỗ hai chữ số cho nhau thì số mới lớn hơn số ban đầu 27 đơn vị. Số ban đầu là:",
    "options": [
      "27",
      "63",
      "45",
      "36"
    ],
    "correctIndex": 3,
    "hint": "Số có hai chữ số dạng 10a + b; khi đổi chỗ là 10b + a.",
    "explanation": "Bước 1: Gọi số ban đầu là 10a + b (1 ≤ a ≤ 9, 0 ≤ b ≤ 9). Ta có hệ { a + b = 9 ; (10b + a) - (10a + b) = 27 }.\nBước 2: Rút gọn phương trình (2): 9b - 9a = 27 ⇔ b - a = 3.\nBước 3: Giải { a + b = 9 ; b - a = 3 } ⇒ b = 6, a = 3. Số ban đầu là 36."
  },
  {
    "id": "M9_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Giải bài toán bằng cách lập hệ phương trình",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai người cùng làm xong một công việc trong 4 ngày. Nếu người thứ nhất làm trong 2 ngày và người thứ hai làm trong 6 ngày cũng xong công việc đó. Thời gian người thứ nhất làm một mình xong việc là:",
    "options": [
      "12 ngày",
      "8 ngày",
      "6 ngày",
      "10 ngày"
    ],
    "correctIndex": 1,
    "hint": "Gọi x, y là số ngày làm một mình xong việc của mỗi người; năng suất là 1/x và 1/y.",
    "explanation": "Bước 1: Đặt u = 1/x, v = 1/y là năng suất mỗi ngày của người 1 và người 2. Ta có hệ { 4u + 4v = 1 ; 2u + 6v = 1 }.\nBước 2: Nhân (2) với 2: 4u + 12v = 2. Trừ cho (1): 8v = 1 ⇒ v = 1/8 ⇒ y = 8 ngày.\nBước 3: Thay v = 1/8 vào 4u + 4(1/8) = 1 ⇒ 4u = 1/2 ⇒ u = 1/8 ⇒ x = 8 ngày."
  },
  {
    "id": "M9_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Giải bài toán bằng cách lập hệ phương trình",
    "category": "application",
    "difficulty": "medium",
    "question": "Một mảnh vườn hình chữ nhật có chiều dài gấp đôi chiều rộng. Nếu tăng chiều rộng 3 m và giảm chiều dài 2 m thì diện tích tăng 20 m². Chiều rộng ban đầu là:",
    "options": [
      "6,5 m",
      "6 m",
      "8 m",
      "7 m"
    ],
    "correctIndex": 0,
    "hint": "Lập hệ { y = 2x ; (x + 3)(y - 2) = xy + 20 }.",
    "explanation": "Bước 1: Gọi chiều rộng là x, chiều dài là y = 2x. Theo đề: (x + 3)(y - 2) = xy + 20 ⇔ -2x + 3y = 26.\nBước 2: Thế y = 2x vào: -2x + 6x = 26 ⇔ 4x = 26.\nBước 3: Giải ra x = 6,5 (m)."
  },
  {
    "id": "M9_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Giải bài toán bằng cách lập hệ phương trình",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai ô tô cùng khởi hành từ hai tỉnh A và B cách nhau 180 km đi ngược chiều nhau và gặp nhau sau 2 giờ. Nếu vận tốc ô tô đi từ A lớn hơn ô tô đi từ B là 10 km/h thì vận tốc ô tô đi từ A là:",
    "options": [
      "45 km/h",
      "55 km/h",
      "40 km/h",
      "50 km/h"
    ],
    "correctIndex": 3,
    "hint": "Khi đi ngược chiều, tổng vận tốc nhân thời gian bằng quãng đường AB.",
    "explanation": "Bước 1: Gọi vận tốc xe A là x, xe B là y (km/h). Ta có hệ { 2(x + y) = 180 ; x - y = 10 }.\nBước 2: Rút gọn thành { x + y = 90 ; x - y = 10 }.\nBước 3: Cộng hai phương trình: 2x = 100 ⇒ x = 50 (km/h)."
  },
  {
    "id": "M9_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Giải bài toán bằng cách lập hệ phương trình",
    "category": "application",
    "difficulty": "medium",
    "question": "Tháng trước hai tổ sản xuất làm được 500 sản phẩm. Tháng này tổ 1 vượt mức 10%, tổ 2 vượt mức 15% nên cả hai tổ làm được 560 sản phẩm. Số sản phẩm tổ 1 làm được tháng trước là:",
    "options": [
      "350",
      "200",
      "250",
      "300"
    ],
    "correctIndex": 3,
    "hint": "Số sản phẩm tăng thêm là 560 - 500 = 60 sản phẩm.",
    "explanation": "Bước 1: Gọi số sản phẩm tháng trước của tổ 1 là x, tổ 2 là y. Ta có hệ { x + y = 500 ; 0,1x + 0,15y = 60 }.\nBước 2: Nhân (2) với 10: x + 1,5y = 600. Trừ cho (1): 0,5y = 100 ⇒ y = 200.\nBước 3: Suy ra x = 500 - 200 = 300 sản phẩm."
  },
  {
    "id": "M9_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Giải bài toán bằng cách lập hệ phương trình",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một ca nô đi xuôi dòng trong 3 giờ và đi ngược dòng trong 2 giờ được tổng quãng đường là 104 km. Biết vận tốc dòng nước là 4 km/h. Vận tốc riêng của ca nô là:",
    "options": [
      "20 km/h",
      "24 km/h",
      "18 km/h",
      "22 km/h"
    ],
    "correctIndex": 0,
    "hint": "Gọi vận tốc riêng của ca nô là v, khi xuôi là v + 4, khi ngược là v - 4.",
    "explanation": "Bước 1: Gọi vận tốc riêng của ca nô là v (km/h, v > 4). Vận tốc xuôi là v + 4, ngược là v - 4.\nBước 2: Tổng quãng đường: 3(v + 4) + 2(v - 4) = 104 ⇔ 3v + 12 + 2v - 8 = 104 ⇔ 5v + 4 = 104.\nBước 3: Giải ra 5v = 100 ⇒ v = 20 (km/h)."
  },
  {
    "id": "M9_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Giải bài toán bằng cách lập hệ phương trình",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong một lớp học có 40 học sinh. Số học sinh nam nhiều hơn số học sinh nữ là 6 em. Số học sinh nữ của lớp là:",
    "options": [
      "18 em",
      "22 em",
      "23 em",
      "17 em"
    ],
    "correctIndex": 3,
    "hint": "Lập hệ { x + y = 40 ; x - y = 6 } với x là nam, y là nữ.",
    "explanation": "Bước 1: Gọi số nam là x, số nữ là y. Ta có hệ { x + y = 40 ; x - y = 6 }.\nBước 2: Trừ hai phương trình vế theo vế: 2y = 34.\nBước 3: Suy ra y = 17 (em nữ)."
  },
  {
    "id": "M9_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Bất đẳng thức và bất phương trình bậc nhất một ẩn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu a < b thì bất đẳng thức nào sau đây luôn đúng?",
    "options": [
      "-2a < -2b",
      "a - 5 < b - 5",
      "2a > 2b",
      "a + 3 > b + 3"
    ],
    "correctIndex": 1,
    "hint": "Cộng hoặc trừ cùng một số vào hai vế thì giữ nguyên chiều bất đẳng thức.",
    "explanation": "Bước 1: Theo tính chất bất đẳng thức, khi cộng (hoặc trừ) cùng một số thực c vào hai vế, chiều bất đẳng thức không đổi.\nBước 2: Khi nhân với số âm (-2), bất đẳng thức phải đổi chiều thành -2a > -2b.\nBước 3: Vậy khẳng định đúng là a - 5 < b - 5."
  },
  {
    "id": "M9_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Bất đẳng thức và bất phương trình bậc nhất một ẩn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho -3a ≥ -3b. So sánh hai số a và b:",
    "options": [
      "a ≤ b",
      "a < b",
      "a > b",
      "a ≥ b"
    ],
    "correctIndex": 0,
    "hint": "Chia cả hai vế cho số âm -3 thì phải đổi chiều bất đẳng thức.",
    "explanation": "Bước 1: Ta có -3a ≥ -3b.\nBước 2: Chia cả hai vế cho -3 (là số âm) và đổi chiều bất đẳng thức.\nBước 3: Thu được a ≤ b."
  },
  {
    "id": "M9_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Bất đẳng thức và bất phương trình bậc nhất một ẩn",
    "category": "application",
    "difficulty": "easy",
    "question": "Nghiệm của bất phương trình 2x - 6 > 0 là:",
    "options": [
      "x < 3",
      "x > 3",
      "x > -3",
      "x ≥ 3"
    ],
    "correctIndex": 1,
    "hint": "Chuyển -6 sang vế phải rồi chia hai vế cho 2.",
    "explanation": "Bước 1: Chuyển vế: 2x > 6.\nBước 2: Chia cả hai vế cho số dương 2 (giữ nguyên chiều): x > 3.\nBước 3: Vậy nghiệm là x > 3."
  },
  {
    "id": "M9_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Bất đẳng thức và bất phương trình bậc nhất một ẩn",
    "category": "application",
    "difficulty": "easy",
    "question": "Nghiệm của bất phương trình -4x + 8 ≥ 0 là:",
    "options": [
      "x < 2",
      "x ≤ 2",
      "x ≥ 2",
      "x ≤ -2"
    ],
    "correctIndex": 1,
    "hint": "Chú ý đổi chiều khi chia cho số âm -4.",
    "explanation": "Bước 1: Chuyển vế: -4x ≥ -8.\nBước 2: Chia cả hai vế cho -4 < 0 và đổi chiều bất đẳng thức: x ≤ (-8) / (-4).\nBước 3: Kết quả: x ≤ 2."
  },
  {
    "id": "M9_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Bất đẳng thức và bất phương trình bậc nhất một ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Giá trị nguyên nhỏ nhất của x thỏa mãn bất phương trình 3x + 5 > 11 là:",
    "options": [
      "4",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Giải ra x > 2 rồi chọn số nguyên nhỏ nhất lớn hơn hẳn 2.",
    "explanation": "Bước 1: Giải bất phương trình: 3x > 11 - 5 ⇔ 3x > 6 ⇔ x > 2.\nBước 2: Các số nguyên lớn hơn 2 là 3, 4, 5, ...\nBước 3: Vậy giá trị nguyên nhỏ nhất thỏa mãn là x = 3."
  },
  {
    "id": "M9_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Bất đẳng thức và bất phương trình bậc nhất một ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Có bao nhiêu số nguyên dương thỏa mãn bất phương trình 5 - 2x ≥ -3?",
    "options": [
      "4",
      "6",
      "3",
      "5"
    ],
    "correctIndex": 0,
    "hint": "Giải ra x ≤ 4 rồi liệt kê các số nguyên dương {1; 2; 3; 4}.",
    "explanation": "Bước 1: Chuyển vế: -2x ≥ -3 - 5 ⇔ -2x ≥ -8.\nBước 2: Chia hai vế cho -2 (đổi chiều): x ≤ 4.\nBước 3: Các số nguyên dương thỏa mãn là 1, 2, 3, 4. Vậy có 4 số."
  },
  {
    "id": "M9_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Bất đẳng thức và bất phương trình bậc nhất một ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Giải bất phương trình (x - 1) / 2 ≤ (x + 2) / 3:",
    "options": [
      "x ≥ 7",
      "x ≤ 1",
      "x ≤ 5",
      "x ≤ 7"
    ],
    "correctIndex": 3,
    "hint": "Nhân cả hai vế với mẫu chung dương 6 để khử mẫu.",
    "explanation": "Bước 1: Nhân hai vế với 6 > 0: 3(x - 1) ≤ 2(x + 2).\nBước 2: Khai triển: 3x - 3 ≤ 2x + 4.\nBước 3: Chuyển vế: 3x - 2x ≤ 4 + 3 ⇔ x ≤ 7."
  },
  {
    "id": "M9_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Bất đẳng thức và bất phương trình bậc nhất một ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "Bất phương trình nào sau đây có cùng tập nghiệm với x > 2?",
    "options": [
      "x - 2 ≥ 0",
      "-x > -2",
      "3x - 1 > 5",
      "2x + 1 > 3"
    ],
    "correctIndex": 2,
    "hint": "Giải từng bất phương trình để tìm cái tương đương x > 2.",
    "explanation": "Bước 1: Giải 3x - 1 > 5 ⇒ 3x > 6 ⇒ x > 2.\nBước 2: Kiểm tra các phương án khác: 2x+1>3 ⇒ x>1; -x>-2 ⇒ x<2; x-2≥0 ⇒ x≥2.\nBước 3: Vậy bất phương trình tương đương là 3x - 1 > 5."
  },
  {
    "id": "M9_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Bất đẳng thức và bất phương trình bậc nhất một ẩn",
    "category": "application",
    "difficulty": "medium",
    "question": "An có 100 000 đồng. An mua một quyển sách giá 40 000 đồng và một số cây bút giá 7 000 đồng/cây. An có thể mua được tối đa bao nhiêu cây bút?",
    "options": [
      "9 cây",
      "8 cây",
      "7 cây",
      "10 cây"
    ],
    "correctIndex": 1,
    "hint": "Lập bất phương trình 40 + 7x ≤ 100 với x là số nguyên không âm.",
    "explanation": "Bước 1: Gọi số cây bút An mua là x (x ∈ N). Tổng tiền là 40 + 7x ≤ 100 (nghìn đồng).\nBước 2: Giải bất phương trình: 7x ≤ 60 ⇒ x ≤ 60/7 ≈ 8,57.\nBước 3: Vì x là số tự nhiên nên An mua được tối đa 8 cây bút."
  },
  {
    "id": "M9_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Bất đẳng thức và bất phương trình bậc nhất một ẩn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với mọi số thực a và b, khẳng định nào sau đây là đúng?",
    "options": [
      "a² + b² ≥ 2ab",
      "(a + b)² ≤ 4ab",
      "a² + b² > 2ab",
      "a + b ≥ 2√(ab)"
    ],
    "correctIndex": 0,
    "hint": "Xét hiệu (a - b)² ≥ 0 với mọi a, b ∈ R.",
    "explanation": "Bước 1: Với mọi số thực a, b ta luôn có (a - b)² ≥ 0.\nBước 2: Khai triển: a² - 2ab + b² ≥ 0 ⇒ a² + b² ≥ 2ab.\nBước 3: Lưu ý a + b ≥ 2√(ab) chỉ đúng khi a, b ≥ 0; còn dấu '>' không có '=' khi a = b."
  },
  {
    "id": "M9_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Mở đầu về đường tròn, dây và cung của đường tròn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho đường tròn (O; R). Điểm M nằm trên đường tròn khi và chỉ khi:",
    "options": [
      "OM < R",
      "OM ≤ R",
      "OM > R",
      "OM = R"
    ],
    "correctIndex": 3,
    "hint": "Tập hợp các điểm cách O một khoảng bằng R tạo thành đường tròn (O; R).",
    "explanation": "Bước 1: Nếu OM < R thì M nằm trong đường tròn; nếu OM > R thì M nằm ngoài đường tròn.\nBước 2: Nếu OM = R thì M nằm trên đường tròn.\nBước 3: Vậy điều kiện là OM = R."
  },
  {
    "id": "M9_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Mở đầu về đường tròn, dây và cung của đường tròn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong một đường tròn (O; R), dây cung dài nhất có độ dài bằng:",
    "options": [
      "πR",
      "R",
      "2R",
      "R√2"
    ],
    "correctIndex": 2,
    "hint": "Dây đi qua tâm (đường kính) là dây lớn nhất.",
    "explanation": "Bước 1: Xét dây AB bất kì của đường tròn (O; R). Theo bất đẳng thức tam giác: AB ≤ OA + OB = R + R = 2R.\nBước 2: Dấu '=' xảy ra khi A, O, B thẳng hàng (tức AB là đường kính).\nBước 3: Vậy dây lớn nhất có độ dài 2R."
  },
  {
    "id": "M9_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Mở đầu về đường tròn, dây và cung của đường tròn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số trục đối xứng của một đường tròn là:",
    "options": [
      "1",
      "2",
      "4",
      "Vô số"
    ],
    "correctIndex": 3,
    "hint": "Mọi đường thẳng đi qua tâm đều là trục đối xứng.",
    "explanation": "Bước 1: Đường tròn là hình có tâm đối xứng duy nhất là tâm O của nó.\nBước 2: Bất kì đường thẳng nào đi qua tâm O cũng chia đường tròn thành hai nửa đối xứng nhau.\nBước 3: Do đó đường tròn có vô số trục đối xứng."
  },
  {
    "id": "M9_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Mở đầu về đường tròn, dây và cung của đường tròn",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho đường tròn (O; 5 cm) và dây AB = 8 cm. Khoảng cách từ tâm O đến dây AB là:",
    "options": [
      "2 cm",
      "√41 cm",
      "3 cm",
      "4 cm"
    ],
    "correctIndex": 2,
    "hint": "Hạ OH ⊥ AB thì H là trung điểm AB, sau đó dùng Pythagore trong ΔOAH.",
    "explanation": "Bước 1: Kẻ OH ⊥ AB tại H. Theo tính chất đường kính vuông góc với dây, H là trung điểm của AB ⇒ HA = AB / 2 = 4 (cm).\nBước 2: Áp dụng định lí Pythagore trong tam giác vuông OHA: OH = √(OA² - HA²) = √(5² - 4²).\nBước 3: Tính được OH = √(25 - 16) = √9 = 3 (cm)."
  },
  {
    "id": "M9_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Mở đầu về đường tròn, dây và cung của đường tròn",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho đường tròn (O; 10 cm). Một dây cung CD cách tâm O một khoảng 6 cm. Độ dài dây CD là:",
    "options": [
      "16 cm",
      "14 cm",
      "8 cm",
      "12 cm"
    ],
    "correctIndex": 0,
    "hint": "Tính nửa dây HD bằng Pythagore rồi nhân đôi.",
    "explanation": "Bước 1: Hạ OH ⊥ CD tại H ⇒ OH = 6 cm và H là trung điểm CD.\nBước 2: Trong tam giác vuông OHD: HD = √(OD² - OH²) = √(10² - 6²) = √(100 - 36) = √64 = 8 (cm).\nBước 3: Vậy độ dài dây CD = 2 · HD = 16 (cm)."
  },
  {
    "id": "M9_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Mở đầu về đường tròn, dây và cung của đường tròn",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho đường tròn (O; 13 cm) có hai dây AB và CD song song với nhau, biết AB = 10 cm, CD = 24 cm và nằm cùng phía đối với tâm O. Khoảng cách giữa hai dây là:",
    "options": [
      "17 cm",
      "12 cm",
      "7 cm",
      "5 cm"
    ],
    "correctIndex": 2,
    "hint": "Tính khoảng cách từ O đến từng dây (OH và OK) rồi lấy hiệu vì nằm cùng phía.",
    "explanation": "Bước 1: Khoảng cách từ O đến AB (HA = 5): OH = √(13² - 5²) = √144 = 12 (cm).\nBước 2: Khoảng cách từ O đến CD (KC = 12): OK = √(13² - 12²) = √25 = 5 (cm).\nBước 3: Vì AB và CD nằm cùng phía đối với tâm O nên khoảng cách giữa hai dây là OH - OK = 12 - 5 = 7 (cm)."
  },
  {
    "id": "M9_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Mở đầu về đường tròn, dây và cung của đường tròn",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cho tam giác ABC vuông tại A có AB = 6 cm, AC = 8 cm. Bán kính đường tròn đi qua ba đỉnh A, B, C của tam giác là:",
    "options": [
      "4 cm",
      "5 cm",
      "3 cm",
      "10 cm"
    ],
    "correctIndex": 1,
    "hint": "Tâm đường tròn ngoại tiếp tam giác vuông là trung điểm của cạnh huyền.",
    "explanation": "Bước 1: Áp dụng định lí Pythagore: BC = √(6² + 8²) = √100 = 10 (cm).\nBước 2: Tam giác ABC vuông tại A nên tâm đường tròn đi qua A, B, C là trung điểm cạnh huyền BC.\nBước 3: Bán kính là R = BC / 2 = 10 / 2 = 5 (cm)."
  },
  {
    "id": "M9_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Mở đầu về đường tròn, dây và cung của đường tròn",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho đường tròn (O; 5 cm), điểm M thỏa mãn OM = 3 cm. Dây cung ngắn nhất đi qua M có độ dài là:",
    "options": [
      "8 cm",
      "6 cm",
      "4 cm",
      "10 cm"
    ],
    "correctIndex": 0,
    "hint": "Dây ngắn nhất đi qua M là dây vuông góc với OM tại M.",
    "explanation": "Bước 1: Dây AB đi qua M ngắn nhất khi AB ⊥ OM tại M (khi đó khoảng cách từ O đến dây lớn nhất, bằng OM = 3 cm).\nBước 2: Trong tam giác vuông OAM: AM = √(OA² - OM²) = √(5² - 3²) = 4 (cm).\nBước 3: Độ dài dây AB = 2 · AM = 8 (cm)."
  },
  {
    "id": "M9_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Mở đầu về đường tròn, dây và cung của đường tròn",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho đường tròn (O) có dây AB và CD. Biết khoảng cách từ O đến AB là 3 cm và đến CD là 4 cm. Khẳng định nào đúng?",
    "options": [
      "AB < CD",
      "AB > CD",
      "Không so sánh được",
      "AB = CD"
    ],
    "correctIndex": 1,
    "hint": "Dây càng gần tâm thì càng lớn.",
    "explanation": "Bước 1: Trong một đường tròn, hai dây không bằng nhau thì dây nào gần tâm hơn sẽ lớn hơn.\nBước 2: Ta có 3 cm < 4 cm nên dây AB gần tâm O hơn dây CD.\nBước 3: Suy ra AB > CD."
  },
  {
    "id": "M9_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Mở đầu về đường tròn, dây và cung của đường tròn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bốn đỉnh của một hình vuông cạnh 6 cm cùng nằm trên một đường tròn. Bán kính đường tròn đó là:",
    "options": [
      "6√2 cm",
      "3 cm",
      "6 cm",
      "3√2 cm"
    ],
    "correctIndex": 3,
    "hint": "Đường chéo hình vuông là đường kính của đường tròn ngoại tiếp.",
    "explanation": "Bước 1: Độ dài đường chéo hình vuông cạnh 6 cm là d = 6√2 (cm).\nBước 2: Đường tròn đi qua bốn đỉnh hình vuông có tâm là giao điểm hai đường chéo, đường kính bằng d.\nBước 3: Bán kính là R = d / 2 = 3√2 (cm)."
  },
  {
    "id": "M9_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của đường thẳng và đường tròn, tiếp tuyến",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho đường tròn (O; R) và đường thẳng a có khoảng cách đến O là d. Đường thẳng a tiếp xúc với (O; R) khi:",
    "options": [
      "d > R",
      "d < R",
      "d = R",
      "d ≤ R"
    ],
    "correctIndex": 2,
    "hint": "Tiếp tuyến có đúng 1 điểm chung với đường tròn.",
    "explanation": "Bước 1: Nếu d < R thì a cắt (O) tại 2 điểm; nếu d > R thì a và (O) không giao nhau.\nBước 2: Nếu d = R thì a có đúng 1 điểm chung với (O), tức là tiếp xúc.\nBước 3: Vậy điều kiện là d = R."
  },
  {
    "id": "M9_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của đường thẳng và đường tròn, tiếp tuyến",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu một đường thẳng đi qua điểm A thuộc đường tròn (O) và vuông góc với bán kính OA thì đường thẳng đó là:",
    "options": [
      "Đường kính của (O)",
      "Tiếp tuyến của (O) tại A",
      "Dây cung của (O)",
      "Cát tuyến của (O)"
    ],
    "correctIndex": 1,
    "hint": "Dấu hiệu nhận biết tiếp tuyến của đường tròn.",
    "explanation": "Bước 1: Đường thẳng d đi qua A ∈ (O) và d ⊥ OA tại A.\nBước 2: Khi đó khoảng cách từ tâm O đến d chính là OA = R.\nBước 3: Theo định lí dấu hiệu nhận biết, d là tiếp tuyến của đường tròn (O) tại A."
  },
  {
    "id": "M9_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của đường thẳng và đường tròn, tiếp tuyến",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho đường tròn (O; 6 cm) và đường thẳng d có khoảng cách từ O đến d là 4 cm. Số điểm chung của d và (O) là:",
    "options": [
      "2",
      "1",
      "0",
      "Vô số"
    ],
    "correctIndex": 0,
    "hint": "So sánh d = 4 cm với R = 6 cm.",
    "explanation": "Bước 1: Ta có d = 4 cm và R = 6 cm.\nBước 2: Vì d < R (4 < 6) nên đường thẳng d cắt đường tròn (O).\nBước 3: Vậy d và (O) có 2 điểm chung phân biệt."
  },
  {
    "id": "M9_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của đường thẳng và đường tròn, tiếp tuyến",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ điểm M nằm ngoài đường tròn (O; 5 cm), kẻ tiếp tuyến MA (A là tiếp điểm). Biết OM = 13 cm. Độ dài đoạn tiếp tuyến MA là:",
    "options": [
      "10 cm",
      "√194 cm",
      "12 cm",
      "8 cm"
    ],
    "correctIndex": 2,
    "hint": "Tam giác OAM vuông tại A nên áp dụng định lí Pythagore.",
    "explanation": "Bước 1: Vì MA là tiếp tuyến tại A nên OA ⊥ MA, tam giác OAM vuông tại A.\nBước 2: Theo định lí Pythagore: MA² = OM² - OA² = 13² - 5² = 169 - 25 = 144.\nBước 3: Suy ra MA = √144 = 12 (cm)."
  },
  {
    "id": "M9_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của đường thẳng và đường tròn, tiếp tuyến",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cho hai tiếp tuyến MA, MB của đường tròn (O) cắt nhau tại M (A, B là tiếp điểm). Khẳng định nào sau đây SAI?",
    "options": [
      "OM là tia phân giác ∠AOB",
      "MO là tia phân giác ∠AMB",
      "MA = OA",
      "MA = MB"
    ],
    "correctIndex": 2,
    "hint": "Nhớ 3 tính chất của hai tiếp tuyến cắt nhau.",
    "explanation": "Bước 1: Theo tính chất hai tiếp tuyến cắt nhau: MA = MB; MO là phân giác ∠AMB; OM là phân giác ∠AOB.\nBước 2: Độ dài MA và OA không nhất thiết bằng nhau (chỉ bằng nhau khi ∠AOB = 90°).\nBước 3: Vậy khẳng định sai là MA = OA."
  },
  {
    "id": "M9_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của đường thẳng và đường tròn, tiếp tuyến",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ điểm M ngoài đường tròn (O; 4 cm) kẻ hai tiếp tuyến MA, MB (A, B là tiếp điểm) sao cho góc AMB = 60°. Độ dài đoạn thẳng OM là:",
    "options": [
      "8 cm",
      "4√3 cm",
      "6 cm",
      "4√2 cm"
    ],
    "correctIndex": 0,
    "hint": "MO là phân giác ∠AMB nên ∠AMO = 30°.",
    "explanation": "Bước 1: Theo tính chất hai tiếp tuyến cắt nhau, ∠AMO = ∠AMB / 2 = 30°.\nBước 2: Tam giác OAM vuông tại A có sin 30° = OA / OM ⇒ OM = OA / sin 30°.\nBước 3: Thay số: OM = 4 : (1/2) = 8 (cm)."
  },
  {
    "id": "M9_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của đường thẳng và đường tròn, tiếp tuyến",
    "category": "application",
    "difficulty": "medium",
    "question": "Với giả thiết hai tiếp tuyến MA, MB của (O; 4 cm) hợp nhau góc 60°, độ dài đoạn thẳng MA bằng:",
    "options": [
      "8 cm",
      "2√3 cm",
      "4√3 cm",
      "4 cm"
    ],
    "correctIndex": 2,
    "hint": "MA = OA · cot 30° (hoặc dùng Pythagore với OM = 8 cm).",
    "explanation": "Bước 1: Trong tam giác vuông OAM, ∠AMO = 30° và OA = 4 cm.\nBước 2: Ta có MA = OA · cot 30° = 4 · √3.\nBước 3: Vậy MA = 4√3 cm."
  },
  {
    "id": "M9_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của đường thẳng và đường tròn, tiếp tuyến",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai tiếp tuyến MA, MB của đường tròn (O) hợp nhau góc 70°. Số đo góc ở tâm AOB là:",
    "options": [
      "140°",
      "70°",
      "110°",
      "90°"
    ],
    "correctIndex": 2,
    "hint": "Trong tứ giác OAMB có ∠A = ∠B = 90°.",
    "explanation": "Bước 1: Tổng các góc trong tứ giác OAMB bằng 360°.\nBước 2: Vì MA, MB là tiếp tuyến nên ∠OAM = ∠OBM = 90°.\nBước 3: Suy ra ∠AOB = 360° - (90° + 90° + 70°) = 110°."
  },
  {
    "id": "M9_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của đường thẳng và đường tròn, tiếp tuyến",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho điểm A cách tâm O của đường tròn (O; 6 cm) một khoảng OA = 10 cm. Từ A kẻ tiếp tuyến AB và AC (B, C là tiếp điểm). Khoảng cách từ O đến dây BC là:",
    "options": [
      "5 cm",
      "4,8 cm",
      "3,6 cm",
      "6,4 cm"
    ],
    "correctIndex": 2,
    "hint": "OA ⊥ BC tại H là trung điểm BC; dùng hệ thức OB² = OH · OA.",
    "explanation": "Bước 1: Vì AB = AC và OB = OC nên OA là đường trung trực của BC ⇒ OA ⊥ BC tại H.\nBước 2: Trong tam giác vuông OBA có đường cao BH: OB² = OH · OA.\nBước 3: Thay số: 6² = OH · 10 ⇒ OH = 36 / 10 = 3,6 (cm)."
  },
  {
    "id": "M9_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của đường thẳng và đường tròn, tiếp tuyến",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tiếp tục với bài toán (O; 6 cm), OA = 10 cm và hai tiếp tuyến AB, AC. Độ dài dây BC bằng:",
    "options": [
      "7,2 cm",
      "8 cm",
      "9,6 cm",
      "4,8 cm"
    ],
    "correctIndex": 2,
    "hint": "Tính AB = 8 cm, rồi đường cao BH = (OB · AB) / OA, suy ra BC = 2BH.",
    "explanation": "Bước 1: Trong tam giác vuông OBA: AB = √(OA² - OB²) = √(100 - 36) = 8 (cm).\nBước 2: Dùng hệ thức diện tích: BH = (OB · AB) / OA = (6 · 8) / 10 = 4,8 (cm).\nBước 3: Vì H là trung điểm BC nên BC = 2 · BH = 2 · 4,8 = 9,6 (cm)."
  },
  {
    "id": "M9_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của hai đường tròn và độ dài cung, diện tích quạt",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho hai đường tròn (O; R) và (O'; r) với R > r, khoảng cách hai tâm là OO' = d. Hai đường tròn tiếp xúc ngoài khi:",
    "options": [
      "d > R + r",
      "d = R + r",
      "d = R - r",
      "R - r < d < R + r"
    ],
    "correctIndex": 1,
    "hint": "Hai đường tròn tiếp xúc ngoài có 1 điểm chung nằm giữa O và O'.",
    "explanation": "Bước 1: Hai đường tròn tiếp xúc ngoài khi tâm O' nằm ngoài (O) và khoảng cách hai tâm bằng tổng hai bán kính.\nBước 2: Khi d = R - r thì chúng tiếp xúc trong; khi R - r < d < R + r thì chúng cắt nhau.\nBước 3: Vậy điều kiện tiếp xúc ngoài là d = R + r."
  },
  {
    "id": "M9_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của hai đường tròn và độ dài cung, diện tích quạt",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho hai đường tròn (O; 7 cm) và (O'; 3 cm) có OO' = 5 cm. Vị trí tương đối của hai đường tròn là:",
    "options": [
      "Tiếp xúc trong",
      "Tiếp xúc ngoài",
      "Đựng nhau",
      "Cắt nhau"
    ],
    "correctIndex": 3,
    "hint": "So sánh OO' = 5 cm với R - r = 4 cm và R + r = 10 cm.",
    "explanation": "Bước 1: Tính hiệu và tổng bán kính: R - r = 7 - 3 = 4 (cm); R + r = 7 + 3 = 10 (cm).\nBước 2: Ta thấy 4 < 5 < 10, tức R - r < OO' < R + r.\nBước 3: Vậy hai đường tròn cắt nhau tại 2 điểm phân biệt."
  },
  {
    "id": "M9_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của hai đường tròn và độ dài cung, diện tích quạt",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho hai đường tròn (O; 8 cm) và (O'; 5 cm) tiếp xúc trong. Khoảng cách hai tâm OO' bằng:",
    "options": [
      "4 cm",
      "3 cm",
      "5 cm",
      "13 cm"
    ],
    "correctIndex": 1,
    "hint": "Tiếp xúc trong có OO' = R - r.",
    "explanation": "Bước 1: Khi hai đường tròn (O; R) và (O'; r) (R > r) tiếp xúc trong thì OO' = R - r.\nBước 2: Thay số: OO' = 8 - 5 = 3 (cm).\nBước 3: Vậy OO' = 3 cm."
  },
  {
    "id": "M9_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của hai đường tròn và độ dài cung, diện tích quạt",
    "category": "application",
    "difficulty": "easy",
    "question": "Độ dài của một cung tròn 60° trên đường tròn có bán kính R = 6 cm là:",
    "options": [
      "π cm",
      "4π cm",
      "2π cm",
      "6π cm"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức l = (π · R · n) / 180.",
    "explanation": "Bước 1: Công thức độ dài cung n° là l = (π · R · n) / 180.\nBước 2: Thay R = 6 và n = 60°: l = (π · 6 · 60) / 180 = 360π / 180.\nBước 3: Rút gọn ta được l = 2π (cm)."
  },
  {
    "id": "M9_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của hai đường tròn và độ dài cung, diện tích quạt",
    "category": "application",
    "difficulty": "medium",
    "question": "Diện tích hình quạt tròn bán kính R = 6 cm, cung 120° là:",
    "options": [
      "4π cm²",
      "6π cm²",
      "12π cm²",
      "24π cm²"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức S = (π · R² · n) / 360.",
    "explanation": "Bước 1: Công thức diện tích hình quạt tròn: S = (π · R² · n) / 360.\nBước 2: Thay R = 6, n = 120°: S = (π · 36 · 120) / 360 = 36π / 3.\nBước 3: Tính được S = 12π (cm²)."
  },
  {
    "id": "M9_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của hai đường tròn và độ dài cung, diện tích quạt",
    "category": "application",
    "difficulty": "medium",
    "question": "Diện tích hình vành khuyên giới hạn bởi hai đường tròn đồng tâm có bán kính R = 5 cm và r = 3 cm là:",
    "options": [
      "34π cm²",
      "16π cm²",
      "8π cm²",
      "4π cm²"
    ],
    "correctIndex": 1,
    "hint": "Lấy diện tích hình tròn lớn trừ diện tích hình tròn nhỏ: S = π(R² - r²).",
    "explanation": "Bước 1: Công thức diện tích hình vành khuyên: S = π(R² - r²).\nBước 2: Thay R = 5, r = 3: S = π(5² - 3²) = π(25 - 9).\nBước 3: Vậy S = 16π (cm²)."
  },
  {
    "id": "M9_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của hai đường tròn và độ dài cung, diện tích quạt",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hình quạt tròn có bán kính R = 10 cm và độ dài cung l = 6 cm. Diện tích hình quạt tròn đó là:",
    "options": [
      "30π cm²",
      "15 cm²",
      "60 cm²",
      "30 cm²"
    ],
    "correctIndex": 3,
    "hint": "Dùng công thức liên hệ giữa diện tích quạt và độ dài cung: S = (l · R) / 2.",
    "explanation": "Bước 1: Áp dụng công thức S = (l · R) / 2.\nBước 2: Thay l = 6 cm và R = 10 cm: S = (6 · 10) / 2.\nBước 3: Tính được S = 30 (cm²)."
  },
  {
    "id": "M9_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của hai đường tròn và độ dài cung, diện tích quạt",
    "category": "application",
    "difficulty": "medium",
    "question": "Kim phút của một chiếc đồng hồ dài 10 cm. Trong 15 phút, đầu kim phút vạch ra một cung có độ dài là:",
    "options": [
      "5π cm",
      "20π cm",
      "10π cm",
      "2,5π cm"
    ],
    "correctIndex": 0,
    "hint": "15 phút bằng 1/4 vòng đồng hồ, tương ứng góc quay 90°.",
    "explanation": "Bước 1: Trong 15 phút, kim phút quay được góc n = (15 / 60) · 360° = 90°.\nBước 2: Độ dài cung vạch được: l = (π · R · n) / 180 = (π · 10 · 90) / 180.\nBước 3: Rút gọn ta được l = 5π (cm)."
  },
  {
    "id": "M9_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của hai đường tròn và độ dài cung, diện tích quạt",
    "category": "application",
    "difficulty": "medium",
    "question": "Một bánh xe có bán kính 35 cm. Hỏi bánh xe phải lăn tròn ít nhất bao nhiêu vòng để đi được quãng đường 44 m (lấy π ≈ 22/7)?",
    "options": [
      "10 vòng",
      "15 vòng",
      "20 vòng",
      "40 vòng"
    ],
    "correctIndex": 2,
    "hint": "Tính chu vi bánh xe C = 2πR (đổi ra mét) rồi lấy 44 chia cho C.",
    "explanation": "Bước 1: Chu vi bánh xe: C = 2 · (22/7) · 35 = 220 (cm) = 2,2 (m).\nBước 2: Số vòng cần lăn để đi hết 44 m là 44 : 2,2.\nBước 3: Tính được 20 vòng."
  },
  {
    "id": "M9_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của hai đường tròn và độ dài cung, diện tích quạt",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho đường tròn (O; 6 cm) và cung AB có số đo 90°. Diện tích hình viên phân giới hạn bởi dây AB và cung nhỏ AB là:",
    "options": [
      "18π - 18 (cm²)",
      "9π (cm²)",
      "9π - 18 (cm²)",
      "9π - 9 (cm²)"
    ],
    "correctIndex": 2,
    "hint": "Lấy diện tích hình quạt OAB (90°) trừ đi diện tích tam giác vuông OAB.",
    "explanation": "Bước 1: Diện tích hình quạt OAB (n = 90°, R = 6): Sq = (π · 6² · 90) / 360 = 9π (cm²).\nBước 2: Tam giác OAB vuông cân tại O nên diện tích là SΔ = (1/2) · 6 · 6 = 18 (cm²).\nBước 3: Diện tích hình viên phân: S = Sq - SΔ = 9π - 18 (cm²)."
  },
  {
    "id": "M9_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Giá trị của biểu thức √(3 - √5)² + √(2 - √5)² là:",
    "options": [
      "2√5 - 1",
      "5",
      "1",
      "5 - 2√5"
    ],
    "correctIndex": 2,
    "hint": "So sánh 3 = √9 > √5 và 2 = √4 < √5.",
    "explanation": "Bước 1: Áp dụng √(A²) = |A|: |3 - √5| + |2 - √5|.\nBước 2: Vì 3 > √5 và 2 < √5 nên ta được (3 - √5) + (√5 - 2).\nBước 3: Thu gọn: 3 - 2 = 1."
  },
  {
    "id": "M9_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nghiệm (x; y) của hệ phương trình { 2x + y = 7 ; x - y = 2 } là:",
    "options": [
      "(3; 1)",
      "(4; -1)",
      "(1; 3)",
      "(2; 3)"
    ],
    "correctIndex": 0,
    "hint": "Cộng hai phương trình vế theo vế.",
    "explanation": "Bước 1: Cộng hai phương trình: (2x + y) + (x - y) = 7 + 2 ⇒ 3x = 9 ⇒ x = 3.\nBước 2: Thay x = 3 vào x - y = 2 ⇒ y = 1.\nBước 3: Vậy nghiệm là (3; 1)."
  },
  {
    "id": "M9_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tập nghiệm của bất phương trình 5 - 3x < -1 là:",
    "options": [
      "x > -2",
      "x < 2",
      "x ≥ 2",
      "x > 2"
    ],
    "correctIndex": 3,
    "hint": "Chuyển 5 sang vế phải rồi chia hai vế cho -3 (nhớ đổi chiều).",
    "explanation": "Bước 1: Chuyển vế: -3x < -1 - 5 ⇔ -3x < -6.\nBước 2: Chia cả hai vế cho -3 < 0 và đổi chiều bất đẳng thức.\nBước 3: Thu được x > 2."
  },
  {
    "id": "M9_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tích các nghiệm của phương trình (x - 4)(2x + 6) = 0 là:",
    "options": [
      "12",
      "-12",
      "1",
      "-1"
    ],
    "correctIndex": 1,
    "hint": "Tìm từng nghiệm rồi nhân lại với nhau.",
    "explanation": "Bước 1: Phương trình tích cho x - 4 = 0 hoặc 2x + 6 = 0.\nBước 2: Giải được x₁ = 4 và x₂ = -3.\nBước 3: Tích hai nghiệm là 4 · (-3) = -12."
  },
  {
    "id": "M9_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho tam giác ABC vuông tại A có góc C = 30°, BC = 16 cm. Độ dài cạnh AC là:",
    "options": [
      "16√3 cm",
      "4√3 cm",
      "8√3 cm",
      "8 cm"
    ],
    "correctIndex": 2,
    "hint": "AC = BC · cos C.",
    "explanation": "Bước 1: Trong tam giác ABC vuông tại A, cạnh AC kề với góc C = 30°.\nBước 2: Áp dụng hệ thức AC = BC · cos 30° = 16 · (√3 / 2).\nBước 3: Tính được AC = 8√3 (cm)."
  },
  {
    "id": "M9_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho đường tròn (O; 5 cm), dây AB = 6 cm. Khoảng cách từ tâm O đến dây AB là:",
    "options": [
      "4 cm",
      "2 cm",
      "3 cm",
      "√34 cm"
    ],
    "correctIndex": 0,
    "hint": "Hạ OH ⊥ AB thì HA = 3 cm.",
    "explanation": "Bước 1: Kẻ OH ⊥ AB tại H ⇒ H là trung điểm AB ⇒ HA = 6 / 2 = 3 (cm).\nBước 2: Áp dụng định lí Pythagore: OH = √(OA² - HA²) = √(5² - 3²).\nBước 3: Tính được OH = √16 = 4 (cm)."
  },
  {
    "id": "M9_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Từ điểm M nằm ngoài (O; 3 cm) kẻ tiếp tuyến MA dài 4 cm. Độ dài đoạn OM bằng:",
    "options": [
      "7 cm",
      "√7 cm",
      "5 cm",
      "6 cm"
    ],
    "correctIndex": 2,
    "hint": "Tam giác OAM vuông tại A.",
    "explanation": "Bước 1: MA là tiếp tuyến tại A nên OA ⊥ MA.\nBước 2: Áp dụng định lí Pythagore: OM = √(OA² + MA²) = √(3² + 4²).\nBước 3: Tính được OM = √25 = 5 (cm)."
  },
  {
    "id": "M9_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Diện tích hình quạt tròn có bán kính R = 12 cm và số đo cung n = 30° là:",
    "options": [
      "24π cm²",
      "12π cm²",
      "6π cm²",
      "36π cm²"
    ],
    "correctIndex": 1,
    "hint": "Dùng công thức S = (π · R² · n) / 360.",
    "explanation": "Bước 1: Thay R = 12 và n = 30 vào công thức S = (π · R² · n) / 360.\nBước 2: Ta có S = (π · 144 · 30) / 360 = 144π / 12.\nBước 3: Kết quả: S = 12π (cm²)."
  },
  {
    "id": "M9_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Hai lớp 9A và 9B có tổng cộng 82 học sinh. Trong đợt quyên góp sách, mỗi học sinh 9A góp 2 quyển, mỗi học sinh 9B góp 3 quyển nên cả hai lớp góp được 204 quyển. Số học sinh lớp 9A là:",
    "options": [
      "44",
      "42",
      "38",
      "40"
    ],
    "correctIndex": 1,
    "hint": "Lập hệ { x + y = 82 ; 2x + 3y = 204 }.",
    "explanation": "Bước 1: Gọi số học sinh lớp 9A là x, lớp 9B là y. Hệ phương trình: { x + y = 82 ; 2x + 3y = 204 }.\nBước 2: Nhân (1) với 3: 3x + 3y = 246. Trừ cho (2): x = 246 - 204 = 42.\nBước 3: Vậy lớp 9A có 42 học sinh (và 9B có 40 học sinh)."
  },
  {
    "id": "M9_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho hai đường tròn (O; 4 cm) và (O'; 2 cm) tiếp xúc ngoài tại A. Một tiếp tuyến chung ngoài tiếp xúc với (O) tại B và với (O') tại C. Độ dài đoạn thẳng BC bằng:",
    "options": [
      "6 cm",
      "4 cm",
      "2√6 cm",
      "4√2 cm"
    ],
    "correctIndex": 3,
    "hint": "Kẻ O'H ⊥ OB tại H rồi áp dụng Pythagore trong tam giác vuông OHO'.",
    "explanation": "Bước 1: Vì tiếp xúc ngoài nên OO' = R + r = 4 + 2 = 6 (cm).\nBước 2: Kẻ O'H ⊥ OB tại H. Tứ giác O'HBC là hình chữ nhật nên BC = O'H và OH = R - r = 4 - 2 = 2 (cm).\nBước 3: Trong tam giác vuông OHO': BC = O'H = √(OO'² - OH²) = √(6² - 2²) = √32 = 4√2 (cm)."
  },
  {
    "id": "M9_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số y = ax² (a ≠ 0) và đồ thị parabol",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hàm số nào sau đây có dạng y = ax² (a ≠ 0)?",
    "options": [
      "y = 0x²",
      "y = -3x²",
      "y = 5/x",
      "y = 2x + 1"
    ],
    "correctIndex": 1,
    "hint": "Hàm bậc hai dạng y = ax² cần hệ số a ≠ 0 và số mũ của x là 2.",
    "explanation": "Bước 1: Hàm số có dạng y = ax² với a ≠ 0 có đồ thị là một parabol đỉnh O(0; 0).\nBước 2: Trong các hàm số đã cho, y = 2x + 1 là bậc nhất; y = 5/x là phân thức; y = 0x² có a = 0.\nBước 3: Vậy hàm số đúng là y = -3x² (có a = -3 ≠ 0)."
  },
  {
    "id": "M9_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số y = ax² (a ≠ 0) và đồ thị parabol",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồ thị hàm số y = 2x² đi qua điểm nào sau đây?",
    "options": [
      "(2; 8)",
      "(1; 4)",
      "(-2; -8)",
      "(2; 4)"
    ],
    "correctIndex": 0,
    "hint": "Thay hoành độ x vào y = 2x² để kiểm tra tung độ y.",
    "explanation": "Bước 1: Thay x = 2 vào hàm số y = 2x² ta được y = 2 · 2² = 2 · 4 = 8.\nBước 2: Do đó điểm (2; 8) thuộc đồ thị hàm số.\nBước 3: Các điểm còn lại không thỏa mãn (vì a > 0 nên y luôn ≥ 0 và tại x = 1 thì y = 2)."
  },
  {
    "id": "M9_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số y = ax² (a ≠ 0) và đồ thị parabol",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với hàm số y = -x², khẳng định nào sau đây là đúng?",
    "options": [
      "Đồ thị nhận trục hoành làm trục đối xứng",
      "Đồ thị nằm phía dưới trục hoành và nhận O(0; 0) là điểm cao nhất",
      "Đồ thị nằm phía trên trục hoành",
      "Hàm số đạt giá trị nhỏ nhất bằng 0"
    ],
    "correctIndex": 1,
    "hint": "Khi a < 0, bề lõm parabol hướng xuống dưới.",
    "explanation": "Bước 1: Hàm số y = -x² có hệ số a = -1 < 0.\nBước 2: Vì x² ≥ 0 nên y = -x² ≤ 0 với mọi x ∈ R; dấu '=' xảy ra tại x = 0.\nBước 3: Vậy đồ thị nằm phía dưới trục hoành và có điểm cao nhất là gốc tọa độ O(0; 0)."
  },
  {
    "id": "M9_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số y = ax² (a ≠ 0) và đồ thị parabol",
    "category": "application",
    "difficulty": "easy",
    "question": "Biết đồ thị hàm số y = ax² đi qua điểm M(-2; 12). Hệ số a bằng:",
    "options": [
      "3",
      "-3",
      "6",
      "-6"
    ],
    "correctIndex": 0,
    "hint": "Thay x = -2, y = 12 vào phương trình y = ax².",
    "explanation": "Bước 1: Thay tọa độ M(-2; 12) vào y = ax²: 12 = a · (-2)².\nBước 2: Tính (-2)² = 4 ⇒ 4a = 12.\nBước 3: Chia hai vế cho 4 ta được a = 3."
  },
  {
    "id": "M9_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số y = ax² (a ≠ 0) và đồ thị parabol",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hàm số y = (m - 2)x² đồng biến khi x > 0 nếu và chỉ nếu:",
    "options": [
      "m < 2",
      "m ≠ 2",
      "m > 2",
      "m ≥ 2"
    ],
    "correctIndex": 2,
    "hint": "Hàm y = ax² đồng biến khi x > 0 ⇔ a > 0.",
    "explanation": "Bước 1: Hàm số y = ax² (a ≠ 0) đồng biến khi x > 0 khi và chỉ khi a > 0.\nBước 2: Áp dụng với a = m - 2: m - 2 > 0.\nBước 3: Giải ra m > 2."
  },
  {
    "id": "M9_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số y = ax² (a ≠ 0) và đồ thị parabol",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho điểm A(x; 18) nằm trên parabol (P): y = 2x². Tất cả các giá trị của x là:",
    "options": [
      "x = 3 hoặc x = -3",
      "x = -3",
      "x = 9 hoặc x = -9",
      "x = 3"
    ],
    "correctIndex": 0,
    "hint": "Thay y = 18 vào y = 2x² để tìm x.",
    "explanation": "Bước 1: Vì A ∈ (P) nên 2x² = 18.\nBước 2: Chia cả hai vế cho 2: x² = 9.\nBước 3: Suy ra x = 3 hoặc x = -3 (do tính đối xứng qua trục Oy)."
  },
  {
    "id": "M9_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số y = ax² (a ≠ 0) và đồ thị parabol",
    "category": "application",
    "difficulty": "medium",
    "question": "Tọa độ các giao điểm của parabol (P): y = x² và đường thẳng (d): y = x + 2 là:",
    "options": [
      "(0; 0) và (2; 4)",
      "(1; 1) và (-2; 4)",
      "(-1; -1) và (2; 4)",
      "(-1; 1) và (2; 4)"
    ],
    "correctIndex": 3,
    "hint": "Lập phương trình hoành độ giao điểm x² = x + 2.",
    "explanation": "Bước 1: Lập phương trình hoành độ giao điểm: x² = x + 2 ⇔ x² - x - 2 = 0.\nBước 2: Giải được x₁ = -1 (⇒ y₁ = (-1)² = 1) và x₂ = 2 (⇒ y₂ = 2² = 4).\nBước 3: Vậy hai giao điểm là (-1; 1) và (2; 4)."
  },
  {
    "id": "M9_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số y = ax² (a ≠ 0) và đồ thị parabol",
    "category": "application",
    "difficulty": "medium",
    "question": "Số giao điểm của parabol (P): y = x² và đường thẳng (d): y = 2x - 1 là:",
    "options": [
      "2",
      "0",
      "1",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Xét phương trình x² - 2x + 1 = 0.",
    "explanation": "Bước 1: Lập phương trình hoành độ giao điểm: x² = 2x - 1 ⇔ x² - 2x + 1 = 0.\nBước 2: Đưa về hằng đẳng thức: (x - 1)² = 0 ⇔ x = 1 (nghiệm kép).\nBước 3: Do đó (d) tiếp xúc với (P) tại 1 điểm duy nhất (1; 1)."
  },
  {
    "id": "M9_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số y = ax² (a ≠ 0) và đồ thị parabol",
    "category": "application",
    "difficulty": "medium",
    "question": "Trên đoạn [-2; 3], giá trị lớn nhất của hàm số y = 2x² là:",
    "options": [
      "8",
      "0",
      "18",
      "12"
    ],
    "correctIndex": 2,
    "hint": "Giá trị lớn nhất đạt tại đầu mút có giá trị tuyệt đối lớn nhất.",
    "explanation": "Bước 1: Với a = 2 > 0, hàm số y = 2x² giảm trên [-2; 0] và tăng trên [0; 3].\nBước 2: Tính giá trị tại các điểm biên: y(-2) = 2 · 4 = 8; y(0) = 0; y(3) = 2 · 9 = 18.\nBước 3: So sánh ta được giá trị lớn nhất là 18 (tại x = 3)."
  },
  {
    "id": "M9_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm số y = ax² (a ≠ 0) và đồ thị parabol",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm m để đường thẳng (d): y = 2x + m tiếp xúc với parabol (P): y = x²:",
    "options": [
      "m = 0",
      "m = -2",
      "m = -1",
      "m = 1"
    ],
    "correctIndex": 2,
    "hint": "Đường thẳng tiếp xúc parabol khi phương trình hoành độ có nghiệm kép (∆' = 0).",
    "explanation": "Bước 1: Phương trình hoành độ giao điểm: x² = 2x + m ⇔ x² - 2x - m = 0.\nBước 2: Điều kiện tiếp xúc là phương trình có nghiệm kép: ∆' = (-1)² - 1·(-m) = 1 + m = 0.\nBước 3: Giải ra m = -1."
  },
  {
    "id": "M9_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình bậc hai một ẩn và công thức nghiệm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho phương trình bậc hai 3x² - 5x + 2 = 0. Các hệ số a, b, c lần lượt là:",
    "options": [
      "a = 3; b = -5; c = -2",
      "a = 3; b = 5; c = 2",
      "a = 3; b = -5; c = 2",
      "a = -5; b = 3; c = 2"
    ],
    "correctIndex": 2,
    "hint": "So sánh trực tiếp với dạng chuẩn ax² + bx + c = 0 (chú ý dấu của b).",
    "explanation": "Bước 1: Viết phương trình dưới dạng chuẩn ax² + bx + c = 0.\nBước 2: So sánh với 3x² + (-5)x + 2 = 0.\nBước 3: Suy ra a = 3, b = -5, c = 2."
  },
  {
    "id": "M9_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình bậc hai một ẩn và công thức nghiệm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Biệt thức ∆ của phương trình x² - 6x + 5 = 0 bằng:",
    "options": [
      "16",
      "-16",
      "14",
      "56"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng công thức ∆ = b² - 4ac.",
    "explanation": "Bước 1: Xác định hệ số a = 1, b = -6, c = 5.\nBước 2: Thay vào công thức ∆ = b² - 4ac = (-6)² - 4 · 1 · 5.\nBước 3: Tính được ∆ = 36 - 20 = 16."
  },
  {
    "id": "M9_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình bậc hai một ẩn và công thức nghiệm",
    "category": "application",
    "difficulty": "easy",
    "question": "Tập nghiệm của phương trình x² - 6x + 5 = 0 là:",
    "options": [
      "{1; 5}",
      "{-1; -5}",
      "{-1; 5}",
      "{1; -5}"
    ],
    "correctIndex": 0,
    "hint": "Dùng công thức nghiệm với ∆ = 16 (hoặc nhẩm a + b + c = 0).",
    "explanation": "Bước 1: Ta có ∆ = 16 > 0 nên √∆ = 4, phương trình có hai nghiệm phân biệt.\nBước 2: x₁ = (6 + 4) / 2 = 5 và x₂ = (6 - 4) / 2 = 1.\nBước 3: Vậy tập nghiệm là S = {1; 5}."
  },
  {
    "id": "M9_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình bậc hai một ẩn và công thức nghiệm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phương trình bậc hai 2x² - 3x + 5 = 0 có bao nhiêu nghiệm thực?",
    "options": [
      "2 nghiệm phân biệt",
      "Vô số nghiệm",
      "0 (vô nghiệm)",
      "1 nghiệm kép"
    ],
    "correctIndex": 2,
    "hint": "Tính biệt thức ∆ = b² - 4ac rồi so sánh với 0.",
    "explanation": "Bước 1: Với a = 2, b = -3, c = 5, ta tính ∆ = (-3)² - 4 · 2 · 5.\nBước 2: ∆ = 9 - 40 = -31 < 0.\nBước 3: Vì ∆ < 0 nên phương trình vô nghiệm thực."
  },
  {
    "id": "M9_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình bậc hai một ẩn và công thức nghiệm",
    "category": "application",
    "difficulty": "medium",
    "question": "Nghiệm kép của phương trình 4x² - 12x + 9 = 0 là:",
    "options": [
      "x = 3",
      "x = 2/3",
      "x = -3/2",
      "x = 3/2"
    ],
    "correctIndex": 3,
    "hint": "Dùng công thức nghiệm thu gọn với b' = -6 hoặc hằng đẳng thức (2x - 3)² = 0.",
    "explanation": "Bước 1: Nhận thấy vế trái là bình phương của một hiệu: 4x² - 12x + 9 = (2x - 3)².\nBước 2: Phương trình trở thành (2x - 3)² = 0 ⇔ 2x - 3 = 0.\nBước 3: Giải ra nghiệm kép x₁ = x₂ = 3/2."
  },
  {
    "id": "M9_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình bậc hai một ẩn và công thức nghiệm",
    "category": "application",
    "difficulty": "medium",
    "question": "Tập nghiệm của phương trình 2x² - 5x - 3 = 0 là:",
    "options": [
      "{3; 1/2}",
      "{-3; 1/2}",
      "{3; -1/2}",
      "{-3; -1/2}"
    ],
    "correctIndex": 2,
    "hint": "Tính ∆ = (-5)² - 4·2·(-3) = 49.",
    "explanation": "Bước 1: Với a = 2, b = -5, c = -3: ∆ = 25 + 24 = 49 ⇒ √∆ = 7.\nBước 2: x₁ = (5 + 7) / 4 = 3; x₂ = (5 - 7) / 4 = -2/4 = -1/2.\nBước 3: Vậy tập nghiệm là {3; -1/2}."
  },
  {
    "id": "M9_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình bậc hai một ẩn và công thức nghiệm",
    "category": "application",
    "difficulty": "medium",
    "question": "Biệt thức thu gọn ∆' của phương trình x² - 8x + 12 = 0 (với b' = b/2) là:",
    "options": [
      "12",
      "28",
      "4",
      "16"
    ],
    "correctIndex": 2,
    "hint": "∆' = b'² - ac với b' = -4.",
    "explanation": "Bước 1: Xác định a = 1, b' = b/2 = -4, c = 12.\nBước 2: Tính ∆' = b'² - ac = (-4)² - 1 · 12.\nBước 3: Kết quả: ∆' = 16 - 12 = 4."
  },
  {
    "id": "M9_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình bậc hai một ẩn và công thức nghiệm",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm m để phương trình x² - 4x + m = 0 có nghiệm kép:",
    "options": [
      "m = 4",
      "m = -4",
      "m = 16",
      "m = 2"
    ],
    "correctIndex": 0,
    "hint": "Phương trình có nghiệm kép khi và chỉ khi ∆' = 0.",
    "explanation": "Bước 1: Với a = 1, b' = -2, c = m, ta có ∆' = (-2)² - 1 · m = 4 - m.\nBước 2: Phương trình có nghiệm kép ⇔ ∆' = 0 ⇔ 4 - m = 0.\nBước 3: Giải ra m = 4."
  },
  {
    "id": "M9_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình bậc hai một ẩn và công thức nghiệm",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm điều kiện của m để phương trình x² - 2mx + m² - 1 = 0 luôn có hai nghiệm phân biệt:",
    "options": [
      "m > 1",
      "m ≠ 0",
      "m > 0",
      "Với mọi m ∈ R"
    ],
    "correctIndex": 3,
    "hint": "Tính ∆' = (-m)² - (m² - 1).",
    "explanation": "Bước 1: Xác định a = 1, b' = -m, c = m² - 1.\nBước 2: Tính ∆' = (-m)² - (m² - 1) = m² - m² + 1 = 1.\nBước 3: Vì ∆' = 1 > 0 không phụ thuộc vào m nên phương trình luôn có hai nghiệm phân biệt với mọi m ∈ R."
  },
  {
    "id": "M9_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Phương trình bậc hai một ẩn và công thức nghiệm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nghiệm dương của phương trình (x - 1)² = 2x + 1 là:",
    "options": [
      "x = 4",
      "x = 2",
      "x = 5",
      "x = 3"
    ],
    "correctIndex": 0,
    "hint": "Khai triển vế trái rồi đưa về phương trình bậc hai chuẩn.",
    "explanation": "Bước 1: Khai triển: x² - 2x + 1 = 2x + 1.\nBước 2: Chuyển vế và thu gọn: x² - 4x = 0 ⇔ x(x - 4) = 0.\nBước 3: Giải được x = 0 hoặc x = 4. Nghiệm dương là x = 4."
  },
  {
    "id": "M9_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Định lí Vi-ét và ứng dụng nhẩm nghiệm, tìm hai số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho phương trình x² - 7x + 10 = 0 có hai nghiệm x₁, x₂. Tổng S = x₁ + x₂ và tích P = x₁x₂ là:",
    "options": [
      "S = -7; P = 10",
      "S = -7; P = -10",
      "S = 7; P = 10",
      "S = 7; P = -10"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng định lí Vi-ét: S = -b/a, P = c/a.",
    "explanation": "Bước 1: Kiểm tra ∆ = (-7)² - 4·1·10 = 9 > 0 nên phương trình có hai nghiệm phân biệt.\nBước 2: Theo định lí Vi-ét: S = x₁ + x₂ = -(-7)/1 = 7.\nBước 3: P = x₁x₂ = 10/1 = 10."
  },
  {
    "id": "M9_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Định lí Vi-ét và ứng dụng nhẩm nghiệm, tìm hai số",
    "category": "application",
    "difficulty": "easy",
    "question": "Nhẩm nhanh hai nghiệm của phương trình 3x² - 8x + 5 = 0:",
    "options": [
      "x₁ = 1; x₂ = -5/3",
      "x₁ = 1; x₂ = 5/3",
      "x₁ = -1; x₂ = 5/3",
      "x₁ = -1; x₂ = -5/3"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra tổng các hệ số a + b + c = 3 + (-8) + 5.",
    "explanation": "Bước 1: Nhận thấy a + b + c = 3 - 8 + 5 = 0.\nBước 2: Theo hệ quả định lí Vi-ét, phương trình có một nghiệm x₁ = 1.\nBước 3: Nghiệm còn lại là x₂ = c/a = 5/3."
  },
  {
    "id": "M9_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Định lí Vi-ét và ứng dụng nhẩm nghiệm, tìm hai số",
    "category": "application",
    "difficulty": "easy",
    "question": "Nhẩm nhanh hai nghiệm của phương trình 2x² + 7x + 5 = 0:",
    "options": [
      "x₁ = -1; x₂ = -5/2",
      "x₁ = 1; x₂ = -5/2",
      "x₁ = -1; x₂ = 5/2",
      "x₁ = 1; x₂ = 5/2"
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra a - b + c = 2 - 7 + 5.",
    "explanation": "Bước 1: Nhận thấy a - b + c = 2 - 7 + 5 = 0.\nBước 2: Theo hệ quả định lí Vi-ét, phương trình có một nghiệm x₁ = -1.\nBước 3: Nghiệm còn lại là x₂ = -c/a = -5/2."
  },
  {
    "id": "M9_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Định lí Vi-ét và ứng dụng nhẩm nghiệm, tìm hai số",
    "category": "application",
    "difficulty": "easy",
    "question": "Hai số u và v có tổng u + v = 9 và tích uv = 20 là nghiệm của phương trình nào?",
    "options": [
      "x² - 9x + 20 = 0",
      "x² + 9x + 20 = 0",
      "x² - 20x + 9 = 0",
      "x² - 9x - 20 = 0"
    ],
    "correctIndex": 0,
    "hint": "Dạng x² - Sx + P = 0 với S = 9, P = 20.",
    "explanation": "Bước 1: Hai số có tổng S và tích P (với S² ≥ 4P) là nghiệm của phương trình x² - Sx + P = 0.\nBước 2: Kiểm tra S² - 4P = 81 - 80 = 1 ≥ 0 (tồn tại).\nBước 3: Thay S = 9, P = 20 ta được x² - 9x + 20 = 0."
  },
  {
    "id": "M9_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Định lí Vi-ét và ứng dụng nhẩm nghiệm, tìm hai số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho phương trình x² - 5x + 3 = 0 có hai nghiệm x₁, x₂. Giá trị của biểu thức A = x₁² + x₂² là:",
    "options": [
      "25",
      "19",
      "22",
      "31"
    ],
    "correctIndex": 1,
    "hint": "Biến đổi x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂.",
    "explanation": "Bước 1: ∆ = 25 - 12 = 13 > 0 nên có hai nghiệm phân biệt. Theo Vi-ét: x₁ + x₂ = 5; x₁x₂ = 3.\nBước 2: Biến đổi đối xứng: x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂.\nBước 3: Thay số: A = 5² - 2 · 3 = 25 - 6 = 19."
  },
  {
    "id": "M9_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Định lí Vi-ét và ứng dụng nhẩm nghiệm, tìm hai số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho phương trình 2x² - 6x + 3 = 0 có hai nghiệm x₁, x₂. Giá trị của B = 1/x₁ + 1/x₂ bằng:",
    "options": [
      "3",
      "2",
      "3/2",
      "1/2"
    ],
    "correctIndex": 1,
    "hint": "Quy đồng 1/x₁ + 1/x₂ = (x₁ + x₂) / (x₁x₂).",
    "explanation": "Bước 1: Theo định lí Vi-ét (∆ = 36 - 24 = 12 > 0): x₁ + x₂ = 6/2 = 3; x₁x₂ = 3/2.\nBước 2: Quy đồng: B = (x₁ + x₂) / (x₁x₂).\nBước 3: Thay số: B = 3 : (3/2) = 2."
  },
  {
    "id": "M9_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Định lí Vi-ét và ứng dụng nhẩm nghiệm, tìm hai số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho phương trình x² - 4x + 1 = 0 có hai nghiệm x₁, x₂. Giá trị của C = x₁³ + x₂³ là:",
    "options": [
      "60",
      "48",
      "52",
      "64"
    ],
    "correctIndex": 2,
    "hint": "Dùng hằng đẳng thức x₁³ + x₂³ = (x₁ + x₂)³ - 3x₁x₂(x₁ + x₂).",
    "explanation": "Bước 1: Theo định lí Vi-ét: x₁ + x₂ = 4; x₁x₂ = 1 (vì ∆ = 16 - 4 = 12 > 0).\nBước 2: Áp dụng hằng đẳng thức: C = (x₁ + x₂)³ - 3x₁x₂(x₁ + x₂).\nBước 3: Thay số: C = 4³ - 3 · 1 · 4 = 64 - 12 = 52."
  },
  {
    "id": "M9_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Định lí Vi-ét và ứng dụng nhẩm nghiệm, tìm hai số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm hai số biết tổng bằng 11 và tích bằng 24:",
    "options": [
      "4 và 6",
      "2 và 9",
      "3 và 8",
      "4 và 7"
    ],
    "correctIndex": 2,
    "hint": "Giải phương trình x² - 11x + 24 = 0.",
    "explanation": "Bước 1: Hai số là nghiệm của phương trình x² - 11x + 24 = 0.\nBước 2: Tính ∆ = 121 - 96 = 25 ⇒ √∆ = 5.\nBước 3: x₁ = (11 + 5)/2 = 8; x₂ = (11 - 5)/2 = 3. Hai số là 3 và 8."
  },
  {
    "id": "M9_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Định lí Vi-ét và ứng dụng nhẩm nghiệm, tìm hai số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho phương trình x² + 3x - 10 = 0 có hai nghiệm x₁, x₂. Giá trị của |x₁ - x₂| là:",
    "options": [
      "3",
      "7",
      "√29",
      "5"
    ],
    "correctIndex": 1,
    "hint": "Tính (x₁ - x₂)² = (x₁ + x₂)² - 4x₁x₂ rồi lấy căn.",
    "explanation": "Bước 1: Theo định lí Vi-ét: x₁ + x₂ = -3; x₁x₂ = -10.\nBước 2: Tính (x₁ - x₂)² = (x₁ + x₂)² - 4x₁x₂ = (-3)² - 4(-10) = 9 + 40 = 49.\nBước 3: Lấy căn dương ta được |x₁ - x₂| = √49 = 7."
  },
  {
    "id": "M9_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Định lí Vi-ét và ứng dụng nhẩm nghiệm, tìm hai số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cặp số nào sau đây KHÔNG tồn tại hai số thực thỏa mãn tổng S và tích P?",
    "options": [
      "S = 4; P = 5",
      "S = 4; P = -5",
      "S = 4; P = 3",
      "S = 4; P = 4"
    ],
    "correctIndex": 0,
    "hint": "Điều kiện tồn tại hai số thực có tổng S và tích P là S² - 4P ≥ 0.",
    "explanation": "Bước 1: Điều kiện tồn tại là S² - 4P ≥ 0.\nBước 2: Với S = 4, P = 5: S² - 4P = 16 - 20 = -4 < 0 (không tồn tại).\nBước 3: Ba cặp còn lại đều có S² - 4P ≥ 0. Vậy chọn S = 4; P = 5."
  },
  {
    "id": "M9_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng nâng cao hệ thức Vi-ét và bài toán tham số m",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Phương trình x² - 3x + (m - 1) = 0 có hai nghiệm trái dấu khi và chỉ khi:",
    "options": [
      "m > 1",
      "m < 1",
      "m < 0",
      "m ≤ 1"
    ],
    "correctIndex": 1,
    "hint": "Phương trình bậc hai có hai nghiệm trái dấu ⇔ a · c < 0.",
    "explanation": "Bước 1: Phương trình ax² + bx + c = 0 có hai nghiệm trái dấu khi và chỉ khi P = c/a < 0 (tức a · c < 0, tự động đảm bảo ∆ > 0).\nBước 2: Với a = 1, c = m - 1: 1 · (m - 1) < 0.\nBước 3: Giải ra m < 1."
  },
  {
    "id": "M9_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng nâng cao hệ thức Vi-ét và bài toán tham số m",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Cho phương trình x² - 2(m + 1)x + m² = 0. Tìm m để phương trình có hai nghiệm phân biệt:",
    "options": [
      "m > -1/2",
      "m > 1/2",
      "m < -1/2",
      "m ≥ -1/2"
    ],
    "correctIndex": 0,
    "hint": "Tính ∆' = (m + 1)² - m² rồi giải ∆' > 0.",
    "explanation": "Bước 1: Xác định a = 1, b' = -(m + 1), c = m².\nBước 2: Tính ∆' = (m + 1)² - m² = m² + 2m + 1 - m² = 2m + 1.\nBước 3: Phương trình có hai nghiệm phân biệt ⇔ 2m + 1 > 0 ⇔ m > -1/2."
  },
  {
    "id": "M9_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng nâng cao hệ thức Vi-ét và bài toán tham số m",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho phương trình x² - 5x + m = 0 có hai nghiệm x₁, x₂ thỏa mãn x₁² + x₂² = 17. Giá trị của m là:",
    "options": [
      "m = -4",
      "m = 6",
      "m = 8",
      "m = 4"
    ],
    "correctIndex": 3,
    "hint": "Thay x₁ + x₂ = 5 và x₁x₂ = m vào (x₁ + x₂)² - 2x₁x₂ = 17, nhớ kiểm tra ∆ ≥ 0.",
    "explanation": "Bước 1: Điều kiện có nghiệm: ∆ = 25 - 4m ≥ 0 ⇔ m ≤ 25/4.\nBước 2: Theo Vi-ét: x₁ + x₂ = 5, x₁x₂ = m. Ta có 5² - 2m = 17 ⇔ 25 - 2m = 17 ⇔ 2m = 8.\nBước 3: Suy ra m = 4 (thỏa mãn m ≤ 25/4)."
  },
  {
    "id": "M9_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng nâng cao hệ thức Vi-ét và bài toán tham số m",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm m để phương trình x² - (m + 2)x + 2m = 0 có hai nghiệm x₁, x₂ thỏa mãn x₁ = 2x₂ (có thể trùng):",
    "options": [
      "m = 2",
      "m = 1",
      "m = 1 hoặc m = 4",
      "m = 4"
    ],
    "correctIndex": 2,
    "hint": "Chú ý phương trình luôn có một nghiệm là 2 và một nghiệm là m!",
    "explanation": "Bước 1: Thử x = 2: 4 - 2(m + 2) + 2m = 0 nên hai nghiệm của phương trình là x = 2 và x = m.\nBước 2: Để một nghiệm gấp đôi nghiệm kia: hoặc m = 2 · 2 = 4, hoặc 2 = 2m ⇒ m = 1.\nBước 3: Vậy m = 1 hoặc m = 4."
  },
  {
    "id": "M9_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng nâng cao hệ thức Vi-ét và bài toán tham số m",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm m để phương trình x² - 2mx + 4 = 0 có hai nghiệm dương phân biệt:",
    "options": [
      "m < -2",
      "m ≥ 2",
      "m > 0",
      "m > 2"
    ],
    "correctIndex": 3,
    "hint": "Điều kiện hai nghiệm dương phân biệt: ∆' > 0, S > 0 và P > 0.",
    "explanation": "Bước 1: Tính ∆' = m² - 4 > 0 ⇔ m > 2 hoặc m < -2.\nBước 2: Tích P = 4 > 0 (luôn đúng). Tổng S = 2m > 0 ⇔ m > 0.\nBước 3: Kết hợp hai điều kiện ta được m > 2."
  },
  {
    "id": "M9_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng nâng cao hệ thức Vi-ét và bài toán tham số m",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho phương trình x² - 2x + m - 3 = 0 có hai nghiệm x₁, x₂ thỏa mãn x₁ + 2x₂ = 5. Giá trị của m là:",
    "options": [
      "m = 4",
      "m = 0",
      "m = -3",
      "m = 2"
    ],
    "correctIndex": 1,
    "hint": "Kết hợp x₁ + x₂ = 2 và x₁ + 2x₂ = 5 để tìm ra x₁, x₂ rồi suy ra m từ P = x₁x₂.",
    "explanation": "Bước 1: Theo Vi-ét: x₁ + x₂ = 2 và x₁x₂ = m - 3.\nBước 2: Giải hệ { x₁ + x₂ = 2 ; x₁ + 2x₂ = 5 } ⇒ x₂ = 3 và x₁ = -1.\nBước 3: Suy ra m - 3 = x₁x₂ = (-1) · 3 = -3 ⇒ m = 0 (kiểm tra ∆' = 1 - (0 - 3) = 4 > 0, thỏa mãn)."
  },
  {
    "id": "M9_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng nâng cao hệ thức Vi-ét và bài toán tham số m",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho phương trình x² - 2mx + m² - 1 = 0. Tìm tất cả giá trị của m để phương trình có hai nghiệm thỏa mãn x₁x₂ - x₁ - x₂ = 2:",
    "options": [
      "m = 3 hoặc m = -1",
      "m = 3",
      "m = -1",
      "m = 1 hoặc m = -3"
    ],
    "correctIndex": 0,
    "hint": "Thay S = 2m và P = m² - 1 vào biểu thức, lưu ý ∆' = 1 > 0 với mọi m.",
    "explanation": "Bước 1: Ta có ∆' = (-m)² - (m² - 1) = 1 > 0 nên phương trình luôn có hai nghiệm phân biệt với mọi m.\nBước 2: Theo Vi-ét: x₁ + x₂ = 2m và x₁x₂ = m² - 1. Thay vào điều kiện: (m² - 1) - 2m = 2 ⇔ m² - 2m - 3 = 0.\nBước 3: Giải phương trình (m - 3)(m + 1) = 0 ta được m = 3 hoặc m = -1."
  },
  {
    "id": "M9_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng nâng cao hệ thức Vi-ét và bài toán tham số m",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho phương trình x² - mx + m - 1 = 0. Biểu thức P = x₁² + x₂² đạt giá trị nhỏ nhất khi m bằng:",
    "options": [
      "m = 1",
      "m = -1",
      "m = 2",
      "m = 0"
    ],
    "correctIndex": 0,
    "hint": "Đưa P = m² - 2(m - 1) = (m - 1)² + 1.",
    "explanation": "Bước 1: Theo Vi-ét: x₁ + x₂ = m, x₁x₂ = m - 1 (luôn có nghiệm vì ∆ = (m - 2)² ≥ 0).\nBước 2: Biến đổi P = (x₁ + x₂)² - 2x₁x₂ = m² - 2m + 2 = (m - 1)² + 1.\nBước 3: Vì (m - 1)² ≥ 0 nên P ≥ 1; dấu '=' xảy ra khi m = 1."
  },
  {
    "id": "M9_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng nâng cao hệ thức Vi-ét và bài toán tham số m",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm m để phương trình x² - 4x + m = 0 có hai nghiệm phân biệt x₁, x₂ sao cho 1/x₁ + 1/x₂ = 2:",
    "options": [
      "m = -2",
      "m = 4",
      "m = 1",
      "m = 2"
    ],
    "correctIndex": 3,
    "hint": "Điều kiện x₁, x₂ ≠ 0 (m ≠ 0), ∆' > 0 và S / P = 2.",
    "explanation": "Bước 1: Điều kiện có hai nghiệm phân biệt khác 0: ∆' = 4 - m > 0 ⇔ m < 4 và m ≠ 0.\nBước 2: Theo Vi-ét: S = 4, P = m. Ta có 1/x₁ + 1/x₂ = S/P = 4/m = 2.\nBước 3: Giải ra m = 2 (thỏa mãn m < 4 và m ≠ 0)."
  },
  {
    "id": "M9_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Ứng dụng nâng cao hệ thức Vi-ét và bài toán tham số m",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho phương trình x² - (m + 1)x + m = 0 có hai nghiệm x₁, x₂. Giá trị của x₁ + x₂ - x₁x₂ luôn bằng:",
    "options": [
      "0",
      "m",
      "1",
      "-1"
    ],
    "correctIndex": 2,
    "hint": "Thay S = m + 1 và P = m vào biểu thức cần tính.",
    "explanation": "Bước 1: Kiểm tra ∆ = (m + 1)² - 4m = (m - 1)² ≥ 0 nên phương trình luôn có nghiệm với mọi m.\nBước 2: Theo định lí Vi-ét: x₁ + x₂ = m + 1 và x₁x₂ = m.\nBước 3: Do đó x₁ + x₂ - x₁x₂ = (m + 1) - m = 1 (không phụ thuộc vào m)."
  },
  {
    "id": "M9_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Giải bài toán bằng cách lập phương trình bậc hai",
    "category": "application",
    "difficulty": "easy",
    "question": "Tìm hai số tự nhiên liên tiếp biết tích của chúng bằng 72:",
    "options": [
      "7 và 8",
      "8 và 9",
      "6 và 12",
      "9 và 10"
    ],
    "correctIndex": 1,
    "hint": "Gọi số bé là x (x ∈ N), ta có x(x + 1) = 72.",
    "explanation": "Bước 1: Gọi số bé là x (x ∈ N), số lớn là x + 1. Ta có phương trình x(x + 1) = 72 ⇔ x² + x - 72 = 0.\nBước 2: Giải phương trình được x = 8 (nhận) hoặc x = -9 (loại).\nBước 3: Vậy hai số tự nhiên liên tiếp là 8 và 9."
  },
  {
    "id": "M9_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Giải bài toán bằng cách lập phương trình bậc hai",
    "category": "application",
    "difficulty": "easy",
    "question": "Một mảnh đất hình chữ nhật có chiều dài hơn chiều rộng 4 m và diện tích bằng 60 m². Chiều rộng mảnh đất là:",
    "options": [
      "5 m",
      "6 m",
      "10 m",
      "8 m"
    ],
    "correctIndex": 1,
    "hint": "Gọi chiều rộng là x (x > 0), lập phương trình x(x + 4) = 60.",
    "explanation": "Bước 1: Gọi chiều rộng là x (m, x > 0), chiều dài là x + 4 (m).\nBước 2: Ta có phương trình x(x + 4) = 60 ⇔ x² + 4x - 60 = 0.\nBước 3: Giải được x = 6 (nhận) hoặc x = -10 (loại). Vậy chiều rộng là 6 m."
  },
  {
    "id": "M9_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Giải bài toán bằng cách lập phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Một tam giác vuông có cạnh huyền dài 10 cm, hai cạnh góc vuông hơn kém nhau 2 cm. Chu vi tam giác vuông là:",
    "options": [
      "20 cm",
      "26 cm",
      "24 cm",
      "22 cm"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng định lí Pythagore x² + (x + 2)² = 10².",
    "explanation": "Bước 1: Gọi cạnh góc vuông nhỏ là x (cm, x > 0), cạnh kia là x + 2.\nBước 2: Theo định lí Pythagore: x² + (x + 2)² = 100 ⇔ 2x² + 4x - 96 = 0 ⇔ x² + 2x - 48 = 0.\nBước 3: Giải được x = 6 (nhận), cạnh kia là 8. Chu vi tam giác: 6 + 8 + 10 = 24 (cm)."
  },
  {
    "id": "M9_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Giải bài toán bằng cách lập phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Một phòng họp có 120 ghế được xếp thành các dãy đều nhau. Nếu bớt đi 2 dãy thì mỗi dãy còn lại phải xếp thêm 3 ghế để đủ chỗ ngồi. Số dãy ghế ban đầu là:",
    "options": [
      "8 dãy",
      "15 dãy",
      "12 dãy",
      "10 dãy"
    ],
    "correctIndex": 3,
    "hint": "Gọi số dãy ghế ban đầu là x (x ∈ N*, x > 2), lập phương trình 120/(x - 2) - 120/x = 3.",
    "explanation": "Bước 1: Gọi số dãy ban đầu là x (x > 2). Số ghế mỗi dãy ban đầu là 120/x, lúc sau là 120/(x - 2).\nBước 2: Theo đề: 120/(x - 2) - 120/x = 3 ⇔ 40x - 40(x - 2) = x(x - 2) ⇔ x² - 2x - 80 = 0.\nBước 3: Giải ra x = 10 (nhận) hoặc x = -8 (loại). Vậy ban đầu có 10 dãy ghế."
  },
  {
    "id": "M9_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Giải bài toán bằng cách lập phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Một ô tô đi từ A đến B dài 120 km. Nếu tăng vận tốc thêm 10 km/h thì ô tô đến B sớm hơn 1 giờ so với dự định. Vận tốc dự định của ô tô là:",
    "options": [
      "50 km/h",
      "40 km/h",
      "30 km/h",
      "25 km/h"
    ],
    "correctIndex": 2,
    "hint": "Lập phương trình 120/v - 120/(v + 10) = 1.",
    "explanation": "Bước 1: Gọi vận tốc dự định là v (km/h, v > 0). Ta có phương trình 120/v - 120/(v + 10) = 1.\nBước 2: Quy đồng khử mẫu: 120(v + 10) - 120v = v(v + 10) ⇔ v² + 10v - 1200 = 0.\nBước 3: Giải được v = 30 (nhận) hoặc v = -40 (loại). Vậy vận tốc dự định là 30 km/h."
  },
  {
    "id": "M9_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Giải bài toán bằng cách lập phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Một đội xe dự định chở 120 tấn hàng. Khi làm việc có 2 xe hỏng nên mỗi xe còn lại phải chở thêm 2 tấn hàng. Số xe ban đầu của đội là:",
    "options": [
      "10 xe",
      "15 xe",
      "12 xe",
      "14 xe"
    ],
    "correctIndex": 2,
    "hint": "Lập phương trình 120/(x - 2) - 120/x = 2.",
    "explanation": "Bước 1: Gọi số xe ban đầu là x (x > 2). Phương trình: 120/(x - 2) - 120/x = 2.\nBước 2: Rút gọn chia 2: 60(x - (x - 2)) = x(x - 2) ⇔ x² - 2x - 120 = 0.\nBước 3: Giải được x = 12 (nhận) hoặc x = -10 (loại). Vậy ban đầu có 12 xe."
  },
  {
    "id": "M9_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Giải bài toán bằng cách lập phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Người ta làm một lối đi rộng x (m) bao quanh bên ngoài một bồn hoa hình chữ nhật có kích thước 4 m × 6 m sao cho tổng diện tích bồn hoa và lối đi là 48 m². Độ rộng x của lối đi là:",
    "options": [
      "1,5 m",
      "0,5 m",
      "2 m",
      "1 m"
    ],
    "correctIndex": 3,
    "hint": "Kích thước mới cả lối đi là (4 + 2x) và (6 + 2x).",
    "explanation": "Bước 1: Khi thêm lối đi rộng x (m) đều 4 phía, chiều rộng mới là 4 + 2x và chiều dài mới là 6 + 2x.\nBước 2: Phương trình: (4 + 2x)(6 + 2x) = 48 ⇔ 4x² + 20x + 24 = 48 ⇔ x² + 5x - 6 = 0.\nBước 3: Giải được x = 1 (nhận) hoặc x = -6 (loại). Vậy lối đi rộng 1 m."
  },
  {
    "id": "M9_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Giải bài toán bằng cách lập phương trình bậc hai",
    "category": "application",
    "difficulty": "medium",
    "question": "Một xưởng theo kế hoạch phải sản xuất 200 sản phẩm. Nhờ tăng năng suất thêm 5 sản phẩm mỗi ngày nên xưởng hoàn thành sớm 2 ngày. Số sản phẩm dự định làm mỗi ngày là:",
    "options": [
      "30",
      "15",
      "25",
      "20"
    ],
    "correctIndex": 3,
    "hint": "Lập phương trình 200/x - 200/(x + 5) = 2.",
    "explanation": "Bước 1: Gọi năng suất dự định là x sản phẩm/ngày (x > 0). Phương trình: 200/x - 200/(x + 5) = 2.\nBước 2: Rút gọn chia 2: 100(x + 5 - x) = x(x + 5) ⇔ x² + 5x - 500 = 0.\nBước 3: Giải được x = 20 (nhận) hoặc x = -25 (loại). Vậy dự định mỗi ngày làm 20 sản phẩm."
  },
  {
    "id": "M9_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Giải bài toán bằng cách lập phương trình bậc hai",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một đa giác lồi có tất cả 20 đường chéo. Số cạnh của đa giác đó là:",
    "options": [
      "7",
      "8",
      "10",
      "9"
    ],
    "correctIndex": 1,
    "hint": "Công thức số đường chéo của n-giác lồi là n(n - 3) / 2.",
    "explanation": "Bước 1: Số đường chéo của đa giác lồi n cạnh (n ≥ 3) là n(n - 3) / 2.\nBước 2: Theo đề: n(n - 3) / 2 = 20 ⇔ n² - 3n - 40 = 0.\nBước 3: Giải được n = 8 (nhận) hoặc n = -5 (loại). Vậy đa giác có 8 cạnh."
  },
  {
    "id": "M9_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Giải bài toán bằng cách lập phương trình bậc hai",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quả bóng được ném thẳng đứng lên cao với độ cao h(t) = -5t² + 20t (mét) sau t giây. Quả bóng chạm đất trở lại sau bao nhiêu giây?",
    "options": [
      "3 giây",
      "2 giây",
      "4 giây",
      "5 giây"
    ],
    "correctIndex": 2,
    "hint": "Khi quả bóng chạm đất thì độ cao h(t) = 0 (chọn t > 0).",
    "explanation": "Bước 1: Khi quả bóng chạm đất, h(t) = 0 ⇔ -5t² + 20t = 0.\nBước 2: Phân tích thành nhân tử: -5t(t - 4) = 0.\nBước 3: Giải ra t = 0 (lúc ném) hoặc t = 4 (lúc chạm đất). Vậy sau 4 giây."
  },
  {
    "id": "M9_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Góc ở tâm, góc nội tiếp và đường tròn ngoại tiếp, nội tiếp tam giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong một đường tròn, số đo của góc nội tiếp bằng bao nhiêu lần số đo của cung bị chắn?",
    "options": [
      "1",
      "2",
      "1/2",
      "1/4"
    ],
    "correctIndex": 2,
    "hint": "Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung.",
    "explanation": "Bước 1: Góc ở tâm có số đo bằng số đo cung bị chắn.\nBước 2: Góc nội tiếp có số đo bằng nửa số đo cung bị chắn.\nBước 3: Do đó tỉ lệ là 1/2."
  },
  {
    "id": "M9_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Góc ở tâm, góc nội tiếp và đường tròn ngoại tiếp, nội tiếp tam giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Góc nội tiếp chắn nửa đường tròn là góc:",
    "options": [
      "Nhọn",
      "Bẹt (180°)",
      "Vuông (90°)",
      "Tù"
    ],
    "correctIndex": 2,
    "hint": "Nửa đường tròn có số đo 180°.",
    "explanation": "Bước 1: Nửa đường tròn có số đo cung bằng 180°.\nBước 2: Góc nội tiếp chắn nửa đường tròn bằng 1/2 · 180° = 90°.\nBước 3: Vậy đó là góc vuông."
  },
  {
    "id": "M9_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Góc ở tâm, góc nội tiếp và đường tròn ngoại tiếp, nội tiếp tam giác",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho đường tròn (O), hai điểm A, B nằm trên (O) sao cho góc ở tâm AOB = 110°. Góc nội tiếp ACB chắn cung nhỏ AB có số đo là:",
    "options": [
      "220°",
      "110°",
      "70°",
      "55°"
    ],
    "correctIndex": 3,
    "hint": "Góc nội tiếp bằng nửa góc ở tâm cùng chắn cung nhỏ AB.",
    "explanation": "Bước 1: Góc ở tâm ∠AOB = 110° nên số đo cung nhỏ AB bằng 110°.\nBước 2: Góc nội tiếp ∠ACB chắn cung nhỏ AB nên ∠ACB = (1/2) · sđ cung AB.\nBước 3: Suy ra ∠ACB = 110° / 2 = 55°."
  },
  {
    "id": "M9_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Góc ở tâm, góc nội tiếp và đường tròn ngoại tiếp, nội tiếp tam giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tâm đường tròn ngoại tiếp một tam giác là giao điểm của ba đường nào?",
    "options": [
      "Ba đường trung trực",
      "Ba đường trung tuyến",
      "Ba đường phân giác",
      "Ba đường cao"
    ],
    "correctIndex": 0,
    "hint": "Điểm cách đều ba đỉnh tam giác nằm trên đường trung trực mỗi cạnh.",
    "explanation": "Bước 1: Tâm đường tròn ngoại tiếp cách đều ba đỉnh A, B, C của tam giác.\nBước 2: Tập hợp các điểm cách đều hai đầu mút đoạn thẳng là đường trung trực của đoạn thẳng đó.\nBước 3: Vậy tâm là giao điểm ba đường trung trực."
  },
  {
    "id": "M9_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Góc ở tâm, góc nội tiếp và đường tròn ngoại tiếp, nội tiếp tam giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tâm đường tròn nội tiếp một tam giác là giao điểm của ba đường nào?",
    "options": [
      "Ba đường trung trực",
      "Ba đường cao",
      "Ba đường trung tuyến",
      "Ba đường phân giác trong"
    ],
    "correctIndex": 3,
    "hint": "Điểm cách đều ba cạnh tam giác nằm trên tia phân giác mỗi góc.",
    "explanation": "Bước 1: Đường tròn nội tiếp tiếp xúc với cả ba cạnh tam giác nên tâm cách đều ba cạnh.\nBước 2: Tập hợp các điểm trong góc cách đều hai cạnh là tia phân giác góc đó.\nBước 3: Vậy tâm đường tròn nội tiếp là giao điểm ba đường phân giác trong."
  },
  {
    "id": "M9_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Góc ở tâm, góc nội tiếp và đường tròn ngoại tiếp, nội tiếp tam giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác đều ABC cạnh 6 cm. Bán kính đường tròn ngoại tiếp tam giác ABC là:",
    "options": [
      "3√3 cm",
      "2√3 cm",
      "√3 cm",
      "3 cm"
    ],
    "correctIndex": 1,
    "hint": "Với tam giác đều cạnh a, bán kính ngoại tiếp R = a√3 / 3.",
    "explanation": "Bước 1: Đường cao tam giác đều cạnh 6 cm là h = 6 · (√3/2) = 3√3 (cm).\nBước 2: Trong tam giác đều, tâm ngoại tiếp trùng trọng tâm nên R = (2/3)h.\nBước 3: Tính được R = (2/3) · 3√3 = 2√3 (cm)."
  },
  {
    "id": "M9_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Góc ở tâm, góc nội tiếp và đường tròn ngoại tiếp, nội tiếp tam giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác đều ABC cạnh 6 cm. Bán kính đường tròn nội tiếp tam giác ABC là:",
    "options": [
      "3√3 cm",
      "2√3 cm",
      "1,5 cm",
      "√3 cm"
    ],
    "correctIndex": 3,
    "hint": "Trong tam giác đều, r = (1/3)h = R / 2.",
    "explanation": "Bước 1: Đường cao của tam giác đều cạnh 6 cm là h = 3√3 (cm).\nBước 2: Tâm đường tròn nội tiếp trùng trọng tâm nên r = (1/3)h.\nBước 3: Thay số: r = (1/3) · 3√3 = √3 (cm)."
  },
  {
    "id": "M9_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Góc ở tâm, góc nội tiếp và đường tròn ngoại tiếp, nội tiếp tam giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho đường tròn (O) đường kính AB, lấy điểm C trên đường tròn sao cho số đo cung AC bằng 60°. Số đo góc ABC là:",
    "options": [
      "60°",
      "30°",
      "120°",
      "45°"
    ],
    "correctIndex": 1,
    "hint": "Góc nội tiếp ABC chắn cung AC.",
    "explanation": "Bước 1: Góc ∠ABC là góc nội tiếp chắn cung nhỏ AC.\nBước 2: Theo định lí góc nội tiếp: ∠ABC = (1/2) · sđ cung AC.\nBước 3: Thay số: ∠ABC = 60° / 2 = 30°."
  },
  {
    "id": "M9_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Góc ở tâm, góc nội tiếp và đường tròn ngoại tiếp, nội tiếp tam giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tam giác ABC nội tiếp đường tròn (O), biết góc BAC = 50°. Số đo góc OBC bằng:",
    "options": [
      "40°",
      "25°",
      "100°",
      "50°"
    ],
    "correctIndex": 0,
    "hint": "Tính góc ở tâm BOC = 2 · BAC = 100°, rồi xét tam giác cân OBC.",
    "explanation": "Bước 1: Góc ở tâm ∠BOC chắn cùng cung BC với góc nội tiếp ∠BAC nên ∠BOC = 2 · 50° = 100°.\nBước 2: Tam giác OBC cân tại O (vì OB = OC = R) nên ∠OBC = ∠OCB.\nBước 3: Suy ra ∠OBC = (180° - 100°) / 2 = 40°."
  },
  {
    "id": "M9_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Góc ở tâm, góc nội tiếp và đường tròn ngoại tiếp, nội tiếp tam giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho tam giác ABC vuông tại A có AB = 6 cm, AC = 8 cm. Bán kính đường tròn nội tiếp r của tam giác ABC là:",
    "options": [
      "2 cm",
      "3 cm",
      "1,5 cm",
      "2,5 cm"
    ],
    "correctIndex": 0,
    "hint": "Dùng công thức r = (AB + AC - BC) / 2 hoặc S = p · r.",
    "explanation": "Bước 1: Theo định lí Pythagore: BC = √(6² + 8²) = 10 (cm).\nBước 2: Diện tích S = (1/2) · 6 · 8 = 24 (cm²); nửa chu vi p = (6 + 8 + 10) / 2 = 12 (cm).\nBước 3: Từ S = p · r suy ra r = 24 / 12 = 2 (cm)."
  },
  {
    "id": "M9_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tứ giác nội tiếp và dấu hiệu nhận biết",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong một tứ giác nội tiếp đường tròn, tổng số đo hai góc đối diện luôn bằng:",
    "options": [
      "180°",
      "270°",
      "90°",
      "360°"
    ],
    "correctIndex": 0,
    "hint": "Hai góc đối chắn hai cung có tổng số đo bằng cả đường tròn 360°.",
    "explanation": "Bước 1: Hai góc đối của tứ giác nội tiếp là hai góc nội tiếp chắn hai cung bù nhau tạo thành cả đường tròn.\nBước 2: Tổng số đo hai cung là 360°.\nBước 3: Do đó tổng số đo hai góc đối diện là 360° / 2 = 180°."
  },
  {
    "id": "M9_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tứ giác nội tiếp và dấu hiệu nhận biết",
    "category": "application",
    "difficulty": "easy",
    "question": "Cho tứ giác ABCD nội tiếp đường tròn (O), biết góc A = 75°. Số đo góc C là:",
    "options": [
      "105°",
      "115°",
      "95°",
      "75°"
    ],
    "correctIndex": 0,
    "hint": "Hai góc A và C đối diện nhau nên ∠A + ∠C = 180°.",
    "explanation": "Bước 1: Vì tứ giác ABCD nội tiếp nên tổng hai góc đối bằng 180°: ∠A + ∠C = 180°.\nBước 2: Thay ∠A = 75°: 75° + ∠C = 180°.\nBước 3: Suy ra ∠C = 180° - 75° = 105°."
  },
  {
    "id": "M9_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tứ giác nội tiếp và dấu hiệu nhận biết",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các tứ giác sau, tứ giác nào KHÔNG luôn nội tiếp được đường tròn?",
    "options": [
      "Hình chữ nhật",
      "Hình thang cân",
      "Hình vuông",
      "Hình bình hành"
    ],
    "correctIndex": 3,
    "hint": "Kiểm tra tổng hai góc đối diện có luôn bằng 180° hay không.",
    "explanation": "Bước 1: Hình chữ nhật, hình vuông và hình thang cân đều có tổng hai góc đối bằng 180° nên luôn nội tiếp.\nBước 2: Hình bình hành có hai góc đối bằng nhau; tổng hai góc đối chỉ bằng 180° khi nó là hình chữ nhật.\nBước 3: Vậy tứ giác không luôn nội tiếp là hình bình hành."
  },
  {
    "id": "M9_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tứ giác nội tiếp và dấu hiệu nhận biết",
    "category": "theory",
    "difficulty": "medium",
    "question": "Điều kiện nào sau đây chứng tỏ tứ giác ABCD nội tiếp được một đường tròn?",
    "options": [
      "∠A = ∠C",
      "∠B + ∠D = 180°",
      "∠A + ∠B = 180°",
      "AB = CD"
    ],
    "correctIndex": 1,
    "hint": "Dấu hiệu nhận biết tứ giác nội tiếp dựa vào tổng hai góc đối.",
    "explanation": "Bước 1: Một tứ giác có tổng số đo hai góc đối diện bằng 180° thì nội tiếp được đường tròn.\nBước 2: Hai góc B và D là cặp góc đối diện. Các điều kiện còn lại chỉ đúng cho hình thang hoặc hình bình hành.\nBước 3: Vậy chọn ∠B + ∠D = 180°."
  },
  {
    "id": "M9_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tứ giác nội tiếp và dấu hiệu nhận biết",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cho hai đường cao BD và CE của tam giác nhọn ABC cắt nhau tại H. Tứ giác AEHD nội tiếp đường tròn có đường kính là:",
    "options": [
      "AH",
      "BC",
      "AE",
      "DE"
    ],
    "correctIndex": 0,
    "hint": "Hai góc đối ∠AEH và ∠ADH đều là góc vuông nhìn đoạn AH.",
    "explanation": "Bước 1: Vì BD, CE là đường cao nên ∠AEH = 90° và ∠ADH = 90°.\nBước 2: Suy ra ∠AEH + ∠ADH = 180° nên tứ giác AEHD nội tiếp đường tròn.\nBước 3: Hai đỉnh E, D cùng nhìn đoạn AH dưới góc 90° nên đường kính là AH."
  },
  {
    "id": "M9_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tứ giác nội tiếp và dấu hiệu nhận biết",
    "category": "theory",
    "difficulty": "medium",
    "question": "Với tam giác nhọn ABC có hai đường cao BD và CE, tứ giác BEDC nội tiếp đường tròn có tâm là:",
    "options": [
      "Trung điểm DE",
      "Trọng tâm G",
      "Trung điểm BC",
      "Trực tâm H"
    ],
    "correctIndex": 2,
    "hint": "Hai đỉnh E và D cùng nhìn cạnh BC dưới góc vuông.",
    "explanation": "Bước 1: Ta có ∠BEC = 90° và ∠BDC = 90°.\nBước 2: Hai đỉnh E, D kề nhau cùng nhìn cạnh BC dưới góc 90° nên E, D cùng thuộc đường tròn đường kính BC.\nBước 3: Vậy tâm đường tròn ngoại tiếp tứ giác BEDC là trung điểm của BC."
  },
  {
    "id": "M9_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tứ giác nội tiếp và dấu hiệu nhận biết",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tứ giác ABCD nội tiếp có góc ngoài tại đỉnh C bằng 80°. Số đo góc A là:",
    "options": [
      "100°",
      "40°",
      "80°",
      "160°"
    ],
    "correctIndex": 2,
    "hint": "Góc ngoài tại một đỉnh của tứ giác nội tiếp bằng góc trong tại đỉnh đối diện.",
    "explanation": "Bước 1: Góc trong tại đỉnh C kề bù với góc ngoài nên ∠BCD = 180° - 80° = 100°.\nBước 2: Vì ABCD nội tiếp nên ∠A + ∠BCD = 180°.\nBước 3: Suy ra ∠A = 180° - 100° = 80° (bằng đúng góc ngoài tại C)."
  },
  {
    "id": "M9_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tứ giác nội tiếp và dấu hiệu nhận biết",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho tứ giác ABCD nội tiếp đường tròn (O) sao cho ∠A : ∠B : ∠C = 2 : 3 : 4. Số đo góc D là:",
    "options": [
      "120°",
      "100°",
      "60°",
      "90°"
    ],
    "correctIndex": 3,
    "hint": "Vì ABCD nội tiếp nên ∠A + ∠C = 180° ⇒ 2k + 4k = 180°.",
    "explanation": "Bước 1: Đặt ∠A = 2k, ∠B = 3k, ∠C = 4k. Vì tứ giác nội tiếp nên ∠A + ∠C = 180°.\nBước 2: Ta có 2k + 4k = 180° ⇒ 6k = 180° ⇒ k = 30°.\nBước 3: Suy ra ∠B = 3 · 30° = 90°, do đó ∠D = 180° - ∠B = 90°."
  },
  {
    "id": "M9_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tứ giác nội tiếp và dấu hiệu nhận biết",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ điểm M ngoài đường tròn (O) kẻ hai tiếp tuyến MA, MB (A, B là tiếp điểm). Tứ giác OAMB nội tiếp đường tròn có đường kính là:",
    "options": [
      "OA",
      "MA",
      "OM",
      "AB"
    ],
    "correctIndex": 2,
    "hint": "Hai góc đối ∠OAM và ∠OBM cùng bằng 90°.",
    "explanation": "Bước 1: Theo tính chất tiếp tuyến, ∠OAM = 90° và ∠OBM = 90°.\nBước 2: Vậy hai điểm A và B cùng nhìn đoạn OM dưới một góc vuông.\nBước 3: Do đó bốn điểm O, A, M, B cùng thuộc đường tròn đường kính OM."
  },
  {
    "id": "M9_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tứ giác nội tiếp và dấu hiệu nhận biết",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho hình thang cân ABCD (AB ∥ CD) nội tiếp đường tròn (O). Biết góc A = 125°. Số đo góc C là:",
    "options": [
      "115°",
      "55°",
      "65°",
      "125°"
    ],
    "correctIndex": 1,
    "hint": "Hai góc A và C đối diện nhau trong tứ giác nội tiếp.",
    "explanation": "Bước 1: Vì hình thang cân ABCD nội tiếp đường tròn (O) nên tổng hai góc đối diện bằng 180°.\nBước 2: Ta có ∠A + ∠C = 180°.\nBước 3: Suy ra ∠C = 180° - 125° = 55°."
  },
  {
    "id": "M9_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đa giác đều, phép quay và bài toán hình học tổng hợp thi vào 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mỗi góc trong của một lục giác đều có số đo bằng:",
    "options": [
      "60°",
      "120°",
      "135°",
      "108°"
    ],
    "correctIndex": 1,
    "hint": "Công thức góc trong n-giác đều là (n - 2) · 180° / n.",
    "explanation": "Bước 1: Tổng các góc trong của lục giác (n = 6) là (6 - 2) · 180° = 720°.\nBước 2: Lục giác đều có 6 góc trong bằng nhau.\nBước 3: Số đo mỗi góc trong là 720° / 6 = 120°."
  },
  {
    "id": "M9_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đa giác đều, phép quay và bài toán hình học tổng hợp thi vào 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mỗi góc trong của một ngũ giác đều có số đo bằng:",
    "options": [
      "120°",
      "108°",
      "135°",
      "72°"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức (5 - 2) · 180° / 5.",
    "explanation": "Bước 1: Tổng các góc trong ngũ giác (n = 5) là (5 - 2) · 180° = 540°.\nBước 2: Chia đều cho 5 góc bằng nhau.\nBước 3: Mỗi góc trong bằng 540° / 5 = 108°."
  },
  {
    "id": "M9_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đa giác đều, phép quay và bài toán hình học tổng hợp thi vào 10",
    "category": "application",
    "difficulty": "easy",
    "question": "Một lục giác đều nội tiếp đường tròn (O; 5 cm). Độ dài mỗi cạnh của lục giác đều đó là:",
    "options": [
      "5√2 cm",
      "10 cm",
      "5√3 cm",
      "5 cm"
    ],
    "correctIndex": 3,
    "hint": "Lục giác đều được chia thành 6 tam giác đều bằng nhau có đỉnh tại O.",
    "explanation": "Bước 1: Góc ở tâm ứng với một cạnh lục giác đều là 360° / 6 = 60°.\nBước 2: Tam giác tạo bởi tâm O và hai đỉnh liên tiếp cân tại O có góc 60° nên là tam giác đều.\nBước 3: Vậy mỗi cạnh lục giác đều bằng bán kính R = 5 cm."
  },
  {
    "id": "M9_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đa giác đều, phép quay và bài toán hình học tổng hợp thi vào 10",
    "category": "theory",
    "difficulty": "medium",
    "question": "Phép quay thuận chiều tâm O góc α nào dưới đây biến một hình vuông tâm O thành chính nó?",
    "options": [
      "45°",
      "120°",
      "90°",
      "60°"
    ],
    "correctIndex": 2,
    "hint": "Hình vuông có 4 đỉnh chia đường tròn ngoại tiếp thành 4 cung bằng nhau.",
    "explanation": "Bước 1: Bốn đỉnh hình vuông chia đường tròn thành 4 cung bằng nhau, mỗi cung có số đo 360° / 4 = 90°.\nBước 2: Do đó phép quay thuận chiều tâm O các góc 90°, 180°, 270°, 360° biến hình vuông thành chính nó.\nBước 3: Trong các phương án, chọn 90°."
  },
  {
    "id": "M9_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đa giác đều, phép quay và bài toán hình học tổng hợp thi vào 10",
    "category": "theory",
    "difficulty": "medium",
    "question": "Số trục đối xứng của một bát giác đều (8 cạnh) là:",
    "options": [
      "2",
      "4",
      "16",
      "8"
    ],
    "correctIndex": 3,
    "hint": "Một đa giác đều n cạnh có đúng n trục đối xứng.",
    "explanation": "Bước 1: Bát giác đều có 8 đỉnh và 8 cạnh bằng nhau.\nBước 2: Có 4 trục đi qua hai đỉnh đối diện và 4 trục đi qua trung điểm hai cạnh đối diện.\nBước 3: Tổng cộng có 8 trục đối xứng."
  },
  {
    "id": "M9_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đa giác đều, phép quay và bài toán hình học tổng hợp thi vào 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Diện tích của một lục giác đều cạnh a = 4 cm là:",
    "options": [
      "48√3 cm²",
      "16√3 cm²",
      "12√3 cm²",
      "24√3 cm²"
    ],
    "correctIndex": 3,
    "hint": "Bằng 6 lần diện tích tam giác đều cạnh 4 cm.",
    "explanation": "Bước 1: Diện tích một tam giác đều cạnh a = 4 cm là SΔ = (a²√3) / 4 = (16√3) / 4 = 4√3 (cm²).\nBước 2: Lục giác đều gồm 6 tam giác đều bằng nhau như vậy.\nBước 3: Tổng diện tích là S = 6 · 4√3 = 24√3 (cm²)."
  },
  {
    "id": "M9_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đa giác đều, phép quay và bài toán hình học tổng hợp thi vào 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Một đa giác đều có góc quay nhỏ nhất (khác 0°) để biến nó thành chính nó là 72°. Đa giác đều đó có bao nhiêu cạnh?",
    "options": [
      "4 cạnh",
      "6 cạnh",
      "5 cạnh",
      "8 cạnh"
    ],
    "correctIndex": 2,
    "hint": "Số cạnh n = 360° / 72°.",
    "explanation": "Bước 1: Góc quay nhỏ nhất giữ nguyên đa giác đều n cạnh là α = 360° / n.\nBước 2: Theo đề ta có 360° / n = 72°.\nBước 3: Giải ra n = 360 / 72 = 5 cạnh (ngũ giác đều)."
  },
  {
    "id": "M9_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đa giác đều, phép quay và bài toán hình học tổng hợp thi vào 10",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ điểm M ngoài đường tròn (O) kẻ tiếp tuyến MA và cát tuyến MBC (B nằm giữa M và C). Hệ thức đúng là:",
    "options": [
      "MA² = MB · MC",
      "MA · MB = MC²",
      "MB² = MA · MC",
      "MA² = MB + MC"
    ],
    "correctIndex": 0,
    "hint": "Chứng minh hai tam giác đồng dạng ΔMAB ~ ΔMCA (g.g).",
    "explanation": "Bước 1: Xét ΔMAB và ΔMCA có góc M chung và ∠MAB = ∠MCA (cùng chắn cung AB).\nBước 2: Do đó ΔMAB ~ ΔMCA (g.g), suy ra MA / MC = MB / MA.\nBước 3: Nhân chéo thu được hệ thức MA² = MB · MC (phương tích của điểm M đối với (O))."
  },
  {
    "id": "M9_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đa giác đều, phép quay và bài toán hình học tổng hợp thi vào 10",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Áp dụng hệ thức MA² = MB · MC: biết MA = 6 cm và MB = 4 cm. Độ dài dây cung BC bằng:",
    "options": [
      "6 cm",
      "5 cm",
      "9 cm",
      "13 cm"
    ],
    "correctIndex": 1,
    "hint": "Tính MC trước rồi lấy BC = MC - MB.",
    "explanation": "Bước 1: Từ MA² = MB · MC suy ra 6² = 4 · MC ⇒ 36 = 4 · MC.\nBước 2: Giải ra MC = 9 (cm).\nBước 3: Vì B nằm giữa M và C nên BC = MC - MB = 9 - 4 = 5 (cm)."
  },
  {
    "id": "M9_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đa giác đều, phép quay và bài toán hình học tổng hợp thi vào 10",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai dây cung AB và CD của đường tròn (O) cắt nhau tại điểm I bên trong đường tròn. Biết IA = 3 cm, IB = 8 cm, IC = 4 cm. Độ dài ID là:",
    "options": [
      "5 cm",
      "12 cm",
      "4 cm",
      "6 cm"
    ],
    "correctIndex": 3,
    "hint": "Dùng hai tam giác đồng dạng ΔIAC ~ ΔIDB suy ra IA · IB = IC · ID.",
    "explanation": "Bước 1: Xét ΔIAC và ΔIDB có ∠AIC = ∠DIB (đối đỉnh) và ∠IAC = ∠IDB (cùng chắn cung CB).\nBước 2: Suy ra ΔIAC ~ ΔIDB ⇒ IA / ID = IC / IB ⇒ IA · IB = IC · ID.\nBước 3: Thay số: 3 · 8 = 4 · ID ⇒ ID = 24 / 4 = 6 (cm)."
  },
  {
    "id": "M9_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập và kiểm tra giữa học kì 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Parabol (P): y = -2x² đi qua điểm nào sau đây?",
    "options": [
      "(2; 8)",
      "(-1; 2)",
      "(-1; -2)",
      "(1; 2)"
    ],
    "correctIndex": 2,
    "hint": "Thay x = -1 vào y = -2x².",
    "explanation": "Bước 1: Thay x = -1 vào hàm số y = -2x².\nBước 2: Ta có y = -2 · (-1)² = -2 · 1 = -2.\nBước 3: Vậy điểm (-1; -2) thuộc parabol (P)."
  },
  {
    "id": "M9_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập và kiểm tra giữa học kì 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nghiệm của phương trình x² - 9x + 8 = 0 là:",
    "options": [
      "x₁ = 1; x₂ = 8",
      "x₁ = 2; x₂ = 4",
      "x₁ = 1; x₂ = -8",
      "x₁ = -1; x₂ = -8"
    ],
    "correctIndex": 0,
    "hint": "Nhẩm nhanh bằng a + b + c = 1 - 9 + 8 = 0.",
    "explanation": "Bước 1: Nhận thấy a + b + c = 1 + (-9) + 8 = 0.\nBước 2: Phương trình có một nghiệm x₁ = 1.\nBước 3: Nghiệm còn lại là x₂ = c/a = 8/1 = 8."
  },
  {
    "id": "M9_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập và kiểm tra giữa học kì 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cho tứ giác MNPQ nội tiếp đường tròn, biết góc M = 65°. Số đo góc P là:",
    "options": [
      "125°",
      "115°",
      "65°",
      "95°"
    ],
    "correctIndex": 1,
    "hint": "Hai góc đối diện của tứ giác nội tiếp có tổng bằng 180°.",
    "explanation": "Bước 1: M và P là hai góc đối diện của tứ giác nội tiếp MNPQ nên ∠M + ∠P = 180°.\nBước 2: Thay ∠M = 65°: 65° + ∠P = 180°.\nBước 3: Suy ra ∠P = 115°."
  },
  {
    "id": "M9_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập và kiểm tra giữa học kì 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho phương trình x² - 6x + 4 = 0 có hai nghiệm x₁, x₂. Giá trị của x₁² + x₂² là:",
    "options": [
      "32",
      "36",
      "28",
      "44"
    ],
    "correctIndex": 2,
    "hint": "Dùng x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂.",
    "explanation": "Bước 1: Theo định lí Vi-ét (∆' = 9 - 4 = 5 > 0): x₁ + x₂ = 6, x₁x₂ = 4.\nBước 2: Biến đổi: x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂.\nBước 3: Thay số: 6² - 2 · 4 = 36 - 8 = 28."
  },
  {
    "id": "M9_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập và kiểm tra giữa học kì 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đường thẳng (d): y = x + 6 cắt parabol (P): y = x² tại hai điểm có hoành độ x₁, x₂. Giá trị tổng x₁ + x₂ bằng:",
    "options": [
      "6",
      "-1",
      "1",
      "-6"
    ],
    "correctIndex": 2,
    "hint": "Lập phương trình hoành độ x² - x - 6 = 0 rồi dùng Vi-ét.",
    "explanation": "Bước 1: Phương trình hoành độ giao điểm: x² = x + 6 ⇔ x² - x - 6 = 0.\nBước 2: Kiểm tra ∆ = 1 + 24 = 25 > 0 nên có hai giao điểm phân biệt.\nBước 3: Theo định lí Vi-ét: x₁ + x₂ = -(-1)/1 = 1."
  },
  {
    "id": "M9_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập và kiểm tra giữa học kì 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho đường tròn (O), góc ở tâm AOB = 80°. Điểm C nằm trên cung lớn AB. Số đo góc nội tiếp ACB là:",
    "options": [
      "40°",
      "50°",
      "80°",
      "140°"
    ],
    "correctIndex": 0,
    "hint": "Góc ACB chắn cung nhỏ AB có số đo 80°.",
    "explanation": "Bước 1: Góc ở tâm ∠AOB = 80° ⇒ sđ cung nhỏ AB = 80°.\nBước 2: Điểm C thuộc cung lớn nên góc nội tiếp ∠ACB chắn cung nhỏ AB.\nBước 3: Suy ra ∠ACB = 80° / 2 = 40°."
  },
  {
    "id": "M9_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập và kiểm tra giữa học kì 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Mỗi góc trong của một bát giác đều (8 cạnh) có số đo là:",
    "options": [
      "108°",
      "120°",
      "135°",
      "140°"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức (8 - 2) · 180° / 8.",
    "explanation": "Bước 1: Tổng số đo góc trong của bát giác là (8 - 2) · 180° = 1080°.\nBước 2: Vì là bát giác đều nên 8 góc bằng nhau.\nBước 3: Số đo mỗi góc trong là 1080° / 8 = 135°."
  },
  {
    "id": "M9_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập và kiểm tra giữa học kì 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một hình chữ nhật có chu vi 28 cm và diện tích 48 cm². Độ dài chiều dài là:",
    "options": [
      "12 cm",
      "7 cm",
      "8 cm",
      "6 cm"
    ],
    "correctIndex": 2,
    "hint": "Nửa chu vi S = 14, diện tích P = 48; giải x² - 14x + 48 = 0.",
    "explanation": "Bước 1: Nửa chu vi là 28/2 = 14 cm, tích hai cạnh là 48 cm².\nBước 2: Hai cạnh là nghiệm phương trình x² - 14x + 48 = 0.\nBước 3: Giải ra x₁ = 8, x₂ = 6. Vậy chiều dài là 8 cm."
  },
  {
    "id": "M9_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập và kiểm tra giữa học kì 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tìm tất cả giá trị của m để phương trình x² - 2mx + 2m - 2 = 0 có hai nghiệm phân biệt x₁, x₂ thỏa mãn x₁² + x₂² = 12:",
    "options": [
      "m = 1 hoặc m = -2",
      "m = 2 hoặc m = -1",
      "m = 2",
      "m = -1"
    ],
    "correctIndex": 1,
    "hint": "Giải phương trình 4m² - 2(2m - 2) = 12 và kiểm tra ∆' > 0.",
    "explanation": "Bước 1: Tính ∆' = m² - (2m - 2) = (m - 1)² + 1 > 0 với mọi m ∈ R (luôn có 2 nghiệm phân biệt).\nBước 2: Theo Vi-ét: x₁ + x₂ = 2m, x₁x₂ = 2m - 2. Ta có (2m)² - 2(2m - 2) = 12 ⇔ 4m² - 4m + 4 = 12 ⇔ m² - m - 2 = 0.\nBước 3: Giải (m - 2)(m + 1) = 0 ta được m = 2 hoặc m = -1."
  },
  {
    "id": "M9_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập và kiểm tra giữa học kì 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Từ điểm M ngoài đường tròn (O), kẻ tiếp tuyến MA = 8 cm và cát tuyến MBC sao cho MB = 4 cm. Độ dài MC là:",
    "options": [
      "20 cm",
      "8 cm",
      "12 cm",
      "16 cm"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng hệ thức phương tích MA² = MB · MC.",
    "explanation": "Bước 1: Do ΔMAB ~ ΔMCA (g.g) nên MA² = MB · MC.\nBước 2: Thay số: 8² = 4 · MC ⇒ 64 = 4 · MC.\nBước 3: Giải ra MC = 64 / 4 = 16 (cm)."
  },
  {
    "id": "M9_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hình trụ: diện tích xung quanh và thể tích",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công thức tính diện tích xung quanh của hình trụ có bán kính đáy R và chiều cao h là:",
    "options": [
      "Sxq = 2πR²h",
      "Sxq = 2πRh",
      "Sxq = πRh",
      "Sxq = πR²h"
    ],
    "correctIndex": 1,
    "hint": "Khi khai triển mặt xung quanh hình trụ ta được hình chữ nhật có kích thước 2πR và h.",
    "explanation": "Bước 1: Khai triển mặt xung quanh của hình trụ ta được một hình chữ nhật.\nBước 2: Một cạnh bằng chu vi đáy (2πR), cạnh kia bằng chiều cao h của hình trụ.\nBước 3: Vậy Sxq = 2πRh."
  },
  {
    "id": "M9_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hình trụ: diện tích xung quanh và thể tích",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công thức tính thể tích của hình trụ có bán kính đáy R và chiều cao h là:",
    "options": [
      "V = 2πRh",
      "V = (1/3)πR²h",
      "V = 2πR²h",
      "V = πR²h"
    ],
    "correctIndex": 3,
    "hint": "Thể tích hình trụ bằng diện tích đáy nhân chiều cao.",
    "explanation": "Bước 1: Đáy của hình trụ là hình tròn bán kính R nên có diện tích Sđ = πR².\nBước 2: Nhân diện tích đáy với chiều cao h.\nBước 3: Ta được V = πR²h."
  },
  {
    "id": "M9_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hình trụ: diện tích xung quanh và thể tích",
    "category": "application",
    "difficulty": "easy",
    "question": "Một hình trụ có bán kính đáy R = 3 cm và chiều cao h = 5 cm. Diện tích xung quanh của hình trụ là:",
    "options": [
      "15π cm²",
      "45π cm²",
      "48π cm²",
      "30π cm²"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng trực tiếp Sxq = 2πRh.",
    "explanation": "Bước 1: Ghi công thức Sxq = 2πRh.\nBước 2: Thay R = 3 cm, h = 5 cm: Sxq = 2 · π · 3 · 5.\nBước 3: Tính được Sxq = 30π (cm²)."
  },
  {
    "id": "M9_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hình trụ: diện tích xung quanh và thể tích",
    "category": "application",
    "difficulty": "easy",
    "question": "Một hình trụ có bán kính đáy R = 4 cm và chiều cao h = 6 cm. Thể tích của hình trụ là:",
    "options": [
      "32π cm³",
      "24π cm³",
      "48π cm³",
      "96π cm³"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức V = πR²h.",
    "explanation": "Bước 1: Diện tích đáy hình trụ: Sđ = π · 4² = 16π (cm²).\nBước 2: Nhân với chiều cao h = 6 cm: V = 16π · 6.\nBước 3: Vậy V = 96π (cm³)."
  },
  {
    "id": "M9_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hình trụ: diện tích xung quanh và thể tích",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hình trụ có bán kính đáy R = 5 cm và chiều cao h = 8 cm. Diện tích toàn phần của hình trụ là:",
    "options": [
      "105π cm²",
      "200π cm²",
      "130π cm²",
      "80π cm²"
    ],
    "correctIndex": 2,
    "hint": "Diện tích toàn phần gồm diện tích xung quanh cộng hai đáy: Stp = 2πRh + 2πR².",
    "explanation": "Bước 1: Diện tích xung quanh: Sxq = 2π · 5 · 8 = 80π (cm²).\nBước 2: Diện tích hai đáy: 2Sđ = 2π · 5² = 50π (cm²).\nBước 3: Diện tích toàn phần: Stp = 80π + 50π = 130π (cm²)."
  },
  {
    "id": "M9_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hình trụ: diện tích xung quanh và thể tích",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hộp sữa hình trụ có đường kính đáy 8 cm và chiều cao 10 cm. Thể tích của hộp sữa là:",
    "options": [
      "640π cm³",
      "160π cm³",
      "80π cm³",
      "320π cm³"
    ],
    "correctIndex": 1,
    "hint": "Đổi từ đường kính sang bán kính R = d / 2 = 4 cm trước khi tính.",
    "explanation": "Bước 1: Bán kính đáy hộp sữa: R = 8 / 2 = 4 (cm).\nBước 2: Áp dụng V = πR²h = π · 4² · 10.\nBước 3: Tính được V = 160π (cm³)."
  },
  {
    "id": "M9_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hình trụ: diện tích xung quanh và thể tích",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hình trụ có thể tích 180π cm³ và chiều cao h = 5 cm. Bán kính đáy của hình trụ là:",
    "options": [
      "3 cm",
      "6 cm",
      "12 cm",
      "9 cm"
    ],
    "correctIndex": 1,
    "hint": "Từ V = πR²h suy ra R² = V / (πh).",
    "explanation": "Bước 1: Từ công thức V = πR²h ⇒ πR² · 5 = 180π.\nBước 2: Rút gọn π và chia cho 5: R² = 180 / 5 = 36.\nBước 3: Vì R > 0 nên R = √36 = 6 (cm)."
  },
  {
    "id": "M9_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hình trụ: diện tích xung quanh và thể tích",
    "category": "application",
    "difficulty": "medium",
    "question": "Cắt một hình trụ bằng một mặt phẳng qua trục, ta được thiết diện là một hình vuông cạnh 6 cm. Thể tích hình trụ là:",
    "options": [
      "216π cm³",
      "36π cm³",
      "108π cm³",
      "54π cm³"
    ],
    "correctIndex": 3,
    "hint": "Thiết diện là hình vuông cạnh 6 cm ⇒ đường kính đáy 2R = 6 cm và chiều cao h = 6 cm.",
    "explanation": "Bước 1: Từ thiết diện qua trục là hình vuông cạnh 6 cm, ta có chiều cao h = 6 cm và đường kính đáy 2R = 6 cm ⇒ R = 3 cm.\nBước 2: Áp dụng công thức V = πR²h = π · 3² · 6.\nBước 3: Tính được V = 54π (cm³)."
  },
  {
    "id": "M9_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hình trụ: diện tích xung quanh và thể tích",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu giữ nguyên chiều cao và tăng bán kính đáy của một hình trụ lên 2 lần thì thể tích hình trụ thay đổi thế nào?",
    "options": [
      "Tăng lên 4 lần",
      "Tăng lên 2 lần",
      "Không đổi",
      "Tăng lên 8 lần"
    ],
    "correctIndex": 0,
    "hint": "Thể tích tỉ lệ thuận với bình phương bán kính R².",
    "explanation": "Bước 1: Thể tích ban đầu là V₁ = πR²h.\nBước 2: Khi bán kính mới là 2R, thể tích mới là V₂ = π(2R)²h = 4πR²h = 4V₁.\nBước 3: Vậy thể tích tăng lên 4 lần."
  },
  {
    "id": "M9_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hình trụ: diện tích xung quanh và thể tích",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một lon nước ngọt hình trụ có diện tích xung quanh bằng 60π cm² và chu vi đáy bằng 6π cm. Chiều cao và bán kính đáy của lon lần lượt là:",
    "options": [
      "h = 10 cm; R = 6 cm",
      "h = 6 cm; R = 5 cm",
      "h = 5 cm; R = 6 cm",
      "h = 10 cm; R = 3 cm"
    ],
    "correctIndex": 3,
    "hint": "Từ C = 2πR tìm R, từ Sxq = C · h tìm h.",
    "explanation": "Bước 1: Chu vi đáy C = 2πR = 6π ⇒ R = 3 (cm).\nBước 2: Diện tích xung quanh Sxq = C · h ⇒ 60π = 6π · h.\nBước 3: Giải ra h = 10 (cm). Vậy h = 10 cm và R = 3 cm."
  },
  {
    "id": "M9_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hình nón và hình cầu: diện tích và thể tích",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công thức tính diện tích xung quanh của hình nón có bán kính đáy R và đường sinh l là:",
    "options": [
      "Sxq = 2πRl",
      "Sxq = πRl",
      "Sxq = πR²l",
      "Sxq = (1/3)πRl"
    ],
    "correctIndex": 1,
    "hint": "Khai triển mặt xung quanh hình nón được hình quạt tròn bán kính l, độ dài cung 2πR.",
    "explanation": "Bước 1: Diện tích hình quạt tròn bán kính l và độ dài cung L = 2πR là S = (L · l) / 2.\nBước 2: Thay L = 2πR vào ta được Sxq = (2πR · l) / 2 = πRl.\nBước 3: Vậy Sxq = πRl."
  },
  {
    "id": "M9_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hình nón và hình cầu: diện tích và thể tích",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công thức tính diện tích mặt cầu và thể tích hình cầu có bán kính R lần lượt là:",
    "options": [
      "S = 2πR²; V = (4/3)πR³",
      "S = 4πR²; V = (4/3)πR³",
      "S = πR²; V = 4πR³",
      "S = 4πR²; V = (1/3)πR³"
    ],
    "correctIndex": 1,
    "hint": "Nhớ quy luật số mũ: diện tích bậc 2 (4πR²), thể tích bậc 3 ((4/3)πR³).",
    "explanation": "Bước 1: Diện tích mặt cầu bán kính R là S = 4πR² (gấp 4 lần diện tích hình tròn lớn).\nBước 2: Thể tích hình cầu bán kính R là V = (4/3)πR³.\nBước 3: Vậy chọn S = 4πR²; V = (4/3)πR³."
  },
  {
    "id": "M9_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hình nón và hình cầu: diện tích và thể tích",
    "category": "application",
    "difficulty": "easy",
    "question": "Một hình nón có bán kính đáy R = 3 cm và chiều cao h = 4 cm. Độ dài đường sinh l của hình nón là:",
    "options": [
      "6 cm",
      "√7 cm",
      "7 cm",
      "5 cm"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng định lí Pythagore l² = R² + h².",
    "explanation": "Bước 1: Đường sinh l, chiều cao h và bán kính đáy R tạo thành tam giác vuông với cạnh huyền l.\nBước 2: Theo định lí Pythagore: l = √(R² + h²) = √(3² + 4²) = √(9 + 16).\nBước 3: Tính được l = √25 = 5 (cm)."
  },
  {
    "id": "M9_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hình nón và hình cầu: diện tích và thể tích",
    "category": "application",
    "difficulty": "easy",
    "question": "Diện tích xung quanh của hình nón có R = 3 cm và đường sinh l = 5 cm là:",
    "options": [
      "12π cm²",
      "15π cm²",
      "24π cm²",
      "30π cm²"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng Sxq = πRl.",
    "explanation": "Bước 1: Ghi công thức Sxq = πRl.\nBước 2: Thay R = 3 cm, l = 5 cm: Sxq = π · 3 · 5.\nBước 3: Kết quả: Sxq = 15π (cm²)."
  },
  {
    "id": "M9_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hình nón và hình cầu: diện tích và thể tích",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hình nón có bán kính đáy R = 6 cm và chiều cao h = 8 cm. Thể tích của hình nón là:",
    "options": [
      "48π cm³",
      "288π cm³",
      "96π cm³",
      "144π cm³"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng công thức V = (1/3)πR²h.",
    "explanation": "Bước 1: Ghi công thức thể tích hình nón: V = (1/3)πR²h.\nBước 2: Thay R = 6, h = 8: V = (1/3) · π · 36 · 8 = 12π · 8.\nBước 3: Tính được V = 96π (cm³)."
  },
  {
    "id": "M9_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hình nón và hình cầu: diện tích và thể tích",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quả bóng hình cầu có bán kính R = 3 cm. Diện tích mặt cầu và thể tích của quả bóng là:",
    "options": [
      "S = 36π cm²; V = 36π cm³",
      "S = 36π cm²; V = 12π cm³",
      "S = 18π cm²; V = 36π cm³",
      "S = 12π cm²; V = 36π cm³"
    ],
    "correctIndex": 0,
    "hint": "Thay R = 3 vào S = 4πR² và V = (4/3)πR³.",
    "explanation": "Bước 1: Diện tích mặt cầu: S = 4π · 3² = 4π · 9 = 36π (cm²).\nBước 2: Thể tích hình cầu: V = (4/3)π · 3³ = (4/3)π · 27 = 36π (cm³).\nBước 3: Vậy S = 36π cm² và V = 36π cm³."
  },
  {
    "id": "M9_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hình nón và hình cầu: diện tích và thể tích",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hình cầu có diện tích mặt cầu là 100π cm². Bán kính của hình cầu đó là:",
    "options": [
      "5√2 cm",
      "5 cm",
      "10 cm",
      "25 cm"
    ],
    "correctIndex": 1,
    "hint": "Giải phương trình 4πR² = 100π.",
    "explanation": "Bước 1: Áp dụng công thức S = 4πR² ⇒ 4πR² = 100π.\nBước 2: Chia cả hai vế cho 4π: R² = 25.\nBước 3: Vì R > 0 nên R = 5 (cm)."
  },
  {
    "id": "M9_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hình nón và hình cầu: diện tích và thể tích",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hình nón có cùng bán kính đáy và cùng chiều cao với một hình trụ có thể tích 60 cm³. Thể tích của hình nón đó là:",
    "options": [
      "180 cm³",
      "15 cm³",
      "20 cm³",
      "30 cm³"
    ],
    "correctIndex": 2,
    "hint": "Thể tích hình nón bằng 1/3 thể tích hình trụ cùng đáy và cùng chiều cao.",
    "explanation": "Bước 1: Ta có V_trụ = πR²h và V_nón = (1/3)πR²h = (1/3) V_trụ.\nBước 2: Thay V_trụ = 60 cm³: V_nón = (1/3) · 60.\nBước 3: Tính được V_nón = 20 (cm³)."
  },
  {
    "id": "M9_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hình nón và hình cầu: diện tích và thể tích",
    "category": "application",
    "difficulty": "medium",
    "question": "Một chiếc nón lá hình nón có đường kính đáy 40 cm và đường sinh 30 cm. Diện tích lá cần dùng để lợp mặt xung quanh nón (xấp xỉ, bỏ qua mép nối) là:",
    "options": [
      "300π cm²",
      "1200π cm²",
      "900π cm²",
      "600π cm²"
    ],
    "correctIndex": 3,
    "hint": "Bán kính R = 40 / 2 = 20 cm, rồi dùng Sxq = πRl.",
    "explanation": "Bước 1: Bán kính đáy nón lá: R = 40 / 2 = 20 (cm).\nBước 2: Diện tích xung quanh: Sxq = πRl = π · 20 · 30.\nBước 3: Kết quả: Sxq = 600π (cm²)."
  },
  {
    "id": "M9_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hình nón và hình cầu: diện tích và thể tích",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Người ta thả chìm hoàn toàn một viên bi sắt hình cầu bán kính 3 cm vào một cốc hình trụ đựng nước có bán kính đáy 6 cm (nước không tràn). Mực nước trong cốc dâng lên bao nhiêu cm?",
    "options": [
      "0,5 cm",
      "1 cm",
      "2 cm",
      "1,5 cm"
    ],
    "correctIndex": 1,
    "hint": "Thể tích phần nước dâng lên bằng đúng thể tích viên bi cầu.",
    "explanation": "Bước 1: Thể tích viên bi hình cầu (R = 3 cm): V_bi = (4/3)π · 3³ = 36π (cm³).\nBước 2: Thể tích nước dâng lên trong cốc hình trụ (r = 6 cm) cao Δh là V = π · 6² · Δh = 36π · Δh.\nBước 3: Cho 36π · Δh = 36π ⇒ Δh = 1 (cm)."
  },
  {
    "id": "M9_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảng tần số, tần số tương đối và biểu đồ thống kê",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong một mẫu dữ liệu gồm N giá trị, nếu giá trị x xuất hiện m lần thì tần số tương đối của x là:",
    "options": [
      "f = m · N",
      "f = (N / m) · 100%",
      "f = N - m",
      "f = (m / N) · 100%"
    ],
    "correctIndex": 3,
    "hint": "Tần số tương đối biểu diễn tỉ lệ phần trăm số lần xuất hiện trên tổng cỡ mẫu.",
    "explanation": "Bước 1: Tần số của giá trị x là số lần xuất hiện m của nó trong mẫu.\nBước 2: Tần số tương đối được tính bằng tỉ số giữa tần số m và cỡ mẫu N (thường viết dưới dạng phần trăm).\nBước 3: Vậy f = (m / N) · 100%."
  },
  {
    "id": "M9_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảng tần số, tần số tương đối và biểu đồ thống kê",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tổng tất cả các tần số tương đối của mọi giá trị trong một bảng tần số tương đối luôn bằng:",
    "options": [
      "360°",
      "N",
      "100% (hay 1)",
      "50%"
    ],
    "correctIndex": 2,
    "hint": "Tất cả các phần của một tập dữ liệu hợp lại thành toàn bộ.",
    "explanation": "Bước 1: Tổng tất cả các tần số bằng cỡ mẫu N: m₁ + m₂ + ... + mₖ = N.\nBước 2: Chia hai vế cho N: (m₁/N + m₂/N + ... + mₖ/N) = N/N = 1.\nBước 3: Viết dưới dạng phần trăm ta được 100%."
  },
  {
    "id": "M9_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảng tần số, tần số tương đối và biểu đồ thống kê",
    "category": "application",
    "difficulty": "easy",
    "question": "Điểm kiểm tra Toán của 10 học sinh lần lượt là: 7; 8; 9; 7; 8; 8; 10; 7; 8; 6. Tần số của điểm 8 là:",
    "options": [
      "4",
      "3",
      "2",
      "5"
    ],
    "correctIndex": 0,
    "hint": "Đếm số lần giá trị 8 xuất hiện trong dãy số.",
    "explanation": "Bước 1: Duyệt dãy số liệu: 7; [8]; 9; 7; [8]; [8]; 10; 7; [8]; 6.\nBước 2: Giá trị 8 xuất hiện ở các vị trí thứ 2, 5, 6, 9.\nBước 3: Vậy tần số của điểm 8 là 4."
  },
  {
    "id": "M9_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảng tần số, tần số tương đối và biểu đồ thống kê",
    "category": "application",
    "difficulty": "easy",
    "question": "Với mẫu số liệu 10 học sinh ở câu trên (điểm 8 có tần số là 4), tần số tương đối của điểm 8 là:",
    "options": [
      "25%",
      "4%",
      "30%",
      "40%"
    ],
    "correctIndex": 3,
    "hint": "f = (4 / 10) · 100%.",
    "explanation": "Bước 1: Cỡ mẫu N = 10, tần số điểm 8 là m = 4.\nBước 2: Áp dụng công thức f = (m / N) · 100% = (4 / 10) · 100%.\nBước 3: Kết quả: f = 40%."
  },
  {
    "id": "M9_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảng tần số, tần số tương đối và biểu đồ thống kê",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong một khảo sát 40 học sinh về môn thể thao yêu thích, có 10 học sinh chọn cầu lông. Trên biểu đồ hình quạt tròn, hình quạt biểu diễn cầu lông có góc ở tâm bằng:",
    "options": [
      "72°",
      "90°",
      "60°",
      "100°"
    ],
    "correctIndex": 1,
    "hint": "Tính tỉ lệ phần trăm rồi nhân với 360°.",
    "explanation": "Bước 1: Tần số tương đối của cầu lông là 10 / 40 = 0,25 (tức 25%).\nBước 2: Cả hình tròn ứng với 360° nên số đo góc ở tâm là 0,25 · 360°.\nBước 3: Tính được góc ở tâm là 90°."
  },
  {
    "id": "M9_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảng tần số, tần số tương đối và biểu đồ thống kê",
    "category": "application",
    "difficulty": "medium",
    "question": "Một lớp có 40 học sinh. Tần số tương đối học sinh xếp loại Tốt là 35%. Số học sinh xếp loại Tốt là:",
    "options": [
      "16 học sinh",
      "14 học sinh",
      "12 học sinh",
      "15 học sinh"
    ],
    "correctIndex": 1,
    "hint": "Số lượng m = N · f.",
    "explanation": "Bước 1: Cỡ mẫu N = 40, tần số tương đối f = 35% = 0,35.\nBước 2: Tính tần số m = 40 · 0,35.\nBước 3: Kết quả: m = 14 học sinh."
  },
  {
    "id": "M9_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảng tần số, tần số tương đối và biểu đồ thống kê",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong một bảng thống kê cỡ mẫu N = 50 có 4 giá trị với tần số tương đối của 3 giá trị đầu lần lượt là 20%, 30% và 38%. Tần số của giá trị thứ tư là:",
    "options": [
      "6",
      "8",
      "5",
      "12"
    ],
    "correctIndex": 0,
    "hint": "Tìm tần số tương đối thứ tư bằng cách lấy 100% trừ đi tổng ba phần trăm đã biết.",
    "explanation": "Bước 1: Tần số tương đối giá trị thứ tư: f₄ = 100% - (20% + 30% + 38%) = 12%.\nBước 2: Với cỡ mẫu N = 50, tần số là m₄ = 50 · 12% = 50 · 0,12.\nBước 3: Tính được m₄ = 6."
  },
  {
    "id": "M9_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảng tần số, tần số tương đối và biểu đồ thống kê",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho dãy dữ liệu về số anh chị em của 20 học sinh: tần số của '0' là 5, của '1' là 9, của '2' là 4, còn lại là '3'. Tần số tương đối của '3' là:",
    "options": [
      "20%",
      "5%",
      "15%",
      "10%"
    ],
    "correctIndex": 3,
    "hint": "Tìm tần số của '3' bằng 20 - (5 + 9 + 4).",
    "explanation": "Bước 1: Tần số của giá trị '3' là m = 20 - (5 + 9 + 4) = 2.\nBước 2: Tần số tương đối: f = (2 / 20) · 100%.\nBước 3: Kết quả: f = 10%."
  },
  {
    "id": "M9_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảng tần số, tần số tương đối và biểu đồ thống kê",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để biểu diễn rõ tỉ lệ phần trăm của từng loại so với tổng thể, loại biểu đồ phù hợp nhất là:",
    "options": [
      "Biểu đồ tranh",
      "Trục số",
      "Biểu đồ hình quạt tròn",
      "Đường gấp khúc thời gian"
    ],
    "correctIndex": 2,
    "hint": "Biểu đồ hình quạt tròn chia 100% thành các hình quạt tương ứng.",
    "explanation": "Bước 1: Biểu đồ hình quạt tròn cho thấy trực quan cơ cấu (tỉ lệ phần trăm) của từng thành phần trong tổng thể.\nBước 2: Toàn bộ hình tròn biểu diễn 100%.\nBước 3: Do đó biểu đồ phù hợp nhất là biểu đồ hình quạt tròn."
  },
  {
    "id": "M9_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảng tần số, tần số tương đối và biểu đồ thống kê",
    "category": "application",
    "difficulty": "medium",
    "question": "Trên biểu đồ hình quạt tròn, một lĩnh vực được biểu diễn bởi hình quạt có góc ở tâm 72°. Tần số tương đối của lĩnh vực đó là:",
    "options": [
      "18%",
      "25%",
      "20%",
      "15%"
    ],
    "correctIndex": 2,
    "hint": "Lấy (72° / 360°) · 100%.",
    "explanation": "Bước 1: Toàn bộ đường tròn là 360° tương ứng 100%.\nBước 2: Tần số tương đối là f = (72 / 360) · 100% = (1/5) · 100%.\nBước 3: Tính được f = 20%."
  },
  {
    "id": "M9_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tần số ghép nhóm và tần số tương đối ghép nhóm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho nhóm số liệu [10; 20). Giá trị nào sau đây thuộc nhóm đó?",
    "options": [
      "9,9",
      "20,5",
      "10",
      "20"
    ],
    "correctIndex": 2,
    "hint": "Nhóm nửa khoảng [a; b) gồm các số x thỏa mãn a ≤ x < b.",
    "explanation": "Bước 1: Nhóm [10; 20) chứa tất cả các số thực x sao cho 10 ≤ x < 20.\nBước 2: Đầu mút trái 10 được tính vào nhóm, đầu mút phải 20 KHÔNG thuộc nhóm này (thuộc nhóm [20; 30)).\nBước 3: Vậy giá trị thuộc nhóm là 10."
  },
  {
    "id": "M9_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tần số ghép nhóm và tần số tương đối ghép nhóm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giá trị đại diện (trung điểm) của nhóm số liệu [150; 160) là:",
    "options": [
      "150",
      "160",
      "10",
      "155"
    ],
    "correctIndex": 3,
    "hint": "Giá trị đại diện bằng trung bình cộng hai đầu mút (a + b) / 2.",
    "explanation": "Bước 1: Hai đầu mút của nhóm là a = 150 và b = 160.\nBước 2: Giá trị đại diện c = (150 + 160) / 2 = 310 / 2.\nBước 3: Kết quả: 155."
  },
  {
    "id": "M9_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tần số ghép nhóm và tần số tương đối ghép nhóm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Độ dài của nhóm số liệu [12; 18) bằng:",
    "options": [
      "30",
      "5",
      "6",
      "15"
    ],
    "correctIndex": 2,
    "hint": "Độ dài nhóm [a; b) là L = b - a.",
    "explanation": "Bước 1: Áp dụng công thức độ dài nhóm L = b - a.\nBước 2: Thay a = 12, b = 18: L = 18 - 12.\nBước 3: Vậy độ dài nhóm là 6."
  },
  {
    "id": "M9_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tần số ghép nhóm và tần số tương đối ghép nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Bảng chiều cao (cm) của 40 học sinh: [145; 150): 6 em; [150; 155): 14 em; [155; 160): 12 em; [160; 165): 8 em. Tần số tương đối của nhóm [150; 155) là:",
    "options": [
      "30%",
      "20%",
      "14%",
      "35%"
    ],
    "correctIndex": 3,
    "hint": "f = (14 / 40) · 100%.",
    "explanation": "Bước 1: Tổng cỡ mẫu N = 6 + 14 + 12 + 8 = 40.\nBước 2: Tần số của nhóm [150; 155) là m = 14.\nBước 3: Tần số tương đối: f = (14 / 40) · 100% = 35%."
  },
  {
    "id": "M9_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tần số ghép nhóm và tần số tương đối ghép nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Với bảng chiều cao 40 học sinh ở câu trên, có bao nhiêu học sinh cao từ 155 cm trở lên?",
    "options": [
      "20 học sinh",
      "34 học sinh",
      "8 học sinh",
      "12 học sinh"
    ],
    "correctIndex": 0,
    "hint": "Cộng tần số hai nhóm [155; 160) và [160; 165).",
    "explanation": "Bước 1: Học sinh cao từ 155 cm trở lên thuộc hai nhóm [155; 160) và [160; 165).\nBước 2: Cộng tần số tương ứng: 12 + 8.\nBước 3: Vậy có 20 học sinh (chiếm 50%)."
  },
  {
    "id": "M9_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tần số ghép nhóm và tần số tương đối ghép nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Thời gian tự học (phút) mỗi ngày của 20 học sinh: [0; 30): 3; [30; 60): 5; [60; 90): 8; [90; 120): 4. Nhóm có tần số tương đối lớn nhất chiếm tỉ lệ:",
    "options": [
      "15%",
      "25%",
      "40%",
      "20%"
    ],
    "correctIndex": 2,
    "hint": "Nhóm chiếm nhiều nhất là [60; 90) với tần số 8.",
    "explanation": "Bước 1: Nhóm có tần số lớn nhất là [60; 90) với m = 8 học sinh.\nBước 2: Tần số tương đối: f = (8 / 20) · 100%.\nBước 3: Tính được f = 40%."
  },
  {
    "id": "M9_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tần số ghép nhóm và tần số tương đối ghép nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Biết rằng nhóm [20; 30) có tần số tương đối là 25% và tổng cỡ mẫu N = 80. Tần số của nhóm [20; 30) là:",
    "options": [
      "20",
      "25",
      "15",
      "16"
    ],
    "correctIndex": 0,
    "hint": "m = N · f = 80 · 25%.",
    "explanation": "Bước 1: Ghi công thức m = N · f.\nBước 2: Thay N = 80, f = 25% = 0,25: m = 80 · 0,25.\nBước 3: Kết quả: m = 20."
  },
  {
    "id": "M9_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tần số ghép nhóm và tần số tương đối ghép nhóm",
    "category": "application",
    "difficulty": "medium",
    "question": "Một mẫu dữ liệu về cân nặng (kg) gồm 10 bạn: 42; 45; 49; 50; 52; 54; 55; 58; 60; 63. Nếu ghép vào nhóm [50; 60), tần số của nhóm là:",
    "options": [
      "5",
      "4",
      "6",
      "3"
    ],
    "correctIndex": 0,
    "hint": "Liệt kê các số thỏa mãn 50 ≤ x < 60 (lưu ý 60 KHÔNG được tính).",
    "explanation": "Bước 1: Nhóm [50; 60) gồm các giá trị x thỏa mãn 50 ≤ x < 60.\nBước 2: Các số thuộc nhóm là: 50; 52; 54; 55; 58 (không tính 60).\nBước 3: Đếm được tất cả 5 giá trị."
  },
  {
    "id": "M9_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tần số ghép nhóm và tần số tương đối ghép nhóm",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong biểu đồ tần số ghép nhóm dạng cột liền nhau (histogram), chiều cao của mỗi cột biểu thị đại lượng nào (khi độ dài các nhóm bằng nhau)?",
    "options": [
      "Tổng cỡ mẫu N",
      "Giá trị đại diện của nhóm",
      "Tần số của nhóm đó",
      "Độ dài của nhóm"
    ],
    "correctIndex": 2,
    "hint": "Hai trục chính là các nhóm (trục hoành) và tần số (trục tung).",
    "explanation": "Bước 1: Trên biểu đồ cột tần số ghép nhóm, trục ngang biểu diễn các nhóm giá trị [a; b).\nBước 2: Trục dọc biểu diễn tần số (hoặc tần số tương đối).\nBước 3: Do đó chiều cao mỗi cột biểu thị tần số của nhóm đó."
  },
  {
    "id": "M9_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tần số ghép nhóm và tần số tương đối ghép nhóm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một bảng tần số ghép nhóm có 3 nhóm [0; 10), [10; 20), [20; 30) với tần số lần lượt là 4, 10, 6. Giá trị trung bình xấp xỉ tính theo giá trị đại diện là:",
    "options": [
      "16",
      "17",
      "14",
      "15"
    ],
    "correctIndex": 0,
    "hint": "Dùng giá trị đại diện 5; 15; 25 rồi tính trung bình có trọng số.",
    "explanation": "Bước 1: Giá trị đại diện 3 nhóm lần lượt là: c₁ = 5, c₂ = 15, c₃ = 25. Cỡ mẫu N = 4 + 10 + 6 = 20.\nBước 2: Tổng trọng số: 4·5 + 10·15 + 6·25 = 20 + 150 + 150 = 320.\nBước 3: Giá trị trung bình xấp xỉ: 320 / 20 = 16."
  },
  {
    "id": "M9_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố",
    "category": "theory",
    "difficulty": "easy",
    "question": "Xác suất của một biến cố A bất kì luôn thỏa mãn bất đẳng thức nào sau đây?",
    "options": [
      "0 ≤ P(A) ≤ 1",
      "-1 ≤ P(A) ≤ 1",
      "P(A) ≥ 0",
      "P(A) > 1"
    ],
    "correctIndex": 0,
    "hint": "Biến cố không thể có xác suất 0, biến cố chắc chắn có xác suất 1.",
    "explanation": "Bước 1: Xác suất cổ điển P(A) = n(A) / n(Ω) với 0 ≤ n(A) ≤ n(Ω).\nBước 2: Chia cả ba vế cho n(Ω) > 0.\nBước 3: Ta được 0 ≤ P(A) ≤ 1."
  },
  {
    "id": "M9_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố",
    "category": "application",
    "difficulty": "easy",
    "question": "Gieo một đồng xu cân đối 2 lần liên tiếp. Số phần tử của không gian mẫu Ω là:",
    "options": [
      "3",
      "2",
      "4",
      "6"
    ],
    "correctIndex": 2,
    "hint": "Liệt kê các cặp kết quả (S; S), (S; N), (N; S), (N; N).",
    "explanation": "Bước 1: Mỗi lần gieo đồng xu có 2 kết quả: Sấp (S) hoặc Ngửa (N).\nBước 2: Không gian mẫu Ω = {(S; S), (S; N), (N; S), (N; N)}.\nBước 3: Vậy n(Ω) = 4."
  },
  {
    "id": "M9_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố",
    "category": "application",
    "difficulty": "easy",
    "question": "Gieo một con xúc xắc cân đối đồng chất một lần. Xác suất để mặt xuất hiện có số chấm là số chẵn bằng:",
    "options": [
      "2/3",
      "1/6",
      "1/2",
      "1/3"
    ],
    "correctIndex": 2,
    "hint": "Các mặt số chẵn là {2; 4; 6} trong tổng số 6 mặt.",
    "explanation": "Bước 1: Không gian mẫu Ω = {1; 2; 3; 4; 5; 6} nên n(Ω) = 6.\nBước 2: Biến cố A (ra số chẵn) gồm {2; 4; 6} nên n(A) = 3.\nBước 3: Xác suất P(A) = 3 / 6 = 1/2."
  },
  {
    "id": "M9_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố",
    "category": "application",
    "difficulty": "medium",
    "question": "Gieo một đồng xu cân đối 2 lần. Xác suất của biến cố 'có ít nhất một lần xuất hiện mặt ngửa' là:",
    "options": [
      "3/4",
      "2/3",
      "1/2",
      "1/4"
    ],
    "correctIndex": 0,
    "hint": "Kết quả thuận lợi: (N; N), (N; S), (S; N).",
    "explanation": "Bước 1: Không gian mẫu có 4 phần tử đồng khả năng: {(S; S), (S; N), (N; S), (N; N)}.\nBước 2: Biến cố 'ít nhất 1 mặt ngửa' gồm 3 kết quả: (S; N), (N; S), (N; N).\nBước 3: Xác suất cần tìm là P = 3/4."
  },
  {
    "id": "M9_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hộp có 5 viên bi đỏ, 3 viên bi xanh và 2 viên bi vàng cùng kích thước. Lấy ngẫu nhiên 1 viên bi. Xác suất lấy được bi xanh là:",
    "options": [
      "3/10",
      "1/2",
      "2/5",
      "1/3"
    ],
    "correctIndex": 0,
    "hint": "Tổng số bi là 5 + 3 + 2 = 10 viên.",
    "explanation": "Bước 1: Tổng số viên bi trong hộp là n(Ω) = 5 + 3 + 2 = 10.\nBước 2: Số kết quả thuận lợi (lấy được bi xanh) là 3.\nBước 3: Xác suất P = 3/10 (hay 0,3)."
  },
  {
    "id": "M9_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố",
    "category": "application",
    "difficulty": "medium",
    "question": "Rút ngẫu nhiên 1 thẻ từ hộp chứa 10 thẻ được đánh số từ 1 đến 10. Xác suất rút được thẻ ghi số nguyên tố là:",
    "options": [
      "3/10",
      "2/5",
      "1/2",
      "3/5"
    ],
    "correctIndex": 1,
    "hint": "Các số nguyên tố từ 1 đến 10 là: 2, 3, 5, 7 (chú ý 1 không phải số nguyên tố!).",
    "explanation": "Bước 1: Không gian mẫu n(Ω) = 10.\nBước 2: Các số nguyên tố trong {1; 2; ...; 10} là {2; 3; 5; 7} ⇒ có 4 kết quả thuận lợi.\nBước 3: Xác suất P = 4/10 = 2/5."
  },
  {
    "id": "M9_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố",
    "category": "application",
    "difficulty": "medium",
    "question": "Gieo 2 con xúc xắc cân đối đồng chất cùng một lúc. Số phần tử của không gian mẫu là:",
    "options": [
      "12",
      "24",
      "18",
      "36"
    ],
    "correctIndex": 3,
    "hint": "Mỗi con có 6 mặt nên có 6 × 6 cặp kết quả.",
    "explanation": "Bước 1: Con xúc xắc thứ nhất có 6 khả năng, con thứ hai có 6 khả năng.\nBước 2: Số cặp kết quả (a; b) với a, b ∈ {1; 2; 3; 4; 5; 6} là 6 · 6.\nBước 3: Vậy n(Ω) = 36."
  },
  {
    "id": "M9_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố",
    "category": "application",
    "difficulty": "medium",
    "question": "Gieo 2 con xúc xắc cân đối đồng chất. Xác suất để tổng số chấm trên hai mặt bằng 7 là:",
    "options": [
      "1/6",
      "5/36",
      "7/36",
      "1/9"
    ],
    "correctIndex": 0,
    "hint": "Liệt kê các cặp có tổng bằng 7: (1;6), (2;5), (3;4), (4;3), (5;2), (6;1).",
    "explanation": "Bước 1: Không gian mẫu có n(Ω) = 36 kết quả đồng khả năng.\nBước 2: Các cặp có tổng 7 là (1;6), (2;5), (3;4), (4;3), (5;2), (6;1) ⇒ n(A) = 6.\nBước 3: Xác suất P(A) = 6 / 36 = 1/6."
  },
  {
    "id": "M9_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Viết ngẫu nhiên một số tự nhiên có 2 chữ số từ các chữ số {1; 2; 3} (các chữ số có thể lặp lại). Xác suất để số viết ra là số chẵn bằng:",
    "options": [
      "4/9",
      "1/3",
      "2/3",
      "1/2"
    ],
    "correctIndex": 1,
    "hint": "Số có 2 chữ số từ {1; 2; 3} có 3 × 3 = 9 số; số chẵn có chữ số tận cùng là 2.",
    "explanation": "Bước 1: Không gian mẫu có 9 số: 11; 12; 13; 21; 22; 23; 31; 32; 33 ⇒ n(Ω) = 9.\nBước 2: Các số chẵn là 12; 22; 32 ⇒ n(A) = 3.\nBước 3: Xác suất P(A) = 3 / 9 = 1/3."
  },
  {
    "id": "M9_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Phép thử ngẫu nhiên, không gian mẫu và xác suất của biến cố",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ một nhóm gồm 2 nam (A, B) và 2 nữ (C, D), chọn ngẫu nhiên 2 bạn làm trực nhật. Xác suất để chọn được 1 nam và 1 nữ là:",
    "options": [
      "1/2",
      "2/3",
      "1/3",
      "3/4"
    ],
    "correctIndex": 1,
    "hint": "Liệt kê cả 6 cặp không phân biệt thứ tự: AB, AC, AD, BC, BD, CD.",
    "explanation": "Bước 1: Không gian mẫu gồm 6 cách chọn 2 bạn: {A,B}, {A,C}, {A,D}, {B,C}, {B,D}, {C,D}.\nBước 2: Các cặp gồm 1 nam và 1 nữ là: {A,C}, {A,D}, {B,C}, {B,D} ⇒ 4 cặp.\nBước 3: Xác suất P = 4 / 6 = 2/3."
  },
  {
    "id": "M9_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập và kiểm tra cuối học kì 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Một hình trụ có bán kính đáy R = 2 cm, chiều cao h = 7 cm. Thể tích hình trụ là:",
    "options": [
      "28 cm³",
      "14π cm³",
      "56π cm³",
      "28π cm³"
    ],
    "correctIndex": 3,
    "hint": "Dùng công thức V = πR²h.",
    "explanation": "Bước 1: Ghi công thức V = πR²h.\nBước 2: Thay R = 2, h = 7: V = π · 2² · 7 = 4π · 7.\nBước 3: Kết quả: V = 28π (cm³)."
  },
  {
    "id": "M9_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập và kiểm tra cuối học kì 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Gieo một con xúc xắc cân đối một lần. Xác suất để xuất hiện mặt có số chấm lớn hơn 4 là:",
    "options": [
      "1/2",
      "2/3",
      "1/6",
      "1/3"
    ],
    "correctIndex": 3,
    "hint": "Các mặt lớn hơn 4 là {5; 6}.",
    "explanation": "Bước 1: Không gian mẫu Ω = {1; 2; 3; 4; 5; 6} ⇒ n(Ω) = 6.\nBước 2: Biến cố A = {5; 6} ⇒ n(A) = 2.\nBước 3: Xác suất P(A) = 2 / 6 = 1/3."
  },
  {
    "id": "M9_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập và kiểm tra cuối học kì 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Một hình cầu có bán kính R = 6 cm. Diện tích mặt cầu là:",
    "options": [
      "288π cm²",
      "144π cm²",
      "36π cm²",
      "72π cm²"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng công thức S = 4πR².",
    "explanation": "Bước 1: Ghi công thức diện tích mặt cầu: S = 4πR².\nBước 2: Thay R = 6 cm: S = 4π · 6² = 4π · 36.\nBước 3: Tính được S = 144π (cm²)."
  },
  {
    "id": "M9_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập và kiểm tra cuối học kì 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tập nghiệm của phương trình 3x² - 7x + 2 = 0 là:",
    "options": [
      "{-2; -1/3}",
      "{2; -1/3}",
      "{2; 1/3}",
      "{1; 2/3}"
    ],
    "correctIndex": 2,
    "hint": "Tính ∆ = 49 - 24 = 25.",
    "explanation": "Bước 1: Với a = 3, b = -7, c = 2: ∆ = (-7)² - 4 · 3 · 2 = 49 - 24 = 25 ⇒ √∆ = 5.\nBước 2: x₁ = (7 + 5) / 6 = 2; x₂ = (7 - 5) / 6 = 2/6 = 1/3.\nBước 3: Vậy tập nghiệm là {2; 1/3}."
  },
  {
    "id": "M9_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập và kiểm tra cuối học kì 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho bảng tần số ghép nhóm của 50 học sinh có 4 nhóm; tần số tương đối của 3 nhóm đầu là 18%, 32%, 26%. Tần số của nhóm thứ tư là:",
    "options": [
      "14",
      "10",
      "12",
      "24"
    ],
    "correctIndex": 2,
    "hint": "Tìm tỉ lệ nhóm 4 rồi nhân với cỡ mẫu 50.",
    "explanation": "Bước 1: Tần số tương đối nhóm 4 là: 100% - (18% + 32% + 26%) = 24%.\nBước 2: Tần số của nhóm 4 là: m₄ = 50 · 24% = 50 · 0,24.\nBước 3: Tính được m₄ = 12 học sinh."
  },
  {
    "id": "M9_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập và kiểm tra cuối học kì 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một hình nón có đường kính đáy 10 cm và chiều cao 12 cm. Diện tích xung quanh hình nón là:",
    "options": [
      "60π cm²",
      "65π cm²",
      "130π cm²",
      "120π cm²"
    ],
    "correctIndex": 1,
    "hint": "Tính R = 5 cm, rồi l = √(5² + 12²) = 13 cm.",
    "explanation": "Bước 1: Bán kính đáy R = 10 / 2 = 5 (cm). Đường sinh l = √(5² + 12²) = √169 = 13 (cm).\nBước 2: Diện tích xung quanh: Sxq = πRl = π · 5 · 13.\nBước 3: Kết quả: Sxq = 65π (cm²)."
  },
  {
    "id": "M9_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập và kiểm tra cuối học kì 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho tứ giác EFGH nội tiếp đường tròn (O), biết góc EHG = 112°. Số đo góc EFG là:",
    "options": [
      "56°",
      "112°",
      "78°",
      "68°"
    ],
    "correctIndex": 3,
    "hint": "Hai góc đối nhau EHG và EFG có tổng bằng 180°.",
    "explanation": "Bước 1: Trong tứ giác nội tiếp EFGH, hai góc đối ∠EHG và ∠EFG bù nhau.\nBước 2: Ta có ∠EFG = 180° - ∠EHG = 180° - 112°.\nBước 3: Suy ra ∠EFG = 68°."
  },
  {
    "id": "M9_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập và kiểm tra cuối học kì 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho parabol (P): y = -x² và đường thẳng (d): y = -x - 2. Tọa độ hai giao điểm là:",
    "options": [
      "(1; 1) và (2; -4)",
      "(1; -1) và (-2; -4)",
      "(-1; 1) và (2; 4)",
      "(-1; -1) và (2; -4)"
    ],
    "correctIndex": 3,
    "hint": "Giải phương trình hoành độ -x² = -x - 2 ⇔ x² - x - 2 = 0.",
    "explanation": "Bước 1: Lập phương trình hoành độ: -x² = -x - 2 ⇔ x² - x - 2 = 0.\nBước 2: Giải được x₁ = -1 (⇒ y₁ = -(-1)² = -1) và x₂ = 2 (⇒ y₂ = -2² = -4).\nBước 3: Vậy hai giao điểm là (-1; -1) và (2; -4)."
  },
  {
    "id": "M9_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập và kiểm tra cuối học kì 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Gieo hai con xúc xắc cân đối. Xác suất để số chấm trên hai con xúc xắc giống nhau (ra đôi) là:",
    "options": [
      "1/12",
      "1/36",
      "1/6",
      "1/3"
    ],
    "correctIndex": 2,
    "hint": "Có 6 trường hợp đôi: (1;1), (2;2), (3;3), (4;4), (5;5), (6;6).",
    "explanation": "Bước 1: Không gian mẫu có n(Ω) = 6 · 6 = 36 kết quả đồng khả năng.\nBước 2: Số kết quả ra đôi (a = b) là 6: (1;1), (2;2), (3;3), (4;4), (5;5), (6;6).\nBước 3: Xác suất P = 6 / 36 = 1/6."
  },
  {
    "id": "M9_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập và kiểm tra cuối học kì 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một hộp chứa 1 quả bóng rổ hình cầu vừa khít bên trong một hình trụ có chiều cao bằng đường kính đáy 2R. Tỉ số thể tích V_cầu / V_trụ bằng:",
    "options": [
      "2/3",
      "1/2",
      "1/3",
      "3/4"
    ],
    "correctIndex": 0,
    "hint": "Thay h = 2R vào V_trụ = πR²h = 2πR³ rồi chia V_cầu cho V_trụ.",
    "explanation": "Bước 1: Thể tích hình cầu: V_cầu = (4/3)πR³.\nBước 2: Thể tích hình trụ nội tiếp/ngoại tiếp (h = 2R): V_trụ = πR²(2R) = 2πR³.\nBước 3: Tỉ số V_cầu / V_trụ = ((4/3)πR³) / (2πR³) = 2/3."
  },
  {
    "id": "M9_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Rút gọn biểu thức K = √(20) - 2√(45) + 3√(5):",
    "options": [
      "5√5",
      "-3√5",
      "√5",
      "-√5"
    ],
    "correctIndex": 3,
    "hint": "Đưa thừa số ra ngoài dấu căn theo √5.",
    "explanation": "Bước 1: Phân tích: √20 = 2√5; √45 = 3√5.\nBước 2: Thay vào K: K = 2√5 - 2(3√5) + 3√5 = 2√5 - 6√5 + 3√5.\nBước 3: Thu gọn: (2 - 6 + 3)√5 = -√5."
  },
  {
    "id": "M9_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nghiệm (x; y) của hệ phương trình { 3x - y = 5 ; x + y = 7 } là:",
    "options": [
      "(3; 2)",
      "(4; 3)",
      "(2; 5)",
      "(3; 4)"
    ],
    "correctIndex": 3,
    "hint": "Cộng hai phương trình vế theo vế để khử y.",
    "explanation": "Bước 1: Cộng hai phương trình: 4x = 12 ⇒ x = 3.\nBước 2: Thay x = 3 vào x + y = 7 ⇒ y = 4.\nBước 3: Vậy nghiệm là (3; 4)."
  },
  {
    "id": "M9_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Giải bất phương trình (2x - 3) / 3 > 1:",
    "options": [
      "x ≥ 3",
      "x > 2",
      "x < 3",
      "x > 3"
    ],
    "correctIndex": 3,
    "hint": "Nhân cả hai vế với 3 rồi giải bậc nhất.",
    "explanation": "Bước 1: Nhân hai vế với 3 > 0: 2x - 3 > 3.\nBước 2: Chuyển vế: 2x > 6.\nBước 3: Chia hai vế cho 2: x > 3."
  },
  {
    "id": "M9_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho biểu thức P = (√x / (√x + 2) + 2 / (√x + 2)) với x ≥ 0. Giá trị của P luôn bằng:",
    "options": [
      "2",
      "0",
      "1",
      "√x"
    ],
    "correctIndex": 2,
    "hint": "Hai phân thức có cùng mẫu số (√x + 2).",
    "explanation": "Bước 1: Cộng hai tử thức cùng mẫu: P = (√x + 2) / (√x + 2).\nBước 2: Với mọi x ≥ 0 thì mẫu số √x + 2 ≥ 2 > 0.\nBước 3: Rút gọn ta được P = 1."
  },
  {
    "id": "M9_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho phương trình x² - 8x + 7 = 0 có hai nghiệm x₁, x₂. Giá trị của biểu thức T = x₁²x₂ + x₁x₂² bằng:",
    "options": [
      "64",
      "56",
      "49",
      "15"
    ],
    "correctIndex": 1,
    "hint": "Đặt nhân tử chung x₁x₂(x₁ + x₂).",
    "explanation": "Bước 1: Theo Vi-ét: x₁ + x₂ = 8 và x₁x₂ = 7 (vì a + b + c = 0).\nBước 2: Biến đổi: T = x₁x₂(x₁ + x₂).\nBước 3: Thay số: T = 7 · 8 = 56."
  },
  {
    "id": "M9_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Từ nóc một tòa nhà cao 30 m, người ta nhìn thấy một ô tô đỗ trên mặt đường dưới góc hạ 30°. Khoảng cách từ ô tô đến chân tòa nhà là:",
    "options": [
      "30√3 m",
      "60 m",
      "10√3 m",
      "15√3 m"
    ],
    "correctIndex": 0,
    "hint": "Khoảng cách d = 30 · cot 30°.",
    "explanation": "Bước 1: Góc hạ 30° bằng góc nâng nhìn từ ô tô lên nóc nhà (hai góc so le trong).\nBước 2: Trong tam giác vuông, chiều cao 30 m đối diện góc 30° nên d = 30 · cot 30°.\nBước 3: Thay cot 30° = √3 ta được d = 30√3 (m)."
  },
  {
    "id": "M9_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một mảnh vườn hình chữ nhật có chiều dài hơn chiều rộng 5 m và diện tích 150 m². Chu vi của mảnh vườn là:",
    "options": [
      "60 m",
      "25 m",
      "45 m",
      "50 m"
    ],
    "correctIndex": 3,
    "hint": "Giải x(x + 5) = 150 để tìm hai cạnh.",
    "explanation": "Bước 1: Gọi chiều rộng là x (m, x > 0), chiều dài là x + 5. Phương trình: x(x + 5) = 150 ⇔ x² + 5x - 150 = 0.\nBước 2: Giải được x = 10 (nhận), chiều dài là 15 m.\nBước 3: Chu vi là 2 · (10 + 15) = 50 (m)."
  },
  {
    "id": "M9_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một hộp chứa 4 thẻ vàng, 6 thẻ xanh cùng loại. Rút ngẫu nhiên 1 thẻ. Xác suất rút được thẻ vàng là:",
    "options": [
      "1/4",
      "3/5",
      "2/5",
      "1/2"
    ],
    "correctIndex": 2,
    "hint": "Tổng số thẻ là 4 + 6 = 10.",
    "explanation": "Bước 1: Không gian mẫu có n(Ω) = 4 + 6 = 10.\nBước 2: Có 4 kết quả thuận lợi (thẻ vàng).\nBước 3: Xác suất P = 4/10 = 2/5."
  },
  {
    "id": "M9_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho đường tròn (O; 6 cm), dây AB dài 6√3 cm. Số đo góc ở tâm AOB bằng:",
    "options": [
      "60°",
      "120°",
      "90°",
      "150°"
    ],
    "correctIndex": 1,
    "hint": "Hạ OH ⊥ AB ⇒ HA = 3√3 cm, tính sin(∠AOH) = HA / OA.",
    "explanation": "Bước 1: Kẻ OH ⊥ AB tại H ⇒ H là trung điểm AB ⇒ HA = 3√3 (cm).\nBước 2: Trong tam giác vuông OHA: sin(∠AOH) = HA / OA = (3√3) / 6 = √3 / 2 ⇒ ∠AOH = 60°.\nBước 3: Vì ΔOAB cân tại O nên ∠AOB = 2 · ∠AOH = 120°."
  },
  {
    "id": "M9_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tìm m để phương trình x² - 4x + m - 1 = 0 có hai nghiệm phân biệt x₁, x₂ thỏa mãn x₁² + x₂² = 10:",
    "options": [
      "m = 2",
      "m = 3",
      "m = 5",
      "m = 4"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng S² - 2P = 10 với S = 4, P = m - 1.",
    "explanation": "Bước 1: Điều kiện có hai nghiệm phân biệt: ∆' = 4 - (m - 1) = 5 - m > 0 ⇔ m < 5.\nBước 2: Theo Vi-ét: S = 4, P = m - 1. Ta có 4² - 2(m - 1) = 10 ⇔ 16 - 2m + 2 = 10 ⇔ 2m = 8.\nBước 3: Giải ra m = 4 (thỏa mãn m < 5)."
  },
  {
    "id": "M9_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Điều kiện xác định của biểu thức M = √(10 - 2x) + 1 / (x - 1) là:",
    "options": [
      "x ≥ 5 và x ≠ 1",
      "x < 5 và x ≠ 1",
      "x ≤ 5 và x ≠ 1",
      "x ≤ 5"
    ],
    "correctIndex": 2,
    "hint": "Kết hợp hai điều kiện: biểu thức trong căn ≥ 0 và mẫu thức ≠ 0.",
    "explanation": "Bước 1: Căn thức xác định khi 10 - 2x ≥ 0 ⇔ 2x ≤ 10 ⇔ x ≤ 5.\nBước 2: Phân thức xác định khi x - 1 ≠ 0 ⇔ x ≠ 1.\nBước 3: Kết hợp lại ta được x ≤ 5 và x ≠ 1."
  },
  {
    "id": "M9_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cho parabol (P): y = (1/2)x². Giá trị của hàm số tại x = -4 là:",
    "options": [
      "16",
      "4",
      "8",
      "-8"
    ],
    "correctIndex": 2,
    "hint": "Chú ý (-4)² = 16 dương.",
    "explanation": "Bước 1: Thay x = -4 vào công thức y = (1/2)x².\nBước 2: Tính y = (1/2) · (-4)² = (1/2) · 16.\nBước 3: Kết quả: y = 8."
  },
  {
    "id": "M9_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Hệ phương trình { x + 2y = 8 ; 2x - y = 1 } có nghiệm (x; y) là:",
    "options": [
      "(4; 2)",
      "(1; 3)",
      "(3; 2)",
      "(2; 3)"
    ],
    "correctIndex": 3,
    "hint": "Nhân phương trình thứ hai với 2 rồi cộng với phương trình thứ nhất.",
    "explanation": "Bước 1: Nhân phương trình (2) với 2: 4x - 2y = 2.\nBước 2: Cộng với phương trình (1): 5x = 10 ⇒ x = 2.\nBước 3: Thay x = 2 vào (2): 4 - y = 1 ⇒ y = 3. Nghiệm là (2; 3)."
  },
  {
    "id": "M9_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong một đợt khảo sát 25 học sinh về điểm thi thử Toán, có 5 học sinh đạt điểm 9. Tần số tương đối của điểm 9 là:",
    "options": [
      "5%",
      "20%",
      "15%",
      "25%"
    ],
    "correctIndex": 1,
    "hint": "f = (5 / 25) · 100%.",
    "explanation": "Bước 1: Cỡ mẫu N = 25, tần số của điểm 9 là m = 5.\nBước 2: Tính tỉ số: 5 / 25 = 0,2.\nBước 3: Đổi sang phần trăm ta được f = 20%."
  },
  {
    "id": "M9_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một ly kem hình nón có bán kính miệng 3 cm và chiều cao 10 cm. Thể tích phần bên trong ly kem là:",
    "options": [
      "90π cm³",
      "60π cm³",
      "15π cm³",
      "30π cm³"
    ],
    "correctIndex": 3,
    "hint": "Dùng công thức V = (1/3)πR²h.",
    "explanation": "Bước 1: Ghi công thức thể tích hình nón: V = (1/3)πR²h.\nBước 2: Thay R = 3, h = 10: V = (1/3) · π · 9 · 10.\nBước 3: Tính được V = 30π (cm³)."
  },
  {
    "id": "M9_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho đường tròn (O) có đường kính AB. Điểm C thuộc đường tròn sao cho ∠CAB = 35°. Số đo góc CBA là:",
    "options": [
      "35°",
      "70°",
      "55°",
      "145°"
    ],
    "correctIndex": 2,
    "hint": "Góc ACB chắn nửa đường tròn nên ∠ACB = 90°.",
    "explanation": "Bước 1: Vì AB là đường kính và C ∈ (O) nên góc nội tiếp ∠ACB = 90°.\nBước 2: Trong tam giác vuông ABC, hai góc nhọn phụ nhau: ∠CAB + ∠CBA = 90°.\nBước 3: Suy ra ∠CBA = 90° - 35° = 55°."
  },
  {
    "id": "M9_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một người đi xe đạp từ A đến B cách nhau 24 km. Khi đi từ B trở về A, người đó tăng vận tốc thêm 4 km/h nên thời gian về ít hơn thời gian đi 1 giờ. Vận tốc lúc đi của người đó là:",
    "options": [
      "10 km/h",
      "8 km/h",
      "12 km/h",
      "6 km/h"
    ],
    "correctIndex": 1,
    "hint": "Lập phương trình 24/v - 24/(v + 4) = 1.",
    "explanation": "Bước 1: Gọi vận tốc lúc đi là v (km/h, v > 0). Phương trình: 24/v - 24/(v + 4) = 1.\nBước 2: Quy đồng khử mẫu: 24(v + 4) - 24v = v(v + 4) ⇔ v² + 4v - 96 = 0.\nBước 3: Giải được v = 8 (nhận) hoặc v = -12 (loại). Vậy vận tốc lúc đi là 8 km/h."
  },
  {
    "id": "M9_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Gieo ngẫu nhiên một con xúc xắc cân đối. Xác suất để mặt xuất hiện có số chấm là ước của 6 bằng:",
    "options": [
      "1/2",
      "2/3",
      "1/3",
      "5/6"
    ],
    "correctIndex": 1,
    "hint": "Các ước dương của 6 gồm {1; 2; 3; 6}.",
    "explanation": "Bước 1: Không gian mẫu Ω = {1; 2; 3; 4; 5; 6} ⇒ n(Ω) = 6.\nBước 2: Các ước của 6 trong Ω là {1; 2; 3; 6} ⇒ n(A) = 4.\nBước 3: Xác suất P(A) = 4 / 6 = 2/3."
  },
  {
    "id": "M9_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho phương trình x² - 5x + 6 = 0 có hai nghiệm phân biệt x₁, x₂. Giá trị của biểu thức E = 1 / x₁² + 1 / x₂² là:",
    "options": [
      "1/3",
      "13/36",
      "5/12",
      "25/36"
    ],
    "correctIndex": 1,
    "hint": "Quy đồng E = (x₁² + x₂²) / (x₁x₂)² rồi thay S = 5, P = 6.",
    "explanation": "Bước 1: Theo Vi-ét: S = x₁ + x₂ = 5 và P = x₁x₂ = 6 (∆ = 25 - 24 = 1 > 0).\nBước 2: Tính tử số: x₁² + x₂² = S² - 2P = 25 - 12 = 13. Mẫu số: P² = 6² = 36.\nBước 3: Vậy E = 13/36."
  },
  {
    "id": "M9_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề thi tuyển sinh vào lớp 10 - Đề tổng hợp số 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho x ≥ 0, giá trị nhỏ nhất của biểu thức F = (x + 16) / (√x + 3) là:",
    "options": [
      "16/3",
      "5",
      "4",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Chia hoặc viết x + 16 = (x - 9) + 25 = (√x - 3)(√x + 3) + 25 rồi áp dụng AM-GM.",
    "explanation": "Bước 1: Biến đổi: x + 16 = (x - 9) + 25 = (√x - 3)(√x + 3) + 25.\nBước 2: Suy ra F = (√x - 3) + 25/(√x + 3) = [(√x + 3) + 25/(√x + 3)] - 6.\nBước 3: Áp dụng AM-GM cho hai số dương: (√x + 3) + 25/(√x + 3) ≥ 2√25 = 10 ⇒ F ≥ 10 - 6 = 4. Dấu '=' xảy ra khi √x + 3 = 5 ⇔ x = 4."
  }
];

export const getQuestionsByWeekMath9 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_MATH9.filter(q => q.week === num);
};

export const getFilteredQuestionsMath9 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_MATH9];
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
