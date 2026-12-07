// Toán 12 - Bài tập theo cấu trúc đề thi tốt nghiệp THPT: Đúng/Sai (4 ý a,b,c,d) và Trả lời ngắn.
// Mỗi tuần: 2 câu đúng/sai + 2 câu trả lời ngắn. Tệp này được sinh tự động từ nguồn soạn câu hỏi; xem src/utils/questionTypes.js cho cách chấm.
export const EXAM_FORMAT_MATH12 = [
  {
    "id": "M12X_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Xét tính đơn điệu của hàm số bậc ba",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hàm số y = x³ − 3x² − 9x + 5 có đồ thị (C). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hàm số nghịch biến trên khoảng (−1; 3).",
      "Hàm số đồng biến trên khoảng (−1; +∞).",
      "Giá trị của hàm số tại x = 4 lớn hơn giá trị của hàm số tại x = 2.",
      "Độ dài lớn nhất của một khoảng (a; b) mà hàm số nghịch biến trên đó bằng 4."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Tính y', lập bảng xét dấu rồi đối chiếu từng khoảng với dấu của y'; với ý so sánh giá trị hãy tính trực tiếp y(4) và y(2).",
    "explanation": "Bước 1: Tập xác định ℝ. Ta có y' = 3x² − 6x − 9 = 3(x + 1)(x − 3). Do đó y' = 0 khi x = −1 hoặc x = 3; y' > 0 trên (−∞; −1) và (3; +∞); y' < 0 trên (−1; 3).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì y' < 0 trên (−1; 3) nên hàm số nghịch biến trên khoảng này.\nÝ b) SAI vì trên (−1; 3) hàm số nghịch biến, chỉ đồng biến trên (3; +∞); khoảng (−1; +∞) chứa cả hai phần có tính đơn điệu trái ngược nhau.\nÝ c) ĐÚNG vì y(4) = 64 − 48 − 36 + 5 = −15 và y(2) = 8 − 12 − 18 + 5 = −17, mà −15 > −17.\nÝ d) ĐÚNG vì khoảng nghịch biến lớn nhất là (−1; 3) có độ dài 3 − (−1) = 4; mọi khoảng (a; b) nằm trong đó có b − a ≤ 4, còn khoảng chứa điểm x = −1 hoặc x = 3 ở bên trong thì y' đổi dấu nên không nghịch biến.\nMẹo: Đơn điệu chỉ phụ thuộc dấu của y' trên cả khoảng; khoảng chứa nghiệm của y' mà y' đổi dấu qua đó thì hàm số không đơn điệu trên khoảng ấy."
  },
  {
    "id": "M12X_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính đơn điệu của hàm số bậc ba chứa tham số m",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho hàm số y = x³ + 3x² + mx + 2 với m là tham số thực. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Đạo hàm của hàm số là y' = 3x² + 6x + m.",
      "Với m = 3, hàm số đồng biến trên ℝ.",
      "Hàm số đồng biến trên ℝ khi và chỉ khi m > 3.",
      "Khoảng nghịch biến của hàm số có độ dài bằng 2 khi và chỉ khi m = 0."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Dùng điều kiện y' ≥ 0 với mọi x (Δ' ≤ 0) và chú ý trường hợp y' chỉ bằng 0 tại hữu hạn điểm; với ý cuối dùng hiệu hai nghiệm của y' = 0.",
    "explanation": "Bước 1: y' = 3x² + 6x + m là tam thức bậc hai có hệ số a = 3 > 0 và biệt thức rút gọn Δ' = 9 − 3m. Hàm số đồng biến trên ℝ khi y' ≥ 0 với mọi x (dấu bằng chỉ xảy ra tại hữu hạn điểm).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì (x³)' = 3x², (3x²)' = 6x, (mx)' = m, hằng số có đạo hàm 0.\nÝ b) ĐÚNG vì với m = 3 thì y' = 3x² + 6x + 3 = 3(x + 1)² ≥ 0, chỉ bằng 0 tại x = −1 nên hàm số đồng biến trên ℝ.\nÝ c) SAI vì điều kiện đúng là Δ' ≤ 0 ⇔ 9 − 3m ≤ 0 ⇔ m ≥ 3 (kể cả m = 3 như ý b), không phải m > 3.\nÝ d) ĐÚNG vì khi m < 3, y' có hai nghiệm x₁, x₂ với |x₁ − x₂| = √Δ / |a| = √(36 − 12m) / 3. Cho bằng 2 suy ra 36 − 12m = 36 nên m = 0 (thoả m < 3).\nMẹo: Với hàm bậc ba, có dấu bằng (Δ' = 0) vẫn đồng biến trên ℝ; khoảng nghịch biến chính là khoảng giữa hai nghiệm của y'."
  },
  {
    "id": "M12X_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Hàm phân thức đồng biến trên khoảng chứa tham số",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Có bao nhiêu giá trị nguyên của tham số m để hàm số y = (x + 2)/(x + 3m) đồng biến trên khoảng (−∞; −12)?",
    "answer": "4",
    "hint": "Hàm phân thức đồng biến khi tử số của y' dương, đồng thời nghiệm x = −3m của mẫu phải nằm ngoài khoảng đang xét.",
    "explanation": "Bước 1: Tập xác định x ≠ −3m. Ta có y' = (1·3m − 2·1)/(x + 3m)² = (3m − 2)/(x + 3m)².\nBước 2: Để hàm số đồng biến trên (−∞; −12) cần hai điều kiện: (i) 3m − 2 > 0 ⇔ m > 2/3; (ii) khoảng (−∞; −12) nằm trong tập xác định, tức −3m ∉ (−∞; −12) ⇔ −3m ≥ −12 ⇔ m ≤ 4.\nBước 3: Kết hợp 2/3 < m ≤ 4 và m nguyên ta được m ∈ {1; 2; 3; 4}, tức có 4 giá trị.\nKiểm tra: với m = 4 thì y = (x + 2)/(x + 12) có tiệm cận đứng x = −12, khoảng (−∞; −12) vẫn nằm trong một khoảng xác định nên thoả mãn; với m = 5 thì x = −15 thuộc khoảng nên loại.\nLỗi thường gặp: quên điều kiện nghiệm của mẫu phải nằm ngoài khoảng (chỉ giải 3m − 2 > 0) hoặc loại nhầm giá trị biên m = 4.\nĐáp số: 4"
  },
  {
    "id": "M12X_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính đơn điệu của hàm bậc ba chứa tham số trên khoảng",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Có bao nhiêu giá trị nguyên của tham số m thuộc đoạn [−5; 5] để hàm số y = 2x³ − 3(2m + 1)x² + 6m(m + 1)x + 1 đồng biến trên khoảng (2; +∞)?",
    "answer": "7",
    "hint": "Phân tích y' thành tích hai nhân tử bậc nhất theo x rồi xét dấu y' để tìm các khoảng đồng biến, sau đó so sánh với khoảng (2; +∞).",
    "explanation": "Bước 1: Tính y' = 6x² − 6(2m + 1)x + 6m(m + 1) = 6[x² − (2m + 1)x + m(m + 1)] = 6(x − m)(x − m − 1). Hai nghiệm là x = m và x = m + 1 (m < m + 1).\nBước 2: Vì hệ số của x² dương nên y' > 0 trên (−∞; m) và (m + 1; +∞), y' < 0 trên (m; m + 1). Hàm số đồng biến trên (2; +∞) khi và chỉ khi (2; +∞) ⊂ (m + 1; +∞), tức m + 1 ≤ 2 ⇔ m ≤ 1.\nBước 3: Kết hợp m ∈ [−5; 5], m nguyên và m ≤ 1 ta được m ∈ {−5; −4; −3; −2; −1; 0; 1}, tức 7 giá trị.\nKiểm tra: m = 1 cho các nghiệm 1 và 2, khi đó y' > 0 trên (2; +∞) nên thoả mãn; m = 2 cho nghiệm 2 và 3, y' < 0 trên (2; 3) nên loại.\nLỗi thường gặp: chọn thiếu giá trị biên m = 1 hoặc quên rằng khoảng (−∞; m) cũng là khoảng đồng biến nhưng không chứa (2; +∞) khi m < 2.\nĐáp số: 7"
  },
  {
    "id": "M12X_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cực trị của hàm trùng phương",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hàm số y = x⁴ − 2x² − 3 có đồ thị (C). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Đồ thị hàm số có ba điểm cực trị.",
      "Hàm số đạt cực đại tại x = 1.",
      "Giá trị cực tiểu của hàm số bằng −4.",
      "Ba điểm cực trị của đồ thị là ba đỉnh của một tam giác vuông cân."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Giải y' = 0 rồi lập bảng biến thiên; ở ý cuối hãy tìm tọa độ ba điểm cực trị và so sánh độ dài các cạnh.",
    "explanation": "Bước 1: y' = 4x³ − 4x = 4x(x − 1)(x + 1) có ba nghiệm x = −1, 0, 1 và đổi dấu qua cả ba nghiệm. Bảng biến thiên: y' < 0 trên (−∞; −1), y' > 0 trên (−1; 0), y' < 0 trên (0; 1), y' > 0 trên (1; +∞).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì y' đổi dấu tại cả ba điểm x = −1, 0, 1 nên đồ thị có ba điểm cực trị.\nÝ b) SAI vì x = 1 là điểm cực tiểu (y' đổi dấu từ âm sang dương); điểm cực đại duy nhất là x = 0.\nÝ c) ĐÚNG vì y(±1) = 1 − 2 − 3 = −4, đó là giá trị cực tiểu (còn giá trị cực đại y(0) = −3).\nÝ d) ĐÚNG vì ba điểm cực trị là A(0; −3), B(1; −4), C(−1; −4) có AB² = 1 + 1 = 2, AC² = 2, BC² = 4. Ta có AB = AC và AB² + AC² = BC² nên tam giác ABC vuông cân tại A.\nMẹo: Hàm trùng phương có hệ số a và b trái dấu thì có ba cực trị, các điểm cực trị tạo thành tam giác cân tại đỉnh nằm trên trục tung."
  },
  {
    "id": "M12X_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Cực trị hàm bậc ba chứa tham số m",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho hàm số y = x³ − 3x² + m, trong đó m là tham số thực. Gọi A, B lần lượt là hai điểm cực trị của đồ thị hàm số (A có hoành độ nhỏ hơn). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hàm số đạt cực đại tại x = 0 và đạt cực tiểu tại x = 2.",
      "Khoảng cách giữa hai điểm cực trị A và B bằng 2√5.",
      "Đồ thị hàm số cắt trục hoành tại ba điểm phân biệt khi và chỉ khi −4 < m < 0.",
      "Hai điểm cực trị của đồ thị cách đều gốc tọa độ O khi và chỉ khi m = 2."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tìm tọa độ A, B theo m rồi dùng công thức khoảng cách; với ý ba hãy đặt f(x) = x³ − 3x² và so sánh −m với giá trị cực đại, cực tiểu của f.",
    "explanation": "Bước 1: y' = 3x² − 6x = 3x(x − 2) nên x = 0 (y đổi dấu từ + sang −: cực đại) và x = 2 (từ − sang +: cực tiểu). Ta có A(0; m), B(2; m − 4).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì y' > 0 trên (−∞; 0), y' < 0 trên (0; 2), y' > 0 trên (2; +∞).\nÝ b) ĐÚNG vì AB = √(2² + 4²) = √20 = 2√5, không phụ thuộc m.\nÝ c) SAI vì x³ − 3x² + m = 0 ⇔ x³ − 3x² = −m; hàm f(x) = x³ − 3x² có cực đại 0 và cực tiểu −4 nên có ba nghiệm phân biệt khi −4 < −m < 0 ⇔ 0 < m < 4 (chứ không phải −4 < m < 0).\nÝ d) SAI vì OA = OB ⇔ m² = 4 + (m − 4)² ⇔ 8m = 20 ⇔ m = 5/2, không phải m = 2 (khi m = 2 ta có OA² = 4 còn OB² = 8).\nMẹo: Khi biện luận số giao điểm với trục hoành, tách tham số về một vế rồi so sánh với cực trị của hàm còn lại, nhớ đổi dấu m."
  },
  {
    "id": "M12X_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Xác định hệ số hàm bậc ba từ điều kiện cực trị",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Biết hàm số y = x³ + ax² + bx + c (a, b, c ∈ ℝ) đạt cực trị tại x = 1 và x = 3, đồng thời đồ thị đi qua điểm A(0; 2). Hiệu giữa giá trị cực đại và giá trị cực tiểu của hàm số bằng bao nhiêu?",
    "answer": "4",
    "hint": "Viết y' = 3(x − 1)(x − 3), đồng nhất hệ số để tìm a, b rồi dùng điểm A tìm c; sau đó tính y(1) và y(3).",
    "explanation": "Bước 1: Hàm số đạt cực trị tại x = 1 và x = 3 nên y' = 3x² + 2ax + b có hai nghiệm 1 và 3, tức y' = 3(x − 1)(x − 3) = 3x² − 12x + 9. Suy ra 2a = −12 và b = 9, do đó a = −6, b = 9.\nBước 2: Đồ thị đi qua A(0; 2) nên c = 2. Vậy y = x³ − 6x² + 9x + 2.\nBước 3: y' > 0 trên (−∞; 1), y' < 0 trên (1; 3), y' > 0 trên (3; +∞) nên x = 1 là điểm cực đại, x = 3 là điểm cực tiểu. y(1) = 1 − 6 + 9 + 2 = 6; y(3) = 27 − 54 + 27 + 2 = 2. Hiệu y_CĐ − y_CT = 6 − 2 = 4.\nKiểm tra: có thể dùng y'' = 6x − 12: y''(1) = −6 < 0 (cực đại), y''(3) = 6 > 0 (cực tiểu).\nLỗi thường gặp: nhầm điểm nào là cực đại, cực tiểu nên tính ngược hiệu thành −4, hoặc quên hệ số 3 của x² khi đồng nhất y'.\nĐáp số: 4"
  },
  {
    "id": "M12X_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Số điểm cực trị của hàm hợp g(x) = f(x²)",
    "category": "exam",
    "difficulty": "hard",
    "type": "short",
    "question": "Cho hàm số y = f(x) có đạo hàm f'(x) = x(x − 1)²(x − 2)(x + 3) với mọi x ∈ ℝ. Số điểm cực trị của hàm số g(x) = f(x²) là bao nhiêu?",
    "answer": "3",
    "hint": "Tính g'(x) = 2x·f'(x²) rồi phân tích thành tích các nhân tử; chỉ những nghiệm mà g' đổi dấu (bội lẻ) mới là điểm cực trị.",
    "explanation": "Bước 1: g'(x) = 2x·f'(x²). Thay t = x² vào f'(t) = t(t − 1)²(t − 2)(t + 3) ta được g'(x) = 2x·x²(x² − 1)²(x² − 2)(x² + 3) = 2x³(x² − 1)²(x² − 2)(x² + 3).\nBước 2: Xét các nhân tử: x³ đổi dấu tại x = 0 (bội 3, lẻ); (x² − 1)² = (x − 1)²(x + 1)² không đổi dấu tại x = ±1 (bội chẵn); x² − 2 đổi dấu tại x = ±√2 (bội 1); x² + 3 > 0 với mọi x nên không có ảnh hưởng.\nBước 3: g' đổi dấu tại x = 0, x = √2 và x = −√2, vậy g có 3 điểm cực trị.\nKiểm tra: các nghiệm x = ±1 làm g' = 0 nhưng g' không đổi dấu nên không phải cực trị.\nLỗi thường gặp: đếm cả nghiệm bội chẵn x = ±1 (được 5 điểm) hoặc quên nghiệm x = 0 do chỉ giải f'(x²) = 0.\nĐáp số: 3"
  },
  {
    "id": "M12X_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất, nhỏ nhất của hàm bậc ba trên đoạn",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hàm số f(x) = 2x³ − 3x² − 12x + 1 xác định trên đoạn [−2; 3]. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Phương trình f'(x) = 0 có hai nghiệm x = −1 và x = 2 cùng thuộc đoạn [−2; 3].",
      "Giá trị lớn nhất của f(x) trên đoạn [−2; 3] đạt được tại x = 3.",
      "Giá trị nhỏ nhất của f(x) trên đoạn [−2; 3] bằng −8.",
      "Phương trình f(x) = m có nghiệm thuộc đoạn [−2; 3] khi và chỉ khi −19 ≤ m ≤ 8."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Tính f' rồi tính giá trị của f tại hai đầu mút và tại các nghiệm của f' thuộc đoạn; ý cuối dùng tính liên tục của f để suy ra tập giá trị.",
    "explanation": "Bước 1: f'(x) = 6x² − 6x − 12 = 6(x + 1)(x − 2), có hai nghiệm x = −1 và x = 2 đều thuộc [−2; 3]. Ta tính f(−2) = −16 − 12 + 24 + 1 = −3; f(−1) = −2 − 3 + 12 + 1 = 8; f(2) = 16 − 12 − 24 + 1 = −19; f(3) = 54 − 27 − 36 + 1 = −8.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì f'(x) = 0 ⇔ x = −1 hoặc x = 2, cả hai thuộc đoạn [−2; 3].\nÝ b) SAI vì giá trị lớn nhất bằng 8 đạt tại x = −1, còn f(3) = −8 không phải lớn nhất.\nÝ c) SAI vì giá trị nhỏ nhất bằng −19 (tại x = 2); −8 chỉ là giá trị tại đầu mút x = 3.\nÝ d) ĐÚNG vì f liên tục trên [−2; 3] nên tập giá trị của f là đoạn [min; max] = [−19; 8]; phương trình f(x) = m có nghiệm khi và chỉ khi −19 ≤ m ≤ 8.\nMẹo: Trên đoạn [a; b] luôn so sánh đủ giá trị tại hai đầu mút và các điểm tới hạn trong đoạn trước khi kết luận GTLN, GTNN."
  },
  {
    "id": "M12X_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Bài toán tối ưu lợi nhuận trên đoạn",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một xưởng sản xuất mỗi tháng làm ra x tấn sản phẩm (0 ≤ x ≤ 12). Lợi nhuận thu được (đơn vị: triệu đồng) được mô hình hóa bởi hàm số P(x) = −x³ + 12x² + 60x − 100. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hàm số P(x) đồng biến trên đoạn [0; 12].",
      "Lợi nhuận lớn nhất đạt được khi sản xuất 10 tấn mỗi tháng.",
      "Khi sản xuất 12 tấn, lợi nhuận thấp hơn mức lợi nhuận lớn nhất đúng 100 triệu đồng.",
      "Có đúng hai mức sản lượng x thuộc đoạn [0; 12] cho lợi nhuận bằng 620 triệu đồng."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Tính P'(x) và lập bảng biến thiên trên [0; 12]; với ý cuối hãy phân tích P(x) − 620 thành nhân tử.",
    "explanation": "Bước 1: P'(x) = −3x² + 24x + 60 = −3(x − 10)(x + 2). Trên [0; 12]: P' > 0 khi 0 ≤ x < 10 và P' < 0 khi 10 < x ≤ 12. Ta có P(0) = −100, P(10) = −1000 + 1200 + 600 − 100 = 700, P(12) = −1728 + 1728 + 720 − 100 = 620.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì P' < 0 trên (10; 12] nên hàm số nghịch biến trên đoạn đó, không đồng biến trên cả [0; 12].\nÝ b) ĐÚNG vì P(10) = 700 lớn hơn P(0) = −100 và P(12) = 620, nên lợi nhuận lớn nhất đạt khi x = 10 tấn.\nÝ c) SAI vì chênh lệch là 700 − 620 = 80 triệu đồng, không phải 100 triệu.\nÝ d) ĐÚNG vì P(x) = 620 ⇔ −x³ + 12x² + 60x − 720 = 0 ⇔ (x − 12)(60 − x²) = 0 ⇔ x = 12 hoặc x = √60 ≈ 7,75; cả hai nghiệm đều thuộc [0; 12].\nMẹo: Với bài toán thực tế, kiểm tra điều kiện của biến và so sánh cả giá trị tại hai đầu mút trước khi kết luận cực trị của bài toán."
  },
  {
    "id": "M12X_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất, nhỏ nhất của hàm phân thức trên đoạn",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Gọi M và m lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số y = (x² + 3x + 6)/(x + 1) trên đoạn [0; 3]. Giá trị của tích M·m bằng bao nhiêu?",
    "answer": "30",
    "hint": "Viết y = x + 2 + 4/(x + 1) để đạo hàm gọn hơn, tìm điểm tới hạn trong đoạn rồi so sánh với giá trị tại hai đầu mút.",
    "explanation": "Bước 1: Hàm số xác định và liên tục trên [0; 3]. Chia đa thức: y = x + 2 + 4/(x + 1), nên y' = 1 − 4/(x + 1)² = [(x + 1)² − 4]/(x + 1)² = (x − 1)(x + 3)/(x + 1)².\nBước 2: Trên [0; 3] chỉ có x = 1 làm y' = 0 (x = −3 bị loại). Tính y(0) = 6/1 = 6; y(1) = (1 + 3 + 6)/2 = 5; y(3) = (9 + 9 + 6)/4 = 6.\nBước 3: Suy ra M = 6 và m = 5, nên M·m = 6·5 = 30.\nKiểm tra: y' < 0 trên [0; 1) và y' > 0 trên (1; 3] nên x = 1 là điểm cực tiểu, phù hợp với việc y(1) = 5 là giá trị nhỏ nhất.\nLỗi thường gặp: chỉ so sánh hai đầu mút mà bỏ qua điểm tới hạn x = 1 (khi đó tính nhầm m = 6), hoặc nhầm tích với tổng M + m = 11.\nĐáp số: 30"
  },
  {
    "id": "M12X_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị lớn nhất của hàm chứa dấu giá trị tuyệt đối và tham số",
    "category": "exam",
    "difficulty": "hard",
    "type": "short",
    "question": "Có bao nhiêu giá trị nguyên của tham số m để giá trị lớn nhất của hàm số y = |x³ − 3x + m| trên đoạn [0; 2] không vượt quá 4?",
    "answer": "5",
    "hint": "Đặt g(x) = x³ − 3x và tìm tập giá trị của g trên [0; 2]; khi đó giá trị lớn nhất của |g + m| đạt tại một trong hai đầu mút của tập giá trị.",
    "explanation": "Bước 1: Đặt g(x) = x³ − 3x, g'(x) = 3x² − 3 = 0 ⇔ x = 1 (thuộc [0; 2]). Ta có g(0) = 0, g(1) = −2, g(2) = 2. Vì g liên tục nên trên [0; 2] tập giá trị của g là đoạn [−2; 2].\nBước 2: Khi đó max|g(x) + m| = max{|−2 + m|, |2 + m|} = |m| + 2 (vì hàm |t + m| đạt lớn nhất tại một trong hai đầu mút của đoạn [−2; 2]).\nBước 3: Điều kiện |m| + 2 ≤ 4 ⇔ |m| ≤ 2 ⇔ −2 ≤ m ≤ 2. Các giá trị nguyên là −2, −1, 0, 1, 2, tức 5 giá trị.\nKiểm tra: m = 2 cho |g + 2| với g + 2 thuộc [0; 4], giá trị lớn nhất bằng 4 (thỏa mãn); m = 3 cho giá trị lớn nhất 5 > 4 (loại).\nLỗi thường gặp: chỉ xét giá trị tại x = 0, 1, 2 của biểu thức ban đầu mà quên dấu giá trị tuyệt đối nên chọn sai miền m, hoặc bỏ sót các giá trị biên m = ±2.\nĐáp số: 5"
  },
  {
    "id": "M12X_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tiệm cận của hàm phân thức bậc hai trên bậc nhất",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hàm số y = (x² + x + 3)/(x − 2) có đồ thị (C). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Đường thẳng x = 2 là tiệm cận đứng của đồ thị (C).",
      "Đồ thị (C) có tiệm cận ngang là đường thẳng y = 1.",
      "Đường thẳng y = x + 3 là tiệm cận xiên của đồ thị (C).",
      "Khoảng cách từ gốc tọa độ O đến tiệm cận xiên của (C) bằng 3."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Thực hiện phép chia đa thức để viết y = ax + b + c/(x − 2), từ đó đọc tiệm cận đứng, tiệm cận xiên; dùng công thức khoảng cách từ điểm đến đường thẳng cho ý cuối.",
    "explanation": "Bước 1: Chia đa thức: x² + x + 3 = (x − 2)(x + 3) + 9, nên y = x + 3 + 9/(x − 2). Tập xác định ℝ \\ {2}.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì khi x → 2⁺ thì y → +∞ (tử số bằng 9 > 0 tại x = 2, mẫu → 0⁺), nên x = 2 là tiệm cận đứng.\nÝ b) SAI vì bậc tử lớn hơn bậc mẫu một bậc nên y → ±∞ khi x → ±∞; đồ thị không có tiệm cận ngang.\nÝ c) ĐÚNG vì y − (x + 3) = 9/(x − 2) → 0 khi x → ±∞, nên đường thẳng y = x + 3 là tiệm cận xiên.\nÝ d) SAI vì tiệm cận xiên có phương trình x − y + 3 = 0, khoảng cách từ O là |0 − 0 + 3|/√(1 + 1) = 3/√2 = 3√2/2 ≈ 2,12, không phải 3.\nMẹo: Hàm phân thức có bậc tử hơn bậc mẫu đúng một bậc thì không có tiệm cận ngang mà có tiệm cận xiên; luôn viết lại dạng thương cộng phần dư."
  },
  {
    "id": "M12X_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tiệm cận của hàm phân thức bậc nhất chứa tham số m",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho hàm số y = (mx + 4)/(x + 2) với m là tham số thực. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Với m = 2, đồ thị hàm số không có tiệm cận đứng.",
      "Với mọi giá trị của m, đường thẳng x = −2 là tiệm cận đứng của đồ thị hàm số.",
      "Với m = −1, tiệm cận đứng, tiệm cận ngang cùng hai trục tọa độ tạo thành một hình chữ nhật có diện tích bằng 3.",
      "Giao điểm của hai đường tiệm cận cách gốc tọa độ một khoảng bằng 5 khi m = √21 hoặc m = −√21."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Chú ý trường hợp tử và mẫu có nghiệm chung (khi đó hàm suy biến); với m khác giá trị đó đồ thị có tiệm cận đứng x = −2 và tiệm cận ngang y = m.",
    "explanation": "Bước 1: Hàm số dạng (ax + b)/(cx + d) với ad − bc = 2m − 4. Nếu m ≠ 2 thì đồ thị có tiệm cận đứng x = −2, tiệm cận ngang y = m; nếu m = 2 thì tử và mẫu có nhân tử chung x + 2.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì với m = 2: y = (2x + 4)/(x + 2) = 2 với mọi x ≠ −2, đồ thị là đường thẳng y = 2 bỏ điểm (−2; 2) nên giới hạn tại x = −2 hữu hạn, không có tiệm cận đứng.\nÝ b) SAI vì với m = 2 hàm số suy biến như ý a) nên không có tiệm cận đứng; mệnh đề chỉ đúng khi m ≠ 2.\nÝ c) SAI vì với m = −1 hai tiệm cận là x = −2 và y = −1; hình chữ nhật tạo với hai trục có hai kích thước |−2| = 2 và |−1| = 1 nên diện tích bằng 2·1 = 2, không phải 3.\nÝ d) ĐÚNG vì giao điểm hai tiệm cận là I(−2; m) (m ≠ 2); OI² = 4 + m² = 25 ⇔ m² = 21 ⇔ m = ±√21, cả hai giá trị đều khác 2.\nMẹo: Với hàm phân thức bậc nhất luôn kiểm tra điều kiện ad − bc ≠ 0 trước khi nói về tiệm cận."
  },
  {
    "id": "M12X_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Đếm số đường tiệm cận của hàm chứa căn thức",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số y = (x − 1)/(√(x² + 3) − 2) là bao nhiêu?",
    "answer": "3",
    "hint": "Tìm các giá trị làm mẫu bằng 0 rồi kiểm tra giới hạn tại từng điểm (nhân lượng liên hợp); với tiệm cận ngang phải xét riêng x → +∞ và x → −∞.",
    "explanation": "Bước 1: Mẫu bằng 0 ⇔ √(x² + 3) = 2 ⇔ x = ±1. Nhân lượng liên hợp: y = (x − 1)(√(x² + 3) + 2)/(x² − 1) = (√(x² + 3) + 2)/(x + 1) với x ≠ ±1.\nBước 2: Tại x = 1: lim y = (2 + 2)/2 = 2 hữu hạn nên x = 1 không phải tiệm cận đứng. Tại x = −1: tử số của biểu thức rút gọn bằng 4 ≠ 0, mẫu → 0 nên lim y = ∞, vậy x = −1 là tiệm cận đứng (1 đường).\nBước 3: Khi x → +∞: y = (1 − 1/x)/(√(1 + 3/x²) − 2/x) → 1. Khi x → −∞ (x < 0): y = (1 − 1/x)/(−√(1 + 3/x²) − 2/x) → −1. Có hai tiệm cận ngang y = 1 và y = −1. Tổng số tiệm cận đứng và ngang là 1 + 2 = 3.\nKiểm tra: x = −1 cho (−2)/(√4 − 2) = (−2)/0 nên đúng là tiệm cận đứng; giới hạn tại x = 1 cho dạng 0/0 đã khử được.\nLỗi thường gặp: đếm cả x = 1 là tiệm cận đứng, hoặc chỉ tính một tiệm cận ngang vì quên rằng căn bậc hai cho giá trị |x| khi x → −∞.\nĐáp số: 3"
  },
  {
    "id": "M12X_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng khoảng cách từ điểm trên đồ thị đến hai tiệm cận",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Cho điểm M thuộc đồ thị hàm số y = (2x + 1)/(x − 1). Tổng khoảng cách nhỏ nhất từ M đến hai đường tiệm cận của đồ thị bằng bao nhiêu? (làm tròn kết quả đến hàng phần trăm)",
    "answer": "3,46",
    "hint": "Tìm hai tiệm cận rồi viết khoảng cách từ M(x; y) đến mỗi tiệm cận theo biến x, sau đó dùng bất đẳng thức Cô-si cho hai số dương.",
    "explanation": "Bước 1: Viết y = (2x + 1)/(x − 1) = 2 + 3/(x − 1). Đồ thị có tiệm cận đứng x = 1 và tiệm cận ngang y = 2.\nBước 2: Với M(x; 2 + 3/(x − 1)), x ≠ 1: khoảng cách đến x = 1 là d₁ = |x − 1|; khoảng cách đến y = 2 là d₂ = |3/(x − 1)| = 3/|x − 1|. Tổng d₁ + d₂ = |x − 1| + 3/|x − 1|.\nBước 3: Theo bất đẳng thức Cô-si: |x − 1| + 3/|x − 1| ≥ 2√3, dấu bằng khi |x − 1| = √3 (x = 1 ± √3). Vậy giá trị nhỏ nhất là 2√3 ≈ 3,4641 ≈ 3,46.\nKiểm tra: tại x = 1 + √3 ta có d₁ = √3 ≈ 1,732 và d₂ = 3/√3 = √3, tổng 2√3 ≈ 3,46.\nLỗi thường gặp: dùng 2√(1·3) nhưng tính nhầm thành 2·3 = 6 hoặc quên rằng hệ số tự do trong y là 3 (không phải 1) nên được 2.\nĐáp số: 3,46"
  },
  {
    "id": "M12X_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Khảo sát và nhận dạng đồ thị hàm bậc ba",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hàm số y = −x³ + 3x − 2 có đồ thị (C). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Đồ thị (C) có điểm cực đại là (1; 0) và điểm cực tiểu là (−1; −4).",
      "Đồ thị (C) cắt trục hoành tại đúng ba điểm phân biệt.",
      "Điểm I(0; −2) là tâm đối xứng của đồ thị (C).",
      "Phương trình −x³ + 3x − 2 = m có ba nghiệm phân biệt khi và chỉ khi −4 ≤ m ≤ 0."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Lập bảng biến thiên với y' = −3x² + 3, giải phương trình hoành độ giao điểm với trục hoành, tìm điểm uốn bằng y'' = 0 và so sánh m với giá trị cực trị.",
    "explanation": "Bước 1: y' = −3x² + 3 = −3(x − 1)(x + 1): y' < 0 trên (−∞; −1), y' > 0 trên (−1; 1), y' < 0 trên (1; +∞). Ta có y(−1) = 1 − 3 − 2 = −4, y(1) = −1 + 3 − 2 = 0, y'' = −6x.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì y' đổi dấu từ âm sang dương tại x = −1 (cực tiểu −4) và từ dương sang âm tại x = 1 (cực đại 0).\nÝ b) SAI vì −x³ + 3x − 2 = 0 ⇔ x³ − 3x + 2 = 0 ⇔ (x − 1)²(x + 2) = 0, chỉ có hai nghiệm phân biệt x = 1 (kép) và x = −2; đồ thị tiếp xúc trục hoành tại (1; 0).\nÝ c) ĐÚNG vì y'' = 0 ⇔ x = 0, y(0) = −2 nên điểm uốn I(0; −2) cũng là tâm đối xứng của đồ thị hàm bậc ba.\nÝ d) SAI vì phương trình có ba nghiệm phân biệt khi đường thẳng y = m cắt (C) tại ba điểm, tức −4 < m < 0; tại m = −4 hoặc m = 0 chỉ có hai nghiệm phân biệt (có một nghiệm kép).\nMẹo: Khi biện luận số nghiệm bằng đồ thị, các giá trị m trùng với cực trị cho nghiệm kép nên số nghiệm phân biệt giảm đi."
  },
  {
    "id": "M12X_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tương giao giữa đồ thị hàm phân thức và đường thẳng",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho hàm số y = (2x − 1)/(x + 1) có đồ thị (C) và đường thẳng d: y = x + m (m là tham số thực). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Đồ thị (C) có tiệm cận đứng x = −1 và tiệm cận ngang y = 2.",
      "Hàm số nghịch biến trên khoảng (−∞; −1).",
      "Phương trình hoành độ giao điểm của (C) và d (với x ≠ −1) là x² + (m − 1)x + m + 1 = 0.",
      "Có đúng 4 giá trị nguyên của m thuộc đoạn [−2; 8] để d cắt (C) tại hai điểm phân biệt."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Đặt (2x − 1)/(x + 1) = x + m, quy đồng đưa về phương trình bậc hai, kiểm tra x = −1 có là nghiệm không rồi xét dấu biệt thức Δ theo m.",
    "explanation": "Bước 1: y' = [2(x + 1) − (2x − 1)]/(x + 1)² = 3/(x + 1)² > 0 với mọi x ≠ −1. Phương trình hoành độ giao điểm: (2x − 1)/(x + 1) = x + m ⇔ 2x − 1 = (x + m)(x + 1) ⇔ x² + (m − 1)x + m + 1 = 0 (điều kiện x ≠ −1).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì lim y = 2 khi x → ±∞ và mẫu bằng 0 tại x = −1 trong khi tử số bằng −3 ≠ 0.\nÝ b) SAI vì y' > 0 nên hàm số đồng biến trên từng khoảng (−∞; −1) và (−1; +∞).\nÝ c) ĐÚNG theo phép biến đổi ở Bước 1: (x + m)(x + 1) = x² + (m + 1)x + m, chuyển vế 2x − 1 ta được x² + (m − 1)x + m + 1 = 0.\nÝ d) ĐÚNG vì thay x = −1 vào vế trái được 1 − (m − 1) + m + 1 = 3 ≠ 0 (không phải nghiệm); Δ = (m − 1)² − 4(m + 1) = m² − 6m − 3 > 0 ⇔ m < 3 − 2√3 ≈ −0,46 hoặc m > 3 + 2√3 ≈ 6,46. Các số nguyên trong [−2; 8] là −2, −1, 7, 8, tức 4 giá trị.\nMẹo: Luôn loại nghiệm làm mẫu bằng 0 trước khi đếm giao điểm của đồ thị hàm phân thức."
  },
  {
    "id": "M12X_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Biện luận số giao điểm của đồ thị hàm trùng phương với đường thẳng",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Gọi S là tổng tất cả các giá trị nguyên của tham số m để đường thẳng y = m cắt đồ thị hàm số y = x⁴ − 4x² + 1 tại bốn điểm phân biệt. Giá trị của S bằng bao nhiêu?",
    "answer": "-3",
    "hint": "Lập bảng biến thiên của hàm trùng phương, xác định giá trị cực đại và cực tiểu, rồi tìm m để đường ngang y = m cắt đồ thị tại 4 điểm.",
    "explanation": "Bước 1: Đặt f(x) = x⁴ − 4x² + 1. Ta có f'(x) = 4x³ − 8x = 4x(x² − 2), các nghiệm x = 0, x = ±√2. Giá trị cực đại f(0) = 1; giá trị cực tiểu f(±√2) = 4 − 8 + 1 = −3.\nBước 2: Đồ thị có dạng chữ W (hệ số a = 1 > 0). Đường thẳng y = m cắt đồ thị tại bốn điểm phân biệt khi và chỉ khi giá trị m nằm giữa cực tiểu và cực đại: −3 < m < 1.\nBước 3: Các giá trị nguyên của m là −2, −1, 0. Tổng S = −2 + (−1) + 0 = -3.\nKiểm tra: m = 1 cho phương trình x⁴ − 4x² = 0 có ba nghiệm phân biệt x = 0, ±2; m = −3 cho x = ±√2 (kép) chỉ có hai nghiệm phân biệt, nên hai giá trị biên đều bị loại.\nLỗi thường gặp: lấy cả hai giá trị biên m = −3 và m = 1 (khi đó chỉ có hai hoặc ba giao điểm) hoặc quên dấu âm của tổng.\nĐáp số: -3"
  },
  {
    "id": "M12X_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tiếp tuyến song song với đường thẳng cho trước",
    "category": "application",
    "difficulty": "hard",
    "type": "short",
    "question": "Cho hàm số y = x³ − 3x² + 2 có đồ thị (C). Có hai tiếp tuyến của (C) song song với đường thẳng d: y = 9x + 5. Tổng các tung độ giao điểm của hai tiếp tuyến đó với trục Oy bằng bao nhiêu?",
    "answer": "-18",
    "hint": "Giải y'(x₀) = 9 để tìm hoành độ các tiếp điểm, viết phương trình tiếp tuyến y = y'(x₀)(x − x₀) + y(x₀) rồi lấy hệ số tự do.",
    "explanation": "Bước 1: y' = 3x² − 6x. Tiếp tuyến song song với d có hệ số góc bằng 9: 3x² − 6x = 9 ⇔ x² − 2x − 3 = 0 ⇔ x = 3 hoặc x = −1.\nBước 2: Với x₀ = 3: y(3) = 27 − 27 + 2 = 2, tiếp tuyến y = 9(x − 3) + 2 = 9x − 25, cắt Oy tại tung độ −25. Với x₀ = −1: y(−1) = −1 − 3 + 2 = −2, tiếp tuyến y = 9(x + 1) − 2 = 9x + 7, cắt Oy tại tung độ 7.\nBước 3: Cả hai tiếp tuyến đều khác d (hệ số tự do 5 khác −25 và 7) nên thỏa đề. Tổng các tung độ là −25 + 7 = -18.\nKiểm tra: thay lại, 9x − 25 và 9x + 7 đều có hệ số góc 9 và chạm (C) tại các điểm (3; 2), (−1; −2).\nLỗi thường gặp: quên khai triển tiếp tuyến thành dạng y = ax + b (lấy nhầm tung độ tiếp điểm 2 và −2), hoặc chỉ xét một tiếp điểm.\nĐáp số: -18"
  },
  {
    "id": "M12X_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Bài toán thể tích hộp cắt từ tấm tôn hình chữ nhật",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Từ một tấm tôn hình chữ nhật có kích thước 24 cm × 15 cm, người ta cắt bỏ bốn hình vuông cạnh x (cm) ở bốn góc rồi gấp lại để được một cái hộp không nắp. Gọi V(x) là thể tích của hộp (cm³). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Thể tích hộp được cho bởi V(x) = 4x³ − 78x² + 360x.",
      "Điều kiện của x là 0 < x < 7,5.",
      "Phương trình V'(x) = 0 có hai nghiệm x = 3 và x = 10, cả hai đều thỏa mãn điều kiện của bài toán.",
      "Thể tích lớn nhất của hộp bằng 486 cm³."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Hộp có các kích thước 24 − 2x, 15 − 2x và x; từ điều kiện các kích thước dương suy ra miền của x rồi khảo sát V trên miền đó.",
    "explanation": "Bước 1: Hộp có đáy là hình chữ nhật (24 − 2x) × (15 − 2x) và chiều cao x, nên V(x) = x(24 − 2x)(15 − 2x) = x(360 − 78x + 4x²) = 4x³ − 78x² + 360x. Các kích thước phải dương: 24 − 2x > 0 và 15 − 2x > 0 nên 0 < x < 7,5.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG theo khai triển ở Bước 1.\nÝ b) ĐÚNG vì cạnh ngắn của tấm tôn là 15 cm nên phải có 15 − 2x > 0, tức x < 7,5.\nÝ c) SAI vì V'(x) = 12x² − 156x + 360 = 12(x − 3)(x − 10) có hai nghiệm x = 3, x = 10 nhưng x = 10 không thuộc (0; 7,5) nên bị loại.\nÝ d) ĐÚNG vì V' > 0 trên (0; 3) và V' < 0 trên (3; 7,5), nên V đạt lớn nhất tại x = 3: V(3) = 3·18·9 = 486 cm³.\nMẹo: Trong bài toán thực tế phải đặt điều kiện cho biến trước, nghiệm của V' nằm ngoài miền điều kiện thì không dùng."
  },
  {
    "id": "M12X_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tối ưu chi phí vận chuyển theo vận tốc",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một tàu hàng chạy với vận tốc không đổi v (km/h, v > 0) trên quãng đường 200 km. Mỗi giờ tàu tốn chi phí nhiên liệu là 0,01v³ (nghìn đồng) và chi phí cố định là 160 nghìn đồng. Gọi C(v) là tổng chi phí (nghìn đồng) của chuyến đi. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Thời gian để tàu đi hết quãng đường là 200/v giờ.",
      "Tổng chi phí chuyến đi là C(v) = 2v² + 32000/v.",
      "Tổng chi phí chuyến đi nhỏ nhất khi tàu chạy với vận tốc 20 km/h.",
      "Chạy với vận tốc 40 km/h thì tổng chi phí lớn hơn chi phí nhỏ nhất đúng 800 nghìn đồng."
    ],
    "answers": [
      true,
      true,
      true,
      false
    ],
    "hint": "Tổng chi phí bằng thời gian nhân chi phí mỗi giờ; sau đó khảo sát hàm C(v) bằng đạo hàm và tính C tại các vận tốc cần so sánh.",
    "explanation": "Bước 1: Thời gian đi là t = 200/v giờ. Tổng chi phí C(v) = t·(0,01v³ + 160) = (200/v)(0,01v³ + 160) = 2v² + 32000/v.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì quãng đường chia vận tốc bằng 200/v giờ.\nÝ b) ĐÚNG theo phép nhân ở Bước 1: (200/v)·0,01v³ = 2v² và (200/v)·160 = 32000/v.\nÝ c) ĐÚNG vì C'(v) = 4v − 32000/v² = 0 ⇔ v³ = 8000 ⇔ v = 20; C' < 0 khi v < 20 và C' > 0 khi v > 20 nên C nhỏ nhất tại v = 20, giá trị C(20) = 800 + 1600 = 2400 (nghìn đồng).\nÝ d) SAI vì C(40) = 2·1600 + 32000/40 = 3200 + 800 = 4000, lớn hơn mức nhỏ nhất 2400 là 4000 − 2400 = 1600 nghìn đồng, không phải 800.\nMẹo: Khi chi phí gồm phần tỉ lệ với v² và phần tỉ lệ với 1/v, cực tiểu thường tìm được bằng đạo hàm hoặc bất đẳng thức Cô-si."
  },
  {
    "id": "M12X_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tối ưu chi phí đặt ống dẫn dầu",
    "category": "advanced",
    "difficulty": "medium",
    "type": "short",
    "question": "Cần đặt một đường ống dẫn dầu từ điểm A trên bờ biển thẳng ra giàn khoan B ngoài khơi. Điểm B cách bờ 6 km; hình chiếu H của B lên bờ cách A là 10 km. Đường ống đi dọc bờ từ A đến điểm C (C nằm giữa A và H) rồi đi thẳng dưới nước từ C đến B. Chi phí đặt ống dọc bờ là 3 triệu đồng/km, dưới nước là 5 triệu đồng/km. Chi phí nhỏ nhất của cả đường ống là bao nhiêu triệu đồng?",
    "answer": "54",
    "hint": "Đặt HC = x (0 ≤ x ≤ 10), lập hàm chi phí f(x) = 3(10 − x) + 5√(x² + 36) rồi tìm giá trị nhỏ nhất trên đoạn [0; 10].",
    "explanation": "Bước 1: Đặt HC = x thì AC = 10 − x, CB = √(x² + 36). Chi phí f(x) = 3(10 − x) + 5√(x² + 36) = 30 − 3x + 5√(x² + 36), với 0 ≤ x ≤ 10.\nBước 2: f'(x) = −3 + 5x/√(x² + 36) = 0 ⇔ 5x = 3√(x² + 36) ⇔ 25x² = 9x² + 324 ⇔ x² = 20,25 ⇔ x = 4,5.\nBước 3: Tính f(4,5) = 30 − 13,5 + 5·√(20,25 + 36) = 16,5 + 5·7,5 = 54. So sánh với hai đầu mút: f(0) = 30 + 5·6 = 60; f(10) = 5√136 ≈ 58,31. Vậy chi phí nhỏ nhất là 54 triệu đồng.\nKiểm tra: f' < 0 với x nhỏ và f' > 0 với x lớn nên x = 4,5 là điểm cực tiểu; 54 nhỏ hơn cả hai giá trị ở đầu mút.\nLỗi thường gặp: đặt x là độ dài AC nhưng viết nhầm cạnh CB, hoặc quên so sánh với đầu mút nên lấy đáp số sai; cũng dễ nhầm hai đơn giá 3 và 5.\nĐáp số: 54"
  },
  {
    "id": "M12X_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Thể tích lớn nhất của khối trụ nội tiếp mặt cầu",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một khối trụ nội tiếp mặt cầu bán kính √3 (hai đường tròn đáy của hình trụ nằm trên mặt cầu). Thể tích lớn nhất của khối trụ đó bằng kπ. Giá trị của k bằng bao nhiêu?",
    "answer": "4",
    "hint": "Gọi h là chiều cao và r là bán kính đáy; dùng quan hệ r² + h²/4 = R² để đưa thể tích về hàm một biến h rồi tìm giá trị lớn nhất.",
    "explanation": "Bước 1: Gọi h là chiều cao khối trụ, r là bán kính đáy. Mặt cắt qua trục là hình chữ nhật nội tiếp đường tròn lớn của mặt cầu nên r² + (h/2)² = R² = 3, suy ra r² = 3 − h²/4 với 0 < h < 2√3.\nBước 2: Thể tích V = πr²h = π(3h − h³/4). Đặt V(h)/π = 3h − h³/4, đạo hàm 3 − 3h²/4 = 0 ⇔ h² = 4 ⇔ h = 2. Đạo hàm đổi dấu từ dương sang âm nên đây là điểm cực đại.\nBước 3: Với h = 2: r² = 3 − 1 = 2, V = π·2·2 = 4π. Vậy k = 4.\nKiểm tra: công thức tổng quát V_max = 4πR³/(3√3); với R = √3 thì R³ = 3√3 nên V_max = 4π, trùng với kết quả.\nLỗi thường gặp: viết r² + h² = R² (quên chia 2 cho chiều cao) làm sai hàm thể tích, hoặc nhầm tính thể tích khối cầu 4π(√3)³/3.\nĐáp số: 4"
  },
  {
    "id": "M12X_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Vectơ và tích vô hướng trong hình chóp có cạnh bên vuông góc đáy",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hình chóp S.ABCD có đáy ABCD là hình vuông cạnh a, cạnh bên SA vuông góc với mặt phẳng đáy và SA = a. Gọi M là trung điểm của SC. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Ta có SB + SD = SA + SC (các vectơ).",
      "Tích vô hướng SB·SD bằng 0.",
      "Cosin của góc giữa hai vectơ SB và SC bằng √3/3.",
      "Độ dài đoạn thẳng AM bằng a√3/2."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Có thể gắn hệ tọa độ với A là gốc, AB và AD là hai trục, AS là trục còn lại để tính tọa độ các vectơ rồi dùng tích vô hướng.",
    "explanation": "Bước 1: Chọn hệ trục A(0; 0; 0), B(a; 0; 0), D(0; a; 0), C(a; a; 0), S(0; 0; a). Khi đó SB = (a; 0; −a), SD = (0; a; −a), SC = (a; a; −a).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì ABCD là hình bình hành nên AB + AD = AC, suy ra SB + SD = 2SA + AB + AD = 2SA + AC = SA + (SA + AC) = SA + SC; bằng tọa độ cả hai vế đều là (a; a; −2a).\nÝ b) SAI vì SB·SD = a·0 + 0·a + (−a)(−a) = a² ≠ 0.\nÝ c) SAI vì SB·SC = a² + 0 + a² = 2a², |SB| = a√2, |SC| = a√3 nên cos = 2a²/(a√2·a√3) = 2/√6 = √6/3, không phải √3/3.\nÝ d) ĐÚNG vì M(a/2; a/2; a/2) nên AM = a√(1/4 + 1/4 + 1/4) = a√3/2; cũng có thể dùng tam giác SAC vuông tại A với SC = a√3 và AM là trung tuyến ứng với cạnh huyền, AM = SC/2.\nMẹo: Với hình có ba cạnh đôi một vuông góc xuất phát từ một đỉnh, gắn tọa độ vào đỉnh đó giúp tính tích vô hướng rất nhanh."
  },
  {
    "id": "M12X_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc trung điểm và trọng tâm của tứ diện đều",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho tứ diện đều ABCD có cạnh bằng a. Gọi M, N lần lượt là trung điểm của AB và CD, G là trung điểm của MN. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Ta có MN = (AC + BD)/2 (các vectơ).",
      "Ta có MN = (AB + CD)/2 (các vectơ).",
      "Ta có GA + GB + GC + GD = 0 (vectơ không).",
      "Độ dài đoạn thẳng MN bằng a√2/2."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Dùng quy tắc ba điểm và tính chất trung điểm: MN = MA + AC + CN = MB + BD + DN; với độ dài hãy bình phương và dùng AC·BD = 0 trong tứ diện đều.",
    "explanation": "Bước 1: Cộng hai đẳng thức MN = MA + AC + CN và MN = MB + BD + DN, chú ý MA + MB = 0 và CN + DN = 0 nên 2MN = AC + BD, tức MN = (AC + BD)/2.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG theo kết quả ở Bước 1.\nÝ b) SAI vì MN − (AB + CD)/2 = (AC + BD − AB − CD)/2 = (BC + BC)/2 = BC ≠ 0 (dùng AC − AB = BC và BD − CD = BC), nên hai vectơ không bằng nhau.\nÝ c) ĐÚNG vì G là trung điểm của MN nên GM + GN = 0, mà GA + GB = 2GM và GC + GD = 2GN, suy ra GA + GB + GC + GD = 2(GM + GN) = 0.\nÝ d) ĐÚNG vì |MN|² = (|AC|² + |BD|² + 2AC·BD)/4; trong tứ diện đều AC·BD = AC·(AD − AB) = a²/2 − a²/2 = 0 nên |MN|² = 2a²/4 = a²/2, |MN| = a√2/2.\nMẹo: Trong tứ diện đều các cặp cạnh đối vuông góc với nhau, nên tích vô hướng của hai vectơ chứa cạnh đối bằng 0."
  },
  {
    "id": "M12X_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Độ dài đường chéo hình hộp qua tích vô hướng",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho hình hộp ABCD.A'B'C'D' có tất cả các cạnh bằng 1 và ∠BAD = ∠BAA' = ∠DAA' = 60°. Tính giá trị của AC'².",
    "answer": "6",
    "hint": "Phân tích AC' = AB + AD + AA' (quy tắc hình hộp), bình phương hai vế và tính ba tích vô hướng đôi một bằng định nghĩa.",
    "explanation": "Bước 1: Theo quy tắc hình hộp, AC' = AB + AD + AA'. Do đó AC'² = |AB|² + |AD|² + |AA'|² + 2(AB·AD + AB·AA' + AD·AA').\nBước 2: Các cạnh có độ dài 1 nên |AB|² = |AD|² = |AA'|² = 1. Mỗi tích vô hướng bằng 1·1·cos 60° = 1/2, nên ba tích vô hướng có tổng 3/2.\nBước 3: AC'² = 3 + 2·(3/2) = 3 + 3 = 6. Vậy AC' = √6.\nKiểm tra: nếu ba góc đều bằng 90° (hình lập phương) thì AC'² = 3; góc nhọn làm tích vô hướng dương nên kết quả lớn hơn 3, hợp lí.\nLỗi thường gặp: quên hệ số 2 trước các tích vô hướng (được 4,5) hoặc tính nhầm cos 60° = √3/2 thay vì 1/2.\nĐáp số: 6"
  },
  {
    "id": "M12X_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Điều kiện vuông góc của hai vectơ qua tích vô hướng",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Trong không gian, cho hai vectơ a và b có |a| = 3, |b| = 2 và góc giữa hai vectơ bằng 60°. Tìm giá trị của k để vectơ a + k·b vuông góc với vectơ 2a − b.",
    "answer": "-7,5",
    "hint": "Hai vectơ vuông góc khi tích vô hướng bằng 0; khai triển (a + k·b)·(2a − b) theo a², b² và a·b rồi giải phương trình theo k.",
    "explanation": "Bước 1: Tính các đại lượng cơ bản: a² = 9, b² = 4, a·b = |a||b|cos 60° = 3·2·(1/2) = 3.\nBước 2: Điều kiện vuông góc: (a + k·b)·(2a − b) = 0. Khai triển: 2a² − a·b + 2k(a·b) − k·b² = 0, thay số: 2·9 − 3 + 2k·3 − 4k = 0 ⇔ 15 + 2k = 0.\nBước 3: Suy ra k = −15/2 = −7,5.\nKiểm tra: với k = −7,5, (a + k·b)·(2a − b) = 18 − 3 + 6(−7,5) − 4(−7,5) = 15 − 45 + 30 = 0, đúng.\nLỗi thường gặp: nhầm a·b = 6 (quên cos 60°) hoặc khai triển sai dấu của số hạng k·b² (đáng lẽ là −4k).\nĐáp số: -7,5"
  },
  {
    "id": "M12X_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tọa độ điểm và vectơ trong tam giác trong không gian Oxyz",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho ba điểm A(1; 2; 3), B(3; −2; 1) và C(−1; 0; 5). Gọi M là trung điểm của đoạn thẳng BC. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Vectơ AB có tọa độ (2; −4; −2).",
      "Tam giác ABC cân tại đỉnh A.",
      "Điểm M cách điểm A một khoảng bằng 3.",
      "Diện tích tam giác ABC bằng 12."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Tính tọa độ các vectơ AB, AC, BC rồi so sánh độ dài và tích vô hướng AB·AC; trung điểm M có tọa độ là trung bình cộng tọa độ B và C.",
    "explanation": "Bước 1: Tính các vectơ: AB = (3 − 1; −2 − 2; 1 − 3) = (2; −4; −2), AC = (−1 − 1; 0 − 2; 5 − 3) = (−2; −2; 2), BC = (−4; 2; 4). Độ dài |AB| = √24, |AC| = √12, |BC| = 6.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG theo tọa độ AB đã tính.\nÝ b) SAI vì AB = √24 = 2√6 còn AC = √12 = 2√3, hai cạnh không bằng nhau.\nÝ c) ĐÚNG vì M((3 − 1)/2; (−2 + 0)/2; (1 + 5)/2) = (1; −1; 3), AM = (0; −3; 0) nên AM = 3. Cũng có thể kiểm tra AB·AC = −4 + 8 − 4 = 0 nên tam giác vuông tại A và AM = BC/2 = 3.\nÝ d) SAI vì tam giác vuông tại A nên diện tích S = (1/2)·AB·AC = (1/2)·√24·√12 = (1/2)·12√2 = 6√2 ≈ 8,49, không phải 12.\nMẹo: Khi tích vô hướng AB·AC bằng 0 thì tam giác vuông tại A, trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền."
  },
  {
    "id": "M12X_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tọa độ hai drone trong không gian Oxyz",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Trong không gian Oxyz (đơn vị: mét), hai chiếc drone đang bay tại các vị trí P(1; 2; 3) và Q(4; 6; 15). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Vectơ PQ có tọa độ (3; 4; 12).",
      "Khoảng cách giữa hai drone bằng 13 m.",
      "Hình chiếu vuông góc của Q lên trục Oy là điểm (0; 6; 15).",
      "Điểm R(−2; −2; −9) là điểm đối xứng của Q qua P."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Tọa độ vectơ bằng hiệu tọa độ điểm cuối trừ điểm đầu; điểm đối xứng của Q qua P thỏa P là trung điểm của đoạn QR; hình chiếu lên một trục giữ lại đúng một tọa độ.",
    "explanation": "Bước 1: Dùng công thức PQ = (x_Q − x_P; y_Q − y_P; z_Q − z_P) và PQ = √(x² + y² + z²) của vectơ.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì PQ = (4 − 1; 6 − 2; 15 − 3) = (3; 4; 12).\nÝ b) ĐÚNG vì |PQ| = √(9 + 16 + 144) = √169 = 13 (m).\nÝ c) SAI vì hình chiếu của Q(4; 6; 15) lên trục Oy giữ lại tung độ: điểm (0; 6; 0). Điểm (0; 6; 15) không nằm trên trục Oy.\nÝ d) ĐÚNG vì P là trung điểm của QR nên R = 2P − Q = (2 − 4; 4 − 6; 6 − 15) = (−2; −2; −9).\nMẹo: Hình chiếu lên trục Ox, Oy, Oz giữ một tọa độ và đặt hai tọa độ còn lại bằng 0; hình chiếu lên mặt phẳng tọa độ chỉ đặt một tọa độ bằng 0."
  },
  {
    "id": "M12X_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Điểm trên trục tọa độ cách đều hai điểm cho trước",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Trong không gian Oxyz, cho hai điểm A(2; 3; −1) và B(0; −1; 3). Điểm M thuộc trục Oy sao cho MA = MB. Tung độ của điểm M bằng bao nhiêu?",
    "answer": "0,5",
    "hint": "Điểm trên trục Oy có dạng M(0; y; 0); lập phương trình MA² = MB² rồi giải ra y.",
    "explanation": "Bước 1: Vì M thuộc Oy nên M(0; y; 0). Khi đó MA² = (2 − 0)² + (3 − y)² + (−1 − 0)² = 4 + (y − 3)² + 1 = y² − 6y + 14.\nBước 2: MB² = (0 − 0)² + (−1 − y)² + (3 − 0)² = (y + 1)² + 9 = y² + 2y + 10.\nBước 3: MA = MB ⇔ y² − 6y + 14 = y² + 2y + 10 ⇔ 4 = 8y ⇔ y = 0,5.\nKiểm tra: với y = 0,5: MA² = 0,25 − 3 + 14 = 11,25 và MB² = 0,25 + 1 + 10 = 11,25 nên MA = MB.\nLỗi thường gặp: quên tọa độ x = 0 và z = 0 của điểm trên trục Oy (làm mất các hằng số 4 + 1 và 9) nên lập sai phương trình.\nĐáp số: 0,5"
  },
  {
    "id": "M12X_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng bình phương khoảng cách nhỏ nhất và trọng tâm",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Trong không gian Oxyz, cho ba điểm A(1; 0; 2), B(−2; 3; 1) và C(4; 3; 0). Điểm M thay đổi trong không gian. Giá trị nhỏ nhất của biểu thức MA² + MB² + MC² bằng bao nhiêu?",
    "answer": "26",
    "hint": "Gọi G là trọng tâm tam giác ABC, dùng MA² = MG² + 2MG·GA + GA² và GA + GB + GC = 0 để đưa biểu thức về MG² cộng một hằng số.",
    "explanation": "Bước 1: Trọng tâm tam giác ABC là G((1 − 2 + 4)/3; (0 + 3 + 3)/3; (2 + 1 + 0)/3) = (1; 2; 1).\nBước 2: Với mọi M ta có MA² + MB² + MC² = 3MG² + 2MG·(GA + GB + GC) + GA² + GB² + GC² = 3MG² + GA² + GB² + GC² (vì GA + GB + GC = 0). Giá trị nhỏ nhất đạt khi M ≡ G.\nBước 3: Tính GA² = 0² + 2² + 1² = 5; GB² = 3² + 1² + 0² = 10; GC² = 3² + 1² + 1² = 11. Vậy giá trị nhỏ nhất bằng 5 + 10 + 11 = 26.\nKiểm tra: tại M = O(0; 0; 0): OA² + OB² + OC² = 5 + 14 + 25 = 44 > 26, phù hợp.\nLỗi thường gặp: tính nhầm trọng tâm hoặc lấy tổng bình phương độ dài ba cạnh thay vì tổng GA² + GB² + GC².\nĐáp số: 26"
  },
  {
    "id": "M12X_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tích có hướng, diện tích tam giác và thể tích tứ diện",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho bốn điểm A(1; 0; 1), B(2; 1; 3), C(0; 2; 2) và D(3; 3; 5). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Tích có hướng [AB, AC] có tọa độ (−3; −3; 3).",
      "Diện tích tam giác ABC bằng 3√3.",
      "Bốn điểm A, B, C, D cùng nằm trên một mặt phẳng.",
      "Khoảng cách từ điểm D đến mặt phẳng (ABC) bằng √3/3."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Tính AB, AC, AD rồi tích có hướng [AB, AC]; diện tích tam giác bằng nửa độ dài tích có hướng, và tích hỗn tạp [AB, AC]·AD cho biết bốn điểm có đồng phẳng không.",
    "explanation": "Bước 1: AB = (1; 1; 2), AC = (−1; 2; 1), AD = (2; 3; 4). Tích có hướng [AB, AC] = (1·1 − 2·2; 2·(−1) − 1·1; 1·2 − 1·(−1)) = (−3; −3; 3).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG theo phép tính tích có hướng ở Bước 1.\nÝ b) SAI vì |[AB, AC]| = √(9 + 9 + 9) = 3√3 nên diện tích tam giác ABC là S = (1/2)·3√3 = 3√3/2, không phải 3√3.\nÝ c) SAI vì [AB, AC]·AD = (−3)·2 + (−3)·3 + 3·4 = −6 − 9 + 12 = −3 ≠ 0 nên ba vectơ không đồng phẳng, bốn điểm không cùng nằm trên một mặt phẳng.\nÝ d) ĐÚNG vì thể tích tứ diện V = |−3|/6 = 1/2; khoảng cách từ D đến (ABC) là h = 3V/S = 3·(1/2)/(3√3/2) = 1/√3 = √3/3 (hoặc h = |[AB,AC]·AD|/|[AB,AC]| = 3/(3√3)).\nMẹo: Diện tích tam giác = |[AB, AC]|/2; thể tích tứ diện = |[AB, AC]·AD|/6; chiều cao = 3V/S."
  },
  {
    "id": "M12X_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Thể tích hình hộp và tứ diện bằng tích hỗn tạp",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho hình hộp ABCD.A'B'C'D' có A(0; 0; 0), B(2; 0; 0), D(0; 3; 0) và A'(1; 1; 4). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Diện tích hình bình hành ABCD bằng 6.",
      "Thể tích của khối hộp ABCD.A'B'C'D' bằng 24.",
      "Thể tích của khối tứ diện AA'BD bằng 8.",
      "Khoảng cách từ điểm A' đến mặt phẳng (ABCD) bằng 4."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Dùng AB = (2; 0; 0), AD = (0; 3; 0), AA' = (1; 1; 4); diện tích đáy là |[AB, AD]|, thể tích hộp là |[AB, AD]·AA'|, thể tích tứ diện bằng một phần sáu giá trị đó.",
    "explanation": "Bước 1: AB = (2; 0; 0), AD = (0; 3; 0), AA' = (1; 1; 4). Tích có hướng [AB, AD] = (0·0 − 0·3; 0·0 − 2·0; 2·3 − 0·0) = (0; 0; 6).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì diện tích hình bình hành ABCD = |[AB, AD]| = 6.\nÝ b) ĐÚNG vì thể tích khối hộp V = |[AB, AD]·AA'| = |0 + 0 + 6·4| = 24.\nÝ c) SAI vì thể tích tứ diện AA'BD là V' = (1/6)|[AB, AD]·AA'| = 24/6 = 4, không phải 8.\nÝ d) ĐÚNG vì mặt phẳng (ABCD) chính là mặt phẳng z = 0 nên khoảng cách từ A'(1; 1; 4) đến (ABCD) bằng |4| = 4; kiểm tra bằng V/S = 24/6 = 4.\nMẹo: Thể tích hình hộp bằng giá trị tuyệt đối của tích hỗn tạp ba vectơ cạnh xuất phát từ một đỉnh; thể tích tứ diện có chung đỉnh bằng một phần sáu giá trị đó."
  },
  {
    "id": "M12X_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Thể tích tứ diện bằng tích hỗn tạp",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Trong không gian Oxyz, cho tứ diện ABCD với A(2; 0; 1), B(3; 1; −1), C(1; 2; 0) và D(4; 3; 2). Thể tích của khối tứ diện ABCD bằng bao nhiêu?",
    "answer": "3",
    "hint": "Tính AB, AC, AD, sau đó lấy tích có hướng [AB, AC], nhân vô hướng với AD và chia cho 6 (nhớ lấy giá trị tuyệt đối).",
    "explanation": "Bước 1: Tính các vectơ cạnh: AB = (1; 1; −2), AC = (−1; 2; −1), AD = (2; 3; 1).\nBước 2: Tích có hướng [AB, AC] = (1·(−1) − (−2)·2; (−2)·(−1) − 1·(−1); 1·2 − 1·(−1)) = (−1 + 4; 2 + 1; 2 + 1) = (3; 3; 3).\nBước 3: [AB, AC]·AD = 3·2 + 3·3 + 3·1 = 6 + 9 + 3 = 18. Thể tích V = |18|/6 = 3.\nKiểm tra: diện tích tam giác ABC = |(3; 3; 3)|/2 = 3√3/2 và chiều cao hạ từ D là 18/(3√3) = 2√3 nên V = (1/3)·(3√3/2)·2√3 = 3, đúng.\nLỗi thường gặp: quên chia cho 6 (được 18) hoặc nhầm chia cho 2 (được 9), hoặc tính sai dấu khi lập tích có hướng.\nĐáp số: 3"
  },
  {
    "id": "M12X_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tìm tham số từ diện tích tam giác bằng tích có hướng",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Trong không gian Oxyz, cho các điểm A(1; 0; 0), B(0; 3; 0) và C(0; 0; m) với m > 0. Biết diện tích tam giác ABC bằng 13/2. Giá trị của m bằng bao nhiêu?",
    "answer": "4",
    "hint": "Tính tích có hướng [AB, AC] theo m, lập biểu thức độ dài rồi giải phương trình (1/2)|[AB, AC]| = 13/2 với điều kiện m > 0.",
    "explanation": "Bước 1: AB = (−1; 3; 0) và AC = (−1; 0; m). Tích có hướng [AB, AC] = (3·m − 0·0; 0·(−1) − (−1)·m; (−1)·0 − 3·(−1)) = (3m; m; 3).\nBước 2: Diện tích S = (1/2)|[AB, AC]| = (1/2)√(9m² + m² + 9) = (1/2)√(10m² + 9). Cho S = 13/2 ta được √(10m² + 9) = 13 ⇔ 10m² + 9 = 169 ⇔ m² = 16.\nBước 3: Vì m > 0 nên m = 4.\nKiểm tra: với m = 4: [AB, AC] = (12; 4; 3), độ dài √(144 + 16 + 9) = √169 = 13, nên S = 13/2.\nLỗi thường gặp: quên chia đôi độ dài tích có hướng (S = |[AB, AC]|) dẫn đến phương trình sai, hoặc quên loại nghiệm m = −4.\nĐáp số: 4"
  },
  {
    "id": "M12X_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Lập phương trình mặt phẳng đi qua ba điểm",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho ba điểm A(1; 1; 0), B(2; 0; 1) và C(0; 2; 3). Gọi (ABC) là mặt phẳng đi qua ba điểm đó. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Vectơ n = (1; 1; 0) là một vectơ pháp tuyến của mặt phẳng (ABC).",
      "Mặt phẳng (ABC) có phương trình x + y + z − 2 = 0.",
      "Mặt phẳng (ABC) song song với trục Oz.",
      "Khoảng cách từ gốc tọa độ O đến mặt phẳng (ABC) bằng √2."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Tính tích có hướng [AB, AC] để có vectơ pháp tuyến, viết phương trình qua A rồi thử lại với B và C; mặt phẳng song song một trục khi vectơ pháp tuyến vuông góc với vectơ chỉ phương của trục.",
    "explanation": "Bước 1: AB = (1; −1; 1), AC = (−1; 1; 3). Tích có hướng [AB, AC] = ((−1)·3 − 1·1; 1·(−1) − 1·3; 1·1 − (−1)(−1)) = (−4; −4; 0), cùng phương với n = (1; 1; 0). Mặt phẳng qua A có phương trình 1·(x − 1) + 1·(y − 1) + 0·(z − 0) = 0, tức x + y − 2 = 0.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì (−4; −4; 0) = −4·(1; 1; 0) nên n = (1; 1; 0) là một vectơ pháp tuyến.\nÝ b) SAI vì phương trình đúng là x + y − 2 = 0 (không có số hạng z); thử với B(2; 0; 1): 2 + 0 + 1 − 2 = 1 ≠ 0 nên B không thuộc mặt phẳng x + y + z − 2 = 0.\nÝ c) ĐÚNG vì n·k = (1; 1; 0)·(0; 0; 1) = 0 và điểm O(0; 0; 0) không thuộc mặt phẳng (0 + 0 − 2 ≠ 0) nên trục Oz song song với (ABC).\nÝ d) ĐÚNG vì d(O, (ABC)) = |0 + 0 − 2|/√(1 + 1) = 2/√2 = √2.\nMẹo: Phương trình thiếu một biến thì mặt phẳng song song (hoặc chứa) trục tương ứng với biến đó."
  },
  {
    "id": "M12X_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mặt phẳng vuông góc với đường thẳng đi qua một điểm",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho các điểm A(1; 0; −2), B(3; 2; 2) và M(2; −1; 3). Gọi (P) là mặt phẳng đi qua M và vuông góc với đường thẳng AB. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Vectơ n = (1; 1; 2) là một vectơ pháp tuyến của mặt phẳng (P).",
      "Mặt phẳng (P) có phương trình x + y + 2z + 7 = 0.",
      "Trung điểm I của đoạn thẳng AB thuộc mặt phẳng (P).",
      "Mặt phẳng (P) cắt ba trục Ox, Oy, Oz lần lượt tại A', B', C' và thể tích khối tứ diện OA'B'C' bằng 343/12."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Vectơ AB là vectơ pháp tuyến của (P); viết phương trình qua M rồi thử tọa độ I, và dùng công thức thể tích tứ diện vuông OA'B'C' = (1/6)·OA'·OB'·OC'.",
    "explanation": "Bước 1: AB = (2; 2; 4) cùng phương với n = (1; 1; 2). Mặt phẳng (P) qua M(2; −1; 3) có phương trình (x − 2) + (y + 1) + 2(z − 3) = 0 ⇔ x + y + 2z − 7 = 0.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì (P) vuông góc với AB nên AB, và do đó n = AB/2 = (1; 1; 2), là vectơ pháp tuyến.\nÝ b) SAI vì phương trình đúng là x + y + 2z − 7 = 0; với dấu +7 thì M không thuộc mặt phẳng (2 − 1 + 6 + 7 = 14 ≠ 0).\nÝ c) SAI vì I(2; 1; 0), thay vào ta được 2 + 1 + 0 − 7 = −4 ≠ 0 nên I không thuộc (P).\nÝ d) ĐÚNG vì (P) cắt các trục tại A'(7; 0; 0), B'(0; 7; 0), C'(0; 0; 7/2); thể tích tứ diện vuông OA'B'C' là (1/6)·7·7·(7/2) = 343/12.\nMẹo: Mặt phẳng vuông góc với đường thẳng thì vectơ chỉ phương của đường thẳng chính là vectơ pháp tuyến của mặt phẳng."
  },
  {
    "id": "M12X_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mặt phẳng theo đoạn chắn và thể tích tứ diện",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Trong không gian Oxyz, mặt phẳng (P) đi qua điểm M(1; 2; 3) và cắt các tia Ox, Oy, Oz lần lượt tại A, B, C sao cho OA = OB = OC. Thể tích của khối tứ diện OABC bằng bao nhiêu?",
    "answer": "36",
    "hint": "Đặt A(a; 0; 0), B(0; a; 0), C(0; 0; a) với a > 0, dùng phương trình mặt phẳng theo đoạn chắn rồi thay tọa độ M để tìm a.",
    "explanation": "Bước 1: Vì OA = OB = OC = a > 0 (cắt các tia dương) nên (P) có phương trình theo đoạn chắn x/a + y/a + z/a = 1, tức x + y + z = a.\nBước 2: M(1; 2; 3) thuộc (P) nên a = 1 + 2 + 3 = 6. Khi đó A(6; 0; 0), B(0; 6; 0), C(0; 0; 6).\nBước 3: Tứ diện OABC có ba cạnh OA, OB, OC đôi một vuông góc nên V = (1/6)·OA·OB·OC = (1/6)·6·6·6 = 36.\nKiểm tra: phương trình (P): x + y + z − 6 = 0; thử M: 1 + 2 + 3 − 6 = 0 đúng.\nLỗi thường gặp: dùng công thức V = (1/3)·OA·OB·OC (được 72) hoặc quên điều kiện cắt các tia nên lấy a âm.\nĐáp số: 36"
  },
  {
    "id": "M12X_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Mặt phẳng đi qua hai điểm và vuông góc với mặt phẳng cho trước",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Trong không gian Oxyz, mặt phẳng (P) đi qua hai điểm A(1; 0; 2), B(3; 2; 0) và vuông góc với mặt phẳng (Q): x + 2y − z + 1 = 0. Phương trình của (P) có dạng x + by + cz + d = 0. Giá trị của b + c + d bằng bao nhiêu?",
    "answer": "-2",
    "hint": "Vectơ pháp tuyến của (P) vuông góc với cả AB và vectơ pháp tuyến của (Q), nên lấy tích có hướng của hai vectơ đó; sau đó chuẩn hóa hệ số của x bằng 1.",
    "explanation": "Bước 1: AB = (2; 2; −2) cùng phương u = (1; 1; −1); vectơ pháp tuyến của (Q) là n_Q = (1; 2; −1). Vì (P) chứa AB và vuông góc với (Q) nên n_P = [u, n_Q].\nBước 2: Tính [u, n_Q] = (1·(−1) − (−1)·2; (−1)·1 − 1·(−1); 1·2 − 1·1) = (−1 + 2; −1 + 1; 2 − 1) = (1; 0; 1). Phương trình (P): x + z + d = 0; qua A(1; 0; 2) nên 1 + 2 + d = 0, d = −3.\nBước 3: Vậy (P): x + 0·y + 1·z − 3 = 0, tức b = 0, c = 1, d = −3 và b + c + d = -2.\nKiểm tra: B(3; 2; 0) thỏa 3 + 0 − 3 = 0; n_P·n_Q = 1 + 0 − 1 = 0 nên (P) ⊥ (Q).\nLỗi thường gặp: dùng n_Q làm vectơ pháp tuyến của (P) (hai mặt phẳng song song thay vì vuông góc) hoặc quên chuẩn hóa hệ số của x.\nĐáp số: -2"
  },
  {
    "id": "M12X_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối và góc giữa hai mặt phẳng",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho ba mặt phẳng (P): 2x + y − 2z + 3 = 0, (Q): 2x + 2y − z − 6 = 0 và (R): 4x + 2y − 4z + 5 = 0. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Cosin của góc giữa hai mặt phẳng (P) và (Q) bằng 8/9.",
      "Hai mặt phẳng (P) và (Q) vuông góc với nhau.",
      "Mặt phẳng (R) cắt mặt phẳng (P) theo một giao tuyến.",
      "Góc giữa hai mặt phẳng (P) và (Q) nhỏ hơn 30°."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Lấy vectơ pháp tuyến của từng mặt phẳng, dùng cos = |n₁·n₂|/(|n₁||n₂|); hai mặt phẳng song song khi các hệ số x, y, z tỉ lệ nhưng hệ số tự do không tỉ lệ cùng tỉ số.",
    "explanation": "Bước 1: n_P = (2; 1; −2), n_Q = (2; 2; −1), n_R = (4; 2; −4). Ta có |n_P| = 3, |n_Q| = 3 và n_P·n_Q = 4 + 2 + 2 = 8.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì cos((P), (Q)) = |8|/(3·3) = 8/9.\nÝ b) SAI vì hai mặt phẳng vuông góc khi n_P·n_Q = 0, trong khi ở đây tích vô hướng bằng 8 ≠ 0.\nÝ c) SAI vì n_R = 2·n_P (các hệ số 4, 2, −4 tỉ lệ 2 lần với 2, 1, −2) còn hệ số tự do 5 ≠ 2·3 = 6, nên (R) song song với (P) và không có giao tuyến.\nÝ d) ĐÚNG vì cos 30° = √3/2 ≈ 0,866 mà 8/9 ≈ 0,889 > 0,866, nên góc nhỏ hơn 30° (xấp xỉ 27,3°).\nMẹo: Cosin của góc giữa hai mặt phẳng luôn lấy giá trị tuyệt đối của tích vô hướng hai vectơ pháp tuyến; cosin càng lớn thì góc càng nhỏ."
  },
  {
    "id": "M12X_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Điều kiện vuông góc và góc giữa hai mặt phẳng chứa tham số",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho hai mặt phẳng (P): x + my + 2z − 1 = 0 (m là tham số thực) và (Q): 2x − y + z + 3 = 0. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hai mặt phẳng (P) và (Q) vuông góc với nhau khi và chỉ khi m = 4.",
      "Tồn tại giá trị của m để (P) song song với (Q).",
      "Với m = 1, góc giữa hai mặt phẳng (P) và (Q) bằng 60°.",
      "Tích các giá trị của m để góc giữa (P) và (Q) bằng 60° bằng 17."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Dùng n_P = (1; m; 2), n_Q = (2; −1; 1); với góc 60° đặt |n_P·n_Q|/(|n_P||n_Q|) = 1/2 rồi bình phương giải phương trình theo m.",
    "explanation": "Bước 1: n_P = (1; m; 2), n_Q = (2; −1; 1). n_P·n_Q = 2 − m + 2 = 4 − m; |n_P| = √(m² + 5); |n_Q| = √6.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì (P) ⊥ (Q) ⇔ n_P·n_Q = 0 ⇔ 4 − m = 0 ⇔ m = 4.\nÝ b) SAI vì song song cần 1/2 = m/(−1) = 2/1; nhưng 1/2 ≠ 2/1 nên không tồn tại m làm các hệ số tỉ lệ.\nÝ c) ĐÚNG vì với m = 1: n_P = (1; 1; 2), n_P·n_Q = 3, |n_P| = √6, |n_Q| = √6 nên cos = 3/6 = 1/2, góc bằng 60°.\nÝ d) SAI vì cos 60° = 1/2 ⇔ 4(4 − m)² = 6(m² + 5) ⇔ m² + 16m − 17 = 0 ⇔ m = 1 hoặc m = −17; tích hai giá trị là −17, không phải 17.\nMẹo: Khi bình phương phương trình lượng giác để giải tham số, nhớ rằng cosin góc giữa hai mặt phẳng dùng giá trị tuyệt đối nên không cần xét thêm trường hợp dấu."
  },
  {
    "id": "M12X_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Góc giữa mặt phẳng chứa tham số và mặt phẳng tọa độ",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Trong không gian Oxyz, cho mặt phẳng (P): 3x + 4y + mz − 7 = 0 với m > 0. Biết góc giữa (P) và mặt phẳng tọa độ (Oxy) bằng 45°. Giá trị của m bằng bao nhiêu?",
    "answer": "5",
    "hint": "Mặt phẳng (Oxy) có vectơ pháp tuyến k = (0; 0; 1); dùng cos 45° = |n·k|/(|n||k|) rồi giải phương trình theo m.",
    "explanation": "Bước 1: Vectơ pháp tuyến của (P) là n = (3; 4; m) với |n| = √(25 + m²); vectơ pháp tuyến của (Oxy) là k = (0; 0; 1), |k| = 1, n·k = m.\nBước 2: Góc giữa hai mặt phẳng bằng 45° nên cos 45° = |m|/√(25 + m²) = √2/2. Bình phương hai vế: m²/(25 + m²) = 1/2 ⇔ 2m² = 25 + m² ⇔ m² = 25.\nBước 3: Vì m > 0 nên m = 5.\nKiểm tra: với m = 5: |n| = √50 = 5√2 và cos = 5/(5√2) = √2/2, đúng cos 45°.\nLỗi thường gặp: quên giá trị tuyệt đối hay quên điều kiện m > 0 nên giữ cả m = −5, hoặc dùng sin thay cos làm sai phương trình.\nĐáp số: 5"
  },
  {
    "id": "M12X_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Hai mặt phẳng cắt nhau với mọi giá trị nguyên của tham số",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Có bao nhiêu số nguyên m thuộc đoạn [−10; 10] để hai mặt phẳng (P): x + (m − 1)y + z − 2 = 0 và (Q): 2x + y + (m + 1)z + 3 = 0 cắt nhau?",
    "answer": "21",
    "hint": "Hai mặt phẳng cắt nhau khi các vectơ pháp tuyến không cùng phương; hãy tìm điều kiện để chúng cùng phương rồi xem có giá trị m nào thỏa mãn đồng thời hay không.",
    "explanation": "Bước 1: Vectơ pháp tuyến n_P = (1; m − 1; 1) và n_Q = (2; 1; m + 1). Hai mặt phẳng cắt nhau khi và chỉ khi n_P và n_Q không cùng phương.\nBước 2: Nếu n_P = k·n_Q thì 1 = 2k nên k = 1/2. Khi đó m − 1 = k·1 = 1/2 ⇒ m = 3/2, và 1 = k(m + 1) ⇒ m + 1 = 2 ⇒ m = 1. Hai giá trị m = 3/2 và m = 1 mâu thuẫn nhau, nên không tồn tại m để hai vectơ pháp tuyến cùng phương.\nBước 3: Do đó với mọi m, hai mặt phẳng luôn cắt nhau. Trong đoạn [−10; 10] có 21 số nguyên.\nKiểm tra: với m = 1: n_P = (1; 0; 1), n_Q = (2; 1; 2) không cùng phương (thành phần y khác nhau), nên cắt nhau.\nLỗi thường gặp: chỉ giải một trong hai điều kiện (ví dụ m = 1) rồi loại giá trị đó, được 20; thực ra giá trị này không làm hai vectơ cùng phương.\nĐáp số: 21"
  },
  {
    "id": "M12X_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khoảng cách từ điểm đến mặt phẳng và giữa hai mặt phẳng song song",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho mặt phẳng (P): 2x + 3y − 6z + 14 = 0 và điểm M(1; −2; 3). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Khoảng cách từ gốc tọa độ O đến mặt phẳng (P) bằng 2.",
      "Khoảng cách từ điểm M đến mặt phẳng (P) bằng 8/7.",
      "Mặt phẳng (Q): 2x + 3y − 6z + 20 = 0 song song với (P) và cách (P) một khoảng bằng 3.",
      "Tập hợp các điểm cách mặt phẳng (P) một khoảng bằng 3 gồm hai mặt phẳng 2x + 3y − 6z + 35 = 0 và 2x + 3y − 6z − 7 = 0."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Dùng d(M, (P)) = |ax₀ + by₀ + cz₀ + d|/√(a² + b² + c²) với √(4 + 9 + 36) = 7; khoảng cách giữa hai mặt phẳng song song bằng |d₁ − d₂|/|n| khi cùng hệ số a, b, c.",
    "explanation": "Bước 1: Vectơ pháp tuyến của (P) là n = (2; 3; −6) với |n| = √(4 + 9 + 36) = 7.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì d(O, (P)) = |14|/7 = 2.\nÝ b) ĐÚNG vì với M(1; −2; 3): 2·1 + 3·(−2) − 6·3 + 14 = 2 − 6 − 18 + 14 = −8, nên d(M, (P)) = 8/7.\nÝ c) SAI vì (Q) song song với (P) (cùng hệ số x, y, z, hệ số tự do khác) nhưng khoảng cách giữa chúng là |20 − 14|/7 = 6/7 ≠ 3.\nÝ d) ĐÚNG vì các mặt phẳng song song với (P) có dạng 2x + 3y − 6z + k = 0 với |k − 14|/7 = 3 ⇔ k − 14 = ±21 ⇔ k = 35 hoặc k = −7; đó chính là hai mặt phẳng đã nêu.\nMẹo: Điểm cách một mặt phẳng cho trước một khoảng không đổi nằm trên hai mặt phẳng song song nằm hai phía của mặt phẳng ấy."
  },
  {
    "id": "M12X_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm trên trục tọa độ cách đều mặt phẳng",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho mặt phẳng (P): x + 2y + 2z − 9 = 0 và các điểm A(1; 1; 1), B(3; 2; 1). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Điểm B thuộc mặt phẳng (P).",
      "Khoảng cách từ điểm A đến mặt phẳng (P) bằng 4.",
      "Trên trục Ox có hai điểm cách mặt phẳng (P) một khoảng bằng 3, hoành độ của chúng là 0 và 18.",
      "Trên trục Ox có đúng một điểm M cách đều mặt phẳng (P) và mặt phẳng (Oyz)."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Điểm trên trục Ox có dạng M(t; 0; 0); khoảng cách từ M đến (P) là |t − 9|/3 và khoảng cách từ M đến (Oyz) là |t|; hãy giải các phương trình có giá trị tuyệt đối.",
    "explanation": "Bước 1: Mặt phẳng (P) có |n| = √(1 + 4 + 4) = 3. Điểm trên trục Ox là M(t; 0; 0) nên d(M, (P)) = |t − 9|/3 và d(M, (Oyz)) = |t|.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì tọa độ B(3; 2; 1) thỏa 3 + 4 + 2 − 9 = 0.\nÝ b) SAI vì 1 + 2 + 2 − 9 = −4 nên d(A, (P)) = 4/3, không phải 4.\nÝ c) ĐÚNG vì |t − 9|/3 = 3 ⇔ |t − 9| = 9 ⇔ t = 18 hoặc t = 0.\nÝ d) SAI vì |t − 9|/3 = |t| ⇔ t − 9 = 3t hoặc t − 9 = −3t ⇔ t = −9/2 hoặc t = 9/4; có hai điểm chứ không phải một điểm.\nMẹo: Phương trình chứa giá trị tuyệt đối hai vế luôn cho hai trường hợp dấu; đừng bỏ sót trường hợp thứ hai."
  },
  {
    "id": "M12X_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Khoảng cách từ gốc tọa độ đến mặt phẳng đi qua ba điểm trên các trục",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Trong không gian Oxyz, cho các điểm A(1; 0; 0), B(0; 2; 0) và C(0; 0; 3). Khoảng cách từ gốc tọa độ O đến mặt phẳng (ABC) bằng bao nhiêu? (làm tròn kết quả đến hàng phần trăm)",
    "answer": "0,86",
    "hint": "Viết phương trình mặt phẳng (ABC) theo đoạn chắn, đưa về dạng tổng quát có hệ số nguyên rồi dùng công thức khoảng cách từ điểm đến mặt phẳng.",
    "explanation": "Bước 1: Mặt phẳng (ABC) có phương trình theo đoạn chắn x/1 + y/2 + z/3 = 1. Nhân hai vế với 6 ta được 6x + 3y + 2z − 6 = 0.\nBước 2: Công thức khoảng cách: d(O, (ABC)) = |6·0 + 3·0 + 2·0 − 6|/√(6² + 3² + 2²) = 6/√(36 + 9 + 4) = 6/√49 = 6/7.\nBước 3: 6/7 ≈ 0,857142... nên làm tròn đến hàng phần trăm được 0,86.\nKiểm tra: có thể tính qua thể tích tứ diện OABC: V = (1/6)·1·2·3 = 1; S_ABC = (1/2)|[AB, AC]| = (1/2)|(6; 3; 2)| = 7/2; d = 3V/S = 3/(7/2) = 6/7, trùng khớp.\nLỗi thường gặp: quên nhân để đưa phương trình về hệ số nguyên (được mẫu số khác) hoặc quên dấu giá trị tuyệt đối ở tử số.\nĐáp số: 0,86"
  },
  {
    "id": "M12X_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm trên trục Oz cách đều hai mặt phẳng",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Trong không gian Oxyz, cho hai mặt phẳng (P): 2x + 2y − z + 3 = 0 và (Q): x − 2y + 2z − 3 = 0. Gọi S là tổng cao độ của tất cả các điểm M thuộc trục Oz cách đều hai mặt phẳng (P) và (Q). Giá trị của S bằng bao nhiêu?",
    "answer": "2",
    "hint": "Điểm trên trục Oz có dạng M(0; 0; t); lập hai khoảng cách theo t (cả hai mẫu số đều bằng 3) rồi giải phương trình giá trị tuyệt đối.",
    "explanation": "Bước 1: Điểm M thuộc Oz có dạng M(0; 0; t). Hai mặt phẳng đều có vectơ pháp tuyến độ dài 3: |(2; 2; −1)| = 3 và |(1; −2; 2)| = 3. Do đó d(M, (P)) = |−t + 3|/3 và d(M, (Q)) = |2t − 3|/3.\nBước 2: Cho hai khoảng cách bằng nhau: |3 − t| = |2t − 3| ⇔ 3 − t = 2t − 3 hoặc 3 − t = −(2t − 3). Trường hợp 1: 3t = 6 nên t = 2; trường hợp 2: 3 − t = 3 − 2t nên t = 0.\nBước 3: Có hai điểm M(0; 0; 2) và M(0; 0; 0). Tổng cao độ S = 2 + 0 = 2.\nKiểm tra: tại t = 2 cả hai khoảng cách bằng 1/3; tại t = 0 cả hai khoảng cách bằng 1.\nLỗi thường gặp: chỉ giải một trường hợp dấu (được t = 2 hoặc t = 0) hoặc quên rằng gốc tọa độ O cũng là một điểm thỏa mãn.\nĐáp số: 2"
  },
  {
    "id": "M12X_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Tâm, bán kính và các điểm thuộc mặt cầu",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho mặt cầu (S): x² + y² + z² + 2x − 6y + 4z − 11 = 0. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Mặt cầu (S) có tâm I(−1; 3; −2).",
      "Mặt cầu (S) có bán kính bằng √3.",
      "Điểm A(2; 7; −2) thuộc mặt cầu (S).",
      "Mặt phẳng (Oxy) cắt mặt cầu (S) theo một đường tròn có bán kính bằng √21."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Đưa phương trình về dạng x² + y² + z² − 2ax − 2by − 2cz + d = 0 để đọc tâm (a; b; c) và bán kính R = √(a² + b² + c² − d); nhớ dấu của hệ số tự do d.",
    "explanation": "Bước 1: So sánh với dạng −2ax − 2by − 2cz + d = 0 ta có −2a = 2, −2b = −6, −2c = 4, d = −11, suy ra a = −1, b = 3, c = −2. Bán kính R = √(a² + b² + c² − d) = √(1 + 9 + 4 + 11) = √25 = 5.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì tâm là I(a; b; c) = (−1; 3; −2).\nÝ b) SAI vì R = √(1 + 9 + 4 − (−11)) = 5; giá trị √3 chỉ có khi nhầm dấu hệ số tự do (tính 14 − 11).\nÝ c) ĐÚNG vì IA = |(3; 4; 0)| = √(9 + 16) = 5 = R, hoặc thay A(2; 7; −2) vào phương trình: 4 + 49 + 4 + 4 − 42 − 8 − 11 = 0.\nÝ d) ĐÚNG vì khoảng cách từ I đến (Oxy) bằng |z_I| = 2 nên đường tròn giao tuyến có bán kính r = √(R² − 2²) = √(25 − 4) = √21.\nMẹo: Trong công thức R² = a² + b² + c² − d, hệ số tự do d có dấu quyết định; hệ số tự do âm làm bán kính lớn hơn."
  },
  {
    "id": "M12X_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Vùng phủ sóng hình cầu của trạm phát sóng",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Trong không gian Oxyz (đơn vị: km), một trạm phát sóng đặt tại điểm I(2; −1; 1) và phủ sóng trong phạm vi khối cầu có bán kính 6 km. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Biên của vùng phủ sóng là mặt cầu có phương trình (x − 2)² + (y + 1)² + (z − 1)² = 36.",
      "Điểm A(4; 1; 4) nằm trong vùng phủ sóng.",
      "Điểm B(2; 5; 5) nằm trong vùng phủ sóng.",
      "Nếu tăng bán kính phủ sóng thêm 2 km thì thể tích vùng phủ sóng tăng thêm 296π km³."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Điểm nằm trong vùng phủ sóng khi IM² ≤ 36; thể tích khối cầu là V = (4/3)πR³ nên hãy tính hiệu V(8) − V(6).",
    "explanation": "Bước 1: Mặt cầu tâm I(2; −1; 1) bán kính R = 6 có phương trình (x − 2)² + (y + 1)² + (z − 1)² = 36; điểm M nằm trong khối cầu khi IM² ≤ 36.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG theo phương trình mặt cầu tâm I bán kính 6.\nÝ b) ĐÚNG vì IA² = (4 − 2)² + (1 + 1)² + (4 − 1)² = 4 + 4 + 9 = 17 < 36 nên A nằm trong vùng phủ sóng.\nÝ c) SAI vì IB² = 0² + (5 + 1)² + (5 − 1)² = 36 + 16 = 52 > 36 nên B nằm ngoài vùng phủ sóng.\nÝ d) SAI vì V(6) = (4/3)π·216 = 288π và V(8) = (4/3)π·512 = 2048π/3, phần tăng thêm là (4/3)π(512 − 216) = 1184π/3 ≈ 394,7π km³, không phải 296π.\nMẹo: Thể tích khối cầu tăng theo lập phương của bán kính nên tăng bán kính một ít cũng làm thể tích tăng nhiều; đừng lấy hiệu hai bán kính nhân với hằng số."
  },
  {
    "id": "M12X_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Mặt cầu có tâm thuộc trục tọa độ và đi qua hai điểm",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Trong không gian Oxyz, cho hai điểm A(1; 2; 1) và B(−1; 0; 3). Mặt cầu (S) có tâm I thuộc trục Oz và đi qua cả hai điểm A, B. Bình phương bán kính R² của mặt cầu (S) bằng bao nhiêu?",
    "answer": "5",
    "hint": "Tâm có dạng I(0; 0; t); vì mặt cầu đi qua A và B nên IA = IB, từ đó tìm t rồi tính R² = IA².",
    "explanation": "Bước 1: Vì I thuộc Oz nên I(0; 0; t). Khi đó IA² = 1² + 2² + (1 − t)² = 5 + (1 − t)² và IB² = (−1)² + 0² + (3 − t)² = 1 + (3 − t)².\nBước 2: Mặt cầu đi qua A và B nên IA² = IB²: 5 + 1 − 2t + t² = 1 + 9 − 6t + t² ⇔ 6 − 2t = 10 − 6t ⇔ 4t = 4 ⇔ t = 1. Tâm I(0; 0; 1).\nBước 3: R² = IA² = 5 + (1 − 1)² = 5 (và IB² = 1 + 4 = 5).\nKiểm tra: IA = (1; 2; 0) có độ dài √5, IB = (−1; 0; 2) cũng có độ dài √5, nên R = √5 và R² = 5.\nLỗi thường gặp: quên rằng tọa độ x, y của tâm bằng 0 (làm mất các hằng số 1² + 2²) hoặc trả lời bán kính R = √5 thay vì R² = 5 như đề yêu cầu.\nĐáp số: 5"
  },
  {
    "id": "M12X_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Bán kính nhỏ nhất của họ mặt cầu chứa tham số",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Cho họ mặt cầu (Sₘ): x² + y² + z² − 2mx + 4my − 2z + 4m² + 2m − 4 = 0 (m là tham số thực). Bán kính nhỏ nhất của các mặt cầu (Sₘ) bằng bao nhiêu?",
    "answer": "2",
    "hint": "Đọc tâm I(m; −2m; 1), tính R² = a² + b² + c² − d theo m rồi đưa về dạng bình phương cộng hằng số để tìm giá trị nhỏ nhất.",
    "explanation": "Bước 1: So sánh với dạng x² + y² + z² − 2ax − 2by − 2cz + d = 0 ta có a = m, b = −2m, c = 1, d = 4m² + 2m − 4.\nBước 2: R² = a² + b² + c² − d = m² + 4m² + 1 − (4m² + 2m − 4) = m² − 2m + 5 = (m − 1)² + 4 > 0 với mọi m, nên (Sₘ) luôn là mặt cầu.\nBước 3: R² nhỏ nhất bằng 4 khi m = 1, do đó bán kính nhỏ nhất là R = √4 = 2.\nKiểm tra: với m = 1 phương trình trở thành x² + y² + z² − 2x + 4y − 2z + 4 + 2 − 4 = 0, tâm (1; −2; 1), R² = 1 + 4 + 1 − 2 = 4, đúng.\nLỗi thường gặp: quên dấu trừ trước d khi tính R² nên được R² = 9m² + 2m − 3, hoặc quên rằng giá trị nhỏ nhất của bình phương (m − 1)² là 0 chứ không phải của cả biểu thức.\nĐáp số: 2"
  },
  {
    "id": "M12X_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tương đối của mặt phẳng và mặt cầu, đường tròn giao tuyến",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho mặt cầu (S): x² + y² + z² − 2x + 4y − 4z − 16 = 0 và mặt phẳng (P): 2x − 2y + z + 1 = 0. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Khoảng cách từ tâm của (S) đến mặt phẳng (P) bằng 3.",
      "Mặt phẳng (P) tiếp xúc với mặt cầu (S).",
      "Hình tròn giao tuyến của (P) và (S) có diện tích bằng 25π.",
      "Mặt phẳng 2x − 2y + z + m = 0 tiếp xúc với (S) khi và chỉ khi m = 7 hoặc m = −23."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Tìm tâm I và bán kính R của (S), tính d(I, (P)) rồi so sánh với R; bán kính đường tròn giao tuyến là r = √(R² − d²).",
    "explanation": "Bước 1: Mặt cầu (S) có tâm I(1; −2; 2) và R = √(1 + 4 + 4 + 16) = 5. Với (P): 2x − 2y + z + 1 = 0: d(I, (P)) = |2 + 4 + 2 + 1|/√(4 + 4 + 1) = 9/3 = 3.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG theo phép tính d(I, (P)) = 3.\nÝ b) SAI vì d = 3 < R = 5 nên (P) cắt (S) theo một đường tròn, không tiếp xúc.\nÝ c) SAI vì bán kính đường tròn giao tuyến là r = √(25 − 9) = 4, diện tích hình tròn là πr² = 16π, không phải 25π (25π là diện tích hình tròn lớn của mặt cầu).\nÝ d) ĐÚNG vì tiếp xúc khi d(I, (P_m)) = R ⇔ |8 + m|/3 = 5 ⇔ |m + 8| = 15 ⇔ m = 7 hoặc m = −23.\nMẹo: Khi đã có d(I, (P)) và R, nhớ công thức r² = R² − d² cho đường tròn giao tuyến; đừng dùng R làm bán kính đường tròn."
  },
  {
    "id": "M12X_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Mặt phẳng tiếp diện của mặt cầu tại một điểm",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho mặt cầu (S): (x − 1)² + (y + 1)² + (z − 2)² = 9 và điểm M(3; −2; 4). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Điểm M thuộc mặt cầu (S).",
      "Mặt phẳng tiếp diện của (S) tại M có phương trình 2x − y + 2z − 16 = 0.",
      "Mặt phẳng tiếp diện của (S) tại M cắt trục Oz tại điểm có cao độ bằng 16.",
      "Có đúng hai mặt phẳng tiếp xúc với (S) và song song với mặt phẳng (Q): 2x − y + 2z + 1 = 0, trong đó có tiếp diện của (S) tại M."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Tiếp diện tại M nhận IM làm vectơ pháp tuyến; các mặt phẳng song song với (Q) có dạng 2x − y + 2z + k = 0 và tiếp xúc khi khoảng cách từ tâm bằng bán kính.",
    "explanation": "Bước 1: Mặt cầu có tâm I(1; −1; 2), R = 3. Ta có IM = (2; −1; 2), |IM| = √(4 + 1 + 4) = 3.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì IM = 3 = R nên M nằm trên mặt cầu.\nÝ b) ĐÚNG vì tiếp diện qua M nhận IM = (2; −1; 2) làm vectơ pháp tuyến: 2(x − 3) − (y + 2) + 2(z − 4) = 0 ⇔ 2x − y + 2z − 16 = 0.\nÝ c) SAI vì cắt trục Oz khi x = y = 0: 2z − 16 = 0 nên z = 8, không phải 16.\nÝ d) ĐÚNG vì mặt phẳng 2x − y + 2z + k = 0 tiếp xúc (S) khi |2·1 + 1 + 2·2 + k|/3 = 3 ⇔ |7 + k| = 9 ⇔ k = 2 hoặc k = −16; hai mặt phẳng đó là 2x − y + 2z + 2 = 0 và 2x − y + 2z − 16 = 0 (tiếp diện tại M).\nMẹo: Với một phương cho trước của pháp tuyến luôn có hai tiếp diện song song, nằm đối xứng nhau qua tâm mặt cầu."
  },
  {
    "id": "M12X_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Diện tích hình tròn giao tuyến của mặt phẳng và mặt cầu",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Trong không gian Oxyz, cho mặt cầu (S): (x − 1)² + (y − 2)² + (z + 1)² = 25 và mặt phẳng (P): 2x − 2y + z + 12 = 0. Mặt phẳng (P) cắt (S) theo một hình tròn có diện tích bằng kπ. Giá trị của k bằng bao nhiêu?",
    "answer": "16",
    "hint": "Tính khoảng cách d từ tâm I của mặt cầu đến (P), sau đó bán kính hình tròn giao tuyến là r = √(R² − d²) và diện tích là πr².",
    "explanation": "Bước 1: Mặt cầu (S) có tâm I(1; 2; −1) và bán kính R = 5. Khoảng cách từ I đến (P): d = |2·1 − 2·2 + (−1) + 12|/√(4 + 4 + 1) = |2 − 4 − 1 + 12|/3 = 9/3 = 3.\nBước 2: Vì d = 3 < R = 5 nên (P) cắt (S) theo một đường tròn có bán kính r = √(R² − d²) = √(25 − 9) = 4.\nBước 3: Diện tích hình tròn giao tuyến là πr² = 16π, nên k = 16.\nKiểm tra: tam giác vuông tạo bởi tâm I, hình chiếu H của I lên (P) và một điểm trên đường tròn có các cạnh 3, 4, 5, đúng bộ ba Pytago.\nLỗi thường gặp: dùng R thay cho r (được 25) hoặc tính nhầm d = 9 vì quên chia cho độ dài vectơ pháp tuyến 3.\nĐáp số: 16"
  },
  {
    "id": "M12X_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đường tròn giao tuyến có chu vi cho trước, tìm tham số",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Trong không gian Oxyz, cho mặt cầu (S): (x − 1)² + (y + 2)² + (z − 3)² = 25 và mặt phẳng (Pₘ): 2x − 2y + z + m = 0. Biết (Pₘ) cắt (S) theo một đường tròn có chu vi bằng 8π. Tổng tất cả các giá trị của m bằng bao nhiêu?",
    "answer": "-18",
    "hint": "Từ chu vi 2πr = 8π suy ra r, sau đó d = √(R² − r²) và giải phương trình d(I, (Pₘ)) = d với giá trị tuyệt đối.",
    "explanation": "Bước 1: Chu vi 2πr = 8π nên r = 4. Mặt cầu có tâm I(1; −2; 3), R = 5 nên khoảng cách từ tâm đến mặt phẳng là d = √(R² − r²) = √(25 − 16) = 3.\nBước 2: d(I, (Pₘ)) = |2·1 − 2·(−2) + 3 + m|/√(4 + 4 + 1) = |9 + m|/3. Cho bằng 3: |9 + m| = 9 ⇔ m + 9 = 9 hoặc m + 9 = −9 ⇔ m = 0 hoặc m = −18.\nBước 3: Tổng các giá trị của m là 0 + (−18) = -18.\nKiểm tra: với m = 0 hoặc m = −18 ta có d = 3 < 5 nên mặt phẳng cắt mặt cầu và bán kính giao tuyến √(25 − 9) = 4, chu vi 8π, thỏa mãn.\nLỗi thường gặp: nhầm r = 8 (lấy chu vi làm bán kính) hoặc chỉ giải một trường hợp dấu của |9 + m| nên bỏ sót m = −18.\nĐáp số: -18"
  },
  {
    "id": "M12X_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Khảo sát hàm phân thức bậc hai trên bậc nhất",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hàm số y = (x² − 2x + 2)/(x − 1) có đồ thị (C). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Đường thẳng x = 1 là tiệm cận đứng của đồ thị (C).",
      "Đường thẳng y = x − 1 là tiệm cận xiên của đồ thị (C).",
      "Giá trị cực đại của hàm số lớn hơn giá trị cực tiểu của hàm số.",
      "Đường thẳng y = 3 cắt đồ thị (C) tại hai điểm phân biệt."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Chia đa thức để viết y = x − 1 + 1/(x − 1), tính y' để lập bảng biến thiên; với ý cuối đặt t = x − 1 và giải phương trình t + 1/t = 4.",
    "explanation": "Bước 1: Chia đa thức: y = x − 1 + 1/(x − 1). Đạo hàm y' = 1 − 1/(x − 1)² = x(x − 2)/(x − 1)², có hai nghiệm x = 0 và x = 2 (cùng khác 1). Ta có y' > 0 trên (−∞; 0) và (2; +∞), y' < 0 trên (0; 1) và (1; 2).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì khi x → 1 thì tử số tiến đến 1 ≠ 0 còn mẫu tiến đến 0 nên y → ∞.\nÝ b) ĐÚNG vì y − (x − 1) = 1/(x − 1) → 0 khi x → ±∞.\nÝ c) SAI vì y_CĐ = y(0) = 2/(−1) = −2 và y_CT = y(2) = 2/1 = 2, mà −2 < 2 nên giá trị cực đại nhỏ hơn giá trị cực tiểu.\nÝ d) ĐÚNG vì y = 3 ⇔ (x − 1) + 1/(x − 1) = 3; đặt t = x − 1 ta được t² − 4t + 1 = 0 có Δ = 12 > 0 nên hai nghiệm t = 2 ± √3 (đều khác 0), cho hai giao điểm.\nMẹo: Với hàm phân thức có cực trị, giá trị cực đại có thể nhỏ hơn giá trị cực tiểu vì đồ thị gồm hai nhánh tách rời."
  },
  {
    "id": "M12X_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tứ diện vuông OABC trong Oxyz: mặt phẳng, mặt cầu ngoại tiếp",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho các điểm A(2; 0; 0), B(0; 4; 0), C(0; 0; 4) và O là gốc tọa độ. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Mặt phẳng (ABC) có phương trình 2x + y + z − 4 = 0.",
      "Thể tích khối tứ diện OABC bằng 8.",
      "Mặt cầu ngoại tiếp tứ diện OABC có tâm I(1; 2; 2) và bán kính bằng 3.",
      "Đường tròn ngoại tiếp tam giác ABC có bán kính bằng 5√3/3."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Dùng phương trình đoạn chắn cho (ABC); tứ diện OABC có ba cạnh đôi một vuông góc nên V = OA·OB·OC/6; đường tròn ngoại tiếp ABC là giao của (ABC) với mặt cầu ngoại tiếp.",
    "explanation": "Bước 1: Theo phương trình đoạn chắn, (ABC): x/2 + y/4 + z/4 = 1 ⇔ 2x + y + z − 4 = 0.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG theo phương trình đoạn chắn; thử A: 4 − 4 = 0, B: 4 − 4 = 0, C: 4 − 4 = 0.\nÝ b) SAI vì V = (1/6)·OA·OB·OC = (1/6)·2·4·4 = 16/3, không phải 8.\nÝ c) ĐÚNG vì tâm mặt cầu ngoại tiếp tứ diện vuông là điểm I(OA/2; OB/2; OC/2) = (1; 2; 2) và R = IO = √(1 + 4 + 4) = 3; kiểm tra IA² = 1 + 4 + 4 = 9, IB² = 1 + 4 + 4 = 9, IC² = 9.\nÝ d) ĐÚNG vì d(I, (ABC)) = |2 + 2 + 2 − 4|/√6 = 2/√6 nên bán kính đường tròn giao tuyến r² = 9 − 4/6 = 25/3, r = 5/√3 = 5√3/3; đó chính là bán kính đường tròn ngoại tiếp tam giác ABC.\nMẹo: Đường tròn ngoại tiếp tam giác ABC chính là giao tuyến của mặt phẳng (ABC) với mặt cầu ngoại tiếp tứ diện."
  },
  {
    "id": "M12X_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Giá trị lớn nhất của hàm số chứa căn thức",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Giá trị lớn nhất của hàm số y = x + √(4 − x²) bằng bao nhiêu? (làm tròn kết quả đến hàng phần trăm)",
    "answer": "2,83",
    "hint": "Tìm tập xác định [−2; 2], giải y' = 0 và so sánh giá trị tại điểm tới hạn với hai đầu mút của tập xác định.",
    "explanation": "Bước 1: Hàm số xác định và liên tục trên [−2; 2]. Ta có y' = 1 − x/√(4 − x²) với x thuộc (−2; 2).\nBước 2: y' = 0 ⇔ √(4 − x²) = x, cần x ≥ 0 và 4 − x² = x² ⇔ x² = 2 ⇔ x = √2. Tính y(√2) = √2 + √(4 − 2) = 2√2 ≈ 2,828; y(−2) = −2 + 0 = −2; y(2) = 2 + 0 = 2.\nBước 3: Giá trị lớn nhất là 2√2 ≈ 2,83 (tại x = √2).\nKiểm tra: y' > 0 trên (−2; √2) và y' < 0 trên (√2; 2) nên x = √2 là điểm cực đại; ngoài ra theo bất đẳng thức Bu-nhi-a-cốp-xki: x + √(4 − x²) ≤ √2·√(x² + 4 − x²) = 2√2.\nLỗi thường gặp: quên điều kiện x ≥ 0 khi bình phương phương trình (có thể lấy nhầm x = −√2) hoặc không làm tròn theo yêu cầu.\nĐáp số: 2,83"
  },
  {
    "id": "M12X_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Cực trị của hàm phân thức chứa tham số",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Biết hàm số y = (x² + mx + 1)/(x + 1) đạt cực đại tại x = −2. Giá trị cực đại của hàm số bằng bao nhiêu?",
    "answer": "-3",
    "hint": "Tính y' bằng quy tắc đạo hàm của thương, dùng điều kiện y'(−2) = 0 để tìm m rồi kiểm tra dấu y' để chắc chắn đó là cực đại.",
    "explanation": "Bước 1: y' = [(2x + m)(x + 1) − (x² + mx + 1)]/(x + 1)² = (x² + 2x + m − 1)/(x + 1)². Hàm số đạt cực trị tại x = −2 nên y'(−2) = 0: tử số 4 − 4 + m − 1 = 0 ⇔ m = 1.\nBước 2: Với m = 1: y' = x(x + 2)/(x + 1)². Dấu của y': dương khi x < −2, âm khi −2 < x < −1, âm khi −1 < x < 0, dương khi x > 0. Do đó y' đổi dấu từ dương sang âm tại x = −2 nên đó là điểm cực đại.\nBước 3: Giá trị cực đại y(−2) = (4 − 2 + 1)/(−2 + 1) = 3/(−1) = -3.\nKiểm tra: giá trị cực tiểu y(0) = 1, lớn hơn giá trị cực đại −3, đúng đặc điểm của hàm phân thức có hai nhánh.\nLỗi thường gặp: dừng ở điều kiện y'(−2) = 0 mà không kiểm tra đó là cực đại hay cực tiểu, hoặc tính nhầm mẫu x + 1 = −1 nên mất dấu âm.\nĐáp số: -3"
  },
  {
    "id": "M12X_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyên hàm của đa thức và điều kiện ban đầu",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hàm số f(x) = 4x³ − 6x + 2 và F(x) là một nguyên hàm của f(x) trên ℝ thỏa mãn F(1) = 3. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Họ nguyên hàm của f(x) là x⁴ − 3x² + 2x + C.",
      "Hàm số F(x) = x⁴ − 3x² + 2x + 1.",
      "Giá trị F(0) bằng 3.",
      "Giá trị F(2) bằng 11."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Dùng bảng nguyên hàm của xⁿ để có họ nguyên hàm, sau đó thay điều kiện F(1) = 3 để tìm hằng số C rồi tính các giá trị còn lại.",
    "explanation": "Bước 1: Áp dụng ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C: ∫(4x³ − 6x + 2)dx = x⁴ − 3x² + 2x + C. Từ F(1) = 3: 1 − 3 + 2 + C = 3 nên C = 3, do đó F(x) = x⁴ − 3x² + 2x + 3.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG theo bảng nguyên hàm: 4x³ → x⁴, −6x → −3x², 2 → 2x.\nÝ b) SAI vì với hằng số 1 ta được F(1) = 1 − 3 + 2 + 1 = 1 ≠ 3; hằng số đúng là C = 3.\nÝ c) ĐÚNG vì F(0) = 0 − 0 + 0 + 3 = 3.\nÝ d) ĐÚNG vì F(2) = 16 − 12 + 4 + 3 = 11 (cũng bằng F(0) + ∫₀² f(x)dx = 3 + 8).\nMẹo: Một nguyên hàm xác định duy nhất bởi một điều kiện ban đầu; luôn thay điều kiện vào để tìm C trước khi tính giá trị."
  },
  {
    "id": "M12X_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyên hàm trong bài toán chuyển động thẳng",
    "category": "application",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một vật chuyển động thẳng với gia tốc a(t) = 6t − 4 (m/s²), t tính bằng giây, t ≥ 0. Biết vận tốc ban đầu v(0) = 5 m/s và tại thời điểm ban đầu vật ở gốc tọa độ, s(0) = 0. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Vận tốc của vật tại thời điểm t là v(t) = 3t² − 4t + 5 (m/s).",
      "Vận tốc của vật tại thời điểm t = 2 giây bằng 13 m/s.",
      "Quãng đường vật đi được sau 3 giây đầu bằng 21 m.",
      "Vận tốc nhỏ nhất của vật bằng 11/3 m/s."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Vận tốc là nguyên hàm của gia tốc, quãng đường là nguyên hàm của vận tốc; dùng v(0) và s(0) để tìm hằng số; vận tốc nhỏ nhất tìm bằng đạo hàm của v.",
    "explanation": "Bước 1: v(t) = ∫a(t)dt = 3t² − 4t + C₁, với v(0) = 5 nên C₁ = 5. s(t) = ∫v(t)dt = t³ − 2t² + 5t + C₂, với s(0) = 0 nên C₂ = 0.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG theo kết quả v(t) = 3t² − 4t + 5.\nÝ b) SAI vì v(2) = 3·4 − 8 + 5 = 9 m/s, không phải 13 m/s.\nÝ c) SAI vì v(t) = 3(t − 2/3)² + 11/3 > 0 nên vật luôn chuyển động theo một chiều, quãng đường sau 3 giây là s(3) = 27 − 18 + 15 = 24 m, không phải 21 m.\nÝ d) ĐÚNG vì v(t) = 3t² − 4t + 5 là tam thức bậc hai có hệ số dương, đạt nhỏ nhất tại t = 2/3 với giá trị 3·(4/9) − 8/3 + 5 = 4/3 − 8/3 + 15/3 = 11/3 m/s.\nMẹo: Khi vận tốc không đổi dấu, quãng đường bằng độ dịch chuyển s(t) − s(0); nếu vận tốc đổi dấu phải chia khoảng."
  },
  {
    "id": "M12X_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tìm nguyên hàm thỏa điều kiện cho trước với hàm lượng giác",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Biết F(x) là một nguyên hàm của hàm số f(x) = 4sin x·cos x trên ℝ và F(π/4) = 3. Giá trị của F(π/6) bằng bao nhiêu? (viết dưới dạng số thập phân)",
    "answer": "2,5",
    "hint": "Nhận ra f(x) = 4sin x·cos x = (2sin²x)' để có nguyên hàm dạng 2sin²x + C, rồi dùng F(π/4) = 3 tìm hằng số C.",
    "explanation": "Bước 1: Vì (sin²x)' = 2sin x·cos x nên f(x) = 4sin x·cos x = (2sin²x)'. Do đó F(x) = 2sin²x + C.\nBước 2: Từ F(π/4) = 3: 2·(√2/2)² + C = 2·(1/2) + C = 1 + C = 3 nên C = 2. Vậy F(x) = 2sin²x + 2.\nBước 3: F(π/6) = 2·(1/2)² + 2 = 2·(1/4) + 2 = 0,5 + 2 = 2,5.\nKiểm tra: có thể dùng dạng khác f(x) = 2sin 2x, F(x) = −cos 2x + C', với F(π/4) = 0 + C' = 3 và F(π/6) = −1/2 + 3 = 2,5, cho cùng kết quả.\nLỗi thường gặp: quên hệ số 2 của đạo hàm (sin²x)' nên chọn F = sin²x + C, hoặc dùng sai giá trị sin(π/6) = √3/2 thay vì 1/2.\nĐáp số: 2,5"
  },
  {
    "id": "M12X_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Xác định hệ số của nguyên hàm bằng định nghĩa F'(x) = f(x)",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Biết F(x) = (ax² + bx + c)·√(2x − 3) là một nguyên hàm của hàm số f(x) = (20x² − 30x + 7)/√(2x − 3) trên khoảng (3/2; +∞), với a, b, c là các số thực. Giá trị của a + b + c bằng bao nhiêu?",
    "answer": "3",
    "hint": "Tính F'(x) bằng quy tắc đạo hàm của tích, quy đồng về cùng mẫu √(2x − 3) rồi đồng nhất hệ số tử số với 20x² − 30x + 7.",
    "explanation": "Bước 1: Do F là nguyên hàm của f nên F'(x) = f(x). Ta có F'(x) = (2ax + b)√(2x − 3) + (ax² + bx + c)/√(2x − 3) = [(2ax + b)(2x − 3) + ax² + bx + c]/√(2x − 3).\nBước 2: Khai triển tử số: 4ax² − 6ax + 2bx − 3b + ax² + bx + c = 5ax² + (3b − 6a)x + (c − 3b). Đồng nhất với 20x² − 30x + 7: 5a = 20 nên a = 4; 3b − 6a = −30 nên 3b = −6 và b = −2; c − 3b = 7 nên c = 7 + 3b = 1.\nBước 3: a + b + c = 4 + (−2) + 1 = 3.\nKiểm tra: thay lại a = 4, b = −2, c = 1: 5a = 20, 3b − 6a = −6 − 24 = −30, c − 3b = 1 + 6 = 7, khớp hoàn toàn với tử số của f(x).\nLỗi thường gặp: viết sai đạo hàm của √(2x − 3) thành 1/(2√(2x − 3)) (quên nhân với đạo hàm của biểu thức trong căn là 2) hoặc quên quy đồng nên đồng nhất hệ số sai.\nĐáp số: 3"
  },
  {
    "id": "M12X_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đổi biến u = x³ + 1 tìm nguyên hàm chứa căn",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Xét nguyên hàm I = ∫ x²·√(x³ + 1) dx bằng phương pháp đổi biến số, đặt u = x³ + 1. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Ta có du = 3x² dx.",
      "Sau khi đổi biến ta được I = ∫ √u du.",
      "Họ nguyên hàm của hàm số đã cho là I = (2/9)(x³ + 1)√(x³ + 1) + C.",
      "Nếu F(x) là một nguyên hàm của hàm số đã cho thỏa mãn F(0) = 2/9 thì F(2) = 6."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Tính du, tách x² dx = du/3 rồi tính ∫ u^(1/2) du/3; với ý cuối dùng F(0) để tìm hằng số C rồi tính F(2).",
    "explanation": "Bước 1: Đặt u = x³ + 1 thì du = 3x² dx, suy ra x² dx = du/3. Khi đó I = ∫ √u · (du/3) = (1/3)∫ u^(1/2) du = (1/3)·(2/3)u^(3/2) + C = (2/9)u^(3/2) + C = (2/9)(x³ + 1)√(x³ + 1) + C.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì (x³ + 1)' = 3x².\nÝ b) SAI vì còn hệ số: I = (1/3)∫ √u du, không phải ∫ √u du.\nÝ c) ĐÚNG theo kết quả ở Bước 1 (u^(3/2) = u·√u).\nÝ d) ĐÚNG vì F(x) = (2/9)(x³ + 1)^(3/2) + C và F(0) = 2/9 + C = 2/9 nên C = 0; khi đó F(2) = (2/9)·9^(3/2) = (2/9)·27 = 6.\nMẹo: Sau khi đặt u, phải biểu diễn toàn bộ biểu thức dưới dấu tích phân qua u, nhớ hệ số 1/3 từ du = 3x² dx."
  },
  {
    "id": "M12X_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyên hàm của hàm hữu tỉ dạng x/(x²+1)²",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho hàm số f(x) = x/(x² + 1)² và F(x) là nguyên hàm của f(x) trên ℝ thỏa mãn F(0) = 0. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Khi đặt u = x² + 1 thì du = 2x dx.",
      "Họ nguyên hàm của f(x) là −1/(2(x² + 1)) + C.",
      "Giá trị F(1) bằng 1/2.",
      "Giới hạn của F(x) khi x → +∞ bằng 1/2."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Đặt u = x² + 1 để đưa về ∫ u⁻² du/2; dùng F(0) = 0 tìm C rồi tính F(1) và giới hạn của F khi x → +∞.",
    "explanation": "Bước 1: Đặt u = x² + 1 thì du = 2x dx nên x dx = du/2. Khi đó ∫ x/(x² + 1)² dx = (1/2)∫ u⁻² du = (1/2)(−u⁻¹) + C = −1/(2(x² + 1)) + C. Từ F(0) = 0: −1/2 + C = 0 nên C = 1/2, vậy F(x) = 1/2 − 1/(2(x² + 1)).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì (x² + 1)' = 2x.\nÝ b) ĐÚNG theo kết quả ở Bước 1: ∫ u⁻² du = −1/u.\nÝ c) SAI vì F(1) = 1/2 − 1/(2·2) = 1/2 − 1/4 = 1/4, không phải 1/2.\nÝ d) ĐÚNG vì khi x → +∞ thì 1/(2(x² + 1)) → 0 nên F(x) → 1/2.\nMẹo: Nguyên hàm của hàm hữu tỉ có mẫu dạng lũy thừa của (x² + 1) và tử là x thường giải bằng cách đặt u là biểu thức trong mẫu."
  },
  {
    "id": "M12X_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đổi biến u = cos x tìm nguyên hàm thỏa điều kiện",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Biết F(x) là một nguyên hàm của hàm số f(x) = sin x/cos³x trên khoảng (−π/2; π/2) và F(0) = 2. Giá trị của F(π/3) bằng bao nhiêu? (viết dưới dạng số thập phân)",
    "answer": "3,5",
    "hint": "Đặt u = cos x thì du = −sin x dx, đưa về ∫ −u⁻³ du; sau đó dùng F(0) = 2 để tìm hằng số C.",
    "explanation": "Bước 1: Đặt u = cos x thì du = −sin x dx, suy ra ∫ sin x/cos³x dx = −∫ u⁻³ du = −(u⁻²/(−2)) + C = 1/(2u²) + C = 1/(2cos²x) + C.\nBước 2: Từ F(0) = 2: 1/(2·1) + C = 2 nên C = 3/2. Vậy F(x) = 1/(2cos²x) + 3/2.\nBước 3: F(π/3) = 1/(2·(1/2)²) + 3/2 = 1/(2·(1/4)) + 3/2 = 2 + 1,5 = 3,5.\nKiểm tra: đạo hàm của 1/(2cos²x) là (1/2)·(−2)cos⁻³x·(−sin x) = sin x/cos³x, đúng bằng f(x).\nLỗi thường gặp: mất dấu trừ khi đổi biến (du = −sin x dx) dẫn đến F = −1/(2cos²x) + C, hoặc tính sai cos(π/3) = √3/2 thay vì 1/2.\nĐáp số: 3,5"
  },
  {
    "id": "M12X_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Đổi biến căn thức để tìm nguyên hàm x³/√(x²+1)",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Biết F(x) là một nguyên hàm của hàm số f(x) = x³/√(x² + 1) trên ℝ và F(0) = −2/3. Giá trị của F(2√2) bằng bao nhiêu?",
    "answer": "6",
    "hint": "Đặt u = √(x² + 1) thì x² = u² − 1 và x dx = u du; đưa về nguyên hàm của một đa thức theo u rồi dùng F(0) để xác định hằng số.",
    "explanation": "Bước 1: Đặt u = √(x² + 1) thì u² = x² + 1, x² = u² − 1 và u du = x dx. Khi đó ∫ x³/√(x² + 1) dx = ∫ x²·(x dx)/√(x² + 1) = ∫ (u² − 1)·(u du)/u = ∫ (u² − 1) du = u³/3 − u + C.\nBước 2: F(x) = (x² + 1)√(x² + 1)/3 − √(x² + 1) + C. Từ F(0) = −2/3: 1/3 − 1 + C = −2/3 nên C = 0.\nBước 3: Với x = 2√2: x² + 1 = 9 nên u = 3, F(2√2) = 27/3 − 3 = 9 − 3 = 6.\nKiểm tra: F'(x) = (u² − 1)·u'/... = x²·(x/u) = x³/√(x² + 1) vì u' = x/u, đúng bằng f(x).\nLỗi thường gặp: thay x dx = du thay vì u du (quên rằng du = x dx/u) hoặc quên hằng số C vì không dùng điều kiện F(0).\nĐáp số: 6"
  },
  {
    "id": "M12X_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyên hàm từng phần của x²eˣ",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Xét nguyên hàm I = ∫ x²·eˣ dx bằng phương pháp nguyên hàm từng phần. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Chọn u = x² và dv = eˣ dx thì I = x²eˣ − 2∫ x·eˣ dx.",
      "Ta có ∫ x·eˣ dx = (x − 1)eˣ + C.",
      "Họ nguyên hàm của x²eˣ là (x² + 2x + 2)eˣ + C.",
      "Nếu F(x) là một nguyên hàm của x²eˣ thỏa mãn F(0) = 3 thì F(1) = e + 1."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Áp dụng công thức ∫u dv = uv − ∫v du hai lần theo thứ tự ưu tiên đa thức trước, rồi kiểm tra kết quả bằng cách lấy đạo hàm.",
    "explanation": "Bước 1: Công thức ∫u dv = uv − ∫v du. Lần 1: u = x², dv = eˣ dx suy ra du = 2x dx, v = eˣ nên I = x²eˣ − 2∫ x·eˣ dx. Lần 2: u = x, dv = eˣ dx cho ∫ x·eˣ dx = x·eˣ − ∫ eˣ dx = (x − 1)eˣ + C.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG theo phép tính lần 1.\nÝ b) ĐÚNG theo phép tính lần 2: x·eˣ − eˣ = (x − 1)eˣ.\nÝ c) SAI vì I = x²eˣ − 2(x − 1)eˣ + C = (x² − 2x + 2)eˣ + C (dấu của 2x là âm, không phải dương); kiểm tra: [(x² − 2x + 2)eˣ]' = (2x − 2 + x² − 2x + 2)eˣ = x²eˣ.\nÝ d) ĐÚNG vì F(x) = (x² − 2x + 2)eˣ + C, F(0) = 2 + C = 3 nên C = 1; khi đó F(1) = (1 − 2 + 2)e + 1 = e + 1.\nMẹo: Với tích đa thức bậc n và hàm mũ, đặt u là đa thức và lặp lại n lần, mỗi lần hạ bậc đa thức đi một."
  },
  {
    "id": "M12X_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyên hàm từng phần vòng của eˣ·sin x",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Xét các nguyên hàm I = ∫ eˣ·sin x dx và J = ∫ eˣ·cos x dx (cùng hằng số C tùy ý). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Áp dụng nguyên hàm từng phần hai lần cho I ta thu được đẳng thức I = eˣ sin x − eˣ cos x − I.",
      "Ta có I = (eˣ/2)(sin x + cos x) + C.",
      "Ta có J = (eˣ/2)(sin x + cos x) + C.",
      "Ta có ∫ eˣ(sin x + cos x) dx = eˣ sin x + C."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Áp dụng từng phần hai lần để đưa I về dạng chứa chính I (nguyên hàm vòng) rồi giải phương trình theo I; kiểm tra lại bằng cách lấy đạo hàm.",
    "explanation": "Bước 1: Từng phần lần 1 với u = sin x, dv = eˣ dx: I = eˣ sin x − ∫ eˣ cos x dx = eˣ sin x − J. Lần 2 với u = cos x, dv = eˣ dx: J = eˣ cos x + ∫ eˣ sin x dx = eˣ cos x + I.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì I = eˣ sin x − J = eˣ sin x − eˣ cos x − I.\nÝ b) SAI vì từ I = eˣ sin x − eˣ cos x − I suy ra 2I = eˣ(sin x − cos x), tức I = (eˣ/2)(sin x − cos x) + C; biểu thức có dấu cộng là của J.\nÝ c) ĐÚNG vì J = eˣ cos x + I = eˣ cos x + (eˣ/2)(sin x − cos x) = (eˣ/2)(sin x + cos x) + C.\nÝ d) ĐÚNG vì I + J = (eˣ/2)(sin x − cos x + sin x + cos x) = eˣ sin x + C; cũng có thể kiểm tra (eˣ sin x)' = eˣ sin x + eˣ cos x.\nMẹo: Với tích eˣ và sin x hoặc cos x, từng phần hai lần sẽ quay lại nguyên hàm ban đầu; coi nó là ẩn và giải phương trình bậc nhất."
  },
  {
    "id": "M12X_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyên hàm từng phần của x·e^(−x) với điều kiện ban đầu",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Biết F(x) là một nguyên hàm của hàm số f(x) = x·e^(−x) trên ℝ và F(0) = 2. Giá trị của F(−1) bằng bao nhiêu?",
    "answer": "3",
    "hint": "Dùng từng phần với u = x, dv = e^(−x) dx (chú ý v = −e^(−x)), rồi dùng F(0) = 2 để tìm hằng số C trước khi tính F(−1).",
    "explanation": "Bước 1: Đặt u = x, dv = e^(−x) dx thì du = dx, v = −e^(−x). Khi đó ∫ x·e^(−x) dx = −x·e^(−x) + ∫ e^(−x) dx = −x·e^(−x) − e^(−x) + C = −(x + 1)e^(−x) + C.\nBước 2: Từ F(0) = 2: −(0 + 1)·1 + C = 2 nên C = 3. Vậy F(x) = −(x + 1)e^(−x) + 3.\nBước 3: F(−1) = −(−1 + 1)·e + 3 = 0 + 3 = 3.\nKiểm tra: đạo hàm của −(x + 1)e^(−x) là −e^(−x) + (x + 1)e^(−x) = x·e^(−x), đúng bằng f(x).\nLỗi thường gặp: chọn sai v = e^(−x) (quên dấu trừ khi lấy nguyên hàm) dẫn đến F(x) sai dấu, hoặc quên cộng hằng số C khi tính F(−1).\nĐáp số: 3"
  },
  {
    "id": "M12X_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyên hàm từng phần của hàm ẩn f'(x)e^(2x)",
    "category": "exam",
    "difficulty": "hard",
    "type": "short",
    "question": "Cho F(x) = x³ là một nguyên hàm của hàm số f(x)·e²ˣ. Gọi G(x) là nguyên hàm của hàm số f'(x)·e²ˣ thỏa mãn G(0) = 1. Giá trị của G(1) bằng bao nhiêu?",
    "answer": "2",
    "hint": "Từ F'(x) = f(x)·e²ˣ suy ra f(x)·e²ˣ = 3x²; áp dụng từng phần cho ∫ f'(x)·e²ˣ dx với u = e²ˣ, dv = f'(x) dx.",
    "explanation": "Bước 1: Vì F(x) = x³ là nguyên hàm của f(x)·e²ˣ nên f(x)·e²ˣ = F'(x) = 3x² và ∫ f(x)·e²ˣ dx = x³ + C.\nBước 2: Tính ∫ f'(x)·e²ˣ dx bằng từng phần với u = e²ˣ, dv = f'(x) dx (du = 2e²ˣ dx, v = f(x)): ∫ f'(x)·e²ˣ dx = f(x)·e²ˣ − 2∫ f(x)·e²ˣ dx = 3x² − 2x³ + C. Vậy G(x) = 3x² − 2x³ + C.\nBước 3: Từ G(0) = 1 suy ra C = 1, do đó G(1) = 3 − 2 + 1 = 2.\nKiểm tra: G'(x) = 6x − 6x² và f'(x)e²ˣ = (f(x)e²ˣ)' − 2f(x)e²ˣ = 6x − 6x², hai vế trùng nhau.\nLỗi thường gặp: quên hệ số 2 khi đạo hàm e²ˣ (được G = 3x² − x³ + C) hoặc quên dùng điều kiện G(0) = 1 để xác định hằng số.\nĐáp số: 2"
  },
  {
    "id": "M12X_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tích phân hàm đổi dấu và công thức Newton - Leibniz",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hàm số f(x) = 2x - 4. Gọi I = ∫[0→5] f(x)dx và J = ∫[0→5] |f(x)| dx. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Một nguyên hàm của f(x) là F(x) = x² - 4x và I = F(5) - F(0) = 5.",
      "Hàm số f(x) đổi dấu trên đoạn [0; 5] và ∫[0→2] f(x)dx = -4.",
      "J = I = 5 vì |f(x)| = f(x) trên đoạn [0; 5].",
      "Tồn tại hai số thực dương k khác nhau sao cho ∫[0→k] f(x)dx = 0."
    ],
    "answers": [
      true,
      true,
      false,
      false
    ],
    "hint": "Tìm nghiệm của f(x) để xét dấu trên [0; 5], rồi dùng nguyên hàm F(x) để thay cận cho từng đoạn.",
    "explanation": "Bước 1: Công thức Newton - Leibniz: ∫[a→b] f(x)dx = F(b) - F(a) với F'(x) = f(x). Khi có dấu giá trị tuyệt đối phải chia đoạn tại nghiệm của f. Ở đây F(x) = x² - 4x và f(x) = 0 ⇔ x = 2.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì F(5) - F(0) = (25 - 20) - 0 = 5 nên I = 5.\nÝ b) ĐÚNG vì f(x) < 0 khi x < 2 và f(x) > 0 khi x > 2 (đổi dấu tại x = 2); ∫[0→2] f(x)dx = F(2) - F(0) = (4 - 8) - 0 = -4.\nÝ c) SAI vì trên [0; 2] ta có f(x) < 0 nên |f(x)| = -f(x): J = ∫[0→2] (4 - 2x)dx + ∫[2→5] (2x - 4)dx = 4 + [F(5) - F(2)] = 4 + (5 + 4) = 13, khác 5.\nÝ d) SAI vì ∫[0→k] f(x)dx = k² - 4k = k(k - 4) = 0 với k > 0 chỉ có đúng một nghiệm k = 4.\nMẹo: tích phân của hàm đổi dấu là 'diện tích có dấu'; muốn tổng diện tích phải chia đoạn tại các nghiệm rồi lấy giá trị tuyệt đối."
  },
  {
    "id": "M12X_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tích phân của hàm ẩn và tính chất tích phân",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho hàm số f(x) có đạo hàm liên tục trên đoạn [1; 3] và thỏa mãn f(1) = 2, f(3) = 8, ∫[1→3] f(x)dx = 10. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "∫[1→3] f'(x)dx = 6.",
      "∫[1→3] [2f'(x) + 1]dx = 13.",
      "∫[3→1] f(x)dx = -10.",
      "Dùng tích phân từng phần, ta được ∫[1→3] x·f'(x)dx = 12."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Dùng ∫[a→b] f'(x)dx = f(b) - f(a), tính chất đổi cận và công thức từng phần với u = x, dv = f'(x)dx.",
    "explanation": "Bước 1: Kiến thức nền: ∫[a→b] f'(x)dx = f(b) - f(a); ∫[b→a] f = -∫[a→b] f; tính chất tuyến tính của tích phân; công thức từng phần ∫u dv = uv - ∫v du.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì ∫[1→3] f'(x)dx = f(3) - f(1) = 8 - 2 = 6.\nÝ b) SAI vì ∫[1→3] [2f'(x) + 1]dx = 2·6 + ∫[1→3] 1dx = 12 + 2 = 14, không phải 13.\nÝ c) ĐÚNG vì đổi cận làm đổi dấu: ∫[3→1] f(x)dx = -∫[1→3] f(x)dx = -10.\nÝ d) ĐÚNG vì với u = x, dv = f'(x)dx ta có ∫[1→3] x·f'(x)dx = [x·f(x)] từ 1 đến 3 - ∫[1→3] f(x)dx = (3·8 - 1·2) - 10 = 22 - 10 = 12.\nMẹo: gặp tích phân chứa x·f'(x) hãy nghĩ ngay tới tích phân từng phần; chú ý hằng số 1 trong ý b) tạo thêm phần ∫1dx = độ dài đoạn lấy tích phân."
  },
  {
    "id": "M12X_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Quãng đường và độ dịch chuyển từ vận tốc",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một vật chuyển động thẳng với vận tốc v(t) = 12 - 3t (m/s), t tính bằng giây. Tính tổng quãng đường vật đi được trong 6 giây đầu tiên kể từ thời điểm t = 0 (đơn vị: mét).",
    "answer": "30",
    "hint": "Tìm thời điểm vận tốc đổi dấu rồi chia khoảng tích phân tại đó; quãng đường là tích phân của |v(t)|.",
    "explanation": "Bước 1: Quãng đường s = ∫|v(t)|dt, còn độ dịch chuyển = ∫v(t)dt. Vì v(t) = 0 ⇔ t = 4 nên vật đổi chiều chuyển động tại t = 4 s: v > 0 khi 0 ≤ t < 4 và v < 0 khi 4 < t ≤ 6.\nBước 2: Trên [0; 4]: ∫[0→4] (12 - 3t)dt = [12t - 3t²/2] từ 0 đến 4 = 48 - 24 = 24 (m). Trên [4; 6]: ∫[4→6] |12 - 3t|dt = ∫[4→6] (3t - 12)dt = [3t²/2 - 12t] từ 4 đến 6 = (54 - 72) - (24 - 48) = -18 + 24 = 6 (m).\nBước 3: Tổng quãng đường s = 24 + 6 = 30 m.\nKiểm tra: độ dịch chuyển ∫[0→6] v(t)dt = 72 - 54 = 18 = 24 - 6, nhỏ hơn quãng đường 30 là hợp lý vì vật có quay đầu.\nLỗi thường gặp: tính thẳng ∫[0→6] (12 - 3t)dt = 18 mà quên đặt giá trị tuyệt đối khi vận tốc âm.\nĐáp số: 30"
  },
  {
    "id": "M12X_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tích phân chứa dấu giá trị tuyệt đối của hàm bậc hai",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Tính giá trị của tích phân I = ∫[0→4] |x² - 4x + 3| dx.",
    "answer": "4",
    "hint": "Xét dấu tam thức x² - 4x + 3 trên [0; 4] (có hai nghiệm), bỏ dấu giá trị tuyệt đối trên từng đoạn rồi tính.",
    "explanation": "Bước 1: Tam thức x² - 4x + 3 = (x - 1)(x - 3) có nghiệm x = 1 và x = 3; nó dương trên [0; 1], âm trên (1; 3) và dương trên [3; 4]. Một nguyên hàm là F(x) = x³/3 - 2x² + 3x.\nBước 2: Tính các giá trị F(0) = 0; F(1) = 1/3 - 2 + 3 = 4/3; F(3) = 9 - 18 + 9 = 0; F(4) = 64/3 - 32 + 12 = 4/3.\nBước 3: I = [F(1) - F(0)] - [F(3) - F(1)] + [F(4) - F(3)] = 4/3 + 4/3 + 4/3 = 4.\nKiểm tra: mỗi phần có diện tích 4/3 và có ba phần, tổng 3·(4/3) = 4.\nLỗi thường gặp: bỏ dấu giá trị tuyệt đối và tính ∫[0→4] (x² - 4x + 3)dx = F(4) - F(0) = 4/3 (sai vì phần trên đoạn [1; 3] mang dấu âm).\nĐáp số: 4"
  },
  {
    "id": "M12X_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Đổi biến số và từng phần cho các tích phân cơ bản",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Xét ba tích phân I = ∫[0→1] 2x·e^(x²) dx, J = ∫[0→1] x·e^x dx và K = ∫[0→π/2] x·sin(x) dx. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Đặt u = x² thì du = 2x dx và I = ∫[0→1] e^u du.",
      "Giá trị của I bằng e.",
      "Dùng tích phân từng phần với u = x, dv = e^x dx, ta được J = 1.",
      "I + J + K = e - 1."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Với I đặt u = x² và đổi cận; với J và K đặt u = x rồi dùng ∫u dv = uv - ∫v du.",
    "explanation": "Bước 1: Kiến thức nền: đổi biến u = u(x) phải đổi cả cận (x = a → u(a), x = b → u(b)); tích phân từng phần ∫[a→b] u dv = [uv] từ a đến b - ∫[a→b] v du.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì khi u = x² thì du = 2x dx; x = 0 → u = 0, x = 1 → u = 1 nên I = ∫[0→1] e^u du.\nÝ b) SAI vì I = [e^u] từ 0 đến 1 = e - 1, không phải e.\nÝ c) ĐÚNG vì với u = x, dv = e^x dx ta có J = [x·e^x] từ 0 đến 1 - ∫[0→1] e^x dx = e - (e - 1) = 1.\nÝ d) SAI vì K = [-x·cos x] từ 0 đến π/2 + ∫[0→π/2] cos x dx = 0 + 1 = 1, nên I + J + K = (e - 1) + 1 + 1 = e + 1, khác e - 1.\nMẹo: với x·e^x, x·sin x, x·cos x luôn chọn u = x; còn khi trong tích phân có f'(x)·g(f(x)) thì nghĩ tới đổi biến."
  },
  {
    "id": "M12X_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tích phân hàm ẩn bằng phương pháp đổi biến",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho hàm số f(x) liên tục trên ℝ thỏa mãn ∫[0→2] f(x)dx = 6 và ∫[0→4] f(x)dx = 14. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "∫[0→1] f(2x)dx = 6.",
      "∫[0→2] x·f(x²)dx = 7.",
      "∫[2→4] f(x)dx = 8.",
      "∫[0→2] f(x + 2)dx = 6."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Đổi biến lần lượt u = 2x, u = x², u = x + 2 và nhớ đổi cận; dùng tính chất cộng đoạn của tích phân.",
    "explanation": "Bước 1: Kiến thức nền: nếu đặt u = u(x) thì ∫[a→b] f(u(x))·u'(x)dx = ∫[u(a)→u(b)] f(u)du; tích phân không phụ thuộc tên biến; ∫[a→c] f = ∫[a→b] f + ∫[b→c] f.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì đặt u = 2x, du = 2dx, x = 0 → u = 0, x = 1 → u = 2: ∫[0→1] f(2x)dx = (1/2)∫[0→2] f(u)du = (1/2)·6 = 3, không phải 6.\nÝ b) ĐÚNG vì đặt u = x², du = 2x dx, x = 0 → u = 0, x = 2 → u = 4: ∫[0→2] x·f(x²)dx = (1/2)∫[0→4] f(u)du = (1/2)·14 = 7.\nÝ c) ĐÚNG vì ∫[2→4] f(x)dx = ∫[0→4] f - ∫[0→2] f = 14 - 6 = 8.\nÝ d) SAI vì đặt u = x + 2, du = dx, x = 0 → u = 2, x = 2 → u = 4: ∫[0→2] f(x + 2)dx = ∫[2→4] f(u)du = 8, không phải 6.\nMẹo: phép tịnh tiến x + 2 chỉ dời cận tích phân; phép co dãn 2x làm xuất hiện hệ số 1/2; phép x² cần có sẵn thừa số x ở ngoài."
  },
  {
    "id": "M12X_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tích phân từng phần chứa logarit",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Biết ∫[1→e] x·ln(x) dx = (a·e² + b)/4 với a, b là các số nguyên. Tính giá trị của biểu thức 2a + 3b.",
    "answer": "5",
    "hint": "Đặt u = ln x, dv = x dx; tính tích phân rồi đồng nhất với dạng (a·e² + b)/4.",
    "explanation": "Bước 1: Dùng tích phân từng phần ∫u dv = uv - ∫v du với u = ln x, dv = x dx, suy ra du = dx/x và v = x²/2.\nBước 2: ∫[1→e] x·ln x dx = [x²·ln x / 2] từ 1 đến e - ∫[1→e] (x/2)dx = e²/2 - [x²/4] từ 1 đến e = e²/2 - (e² - 1)/4 = (2e² - e² + 1)/4 = (e² + 1)/4.\nBước 3: So sánh với (a·e² + b)/4 và vì e² là số vô tỉ nên a = 1, b = 1 (duy nhất). Do đó 2a + 3b = 2 + 3 = 5.\nKiểm tra bằng số: (e² + 1)/4 ≈ (7,389 + 1)/4 ≈ 2,097, khớp với giá trị tích phân tính gần đúng.\nLỗi thường gặp: chọn u = x, dv = ln x dx làm bài toán phức tạp hơn; hoặc quên cận dưới (với x = 1 thì ln 1 = 0 nên số hạng cận dưới bằng 0).\nĐáp số: 5"
  },
  {
    "id": "M12X_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tích phân hàm ẩn có tính chất f(x) + f(-x)",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Cho hàm số f(x) liên tục trên ℝ và thỏa mãn f(x) + f(-x) = 3x² + 2 với mọi x ∈ ℝ. Tính I = ∫[-1→1] f(x)dx.",
    "answer": "3",
    "hint": "Đổi biến x = -t để chứng minh I = ∫[-1→1] f(-x)dx, rồi cộng hai biểu thức của I.",
    "explanation": "Bước 1: Đặt x = -t thì dx = -dt, cận x = -1 → t = 1 và x = 1 → t = -1, nên I = ∫[-1→1] f(x)dx = ∫[1→-1] f(-t)(-dt) = ∫[-1→1] f(-t)dt = ∫[-1→1] f(-x)dx.\nBước 2: Cộng hai biểu thức của I: 2I = ∫[-1→1] [f(x) + f(-x)]dx = ∫[-1→1] (3x² + 2)dx = [x³ + 2x] từ -1 đến 1 = (1 + 2) - (-1 - 2) = 6.\nBước 3: Suy ra I = 6/2 = 3.\nKiểm tra: hàm f(x) = (3x² + 2)/2 thỏa f(x) + f(-x) = 3x² + 2 và ∫[-1→1] (3x²/2 + 1)dx = [x³/2 + x] từ -1 đến 1 = 3, khớp với kết quả.\nLỗi thường gặp: quên chia đôi sau khi cộng (cho đáp án 6) hoặc cố đi tìm công thức của f(x) (không xác định duy nhất).\nĐáp số: 3"
  },
  {
    "id": "M12X_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Diện tích hình phẳng giới hạn bởi parabol, đường thẳng và trục hoành",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho parabol (P): y = x² - 4x + 3 và đường thẳng d: y = x - 1. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "(P) và d cắt nhau tại hai điểm có hoành độ x = 1 và x = 4.",
      "Trên khoảng (1; 4), đồ thị (P) nằm phía trên đường thẳng d.",
      "Diện tích S của hình phẳng giới hạn bởi (P) và d được tính bởi S = ∫[1→4] (x² - 5x + 4)dx.",
      "Diện tích hình phẳng giới hạn bởi (P) và trục hoành bằng 4/3."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Giải phương trình hoành độ giao điểm, lấy một điểm thử trong khoảng để biết đồ thị nào nằm trên, rồi dùng S = ∫|f - g|.",
    "explanation": "Bước 1: Diện tích hình phẳng giới hạn bởi hai đồ thị y = f(x), y = g(x) trên [a; b] là S = ∫[a→b] |f(x) - g(x)|dx; cận a, b là các nghiệm của phương trình hoành độ giao điểm.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì x² - 4x + 3 = x - 1 ⇔ x² - 5x + 4 = 0 ⇔ x = 1 hoặc x = 4.\nÝ b) SAI vì tại x = 2: (P) cho y = -1 còn d cho y = 1, nên trên (1; 4) đường thẳng d nằm phía trên (P).\nÝ c) SAI vì trên [1; 4] ta có x² - 5x + 4 ≤ 0 nên tích phân ∫[1→4] (x² - 5x + 4)dx = -9/2 là số âm; diện tích đúng là S = ∫[1→4] (-x² + 5x - 4)dx = [-x³/3 + 5x²/2 - 4x] từ 1 đến 4 = 8/3 + 11/6 = 9/2.\nÝ d) ĐÚNG vì (P) cắt Ox tại x = 1 và x = 3, trên (1; 3) có y < 0: S = -∫[1→3] (x² - 4x + 3)dx = -[x³/3 - 2x² + 3x] từ 1 đến 3 = -(0 - 4/3) = 4/3.\nMẹo: diện tích luôn dương; nếu tích phân tính ra âm thì phải đổi dấu hoặc đặt giá trị tuyệt đối."
  },
  {
    "id": "M12X_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Diện tích hình phẳng giữa đường cong y = √x và đường thẳng",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho hình phẳng (H) giới hạn bởi đồ thị hàm số y = √x và đường thẳng y = x/2 (đơn vị trên các trục là mét). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hai đường cắt nhau tại hai điểm có hoành độ x = 0 và x = 2.",
      "Diện tích của (H) bằng 4/3 m².",
      "Đường thẳng x = 2 chia (H) thành hai phần có diện tích bằng nhau.",
      "Nếu tính theo biến y thì diện tích của (H) bằng ∫[0→2] (2y - y²)dy."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Giải √x = x/2 bằng cách bình phương (x ≥ 0); với ý cuối hãy biểu diễn x theo y từ hai đường đã cho.",
    "explanation": "Bước 1: Cần dùng S = ∫[a→b] |f(x) - g(x)|dx với a, b là giao điểm; có thể tính theo biến y nếu viết x theo y: S = ∫[c→d] |x₁(y) - x₂(y)|dy.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì √x = x/2 (x ≥ 0) ⇒ x = x²/4 ⇒ x(x - 4) = 0 ⇒ x = 0 hoặc x = 4 (không phải x = 2).\nÝ b) ĐÚNG vì trên (0; 4) có √x > x/2 (thử x = 1: 1 > 0,5), nên S = ∫[0→4] (√x - x/2)dx = [2x^(3/2)/3 - x²/4] từ 0 đến 4 = 16/3 - 4 = 4/3.\nÝ c) SAI vì phần diện tích với 0 ≤ x ≤ 2 là ∫[0→2] (√x - x/2)dx = 4√2/3 - 1 ≈ 0,886, trong khi một nửa của (H) là 2/3 ≈ 0,667.\nÝ d) ĐÚNG vì y = √x ⇒ x = y² và y = x/2 ⇒ x = 2y; với y ∈ [0; 2] có 2y ≥ y² nên S = ∫[0→2] (2y - y²)dy = 4 - 8/3 = 4/3.\nMẹo: khi giao điểm có cả căn thức, nên đổi sang biến y để loại căn; kết quả hai cách tính phải trùng nhau (4/3)."
  },
  {
    "id": "M12X_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Diện tích hình phẳng giới hạn bởi đồ thị hàm bậc ba và đường thẳng",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Tính diện tích hình phẳng giới hạn bởi đồ thị hàm số y = x³ - 3x và đường thẳng y = x.",
    "answer": "8",
    "hint": "Giải phương trình hoành độ giao điểm (có ba nghiệm) và chú ý hình phẳng gồm hai phần đối xứng nhau qua gốc tọa độ.",
    "explanation": "Bước 1: Phương trình hoành độ giao điểm: x³ - 3x = x ⇔ x³ - 4x = 0 ⇔ x(x - 2)(x + 2) = 0 ⇔ x = -2, x = 0, x = 2.\nBước 2: Công thức S = ∫[-2→2] |x³ - 4x|dx. Vì hàm x³ - 4x là hàm lẻ nên hai phần trên [-2; 0] và [0; 2] có diện tích bằng nhau: S = 2·∫[0→2] |x³ - 4x|dx = 2·∫[0→2] (4x - x³)dx (vì trên (0; 2) có x³ - 4x < 0).\nBước 3: ∫[0→2] (4x - x³)dx = [2x² - x⁴/4] từ 0 đến 2 = 8 - 4 = 4, nên S = 2·4 = 8.\nKiểm tra: nếu tính ∫[-2→2] (x³ - 4x)dx sẽ ra 0 do tính lẻ, điều này cho thấy phải tách đoạn và lấy giá trị tuyệt đối.\nLỗi thường gặp: chỉ tính một phần [0; 2] (ra 4) hoặc lấy tích phân không có dấu giá trị tuyệt đối (ra 0).\nĐáp số: 8"
  },
  {
    "id": "M12X_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Diện tích giữa hai parabol trong bài toán chi phí",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một tấm biển quảng cáo có dạng hình phẳng giới hạn bởi hai parabol y = x² và y = 8 - x² (đơn vị: mét). Chi phí sơn là 90 nghìn đồng cho mỗi mét vuông. Tính tổng chi phí sơn tấm biển (đơn vị: nghìn đồng).",
    "answer": "1920",
    "hint": "Tìm hoành độ giao điểm của hai parabol, tính diện tích bằng tích phân rồi nhân với đơn giá cho mỗi mét vuông.",
    "explanation": "Bước 1: Hoành độ giao điểm: x² = 8 - x² ⇔ x² = 4 ⇔ x = ±2. Trên (-2; 2) ta có 8 - x² ≥ x² nên đường parabol y = 8 - x² nằm phía trên.\nBước 2: Diện tích S = ∫[-2→2] [(8 - x²) - x²]dx = ∫[-2→2] (8 - 2x²)dx = [8x - 2x³/3] từ -2 đến 2 = 2·(16 - 16/3) = 64/3 (m²).\nBước 3: Chi phí = S × 90 = (64/3)·90 = 64·30 = 1920 (nghìn đồng).\nKiểm tra: 64/3 ≈ 21,3 m² và 21,3 × 90 ≈ 1920 nghìn đồng, khớp.\nLỗi thường gặp: quên nhân đơn giá hoặc nhầm đơn vị (đề yêu cầu nghìn đồng nên không đổi thành triệu); quên rằng diện tích gấp đôi do tính đối xứng.\nĐáp số: 1920"
  },
  {
    "id": "M12X_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi parabol quanh trục Ox",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Xét hai hình phẳng trong mặt phẳng Oxy: (H₁) giới hạn bởi parabol y = 2x - x² và trục hoành; (H₂) giới hạn bởi parabol y = 2x - x² và đường thẳng y = x. Gọi V₁, V₂ lần lượt là thể tích các khối tròn xoay tạo thành khi quay (H₁), (H₂) quanh trục Ox. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hình phẳng (H₁) nằm giữa hai đường thẳng x = 0 và x = 2.",
      "V₁ = π∫[0→2] (2x - x²)dx.",
      "V₁ = 16π/15.",
      "V₂ = 2π/5."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Tìm các giao điểm với trục hoành và với đường thẳng để xác định cận; nhớ rằng thể tích có bình phương hàm số dưới dấu tích phân.",
    "explanation": "Bước 1: Công thức: quay hình phẳng giới hạn bởi y = f(x), y = 0, x = a, x = b quanh Ox có V = π∫[a→b] [f(x)]²dx; nếu hình giới hạn bởi hai đường 0 ≤ g(x) ≤ f(x) thì V = π∫[a→b] ([f(x)]² - [g(x)]²)dx.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì 2x - x² = 0 ⇔ x = 0 hoặc x = 2, nên (H₁) nằm giữa x = 0 và x = 2.\nÝ b) SAI vì thiếu bình phương: V₁ = π∫[0→2] (2x - x²)²dx, còn tích phân đã cho không phải công thức thể tích.\nÝ c) ĐÚNG vì (2x - x²)² = 4x² - 4x³ + x⁴ nên V₁ = π[4x³/3 - x⁴ + x⁵/5] từ 0 đến 2 = π(32/3 - 16 + 32/5) = π·(160 - 240 + 96)/15 = 16π/15.\nÝ d) SAI vì parabol cắt y = x tại x = 0 và x = 1; trên (0; 1) có 2x - x² ≥ x ≥ 0, nên V₂ = π∫[0→1] [(2x - x²)² - x²]dx = π∫[0→1] (3x² - 4x³ + x⁴)dx = π(1 - 1 + 1/5) = π/5, không phải 2π/5.\nMẹo: khi hình phẳng bị kẹp giữa hai đường (không chạm trục Ox) thì lấy hiệu hai bình phương, không phải bình phương của hiệu."
  },
  {
    "id": "M12X_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Dung tích bình dạng khối tròn xoay và mực nước",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một chiếc bình có dạng khối tròn xoay, tạo thành khi quay hình phẳng giới hạn bởi đồ thị hàm số y = √x (0 ≤ x ≤ 4), trục Ox và đường thẳng x = 4 quanh trục Ox (đơn vị: dm; 1 dm³ = 1 lít). Đỉnh O của bình là điểm thấp nhất và trục Ox đặt thẳng đứng, hướng lên trên. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Thể tích của bình được tính bởi V = π∫[0→4] x dx.",
      "Bình chứa được tối đa 8π lít, tức khoảng 25,1 lít.",
      "Bình chứa được tối đa khoảng 12,6 lít.",
      "Khi mực nước ở độ cao x = 2√2 dm (tính từ điểm O) thì lượng nước trong bình bằng một nửa dung tích của bình."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Thể tích phần nước ở độ cao k là V(k) = π∫[0→k] (√x)²dx; so sánh V(k) với nửa dung tích bình.",
    "explanation": "Bước 1: Công thức thể tích khối tròn xoay quanh Ox: V = π∫[a→b] [f(x)]²dx. Ở đây f(x) = √x nên [f(x)]² = x, cận từ 0 đến 4. Thể tích phần nước tới độ cao k (0 ≤ k ≤ 4) là V(k) = π∫[0→k] x dx = πk²/2.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì V = π∫[0→4] (√x)²dx = π∫[0→4] x dx.\nÝ b) ĐÚNG vì V = π·[x²/2] từ 0 đến 4 = π·(16/2) = 8π ≈ 25,13 (lít).\nÝ c) SAI vì dung tích tối đa là 8π ≈ 25,1 lít; giá trị 12,6 lít xấp xỉ 4π (chỉ bằng một nửa dung tích, ứng với việc quên chia cho 2 khi tính ∫x dx hoặc nhầm cận).\nÝ d) ĐÚNG vì nửa dung tích là 4π; giải πk²/2 = 4π ⇒ k² = 8 ⇒ k = 2√2 ≈ 2,83 dm, và 2√2 nằm trong (0; 4).\nMẹo: thể tích phần nước tỉ lệ với k² nên mực nước ở nửa chiều cao (k = 2) chỉ chứa 1/4 dung tích, không phải 1/2."
  },
  {
    "id": "M12X_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Thể tích khối tròn xoay khi quay hình giới hạn bởi parabol và đường thẳng",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Tính thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi parabol y = x² và đường thẳng y = 2x quanh trục Ox (làm tròn kết quả đến hàng phần mười).",
    "answer": "13,4",
    "hint": "Tìm giao điểm của parabol và đường thẳng, xác định đường nào nằm trên, rồi dùng hiệu hai bình phương dưới dấu tích phân.",
    "explanation": "Bước 1: Hoành độ giao điểm: x² = 2x ⇔ x = 0 hoặc x = 2. Trên (0; 2) có 2x ≥ x² ≥ 0 nên đường thẳng nằm phía trên; thể tích V = π∫[0→2] [(2x)² - (x²)²]dx = π∫[0→2] (4x² - x⁴)dx.\nBước 2: Nguyên hàm: 4x³/3 - x⁵/5. Thay cận: (4·8/3 - 32/5) - 0 = 32/3 - 32/5 = (160 - 96)/15 = 64/15.\nBước 3: V = 64π/15 ≈ 64·3,14159/15 ≈ 13,404 nên làm tròn đến hàng phần mười được 13,4.\nKiểm tra: thể tích khi quay tam giác-cong này phải nhỏ hơn thể tích khối nón sinh bởi y = 2x (π∫[0→2] 4x²dx = 32π/3 ≈ 33,5) và lớn hơn 0; 13,4 thỏa điều kiện.\nLỗi thường gặp: dùng bình phương của hiệu π∫(2x - x²)²dx (cho 16π/15 ≈ 3,35) hoặc quên nhân π.\nĐáp số: 13,4"
  },
  {
    "id": "M12X_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Tính thể tích vật thể theo diện tích thiết diện",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một vật thể nằm giữa hai mặt phẳng x = -2 và x = 2. Thiết diện của vật thể cắt bởi mặt phẳng vuông góc với trục Ox tại điểm có hoành độ x (-2 ≤ x ≤ 2) là một tam giác đều có cạnh bằng √(4 - x²). Tính thể tích của vật thể (làm tròn đến hàng phần trăm).",
    "answer": "4,62",
    "hint": "Diện tích tam giác đều cạnh a là a²√3/4; thể tích là V = ∫ S(x)dx trên đoạn [-2; 2].",
    "explanation": "Bước 1: Thể tích vật thể có diện tích thiết diện S(x) là V = ∫[a→b] S(x)dx. Tam giác đều cạnh a có diện tích a²√3/4, với a = √(4 - x²) thì S(x) = (√3/4)(4 - x²).\nBước 2: V = (√3/4)·∫[-2→2] (4 - x²)dx = (√3/4)·[4x - x³/3] từ -2 đến 2 = (√3/4)·(8 - 8/3)·2 = (√3/4)·(32/3) = 8√3/3.\nBước 3: V = 8√3/3 ≈ 8·1,73205/3 ≈ 4,6188 nên làm tròn đến hàng phần trăm được 4,62.\nKiểm tra: ∫[-2→2] (4 - x²)dx = 32/3 ≈ 10,67 và nhân (√3/4) ≈ 0,433 cho 4,62, khớp.\nLỗi thường gặp: dùng công thức diện tích hình vuông hoặc hình tròn thay cho tam giác đều; hoặc quên rằng đoạn lấy tích phân dài 4 (từ -2 đến 2).\nĐáp số: 4,62"
  },
  {
    "id": "M12X_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Xác suất có điều kiện từ bảng số liệu khảo sát",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Khảo sát 200 học sinh của một trường THPT: có 120 nam và 80 nữ; có 74 học sinh đăng ký câu lạc bộ Robot, trong đó có 54 học sinh nam. Chọn ngẫu nhiên một học sinh. Gọi A là biến cố 'học sinh được chọn là nam', B là biến cố 'học sinh được chọn đăng ký câu lạc bộ Robot'. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "P(A) = 0,6.",
      "Biết học sinh được chọn là nam, xác suất học sinh đó đăng ký câu lạc bộ Robot là P(B|A) = 0,45.",
      "Biết học sinh được chọn đăng ký câu lạc bộ Robot, xác suất học sinh đó là nam là P(A|B) = 0,45.",
      "P(A|B) > P(A), do đó hai biến cố A và B không độc lập."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Lập các xác suất P(A), P(B), P(AB) từ số liệu rồi áp dụng P(X|Y) = P(XY)/P(Y); chú ý nhóm số liệu nào là 'mẫu số'.",
    "explanation": "Bước 1: Công thức xác suất có điều kiện P(A|B) = P(AB)/P(B) (P(B) > 0); với bảng số liệu có thể tính trực tiếp P(A|B) = n(AB)/n(B). Hai biến cố độc lập khi P(AB) = P(A)·P(B), tức P(A|B) = P(A).\nBước 2: Phân tích từng ý: n(A) = 120, n(B) = 74, n(AB) = 54 trên tổng 200 học sinh.\nÝ a) ĐÚNG vì P(A) = 120/200 = 0,6.\nÝ b) ĐÚNG vì P(B|A) = n(AB)/n(A) = 54/120 = 0,45.\nÝ c) SAI vì P(A|B) = n(AB)/n(B) = 54/74 = 27/37 ≈ 0,73, khác 0,45 (0,45 là P(B|A), đã đảo nhầm vai trò của hai biến cố).\nÝ d) ĐÚNG vì P(A|B) ≈ 0,73 > 0,6 = P(A); cũng có thể kiểm tra P(AB) = 0,27 ≠ P(A)·P(B) = 0,6·0,37 = 0,222 nên A và B không độc lập.\nMẹo: P(A|B) và P(B|A) khác nhau; hãy xác định điều kiện 'biết rằng ...' là biến cố nào để chọn đúng mẫu số."
  },
  {
    "id": "M12X_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Công thức nhân xác suất khi rút bi không hoàn lại",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một hộp có 10 viên bi cùng kích thước gồm 5 viên đỏ, 3 viên xanh và 2 viên vàng. Lấy ngẫu nhiên lần lượt hai viên bi, không hoàn lại. Gọi A là biến cố 'viên thứ nhất màu đỏ', B là biến cố 'viên thứ hai màu xanh'. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "P(B|A) = 1/3.",
      "P(AB) = 3/20.",
      "P(B) = 3/10.",
      "P(A|B) = 1/2."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Dùng công thức nhân P(AB) = P(A)·P(B|A) và công thức xác suất toàn phần cho P(B) (xét viên đầu đỏ, xanh hoặc vàng).",
    "explanation": "Bước 1: Kiến thức nền: P(AB) = P(A)·P(B|A); xác suất toàn phần P(B) = P(A)P(B|A) + P(Ā)P(B|Ā); P(A|B) = P(AB)/P(B).\nBước 2: Phân tích từng ý: P(A) = 5/10 = 1/2.\nÝ a) ĐÚNG vì sau khi lấy một viên đỏ còn 9 viên, trong đó có 3 viên xanh nên P(B|A) = 3/9 = 1/3.\nÝ b) SAI vì P(AB) = P(A)·P(B|A) = (1/2)·(1/3) = 1/6, không phải 3/20.\nÝ c) ĐÚNG vì viên đầu không đỏ gồm: xanh (3/10) rồi xanh (2/9) hoặc vàng (2/10) rồi xanh (3/9), cho 6/90 + 6/90 = 2/15; do đó P(B) = 1/6 + 2/15 = 5/30 + 4/30 = 9/30 = 3/10 (bằng tỉ lệ bi xanh ban đầu, vì mọi vị trí rút đều đồng khả năng).\nÝ d) SAI vì P(A|B) = P(AB)/P(B) = (1/6)/(3/10) = 5/9, không phải 1/2 (1/2 chỉ là P(A) trước khi biết thông tin).\nMẹo: không hoàn lại thì mẫu số giảm đi 1 ở lần rút sau; khi biết viên thứ hai thì cần dùng công thức xác suất có điều kiện ngược (Bayes)."
  },
  {
    "id": "M12X_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Xác suất có điều kiện qua quy tắc cộng và quy tắc nhân",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Trong một khảo sát khách hàng, 55% khách dùng dịch vụ A, 60% khách dùng dịch vụ B và 20% khách không dùng cả hai dịch vụ. Chọn ngẫu nhiên một khách hàng trong số những người đã dùng dịch vụ A, tính xác suất người đó cũng dùng dịch vụ B (làm tròn đến hàng phần trăm).",
    "answer": "0,64",
    "hint": "Từ tỉ lệ không dùng cả hai suy ra P(A ∪ B), dùng quy tắc cộng để tìm P(AB), rồi tính P(B|A).",
    "explanation": "Bước 1: Gọi A, B là biến cố 'dùng dịch vụ A', 'dùng dịch vụ B'. Khách không dùng cả hai là biến cố đối của A ∪ B nên P(A ∪ B) = 1 - 0,2 = 0,8.\nBước 2: Quy tắc cộng: P(A ∪ B) = P(A) + P(B) - P(AB) ⇒ P(AB) = 0,55 + 0,6 - 0,8 = 0,35.\nBước 3: P(B|A) = P(AB)/P(A) = 0,35/0,55 = 7/11 ≈ 0,636, làm tròn đến hàng phần trăm được 0,64.\nKiểm tra: P(B|A) ≈ 0,64 > P(B) = 0,6 nên người dùng A có xu hướng dùng B nhiều hơn mức chung, hợp lý với P(AB) = 0,35 > 0,55·0,6 = 0,33.\nLỗi thường gặp: chia cho P(B) thay vì P(A) (cho 0,35/0,6 ≈ 0,58), hoặc quên lấy phần bù để tìm P(A ∪ B).\nĐáp số: 0,64"
  },
  {
    "id": "M12X_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Xác suất có điều kiện khi rút ba bi liên tiếp không hoàn lại",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một hộp chứa 4 viên bi đỏ và 6 viên bi xanh cùng kích thước. Lấy ngẫu nhiên lần lượt 3 viên bi, không hoàn lại. Biết rằng hai viên bi lấy ra đầu tiên có màu khác nhau, tính xác suất để viên bi thứ ba có màu đỏ (viết kết quả dưới dạng số thập phân).",
    "answer": "0,375",
    "hint": "Gọi E là biến cố hai viên đầu khác màu; xét trạng thái hộp còn lại sau hai lần rút ở biến cố E rồi tính xác suất có điều kiện.",
    "explanation": "Bước 1: Gọi E là biến cố 'hai viên đầu khác màu' (một đỏ, một xanh, theo thứ tự đỏ-xanh hoặc xanh-đỏ) và R₃ là biến cố 'viên thứ ba màu đỏ'. Cần tính P(R₃|E) = P(R₃E)/P(E).\nBước 2: P(E) = (4/10)(6/9) + (6/10)(4/9) = 24/90 + 24/90 = 8/15. P(R₃E) = (4/10)(6/9)(3/8) + (6/10)(4/9)(3/8) = 0,1 + 0,1 = 0,2.\nBước 3: P(R₃|E) = 0,2/(8/15) = 0,2·15/8 = 0,375.\nKiểm tra nhanh: khi biết hai viên đầu gồm một đỏ và một xanh thì hộp còn 8 viên, gồm 3 đỏ và 5 xanh, nên xác suất viên thứ ba đỏ là 3/8 = 0,375.\nLỗi thường gặp: dùng xác suất ban đầu 4/10 = 0,4 của bi đỏ, hoặc quên rằng sau hai lần rút khác màu mỗi màu đã mất đúng một viên.\nĐáp số: 0,375"
  },
  {
    "id": "M12X_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Công thức xác suất toàn phần và Bayes với ba nhà cung cấp",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một cửa hàng nhập điện thoại từ ba nhà cung cấp X, Y, Z với tỉ lệ lần lượt là 50%, 30%, 20%. Tỉ lệ máy bị lỗi của ba nhà cung cấp tương ứng là 2%, 3% và 5%. Lấy ngẫu nhiên một chiếc điện thoại trong kho. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Xác suất để chiếc điện thoại lấy ra bị lỗi là 0,029.",
      "Biết chiếc điện thoại bị lỗi, xác suất nó do nhà cung cấp Y cung cấp là 9/29.",
      "Biết chiếc điện thoại bị lỗi, xác suất nó do nhà cung cấp X cung cấp bằng 0,5 (đúng bằng tỉ lệ nhập hàng của X).",
      "Biết chiếc điện thoại bị lỗi, xác suất nó do X cung cấp bằng xác suất nó do Z cung cấp."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Tính xác suất 'vừa do nhà cung cấp đó, vừa bị lỗi' cho từng nhà, cộng lại để được P(lỗi) rồi chia để có xác suất hậu nghiệm.",
    "explanation": "Bước 1: Kiến thức nền: các nhà cung cấp X, Y, Z lập thành một hệ đầy đủ. Xác suất toàn phần P(L) = ΣP(Nhà)·P(L|Nhà); công thức Bayes P(Nhà|L) = P(Nhà)·P(L|Nhà)/P(L).\nBước 2: Phân tích từng ý: P(X)P(L|X) = 0,5·0,02 = 0,010; P(Y)P(L|Y) = 0,3·0,03 = 0,009; P(Z)P(L|Z) = 0,2·0,05 = 0,010.\nÝ a) ĐÚNG vì P(L) = 0,010 + 0,009 + 0,010 = 0,029.\nÝ b) ĐÚNG vì P(Y|L) = 0,009/0,029 = 9/29 ≈ 0,31.\nÝ c) SAI vì P(X|L) = 0,010/0,029 = 10/29 ≈ 0,34, khác 0,5; xác suất hậu nghiệm đã bị kéo xuống do X có tỉ lệ lỗi thấp.\nÝ d) ĐÚNG vì P(X|L) = 0,010/0,029 và P(Z|L) = 0,010/0,029 bằng nhau (X nhập nhiều nhưng lỗi ít, Z nhập ít nhưng lỗi nhiều, hai tác động bù nhau).\nMẹo: xác suất hậu nghiệm tỉ lệ với tích 'tỉ lệ nhập × tỉ lệ lỗi', nên chỉ cần so sánh các tích này."
  },
  {
    "id": "M12X_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bayes trong xét nghiệm y tế và ảnh hưởng của tỉ lệ mắc bệnh",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một bệnh có tỉ lệ mắc trong cộng đồng là 1%. Một xét nghiệm nhanh cho kết quả dương tính với 95% người mắc bệnh và với 10% người không mắc bệnh. Chọn ngẫu nhiên một người trong cộng đồng đi làm xét nghiệm. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Xác suất để người đó có kết quả dương tính là 0,1085.",
      "Biết người đó có kết quả dương tính, xác suất người đó thực sự mắc bệnh xấp xỉ 0,95.",
      "Xác suất để người đó có kết quả âm tính là 0,8915.",
      "Nếu tỉ lệ mắc bệnh trong cộng đồng tăng lên 10% (độ chính xác của xét nghiệm giữ nguyên) thì xác suất người đó mắc bệnh khi có kết quả dương tính lớn hơn 0,6."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Gọi B là mắc bệnh, D là dương tính; dùng xác suất toàn phần cho P(D) và công thức Bayes cho P(B|D), rồi thay tỉ lệ mắc bệnh mới.",
    "explanation": "Bước 1: Gọi B là biến cố 'mắc bệnh', D là 'dương tính'. Ta có P(B) = 0,01; P(D|B) = 0,95; P(D|B̄) = 0,10. Dùng công thức xác suất toàn phần và công thức Bayes.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì P(D) = 0,01·0,95 + 0,99·0,10 = 0,0095 + 0,099 = 0,1085.\nÝ b) SAI vì P(B|D) = 0,0095/0,1085 ≈ 0,0876 (khoảng 8,8%); 0,95 chỉ là P(D|B) (độ nhạy), không phải xác suất mắc bệnh khi đã dương tính.\nÝ c) ĐÚNG vì xác suất âm tính là biến cố đối của dương tính: P(D̄) = 1 - 0,1085 = 0,8915.\nÝ d) SAI vì với P(B) = 0,1: P(D) = 0,1·0,95 + 0,9·0,10 = 0,095 + 0,09 = 0,185 và P(B|D) = 0,095/0,185 ≈ 0,5135, nhỏ hơn 0,6 (dù tăng mạnh so với 0,0876).\nMẹo: với bệnh hiếm, số dương tính giả từ người khỏe áp đảo số dương tính thật nên P(B|D) thấp; tỉ lệ mắc bệnh càng cao thì P(B|D) càng tăng."
  },
  {
    "id": "M12X_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Công thức Bayes trong bài toán học sinh đi xe đạp điện",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một trường THPT có 40% học sinh khối 10, 35% học sinh khối 11 và 25% học sinh khối 12. Tỉ lệ học sinh đi xe đạp điện đến trường của khối 10, 11, 12 lần lượt là 10%, 20% và 40%. Chọn ngẫu nhiên một học sinh đi xe đạp điện đến trường, tính xác suất học sinh đó học khối 12 (làm tròn đến hàng phần trăm).",
    "answer": "0,48",
    "hint": "Tính xác suất 'thuộc từng khối và đi xe đạp điện', cộng lại để được xác suất toàn phần rồi dùng công thức Bayes.",
    "explanation": "Bước 1: Gọi K₁₀, K₁₁, K₁₂ là biến cố học sinh thuộc khối 10, 11, 12 và X là biến cố đi xe đạp điện. Dùng P(K₁₂|X) = P(K₁₂)·P(X|K₁₂)/P(X).\nBước 2: P(K₁₀)P(X|K₁₀) = 0,40·0,10 = 0,04; P(K₁₁)P(X|K₁₁) = 0,35·0,20 = 0,07; P(K₁₂)P(X|K₁₂) = 0,25·0,40 = 0,10. Xác suất toàn phần P(X) = 0,04 + 0,07 + 0,10 = 0,21.\nBước 3: P(K₁₂|X) = 0,10/0,21 = 10/21 ≈ 0,476, làm tròn đến hàng phần trăm được 0,48.\nKiểm tra: ba xác suất hậu nghiệm 0,04/0,21 + 0,07/0,21 + 0,10/0,21 = 1; khối 12 chiếm tỉ lệ lớn nhất dù chỉ có 25% số học sinh.\nLỗi thường gặp: trả lời 0,4 (tỉ lệ đi xe đạp điện của khối 12) hoặc 0,25 (tỉ lệ khối 12 trong trường) mà không dùng công thức Bayes.\nĐáp số: 0,48"
  },
  {
    "id": "M12X_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bayes với hai lần rút bi có hoàn lại từ hộp chọn ngẫu nhiên",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Gieo một con xúc xắc cân đối, đồng chất. Nếu xuất hiện mặt 1 hoặc 2 chấm thì chọn hộp I gồm 3 bi đỏ và 2 bi trắng; nếu xuất hiện các mặt còn lại thì chọn hộp II gồm 1 bi đỏ và 4 bi trắng. Từ hộp đã chọn, rút ngẫu nhiên một viên bi, xem màu rồi trả lại hộp, sau đó rút tiếp một viên bi nữa. Biết cả hai viên bi rút ra đều màu đỏ, tính xác suất hộp I đã được chọn (làm tròn đến hàng phần trăm).",
    "answer": "0,82",
    "hint": "Hai lần rút có hoàn lại từ cùng một hộp là độc lập khi đã biết hộp; tính P(hai bi đỏ | từng hộp) rồi dùng Bayes.",
    "explanation": "Bước 1: Gọi H₁, H₂ là biến cố chọn hộp I, hộp II; P(H₁) = 2/6 = 1/3, P(H₂) = 2/3. Gọi E là biến cố 'hai lần rút đều ra bi đỏ'. Vì có hoàn lại nên với mỗi hộp hai lần rút độc lập.\nBước 2: P(E|H₁) = (3/5)² = 9/25; P(E|H₂) = (1/5)² = 1/25. Xác suất toàn phần P(E) = (1/3)(9/25) + (2/3)(1/25) = 9/75 + 2/75 = 11/75.\nBước 3: P(H₁|E) = P(H₁)P(E|H₁)/P(E) = (9/75)/(11/75) = 9/11 ≈ 0,818, làm tròn được 0,82.\nKiểm tra: nếu chỉ biết một viên đỏ thì P(H₁|đỏ) = 0,6; khi biết thêm viên đỏ thứ hai thì khả năng là hộp I tăng lên 0,82, hợp lý vì hộp I nhiều bi đỏ hơn.\nLỗi thường gặp: dùng xác suất tiên nghiệm 1/3, hoặc quên bình phương xác suất rút đỏ khi có hai lần rút.\nĐáp số: 0,82"
  },
  {
    "id": "M12X_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu ghép nhóm",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Thời gian tự học mỗi ngày (đơn vị: phút) của 40 học sinh được thống kê trong bảng sau: [0; 30): 5 học sinh; [30; 60): 12 học sinh; [60; 90): 15 học sinh; [90; 120): 6 học sinh; [120; 150): 2 học sinh. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Khoảng biến thiên của mẫu số liệu ghép nhóm là R = 150 (phút).",
      "Tứ phân vị thứ nhất Q₁ của mẫu thuộc nhóm [0; 30).",
      "Tứ phân vị thứ ba của mẫu là Q₃ = 85 (phút).",
      "Khoảng tứ phân vị của mẫu là ΔQ = 43,5 (phút)."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Lập bảng tần số tích lũy (5; 17; 32; 38; 40), xác định nhóm chứa n/4 và 3n/4 rồi áp dụng công thức nội suy cho Q₁ và Q₃.",
    "explanation": "Bước 1: Kiến thức nền: R = (đầu mút phải của nhóm cuối) - (đầu mút trái của nhóm đầu); Q_k = u_m + ((k·n/4 - C)/n_m)·(u_{m+1} - u_m), trong đó nhóm [u_m; u_{m+1}) là nhóm đầu tiên có tần số tích lũy ≥ k·n/4, C là tần số tích lũy của các nhóm trước nó; ΔQ = Q₃ - Q₁. Tần số tích lũy: 5; 17; 32; 38; 40 và n = 40.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì R = 150 - 0 = 150 (phút).\nÝ b) SAI vì n/4 = 10 mà tần số tích lũy nhóm [0; 30) chỉ là 5 < 10; nhóm đầu tiên có tần số tích lũy ≥ 10 là [30; 60), nên Q₁ thuộc nhóm [30; 60) với Q₁ = 30 + ((10 - 5)/12)·30 = 42,5.\nÝ c) SAI vì 3n/4 = 30 thuộc nhóm [60; 90) (tích lũy trước đó 17): Q₃ = 60 + ((30 - 17)/15)·30 = 60 + 26 = 86, khác 85.\nÝ d) ĐÚNG vì ΔQ = Q₃ - Q₁ = 86 - 42,5 = 43,5 (phút).\nMẹo: luôn viết ra cột tần số tích lũy trước; nhóm chứa Q_k là nhóm đầu tiên có tích lũy không nhỏ hơn k·n/4."
  },
  {
    "id": "M12X_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh độ phân tán của hai mẫu số liệu bằng khoảng tứ phân vị",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Điểm kiểm tra của 20 học sinh lớp A và 20 học sinh lớp B được cho dưới dạng ghép nhóm. Lớp A: [5; 6): 2; [6; 7): 4; [7; 8): 8; [8; 9): 4; [9; 10): 2 học sinh. Lớp B: [5; 6): 6; [6; 7): 2; [7; 8): 2; [8; 9): 2; [9; 10): 8 học sinh. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Khoảng biến thiên của mẫu số liệu lớp A lớn hơn khoảng biến thiên của mẫu số liệu lớp B.",
      "Khoảng tứ phân vị của lớp A là ΔQ_A = 1,5.",
      "Tứ phân vị thứ ba của lớp B là Q₃ = 9,375.",
      "Dựa vào khoảng tứ phân vị, điểm của lớp A đồng đều hơn điểm của lớp B."
    ],
    "answers": [
      false,
      true,
      true,
      true
    ],
    "hint": "So sánh R của hai mẫu; tính Q₁, Q₃ của từng lớp bằng bảng tần số tích lũy rồi so sánh ΔQ (giá trị nhỏ hơn thì ít phân tán hơn).",
    "explanation": "Bước 1: Kiến thức nền: R = đầu mút phải nhóm cuối - đầu mút trái nhóm đầu; Q₁, Q₃ tính bằng công thức nội suy theo nhóm chứa n/4 và 3n/4; ΔQ càng nhỏ thì nửa giữa của dữ liệu càng tập trung (ít phân tán). Cả hai lớp đều có n = 20 nên n/4 = 5 và 3n/4 = 15.\nBước 2: Lớp A có tích lũy 2; 6; 14; 18; 20; lớp B có tích lũy 6; 8; 10; 12; 20. Phân tích từng ý:\nÝ a) SAI vì cả hai lớp đều có nhóm đầu [5; 6) và nhóm cuối [9; 10) nên R_A = R_B = 10 - 5 = 5.\nÝ b) ĐÚNG vì Q₁ của A thuộc nhóm [6; 7): Q₁ = 6 + ((5 - 2)/4)·1 = 6,75; Q₃ của A thuộc nhóm [8; 9): Q₃ = 8 + ((15 - 14)/4)·1 = 8,25; ΔQ_A = 8,25 - 6,75 = 1,5.\nÝ c) ĐÚNG vì 15 > 12 nên Q₃ của B thuộc nhóm [9; 10): Q₃ = 9 + ((15 - 12)/8)·1 = 9,375.\nÝ d) ĐÚNG vì Q₁ của B thuộc nhóm [5; 6): Q₁ = 5 + (5/6)·1 ≈ 5,833, do đó ΔQ_B ≈ 9,375 - 5,833 ≈ 3,54 > 1,5 = ΔQ_A; vậy điểm lớp A tập trung hơn.\nMẹo: hai mẫu có cùng khoảng biến thiên vẫn có thể rất khác nhau về độ phân tán; ΔQ không bị ảnh hưởng bởi các giá trị ở hai đầu mút nên phản ánh tốt hơn."
  },
  {
    "id": "M12X_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tính khoảng tứ phân vị từ bảng số liệu quãng đường đi làm",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Quãng đường đi làm mỗi ngày (km) của 30 nhân viên một công ty được thống kê như sau: [0; 5): 4 người; [5; 10): 9 người; [10; 15): 10 người; [15; 20): 5 người; [20; 25): 2 người. Tính khoảng tứ phân vị ΔQ của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần mười).",
    "answer": "7,8",
    "hint": "Lập tần số tích lũy, tìm nhóm chứa 30/4 và 3·30/4, tính Q₁ và Q₃ bằng công thức nội suy rồi lấy hiệu.",
    "explanation": "Bước 1: Tần số tích lũy: 4; 13; 23; 28; 30 (n = 30). Cần Q₁ ứng với n/4 = 7,5 và Q₃ ứng với 3n/4 = 22,5; công thức Q = u_m + ((k·n/4 - C)/n_m)(u_{m+1} - u_m).\nBước 2: 7,5 nằm sau tích lũy 4 và không vượt quá 13 nên Q₁ thuộc nhóm [5; 10): Q₁ = 5 + ((7,5 - 4)/9)·5 = 5 + 17,5/9 ≈ 6,944. Số 22,5 nằm sau tích lũy 13 và không vượt quá 23 nên Q₃ thuộc nhóm [10; 15): Q₃ = 10 + ((22,5 - 13)/10)·5 = 10 + 4,75 = 14,75.\nBước 3: ΔQ = Q₃ - Q₁ ≈ 14,75 - 6,944 = 7,806, làm tròn đến hàng phần mười được 7,8 (km).\nKiểm tra: ΔQ nhỏ hơn khoảng biến thiên R = 25 và khoảng 7,8 km hợp lý vì nửa giữa của mẫu nằm chủ yếu trong hai nhóm [5; 10) và [10; 15).\nLỗi thường gặp: dùng tần số của nhóm thay cho tần số tích lũy, hoặc chọn nhầm nhóm chứa Q₃ (nhóm [15; 20)).\nĐáp số: 7,8"
  },
  {
    "id": "M12X_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tìm tần số chưa biết từ giá trị trung vị của mẫu số liệu ghép nhóm",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Thời gian chờ phục vụ (phút) của một số khách hàng được thống kê: [0; 10): 6 người; [10; 20): x người; [20; 30): 14 người; [30; 40): 10 người (x là số nguyên dương). Biết trung vị của mẫu số liệu ghép nhóm bằng 25. Tìm x.",
    "answer": "4",
    "hint": "Giả sử trung vị thuộc nhóm [20; 30), viết n/2 và tần số tích lũy trước nhóm đó theo x rồi giải phương trình; sau cùng kiểm tra giả sử.",
    "explanation": "Bước 1: Tổng số khách n = 6 + x + 14 + 10 = 30 + x. Trung vị M_e = Q₂ = 25 nằm trong khoảng [20; 30) nên nhóm chứa trung vị là [20; 30) (các nhóm khác không chứa giá trị 25), tần số tích lũy trước nhóm là C = 6 + x.\nBước 2: Công thức: M_e = 20 + (((30 + x)/2 - (6 + x))/14)·10 = 25 ⇒ ((30 + x)/2 - 6 - x)/14 = 0,5 ⇒ 15 + x/2 - 6 - x = 7 ⇒ 9 - x/2 = 7 ⇒ x = 4.\nBước 3: Kiểm tra giả thiết nhóm: với x = 4 có n = 34, n/2 = 17; tích lũy trước nhóm [20; 30) là 10 và đến hết nhóm là 24, mà 10 < 17 ≤ 24 nên nhóm [20; 30) đúng là nhóm chứa trung vị; thay lại: 20 + ((17 - 10)/14)·10 = 25 thỏa mãn.\nKiểm tra: x = 4 là số nguyên dương, phù hợp yêu cầu đề bài.\nLỗi thường gặp: quên rằng n cũng phụ thuộc x (dùng n/2 = 15), hoặc quên thêm x vào tần số tích lũy trước nhóm chứa trung vị.\nĐáp số: 4"
  },
  {
    "id": "M12X_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Số trung bình, phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Điểm kiểm tra (thang điểm 40) của 20 học sinh được thống kê: [0; 10): 4 học sinh; [10; 20): 8 học sinh; [20; 30): 6 học sinh; [30; 40): 2 học sinh. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Giá trị đại diện của nhóm [20; 30) là 25.",
      "Số trung bình của mẫu số liệu ghép nhóm là x̄ = 20.",
      "Phương sai của mẫu số liệu ghép nhóm là s² = 81.",
      "Nếu cộng thêm 5 vào tất cả các giá trị đại diện thì độ lệch chuẩn của mẫu tăng lên thành 14."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Dùng giá trị đại diện 5; 15; 25; 35 để tính x̄, rồi s² = (Σnᵢcᵢ²)/n - x̄²; sau đó xét ảnh hưởng của phép tịnh tiến dữ liệu.",
    "explanation": "Bước 1: Kiến thức nền: giá trị đại diện c_i là trung điểm của nhóm; x̄ = (Σnᵢcᵢ)/n; s² = (Σnᵢcᵢ²)/n - x̄²; s = √s². Ở đây c = 5; 15; 25; 35 với tần số 4; 8; 6; 2 và n = 20.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì giá trị đại diện của nhóm [20; 30) là (20 + 30)/2 = 25.\nÝ b) SAI vì Σnᵢcᵢ = 4·5 + 8·15 + 6·25 + 2·35 = 20 + 120 + 150 + 70 = 360 nên x̄ = 360/20 = 18, không phải 20.\nÝ c) ĐÚNG vì Σnᵢcᵢ² = 4·25 + 8·225 + 6·625 + 2·1225 = 100 + 1800 + 3750 + 2450 = 8100, do đó s² = 8100/20 - 18² = 405 - 324 = 81 (và s = 9).\nÝ d) SAI vì phép cộng thêm 5 vào mọi giá trị chỉ làm trung bình tăng thêm 5 (thành 23), còn các độ lệch so với trung bình không đổi nên s² và s vẫn giữ nguyên (s = 9).\nMẹo: phương sai đo độ phân tán quanh trung bình nên không đổi khi tịnh tiến dữ liệu, nhưng nhân dữ liệu với k thì s nhân với |k|."
  },
  {
    "id": "M12X_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh độ phân tán của hai mẫu số liệu bằng phương sai",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Thời gian chạy 100 m (đơn vị: giây) của hai học sinh A và B trong 10 lần chạy được thống kê dưới dạng ghép nhóm. Học sinh A: [10; 12): 2 lần; [12; 14): 6 lần; [14; 16): 2 lần. Học sinh B: [10; 12): 4 lần; [12; 14): 2 lần; [14; 16): 4 lần. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hai mẫu số liệu có cùng số trung bình bằng 13 (giây).",
      "Phương sai của mẫu A là s_A² = 1,6.",
      "Độ lệch chuẩn của mẫu B gấp đôi độ lệch chuẩn của mẫu A.",
      "Nếu gộp 20 số liệu của hai học sinh thành một mẫu thì phương sai của mẫu gộp bằng 2,4."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Dùng giá trị đại diện 11; 13; 15 để tính trung bình và phương sai của từng mẫu; với mẫu gộp hãy cộng tần số các nhóm tương ứng.",
    "explanation": "Bước 1: Kiến thức nền: x̄ = (Σnᵢcᵢ)/n và s² = (Σnᵢ(cᵢ - x̄)²)/n; độ lệch chuẩn s = √s². Giá trị đại diện của ba nhóm là 11; 13; 15.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì x̄_A = (2·11 + 6·13 + 2·15)/10 = 130/10 = 13 và x̄_B = (4·11 + 2·13 + 4·15)/10 = 130/10 = 13.\nÝ b) ĐÚNG vì s_A² = (2·(11 - 13)² + 6·0 + 2·(15 - 13)²)/10 = (8 + 0 + 8)/10 = 1,6.\nÝ c) SAI vì s_B² = (4·4 + 2·0 + 4·4)/10 = 3,2 = 2·s_A², nên s_B = √2·s_A ≈ 1,41·s_A (không phải gấp đôi); gấp đôi độ lệch chuẩn thì phương sai phải gấp 4 lần.\nÝ d) ĐÚNG vì mẫu gộp có tần số 6; 8; 6 với n = 20, trung bình vẫn là 13 nên s² = (6·4 + 8·0 + 6·4)/20 = 48/20 = 2,4.\nMẹo: hai mẫu cùng số trung bình thì mẫu có phương sai (độ lệch chuẩn) nhỏ hơn đồng đều hơn; nhớ s = √s² nên tỉ lệ độ lệch chuẩn là căn bậc hai của tỉ lệ phương sai."
  },
  {
    "id": "M12X_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Độ lệch chuẩn của mẫu số liệu ghép nhóm thời gian chờ",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Thời gian chờ (phút) của 10 khách hàng tại một quầy dịch vụ được thống kê: [0; 10): 3 người; [10; 20): 4 người; [20; 30): 2 người; [30; 40): 1 người. Tính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm).",
    "answer": "9,43",
    "hint": "Dùng giá trị đại diện 5; 15; 25; 35 để tính số trung bình, sau đó phương sai s² = (Σnᵢcᵢ²)/n - x̄² và lấy căn bậc hai.",
    "explanation": "Bước 1: Giá trị đại diện các nhóm là 5; 15; 25; 35 với tần số 3; 4; 2; 1 (n = 10). Số trung bình x̄ = (3·5 + 4·15 + 2·25 + 1·35)/10 = (15 + 60 + 50 + 35)/10 = 16.\nBước 2: Σnᵢcᵢ² = 3·25 + 4·225 + 2·625 + 1·1225 = 75 + 900 + 1250 + 1225 = 3450, nên s² = 3450/10 - 16² = 345 - 256 = 89.\nBước 3: Độ lệch chuẩn s = √89 ≈ 9,434, làm tròn đến hàng phần trăm được 9,43 (phút).\nKiểm tra bằng công thức định nghĩa: Σnᵢ(cᵢ - 16)² = 3·121 + 4·1 + 2·81 + 1·361 = 363 + 4 + 162 + 361 = 890, chia 10 được 89, khớp.\nLỗi thường gặp: dừng ở phương sai 89 (đề hỏi độ lệch chuẩn), hoặc dùng tần số cộng dồn thay cho tần số từng nhóm.\nĐáp số: 9,43"
  },
  {
    "id": "M12X_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Phương sai của mẫu số liệu ghép nhóm có năm nhóm",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Điểm trung bình môn Toán của 40 học sinh được thống kê: [5; 6): 4 học sinh; [6; 7): 10 học sinh; [7; 8): 14 học sinh; [8; 9): 8 học sinh; [9; 10): 4 học sinh. Tính phương sai s² của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm).",
    "answer": "1,25",
    "hint": "Dùng giá trị đại diện 5,5; 6,5; 7,5; 8,5; 9,5, tính số trung bình rồi s² = (Σnᵢcᵢ²)/n - x̄²; giữ nhiều chữ số thập phân trước khi làm tròn.",
    "explanation": "Bước 1: Giá trị đại diện: 5,5; 6,5; 7,5; 8,5; 9,5 với tần số 4; 10; 14; 8; 4 (n = 40). Σnᵢcᵢ = 22 + 65 + 105 + 68 + 38 = 298 nên x̄ = 298/40 = 7,45.\nBước 2: Σnᵢcᵢ² = 4·30,25 + 10·42,25 + 14·56,25 + 8·72,25 + 4·90,25 = 121 + 422,5 + 787,5 + 578 + 361 = 2270, nên (Σnᵢcᵢ²)/n = 2270/40 = 56,75.\nBước 3: s² = 56,75 - 7,45² = 56,75 - 55,5025 = 1,2475 ≈ 1,25 (làm tròn đến hàng phần trăm).\nKiểm tra: độ lệch chuẩn s ≈ 1,12 điểm, hợp lý vì phần lớn học sinh có điểm trong khoảng 6 đến 9 (rộng 3 điểm quanh trung bình).\nLỗi thường gặp: làm tròn trung bình quá sớm (ví dụ x̄ ≈ 7,5) khiến phương sai sai lệch lớn do hai số 56,75 và x̄² rất gần nhau; hoặc quên bình phương 7,45.\nĐáp số: 1,25"
  },
  {
    "id": "M12X_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Chuyển động thẳng: vận tốc, quãng đường và độ dịch chuyển bằng tích phân",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Một chất điểm chuyển động thẳng trên trục Ox với vận tốc v(t) = 3t² - 12t + 9 (m/s), t tính bằng giây (t ≥ 0). Tại thời điểm t = 0 chất điểm ở gốc tọa độ O. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Chất điểm đổi chiều chuyển động tại các thời điểm t = 1 s và t = 4 s.",
      "Độ dịch chuyển của chất điểm trong 4 giây đầu tiên là 12 m.",
      "Quãng đường chất điểm đi được trong 4 giây đầu tiên là 12 m.",
      "Tại thời điểm t = 3 s chất điểm trở về đúng vị trí xuất phát."
    ],
    "answers": [
      false,
      false,
      true,
      true
    ],
    "hint": "Giải v(t) = 0 để biết các lần đổi chiều; tọa độ x(t) là nguyên hàm của v(t) với x(0) = 0; quãng đường là tích phân của |v(t)|.",
    "explanation": "Bước 1: Kiến thức nền: tọa độ x(t) = ∫v(t)dt với x(0) = 0; độ dịch chuyển = ∫v(t)dt = x(b) - x(a); quãng đường = ∫|v(t)|dt. Ở đây v(t) = 3(t - 1)(t - 3) nên x(t) = t³ - 6t² + 9t.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì v(t) = 0 ⇔ t = 1 hoặc t = 3 (v đổi dấu tại hai thời điểm này), nên chất điểm đổi chiều tại t = 1 s và t = 3 s, không phải t = 4 s.\nÝ b) SAI vì độ dịch chuyển trong 4 giây đầu là x(4) - x(0) = (64 - 96 + 36) - 0 = 4 m, không phải 12 m.\nÝ c) ĐÚNG vì x(1) = 4, x(3) = 0, x(4) = 4 nên quãng đường = |x(1) - x(0)| + |x(3) - x(1)| + |x(4) - x(3)| = 4 + 4 + 4 = 12 m (v dương trên (0; 1), âm trên (1; 3), dương trên (3; 4)).\nÝ d) ĐÚNG vì x(3) = 27 - 54 + 27 = 0, tức chất điểm quay về gốc O.\nMẹo: độ dịch chuyển chỉ phụ thuộc vị trí đầu và cuối, còn quãng đường phải cộng các đoạn đi theo từng chiều."
  },
  {
    "id": "M12X_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Kết hợp thống kê ghép nhóm và xác suất trong khảo sát người dùng",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Khảo sát độ tuổi của 100 người dùng một ứng dụng, thu được bảng số liệu ghép nhóm: [20; 30): 20 người; [30; 40): 40 người; [40; 50): 30 người; [50; 60): 10 người. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Tuổi trung bình của mẫu số liệu ghép nhóm là x̄ = 38.",
      "Phương sai của mẫu số liệu ghép nhóm là s² = 9.",
      "Chọn ngẫu nhiên một người trong số những người từ 40 tuổi trở lên, xác suất người đó thuộc nhóm [40; 50) là 0,75.",
      "Chọn ngẫu nhiên lần lượt hai người (không hoàn lại) trong 100 người, xác suất để cả hai đều từ 40 tuổi trở lên bằng 13/33."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Dùng giá trị đại diện 25; 35; 45; 55 cho phần thống kê; với phần xác suất, đếm số người từ 40 tuổi trở lên và dùng xác suất có điều kiện hoặc quy tắc nhân.",
    "explanation": "Bước 1: Kiến thức nền: x̄ = (Σnᵢcᵢ)/n; s² = (Σnᵢ(cᵢ - x̄)²)/n; xác suất có điều kiện P(A|B) = n(AB)/n(B) khi các kết quả đồng khả năng; quy tắc nhân P(AB) = P(A)·P(B|A).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì x̄ = (25·20 + 35·40 + 45·30 + 55·10)/100 = (500 + 1400 + 1350 + 550)/100 = 38.\nÝ b) SAI vì s² = (20·13² + 40·3² + 30·7² + 10·17²)/100 = (3380 + 360 + 1470 + 2890)/100 = 81; giá trị 9 là độ lệch chuẩn s = √81, không phải phương sai.\nÝ c) ĐÚNG vì có 30 + 10 = 40 người từ 40 tuổi trở lên, trong đó 30 người thuộc nhóm [40; 50), nên xác suất là 30/40 = 0,75.\nÝ d) SAI vì xác suất cả hai người đều từ 40 tuổi trở lên là (40/100)·(39/99) = 1560/9900 = 26/165 ≈ 0,158; còn 13/33 = 39/99 chỉ là xác suất người thứ hai từ 40 tuổi trở lên khi biết người thứ nhất đã như vậy.\nMẹo: phân biệt rõ phương sai s² và độ lệch chuẩn s; với rút không hoàn lại thì tử số và mẫu số của lần rút sau đều giảm 1."
  },
  {
    "id": "M12X_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Từ gia tốc tìm vận tốc và quãng đường bằng nguyên hàm và tích phân",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một vật chuyển động thẳng với gia tốc a(t) = 6t + 2 (m/s²) và vận tốc ban đầu v(0) = 1 m/s. Tính quãng đường vật đi được trong 2 giây đầu tiên (đơn vị: mét).",
    "answer": "14",
    "hint": "Vận tốc là nguyên hàm của gia tốc (dùng v(0) để tìm hằng số), quãng đường là tích phân của vận tốc trên [0; 2].",
    "explanation": "Bước 1: Vận tốc v(t) là nguyên hàm của a(t): v(t) = ∫(6t + 2)dt = 3t² + 2t + C. Vì v(0) = 1 nên C = 1, suy ra v(t) = 3t² + 2t + 1.\nBước 2: Vì v(t) = 3t² + 2t + 1 > 0 với mọi t ≥ 0 (tam thức có biệt thức âm) nên vật không đổi chiều, quãng đường s = ∫[0→2] (3t² + 2t + 1)dt.\nBước 3: s = [t³ + t² + t] từ 0 đến 2 = (8 + 4 + 2) - 0 = 14 (m).\nKiểm tra: đạo hàm của t³ + t² + t là 3t² + 2t + 1 = v(t), và v(0) = 1, a(t) = v'(t) = 6t + 2, khớp đề bài.\nLỗi thường gặp: quên hằng số C (bỏ vận tốc ban đầu 1 m/s, được 12 m) hoặc lấy tích phân trực tiếp gia tốc trên [0; 2] (cho kết quả 16 là độ biến thiên vận tốc, không phải quãng đường).\nĐáp số: 14"
  },
  {
    "id": "M12X_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Xác suất có điều kiện trong bài toán chọn hai thẻ đánh số",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Có 10 tấm thẻ được đánh số từ 1 đến 10. Rút ngẫu nhiên đồng thời 2 tấm thẻ. Biết rằng tổng hai số ghi trên hai thẻ chia hết cho 3, tính xác suất để cả hai số đều là số chẵn (làm tròn đến hàng phần trăm).",
    "answer": "0,27",
    "hint": "Đếm số cặp có tổng chia hết cho 3 (chia theo số dư khi chia cho 3), rồi đếm số cặp trong đó cả hai số đều chẵn; xác suất có điều kiện là tỉ số hai số đếm.",
    "explanation": "Bước 1: Gọi A là biến cố 'tổng chia hết cho 3', B là biến cố 'cả hai số chẵn'. Số cách chọn 2 thẻ là C(10; 2) = 45 và P(B|A) = n(AB)/n(A).\nBước 2: Chia các số theo số dư khi chia cho 3: dư 0 gồm {3; 6; 9} (3 số), dư 1 gồm {1; 4; 7; 10} (4 số), dư 2 gồm {2; 5; 8} (3 số). Tổng chia hết cho 3 khi cả hai số cùng dư 0 hoặc một số dư 1 và một số dư 2: n(A) = C(3; 2) + 4·3 = 3 + 12 = 15.\nBước 3: Các cặp thuộc A mà cả hai số đều chẵn: (2; 4), (2; 10), (4; 8), (8; 10), nên n(AB) = 4. Vậy P(B|A) = 4/15 ≈ 0,2667, làm tròn đến hàng phần trăm được 0,27.\nKiểm tra: P(A) = 15/45 = 1/3 và P(AB) = 4/45, suy ra P(B|A) = (4/45)/(1/3) = 4/15, khớp.\nLỗi thường gặp: dùng mẫu số 45 (tất cả các cặp) thay vì 15 (chỉ các cặp thuộc biến cố điều kiện), hoặc bỏ sót trường hợp hai số cùng chia hết cho 3.\nĐáp số: 0,27"
  },
  {
    "id": "M12X_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Khảo sát hàm số bậc ba: đơn điệu, cực trị, giá trị lớn nhất và số nghiệm",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hàm số y = f(x) = x³ - 6x² + 9x + 1. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hàm số đồng biến trên khoảng (1; 3).",
      "Giá trị cực đại của hàm số bằng 5.",
      "Giá trị lớn nhất của hàm số trên đoạn [0; 5] bằng 5.",
      "Phương trình f(x) = m có ba nghiệm thực phân biệt khi và chỉ khi 1 < m < 5."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Tính y' và xét dấu để lập bảng biến thiên; so sánh giá trị tại các điểm cực trị với giá trị tại hai đầu mút của đoạn.",
    "explanation": "Bước 1: Tính f'(x) = 3x² - 12x + 9 = 3(x - 1)(x - 3). Bảng xét dấu: f' > 0 trên (-∞; 1) và (3; +∞), f' < 0 trên (1; 3). Vậy hàm số đạt cực đại tại x = 1 và cực tiểu tại x = 3, với f(1) = 1 - 6 + 9 + 1 = 5 và f(3) = 27 - 54 + 27 + 1 = 1.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì trên (1; 3) ta có f'(x) < 0 nên hàm số nghịch biến (không đồng biến).\nÝ b) ĐÚNG vì giá trị cực đại là f(1) = 5.\nÝ c) SAI vì trên đoạn [0; 5] cần so sánh f(0) = 1, f(1) = 5, f(3) = 1 và f(5) = 125 - 150 + 45 + 1 = 21; giá trị lớn nhất là 21 (đạt tại x = 5), không phải 5.\nÝ d) ĐÚNG vì đường thẳng y = m cắt đồ thị tại ba điểm phân biệt khi m nằm giữa giá trị cực tiểu 1 và giá trị cực đại 5 (1 < m < 5); khi m = 1 hoặc m = 5 chỉ có hai nghiệm.\nMẹo: giá trị lớn nhất trên đoạn không nhất thiết là giá trị cực đại; luôn so sánh thêm giá trị ở hai đầu mút."
  },
  {
    "id": "M12X_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hàm phân thức bậc hai trên bậc nhất: tiệm cận, cực trị và tập giá trị",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho hàm số y = (x² - 2x + 3)/(x - 1) có đồ thị (C). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Đồ thị (C) có tiệm cận đứng là đường thẳng x = 1.",
      "Đồ thị (C) có tiệm cận xiên là đường thẳng y = x + 1.",
      "Giá trị cực đại của hàm số bằng 2√2.",
      "Phương trình y = m vô nghiệm khi và chỉ khi -2√2 < m < 2√2."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Chia đa thức để viết y = x - 1 + 2/(x - 1); từ đó tìm tiệm cận, cực trị và dùng bất đẳng thức hoặc bảng biến thiên cho tập giá trị.",
    "explanation": "Bước 1: Chia đa thức: x² - 2x + 3 = (x - 1)² + 2 nên y = x - 1 + 2/(x - 1) với x ≠ 1. Đạo hàm y' = 1 - 2/(x - 1)² = ((x - 1)² - 2)/(x - 1)², bằng 0 khi x = 1 ± √2.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì tại x = 1 tử số bằng 1 - 2 + 3 = 2 ≠ 0 trong khi mẫu bằng 0 nên x = 1 là tiệm cận đứng.\nÝ b) SAI vì y - (x - 1) = 2/(x - 1) → 0 khi x → ±∞ nên tiệm cận xiên là y = x - 1, không phải y = x + 1.\nÝ c) SAI vì y' > 0 khi x < 1 - √2 hoặc x > 1 + √2, y' < 0 trong các khoảng còn lại; cực đại tại x = 1 - √2 với y = -√2 + 2/(-√2) = -2√2, còn 2√2 là giá trị cực tiểu (tại x = 1 + √2).\nÝ d) ĐÚNG vì đặt t = x - 1 thì y = t + 2/t: với t > 0 có y ≥ 2√2, với t < 0 có y ≤ -2√2; tập giá trị là (-∞; -2√2] ∪ [2√2; +∞), nên y = m vô nghiệm khi và chỉ khi -2√2 < m < 2√2.\nMẹo: với hàm phân thức bậc hai trên bậc nhất, giá trị cực đại có thể nhỏ hơn giá trị cực tiểu; đừng đồng nhất 'cực đại' với 'lớn nhất'."
  },
  {
    "id": "M12X_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tối ưu chi phí vận tải theo vận tốc",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một công ty vận tải cần chạy một chuyến xe dài 100 km với vận tốc không đổi v km/h (40 ≤ v ≤ 100). Chi phí mỗi giờ gồm khoản cố định 900 nghìn đồng và chi phí nhiên liệu 0,25v² nghìn đồng. Tính chi phí nhỏ nhất của chuyến xe (đơn vị: nghìn đồng).",
    "answer": "3000",
    "hint": "Chi phí = (chi phí mỗi giờ) × (thời gian 100/v giờ); lập hàm C(v) rồi tìm giá trị nhỏ nhất trên đoạn [40; 100].",
    "explanation": "Bước 1: Thời gian chạy là 100/v giờ nên chi phí cả chuyến C(v) = (900 + 0,25v²)·(100/v) = 90000/v + 25v (nghìn đồng), với v ∈ [40; 100].\nBước 2: C'(v) = -90000/v² + 25 = 0 ⇔ v² = 3600 ⇔ v = 60 (nhận vì thuộc [40; 100]). Ta có C(60) = 1500 + 1500 = 3000; so sánh hai đầu mút: C(40) = 2250 + 1000 = 3250 và C(100) = 900 + 2500 = 3400.\nBước 3: Giá trị nhỏ nhất của C(v) trên [40; 100] là 3000 (nghìn đồng), đạt khi v = 60 km/h.\nKiểm tra bằng bất đẳng thức AM-GM: 90000/v + 25v ≥ 2√(90000·25) = 2·1500 = 3000, dấu '=' xảy ra khi 90000/v = 25v, tức v = 60.\nLỗi thường gặp: quên nhân với thời gian 100/v (chỉ tối ưu chi phí mỗi giờ), hoặc quên so sánh hai đầu mút của khoảng cho phép.\nĐáp số: 3000"
  },
  {
    "id": "M12X_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Số điểm cực trị của hàm số chứa dấu giá trị tuyệt đối",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Tìm số điểm cực trị của hàm số y = |x³ - 3x|.",
    "answer": "5",
    "hint": "Xét g(x) = x³ - 3x: tìm các điểm cực trị và các nghiệm của g; tại mỗi nghiệm đơn của g, đồ thị |g| tạo một điểm nhọn.",
    "explanation": "Bước 1: Đặt g(x) = x³ - 3x. Ta có g'(x) = 3x² - 3 = 0 ⇔ x = ±1, với g(-1) = 2 và g(1) = -2. Phương trình g(x) = 0 ⇔ x(x² - 3) = 0 có ba nghiệm đơn x = -√3, x = 0, x = √3.\nBước 2: Đồ thị y = |g(x)| giữ nguyên phần đồ thị g nằm trên trục Ox và lấy đối xứng phần nằm dưới. Hai điểm cực trị của g vẫn là cực trị của |g|: tại x = -1 có |g| = 2 và tại x = 1 có |g| = |-2| = 2 (cực đại địa phương). Tại ba nghiệm đơn của g, g đổi dấu nên |g| đổi từ giảm sang tăng, tạo ba điểm cực tiểu (điểm nhọn) có giá trị 0.\nBước 3: Tổng số điểm cực trị là 2 + 3 = 5.\nKiểm tra: đi từ trái sang phải, hàm |g| lần lượt có cực tiểu tại x = -√3, cực đại tại x = -1, cực tiểu tại x = 0, cực đại tại x = 1 và cực tiểu tại x = √3, tức 5 điểm cực trị xen kẽ nhau.\nLỗi thường gặp: chỉ đếm 2 cực trị của g, hoặc chỉ đếm các điểm nhọn mà bỏ sót các cực trị sẵn có.\nĐáp số: 5"
  },
  {
    "id": "M12X_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tọa độ vectơ, tích có hướng và phương trình mặt phẳng đi qua ba điểm",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho ba điểm A(1; 2; 0), B(3; -1; 2) và C(0; 1; -2). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Vectơ AB có tọa độ (2; -3; 2).",
      "Góc BAC là góc tù.",
      "Mặt phẳng (ABC) có phương trình 8x + 2y + 5z - 12 = 0.",
      "Khoảng cách từ gốc tọa độ O đến mặt phẳng (ABC) bằng 12/√93."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Tính AB, AC, tích vô hướng AB·AC để xét góc; dùng tích có hướng [AB, AC] làm vectơ pháp tuyến để lập phương trình mặt phẳng rồi kiểm tra từng điểm.",
    "explanation": "Bước 1: Kiến thức nền: AB = (xB - xA; yB - yA; zB - zA); cos(BAC) = (AB·AC)/(|AB||AC|); vectơ pháp tuyến của (ABC) là n = [AB, AC]; d(M, (P)) = |Ax₀ + By₀ + Cz₀ + D|/√(A² + B² + C²).\nBước 2: Phân tích từng ý: AB = (2; -3; 2), AC = (-1; -1; -2).\nÝ a) ĐÚNG vì AB = (3 - 1; -1 - 2; 2 - 0) = (2; -3; 2).\nÝ b) ĐÚNG vì AB·AC = 2·(-1) + (-3)·(-1) + 2·(-2) = -2 + 3 - 4 = -3 < 0 nên cos(BAC) < 0 và góc BAC là góc tù.\nÝ c) SAI vì [AB, AC] = ((-3)(-2) - 2·(-1); 2·(-1) - 2·(-2); 2·(-1) - (-3)(-1)) = (8; 2; -5). Mặt phẳng qua A(1; 2; 0): 8(x - 1) + 2(y - 2) - 5z = 0 ⇔ 8x + 2y - 5z - 12 = 0; phương trình đã cho có +5z nên không đi qua B (thay B được 24 - 2 + 10 - 12 = 20 ≠ 0).\nÝ d) ĐÚNG vì d(O, (ABC)) = |-12|/√(64 + 4 + 25) = 12/√93 ≈ 1,24.\nMẹo: luôn kiểm tra lại phương trình mặt phẳng bằng cách thay cả ba điểm; chú ý dấu của hệ số z khi tính tích có hướng."
  },
  {
    "id": "M12X_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Vị trí tương đối của mặt phẳng và mặt cầu, mặt phẳng tiếp xúc",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho mặt cầu (S): (x - 1)² + (y + 2)² + (z - 3)² = 25 và mặt phẳng (P): x + 2y - 2z + 4 = 0. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Mặt cầu (S) có tâm I(1; -2; 3) và bán kính R = 5.",
      "Khoảng cách từ tâm I đến mặt phẳng (P) bằng 5.",
      "Mặt phẳng (P) cắt mặt cầu (S) theo một đường tròn có bán kính 10√2/3.",
      "Có đúng hai mặt phẳng song song với (P) và tiếp xúc với mặt cầu (S)."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Tính d(I, (P)) rồi so với R; bán kính đường tròn giao tuyến là r = √(R² - d²); mặt phẳng song song với (P) có dạng x + 2y - 2z + m = 0.",
    "explanation": "Bước 1: Kiến thức nền: mặt cầu (x - a)² + (y - b)² + (z - c)² = R² có tâm (a; b; c) và bán kính R; nếu d(I, (P)) < R thì (P) cắt (S) theo đường tròn bán kính r = √(R² - d²); (P) tiếp xúc (S) khi d(I, (P)) = R.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì đối chiếu với phương trình chính tắc: tâm I(1; -2; 3) và R² = 25 nên R = 5.\nÝ b) SAI vì d(I, (P)) = |1 + 2·(-2) - 2·3 + 4|/√(1 + 4 + 4) = |-5|/3 = 5/3, không phải 5 (giá trị 5 chính là bán kính R).\nÝ c) ĐÚNG vì d = 5/3 < R = 5 nên (P) cắt (S); bán kính đường tròn giao tuyến r = √(25 - 25/9) = √(200/9) = 10√2/3 ≈ 4,71.\nÝ d) ĐÚNG vì mặt phẳng song song với (P) có dạng x + 2y - 2z + m = 0 (m ≠ 4); tiếp xúc khi |1 - 4 - 6 + m|/3 = 5 ⇔ |m - 9| = 15 ⇔ m = 24 hoặc m = -6, cả hai giá trị đều khác 4 nên có đúng hai mặt phẳng.\nMẹo: giữ lại số 3 = √(1 + 4 + 4) trong mẫu số; nhiều lỗi đến từ việc quên chia cho độ dài vectơ pháp tuyến."
  },
  {
    "id": "M12X_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thể tích tứ diện bằng tích hỗn tạp trong không gian Oxyz",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Trong không gian Oxyz, cho bốn điểm A(1; 0; 1), B(2; 1; 0), C(0; 2; 1) và D(1; 1; 3). Tính thể tích khối tứ diện ABCD (làm tròn đến hàng phần trăm).",
    "answer": "1,17",
    "hint": "Thể tích tứ diện bằng một phần sáu giá trị tuyệt đối của tích hỗn tạp [AB, AC]·AD; hãy tính tích có hướng trước.",
    "explanation": "Bước 1: Công thức: V = (1/6)·|[AB, AC]·AD|. Ta có AB = (1; 1; -1), AC = (-1; 2; 0), AD = (0; 1; 2).\nBước 2: [AB, AC] = (1·0 - (-1)·2; (-1)·(-1) - 1·0; 1·2 - 1·(-1)) = (2; 1; 3). Tích vô hướng [AB, AC]·AD = 2·0 + 1·1 + 3·2 = 7.\nBước 3: V = 7/6 ≈ 1,1667, làm tròn đến hàng phần trăm được 1,17 (đơn vị thể tích).\nKiểm tra: có thể tính ngược bằng cách lấy diện tích đáy ABC = |[AB, AC]|/2 = √14/2 và chiều cao h = |7|/√14, khi đó V = (1/3)·(√14/2)·(7/√14) = 7/6, khớp.\nLỗi thường gặp: quên chia cho 6 (cho 7), nhầm với thể tích hình hộp, hoặc tính sai dấu thành phần giữa của tích có hướng.\nĐáp số: 1,17"
  },
  {
    "id": "M12X_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Điểm đối xứng của một điểm qua mặt phẳng",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Trong không gian Oxyz, cho điểm A(1; 2; 2) và mặt phẳng (P): 2x - y + 2z + 5 = 0. Gọi A' là điểm đối xứng với A qua mặt phẳng (P). Tính tổng các tọa độ của điểm A' (tức là x + y + z của A').",
    "answer": "-1",
    "hint": "Tìm hình chiếu vuông góc H của A lên (P) (đường thẳng qua A vuông góc với (P)), rồi H là trung điểm của AA'.",
    "explanation": "Bước 1: Vectơ pháp tuyến của (P) là n = (2; -1; 2) có |n|² = 9. Đường thẳng d qua A và vuông góc (P): x = 1 + 2t, y = 2 - t, z = 2 + 2t.\nBước 2: Hình chiếu H = d ∩ (P): 2(1 + 2t) - (2 - t) + 2(2 + 2t) + 5 = 0 ⇔ 2 + 4t - 2 + t + 4 + 4t + 5 = 0 ⇔ 9t + 9 = 0 ⇔ t = -1, nên H(-1; 3; 0). Vì H là trung điểm của AA' nên A' = 2H - A = (-2 - 1; 6 - 2; 0 - 2) = (-3; 4; -2).\nBước 3: Tổng các tọa độ của A' là -3 + 4 + (-2) = -1.\nKiểm tra: trung điểm AA' là (-1; 3; 0) thuộc (P) vì 2·(-1) - 3 + 0 + 5 = 0, và AA' = (-4; 2; -4) cùng phương với n = (2; -1; 2).\nLỗi thường gặp: dừng ở hình chiếu H (cho tổng 2) mà không lấy điểm đối xứng, hoặc nhầm dấu khi tính t.\nĐáp số: -1"
  },
  {
    "id": "M12X_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Nguyên hàm, tích phân và diện tích của hàm số (x + 1)e^x",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho hàm số f(x) = (x + 1)·e^x xác định trên ℝ. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hàm số F(x) = (x + 1)·e^x là một nguyên hàm của f(x) trên ℝ.",
      "∫[0→1] f(x)dx = e.",
      "Diện tích hình phẳng giới hạn bởi đồ thị y = f(x), trục hoành và hai đường thẳng x = 0, x = 1 bằng e.",
      "∫[-1→0] f(x)dx = -1/e."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Thử đạo hàm các biểu thức F(x) = (x + 1)e^x và G(x) = x·e^x; chú ý dấu của f(x) trên mỗi đoạn để suy ra dấu của tích phân.",
    "explanation": "Bước 1: Kiến thức nền: F là nguyên hàm của f khi F'(x) = f(x). Dùng tích phân từng phần (hoặc đoán nghiệm rồi đạo hàm lại): ∫(x + 1)e^x dx = x·e^x + C vì (x·e^x)' = e^x + x·e^x = (x + 1)e^x.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì [(x + 1)e^x]' = e^x + (x + 1)e^x = (x + 2)e^x ≠ f(x); nguyên hàm đúng là G(x) = x·e^x + C.\nÝ b) ĐÚNG vì ∫[0→1] f(x)dx = [x·e^x] từ 0 đến 1 = e - 0 = e.\nÝ c) ĐÚNG vì f(x) = (x + 1)e^x > 0 trên [0; 1] nên diện tích S = ∫[0→1] f(x)dx = e.\nÝ d) SAI vì ∫[-1→0] f(x)dx = [x·e^x] từ -1 đến 0 = 0 - (-1)·e^(-1) = 1/e > 0 (phù hợp với f(x) ≥ 0 trên [-1; 0]); kết quả -1/e là số âm nên không thể đúng.\nMẹo: luôn kiểm tra nguyên hàm tìm được bằng cách đạo hàm ngược lại; hàm không âm thì tích phân của nó không thể âm."
  },
  {
    "id": "M12X_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất toàn phần và Bayes trong bảo hành xe",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một hãng xe có 70% số xe bán ra là xe xăng và 30% là xe điện. Xác suất một xe xăng cần bảo hành trong năm đầu là 6%, của một xe điện là 3%. Chọn ngẫu nhiên một xe do hãng bán ra. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Xác suất để xe được chọn cần bảo hành trong năm đầu là 0,051.",
      "Biết xe được chọn cần bảo hành, xác suất đó là xe điện bằng 0,3.",
      "Biết xe được chọn cần bảo hành, xác suất đó là xe xăng bằng 14/17.",
      "Chọn ngẫu nhiên độc lập hai xe, xác suất để có ít nhất một xe cần bảo hành bằng 0,102."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Dùng công thức xác suất toàn phần cho P(bảo hành), công thức Bayes cho xác suất hậu nghiệm, và xác suất biến cố đối cho 'ít nhất một xe'.",
    "explanation": "Bước 1: Gọi X là 'xe xăng', Đ là 'xe điện', B là 'cần bảo hành'. P(X) = 0,7; P(Đ) = 0,3; P(B|X) = 0,06; P(B|Đ) = 0,03. Xác suất toàn phần P(B) = P(X)P(B|X) + P(Đ)P(B|Đ).\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì P(B) = 0,7·0,06 + 0,3·0,03 = 0,042 + 0,009 = 0,051.\nÝ b) SAI vì theo Bayes P(Đ|B) = 0,009/0,051 = 3/17 ≈ 0,176, khác 0,3 (0,3 chỉ là tỉ lệ xe điện trước khi biết thông tin bảo hành).\nÝ c) ĐÚNG vì P(X|B) = 0,042/0,051 = 14/17 ≈ 0,824.\nÝ d) SAI vì xác suất không có xe nào cần bảo hành trong hai xe độc lập là (1 - 0,051)² = 0,949² ≈ 0,9006, nên xác suất ít nhất một xe cần bảo hành là 1 - 0,9006 ≈ 0,0994; giá trị 0,102 = 2·0,051 đã tính trùng trường hợp cả hai xe đều cần bảo hành.\nMẹo: với 'ít nhất một' hãy dùng biến cố đối; cộng xác suất của hai biến cố không xung khắc sẽ bị tính thừa phần giao."
  },
  {
    "id": "M12X_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tích phân chứa logarit tự nhiên bằng phương pháp đổi biến",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Tính tích phân I = ∫[1→e] (2 + ln x)/x dx (viết kết quả dưới dạng số thập phân).",
    "answer": "2,5",
    "hint": "Đặt t = ln x để có dt = dx/x và đổi cận từ x ∈ [1; e] sang t.",
    "explanation": "Bước 1: Đặt t = ln x thì dt = dx/x. Đổi cận: x = 1 → t = 0; x = e → t = 1. Khi đó I = ∫[0→1] (2 + t)dt.\nBước 2: Nguyên hàm của 2 + t là 2t + t²/2, nên I = [2t + t²/2] từ 0 đến 1 = 2 + 1/2 - 0 = 2,5.\nBước 3: Kết quả I = 5/2 = 2,5.\nKiểm tra: có thể tách I = 2·∫[1→e] dx/x + ∫[1→e] (ln x)/x dx = 2·[ln x] + [ln²x/2] = 2·1 + 1/2 = 2,5, cho cùng kết quả.\nLỗi thường gặp: quên đổi cận (vẫn thay x = 1 và x = e vào biểu thức theo t), hoặc nhầm nguyên hàm của (ln x)/x là ln²x thay vì ln²x/2.\nĐáp số: 2,5"
  },
  {
    "id": "M12X_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Công thức Bayes với ba hộp bi và rút hai viên đồng thời",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Có ba hộp bi: hộp 1 gồm 5 bi đỏ và 3 bi xanh; hộp 2 gồm 4 bi đỏ và 4 bi xanh; hộp 3 gồm 2 bi đỏ và 6 bi xanh. Chọn ngẫu nhiên một hộp (ba hộp có khả năng như nhau) rồi rút ngẫu nhiên đồng thời 2 viên bi từ hộp đó. Biết 2 viên bi rút ra đều màu đỏ, tính xác suất hộp 1 được chọn (làm tròn đến hàng phần trăm).",
    "answer": "0,59",
    "hint": "Tính xác suất rút được hai bi đỏ từ từng hộp bằng tổ hợp C(số bi đỏ; 2)/C(8; 2), rồi dùng công thức Bayes với xác suất chọn hộp bằng nhau.",
    "explanation": "Bước 1: Gọi H_k là biến cố chọn hộp k (P(H_k) = 1/3) và E là biến cố 'hai bi rút ra đều đỏ'. Mỗi hộp có 8 bi nên C(8; 2) = 28 cách rút.\nBước 2: P(E|H₁) = C(5; 2)/28 = 10/28; P(E|H₂) = C(4; 2)/28 = 6/28; P(E|H₃) = C(2; 2)/28 = 1/28. Xác suất toàn phần P(E) = (1/3)·(10 + 6 + 1)/28 = 17/84.\nBước 3: P(H₁|E) = (1/3)(10/28)/(17/84) = (10/84)/(17/84) = 10/17 ≈ 0,588, làm tròn đến hàng phần trăm được 0,59.\nKiểm tra: ba xác suất hậu nghiệm là 10/17, 6/17, 1/17 có tổng bằng 1; hộp 1 có nhiều bi đỏ nhất nên khả năng cao nhất.\nLỗi thường gặp: dùng xác suất tiên nghiệm 1/3, hoặc dùng P(đỏ)² thay cho tổ hợp khi rút không hoàn lại.\nĐáp số: 0,59"
  },
  {
    "id": "M12X_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Cực trị, giá trị lớn nhất và số nghiệm của phương trình với hàm bậc ba",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho hàm số f(x) = x³ - 3x² có đồ thị (C). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Hàm số đạt cực đại tại x = 0 và giá trị cực đại bằng 0.",
      "Giá trị cực tiểu của hàm số bằng -4.",
      "Giá trị lớn nhất của hàm số trên đoạn [-1; 3] bằng 0 và chỉ đạt được tại x = 0.",
      "Phương trình f(x) = m có ba nghiệm thực phân biệt khi và chỉ khi -4 < m < 0."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Lập bảng biến thiên từ f'(x); trên đoạn [-1; 3] hãy so sánh giá trị tại các điểm cực trị với giá trị tại hai đầu mút.",
    "explanation": "Bước 1: Ta có f'(x) = 3x² - 6x = 3x(x - 2). Dấu của f': dương trên (-∞; 0), âm trên (0; 2), dương trên (2; +∞). Vậy hàm số đạt cực đại tại x = 0 với f(0) = 0 và cực tiểu tại x = 2 với f(2) = 8 - 12 = -4.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì f' đổi dấu từ dương sang âm tại x = 0 và f(0) = 0.\nÝ b) ĐÚNG vì f' đổi dấu từ âm sang dương tại x = 2 và f(2) = -4.\nÝ c) SAI vì trên [-1; 3] ta có f(-1) = -4, f(0) = 0, f(2) = -4, f(3) = 27 - 27 = 0; giá trị lớn nhất bằng 0 nhưng đạt tại cả x = 0 và x = 3, không chỉ tại x = 0.\nÝ d) ĐÚNG vì đường thẳng y = m cắt đồ thị tại ba điểm phân biệt khi m nằm giữa giá trị cực tiểu -4 và giá trị cực đại 0, tức -4 < m < 0.\nMẹo: khi tìm giá trị lớn nhất, nhỏ nhất trên đoạn hãy liệt kê đủ cả hai đầu mút; một giá trị có thể đạt tại nhiều điểm."
  },
  {
    "id": "M12X_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Đường thẳng song song mặt phẳng, khoảng cách và hình chiếu trong Oxyz",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho đường thẳng d: (x - 1)/2 = (y + 1)/1 = (z - 2)/(-2) và mặt phẳng (P): x + 2y + 2z - 5 = 0. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Đường thẳng d có một vectơ chỉ phương là u = (2; 1; -2) và đi qua điểm M(1; -1; 2).",
      "Đường thẳng d nằm trong mặt phẳng (P).",
      "Đường thẳng d song song với (P) và khoảng cách từ d đến (P) bằng 2/3.",
      "Hình chiếu vuông góc của điểm M(1; -1; 2) lên (P) là điểm H(11/9; -5/9; 22/9)."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Tính tích vô hướng giữa vectơ chỉ phương của d và vectơ pháp tuyến của (P), rồi kiểm tra điểm M có thuộc (P) không; hình chiếu H = M - (giá trị tại M / |n|²)·n.",
    "explanation": "Bước 1: Kiến thức nền: d: (x - x₀)/a = (y - y₀)/b = (z - z₀)/c có vectơ chỉ phương (a; b; c) và đi qua (x₀; y₀; z₀); d ∥ (P) hoặc d ⊂ (P) khi u·n = 0; nếu d ∥ (P) thì d(d, (P)) = d(M, (P)) với M bất kỳ thuộc d. Ở đây n = (1; 2; 2), |n| = 3.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì từ phương trình chính tắc, vectơ chỉ phương là (2; 1; -2) và d đi qua M(1; -1; 2).\nÝ b) SAI vì thay M vào (P): 1 + 2·(-1) + 2·2 - 5 = -2 ≠ 0, nên M ∉ (P) và d không nằm trong (P) (dù u·n = 2 + 2 - 4 = 0).\nÝ c) ĐÚNG vì u·n = 0 và M ∉ (P) nên d ∥ (P); khoảng cách d(d, (P)) = d(M, (P)) = |-2|/3 = 2/3.\nÝ d) ĐÚNG vì hình chiếu H = M - ((-2)/9)·n = (1 + 2/9; -1 + 4/9; 2 + 4/9) = (11/9; -5/9; 22/9); kiểm tra 11/9 - 10/9 + 44/9 - 5 = 5 - 5 = 0 nên H ∈ (P).\nMẹo: u·n = 0 chỉ cho biết d song song hoặc nằm trong (P); phải kiểm tra thêm một điểm của d để phân biệt hai trường hợp."
  },
  {
    "id": "M12X_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tích phân hàm ẩn bằng phép đổi biến t = √x",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Cho hàm số f(x) liên tục trên đoạn [1; 2] và thỏa mãn ∫[1→2] f(u)du = 5. Tính tích phân I = ∫[1→4] f(√x)/√x dx.",
    "answer": "10",
    "hint": "Đặt t = √x, tính dt theo dx và đổi cận từ x ∈ [1; 4] sang t.",
    "explanation": "Bước 1: Đặt t = √x ⇒ x = t², dt = dx/(2√x) ⇒ dx/√x = 2dt. Đổi cận: x = 1 → t = 1; x = 4 → t = 2.\nBước 2: I = ∫[1→4] f(√x)/√x dx = ∫[1→2] f(t)·2dt = 2·∫[1→2] f(t)dt.\nBước 3: Vì tích phân không phụ thuộc tên biến nên ∫[1→2] f(t)dt = ∫[1→2] f(u)du = 5, suy ra I = 2·5 = 10.\nKiểm tra bằng hàm cụ thể: với f(u) = 5 thì ∫[1→2] f(u)du = 5 và ∫[1→4] 5/√x dx = 5·[2√x] từ 1 đến 4 = 5·2 = 10, khớp với kết quả.\nLỗi thường gặp: quên hệ số 2 từ dx = 2t dt (cho 5), hoặc quên đổi cận.\nĐáp số: 10"
  },
  {
    "id": "M12X_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Mặt cầu có tâm thuộc trục Oz và đi qua hai điểm cho trước",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Trong không gian Oxyz, mặt cầu (S) có tâm I nằm trên trục Oz và đi qua hai điểm A(3; 0; 1), B(0; 4; 0). Tính bán kính R của mặt cầu (S).",
    "answer": "5",
    "hint": "Đặt I(0; 0; t) rồi cho IA = IB để tìm t; bán kính là khoảng cách từ I đến một trong hai điểm.",
    "explanation": "Bước 1: Vì I thuộc trục Oz nên I(0; 0; t). Mặt cầu đi qua A và B nên IA = IB, suy ra IA² = IB².\nBước 2: IA² = 3² + 0² + (1 - t)² = 9 + (1 - t)² = 10 - 2t + t²; IB² = 0² + 4² + (0 - t)² = 16 + t². Cho bằng nhau: 10 - 2t = 16 ⇒ t = -3, vậy I(0; 0; -3).\nBước 3: R² = IB² = 16 + 9 = 25 nên R = 5. Kiểm tra với A: IA² = 9 + (1 + 3)² = 9 + 16 = 25, khớp.\nKiểm tra: IA = (3; 0; 4) và IB = (0; 4; 3) đều có độ dài 5.\nLỗi thường gặp: nhầm tâm I thuộc mặt phẳng Oxy (z = 0) thay vì trục Oz, hoặc nhầm R² với R (trả lời 25).\nĐáp số: 5"
  },
  {
    "id": "M12X_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Xác suất có điều kiện và tính độc lập từ số liệu khảo sát khách hàng",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Khảo sát 300 khách hàng của một cửa hàng: có 120 khách trên 30 tuổi, 180 khách dùng ví điện tử để thanh toán và 60 khách vừa trên 30 tuổi vừa dùng ví điện tử. Chọn ngẫu nhiên một khách hàng. Gọi A là biến cố 'khách dùng ví điện tử', B là biến cố 'khách trên 30 tuổi'. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "P(A|B) = 0,5.",
      "P(B|A) = 0,4.",
      "Hai biến cố A và B không độc lập.",
      "Tỉ lệ khách dùng ví điện tử trong nhóm khách trên 30 tuổi cao hơn tỉ lệ này trong nhóm khách không quá 30 tuổi."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Lập các xác suất P(A), P(B), P(AB); với ý cuối so sánh P(A|B) và P(A|B̄) (B̄ là khách không quá 30 tuổi).",
    "explanation": "Bước 1: Kiến thức nền: P(X|Y) = n(XY)/n(Y); A, B độc lập khi P(AB) = P(A)P(B). Số liệu: n = 300, n(A) = 180, n(B) = 120, n(AB) = 60.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì P(A|B) = n(AB)/n(B) = 60/120 = 0,5.\nÝ b) SAI vì P(B|A) = n(AB)/n(A) = 60/180 = 1/3 ≈ 0,33, không phải 0,4 (0,4 là P(B) = 120/300).\nÝ c) ĐÚNG vì P(A)P(B) = 0,6·0,4 = 0,24 trong khi P(AB) = 60/300 = 0,2 ≠ 0,24 nên A và B không độc lập.\nÝ d) SAI vì nhóm khách không quá 30 tuổi có 300 - 120 = 180 người, trong đó dùng ví điện tử là 180 - 60 = 120 người nên P(A|B̄) = 120/180 = 2/3 ≈ 0,67, lớn hơn P(A|B) = 0,5; tức tỉ lệ dùng ví ở nhóm trên 30 tuổi thấp hơn.\nMẹo: hai biến cố độc lập khi P(A|B) = P(A|B̄) = P(A); khi hai tỉ lệ này khác nhau thì giữa hai biến cố có sự phụ thuộc."
  },
  {
    "id": "M12X_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Diện tích và thể tích khối tròn xoay của hình phẳng giới hạn bởi đồ thị y = sin x",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho hình phẳng (H) giới hạn bởi đồ thị hàm số y = sin x, trục hoành và hai đường thẳng x = 0, x = π. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Diện tích của hình phẳng (H) bằng π.",
      "Thể tích khối tròn xoay tạo thành khi quay (H) quanh trục Ox được tính bởi V = π∫[0→π] sin²x dx.",
      "Thể tích khối tròn xoay nói trên bằng π²/2.",
      "Diện tích hình phẳng giới hạn bởi đồ thị y = sin x, trục hoành và hai đường thẳng x = 0, x = 2π bằng 0."
    ],
    "answers": [
      false,
      true,
      true,
      false
    ],
    "hint": "Dùng công thức hạ bậc sin²x = (1 - cos 2x)/2 cho thể tích; với diện tích trên [0; 2π] phải chia đoạn tại các nghiệm của sin x.",
    "explanation": "Bước 1: Kiến thức nền: S = ∫|f(x)|dx; V = π∫[f(x)]²dx khi quay quanh Ox; công thức hạ bậc sin²x = (1 - cos 2x)/2. Trên [0; π] có sin x ≥ 0.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì S = ∫[0→π] sin x dx = [-cos x] từ 0 đến π = 1 + 1 = 2, không phải π.\nÝ b) ĐÚNG vì công thức thể tích khối tròn xoay quay quanh Ox là V = π∫[0→π] (sin x)²dx.\nÝ c) ĐÚNG vì ∫[0→π] sin²x dx = ∫[0→π] (1 - cos 2x)/2 dx = [x/2 - sin 2x/4] từ 0 đến π = π/2, nên V = π·π/2 = π²/2.\nÝ d) SAI vì sin x ≥ 0 trên [0; π] và sin x ≤ 0 trên [π; 2π]; diện tích S = ∫[0→π] sin x dx + ∫[π→2π] (-sin x)dx = 2 + 2 = 4. Giá trị 0 chỉ là ∫[0→2π] sin x dx (không có dấu giá trị tuyệt đối).\nMẹo: nhớ có hai bình phương trong thể tích (sin²x), và diện tích phải bỏ dấu giá trị tuyệt đối theo từng đoạn."
  },
  {
    "id": "M12X_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Góc giữa hai mặt phẳng trong không gian Oxyz",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Trong không gian Oxyz, cho hai mặt phẳng (P): 2x - y + 2z - 1 = 0 và (Q): x + 2y - 2z + 3 = 0. Tính số đo góc giữa hai mặt phẳng (P) và (Q) (đơn vị: độ, làm tròn đến hàng phần mười).",
    "answer": "63,6",
    "hint": "Góc giữa hai mặt phẳng có cos bằng giá trị tuyệt đối của cosin góc giữa hai vectơ pháp tuyến; dùng máy tính để tìm góc.",
    "explanation": "Bước 1: Công thức: cos φ = |n₁·n₂|/(|n₁|·|n₂|) với φ là góc giữa hai mặt phẳng (0° ≤ φ ≤ 90°). Vectơ pháp tuyến của (P) là n₁ = (2; -1; 2), của (Q) là n₂ = (1; 2; -2).\nBước 2: n₁·n₂ = 2·1 + (-1)·2 + 2·(-2) = 2 - 2 - 4 = -4; |n₁| = √(4 + 1 + 4) = 3; |n₂| = √(1 + 4 + 4) = 3. Do đó cos φ = |-4|/(3·3) = 4/9.\nBước 3: φ = arccos(4/9) ≈ 63,61°, làm tròn đến hàng phần mười được 63,6°.\nKiểm tra: cos 60° = 0,5 > 4/9 ≈ 0,444 > cos 65° ≈ 0,423 nên góc nằm giữa 60° và 65°, phù hợp với 63,6°.\nLỗi thường gặp: quên lấy giá trị tuyệt đối (được cos = -4/9, góc tù 116,4°), hoặc quên đưa máy tính về chế độ độ.\nĐáp số: 63,6"
  },
  {
    "id": "M12X_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Tích phân hàm ẩn kết hợp đổi biến lượng giác t = tan x",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Cho hàm số f(x) liên tục trên đoạn [0; 1] và thỏa mãn ∫[0→π/4] f(tan x)dx = 4 và ∫[0→1] x²·f(x)/(x² + 1) dx = 2. Tính ∫[0→1] f(x)dx.",
    "answer": "6",
    "hint": "Đặt t = tan x để biến đổi tích phân thứ nhất thành tích phân của f(t)/(t² + 1); sau đó tách f(x) = f(x)·(x² + 1)/(x² + 1).",
    "explanation": "Bước 1: Với t = tan x ta có dt = (1 + tan²x)dx = (1 + t²)dx ⇒ dx = dt/(1 + t²); đổi cận x = 0 → t = 0 và x = π/4 → t = 1. Do đó ∫[0→π/4] f(tan x)dx = ∫[0→1] f(t)/(t² + 1) dt = 4, tức ∫[0→1] f(x)/(x² + 1) dx = 4.\nBước 2: Viết f(x) = f(x)·(x² + 1)/(x² + 1) = x²·f(x)/(x² + 1) + f(x)/(x² + 1).\nBước 3: ∫[0→1] f(x)dx = ∫[0→1] x²·f(x)/(x² + 1) dx + ∫[0→1] f(x)/(x² + 1) dx = 2 + 4 = 6.\nKiểm tra: không cần tìm f cụ thể vì tích phân có tính tuyến tính nên kết quả chỉ phụ thuộc vào hai dữ kiện đã cho; phép tách dựa trên đồng nhất thức 1 = x²/(x² + 1) + 1/(x² + 1).\nLỗi thường gặp: quên đổi dx thành dt/(1 + t²) (nhầm thành dt), hoặc cố đi tìm f(x) cụ thể.\nĐáp số: 6"
  },
  {
    "id": "M12X_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bài toán tối ưu thể tích hộp không nắp từ tấm bìa chữ nhật",
    "category": "application",
    "difficulty": "hard",
    "type": "tf",
    "question": "Từ một tấm bìa hình chữ nhật có kích thước 10 dm × 16 dm, người ta cắt bỏ bốn hình vuông bằng nhau có cạnh x (dm) ở bốn góc rồi gập lên để được một chiếc hộp không nắp. Gọi V(x) là thể tích của hộp (đơn vị: dm³). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Điều kiện của x là 0 < x < 8.",
      "V(x) = 4x³ - 52x² + 160x.",
      "Thể tích V(x) đạt giá trị lớn nhất khi x = 20/3.",
      "Thể tích lớn nhất của hộp bằng 144 dm³."
    ],
    "answers": [
      false,
      true,
      false,
      true
    ],
    "hint": "Hộp có chiều dài 16 - 2x, chiều rộng 10 - 2x, chiều cao x; điều kiện x phải làm cho cả hai kích thước đáy dương; giải V'(x) = 0 và chọn nghiệm thuộc khoảng điều kiện.",
    "explanation": "Bước 1: Sau khi cắt, đáy hộp có chiều dài 16 - 2x, chiều rộng 10 - 2x và chiều cao x, nên V(x) = x(16 - 2x)(10 - 2x). Muốn có hộp thì 16 - 2x > 0 và 10 - 2x > 0 và x > 0.\nBước 2: Phân tích từng ý:\nÝ a) SAI vì cạnh đáy ngắn nhất là 10 - 2x > 0 ⇔ x < 5, nên điều kiện đúng là 0 < x < 5 (không phải 0 < x < 8).\nÝ b) ĐÚNG vì (16 - 2x)(10 - 2x) = 160 - 52x + 4x² nên V(x) = 4x³ - 52x² + 160x.\nÝ c) SAI vì V'(x) = 12x² - 104x + 160 = 4(3x² - 26x + 40) = 0 ⇔ x = 2 hoặc x = 20/3; nghiệm x = 20/3 ≈ 6,67 không thuộc (0; 5), nên chỉ có x = 2 (V' đổi dấu từ dương sang âm) là điểm cực đại.\nÝ d) ĐÚNG vì V(2) = 2·12·6 = 144 và V(x) → 0 khi x → 0 hoặc x → 5, nên V lớn nhất bằng 144 dm³.\nMẹo: luôn kiểm tra nghiệm của V' có nằm trong khoảng điều kiện của bài toán hay không rồi mới kết luận."
  },
  {
    "id": "M12X_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đường bay của máy bay và vùng phủ sóng hình cầu của radar trong Oxyz",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Trong không gian Oxyz (đơn vị: km), một trạm radar đặt tại gốc tọa độ O có vùng phủ sóng là hình cầu (S): x² + y² + z² = 36. Một máy bay bay thẳng theo đường thẳng d có phương trình tham số x = 2 + 2t, y = -2 + t, z = -1 + 2t (t ∈ ℝ). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Khoảng cách từ trạm radar đến đường thẳng d bằng 3 km.",
      "Đường thẳng d không cắt mặt cầu (S).",
      "Đoạn đường bay nằm trong vùng phủ sóng của radar dài 6√3 km.",
      "Nếu máy bay bay với vận tốc 540 km/h thì thời gian máy bay ở trong vùng phủ sóng ít hơn 1 phút."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Thay tọa độ điểm của d vào phương trình mặt cầu để được phương trình theo t; độ dài đoạn nằm trong cầu bằng |t₁ - t₂| nhân độ dài vectơ chỉ phương.",
    "explanation": "Bước 1: Điểm của d là P(t) = (2 + 2t; -2 + t; -1 + 2t), vectơ chỉ phương u = (2; 1; 2) có |u| = 3. Khi đó OP² = (2 + 2t)² + (t - 2)² + (2t - 1)² = 9t² + 9.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì OP² = 9t² + 9 ≥ 9, đạt nhỏ nhất tại t = 0 nên khoảng cách từ O đến d là √9 = 3 km.\nÝ b) SAI vì khoảng cách 3 < R = 6 nên d cắt (S) tại hai điểm, ứng với 9t² + 9 = 36 ⇔ t² = 3 ⇔ t = ±√3.\nÝ c) ĐÚNG vì đoạn nằm trong cầu ứng với t từ -√3 đến √3 nên dài |t₁ - t₂|·|u| = 2√3·3 = 6√3 ≈ 10,39 km.\nÝ d) SAI vì thời gian = 6√3/540 giờ = (6√3/540)·60 phút = 2√3/3 ≈ 1,15 phút, lớn hơn 1 phút.\nMẹo: khoảng cách giữa hai giá trị tham số chỉ là độ dài thực khi nhân thêm |u|; đừng quên đổi giờ sang phút khi so sánh."
  },
  {
    "id": "M12X_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Lượng nước trong bể từ tốc độ chảy vào và chảy ra bằng tích phân",
    "category": "application",
    "difficulty": "medium",
    "type": "short",
    "question": "Một bể chứa ban đầu có 20 lít nước. Nước chảy vào bể với tốc độ v(t) = 12t - 3t² (lít/phút) và đồng thời được rút ra với tốc độ không đổi 2 lít/phút, t tính bằng phút (0 ≤ t ≤ 4). Tính lượng nước (đơn vị: lít) có trong bể sau 4 phút.",
    "answer": "44",
    "hint": "Lượng nước chảy vào là tích phân của tốc độ chảy vào trên [0; 4]; lượng nước rút ra là tích của tốc độ không đổi với thời gian; cộng với lượng nước ban đầu.",
    "explanation": "Bước 1: Lượng nước chảy vào sau 4 phút là ∫[0→4] (12t - 3t²)dt = [6t² - t³] từ 0 đến 4 = (96 - 64) - 0 = 32 lít (tốc độ 12t - 3t² = 3t(4 - t) ≥ 0 trên [0; 4]).\nBước 2: Lượng nước rút ra với tốc độ 2 lít/phút trong 4 phút là 2·4 = 8 lít.\nBước 3: Lượng nước trong bể sau 4 phút là 20 + 32 - 8 = 44 lít.\nKiểm tra: nếu coi tốc độ ròng là r(t) = 12t - 3t² - 2 thì 20 + ∫[0→4] r(t)dt = 20 + (32 - 8) = 44, khớp; kết quả dương và không vượt quá khả năng chứa nên hợp lý.\nLỗi thường gặp: quên cộng 20 lít ban đầu (ra 24), hoặc quên trừ lượng nước rút ra (ra 52).\nĐáp số: 44"
  },
  {
    "id": "M12X_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Công thức Bayes với hai lần xét nghiệm độc lập",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Một bệnh có tỉ lệ mắc trong cộng đồng là 2%. Một xét nghiệm cho kết quả dương tính với 90% người mắc bệnh và với 5% người không mắc bệnh. Một người được xét nghiệm hai lần độc lập (khi đã biết tình trạng bệnh, kết quả hai lần độc lập với nhau) và cả hai lần đều dương tính. Tính xác suất để người đó thực sự mắc bệnh (làm tròn đến hàng phần trăm).",
    "answer": "0,87",
    "hint": "Với mỗi tình trạng bệnh, xác suất hai lần cùng dương tính là bình phương xác suất một lần; sau đó áp dụng công thức Bayes.",
    "explanation": "Bước 1: Gọi B là biến cố 'mắc bệnh' (P(B) = 0,02; P(B̄) = 0,98) và E là biến cố 'cả hai lần đều dương tính'. Vì hai lần độc lập khi đã biết tình trạng bệnh nên P(E|B) = 0,9² = 0,81 và P(E|B̄) = 0,05² = 0,0025.\nBước 2: Xác suất toàn phần P(E) = 0,02·0,81 + 0,98·0,0025 = 0,0162 + 0,00245 = 0,01865.\nBước 3: Theo Bayes P(B|E) = 0,0162/0,01865 ≈ 0,8686, làm tròn đến hàng phần trăm được 0,87.\nKiểm tra: với một lần dương tính, P(B|D) = 0,018/(0,018 + 0,049) ≈ 0,27; hai lần dương tính làm xác suất tăng mạnh lên 0,87, hợp lý.\nLỗi thường gặp: nhân hai xác suất hậu nghiệm với nhau, hoặc quên bình phương các xác suất 0,9 và 0,05.\nĐáp số: 0,87"
  },
  {
    "id": "M12X_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Giải nhanh tích phân bằng tính chẵn lẻ của hàm số",
    "category": "exam",
    "difficulty": "medium",
    "type": "tf",
    "question": "Cho f(x) là hàm số lẻ và g(x) là hàm số chẵn, cả hai cùng liên tục trên đoạn [-2; 2] và thỏa mãn ∫[0→2] f(x)dx = 3, ∫[0→2] g(x)dx = 5. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "∫[-2→2] f(x)dx = 0.",
      "∫[-2→2] g(x)dx = 10.",
      "∫[-2→0] f(x)dx = 3.",
      "∫[-2→2] [3g(x) - f(x)]dx = 30."
    ],
    "answers": [
      true,
      true,
      false,
      true
    ],
    "hint": "Dùng tính chất: hàm lẻ có tích phân đối xứng bằng 0, hàm chẵn có ∫[-a→a] g = 2∫[0→a] g, và tích phân có tính tuyến tính.",
    "explanation": "Bước 1: Kiến thức nền: nếu f lẻ (f(-x) = -f(x)) thì ∫[-a→a] f(x)dx = 0 và ∫[-a→0] f(x)dx = -∫[0→a] f(x)dx; nếu g chẵn (g(-x) = g(x)) thì ∫[-a→a] g(x)dx = 2∫[0→a] g(x)dx; ngoài ra ∫[a→b] [kf + lg] = k∫f + l∫g.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì f là hàm lẻ nên hai phần đối xứng triệt tiêu nhau: ∫[-2→2] f(x)dx = 0.\nÝ b) ĐÚNG vì g là hàm chẵn nên ∫[-2→2] g(x)dx = 2·∫[0→2] g(x)dx = 2·5 = 10.\nÝ c) SAI vì ∫[-2→0] f(x)dx = -∫[0→2] f(x)dx = -3 (tổng ∫[-2→2] f = 0 nên hai nửa đối nhau), không phải 3.\nÝ d) ĐÚNG vì ∫[-2→2] [3g(x) - f(x)]dx = 3·10 - 0 = 30.\nMẹo: gặp cận đối xứng [-a; a] hãy xét ngay tính chẵn lẻ của hàm dưới dấu tích phân; chỉ cần tính trên [0; a] cho phần chẵn và bỏ phần lẻ."
  },
  {
    "id": "M12X_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Giải nhanh tứ diện vuông OABC và phương trình mặt phẳng theo đoạn chắn",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Trong không gian Oxyz, cho tứ diện OABC có A(2; 0; 0), B(0; 3; 0), C(0; 0; 6). Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Thể tích khối tứ diện OABC bằng 6.",
      "Mặt phẳng (ABC) có phương trình x + y + z - 6 = 0.",
      "Khoảng cách từ gốc tọa độ O đến mặt phẳng (ABC) bằng 6/7.",
      "Diện tích tam giác ABC bằng 3√14."
    ],
    "answers": [
      true,
      false,
      false,
      true
    ],
    "hint": "Dùng phương trình mặt phẳng theo đoạn chắn x/a + y/b + z/c = 1, công thức thể tích tứ diện vuông và liên hệ V = (1/3)·S·h.",
    "explanation": "Bước 1: Công thức giải nhanh: tứ diện vuông OABC với OA = a, OB = b, OC = c có V = abc/6; mặt phẳng (ABC) có phương trình đoạn chắn x/a + y/b + z/c = 1; khoảng cách d(O, (ABC)) = |D|/√(A² + B² + C²).\nBước 2: Với a = 2, b = 3, c = 6, phương trình (ABC): x/2 + y/3 + z/6 = 1 ⇔ 3x + 2y + z - 6 = 0. Phân tích từng ý:\nÝ a) ĐÚNG vì V = abc/6 = 2·3·6/6 = 6.\nÝ b) SAI vì phương trình đúng là 3x + 2y + z - 6 = 0; phương trình x + y + z - 6 = 0 không đi qua A (thay A được 2 - 6 ≠ 0).\nÝ c) SAI vì d(O, (ABC)) = |-6|/√(9 + 4 + 1) = 6/√14 ≈ 1,60, không phải 6/7 (có thể là kết quả của việc quên lấy căn bậc hai ở mẫu số).\nÝ d) ĐÚNG vì [AB, AC] với AB = (-2; 3; 0), AC = (-2; 0; 6) là (18; 12; 6) có độ dài √(324 + 144 + 36) = √504 = 6√14 nên S = 3√14; kiểm tra: (1/3)·S·h = (1/3)·3√14·6/√14 = 6 = V.\nMẹo: hãy dùng liên hệ V = (1/3)·S·h như một phép kiểm tra chéo cho thể tích, diện tích đáy và khoảng cách."
  },
  {
    "id": "M12X_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Giải nhanh tích phân đối xứng với hàm lẻ và hàm chẵn",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Tính nhanh tích phân I = ∫[-3→3] (x³ + 2x² + sin x) dx.",
    "answer": "36",
    "hint": "Trên đoạn đối xứng [-3; 3], hãy tách thành các hàm lẻ và hàm chẵn; hàm lẻ cho tích phân bằng 0.",
    "explanation": "Bước 1: Trên đoạn đối xứng [-3; 3], các hàm x³ và sin x là hàm lẻ nên ∫[-3→3] x³dx = 0 và ∫[-3→3] sin x dx = 0; hàm 2x² là hàm chẵn nên ∫[-3→3] 2x²dx = 2·∫[0→3] 2x²dx.\nBước 2: ∫[0→3] 2x²dx = [2x³/3] từ 0 đến 3 = 2·27/3 = 18.\nBước 3: I = 0 + 2·18 + 0 = 36.\nKiểm tra trực tiếp: ∫[-3→3] 2x²dx = [2x³/3] từ -3 đến 3 = 18 - (-18) = 36, khớp với kết quả.\nLỗi thường gặp: quên nhân đôi phần hàm chẵn (cho 18), hoặc cho rằng cả ba số hạng đều triệt tiêu.\nĐáp số: 36"
  },
  {
    "id": "M12X_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Điều kiện để phương trình bậc hai ba biến là phương trình mặt cầu",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Có bao nhiêu giá trị nguyên dương của tham số m để phương trình x² + y² + z² - 2x + 4y - 6z + m = 0 là phương trình của một mặt cầu?",
    "answer": "13",
    "hint": "Đưa phương trình về dạng (x - a)² + (y - b)² + (z - c)² = R² rồi tìm điều kiện để R² > 0.",
    "explanation": "Bước 1: Phương trình x² + y² + z² - 2ax - 2by - 2cz + d = 0 là mặt cầu khi a² + b² + c² - d > 0. Ở đây -2a = -2 ⇒ a = 1; -2b = 4 ⇒ b = -2; -2c = -6 ⇒ c = 3 và d = m.\nBước 2: Điều kiện: a² + b² + c² - d = 1 + 4 + 9 - m = 14 - m > 0 ⇔ m < 14. Cách khác: (x - 1)² + (y + 2)² + (z - 3)² = 14 - m, cần 14 - m > 0.\nBước 3: Các giá trị nguyên dương thỏa m < 14 là m = 1, 2, ..., 13, tức có 13 giá trị.\nKiểm tra: với m = 14 thì R² = 0 (chỉ là một điểm I(1; -2; 3), không phải mặt cầu) nên bị loại; với m = 13 thì R² = 1 > 0 hợp lệ.\nLỗi thường gặp: tính 14 giá trị (đếm cả m = 14) hoặc đếm cả m ≤ 0 (đề yêu cầu số nguyên dương).\nĐáp số: 13"
  },
  {
    "id": "M12X_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tích phân hàm phân thức, diện tích và thể tích khối tròn xoay của y = x/(x + 1)",
    "category": "exam",
    "difficulty": "hard",
    "type": "tf",
    "question": "Cho hàm số f(x) = x/(x + 1) và hình phẳng (H) giới hạn bởi đồ thị y = f(x), trục hoành và hai đường thẳng x = 0, x = 1. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "Với mọi x ≠ -1, ta có f(x) = 1 - 1/(x + 1).",
      "∫[0→1] f(x)dx = ln 2.",
      "Diện tích của hình phẳng (H) nhỏ hơn 1/2.",
      "Thể tích khối tròn xoay tạo thành khi quay (H) quanh trục Ox bằng π(3/2 - 2 ln 2)."
    ],
    "answers": [
      true,
      false,
      true,
      true
    ],
    "hint": "Tách phân thức f(x) = 1 - 1/(x + 1); với thể tích hãy khai triển [f(x)]² = 1 - 2/(x + 1) + 1/(x + 1)² rồi tích phân từng số hạng.",
    "explanation": "Bước 1: Kiến thức nền: ∫dx/(x + 1) = ln|x + 1| + C; ∫dx/(x + 1)² = -1/(x + 1) + C; S = ∫|f|dx; V = π∫f²dx. Do x/(x + 1) = ((x + 1) - 1)/(x + 1), ta tách được phân thức.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì x/(x + 1) = (x + 1 - 1)/(x + 1) = 1 - 1/(x + 1) với x ≠ -1.\nÝ b) SAI vì ∫[0→1] f(x)dx = [x - ln|x + 1|] từ 0 đến 1 = (1 - ln 2) - 0 = 1 - ln 2 ≈ 0,307, không phải ln 2 ≈ 0,693.\nÝ c) ĐÚNG vì f(x) ≥ 0 trên [0; 1] nên diện tích S = 1 - ln 2 ≈ 0,307 < 0,5.\nÝ d) ĐÚNG vì [f(x)]² = 1 - 2/(x + 1) + 1/(x + 1)², nên V = π·[x - 2ln|x + 1| - 1/(x + 1)] từ 0 đến 1 = π·[(1 - 2ln 2 - 1/2) - (0 - 0 - 1)] = π·(3/2 - 2ln 2) ≈ 0,357.\nMẹo: với phân thức có bậc tử bằng bậc mẫu, hãy chia (tách phần nguyên) trước khi tích phân; kết quả hợp lý khi so với diện tích hình chữ nhật 1 × 0,5 bao quanh."
  },
  {
    "id": "M12X_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết xác suất có điều kiện, độc lập và rút không hoàn lại",
    "category": "advanced",
    "difficulty": "hard",
    "type": "tf",
    "question": "Một nhóm gồm 50 học sinh, trong đó có 30 học sinh lớp 12A và 20 học sinh lớp 12B. Trong kỳ thi thử, có 12 học sinh lớp 12A và 12 học sinh lớp 12B đạt từ 8 điểm trở lên. Chọn ngẫu nhiên một học sinh trong nhóm. Gọi A là biến cố 'học sinh thuộc lớp 12A', G là biến cố 'học sinh đạt từ 8 điểm trở lên'. Xét tính đúng sai của các phát biểu sau:",
    "options": [
      "P(G) = 0,48.",
      "P(A|G) = 0,6.",
      "Hai biến cố A và G không độc lập.",
      "Chọn ngẫu nhiên lần lượt 2 học sinh (không hoàn lại) từ 20 học sinh lớp 12B, xác suất để cả hai đều đạt từ 8 điểm trở lên bằng 9/25."
    ],
    "answers": [
      true,
      false,
      true,
      false
    ],
    "hint": "Lập bảng đếm theo lớp và theo mức điểm; so sánh P(A|G) với P(A) để xét tính độc lập; với ý cuối chú ý rằng rút không hoàn lại thì mẫu số giảm.",
    "explanation": "Bước 1: Kiến thức nền: P(A|G) = n(AG)/n(G); A, G độc lập khi P(A|G) = P(A); khi rút không hoàn lại, xác suất lần sau thay đổi theo kết quả lần trước. Số liệu: n = 50, n(A) = 30, n(G) = 12 + 12 = 24, n(AG) = 12.\nBước 2: Phân tích từng ý:\nÝ a) ĐÚNG vì P(G) = 24/50 = 0,48.\nÝ b) SAI vì P(A|G) = n(AG)/n(G) = 12/24 = 0,5; giá trị 0,6 chính là P(A) = 30/50.\nÝ c) ĐÚNG vì P(A|G) = 0,5 ≠ 0,6 = P(A) (hoặc P(AG) = 0,24 ≠ P(A)·P(G) = 0,6·0,48 = 0,288), nên A và G không độc lập.\nÝ d) SAI vì lớp 12B có 20 học sinh, trong đó 12 em đạt từ 8 điểm; xác suất cả hai em đều đạt là (12/20)·(11/19) = 132/380 = 33/95 ≈ 0,347, không phải 9/25 = 0,36 (kết quả 0,6² của trường hợp có hoàn lại).\nMẹo: khi so sánh P(A|G) với P(A) cần xác định đúng 'mẫu số' của mỗi xác suất; với rút không hoàn lại hãy giảm cả tử và mẫu của lần rút thứ hai."
  },
  {
    "id": "M12X_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Khoảng cách từ một điểm đến mặt phẳng viết theo đoạn chắn",
    "category": "exam",
    "difficulty": "medium",
    "type": "short",
    "question": "Trong không gian Oxyz, cho các điểm A(1; 0; 0), B(0; 2; 0), C(0; 0; 3) và D(1; 1; 1). Tính khoảng cách từ điểm D đến mặt phẳng (ABC) (làm tròn đến hàng phần trăm).",
    "answer": "0,71",
    "hint": "Viết phương trình mặt phẳng (ABC) theo đoạn chắn rồi đưa về dạng tổng quát Ax + By + Cz + D = 0 để áp dụng công thức khoảng cách.",
    "explanation": "Bước 1: Mặt phẳng (ABC) cắt các trục tại A(1; 0; 0), B(0; 2; 0), C(0; 0; 3) nên có phương trình đoạn chắn x/1 + y/2 + z/3 = 1. Nhân hai vế với 6 được 6x + 3y + 2z - 6 = 0.\nBước 2: Khoảng cách từ D(1; 1; 1): d(D, (ABC)) = |6·1 + 3·1 + 2·1 - 6|/√(6² + 3² + 2²) = |5|/√49 = 5/7.\nBước 3: 5/7 ≈ 0,714, làm tròn đến hàng phần trăm được 0,71.\nKiểm tra: các điểm A, B, C đều thỏa phương trình (A: 6 - 6 = 0; B: 6 - 6 = 0; C: 6 - 6 = 0), và √49 = 7 nên mẫu số đơn giản.\nLỗi thường gặp: quên nhân với 6 (dùng nhầm hệ số phân số làm sai mẫu số), hoặc quên lấy giá trị tuyệt đối ở tử số.\nĐáp số: 0,71"
  },
  {
    "id": "M12X_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Diện tích hình phẳng giới hạn bởi parabol và đồ thị chứa giá trị tuyệt đối",
    "category": "advanced",
    "difficulty": "hard",
    "type": "short",
    "question": "Tính diện tích hình phẳng giới hạn bởi parabol y = x² và đồ thị hàm số y = 3|x|.",
    "answer": "9",
    "hint": "Cả hai đồ thị đối xứng qua trục Oy; tìm giao điểm, tính diện tích phần x ≥ 0 rồi nhân đôi.",
    "explanation": "Bước 1: Phương trình hoành độ giao điểm x² = 3|x| cho x = 0 hoặc |x| = 3, tức x = -3, 0, 3. Cả hai hàm y = x² và y = 3|x| đều là hàm chẵn nên hình phẳng đối xứng qua trục Oy.\nBước 2: Với 0 ≤ x ≤ 3 ta có 3x ≥ x² nên diện tích nửa bên phải là ∫[0→3] (3x - x²)dx = [3x²/2 - x³/3] từ 0 đến 3 = 27/2 - 9 = 9/2.\nBước 3: Diện tích toàn bộ S = 2·(9/2) = 9.\nKiểm tra: trực tiếp S = ∫[-3→3] (3|x| - x²)dx = 2·∫[0→3] (3x - x²)dx = 9; kết quả dương và hợp lý so với hình chữ nhật bao quanh có kích thước 6 × 9 = 54.\nLỗi thường gặp: chỉ tính một nửa (cho 4,5), hoặc bỏ dấu giá trị tuyệt đối khiến hai nghiệm x = -3 và x = 0 bị bỏ sót (x² = 3x chỉ cho x = 0, 3).\nĐáp số: 9"
  }
];
