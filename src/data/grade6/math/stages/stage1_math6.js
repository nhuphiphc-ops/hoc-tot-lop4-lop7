// TOÁN LỚP 6 - CHẶNG 1: CHUẨN CHƯƠNG TRÌNH GDPT 2018
export const STAGE_1_MATH6_QUESTIONS = [
  {
    "id": "M6_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp N",
    "category": "natural_numbers",
    "difficulty": "easy",
    "question": "Tập hợp các số tự nhiên khác 0 được kí hiệu là gì?",
    "options": [
      "∅",
      "ℕ",
      "ℤ",
      "ℕ*"
    ],
    "correctIndex": 3,
    "hint": "Tập hợp các số tự nhiên khác 0 có thêm dấu sao ở góc trên bên phải.",
    "explanation": "Bước 1: Nhớ lại kí hiệu các tập hợp số trong Toán 6.\nBước 2: Tập hợp các số tự nhiên gồm cả số 0 là ℕ = {0; 1; 2; 3; ...}, còn tập hợp các số tự nhiên khác 0 là ℕ* = {1; 2; 3; ...}.\nBước 3: Vậy kí hiệu đúng là ℕ*."
  },
  {
    "id": "M6_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp N",
    "category": "natural_numbers",
    "difficulty": "easy",
    "question": "Cho tập hợp A = {2; 5; 8; 11}. Khẳng định nào sau đây là đúng?",
    "options": [
      "8 ∉ A",
      "3 ∈ A",
      "11 ∉ A",
      "5 ∈ A"
    ],
    "correctIndex": 3,
    "hint": "Kí hiệu ∈ đọc là \"thuộc\", ∉ đọc là \"không thuộc\".",
    "explanation": "Bước 1: Liệt kê các phần tử của tập hợp A: gồm 2, 5, 8 và 11.\nBước 2: Kiểm tra từng khẳng định: số 5 có mặt trong tập A nên 5 ∈ A là đúng; 3 không có trong A; 8 và 11 đều thuộc A.\nBước 3: Vậy khẳng định đúng là 5 ∈ A."
  },
  {
    "id": "M6_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp N",
    "category": "natural_numbers",
    "difficulty": "easy",
    "question": "Số La Mã XIV tương ứng với số tự nhiên nào trong hệ thập phân?",
    "options": [
      "16",
      "15",
      "14",
      "19"
    ],
    "correctIndex": 2,
    "hint": "Trong số La Mã: X = 10, IV = 5 − 1 = 4.",
    "explanation": "Bước 1: Tách số La Mã XIV thành các cụm giá trị: X và IV.\nBước 2: Ta có X = 10 và IV = 5 − 1 = 4.\nBước 3: Cộng lại: 10 + 4 = 14. Vậy XIV = 14."
  },
  {
    "id": "M6_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp N",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Viết tập hợp B = {x ∈ ℕ | 3 < x ≤ 7} bằng cách liệt kê các phần tử.",
    "options": [
      "{3; 4; 5; 6}",
      "{4; 5; 6; 7}",
      "{3; 4; 5; 6; 7}",
      "{4; 5; 6}"
    ],
    "correctIndex": 1,
    "hint": "Dấu < không lấy đầu mút 3, dấu ≤ lấy cả đầu mút 7.",
    "explanation": "Bước 1: Xác định điều kiện của số tự nhiên x: lớn hơn 3 và nhỏ hơn hoặc bằng 7.\nBước 2: Các số tự nhiên thỏa mãn 3 < x ≤ 7 lần lượt là 4, 5, 6, 7.\nBước 3: Vậy B = {4; 5; 6; 7}."
  },
  {
    "id": "M6_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp N",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Tập hợp C các chữ cái khác nhau trong từ \"MATHEMATICS\" có bao nhiêu phần tử?",
    "options": [
      "9 phần tử",
      "7 phần tử",
      "11 phần tử",
      "8 phần tử"
    ],
    "correctIndex": 3,
    "hint": "Mỗi phần tử trong một tập hợp chỉ được liệt kê đúng một lần.",
    "explanation": "Bước 1: Tách từng chữ cái trong từ \"MATHEMATICS\": M, A, T, H, E, M, A, T, I, C, S.\nBước 2: Loại bỏ các chữ cái lặp lại (M, A, T), ta được C = {M; A; T; H; E; I; C; S}.\nBước 3: Đếm số phần tử trong tập C: có tất cả 8 phần tử."
  },
  {
    "id": "M6_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp N",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Số liền trước của số tự nhiên 1 000 là số nào?",
    "options": [
      "990",
      "999",
      "998",
      "1 001"
    ],
    "correctIndex": 1,
    "hint": "Số liền trước của số tự nhiên a (a > 0) là a − 1.",
    "explanation": "Bước 1: Muốn tìm số liền trước của một số tự nhiên lớn hơn 0, ta lấy số đó trừ đi 1.\nBước 2: Thực hiện phép tính: 1 000 − 1 = 999.\nBước 3: Vậy số liền trước của 1 000 là 999."
  },
  {
    "id": "M6_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp N",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Trong số tự nhiên 45 208, giá trị của chữ số 5 là bao nhiêu?",
    "options": [
      "500",
      "5 000",
      "5",
      "50 000"
    ],
    "correctIndex": 1,
    "hint": "Xác định xem chữ số 5 nằm ở hàng nào trong hệ thập phân.",
    "explanation": "Bước 1: Phân tích vị trí từng chữ số của 45 208: 4 (chục nghìn), 5 (nghìn), 2 (trăm), 0 (chục), 8 (đơn vị).\nBước 2: Vì chữ số 5 ở hàng nghìn nên giá trị của nó là 5 × 1 000 = 5 000.\nBước 3: Vậy giá trị của chữ số 5 là 5 000."
  },
  {
    "id": "M6_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp N",
    "category": "natural_numbers",
    "difficulty": "hard",
    "question": "Tập hợp D = {10; 12; 14; ...; 98} gồm các số tự nhiên chẵn có hai chữ số. Hỏi tập hợp D có bao nhiêu phần tử?",
    "options": [
      "45 phần tử",
      "46 phần tử",
      "89 phần tử",
      "44 phần tử"
    ],
    "correctIndex": 0,
    "hint": "Số phần tử = (số cuối − số đầu) : khoảng cách + 1.",
    "explanation": "Bước 1: Nhận xét D là dãy số cách đều với số đầu 10, số cuối 98 và khoảng cách giữa hai số liên tiếp là 2.\nBước 2: Áp dụng công thức đếm số phần tử: (98 − 10) : 2 + 1 = 88 : 2 + 1 = 44 + 1 = 45.\nBước 3: Vậy tập hợp D có 45 phần tử."
  },
  {
    "id": "M6_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp N",
    "category": "natural_numbers",
    "difficulty": "hard",
    "question": "Có bao nhiêu số tự nhiên x thỏa mãn 2x + 1 ∈ {5; 9; 13; 17; 20}?",
    "options": [
      "5 số",
      "3 số",
      "2 số",
      "4 số"
    ],
    "correctIndex": 3,
    "hint": "Với số tự nhiên x, biểu thức 2x + 1 luôn là số lẻ.",
    "explanation": "Bước 1: Nhận xét với mọi x ∈ ℕ thì 2x + 1 luôn là số tự nhiên lẻ và ≥ 1.\nBước 2: Xét từng giá trị trong tập hợp: 2x + 1 = 5 ⇒ x = 2; 2x + 1 = 9 ⇒ x = 4; 2x + 1 = 13 ⇒ x = 6; 2x + 1 = 17 ⇒ x = 8. Còn 2x + 1 = 20 ⇒ 2x = 19 (không có x ∈ ℕ).\nBước 3: Vậy có 4 giá trị của x thỏa mãn (là 2; 4; 6; 8)."
  },
  {
    "id": "M6_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tập hợp N",
    "category": "natural_numbers",
    "difficulty": "hard",
    "question": "Để đánh số trang của một cuốn sách từ trang 1 đến trang 120, người ta cần dùng tất cả bao nhiêu chữ số?",
    "options": [
      "240 chữ số",
      "252 chữ số",
      "249 chữ số",
      "255 chữ số"
    ],
    "correctIndex": 1,
    "hint": "Chia các trang thành 3 nhóm: có 1 chữ số (1–9), 2 chữ số (10–99), và 3 chữ số (100–120).",
    "explanation": "Bước 1: Trang 1 đến 9 có 9 trang (1 chữ số/trang): 9 × 1 = 9 chữ số.\nBước 2: Trang 10 đến 99 có (99 − 10) + 1 = 90 trang (2 chữ số/trang): 90 × 2 = 180 chữ số. Trang 100 đến 120 có (120 − 100) + 1 = 21 trang (3 chữ số/trang): 21 × 3 = 63 chữ số.\nBước 3: Tổng số chữ số cần dùng là 9 + 180 + 63 = 252 chữ số."
  },
  {
    "id": "M6_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép tính số tự nhiên",
    "category": "natural_numbers",
    "difficulty": "easy",
    "question": "Tính nhanh giá trị của tổng: 137 + 48 + 63 + 52.",
    "options": [
      "280",
      "290",
      "310",
      "300"
    ],
    "correctIndex": 3,
    "hint": "Nhóm các cặp số có tổng là số tròn trăm.",
    "explanation": "Bước 1: Áp dụng tính chất giao hoán và kết hợp của phép cộng: (137 + 63) + (48 + 52).\nBước 2: Tính từng nhóm: 137 + 63 = 200 và 48 + 52 = 100.\nBước 3: Cộng hai kết quả: 200 + 100 = 300."
  },
  {
    "id": "M6_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép tính số tự nhiên",
    "category": "natural_numbers",
    "difficulty": "easy",
    "question": "Trong phép chia có dư 75 : 8, thương và số dư lần lượt là bao nhiêu?",
    "options": [
      "Thương 9, dư 3",
      "Thương 9, dư 4",
      "Thương 10, dư 5",
      "Thương 8, dư 11"
    ],
    "correctIndex": 0,
    "hint": "Số dư r luôn phải thỏa mãn 0 ≤ r < 8.",
    "explanation": "Bước 1: Tìm số tự nhiên lớn nhất nhân với 8 không vượt quá 75: 8 × 9 = 72 ≤ 75.\nBước 2: Tìm số dư: r = 75 − 72 = 3 (thỏa mãn 0 ≤ 3 < 8).\nBước 3: Vậy thương là 9 và số dư là 3."
  },
  {
    "id": "M6_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép tính số tự nhiên",
    "category": "natural_numbers",
    "difficulty": "easy",
    "question": "Tìm số tự nhiên x biết x − 24 = 76.",
    "options": [
      "90",
      "100",
      "110",
      "52"
    ],
    "correctIndex": 1,
    "hint": "Số bị trừ bằng hiệu cộng với số trừ.",
    "explanation": "Bước 1: Từ x − 24 = 76, ta tìm số bị trừ x bằng cách lấy hiệu cộng với số trừ.\nBước 2: x = 76 + 24 = 100.\nBước 3: Thử lại: 100 − 24 = 76 (đúng). Vậy x = 100."
  },
  {
    "id": "M6_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép tính số tự nhiên",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Tính nhanh tích sau: 25 × 37 × 4.",
    "options": [
      "3 700",
      "3 500",
      "370",
      "4 700"
    ],
    "correctIndex": 0,
    "hint": "Nhóm 25 × 4 = 100 rồi nhân với 37.",
    "explanation": "Bước 1: Áp dụng tính chất giao hoán và kết hợp của phép nhân: (25 × 4) × 37.\nBước 2: Tính 25 × 4 = 100.\nBước 3: Nhân với 37: 100 × 37 = 3 700."
  },
  {
    "id": "M6_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép tính số tự nhiên",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Tính nhanh giá trị biểu thức: 64 × 38 + 64 × 62.",
    "options": [
      "6 800",
      "6 400",
      "6 200",
      "640"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng tính chất phân phối của phép nhân đối với phép cộng.",
    "explanation": "Bước 1: Đưa thừa số chung 64 ra ngoài: 64 × (38 + 62).\nBước 2: Tính trong ngoặc: 38 + 62 = 100.\nBước 3: Nhân lại: 64 × 100 = 6 400."
  },
  {
    "id": "M6_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép tính số tự nhiên",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Tìm số tự nhiên x thỏa mãn: 12 × (x − 5) = 144.",
    "options": [
      "17",
      "19",
      "7",
      "12"
    ],
    "correctIndex": 0,
    "hint": "Tính x − 5 trước bằng cách lấy 144 : 12.",
    "explanation": "Bước 1: Chia cả hai vế cho 12: x − 5 = 144 : 12 = 12.\nBước 2: Tìm x bằng cách cộng thêm 5: x = 12 + 5 = 17.\nBước 3: Kiểm tra lại: 12 × (17 − 5) = 12 × 12 = 144 (đúng). Vậy x = 17."
  },
  {
    "id": "M6_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép tính số tự nhiên",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Mẹ đi chợ mua 3 kg táo giá 45 000 đồng/kg và 2 kg cam giá 30 000 đồng/kg. Mẹ đưa cô bán hàng 200 000 đồng thì được trả lại bao nhiêu tiền?",
    "options": [
      "25 000 đồng",
      "15 000 đồng",
      "10 000 đồng",
      "5 000 đồng"
    ],
    "correctIndex": 3,
    "hint": "Tính tổng tiền táo và cam rồi lấy 200 000 trừ đi tổng đó.",
    "explanation": "Bước 1: Tiền mua táo: 3 × 45 000 = 135 000 (đồng). Tiền mua cam: 2 × 30 000 = 60 000 (đồng).\nBước 2: Tổng số tiền mẹ phải trả: 135 000 + 60 000 = 195 000 (đồng).\nBước 3: Số tiền mẹ được trả lại: 200 000 − 195 000 = 5 000 (đồng)."
  },
  {
    "id": "M6_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép tính số tự nhiên",
    "category": "natural_numbers",
    "difficulty": "hard",
    "question": "Một đoàn khách gồm 138 người cần đi đò qua sông. Biết mỗi chuyến đò chỉ chở được tối đa 16 người (không kể người lái đò). Cần ít nhất bao nhiêu chuyến đò để chở hết đoàn khách?",
    "options": [
      "8 chuyến",
      "10 chuyến",
      "9 chuyến",
      "7 chuyến"
    ],
    "correctIndex": 2,
    "hint": "Thực hiện phép chia có dư 138 : 16; nếu còn dư phải thêm 1 chuyến nữa.",
    "explanation": "Bước 1: Thực hiện phép chia: 138 : 16 = 8 dư 10 (vì 16 × 8 = 128 và 138 − 128 = 10).\nBước 2: Sau 8 chuyến đò chở được 128 người, còn dư 10 người nên cần thêm 1 chuyến đò nữa.\nBước 3: Số chuyến đò ít nhất cần dùng là 8 + 1 = 9 chuyến."
  },
  {
    "id": "M6_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép tính số tự nhiên",
    "category": "natural_numbers",
    "difficulty": "hard",
    "question": "Tính tổng S = 2 + 4 + 6 + ... + 100.",
    "options": [
      "2 450",
      "2 550",
      "5 050",
      "2 500"
    ],
    "correctIndex": 1,
    "hint": "Tìm số số hạng trước, sau đó dùng công thức (số đầu + số cuối) × số số hạng : 2.",
    "explanation": "Bước 1: Số số hạng của tổng S là: (100 − 2) : 2 + 1 = 98 : 2 + 1 = 50 (số hạng).\nBước 2: Áp dụng công thức tính tổng dãy số cách đều: S = (2 + 100) × 50 : 2.\nBước 3: Tính toán: S = 102 × 25 = 2 550."
  },
  {
    "id": "M6_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép tính số tự nhiên",
    "category": "natural_numbers",
    "difficulty": "hard",
    "question": "Một số tự nhiên khi chia cho 12 được thương là 15 và dư 7. Khi chia số đó cho 9 thì được số dư là bao nhiêu?",
    "options": [
      "4",
      "8",
      "7",
      "5"
    ],
    "correctIndex": 2,
    "hint": "Tìm số bị chia trước theo công thức a = b · q + r.",
    "explanation": "Bước 1: Tìm số tự nhiên đó: a = 12 × 15 + 7 = 180 + 7 = 187.\nBước 2: Chia 187 cho 9: 9 × 20 = 180, suy ra 187 = 9 × 20 + 7.\nBước 3: Vậy khi chia 187 cho 9 ta được số dư là 7."
  },
  {
    "id": "M6_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa",
    "category": "natural_numbers",
    "difficulty": "easy",
    "question": "Tính giá trị của lũy thừa 2⁵.",
    "options": [
      "64",
      "32",
      "16",
      "10"
    ],
    "correctIndex": 1,
    "hint": "2⁵ là tích của 5 thừa số 2 nhân với nhau.",
    "explanation": "Bước 1: Viết 2⁵ dưới dạng tích các thừa số bằng nhau: 2⁵ = 2 · 2 · 2 · 2 · 2.\nBước 2: Tính lần lượt: 2 · 2 = 4; 4 · 2 = 8; 8 · 2 = 16; 16 · 2 = 32.\nBước 3: Vậy 2⁵ = 32."
  },
  {
    "id": "M6_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa",
    "category": "natural_numbers",
    "difficulty": "easy",
    "question": "Viết tích 7 · 7 · 7 · 7 dưới dạng một lũy thừa.",
    "options": [
      "4⁷",
      "28¹",
      "7 · 4",
      "7⁴"
    ],
    "correctIndex": 3,
    "hint": "Cơ số là 7, số mũ là số lần lặp lại của thừa số 7.",
    "explanation": "Bước 1: Đếm số thừa số 7 trong tích 7 · 7 · 7 · 7: có 4 thừa số 7.\nBước 2: Theo định nghĩa lũy thừa với số mũ tự nhiên, tích của n thừa số a là aⁿ.\nBước 3: Vậy 7 · 7 · 7 · 7 = 7⁴."
  },
  {
    "id": "M6_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa",
    "category": "natural_numbers",
    "difficulty": "easy",
    "question": "Viết kết quả của phép tính 3⁴ · 3⁵ dưới dạng một lũy thừa.",
    "options": [
      "3²⁰",
      "9⁹",
      "3¹",
      "3⁹"
    ],
    "correctIndex": 3,
    "hint": "Nhân hai lũy thừa cùng cơ số: giữ nguyên cơ số, cộng hai số mũ.",
    "explanation": "Bước 1: Áp dụng quy tắc aᵐ · aⁿ = aᵐ⁺ⁿ.\nBước 2: Giữ nguyên cơ số 3 và cộng hai số mũ: 4 + 5 = 9.\nBước 3: Vậy 3⁴ · 3⁵ = 3⁹."
  },
  {
    "id": "M6_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Viết kết quả của phép chia 5⁷ : 5³ dưới dạng một lũy thừa.",
    "options": [
      "5¹⁰",
      "5⁴",
      "5³",
      "1⁴"
    ],
    "correctIndex": 1,
    "hint": "Chia hai lũy thừa cùng cơ số khác 0: giữ nguyên cơ số, trừ hai số mũ.",
    "explanation": "Bước 1: Áp dụng quy tắc aᵐ : aⁿ = aᵐ⁻ⁿ (a ≠ 0, m ≥ n).\nBước 2: Giữ nguyên cơ số 5 và lấy số mũ 7 − 3 = 4.\nBước 3: Vậy 5⁷ : 5³ = 5⁴."
  },
  {
    "id": "M6_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Với mọi số tự nhiên a ≠ 0, giá trị của lũy thừa a⁰ bằng bao nhiêu?",
    "options": [
      "a",
      "1",
      "10",
      "0"
    ],
    "correctIndex": 1,
    "hint": "Theo quy ước trong Toán 6, mọi số khác 0 mũ 0 đều bằng 1.",
    "explanation": "Bước 1: Nhớ lại quy ước lũy thừa bậc 0: với mọi a ≠ 0, a⁰ = 1.\nBước 2: Minh họa: aⁿ : aⁿ = 1, mặt khác aⁿ : aⁿ = aⁿ⁻ⁿ = a⁰, nên a⁰ = 1.\nBước 3: Vậy giá trị của a⁰ là 1."
  },
  {
    "id": "M6_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Tính giá trị của biểu thức: 4³ − 3² · 2.",
    "options": [
      "46",
      "48",
      "110",
      "55"
    ],
    "correctIndex": 0,
    "hint": "Tính các lũy thừa trước, rồi nhân, cuối cùng trừ.",
    "explanation": "Bước 1: Tính các lũy thừa: 4³ = 64 và 3² = 9.\nBước 2: Thực hiện phép nhân: 9 · 2 = 18.\nBước 3: Thực hiện phép trừ: 64 − 18 = 46."
  },
  {
    "id": "M6_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Tìm số tự nhiên n biết: 2ⁿ = 128.",
    "options": [
      "n = 5",
      "n = 6",
      "n = 8",
      "n = 7"
    ],
    "correctIndex": 3,
    "hint": "Phân tích 128 thành tích các thừa số 2.",
    "explanation": "Bước 1: Liệt kê các lũy thừa của 2: 2⁵ = 32, 2⁶ = 64, 2⁷ = 128.\nBước 2: Do đó phương trình trở thành 2ⁿ = 2⁷.\nBước 3: Vì hai lũy thừa bằng nhau có cùng cơ số 2 (> 1) nên n = 7."
  },
  {
    "id": "M6_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa",
    "category": "natural_numbers",
    "difficulty": "hard",
    "question": "So sánh hai lũy thừa sau: 2³⁰ và 3²⁰.",
    "options": [
      "2³⁰ > 3²⁰",
      "2³⁰ = 3²⁰",
      "Không so sánh được",
      "2³⁰ < 3²⁰"
    ],
    "correctIndex": 3,
    "hint": "Đưa hai lũy thừa về cùng số mũ là 10.",
    "explanation": "Bước 1: Biến đổi về cùng số mũ 10: 2³⁰ = (2³)¹⁰ = 8¹⁰.\nBước 2: Tương tự: 3²⁰ = (3²)¹⁰ = 9¹⁰.\nBước 3: Vì 8 < 9 nên 8¹⁰ < 9¹⁰, suy ra 2³⁰ < 3²⁰."
  },
  {
    "id": "M6_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa",
    "category": "natural_numbers",
    "difficulty": "hard",
    "question": "Tìm số tự nhiên x biết: 3ˣ⁺¹ − 3ˣ = 54.",
    "options": [
      "x = 3",
      "x = 4",
      "x = 2",
      "x = 5"
    ],
    "correctIndex": 0,
    "hint": "Viết 3ˣ⁺¹ = 3ˣ · 3 rồi đặt thừa số chung 3ˣ.",
    "explanation": "Bước 1: Viết 3ˣ⁺¹ − 3ˣ = 3ˣ · 3 − 3ˣ · 1 = 3ˣ · (3 − 1) = 3ˣ · 2.\nBước 2: Theo đề bài: 3ˣ · 2 = 54 ⇒ 3ˣ = 54 : 2 = 27.\nBước 3: Vì 27 = 3³ nên 3ˣ = 3³, suy ra x = 3."
  },
  {
    "id": "M6_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Lũy thừa",
    "category": "natural_numbers",
    "difficulty": "hard",
    "question": "Chữ số tận cùng của lũy thừa 7²⁰²⁵ là chữ số nào?",
    "options": [
      "1",
      "3",
      "9",
      "7"
    ],
    "correctIndex": 3,
    "hint": "Quy luật chữ số tận cùng của 7ⁿ lặp lại theo chu kì 4: 7, 9, 3, 1.",
    "explanation": "Bước 1: Xét chữ số tận cùng của các lũy thừa của 7: 7¹ (tận cùng 7), 7² (tận cùng 9), 7³ (tận cùng 3), 7⁴ (tận cùng 1), 7⁵ (tận cùng 7)... Chu kì lặp lại là 4.\nBước 2: Chia số mũ cho 4: 2025 = 4 · 506 + 1 (dư 1).\nBước 3: Vì số dư là 1 nên 7²⁰²⁵ có cùng chữ số tận cùng với 7¹, tức là chữ số 7."
  },
  {
    "id": "M6_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thứ tự phép tính",
    "category": "natural_numbers",
    "difficulty": "easy",
    "question": "Đối với biểu thức KHÔNG có dấu ngoặc, thứ tự thực hiện các phép tính đúng là gì?",
    "options": [
      "Từ phải sang trái",
      "Nhân và chia → Lũy thừa → Cộng và trừ",
      "Lũy thừa → Nhân và chia → Cộng và trừ",
      "Cộng và trừ → Nhân và chia → Lũy thừa"
    ],
    "correctIndex": 2,
    "hint": "Lũy thừa luôn được ưu tiên tính đầu tiên trong biểu thức không có ngoặc.",
    "explanation": "Bước 1: Nhớ lại quy tắc thứ tự thực hiện phép tính đối với biểu thức không có ngoặc.\nBước 2: Thứ tự chuẩn là: Lũy thừa trước, rồi đến Nhân và chia (từ trái sang phải), cuối cùng là Cộng và trừ (từ trái sang phải).\nBước 3: Vậy đáp án đúng là Lũy thừa → Nhân và chia → Cộng và trừ."
  },
  {
    "id": "M6_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thứ tự phép tính",
    "category": "natural_numbers",
    "difficulty": "easy",
    "question": "Đối với biểu thức có các dấu ngoặc tròn, ngoặc vuông, ngoặc nhọn thì thứ tự thực hiện đúng là gì?",
    "options": [
      "Tính từ ngoài vào trong",
      "Ngoặc nhọn → Ngoặc vuông → Ngoặc tròn",
      "Ngoặc vuông → Ngoặc tròn → Ngoặc nhọn",
      "Ngoặc tròn → Ngoặc vuông → Ngoặc nhọn"
    ],
    "correctIndex": 3,
    "hint": "Nguyên tắc chung là tính từ ngoặc trong cùng ra ngoài cùng.",
    "explanation": "Bước 1: Trong biểu thức chứa nhiều tầng ngoặc, ta ưu tiên thực hiện phép tính từ trong ra ngoài.\nBước 2: Thứ tự chuẩn là: tính trong ngoặc tròn trước, rồi đến ngoặc vuông, cuối cùng là ngoặc nhọn.\nBước 3: Vậy thứ tự đúng là Ngoặc tròn → Ngoặc vuông → Ngoặc nhọn."
  },
  {
    "id": "M6_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thứ tự phép tính",
    "category": "natural_numbers",
    "difficulty": "easy",
    "question": "Tính giá trị của biểu thức: 18 + 12 : 4 × 3.",
    "options": [
      "19",
      "9",
      "27",
      "22"
    ],
    "correctIndex": 2,
    "hint": "Thực hiện phép chia và nhân từ trái sang phải trước khi cộng.",
    "explanation": "Bước 1: Thực hiện chia trước, nhân sau từ trái sang phải: 12 : 4 = 3.\nBước 2: Tiếp tục phép nhân: 3 × 3 = 9.\nBước 3: Cuối cùng cộng thêm 18: 18 + 9 = 27."
  },
  {
    "id": "M6_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thứ tự phép tính",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: 50 − (15 − 3²) × 4.",
    "options": [
      "36",
      "26",
      "24",
      "14"
    ],
    "correctIndex": 1,
    "hint": "Tính lũy thừa 3² trong ngoặc trước.",
    "explanation": "Bước 1: Tính lũy thừa trong ngoặc: 3² = 9, do đó 15 − 9 = 6.\nBước 2: Thực hiện phép nhân: 6 × 4 = 24.\nBước 3: Thực hiện phép trừ: 50 − 24 = 26."
  },
  {
    "id": "M6_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thứ tự phép tính",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: 120 : {34 − (20 − 2³ × 2)}.",
    "options": [
      "6",
      "4",
      "8",
      "5"
    ],
    "correctIndex": 1,
    "hint": "Tính lũy thừa và phép nhân trong ngoặc tròn trước.",
    "explanation": "Bước 1: Tính trong ngoặc tròn: 2³ × 2 = 8 × 2 = 16, suy ra 20 − 16 = 4.\nBước 2: Tính trong ngoặc nhọn: 34 − 4 = 30.\nBước 3: Thực hiện phép chia: 120 : 30 = 4."
  },
  {
    "id": "M6_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thứ tự phép tính",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: 2³ × 17 − 2³ × 7.",
    "options": [
      "80",
      "70",
      "96",
      "160"
    ],
    "correctIndex": 0,
    "hint": "Đặt thừa số chung 2³ ra ngoài ngoặc.",
    "explanation": "Bước 1: Áp dụng tính chất phân phối: 2³ × (17 − 7).\nBước 2: Tính lũy thừa và hiệu trong ngoặc: 2³ = 8 và 17 − 7 = 10.\nBước 3: Nhân hai kết quả: 8 × 10 = 80."
  },
  {
    "id": "M6_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thứ tự phép tính",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: 150 − (18 + 2 × (15 − 9)).",
    "options": [
      "120",
      "132",
      "114",
      "126"
    ],
    "correctIndex": 0,
    "hint": "Tính trong ngoặc trong cùng (15 − 9) trước.",
    "explanation": "Bước 1: Tính ngoặc trong cùng: 15 − 9 = 6.\nBước 2: Tính ngoặc bên ngoài: 18 + 2 × 6 = 18 + 12 = 30.\nBước 3: Thực hiện phép trừ: 150 − 30 = 120."
  },
  {
    "id": "M6_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thứ tự phép tính",
    "category": "natural_numbers",
    "difficulty": "hard",
    "question": "Tìm số tự nhiên x biết: 3 × x − 2⁴ = 20.",
    "options": [
      "x = 12",
      "x = 10",
      "x = 8",
      "x = 14"
    ],
    "correctIndex": 0,
    "hint": "Tính 2⁴ = 16 rồi chuyển sang tìm 3 × x.",
    "explanation": "Bước 1: Tính lũy thừa 2⁴ = 16, ta có 3 × x − 16 = 20.\nBước 2: Tìm 3 × x: 3 × x = 20 + 16 = 36.\nBước 3: Chia hai vế cho 3: x = 36 : 3 = 12."
  },
  {
    "id": "M6_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thứ tự phép tính",
    "category": "natural_numbers",
    "difficulty": "hard",
    "question": "Tính giá trị biểu thức: 100 − (5² × 3 − (10 − 5)²).",
    "options": [
      "55",
      "50",
      "45",
      "25"
    ],
    "correctIndex": 1,
    "hint": "Tính lần lượt (10 − 5)² = 25 và 5² × 3 = 75.",
    "explanation": "Bước 1: Tính các lũy thừa: 5² = 25 và (10 − 5)² = 5² = 25.\nBước 2: Tính trong ngoặc lớn: 25 × 3 − 25 = 75 − 25 = 50.\nBước 3: Lấy 100 trừ kết quả vừa tìm: 100 − 50 = 50."
  },
  {
    "id": "M6_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Thứ tự phép tính",
    "category": "natural_numbers",
    "difficulty": "hard",
    "question": "Tính giá trị biểu thức: 200 : (2 × (18 − (5 − 2)² + 1)).",
    "options": [
      "20",
      "25",
      "5",
      "10"
    ],
    "correctIndex": 3,
    "hint": "Tính (5 − 2)² trước, sau đó tính từ trong ra ngoài.",
    "explanation": "Bước 1: Tính lũy thừa trong ngoặc: (5 − 2)² = 3² = 9.\nBước 2: Tính ngoặc giữa: 18 − 9 + 1 = 10, rồi nhân với 2 được 2 × 10 = 20.\nBước 3: Thực hiện phép chia ngoài cùng: 200 : 20 = 10."
  },
  {
    "id": "M6_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tính chất chia hết",
    "category": "divisibility",
    "difficulty": "easy",
    "question": "Kí hiệu nào biểu thị \"a chia hết cho b\"?",
    "options": [
      "b ⋮ a",
      "a ∶ b",
      "a ⋮ b",
      "a ∤ b"
    ],
    "correctIndex": 2,
    "hint": "Dấu ba chấm thẳng đứng được dùng cho quan hệ chia hết.",
    "explanation": "Bước 1: Nhớ lại kí hiệu quan hệ chia hết trong Toán 6.\nBước 2: Khi a chia hết cho b (b ≠ 0), ta viết a ⋮ b; khi a không chia hết cho b, ta viết a ∤ b (hoặc dấu chia hết gạch chéo).\nBước 3: Vậy kí hiệu đúng là a ⋮ b."
  },
  {
    "id": "M6_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tính chất chia hết",
    "category": "divisibility",
    "difficulty": "easy",
    "question": "Tập hợp các ước tự nhiên của 12 là:",
    "options": [
      "{1; 2; 3; 6; 12}",
      "{1; 2; 3; 4; 6; 12}",
      "{0; 1; 2; 3; 4; 6; 12}",
      "{12; 24; 36; ...}"
    ],
    "correctIndex": 1,
    "hint": "Liệt kê tất cả các số tự nhiên từ 1 đến 12 mà 12 chia hết cho số đó.",
    "explanation": "Bước 1: Lần lượt chia 12 cho các số tự nhiên từ 1 đến 12.\nBước 2: 12 chia hết cho 1, 2, 3, 4, 6 và 12 (lưu ý 0 không là ước của bất kì số nào).\nBước 3: Vậy Ư(12) = {1; 2; 3; 4; 6; 12}."
  },
  {
    "id": "M6_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tính chất chia hết",
    "category": "divisibility",
    "difficulty": "easy",
    "question": "Số nào sau đây là bội của 7?",
    "options": [
      "64",
      "54",
      "48",
      "56"
    ],
    "correctIndex": 3,
    "hint": "Bội của 7 là số chia hết cho 7.",
    "explanation": "Bước 1: Kiểm tra phép chia từng đáp án cho 7.\nBước 2: 56 : 7 = 8 (dư 0), còn 54, 48 và 64 đều không chia hết cho 7.\nBước 3: Vậy 56 là bội của 7."
  },
  {
    "id": "M6_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tính chất chia hết",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Không thực hiện phép tính, hãy cho biết tổng 24 + 36 + 48 có chia hết cho 6 không?",
    "options": [
      "Không, vì 48 không chia hết cho 6",
      "Có, vì cả ba số hạng đều chia hết cho 6",
      "Có, vì chỉ cần một số hạng chia hết cho 6",
      "Không, vì tổng có ba số hạng"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng tính chất chia hết của một tổng: nếu mọi số hạng đều chia hết cho m thì tổng chia hết cho m.",
    "explanation": "Bước 1: Kiểm tra tính chia hết cho 6 của từng số hạng: 24 ⋮ 6 (vì 24 = 6·4), 36 ⋮ 6 (vì 36 = 6·6), 48 ⋮ 6 (vì 48 = 6·8).\nBước 2: Theo tính chất chia hết của một tổng, vì tất cả các số hạng đều chia hết cho 6 nên tổng chia hết cho 6.\nBước 3: Vậy tổng 24 + 36 + 48 chia hết cho 6."
  },
  {
    "id": "M6_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tính chất chia hết",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Tổng nào sau đây KHÔNG chia hết cho 5?",
    "options": [
      "35 + 15 + 12",
      "50 + 30 + 75",
      "10 + 25 + 65",
      "20 + 45 + 100"
    ],
    "correctIndex": 0,
    "hint": "Nếu chỉ có đúng một số hạng không chia hết cho 5 thì cả tổng không chia hết cho 5.",
    "explanation": "Bước 1: Xét từng số hạng trong tổng 35 + 15 + 12: 35 ⋮ 5 và 15 ⋮ 5, nhưng 12 không chia hết cho 5.\nBước 2: Theo tính chất chia hết của một tổng, vì có duy nhất một số hạng không chia hết cho 5 nên tổng 35 + 15 + 12 không chia hết cho 5.\nBước 3: Ba tổng còn lại có mọi số hạng đều chia hết cho 5 nên đều chia hết cho 5."
  },
  {
    "id": "M6_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tính chất chia hết",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Tất cả các bội của 8 nhỏ hơn 40 là:",
    "options": [
      "1; 8; 16; 24; 32",
      "8; 16; 24; 32; 40",
      "0; 8; 16; 24; 32",
      "0; 8; 16; 24; 32; 40"
    ],
    "correctIndex": 2,
    "hint": "Nhân 8 lần lượt với 0; 1; 2; 3; 4 và chú ý điều kiện nhỏ hơn 40.",
    "explanation": "Bước 1: Tìm các bội của 8 trong ℕ bằng cách tính 8 · k với k ∈ {0; 1; 2; 3; 4; 5; ...}.\nBước 2: Ta được 0; 8; 16; 24; 32; 40; ...\nBước 3: Lấy các số nhỏ hơn 40 (không lấy 40), kết quả là 0; 8; 16; 24; 32."
  },
  {
    "id": "M6_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tính chất chia hết",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Cho biểu thức M = 18 + x (với x ∈ ℕ). Điều kiện của x để M chia hết cho 9 là:",
    "options": [
      "x là số lẻ",
      "x chia hết cho 3",
      "x chia hết cho 9",
      "x chia hết cho 6"
    ],
    "correctIndex": 2,
    "hint": "Vì 18 ⋮ 9 nên 18 + x ⋮ 9 khi và chỉ khi x ⋮ 9.",
    "explanation": "Bước 1: Nhận thấy số hạng đầu là 18, mà 18 ⋮ 9.\nBước 2: Theo tính chất chia hết của một tổng, để (18 + x) ⋮ 9 thì số hạng còn lại x cũng phải chia hết cho 9.\nBước 3: Vậy điều kiện cần và đủ là x ⋮ 9."
  },
  {
    "id": "M6_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tính chất chia hết",
    "category": "divisibility",
    "difficulty": "hard",
    "question": "Tìm số tự nhiên x biết x ∈ B(6) và 15 < x ≤ 36.",
    "options": [
      "{16; 24; 32}",
      "{18; 24; 30; 36}",
      "{12; 18; 24; 30; 36}",
      "{18; 24; 30}"
    ],
    "correctIndex": 1,
    "hint": "Liệt kê các bội của 6 rồi lọc theo khoảng 15 < x ≤ 36.",
    "explanation": "Bước 1: Các bội tự nhiên của 6 là B(6) = {0; 6; 12; 18; 24; 30; 36; 42; ...}.\nBước 2: Lọc các số thỏa mãn lớn hơn 15 và nhỏ hơn hoặc bằng 36.\nBước 3: Ta được các giá trị là 18; 24; 30; 36."
  },
  {
    "id": "M6_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tính chất chia hết",
    "category": "divisibility",
    "difficulty": "hard",
    "question": "Biết a chia cho 12 dư 4 và b chia cho 12 dư 8. Khi chia tổng a + b cho 12 thì số dư bằng bao nhiêu?",
    "options": [
      "0 (chia hết cho 12)",
      "4",
      "8",
      "2"
    ],
    "correctIndex": 0,
    "hint": "Viết a = 12q + 4 và b = 12k + 8 rồi cộng lại.",
    "explanation": "Bước 1: Biểu diễn a = 12q + 4 và b = 12k + 8 (q, k ∈ ℕ).\nBước 2: Cộng hai số: a + b = 12q + 12k + (4 + 8) = 12(q + k) + 12 = 12(q + k + 1).\nBước 3: Vì a + b = 12(q + k + 1) nên (a + b) chia hết cho 12, tức số dư là 0."
  },
  {
    "id": "M6_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tính chất chia hết",
    "category": "divisibility",
    "difficulty": "hard",
    "question": "Có bao nhiêu số tự nhiên n sao cho (n + 5) chia hết cho (n + 1)?",
    "options": [
      "4 số",
      "2 số",
      "1 số",
      "3 số"
    ],
    "correctIndex": 3,
    "hint": "Tách n + 5 = (n + 1) + 4, suy ra 4 phải chia hết cho (n + 1).",
    "explanation": "Bước 1: Biến đổi n + 5 = (n + 1) + 4. Vì (n + 1) ⋮ (n + 1) nên để (n + 5) ⋮ (n + 1) thì 4 ⋮ (n + 1).\nBước 2: Do đó n + 1 ∈ Ư(4) = {1; 2; 4}.\nBước 3: Giải từng trường hợp: n + 1 = 1 ⇒ n = 0; n + 1 = 2 ⇒ n = 1; n + 1 = 4 ⇒ n = 3. Vậy có 3 số tự nhiên n thỏa mãn."
  },
  {
    "id": "M6_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dấu hiệu chia hết",
    "category": "divisibility",
    "difficulty": "easy",
    "question": "Trong các số 124; 315; 270; 489, số nào chia hết cho cả 2 và 5?",
    "options": [
      "124",
      "270",
      "489",
      "315"
    ],
    "correctIndex": 1,
    "hint": "Số chia hết cho cả 2 và 5 có chữ số tận cùng là 0.",
    "explanation": "Bước 1: Dấu hiệu chia hết cho cả 2 và 5 là chữ số tận cùng phải bằng 0.\nBước 2: Kiểm tra chữ số tận cùng của từng số: 124 (4), 315 (5), 270 (0), 489 (9).\nBước 3: Chỉ có 270 tận cùng là 0 nên 270 chia hết cho cả 2 và 5."
  },
  {
    "id": "M6_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dấu hiệu chia hết",
    "category": "divisibility",
    "difficulty": "easy",
    "question": "Số nào dưới đây chia hết cho 3?",
    "options": [
      "2 346",
      "1 234",
      "2 021",
      "1 523"
    ],
    "correctIndex": 0,
    "hint": "Một số chia hết cho 3 khi và chỉ khi tổng các chữ số của nó chia hết cho 3.",
    "explanation": "Bước 1: Tính tổng các chữ số của từng số.\nBước 2: 2 + 3 + 4 + 6 = 15 (⋮ 3); 1 + 2 + 3 + 4 = 10 (không ⋮ 3); 2 + 0 + 2 + 1 = 5 (không ⋮ 3); 1 + 5 + 2 + 3 = 11 (không ⋮ 3).\nBước 3: Vậy số chia hết cho 3 là 2 346."
  },
  {
    "id": "M6_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dấu hiệu chia hết",
    "category": "divisibility",
    "difficulty": "easy",
    "question": "Số nào dưới đây chia hết cho 9?",
    "options": [
      "5 631",
      "4 123",
      "5 634",
      "3 331"
    ],
    "correctIndex": 2,
    "hint": "Một số chia hết cho 9 khi tổng các chữ số của nó chia hết cho 9.",
    "explanation": "Bước 1: Tính tổng các chữ số của từng đáp án.\nBước 2: 5 + 6 + 3 + 4 = 18 (⋮ 9). Các số còn lại có tổng chữ số lần lượt là 15, 10, 10 (đều không chia hết cho 9).\nBước 3: Vậy số chia hết cho 9 là 5 634."
  },
  {
    "id": "M6_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dấu hiệu chia hết",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Tìm chữ số x để số có ba chữ số 34x chia hết cho cả 3 và 5.",
    "options": [
      "x = 8",
      "x = 0",
      "x = 2",
      "x = 5"
    ],
    "correctIndex": 3,
    "hint": "Vì chia hết cho 5 nên x ∈ {0; 5}; sau đó kiểm tra tổng chữ số chia hết cho 3.",
    "explanation": "Bước 1: Để 34x chia hết cho 5 thì chữ số tận cùng x phải là 0 hoặc 5.\nBước 2: Xét x = 0: tổng chữ số 3 + 4 + 0 = 7 (không chia hết cho 3, loại). Xét x = 5: tổng chữ số 3 + 4 + 5 = 12 (chia hết cho 3, nhận).\nBước 3: Vậy x = 5 (số đó là 345)."
  },
  {
    "id": "M6_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dấu hiệu chia hết",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Không làm phép tính, khẳng định nào sau đây đúng về tổng 1 260 + 540?",
    "options": [
      "Chỉ chia hết cho 2 và 5, không chia hết cho 9",
      "Chia hết cho cả 2, 3, 5 và 9",
      "Chia hết cho 3 nhưng không chia hết cho 9",
      "Không chia hết cho 5"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra dấu hiệu chia hết cho 2, 5 và 9 của cả hai số hạng 1 260 và 540.",
    "explanation": "Bước 1: Xét số 1 260: tận cùng là 0 (⋮ 2 và ⋮ 5); tổng chữ số 1 + 2 + 6 + 0 = 9 (⋮ 9 và ⋮ 3).\nBước 2: Xét số 540: tận cùng là 0 (⋮ 2 và ⋮ 5); tổng chữ số 5 + 4 + 0 = 9 (⋮ 9 và ⋮ 3).\nBước 3: Vậy tổng 1 260 + 540 chia hết cho cả 2, 3, 5 và 9."
  },
  {
    "id": "M6_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dấu hiệu chia hết",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Tìm chữ số a để số 47a chia hết cho 3 nhưng KHÔNG chia hết cho 9.",
    "options": [
      "a ∈ {1; 4; 7}",
      "a ∈ {1; 4}",
      "a = 7",
      "a ∈ {0; 3; 6; 9}"
    ],
    "correctIndex": 1,
    "hint": "Tổng chữ số 4 + 7 + a = 11 + a phải chia hết cho 3 nhưng không chia hết cho 9.",
    "explanation": "Bước 1: Tính tổng chữ số: 4 + 7 + a = 11 + a (với 0 ≤ a ≤ 9).\nBước 2: Để 11 + a chia hết cho 3 thì a ∈ {1; 4; 7}, cho các tổng lần lượt là 12, 15, 18.\nBước 3: Loại a = 7 vì 18 ⋮ 9. Vậy a ∈ {1; 4}."
  },
  {
    "id": "M6_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dấu hiệu chia hết",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Trong các số 1 008; 2 340; 5 005; 3 726, có bao nhiêu số chia hết cho 9?",
    "options": [
      "1 số",
      "4 số",
      "3 số",
      "2 số"
    ],
    "correctIndex": 2,
    "hint": "Tính tổng chữ số của từng số rồi kiểm tra tính chia hết cho 9.",
    "explanation": "Bước 1: Tính tổng các chữ số: 1 008 → 1+0+0+8 = 9 (⋮ 9); 2 340 → 2+3+4+0 = 9 (⋮ 9).\nBước 2: 5 005 → 5+0+0+5 = 10 (không ⋮ 9); 3 726 → 3+7+2+6 = 18 (⋮ 9).\nBước 3: Vậy có 3 số chia hết cho 9 (1 008; 2 340; 3 726)."
  },
  {
    "id": "M6_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dấu hiệu chia hết",
    "category": "divisibility",
    "difficulty": "hard",
    "question": "Tìm chữ số a và b sao cho số có bốn chữ số 2a5b chia hết cho 2, 5 và 9.",
    "options": [
      "a = 0, b = 2",
      "a = 2, b = 0",
      "a = 7, b = 5",
      "a = 1, b = 0"
    ],
    "correctIndex": 1,
    "hint": "Chia hết cho cả 2 và 5 suy ra b = 0 trước, rồi tìm a để tổng chữ số chia hết cho 9.",
    "explanation": "Bước 1: Vì 2a5b chia hết cho cả 2 và 5 nên chữ số tận cùng b = 0.\nBước 2: Khi b = 0, tổng các chữ số là 2 + a + 5 + 0 = 7 + a.\nBước 3: Để 7 + a chia hết cho 9 (với 0 ≤ a ≤ 9) thì a = 2. Vậy a = 2, b = 0 (số 2 250)."
  },
  {
    "id": "M6_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dấu hiệu chia hết",
    "category": "divisibility",
    "difficulty": "hard",
    "question": "Có bao nhiêu số có bốn chữ số dạng 1x8y chia hết cho cả 2, 5 và 9?",
    "options": [
      "2 số",
      "1 số",
      "3 số",
      "4 số"
    ],
    "correctIndex": 0,
    "hint": "Xác định y = 0, rồi tìm tất cả chữ số x từ 0 đến 9 sao cho 9 + x chia hết cho 9.",
    "explanation": "Bước 1: Chia hết cho cả 2 và 5 nên y = 0.\nBước 2: Tổng các chữ số là 1 + x + 8 + 0 = 9 + x. Để chia hết cho 9 thì x ⋮ 9.\nBước 3: Với 0 ≤ x ≤ 9, ta có x = 0 hoặc x = 9 (tức là các số 1 080 và 1 980). Vậy có 2 số."
  },
  {
    "id": "M6_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Dấu hiệu chia hết",
    "category": "divisibility",
    "difficulty": "hard",
    "question": "Số dư của số 10²⁰²⁵ + 8 khi chia cho 9 là bao nhiêu?",
    "options": [
      "0 (chia hết cho 9)",
      "1",
      "2",
      "8"
    ],
    "correctIndex": 0,
    "hint": "Số 10²⁰²⁵ + 8 có chữ số đầu là 1, tận cùng là 8 và ở giữa toàn chữ số 0.",
    "explanation": "Bước 1: Biểu diễn 10²⁰²⁵ + 8 = 100...08 (gồm 1 chữ số 1, 2024 chữ số 0 và 1 chữ số 8).\nBước 2: Tổng các chữ số của 10²⁰²⁵ + 8 là 1 + 0 + ... + 0 + 8 = 9.\nBước 3: Vì tổng các chữ số bằng 9 chia hết cho 9 nên số dư là 0."
  },
  {
    "id": "M6_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Số nguyên tố",
    "category": "divisibility",
    "difficulty": "easy",
    "question": "Số nào sau đây là số nguyên tố?",
    "options": [
      "21",
      "17",
      "1",
      "15"
    ],
    "correctIndex": 1,
    "hint": "Số nguyên tố là số tự nhiên lớn hơn 1, chỉ có hai ước là 1 và chính nó.",
    "explanation": "Bước 1: Loại số 1 vì số nguyên tố phải lớn hơn 1.\nBước 2: 15 = 3 · 5 và 21 = 3 · 7 đều là hợp số vì có nhiều hơn hai ước.\nBước 3: Số 17 chỉ chia hết cho 1 và 17 nên 17 là số nguyên tố."
  },
  {
    "id": "M6_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Số nguyên tố",
    "category": "divisibility",
    "difficulty": "easy",
    "question": "Số nguyên tố chẵn duy nhất là số nào?",
    "options": [
      "4",
      "2",
      "6",
      "0"
    ],
    "correctIndex": 1,
    "hint": "Mọi số chẵn lớn hơn 2 đều chia hết cho 2 nên có ít nhất 3 ước.",
    "explanation": "Bước 1: Số 0 không phải số nguyên tố vì không lớn hơn 1.\nBước 2: Mọi số tự nhiên chẵn lớn hơn 2 (như 4, 6, 8, ...) đều chia hết cho 1, 2 và chính nó nên là hợp số.\nBước 3: Chỉ có số 2 là vừa chẵn vừa có đúng hai ước (1 và 2). Vậy số cần tìm là 2."
  },
  {
    "id": "M6_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Số nguyên tố",
    "category": "divisibility",
    "difficulty": "easy",
    "question": "Phân tích số 60 ra thừa số nguyên tố ta được kết quả đúng là:",
    "options": [
      "2 · 3 · 10",
      "4 · 3 · 5",
      "2² · 3 · 5",
      "2³ · 3 · 5"
    ],
    "correctIndex": 2,
    "hint": "Tất cả các cơ số trong dạng phân tích ra thừa số nguyên tố phải là số nguyên tố.",
    "explanation": "Bước 1: Chia dần 60 cho các số nguyên tố từ nhỏ đến lớn: 60 : 2 = 30; 30 : 2 = 15; 15 : 3 = 5; 5 : 5 = 1.\nBước 2: Viết dưới dạng tích các lũy thừa của thừa số nguyên tố: 60 = 2 · 2 · 3 · 5 = 2² · 3 · 5.\nBước 3: Lưu ý 4 và 10 không phải số nguyên tố. Vậy đáp án đúng là 2² · 3 · 5."
  },
  {
    "id": "M6_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Số nguyên tố",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Có bao nhiêu số nguyên tố nhỏ hơn 20?",
    "options": [
      "6 số",
      "9 số",
      "8 số",
      "7 số"
    ],
    "correctIndex": 2,
    "hint": "Liệt kê cẩn thận từ 2 đến 19 và không tính số 1 hay số 9, 15.",
    "explanation": "Bước 1: Kiểm tra các số tự nhiên từ 2 đến 19.\nBước 2: Các số nguyên tố nhỏ hơn 20 gồm: 2; 3; 5; 7; 11; 13; 17; 19.\nBước 3: Đếm được tất cả 8 số nguyên tố."
  },
  {
    "id": "M6_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Số nguyên tố",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Phân tích số 84 ra thừa số nguyên tố ta được:",
    "options": [
      "2² · 3 · 7",
      "2 · 6 · 7",
      "2³ · 3 · 7",
      "4 · 21"
    ],
    "correctIndex": 0,
    "hint": "Chia 84 liên tiếp cho 2, 2, 3 rồi 7.",
    "explanation": "Bước 1: Thực hiện chia theo cột dọc: 84 : 2 = 42; 42 : 2 = 21; 21 : 3 = 7; 7 : 7 = 1.\nBước 2: Gom các thừa số nguyên tố thành lũy thừa: 84 = 2² · 3 · 7.\nBước 3: Kiểm tra lại: 4 · 3 · 7 = 84 (đúng). Vậy đáp án là 2² · 3 · 7."
  },
  {
    "id": "M6_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Số nguyên tố",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Khẳng định nào sau đây là ĐÚNG về hai số 0 và 1?",
    "options": [
      "Cả 0 và 1 đều không phải số nguyên tố, cũng không phải hợp số",
      "Cả 0 và 1 đều là hợp số",
      "0 là số nguyên tố, 1 là hợp số",
      "1 là số nguyên tố, 0 là hợp số"
    ],
    "correctIndex": 0,
    "hint": "Số nguyên tố và hợp số đều xét cho các số tự nhiên lớn hơn 1.",
    "explanation": "Bước 1: Nhớ lại định nghĩa: số nguyên tố và hợp số chỉ định nghĩa cho các số tự nhiên lớn hơn 1.\nBước 2: Số 0 và số 1 không lớn hơn 1 nên không thuộc nhóm nào trong hai loại trên.\nBước 3: Vậy cả 0 và 1 đều không phải số nguyên tố, cũng không phải hợp số."
  },
  {
    "id": "M6_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Số nguyên tố",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Phân tích số 120 ra thừa số nguyên tố ta được kết quả là:",
    "options": [
      "2³ · 3 · 5",
      "2³ · 15",
      "2² · 3² · 5",
      "2⁴ · 3 · 5"
    ],
    "correctIndex": 0,
    "hint": "120 = 2 × 60, mà 60 = 2² · 3 · 5.",
    "explanation": "Bước 1: Tách 120 = 2 · 60 = 2 · 2 · 30 = 2 · 2 · 2 · 15.\nBước 2: Phân tích 15 = 3 · 5.\nBước 3: Gom lại được 120 = 2³ · 3 · 5 (kiểm tra: 8 · 3 · 5 = 120)."
  },
  {
    "id": "M6_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Số nguyên tố",
    "category": "divisibility",
    "difficulty": "hard",
    "question": "Số 72 có tất cả bao nhiêu ước tự nhiên?",
    "options": [
      "6 ước",
      "10 ước",
      "9 ước",
      "12 ước"
    ],
    "correctIndex": 3,
    "hint": "Nếu a = pᵐ · qⁿ thì số ước tự nhiên của a là (m + 1)(n + 1).",
    "explanation": "Bước 1: Phân tích 72 ra thừa số nguyên tố: 72 = 8 · 9 = 2³ · 3².\nBước 2: Áp dụng công thức đếm số ước: (3 + 1) · (2 + 1) = 4 · 3 = 12.\nBước 3: Vậy số 72 có tất cả 12 ước tự nhiên."
  },
  {
    "id": "M6_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Số nguyên tố",
    "category": "divisibility",
    "difficulty": "hard",
    "question": "Tìm tất cả các chữ số x để số có hai chữ số 3x là số nguyên tố.",
    "options": [
      "x ∈ {1; 7}",
      "x ∈ {1; 3; 7}",
      "x ∈ {3; 7; 9}",
      "x ∈ {1; 7; 9}"
    ],
    "correctIndex": 0,
    "hint": "Loại các chữ số chẵn và 5 trước, sau đó kiểm tra chia hết cho 3.",
    "explanation": "Bước 1: Để 3x là số nguyên tố (lớn hơn 2), chữ số tận cùng x phải lẻ và khác 5, nên x ∈ {1; 3; 7; 9}.\nBước 2: Xét 33 ⋮ 3 (hợp số) và 39 ⋮ 3 (hợp số), nên loại x = 3 và x = 9.\nBước 3: Hai số 31 và 37 đều chỉ có hai ước là 1 và chính nó (nguyên tố). Vậy x ∈ {1; 7}."
  },
  {
    "id": "M6_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Số nguyên tố",
    "category": "divisibility",
    "difficulty": "hard",
    "question": "Tổng của hai số nguyên tố bằng 43. Tích của hai số nguyên tố đó bằng bao nhiêu?",
    "options": [
      "86",
      "123",
      "82",
      "62"
    ],
    "correctIndex": 2,
    "hint": "Tổng hai số là số lẻ (43) nên phải có đúng một số chẵn, mà số nguyên tố chẵn duy nhất là 2.",
    "explanation": "Bước 1: Vì tổng hai số nguyên tố bằng 43 (một số lẻ) nên một số phải chẵn và một số phải lẻ.\nBước 2: Số nguyên tố chẵn duy nhất là 2. Do đó số nguyên tố còn lại là 43 − 2 = 41 (kiểm tra: 41 là số nguyên tố).\nBước 3: Tích hai số là 2 × 41 = 82."
  },
  {
    "id": "M6_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "ƯCLN và BCNN",
    "category": "divisibility",
    "difficulty": "easy",
    "question": "Tìm ƯCLN(18, 24).",
    "options": [
      "3",
      "6",
      "12",
      "72"
    ],
    "correctIndex": 1,
    "hint": "Phân tích 18 và 24 ra thừa số nguyên tố rồi chọn các thừa số chung với số mũ nhỏ nhất.",
    "explanation": "Bước 1: Phân tích ra thừa số nguyên tố: 18 = 2 · 3² và 24 = 2³ · 3.\nBước 2: Các thừa số nguyên tố chung là 2 và 3; lấy số mũ nhỏ nhất của mỗi thừa số: 2¹ và 3¹.\nBước 3: Vậy ƯCLN(18, 24) = 2 · 3 = 6."
  },
  {
    "id": "M6_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "ƯCLN và BCNN",
    "category": "divisibility",
    "difficulty": "easy",
    "question": "Tìm BCNN(12, 18).",
    "options": [
      "72",
      "6",
      "36",
      "24"
    ],
    "correctIndex": 2,
    "hint": "Chọn tất cả các thừa số nguyên tố chung và riêng, mỗi thừa số lấy số mũ lớn nhất.",
    "explanation": "Bước 1: Phân tích ra thừa số nguyên tố: 12 = 2² · 3 và 18 = 2 · 3².\nBước 2: Các thừa số nguyên tố chung và riêng là 2 và 3; lấy số mũ lớn nhất: 2² và 3².\nBước 3: Vậy BCNN(12, 18) = 2² · 3² = 4 · 9 = 36."
  },
  {
    "id": "M6_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "ƯCLN và BCNN",
    "category": "divisibility",
    "difficulty": "easy",
    "question": "Cặp số nào sau đây là hai số nguyên tố cùng nhau?",
    "options": [
      "12 và 18",
      "10 và 15",
      "8 và 9",
      "6 và 9"
    ],
    "correctIndex": 2,
    "hint": "Hai số nguyên tố cùng nhau có ƯCLN bằng 1.",
    "explanation": "Bước 1: Hai số nguyên tố cùng nhau nếu ước chung lớn nhất của chúng bằng 1.\nBước 2: ƯCLN(6, 9) = 3; ƯCLN(10, 15) = 5; ƯCLN(12, 18) = 6.\nBước 3: Với 8 = 2³ và 9 = 3², không có thừa số nguyên tố chung nên ƯCLN(8, 9) = 1. Vậy 8 và 9 nguyên tố cùng nhau."
  },
  {
    "id": "M6_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "ƯCLN và BCNN",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Tìm ƯCLN(36, 48, 60).",
    "options": [
      "12",
      "6",
      "4",
      "24"
    ],
    "correctIndex": 0,
    "hint": "Phân tích cả ba số ra thừa số nguyên tố.",
    "explanation": "Bước 1: Phân tích: 36 = 2² · 3²; 48 = 2⁴ · 3; 60 = 2² · 3 · 5.\nBước 2: Thừa số nguyên tố chung của cả ba số là 2 và 3; số mũ nhỏ nhất lần lượt là 2² và 3¹.\nBước 3: Vậy ƯCLN(36, 48, 60) = 2² · 3 = 12."
  },
  {
    "id": "M6_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "ƯCLN và BCNN",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Tìm BCNN(8, 12, 15).",
    "options": [
      "60",
      "120",
      "240",
      "96"
    ],
    "correctIndex": 1,
    "hint": "Phân tích 8, 12, 15 ra thừa số nguyên tố rồi lấy số mũ lớn nhất.",
    "explanation": "Bước 1: Phân tích: 8 = 2³; 12 = 2² · 3; 15 = 3 · 5.\nBước 2: Thừa số chung và riêng là 2, 3, 5 với số mũ lớn nhất: 2³, 3¹, 5¹.\nBước 3: Vậy BCNN(8, 12, 15) = 2³ · 3 · 5 = 8 · 15 = 120."
  },
  {
    "id": "M6_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "ƯCLN và BCNN",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Dùng ƯCLN để rút gọn phân số 42/56 về phân số tối giản.",
    "options": [
      "7/8",
      "3/4",
      "6/8",
      "21/28"
    ],
    "correctIndex": 1,
    "hint": "Tìm ƯCLN(42, 56) rồi chia cả tử và mẫu cho ước đó.",
    "explanation": "Bước 1: Phân tích: 42 = 2 · 3 · 7 và 56 = 2³ · 7 ⇒ ƯCLN(42, 56) = 2 · 7 = 14.\nBước 2: Chia cả tử và mẫu cho 14: 42 : 14 = 3 và 56 : 14 = 4.\nBước 3: Phân số tối giản là 3/4."
  },
  {
    "id": "M6_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "ƯCLN và BCNN",
    "category": "divisibility",
    "difficulty": "medium",
    "question": "Cô giáo có 24 chiếc bút và 36 quyển vở, muốn chia đều thành nhiều phần thưởng nhất. Hỏi chia được nhiều nhất bao nhiêu phần thưởng?",
    "options": [
      "12 phần thưởng",
      "24 phần thưởng",
      "6 phần thưởng",
      "8 phần thưởng"
    ],
    "correctIndex": 0,
    "hint": "Số phần thưởng nhiều nhất chính là ƯCLN(24, 36).",
    "explanation": "Bước 1: Gọi số phần thưởng là x (x ∈ ℕ*). Vì chia đều bút và vở nên 24 ⋮ x và 36 ⋮ x, lại lớn nhất nên x = ƯCLN(24, 36).\nBước 2: Phân tích: 24 = 2³ · 3 và 36 = 2² · 3² ⇒ ƯCLN(24, 36) = 2² · 3 = 12.\nBước 3: Vậy chia được nhiều nhất 12 phần thưởng (mỗi phần 2 bút và 3 vở)."
  },
  {
    "id": "M6_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "ƯCLN và BCNN",
    "category": "divisibility",
    "difficulty": "hard",
    "question": "Ba tuyến xe buýt cùng khởi hành lúc 6 giờ 00 phút. Cứ 10 phút có một chuyến tuyến A, 12 phút tuyến B và 15 phút tuyến C. Hỏi sớm nhất đến mấy giờ cả ba tuyến lại cùng khởi hành một lúc?",
    "options": [
      "7 giờ 00 phút",
      "6 giờ 30 phút",
      "6 giờ 45 phút",
      "7 giờ 30 phút"
    ],
    "correctIndex": 0,
    "hint": "Khoảng thời gian đến lần gặp lại tiếp theo là BCNN(10, 12, 15).",
    "explanation": "Bước 1: Gọi t (phút) là thời gian ngắn nhất để ba tuyến cùng xuất phát lại: t = BCNN(10, 12, 15).\nBước 2: Phân tích: 10 = 2 · 5; 12 = 2² · 3; 15 = 3 · 5 ⇒ BCNN(10, 12, 15) = 2² · 3 · 5 = 60 phút = 1 giờ.\nBước 3: Cộng thêm 1 giờ vào 6 giờ 00 phút, được 7 giờ 00 phút."
  },
  {
    "id": "M6_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "ƯCLN và BCNN",
    "category": "divisibility",
    "difficulty": "hard",
    "question": "Số học sinh khối 6 của một trường nằm trong khoảng từ 100 đến 150 em. Khi xếp hàng 4, hàng 5 hay hàng 6 đều thừa 2 em. Tính số học sinh khối 6.",
    "options": [
      "142 học sinh",
      "118 học sinh",
      "122 học sinh",
      "120 học sinh"
    ],
    "correctIndex": 2,
    "hint": "Gọi số học sinh là a thì (a − 2) là bội chung của 4, 5 và 6.",
    "explanation": "Bước 1: Gọi số học sinh là a (100 ≤ a ≤ 150). Theo đề bài, (a − 2) chia hết cho 4, 5 và 6 nên (a − 2) ∈ BC(4, 5, 6).\nBước 2: BCNN(4, 5, 6) = 60 ⇒ BC(4, 5, 6) = {0; 60; 120; 180; ...}. Do 98 ≤ a − 2 ≤ 148 nên a − 2 = 120.\nBước 3: Suy ra a = 120 + 2 = 122 học sinh."
  },
  {
    "id": "M6_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "ƯCLN và BCNN",
    "category": "divisibility",
    "difficulty": "hard",
    "question": "Biết tích của hai số tự nhiên a và b bằng 360 và BCNN(a, b) = 60. Tìm ƯCLN(a, b).",
    "options": [
      "3",
      "10",
      "6",
      "12"
    ],
    "correctIndex": 2,
    "hint": "Sử dụng hệ thức liên hệ: a · b = ƯCLN(a, b) · BCNN(a, b).",
    "explanation": "Bước 1: Nhớ lại tính chất với hai số tự nhiên dương: a · b = ƯCLN(a, b) · BCNN(a, b).\nBước 2: Thay số vào công thức: 360 = ƯCLN(a, b) · 60.\nBước 3: Suy ra ƯCLN(a, b) = 360 : 60 = 6."
  },
  {
    "id": "M6_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp Chặng 1",
    "category": "natural_numbers",
    "difficulty": "easy",
    "question": "Cho tập hợp M = {x ∈ ℕ* | x ≤ 4}. Viết M bằng cách liệt kê các phần tử.",
    "options": [
      "{0; 1; 2; 3; 4}",
      "{1; 2; 3; 4}",
      "{1; 2; 3}",
      "{0; 1; 2; 3}"
    ],
    "correctIndex": 1,
    "hint": "ℕ* là tập các số tự nhiên khác 0.",
    "explanation": "Bước 1: Chú ý kí hiệu ℕ* nghĩa là không bao gồm số 0.\nBước 2: Các số tự nhiên khác 0 và nhỏ hơn hoặc bằng 4 là 1, 2, 3, 4.\nBước 3: Vậy M = {1; 2; 3; 4}."
  },
  {
    "id": "M6_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp Chặng 1",
    "category": "natural_numbers",
    "difficulty": "easy",
    "question": "Kết quả của phép tính 2⁶ : 2² viết dưới dạng lũy thừa là:",
    "options": [
      "2⁸",
      "2³",
      "2⁴",
      "1⁴"
    ],
    "correctIndex": 2,
    "hint": "Chia hai lũy thừa cùng cơ số: giữ nguyên cơ số, trừ số mũ.",
    "explanation": "Bước 1: Áp dụng công thức aᵐ : aⁿ = aᵐ⁻ⁿ.\nBước 2: Giữ nguyên cơ số 2 và lấy 6 − 2 = 4.\nBước 3: Vậy 2⁶ : 2² = 2⁴."
  },
  {
    "id": "M6_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp Chặng 1",
    "category": "natural_numbers",
    "difficulty": "easy",
    "question": "Trong các số 19; 21; 25; 27, số nào là số nguyên tố?",
    "options": [
      "21",
      "27",
      "25",
      "19"
    ],
    "correctIndex": 3,
    "hint": "Kiểm tra ước khác 1 và chính nó của từng số.",
    "explanation": "Bước 1: Phân tích: 21 = 3 · 7; 25 = 5 · 5; 27 = 3 · 9 nên đều là hợp số.\nBước 2: Số 19 lớn hơn 1 và chỉ chia hết cho 1 và 19.\nBước 3: Vậy 19 là số nguyên tố."
  },
  {
    "id": "M6_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp Chặng 1",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: 45 × 73 + 45 × 27 − 500.",
    "options": [
      "3 500",
      "4 500",
      "4 000",
      "5 000"
    ],
    "correctIndex": 2,
    "hint": "Đặt thừa số chung 45 cho hai tích đầu tiên.",
    "explanation": "Bước 1: Nhóm hai số hạng đầu: 45 × (73 + 27) − 500.\nBước 2: Tính trong ngoặc và nhân: 45 × 100 = 4 500.\nBước 3: Trừ đi 500: 4 500 − 500 = 4 000."
  },
  {
    "id": "M6_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp Chặng 1",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: 80 − (4 × 5² − 3 × 2³).",
    "options": [
      "6",
      "14",
      "4",
      "24"
    ],
    "correctIndex": 2,
    "hint": "Tính lũy thừa 5² = 25 và 2³ = 8 trước.",
    "explanation": "Bước 1: Tính các lũy thừa: 5² = 25 và 2³ = 8.\nBước 2: Tính trong ngoặc: 4 × 25 − 3 × 8 = 100 − 24 = 76.\nBước 3: Tính phép trừ ngoài ngoặc: 80 − 76 = 4."
  },
  {
    "id": "M6_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp Chặng 1",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Tìm chữ số a để số 5a2 chia hết cho 9.",
    "options": [
      "a = 3",
      "a = 1",
      "a = 2",
      "a = 7"
    ],
    "correctIndex": 2,
    "hint": "Tính tổng 5 + a + 2 = 7 + a sao cho chia hết cho 9.",
    "explanation": "Bước 1: Tổng các chữ số của 5a2 là 5 + a + 2 = 7 + a.\nBước 2: Để 5a2 ⋮ 9 thì (7 + a) ⋮ 9.\nBước 3: Với 0 ≤ a ≤ 9, chỉ có a = 2 cho tổng bằng 9. Vậy a = 2 (số 522)."
  },
  {
    "id": "M6_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp Chặng 1",
    "category": "natural_numbers",
    "difficulty": "medium",
    "question": "Tìm số tự nhiên x biết: 2 × (x + 7) − 12 = 18.",
    "options": [
      "x = 22",
      "x = 8",
      "x = 9",
      "x = 15"
    ],
    "correctIndex": 1,
    "hint": "Chuyển −12 sang phải để tính 2 × (x + 7) trước.",
    "explanation": "Bước 1: Tính 2 × (x + 7) = 18 + 12 = 30.\nBước 2: Chia cả hai vế cho 2: x + 7 = 30 : 2 = 15.\nBước 3: Tìm x: x = 15 − 7 = 8."
  },
  {
    "id": "M6_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp Chặng 1",
    "category": "natural_numbers",
    "difficulty": "hard",
    "question": "Tính tổng các lũy thừa sau: A = 1 + 2 + 2² + 2³ + 2⁴.",
    "options": [
      "63",
      "30",
      "31",
      "32"
    ],
    "correctIndex": 2,
    "hint": "Tính từng lũy thừa rồi cộng lại, hoặc nhận xét 2A − A = 2⁵ − 1.",
    "explanation": "Bước 1: Tính giá trị từng số hạng: 1, 2, 4, 8, 16.\nBước 2: Cộng lần lượt: 1 + 2 + 4 + 8 + 16 = 31.\nBước 3: (Cách nhanh: 2A − A = 2⁵ − 1 = 32 − 1 = 31). Vậy A = 31."
  },
  {
    "id": "M6_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp Chặng 1",
    "category": "natural_numbers",
    "difficulty": "hard",
    "question": "Có bao nhiêu số tự nhiên x thỏa mãn 120 ⋮ x, 160 ⋮ x và x > 10?",
    "options": [
      "4 số",
      "3 số",
      "1 số",
      "2 số"
    ],
    "correctIndex": 3,
    "hint": "x là ước chung của 120 và 160, tức x là ước của ƯCLN(120, 160).",
    "explanation": "Bước 1: Vì 120 ⋮ x và 160 ⋮ x nên x ∈ ƯC(120, 160). Phân tích: 120 = 2³ · 3 · 5; 160 = 2⁵ · 5 ⇒ ƯCLN(120, 160) = 2³ · 5 = 40.\nBước 2: Tập các ước của 40 là Ư(40) = {1; 2; 4; 5; 8; 10; 20; 40}.\nBước 3: Vì điều kiện x > 10 nên x ∈ {20; 40}. Vậy có 2 số tự nhiên thỏa mãn."
  },
  {
    "id": "M6_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng hợp Chặng 1",
    "category": "natural_numbers",
    "difficulty": "hard",
    "question": "Một lớp có 24 nam và 18 nữ. Cô giáo muốn chia đều thành các tổ sao cho số nam và số nữ mỗi tổ đều bằng nhau. Hỏi khi chia thành nhiều tổ nhất thì mỗi tổ có tất cả bao nhiêu học sinh?",
    "options": [
      "7 học sinh",
      "12 học sinh",
      "6 học sinh",
      "14 học sinh"
    ],
    "correctIndex": 0,
    "hint": "Số tổ nhiều nhất là ƯCLN(24, 18), rồi tính số học sinh trong mỗi tổ.",
    "explanation": "Bước 1: Số tổ nhiều nhất là ƯCLN(24, 18). Ta có 24 = 2³ · 3 và 18 = 2 · 3² ⇒ ƯCLN(24, 18) = 2 · 3 = 6 (tổ).\nBước 2: Mỗi tổ có số nam là 24 : 6 = 4 (nam) và số nữ là 18 : 6 = 3 (nữ).\nBước 3: Tổng số học sinh mỗi tổ là 4 + 3 = 7 học sinh."
  }
];
