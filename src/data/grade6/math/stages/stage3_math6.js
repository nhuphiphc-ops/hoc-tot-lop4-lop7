// TOÁN LỚP 6 - CHẶNG 3: CHUẨN CHƯƠNG TRÌNH GDPT 2018
export const STAGE_3_MATH6_QUESTIONS = [
  {
    "id": "M6_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Trong các cách viết sau đây, cách viết nào cho ta một phân số (theo định nghĩa Toán 6)?",
    "options": [
      "−3/5",
      "3/2,5",
      "1,5/2",
      "4/0"
    ],
    "correctIndex": 0,
    "hint": "Phân số a/b phải có tử số a và mẫu số b là các số nguyên, và mẫu số b ≠ 0.",
    "explanation": "Bước 1: Nhớ lại định nghĩa phân số lớp 6: dạng a/b với a, b ∈ ℤ và b ≠ 0.\nBước 2: Loại 4/0 vì mẫu bằng 0; loại 1,5/2 và 3/2,5 vì chứa số không nguyên.\nBước 3: −3/5 có tử là −3 ∈ ℤ và mẫu là 5 ∈ ℤ (5 ≠ 0). Vậy đáp án đúng là −3/5."
  },
  {
    "id": "M6_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Hai phân số a/b và c/d (b, d ≠ 0) bằng nhau khi và chỉ khi:",
    "options": [
      "a · c = b · d",
      "a + d = b + c",
      "a · d = b · c",
      "a − d = b − c"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng quy tắc nhân chéo giữa tử số của phân số này và mẫu số của phân số kia.",
    "explanation": "Bước 1: Hai phân số a/b = c/d được gọi là bằng nhau nếu tích chéo bằng nhau.\nBước 2: Nhân chéo: tử số thứ nhất nhân mẫu số thứ hai bằng mẫu số thứ nhất nhân tử số thứ hai.\nBước 3: Vậy điều kiện là a · d = b · c."
  },
  {
    "id": "M6_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Phân số nào sau đây bằng phân số −2/3?",
    "options": [
      "6/9",
      "−6/9",
      "−4/9",
      "−2/6"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra tích chéo a · d và b · c cho từng phân số.",
    "explanation": "Bước 1: Kiểm tra tích chéo giữa −2/3 và −6/9.\nBước 2: Ta có (−2) · 9 = −18 và 3 · (−6) = −18, hai tích bằng nhau.\nBước 3: Các phân số còn lại đều không cho tích chéo bằng nhau. Vậy đáp án đúng là −6/9."
  },
  {
    "id": "M6_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Tìm số nguyên x biết: x/6 = −5/12.",
    "options": [
      "x = −2",
      "x = −3",
      "x = −2,5 (không tồn tại x ∈ ℤ)",
      "x = 2"
    ],
    "correctIndex": 2,
    "hint": "Nhân chéo: 12 · x = 6 · (−5).",
    "explanation": "Bước 1: Nhân chéo ta được: 12 · x = 6 · (−5) = −30.\nBước 2: Chia cả hai vế cho 12: x = −30/12 = −5/2 = −2,5.\nBước 3: Vì −2,5 không phải số nguyên nên không tồn tại x ∈ ℤ thỏa mãn."
  },
  {
    "id": "M6_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Tìm số nguyên x biết: x/8 = −3/4.",
    "options": [
      "x = 6",
      "x = −6",
      "x = −4",
      "x = −9"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng quy tắc hai phân số bằng nhau: x · 4 = 8 · (−3).",
    "explanation": "Bước 1: Từ x/8 = −3/4, nhân chéo ta được: 4 · x = 8 · (−3) = −24.\nBước 2: Chia hai vế cho 4: x = (−24) : 4 = −6.\nBước 3: Kiểm tra lại: −6/8 = −3/4 (đúng). Vậy x = −6."
  },
  {
    "id": "M6_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Viết phân số 5/(−9) thành phân số bằng nó có mẫu số dương.",
    "options": [
      "−5/9",
      "−9/5",
      "5/9",
      "9/5"
    ],
    "correctIndex": 0,
    "hint": "Nhân cả tử và mẫu của phân số với −1.",
    "explanation": "Bước 1: Để đưa mẫu số âm (−9) thành mẫu số dương, ta nhân cả tử và mẫu với −1.\nBước 2: 5 · (−1) = −5 và (−9) · (−1) = 9.\nBước 3: Vậy 5/(−9) = −5/9."
  },
  {
    "id": "M6_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Số nguyên −7 có thể viết dưới dạng phân số nào sau đây?",
    "options": [
      "7/(−7)",
      "−7/1",
      "1/(−7)",
      "−1/7"
    ],
    "correctIndex": 1,
    "hint": "Mọi số nguyên a đều viết được dưới dạng phân số có mẫu là 1.",
    "explanation": "Bước 1: Mọi số nguyên a đều biểu diễn được thành phân số a/1.\nBước 2: Do đó −7 = −7/1.\nBước 3: Kiểm tra: (−7) : 1 = −7 (đúng). Vậy đáp án là −7/1."
  },
  {
    "id": "M6_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Tìm số nguyên x thỏa mãn: x/4 = 9/x (với x ≠ 0).",
    "options": [
      "x = −6",
      "x = 6 hoặc x = −6",
      "x = 36 hoặc x = −36",
      "x = 6"
    ],
    "correctIndex": 1,
    "hint": "Nhân chéo suy ra x² = 4 · 9 = 36; chú ý cả giá trị âm lẫn dương.",
    "explanation": "Bước 1: Từ x/4 = 9/x, nhân chéo ta được: x · x = 4 · 9, hay x² = 36.\nBước 2: Vì 6² = 36 và (−6)² = 36 nên có hai giá trị của x là 6 và −6.\nBước 3: Cả hai đều khác 0 nên thỏa mãn điều kiện. Vậy x = 6 hoặc x = −6."
  },
  {
    "id": "M6_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Tìm cặp số nguyên (x; y) thỏa mãn: x/3 = 4/y và x + y = 8.",
    "options": [
      "(x = 3; y = 5)",
      "(x = 4; y = 4)",
      "(x = 2; y = 6) hoặc (x = 6; y = 2)",
      "(x = 1; y = 7)"
    ],
    "correctIndex": 2,
    "hint": "Từ x/3 = 4/y suy ra x · y = 12, rồi chọn cặp số có tổng bằng 8.",
    "explanation": "Bước 1: Nhân chéo được x · y = 3 · 4 = 12.\nBước 2: Kết hợp điều kiện x + y = 8, ta kiểm tra các cặp ước của 12 có cùng dấu dương.\nBước 3: Cặp (2; 6) và (6; 2) đều có tích bằng 12 và tổng bằng 8. Vậy đáp án đúng là (2; 6) hoặc (6; 2)."
  },
  {
    "id": "M6_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Có tất cả bao nhiêu phân số có tử số và mẫu số đều là số nguyên dương nhỏ hơn 10 và bằng phân số 2/3?",
    "options": [
      "5 phân số",
      "2 phân số",
      "3 phân số",
      "4 phân số"
    ],
    "correctIndex": 2,
    "hint": "Nhân cả tử và mẫu của 2/3 với 1; 2; 3; 4 và kiểm tra mẫu < 10.",
    "explanation": "Bước 1: Các phân số bằng 2/3 có dạng (2k)/(3k) với k ∈ ℕ*.\nBước 2: Điều kiện tử và mẫu nhỏ hơn 10: 3k < 10 ⇒ k ∈ {1; 2; 3}.\nBước 3: Ta được 3 phân số: 2/3; 4/6 và 6/9 (với k = 4 được 8/12 có mẫu 12 > 10, loại). Vậy có 3 phân số."
  },
  {
    "id": "M6_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Rút gọn phân số −18/24 về dạng phân số tối giản.",
    "options": [
      "−3/4",
      "−9/12",
      "3/4",
      "−6/8"
    ],
    "correctIndex": 0,
    "hint": "Chia cả tử và mẫu cho ƯCLN(18, 24) = 6.",
    "explanation": "Bước 1: Tìm ƯCLN(18, 24) = 6.\nBước 2: Chia cả tử và mẫu cho 6: (−18) : 6 = −3 và 24 : 6 = 4.\nBước 3: Kiểm tra ƯCLN(3, 4) = 1 nên phân số tối giản là −3/4."
  },
  {
    "id": "M6_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Phân số nào sau đây là phân số tối giản?",
    "options": [
      "14/21",
      "12/18",
      "−7/12",
      "−9/15"
    ],
    "correctIndex": 2,
    "hint": "Phân số tối giản có ƯCLN của giá trị tuyệt đối tử số và mẫu số bằng 1.",
    "explanation": "Bước 1: Xét −9/15 (cùng chia hết cho 3), 14/21 (cùng chia hết cho 7), 12/18 (cùng chia hết cho 6) → đều chưa tối giản.\nBước 2: Xét −7/12: 7 là số nguyên tố và 12 không chia hết cho 7 nên ƯCLN(7, 12) = 1.\nBước 3: Vậy −7/12 là phân số tối giản."
  },
  {
    "id": "M6_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Điền số thích hợp vào chỗ trống: −3/5 = ?/20.",
    "options": [
      "12",
      "−9",
      "−15",
      "−12"
    ],
    "correctIndex": 3,
    "hint": "Mẫu tăng từ 5 lên 20 là nhân 4, nên tử cũng nhân 4.",
    "explanation": "Bước 1: Xác định thừa số nhân: 20 : 5 = 4.\nBước 2: Áp dụng tính chất cơ bản của phân số, nhân tử số với 4: (−3) × 4 = −12.\nBước 3: Vậy −3/5 = −12/20."
  },
  {
    "id": "M6_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Rút gọn biểu thức phân số sau: (24 · 5) / (15 · 16).",
    "options": [
      "1/2",
      "3/4",
      "1/3",
      "2/3"
    ],
    "correctIndex": 0,
    "hint": "Rút gọn chéo 24 với 16 (chia 8) và 5 với 15 (chia 5).",
    "explanation": "Bước 1: Tách thừa số chung: (24 · 5) / (15 · 16) = (8 · 3 · 5) / (3 · 5 · 8 · 2).\nBước 2: Triệt tiêu các thừa số chung 8, 3 và 5 ở cả tử và mẫu.\nBước 3: Kết quả tối giản là 1/2."
  },
  {
    "id": "M6_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Đổi 45 phút thành phân số tối giản với đơn vị là giờ.",
    "options": [
      "3/4 giờ",
      "45/100 giờ",
      "4/5 giờ",
      "9/12 giờ"
    ],
    "correctIndex": 0,
    "hint": "1 giờ = 60 phút, sau đó rút gọn phân số 45/60.",
    "explanation": "Bước 1: Viết tỉ lệ theo giờ: 45 phút = 45/60 giờ.\nBước 2: ƯCLN(45, 60) = 15. Chia cả tử và mẫu cho 15: 45 : 15 = 3; 60 : 15 = 4.\nBước 3: Vậy 45 phút = 3/4 giờ."
  },
  {
    "id": "M6_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Rút gọn phân số (−36)/(−48) về phân số tối giản có mẫu dương.",
    "options": [
      "6/8",
      "−3/4",
      "3/4",
      "−6/8"
    ],
    "correctIndex": 2,
    "hint": "Chia cả tử và mẫu cho −12.",
    "explanation": "Bước 1: Hai số cùng dấu âm nên có thể chia cả tử và mẫu cho −1.\nBước 2: 36/48 có ƯCLN(36, 48) = 12. Chia tử và mẫu cho 12: 36 : 12 = 3; 48 : 12 = 4.\nBước 3: Vậy (−36)/(−48) = 3/4."
  },
  {
    "id": "M6_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Phân số nào sau đây KHÔNG bằng phân số −4/7?",
    "options": [
      "−8/14",
      "−16/28",
      "4/(−7)",
      "−12/28"
    ],
    "correctIndex": 3,
    "hint": "Rút gọn từng phân số về tối giản rồi so sánh với −4/7.",
    "explanation": "Bước 1: Rút gọn −8/14 = −4/7; 4/(−7) = −4/7; −16/28 = −4/7.\nBước 2: Rút gọn −12/28 = (−12 : 4) / (28 : 4) = −3/7 ≠ −4/7.\nBước 3: Vậy phân số không bằng −4/7 là −12/28."
  },
  {
    "id": "M6_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Rút gọn phân số: A = (3 · 5 + 3 · 7) / (3 · 18).",
    "options": [
      "2/3",
      "1/3",
      "4/9",
      "1/2"
    ],
    "correctIndex": 0,
    "hint": "Đặt thừa số chung 3 ở tử số trước khi rút gọn.",
    "explanation": "Bước 1: Áp dụng tính chất phân phối ở tử: 3 · (5 + 7) = 3 · 12.\nBước 2: Triệt tiêu thừa số 3 ở cả tử và mẫu: A = 12/18.\nBước 3: Rút gọn 12/18 (chia cả tử và mẫu cho 6): A = 2/3."
  },
  {
    "id": "M6_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Khi cộng thêm 6 vào tử số của phân số 3/7 thì cần cộng thêm bao nhiêu vào mẫu số để giá trị phân số KHÔNG đổi?",
    "options": [
      "7",
      "6",
      "21",
      "14"
    ],
    "correctIndex": 3,
    "hint": "Tử số mới là 3 + 6 = 9 (gấp 3 lần tử cũ), nên mẫu mới cũng phải gấp 3 lần mẫu cũ.",
    "explanation": "Bước 1: Tử số mới là 3 + 6 = 9, gấp 9 : 3 = 3 lần tử số cũ.\nBước 2: Để phân số không đổi, mẫu số mới phải gấp 3 lần mẫu cũ: 7 × 3 = 21.\nBước 3: Số cần cộng thêm vào mẫu số cũ là 21 − 7 = 14."
  },
  {
    "id": "M6_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Tìm số tự nhiên n để phân số (n + 5) / 4 nhận giá trị là một số nguyên lớn hơn 2 và nhỏ hơn 5.",
    "options": [
      "n = 7",
      "n ∈ {3; 7; 11}",
      "n ∈ {7; 11}",
      "n ∈ {7; 11; 15}"
    ],
    "correctIndex": 2,
    "hint": "Phân số nhận giá trị 3 hoặc 4.",
    "explanation": "Bước 1: Các số nguyên lớn hơn 2 và nhỏ hơn 5 là 3 và 4.\nBước 2: Trường hợp 1: (n + 5)/4 = 3 ⇒ n + 5 = 12 ⇒ n = 7.\nBước 3: Trường hợp 2: (n + 5)/4 = 4 ⇒ n + 5 = 16 ⇒ n = 11. Vậy n ∈ {7; 11}."
  },
  {
    "id": "M6_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Mẫu số chung nhỏ nhất (dương) của hai phân số 3/8 và 5/12 là:",
    "options": [
      "12",
      "96",
      "48",
      "24"
    ],
    "correctIndex": 3,
    "hint": "Mẫu số chung nhỏ nhất chính là BCNN(8, 12).",
    "explanation": "Bước 1: Phân tích hai mẫu ra thừa số nguyên tố: 8 = 2³ và 12 = 2² · 3.\nBước 2: Tính BCNN(8, 12) = 2³ · 3 = 8 · 3 = 24.\nBước 3: Vậy mẫu số chung nhỏ nhất là 24."
  },
  {
    "id": "M6_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "So sánh hai phân số: −3/7 và −5/7.",
    "options": [
      "−3/7 = −5/7",
      "−3/7 < −5/7",
      "−3/7 > −5/7",
      "Không so sánh được"
    ],
    "correctIndex": 2,
    "hint": "Hai phân số cùng mẫu dương: phân số nào có tử lớn hơn thì lớn hơn.",
    "explanation": "Bước 1: Hai phân số có cùng mẫu dương 7.\nBước 2: So sánh hai tử số: vì −3 > −5 nên −3/7 > −5/7.\nBước 3: Vậy đáp án đúng là −3/7 > −5/7."
  },
  {
    "id": "M6_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Trong các phân số sau, phân số nào lớn hơn 0?",
    "options": [
      "4/(−9)",
      "−4/(−9)",
      "−4/9",
      "0/5"
    ],
    "correctIndex": 1,
    "hint": "Phân số có tử và mẫu cùng dấu thì lớn hơn 0.",
    "explanation": "Bước 1: Phân số −4/9 và 4/(−9) có tử và mẫu trái dấu nên đều nhỏ hơn 0.\nBước 2: Phân số 0/5 = 0.\nBước 3: Phân số −4/(−9) = 4/9 > 0 (vì tử và mẫu cùng dấu âm). Vậy đáp án đúng là −4/(−9)."
  },
  {
    "id": "M6_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "So sánh hai phân số −2/5 và −3/8.",
    "options": [
      "−3/8 < −2/5",
      "−2/5 < −3/8",
      "−2/5 > −3/8",
      "−2/5 = −3/8"
    ],
    "correctIndex": 1,
    "hint": "Quy đồng với mẫu số chung là 40.",
    "explanation": "Bước 1: Mẫu số chung của 5 và 8 là BCNN(5, 8) = 40.\nBước 2: Quy đồng: −2/5 = −16/40 và −3/8 = −15/40.\nBước 3: Vì −16 < −15 nên −16/40 < −15/40, suy ra −2/5 < −3/8."
  },
  {
    "id": "M6_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Mẫu số chung nhỏ nhất của ba phân số 1/6; −5/9 và 7/12 là:",
    "options": [
      "108",
      "36",
      "18",
      "72"
    ],
    "correctIndex": 1,
    "hint": "Tính BCNN(6, 9, 12).",
    "explanation": "Bước 1: Phân tích: 6 = 2 · 3; 9 = 3²; 12 = 2² · 3.\nBước 2: BCNN(6, 9, 12) = 2² · 3² = 4 · 9 = 36.\nBước 3: Vậy mẫu số chung nhỏ nhất là 36."
  },
  {
    "id": "M6_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Sắp xếp các phân số sau theo thứ tự tăng dần: 3/4; −1/2; 0; 2/3.",
    "options": [
      "3/4; 2/3; 0; −1/2",
      "−1/2; 0; 2/3; 3/4",
      "0; −1/2; 2/3; 3/4",
      "−1/2; 0; 3/4; 2/3"
    ],
    "correctIndex": 1,
    "hint": "Số âm < 0 < số dương; so sánh 2/3 và 3/4 bằng cách quy đồng mẫu 12.",
    "explanation": "Bước 1: Tách số âm (−1/2), số 0 và nhóm số dương (2/3; 3/4).\nBước 2: Quy đồng mẫu 12 cho hai số dương: 2/3 = 8/12 và 3/4 = 9/12 ⇒ 8/12 < 9/12 nên 2/3 < 3/4.\nBước 3: Thứ tự tăng dần: −1/2; 0; 2/3; 3/4."
  },
  {
    "id": "M6_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Hai bạn An và Bình cùng đọc một cuốn sách như nhau. An đọc được 5/8 cuốn sách, Bình đọc được 7/12 cuốn sách. Hỏi ai đọc được nhiều hơn?",
    "options": [
      "Không xác định được",
      "Bình đọc nhiều hơn",
      "An đọc nhiều hơn",
      "Hai bạn đọc bằng nhau"
    ],
    "correctIndex": 2,
    "hint": "Quy đồng 5/8 và 7/12 về mẫu chung 24.",
    "explanation": "Bước 1: Tìm BCNN(8, 12) = 24.\nBước 2: Quy đồng: An đọc 5/8 = 15/24; Bình đọc 7/12 = 14/24.\nBước 3: Vì 15/24 > 14/24 nên An đọc được nhiều hơn Bình."
  },
  {
    "id": "M6_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "So sánh hai phân số sau bằng cách dùng phân số trung gian 1: 2024/2025 và 2026/2025.",
    "options": [
      "2024/2025 < 2026/2025",
      "Không thể so sánh",
      "2024/2025 > 2026/2025",
      "2024/2025 = 2026/2025"
    ],
    "correctIndex": 0,
    "hint": "So sánh từng phân số với 1.",
    "explanation": "Bước 1: Xét phân số thứ nhất: tử 2024 < mẫu 2025 nên 2024/2025 < 1.\nBước 2: Xét phân số thứ hai: tử 2026 > mẫu 2025 nên 2026/2025 > 1.\nBước 3: Theo tính chất bắc cầu: 2024/2025 < 1 < 2026/2025."
  },
  {
    "id": "M6_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Tìm tất cả các số nguyên x thỏa mãn: −5/6 < x/6 < 1/3.",
    "options": [
      "{−5; −4; −3; −2; −1; 0; 1}",
      "{−4; −3; −2; −1; 0; 1}",
      "{−4; −3; −2; −1; 0}",
      "{−3; −2; −1; 0; 1}"
    ],
    "correctIndex": 1,
    "hint": "Quy đồng 1/3 = 2/6 rồi tìm các số nguyên x giữa −5 và 2.",
    "explanation": "Bước 1: Quy đồng 1/3 = 2/6, bất đẳng thức trở thành: −5/6 < x/6 < 2/6.\nBước 2: Vì cùng mẫu dương 6 nên −5 < x < 2.\nBước 3: Các số nguyên x thỏa mãn là −4; −3; −2; −1; 0; 1."
  },
  {
    "id": "M6_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "So sánh hai phân số dương có cùng hiệu (mẫu − tử = 1): 99/100 và 100/101.",
    "options": [
      "Chưa đủ dữ kiện",
      "99/100 = 100/101",
      "99/100 < 100/101",
      "99/100 > 100/101"
    ],
    "correctIndex": 2,
    "hint": "Tính phần bù đến 1 của từng phân số: 1 − 99/100 và 1 − 100/101.",
    "explanation": "Bước 1: Tính phần bù tới 1: 1 − 99/100 = 1/100 và 1 − 100/101 = 1/101.\nBước 2: So sánh hai phần bù: vì 100 < 101 nên 1/100 > 1/101.\nBước 3: Phân số nào có phần bù lớn hơn thì phân số đó nhỏ hơn, do đó 99/100 < 100/101."
  },
  {
    "id": "M6_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng trừ phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Tính tổng: −3/8 + 5/8.",
    "options": [
      "2/16",
      "−1/4",
      "1",
      "1/4"
    ],
    "correctIndex": 3,
    "hint": "Hai phân số cùng mẫu: cộng tử, giữ nguyên mẫu, sau đó rút gọn.",
    "explanation": "Bước 1: Cộng hai tử số, giữ nguyên mẫu số 8: (−3 + 5)/8 = 2/8.\nBước 2: Rút gọn phân số 2/8 bằng cách chia cả tử và mẫu cho 2.\nBước 3: Ta được kết quả tối giản là 1/4."
  },
  {
    "id": "M6_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng trừ phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Số đối của phân số −4/9 là:",
    "options": [
      "9/4",
      "−9/4",
      "−4/9",
      "4/9"
    ],
    "correctIndex": 3,
    "hint": "Hai phân số đối nhau có tổng bằng 0.",
    "explanation": "Bước 1: Số đối của phân số a/b là −(a/b).\nBước 2: Với phân số −4/9, số đối là 4/9.\nBước 3: Kiểm tra: (−4/9) + 4/9 = 0 (đúng). Vậy đáp án là 4/9."
  },
  {
    "id": "M6_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng trừ phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Tính hiệu: 7/10 − 3/10.",
    "options": [
      "3/5",
      "1",
      "2/5",
      "4/0"
    ],
    "correctIndex": 2,
    "hint": "Trừ hai tử số, giữ nguyên mẫu 10 rồi rút gọn.",
    "explanation": "Bước 1: Thực hiện phép trừ tử số: (7 − 3)/10 = 4/10.\nBước 2: Rút gọn 4/10 bằng cách chia cả tử và mẫu cho 2.\nBước 3: Kết quả tối giản là 2/5."
  },
  {
    "id": "M6_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng trừ phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Tính tổng: 1/4 + (−5/6).",
    "options": [
      "−7/12",
      "−1/12",
      "7/12",
      "−4/10"
    ],
    "correctIndex": 0,
    "hint": "Quy đồng hai phân số về mẫu số chung là 12.",
    "explanation": "Bước 1: BCNN(4, 6) = 12. Quy đồng: 1/4 = 3/12 và −5/6 = −10/12.\nBước 2: Cộng hai tử số: (3 + (−10))/12 = −7/12.\nBước 3: Phân số −7/12 đã tối giản. Vậy kết quả là −7/12."
  },
  {
    "id": "M6_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng trừ phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Tính hiệu: 2/3 − (−1/6).",
    "options": [
      "1/6",
      "5/6",
      "1/2",
      "3/6"
    ],
    "correctIndex": 1,
    "hint": "Trừ một phân số bằng cộng với số đối của nó.",
    "explanation": "Bước 1: Đổi sang phép cộng: 2/3 − (−1/6) = 2/3 + 1/6.\nBước 2: Quy đồng mẫu chung 6: 2/3 = 4/6.\nBước 3: Cộng tử số: 4/6 + 1/6 = 5/6."
  },
  {
    "id": "M6_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng trừ phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Tính nhanh giá trị biểu thức: (3/7 + 5/11) + (4/7 + 6/11).",
    "options": [
      "3",
      "2",
      "14/18",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Nhóm các phân số cùng mẫu số lại với nhau.",
    "explanation": "Bước 1: Áp dụng tính chất giao hoán và kết hợp: (3/7 + 4/7) + (5/11 + 6/11).\nBước 2: Tính từng nhóm: 3/7 + 4/7 = 7/7 = 1 và 5/11 + 6/11 = 11/11 = 1.\nBước 3: Cộng lại: 1 + 1 = 2."
  },
  {
    "id": "M6_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng trừ phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Tìm x biết: x + 2/5 = 1/2.",
    "options": [
      "x = 9/10",
      "x = 1/3",
      "x = 1/10",
      "x = −1/10"
    ],
    "correctIndex": 2,
    "hint": "x = 1/2 − 2/5, quy đồng mẫu số chung là 10.",
    "explanation": "Bước 1: Từ x + 2/5 = 1/2, suy ra x = 1/2 − 2/5.\nBước 2: Quy đồng mẫu 10: 1/2 = 5/10 và 2/5 = 4/10.\nBước 3: Trừ tử số: x = 5/10 − 4/10 = 1/10."
  },
  {
    "id": "M6_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng trừ phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Một người đi bộ ngày thứ nhất được 2/5 quãng đường, ngày thứ hai đi thêm 1/3 quãng đường. Hỏi người đó còn phải đi tiếp bao nhiêu phần quãng đường nữa?",
    "options": [
      "7/15 quãng đường",
      "4/15 quãng đường",
      "11/15 quãng đường",
      "1/5 quãng đường"
    ],
    "correctIndex": 1,
    "hint": "Coi cả quãng đường là 1, lấy 1 trừ tổng 2/5 + 1/3.",
    "explanation": "Bước 1: Tổng phần quãng đường đi trong 2 ngày: 2/5 + 1/3 = 6/15 + 5/15 = 11/15.\nBước 2: Phần quãng đường còn lại: 1 − 11/15 = 15/15 − 11/15 = 4/15.\nBước 3: Vậy người đó còn phải đi 4/15 quãng đường."
  },
  {
    "id": "M6_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng trừ phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Tính nhanh giá trị biểu thức: B = −5/9 + 8/15 + (−4/9) + 7/15 + 1/2.",
    "options": [
      "−1/2",
      "3/2",
      "0",
      "1/2"
    ],
    "correctIndex": 3,
    "hint": "Nhóm các phân số cùng mẫu 9 và cùng mẫu 15 trước.",
    "explanation": "Bước 1: Nhóm cùng mẫu: (−5/9 + (−4/9)) + (8/15 + 7/15) + 1/2.\nBước 2: Tính từng nhóm: −9/9 = −1 và 15/15 = 1.\nBước 3: Cộng lại: (−1) + 1 + 1/2 = 0 + 1/2 = 1/2."
  },
  {
    "id": "M6_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng trừ phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Tính tổng dãy phân số sau: S = 1/(1 · 2) + 1/(2 · 3) + 1/(3 · 4) + ... + 1/(9 · 10).",
    "options": [
      "4/5",
      "1/10",
      "10/9",
      "9/10"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức tách: 1/(n(n + 1)) = 1/n − 1/(n + 1).",
    "explanation": "Bước 1: Tách từng phân số: S = (1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + ... + (1/9 − 1/10).\nBước 2: Triệt tiêu liên tiếp các cặp số đối (−1/2 + 1/2), (−1/3 + 1/3), ..., (−1/9 + 1/9).\nBước 3: Chỉ còn lại số đầu và số cuối: S = 1 − 1/10 = 9/10."
  },
  {
    "id": "M6_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân chia phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Số nghịch đảo của phân số −3/7 là:",
    "options": [
      "7/3",
      "3/7",
      "−3/7",
      "−7/3"
    ],
    "correctIndex": 3,
    "hint": "Tích của một phân số khác 0 với số nghịch đảo của nó luôn bằng 1.",
    "explanation": "Bước 1: Số nghịch đảo của a/b (a, b ≠ 0) là b/a.\nBước 2: Đảo ngược tử và mẫu của −3/7 ta được −7/3 (giữ nguyên dấu âm).\nBước 3: Kiểm tra: (−3/7) · (−7/3) = 21/21 = 1 (đúng). Vậy số nghịch đảo là −7/3."
  },
  {
    "id": "M6_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân chia phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Tính tích: (−4/9) · (3/8).",
    "options": [
      "−1/3",
      "−1/6",
      "1/6",
      "−12/17"
    ],
    "correctIndex": 1,
    "hint": "Rút gọn chéo −4 với 8 và 3 với 9 trước khi nhân.",
    "explanation": "Bước 1: Nhân tử với tử, mẫu với mẫu: (−4 · 3) / (9 · 8) = −12/72.\nBước 2: Chia cả tử và mẫu cho ƯCLN(12, 72) = 12.\nBước 3: Ta được kết quả tối giản là −1/6."
  },
  {
    "id": "M6_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân chia phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Tính thương: (5/6) : (10/3).",
    "options": [
      "1/2",
      "4",
      "50/18",
      "1/4"
    ],
    "correctIndex": 3,
    "hint": "Chia cho một phân số là nhân với số nghịch đảo của phân số đó.",
    "explanation": "Bước 1: Đổi sang phép nhân nghịch đảo: (5/6) : (10/3) = (5/6) · (3/10).\nBước 2: Nhân tử và mẫu: (5 · 3) / (6 · 10) = 15/60.\nBước 3: Rút gọn chia cả tử và mẫu cho 15: 15/60 = 1/4."
  },
  {
    "id": "M6_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân chia phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Tính nhanh giá trị biểu thức: (5/9) · (7/13) + (5/9) · (6/13).",
    "options": [
      "1",
      "5/9",
      "10/9",
      "5/13"
    ],
    "correctIndex": 1,
    "hint": "Đưa thừa số chung 5/9 ra ngoài ngoặc.",
    "explanation": "Bước 1: Áp dụng tính chất phân phối: (5/9) · (7/13 + 6/13).\nBước 2: Tính trong ngoặc: 7/13 + 6/13 = 13/13 = 1.\nBước 3: Nhân lại: (5/9) · 1 = 5/9."
  },
  {
    "id": "M6_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân chia phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Tìm x biết: (3/4) · x = −9/8.",
    "options": [
      "x = −2/3",
      "x = −3/2",
      "x = −27/32",
      "x = 3/2"
    ],
    "correctIndex": 1,
    "hint": "Lấy tích chia cho thừa số 3/4 (tức nhân với 4/3).",
    "explanation": "Bước 1: Chia hai vế cho 3/4: x = (−9/8) : (3/4) = (−9/8) · (4/3).\nBước 2: Nhân và rút gọn: (−9 · 4) / (8 · 3) = −36/24.\nBước 3: Rút gọn chia cả tử và mẫu cho 12: x = −3/2."
  },
  {
    "id": "M6_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân chia phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Một mảnh vườn hình chữ nhật có chiều dài 5/2 m và chiều rộng 8/5 m. Diện tích mảnh vườn đó là:",
    "options": [
      "2 m²",
      "4 m²",
      "41/10 m²",
      "8 m²"
    ],
    "correctIndex": 1,
    "hint": "Diện tích = chiều dài × chiều rộng.",
    "explanation": "Bước 1: Áp dụng công thức diện tích hình chữ nhật: S = (5/2) · (8/5).\nBước 2: Rút gọn thừa số 5 ở tử và mẫu: S = 8/2 = 4.\nBước 3: Vậy diện tích mảnh vườn là 4 m²."
  },
  {
    "id": "M6_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân chia phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: (−2/3)² · (9/4).",
    "options": [
      "3/2",
      "−3/2",
      "−1",
      "1"
    ],
    "correctIndex": 3,
    "hint": "Bình phương một phân số âm luôn cho kết quả dương.",
    "explanation": "Bước 1: Tính lũy thừa: (−2/3)² = (−2/3) · (−2/3) = 4/9.\nBước 2: Nhân với phân số nghịch đảo 9/4: (4/9) · (9/4) = 36/36.\nBước 3: Rút gọn được 1."
  },
  {
    "id": "M6_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân chia phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Tính giá trị biểu thức: C = (2/3) : (4/9) − (1/2) · (5/3).",
    "options": [
      "2/3",
      "1/6",
      "1/2",
      "5/6"
    ],
    "correctIndex": 0,
    "hint": "Thực hiện phép chia và phép nhân trước, rồi mới trừ.",
    "explanation": "Bước 1: Tính phép chia: (2/3) : (4/9) = (2/3) · (9/4) = 18/12 = 3/2.\nBước 2: Tính phép nhân: (1/2) · (5/3) = 5/6.\nBước 3: Quy đồng mẫu 6 rồi trừ: 3/2 − 5/6 = 9/6 − 5/6 = 4/6 = 2/3."
  },
  {
    "id": "M6_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân chia phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Tìm x biết: (2/5) : x = −4/15.",
    "options": [
      "x = −8/75",
      "x = 3/2",
      "x = −3/2",
      "x = −2/3"
    ],
    "correctIndex": 2,
    "hint": "Số chia x bằng số bị chia (2/5) chia cho thương (−4/15).",
    "explanation": "Bước 1: Tìm số chia: x = (2/5) : (−4/15) = (2/5) · (−15/4).\nBước 2: Nhân tử và mẫu: (2 · (−15)) / (5 · 4) = −30/20.\nBước 3: Rút gọn chia cho 10: x = −3/2."
  },
  {
    "id": "M6_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân chia phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Tính tích dãy phân số sau: P = (1 − 1/2) · (1 − 1/3) · (1 − 1/4) · ... · (1 − 1/20).",
    "options": [
      "1/10",
      "1/20",
      "1/19",
      "19/20"
    ],
    "correctIndex": 1,
    "hint": "Viết từng ngoặc thành một phân số rồi rút gọn chéo tử với mẫu.",
    "explanation": "Bước 1: Tính trong mỗi ngoặc: 1 − 1/2 = 1/2; 1 − 1/3 = 2/3; 1 − 1/4 = 3/4; ...; 1 − 1/20 = 19/20.\nBước 2: Lập tích: P = (1/2) · (2/3) · (3/4) · ... · (19/20).\nBước 3: Triệt tiêu chéo các số 2, 3, 4, ..., 19 ở mẫu và tử kế tiếp, ta còn lại P = 1/20."
  },
  {
    "id": "M6_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Viết hỗn số 2 3/4 (hai và ba phần tư) dưới dạng phân số.",
    "options": [
      "14/4",
      "6/4",
      "9/4",
      "11/4"
    ],
    "correctIndex": 3,
    "hint": "Lấy phần nguyên nhân mẫu số rồi cộng với tử số, giữ nguyên mẫu.",
    "explanation": "Bước 1: Áp dụng quy tắc đổi hỗn số dương sang phân số: (phần nguyên × mẫu + tử) / mẫu.\nBước 2: Tính tử số: 2 × 4 + 3 = 8 + 3 = 11.\nBước 3: Giữ nguyên mẫu 4, ta được 11/4."
  },
  {
    "id": "M6_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Viết phân số 17/5 dưới dạng hỗn số.",
    "options": [
      "3 2/5",
      "2 7/5",
      "4 2/5",
      "3 3/5"
    ],
    "correctIndex": 0,
    "hint": "Chia 17 cho 5: thương là phần nguyên, số dư là tử số.",
    "explanation": "Bước 1: Thực hiện phép chia có dư: 17 : 5 = 3 dư 2 (vì 3 × 5 = 15).\nBước 2: Phần nguyên là 3, tử số là 2, giữ nguyên mẫu số 5.\nBước 3: Vậy 17/5 = 3 2/5."
  },
  {
    "id": "M6_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán phân số",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Tìm giá trị của 3/5 của 40.",
    "options": [
      "15",
      "20",
      "24",
      "32"
    ],
    "correctIndex": 2,
    "hint": "Muốn tìm m/n của số a, ta tính a · (m/n).",
    "explanation": "Bước 1: Áp dụng bài toán tìm giá trị phân số của một số cho trước: 40 × (3/5).\nBước 2: Tính 40 : 5 = 8, rồi 8 × 3 = 24.\nBước 3: Vậy 3/5 của 40 là 24."
  },
  {
    "id": "M6_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Tìm một số biết 2/3 của số đó bằng 18.",
    "options": [
      "24",
      "27",
      "12",
      "36"
    ],
    "correctIndex": 1,
    "hint": "Muốn tìm một số biết m/n của nó bằng b, ta tính b : (m/n).",
    "explanation": "Bước 1: Áp dụng bài toán tìm một số khi biết giá trị phân số của nó: x = 18 : (2/3).\nBước 2: Chuyển thành phép nhân nghịch đảo: x = 18 × (3/2).\nBước 3: Tính 18 : 2 = 9, rồi 9 × 3 = 27. Vậy số cần tìm là 27."
  },
  {
    "id": "M6_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Lớp 6A có 45 học sinh, trong đó 2/9 số học sinh đạt loại Giỏi. Hỏi lớp 6A có bao nhiêu học sinh Giỏi?",
    "options": [
      "9 học sinh",
      "12 học sinh",
      "15 học sinh",
      "10 học sinh"
    ],
    "correctIndex": 3,
    "hint": "Tính 2/9 của 45.",
    "explanation": "Bước 1: Số học sinh Giỏi là 2/9 của 45, tức là 45 × (2/9).\nBước 2: Tính 45 : 9 = 5.\nBước 3: Nhân với 2: 5 × 2 = 10 học sinh."
  },
  {
    "id": "M6_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Tính giá trị của tổng hai hỗn số: 1 2/3 + 2 1/6.",
    "options": [
      "3 3/9",
      "3 1/2",
      "4 1/6",
      "3 5/6"
    ],
    "correctIndex": 3,
    "hint": "Cộng phần nguyên với nhau và cộng phần phân số với nhau.",
    "explanation": "Bước 1: Đổi phần phân số về cùng mẫu 6: 2/3 = 4/6.\nBước 2: Cộng phần nguyên: 1 + 2 = 3; cộng phần phân số: 4/6 + 1/6 = 5/6.\nBước 3: Ghép lại được 3 5/6."
  },
  {
    "id": "M6_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán phân số",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Bác Ba thu hoạch được 3/4 số cam trong vườn là 60 kg. Hỏi cả vườn có tất cả bao nhiêu ki-lô-gam cam?",
    "options": [
      "45 kg",
      "75 kg",
      "90 kg",
      "80 kg"
    ],
    "correctIndex": 3,
    "hint": "Lấy 60 chia cho 3/4.",
    "explanation": "Bước 1: Tổng số cam trong vườn là: 60 : (3/4).\nBước 2: Tính 60 × (4/3) = (60 : 3) × 4 = 20 × 4 = 80.\nBước 3: Vậy cả vườn có tất cả 80 kg cam."
  },
  {
    "id": "M6_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Một cửa hàng bán 3/7 tấm vải thì còn lại 28 m vải. Hỏi ban đầu tấm vải dài bao nhiêu mét?",
    "options": [
      "49 m",
      "12 m",
      "42 m",
      "65 m"
    ],
    "correctIndex": 0,
    "hint": "28 m ứng với 1 − 3/7 = 4/7 chiều dài ban đầu của tấm vải.",
    "explanation": "Bước 1: Phân số chỉ phần vải còn lại: 1 − 3/7 = 4/7 (tấm vải).\nBước 2: Vì 4/7 tấm vải dài 28 m nên chiều dài ban đầu là: 28 : (4/7) = 28 × (7/4).\nBước 3: Tính (28 : 4) × 7 = 7 × 7 = 49 (m)."
  },
  {
    "id": "M6_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Lan đọc một cuốn sách dày 120 trang trong 3 ngày. Ngày thứ nhất đọc 1/3 số trang, ngày thứ hai đọc 2/5 số trang còn lại. Hỏi ngày thứ ba Lan đọc bao nhiêu trang?",
    "options": [
      "40 trang",
      "32 trang",
      "48 trang",
      "52 trang"
    ],
    "correctIndex": 2,
    "hint": "Chú ý cụm từ \"2/5 số trang CÒN LẠI\" sau ngày thứ nhất!",
    "explanation": "Bước 1: Ngày thứ nhất Lan đọc: 120 × (1/3) = 40 (trang). Còn lại: 120 − 40 = 80 (trang).\nBước 2: Ngày thứ hai Lan đọc: 80 × (2/5) = 32 (trang).\nBước 3: Ngày thứ ba Lan đọc: 80 − 32 = 48 (trang)."
  },
  {
    "id": "M6_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Bài toán phân số",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Tính giá trị biểu thức: 3 1/2 × 1 1/7 − 1 1/2.",
    "options": [
      "2 1/2",
      "3 1/2",
      "3",
      "2"
    ],
    "correctIndex": 0,
    "hint": "Đổi các hỗn số sang phân số trước khi thực hiện phép nhân.",
    "explanation": "Bước 1: Đổi sang phân số: 3 1/2 = 7/2; 1 1/7 = 8/7; 1 1/2 = 3/2.\nBước 2: Thực hiện phép nhân: (7/2) × (8/7) = 8/2 = 4.\nBước 3: Thực hiện phép trừ: 4 − 3/2 = 8/2 − 3/2 = 5/2 = 2 1/2."
  },
  {
    "id": "M6_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Số thập phân",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Làm tròn số thập phân 3,748 đến hàng phần mười (chữ số thập phân thứ nhất).",
    "options": [
      "3,8",
      "4,0",
      "3,7",
      "3,75"
    ],
    "correctIndex": 2,
    "hint": "Nhìn vào chữ số ở hàng phần trăm (chữ số 4 < 5).",
    "explanation": "Bước 1: Chữ số hàng phần mười là 7; chữ số ngay bên phải (hàng phần trăm) là 4.\nBước 2: Vì 4 < 5 nên giữ nguyên chữ số hàng phần mười và bỏ các chữ số phía sau.\nBước 3: Vậy kết quả làm tròn là 3,7."
  },
  {
    "id": "M6_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Số thập phân",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Tính: (−2,5) + 4,2.",
    "options": [
      "6,7",
      "−6,7",
      "1,7",
      "−1,7"
    ],
    "correctIndex": 2,
    "hint": "Cộng hai số thập phân khác dấu tương tự như số nguyên.",
    "explanation": "Bước 1: Hai số −2,5 và 4,2 khác dấu, trong đó 4,2 > 2,5.\nBước 2: Lấy 4,2 − 2,5 = 1,7.\nBước 3: Mang dấu dương của 4,2, kết quả là 1,7."
  },
  {
    "id": "M6_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Số thập phân",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Đổi phân số thập phân −35/100 ra số thập phân.",
    "options": [
      "−3,5",
      "−35,0",
      "−0,35",
      "−0,035"
    ],
    "correctIndex": 2,
    "hint": "Mẫu 100 có 2 chữ số 0 nên dịch dấu phẩy sang trái 2 chữ số.",
    "explanation": "Bước 1: Phân số thập phân có mẫu là 100 ứng với 2 chữ số sau dấu phẩy.\nBước 2: Chuyển −35/100 thành số thập phân −0,35.\nBước 3: Vậy đáp án đúng là −0,35."
  },
  {
    "id": "M6_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Số thập phân",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Tính tích: (−1,5) × (−0,4).",
    "options": [
      "0,6",
      "6",
      "−0,6",
      "0,06"
    ],
    "correctIndex": 0,
    "hint": "Hai số cùng dấu âm nên tích mang dấu dương.",
    "explanation": "Bước 1: Hai số cùng dấu âm nên kết quả dương.\nBước 2: Nhân phần số tự nhiên: 15 × 4 = 60. Tổng cộng có 1 + 1 = 2 chữ số sau dấu phẩy.\nBước 3: Đặt dấu phẩy ta được 0,60 = 0,6."
  },
  {
    "id": "M6_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Số thập phân",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Tính thương: 7,2 : (−0,8).",
    "options": [
      "9",
      "−9",
      "−90",
      "−0,9"
    ],
    "correctIndex": 1,
    "hint": "Chuyển thành 72 : (−8).",
    "explanation": "Bước 1: Nhân cả số bị chia và số chia với 10: 72 : (−8).\nBước 2: Hai số khác dấu nên thương mang dấu âm.\nBước 3: Tính 72 : 8 = 9, kết quả là −9."
  },
  {
    "id": "M6_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Số thập phân",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Làm tròn số 48 672 đến hàng trăm.",
    "options": [
      "49 000",
      "48 700",
      "48 600",
      "48 670"
    ],
    "correctIndex": 1,
    "hint": "Nhìn chữ số hàng chục (7 ≥ 5) để quyết định làm tròn lên hay xuống.",
    "explanation": "Bước 1: Chữ số hàng trăm là 6; chữ số ngay bên phải (hàng chục) là 7.\nBước 2: Vì 7 ≥ 5 nên ta cộng thêm 1 vào hàng trăm (6 + 1 = 7) và thay các chữ số hàng chục, đơn vị bằng 0.\nBước 3: Vậy kết quả làm tròn là 48 700."
  },
  {
    "id": "M6_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Số thập phân",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Tính nhanh giá trị biểu thức: 3,45 × 6,8 + 3,45 × 3,2.",
    "options": [
      "3,45",
      "34,5",
      "345",
      "34,05"
    ],
    "correctIndex": 1,
    "hint": "Đưa thừa số chung 3,45 ra ngoài ngoặc.",
    "explanation": "Bước 1: Áp dụng tính chất phân phối: 3,45 × (6,8 + 3,2).\nBước 2: Tính trong ngoặc: 6,8 + 3,2 = 10.\nBước 3: Nhân lại: 3,45 × 10 = 34,5."
  },
  {
    "id": "M6_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Số thập phân",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Mẹ mua 2,5 kg thịt giá 120 000 đồng/kg và 1,5 kg rau giá 20 000 đồng/kg. Tổng số tiền mẹ phải trả là:",
    "options": [
      "300 000 đồng",
      "330 000 đồng",
      "350 000 đồng",
      "320 000 đồng"
    ],
    "correctIndex": 1,
    "hint": "Tính riêng tiền thịt và tiền rau rồi cộng lại.",
    "explanation": "Bước 1: Tiền mua thịt: 2,5 × 120 000 = 300 000 (đồng).\nBước 2: Tiền mua rau: 1,5 × 20 000 = 30 000 (đồng).\nBước 3: Tổng số tiền mẹ phải trả: 300 000 + 30 000 = 330 000 (đồng)."
  },
  {
    "id": "M6_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Số thập phân",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Tìm x biết: 2,4 × x − 1,8 = 3,0.",
    "options": [
      "x = 0,5",
      "x = 2",
      "x = 2,5",
      "x = 1,5"
    ],
    "correctIndex": 1,
    "hint": "Chuyển −1,8 sang phải thành +1,8 trước.",
    "explanation": "Bước 1: Tính 2,4 × x = 3,0 + 1,8 = 4,8.\nBước 2: Chia cả hai vế cho 2,4: x = 4,8 : 2,4.\nBước 3: Thực hiện phép chia: 48 : 24 = 2. Vậy x = 2."
  },
  {
    "id": "M6_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Số thập phân",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Sắp xếp các số thập phân sau theo thứ tự giảm dần: −1,25; 0,5; −1,2; 0,48.",
    "options": [
      "0,5; 0,48; −1,2; −1,25",
      "−1,25; −1,2; 0,48; 0,5",
      "0,5; 0,48; −1,25; −1,2",
      "0,48; 0,5; −1,2; −1,25"
    ],
    "correctIndex": 0,
    "hint": "Với hai số âm, số nào có phần dương càng lớn thì càng nhỏ.",
    "explanation": "Bước 1: Tách số dương (0,5; 0,48) và số âm (−1,2; −1,25). Mọi số dương đều lớn hơn số âm.\nBước 2: So sánh nhóm dương: 0,50 > 0,48. So sánh nhóm âm: vì 1,20 < 1,25 nên −1,2 > −1,25.\nBước 3: Ghép theo thứ tự giảm dần: 0,5; 0,48; −1,2; −1,25."
  },
  {
    "id": "M6_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ số phần trăm",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Tỉ số phần trăm của 12 và 40 là:",
    "options": [
      "30%",
      "35%",
      "25%",
      "40%"
    ],
    "correctIndex": 0,
    "hint": "Công thức: (a / b) × 100%.",
    "explanation": "Bước 1: Lập tỉ số: 12 : 40 = 0,3.\nBước 2: Nhân với 100 và gắn kí hiệu %: 0,3 × 100% = 30%.\nBước 3: Vậy tỉ số phần trăm của 12 và 40 là 30%."
  },
  {
    "id": "M6_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ số phần trăm",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Tính 25% của 200.",
    "options": [
      "50",
      "25",
      "80",
      "40"
    ],
    "correctIndex": 0,
    "hint": "25% = 25/100 = 1/4.",
    "explanation": "Bước 1: Đổi 25% = 25/100 = 1/4.\nBước 2: Tính 200 × (1/4) = 200 : 4 = 50.\nBước 3: Vậy 25% của 200 là 50."
  },
  {
    "id": "M6_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ số phần trăm",
    "category": "fractions6",
    "difficulty": "easy",
    "question": "Tìm tỉ số của 30 cm và 1,5 m (đưa về cùng đơn vị đo).",
    "options": [
      "20",
      "1/5",
      "30/1,5",
      "1/50"
    ],
    "correctIndex": 1,
    "hint": "Đổi 1,5 m = 150 cm trước khi lập tỉ số.",
    "explanation": "Bước 1: Đưa về cùng đơn vị xăng-ti-mét: 1,5 m = 150 cm.\nBước 2: Lập tỉ số: 30 / 150.\nBước 3: Rút gọn chia cả tử và mẫu cho 30: 30/150 = 1/5."
  },
  {
    "id": "M6_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ số phần trăm",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Một lớp học có 40 học sinh, trong đó có 24 học sinh nữ. Hỏi số học sinh nữ chiếm bao nhiêu phần trăm số học sinh cả lớp?",
    "options": [
      "60%",
      "65%",
      "40%",
      "50%"
    ],
    "correctIndex": 0,
    "hint": "Lấy (24 / 40) × 100%.",
    "explanation": "Bước 1: Lập tỉ số giữa học sinh nữ và cả lớp: 24 : 40 = 0,6.\nBước 2: Đổi sang phần trăm: 0,6 × 100% = 60%.\nBước 3: Vậy học sinh nữ chiếm 60% cả lớp."
  },
  {
    "id": "M6_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ số phần trăm",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Một chiếc áo giá gốc 250 000 đồng đang được giảm giá 20%. Hỏi giá bán sau khi giảm là bao nhiêu?",
    "options": [
      "230 000 đồng",
      "200 000 đồng",
      "190 000 đồng",
      "210 000 đồng"
    ],
    "correctIndex": 1,
    "hint": "Tính số tiền được giảm (20% của 250 000) rồi trừ đi từ giá gốc.",
    "explanation": "Bước 1: Số tiền được giảm: 250 000 × 20% = 250 000 × 0,2 = 50 000 (đồng).\nBước 2: Giá bán sau khi giảm: 250 000 − 50 000 = 200 000 (đồng).\nBước 3: Vậy khách hàng phải trả 200 000 đồng."
  },
  {
    "id": "M6_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ số phần trăm",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Biết 15% của một số là 45. Tìm số đó.",
    "options": [
      "6,75",
      "350",
      "300",
      "270"
    ],
    "correctIndex": 2,
    "hint": "Lấy 45 chia cho 15% (tức 45 : 0,15).",
    "explanation": "Bước 1: Gọi số cần tìm là x. Ta có 15% · x = 45.\nBước 2: Tính x = 45 : 15% = 45 : (15/100) = 45 × (100/15).\nBước 3: Tính (45 : 15) × 100 = 3 × 100 = 300."
  },
  {
    "id": "M6_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ số phần trăm",
    "category": "fractions6",
    "difficulty": "medium",
    "question": "Trên bản đồ tỉ lệ 1 : 500 000, khoảng cách giữa hai thành phố đo được là 4 cm. Hỏi khoảng cách thực tế giữa hai thành phố là bao nhiêu ki-lô-mét?",
    "options": [
      "5 km",
      "200 km",
      "20 km",
      "2 km"
    ],
    "correctIndex": 2,
    "hint": "Nhân 4 cm với 500 000 rồi đổi từ cm sang km (1 km = 100 000 cm).",
    "explanation": "Bước 1: Khoảng cách thực tế theo xăng-ti-mét: 4 × 500 000 = 2 000 000 (cm).\nBước 2: Đổi sang ki-lô-mét (chia cho 100 000): 2 000 000 : 100 000 = 20 (km).\nBước 3: Vậy hai thành phố cách nhau 20 km trên thực tế."
  },
  {
    "id": "M6_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ số phần trăm",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Bố gửi tiết kiệm 50 000 000 đồng với lãi suất 6%/năm. Hỏi sau đúng 1 năm, tổng số tiền cả gốc và lãi bố nhận được là bao nhiêu?",
    "options": [
      "50 300 000 đồng",
      "56 000 000 đồng",
      "53 000 000 đồng",
      "52 500 000 đồng"
    ],
    "correctIndex": 2,
    "hint": "Tiền lãi 1 năm = tiền gốc × 6%.",
    "explanation": "Bước 1: Tiền lãi sau 1 năm: 50 000 000 × 6% = 50 000 000 × 0,06 = 3 000 000 (đồng).\nBước 2: Tổng tiền cả gốc và lãi: 50 000 000 + 3 000 000 = 53 000 000 (đồng).\nBước 3: Vậy bố nhận được 53 000 000 đồng."
  },
  {
    "id": "M6_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ số phần trăm",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Một cửa hàng bán một món đồ được 360 000 đồng và tính ra đã lãi 20% so với giá vốn. Hỏi giá vốn của món đồ đó là bao nhiêu?",
    "options": [
      "300 000 đồng",
      "288 000 đồng",
      "320 000 đồng",
      "310 000 đồng"
    ],
    "correctIndex": 0,
    "hint": "Giá bán 360 000 đồng ứng với 100% + 20% = 120% giá vốn.",
    "explanation": "Bước 1: Giá bán bằng 100% + 20% = 120% giá vốn.\nBước 2: Tính giá vốn: 360 000 : 120% = 360 000 : 1,2 = 300 000 (đồng).\nBước 3: Kiểm tra lại: 300 000 + 20% của 300 000 = 300 000 + 60 000 = 360 000 đồng (đúng)."
  },
  {
    "id": "M6_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tỉ số phần trăm",
    "category": "fractions6",
    "difficulty": "hard",
    "question": "Một sản phẩm ban đầu có giá 100 000 đồng. Tháng trước giá tăng 10%, tháng này giá giảm 10% so với tháng trước. Hỏi giá hiện tại của sản phẩm là bao nhiêu?",
    "options": [
      "98 000 đồng",
      "101 000 đồng",
      "99 000 đồng",
      "100 000 đồng"
    ],
    "correctIndex": 2,
    "hint": "Tháng này giảm 10% của giá MỚI (110 000 đồng), không phải giá ban đầu!",
    "explanation": "Bước 1: Giá tháng trước sau khi tăng 10%: 100 000 + 10 000 = 110 000 (đồng).\nBước 2: Tháng này giảm 10% của 110 000 đồng, tức giảm 110 000 × 0,1 = 11 000 (đồng).\nBước 3: Giá hiện tại là 110 000 − 11 000 = 99 000 (đồng)."
  },
  {
    "id": "M6_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tính đối xứng",
    "category": "geometry6",
    "difficulty": "easy",
    "question": "Hình vuông có tất cả bao nhiêu trục đối xứng?",
    "options": [
      "2 trục đối xứng",
      "1 trục đối xứng",
      "4 trục đối xứng",
      "6 trục đối xứng"
    ],
    "correctIndex": 2,
    "hint": "Gồm 2 đường nối trung điểm các cạnh đối diện và 2 đường chéo.",
    "explanation": "Bước 1: Quan sát hình vuông ABCD.\nBước 2: Các trục đối xứng gồm: 2 đường thẳng đi qua trung điểm của các cặp cạnh đối và 2 đường chéo AC, BD.\nBước 3: Tổng cộng hình vuông có 4 trục đối xứng."
  },
  {
    "id": "M6_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tính đối xứng",
    "category": "geometry6",
    "difficulty": "easy",
    "question": "Hình nào sau đây KHÔNG có tâm đối xứng?",
    "options": [
      "Tam giác đều",
      "Hình chữ nhật",
      "Hình lục giác đều",
      "Hình bình hành"
    ],
    "correctIndex": 0,
    "hint": "Thử quay hình 180° quanh tâm của nó xem có trùng khít với chính nó không.",
    "explanation": "Bước 1: Hình bình hành, hình chữ nhật và hình lục giác đều khi quay 180° quanh giao điểm các đường chéo đều chồng khít lên chính nó nên có tâm đối xứng.\nBước 2: Với tam giác đều, khi quay 180° quanh tâm, đỉnh hướng lên sẽ quay xuống dưới nên không trùng khít.\nBước 3: Vậy tam giác đều không có tâm đối xứng."
  },
  {
    "id": "M6_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tính đối xứng",
    "category": "geometry6",
    "difficulty": "easy",
    "question": "Hình tròn có bao nhiêu trục đối xứng?",
    "options": [
      "Vô số trục đối xứng",
      "2 trục đối xứng",
      "4 trục đối xứng",
      "1 trục đối xứng"
    ],
    "correctIndex": 0,
    "hint": "Mọi đường thẳng đi qua tâm hình tròn đều chia hình tròn thành hai nửa đối xứng.",
    "explanation": "Bước 1: Kẻ bất kì đường thẳng nào đi qua tâm O của hình tròn.\nBước 2: Đường thẳng đó luôn chia hình tròn thành hai nửa bằng nhau gập khít lên nhau.\nBước 3: Vì có vô số đường thẳng qua tâm nên hình tròn có vô số trục đối xứng."
  },
  {
    "id": "M6_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tính đối xứng",
    "category": "geometry6",
    "difficulty": "medium",
    "question": "Hình chữ nhật (không phải hình vuông) có bao nhiêu trục đối xứng?",
    "options": [
      "1 trục đối xứng",
      "4 trục đối xứng",
      "Không có trục đối xứng",
      "2 trục đối xứng"
    ],
    "correctIndex": 3,
    "hint": "Đường chéo của hình chữ nhật không phải là trục đối xứng!",
    "explanation": "Bước 1: Khi gấp hình chữ nhật theo đường thẳng nối trung điểm hai cạnh đối, hai nửa chồng khít lên nhau → có 2 trục.\nBước 2: Khi gấp theo đường chéo (nếu chiều dài khác chiều rộng), hai nửa tam giác không chồng khít lên nhau.\nBước 3: Vậy hình chữ nhật (không phải hình vuông) có đúng 2 trục đối xứng."
  },
  {
    "id": "M6_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tính đối xứng",
    "category": "geometry6",
    "difficulty": "medium",
    "question": "Hình thang cân (có hai đáy không bằng nhau) có đặc điểm đối xứng nào sau đây?",
    "options": [
      "Có 2 trục đối xứng và có tâm đối xứng",
      "Có 1 trục đối xứng và 1 tâm đối xứng",
      "Có 1 trục đối xứng và không có tâm đối xứng",
      "Không có trục đối xứng nhưng có tâm đối xứng"
    ],
    "correctIndex": 2,
    "hint": "Trục đối xứng là đường thẳng đi qua trung điểm hai đáy.",
    "explanation": "Bước 1: Đường thẳng nối trung điểm hai đáy chia hình thang cân thành hai nửa đối xứng nhau → có 1 trục đối xứng.\nBước 2: Khi quay hình thang cân 180°, đáy lớn và đáy nhỏ đổi chỗ cho nhau nên không trùng khít → không có tâm đối xứng.\nBước 3: Vậy hình thang cân có 1 trục đối xứng và không có tâm đối xứng."
  },
  {
    "id": "M6_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tính đối xứng",
    "category": "geometry6",
    "difficulty": "medium",
    "question": "Trong các chữ cái in hoa sau: H, F, N, S, chữ cái nào có CẢ trục đối xứng lẫn tâm đối xứng?",
    "options": [
      "Chữ F",
      "Chữ S",
      "Chữ N",
      "Chữ H"
    ],
    "correctIndex": 3,
    "hint": "Kiểm tra từng chữ cái theo cả phép gấp đôi (trục) và phép quay 180° (tâm).",
    "explanation": "Bước 1: Chữ F không có trục và không có tâm đối xứng. Chữ N và chữ S có tâm đối xứng nhưng không có trục đối xứng.\nBước 2: Chữ H có 2 trục đối xứng (một đứng, một ngang) và quay 180° vẫn giữ nguyên hình dạng.\nBước 3: Vậy chữ H có cả trục đối xứng lẫn tâm đối xứng."
  },
  {
    "id": "M6_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tính đối xứng",
    "category": "geometry6",
    "difficulty": "medium",
    "question": "Hình lục giác đều có bao nhiêu trục đối xứng?",
    "options": [
      "3 trục đối xứng",
      "4 trục đối xứng",
      "6 trục đối xứng",
      "12 trục đối xứng"
    ],
    "correctIndex": 2,
    "hint": "3 đường chéo chính và 3 đường nối trung điểm các cặp cạnh đối.",
    "explanation": "Bước 1: Có 3 trục đối xứng đi qua cặp đỉnh đối diện (3 đường chéo chính).\nBước 2: Có 3 trục đối xứng đi qua trung điểm các cặp cạnh đối diện.\nBước 3: Tổng cộng hình lục giác đều có 3 + 3 = 6 trục đối xứng."
  },
  {
    "id": "M6_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tính đối xứng",
    "category": "geometry6",
    "difficulty": "hard",
    "question": "Trong các hình sau: tam giác đều, hình bình hành tổng quát, hình thoi, hình thang cân, có bao nhiêu hình có TÂM đối xứng?",
    "options": [
      "1 hình",
      "3 hình",
      "4 hình",
      "2 hình"
    ],
    "correctIndex": 3,
    "hint": "Xét từng hình xem khi quay 180° quanh tâm có trùng chính nó hay không.",
    "explanation": "Bước 1: Tam giác đều và hình thang cân không có tâm đối xứng.\nBước 2: Hình bình hành tổng quát và hình thoi đều có tâm đối xứng là giao điểm của hai đường chéo.\nBước 3: Vậy có 2 hình có tâm đối xứng."
  },
  {
    "id": "M6_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tính đối xứng",
    "category": "geometry6",
    "difficulty": "hard",
    "question": "Khẳng định nào sau đây SAI về hình bình hành tổng quát (hai cạnh kề khác nhau, góc khác 90°)?",
    "options": [
      "Hai góc đối của hình bình hành bằng nhau",
      "Hình bình hành có 2 trục đối xứng là hai đường chéo",
      "Hình bình hành có tâm đối xứng là giao điểm hai đường chéo",
      "Hai cạnh đối của hình bình hành song song và bằng nhau"
    ],
    "correctIndex": 1,
    "hint": "Thử gấp một tờ giấy hình bình hành theo đường chéo xem hai tam giác có trùng khít không.",
    "explanation": "Bước 1: Giao điểm hai đường chéo là tâm đối xứng của hình bình hành, các cạnh đối và góc đối bằng nhau đều là khẳng định đúng.\nBước 2: Nếu gấp hình bình hành tổng quát theo đường chéo, hai nửa không chồng khít lên nhau (chỉ hình thoi và hình vuông mới có trục là đường chéo).\nBước 3: Vậy khẳng định sai là hình bình hành có 2 trục đối xứng là hai đường chéo."
  },
  {
    "id": "M6_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Tính đối xứng",
    "category": "geometry6",
    "difficulty": "hard",
    "question": "Trên mặt đồng hồ kim truyền thống, hai số nào đối xứng với nhau qua tâm đồng hồ?",
    "options": [
      "Số 2 và số 8",
      "Số 4 và số 8",
      "Số 1 và số 11",
      "Số 2 và số 10"
    ],
    "correctIndex": 0,
    "hint": "Hai số đối xứng qua tâm đồng hồ luôn hơn kém nhau đúng 6 giờ.",
    "explanation": "Bước 1: Mặt đồng hồ chia 12 khoảng đều nhau ứng với 360°; hai điểm đối xứng qua tâm tạo góc bẹt 180°, tức cách nhau 12 : 2 = 6 khoảng.\nBước 2: Kiểm tra từng cặp: 8 − 2 = 6 (đối xứng qua tâm); còn 10 − 2 = 8, 11 − 1 = 10, 8 − 4 = 4.\nBước 3: Vậy cặp số đối xứng qua tâm đồng hồ là số 2 và số 8."
  }
];
