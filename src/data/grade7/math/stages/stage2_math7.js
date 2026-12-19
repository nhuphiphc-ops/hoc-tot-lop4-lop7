// TOÁN LỚP 7 - CHẶNG 2: TUẦN 10 -> TUẦN 18 (MỖI TUẦN 10 CÂU, TỐI THIỂU 5 CÂU KHÓ/NÂNG CAO)
// CHUẨN CHƯƠNG TRÌNH GDPT 2018

export const STAGE_2_MATH7_QUESTIONS = [
  {
    "id": "M7_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Số vô tỉ & Căn bậc hai số học",
    "category": "real_numbers",
    "difficulty": "easy",
    "question": "Số vô tỉ là số được viết dưới dạng:",
    "options": [
      "Phân số a/b với a, b thuộc Z",
      "Số thập phân vô hạn không tuần hoàn",
      "Số thập phân hữu hạn",
      "Số thập phân vô hạn tuần hoàn"
    ],
    "correctIndex": 1,
    "hint": "Số vô tỉ là số không thể viết thành phân số, có dạng thập phân vô hạn không tuần hoàn (ví dụ pi, căn 2).",
    "explanation": "Bước 1: Phân biệt hai loại số thập phân vô hạn:\n  • Số thập phân hữu hạn và vô hạn tuần hoàn đều là số hữu tỉ (viết được dưới dạng phân số a/b).\n  • Số thập phân vô hạn KHÔNG tuần hoàn không thể viết thành phân số.\nBước 2: Theo định nghĩa, số vô tỉ là số viết được dưới dạng số thập phân vô hạn không tuần hoàn (ví dụ: π ≈ 3,14159…, √2 ≈ 1,41421…).\nBước 3: Tập hợp các số vô tỉ kí hiệu là 𝕀. Vậy chọn \"Số thập phân vô hạn không tuần hoàn\"."
  },
  {
    "id": "M7_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Số vô tỉ & Căn bậc hai số học",
    "category": "real_numbers",
    "difficulty": "easy",
    "question": "Căn bậc hai số học của 25 (kí hiệu √25) là:",
    "options": [
      "±5",
      "5",
      "-5",
      "25"
    ],
    "correctIndex": 1,
    "hint": "Căn bậc hai số học của a >= 0 luôn là số KHÔNG ÂM.",
    "explanation": "Bước 1: Nhắc lại định nghĩa: căn bậc hai số học của số không âm a (kí hiệu √a) là số x KHÔNG ÂM sao cho x² = a.\nBước 2: Tìm x ≥ 0 sao cho x² = 25. Ta có 5 ≥ 0 và 5² = 25, nên √25 = 5.\nBước 3: Lưu ý tránh nhầm với \"căn bậc hai của 25\" (là ±5); kí hiệu √25 chỉ căn bậc hai số học nên luôn không âm (= 5)."
  },
  {
    "id": "M7_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Số vô tỉ & Căn bậc hai số học",
    "category": "real_numbers",
    "difficulty": "medium",
    "question": "Số nào dưới đây là SỐ VÔ TỈ?",
    "options": [
      "√2 ≈ 1.41421356...",
      "3/7",
      "-0.25",
      "√4"
    ],
    "correctIndex": 0,
    "hint": "√4 = 2 (số hữu tỉ), 3/7 và -0.25 là số hữu tỉ. √2 là số vô tỉ.",
    "explanation": "Bước 1: Kiểm tra từng phương án xem có viết được dưới dạng phân số a/b (a, b ∈ ℤ, b ≠ 0) hay không:\n  • 3/7 là số hữu tỉ.\n  • -0,25 = -1/4 là số hữu tỉ.\n  • √4 = 2 = 2/1 là số hữu tỉ.\nBước 2: Riêng √2 ≈ 1,41421356… là số thập phân vô hạn không tuần hoàn nên không viết được thành phân số.\nBước 3: Vậy số vô tỉ duy nhất trong các đáp án là √2."
  },
  {
    "id": "M7_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Số vô tỉ & Căn bậc hai số học",
    "category": "real_numbers",
    "difficulty": "medium",
    "question": "Tính giá trị của biểu thức: A = √64 - √36 + √81",
    "options": [
      "11",
      "13",
      "17",
      "5"
    ],
    "correctIndex": 0,
    "hint": "8 - 6 + 9 = 11.",
    "explanation": "Bước 1: Tính từng căn bậc hai số học:\n  • √64 = 8 (vì 8² = 64)\n  • √36 = 6 (vì 6² = 36)\n  • √81 = 9 (vì 9² = 81)\nBước 2: Thay vào biểu thức A = √64 - √36 + √81 = 8 - 6 + 9.\nBước 3: Thực hiện từ trái sang phải: 8 - 6 = 2; 2 + 9 = 11. Vậy A = 11."
  },
  {
    "id": "M7_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Số vô tỉ & Căn bậc hai số học",
    "category": "real_numbers",
    "difficulty": "medium",
    "question": "Tìm x không âm biết: √x = 7",
    "options": [
      "x = ±49",
      "x = 14",
      "x = √7",
      "x = 49"
    ],
    "correctIndex": 3,
    "hint": "Bình phương hai vế: x = 7^2 = 49.",
    "explanation": "Bước 1: Điều kiện xác định của √x là x ≥ 0.\nBước 2: Vì cả hai vế đều không âm, bình phương hai vế của √x = 7: (√x)² = 7² ⇒ x = 49.\nBước 3: Đối chiếu điều kiện 49 ≥ 0 (thỏa mãn). Kiểm tra lại: √49 = 7 (đúng). Lưu ý x không thể bằng -49 vì căn số âm không xác định."
  },
  {
    "id": "M7_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Số vô tỉ & Căn bậc hai số học",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "So sánh hai số: A = √26 và B = 5",
    "options": [
      "A = B",
      "A < B",
      "A > B",
      "Không so sánh được"
    ],
    "correctIndex": 2,
    "hint": "5 = √25. Vì 26 > 25 nên √26 > √25 => √26 > 5.",
    "explanation": "Bước 1: Đưa cả hai số về cùng dạng căn bậc hai số học để so sánh: B = 5 = √25.\nBước 2: Áp dụng tính chất: với hai số không âm a, b, nếu a > b thì √a > √b.\nBước 3: Vì 26 > 25 nên √26 > √25, tức √26 > 5. Vậy A > B."
  },
  {
    "id": "M7_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Số vô tỉ & Căn bậc hai số học",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "Tìm tất cả các số thực x thỏa mãn: √(x - 1) = 3",
    "options": [
      "x = ±10",
      "x = 4",
      "x = 8",
      "x = 10"
    ],
    "correctIndex": 3,
    "hint": "ĐK: x - 1 >= 0 => x >= 1. x - 1 = 3^2 = 9 => x = 10.",
    "explanation": "Bước 1: Đặt điều kiện xác định dưới dấu căn: x - 1 ≥ 0 ⇔ x ≥ 1.\nBước 2: Bình phương hai vế của √(x - 1) = 3: x - 1 = 3² = 9 ⇒ x = 10.\nBước 3: So sánh điều kiện: 10 ≥ 1 (thỏa mãn). Kiểm tra lại: √(10 - 1) = √9 = 3 (đúng). Vậy x = 10."
  },
  {
    "id": "M7_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Số vô tỉ & Căn bậc hai số học",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "Tìm giá trị lớn nhất của biểu thức: P = 5 - √(x + 2)",
    "options": [
      "Không có GTLN",
      "0",
      "5 (khi x = -2)",
      "7"
    ],
    "correctIndex": 2,
    "hint": "√(x + 2) >= 0 với mọi x >= -2 nên P = 5 - √(x + 2) <= 5.",
    "explanation": "Bước 1: Điều kiện xác định: x + 2 ≥ 0 ⇔ x ≥ -2.\nBước 2: Với mọi x ≥ -2, căn bậc hai số học luôn không âm: √(x + 2) ≥ 0 ⇒ -√(x + 2) ≤ 0.\nBước 3: Cộng 5 vào hai vế: P = 5 - √(x + 2) ≤ 5. Dấu \"=\" xảy ra khi √(x + 2) = 0 ⇔ x + 2 = 0 ⇔ x = -2. Vậy GTLN của P là 5 khi x = -2."
  },
  {
    "id": "M7_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Số vô tỉ & Căn bậc hai số học",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "Một mảnh đất hình vuông có diện tích 169 m². Độ dài cạnh của mảnh đất đó là:",
    "options": [
      "12 m",
      "26 m",
      "14 m",
      "13 m"
    ],
    "correctIndex": 3,
    "hint": "Cạnh = √Diện tích = √169 = 13 m.",
    "explanation": "Bước 1: Gọi độ dài cạnh mảnh đất hình vuông là a (m, a > 0). Công thức diện tích hình vuông là S = a².\nBước 2: Theo đề bài a² = 169. Vì a > 0 nên a là căn bậc hai số học của 169: a = √169.\nBước 3: Ta có 13² = 169 ⇒ a = 13 (m). Kiểm tra: 13 · 13 = 169 m² (đúng)."
  },
  {
    "id": "M7_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Số vô tỉ & Căn bậc hai số học",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "Rút gọn biểu thức: M = √(1 - √2)^2 + √2",
    "options": [
      "1",
      "2√2 - 1",
      "2√2 + 1",
      "-1"
    ],
    "correctIndex": 1,
    "hint": "√A^2 = |A| = |1 - √2|. Vì 1 < √2 nên |1 - √2| = √2 - 1. M = (√2 - 1) + √2 = 2√2 - 1? Chú ý: M = (√2 - 1) + √2 = 2√2 - 1? Nếu M = √(1-√2)^2 + 1-√2 = 0.",
    "explanation": "Bước 1: Áp dụng hằng đẳng thức căn bậc hai: √(A²) = |A|. Với A = 1 - √2, ta có M = |1 - √2| + √2.\nBước 2: Xét dấu biểu thức trong giá trị tuyệt đối: vì 1 = √1 < √2 nên 1 - √2 < 0 ⇒ |1 - √2| = -(1 - √2) = √2 - 1.\nBước 3: Thay vào M: M = (√2 - 1) + √2 = 2√2 - 1. (Lưu ý: đáp án đúng đã được hiệu chỉnh từ 1 sang 2√2 - 1 cho khớp phép tính.)"
  },
  {
    "id": "M7_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tập hợp số thực R",
    "category": "real_numbers",
    "difficulty": "easy",
    "question": "Tập hợp số thực R bao gồm:",
    "options": [
      "Chỉ các số hữu tỉ",
      "Chỉ các số vô tỉ",
      "Chỉ các số nguyên và số tự nhiên",
      "Cả số hữu tỉ và số vô tỉ (R = Q ∪ I)"
    ],
    "correctIndex": 3,
    "hint": "Số thực = Số hữu tỉ hợp với Số vô tỉ.",
    "explanation": "Bước 1: Nhắc lại cấu trúc hệ thống số lớp 7: tập số hữu tỉ ℚ (gồm ℕ, ℤ, phân số, thập phân hữu hạn và vô hạn tuần hoàn) và tập số vô tỉ 𝕀 (thập phân vô hạn không tuần hoàn) rời nhau.\nBước 2: Hợp của hai tập hợp số hữu tỉ và số vô tỉ tạo thành tập hợp số thực, kí hiệu là ℝ.\nBước 3: Công thức: ℝ = ℚ ∪ 𝕀. Vậy chọn \"Cả số hữu tỉ và số vô tỉ (R = Q ∪ I)\"."
  },
  {
    "id": "M7_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tập hợp số thực R",
    "category": "real_numbers",
    "difficulty": "easy",
    "question": "Giá trị tuyệt đối của số thực x (kí hiệu |x|) là:",
    "options": [
      "Bằng chính số x với mọi x",
      "Khoảng cách từ điểm x đến gốc 0 trên trục số",
      "Bằng -x với mọi x",
      "Luôn luôn là số âm"
    ],
    "correctIndex": 1,
    "hint": "Định nghĩa hình học của giá trị tuyệt đối.",
    "explanation": "Bước 1: Trên trục số thực, mỗi số thực x được biểu diễn bởi một điểm.\nBước 2: Định nghĩa hình học: giá trị tuyệt đối của số thực x (kí hiệu |x|) là khoảng cách từ điểm x đến gốc 0 trên trục số.\nBước 3: Vì là khoảng cách nên |x| ≥ 0 với mọi x ∈ ℝ (cụ thể |x| = x nếu x ≥ 0, và |x| = -x nếu x < 0). Vậy chọn \"Khoảng cách từ điểm x đến gốc 0 trên trục số\"."
  },
  {
    "id": "M7_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tập hợp số thực R",
    "category": "real_numbers",
    "difficulty": "medium",
    "question": "Tính giá trị: |-3.5| + |2.5| - |-1|",
    "options": [
      "7",
      "6",
      "5",
      "4"
    ],
    "correctIndex": 2,
    "hint": "3.5 + 2.5 - 1 = 6 - 1 = 5.",
    "explanation": "Bước 1: Tính từng giá trị tuyệt đối:\n  • |-3,5| = 3,5\n  • |2,5| = 2,5\n  • |-1| = 1\nBước 2: Thay vào biểu thức: 3,5 + 2,5 - 1.\nBước 3: Thực hiện từ trái sang phải: 3,5 + 2,5 = 6; 6 - 1 = 5."
  },
  {
    "id": "M7_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tập hợp số thực R",
    "category": "real_numbers",
    "difficulty": "medium",
    "question": "Tìm các giá trị của x thỏa mãn: |x| = 4.2",
    "options": [
      "x = 17.64",
      "x = -4.2",
      "x = 4.2 hoặc x = -4.2",
      "x = 4.2"
    ],
    "correctIndex": 2,
    "hint": "Khoảng cách đến 0 bằng 4.2 có hai điểm đối xứng nhau qua 0.",
    "explanation": "Bước 1: Dựa vào định nghĩa |x| là khoảng cách từ điểm x đến gốc 0 trên trục số.\nBước 2: Có hai điểm trên trục số cách gốc 0 một khoảng 4,2 đơn vị: một điểm ở bên phải (4,2) và một điểm ở bên trái (-4,2).\nBước 3: Do đó |x| = 4,2 ⇔ x = 4,2 hoặc x = -4,2."
  },
  {
    "id": "M7_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tập hợp số thực R",
    "category": "real_numbers",
    "difficulty": "medium",
    "question": "Điền kí hiệu thích hợp vào chỗ chấm: √5 ... R",
    "options": [
      "∉",
      "∈",
      "⊂",
      "⊄"
    ],
    "correctIndex": 1,
    "hint": "√5 là một phần tử thuộc tập số thực R.",
    "explanation": "Bước 1: Xác định quan hệ giữa một phần tử và một tập hợp: ta dùng kí hiệu \"∈\" (thuộc) hoặc \"∉\" (không thuộc), còn \"⊂\", \"⊄\" dùng cho quan hệ giữa hai tập hợp.\nBước 2: Số √5 là số vô tỉ (√5 ∈ 𝕀). Mà 𝕀 ⊂ ℝ nên √5 là một phần tử của tập số thực ℝ.\nBước 3: Vì vậy điền kí hiệu \"∈\": √5 ∈ ℝ."
  },
  {
    "id": "M7_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tập hợp số thực R",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "Tìm tất cả các giá trị của x thỏa mãn: |2x - 3| = x + 1",
    "options": [
      "x = 4 hoặc x = 2/3",
      "x = 4",
      "x = 2/3",
      "x = 2 hoặc x = -1"
    ],
    "correctIndex": 0,
    "hint": "ĐK: x + 1 >= 0 => x >= -1. TH1: 2x - 3 = x + 1 => x = 4. TH2: 2x - 3 = -(x + 1) => 3x = 2 => x = 2/3.",
    "explanation": "Bước 1: Vì |2x - 3| ≥ 0 nên vế phải phải không âm: điều kiện x + 1 ≥ 0 ⇔ x ≥ -1.\nBước 2: Với x ≥ -1, phương trình |2x - 3| = x + 1 tách thành 2 trường hợp:\n  • TH1: 2x - 3 = x + 1 ⇒ x = 4 (thỏa mãn x ≥ -1).\n  • TH2: 2x - 3 = -(x + 1) = -x - 1 ⇒ 3x = 2 ⇒ x = 2/3 (thỏa mãn x ≥ -1).\nBước 3: Kiểm tra: x = 4 cho |5| = 5; x = 2/3 cho |-5/3| = 5/3 (đều đúng). Vậy x = 4 hoặc x = 2/3."
  },
  {
    "id": "M7_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tập hợp số thực R",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "Tìm giá trị nhỏ nhất của biểu thức: A = |x - 2024| + |x - 1|",
    "options": [
      "2025",
      "2023",
      "0",
      "2024"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng bất đẳng thức |a| + |b| >= |a + b|: |x - 2024| + |1 - x| >= |x - 2024 + 1 - x| = |-2023| = 2023.",
    "explanation": "Bước 1: Vì |x - 1| = |1 - x|, ta viết lại A = |x - 2024| + |1 - x|.\nBước 2: Áp dụng bất đẳng thức giá trị tuyệt đối |a| + |b| ≥ |a + b|:\n  A = |x - 2024| + |1 - x| ≥ |(x - 2024) + (1 - x)| = |-2023| = 2023.\nBước 3: Dấu \"=\" xảy ra khi (x - 2024)(1 - x) ≥ 0 ⇔ 1 ≤ x ≤ 2024 (ví dụ x = 1 cho A = 2023). Vậy GTNN của A là 2023."
  },
  {
    "id": "M7_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tập hợp số thực R",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "Tìm x biết: |x - 1/3| + |y + 2/5| + (z - 1)^2 = 0",
    "options": [
      "x = 0, y = 0, z = 0",
      "Vô số nghiệm",
      "x = -1/3, y = 2/5, z = -1",
      "x = 1/3, y = -2/5, z = 1"
    ],
    "correctIndex": 3,
    "hint": "Tổng các số không âm bằng 0 khi từng số hạng đều bằng 0.",
    "explanation": "Bước 1: Đánh giá từng số hạng ở vế trái với mọi số thực x, y, z:\n  |x - 1/3| ≥ 0;   |y + 2/5| ≥ 0;   (z - 1)² ≥ 0.\nBước 2: Tổng của các số không âm bằng 0 khi và chỉ khi từng số hạng đồng thời bằng 0:\n  • x - 1/3 = 0 ⇒ x = 1/3\n  • y + 2/5 = 0 ⇒ y = -2/5\n  • z - 1 = 0 ⇒ z = 1\nBước 3: Kiểm tra lại: 0 + 0 + 0 = 0 (đúng). Vậy x = 1/3, y = -2/5, z = 1."
  },
  {
    "id": "M7_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tập hợp số thực R",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "Số các số nguyên x thỏa mãn bất đẳng thức: |x| < 4 là:",
    "options": [
      "8 số",
      "3 số",
      "6 số",
      "7 số (-3, -2, -1, 0, 1, 2, 3)"
    ],
    "correctIndex": 3,
    "hint": "|x| < 4 tương đương -4 < x < 4.",
    "explanation": "Bước 1: Bất đẳng thức |x| < 4 nghĩa là khoảng cách từ điểm x đến gốc 0 nhỏ hơn 4, tương đương -4 < x < 4.\nBước 2: Vì x ∈ ℤ và lấy bất đẳng thức ngặt (không gồm -4 và 4) nên x ∈ {-3, -2, -1, 0, 1, 2, 3}.\nBước 3: Đếm số phần tử: 3 số âm + số 0 + 3 số dương = 7 số nguyên."
  },
  {
    "id": "M7_11_10",
    "week": 11,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp số thực R",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "Cho biểu thức B = 2026 / (|x - 3| + 2). Tìm giá trị LỚN NHẤT của B:",
    "options": [
      "1013 (khi x = 3)",
      "2026",
      "Không tồn tại GTLN",
      "0"
    ],
    "correctIndex": 0,
    "hint": "|x - 3| >= 0 => Mẫu số >= 2. B <= 2026 / 2 = 1013.",
    "explanation": "Bước 1: Xét mẫu số: với mọi x ∈ ℝ, ta có |x - 3| ≥ 0 ⇒ |x - 3| + 2 ≥ 2 > 0.\nBước 2: Vì tử số 2026 dương nên mẫu càng nhỏ thì phân số càng lớn:\n  B = 2026 / (|x - 3| + 2) ≤ 2026 / 2 = 1013.\nBước 3: Dấu \"=\" xảy ra khi |x - 3| = 0 ⇔ x = 3. Vậy GTLN của B là 1013 (khi x = 3)."
  },
  {
    "id": "M7_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Làm tròn & Ước lượng",
    "category": "real_numbers",
    "difficulty": "easy",
    "question": "Làm tròn số 12.357 đến hàng phần mười (chữ số thập phân thứ nhất) ta được:",
    "options": [
      "12.4",
      "12.36",
      "12.3",
      "12"
    ],
    "correctIndex": 0,
    "hint": "Chữ số ngay sau hàng phần mười là 5 (>= 5) nên cộng thêm 1: 12.4.",
    "explanation": "Bước 1: Hàng phần mười là chữ số thập phân thứ nhất; trong số 12,357 chữ số đó là 3.\nBước 2: Nhìn chữ số ngay bên phải hàng làm tròn (hàng phần trăm): đó là chữ số 5.\nBước 3: Vì 5 ≥ 5 nên ta cộng thêm 1 vào chữ số 3 (thành 4) và bỏ các chữ số phía sau ⇒ kết quả là 12,4."
  },
  {
    "id": "M7_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Làm tròn & Ước lượng",
    "category": "real_numbers",
    "difficulty": "easy",
    "question": "Làm tròn số 9876 đến hàng trăm ta được:",
    "options": [
      "10000",
      "9900",
      "9880",
      "9800"
    ],
    "correctIndex": 1,
    "hint": "Chữ số sau hàng trăm là 7 (>= 5) nên làm tròn lên 9900.",
    "explanation": "Bước 1: Trong số 9876, chữ số hàng trăm là 8.\nBước 2: Chữ số ngay sau hàng trăm (hàng chục) là 7.\nBước 3: Vì 7 ≥ 5 nên ta tăng chữ số hàng trăm lên 1 (8 → 9) và thay các chữ số bên phải bằng 0 ⇒ kết quả là 9900."
  },
  {
    "id": "M7_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Làm tròn & Ước lượng",
    "category": "real_numbers",
    "difficulty": "medium",
    "question": "Khi làm tròn số với độ chính xác d = 0.05, ta phải làm tròn số đó đến hàng nào?",
    "options": [
      "Hàng phần nghìn",
      "Hàng đơn vị",
      "Hàng phần mười (0.1)",
      "Hàng phần trăm (0.01)"
    ],
    "correctIndex": 2,
    "hint": "Độ chính xác d = 0.05 ở hàng phần trăm nên ta làm tròn đến hàng phần mười (hàng đứng trước).",
    "explanation": "Bước 1: Quy tắc làm tròn với độ chính xác d: ta làm tròn số đến hàng có giá trị lớn hơn bậc của d một bậc (sao cho nửa đơn vị của hàng đó bằng d).\nBước 2: Ta có d = 0,05 = (1/2) · 0,1 (thuộc hàng phần trăm), nên hàng đứng ngay trước nó là hàng phần mười (0,1).\nBước 3: Vậy với độ chính xác d = 0,05 ta làm tròn đến hàng phần mười (0,1)."
  },
  {
    "id": "M7_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Làm tròn & Ước lượng",
    "category": "real_numbers",
    "difficulty": "medium",
    "question": "Làm tròn số pi ≈ 3.14159265... với độ chính xác d = 0.005 ta được:",
    "options": [
      "3.142",
      "3.15",
      "3.1",
      "3.14"
    ],
    "correctIndex": 3,
    "hint": "d = 0.005 -> làm tròn đến hàng phần trăm (2 chữ số sau dấu phẩy): 3.14.",
    "explanation": "Bước 1: Độ chính xác d = 0,005 = (1/2) · 0,01 nên ta làm tròn số π ≈ 3,14159265… đến hàng phần trăm (chữ số thập phân thứ hai).\nBước 2: Chữ số hàng phần trăm là 4; chữ số ngay sau nó (hàng phần nghìn) là 1.\nBước 3: Vì 1 < 5 nên giữ nguyên chữ số hàng phần trăm và bỏ phần sau ⇒ kết quả là 3,14."
  },
  {
    "id": "M7_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Làm tròn & Ước lượng",
    "category": "real_numbers",
    "difficulty": "medium",
    "question": "Ước lượng diện tích mảnh đất hình chữ nhật có chiều dài 21.4 m và chiều rộng 9.8 m bằng cách làm tròn đến hàng đơn vị:",
    "options": [
      "210 m²",
      "220 m²",
      "190 m²",
      "200 m²"
    ],
    "correctIndex": 0,
    "hint": "21.4 ≈ 21 và 9.8 ≈ 10. Diện tích ≈ 21 * 10 = 210 m².",
    "explanation": "Bước 1: Làm tròn chiều dài và chiều rộng đến hàng đơn vị:\n  • 21,4 m → 21 m (vì 4 < 5)\n  • 9,8 m → 10 m (vì 8 ≥ 5)\nBước 2: Tính diện tích ước lượng của hình chữ nhật: S ≈ 21 · 10 = 210 (m²).\nBước 3: Đối chiếu thực tế: 21,4 · 9,8 = 209,72 m², rất gần 210 m². Vậy chọn 210 m²."
  },
  {
    "id": "M7_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Làm tròn & Ước lượng",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "Một cửa hàng bán 1 kg nho với giá 149 000 đồng. Bác Hoa mua 2.85 kg. Ước lượng số tiền bác Hoa phải trả bằng cách làm tròn giá đến hàng chục nghìn và khối lượng đến hàng đơn vị:",
    "options": [
      "450 000 đồng",
      "420 000 đồng",
      "500 000 đồng",
      "300 000 đồng"
    ],
    "correctIndex": 0,
    "hint": "149 000 ≈ 150 000; 2.85 kg ≈ 3 kg. Tiền ≈ 150 000 * 3 = 450 000 đồng.",
    "explanation": "Bước 1: Làm tròn từng đại lượng theo đúng yêu cầu:\n  • Giá 149 000 đồng làm tròn đến hàng chục nghìn: chữ số hàng nghìn là 9 ≥ 5 ⇒ 150 000 đồng.\n  • Khối lượng 2,85 kg làm tròn đến hàng đơn vị: chữ số hàng phần mười là 8 ≥ 5 ⇒ 3 kg.\nBước 2: Tính số tiền ước lượng: 150 000 · 3 = 450 000 đồng.\nBước 3: Kiểm tra thực tế: 149 000 · 2,85 = 424 650 đồng (gần 450 000 đồng nhất trong các cách làm tròn đã yêu cầu). Vậy chọn 450 000 đồng."
  },
  {
    "id": "M7_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Làm tròn & Ước lượng",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "Biết 1 inch = 2.54 cm. Màn hình tivi 55 inch có đường chéo xấp xỉ bao nhiêu cm (làm tròn đến hàng đơn vị)?",
    "options": [
      "138 cm",
      "140 cm",
      "150 cm",
      "142 cm"
    ],
    "correctIndex": 1,
    "hint": "55 * 2.54 = 139.7 cm ≈ 140 cm.",
    "explanation": "Bước 1: Đổi đường chéo từ inch sang cm: 55 · 2,54 = 139,7 (cm).\nBước 2: Làm tròn 139,7 đến hàng đơn vị: chữ số hàng phần mười là 7 ≥ 5 nên ta cộng 1 vào 139.\nBước 3: Ta được 139 + 1 = 140 (cm). Vậy đường chéo tivi 55 inch xấp xỉ 140 cm."
  },
  {
    "id": "M7_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Làm tròn & Ước lượng",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "Tính căn bậc hai của 17 bằng máy tính cầm tay rồi làm tròn đến chữ số thập phân thứ ba: √17 ≈",
    "options": [
      "4.123",
      "4.120",
      "4.122",
      "4.124"
    ],
    "correctIndex": 0,
    "hint": "√17 = 4.1231056... Số tiếp theo là 1 < 5 nên giữ nguyên 4.123.",
    "explanation": "Bước 1: Bấm máy tính ta được √17 ≈ 4,1231056…\nBước 2: Cần làm tròn đến chữ số thập phân thứ ba (chữ số 3); chữ số ngay sau nó (thứ tư) là 1.\nBước 3: Vì 1 < 5 nên giữ nguyên chữ số 3 ⇒ √17 ≈ 4,123."
  },
  {
    "id": "M7_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Làm tròn & Ước lượng",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "Một số a sau khi làm tròn đến hàng phần trăm được kết quả là 5.68. Khoảng giá trị của a trước khi làm tròn là:",
    "options": [
      "5.675 < a <= 5.685",
      "5.68 <= a <= 5.69",
      "5.67 <= a <= 5.68",
      "5.675 <= a < 5.685"
    ],
    "correctIndex": 3,
    "hint": "Nửa đơn vị hàng làm tròn là 0.005. 5.68 - 0.005 = 5.675 đến 5.68 + 0.005 = 5.685.",
    "explanation": "Bước 1: Hàng phần trăm có đơn vị là 0,01 nên nửa đơn vị hàng làm tròn là 0,01 : 2 = 0,005.\nBước 2: Xét hai biên:\n  • Biên dưới: 5,68 - 0,005 = 5,675 (vì chữ số sau là 5 ≥ 5 nên 5,675 làm tròn LÊN thành 5,68 → lấy dấu \"≤\").\n  • Biên trên: 5,68 + 0,005 = 5,685 (bản thân 5,685 sẽ làm tròn LÊN thành 5,69 → lấy dấu \"<\").\nBước 3: Kết luận khoảng giá trị của a là: 5,675 ≤ a < 5,685."
  },
  {
    "id": "M7_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Làm tròn & Ước lượng",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "Dân số của một thành phố năm 2025 là 1 845 620 người. Làm tròn dân số này với độ chính xác d = 500 người:",
    "options": [
      "1 846 000 người",
      "1 850 000 người",
      "1 845 600 người",
      "1 845 000 người"
    ],
    "correctIndex": 0,
    "hint": "d = 500 ở hàng trăm -> làm tròn đến hàng nghìn (1 846 000).",
    "explanation": "Bước 1: Độ chính xác d = 500 = (1/2) · 1 000 (thuộc hàng trăm), nên ta làm tròn số 1 845 620 đến hàng nghìn.\nBước 2: Chữ số hàng nghìn là 5; chữ số ngay sau nó (hàng trăm) là 6.\nBước 3: Vì 6 ≥ 5 nên ta cộng 1 vào chữ số hàng nghìn (5 → 6) và thay ba chữ số cuối bằng 0 ⇒ 1 846 000 người."
  },
  {
    "id": "M7_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-c-c)",
    "category": "triangle_congruence",
    "difficulty": "easy",
    "question": "Hai tam giác bằng nhau là hai tam giác có:",
    "options": [
      "Chu vi bằng nhau",
      "Diện tích bằng nhau",
      "Các cạnh tương ứng bằng nhau và các góc tương ứng bằng nhau",
      "Ba góc bằng nhau"
    ],
    "correctIndex": 2,
    "hint": "Khái niệm 2 tam giác bằng nhau.",
    "explanation": "Bước 1: Nhắc lại định nghĩa hai tam giác bằng nhau: khi đặt chồng lên nhau chúng trùng khít hoàn toàn.\nBước 2: Do đó mọi cặp cạnh tương ứng đều bằng nhau và mọi cặp góc tương ứng đều bằng nhau.\nBước 3: Các điều kiện như \"chu vi bằng nhau\", \"diện tích bằng nhau\" hay \"ba góc bằng nhau\" đều CHƯA đủ để kết luận hai tam giác bằng nhau. Vậy chọn \"Các cạnh tương ứng bằng nhau và các góc tương ứng bằng nhau\"."
  },
  {
    "id": "M7_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-c-c)",
    "category": "triangle_congruence",
    "difficulty": "easy",
    "question": "Cho ΔABC = ΔDEF. Cạnh tương ứng với cạnh AC là:",
    "options": [
      "BC",
      "DF",
      "DE",
      "EF"
    ],
    "correctIndex": 1,
    "hint": "Vị trí đỉnh tương ứng: A <-> D, B <-> E, C <-> F => AC <-> DF.",
    "explanation": "Bước 1: Khi viết ΔABC = ΔDEF, thứ tự các đỉnh được ghi đúng theo cặp tương ứng:\n  A ↔ D;   B ↔ E;   C ↔ F.\nBước 2: Cạnh AC nối đỉnh thứ nhất (A) với đỉnh thứ ba (C).\nBước 3: Do đó cạnh tương ứng trong ΔDEF nối đỉnh thứ nhất (D) với đỉnh thứ ba (F), chính là cạnh DF."
  },
  {
    "id": "M7_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-c-c)",
    "category": "triangle_congruence",
    "difficulty": "medium",
    "question": "Trường hợp bằng nhau Cạnh - Cạnh - Cạnh (c-c-c) phát biểu là:",
    "options": [
      "Nếu ba góc của tam giác này bằng ba góc của tam giác kia thì bằng nhau",
      "Nếu ba cạnh của tam giác này bằng ba cạnh của tam giác kia thì hai tam giác đó bằng nhau",
      "Nếu hai cạnh bằng nhau thì bằng nhau",
      "Nếu một cạnh và hai góc bằng nhau thì bằng nhau"
    ],
    "correctIndex": 1,
    "hint": "Ba cặp cạnh tương ứng bằng nhau.",
    "explanation": "Bước 1: Trường hợp bằng nhau thứ nhất của tam giác là Cạnh – Cạnh – Cạnh (c-c-c).\nBước 2: Nội dung định lí: nếu ba cạnh của tam giác này bằng ba cạnh của tam giác kia thì hai tam giác đó bằng nhau.\nBước 3: Lưu ý \"ba góc bằng nhau\" (g-g-g) KHÔNG suy ra hai tam giác bằng nhau. Vậy chọn phát biểu đúng về ba cạnh."
  },
  {
    "id": "M7_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-c-c)",
    "category": "triangle_congruence",
    "difficulty": "medium",
    "question": "Cho ΔABC = ΔMNP có AB = 5 cm, BC = 7 cm, MP = 6 cm. Chu vi của tam giác MNP là:",
    "options": [
      "12 cm",
      "20 cm",
      "18 cm",
      "24 cm"
    ],
    "correctIndex": 2,
    "hint": "MN = AB = 5 cm, NP = BC = 7 cm, MP = 6 cm. Chu vi = 5 + 7 + 6 = 18 cm.",
    "explanation": "Bước 1: Từ ΔABC = ΔMNP ta ghép các đỉnh tương ứng: A ↔ M, B ↔ N, C ↔ P ⇒ các cạnh tương ứng bằng nhau:\n  MN = AB = 5 cm;   NP = BC = 7 cm.\nBước 2: Đề bài cho sẵn cạnh thứ ba của ΔMNP là MP = 6 cm.\nBước 3: Tính chu vi ΔMNP: MN + NP + MP = 5 + 7 + 6 = 18 (cm)."
  },
  {
    "id": "M7_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-c-c)",
    "category": "triangle_congruence",
    "difficulty": "medium",
    "question": "Cho đoạn thẳng AB. Vẽ cung tròn tâm A bán kính R và cung tròn tâm B bán kính R (với R > AB/2), chúng cắt nhau tại C và D. Khẳng định nào ĐÚNG?",
    "options": [
      "ΔACD = ΔBCD (c-c-c)",
      "AC ⊥ BC",
      "ΔABC là tam giác vuông",
      "AB = CD"
    ],
    "correctIndex": 0,
    "hint": "AC = BC = R và AD = BD = R, cạnh CD chung => ΔACD = ΔBCD.",
    "explanation": "Bước 1: Vì C và D cùng nằm trên cung tròn tâm A bán kính R và cung tròn tâm B bán kính R nên:\n  AC = BC = R   và   AD = BD = R.\nBước 2: Xét ΔACD và ΔBCD có: AC = BC (= R); AD = BD (= R); CD là cạnh chung.\nBước 3: Vậy ΔACD = ΔBCD theo trường hợp c-c-c. (Các khẳng định còn lại không luôn đúng với mọi R > AB/2.)"
  },
  {
    "id": "M7_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-c-c)",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Cho ΔABC có AB = AC. Gọi M là trung điểm của BC. Khi đó ΔABM = ΔACM theo trường hợp nào?",
    "options": [
      "c-g-c",
      "g-c-g",
      "Không bằng nhau",
      "c-c-c"
    ],
    "correctIndex": 3,
    "hint": "AB = AC (gt), MB = MC (M là trung điểm), AM là cạnh chung.",
    "explanation": "Bước 1: Xét ΔABM và ΔACM, liệt kê các yếu tố bằng nhau đã có:\n  • AB = AC (giả thiết)\n  • MB = MC (vì M là trung điểm của BC)\n  • AM là cạnh chung\nBước 2: Ta có đủ 3 cặp cạnh tương ứng bằng nhau.\nBước 3: Vậy ΔABM = ΔACM theo trường hợp c-c-c."
  },
  {
    "id": "M7_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-c-c)",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Tiếp tục với bài toán trên (ΔABM = ΔACM với AB = AC và M là trung điểm BC), số đo góc AMB là:",
    "options": [
      "60°",
      "180°",
      "90° (AM ⊥ BC)",
      "45°"
    ],
    "correctIndex": 2,
    "hint": "^AMB = ^AMC (2 góc tương ứng). Mà ^AMB + ^AMC = 180° (kề bù) => ^AMB = 90°.",
    "explanation": "Bước 1: Từ kết quả ΔABM = ΔACM ở câu trên, ta suy ra hai góc tương ứng bằng nhau: ∠AMB = ∠AMC.\nBước 2: Mặt khác, vì M nằm giữa B và C nên ∠AMB và ∠AMC là hai góc kề bù: ∠AMB + ∠AMC = 180°.\nBước 3: Do đó ∠AMB = ∠AMC = 180° : 2 = 90° (tức AM ⊥ BC)."
  },
  {
    "id": "M7_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-c-c)",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Cho tứ giác ABCD có AB = CD và AD = BC. Đường chéo AC chia tứ giác thành hai tam giác bằng nhau là:",
    "options": [
      "Không bằng nhau",
      "ΔABC = ΔADC",
      "ΔABC = ΔCDA (c-c-c)",
      "ΔABD = ΔCDB"
    ],
    "correctIndex": 2,
    "hint": "AB = CD, BC = DA, AC là cạnh chung => ΔABC = ΔCDA (c-c-c).",
    "explanation": "Bước 1: Xét ΔABC và ΔCDA, liệt kê ba cặp cạnh tương ứng bằng nhau:\n  • AB = CD (giả thiết)\n  • BC = DA (giả thiết)\n  • AC là cạnh chung\nBước 2: Chú ý thứ tự đỉnh tương ứng: A ↔ C, B ↔ D, C ↔ A (không được viết ΔABC = ΔADC vì AB đối diện CD chứ không phải AD).\nBước 3: Vậy ΔABC = ΔCDA theo trường hợp c-c-c."
  },
  {
    "id": "M7_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-c-c)",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Từ ΔABC = ΔCDA ở câu trên, ta suy ra được:",
    "options": [
      "AB // CD và AD // BC (ABCD là hình bình hành)",
      "Góc A = 90°",
      "AC ⊥ BD",
      "AB ⊥ BC"
    ],
    "correctIndex": 0,
    "hint": "^BAC = ^DCA => AB // CD (so le trong); ^BCA = ^DAC => AD // BC.",
    "explanation": "Bước 1: Từ ΔABC = ΔCDA (c-c-c), suy ra các cặp góc tương ứng bằng nhau:\n  • ∠BAC = ∠DCA\n  • ∠BCA = ∠DAC\nBước 2: Nhận xét vị trí góc:\n  • ∠BAC và ∠DCA ở vị trí so le trong (cát tuyến AC) ⇒ AB ∥ CD.\n  • ∠BCA và ∠DAC ở vị trí so le trong (cát tuyến AC) ⇒ AD ∥ BC.\nBước 3: Vậy AB ∥ CD và AD ∥ BC (tứ giác ABCD là hình bình hành)."
  },
  {
    "id": "M7_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-c-c)",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Cho ΔABC có AB = AC. Lấy D trên AB và E trên AC sao cho AD = AE. Nối B với E và C với D. Biết CD = BE, khi đó ΔADC = ΔAEB theo trường hợp nào?",
    "options": [
      "g-c-g",
      "Cạnh huyền - góc nhọn",
      "c-c-c",
      "c-g-c"
    ],
    "correctIndex": 2,
    "hint": "AD = AE (gt), AC = AB (gt), CD = BE (gt) => 3 cặp cạnh bằng nhau.",
    "explanation": "Bước 1: Xét hai tam giác ΔADC và ΔAEB, kiểm tra các cặp cạnh tương ứng:\n  • AD = AE (giả thiết)\n  • AC = AB (giả thiết)\n  • CD = BE (giả thiết)\nBước 2: Đề bài cho trực tiếp đủ 3 cặp cạnh bằng nhau, không cần dùng đến góc.\nBước 3: Vậy ΔADC = ΔAEB theo trường hợp c-c-c."
  },
  {
    "id": "M7_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-g-c)",
    "category": "triangle_congruence",
    "difficulty": "easy",
    "question": "Trong trường hợp bằng nhau Cạnh - Góc - Cạnh (c-g-c), góc bằng nhau phải là:",
    "options": [
      "Góc đối diện với cạnh lớn nhất",
      "Góc XEN GIỮA hai cạnh đã cho",
      "Góc bất kỳ",
      "Góc nhọn"
    ],
    "correctIndex": 1,
    "hint": "Góc bắt buộc phải nằm xen giữa hai cạnh.",
    "explanation": "Bước 1: Nhắc lại định lí Cạnh – Góc – Cạnh (c-g-c): nếu hai cạnh và góc XEN GIỮA của tam giác này bằng hai cạnh và góc xen giữa của tam giác kia thì hai tam giác đó bằng nhau.\nBước 2: Góc xen giữa là góc được tạo bởi chính hai cạnh đã cho (có đỉnh là giao điểm của hai cạnh đó).\nBước 3: Nếu góc không xen giữa hai cạnh (dạng c-c-g), hai tam giác chưa chắc bằng nhau. Vậy chọn \"Góc XEN GIỮA hai cạnh đã cho\"."
  },
  {
    "id": "M7_14_02",
    "week": 14,
    "semester": 1,
    "stage": 1,
    "topic": "Tam giác bằng nhau (c-g-c)",
    "category": "triangle_congruence",
    "difficulty": "easy",
    "question": "Góc xen giữa hai cạnh AB và AC trong tam giác ABC là góc nào?",
    "options": [
      "Góc C",
      "Góc B",
      "Góc ngoài tại A",
      "Góc A (hoặc ^BAC)"
    ],
    "correctIndex": 3,
    "hint": "Đỉnh chung của hai cạnh AB và AC là A.",
    "explanation": "Bước 1: Trong ΔABC, xét hai cạnh AB và AC.\nBước 2: Đỉnh chung của hai đoạn thẳng AB và AC là đỉnh A.\nBước 3: Do đó góc tạo bởi hai cạnh AB và AC (góc xen giữa chúng) là góc A (hay ∠BAC)."
  },
  {
    "id": "M7_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-g-c)",
    "category": "triangle_congruence",
    "difficulty": "medium",
    "question": "Cho tam giác ABC và tam giác DEF có AB = DE, góc B = góc E. Cần thêm điều kiện gì để ΔABC = ΔDEF (c-g-c)?",
    "options": [
      "BC = EF",
      "Góc A = Góc D",
      "Góc C = Góc F",
      "AC = DF"
    ],
    "correctIndex": 0,
    "hint": "Góc B xen giữa AB và BC. Góc E xen giữa DE và EF. Cần BC = EF.",
    "explanation": "Bước 1: Đã có AB = DE và ∠B = ∠E. Muốn áp dụng trường hợp c-g-c thì ∠B phải là góc xen giữa hai cạnh và ∠E phải là góc xen giữa hai cạnh tương ứng.\nBước 2: Trong ΔABC, ∠B kề với hai cạnh AB và BC. Trong ΔDEF, ∠E kề với hai cạnh DE và EF.\nBước 3: Đã có AB = DE nên điều kiện còn thiếu bắt buộc là BC = EF. (Nếu chọn AC = DF sẽ rơi vào c-c-g, không suy ra bằng nhau.)"
  },
  {
    "id": "M7_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-g-c)",
    "category": "triangle_congruence",
    "difficulty": "medium",
    "question": "Trường hợp bằng nhau c-g-c áp dụng cho hai tam giác vuông là trường hợp:",
    "options": [
      "Hai góc nhọn bằng nhau",
      "Cạnh huyền và một cạnh góc vuông",
      "Cạnh huyền và một góc nhọn",
      "Hai cạnh góc vuông bằng nhau"
    ],
    "correctIndex": 3,
    "hint": "Góc vuông 90° là góc xen giữa hai cạnh góc vuông.",
    "explanation": "Bước 1: Trong mỗi tam giác vuông, góc vuông (90°) luôn bằng nhau và nằm xen giữa hai cạnh góc vuông.\nBước 2: Áp dụng trường hợp c-g-c với góc xen giữa là góc vuông 90°, hai cạnh tạo nên góc đó chính là hai cạnh góc vuông.\nBước 3: Vậy trong tam giác vuông, trường hợp c-g-c trở thành trường hợp \"Hai cạnh góc vuông bằng nhau\"."
  },
  {
    "id": "M7_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-g-c)",
    "category": "triangle_congruence",
    "difficulty": "medium",
    "question": "Cho đoạn thẳng AB có trung điểm I. Qua I kẻ đường thẳng d vuông góc với AB. Lấy điểm M bất kỳ trên d. Khẳng định nào ĐÚNG?",
    "options": [
      "MA = 2MB",
      "MA < MB",
      "MA = MB (ΔAIM = ΔBIM)",
      "MA > MB"
    ],
    "correctIndex": 2,
    "hint": "ΔAIM = ΔBIM (c-g-c: IA = IB, góc AIM = BIM = 90°, IM chung) => MA = MB.",
    "explanation": "Bước 1: Xét hai tam giác vuông ΔAIM và ΔBIM (vuông tại I vì d ⊥ AB):\n  • IA = IB (vì I là trung điểm của AB)\n  • ∠AIM = ∠BIM = 90°\n  • IM là cạnh chung\nBước 2: Suy ra ΔAIM = ΔBIM theo trường hợp c-g-c (hay hai cạnh góc vuông).\nBước 3: Hai cạnh tương ứng bằng nhau ⇒ MA = MB. (Đây chính là tính chất điểm thuộc đường trung trực.)"
  },
  {
    "id": "M7_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-g-c)",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Cho góc xOy nhọn. Trên Ox lấy điểm A, trên Oy lấy điểm B sao cho OA = OB. Gọi Oz là tia phân giác của góc xOy. Lấy điểm C thuộc Oz. Khẳng định nào sau đây là ĐÚNG?",
    "options": [
      "ΔOAC = ΔOBC (c-c-c)",
      "CB ⊥ Oy",
      "CA ⊥ Ox",
      "ΔOAC = ΔOBC (c-g-c) và CA = CB"
    ],
    "correctIndex": 3,
    "hint": "OA = OB, ^AOC = ^BOC (Oz là phân giác), OC chung => c-g-c.",
    "explanation": "Bước 1: Xét ΔOAC và ΔOBC, liệt kê các yếu tố đã biết:\n  • OA = OB (giả thiết)\n  • ∠AOC = ∠BOC (vì Oz là tia phân giác của ∠xOy, C ∈ Oz)\n  • OC là cạnh chung\nBước 2: Hai góc bằng nhau đều xen giữa hai cặp cạnh bằng nhau ⇒ ΔOAC = ΔOBC (c-g-c).\nBước 3: Suy ra hai cạnh tương ứng CA = CB. (Không có dữ kiện để kết luận CA ⊥ Ox hay CB ⊥ Oy.)"
  },
  {
    "id": "M7_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-g-c)",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Cho tam giác ABC. Trên tia đối của tia AB lấy điểm D sao cho AD = AB. Trên tia đối của tia AC lấy điểm E sao cho AE = AC. Khẳng định nào ĐÚNG?",
    "options": [
      "BC = 2DE",
      "Góc B = Góc D = 90°",
      "ΔABC = ΔADE (c-g-c) và BC // DE",
      "ΔABC = ΔADE (c-c-c) và BC ⊥ DE"
    ],
    "correctIndex": 2,
    "hint": "AB = AD, AC = AE, ^BAC = ^DAE (đối đỉnh) => ΔABC = ΔADE (c-g-c) => ^B = ^D => BC // DE (so le trong).",
    "explanation": "Bước 1: Vì D thuộc tia đối tia AB và E thuộc tia đối tia AC nên hai đường thẳng BD và CE cắt nhau tại A, tạo hai góc đối đỉnh ∠BAC = ∠DAE.\nBước 2: Xét ΔABC và ΔADE có: AB = AD (gt); ∠BAC = ∠DAE (đối đỉnh); AC = AE (gt) ⇒ ΔABC = ΔADE (c-g-c).\nBước 3: Suy ra hai góc tương ứng ∠ABC = ∠ADE. Mà hai góc này ở vị trí so le trong (cát tuyến BD) nên BC ∥ DE. (Ngoài ra BC = DE.)"
  },
  {
    "id": "M7_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-g-c)",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Cho tam giác ABC có AB = AC. Lấy điểm M trên cạnh AB, điểm N trên cạnh AC sao cho AM = AN. Gọi O là giao điểm của BN và CM. Chứng minh ΔABN = ΔACM theo trường hợp nào?",
    "options": [
      "g-c-g",
      "c-g-c",
      "c-c-c",
      "Không bằng nhau"
    ],
    "correctIndex": 1,
    "hint": "AB = AC (gt), góc A chung, AN = AM (gt) => ΔABN = ΔACM (c-g-c).",
    "explanation": "Bước 1: Xét ΔABN và ΔACM, liệt kê các yếu tố bằng nhau:\n  • AB = AC (giả thiết)\n  • ∠A là góc chung (xen giữa AB, AN và xen giữa AC, AM)\n  • AN = AM (giả thiết)\nBước 2: Đúng thứ tự hai cạnh kề và góc xen giữa (cạnh – góc – cạnh).\nBước 3: Vậy ΔABN = ΔACM theo trường hợp c-g-c."
  },
  {
    "id": "M7_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-g-c)",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Từ kết quả ΔABN = ΔACM ở câu trên, ta suy ra được cặp góc tương ứng nào bằng nhau?",
    "options": [
      "Góc B = 90°",
      "Góc ABN = Góc ACM và Góc ANB = Góc AMC",
      "Góc A = 60°",
      "Góc C = 90°"
    ],
    "correctIndex": 1,
    "hint": "Hai tam giác bằng nhau có các góc tương ứng bằng nhau.",
    "explanation": "Bước 1: Từ ΔABN = ΔACM (đã chứng minh ở câu trên), ghép các đỉnh tương ứng: A ↔ A, B ↔ C, N ↔ M.\nBước 2: Các cặp góc tương ứng bằng nhau gồm:\n  • ∠ABN = ∠ACM\n  • ∠ANB = ∠AMC\n  • ∠BAN = ∠CAM (góc A chung)\nBước 3: Đối chiếu đáp án: chọn \"Góc ABN = Góc ACM và Góc ANB = Góc AMC\"."
  },
  {
    "id": "M7_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (c-g-c)",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Cho đoạn thẳng AB và CD cắt nhau tại trung điểm O của mỗi đoạn. Khi đó AC và BD có mối quan hệ gì?",
    "options": [
      "AC ⊥ BD",
      "AC = 2BD",
      "Không có quan hệ gì",
      "AC = BD và AC // BD"
    ],
    "correctIndex": 3,
    "hint": "ΔOAC = ΔOBD (c-g-c: OA = OB, ^AOC = ^BOD đối đỉnh, OC = OD) => AC = BD và ^OAC = ^OBD => AC // BD.",
    "explanation": "Bước 1: Vì O là trung điểm của cả AB và CD nên OA = OB và OC = OD. Lại có ∠AOC = ∠BOD (hai góc đối đỉnh).\nBước 2: Xét ΔOAC và ΔOBD có: OA = OB; ∠AOC = ∠BOD; OC = OD ⇒ ΔOAC = ΔOBD (c-g-c).\nBước 3: Suy ra AC = BD (cạnh tương ứng) và ∠OAC = ∠OBD (góc tương ứng, ở vị trí so le trong) ⇒ AC ∥ BD. Vậy AC = BD và AC ∥ BD."
  },
  {
    "id": "M7_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (g-c-g)",
    "category": "triangle_congruence",
    "difficulty": "easy",
    "question": "Trong trường hợp bằng nhau Góc - Cạnh - Góc (g-c-g), cạnh bằng nhau phải là:",
    "options": [
      "Cạnh đối diện với góc lớn nhất",
      "Cạnh nhỏ nhất",
      "Cạnh KỀ giữa hai góc đó",
      "Cạnh bất kỳ"
    ],
    "correctIndex": 2,
    "hint": "Cạnh phải là cạnh kề nằm giữa hai góc.",
    "explanation": "Bước 1: Nhắc lại định lí Góc – Cạnh – Góc (g-c-g): nếu một cạnh và hai góc kề của tam giác này bằng một cạnh và hai góc kề của tam giác kia thì hai tam giác đó bằng nhau.\nBước 2: Hai góc kề với một cạnh có đỉnh chính là hai đầu mút của cạnh đó (cạnh nằm giữa hai góc).\nBước 3: Vậy cạnh bằng nhau phải là \"Cạnh KỀ giữa hai góc đó\"."
  },
  {
    "id": "M7_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (g-c-g)",
    "category": "triangle_congruence",
    "difficulty": "easy",
    "question": "Hai góc kề cạnh BC của tam giác ABC là:",
    "options": [
      "Góc B và Góc C",
      "Góc A và Góc B",
      "Góc A và Góc C",
      "Góc A"
    ],
    "correctIndex": 0,
    "hint": "Hai đầu mút của đoạn BC là đỉnh B và C.",
    "explanation": "Bước 1: Hai đầu mút của đoạn thẳng BC là đỉnh B và đỉnh C.\nBước 2: Góc kề với cạnh BC là hai góc nhận BC làm một cạnh, tức là ∠B (∠ABC) và ∠C (∠ACB).\nBước 3: Còn ∠A là góc đối diện cạnh BC. Vậy hai góc kề cạnh BC là Góc B và Góc C."
  },
  {
    "id": "M7_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (g-c-g)",
    "category": "triangle_congruence",
    "difficulty": "medium",
    "question": "Cho ΔABC và ΔMNP có góc B = góc N, BC = NP. Cần thêm điều kiện gì để ΔABC = ΔMNP (g-c-g)?",
    "options": [
      "Góc C = Góc P",
      "Góc A = Góc M",
      "AB = MN",
      "AC = MP"
    ],
    "correctIndex": 0,
    "hint": "Cạnh BC có 2 góc kề là B và C. Cạnh NP có 2 góc kề là N và P. Đã có góc B = N nên cần thêm góc C = P.",
    "explanation": "Bước 1: Đã có cạnh BC = NP và một cặp góc kề ∠B = ∠N.\nBước 2: Để áp dụng trường hợp g-c-g, cần thêm cặp góc kề còn lại ở hai đầu mút kia của cạnh BC và NP.\nBước 3: Hai đầu mút còn lại là C (ứng với P) nên điều kiện cần thêm là ∠C = ∠P."
  },
  {
    "id": "M7_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (g-c-g)",
    "category": "triangle_congruence",
    "difficulty": "medium",
    "question": "Trường hợp bằng nhau của tam giác vuông: 'Cạnh góc vuông và góc nhọn kề' là hệ quả của trường hợp:",
    "options": [
      "g-c-g",
      "c-g-c",
      "Cạnh huyền - cạnh góc vuông",
      "c-c-c"
    ],
    "correctIndex": 0,
    "hint": "Góc vuông + cạnh góc vuông + góc nhọn kề.",
    "explanation": "Bước 1: Trong hai tam giác vuông đã có sẵn một cặp góc bằng nhau là hai góc vuông (cùng bằng 90°).\nBước 2: Xét một cạnh góc vuông: hai góc kề của nó chính là góc vuông 90° và góc nhọn kề cạnh góc vuông đó.\nBước 3: Vì có đủ 2 góc kề và cạnh ở giữa nên trường hợp \"Cạnh góc vuông – góc nhọn kề\" là hệ quả trực tiếp của g-c-g."
  },
  {
    "id": "M7_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (g-c-g)",
    "category": "triangle_congruence",
    "difficulty": "medium",
    "question": "Trường hợp bằng nhau: 'Cạnh huyền - Góc nhọn' phát biểu là:",
    "options": [
      "Nếu hai góc nhọn bằng nhau thì bằng nhau",
      "Nếu cạnh huyền và một góc nhọn của tam giác vuông này bằng cạnh huyền và một góc nhọn của tam giác vuông kia thì hai tam giác vuông đó bằng nhau",
      "Chỉ đúng khi góc nhọn bằng 45°",
      "Nếu cạnh huyền bằng nhau thì bằng nhau"
    ],
    "correctIndex": 1,
    "hint": "Hệ quả đặc biệt quan trọng dành cho tam giác vuông.",
    "explanation": "Bước 1: Trong tam giác vuông, hai góc nhọn phụ nhau nên nếu một góc nhọn bằng nhau thì góc nhọn còn lại cũng bằng nhau; khi đó cả hai góc kề với cạnh huyền đều bằng nhau.\nBước 2: Áp dụng trường hợp g-c-g (cho cạnh huyền và hai góc nhọn kề nó), hai tam giác vuông bằng nhau.\nBước 3: Do đó phát biểu đúng là: \"Nếu cạnh huyền và một góc nhọn của tam giác vuông này bằng cạnh huyền và một góc nhọn của tam giác vuông kia thì hai tam giác vuông đó bằng nhau\"."
  },
  {
    "id": "M7_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (g-c-g)",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Điểm nằm trên tia phân giác của một góc thì:",
    "options": [
      "Nằm vuông góc với hai cạnh",
      "Có khoảng cách đến hai cạnh gấp đôi nhau",
      "Cách đều đỉnh của góc",
      "Cách đều hai cạnh của góc đó"
    ],
    "correctIndex": 3,
    "hint": "Tính chất tia phân giác: Δ vuông cạnh huyền góc nhọn => d1 = d2.",
    "explanation": "Bước 1: Lấy điểm M trên tia phân giác Oz của ∠xOy. Kẻ MH ⊥ Ox (H ∈ Ox) và MK ⊥ Oy (K ∈ Oy). Khoảng cách từ M đến hai cạnh góc là MH và MK.\nBước 2: Xét hai tam giác vuông ΔOHM và ΔOKM: cạnh huyền OM chung; ∠HOM = ∠KOM (Oz là tia phân giác).\nBước 3: Suy ra ΔOHM = ΔOKM (cạnh huyền – góc nhọn) ⇒ MH = MK. Vậy điểm nằm trên tia phân giác của một góc cách đều hai cạnh của góc đó."
  },
  {
    "id": "M7_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (g-c-g)",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Cho tam giác ABC có góc B = góc C. Kẻ BD vuông góc AC tại D, CE vuông góc AB tại E. Khi đó ΔABD = ΔACE theo trường hợp nào?",
    "options": [
      "Hai cạnh góc vuông",
      "c-g-c",
      "Cạnh huyền - góc nhọn (hoặc g-c-g)",
      "c-c-c"
    ],
    "correctIndex": 2,
    "hint": "Góc A chung, góc D = E = 90°, AB = AC => Cạnh huyền - Góc nhọn.",
    "explanation": "Bước 1: Vì ΔABC có ∠B = ∠C nên ΔABC cân tại A, suy ra hai cạnh bên bằng nhau: AB = AC.\nBước 2: Xét ΔABD (vuông tại D) và ΔACE (vuông tại E):\n  • Cạnh huyền AB = AC\n  • ∠A là góc nhọn chung\nBước 3: Vậy ΔABD = ΔACE theo trường hợp Cạnh huyền – góc nhọn (cũng là hệ quả của g-c-g)."
  },
  {
    "id": "M7_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (g-c-g)",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Từ ΔABD = ΔACE ở câu trên, ta suy ra được:",
    "options": [
      "BD // CE",
      "BD = CE (Hai đường cao tương ứng bằng nhau)",
      "BD = 2CE",
      "BD ⊥ CE"
    ],
    "correctIndex": 1,
    "hint": "Hai tam giác bằng nhau có các cạnh tương ứng bằng nhau.",
    "explanation": "Bước 1: Từ ΔABD = ΔACE đã chứng minh ở câu trên, ghép đúng thứ tự đỉnh: A ↔ A, B ↔ C, D ↔ E.\nBước 2: Hai cạnh tương ứng là BD và CE (đồng thời là hai đường cao ứng với hai cạnh bên AC, AB).\nBước 3: Do đó BD = CE (hai đường cao tương ứng bằng nhau)."
  },
  {
    "id": "M7_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (g-c-g)",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Cho góc xOy. Lấy A thuộc Ox, B thuộc Oy sao cho OA = OB. Kẻ AH vuông góc Oy tại H, BK vuông góc Ox tại K. Gọi I là giao điểm của AH và BK. Khẳng định nào sau đây SAI?",
    "options": [
      "OI vuông góc với phân giác góc xOy",
      "ΔOAH = ΔOBK",
      "IA = IB",
      "OI là tia phân giác của góc xOy"
    ],
    "correctIndex": 0,
    "hint": "OI chính là tia phân giác của góc xOy chứ không thể vuông góc với phân giác.",
    "explanation": "Bước 1: Xét ΔOAH và ΔOBK vuông tại H, K: OA = OB (gt), ∠O chung ⇒ ΔOAH = ΔOBK (cạnh huyền – góc nhọn) ⇒ OH = OK (nên khẳng định B đúng).\nBước 2: Xét hai tam giác vuông ΔOIK và ΔOIH (vuông tại K, H vì BK ⊥ Ox, AH ⊥ Oy): cạnh huyền OI chung, cạnh góc vuông OK = OH ⇒ ΔOIK = ΔOIH (cạnh huyền – cạnh góc vuông).\nBước 3: Suy ra ∠KOI = ∠HOI (tức OI LÀ tia phân giác ∠xOy, D đúng) và IK = IH ⇒ IA = AH - IH = BK - IK = IB (C đúng). Vậy khẳng định SAI là \"OI vuông góc với phân giác góc xOy\"."
  },
  {
    "id": "M7_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác bằng nhau (g-c-g)",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Để đo khoảng cách giữa hai điểm A và B bên bờ sông mà không cần qua sông, người ta dựng tam giác vuông bằng nhau trên bờ. Cơ sở hình học của phương pháp này là trường hợp bằng nhau nào?",
    "options": [
      "g-c-g",
      "c-c-c",
      "Đồng dạng",
      "Bất đẳng thức tam giác"
    ],
    "correctIndex": 0,
    "hint": "Dựng đoạn thẳng và 2 góc vuông/bằng nhau để tạo 2 tam giác bằng nhau theo g-c-g.",
    "explanation": "Bước 1: Để đo AB không thể băng qua sông, người ta dựng đoạn OC = OA trên tia đối của tia OA, dựng hai góc vuông (hoặc hai góc bằng nhau) tại A và C, rồi xác định D sao cho O, B, D thẳng hàng.\nBước 2: Xét ΔOAB và ΔOCD có: ∠OAB = ∠OCD (= 90°); OA = OC; ∠AOB = ∠COD (đối đỉnh).\nBước 3: Suy ra ΔOAB = ΔOCD theo trường hợp g-c-g ⇒ AB = CD (đo trực tiếp CD trên bờ)."
  },
  {
    "id": "M7_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác cân & Đường trung trực",
    "category": "triangle_congruence",
    "difficulty": "easy",
    "question": "Tam giác cân là tam giác có:",
    "options": [
      "Một góc vuông",
      "Ba cạnh bằng nhau",
      "Ba góc bằng nhau",
      "Hai cạnh bằng nhau"
    ],
    "correctIndex": 3,
    "hint": "Định nghĩa tam giác cân.",
    "explanation": "Bước 1: Nhắc lại định nghĩa: tam giác cân là tam giác có hai cạnh bằng nhau.\nBước 2: Hai cạnh bằng nhau gọi là hai cạnh bên, cạnh còn lại là cạnh đáy; đỉnh chung của hai cạnh bên gọi là đỉnh của tam giác cân.\nBước 3: (Tam giác có ba cạnh bằng nhau là tam giác đều — trường hợp đặc biệt.) Vậy chọn \"Hai cạnh bằng nhau\"."
  },
  {
    "id": "M7_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác cân & Đường trung trực",
    "category": "triangle_congruence",
    "difficulty": "easy",
    "question": "Trong một tam giác cân, hai góc ở đáy có tính chất gì?",
    "options": [
      "Có tổng bằng 90°",
      "Luôn là góc tù",
      "Bằng nhau",
      "Có tổng bằng 180°"
    ],
    "correctIndex": 2,
    "hint": "Tính chất: Hai góc ở đáy của tam giác cân thì bằng nhau.",
    "explanation": "Bước 1: Xét ΔABC cân tại A (AB = AC). Kẻ tia phân giác AD của ∠A (D ∈ BC).\nBước 2: Xét ΔABD và ΔACD có: AB = AC; ∠BAD = ∠CAD; AD chung ⇒ ΔABD = ΔACD (c-g-c).\nBước 3: Suy ra hai góc tương ứng ở đáy bằng nhau: ∠B = ∠C."
  },
  {
    "id": "M7_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác cân & Đường trung trực",
    "category": "triangle_congruence",
    "difficulty": "medium",
    "question": "Tam giác đều là tam giác có:",
    "options": [
      "Một góc bằng 90°",
      "Ba cạnh bằng nhau và ba góc bằng nhau (cùng bằng 60°)",
      "Hai cạnh bằng nhau",
      "Hai góc bằng 45°"
    ],
    "correctIndex": 1,
    "hint": "Tam giác có 3 cạnh bằng nhau, 3 góc bằng nhau = 180°/3 = 60°.",
    "explanation": "Bước 1: Định nghĩa: tam giác đều là tam giác có ba cạnh bằng nhau.\nBước 2: Áp dụng tính chất tam giác cân cho từng cặp cạnh: ∠A = ∠B và ∠B = ∠C ⇒ ∠A = ∠B = ∠C.\nBước 3: Vì ∠A + ∠B + ∠C = 180° nên mỗi góc bằng 180° : 3 = 60°. Vậy chọn \"Ba cạnh bằng nhau và ba góc bằng nhau (cùng bằng 60°)\"."
  },
  {
    "id": "M7_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác cân & Đường trung trực",
    "category": "triangle_congruence",
    "difficulty": "medium",
    "question": "Cho tam giác ABC cân tại A có góc A = 80°. Số đo của góc B và góc C ở đáy là:",
    "options": [
      "60°",
      "50°",
      "100°",
      "40°"
    ],
    "correctIndex": 1,
    "hint": "(180° - 80°) / 2 = 100° / 2 = 50°.",
    "explanation": "Bước 1: Vì ΔABC cân tại A nên hai góc ở đáy bằng nhau: ∠B = ∠C.\nBước 2: Áp dụng định lí tổng ba góc: ∠B + ∠C = 180° - ∠A = 180° - 80° = 100°.\nBước 3: Do ∠B = ∠C nên ∠B = ∠C = 100° : 2 = 50°."
  },
  {
    "id": "M7_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác cân & Đường trung trực",
    "category": "triangle_congruence",
    "difficulty": "medium",
    "question": "Đường thẳng vuông góc với đoạn thẳng tại TRUNG ĐIỂM của nó được gọi là:",
    "options": [
      "Đường trung tuyến",
      "Đường phân giác",
      "Đường cao",
      "Đường trung trực của đoạn thẳng"
    ],
    "correctIndex": 3,
    "hint": "Trung (trung điểm) + Trực (vuông góc).",
    "explanation": "Bước 1: Tách nghĩa cụm từ:\n  • \"Trung\": đi qua trung điểm của đoạn thẳng.\n  • \"Trực\": vuông góc với đoạn thẳng.\nBước 2: Theo định nghĩa, đường thẳng vuông góc với một đoạn thẳng tại trung điểm của nó gọi là đường trung trực của đoạn thẳng đó.\nBước 3: Lưu ý không nhầm với trung tuyến (chỉ qua trung điểm), đường cao (chỉ vuông góc) hay phân giác (chia đôi góc)."
  },
  {
    "id": "M7_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác cân & Đường trung trực",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Điểm nằm trên đường trung trực của một đoạn thẳng thì có tính chất:",
    "options": [
      "Nằm giữa hai đầu mút",
      "Cách đều gốc tọa độ",
      "Cách đều hai đầu mút của đoạn thẳng đó (MA = MB)",
      "Tạo với hai đầu mút góc 90°"
    ],
    "correctIndex": 2,
    "hint": "Định lí tính chất điểm thuộc đường trung trực.",
    "explanation": "Bước 1: Gọi d là đường trung trực của đoạn thẳng AB tại trung điểm I, lấy M ∈ d (nếu M ≡ I thì MA = MB hiển nhiên).\nBước 2: Nếu M ≠ I, xét ΔAIM và ΔBIM vuông tại I: IA = IB (I là trung điểm), IM chung ⇒ ΔAIM = ΔBIM (hai cạnh góc vuông).\nBước 3: Suy ra MA = MB. Vậy mọi điểm nằm trên đường trung trực của một đoạn thẳng đều cách đều hai đầu mút của đoạn thẳng đó."
  },
  {
    "id": "M7_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác cân & Đường trung trực",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Một tam giác cân có một góc bằng 60° thì tam giác đó là:",
    "options": [
      "Tam giác nhọn bất kỳ",
      "Tam giác tù",
      "Tam giác vuông cân",
      "Tam giác đều"
    ],
    "correctIndex": 3,
    "hint": "Dấu hiệu nhận biết tam giác đều: Tam giác cân có 1 góc = 60° là tam giác đều.",
    "explanation": "Bước 1: Xét hai trường hợp của tam giác cân có một góc bằng 60°:\n  • TH1 (góc ở đỉnh bằng 60°): mỗi góc ở đáy bằng (180° - 60°)/2 = 60° ⇒ cả 3 góc đều bằng 60°.\n  • TH2 (một góc ở đáy bằng 60°): góc đáy kia cũng bằng 60° ⇒ góc ở đỉnh bằng 180° - 60° - 60° = 60°.\nBước 2: Trong cả hai trường hợp, tam giác có cả ba góc đều bằng 60°.\nBước 3: Kết luận: tam giác cân có một góc bằng 60° là tam giác đều."
  },
  {
    "id": "M7_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác cân & Đường trung trực",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Tam giác vuông cân là tam giác vuông có:",
    "options": [
      "Cạnh huyền bằng cạnh góc vuông",
      "Hai cạnh góc vuông bằng nhau và hai góc nhọn bằng 45°",
      "Ba cạnh bằng nhau",
      "Hai góc nhọn bằng 60° và 30°"
    ],
    "correctIndex": 1,
    "hint": "Vừa vuông (90°) vừa cân (2 góc nhọn = 90°/2 = 45°).",
    "explanation": "Bước 1: Tam giác vuông cân là tam giác vừa vuông (có một góc bằng 90°) vừa cân (hai cạnh góc vuông bằng nhau — vì cạnh huyền luôn lớn hơn cạnh góc vuông).\nBước 2: Hai góc nhọn là hai góc ở đáy nên bằng nhau và có tổng bằng 90°.\nBước 3: Vậy mỗi góc nhọn bằng 90° : 2 = 45°. Chọn \"Hai cạnh góc vuông bằng nhau và hai góc nhọn bằng 45°\"."
  },
  {
    "id": "M7_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác cân & Đường trung trực",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Trong một tam giác cân, đường phân giác xuất phát từ đỉnh đối diện với đáy đồng thời là:",
    "options": [
      "Chỉ là đường cao",
      "Đường song song với đáy",
      "Chỉ là đường phân giác",
      "Đường trung tuyến, đường cao và đường trung trực của cạnh đáy"
    ],
    "correctIndex": 3,
    "hint": "Bốn đường trùng nhau xuất phát từ đỉnh của tam giác cân.",
    "explanation": "Bước 1: Gọi ΔABC cân tại A, AD là tia phân giác góc ở đỉnh A (D ∈ BC). Khi đó ΔABD = ΔACD (c-g-c).\nBước 2: Suy ra:\n  • DB = DC ⇒ AD là đường trung tuyến.\n  • ∠ADB = ∠ADC = 180°/2 = 90° ⇒ AD ⊥ BC ⇒ AD là đường cao.\nBước 3: Vừa vuông góc tại BC vừa qua trung điểm D của BC ⇒ AD đồng thời là đường trung trực của cạnh đáy BC."
  },
  {
    "id": "M7_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Tam giác cân & Đường trung trực",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Cho tam giác ABC cân tại A có góc A = 120°. Kẻ AH vuông góc với BC tại H. Trên cạnh BC lấy điểm D sao cho BD = BA. Tam giác ABD là tam giác gì?",
    "options": [
      "Tam giác vuông cân",
      "Tam giác vuông tại A",
      "Tam giác cân tại B có góc đáy bằng 75°",
      "Tam giác đều"
    ],
    "correctIndex": 2,
    "hint": "^B = (180° - 120°)/2 = 30°. BA = BD => ΔABD cân tại B. Góc đáy = (180° - 30°)/2 = 75°.",
    "explanation": "Bước 1: Trong ΔABC cân tại A có ∠A = 120°, hai góc ở đáy bằng nhau:\n  ∠B = ∠C = (180° - 120°)/2 = 30°.\nBước 2: Vì BD = BA (gt) nên ΔABD là tam giác cân tại B, với góc ở đỉnh ∠ABD = ∠B = 30°.\nBước 3: Hai góc ở đáy của ΔABD bằng: ∠BAD = ∠BDA = (180° - 30°)/2 = 75°. Vậy chọn \"Tam giác cân tại B có góc đáy bằng 75°\"."
  },
  {
    "id": "M7_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Thu thập & Biểu diễn dữ liệu",
    "category": "statistics_probability",
    "difficulty": "easy",
    "question": "Dữ liệu thu thập được phân thành hai loại chính là:",
    "options": [
      "Dữ liệu đúng và Dữ liệu sai",
      "Dữ liệu cũ và Dữ liệu mới",
      "Dữ liệu tròn và Dữ liệu thẳng",
      "Dữ liệu định tính (chữ, phân loại) và Dữ liệu định lượng (số)"
    ],
    "correctIndex": 3,
    "hint": "Định tính (chất lượng, tên gọi) và Định lượng (số lượng, đo đạc).",
    "explanation": "Bước 1: Trong thống kê, dữ liệu thu thập được chia thành hai nhóm dựa vào bản chất giá trị:\n  • Dữ liệu định tính (không phải là số): tên gọi, màu sắc, sở thích, xếp loại…\n  • Dữ liệu định lượng (là số): điểm số, chiều cao, nhiệt độ, số lượng…\nBước 2: Hai nhóm này giúp chọn đúng loại bảng thống kê và biểu đồ phù hợp.\nBước 3: Vậy chọn \"Dữ liệu định tính (chữ, phân loại) và Dữ liệu định lượng (số)\"."
  },
  {
    "id": "M7_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Thu thập & Biểu diễn dữ liệu",
    "category": "statistics_probability",
    "difficulty": "easy",
    "question": "Biểu đồ hình quạt tròn thường được dùng để biểu diễn:",
    "options": [
      "Tọa độ các điểm",
      "Sự thay đổi của một đại lượng theo thời gian",
      "Số lượng tuyệt đối",
      "Tỉ lệ phần trăm (%) của từng phần trong tổng thể"
    ],
    "correctIndex": 3,
    "hint": "Hình tròn biểu thị 100% tổng thể, chia thành các hình quạt.",
    "explanation": "Bước 1: Biểu đồ hình quạt tròn chia toàn bộ hình tròn (tương ứng 100% và góc ở tâm 360°) thành các hình quạt.\nBước 2: Mỗi hình quạt biểu diễn một thành phần, có diện tích và góc ở tâm tỉ lệ thuận với tỉ lệ phần trăm của thành phần đó.\nBước 3: Do đó biểu đồ hình quạt tròn thường dùng để biểu diễn \"Tỉ lệ phần trăm (%) của từng phần trong tổng thể\"."
  },
  {
    "id": "M7_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Thu thập & Biểu diễn dữ liệu",
    "category": "statistics_probability",
    "difficulty": "medium",
    "question": "Biểu đồ đoạn thẳng thích hợp nhất để biểu diễn:",
    "options": [
      "Danh sách tên học sinh",
      "So sánh diện tích các nước",
      "Xu hướng thay đổi, tăng giảm của dữ liệu theo thời gian (năm, tháng, ngày)",
      "Cơ cấu tỉ lệ các loại hoa quả"
    ],
    "correctIndex": 2,
    "hint": "Đoạn thẳng nối các điểm thể hiện sự tăng trưởng/thay đổi theo dòng thời gian.",
    "explanation": "Bước 1: So sánh công dụng các loại biểu đồ:\n  • Biểu đồ quạt tròn: cơ cấu, tỉ lệ phần trăm.\n  • Biểu đồ cột: so sánh số lượng giữa các đối tượng.\n  • Biểu đồ đoạn thẳng: nối các điểm theo mốc thời gian (năm, tháng, ngày, giờ).\nBước 2: Đường gấp khúc tạo bởi các đoạn thẳng giúp thấy rõ xu hướng tăng, giảm hay ổn định qua thời gian.\nBước 3: Vậy chọn \"Xu hướng thay đổi, tăng giảm của dữ liệu theo thời gian (năm, tháng, ngày)\"."
  },
  {
    "id": "M7_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Thu thập & Biểu diễn dữ liệu",
    "category": "statistics_probability",
    "difficulty": "medium",
    "question": "Trong biểu đồ hình quạt tròn, một hình quạt chiếm 25% diện tích hình tròn tương ứng với góc ở tâm có số đo bằng:",
    "options": [
      "90°",
      "180°",
      "45°",
      "60°"
    ],
    "correctIndex": 0,
    "hint": "25% của 360° = 360° * 0.25 = 90°.",
    "explanation": "Bước 1: Cả hình tròn (100%) ứng với góc ở tâm bằng 360°.\nBước 2: Tính góc ở tâm ứng với 25% hình tròn: 360° · 25% = 360° · (25/100) = 360° / 4.\nBước 3: Kết quả: 90° (góc vuông)."
  },
  {
    "id": "M7_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Thu thập & Biểu diễn dữ liệu",
    "category": "statistics_probability",
    "difficulty": "medium",
    "question": "Lớp 7A có 40 học sinh. Biểu đồ quạt tròn cho biết có 40% học sinh Giỏi, 50% Khá, còn lại là Đạt. Số học sinh Đạt của lớp 7A là:",
    "options": [
      "16 học sinh",
      "4 học sinh (10%)",
      "5 học sinh",
      "8 học sinh"
    ],
    "correctIndex": 1,
    "hint": "Tỉ lệ Đạt = 100% - (40% + 50%) = 10%. Số học sinh = 40 * 10% = 4.",
    "explanation": "Bước 1: Tổng tỉ lệ phần trăm cả lớp là 100%. Tính tỉ lệ học sinh Đạt:\n  100% - (40% + 50%) = 100% - 90% = 10%.\nBước 2: Tính số học sinh Đạt trên tổng 40 học sinh:\n  40 · 10% = 40 · 0,1 = 4 (học sinh).\nBước 3: Kiểm tra lại: Giỏi 16 + Khá 20 + Đạt 4 = 40 học sinh (đúng). Vậy có 4 học sinh Đạt (10%)."
  },
  {
    "id": "M7_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Thu thập & Biểu diễn dữ liệu",
    "category": "statistics_probability",
    "difficulty": "hard",
    "question": "Dữ liệu nào sau đây là DỮ LIỆU ĐỊNH LƯỢNG RỜI RẠC (đếm được bằng số nguyên)?",
    "options": [
      "Màu sắc yêu thích của các bạn",
      "Chiều cao của các vận động viên bóng rổ (cm)",
      "Số anh chị em ruột trong gia đình của học sinh",
      "Nhiệt độ trung bình các ngày trong tuần (°C)"
    ],
    "correctIndex": 2,
    "hint": "Số người, số vật thể là số nguyên đếm được (rời rạc); chiều cao, nhiệt độ là dữ liệu liên tục.",
    "explanation": "Bước 1: Phân loại từng phương án:\n  • Màu sắc yêu thích: dữ liệu định tính (không phải số).\n  • Chiều cao (cm), nhiệt độ (°C): dữ liệu định lượng liên tục (nhận giá trị thực bất kì trong một khoảng).\nBước 2: Số anh chị em ruột chỉ nhận các giá trị nguyên không âm đếm được {0; 1; 2; 3; …}.\nBước 3: Vì vậy \"Số anh chị em ruột trong gia đình của học sinh\" là dữ liệu định lượng rời rạc."
  },
  {
    "id": "M7_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Thu thập & Biểu diễn dữ liệu",
    "category": "statistics_probability",
    "difficulty": "hard",
    "question": "Khi điều tra về phương tiện đi học của học sinh một trường THCS, bạn Nam ghi nhận bảng dữ liệu gồm các phương tiện: Xe đạp, Xe đạp điện, Đi bộ, Xe buýt, Máy bay, Bố mẹ đưa đón. Giá trị nào trong bảng dữ liệu là KHÔNG HỢP LÝ?",
    "options": [
      "Máy bay",
      "Xe đạp điện",
      "Đi bộ",
      "Xe buýt"
    ],
    "correctIndex": 0,
    "hint": "Học sinh đi học hàng ngày không thể dùng phương tiện máy bay.",
    "explanation": "Bước 1: Xem xét ngữ cảnh thực tế của cuộc điều tra: phương tiện đi học hằng ngày của học sinh THCS.\nBước 2: Các phương tiện xe đạp, xe đạp điện, đi bộ, xe buýt, bố mẹ đưa đón đều phù hợp và phổ biến.\nBước 3: \"Máy bay\" hoàn toàn phi thực tế cho việc đi học hằng ngày, nên đây là giá trị dữ liệu không hợp lý."
  },
  {
    "id": "M7_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Thu thập & Biểu diễn dữ liệu",
    "category": "statistics_probability",
    "difficulty": "hard",
    "question": "Biểu đồ đoạn thẳng ghi nhận nhiệt độ lúc 12h trưa từ Thứ Hai đến Chủ Nhật lần lượt là: 26°C, 27°C, 29°C, 31°C, 30°C, 28°C, 25°C. Nhiệt độ trung bình lúc 12h trưa trong tuần đó là:",
    "options": [
      "28°C",
      "28.5°C",
      "29°C",
      "27.5°C"
    ],
    "correctIndex": 0,
    "hint": "(26 + 27 + 29 + 31 + 30 + 28 + 25) / 7 = 196 / 7 = 28°C.",
    "explanation": "Bước 1: Tính tổng nhiệt độ 7 ngày trong tuần:\n  26 + 27 + 29 + 31 + 30 + 28 + 25 = 196 (°C).\nBước 2: Áp dụng công thức số trung bình cộng: tổng các giá trị chia cho số ngày (7).\nBước 3: Nhiệt độ trung bình là: 196 : 7 = 28 (°C)."
  },
  {
    "id": "M7_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Thu thập & Biểu diễn dữ liệu",
    "category": "statistics_probability",
    "difficulty": "hard",
    "question": "Trong một biểu đồ hình quạt tròn biểu diễn ngân sách chi tiêu của gia đình: Tiền ăn chiếm góc ở tâm 144°. Tỉ lệ phần trăm ngân sách chi cho tiền ăn là:",
    "options": [
      "40%",
      "45%",
      "36%",
      "30%"
    ],
    "correctIndex": 0,
    "hint": "144° / 360° = 0.4 = 40%.",
    "explanation": "Bước 1: Cả hình tròn ứng với góc ở tâm 360° tương đương 100% ngân sách.\nBước 2: Tỉ lệ phần trăm tương ứng với góc ở tâm 144° là: (144° / 360°) · 100%.\nBước 3: Rút gọn 144/360 = 2/5 = 0,4 ⇒ 0,4 · 100% = 40%."
  },
  {
    "id": "M7_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Thu thập & Biểu diễn dữ liệu",
    "category": "statistics_probability",
    "difficulty": "hard",
    "question": "Một công ty có 120 nhân viên. Kết quả đánh giá cuối năm: 30% Xuất sắc, 45% Tốt, 20% Hoàn thành nhiệm vụ, còn lại là Chưa hoàn thành. Số nhân viên Chưa hoàn thành nhiệm vụ là:",
    "options": [
      "6 nhân viên (5%)",
      "10 nhân viên",
      "4 nhân viên",
      "8 nhân viên"
    ],
    "correctIndex": 0,
    "hint": "Tỉ lệ chưa hoàn thành = 100% - (30% + 45% + 20%) = 5%. Số người = 120 * 5% = 6.",
    "explanation": "Bước 1: Tổng tỉ lệ nhân viên là 100%. Tính tỉ lệ nhân viên Chưa hoàn thành nhiệm vụ:\n  100% - (30% + 45% + 20%) = 100% - 95% = 5%.\nBước 2: Tính số nhân viên tương ứng trên tổng 120 người:\n  120 · 5% = 120 · 0,05 = 6 (nhân viên).\nBước 3: Kiểm tra: 36 + 54 + 24 + 6 = 120 (đúng). Vậy có 6 nhân viên (5%)."
  },
  {
    "id": "M7_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Đề thi Học kỳ 1 Toán 7",
    "category": "rational_numbers",
    "difficulty": "easy",
    "question": "Tính giá trị: (-1/3)^2 + √4/9",
    "options": [
      "1",
      "1/9",
      "7/9",
      "5/9"
    ],
    "correctIndex": 2,
    "hint": "1/9 + 2/3 = 1/9 + 6/9 = 7/9.",
    "explanation": "Bước 1: Tính từng hạng tử (chú ý dấu ngoặc biểu thức căn hiểu là √(4/9)):\n  • (-1/3)² = 1/9\n  • √(4/9) = 2/3\nBước 2: Quy đồng về mẫu chung 9: 2/3 = 6/9.\nBước 3: Cộng hai phân số: 1/9 + 6/9 = 7/9."
  },
  {
    "id": "M7_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Đề thi Học kỳ 1 Toán 7",
    "category": "triangle_congruence",
    "difficulty": "easy",
    "question": "Cho ΔABC cân tại A có góc B = 65°. Số đo góc A ở đỉnh là:",
    "options": [
      "50°",
      "130°",
      "65°",
      "70°"
    ],
    "correctIndex": 0,
    "hint": "^A = 180° - 2 * 65° = 180° - 130° = 50°.",
    "explanation": "Bước 1: Vì ΔABC cân tại A nên hai góc ở đáy bằng nhau: ∠C = ∠B = 65°.\nBước 2: Áp dụng định lí tổng ba góc trong ΔABC: ∠A + ∠B + ∠C = 180°.\nBước 3: Tính góc ở đỉnh: ∠A = 180° - (65° + 65°) = 180° - 130° = 50°."
  },
  {
    "id": "M7_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Đề thi Học kỳ 1 Toán 7",
    "category": "real_numbers",
    "difficulty": "medium",
    "question": "Tìm x biết: |x - 2.5| = 1.5",
    "options": [
      "x = 3.5 hoặc x = -1",
      "x = 4",
      "x = 4 hoặc x = 1",
      "x = 1"
    ],
    "correctIndex": 2,
    "hint": "x - 2.5 = 1.5 => x = 4; x - 2.5 = -1.5 => x = 1.",
    "explanation": "Bước 1: Áp dụng quy tắc |A| = k (k > 0) ⇔ A = k hoặc A = -k.\nBước 2: Giải hai trường hợp của |x - 2,5| = 1,5:\n  • TH1: x - 2,5 = 1,5 ⇒ x = 1,5 + 2,5 = 4.\n  • TH2: x - 2,5 = -1,5 ⇒ x = -1,5 + 2,5 = 1.\nBước 3: Kiểm tra: |4 - 2,5| = 1,5 và |1 - 2,5| = |-1,5| = 1,5 (đúng). Vậy x = 4 hoặc x = 1."
  },
  {
    "id": "M7_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Đề thi Học kỳ 1 Toán 7",
    "category": "geometry_basics",
    "difficulty": "medium",
    "question": "Cho hai đường thẳng xx' // yy'. Một cát tuyến cắt xx' tại A và yy' tại B. Tia phân giác của góc xAB và góc yBA cắt nhau tại I. Góc AIB bằng:",
    "options": [
      "90°",
      "180°",
      "45°",
      "60°"
    ],
    "correctIndex": 0,
    "hint": "Hai góc trong cùng phía có tổng = 180°. Tổng hai nửa góc = 90° => Tam giác AIB vuông tại I.",
    "explanation": "Bước 1: Vì xx' ∥ yy', hai góc trong cùng phía ∠xAB và ∠yBA bù nhau: ∠xAB + ∠yBA = 180°.\nBước 2: Vì AI và BI lần lượt là tia phân giác của ∠xAB và ∠yBA nên trong ΔAIB:\n  ∠IAB + ∠IBA = ∠xAB/2 + ∠yBA/2 = (∠xAB + ∠yBA)/2 = 180°/2 = 90°.\nBước 3: Suy ra góc thứ ba của ΔAIB: ∠AIB = 180° - 90° = 90°."
  },
  {
    "id": "M7_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Đề thi Học kỳ 1 Toán 7",
    "category": "real_numbers",
    "difficulty": "medium",
    "question": "Tính hợp lý: P = (2/3 - 5/7 + 9/11) / (4/3 - 10/7 + 18/11)",
    "options": [
      "1/4",
      "1/2",
      "1",
      "2"
    ],
    "correctIndex": 1,
    "hint": "Mẫu = 2 * Tử => P = 1/2.",
    "explanation": "Bước 1: Quan sát mẫu số: 4/3 - 10/7 + 18/11 có từng phân số đều gấp 2 lần phân số tương ứng ở tử số.\nBước 2: Đặt nhân tử chung 2 ở mẫu số: mẫu = 2·(2/3 - 5/7 + 9/11) (tử khác 0 vì 2/3 - 5/7 + 9/11 = -1/21 + 9/11 > 0).\nBước 3: Rút gọn thừa số chung (2/3 - 5/7 + 9/11) ⇒ P = 1/2."
  },
  {
    "id": "M7_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Đề thi Học kỳ 1 Toán 7",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Tìm giá trị của x thỏa mãn: 2^(x+1) * 3^x - 2^x * 3^(x+1) = -216",
    "options": [
      "x = 2",
      "x = 3",
      "x = 1",
      "x = 4"
    ],
    "correctIndex": 1,
    "hint": "2^x * 3^x * (2 - 3) = -216 => 6^x * (-1) = -216 => 6^x = 216 = 6^3 => x = 3.",
    "explanation": "Bước 1: Tách 2^(x+1) = 2·2ˣ và 3^(x+1) = 3·3ˣ rồi đặt thừa số chung 2ˣ·3ˣ:\n  2ˣ·3ˣ·(2 - 3) = -216.\nBước 2: Dùng quy tắc 2ˣ·3ˣ = (2·3)ˣ = 6ˣ và 2 - 3 = -1:\n  6ˣ·(-1) = -216 ⇒ 6ˣ = 216.\nBước 3: Nhận thấy 216 = 6³ ⇒ 6ˣ = 6³ ⇒ x = 3. Kiểm tra: 2⁴·3³ - 2³·3⁴ = 432 - 648 = -216 (đúng)."
  },
  {
    "id": "M7_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Đề thi Học kỳ 1 Toán 7",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Cho ΔABC có AB = AC. Trên cạnh BC lấy điểm D và E sao cho BD = CE < BC/2. Khẳng định nào sau đây SAI?",
    "options": [
      "ΔADE là tam giác vuông",
      "ΔABD = ΔACE (c-g-c)",
      "AD = AE (ΔADE cân tại A)",
      "^ADB = ^AEC"
    ],
    "correctIndex": 0,
    "hint": "ΔADE chỉ là tam giác cân tại A chứ không nhất thiết vuông.",
    "explanation": "Bước 1: Vì AB = AC nên ΔABC cân tại A ⇒ ∠B = ∠C.\nBước 2: Xét ΔABD và ΔACE có: AB = AC (gt); ∠B = ∠C; BD = CE (gt) ⇒ ΔABD = ΔACE (c-g-c) (B đúng).\nBước 3: Suy ra AD = AE nên ΔADE cân tại A (C đúng) và ∠ADB = ∠AEC (D đúng). Không có dữ kiện nào suy ra ∠ADE hay ∠DAE bằng 90°, nên khẳng định SAI là \"ΔADE là tam giác vuông\"."
  },
  {
    "id": "M7_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Đề thi Học kỳ 1 Toán 7",
    "category": "real_numbers",
    "difficulty": "hard",
    "question": "Tìm giá trị nhỏ nhất của biểu thức: Q = |x - 1| + |x - 2| + |x - 3|",
    "options": [
      "1",
      "0",
      "3",
      "2 (khi x = 2)"
    ],
    "correctIndex": 3,
    "hint": "|x - 1| + |3 - x| >= |x - 1 + 3 - x| = 2. |x - 2| >= 0. Q >= 2 + 0 = 2 tại x = 2.",
    "explanation": "Bước 1: Ghép số hạng đầu và cuối, dùng |x - 3| = |3 - x| và bất đẳng thức |a| + |b| ≥ |a + b|:\n  |x - 1| + |x - 3| = |x - 1| + |3 - x| ≥ |(x - 1) + (3 - x)| = 2.\nBước 2: Số hạng ở giữa luôn không âm: |x - 2| ≥ 0. Cộng lại: Q ≥ 2 + 0 = 2.\nBước 3: Dấu \"=\" xảy ra đồng thời khi 1 ≤ x ≤ 3 và x = 2 ⇔ x = 2 (thử lại Q(2) = 1 + 0 + 1 = 2). Vậy GTNN của Q là 2 khi x = 2."
  },
  {
    "id": "M7_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Đề thi Học kỳ 1 Toán 7",
    "category": "triangle_congruence",
    "difficulty": "hard",
    "question": "Cho ΔABC vuông tại A có góc B = 60°. Tia phân giác của góc B cắt AC tại D. Kẻ DE vuông góc với BC tại E. Khẳng định nào ĐÚNG?",
    "options": [
      "ΔCDE là tam giác đều",
      "ΔABD = ΔEBD (Cạnh huyền - góc nhọn) và AD = DE",
      "AD > DE",
      "BD là đường trung trực của AC"
    ],
    "correctIndex": 1,
    "hint": "ΔABD và ΔEBD vuông, BD chung, ^ABD = ^EBD (phân giác) => Cạnh huyền - Góc nhọn.",
    "explanation": "Bước 1: Xét hai tam giác vuông ΔABD (vuông tại A) và ΔEBD (vuông tại E vì DE ⊥ BC):\n  • Cạnh huyền BD chung\n  • ∠ABD = ∠EBD (vì BD là tia phân giác góc B)\nBước 2: Suy ra ΔABD = ΔEBD theo trường hợp Cạnh huyền – góc nhọn.\nBước 3: Từ đó AD = DE (hai cạnh tương ứng). (Kiểm tra loại trừ: trong ΔCDE vuông tại E có ∠C = 30° nên ΔCDE là nửa tam giác đều, không phải tam giác đều.) Vậy chọn \"ΔABD = ΔEBD (Cạnh huyền - góc nhọn) và AD = DE\"."
  },
  {
    "id": "M7_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Đề thi Học kỳ 1 Toán 7",
    "category": "rational_numbers",
    "difficulty": "hard",
    "question": "Cho 3 số thực a, b, c thỏa mãn: a + b + c = 0. Tính giá trị biểu thức: M = (1 + a/b)*(1 + b/c)*(1 + c/a)",
    "options": [
      "-1",
      "8",
      "1",
      "0"
    ],
    "correctIndex": 0,
    "hint": "1 + a/b = (b + a)/b = -c/b. Tương tự (c+b)/c = -a/c và (a+c)/a = -b/a. Tích = (-c/b)*(-a/c)*(-b/a) = - (abc)/(abc) = -1.",
    "explanation": "Bước 1: Giả thiết ngầm định a, b, c ≠ 0 để các phân thức xác định. Từ a + b + c = 0 suy ra:\n  a + b = -c;   b + c = -a;   c + a = -b.\nBước 2: Quy đồng từng thừa số trong M:\n  • 1 + a/b = (b + a)/b = -c/b\n  • 1 + b/c = (c + b)/c = -a/c\n  • 1 + c/a = (a + c)/a = -b/a\nBước 3: Nhân ba thừa số lại (tích của 3 dấu âm là dấu âm):\n  M = (-c/b)·(-a/c)·(-b/a) = -(abc)/(abc) = -1."
  }
];
