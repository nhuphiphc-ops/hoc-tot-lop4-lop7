// TOÁN LỚP 7 - CHẶNG 1: TUẦN 1 -> TUẦN 9 (MỖI TUẦN 10 CÂU, TỐI THIỂU 5 CÂU KHÓ/NÂNG CAO)
// CHUẨN CHƯƠNG TRÌNH GDPT 2018 (KẾT NỐI TRI THỨC / CÁNH DIỀU / CHÂN TRỜI SÁNG TẠO)

export const STAGE_1_MATH7_QUESTIONS = [
  {
    "id": "M7_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "easy",
    "question": "Số hữu tỉ là số có thể viết được dưới dạng nào?",
    "options": [
      "a/b với a, b bất kỳ",
      "a/b với a, b thuộc N",
      "Chỉ các số thập phân hữu hạn",
      "a/b với a, b thuộc Z và b khác 0"
    ],
    "correctIndex": 3,
    "hint": "Tập hợp Q gồm các số viết được dưới dạng a/b (a, b thuộc Z, b khác 0).",
    "explanation": "Bước 1: Nhắc lại định nghĩa: Số hữu tỉ là số có thể viết dưới dạng phân số a/b với tử số và mẫu số đều là số nguyên (a, b ∈ ℤ) và mẫu số khác 0 (b ≠ 0).\nBước 2: Kí hiệu tập hợp các số hữu tỉ là ℚ. Điều kiện b ≠ 0 là bắt buộc vì phép chia cho 0 không xác định; điều kiện a, b ∈ ℤ phân biệt với phân số bất kì.\nBước 3: Đối chiếu các phương án: chỉ \"a/b với a, b thuộc Z và b khác 0\" nêu đủ hai điều kiện. Các phương án còn lại thiếu b ≠ 0, giới hạn quá hẹp ở ℕ, hoặc chỉ xét số thập phân hữu hạn (bỏ sót số thập phân vô hạn tuần hoàn như 1/3)."
  },
  {
    "id": "M7_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "easy",
    "question": "Khẳng định nào sau đây là ĐÚNG?",
    "options": [
      "N bao gồm Q",
      "-3 thuộc Q",
      "Z không là tập con của Q",
      "-3 không thuộc Q"
    ],
    "correctIndex": 1,
    "hint": "-3 có thể viết thành -3/1 nên là số hữu tỉ.",
    "explanation": "Bước 1: Kiểm tra mối quan hệ giữa các tập hợp số: mọi số tự nhiên đều là số nguyên, và mọi số nguyên a đều viết được dưới dạng a/1 nên là số hữu tỉ ⇒ ℕ ⊂ ℤ ⊂ ℚ.\nBước 2: Xét số -3: ta viết -3 = -3/1 với -3, 1 ∈ ℤ và 1 ≠ 0 ⇒ -3 ∈ ℚ.\nBước 3: Đối chiếu đáp án: khẳng định \"-3 thuộc Q\" là ĐÚNG. Các khẳng định còn lại đều sai vì ℕ ⊂ ℚ (không bao gồm ℚ), ℤ là tập con của ℚ, và -3 ∈ ℚ."
  },
  {
    "id": "M7_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Số đối của số hữu tỉ -2/5 là:",
    "options": [
      "-2/5",
      "-5/2",
      "2/5",
      "5/2"
    ],
    "correctIndex": 2,
    "hint": "Số đối của x là -x. Số đối của -a/b là a/b.",
    "explanation": "Bước 1: Hai số đối nhau có tổng bằng 0; kí hiệu số đối của số hữu tỉ x là -x.\nBước 2: Số đã cho là x = -2/5. Áp dụng công thức: -x = -(-2/5) = 2/5.\nBước 3: Kiểm tra lại: (-2/5) + 2/5 = 0. Lưu ý tránh nhầm số đối (đổi dấu: 2/5) với số nghịch đảo (đảo tử mẫu: -5/2). Vậy đáp án đúng là 2/5."
  },
  {
    "id": "M7_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Trên trục số, điểm biểu diễn số hữu tỉ -3/4 nằm ở đâu so với gốc 0?",
    "options": [
      "Nằm bên trái điểm -1",
      "Nằm trùng với điểm 0",
      "Nằm bên trái điểm 0 và cách điểm 0 một khoảng bằng 3/4 đơn vị",
      "Nằm bên phải điểm 0"
    ],
    "correctIndex": 2,
    "hint": "Số âm nằm bên trái gốc 0 trên trục số.",
    "explanation": "Bước 1: Quy ước trên trục số nằm ngang: các số hữu tỉ âm nằm bên trái gốc 0, các số hữu tỉ dương nằm bên phải gốc 0.\nBước 2: Ta có -1 < -3/4 < 0, đồng thời khoảng cách từ điểm -3/4 đến gốc 0 bằng |-3/4| = 3/4 đơn vị.\nBước 3: Kết luận: điểm biểu diễn -3/4 nằm bên trái điểm 0 (và bên phải điểm -1), cách điểm 0 một khoảng bằng 3/4 đơn vị."
  },
  {
    "id": "M7_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "So sánh hai số hữu tỉ: x = -0.6 và y = -3/5",
    "options": [
      "x > y",
      "x < y",
      "Không so sánh được",
      "x = y"
    ],
    "correctIndex": 3,
    "hint": "-0.6 = -6/10 = -3/5.",
    "explanation": "Bước 1: Đưa hai số về cùng dạng phân số để so sánh dễ dàng.\nBước 2: Đổi số thập phân: x = -0,6 = -6/10. Rút gọn cho 2: x = -3/5.\nBước 3: So sánh với y = -3/5: ta thấy x = y (= -3/5). Vậy khẳng định đúng là x = y."
  },
  {
    "id": "M7_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Cho số hữu tỉ x = (a - 3) / 2. Tìm điều kiện của a để x là số hữu tỉ DƯƠNG:",
    "options": [
      "a = 3",
      "a < 3",
      "a > 3",
      "a >= 3"
    ],
    "correctIndex": 2,
    "hint": "x > 0 khi tử số và mẫu số cùng dấu. Mẫu số 2 > 0 nên a - 3 > 0.",
    "explanation": "Bước 1: Một số hữu tỉ dạng phân số x = A/B là số dương (x > 0) khi và chỉ khi tử số A và mẫu số B cùng dấu (cùng dương hoặc cùng âm).\nBước 2: Với x = (a - 3)/2, mẫu số là 2 > 0 nên để x > 0 thì tử số cũng phải dương: a - 3 > 0 ⇔ a > 3.\nBước 3: Kiểm tra nhanh: nếu a = 3 thì x = 0 (không phải số dương); nếu a = 4 > 3 thì x = 1/2 > 0 (thỏa mãn). Vậy điều kiện là a > 3."
  },
  {
    "id": "M7_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Sắp xếp các số hữu tỉ sau theo thứ tự tăng dần: -2/3, 0, -3/4, 4/5, -1",
    "options": [
      "-1 < -3/4 < -2/3 < 0 < 4/5",
      "-1 < -2/3 < -3/4 < 0 < 4/5",
      "-3/4 < -2/3 < -1 < 0 < 4/5",
      "0 < -2/3 < -3/4 < -1 < 4/5"
    ],
    "correctIndex": 0,
    "hint": "Quy đồng mẫu 12: -1 = -12/12 < -3/4 = -9/12 < -2/3 = -8/12 < 0 < 4/5.",
    "explanation": "Bước 1: Phân nhóm theo dấu: các số âm (-2/3, -3/4, -1) đều nhỏ hơn 0, còn 4/5 > 0 nên 4/5 lớn nhất.\nBước 2: Quy đồng ba số âm về mẫu chung 12: -1 = -12/12; -3/4 = -9/12; -2/3 = -8/12.\nBước 3: So sánh tử số: -12 < -9 < -8 < 0 ⇒ -1 < -3/4 < -2/3 < 0 < 4/5. Mẹo: với hai số âm, số nào có giá trị tuyệt đối lớn hơn thì nhỏ hơn."
  },
  {
    "id": "M7_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tìm tất cả các số nguyên x thỏa mãn: -3/2 < x/4 < 1/2",
    "options": [
      "x thuộc {-5, -4, -3, -2, -1, 0, 1}",
      "x thuộc {-6, -5, -4, -3, -2, -1, 0}",
      "x thuộc {-4, -3, -2, -1, 0, 1}",
      "x thuộc {-5, -4, -3, -2, -1, 0}"
    ],
    "correctIndex": 0,
    "hint": "Quy đồng mẫu số chung là 4: -6/4 < x/4 < 2/4 => -6 < x < 2.",
    "explanation": "Bước 1: Quy đồng hai phân số ở hai đầu về cùng mẫu dương 4: -3/2 = -6/4 và 1/2 = 2/4.\nBước 2: Bất đẳng thức trở thành -6/4 < x/4 < 2/4. Do mẫu 4 > 0 nên suy ra -6 < x < 2.\nBước 3: Vì x ∈ ℤ và lấy bất đẳng thức ngặt (không lấy -6 và 2) nên x ∈ {-5, -4, -3, -2, -1, 0, 1}."
  },
  {
    "id": "M7_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tìm số nguyên a để phân số M = 5 / (a - 2) nhận giá trị là một SỐ NGUYÊN:",
    "options": [
      "a thuộc {1, 2, 3, 5}",
      "a thuộc {7, -3, 0, 2}",
      "a thuộc {3, 1, 7, -3}",
      "a thuộc {5, -5, 2, -2}"
    ],
    "correctIndex": 2,
    "hint": "M là số nguyên khi và chỉ khi a - 2 là ước của 5 (Ư(5) = {1, -1, 5, -5}).",
    "explanation": "Bước 1: Phân số M = 5/(a - 2) (với a ∈ ℤ, a ≠ 2) nhận giá trị nguyên khi và chỉ khi 5 chia hết cho (a - 2), tức (a - 2) ∈ Ư(5) = {1; -1; 5; -5}.\nBước 2: Lần lượt giải từng trường hợp:\n  • a - 2 = 1 ⇒ a = 3\n  • a - 2 = -1 ⇒ a = 1\n  • a - 2 = 5 ⇒ a = 7\n  • a - 2 = -5 ⇒ a = -3\nBước 3: Tất cả đều thỏa mãn a ∈ ℤ và a ≠ 2. Vậy a ∈ {3, 1, 7, -3}."
  },
  {
    "id": "M7_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Chứng minh rằng giữa hai số hữu tỉ bất kỳ a/b < c/d luôn tồn tại một số hữu tỉ x. Số hữu tỉ đơn giản nhất nằm giữa a/b và c/d là:",
    "options": [
      "x = (a/b + c/d) / 2 (Trung bình cộng của hai số)",
      "x = (a + c) / (b + d) (chỉ đúng khi a,b,c,d dương)",
      "x = (a * c) / (b * d)",
      "Không tồn tại"
    ],
    "correctIndex": 0,
    "hint": "Trung bình cộng của hai số hữu tỉ x = (A + B)/2 luôn nằm giữa A và B.",
    "explanation": "Bước 1: Xét trung bình cộng x = (a/b + c/d)/2 của hai số hữu tỉ x₁ = a/b và x₂ = c/d với x₁ < x₂.\nBước 2: Ta kiểm tra: x - x₁ = (x₂ - x₁)/2 > 0 ⇒ x > x₁; và x₂ - x = (x₂ - x₁)/2 > 0 ⇒ x < x₂. Do đó x₁ < x < x₂ luôn đúng với mọi số hữu tỉ (kể cả số âm).\nBước 3: Vì x₁, x₂ ∈ ℚ nên (x₁ + x₂)/2 ∈ ℚ. Đây là cách tổng quát và đơn giản nhất chứng tỏ tính trù mật của tập ℚ."
  },
  {
    "id": "M7_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "4 Phép tính số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "easy",
    "question": "Kết quả của phép tính: -2/3 + 4/3 là:",
    "options": [
      "2/3",
      "-6/3 = -2",
      "-2/3",
      "6/3 = 2"
    ],
    "correctIndex": 0,
    "hint": "Cộng hai tử số cùng mẫu: (-2 + 4)/3 = 2/3.",
    "explanation": "Bước 1: Hai phân số -2/3 và 4/3 đã có cùng mẫu số dương 3.\nBước 2: Áp dụng quy tắc cộng hai phân số cùng mẫu: cộng các tử và giữ nguyên mẫu: (-2 + 4)/3 = 2/3.\nBước 3: Phân số 2/3 đã tối giản. Lưu ý không cộng cả mẫu số (sai nếu ra 2/6)."
  },
  {
    "id": "M7_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "4 Phép tính số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "easy",
    "question": "Kết quả của phép tính: (-3/4) * (2/5) là:",
    "options": [
      "3/10",
      "-5/9",
      "-6/20",
      "-3/10"
    ],
    "correctIndex": 3,
    "hint": "Tử nhân tử, mẫu nhân mẫu: (-3 * 2)/(4 * 5) = -6/20 = -3/10.",
    "explanation": "Bước 1: Áp dụng quy tắc nhân hai phân số: lấy tử nhân tử, mẫu nhân mẫu.\nBước 2: (-3/4) · (2/5) = (-3 · 2)/(4 · 5) = -6/20.\nBước 3: Rút gọn phân số bằng cách chia cả tử và mẫu cho 2: -6/20 = -3/10. Tích của một số âm và một số dương luôn mang dấu âm."
  },
  {
    "id": "M7_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "4 Phép tính số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Tìm x biết: x - 1/2 = -3/4",
    "options": [
      "x = 5/4",
      "x = -5/4",
      "x = 1/4",
      "x = -1/4"
    ],
    "correctIndex": 3,
    "hint": "x = -3/4 + 1/2 = -3/4 + 2/4 = -1/4.",
    "explanation": "Bước 1: Áp dụng quy tắc chuyển vế đổi dấu từ x - 1/2 = -3/4:\n  x = -3/4 + 1/2.\nBước 2: Quy đồng mẫu chung là 4: 1/2 = 2/4, nên x = -3/4 + 2/4 = (-3 + 2)/4 = -1/4.\nBước 3: Kiểm tra lại: -1/4 - 1/2 = -1/4 - 2/4 = -3/4 (đúng). Vậy x = -1/4."
  },
  {
    "id": "M7_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "4 Phép tính số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: A = (-5/12) : (15/4)",
    "options": [
      "-9",
      "-1/9",
      "1/9",
      "-25/16"
    ],
    "correctIndex": 1,
    "hint": "(-5/12) * (4/15) = (-5 * 4)/(12 * 15) = -20/180 = -1/9.",
    "explanation": "Bước 1: Đổi phép chia phân số thành phép nhân với phân số nghịch đảo: A = (-5/12) · (4/15).\nBước 2: Rút gọn chéo trước khi nhân: -5 với 15 rút gọn còn -1 và 3; 4 với 12 rút gọn còn 1 và 3.\nBước 3: Nhân các số còn lại: A = (-1 · 1)/(3 · 3) = -1/9. (Nếu nhân thẳng: -20/180 = -1/9.)"
  },
  {
    "id": "M7_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "4 Phép tính số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Tính nhanh: 3/7 * (-2/5) + 3/7 * (-3/5)",
    "options": [
      "-1",
      "3/7",
      "-3/7",
      "0"
    ],
    "correctIndex": 2,
    "hint": "Đặt 3/7 làm thừa số chung: 3/7 * [(-2/5) + (-3/5)] = 3/7 * (-1) = -3/7.",
    "explanation": "Bước 1: Nhận thấy hai hạng tử đều có thừa số chung là 3/7.\nBước 2: Áp dụng tính chất phân phối của phép nhân đối với phép cộng: (3/7)·(-2/5) + (3/7)·(-3/5) = (3/7)·[(-2/5) + (-3/5)].\nBước 3: Tính trong ngoặc: (-2/5) + (-3/5) = -5/5 = -1. Suy ra giá trị biểu thức là (3/7)·(-1) = -3/7."
  },
  {
    "id": "M7_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "4 Phép tính số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tìm giá trị của x thỏa mãn: (2x - 1/3)^2 = 4/9",
    "options": [
      "x = 1/2",
      "x = 1/2 hoặc x = -1/6",
      "x = 5/6 hoặc x = -1/6",
      "x = -1/6"
    ],
    "correctIndex": 1,
    "hint": "2x - 1/3 = 2/3 hoặc 2x - 1/3 = -2/3.",
    "explanation": "Bước 1: Nhận thấy 4/9 = (2/3)² = (-2/3)² nên phương trình (2x - 1/3)² = 4/9 có hai trường hợp.\nBước 2: Giải từng trường hợp:\n  • TH1: 2x - 1/3 = 2/3 ⇒ 2x = 1 ⇒ x = 1/2.\n  • TH2: 2x - 1/3 = -2/3 ⇒ 2x = -1/3 ⇒ x = -1/6.\nBước 3: Kiểm tra: với x = 1/2, (1 - 1/3)² = (2/3)² = 4/9; với x = -1/6, (-1/3 - 1/3)² = (-2/3)² = 4/9. Vậy x = 1/2 hoặc x = -1/6."
  },
  {
    "id": "M7_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "4 Phép tính số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tính hợp lý giá trị biểu thức: B = (1/3 - 1/5 + 1/7) / (2/3 - 2/5 + 2/7)",
    "options": [
      "1/4",
      "1/2",
      "2",
      "3/2"
    ],
    "correctIndex": 1,
    "hint": "Đặt mẫu số: 2 * (1/3 - 1/5 + 1/7). Triệt tiêu phần ngoặc.",
    "explanation": "Bước 1: Quan sát mẫu số: 2/3 - 2/5 + 2/7 có mỗi phân số đều gấp 2 lần phân số tương ứng ở tử số.\nBước 2: Đặt thừa số chung 2 ở mẫu số: mẫu = 2·(1/3 - 1/5 + 1/7). Lưu ý biểu thức trong ngoặc khác 0 (vì 1/3 > 1/5 nên 1/3 - 1/5 + 1/7 > 0).\nBước 3: Rút gọn cả tử và mẫu cho (1/3 - 1/5 + 1/7), ta được B = 1/2."
  },
  {
    "id": "M7_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "4 Phép tính số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tính tổng dãy phân số: S = 1/(1*3) + 1/(3*5) + 1/(5*7) + ... + 1/(19*21)",
    "options": [
      "20/21",
      "5/21",
      "10/21",
      "1/21"
    ],
    "correctIndex": 2,
    "hint": "2S = 2/(1*3) + 2/(3*5) + ... = (1 - 1/3) + (1/3 - 1/5) + ... + (1/19 - 1/21) = 1 - 1/21 = 20/21 => S = 10/21.",
    "explanation": "Bước 1: Nhận xét mỗi phân số có mẫu là tích hai số lẻ liên tiếp cách nhau 2 đơn vị: 2/[n·(n+2)] = 1/n - 1/(n+2).\nBước 2: Nhân cả hai vế với 2:\n  2S = 2/(1·3) + 2/(3·5) + … + 2/(19·21) = (1 - 1/3) + (1/3 - 1/5) + … + (1/19 - 1/21).\nBước 3: Các số hạng đối nhau triệt tiêu hết, còn 2S = 1 - 1/21 = 20/21 ⇒ S = (20/21) : 2 = 10/21."
  },
  {
    "id": "M7_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "4 Phép tính số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tìm số hữu tỉ x biết: (x + 1)/10 + (x + 1)/11 + (x + 1)/12 = (x + 1)/13 + (x + 1)/14",
    "options": [
      "Vô số nghiệm",
      "x = 1",
      "x = 0",
      "x = -1"
    ],
    "correctIndex": 3,
    "hint": "(x + 1) * [1/10 + 1/11 + 1/12 - 1/13 - 1/14] = 0. Vì biểu thức trong ngoặc > 0 nên x + 1 = 0.",
    "explanation": "Bước 1: Chuyển tất cả các hạng tử sang vế trái:\n  (x + 1)/10 + (x + 1)/11 + (x + 1)/12 - (x + 1)/13 - (x + 1)/14 = 0.\nBước 2: Đặt thừa số chung (x + 1):\n  (x + 1)·(1/10 + 1/11 + 1/12 - 1/13 - 1/14) = 0.\nBước 3: Đánh giá ngoặc thứ hai: 1/10 > 1/13, 1/11 > 1/14 và 1/12 > 0 nên tổng trong ngoặc > 0 (khác 0). Suy ra x + 1 = 0 ⇒ x = -1."
  },
  {
    "id": "M7_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "4 Phép tính số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Một người đi xe đạp từ A đến B với vận tốc 12 km/h. Khi từ B trở về A người đó đi với vận tốc 15 km/h. Biết tổng thời gian cả đi lẫn về là 4.5 giờ. Tính độ dài quãng đường AB.",
    "options": [
      "25 km",
      "27 km",
      "36 km",
      "30 km"
    ],
    "correctIndex": 3,
    "hint": "Gọi quãng đường là S. S/12 + S/15 = 4.5 => S * (5/60 + 4/60) = 4.5 => S * 9/60 = 4.5 => S = 30 km.",
    "explanation": "Bước 1: Gọi độ dài quãng đường AB là S (km, S > 0). Khi đó thời gian đi là S/12 (giờ), thời gian về là S/15 (giờ).\nBước 2: Theo đề bài tổng thời gian đi và về là 4,5 giờ:\n  S/12 + S/15 = 4,5 ⇔ S·(5/60 + 4/60) = 4,5 ⇔ S·(9/60) = 4,5.\nBước 3: Rút gọn 9/60 = 3/20 ⇒ S = 4,5 : (3/20) = (9/2)·(20/3) = 30 (km). Kiểm tra: 30/12 + 30/15 = 2,5 + 2 = 4,5 giờ (đúng)."
  },
  {
    "id": "M7_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "easy",
    "question": "Tính: (-1/2)^3 =",
    "options": [
      "-1/8",
      "1/6",
      "-1/6",
      "1/8"
    ],
    "correctIndex": 0,
    "hint": "Lũy thừa bậc lẻ của số âm là một số âm: (-1/2)*(-1/2)*(-1/2) = -1/8.",
    "explanation": "Bước 1: Áp dụng quy tắc lũy thừa của một thương: (a/b)ⁿ = aⁿ/bⁿ.\nBước 2: (-1/2)³ = (-1)³ / 2³. Vì số mũ 3 lẻ nên (-1)³ = -1, còn 2³ = 8.\nBước 3: Kết quả: (-1/2)³ = -1/8. Nhớ rằng lũy thừa bậc lẻ của một số âm luôn là số âm."
  },
  {
    "id": "M7_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "easy",
    "question": "Quy tắc nhân hai lũy thừa cùng cơ số: x^m * x^n =",
    "options": [
      "x^(m * n)",
      "(2x)^(m + n)",
      "x^(m + n)",
      "x^(m - n)"
    ],
    "correctIndex": 2,
    "hint": "Giữ nguyên cơ số và cộng các số mũ.",
    "explanation": "Bước 1: Nhắc lại định nghĩa lũy thừa: xᵐ là tích của m thừa số x, xⁿ là tích của n thừa số x.\nBước 2: Khi nhân xᵐ · xⁿ, ta có tất cả (m + n) thừa số x nhân với nhau.\nBước 3: Vậy quy tắc nhân hai lũy thừa cùng cơ số là: giữ nguyên cơ số và cộng các số mũ, tức xᵐ · xⁿ = x^(m+n)."
  },
  {
    "id": "M7_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Rút gọn biểu thức: (x^3)^4 =",
    "options": [
      "x^1",
      "x^12",
      "x^81",
      "x^7"
    ],
    "correctIndex": 1,
    "hint": "Lũy thừa của lũy thừa: (x^m)^n = x^(m * n). 3 * 4 = 12.",
    "explanation": "Bước 1: Áp dụng quy tắc lũy thừa của lũy thừa: (xᵐ)ⁿ = x^(m·n).\nBước 2: Thay m = 3 và n = 4: (x³)⁴ = x^(3·4) = x¹².\nBước 3: Lưu ý tránh nhầm với cộng số mũ (x⁷ chỉ là kết quả của x³ · x⁴) hoặc tính 3⁴ = 81."
  },
  {
    "id": "M7_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Tìm x biết: x^2 = 25/49",
    "options": [
      "x = 25/49",
      "x = 5/7 hoặc x = -5/7",
      "x = 5/7",
      "x = -5/7"
    ],
    "correctIndex": 1,
    "hint": "Số dương có 2 căn bậc hai đối nhau.",
    "explanation": "Bước 1: Viết 25/49 dưới dạng bình phương: 25/49 = (5/7)² và cũng bằng (-5/7)².\nBước 2: Phương trình x² = 25/49 cho hai giá trị đối nhau: x = 5/7 hoặc x = -5/7.\nBước 3: Kiểm tra lại: (5/7)² = 25/49 và (-5/7)² = 25/49. Mẹo: mọi số dương luôn có hai số đối nhau có cùng bình phương."
  },
  {
    "id": "M7_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: A = (2^3 * 3^3) / 6^2",
    "options": [
      "6",
      "36",
      "1",
      "12"
    ],
    "correctIndex": 0,
    "hint": "2^3 * 3^3 = (2 * 3)^3 = 6^3. 6^3 / 6^2 = 6.",
    "explanation": "Bước 1: Biến đổi tử số bằng quy tắc nhân hai lũy thừa cùng số mũ: aⁿ · bⁿ = (a · b)ⁿ.\nBước 2: Ta có 2³ · 3³ = (2 · 3)³ = 6³.\nBước 3: Chia hai lũy thừa cùng cơ số 6: A = 6³ / 6² = 6^(3-2) = 6¹ = 6. (Kiểm tra: 8 · 27 / 36 = 216 / 36 = 6.)"
  },
  {
    "id": "M7_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tìm số tự nhiên n biết: 27^n : 3^n = 9",
    "options": [
      "n = 1",
      "n = 0",
      "n = 2",
      "n = 3"
    ],
    "correctIndex": 0,
    "hint": "(27/3)^n = 9^n. 9^n = 9^1 => n = 1.",
    "explanation": "Bước 1: Dùng quy tắc chia hai lũy thừa cùng số mũ: aⁿ : bⁿ = (a : b)ⁿ.\nBước 2: Biến đổi vế trái: 27ⁿ : 3ⁿ = (27 : 3)ⁿ = 9ⁿ.\nBước 3: Ta được 9ⁿ = 9 = 9¹ ⇒ n = 1 (thỏa mãn n ∈ ℕ). Kiểm tra: 27¹ : 3¹ = 27 : 3 = 9 (đúng)."
  },
  {
    "id": "M7_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "So sánh hai số: A = 2^300 và B = 3^200",
    "options": [
      "A = B",
      "A < B",
      "A > B",
      "Không so sánh được"
    ],
    "correctIndex": 1,
    "hint": "2^300 = (2^3)^100 = 8^100. 3^200 = (3^2)^100 = 9^100. Vì 8 < 9 nên 8^100 < 9^100.",
    "explanation": "Bước 1: Đưa cả hai lũy thừa về cùng số mũ là ƯCLN(300, 200) = 100.\nBước 2: Tính cơ số mới:\n  • A = 2³⁰⁰ = (2³)¹⁰⁰ = 8¹⁰⁰\n  • B = 3²⁰⁰ = (3²)¹⁰⁰ = 9¹⁰⁰\nBước 3: Vì cùng số mũ dương 100 và cơ số 0 < 8 < 9 nên 8¹⁰⁰ < 9¹⁰⁰, suy ra A < B."
  },
  {
    "id": "M7_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tìm x biết: (x - 2/3)^3 = -1/27",
    "options": [
      "x = 1/3",
      "x = 0",
      "x = 1",
      "x = -1/3"
    ],
    "correctIndex": 0,
    "hint": "-1/27 = (-1/3)^3 => x - 2/3 = -1/3 => x = 1/3.",
    "explanation": "Bước 1: Đưa vế phải về lũy thừa bậc 3: -1/27 = (-1/3)³.\nBước 2: Vì số mũ 3 là số lẻ nên từ (x - 2/3)³ = (-1/3)³ suy ra duy nhất x - 2/3 = -1/3.\nBước 3: Chuyển vế: x = -1/3 + 2/3 = 1/3. Kiểm tra: (1/3 - 2/3)³ = (-1/3)³ = -1/27 (đúng)."
  },
  {
    "id": "M7_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Rút gọn biểu thức: P = (4^5 * 9^4 - 2 * 6^9) / (2^10 * 3^8 + 6^8 * 20)",
    "options": [
      "-1/3",
      "-2/3",
      "2/3",
      "1/3"
    ],
    "correctIndex": 0,
    "hint": "Đưa hết về cơ số 2 và 3 rồi đặt thừa số chung.",
    "explanation": "Bước 1: Phân tích các cơ số về thừa số nguyên tố 2, 3, 5:\n  • 4⁵·9⁴ = (2²)⁵·(3²)⁴ = 2¹⁰·3⁸\n  • 2·6⁹ = 2·2⁹·3⁹ = 2¹⁰·3⁹\n  • 6⁸·20 = (2⁸·3⁸)·(2²·5) = 2¹⁰·3⁸·5\nBước 2: Đặt nhân tử chung 2¹⁰·3⁸ ở cả tử và mẫu:\n  • Tử = 2¹⁰·3⁸·(1 - 3) = -2·2¹⁰·3⁸\n  • Mẫu = 2¹⁰·3⁸·(1 + 5) = 6·2¹⁰·3⁸\nBước 3: Rút gọn thừa số chung 2¹⁰·3⁸: P = -2/6 = -1/3."
  },
  {
    "id": "M7_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa số hữu tỉ",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tìm giá trị nhỏ nhất của biểu thức: M = (x - 3/4)^2 + |y + 1/2| + 2026",
    "options": [
      "2027",
      "0",
      "2026 khi x = 3/4 và y = -1/2",
      "2025"
    ],
    "correctIndex": 2,
    "hint": "(x - 3/4)^2 >= 0 và |y + 1/2| >= 0 với mọi x, y.",
    "explanation": "Bước 1: Đánh giá các biểu thức không âm với mọi số thực x, y:\n  (x - 3/4)² ≥ 0  và  |y + 1/2| ≥ 0.\nBước 2: Cộng hai bất đẳng thức trên với 2026: M = (x - 3/4)² + |y + 1/2| + 2026 ≥ 0 + 0 + 2026 = 2026.\nBước 3: Dấu \"=\" xảy ra khi đồng thời x - 3/4 = 0 và y + 1/2 = 0 ⇔ x = 3/4 và y = -1/2. Vậy GTNN của M là 2026 khi x = 3/4 và y = -1/2."
  },
  {
    "id": "M7_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc dấu ngoặc",
    "category": "rational_numbers",
    "difficulty": "easy",
    "question": "Khi bỏ dấu ngoặc có dấu trừ (-) đứng đằng trước, ta phải:",
    "options": [
      "Đổi dấu tất cả các số hạng trong ngoặc (dấu + thành -, dấu - thành +)",
      "Giữ nguyên dấu của các số hạng trong ngoặc",
      "Chỉ đổi dấu số hạng đầu tiên",
      "Bỏ hết dấu trừ đi"
    ],
    "correctIndex": 0,
    "hint": "-(a - b + c) = -a + b - c.",
    "explanation": "Bước 1: Quy tắc dấu ngoặc gồm hai trường hợp: có dấu \"+\" trước ngoặc thì giữ nguyên dấu; có dấu \"-\" trước ngoặc thì đổi dấu toàn bộ.\nBước 2: Khi bỏ ngoặc có dấu \"-\" đằng trước: mọi số hạng dấu \"+\" đổi thành \"-\", mọi số hạng dấu \"-\" đổi thành \"+\". Ví dụ: -(a - b + c) = -a + b - c.\nBước 3: Vậy đáp án đúng là \"Đổi dấu tất cả các số hạng trong ngoặc (dấu + thành -, dấu - thành +)\"."
  },
  {
    "id": "M7_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc dấu ngoặc",
    "category": "rational_numbers",
    "difficulty": "easy",
    "question": "Bỏ dấu ngoặc biểu thức: -(a - b + c) ta được:",
    "options": [
      "a - b + c",
      "-a - b + c",
      "-a - b - c",
      "-a + b - c"
    ],
    "correctIndex": 3,
    "hint": "Đổi dấu: a -> -a, -b -> +b, +c -> -c.",
    "explanation": "Bước 1: Trước dấu ngoặc của biểu thức -(a - b + c) là dấu trừ \"-\" nên ta đổi dấu mọi số hạng bên trong.\nBước 2: Đổi dấu từng số hạng: +a → -a; -b → +b; +c → -c.\nBước 3: Ghép lại ta được -a + b - c. Mẹo kiểm tra: thử a = 5, b = 3, c = 1: -(5 - 3 + 1) = -3 và -5 + 3 - 1 = -3 (khớp)."
  },
  {
    "id": "M7_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc dấu ngoặc",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Tính hợp lý: A = 7/5 - (2/5 - 4/3)",
    "options": [
      "11/15",
      "1",
      "2",
      "7/3"
    ],
    "correctIndex": 3,
    "hint": "7/5 - 2/5 + 4/3 = 5/5 + 4/3 = 1 + 4/3 = 7/3.",
    "explanation": "Bước 1: Bỏ dấu ngoặc có dấu \"-\" đứng trước trong A = 7/5 - (2/5 - 4/3), đổi dấu cả hai số hạng:\n  A = 7/5 - 2/5 + 4/3.\nBước 2: Nhóm hai phân số cùng mẫu 5: 7/5 - 2/5 = 5/5 = 1.\nBước 3: Cộng với phần còn lại: A = 1 + 4/3 = 3/3 + 4/3 = 7/3."
  },
  {
    "id": "M7_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc dấu ngoặc",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Thứ tự thực hiện phép tính đối với biểu thức có dấu ngoặc là:",
    "options": [
      "{ } -> [ ] -> ( )",
      "( ) -> [ ] -> { }",
      "[ ] -> ( ) -> { }",
      "Tùy ý không theo thứ tự"
    ],
    "correctIndex": 1,
    "hint": "Ngoặc tròn trước, đến ngoặc vuông, cuối cùng là ngoặc nhọn.",
    "explanation": "Bước 1: Khi tính giá trị biểu thức có nhiều tầng ngoặc, ta luôn tính từ trong ra ngoài.\nBước 2: Thứ tự chuẩn trong toán học là: ngoặc tròn ( ) trước, rồi đến ngoặc vuông [ ], cuối cùng là ngoặc nhọn { }.\nBước 3: Do đó đáp án đúng là \"( ) → [ ] → { }\"."
  },
  {
    "id": "M7_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc dấu ngoặc",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: B = 1/2 + 3/4 * (4/3 - 2)",
    "options": [
      "0",
      "-1/2",
      "1/2",
      "1"
    ],
    "correctIndex": 0,
    "hint": "4/3 - 2 = -2/3. 3/4 * (-2/3) = -1/2. 1/2 + (-1/2) = 0.",
    "explanation": "Bước 1: Thực hiện trong ngoặc tròn trước: 4/3 - 2 = 4/3 - 6/3 = -2/3.\nBước 2: Thực hiện phép nhân trước phép cộng: (3/4)·(-2/3) = -6/12 = -1/2.\nBước 3: Thực hiện phép cộng cuối cùng: B = 1/2 + (-1/2) = 0."
  },
  {
    "id": "M7_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc dấu ngoặc",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tính hợp lý biểu thức: C = (15/4 + 19/7) - (3/4 - 2/7)",
    "options": [
      "5",
      "7",
      "6",
      "4"
    ],
    "correctIndex": 2,
    "hint": "Bỏ ngoặc: 15/4 + 19/7 - 3/4 + 2/7 = (15/4 - 3/4) + (19/7 + 2/7) = 12/4 + 21/7 = 3 + 3 = 6.",
    "explanation": "Bước 1: Bỏ dấu ngoặc: ngoặc đầu có dấu \"+\" nên giữ nguyên, ngoặc sau có dấu \"-\" nên đổi dấu:\n  C = 15/4 + 19/7 - 3/4 + 2/7.\nBước 2: Nhóm các phân số cùng mẫu: C = (15/4 - 3/4) + (19/7 + 2/7).\nBước 3: Tính từng nhóm rồi cộng: 12/4 + 21/7 = 3 + 3 = 6."
  },
  {
    "id": "M7_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc dấu ngoặc",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tìm x biết: 3/4 - (x + 1/2) = 4/5 - (2/5 - 1/10)",
    "options": [
      "x = 1/4",
      "x = 1/2",
      "x = -3/4",
      "x = -1/4"
    ],
    "correctIndex": 3,
    "hint": "Vế phải = 4/5 - 3/10 = 5/10 = 1/2. 3/4 - (x + 1/2) = 1/2 => x + 1/2 = 1/4 => x = -1/4.",
    "explanation": "Bước 1: Rút gọn vế phải trước: 4/5 - (2/5 - 1/10) = 4/5 - 2/5 + 1/10 = 2/5 + 1/10 = 4/10 + 1/10 = 5/10 = 1/2.\nBước 2: Phương trình trở thành 3/4 - (x + 1/2) = 1/2 ⇒ x + 1/2 = 3/4 - 1/2 = 1/4.\nBước 3: Tìm x: x = 1/4 - 1/2 = -1/4. Kiểm tra lại vế trái: 3/4 - (-1/4 + 1/2) = 3/4 - 1/4 = 1/2 (đúng)."
  },
  {
    "id": "M7_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc dấu ngoặc",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tính giá trị của biểu thức: E = 1 - 2 + 3 - 4 + 5 - 6 + ... + 99 - 100",
    "options": [
      "-50",
      "50",
      "-100",
      "0"
    ],
    "correctIndex": 0,
    "hint": "Ghép từng cặp: (1-2) + (3-4) + ... + (99-100) = (-1) * 50 = -50.",
    "explanation": "Bước 1: Đếm số số hạng: từ 1 đến 100 có 100 số tự nhiên liên tiếp.\nBước 2: Ghép thành các cặp hai số liên tiếp: E = (1 - 2) + (3 - 4) + … + (99 - 100). Có 100 : 2 = 50 cặp.\nBước 3: Mỗi cặp đều có giá trị bằng -1 ⇒ E = (-1)·50 = -50."
  },
  {
    "id": "M7_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc dấu ngoặc",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tính nhanh biểu thức: K = 1/3 - 3/4 - (-3/5) + 1/72 - 2/9 - 1/36 + 1/15",
    "options": [
      "0",
      "-1/3",
      "1/72",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Nhóm: (1/3 + 3/5 + 1/15) - (3/4 + 2/9 + 1/36 - 1/72) = (5/15 + 9/15 + 1/15) - (54/72 + 16/72 + 2/72 - 1/72) = 1 - 71/72? Tính cẩn thận.",
    "explanation": "Bước 1: Bỏ dấu ngoặc -(-3/5) = +3/5, sau đó nhóm các phân số có mẫu liên quan:\n  K = (1/3 + 3/5 + 1/15) - (3/4 + 2/9 + 1/36) + 1/72.\nBước 2: Tính từng nhóm:\n  • Nhóm 1 (mẫu chung 15): 5/15 + 9/15 + 1/15 = 15/15 = 1.\n  • Nhóm 2 (mẫu chung 36): 27/36 + 8/36 + 1/36 = 36/36 = 1.\nBước 3: Thay vào K: K = 1 - 1 + 1/72 = 1/72. (Lưu ý: phương án đúng đã được hiệu chỉnh thành 1/72 để khớp phép tính.)"
  },
  {
    "id": "M7_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc dấu ngoặc",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Cho biểu thức P = a + b - c. Nếu tăng a thêm 1/2, giảm b đi 1/3 và tăng c thêm 1/6 thì giá trị của P thay đổi như thế nào?",
    "options": [
      "Tăng thêm 1/3",
      "Không thay đổi",
      "Tăng thêm 1/6",
      "Giảm đi 1/3"
    ],
    "correctIndex": 1,
    "hint": "Biến đổi: (a + 1/2) + (b - 1/3) - (c + 1/6) = (a + b - c) + (1/2 - 1/3 - 1/6) = P + 0.",
    "explanation": "Bước 1: Viết biểu thức P mới theo các thay đổi (tăng c thêm 1/6 tức thay c bởi c + 1/6):\n  P' = (a + 1/2) + (b - 1/3) - (c + 1/6).\nBước 2: Bỏ dấu ngoặc (chú ý dấu \"-\" trước c + 1/6 đổi thành -c - 1/6) và nhóm lại:\n  P' = (a + b - c) + (1/2 - 1/3 - 1/6).\nBước 3: Tính phần số: 3/6 - 2/6 - 1/6 = 0 ⇒ P' = P + 0 = P. Vậy giá trị của P không thay đổi."
  },
  {
    "id": "M7_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Số thập phân hữu hạn & vô hạn tuần hoàn",
    "category": "rational_numbers",
    "difficulty": "easy",
    "question": "Phân số nào dưới đây viết được dưới dạng SỐ THẬP PHÂN HỮU HẠN?",
    "options": [
      "1/3",
      "3/8",
      "7/9",
      "5/6"
    ],
    "correctIndex": 1,
    "hint": "Mẫu số 8 = 2^3 chỉ chứa ước nguyên tố 2.",
    "explanation": "Bước 1: Dấu hiệu: một phân số tối giản với mẫu dương viết được dưới dạng số thập phân hữu hạn khi và chỉ khi mẫu không có ước nguyên tố nào khác 2 và 5.\nBước 2: Xét mẫu số của từng phân số tối giản: 3 (có ước 3); 8 = 2³ (chỉ có ước 2); 9 = 3² (có ước 3); 6 = 2·3 (có ước 3).\nBước 3: Chỉ có 3/8 thỏa mãn (3/8 = 0,375). Các phân số còn lại đều là số thập phân vô hạn tuần hoàn."
  },
  {
    "id": "M7_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Số thập phân hữu hạn & vô hạn tuần hoàn",
    "category": "rational_numbers",
    "difficulty": "easy",
    "question": "Phân số 1/3 viết dưới dạng số thập phân vô hạn tuần hoàn là:",
    "options": [
      "0.(3)",
      "0.33",
      "0.(13)",
      "0.3"
    ],
    "correctIndex": 0,
    "hint": "1 chia 3 = 0.3333... = 0.(3). Chu kỳ là 3.",
    "explanation": "Bước 1: Thực hiện phép chia 1 : 3: thương là 0, dư 1; thêm 0 chia tiếp mãi mãi đều được chữ số 3.\nBước 2: Vậy 1/3 = 0,3333… là số thập phân vô hạn tuần hoàn với chu kì gồm một chữ số 3.\nBước 3: Viết gọn bằng dấu ngoặc quanh chu kì: 1/3 = 0.(3)."
  },
  {
    "id": "M7_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Số thập phân hữu hạn & vô hạn tuần hoàn",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Làm tròn số 3.14159 đến chữ số thập phân thứ hai (độ chính xác 0.005) ta được:",
    "options": [
      "3.14",
      "3.142",
      "3.15",
      "3.1"
    ],
    "correctIndex": 0,
    "hint": "Chữ số ngay sau hàng làm tròn là 1 (< 5) nên giữ nguyên: 3.14.",
    "explanation": "Bước 1: Độ chính xác 0,005 ứng với việc làm tròn đến hàng phần trăm (chữ số thập phân thứ hai).\nBước 2: Trong số 3,14159, chữ số hàng phần trăm là 4; chữ số ngay sau nó (hàng phần nghìn) là 1.\nBước 3: Vì 1 < 5 nên ta giữ nguyên chữ số hàng làm tròn và bỏ phần sau ⇒ kết quả là 3,14."
  },
  {
    "id": "M7_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Số thập phân hữu hạn & vô hạn tuần hoàn",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Chữ số thập phân thứ 100 sau dấu phẩy của số 0.(12) là:",
    "options": [
      "0",
      "3",
      "2",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Chu kỳ gồm 2 chữ số (1, 2). Vì 100 chia hết cho 2 nên là chữ số cuối chu kỳ (2).",
    "explanation": "Bước 1: Viết khai triển của 0.(12) = 0,121212… — chu kì \"12\" có độ dài 2 chữ số.\nBước 2: Quy luật vị trí sau dấu phẩy: vị trí lẻ (1, 3, 5,…) là chữ số 1; vị trí chẵn (2, 4, 6,…) là chữ số 2.\nBước 3: Vì 100 chia hết cho 2 (số chẵn) nên chữ số thập phân thứ 100 là 2."
  },
  {
    "id": "M7_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Số thập phân hữu hạn & vô hạn tuần hoàn",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Viết số thập phân vô hạn tuần hoàn 0.(6) dưới dạng phân số tối giản ta được:",
    "options": [
      "6/99",
      "6/10 = 3/5",
      "2/3",
      "1/6"
    ],
    "correctIndex": 2,
    "hint": "0.(6) = 6/9 = 2/3.",
    "explanation": "Bước 1: Nhớ quy tắc đổi số thập phân vô hạn tuần hoàn đơn: 0.(a) = a/9.\nBước 2: Áp dụng cho 0.(6): 0.(6) = 6/9.\nBước 3: Rút gọn cả tử và mẫu cho 3: 6/9 = 2/3. Kiểm tra lại: 2 : 3 = 0,666… = 0.(6) (đúng)."
  },
  {
    "id": "M7_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Số thập phân hữu hạn & vô hạn tuần hoàn",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Chuyển số thập phân 0.1(6) sang dạng phân số tối giản:",
    "options": [
      "5/6",
      "16/99",
      "1/5",
      "1/6"
    ],
    "correctIndex": 3,
    "hint": "0.1(6) = (16 - 1) / 90 = 15/90 = 1/6.",
    "explanation": "Bước 1: Số 0,1(6) là số thập phân vô hạn tuần hoàn tạp (1 chữ số không tuần hoàn là 1, 1 chữ số chu kì là 6).\nBước 2: Áp dụng công thức (hoặc đặt x = 0,1666… ⇒ 100x - 10x = 16,66… - 1,66… = 15):\n  x = (16 - 1)/90 = 15/90.\nBước 3: Rút gọn cho 15: 15/90 = 1/6. Kiểm tra lại: 1 : 6 = 0,1666… = 0,1(6) (đúng)."
  },
  {
    "id": "M7_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Số thập phân hữu hạn & vô hạn tuần hoàn",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Có bao nhiêu phân số tối giản có mẫu số bằng 30 nằm giữa 1/5 và 1/2?",
    "options": [
      "4 phân số",
      "3 phân số (7/30, 11/30, 13/30)",
      "5 phân số",
      "2 phân số"
    ],
    "correctIndex": 1,
    "hint": "1/5 = 6/30 < x/30 < 1/2 = 15/30. x ∈ {7, 8, 9, 10, 11, 12, 13, 14}. Chọn x nguyên tố cùng nhau với 30: {7, 11, 13}.",
    "explanation": "Bước 1: Quy đồng 1/5 và 1/2 về mẫu 30: 1/5 = 6/30 và 1/2 = 15/30. Phân số x/30 nằm giữa hai số này khi 6 < x < 15, tức x ∈ {7, 8, 9, 10, 11, 12, 13, 14}.\nBước 2: Ta có 30 = 2·3·5. Phân số x/30 tối giản khi và chỉ khi ƯCLN(x, 30) = 1, tức x không chia hết cho 2, 3 hoặc 5.\nBước 3: Loại các số chia hết cho 2 (8, 10, 12, 14), cho 3 (9, 12), cho 5 (10), còn lại x ∈ {7, 11, 13}. Vậy có 3 phân số: 7/30, 11/30, 13/30."
  },
  {
    "id": "M7_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Số thập phân hữu hạn & vô hạn tuần hoàn",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Ước lượng kết quả phép tính: 41.25 * 9.87 bằng cách làm tròn các thừa số đến hàng đơn vị:",
    "options": [
      "420",
      "390",
      "410",
      "400"
    ],
    "correctIndex": 2,
    "hint": "41.25 ≈ 41 và 9.87 ≈ 10. Tích ước lượng = 41 * 10 = 410.",
    "explanation": "Bước 1: Làm tròn từng thừa số đến hàng đơn vị:\n  • 41,25 có chữ số hàng phần mười là 2 < 5 ⇒ làm tròn thành 41.\n  • 9,87 có chữ số hàng phần mười là 8 ≥ 5 ⇒ làm tròn thành 10.\nBước 2: Nhân hai giá trị đã làm tròn để ước lượng: 41 · 10 = 410.\nBước 3: Kiểm tra thực tế: 41,25 · 9,87 ≈ 407,14, rất gần 410. Vậy đáp án ước lượng là 410."
  },
  {
    "id": "M7_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Số thập phân hữu hạn & vô hạn tuần hoàn",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tìm chữ số tận cùng sau dấu phẩy của tổng: S = 0.(1) + 0.(2) + 0.(3) + ... + 0.(8)",
    "options": [
      "6",
      "0",
      "9",
      "4"
    ],
    "correctIndex": 3,
    "hint": "S = (1+2+...+8)/9 = 36/9 = 4.",
    "explanation": "Bước 1: Đổi từng số thập phân vô hạn tuần hoàn sang phân số có mẫu 9: 0.(k) = k/9 (với k = 1, 2, …, 8).\nBước 2: Tính tổng: S = (1 + 2 + 3 + 4 + 5 + 6 + 7 + 8)/9. Tổng tử số là 8·9/2 = 36.\nBước 3: Suy ra S = 36/9 = 4 (là số nguyên, không còn phần thập phân lẻ, tức 4,000…). Vậy đáp án là 4."
  },
  {
    "id": "M7_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Số thập phân hữu hạn & vô hạn tuần hoàn",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tính giá trị biểu thức: A = [0.(3) + 0.1(6)] * 18",
    "options": [
      "6",
      "10",
      "9",
      "8"
    ],
    "correctIndex": 2,
    "hint": "0.(3) = 1/3. 0.(16) = 16/99? Nếu 0.1(6) = 1/6 -> (1/3 + 1/6) * 18 = 1/2 * 18 = 9.",
    "explanation": "Bước 1: Đổi từng số thập phân vô hạn tuần hoàn sang phân số tối giản:\n  • 0.(3) = 3/9 = 1/3\n  • 0,1(6) = (16 - 1)/90 = 15/90 = 1/6\nBước 2: Tính trong ngoặc: 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2.\nBước 3: Nhân với 18: A = (1/2)·18 = 9. (Lưu ý: đề bài đã được hiệu chỉnh từ 0.(16) thành 0.1(6) cho khớp đúng với lời giải và đáp án 9.)"
  },
  {
    "id": "M7_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Góc ở vị trí đặc biệt",
    "category": "geometry_basics",
    "difficulty": "easy",
    "question": "Hai góc đối đỉnh thì:",
    "options": [
      "Bằng nhau",
      "Có tổng số đo bằng 180 độ",
      "Có tổng số đo bằng 90 độ",
      "Không bằng nhau"
    ],
    "correctIndex": 0,
    "hint": "Tính chất cơ bản: Hai góc đối đỉnh thì bằng nhau.",
    "explanation": "Bước 1: Định nghĩa: hai góc đối đỉnh là hai góc mà mỗi cạnh của góc này là tia đối của một cạnh của góc kia.\nBước 2: Nếu ∠O₁ và ∠O₃ đối đỉnh, cùng kề bù với ∠O₂ thì ∠O₁ + ∠O₂ = 180° và ∠O₃ + ∠O₂ = 180° ⇒ ∠O₁ = ∠O₃.\nBước 3: Do đó tính chất cơ bản là: hai góc đối đỉnh thì bằng nhau."
  },
  {
    "id": "M7_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Góc ở vị trí đặc biệt",
    "category": "geometry_basics",
    "difficulty": "easy",
    "question": "Hai góc kề bù là hai góc:",
    "options": [
      "Có chung đỉnh và bằng nhau",
      "Vừa kề nhau vừa bù nhau (có tổng số đo bằng 180 độ)",
      "Đối đỉnh nhau",
      "Có tổng số đo bằng 90 độ"
    ],
    "correctIndex": 1,
    "hint": "Kề (chung cạnh) + Bù (tổng = 180 độ).",
    "explanation": "Bước 1: \"Kề\" nghĩa là hai góc có chung một cạnh và hai cạnh còn lại nằm về hai phía khác nhau của đường thẳng chứa cạnh chung.\nBước 2: \"Bù\" nghĩa là tổng số đo của hai góc bằng 180° (hai cạnh ngoài cùng là hai tia đối nhau tạo thành góc bẹt).\nBước 3: Kết hợp lại: hai góc kề bù là hai góc vừa kề nhau vừa có tổng số đo bằng 180°."
  },
  {
    "id": "M7_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Góc ở vị trí đặc biệt",
    "category": "geometry_basics",
    "difficulty": "medium",
    "question": "Cho hai đường thẳng xx' và yy' cắt nhau tại O. Biết góc xOy = 60°. Số đo của góc x'Oy' (đối đỉnh với xOy) là:",
    "options": [
      "120°",
      "30°",
      "60°",
      "180°"
    ],
    "correctIndex": 2,
    "hint": "Hai góc đối đỉnh có số đo bằng nhau.",
    "explanation": "Bước 1: Hai đường thẳng xx' và yy' cắt nhau tại O tạo ra các cặp góc đối đỉnh là (∠xOy, ∠x'Oy') và (∠xOy', ∠x'Oy).\nBước 2: Áp dụng tính chất hai góc đối đỉnh thì bằng nhau: ∠x'Oy' = ∠xOy.\nBước 3: Thay ∠xOy = 60° ⇒ ∠x'Oy' = 60°."
  },
  {
    "id": "M7_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Góc ở vị trí đặc biệt",
    "category": "geometry_basics",
    "difficulty": "medium",
    "question": "Cho góc xOy và góc yOz là hai góc kề bù. Biết góc xOy = 70°. Số đo của góc yOz là:",
    "options": [
      "110°",
      "70°",
      "90°",
      "20°"
    ],
    "correctIndex": 0,
    "hint": "^xOy + ^yOz = 180° => ^yOz = 180° - 70° = 110°.",
    "explanation": "Bước 1: Vì ∠xOy và ∠yOz là hai góc kề bù nên tổng số đo của chúng bằng 180°:\n  ∠xOy + ∠yOz = 180°.\nBước 2: Thay ∠xOy = 70°: 70° + ∠yOz = 180° ⇒ ∠yOz = 180° - 70° = 110°.\nBước 3: Kiểm tra lại: 70° + 110° = 180° (đúng). Vậy ∠yOz = 110°."
  },
  {
    "id": "M7_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Góc ở vị trí đặc biệt",
    "category": "geometry_basics",
    "difficulty": "medium",
    "question": "Tia phân giác của một góc là tia:",
    "options": [
      "Vuông góc với một cạnh",
      "Nằm ngoài góc",
      "Nằm trong góc và chia góc đó thành hai góc bằng nhau",
      "Cắt góc thành hai phần bất kỳ"
    ],
    "correctIndex": 2,
    "hint": "Chia góc làm 2 góc nhỏ bằng nhau.",
    "explanation": "Bước 1: Nhớ đủ hai điều kiện của tia phân giác của một góc:\n  (1) Nằm trong (nằm giữa hai cạnh của) góc đó.\n  (2) Chia góc đó thành hai góc bằng nhau.\nBước 2: Nếu chỉ có \"chia làm hai phần\" mà không bằng nhau, hoặc tia nằm ngoài góc, đều không phải là tia phân giác.\nBước 3: Vậy đáp án đúng là \"Nằm trong góc và chia góc đó thành hai góc bằng nhau\"."
  },
  {
    "id": "M7_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Góc ở vị trí đặc biệt",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Hai tia phân giác của hai góc kề bù tạo với nhau một góc bằng bao nhiêu độ?",
    "options": [
      "60°",
      "90° (góc vuông)",
      "45°",
      "180°"
    ],
    "correctIndex": 1,
    "hint": "1/2 của 180° là 90°.",
    "explanation": "Bước 1: Gọi hai góc kề bù là ∠AOB và ∠BOC (ta có ∠AOB + ∠BOC = 180°). Gọi Om là tia phân giác của ∠AOB, On là tia phân giác của ∠BOC.\nBước 2: Do tia OB nằm giữa hai tia Om và On, ta có:\n  ∠mOn = ∠mOB + ∠BOn = ∠AOB/2 + ∠BOC/2 = (∠AOB + ∠BOC)/2.\nBước 3: Thay ∠AOB + ∠BOC = 180° ⇒ ∠mOn = 180°/2 = 90° (góc vuông). Hai tia phân giác của hai góc kề bù luôn vuông góc với nhau."
  },
  {
    "id": "M7_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Góc ở vị trí đặc biệt",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Hai tia phân giác của hai góc đối đỉnh là:",
    "options": [
      "Hai tia song song",
      "Hai tia trùng nhau",
      "Hai tia vuông góc",
      "Hai tia đối nhau"
    ],
    "correctIndex": 3,
    "hint": "Tạo thành một đường thẳng (góc 180°).",
    "explanation": "Bước 1: Xét hai đường thẳng xx' và yy' cắt nhau tại O tạo hai góc đối đỉnh ∠xOy và ∠x'Oy'. Gọi Om là phân giác ∠xOy, On là phân giác ∠x'Oy'.\nBước 2: Ta có ∠xOm = ∠xOy/2, ∠x'On = ∠x'Oy'/2 = ∠xOy/2. Lại có ∠xOm + ∠mOy + ∠yOx' = 180° (kề bù trên đường thẳng xx').\nBước 3: Thay ∠xOm bằng ∠x'On ⇒ ∠x'On + ∠mOy + ∠yOx' = 180°, tức ∠mOn = 180°. Vậy Om và On là hai tia đối nhau."
  },
  {
    "id": "M7_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Góc ở vị trí đặc biệt",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Cho hai đường thẳng AB và CD cắt nhau tại O. Biết góc AOC + góc BOD = 140°. Số đo của góc AOD là:",
    "options": [
      "120°",
      "110°",
      "140°",
      "70°"
    ],
    "correctIndex": 1,
    "hint": "^AOC = ^BOD (đối đỉnh) => ^AOC = 70°. ^AOD kề bù với ^AOC => ^AOD = 180° - 70° = 110°.",
    "explanation": "Bước 1: Hai đường thẳng AB và CD cắt nhau tại O tạo cặp góc đối đỉnh ∠AOC và ∠BOD ⇒ ∠AOC = ∠BOD.\nBước 2: Theo đề bài ∠AOC + ∠BOD = 140° ⇒ ∠AOC = 140° : 2 = 70°.\nBước 3: Vì ∠AOD kề bù với ∠AOC nên ∠AOD = 180° - ∠AOC = 180° - 70° = 110°."
  },
  {
    "id": "M7_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Góc ở vị trí đặc biệt",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Cho góc xOy = 120°. Tia Oz là tia phân giác của góc xOy. Tia Ot nằm trong góc xOy sao cho góc xOt = 90°. Số đo của góc zOt là:",
    "options": [
      "60°",
      "15°",
      "45°",
      "30°"
    ],
    "correctIndex": 3,
    "hint": "^xOz = 120°/2 = 60°. ^zOt = ^xOt - ^xOz = 90° - 60° = 30°.",
    "explanation": "Bước 1: Vì Oz là tia phân giác của ∠xOy = 120° nên ∠xOz = ∠xOy/2 = 120°/2 = 60°.\nBước 2: Trên cùng nửa mặt phẳng bờ Ox chứa tia Oy, ta có ∠xOz = 60° < ∠xOt = 90° < ∠xOy = 120°, nên tia Oz nằm giữa hai tia Ox và Ot.\nBước 3: Áp dụng tính chất cộng góc: ∠zOt = ∠xOt - ∠xOz = 90° - 60° = 30°."
  },
  {
    "id": "M7_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Góc ở vị trí đặc biệt",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Qua điểm O vẽ n đường thẳng phân biệt (n >= 2, không có 2 đường thẳng nào trùng nhau). Số cặp góc đối đỉnh (khác góc bẹt) được tạo thành là:",
    "options": [
      "2n cặp",
      "n * (n + 1) cặp",
      "n^2 cặp",
      "n * (n - 1) cặp"
    ],
    "correctIndex": 3,
    "hint": "Công thức tổng quát số cặp góc đối đỉnh tạo bởi n đường thẳng cắt nhau là n*(n-1).",
    "explanation": "Bước 1: Mỗi đường thẳng đi qua O tạo thành 2 tia chung gốc O. Vậy n đường thẳng phân biệt tạo ra 2n tia chung gốc O.\nBước 2: Mỗi tia có thể ghép với (2n - 2) tia còn lại (trừ chính nó và tia đối của nó) để tạo ra một góc khác góc bẹt. Do đó số góc (khác góc bẹt) là 2n·(2n - 2)/2 = 2n·(n - 1).\nBước 3: Mỗi cặp góc đối đỉnh gồm 2 góc nên số cặp góc đối đỉnh khác góc bẹt là 2n·(n - 1)/2 = n·(n - 1) cặp. (Kiểm tra: n = 2 → 2 cặp; n = 3 → 6 cặp.)"
  },
  {
    "id": "M7_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đường thẳng song song",
    "category": "geometry_basics",
    "difficulty": "easy",
    "question": "Nếu một đường thẳng c cắt hai đường thẳng a và b, trong các góc tạo thành có một cặp góc SO LE TRONG BẰNG NHAU thì:",
    "options": [
      "Đường thẳng a song song với đường thẳng b (a // b)",
      "Hai đường thẳng cắt nhau",
      "Đường thẳng a vuông góc với đường thẳng b",
      "Đường thẳng a trùng với đường thẳng b"
    ],
    "correctIndex": 0,
    "hint": "Dấu hiệu nhận biết hai đường thẳng song song.",
    "explanation": "Bước 1: Dấu hiệu nhận biết hai đường thẳng song song: nếu một đường thẳng c cắt hai đường thẳng a và b và trong các góc tạo thành có một cặp góc so le trong bằng nhau (hoặc một cặp góc đồng vị bằng nhau).\nBước 2: Khi đó đường thẳng a và đường thẳng b không cắt nhau trong mặt phẳng.\nBước 3: Kết luận: a song song với b (kí hiệu a ∥ b)."
  },
  {
    "id": "M7_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đường thẳng song song",
    "category": "geometry_basics",
    "difficulty": "easy",
    "question": "Hai góc trong cùng phía của hai đường thẳng song song bị cắt bởi một cát tuyến có tính chất gì?",
    "options": [
      "Phụ nhau (tổng bằng 90°)",
      "Đối đỉnh nhau",
      "Bằng nhau",
      "Bù nhau (tổng số đo bằng 180°)"
    ],
    "correctIndex": 3,
    "hint": "Tổng hai góc trong cùng phía bằng 180°.",
    "explanation": "Bước 1: Tính chất hai đường thẳng song song bị cắt bởi cát tuyến c tạo ba loại cặp góc chính: so le trong bằng nhau, đồng vị bằng nhau, và trong cùng phía bù nhau.\nBước 2: Cụ thể, hai góc trong cùng phía nằm ở phía trong hai đường thẳng a, b và cùng một phía của cát tuyến c.\nBước 3: Tổng số đo của hai góc trong cùng phía luôn bằng 180° (bù nhau)."
  },
  {
    "id": "M7_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đường thẳng song song",
    "category": "geometry_basics",
    "difficulty": "medium",
    "question": "Cho a // b, đường thẳng c cắt a tại A và cắt b tại B. Biết góc A1 (so le trong) = 55°. Số đo của góc B1 (đồng vị với A1) là:",
    "options": [
      "55°",
      "125°",
      "35°",
      "180°"
    ],
    "correctIndex": 0,
    "hint": "Hai góc đồng vị thì bằng nhau khi a // b.",
    "explanation": "Bước 1: Vì a ∥ b và cát tuyến c cắt a tại A, cắt b tại B nên các cặp góc đồng vị tạo thành đều bằng nhau.\nBước 2: Góc B₁ đồng vị với góc A₁ ⇒ ∠B₁ = ∠A₁.\nBước 3: Thay ∠A₁ = 55° ⇒ ∠B₁ = 55°."
  },
  {
    "id": "M7_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đường thẳng song song",
    "category": "geometry_basics",
    "difficulty": "medium",
    "question": "Cho a // b. Biết một góc trong cùng phía có số đo 130°. Góc trong cùng phía còn lại có số đo là:",
    "options": [
      "130°",
      "50°",
      "90°",
      "60°"
    ],
    "correctIndex": 1,
    "hint": "180° - 130° = 50°.",
    "explanation": "Bước 1: Vì a ∥ b nên hai góc trong cùng phía bù nhau, tức tổng số đo bằng 180°.\nBước 2: Gọi góc trong cùng phía còn lại là x, ta có: 130° + x = 180°.\nBước 3: Giải ra x = 180° - 130° = 50°."
  },
  {
    "id": "M7_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đường thẳng song song",
    "category": "geometry_basics",
    "difficulty": "medium",
    "question": "Tiên đề Ơ-clit về đường thẳng song song khẳng định:",
    "options": [
      "Qua một điểm ở ngoài một đường thẳng, chỉ có MỘT đường thẳng song song với đường thẳng đó",
      "Có ít nhất hai đường thẳng song song",
      "Có vô số đường thẳng song song",
      "Không có đường thẳng nào song song"
    ],
    "correctIndex": 0,
    "hint": "Tính duy nhất của đường thẳng song song đi qua 1 điểm ngoài đường thẳng.",
    "explanation": "Bước 1: Tiên đề Ơ-clit khẳng định tính duy nhất của đường thẳng song song vẽ qua một điểm nằm ngoài đường thẳng đã cho.\nBước 2: Cụ thể: qua một điểm M không nằm trên đường thẳng a, có duy nhất MỘT đường thẳng b đi qua M và song song với a.\nBước 3: Các phương án \"ít nhất hai\", \"vô số\", \"không có\" đều trái với tiên đề Ơ-clit."
  },
  {
    "id": "M7_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đường thẳng song song",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì:",
    "options": [
      "Song song với nhau (Nếu a ⊥ c và b ⊥ c thì a // b)",
      "Vuông góc với nhau",
      "Cắt nhau tại một điểm",
      "Trùng nhau"
    ],
    "correctIndex": 0,
    "hint": "Từ vuông góc đến song song: a ⊥ c và b ⊥ c => a // b.",
    "explanation": "Bước 1: Giả thiết: hai đường thẳng phân biệt a và b cùng vuông góc với đường thẳng c (a ⊥ c và b ⊥ c).\nBước 2: Khi đó a và b tạo với cát tuyến c một cặp góc đồng vị (hoặc so le trong) cùng bằng 90°, tức bằng nhau.\nBước 3: Theo dấu hiệu nhận biết hai đường thẳng song song ⇒ a ∥ b."
  },
  {
    "id": "M7_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đường thẳng song song",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Cho hình vẽ có Ax // By. Góc xAO = 40°, góc OBy = 30° (O nằm giữa hai tia Ax và By). Tính số đo của góc AOB:",
    "options": [
      "10°",
      "70°",
      "110°",
      "120°"
    ],
    "correctIndex": 1,
    "hint": "Kẻ tia Ot qua O song song với Ax. ^AOB = ^AOt + ^tOB = 40° + 30° = 70°.",
    "explanation": "Bước 1: Qua điểm O kẻ tia Ot nằm giữa hai tia OA, OB sao cho Ot ∥ Ax. Vì Ax ∥ By nên suy ra Ot ∥ By.\nBước 2: Dùng tính chất hai đường thẳng song song:\n  • Vì Ot ∥ Ax ⇒ ∠AOt = ∠xAO = 40° (hai góc so le trong).\n  • Vì Ot ∥ By ⇒ ∠tOB = ∠OBy = 30° (hai góc so le trong).\nBước 3: Vì tia Ot nằm giữa OA và OB nên ∠AOB = ∠AOt + ∠tOB = 40° + 30° = 70°."
  },
  {
    "id": "M7_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đường thẳng song song",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Một đường thẳng vuông góc với một trong hai đường thẳng song song thì:",
    "options": [
      "Nó tạo góc 45°",
      "Nó cũng vuông góc với đường thẳng kia (Nếu a // b và c ⊥ a thì c ⊥ b)",
      "Nó song song với đường thẳng kia",
      "Không cắt đường thẳng kia"
    ],
    "correctIndex": 1,
    "hint": "Tính chất liên hệ giữa vuông góc và song song.",
    "explanation": "Bước 1: Giả thiết: a ∥ b và c ⊥ a.\nBước 2: Vì c ⊥ a nên góc tạo bởi c và a bằng 90°. Vì a ∥ b nên góc đồng vị tương ứng tạo bởi c và b cũng bằng 90°.\nBước 3: Do đó c cũng vuông góc với đường thẳng b (c ⊥ b)."
  },
  {
    "id": "M7_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đường thẳng song song",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Cho hai đường thẳng song song a và b. Lấy điểm A trên a, điểm B trên b. Hai tia phân giác của hai góc trong cùng phía tạo với nhau một góc bằng:",
    "options": [
      "60°",
      "45°",
      "180°",
      "90°"
    ],
    "correctIndex": 3,
    "hint": "Tổng hai góc trong cùng phía = 180°. Tổng hai nửa góc = 90°. Tam giác tạo bởi 2 phân giác có góc thứ 3 = 90°.",
    "explanation": "Bước 1: Hai góc trong cùng phía do cát tuyến AB cắt hai đường thẳng song song a, b tạo ra bù nhau: ∠A + ∠B = 180°.\nBước 2: Gọi giao điểm hai tia phân giác là I. Trong ΔIAB, ta có: ∠IAB + ∠IBA = ∠A/2 + ∠B/2 = (∠A + ∠B)/2 = 180°/2 = 90°.\nBước 3: Áp dụng tổng ba góc trong ΔIAB: ∠AIB = 180° - 90° = 90°. Vậy hai tia phân giác vuông góc với nhau."
  },
  {
    "id": "M7_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hai đường thẳng song song",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Cho tam giác ABC có góc A = 80°, góc B = 60°. Qua A kẻ đường thẳng xy // BC. Tính số đo của góc xAB và yAC (biết B và C nằm cùng phía so với xy):",
    "options": [
      "Góc xAB = 80° và Góc yAC = 60°",
      "Góc xAB = 50° và Góc yAC = 50°",
      "Góc xAB = 60° và Góc yAC = 40°",
      "Góc xAB = 40° và Góc yAC = 60°"
    ],
    "correctIndex": 2,
    "hint": "^C = 180° - 80° - 60° = 40°. ^xAB = ^B = 60° (so le trong); ^yAC = ^C = 40° (so le trong).",
    "explanation": "Bước 1: Xét ΔABC, theo định lí tổng ba góc bằng 180°:\n  ∠C = 180° - (∠A + ∠B) = 180° - (80° + 60°) = 40°.\nBước 2: Vì xy ∥ BC (với B, C nằm cùng phía so với xy):\n  • ∠xAB và ∠B là hai góc so le trong ⇒ ∠xAB = ∠B = 60°.\n  • ∠yAC và ∠C là hai góc so le trong ⇒ ∠yAC = ∠C = 40°.\nBước 3: Kiểm tra lại tại đỉnh A: ∠xAB + ∠BAC + ∠yAC = 60° + 80° + 40° = 180° (đúng góc bẹt). Vậy ∠xAB = 60° và ∠yAC = 40°."
  },
  {
    "id": "M7_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Định lí và chứng minh",
    "category": "geometry_basics",
    "difficulty": "easy",
    "question": "Một định lí gồm có hai phần chính là:",
    "options": [
      "Phép tính và Đáp số",
      "Hình vẽ và Chứng minh",
      "Đề bài và Lời giải",
      "Giả thiết (GT) và Kết luận (KL)"
    ],
    "correctIndex": 3,
    "hint": "Giả thiết (điều đã cho) và Kết luận (điều cần suy ra).",
    "explanation": "Bước 1: Mỗi định lí trong toán học thường phát biểu dưới dạng \"Nếu … thì …\".\nBước 2: Định lí gồm hai phần chính:\n  • Giả thiết (GT): điều đã cho trước (phần sau chữ \"Nếu\").\n  • Kết luận (KL): điều được suy ra từ giả thiết (phần sau chữ \"thì\").\nBước 3: Vậy đáp án đúng là \"Giả thiết (GT) và Kết luận (KL)\"."
  },
  {
    "id": "M7_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Định lí và chứng minh",
    "category": "geometry_basics",
    "difficulty": "easy",
    "question": "Trong định lí: 'Nếu hai góc đối đỉnh thì hai góc đó bằng nhau', phần GIẢ THIẾT là:",
    "options": [
      "Hai góc đối đỉnh",
      "Hai góc đó bằng nhau",
      "Hai góc phụ nhau",
      "Hai góc kề bù"
    ],
    "correctIndex": 0,
    "hint": "Nằm sau từ 'Nếu' và trước từ 'thì'.",
    "explanation": "Bước 1: Xác định cấu trúc \"Nếu [GT] thì [KL]\" của định lí \"Nếu hai góc đối đỉnh thì hai góc đó bằng nhau\".\nBước 2: Phần nằm giữa \"Nếu\" và \"thì\" là Giả thiết (GT): \"Hai góc đối đỉnh\".\nBước 3: Phần nằm sau \"thì\" là Kết luận (KL): \"Hai góc đó bằng nhau\". Vậy chọn \"Hai góc đối đỉnh\"."
  },
  {
    "id": "M7_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Định lí và chứng minh",
    "category": "geometry_basics",
    "difficulty": "medium",
    "question": "Chứng minh định lí là:",
    "options": [
      "Đoán kết quả",
      "Dùng lập luận logic từ giả thiết và các định lí đã biết để suy ra kết luận",
      "Vẽ hình thật to và chính xác",
      "Dùng thước đo góc để kiểm tra"
    ],
    "correctIndex": 1,
    "hint": "Dùng suy luận logic toán học.",
    "explanation": "Bước 1: Trong toán học, đo bằng thước hay đoán kết quả chỉ là kiểm tra thực nghiệm, không đảm bảo đúng cho mọi trường hợp.\nBước 2: Chứng minh định lí là quá trình dùng các lập luận logic xuất phát từ giả thiết, kết hợp định nghĩa, tiên đề và các định lí đã chứng minh trước đó.\nBước 3: Mục đích cuối cùng là suy ra chính xác kết luận của định lí. Vậy đáp án đúng là \"Dùng lập luận logic từ giả thiết và các định lí đã biết để suy ra kết luận\"."
  },
  {
    "id": "M7_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Định lí và chứng minh",
    "category": "geometry_basics",
    "difficulty": "medium",
    "question": "Cho định lí: 'Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì chúng song song với nhau'. Kí hiệu giả thiết là:",
    "options": [
      "a // c, b // c (a ≠ b)",
      "a // b",
      "a ⊥ c",
      "b ⊥ c"
    ],
    "correctIndex": 0,
    "hint": "GT: a // c và b // c. KL: a // b.",
    "explanation": "Bước 1: Xác định phần đứng trước chữ \"thì\": \"Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba\".\nBước 2: Chuyển sang kí hiệu toán học: gọi ba đường thẳng là a, b, c; ta có GT: a ∥ c, b ∥ c (với a ≠ b).\nBước 3: Còn \"a ∥ b\" là phần Kết luận (KL), không phải GT. Vậy đáp án đúng là \"a // c, b // c (a ≠ b)\"."
  },
  {
    "id": "M7_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Định lí và chứng minh",
    "category": "geometry_basics",
    "difficulty": "medium",
    "question": "Định lí nào sau đây ĐÚNG?",
    "options": [
      "Tổng hai góc kề bù bằng 90°",
      "Tổng ba góc trong một tam giác bằng 180°",
      "Tổng ba góc trong một tam giác bằng 360°",
      "Hai góc bằng nhau thì đối đỉnh"
    ],
    "correctIndex": 1,
    "hint": "Định lý kinh điển về tổng các góc của tam giác.",
    "explanation": "Bước 1: Kiểm tra từng khẳng định:\n  • Tổng hai góc kề bù bằng 180° (nói 90° là sai).\n  • Hai góc bằng nhau chưa chắc đối đỉnh (ví dụ hai góc đồng vị của đường song song).\nBước 2: Định lí tổng ba góc của một tam giác khẳng định: trong mọi tam giác, tổng số đo ba góc luôn bằng 180° (không phải 360°).\nBước 3: Vậy khẳng định đúng là \"Tổng ba góc trong một tam giác bằng 180°\"."
  },
  {
    "id": "M7_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Định lí và chứng minh",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Phát biểu đảo lại của định lí 'Hai góc đối đỉnh thì bằng nhau' là: 'Nếu hai góc bằng nhau thì chúng đối đỉnh'. Mệnh đề đảo này ĐÚNG hay SAI?",
    "options": [
      "Luôn luôn đúng",
      "Sai (Hai góc bằng nhau chưa chắc đã đối đỉnh)",
      "Đúng",
      "Chỉ đúng với góc nhọn"
    ],
    "correctIndex": 1,
    "hint": "Phản ví dụ: Hai góc so le trong bằng nhau hoặc hai góc trong tam giác đều bằng 60° nhưng không đối đỉnh.",
    "explanation": "Bước 1: Muốn chứng tỏ một mệnh đề là SAI, ta chỉ cần chỉ ra một phản ví dụ thỏa mãn giả thiết nhưng không thỏa mãn kết luận.\nBước 2: Xét hai góc của một tam giác đều (cùng bằng 60°) hoặc hai góc so le trong của hai đường thẳng song song: chúng bằng nhau nhưng không chung đỉnh và không có hai cặp tia đối nhau.\nBước 3: Do đó mệnh đề đảo \"Nếu hai góc bằng nhau thì chúng đối đỉnh\" là SAI."
  },
  {
    "id": "M7_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Định lí và chứng minh",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Để chứng minh định lý 'Tổng ba góc của một tam giác ABC bằng 180°', bước phụ quan trọng nhất trong hình vẽ là:",
    "options": [
      "Kẻ trung tuyến AM",
      "Kẻ đường cao AH vuông góc BC",
      "Kéo dài cạnh BC",
      "Qua đỉnh A kẻ đường thẳng xy song song với cạnh BC"
    ],
    "correctIndex": 3,
    "hint": "Kẻ xy // BC để tạo ra các góc so le trong ^xAB = ^B và ^yAC = ^C.",
    "explanation": "Bước 1: Ý tưởng chứng minh ∠A + ∠B + ∠C = 180° là dời ba góc về chung đỉnh A để tạo thành một góc bẹt (180°).\nBước 2: Kẻ qua đỉnh A đường thẳng xy ∥ BC. Khi đó ∠xAB = ∠B (so le trong) và ∠yAC = ∠C (so le trong).\nBước 3: Suy ra ∠A + ∠B + ∠C = ∠BAC + ∠xAB + ∠yAC = ∠xAy = 180°. Vậy bước phụ quan trọng nhất là kẻ đường thẳng xy qua A song song với BC."
  },
  {
    "id": "M7_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Định lí và chứng minh",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Trong tam giác vuông, hai góc nhọn có quan hệ gì với nhau?",
    "options": [
      "Kề bù",
      "Bù nhau (tổng bằng 180°)",
      "Phụ nhau (tổng số đo bằng 90°)",
      "Bằng nhau"
    ],
    "correctIndex": 2,
    "hint": "^A + ^B + ^C = 180°. Nếu ^A = 90° thì ^B + ^C = 90°.",
    "explanation": "Bước 1: Gọi ΔABC vuông tại A (∠A = 90°). Theo định lí tổng ba góc trong tam giác: ∠A + ∠B + ∠C = 180°.\nBước 2: Thay ∠A = 90°: 90° + ∠B + ∠C = 180° ⇒ ∠B + ∠C = 90°.\nBước 3: Hai góc có tổng bằng 90° được gọi là hai góc phụ nhau. Vậy hai góc nhọn của tam giác vuông luôn phụ nhau."
  },
  {
    "id": "M7_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Định lí và chứng minh",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Góc ngoài của một tam giác có số đo bằng:",
    "options": [
      "Tổng số đo của hai góc trong không kề với nó",
      "180° trừ đi góc đối diện",
      "Tổng số đo của ba góc trong tam giác",
      "Hiệu của hai góc trong"
    ],
    "correctIndex": 0,
    "hint": "Tính chất góc ngoài của tam giác: ^ACx = ^A + ^B.",
    "explanation": "Bước 1: Gọi ∠ACx là góc ngoài tại đỉnh C của ΔABC (kề bù với góc trong ∠ACB).\nBước 2: Ta có ∠ACx + ∠ACB = 180° (kề bù) và ∠A + ∠B + ∠ACB = 180° (tổng ba góc tam giác).\nBước 3: Suy ra ∠ACx = ∠A + ∠B. Vậy mỗi góc ngoài của tam giác bằng tổng số đo hai góc trong không kề với nó."
  },
  {
    "id": "M7_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Định lí và chứng minh",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Cho tam giác ABC có góc A = 70°, góc B - góc C = 20°. Tính số đo của góc B và góc C:",
    "options": [
      "Góc B = 55° và Góc C = 35°",
      "Góc B = 70° và Góc C = 50°",
      "Góc B = 60° và Góc C = 40°",
      "Góc B = 65° và Góc C = 45°"
    ],
    "correctIndex": 3,
    "hint": "^B + ^C = 180° - 70° = 110°. Tổng = 110°, Hiệu = 20° => ^B = (110+20)/2 = 65°, ^C = 45°.",
    "explanation": "Bước 1: Áp dụng định lí tổng ba góc trong ΔABC: ∠B + ∠C = 180° - ∠A = 180° - 70° = 110°.\nBước 2: Kết hợp với đề bài ∠B - ∠C = 20°, ta giải bài toán Tổng – Hiệu:\n  • ∠B = (110° + 20°) : 2 = 65°\n  • ∠C = 110° - 65° = 45°\nBước 3: Kiểm tra lại: 65° - 45° = 20° và 70° + 65° + 45° = 180° (đúng). Vậy ∠B = 65° và ∠C = 45°."
  },
  {
    "id": "M7_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa HK1",
    "category": "rational_numbers",
    "difficulty": "easy",
    "question": "Giá trị của biểu thức (-2/3)^2 + 5/9 là:",
    "options": [
      "8/9",
      "9/9",
      "4/9",
      "1"
    ],
    "correctIndex": 3,
    "hint": "4/9 + 5/9 = 9/9 = 1.",
    "explanation": "Bước 1: Tính lũy thừa trước: (-2/3)² = (-2)²/3² = 4/9 (bình phương của số âm là số dương).\nBước 2: Cộng với 5/9 (cùng mẫu 9): 4/9 + 5/9 = 9/9.\nBước 3: Rút gọn phân số: 9/9 = 1. (Chọn đáp án tối giản 1.)"
  },
  {
    "id": "M7_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa HK1",
    "category": "geometry_basics",
    "difficulty": "easy",
    "question": "Cho tam giác ABC có góc A = 50°, góc B = 70°. Số đo góc C là:",
    "options": [
      "60°",
      "80°",
      "70°",
      "50°"
    ],
    "correctIndex": 0,
    "hint": "180° - (50° + 70°) = 60°.",
    "explanation": "Bước 1: Áp dụng định lí tổng ba góc trong tam giác ABC: ∠A + ∠B + ∠C = 180°.\nBước 2: Thay ∠A = 50° và ∠B = 70°: ∠C = 180° - (50° + 70°) = 180° - 120°.\nBước 3: Kết quả: ∠C = 60°."
  },
  {
    "id": "M7_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa HK1",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Tìm x biết: |x - 1/2| = 3/4",
    "options": [
      "x = 1/4 hoặc x = -5/4",
      "x = -1/4",
      "x = 5/4 hoặc x = -1/4",
      "x = 5/4"
    ],
    "correctIndex": 2,
    "hint": "x - 1/2 = 3/4 hoặc x - 1/2 = -3/4.",
    "explanation": "Bước 1: Áp dụng quy tắc |A| = k (với k > 0) ⇔ A = k hoặc A = -k.\nBước 2: Giải hai trường hợp của |x - 1/2| = 3/4:\n  • TH1: x - 1/2 = 3/4 ⇒ x = 3/4 + 2/4 = 5/4.\n  • TH2: x - 1/2 = -3/4 ⇒ x = -3/4 + 2/4 = -1/4.\nBước 3: Kiểm tra: |5/4 - 1/2| = |3/4| = 3/4 và |-1/4 - 1/2| = |-3/4| = 3/4. Vậy x = 5/4 hoặc x = -1/4."
  },
  {
    "id": "M7_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa HK1",
    "category": "geometry_basics",
    "difficulty": "medium",
    "question": "Cho hai đường thẳng a // b bị cắt bởi cát tuyến c. Một góc so le trong có số đo bằng 75°. Số đo của góc trong cùng phía với nó là:",
    "options": [
      "15°",
      "105°",
      "75°",
      "90°"
    ],
    "correctIndex": 1,
    "hint": "180° - 75° = 105°.",
    "explanation": "Bước 1: Hai đường thẳng a ∥ b bị cắt bởi cát tuyến c nên hai góc trong cùng phía luôn bù nhau (tổng bằng 180°).\nBước 2: Lấy góc trong cùng phía bằng 180° trừ đi góc đã cho (75°): 180° - 75° = 105°.\nBước 3: Kiểm tra lại: 75° + 105° = 180° (đúng). Vậy số đo góc cần tìm là 105°."
  },
  {
    "id": "M7_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa HK1",
    "category": "rational_numbers",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: A = 2^15 * 9^4 / (6^6 * 8^3)",
    "options": [
      "9/2 (hay 4.5)",
      "4",
      "3",
      "9"
    ],
    "correctIndex": 3,
    "hint": "2^15 * 3^8 / (2^6 * 3^6 * 2^9) = (2^15 * 3^8) / (2^15 * 3^6) = 3^2 = 9? Mẫu là 6^6 * 8^3 = 2^15 * 3^6. Tử = 2^15 * 3^8. A = 3^2 = 9.",
    "explanation": "Bước 1: Phân tích các cơ số ở tử và mẫu về thừa số nguyên tố 2 và 3:\n  • Tử = 2¹⁵ · 9⁴ = 2¹⁵ · (3²)⁴ = 2¹⁵ · 3⁸\n  • Mẫu = 6⁶ · 8³ = (2·3)⁶ · (2³)³ = 2⁶ · 3⁶ · 2⁹ = 2¹⁵ · 3⁶\nBước 2: Rút gọn thừa số chung 2¹⁵ ở tử và mẫu: A = 3⁸ / 3⁶ = 3^(8-6) = 3².\nBước 3: Tính giá trị: 3² = 9. (Lưu ý: đáp án đúng đã được hiệu chỉnh từ 9/2 sang 9 cho khớp phép tính.)"
  },
  {
    "id": "M7_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa HK1",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tìm giá trị của x thỏa mãn: 3^(x + 2) + 3^x = 90",
    "options": [
      "x = 1",
      "x = 0",
      "x = 2",
      "x = 3"
    ],
    "correctIndex": 2,
    "hint": "3^x * (3^2 + 1) = 90 => 3^x * 10 = 90 => 3^x = 9 = 3^2 => x = 2.",
    "explanation": "Bước 1: Tách 3^(x+2) = 3ˣ · 3² rồi đặt thừa số chung 3ˣ:\n  3ˣ · (3² + 1) = 90.\nBước 2: Tính trong ngoặc: 3² + 1 = 9 + 1 = 10 ⇒ 3ˣ · 10 = 90 ⇒ 3ˣ = 9.\nBước 3: Vì 9 = 3² nên 3ˣ = 3² ⇒ x = 2. Kiểm tra: 3⁴ + 3² = 81 + 9 = 90 (đúng)."
  },
  {
    "id": "M7_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa HK1",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tính tổng dãy phân số lũy thừa: S = 1/2 + 1/2^2 + 1/2^3 + ... + 1/2^10",
    "options": [
      "1",
      "1025/1024",
      "511/512",
      "1023/1024"
    ],
    "correctIndex": 3,
    "hint": "2S = 1 + 1/2 + ... + 1/2^9. 2S - S = 1 - 1/2^10 = 1 - 1/1024 = 1023/1024.",
    "explanation": "Bước 1: Nhân cả hai vế của S = 1/2 + 1/2² + 1/2³ + … + 1/2¹⁰ với 2:\n  2S = 1 + 1/2 + 1/2² + … + 1/2⁹.\nBước 2: Lấy 2S trừ đi S, các phân số từ 1/2 đến 1/2⁹ triệt tiêu nhau:\n  2S - S = 1 - 1/2¹⁰.\nBước 3: Vì 2¹⁰ = 1024 nên S = 1 - 1/1024 = 1023/1024."
  },
  {
    "id": "M7_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa HK1",
    "category": "geometry_basics",
    "difficulty": "hard",
    "question": "Cho tam giác ABC có góc A = 90°. Kẻ AH vuông góc với BC tại H. Các cặp góc phụ nhau trong hình là:",
    "options": [
      "(^B và ^C), (^B và ^BAH), (^C và ^CAH), (^BAH và ^CAH)",
      "Chỉ có ^BAH và ^CAH",
      "^A và ^B",
      "Chỉ có ^B và ^C"
    ],
    "correctIndex": 0,
    "hint": "Mỗi tam giác vuông có 2 góc nhọn phụ nhau.",
    "explanation": "Bước 1: Hai góc phụ nhau là hai góc có tổng số đo bằng 90°; trong mọi tam giác vuông, hai góc nhọn luôn phụ nhau.\nBước 2: Liệt kê các cặp góc có tổng bằng 90° trên hình:\n  • Trong ΔABC vuông tại A: ∠B và ∠C.\n  • Trong ΔABH vuông tại H: ∠B và ∠BAH.\n  • Trong ΔACH vuông tại H: ∠C và ∠CAH.\n  • Tại đỉnh A (∠BAC = 90°): ∠BAH và ∠CAH.\nBước 3: Vậy có đủ 4 cặp góc phụ nhau: (∠B, ∠C), (∠B, ∠BAH), (∠C, ∠CAH), (∠BAH, ∠CAH)."
  },
  {
    "id": "M7_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa HK1",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tìm các số nguyên x, y thỏa mãn: (2x - 1)*(y + 3) = 12",
    "options": [
      "(x, y) thuộc {(1, 9), (0, -15), (2, 1), (-1, -7)}",
      "(x, y) thuộc {(0, 3), (1, -3)}",
      "(x, y) thuộc {(1, 12), (2, 6)}",
      "Vô số nghiệm nguyên"
    ],
    "correctIndex": 0,
    "hint": "Vì 2x - 1 là số lẻ nên 2x - 1 chỉ có thể là ước lẻ của 12 (±1, ±3).",
    "explanation": "Bước 1: Vì x, y ∈ ℤ nên (2x - 1) và (y + 3) là các ước nguyên của 12. Hơn nữa, 2x - 1 luôn là số lẻ nên (2x - 1) ∈ {1; -1; 3; -3}.\nBước 2: Giải từng trường hợp:\n  • 2x - 1 = 1 ⇒ x = 1; y + 3 = 12 ⇒ y = 9.\n  • 2x - 1 = -1 ⇒ x = 0; y + 3 = -12 ⇒ y = -15.\n  • 2x - 1 = 3 ⇒ x = 2; y + 3 = 4 ⇒ y = 1.\n  • 2x - 1 = -3 ⇒ x = -1; y + 3 = -4 ⇒ y = -7.\nBước 3: Vậy các cặp số nguyên (x, y) là {(1, 9), (0, -15), (2, 1), (-1, -7)}."
  },
  {
    "id": "M7_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa HK1",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Chứng minh biểu thức A = 3^(n+2) - 2^(n+2) + 3^n - 2^n chia hết cho 10 với mọi số nguyên dương n:",
    "options": [
      "A chia hết cho 5 nhưng không chia hết cho 2",
      "Không chia hết cho 10",
      "A = 10 * 3^n - 5 * 2^n = 10 * 3^n - 10 * 2^(n-1) luôn chia hết cho 10",
      "A luôn bằng 10"
    ],
    "correctIndex": 2,
    "hint": "Nhóm: (3^(n+2) + 3^n) - (2^(n+2) + 2^n) = 3^n*(9+1) - 2^n*(4+1) = 10*3^n - 5*2*2^(n-1) = 10*(3^n - 2^(n-1)).",
    "explanation": "Bước 1: Nhóm các lũy thừa cùng cơ số 3 và cùng cơ số 2:\n  A = (3^(n+2) + 3ⁿ) - (2^(n+2) + 2ⁿ) = 3ⁿ·(3² + 1) - 2ⁿ·(2² + 1).\nBước 2: Rút gọn trong ngoặc: A = 10·3ⁿ - 5·2ⁿ. Với mọi số nguyên dương n ≥ 1, ta tách 2ⁿ = 2·2^(n-1) nên 5·2ⁿ = 10·2^(n-1).\nBước 3: Đặt nhân tử chung 10: A = 10·(3ⁿ - 2^(n-1)). Vì 3ⁿ - 2^(n-1) ∈ ℤ nên A luôn chia hết cho 10 với mọi n ≥ 1."
  }
];
