// CHẶNG 2: TUẦN 10 -> TUẦN 18 (MỖI TUẦN 10 CÂU, TỐI THIỂU 5 CÂU KHÓ/NÂNG CAO)

export const STAGE_2_QUESTIONS = [
  {
    "id": "T10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trừ & Tính chất",
    "category": "operations",
    "difficulty": "easy",
    "question": "Tính nhanh: 125 + 348 + 75 = ?",
    "options": [
      "558",
      "548",
      "448",
      "538"
    ],
    "correctIndex": 1,
    "hint": "Nhóm (125 + 75) thành số tròn trăm 200 rồi cộng với 348.",
    "explanation": "Bước 1: Áp dụng tính chất giao hoán và kết hợp để nhóm hai số có tổng tròn trăm: (125 + 75) + 348.\nBước 2: Tính trong ngoặc trước: 125 + 75 = 200.\nBước 3: Cộng tiếp với số còn lại: 200 + 348 = 548."
  },
  {
    "id": "T10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trừ & Tính chất",
    "category": "operations",
    "difficulty": "easy",
    "question": "Kết quả của phép tính 45 678 - 12 345 là:",
    "options": [
      "33 433",
      "33 333",
      "33 233",
      "32 333"
    ],
    "correctIndex": 1,
    "hint": "Đặt tính thẳng cột từ phải sang trái.",
    "explanation": "Bước 1: Đặt tính thẳng cột theo từng hàng từ phải sang trái: 45 678 − 12 345.\nBước 2: Trừ từng hàng: 8 − 5 = 3; 7 − 4 = 3; 6 − 3 = 3; 5 − 2 = 3; 4 − 1 = 3.\nBước 3: Kết luận: 45 678 − 12 345 = 33 333."
  },
  {
    "id": "T10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trừ & Tính chất",
    "category": "operations",
    "difficulty": "medium",
    "question": "Tính chất giao hoán của phép cộng được viết dưới dạng công thức là:",
    "options": [
      "a - b = b - a",
      "a + 0 = a",
      "(a + b) + c = a + (b + c)",
      "a + b = b + a"
    ],
    "correctIndex": 3,
    "hint": "Khi đổi chỗ các số hạng trong một tổng thì tổng không thay đổi.",
    "explanation": "Bước 1: Nhớ quy tắc tính chất giao hoán của phép cộng: khi đổi chỗ hai số hạng trong một tổng thì tổng không thay đổi.\nBước 2: So sánh các đáp án: (a + b) + c = a + (b + c) là tính chất kết hợp; a + 0 = a là cộng với 0.\nBước 3: Kết luận: Công thức đúng là a + b = b + a."
  },
  {
    "id": "T10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trừ & Tính chất",
    "category": "operations",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: 4 560 + 2 340 - 1 900",
    "options": [
      "5 100",
      "5 000",
      "4 900",
      "5 200"
    ],
    "correctIndex": 1,
    "hint": "4 560 + 2 340 = 6 900. 6 900 - 1 900 = 5 000.",
    "explanation": "Bước 1: Biểu thức chỉ có phép cộng và phép trừ nên ta tính lần lượt từ trái sang phải.\nBước 2: Tính phép cộng trước: 4 560 + 2 340 = 6 900.\nBước 3: Tính phép trừ tiếp theo: 6 900 − 1 900 = 5 000."
  },
  {
    "id": "T10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trừ & Tính chất",
    "category": "operations",
    "difficulty": "medium",
    "question": "Tìm x biết: x - 3 456 = 5 678",
    "options": [
      "x = 9 034",
      "x = 9 134",
      "x = 2 222",
      "x = 8 134"
    ],
    "correctIndex": 1,
    "hint": "Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ: x = 5 678 + 3 456.",
    "explanation": "Bước 1: Nhớ quy tắc: Muốn tìm số bị trừ x, ta lấy hiệu cộng với số trừ.\nBước 2: Viết phép tính: x = 5 678 + 3 456.\nBước 3: Cộng thẳng cột (nhớ cẩn thận): x = 9 134."
  },
  {
    "id": "T10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trừ & Tính chất",
    "category": "operations",
    "difficulty": "hard",
    "question": "Tính giá trị biểu thức thuận tiện nhất: 3 675 + 1 234 - 675 + 766",
    "options": [
      "5 000",
      "4 800",
      "4 000",
      "5 200"
    ],
    "correctIndex": 0,
    "hint": "Ghép (3 675 - 675) + (1 234 + 766).",
    "explanation": "Bước 1: Dùng tính chất giao hoán, kết hợp để ghép các cặp tròn nghìn: (3 675 − 675) + (1 234 + 766).\nBước 2: Tính từng ngoặc: 3 675 − 675 = 3 000; 1 234 + 766 = 2 000.\nBước 3: Cộng hai kết quả: 3 000 + 2 000 = 5 000."
  },
  {
    "id": "T10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trừ & Tính chất",
    "category": "operations",
    "difficulty": "hard",
    "question": "Tổng của hai số là 4 560. Nếu thêm vào số thứ nhất 240 đơn vị và bớt ở số thứ hai 150 đơn vị thì tổng mới là bao nhiêu?",
    "options": [
      "4 470",
      "4 650",
      "4 350",
      "4 950"
    ],
    "correctIndex": 1,
    "hint": "Tổng mới = 4 560 + 240 - 150.",
    "explanation": "Bước 1: Thêm 240 vào số thứ nhất thì tổng tăng thêm 240; bớt 150 ở số thứ hai thì tổng giảm đi 150.\nBước 2: Tính phần thay đổi ròng của tổng: 240 − 150 = 90 (tổng tăng thêm 90).\nBước 3: Tổng mới là: 4 560 + 90 = 4 650."
  },
  {
    "id": "T10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trừ & Tính chất",
    "category": "operations",
    "difficulty": "hard",
    "question": "Hiệu của hai số là 1 250. Nếu số bị trừ tăng thêm 350 đơn vị và số trừ giảm đi 150 đơn vị thì hiệu mới bằng bao nhiêu?",
    "options": [
      "1 450",
      "1 650",
      "1 750",
      "1 050"
    ],
    "correctIndex": 2,
    "hint": "Số bị trừ tăng làm hiệu tăng, số trừ giảm làm hiệu tăng thêm: 1 250 + 350 + 150.",
    "explanation": "Bước 1: Số bị trừ tăng thêm 350 làm hiệu tăng thêm 350.\nBước 2: Số trừ giảm đi 150 cũng làm hiệu tăng thêm 150 (trừ đi ít hơn nên còn lại nhiều hơn).\nBước 3: Hiệu mới là: 1 250 + 350 + 150 = 1 750."
  },
  {
    "id": "T10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trừ & Tính chất",
    "category": "operations",
    "difficulty": "hard",
    "question": "Tính tổng nhanh: 19 + 28 + 37 + 46 + 54 + 63 + 72 + 81",
    "options": [
      "400",
      "380",
      "420",
      "360"
    ],
    "correctIndex": 0,
    "hint": "Ghép từng cặp: (19 + 81) + (28 + 72) + (37 + 63) + (46 + 54) = 100 × 4.",
    "explanation": "Bước 1: Nhóm từng cặp số có tổng tròn trăm: (19 + 81) + (28 + 72) + (37 + 63) + (46 + 54).\nBước 2: Mỗi cặp đều có tổng đúng bằng 100.\nBước 3: Có 4 cặp nên tổng là: 100 × 4 = 400."
  },
  {
    "id": "T10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trừ & Tính chất",
    "category": "operations",
    "difficulty": "hard",
    "question": "Một học sinh khi thực hiện phép cộng một số với 1 234 đã viết nhầm số 1 234 thành 1 243 nên được kết quả là 5 678. Kết quả đúng của phép tính là:",
    "options": [
      "5 670",
      "5 669",
      "5 687",
      "5 659"
    ],
    "correctIndex": 1,
    "hint": "Số hạng viết thừa ra: 1 243 - 1 234 = 9 đơn vị. Kết quả đúng = 5 678 - 9 = 5 669.",
    "explanation": "Bước 1: Tìm độ chênh lệch do viết nhầm 1 234 thành 1 243: 1 243 − 1 234 = 9 đơn vị.\nBước 2: Vì số hạng bị viết tăng lên 9 đơn vị nên tổng tìm được cũng lớn hơn tổng đúng 9 đơn vị.\nBước 3: Kết quả đúng là: 5 678 − 9 = 5 669."
  },
  {
    "id": "T11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Trung bình cộng",
    "category": "word_problems",
    "difficulty": "easy",
    "question": "Trung bình cộng của hai số 40 và 60 là:",
    "options": [
      "100",
      "50",
      "55",
      "45"
    ],
    "correctIndex": 1,
    "hint": "Muốn tìm TBC của 2 số, lấy tổng 2 số chia cho 2.",
    "explanation": "Bước 1: Nhớ quy tắc: Muốn tìm trung bình cộng của 2 số, ta lấy tổng 2 số đó chia cho 2.\nBước 2: Tính tổng: 40 + 60 = 100.\nBước 3: Chia cho 2: 100 : 2 = 50."
  },
  {
    "id": "T11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Trung bình cộng",
    "category": "word_problems",
    "difficulty": "easy",
    "question": "Trung bình cộng của ba số 10, 20, 30 là:",
    "options": [
      "20",
      "25",
      "15",
      "30"
    ],
    "correctIndex": 0,
    "hint": "(10 + 20 + 30) : 3 = 60 : 3 = 20.",
    "explanation": "Bước 1: Muốn tìm trung bình cộng của 3 số, ta lấy tổng 3 số chia cho 3.\nBước 2: Tính tổng: 10 + 20 + 30 = 60.\nBước 3: Chia cho 3: 60 : 3 = 20."
  },
  {
    "id": "T11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Trung bình cộng",
    "category": "word_problems",
    "difficulty": "medium",
    "question": "Ba bạn An, Bình, Cường có số bi lần lượt là 15, 20, 25 viên bi. Trung bình mỗi bạn có bao nhiêu viên bi?",
    "options": [
      "22 viên",
      "18 viên",
      "25 viên",
      "20 viên"
    ],
    "correctIndex": 3,
    "hint": "Tính tổng số bi của 3 bạn rồi chia cho 3.",
    "explanation": "Bước 1: Tính tổng số bi của cả 3 bạn: 15 + 20 + 25 = 60 viên.\nBước 2: Chia đều tổng số bi cho 3 bạn để tìm trung bình cộng.\nBước 3: Trung bình mỗi bạn có: 60 : 3 = 20 viên bi."
  },
  {
    "id": "T11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Trung bình cộng",
    "category": "word_problems",
    "difficulty": "medium",
    "question": "Bốn bạn có cân nặng lần lượt là 32 kg, 35 kg, 33 kg, 36 kg. Trung bình mỗi bạn nặng bao nhiêu kg?",
    "options": [
      "34 kg",
      "36 kg",
      "33 kg",
      "35 kg"
    ],
    "correctIndex": 0,
    "hint": "(32 + 35 + 33 + 36) : 4 = 136 : 4 = 34 kg.",
    "explanation": "Bước 1: Tính tổng cân nặng của 4 bạn: 32 + 35 + 33 + 36 = 136 kg.\nBước 2: Lấy tổng cân nặng chia cho 4 bạn.\nBước 3: Trung bình mỗi bạn nặng: 136 : 4 = 34 kg."
  },
  {
    "id": "T11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Trung bình cộng",
    "category": "word_problems",
    "difficulty": "medium",
    "question": "Trung bình cộng của hai số là 45. Biết một trong hai số là 38, tìm số còn lại.",
    "options": [
      "52",
      "50",
      "42",
      "62"
    ],
    "correctIndex": 0,
    "hint": "Tổng hai số = Trung bình cộng × 2 = 45 × 2 = 90.",
    "explanation": "Bước 1: Biết trung bình cộng của 2 số là 45 → tổng 2 số là: 45 × 2 = 90.\nBước 2: Lấy tổng trừ đi số đã biết (38) để tìm số còn lại.\nBước 3: Số còn lại là: 90 − 38 = 52."
  },
  {
    "id": "T11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Trung bình cộng",
    "category": "word_problems",
    "difficulty": "hard",
    "question": "Trung bình cộng của ba số là 50. Nếu thêm số thứ tư là 70 thì trung bình cộng của cả bốn số là bao nhiêu?",
    "options": [
      "55",
      "60",
      "52",
      "50"
    ],
    "correctIndex": 0,
    "hint": "Tổng 3 số đầu = 50 × 3 = 150. Tổng 4 số = 150 + 70 = 220. TBC mới = 220 : 4 = 55.",
    "explanation": "Bước 1: Tổng của 3 số ban đầu là: 50 × 3 = 150.\nBước 2: Thêm số thứ tư là 70 thì tổng 4 số là: 150 + 70 = 220.\nBước 3: Trung bình cộng của 4 số là: 220 : 4 = 55."
  },
  {
    "id": "T11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Trung bình cộng",
    "category": "word_problems",
    "difficulty": "hard",
    "question": "An có 18 viên bi, Bình có 24 viên bi. Cường có số bi nhiều hơn trung bình cộng số bi của cả 3 bạn là 4 viên. Hỏi Cường có bao nhiêu viên bi?",
    "options": [
      "27 viên",
      "30 viên",
      "29 viên",
      "25 viên"
    ],
    "correctIndex": 0,
    "hint": "TBC = (18 + 24 + 4) : 2 = 23 viên. Cường có = 23 + 4 = 27 viên.",
    "explanation": "Bước 1: Nếu Cường bớt 4 viên để cho đủ bù vào phần của An và Bình thì cả 3 bạn đều bằng trung bình cộng.\nBước 2: Vậy trung bình cộng của 3 bạn là: (18 + 24 + 4) : 2 = 46 : 2 = 23 viên.\nBước 3: Số bi của Cường là: 23 + 4 = 27 viên (thử lại: (18 + 24 + 27) : 3 = 23, đúng!)."
  },
  {
    "id": "T11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Trung bình cộng",
    "category": "word_problems",
    "difficulty": "hard",
    "question": "Trung bình cộng của 7 số lẻ liên tiếp là 21. Số lớn nhất trong 7 số đó là:",
    "options": [
      "25",
      "27",
      "23",
      "29"
    ],
    "correctIndex": 1,
    "hint": "Số chính giữa (số thứ 4) là 21. Số lớn nhất = 21 + 3 × 2 = 27.",
    "explanation": "Bước 1: Với 7 số lẻ liên tiếp, số chính giữa (số thứ 4) chính là trung bình cộng = 21.\nBước 2: Số lớn nhất (số thứ 7) hơn số thứ 4 đúng 3 khoảng (mỗi khoảng cách 2 đơn vị): 3 × 2 = 6.\nBước 3: Số lớn nhất là: 21 + 6 = 27 (dãy số: 15, 17, 19, 21, 23, 25, 27)."
  },
  {
    "id": "T11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Trung bình cộng",
    "category": "word_problems",
    "difficulty": "hard",
    "question": "Một ô tô giờ thứ nhất chạy được 40 km, giờ thứ hai chạy được 45 km, giờ thứ ba chạy được quãng đường bằng trung bình cộng của hai giờ đầu. Hỏi trung bình mỗi giờ ô tô chạy được bao nhiêu ki-lô-mét?",
    "options": [
      "42.5 km (hay 42 km 500 m)",
      "45 km",
      "40 km",
      "43 km"
    ],
    "correctIndex": 0,
    "hint": "Giờ thứ 3 = (40 + 45) : 2 = 42.5 km. TBC 3 giờ = 42.5 km.",
    "explanation": "Bước 1: Tính trung bình cộng 2 giờ đầu (cũng là quãng đường giờ thứ ba): (40 + 45) : 2 = 42,5 km.\nBước 2: Tổng quãng đường 3 giờ: 40 + 45 + 42,5 = 127,5 km.\nBước 3: Trung bình mỗi giờ: 127,5 : 3 = 42,5 km (hay 42 km 500 m)."
  },
  {
    "id": "T11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Trung bình cộng",
    "category": "word_problems",
    "difficulty": "hard",
    "question": "Lớp 4A trồng được 35 cây, lớp 4B trồng được 38 cây. Lớp 4C trồng được số cây ít hơn trung bình cộng của cả 3 lớp là 3 cây. Hỏi lớp 4C trồng được bao nhiêu cây?",
    "options": [
      "35 cây",
      "34 cây",
      "32 cây",
      "30 cây"
    ],
    "correctIndex": 2,
    "hint": "TBC = (35 + 38 - 3) : 2 = 35 cây. Lớp 4C = 35 - 3 = 32 cây.",
    "explanation": "Bước 1: Vì lớp 4C ít hơn trung bình cộng của 3 lớp là 3 cây nên lớp 4A và 4B phải bù thêm 3 cây cho 4C → 2 lần trung bình cộng là: 35 + 38 − 3 = 70 cây.\nBước 2: Trung bình cộng của cả 3 lớp là: 70 : 2 = 35 cây.\nBước 3: Số cây lớp 4C trồng được là: 35 − 3 = 32 cây."
  },
  {
    "id": "T12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng và Hiệu",
    "category": "word_problems",
    "difficulty": "easy",
    "question": "Công thức tìm 'Số lớn' khi biết Tổng và Hiệu của hai số là:",
    "options": [
      "Số lớn = (Tổng + Hiệu) : 2",
      "Số lớn = Tổng - Hiệu",
      "Số lớn = Tổng + Hiệu",
      "Số lớn = (Tổng - Hiệu) : 2"
    ],
    "correctIndex": 0,
    "hint": "Số lớn bằng (Tổng + Hiệu) : 2. Số bé bằng (Tổng - Hiệu) : 2.",
    "explanation": "Bước 1: Nhớ quy tắc bài toán Tìm hai số khi biết Tổng và Hiệu.\nBước 2: Nếu cộng Hiệu vào Số bé thì được thêm một lần Số lớn, nên Tổng + Hiệu = 2 × Số lớn.\nBước 3: Kết luận: Số lớn = (Tổng + Hiệu) : 2."
  },
  {
    "id": "T12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng và Hiệu",
    "category": "word_problems",
    "difficulty": "easy",
    "question": "Tổng của hai số là 80, hiệu của hai số là 20. Số lớn là:",
    "options": [
      "50",
      "30",
      "40",
      "60"
    ],
    "correctIndex": 0,
    "hint": "Số lớn = (80 + 20) : 2 = 50.",
    "explanation": "Bước 1: Áp dụng công thức: Số lớn = (Tổng + Hiệu) : 2.\nBước 2: Thay Tổng = 80, Hiệu = 20 vào công thức: (80 + 20) : 2 = 100 : 2.\nBước 3: Kết luận: Số lớn là 50."
  },
  {
    "id": "T12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng và Hiệu",
    "category": "word_problems",
    "difficulty": "medium",
    "question": "Hai chị em hái được tổng cộng 50 quả cam. Chị hái nhiều hơn em 10 quả. Hỏi em hái được bao nhiêu quả cam?",
    "options": [
      "30 quả",
      "25 quả",
      "20 quả",
      "15 quả"
    ],
    "correctIndex": 2,
    "hint": "Em là số bé: (Tổng 50 - Hiệu 10) : 2.",
    "explanation": "Bước 1: Xác định vai trò: Tổng = 50 quả, Hiệu = 10 quả; em hái ít hơn nên em là số bé.\nBước 2: Áp dụng công thức số bé = (Tổng − Hiệu) : 2 = (50 − 10) : 2.\nBước 3: Tính ra: 40 : 2 = 20 quả cam."
  },
  {
    "id": "T12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng và Hiệu",
    "category": "word_problems",
    "difficulty": "medium",
    "question": "Tuổi của hai bố con cộng lại là 48 tuổi. Bố hơn con 28 tuổi. Hỏi con bao nhiêu tuổi?",
    "options": [
      "12 tuổi",
      "38 tuổi",
      "10 tuổi",
      "8 tuổi"
    ],
    "correctIndex": 2,
    "hint": "Tuổi con = (48 - 28) : 2 = 10 tuổi.",
    "explanation": "Bước 1: Xác định: Tổng = 48 tuổi, Hiệu = 28 tuổi; con là số bé.\nBước 2: Áp dụng công thức: Tuổi con = (Tổng − Hiệu) : 2 = (48 − 28) : 2.\nBước 3: Tính ra: 20 : 2 = 10 tuổi."
  },
  {
    "id": "T12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng và Hiệu",
    "category": "word_problems",
    "difficulty": "medium",
    "question": "Hai thùng chứa tất cả 150 lít nước. Thùng thứ nhất chứa nhiều hơn thùng thứ hai 30 lít. Hỏi thùng thứ nhất chứa bao nhiêu lít?",
    "options": [
      "90 lít",
      "80 lít",
      "100 lít",
      "60 lít"
    ],
    "correctIndex": 0,
    "hint": "Thùng 1 = (150 + 30) : 2 = 90 lít.",
    "explanation": "Bước 1: Xác định: Tổng = 150 lít, Hiệu = 30 lít; thùng thứ nhất chứa nhiều hơn nên là số lớn.\nBước 2: Áp dụng công thức: Số lớn = (Tổng + Hiệu) : 2 = (150 + 30) : 2.\nBước 3: Tính ra: 180 : 2 = 90 lít."
  },
  {
    "id": "T12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng và Hiệu",
    "category": "word_problems",
    "difficulty": "hard",
    "question": "Một mảnh vườn hình chữ nhật có nửa chu vi là 68 m. Chiều dài hơn chiều rộng 16 m. Tính diện tích của mảnh vườn đó.",
    "options": [
      "1 120 m²",
      "840 m²",
      "1 092 m²",
      "1 088 m²"
    ],
    "correctIndex": 2,
    "hint": "Nửa chu vi = Tổng chiều dài + chiều rộng = 68. Tìm chiều dài, chiều rộng rồi tính Diện tích = Dài × Rộng.",
    "explanation": "Bước 1: Nửa chu vi chính là tổng chiều dài và chiều rộng: Tổng = 68 m, Hiệu = 16 m.\nBước 2: Tìm chiều dài: (68 + 16) : 2 = 42 m; chiều rộng: 42 − 16 = 26 m.\nBước 3: Tính diện tích: 42 × 26 = 1 092 m²."
  },
  {
    "id": "T12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng và Hiệu",
    "category": "word_problems",
    "difficulty": "hard",
    "question": "Tìm hai số chẵn liên tiếp có tổng bằng 2 026.",
    "options": [
      "1 010 và 1 016",
      "1 013 và 1 013",
      "1 012 và 1 014",
      "1 011 và 1 015"
    ],
    "correctIndex": 2,
    "hint": "Hai số chẵn liên tiếp hơn kém nhau 2 đơn vị (Hiệu = 2).",
    "explanation": "Bước 1: Hai số chẵn liên tiếp có hiệu bằng 2 (Tổng = 2 026, Hiệu = 2).\nBước 2: Tìm số bé: (2 026 − 2) : 2 = 2 024 : 2 = 1 012.\nBước 3: Tìm số lớn: 1 012 + 2 = 1 014. Vậy hai số là 1 012 và 1 014."
  },
  {
    "id": "T12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng và Hiệu",
    "category": "word_problems",
    "difficulty": "hard",
    "question": "Hai số có tổng bằng 186. Biết giữa chúng có 5 số chẵn liên tiếp. Tìm số lớn.",
    "options": [
      "96",
      "98",
      "100",
      "88"
    ],
    "correctIndex": 1,
    "hint": "Giữa chúng có 5 số chẵn nên hiệu của hai số là: 5 × 2 = 10 (hoặc xét tính chẵn lẻ: Hiệu = 10). Số lớn = (186 + 10) : 2 = 98.",
    "explanation": "Bước 1: Theo cách giải quen thuộc của đề bài, giữa hai số có 5 số chẵn thì đề tính hiệu là 5 × 2 = 10.\nBước 2: Áp dụng công thức Tổng − Hiệu: Số lớn = (186 + 10) : 2 = 98 (số bé là 88).\nBước 3: Lưu ý kiểm tra lại: giữa 88 và 98 thực tế chỉ có 4 số chẵn (90, 92, 94, 96); đề bài bị lệch chẵn lẻ nên đáp án chọn theo ý đề là 98."
  },
  {
    "id": "T12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng và Hiệu",
    "category": "word_problems",
    "difficulty": "hard",
    "question": "Một trường tiểu học có 680 học sinh. Nếu chuyển 30 học sinh nam sang trường khác thì số học sinh nữ bằng số học sinh nam còn lại. Hỏi ban đầu trường có bao nhiêu học sinh nam?",
    "options": [
      "325 học sinh",
      "355 học sinh",
      "340 học sinh",
      "370 học sinh"
    ],
    "correctIndex": 1,
    "hint": "Học sinh nam hơn nữ 30 bạn (Hiệu = 30). Nam = (680 + 30) : 2 = 355.",
    "explanation": "Bước 1: Khi chuyển 30 học sinh nam đi thì nam bằng nữ, nghĩa là ban đầu số nam nhiều hơn số nữ 30 bạn (Hiệu = 30).\nBước 2: Biết Tổng = 680, Hiệu = 30; nam là số lớn.\nBước 3: Số học sinh nam ban đầu là: (680 + 30) : 2 = 710 : 2 = 355 học sinh."
  },
  {
    "id": "T12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng và Hiệu",
    "category": "word_problems",
    "difficulty": "hard",
    "question": "Hai ngăn sách có tất cả 240 quyển sách. Nếu chuyển 20 quyển từ ngăn thứ nhất sang ngăn thứ hai thì ngăn thứ nhất vẫn nhiều hơn ngăn thứ hai 10 quyển. Hỏi ban đầu ngăn thứ nhất có bao nhiêu quyển?",
    "options": [
      "95 quyển",
      "140 quyển",
      "150 quyển",
      "145 quyển"
    ],
    "correctIndex": 3,
    "hint": "Ban đầu ngăn 1 hơn ngăn 2: 20 × 2 + 10 = 50 quyển. Ngăn 1 = (240 + 50) : 2 = 145.",
    "explanation": "Bước 1: Khi chuyển 20 quyển từ ngăn 1 sang ngăn 2, hiệu hai ngăn giảm đi: 20 × 2 = 40 quyển. Vì vẫn còn hơn 10 quyển nên hiệu ban đầu là: 40 + 10 = 50 quyển.\nBước 2: Áp dụng công thức Tổng − Hiệu với Tổng = 240, Hiệu = 50.\nBước 3: Ban đầu ngăn thứ nhất có: (240 + 50) : 2 = 290 : 2 = 145 quyển."
  },
  {
    "id": "T13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép nhân",
    "category": "operations",
    "difficulty": "easy",
    "question": "Khi nhân một số tự nhiên với 100, ta chỉ việc:",
    "options": [
      "Bớt 2 chữ số 0 ở bên phải số đó",
      "Thêm 1 chữ số 0 vào bên phải số đó",
      "Thêm 2 chữ số 0 vào bên phải số đó",
      "Thêm 3 chữ số 0 vào bên phải số đó"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ: 35 × 100 = 3500 (thêm hai số 0).",
    "explanation": "Bước 1: Nhớ quy tắc nhân nhẩm với 10, 100, 1 000, …\nBước 2: Nhân với 10 thêm 1 chữ số 0; nhân với 100 thêm 2 chữ số 0 vào bên phải (ví dụ: 35 × 100 = 3 500).\nBước 3: Kết luận: Ta chỉ việc thêm 2 chữ số 0 vào bên phải số đó."
  },
  {
    "id": "T13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép nhân",
    "category": "operations",
    "difficulty": "easy",
    "question": "Tính nhẩm: 450 × 100 = ?",
    "options": [
      "450 000",
      "4500",
      "4 500",
      "45 000"
    ],
    "correctIndex": 3,
    "hint": "Viết thêm 2 số 0 vào sau 450.",
    "explanation": "Bước 1: Áp dụng quy tắc nhân với 100: viết thêm 2 chữ số 0 vào bên phải số 450.\nBước 2: 450 thêm hai số 0 trở thành 45000.\nBước 3: Tách lớp cho dễ đọc: 45 000."
  },
  {
    "id": "T13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép nhân",
    "category": "operations",
    "difficulty": "medium",
    "question": "Tính: 21 405 × 4 = ?",
    "options": [
      "86 620",
      "84 620",
      "85 620",
      "85 420"
    ],
    "correctIndex": 2,
    "hint": "Đặt tính: 4 × 5 = 20, viết 0 nhớ 2. 4 × 0 = 0 nhớ 2 là 2. 4 × 4 = 16 viết 6 nhớ 1...",
    "explanation": "Bước 1: Nhân lần lượt từ phải sang trái: 4 × 5 = 20 (viết 0 nhớ 2); 4 × 0 = 0 thêm 2 = 2 (viết 2).\nBước 2: Tiếp tục: 4 × 4 = 16 (viết 6 nhớ 1); 4 × 1 = 4 thêm 1 = 5 (viết 5); 4 × 2 = 8 (viết 8).\nBước 3: Kết luận: 21 405 × 4 = 85 620."
  },
  {
    "id": "T13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép nhân",
    "category": "operations",
    "difficulty": "medium",
    "question": "Một cửa hàng nhập về 8 bao gạo, mỗi bao nặng 50 kg. Sau đó bán đi 250 kg. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam gạo?",
    "options": [
      "200 kg",
      "150 kg",
      "100 kg",
      "250 kg"
    ],
    "correctIndex": 1,
    "hint": "Tổng gạo nhập = 8 × 50 = 400 kg. Sau đó trừ 250 kg.",
    "explanation": "Bước 1: Tìm tổng khối lượng gạo cửa hàng nhập về: 8 × 50 = 400 kg.\nBước 2: Lấy tổng số gạo trừ đi số gạo đã bán (250 kg).\nBước 3: Số gạo còn lại: 400 − 250 = 150 kg."
  },
  {
    "id": "T13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép nhân",
    "category": "operations",
    "difficulty": "medium",
    "question": "Tìm x biết: x : 6 = 14 250",
    "options": [
      "x = 84 500",
      "x = 85 200",
      "x = 85 500",
      "x = 75 500"
    ],
    "correctIndex": 2,
    "hint": "x = 14 250 × 6.",
    "explanation": "Bước 1: Trong phép chia x : 6 = 14 250, x là số bị chia. Muốn tìm số bị chia ta lấy thương nhân với số chia.\nBước 2: Đặt tính: x = 14 250 × 6.\nBước 3: Tính ra kết quả: x = 85 500."
  },
  {
    "id": "T13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép nhân",
    "category": "operations",
    "difficulty": "hard",
    "question": "Tích của hai số là 1 450. Nếu gấp thừa số thứ nhất lên 3 lần và giữ nguyên thừa số thứ hai thì tích mới là:",
    "options": [
      "2 900",
      "5 800",
      "1 453",
      "4 350"
    ],
    "correctIndex": 3,
    "hint": "Tích mới = 1 450 × 3 = 4 350.",
    "explanation": "Bước 1: Nhớ tính chất: trong phép nhân, khi giữ nguyên một thừa số và gấp thừa số kia lên 3 lần thì tích cũng gấp lên 3 lần.\nBước 2: Lấy tích cũ nhân với 3: 1 450 × 3.\nBước 3: Kết luận: Tích mới là 4 350."
  },
  {
    "id": "T13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép nhân",
    "category": "operations",
    "difficulty": "hard",
    "question": "Khi nhân một số tự nhiên với 6, một bạn đã viết nhầm số 6 thành số 9 nên tích tìm được là 3 150. Tích đúng của phép nhân là:",
    "options": [
      "1 950",
      "2 200",
      "2 100",
      "2 050"
    ],
    "correctIndex": 2,
    "hint": "Thừa số thứ nhất = 3 150 : 9 = 350. Tích đúng = 350 × 6 = 2 100.",
    "explanation": "Bước 1: Vì bạn đó viết nhầm 6 thành 9 nên tích sai 3 150 chính là thừa số thứ nhất nhân với 9.\nBước 2: Tìm thừa số thứ nhất: 3 150 : 9 = 350.\nBước 3: Tính tích đúng: 350 × 6 = 2 100."
  },
  {
    "id": "T13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép nhân",
    "category": "operations",
    "difficulty": "hard",
    "question": "Một hình vuông có chu vi là 36 cm. Nếu tăng độ dài mỗi cạnh lên gấp 3 lần thì diện tích hình vuông mới gấp bao nhiêu lần diện tích hình vuông ban đầu?",
    "options": [
      "12 lần",
      "9 lần",
      "6 lần",
      "3 lần"
    ],
    "correctIndex": 1,
    "hint": "Diện tích gấp 3 × 3 = 9 lần.",
    "explanation": "Bước 1: Gọi cạnh hình vuông ban đầu là a thì diện tích ban đầu là: a × a.\nBước 2: Khi cạnh tăng gấp 3 lần (thành 3 × a), diện tích mới là: (3 × a) × (3 × a) = 9 × (a × a).\nBước 3: Kết luận: Diện tích mới gấp 9 lần diện tích ban đầu."
  },
  {
    "id": "T13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép nhân",
    "category": "operations",
    "difficulty": "hard",
    "question": "Có 5 xe chở hàng, mỗi xe chở 120 bao xi măng, mỗi bao nặng 50 kg. Hỏi 5 xe chở được tất cả bao nhiêu tấn xi măng?",
    "options": [
      "25 tấn",
      "3 tấn",
      "300 tấn",
      "30 tấn"
    ],
    "correctIndex": 3,
    "hint": "Tổng khối lượng = 5 × 120 × 50 = 30 000 kg = 30 tấn.",
    "explanation": "Bước 1: Tính tổng số bao xi măng trên 5 xe: 5 × 120 = 600 bao.\nBước 2: Tính tổng khối lượng theo kg: 600 × 50 = 30 000 kg.\nBước 3: Đổi kg ra tấn (chia cho 1 000): 30 000 kg = 30 tấn."
  },
  {
    "id": "T13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép nhân",
    "category": "operations",
    "difficulty": "hard",
    "question": "Tích của số lớn nhất có 4 chữ số khác nhau với số chẵn lớn nhất có 1 chữ số là:",
    "options": [
      "79 008",
      "79 108",
      "80 000",
      "78 908"
    ],
    "correctIndex": 0,
    "hint": "Số lớn nhất có 4 chữ số khác nhau là 9 876. Số chẵn lớn nhất có 1 chữ số là 8. 9 876 × 8 = 79 008.",
    "explanation": "Bước 1: Số lớn nhất có 4 chữ số khác nhau là 9 876; số chẵn lớn nhất có 1 chữ số là 8.\nBước 2: Đặt tính nhân: 9 876 × 8 (có thể tách: 9 000 × 8 + 800 × 8 + 70 × 8 + 6 × 8).\nBước 3: Cộng lại: 72 000 + 6 400 + 560 + 48 = 79 008."
  },
  {
    "id": "T14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất phép nhân",
    "category": "operations",
    "difficulty": "easy",
    "question": "Công thức nhân một số với một tổng là:",
    "options": [
      "a × (b + c) = a × b + c",
      "a × (b + c) = (a + b) × (a + c)",
      "a × (b + c) = a + b × c",
      "a × (b + c) = a × b + a × c"
    ],
    "correctIndex": 3,
    "hint": "Khi nhân một số với một tổng, ta lấy số đó nhân với từng số hạng của tổng rồi cộng các kết quả lại.",
    "explanation": "Bước 1: Nhớ quy tắc nhân một số với một tổng: ta nhân số đó với từng số hạng của tổng rồi cộng các kết quả lại.\nBước 2: Lấy a nhân với b được a × b, lấy a nhân với c được a × c.\nBước 3: Kết luận: a × (b + c) = a × b + a × c."
  },
  {
    "id": "T14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất phép nhân",
    "category": "operations",
    "difficulty": "easy",
    "question": "Biểu thức 25 × 4 × 7 có giá trị bằng:",
    "options": [
      "650",
      "700",
      "7 000",
      "70"
    ],
    "correctIndex": 1,
    "hint": "(25 × 4) × 7 = 100 × 7 = 700.",
    "explanation": "Bước 1: Áp dụng tính chất kết hợp để nhóm cặp có tích tròn trăm: (25 × 4) × 7.\nBước 2: Tính trong ngoặc: 25 × 4 = 100.\nBước 3: Nhân tiếp với 7: 100 × 7 = 700."
  },
  {
    "id": "T14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất phép nhân",
    "category": "operations",
    "difficulty": "medium",
    "question": "Tính nhanh: 36 × 25 + 36 × 75 = ?",
    "options": [
      "3 600",
      "360",
      "36 000",
      "2 700"
    ],
    "correctIndex": 0,
    "hint": "Đưa về dạng 36 × (25 + 75).",
    "explanation": "Bước 1: Hai tích đều có thừa số chung là 36 nên đặt 36 ra ngoài: 36 × (25 + 75).\nBước 2: Tính tổng trong ngoặc: 25 + 75 = 100.\nBước 3: Nhân ra kết quả: 36 × 100 = 3 600."
  },
  {
    "id": "T14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất phép nhân",
    "category": "operations",
    "difficulty": "medium",
    "question": "Tính: 125 × 8 × 9 = ?",
    "options": [
      "9 000",
      "8 500",
      "900",
      "90 000"
    ],
    "correctIndex": 0,
    "hint": "125 × 8 = 1 000. 1 000 × 9 = 9 000.",
    "explanation": "Bước 1: Nhớ cặp số đẹp 125 × 8 = 1 000, nên nhóm: (125 × 8) × 9.\nBước 2: Tính trong ngoặc: 125 × 8 = 1 000.\nBước 3: Nhân tiếp với 9: 1 000 × 9 = 9 000."
  },
  {
    "id": "T14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất phép nhân",
    "category": "operations",
    "difficulty": "medium",
    "question": "Công thức nhân một số với một hiệu là:",
    "options": [
      "a × (b - c) = a × b - a × c",
      "a × (b - c) = a × b - c",
      "a × (b - c) = a - b × c",
      "a × (b - c) = (a - b) × (a - c)"
    ],
    "correctIndex": 0,
    "hint": "a × (b - c) = a × b - a × c.",
    "explanation": "Bước 1: Nhớ quy tắc nhân một số với một hiệu: ta lấy số đó nhân với số bị trừ và số trừ, rồi trừ hai kết quả cho nhau.\nBước 2: Nhân a với b được a × b; nhân a với c được a × c.\nBước 3: Kết luận: a × (b − c) = a × b − a × c."
  },
  {
    "id": "T14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất phép nhân",
    "category": "operations",
    "difficulty": "hard",
    "question": "Tính giá trị biểu thức thuận tiện nhất: 48 × 101 - 48",
    "options": [
      "4 808",
      "4 848",
      "4 752",
      "4 800"
    ],
    "correctIndex": 3,
    "hint": "48 × 101 - 48 × 1 = 48 × (101 - 1) = 48 × 100.",
    "explanation": "Bước 1: Viết lại 48 thành 48 × 1 để thấy thừa số chung: 48 × 101 − 48 × 1.\nBước 2: Đặt 48 ra ngoài: 48 × (101 − 1) = 48 × 100.\nBước 3: Tính ra kết quả: 48 × 100 = 4 800."
  },
  {
    "id": "T14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất phép nhân",
    "category": "operations",
    "difficulty": "hard",
    "question": "Tính thuận tiện: 250 × 16 × 4",
    "options": [
      "20 000",
      "1 600",
      "160 000",
      "16 000"
    ],
    "correctIndex": 3,
    "hint": "(250 × 4) × 16 = 1 000 × 16 = 16 000.",
    "explanation": "Bước 1: Áp dụng tính chất giao hoán và kết hợp để nhóm cặp tròn nghìn: (250 × 4) × 16.\nBước 2: Tính trong ngoặc: 250 × 4 = 1 000.\nBước 3: Nhân tiếp với 16: 1 000 × 16 = 16 000."
  },
  {
    "id": "T14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất phép nhân",
    "category": "operations",
    "difficulty": "hard",
    "question": "Tính nhanh: 135 × 99 + 135",
    "options": [
      "13 365",
      "13 599",
      "13 500",
      "14 000"
    ],
    "correctIndex": 2,
    "hint": "135 × (99 + 1) = 135 × 100 = 13 500.",
    "explanation": "Bước 1: Viết lại 135 thành 135 × 1: 135 × 99 + 135 × 1.\nBước 2: Đặt thừa số chung 135 ra ngoài: 135 × (99 + 1) = 135 × 100.\nBước 3: Tính nhẩm kết quả: 135 × 100 = 13 500."
  },
  {
    "id": "T14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất phép nhân",
    "category": "operations",
    "difficulty": "hard",
    "question": "Tìm y biết: y × 45 + y × 55 = 4 500",
    "options": [
      "y = 55",
      "y = 450",
      "y = 45",
      "y = 100"
    ],
    "correctIndex": 2,
    "hint": "y × (45 + 55) = 4 500 suy ra y × 100 = 4 500 -> y = 45.",
    "explanation": "Bước 1: Đặt thừa số chung y ra ngoài: y × (45 + 55) = 4 500.\nBước 2: Tính trong ngoặc: 45 + 55 = 100 → y × 100 = 4 500.\nBước 3: Tìm y: y = 4 500 : 100 = 45."
  },
  {
    "id": "T14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tính chất phép nhân",
    "category": "operations",
    "difficulty": "hard",
    "question": "Tính giá trị biểu thức: A = (100 - 1 × 1) × (100 - 2 × 2) × ... × (100 - 10 × 10)",
    "options": [
      "1 000",
      "0",
      "9 900",
      "100"
    ],
    "correctIndex": 1,
    "hint": "Trong dãy có thừa số (100 - 10 × 10) = 100 - 100 = 0.",
    "explanation": "Bước 1: Quan sát quy luật các thừa số trong tích: (100 − 1 × 1), (100 − 2 × 2), …, (100 − 10 × 10).\nBước 2: Thừa số cuối cùng có giá trị bằng: 100 − 100 = 0.\nBước 3: Vì bất kỳ số nào nhân với 0 cũng bằng 0 nên giá trị của A là 0."
  },
  {
    "id": "T15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có nhiều chữ số",
    "category": "operations",
    "difficulty": "easy",
    "question": "Trong phép nhân 24 × 13, tích riêng thứ hai là kết quả của phép tính nào?",
    "options": [
      "24 × 13",
      "24 × 1",
      "24 × 3",
      "24 × 10"
    ],
    "correctIndex": 3,
    "hint": "Chữ số 1 ở hàng chục, đại diện cho 1 chục (10).",
    "explanation": "Bước 1: Trong số 13, chữ số 3 ở hàng đơn vị và chữ số 1 ở hàng chục (giá trị 10).\nBước 2: Tích riêng thứ nhất là 24 × 3 = 72; tích riêng thứ hai ứng với chữ số 1 hàng chục nên phải nhân với 10.\nBước 3: Kết luận: Tích riêng thứ hai là kết quả của 24 × 10."
  },
  {
    "id": "T15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có nhiều chữ số",
    "category": "operations",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân 32 × 11 là:",
    "options": [
      "352",
      "342",
      "332",
      "362"
    ],
    "correctIndex": 0,
    "hint": "Mẹo nhân với 11: 3 + 2 = 5, kẹp 5 vào giữa -> 352.",
    "explanation": "Bước 1: Áp dụng mẹo nhân nhẩm số có hai chữ số với 11: cộng hai chữ số của 32 lại: 3 + 2 = 5.\nBước 2: Viết tổng 5 vào giữa hai chữ số 3 và 2.\nBước 3: Kết luận: 32 × 11 = 352."
  },
  {
    "id": "T15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có nhiều chữ số",
    "category": "operations",
    "difficulty": "medium",
    "question": "Kết quả của phép tính 142 × 23 là:",
    "options": [
      "3 256",
      "3 266",
      "3 166",
      "3 366"
    ],
    "correctIndex": 1,
    "hint": "142 × 3 = 426; 142 × 20 = 2840. 426 + 2840 = 3266.",
    "explanation": "Bước 1: Tính tích riêng thứ nhất: 142 × 3 = 426.\nBước 2: Tính tích riêng thứ hai: 142 × 20 = 2 840.\nBước 3: Cộng hai tích riêng: 426 + 2 840 = 3 266."
  },
  {
    "id": "T15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có nhiều chữ số",
    "category": "operations",
    "difficulty": "medium",
    "question": "Một quyển sách dày 216 trang. Hỏi 25 quyển sách như thế có tất cả bao nhiêu trang?",
    "options": [
      "5 200 trang",
      "5 600 trang",
      "5 400 trang",
      "4 800 trang"
    ],
    "correctIndex": 2,
    "hint": "Lấy số trang 1 quyển nhân với 25: 216 × 25.",
    "explanation": "Bước 1: Tổng số trang của 25 quyển sách là: 216 × 25.\nBước 2: Tính nhanh bằng cách tách 216 = 54 × 4 rồi nhóm (4 × 25): 54 × (4 × 25) = 54 × 100.\nBước 3: Kết luận: Có tất cả 5 400 trang sách."
  },
  {
    "id": "T15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có nhiều chữ số",
    "category": "operations",
    "difficulty": "medium",
    "question": "Tính nhẩm nhanh: 48 × 11 = ?",
    "options": [
      "428",
      "538",
      "528",
      "518"
    ],
    "correctIndex": 2,
    "hint": "4 + 8 = 12 (viết 2 nhớ 1 sang 4 thành 5) -> 528.",
    "explanation": "Bước 1: Áp dụng mẹo nhân 48 với 11: cộng hai chữ số 4 + 8 = 12.\nBước 2: Viết 2 vào giữa hai chữ số 4 và 8, nhớ 1 sang chữ số 4 hàng trăm (4 + 1 = 5).\nBước 3: Kết luận: 48 × 11 = 528."
  },
  {
    "id": "T15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có nhiều chữ số",
    "category": "operations",
    "difficulty": "hard",
    "question": "Khi nhân một số tự nhiên với 35, bạn Nam đã đặt các tích riêng thẳng cột như trong phép cộng nên được kết quả là 400. Tích đúng của phép nhân là:",
    "options": [
      "2 000",
      "1 750",
      "1 850",
      "1 400"
    ],
    "correctIndex": 1,
    "hint": "Đặt thẳng cột nghĩa là lấy số đó nhân với (3 + 5) = 8. Số ban đầu = 400 : 8 = 50. Tích đúng = 50 × 35 = 1 750.",
    "explanation": "Bước 1: Đặt tích riêng thẳng cột tức là bạn Nam chỉ nhân số đó với 3 rồi cộng với nhân với 5, tổng là nhân với: 3 + 5 = 8.\nBước 2: Tìm số ban đầu: 400 : 8 = 50.\nBước 3: Tính tích đúng: 50 × 35 = 1 750."
  },
  {
    "id": "T15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có nhiều chữ số",
    "category": "operations",
    "difficulty": "hard",
    "question": "Một mảnh đất hình chữ nhật có chiều dài 125 m, chiều rộng 48 m. Diện tích mảnh đất đó là:",
    "options": [
      "6 200 m²",
      "6 000 m²",
      "5 500 m²",
      "60 000 m²"
    ],
    "correctIndex": 1,
    "hint": "125 × 48 = 125 × 8 × 6 = 1 000 × 6 = 6 000 m².",
    "explanation": "Bước 1: Diện tích hình chữ nhật = dài × rộng = 125 × 48.\nBước 2: Tách 48 = 8 × 6 để tính nhanh: 125 × 8 × 6 = 1 000 × 6.\nBước 3: Kết luận: Diện tích mảnh đất là 6 000 m²."
  },
  {
    "id": "T15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có nhiều chữ số",
    "category": "operations",
    "difficulty": "hard",
    "question": "Tìm tích của số bé nhất có 3 chữ số khác nhau với số lớn nhất có 2 chữ số khác nhau.",
    "options": [
      "9 896",
      "9 996",
      "10 096",
      "10 196"
    ],
    "correctIndex": 1,
    "hint": "Số bé nhất có 3 chữ số khác nhau là 102. Số lớn nhất có 2 chữ số khác nhau là 98. 102 × 98 = 9 996 (chú ý: 102 × 98 = 9 996).",
    "explanation": "Bước 1: Số bé nhất có 3 chữ số khác nhau là 102; số lớn nhất có 2 chữ số khác nhau là 98.\nBước 2: Tách 102 = 100 + 2 để tính nhẩm: (100 + 2) × 98 = 9 800 + 196.\nBước 3: Cộng lại: 9 800 + 196 = 9 996."
  },
  {
    "id": "T15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có nhiều chữ số",
    "category": "operations",
    "difficulty": "hard",
    "question": "Một rạp hát có 28 dãy ghế, mỗi dãy có 35 chỗ ngồi. Giá mỗi vé xem kịch là 50 000 đồng. Nếu bán hết vé thì rạp thu được bao nhiêu tiền?",
    "options": [
      "48 000 000 đồng",
      "49 000 000 đồng",
      "50 000 000 đồng",
      "45 000 000 đồng"
    ],
    "correctIndex": 1,
    "hint": "Tổng chỗ = 28 × 35 = 980 ghế. Tổng tiền = 980 × 50 000 = 49 000 000 đồng.",
    "explanation": "Bước 1: Tính tổng số chỗ ngồi trong rạp hát: 28 × 35 = 980 chỗ.\nBước 2: Nhân tổng số chỗ với giá mỗi vé (50 000 đồng): 980 × 50 000.\nBước 3: Kết luận: Rạp thu được 49 000 000 đồng."
  },
  {
    "id": "T15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có nhiều chữ số",
    "category": "operations",
    "difficulty": "hard",
    "question": "Khi nhân một số với 123, do viết nhầm chữ số 2 ở hàng chục thành 0 nên được kết quả là 10 300. Tích đúng là:",
    "options": [
      "13 000",
      "12 669",
      "12 300",
      "12 569"
    ],
    "correctIndex": 2,
    "hint": "Số đem nhân = 10 300 : 103 = 100. Tích đúng = 100 × 123 = 12 300.",
    "explanation": "Bước 1: Viết nhầm chữ số 2 ở hàng chục của 123 thành 0 nghĩa là đã nhân số đó với 103.\nBước 2: Tìm số đem nhân ban đầu: 10 300 : 103 = 100.\nBước 3: Tính tích đúng: 100 × 123 = 12 300."
  },
  {
    "id": "T16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Phép chia",
    "category": "operations",
    "difficulty": "easy",
    "question": "Khi chia số tròn chục, tròn trăm cho 10, 100, ta làm thế nào?",
    "options": [
      "Bớt đi một, hai chữ số 0 ở bên phải số đó",
      "Giữ nguyên",
      "Thêm vào một, hai chữ số 0 ở bên phải",
      "Nhân thêm 10"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ 500 : 100 = 5 (bớt 2 chữ số 0).",
    "explanation": "Bước 1: Nhớ quy tắc chia nhẩm cho 10, 100, 1 000 (ngược với phép nhân).\nBước 2: Chia cho 10 bớt đi 1 chữ số 0; chia cho 100 bớt đi 2 chữ số 0 ở bên phải số đó (ví dụ: 500 : 100 = 5).\nBước 3: Kết luận: Bớt đi một, hai chữ số 0 ở bên phải số đó."
  },
  {
    "id": "T16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Phép chia",
    "category": "operations",
    "difficulty": "easy",
    "question": "Tính nhẩm: 45 000 : 100 = ?",
    "options": [
      "45",
      "4 500",
      "450",
      "45 000"
    ],
    "correctIndex": 2,
    "hint": "Bớt 2 số 0 ở tận cùng.",
    "explanation": "Bước 1: Áp dụng quy tắc chia cho 100: bớt đi 2 chữ số 0 ở tận cùng bên phải.\nBước 2: Số 45 000 có 3 chữ số 0, bớt đi 2 chữ số 0 còn lại 450.\nBước 3: Kết luận: 45 000 : 100 = 450."
  },
  {
    "id": "T16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Phép chia",
    "category": "operations",
    "difficulty": "medium",
    "question": "Kết quả của phép chia 37 845 : 5 là:",
    "options": [
      "8 569",
      "7 559",
      "7 469",
      "7 569"
    ],
    "correctIndex": 3,
    "hint": "37 : 5 = 7 (dư 2), 28 : 5 = 5 (dư 3), 34 : 5 = 6 (dư 4), 45 : 5 = 9.",
    "explanation": "Bước 1: Chia lần lượt từ trái sang phải: 37 : 5 = 7 (dư 2); hạ 8 được 28 : 5 = 5 (dư 3).\nBước 2: Hạ 4 được 34 : 5 = 6 (dư 4); hạ 5 được 45 : 5 = 9 (hết).\nBước 3: Kết luận: 37 845 : 5 = 7 569."
  },
  {
    "id": "T16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Phép chia",
    "category": "operations",
    "difficulty": "medium",
    "question": "Người ta đóng 1 248 chiếc bút vào các hộp, mỗi hộp đựng 8 chiếc. Hỏi đóng được tất cả bao nhiêu hộp bút?",
    "options": [
      "154 hộp",
      "166 hộp",
      "156 hộp",
      "146 hộp"
    ],
    "correctIndex": 2,
    "hint": "Lấy 1 248 chia cho 8.",
    "explanation": "Bước 1: Chia đều 1 248 chiếc bút vào các hộp 8 chiếc nên ta làm phép chia 1 248 : 8.\nBước 2: Thực hiện chia: 12 : 8 = 1 (dư 4); 44 : 8 = 5 (dư 4); 48 : 8 = 6.\nBước 3: Kết luận: Đóng được 156 hộp bút."
  },
  {
    "id": "T16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Phép chia",
    "category": "operations",
    "difficulty": "medium",
    "question": "Một số chia cho 7 được thương là 1 245 và không có dư. Nếu lấy số đó chia cho 5 thì được thương là:",
    "options": [
      "1 643",
      "1 745",
      "1 843",
      "1 743"
    ],
    "correctIndex": 3,
    "hint": "Số đó = 1 245 × 7 = 8 715. Lấy 8 715 : 5 = 1 743.",
    "explanation": "Bước 1: Tìm số bị chia ban đầu: 1 245 × 7 = 8 715.\nBước 2: Lấy số đó chia cho 5: 8 715 : 5.\nBước 3: Thực hiện phép chia ta được thương mới là 1 743."
  },
  {
    "id": "T16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Phép chia",
    "category": "operations",
    "difficulty": "hard",
    "question": "Trong một phép chia cho 6, thương là 2 450 và số dư là số dư lớn nhất có thể. Số bị chia là:",
    "options": [
      "14 706",
      "14 695",
      "14 700",
      "14 705"
    ],
    "correctIndex": 3,
    "hint": "Số dư lớn nhất là 5. Số bị chia = 2 450 × 6 + 5 = 14 700 + 5 = 14 705.",
    "explanation": "Bước 1: Số chia là 6 nên số dư lớn nhất có thể là: 6 − 1 = 5.\nBước 2: Áp dụng công thức: Số bị chia = Thương × Số chia + Số dư = 2 450 × 6 + 5.\nBước 3: Tính ra: 14 700 + 5 = 14 705."
  },
  {
    "id": "T16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Phép chia",
    "category": "operations",
    "difficulty": "hard",
    "question": "Một đoàn khách du lịch gồm 45 người muốn qua sông. Mỗi thuyền chở được nhiều nhất 6 người (kể cả người lái thuyền). Hỏi cần ít nhất bao nhiêu chuyến thuyền để chở hết đoàn khách?",
    "options": [
      "10 chuyến",
      "9 chuyến",
      "8 chuyến",
      "7 chuyến"
    ],
    "correctIndex": 1,
    "hint": "Mỗi chuyến chỉ chở 5 khách (vì 1 lái thuyền). 45 : 5 = 9 chuyến.",
    "explanation": "Bước 1: Mỗi thuyền chở nhiều nhất 6 người, nhưng phải trừ đi 1 người lái thuyền nên mỗi chuyến chỉ chở được: 6 − 1 = 5 khách.\nBước 2: Tính số chuyến cần để chở hết 45 khách: 45 : 5 = 9 chuyến.\nBước 3: Kết luận: Cần ít nhất 9 chuyến thuyền."
  },
  {
    "id": "T16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Phép chia",
    "category": "operations",
    "difficulty": "hard",
    "question": "Thương của hai số là 45. Nếu giữ nguyên số bị chia và tăng số chia lên gấp 3 lần thì thương mới là:",
    "options": [
      "15",
      "45",
      "135",
      "90"
    ],
    "correctIndex": 0,
    "hint": "Khi số chia tăng 3 lần thì thương giảm 3 lần: 45 : 3 = 15.",
    "explanation": "Bước 1: Trong phép chia, khi giữ nguyên số bị chia và tăng số chia lên gấp 3 lần thì thương giảm đi 3 lần.\nBước 2: Lấy thương cũ chia cho 3: 45 : 3 = 15.\nBước 3: Kết luận: Thương mới là 15."
  },
  {
    "id": "T16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Phép chia",
    "category": "operations",
    "difficulty": "hard",
    "question": "Một số tự nhiên khi chia cho 8 được số dư là 5. Hỏi số đó khi chia cho 4 thì được số dư là bao nhiêu?",
    "options": [
      "0",
      "3",
      "2",
      "1"
    ],
    "correctIndex": 3,
    "hint": "Số đó có dạng 8 × k + 5 = 4 × (2k + 1) + 1. Số dư là 1.",
    "explanation": "Bước 1: Viết số đó dưới dạng: 8 × k + 5.\nBước 2: Tách để xuất hiện thừa số 4: 8 × k + 5 = 4 × (2 × k) + 4 + 1 = 4 × (2 × k + 1) + 1.\nBước 3: Phần chia hết cho 4 là 4 × (2 × k + 1), còn thừa 1 nên số dư là 1."
  },
  {
    "id": "T16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Phép chia",
    "category": "operations",
    "difficulty": "hard",
    "question": "Tìm một số biết rằng nếu lấy số đó chia cho 7 rồi trừ đi 15 thì được kết quả là 85.",
    "options": [
      "650",
      "750",
      "600",
      "700"
    ],
    "correctIndex": 3,
    "hint": "Số đó : 7 = 85 + 15 = 100. Số đó = 100 × 7 = 700.",
    "explanation": "Bước 1: Giải ngược từ cuối lên: trước khi trừ 15 được 85, nên (số đó : 7) = 85 + 15 = 100.\nBước 2: Trước khi chia 7 được 100, nên số đó = 100 × 7.\nBước 3: Kết luận: Số cần tìm là 700."
  },
  {
    "id": "T17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai chữ số",
    "category": "operations",
    "difficulty": "easy",
    "question": "Trong phép chia có dư, số dư luôn luôn như thế nào so với số chia?",
    "options": [
      "Bằng 0",
      "Lớn hơn số chia",
      "Bằng số chia",
      "Bé hơn số chia"
    ],
    "correctIndex": 3,
    "hint": "Số dư lớn nhất chỉ có thể bằng Số chia - 1.",
    "explanation": "Bước 1: Nhớ quy tắc vàng của phép chia có dư: nếu số dư bằng hoặc lớn hơn số chia thì ta vẫn chia tiếp được.\nBước 2: Vì vậy số dư chỉ có thể nhận giá trị từ 1 đến (Số chia − 1).\nBước 3: Kết luận: Số dư luôn luôn bé hơn số chia."
  },
  {
    "id": "T17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai chữ số",
    "category": "operations",
    "difficulty": "easy",
    "question": "Kết quả của phép chia 240 : 12 là:",
    "options": [
      "20",
      "12",
      "2",
      "200"
    ],
    "correctIndex": 0,
    "hint": "24 : 12 = 2, thêm 0 thành 20.",
    "explanation": "Bước 1: Tách số 240 thành 24 × 10 để chia nhẩm.\nBước 2: Lấy 24 : 12 = 2.\nBước 3: Nhân lại với 10 (viết thêm chữ số 0): 2 × 10 = 20."
  },
  {
    "id": "T17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai chữ số",
    "category": "operations",
    "difficulty": "medium",
    "question": "Kết quả của phép chia 288 : 24 là:",
    "options": [
      "11",
      "12",
      "13",
      "14"
    ],
    "correctIndex": 1,
    "hint": "28 : 24 được 1 dư 4; hạ 8 được 48; 48 : 24 = 2.",
    "explanation": "Bước 1: Lấy 28 chia cho 24 được 1, dư 28 − 24 = 4.\nBước 2: Hạ 8 được 48; lấy 48 chia cho 24 được 2 (vì 2 × 24 = 48), dư 0.\nBước 3: Kết luận: 288 : 24 = 12."
  },
  {
    "id": "T17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai chữ số",
    "category": "operations",
    "difficulty": "medium",
    "question": "Thực hiện phép chia 850 : 25 được kết quả là:",
    "options": [
      "36",
      "32",
      "34",
      "35"
    ],
    "correctIndex": 2,
    "hint": "85 : 25 được 3 dư 10; 100 : 25 = 4.",
    "explanation": "Bước 1: Lấy 85 chia cho 25 được 3 (vì 3 × 25 = 75), dư 85 − 75 = 10.\nBước 2: Hạ 0 được 100; lấy 100 chia cho 25 được 4 (hết).\nBước 3: Kết luận: 850 : 25 = 34."
  },
  {
    "id": "T17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai chữ số",
    "category": "operations",
    "difficulty": "medium",
    "question": "Một công ty cần chuyển 720 tấn hàng. Mỗi xe tải chở được 18 tấn. Hỏi cần bao nhiêu xe tải để chở hết số hàng trong 1 chuyến?",
    "options": [
      "35 xe",
      "45 xe",
      "40 xe",
      "50 xe"
    ],
    "correctIndex": 2,
    "hint": "720 : 18 = 40 xe.",
    "explanation": "Bước 1: Để tìm số xe tải cần dùng, ta lấy tổng số tấn hàng chia cho sức chở mỗi xe: 720 : 18.\nBước 2: Tính nhẩm: 72 : 18 = 4.\nBước 3: Thêm chữ số 0 → cần 40 xe tải."
  },
  {
    "id": "T17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai chữ số",
    "category": "operations",
    "difficulty": "hard",
    "question": "Tìm số bị chia trong một phép chia cho 35, biết thương là 24 và số dư là số dư lớn nhất có thể.",
    "options": [
      "874",
      "864",
      "840",
      "875"
    ],
    "correctIndex": 0,
    "hint": "Số dư lớn nhất là 34. Số bị chia = Thương × Số chia + Số dư = 24 × 35 + 34.",
    "explanation": "Bước 1: Số chia là 35 nên số dư lớn nhất có thể là: 35 − 1 = 34.\nBước 2: Áp dụng công thức: Số bị chia = 24 × 35 + 34.\nBước 3: Tính ra: 840 + 34 = 874."
  },
  {
    "id": "T17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai chữ số",
    "category": "operations",
    "difficulty": "hard",
    "question": "Một mảnh đất hình chữ nhật có diện tích là 1 152 m², chiều rộng là 24 m. Chu vi mảnh đất đó là:",
    "options": [
      "120 m",
      "72 m",
      "160 m",
      "144 m"
    ],
    "correctIndex": 3,
    "hint": "Chiều dài = 1 152 : 24 = 48 m. Chu vi = (48 + 24) × 2 = 144 m.",
    "explanation": "Bước 1: Tìm chiều dài mảnh đất hình chữ nhật: 1 152 : 24 = 48 m.\nBước 2: Tính nửa chu vi: 48 + 24 = 72 m.\nBước 3: Tính chu vi: 72 × 2 = 144 m."
  },
  {
    "id": "T17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai chữ số",
    "category": "operations",
    "difficulty": "hard",
    "question": "Khi chia một số cho 48 thì được số dư là 41. Nếu chia số đó cho 16 thì số dư là bao nhiêu?",
    "options": [
      "9",
      "5",
      "7",
      "11"
    ],
    "correctIndex": 0,
    "hint": "Số đó = 48 × k + 41 = 16 × (3k + 2) + 9. Số dư là 9.",
    "explanation": "Bước 1: Viết số đó là: 48 × k + 41. Nhận xét rằng 48 chia hết cho 16 (48 = 16 × 3).\nBước 2: Vì vậy chỉ cần chia số dư 41 cho 16: 41 : 16 = 2 (dư 9).\nBước 3: Kết luận: Khi chia số đó cho 16 thì số dư là 9."
  },
  {
    "id": "T17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai chữ số",
    "category": "operations",
    "difficulty": "hard",
    "question": "Có 1 500 gói kẹo chia đều vào các thùng, mỗi thùng 36 gói. Hỏi đóng được nhiều nhất bao nhiêu thùng và còn thừa bao nhiêu gói kẹo?",
    "options": [
      "41 thùng, thừa 18 gói",
      "41 thùng, thừa 24 gói",
      "42 thùng, thừa 12 gói",
      "40 thùng, thừa 60 gói"
    ],
    "correctIndex": 1,
    "hint": "1 500 : 36 = 41 (dư 24).",
    "explanation": "Bước 1: Thực hiện phép chia: 1 500 : 36. Ta có 150 : 36 = 4 (dư 6); hạ 0 được 60 : 36 = 1 (dư 24).\nBước 2: Kiểm tra lại: 41 × 36 + 24 = 1 476 + 24 = 1 500 (đúng!).\nBước 3: Kết luận: Đóng được 41 thùng và còn thừa 24 gói kẹo."
  },
  {
    "id": "T17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai chữ số",
    "category": "operations",
    "difficulty": "hard",
    "question": "Thương của hai số là 18. Nếu tăng số bị chia lên 2 lần và giảm số chia đi 3 lần thì thương mới là:",
    "options": [
      "12",
      "54",
      "108",
      "36"
    ],
    "correctIndex": 2,
    "hint": "Thương mới = 18 × 2 × 3 = 108.",
    "explanation": "Bước 1: Tăng số bị chia lên 2 lần thì thương tăng lên 2 lần.\nBước 2: Giảm số chia đi 3 lần thì thương lại tăng lên 3 lần.\nBước 3: Thương mới là: 18 × 2 × 3 = 108."
  },
  {
    "id": "T18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập HK1",
    "category": "word_problems",
    "difficulty": "easy",
    "question": "Số gồm 8 triệu, 5 trăm nghìn và 6 chục viết là:",
    "options": [
      "8 560 000",
      "8 050 060",
      "8 506 000",
      "8 500 060"
    ],
    "correctIndex": 3,
    "hint": "8 triệu = 8 000 000; 5 trăm nghìn = 500 000; 6 chục = 60.",
    "explanation": "Bước 1: Viết giá trị từng hàng: 8 triệu = 8 000 000; 5 trăm nghìn = 500 000; 6 chục = 60.\nBước 2: Các hàng còn lại (chục nghìn, nghìn, trăm, đơn vị) đều điền chữ số 0.\nBước 3: Ghép lại được số 8 500 060."
  },
  {
    "id": "T18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập HK1",
    "category": "measurement",
    "difficulty": "easy",
    "question": "4 tấn 50 kg = ...... kg",
    "options": [
      "4 050 kg",
      "4 500 kg",
      "450 kg",
      "40 050 kg"
    ],
    "correctIndex": 0,
    "hint": "4 tấn = 4 000 kg. 4 000 + 50 = 4 050 kg.",
    "explanation": "Bước 1: Nhớ quy ước: 1 tấn = 1 000 kg.\nBước 2: Đổi 4 tấn = 4 000 kg.\nBước 3: Cộng thêm 50 kg: 4 000 + 50 = 4 050 kg."
  },
  {
    "id": "T18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập HK1",
    "category": "geometry",
    "difficulty": "medium",
    "question": "Góc có số đo lớn hơn góc nhọn và bé hơn góc tù là góc gì?",
    "options": [
      "Góc bẹt",
      "Góc nhọn",
      "Góc tù",
      "Góc vuông"
    ],
    "correctIndex": 3,
    "hint": "Góc nhọn < Góc vuông < Góc tù.",
    "explanation": "Bước 1: Nhớ thứ tự độ lớn các góc: góc nhọn < góc vuông < góc tù < góc bẹt.\nBước 2: Góc nằm giữa góc nhọn (bé hơn 90°) và góc tù (lớn hơn 90°) có số đo đúng bằng 90°.\nBước 3: Kết luận: Đó là góc vuông."
  },
  {
    "id": "T18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập HK1",
    "category": "word_problems",
    "difficulty": "medium",
    "question": "Một lớp học có 36 học sinh, số học sinh nữ nhiều hơn số học sinh nam là 4 bạn. Hỏi lớp đó có bao nhiêu học sinh nữ?",
    "options": [
      "18 bạn",
      "20 bạn",
      "22 bạn",
      "16 bạn"
    ],
    "correctIndex": 1,
    "hint": "Học sinh nữ là số lớn: (Tổng 36 + Hiệu 4) : 2.",
    "explanation": "Bước 1: Xác định bài toán Tổng − Hiệu: Tổng = 36 học sinh, Hiệu = 4 học sinh; nữ là số lớn.\nBước 2: Áp dụng công thức: Số nữ = (Tổng + Hiệu) : 2 = (36 + 4) : 2.\nBước 3: Tính ra: 40 : 2 = 20 học sinh nữ."
  },
  {
    "id": "T18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập HK1",
    "category": "operations",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: 25 × 36 × 4",
    "options": [
      "360",
      "36 000",
      "2 800",
      "3 600"
    ],
    "correctIndex": 3,
    "hint": "(25 × 4) × 36 = 100 × 36 = 3 600.",
    "explanation": "Bước 1: Dùng tính chất giao hoán và kết hợp để nhóm cặp tròn trăm: (25 × 4) × 36.\nBước 2: Tính trong ngoặc: 25 × 4 = 100.\nBước 3: Nhân tiếp với 36: 100 × 36 = 3 600."
  },
  {
    "id": "T18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập HK1",
    "category": "word_problems",
    "difficulty": "hard",
    "question": "Một tổ sản xuất theo kế hoạch mỗi ngày làm được 45 sản phẩm. Do cải tiến kỹ thuật nên mỗi ngày làm được 50 sản phẩm. Hỏi sau 24 ngày tổ đó làm vượt mức kế hoạch bao nhiêu sản phẩm?",
    "options": [
      "200 sản phẩm",
      "100 sản phẩm",
      "120 sản phẩm",
      "150 sản phẩm"
    ],
    "correctIndex": 2,
    "hint": "Mỗi ngày vượt: 50 - 45 = 5 sản phẩm. Sau 24 ngày: 24 × 5.",
    "explanation": "Bước 1: Tính số sản phẩm tổ làm vượt kế hoạch mỗi ngày: 50 − 45 = 5 sản phẩm.\nBước 2: Nhân với số ngày làm việc (24 ngày).\nBước 3: Sau 24 ngày tổ làm vượt mức: 24 × 5 = 120 sản phẩm."
  },
  {
    "id": "T18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập HK1",
    "category": "word_problems",
    "difficulty": "hard",
    "question": "Trung bình cộng của ba số là 120. Số thứ nhất là 150, số thứ hai kém số thứ nhất 40 đơn vị. Tìm số thứ ba.",
    "options": [
      "120",
      "90",
      "100",
      "110"
    ],
    "correctIndex": 2,
    "hint": "Tổng 3 số = 360. Số thứ 2 = 150 - 40 = 110. Số thứ 3 = 360 - 150 - 110 = 100.",
    "explanation": "Bước 1: Tính tổng của cả 3 số: 120 × 3 = 360.\nBước 2: Tính số thứ hai: 150 − 40 = 110.\nBước 3: Tìm số thứ ba: 360 − 150 − 110 = 100."
  },
  {
    "id": "T18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập HK1",
    "category": "geometry",
    "difficulty": "hard",
    "question": "Một hình chữ nhật có chu vi là 140 m. Chiều dài hơn chiều rộng 10 m. Tính diện tích của hình chữ nhật đó.",
    "options": [
      "1 200 m²",
      "1 225 m²",
      "1 250 m²",
      "1 150 m²"
    ],
    "correctIndex": 0,
    "hint": "Nửa chu vi = 70 m. Dài = (70+10):2 = 40 m. Rộng = 30 m. S = 40 × 30 = 1 200 m².",
    "explanation": "Bước 1: Tính nửa chu vi (tổng dài và rộng): 140 : 2 = 70 m.\nBước 2: Tìm chiều dài: (70 + 10) : 2 = 40 m; chiều rộng: 40 − 10 = 30 m.\nBước 3: Tính diện tích: 40 × 30 = 1 200 m²."
  },
  {
    "id": "T18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập HK1",
    "category": "operations",
    "difficulty": "hard",
    "question": "Tính giá trị biểu thức thuận tiện: 125 × 72",
    "options": [
      "9 200",
      "8 500",
      "90 000",
      "9 000"
    ],
    "correctIndex": 3,
    "hint": "125 × 72 = 125 × 8 × 9 = 1 000 × 9 = 9 000.",
    "explanation": "Bước 1: Tách 72 thành 8 × 9 để tận dụng cặp số đẹp 125 × 8 = 1 000.\nBước 2: Nhóm lại: (125 × 8) × 9 = 1 000 × 9.\nBước 3: Kết luận: Giá trị biểu thức là 9 000."
  },
  {
    "id": "T18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập HK1",
    "category": "word_problems",
    "difficulty": "hard",
    "question": "Tìm một số có hai chữ số, biết chữ số hàng chục gấp 3 lần chữ số hàng đơn vị và nếu đổi chỗ hai chữ số cho nhau thì số đó giảm đi 54 đơn vị.",
    "options": [
      "62",
      "84",
      "31",
      "93"
    ],
    "correctIndex": 3,
    "hint": "Các số có hàng chục gấp 3 lần hàng đơn vị: 31, 62, 93. 93 - 39 = 54.",
    "explanation": "Bước 1: Vì chữ số hàng chục gấp 3 lần chữ số hàng đơn vị (và ≠ 0), nên ta chỉ có 3 số thỏa mãn: 31, 62, 93.\nBước 2: Thử đổi chỗ và tính hiệu: 31 − 13 = 18; 62 − 26 = 36; 93 − 39 = 54.\nBước 3: Chỉ có 93 khớp điều kiện giảm đi 54 đơn vị → số cần tìm là 93."
  }
];
