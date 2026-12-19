// CHẶNG 1: TUẦN 1 -> TUẦN 9 (MỖI TUẦN 10 CÂU, TỐI THIỂU 5 CÂU KHÓ/NÂNG CAO)

export const STAGE_1_QUESTIONS = [
  {
    "id": "T01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Số đến 100 000",
    "category": "natural_num",
    "difficulty": "easy",
    "question": "Số gồm 6 chục nghìn, 2 nghìn, 5 trăm và 3 đơn vị được viết là:",
    "options": [
      "62 530",
      "62 053",
      "62 503",
      "60 253"
    ],
    "correctIndex": 2,
    "hint": "Hàng chục không có nên ta điền chữ số 0.",
    "explanation": "Bước 1: Tách từng hàng từ trái sang phải: 6 chục nghìn = 60 000; 2 nghìn = 2 000; 5 trăm = 500; không có hàng chục nên ghi 0 chục; 3 đơn vị = 3.\nBước 2: Cộng các giá trị lại: 60 000 + 2 000 + 500 + 0 + 3 = 62 503.\nBước 3: Kết luận: Số cần viết là 62 503."
  },
  {
    "id": "T01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Số đến 100 000",
    "category": "natural_num",
    "difficulty": "easy",
    "question": "Giá trị của chữ số 8 trong số 78 412 là:",
    "options": [
      "80",
      "800",
      "80 000",
      "8 000"
    ],
    "correctIndex": 3,
    "hint": "Xác định chữ số 8 thuộc hàng nào (hàng nghìn).",
    "explanation": "Bước 1: Xác định vị trí từng chữ số của 78 412 từ phải sang trái: 2 (đơn vị), 1 (chục), 4 (trăm), 8 (nghìn), 7 (chục nghìn).\nBước 2: Chữ số 8 đứng ở hàng nghìn nên giá trị là 8 × 1 000 = 8 000.\nBước 3: Kết luận: Giá trị của chữ số 8 là 8 000."
  },
  {
    "id": "T01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Số đến 100 000",
    "category": "natural_num",
    "difficulty": "medium",
    "question": "Số liền sau của số 99 999 là:",
    "options": [
      "100 001",
      "99 998",
      "100 000",
      "1 000 000"
    ],
    "correctIndex": 2,
    "hint": "Số liền sau của một số bằng số đó cộng thêm 1 đơn vị.",
    "explanation": "Bước 1: Nhớ quy tắc: Số liền sau của một số tự nhiên lớn hơn số đó đúng 1 đơn vị.\nBước 2: Lấy 99 999 cộng thêm 1: 99 999 + 1 = 100 000 (một trăm nghìn).\nBước 3: Kết luận: Số liền sau của 99 999 là 100 000."
  },
  {
    "id": "T01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Số đến 100 000",
    "category": "natural_num",
    "difficulty": "medium",
    "question": "Cho số 45 678. Nếu xóa đi chữ số 5 thì số đó giảm đi bao nhiêu đơn vị?",
    "options": [
      "41 000",
      "5 000",
      "50 000",
      "40 000"
    ],
    "correctIndex": 0,
    "hint": "Số mới là 4 678. Lấy 45 678 - 4 678.",
    "explanation": "Bước 1: Khi xóa chữ số 5 trong số 45 678, các chữ số còn lại ghép lại thành số mới là 4 678.\nBước 2: Tính số đơn vị bị giảm đi: 45 678 − 4 678 = 41 000.\nBước 3: Kết luận: Số đó giảm đi 41 000 đơn vị."
  },
  {
    "id": "T01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Số đến 100 000",
    "category": "natural_num",
    "difficulty": "medium",
    "question": "Số bé nhất có 5 chữ số khác nhau là:",
    "options": [
      "10 324",
      "10 234",
      "12 345",
      "10 000"
    ],
    "correctIndex": 1,
    "hint": "Hàng chục nghìn nhỏ nhất là 1, hàng nghìn nhỏ nhất là 0, hàng trăm là 2, hàng chục là 3, đơn vị là 4.",
    "explanation": "Bước 1: Để số có 5 chữ số là bé nhất, ta chọn chữ số ở hàng cao nhất bé nhất có thể (hàng chục nghìn phải khác 0 nên chọn 1).\nBước 2: Các chữ số tiếp theo chọn lần lượt từ bé đến lớn và không trùng nhau: hàng nghìn là 0, hàng trăm là 2, hàng chục là 3, hàng đơn vị là 4.\nBước 3: Kết luận: Số bé nhất có 5 chữ số khác nhau là 10 234."
  },
  {
    "id": "T01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Số đến 100 000",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Từ các chữ số 0, 3, 5, 8 viết được bao nhiêu số có 4 chữ số khác nhau?",
    "options": [
      "12 số",
      "24 số",
      "18 số",
      "6 số"
    ],
    "correctIndex": 2,
    "hint": "Chữ số hàng nghìn không thể là số 0 (có 3 cách chọn).",
    "explanation": "Bước 1: Hàng nghìn không thể là 0 nên chỉ có 3 cách chọn (3, 5 hoặc 8).\nBước 2: Sau khi chọn hàng nghìn, hàng trăm còn 3 cách chọn (gồm cả số 0), hàng chục còn 2 cách chọn và hàng đơn vị còn 1 cách chọn.\nBước 3: Số các số lập được là: 3 × 3 × 2 × 1 = 18 số."
  },
  {
    "id": "T01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Số đến 100 000",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Tìm một số có 5 chữ số, biết chữ số hàng chục nghìn gấp 3 lần chữ số hàng nghìn và tổng hai chữ số này bằng 12. Các chữ số còn lại là 0. Số đó là:",
    "options": [
      "93 000",
      "84 000",
      "39 000",
      "66 000"
    ],
    "correctIndex": 0,
    "hint": "Gọi chữ số hàng nghìn là a thì hàng chục nghìn là 3 × a. a + 3 × a = 12.",
    "explanation": "Bước 1: Coi chữ số hàng nghìn là 1 phần thì chữ số hàng chục nghìn là 3 phần. Tổng số phần là: 1 + 3 = 4 phần.\nBước 2: Chữ số hàng nghìn là: 12 : 4 = 3; chữ số hàng chục nghìn là: 3 × 3 = 9.\nBước 3: Các chữ số còn lại bằng 0 nên số đó là 93 000."
  },
  {
    "id": "T01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Số đến 100 000",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Một số chẵn có 5 chữ số có tổng các chữ số bằng 3. Số lớn nhất thỏa mãn điều kiện đó là:",
    "options": [
      "21 000",
      "30 000",
      "20 010",
      "20 100"
    ],
    "correctIndex": 1,
    "hint": "Số chẵn tận cùng là 0, 2, 4, 6, 8. Để số lớn nhất, chữ số hàng chục nghìn phải lớn nhất có thể (bằng 3).",
    "explanation": "Bước 1: Để số có 5 chữ số là lớn nhất, ta đặt toàn bộ tổng các chữ số bằng 3 vào hàng cao nhất (hàng chục nghìn là 3).\nBước 2: Vì tổng các chữ số đã đủ 3 nên bốn chữ số còn lại đều là 0 → được số 30 000.\nBước 3: Số 30 000 tận cùng bằng 0 nên là số chẵn. Vậy số lớn nhất cần tìm là 30 000."
  },
  {
    "id": "T01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Số đến 100 000",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Viết thêm chữ số 6 vào bên phải một số có 4 chữ số thì số đó tăng thêm bao nhiêu đơn vị nếu số ban đầu là a?",
    "options": [
      "a + 6",
      "9 × a + 6",
      "60 000",
      "10 × a + 6"
    ],
    "correctIndex": 1,
    "hint": "Số mới là a × 10 + 6. Số tăng thêm = (a × 10 + 6) - a = 9 × a + 6.",
    "explanation": "Bước 1: Khi viết thêm chữ số 6 vào bên phải số a, số a được đẩy sang trái một hàng nên giá trị tăng gấp 10 lần và cộng thêm 6 đơn vị.\nBước 2: Số mới là: 10 × a + 6. Số đơn vị tăng thêm = (10 × a + 6) − a.\nBước 3: Rút gọn ta được: 9 × a + 6 đơn vị."
  },
  {
    "id": "T01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Số đến 100 000",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Có bao nhiêu số có 5 chữ số mà chữ số tận cùng là 5?",
    "options": [
      "8 000 số",
      "9 000 số",
      "9 999 số",
      "10 000 số"
    ],
    "correctIndex": 1,
    "hint": "Dãy số: 10 005, 10 015, ..., 99 995. Khoảng cách giữa các số là 10.",
    "explanation": "Bước 1: Liệt kê dãy số có 5 chữ số tận cùng là 5: 10 005; 10 015; …; 99 995 (khoảng cách giữa hai số liên tiếp là 10).\nBước 2: Áp dụng công thức đếm số hạng: (Số cuối − Số đầu) : khoảng cách + 1 = (99 995 − 10 005) : 10 + 1.\nBước 3: Tính ra kết quả: 89 990 : 10 + 1 = 8 999 + 1 = 9 000 số."
  },
  {
    "id": "T02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lớp triệu",
    "category": "natural_num",
    "difficulty": "easy",
    "question": "Lớp triệu của số 345 678 901 gồm các chữ số:",
    "options": [
      "3, 4, 5",
      "6, 7, 8",
      "3, 4, 5, 6",
      "9, 0, 1"
    ],
    "correctIndex": 0,
    "hint": "Từ phải sang trái: Lớp đơn vị (901), lớp nghìn (678), lớp triệu (345).",
    "explanation": "Bước 1: Chia số 345 678 901 thành từng lớp (mỗi lớp 3 chữ số) từ phải sang trái.\nBước 2: Lớp đơn vị là 901; lớp nghìn là 678; lớp triệu là 345.\nBước 3: Kết luận: Lớp triệu gồm các chữ số 3, 4, 5."
  },
  {
    "id": "T02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lớp triệu",
    "category": "natural_num",
    "difficulty": "easy",
    "question": "Số 'Bảy triệu không trăm năm mươi nghìn hai trăm' viết là:",
    "options": [
      "7 005 200",
      "7 500 200",
      "750 200",
      "7 050 200"
    ],
    "correctIndex": 3,
    "hint": "7 triệu = 7, không trăm năm mươi nghìn = 050, hai trăm = 200.",
    "explanation": "Bước 1: Xác định từng lớp từ cách đọc: lớp triệu là 7; lớp nghìn \"không trăm năm mươi\" là 050; lớp đơn vị \"hai trăm\" là 200.\nBước 2: Ghép ba lớp theo thứ tự từ trái sang phải: 7 000 000 + 50 000 + 200 = 7 050 200.\nBước 3: Kết luận: Số đó viết là 7 050 200."
  },
  {
    "id": "T02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lớp triệu",
    "category": "natural_num",
    "difficulty": "medium",
    "question": "Trong số 85 304 921, chữ số 5 thuộc hàng nào, lớp nào?",
    "options": [
      "Hàng trăm nghìn, lớp nghìn",
      "Hàng triệu, lớp triệu",
      "Hàng triệu, lớp nghìn",
      "Hàng chục triệu, lớp triệu"
    ],
    "correctIndex": 1,
    "hint": "8 là hàng chục triệu, 5 là hàng triệu (đều thuộc lớp triệu).",
    "explanation": "Bước 1: Tách số 85 304 921 thành các lớp: 85 (lớp triệu), 304 (lớp nghìn), 921 (lớp đơn vị).\nBước 2: Trong lớp triệu (85), chữ số 8 ở hàng chục triệu, chữ số 5 ở hàng triệu.\nBước 3: Kết luận: Chữ số 5 thuộc hàng triệu, lớp triệu."
  },
  {
    "id": "T02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lớp triệu",
    "category": "natural_num",
    "difficulty": "medium",
    "question": "Số gồm 8 trăm triệu, 4 triệu, 9 nghìn và 6 đơn vị viết là:",
    "options": [
      "84 009 006",
      "804 009 006",
      "840 090 006",
      "804 090 006"
    ],
    "correctIndex": 1,
    "hint": "Lớp triệu có 804, lớp nghìn có 009, lớp đơn vị có 006.",
    "explanation": "Bước 1: Viết giá trị từng phần theo đúng lớp: 8 trăm triệu và 4 triệu → lớp triệu là 804; 9 nghìn → lớp nghìn là 009; 6 đơn vị → lớp đơn vị là 006.\nBước 2: Cộng lại: 800 000 000 + 4 000 000 + 9 000 + 6 = 804 009 006.\nBước 3: Kết luận: Số cần viết là 804 009 006."
  },
  {
    "id": "T02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lớp triệu",
    "category": "natural_num",
    "difficulty": "medium",
    "question": "Số tự nhiên lớn nhất có 8 chữ số là:",
    "options": [
      "99 999 998",
      "98 765 432",
      "100 000 000",
      "99 999 999"
    ],
    "correctIndex": 3,
    "hint": "Gồm tám chữ số 9.",
    "explanation": "Bước 1: Nhớ quy tắc: Để số có 8 chữ số là lớn nhất thì mọi chữ số của số đó đều phải lớn nhất có thể.\nBước 2: Chữ số lớn nhất là 9, nên ta viết đủ tám chữ số 9 liền nhau.\nBước 3: Kết luận: Số tự nhiên lớn nhất có 8 chữ số là 99 999 999."
  },
  {
    "id": "T02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lớp triệu",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Một số có 8 chữ số, biết chữ số hàng chục triệu gấp 2 lần chữ số hàng triệu và bằng 8. Các chữ số còn lại đều bằng 0. Số đó là:",
    "options": [
      "84 000 000",
      "82 000 000",
      "48 000 000",
      "88 000 000"
    ],
    "correctIndex": 0,
    "hint": "Hàng chục triệu là 8. Chữ số hàng triệu = 8 : 2 = 4.",
    "explanation": "Bước 1: Đề bài cho chữ số hàng chục triệu bằng 8 và gấp 2 lần chữ số hàng triệu.\nBước 2: Tìm chữ số hàng triệu: 8 : 2 = 4.\nBước 3: Các chữ số còn lại đều bằng 0 nên số đó là 84 000 000."
  },
  {
    "id": "T02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lớp triệu",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Số có 7 chữ số khác nhau bé nhất mà chữ số hàng triệu là 3 là:",
    "options": [
      "3 012 456",
      "3 000 000",
      "3 102 456",
      "3 012 345"
    ],
    "correctIndex": 0,
    "hint": "Chọn các chữ số tăng dần từ nhỏ nhất: 3, 0, 1, 2, 4, 5, 6.",
    "explanation": "Bước 1: Hàng triệu đã cố định là chữ số 3.\nBước 2: Để số có 7 chữ số khác nhau bé nhất, ta chọn 6 chữ số còn lại nhỏ nhất có thể và khác 3 theo thứ tự tăng dần: 0, 1, 2, 4, 5, 6.\nBước 3: Ghép lại ta được số 3 012 456."
  },
  {
    "id": "T02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lớp triệu",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Tổng giá trị của chữ số 7 và chữ số 3 trong số 75 320 000 là:",
    "options": [
      "75 300 000",
      "70 300 000",
      "73 000 000",
      "70 030 000"
    ],
    "correctIndex": 1,
    "hint": "Chữ số 7 có giá trị 70 000 000, chữ số 3 có giá trị 300 000.",
    "explanation": "Bước 1: Xác định giá trị từng chữ số trong 75 320 000: chữ số 7 ở hàng chục triệu có giá trị 70 000 000; chữ số 3 ở hàng trăm nghìn có giá trị 300 000.\nBước 2: Cộng hai giá trị vừa tìm: 70 000 000 + 300 000 = 70 300 000.\nBước 3: Kết luận: Tổng giá trị là 70 300 000."
  },
  {
    "id": "T02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lớp triệu",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Một số có 9 chữ số, biết lớp triệu là 125, lớp nghìn là 456 và lớp đơn vị là số chẵn bé nhất có 3 chữ số khác nhau. Số đó là:",
    "options": [
      "125 456 012",
      "125 456 102",
      "125 456 100",
      "125 456 120"
    ],
    "correctIndex": 1,
    "hint": "Số chẵn bé nhất có 3 chữ số khác nhau là 102.",
    "explanation": "Bước 1: Ta đã biết lớp triệu là 125 và lớp nghìn là 456.\nBước 2: Tìm lớp đơn vị: số chẵn bé nhất có 3 chữ số khác nhau. Chọn hàng trăm là 1, hàng chục là 0, hàng đơn vị là 2 (vì 2 là số chẵn nhỏ nhất chưa dùng) → 102.\nBước 3: Ghép 3 lớp lại ta được số 125 456 102."
  },
  {
    "id": "T02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Lớp triệu",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Xóa đi 3 chữ số 0 tận cùng của một số có 7 chữ số thì được số mới là 5 678. Tổng của số cũ và số mới là:",
    "options": [
      "5 683 678",
      "5 683 000",
      "5 678 000",
      "6 245 800"
    ],
    "correctIndex": 0,
    "hint": "Số ban đầu là 5 678 000. Tổng = 5 678 000 + 5 678.",
    "explanation": "Bước 1: Xóa 3 chữ số 0 ở tận cùng được số mới là 5 678 → thêm lại 3 chữ số 0 sẽ được số cũ là 5 678 000.\nBước 2: Tính tổng của số cũ và số mới: 5 678 000 + 5 678 = 5 683 678.\nBước 3: Kết luận: Tổng cần tìm là 5 683 678."
  },
  {
    "id": "T03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh & Làm tròn",
    "category": "natural_num",
    "difficulty": "easy",
    "question": "Điền dấu thích hợp vào chỗ chấm: 546 789 ... 546 879",
    "options": [
      ">",
      "Không so sánh được",
      "<",
      "="
    ],
    "correctIndex": 2,
    "hint": "So sánh từ hàng cao nhất đến hàng thấp nhất: hàng trăm 7 < 8.",
    "explanation": "Bước 1: Cả hai số 546 789 và 546 879 đều có 6 chữ số nên ta so sánh từ trái sang phải.\nBước 2: Ba chữ số đầu giống hệt nhau (546). Đến hàng trăm: 7 < 8.\nBước 3: Kết luận: 546 789 < 546 879, dấu cần điền là <."
  },
  {
    "id": "T03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh & Làm tròn",
    "category": "natural_num",
    "difficulty": "easy",
    "question": "Số nào dưới đây lớn nhất trong các số: 3 456 789; 3 546 789; 3 465 789; 3 456 987?",
    "options": [
      "3 456 987",
      "3 465 789",
      "3 546 789",
      "3 456 789"
    ],
    "correctIndex": 2,
    "hint": "So sánh hàng trăm nghìn: 5 > 4.",
    "explanation": "Bước 1: Cả 4 số đều có 7 chữ số và đều có chữ số hàng triệu là 3.\nBước 2: So sánh tiếp hàng trăm nghìn: 3 546 789 có chữ số 5, trong khi ba số còn lại đều có chữ số 4.\nBước 3: Vì 5 > 4 nên số lớn nhất là 3 546 789."
  },
  {
    "id": "T03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh & Làm tròn",
    "category": "natural_num",
    "difficulty": "medium",
    "question": "Làm tròn số 84 625 đến hàng nghìn ta được số:",
    "options": [
      "84 600",
      "84 000",
      "80 000",
      "85 000"
    ],
    "correctIndex": 3,
    "hint": "Chữ số hàng trăm là 6 (lớn hơn hoặc bằng 5) nên ta làm tròn lên.",
    "explanation": "Bước 1: Muốn làm tròn số 84 625 đến hàng nghìn, ta xét chữ số ngay bên phải hàng nghìn là hàng trăm.\nBước 2: Chữ số hàng trăm là 6 ≥ 5 nên ta làm tròn lên: cộng thêm 1 vào chữ số hàng nghìn (4 + 1 = 5), các chữ số sau đổi thành 0.\nBước 3: Kết luận: Số sau khi làm tròn là 85 000."
  },
  {
    "id": "T03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh & Làm tròn",
    "category": "natural_num",
    "difficulty": "medium",
    "question": "Làm tròn số 1 438 900 đến hàng trăm nghìn ta được số:",
    "options": [
      "1 000 000",
      "1 400 000",
      "1 500 000",
      "1 440 000"
    ],
    "correctIndex": 1,
    "hint": "Chữ số hàng chục nghìn là 3 (< 5) nên giữ nguyên chữ số hàng trăm nghìn là 4.",
    "explanation": "Bước 1: Muốn làm tròn số 1 438 900 đến hàng trăm nghìn, ta nhìn chữ số hàng chục nghìn (ngay bên phải).\nBước 2: Chữ số hàng chục nghìn là 3 < 5 nên ta giữ nguyên chữ số hàng trăm nghìn là 4 và thay các chữ số sau bằng 0.\nBước 3: Kết luận: Số sau khi làm tròn là 1 400 000."
  },
  {
    "id": "T03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh & Làm tròn",
    "category": "natural_num",
    "difficulty": "medium",
    "question": "Tìm chữ số x biết: 45x 780 > 458 780",
    "options": [
      "x = 0",
      "x = 7",
      "x = 9",
      "x = 8"
    ],
    "correctIndex": 2,
    "hint": "Để 45x 780 > 458 780 thì chữ số hàng nghìn x phải lớn hơn 8.",
    "explanation": "Bước 1: Hai số 45x 780 và 458 780 đều có 6 chữ số và giống nhau ở các hàng trăm nghìn (4), chục nghìn (5), trăm (7), chục (8), đơn vị (0).\nBước 2: Để 45x 780 > 458 780 thì chữ số hàng nghìn x phải thỏa mãn x > 8.\nBước 3: Vì x là một chữ số (từ 0 đến 9) nên x = 9."
  },
  {
    "id": "T03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh & Làm tròn",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Có bao nhiêu chữ số x thích hợp để: 13 5a6 < 13 546?",
    "options": [
      "6 chữ số",
      "5 chữ số",
      "4 chữ số",
      "3 chữ số"
    ],
    "correctIndex": 2,
    "hint": "a có thể là 0, 1, 2, 3.",
    "explanation": "Bước 1: So sánh hai số 13 5a6 và 13 546: các hàng chục nghìn (1), nghìn (3), trăm (5) và đơn vị (6) đều bằng nhau.\nBước 2: Để 13 5a6 < 13 546 thì chữ số hàng chục phải thỏa mãn a < 4.\nBước 3: Các chữ số thỏa mãn là 0, 1, 2, 3 → có tất cả 4 chữ số."
  },
  {
    "id": "T03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh & Làm tròn",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Một số sau khi làm tròn đến hàng chục nghìn thì được 70 000. Số tự nhiên lớn nhất có thể của số đó trước khi làm tròn là:",
    "options": [
      "69 999",
      "75 000",
      "79 999",
      "74 999"
    ],
    "correctIndex": 3,
    "hint": "Để làm tròn xuống 70 000, chữ số hàng nghìn lớn nhất là 4. Các hàng sau là 999.",
    "explanation": "Bước 1: Số làm tròn đến hàng chục nghìn được 70 000 có thể nằm trong khoảng từ 65 000 đến 74 999.\nBước 2: Để số đó lớn nhất có thể, hàng chục nghìn phải là 7 và hàng nghìn lớn nhất để vẫn làm tròn xuống là 4.\nBước 3: Các hàng trăm, chục, đơn vị chọn lớn nhất là 9 → số lớn nhất là 74 999."
  },
  {
    "id": "T03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh & Làm tròn",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Một số sau khi làm tròn đến hàng trăm nghìn thì được 500 000. Số tự nhiên bé nhất có thể của số đó trước khi làm tròn là:",
    "options": [
      "449 999",
      "450 000",
      "490 000",
      "400 000"
    ],
    "correctIndex": 1,
    "hint": "Để làm tròn lên 500 000, hàng chục nghìn bé nhất là 5. Hàng trăm nghìn là 4.",
    "explanation": "Bước 1: Số làm tròn đến hàng trăm nghìn được 500 000 có thể được làm tròn lên từ hàng trăm nghìn là 4.\nBước 2: Để được làm tròn lên 500 000, chữ số hàng chục nghìn bé nhất phải là 5.\nBước 3: Các chữ số phía sau chọn bé nhất là 0 → số tự nhiên bé nhất là 450 000."
  },
  {
    "id": "T03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh & Làm tròn",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Cho 4 chữ số: 2, 0, 5, 8. Hiệu giữa số lớn nhất có 4 chữ số khác nhau và số bé nhất có 4 chữ số khác nhau tạo từ 4 chữ số trên là:",
    "options": [
      "6 372",
      "6 472",
      "6 462",
      "6 500"
    ],
    "correctIndex": 2,
    "hint": "Số lớn nhất: 8 520. Số bé nhất: 2 058. Lấy 8 520 - 2 058.",
    "explanation": "Bước 1: Từ 4 chữ số 2, 0, 5, 8, xếp giảm dần để được số lớn nhất: 8 520.\nBước 2: Xếp tăng dần (hàng nghìn khác 0) để được số bé nhất: 2 058.\nBước 3: Tính hiệu: 8 520 − 2 058 = 6 462."
  },
  {
    "id": "T03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh & Làm tròn",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Tìm chữ số x, y biết rằng 2x 34y là số chẵn lớn nhất thỏa mãn: 25 000 < 2x 34y < 29 000 và các chữ số khác nhau.",
    "options": [
      "x = 7, y = 6",
      "x = 8, y = 6",
      "x = 9, y = 8",
      "x = 8, y = 4"
    ],
    "correctIndex": 1,
    "hint": "Để lớn nhất thì x = 8. Số chẵn nên y là 0, 4, 6. Do các chữ số khác nhau và 4 đã có nên y = 6.",
    "explanation": "Bước 1: Vì 25 000 < 2x 34y < 29 000 nên x có thể là 5, 6, 7, 8. Để số lớn nhất, chọn x = 8 → số có dạng 28 34y.\nBước 2: Số chẵn nên y ∈ {0, 2, 4, 6, 8}. Vì các chữ số phải khác nhau (đã có 2, 8, 3, 4) nên y chỉ có thể là 0 hoặc 6.\nBước 3: Để số lớn nhất, chọn y = 6 → x = 8, y = 6 (số 28 346)."
  },
  {
    "id": "T04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số tự nhiên",
    "category": "natural_num",
    "difficulty": "easy",
    "question": "Số tự nhiên bé nhất là số nào?",
    "options": [
      "10",
      "Không có",
      "0",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Dãy số tự nhiên bắt đầu từ số 0.",
    "explanation": "Bước 1: Nhớ dãy số tự nhiên bắt đầu từ 0: 0, 1, 2, 3, 4, …\nBước 2: Mọi số tự nhiên khác đều lớn hơn 0, còn số tự nhiên lớn nhất thì không có.\nBước 3: Kết luận: Số tự nhiên bé nhất là 0."
  },
  {
    "id": "T04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số tự nhiên",
    "category": "natural_num",
    "difficulty": "easy",
    "question": "Hai số tự nhiên liên tiếp hơn kém nhau bao nhiêu đơn vị?",
    "options": [
      "1 đơn vị",
      "2 đơn vị",
      "10 đơn vị",
      "0 đơn vị"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ: 1 và 2, 99 và 100 hơn kém nhau 1.",
    "explanation": "Bước 1: Lấy ví dụ hai số tự nhiên liên tiếp: 5 và 6, hoặc 99 và 100.\nBước 2: Tính hiệu giữa số đứng sau và số đứng trước: 6 − 5 = 1; 100 − 99 = 1.\nBước 3: Kết luận: Hai số tự nhiên liên tiếp luôn hơn kém nhau 1 đơn vị."
  },
  {
    "id": "T04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số tự nhiên",
    "category": "natural_num",
    "difficulty": "medium",
    "question": "Trong hệ thập phân, cứ 10 đơn vị ở một hàng thì tạo thành:",
    "options": [
      "1 đơn vị ở hàng liền trước",
      "1 đơn vị ở hàng liền sau",
      "1 chục",
      "100 đơn vị"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ: 10 đơn vị = 1 chục; 10 chục = 1 trăm (hàng liền trước bên trái).",
    "explanation": "Bước 1: Nhớ quy tắc hệ thập phân: \"Thập\" có nghĩa là 10.\nBước 2: Ví dụ: 10 đơn vị = 1 chục; 10 chục = 1 trăm; 10 trăm = 1 nghìn (tức là hàng liền trước bên trái).\nBước 3: Kết luận: Cứ 10 đơn vị ở một hàng hợp lại thành 1 đơn vị ở hàng liền trước nó."
  },
  {
    "id": "T04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số tự nhiên",
    "category": "natural_num",
    "difficulty": "medium",
    "question": "Dãy số chẵn liên tiếp từ 2 đến 100 có tất cả bao nhiêu số?",
    "options": [
      "50 số",
      "49 số",
      "51 số",
      "100 số"
    ],
    "correctIndex": 0,
    "hint": "Công thức: (Số cuối - Số đầu) : khoảng cách + 1.",
    "explanation": "Bước 1: Dãy số chẵn từ 2 đến 100 có: số đầu = 2, số cuối = 100, khoảng cách = 2.\nBước 2: Áp dụng công thức: (Số cuối − Số đầu) : khoảng cách + 1 = (100 − 2) : 2 + 1.\nBước 3: Tính ra: 98 : 2 + 1 = 49 + 1 = 50 số."
  },
  {
    "id": "T04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số tự nhiên",
    "category": "natural_num",
    "difficulty": "medium",
    "question": "Tìm số thứ 10 của dãy số: 1, 4, 7, 10, 13, ...",
    "options": [
      "30",
      "31",
      "28",
      "25"
    ],
    "correctIndex": 2,
    "hint": "Quy luật: Số thứ n = Số đầu + (n - 1) × khoảng cách = 1 + (10 - 1) × 3.",
    "explanation": "Bước 1: Tìm quy luật dãy số 1, 4, 7, 10, 13, …: mỗi số liền sau hơn số liền trước 3 đơn vị (khoảng cách = 3).\nBước 2: Dùng công thức số hạng thứ n = Số đầu + (n − 1) × khoảng cách → 1 + (10 − 1) × 3.\nBước 3: Tính ra: 1 + 9 × 3 = 1 + 27 = 28."
  },
  {
    "id": "T04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số tự nhiên",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Để đánh số trang một cuốn sách từ trang 1 đến trang 100, người ta phải dùng tất cả bao nhiêu chữ số?",
    "options": [
      "200 chữ số",
      "100 chữ số",
      "192 chữ số",
      "189 chữ số"
    ],
    "correctIndex": 2,
    "hint": "Từ trang 1 đến 9: 9 chữ số. Từ 10 đến 99: 90 × 2 = 180 chữ số. Trang 100: 3 chữ số.",
    "explanation": "Bước 1: Từ trang 1 đến 9 có 9 trang (mỗi trang 1 chữ số) → 9 × 1 = 9 chữ số.\nBước 2: Từ trang 10 đến 99 có (99 − 10) + 1 = 90 trang (mỗi trang 2 chữ số) → 90 × 2 = 180 chữ số; riêng trang 100 có 3 chữ số.\nBước 3: Cộng tổng số chữ số: 9 + 180 + 3 = 192 chữ số."
  },
  {
    "id": "T04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số tự nhiên",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Tổng của 5 số chẵn liên tiếp là 150. Số lớn nhất trong 5 số đó là:",
    "options": [
      "36",
      "34",
      "32",
      "30"
    ],
    "correctIndex": 1,
    "hint": "Số ở giữa (số thứ ba) = 150 : 5 = 30. Số lớn nhất = 30 + 4 = 34.",
    "explanation": "Bước 1: Với 5 số chẵn liên tiếp, số chính giữa (số thứ 3) bằng trung bình cộng của 5 số: 150 : 5 = 30.\nBước 2: Vì các số chẵn liên tiếp cách nhau 2 đơn vị nên 5 số đó là: 26, 28, 30, 32, 34.\nBước 3: Kết luận: Số lớn nhất là 34."
  },
  {
    "id": "T04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số tự nhiên",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Tính tổng của dãy số: 1 + 2 + 3 + 4 + ... + 99 + 100",
    "options": [
      "5 000",
      "4 950",
      "5 100",
      "5 050"
    ],
    "correctIndex": 3,
    "hint": "Tổng = (Số đầu + Số cuối) × Số số hạng : 2 = (1 + 100) × 100 : 2.",
    "explanation": "Bước 1: Ghép cặp từ đầu đến cuối: (1 + 100), (2 + 99), (3 + 98), … mỗi cặp đều có tổng bằng 101.\nBước 2: Dãy có 100 số nên ghép được: 100 : 2 = 50 cặp.\nBước 3: Tổng của dãy là: 101 × 50 = 5 050."
  },
  {
    "id": "T04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số tự nhiên",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Có bao nhiêu số có 3 chữ số mà trong đó có ít nhất một chữ số 5?",
    "options": [
      "280 số",
      "300 số",
      "225 số",
      "252 số"
    ],
    "correctIndex": 3,
    "hint": "Tổng số có 3 chữ số là 900. Số không chứa chữ số 5 nào là 8 × 9 × 9 = 648. Lấy 900 - 648.",
    "explanation": "Bước 1: Từ 100 đến 999 có tất cả: (999 − 100) + 1 = 900 số có 3 chữ số.\nBước 2: Đếm số KHÔNG chứa chữ số 5: hàng trăm có 8 cách (1–9 bỏ 5), hàng chục có 9 cách (0–9 bỏ 5), hàng đơn vị có 9 cách → 8 × 9 × 9 = 648 số.\nBước 3: Số các số có ít nhất một chữ số 5 là: 900 − 648 = 252 số."
  },
  {
    "id": "T04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dãy số tự nhiên",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Viết liên tiếp các số tự nhiên từ 1 đến 50 thành một dãy: 123456...4950. Hỏi chữ số thứ 50 trong dãy là chữ số nào?",
    "options": [
      "9",
      "2",
      "0",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Từ 1 đến 9 có 9 chữ số. Còn lại 50 - 9 = 41 chữ số của các số có 2 chữ số. 41 : 2 = 20 dư 1 -> chữ số hàng chục của số thứ 21 (số 30).",
    "explanation": "Bước 1: Các số từ 1 đến 9 dùng hết 9 chữ số. Số chữ số còn lại phải tìm trong các số có 2 chữ số là: 50 − 9 = 41 chữ số.\nBước 2: Vì mỗi số có 2 chữ số, ta chia: 41 : 2 = 20 (dư 1), tức là đi hết 20 số đầu tiên có 2 chữ số (từ 10 đến 29) và sang chữ số đầu tiên của số tiếp theo.\nBước 3: Số tiếp theo là số 30, nên chữ số thứ 50 chính là chữ số đầu tiên của số 30, tức là chữ số 3."
  },
  {
    "id": "T05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đo khối lượng",
    "category": "measurement",
    "difficulty": "easy",
    "question": "3 tấn = ...... kg. Số thích hợp điền vào chỗ chấm là:",
    "options": [
      "3 000",
      "30 000",
      "30",
      "300"
    ],
    "correctIndex": 0,
    "hint": "1 tấn = 1 000 kg.",
    "explanation": "Bước 1: Nhớ bảng đơn vị đo khối lượng: 1 tấn = 1 000 kg.\nBước 2: Đổi 3 tấn ra kg bằng cách nhân với 1 000: 3 × 1 000 = 3 000 kg.\nBước 3: Kết luận: Số thích hợp điền vào chỗ chấm là 3 000."
  },
  {
    "id": "T05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đo khối lượng",
    "category": "measurement",
    "difficulty": "easy",
    "question": "4 tạ = ...... yến",
    "options": [
      "400 yến",
      "4 000 yến",
      "4 yến",
      "40 yến"
    ],
    "correctIndex": 3,
    "hint": "1 tạ = 10 yến.",
    "explanation": "Bước 1: Nhớ mối quan hệ giữa hai đơn vị liền kề: 1 tạ = 10 yến.\nBước 2: Đổi 4 tạ ra yến: 4 × 10 = 40 yến.\nBước 3: Kết luận: 4 tạ = 40 yến."
  },
  {
    "id": "T05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đo khối lượng",
    "category": "measurement",
    "difficulty": "medium",
    "question": "5 tạ 40 kg = ...... kg",
    "options": [
      "5 400 kg",
      "540 kg",
      "54 kg",
      "504 kg"
    ],
    "correctIndex": 1,
    "hint": "1 tạ = 100 kg. Đổi 5 tạ ra kg rồi cộng với 40 kg.",
    "explanation": "Bước 1: Nhớ quy ước: 1 tạ = 100 kg.\nBước 2: Đổi 5 tạ = 500 kg, rồi cộng thêm 40 kg: 500 + 40 = 540 kg.\nBước 3: Kết luận: 5 tạ 40 kg = 540 kg."
  },
  {
    "id": "T05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đo khối lượng",
    "category": "measurement",
    "difficulty": "medium",
    "question": "Điền dấu thích hợp: 2 tấn 5 yến ... 2 500 kg",
    "options": [
      "<",
      ">",
      "=",
      "Không so sánh được"
    ],
    "correctIndex": 0,
    "hint": "2 tấn 5 yến = 2 000 kg + 50 kg = 2 050 kg. 2 050 kg < 2 500 kg.",
    "explanation": "Bước 1: Đổi về cùng đơn vị kg: 2 tấn = 2 000 kg; 5 yến = 50 kg → 2 tấn 5 yến = 2 050 kg.\nBước 2: So sánh hai số đo cùng đơn vị: 2 050 kg < 2 500 kg.\nBước 3: Kết luận: Dấu thích hợp điền vào chỗ chấm là <."
  },
  {
    "id": "T05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đo khối lượng",
    "category": "measurement",
    "difficulty": "medium",
    "question": "Một bao ngô cân nặng 5 yến, một bao gạo cân nặng 60 kg. Hỏi bao nào nặng hơn và nặng hơn bao nhiêu?",
    "options": [
      "Bao ngô nặng hơn 10 kg",
      "Bao gạo nặng hơn 10 kg",
      "Bao gạo nặng hơn 55 kg",
      "Hai bao nặng bằng nhau"
    ],
    "correctIndex": 1,
    "hint": "5 yến = 50 kg. 60 kg - 50 kg = 10 kg.",
    "explanation": "Bước 1: Đổi khối lượng bao ngô ra kg: 5 yến = 5 × 10 = 50 kg.\nBước 2: So sánh: bao gạo nặng 60 kg > bao ngô nặng 50 kg.\nBước 3: Tính phần nặng hơn: 60 − 50 = 10 kg. Vậy bao gạo nặng hơn 10 kg."
  },
  {
    "id": "T05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đo khối lượng",
    "category": "measurement",
    "difficulty": "hard",
    "question": "Một xe tải chở 2 tấn 5 tạ gạo. Xe đã dỡ xuống 8 tạ gạo. Hỏi trên xe còn lại bao nhiêu tạ gạo?",
    "options": [
      "15 tạ",
      "17 tạ",
      "18 tạ",
      "25 tạ"
    ],
    "correctIndex": 1,
    "hint": "Đổi 2 tấn 5 tạ = 25 tạ rồi trừ đi 8 tạ.",
    "explanation": "Bước 1: Đổi 2 tấn 5 tạ ra cùng đơn vị tạ: 2 tấn = 20 tạ → 20 + 5 = 25 tạ.\nBước 2: Lấy số gạo ban đầu trừ đi số gạo đã dỡ xuống: 25 − 8 = 17 tạ.\nBước 3: Kết luận: Trên xe còn lại 17 tạ gạo."
  },
  {
    "id": "T05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đo khối lượng",
    "category": "measurement",
    "difficulty": "hard",
    "question": "Có 3 xe chở hàng, xe thứ nhất chở 3 tấn 5 tạ, xe thứ hai chở 42 tạ, xe thứ ba chở ít hơn xe thứ hai 7 tạ. Hỏi cả 3 xe chở được bao nhiêu tấn hàng?",
    "options": [
      "112 tấn",
      "12 tấn",
      "11 tấn 2 tạ (hay 11.2 tấn)",
      "10 tấn 5 tạ"
    ],
    "correctIndex": 2,
    "hint": "Xe 1: 35 tạ. Xe 2: 42 tạ. Xe 3: 42 - 7 = 35 tạ. Tổng: 35 + 42 + 35 = 112 tạ = 11 tấn 2 tạ.",
    "explanation": "Bước 1: Đổi khối lượng về cùng đơn vị tạ: xe 1 chở 3 tấn 5 tạ = 35 tạ; xe 2 chở 42 tạ.\nBước 2: Tìm khối lượng xe 3: 42 − 7 = 35 tạ.\nBước 3: Cộng cả 3 xe: 35 + 42 + 35 = 112 tạ = 11 tấn 2 tạ (hay 11,2 tấn)."
  },
  {
    "id": "T05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đo khối lượng",
    "category": "measurement",
    "difficulty": "hard",
    "question": "Một con voi nặng 4 tấn 2 tạ, một con hà mã nặng bằng 1/3 con voi. Hỏi cả hai con nặng tất cả bao nhiêu ki-lô-gam?",
    "options": [
      "4 200 kg",
      "5 600 kg",
      "5 200 kg",
      "1 400 kg"
    ],
    "correctIndex": 1,
    "hint": "Con voi = 4 200 kg. Con hà mã = 4 200 : 3 = 1 400 kg. Tổng = 4 200 + 1 400.",
    "explanation": "Bước 1: Đổi cân nặng con voi ra kg: 4 tấn 2 tạ = 4 000 + 200 = 4 200 kg.\nBước 2: Tìm cân nặng con hà mã: 4 200 : 3 = 1 400 kg.\nBước 3: Cộng cả hai con: 4 200 + 1 400 = 5 600 kg."
  },
  {
    "id": "T05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đo khối lượng",
    "category": "measurement",
    "difficulty": "hard",
    "question": "Có hai thùng dầu, nếu chuyển 15 kg dầu từ thùng thứ nhất sang thùng thứ hai thì cả hai thùng đều có 1 tạ dầu. Hỏi ban đầu thùng thứ nhất có bao nhiêu kg dầu?",
    "options": [
      "130 kg",
      "100 kg",
      "85 kg",
      "115 kg"
    ],
    "correctIndex": 3,
    "hint": "1 tạ = 100 kg. Ban đầu thùng 1 có: 100 + 15 = 115 kg.",
    "explanation": "Bước 1: Đổi 1 tạ dầu ra kg: 1 tạ = 100 kg.\nBước 2: Sau khi chuyển đi 15 kg thì thùng thứ nhất còn lại 100 kg.\nBước 3: Vậy lúc đầu thùng thứ nhất có: 100 + 15 = 115 kg dầu."
  },
  {
    "id": "T05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đo khối lượng",
    "category": "measurement",
    "difficulty": "hard",
    "question": "Người ta đóng 4 tấn thóc vào các bao, mỗi bao chứa 5 yến. Biết mỗi chuyến xe bò chở được 16 bao. Hỏi cần bao nhiêu chuyến xe bò để chở hết số thóc đó?",
    "options": [
      "5 chuyến",
      "6 chuyến",
      "8 chuyến",
      "4 chuyến"
    ],
    "correctIndex": 0,
    "hint": "4 tấn = 4 000 kg. 5 yến = 50 kg. Số bao = 4 000 : 50 = 80 bao. Số chuyến = 80 : 16.",
    "explanation": "Bước 1: Đổi 4 tấn ra yến: 4 tấn = 400 yến (vì 1 tấn = 100 yến).\nBước 2: Tìm số bao thóc đóng được: 400 : 5 = 80 bao.\nBước 3: Tìm số chuyến xe bò cần dùng: 80 : 16 = 5 chuyến."
  },
  {
    "id": "T06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đo thời gian",
    "category": "measurement",
    "difficulty": "easy",
    "question": "1 thế kỷ bằng bao nhiêu năm?",
    "options": [
      "50 năm",
      "1 000 năm",
      "10 năm",
      "100 năm"
    ],
    "correctIndex": 3,
    "hint": "1 thế kỷ = 100 năm.",
    "explanation": "Bước 1: Nhớ quy ước đơn vị đo thời gian: 1 thế kỷ bằng 100 năm.\nBước 2: Ví dụ: thế kỷ I từ năm 1 đến năm 100; thế kỷ XXI từ năm 2001 đến năm 2100.\nBước 3: Kết luận: 1 thế kỷ = 100 năm."
  },
  {
    "id": "T06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đo thời gian",
    "category": "measurement",
    "difficulty": "easy",
    "question": "2 phút 15 giây = ...... giây",
    "options": [
      "135 giây",
      "120 giây",
      "215 giây",
      "75 giây"
    ],
    "correctIndex": 0,
    "hint": "2 phút = 120 giây. 120 + 15 = 135 giây.",
    "explanation": "Bước 1: Nhớ quy ước: 1 phút = 60 giây.\nBước 2: Đổi 2 phút = 2 × 60 = 120 giây, rồi cộng thêm 15 giây: 120 + 15 = 135 giây.\nBước 3: Kết luận: 2 phút 15 giây = 135 giây."
  },
  {
    "id": "T06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đo thời gian",
    "category": "measurement",
    "difficulty": "medium",
    "question": "Bác Hồ đọc bản Tuyên ngôn Độc lập vào năm 1945. Năm đó thuộc thế kỷ nào?",
    "options": [
      "Thế kỷ XIX (19)",
      "Thế kỷ XXI (21)",
      "Thế kỷ XVIII (18)",
      "Thế kỷ XX (20)"
    ],
    "correctIndex": 3,
    "hint": "Năm từ 1901 đến năm 2000 thuộc thế kỷ 20 (XX).",
    "explanation": "Bước 1: Nhớ cách xác định thế kỷ: từ năm 1901 đến hết năm 2000 là thế kỷ XX (20).\nBước 2: So sánh năm 1945: vì 1901 ≤ 1945 ≤ 2000 nên năm 1945 nằm trong khoảng đó.\nBước 3: Kết luận: Năm 1945 thuộc thế kỷ XX (20)."
  },
  {
    "id": "T06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đo thời gian",
    "category": "measurement",
    "difficulty": "medium",
    "question": "Chiến thắng Điện Biên Phủ diễn ra vào năm 1954. Tính đến năm 2024 đã được bao nhiêu năm?",
    "options": [
      "70 năm",
      "60 năm",
      "75 năm",
      "80 năm"
    ],
    "correctIndex": 0,
    "hint": "Lấy 2024 - 1954.",
    "explanation": "Bước 1: Muốn biết từ năm 1954 đến năm 2024 là bao nhiêu năm, ta lấy năm sau trừ năm trước.\nBước 2: Thực hiện phép trừ: 2024 − 1954 = 70.\nBước 3: Kết luận: Tính đến năm 2024 đã được 70 năm."
  },
  {
    "id": "T06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đo thời gian",
    "category": "measurement",
    "difficulty": "medium",
    "question": "1/4 giờ bằng bao nhiêu phút?",
    "options": [
      "10 phút",
      "20 phút",
      "25 phút",
      "15 phút"
    ],
    "correctIndex": 3,
    "hint": "1 giờ = 60 phút. Lấy 60 : 4 = 15 phút.",
    "explanation": "Bước 1: Nhớ quy ước: 1 giờ = 60 phút.\nBước 2: Tính 1/4 của 60 phút: 60 : 4 = 15 phút.\nBước 3: Kết luận: 1/4 giờ = 15 phút."
  },
  {
    "id": "T06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đo thời gian",
    "category": "measurement",
    "difficulty": "hard",
    "question": "Năm nhuận có 366 ngày, năm thường có 365 ngày. Hỏi trong một thế kỷ có nhiều nhất bao nhiêu ngày?",
    "options": [
      "36 600 ngày",
      "36 524 ngày",
      "36 525 ngày",
      "36 500 ngày"
    ],
    "correctIndex": 2,
    "hint": "Một thế kỷ có nhiều nhất 25 năm nhuận và 75 năm thường: 25 × 366 + 75 × 365 = 36 525 ngày.",
    "explanation": "Bước 1: Một thế kỷ có 100 năm, cứ 4 năm có tối đa 1 năm nhuận → có nhiều nhất 100 : 4 = 25 năm nhuận và 75 năm thường.\nBước 2: Tính số ngày: 25 × 366 = 9 150 ngày; 75 × 365 = 27 375 ngày.\nBước 3: Cộng lại: 9 150 + 27 375 = 36 525 ngày."
  },
  {
    "id": "T06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đo thời gian",
    "category": "measurement",
    "difficulty": "hard",
    "question": "Một vận động viên chạy 100 m hết 12 giây, vận động viên thứ hai chạy hết 1/5 phút. Hỏi bạn nào chạy nhanh hơn và nhanh hơn bao nhiêu giây?",
    "options": [
      "Cả hai bạn bằng nhau",
      "Bạn thứ nhất nhanh hơn 2 giây",
      "Bạn thứ hai nhanh hơn 2 giây",
      "Bạn thứ nhất nhanh hơn 8 giây"
    ],
    "correctIndex": 0,
    "hint": "1/5 phút = 60 : 5 = 12 giây. Hai bạn bằng nhau.",
    "explanation": "Bước 1: Đổi thời gian chạy của vận động viên thứ hai ra giây: 1/5 phút = 60 : 5 = 12 giây.\nBước 2: So sánh thời gian của hai bạn: bạn thứ nhất chạy 12 giây, bạn thứ hai cũng chạy 12 giây.\nBước 3: Kết luận: Hai bạn chạy nhanh bằng nhau."
  },
  {
    "id": "T06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đo thời gian",
    "category": "measurement",
    "difficulty": "hard",
    "question": "Thế kỷ XXI bắt đầu từ năm nào và kết thúc vào năm nào?",
    "options": [
      "Bắt đầu từ năm 2001 đến hết năm 2100",
      "Bắt đầu từ năm 2000 đến hết năm 2100",
      "Bắt đầu từ năm 2001 đến hết năm 2099",
      "Bắt đầu từ năm 2000 đến hết năm 2099"
    ],
    "correctIndex": 0,
    "hint": "Quy ước thế kỷ 21 bắt đầu từ 1/1/2001 đến 31/12/2100.",
    "explanation": "Bước 1: Nhớ quy ước tính thế kỷ: thế kỷ thứ I bắt đầu từ năm 1 đến hết năm 100.\nBước 2: Theo quy luật đó, thế kỷ XX là từ năm 1901 đến hết năm 2000.\nBước 3: Kết luận: Thế kỷ XXI bắt đầu từ năm 2001 đến hết năm 2100."
  },
  {
    "id": "T06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đo thời gian",
    "category": "measurement",
    "difficulty": "hard",
    "question": "Một chiếc đồng hồ quả lắc cứ 1 giờ lại gõ 1 tiếng chuông, 2 giờ gõ 2 tiếng, ..., 12 giờ gõ 12 tiếng. Hỏi trong một ngày đêm (24 giờ), đồng hồ đó gõ tất cả bao nhiêu tiếng chuông?",
    "options": [
      "156 tiếng",
      "288 tiếng",
      "144 tiếng",
      "78 tiếng"
    ],
    "correctIndex": 0,
    "hint": "Từ 1 đến 12 gõ: (1+12)×12:2 = 78 tiếng. Một ngày có 2 chu kỳ: 78 × 2 = 156 tiếng.",
    "explanation": "Bước 1: Trong 12 giờ đầu, tổng số tiếng chuông là: 1 + 2 + 3 + … + 12 = (1 + 12) × 12 : 2 = 78 tiếng.\nBước 2: Một ngày đêm có 24 giờ, tức là lặp lại 2 chu kỳ 12 giờ.\nBước 3: Tổng số tiếng chuông cả ngày đêm: 78 × 2 = 156 tiếng."
  },
  {
    "id": "T06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Đo thời gian",
    "category": "measurement",
    "difficulty": "hard",
    "question": "Bình sinh vào ngày 29 tháng 2 năm 2008. Hỏi đến hết năm 2024, Bình đã được đón bao nhiêu ngày sinh nhật đúng ngày 29/2?",
    "options": [
      "4 lần",
      "16 lần",
      "5 lần",
      "3 lần"
    ],
    "correctIndex": 0,
    "hint": "Các năm nhuận có ngày 29/2 sau 2008 là: 2012, 2016, 2020, 2024.",
    "explanation": "Bước 1: Ngày 29/2 chỉ có trong năm nhuận (cách nhau 4 năm một lần).\nBước 2: Sau năm 2008 đến hết năm 2024, liệt kê các năm nhuận chia hết cho 4: 2012, 2016, 2020, 2024.\nBước 3: Đếm được 4 năm → Bình đón sinh nhật đúng ngày 29/2 tất cả 4 lần."
  },
  {
    "id": "T07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hình học & Góc",
    "category": "geometry",
    "difficulty": "easy",
    "question": "Góc nào bé hơn góc vuông?",
    "options": [
      "Góc tù",
      "Góc bẹt",
      "Góc nhọn",
      "Cả 3 góc trên"
    ],
    "correctIndex": 2,
    "hint": "Góc nhọn < Góc vuông < Góc tù < Góc bẹt.",
    "explanation": "Bước 1: Nhớ thứ tự độ lớn các góc: góc nhọn < góc vuông (90°) < góc tù < góc bẹt (180°).\nBước 2: So sánh với góc vuông: chỉ có góc nhọn là bé hơn 90°.\nBước 3: Kết luận: Góc bé hơn góc vuông là góc nhọn."
  },
  {
    "id": "T07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hình học & Góc",
    "category": "geometry",
    "difficulty": "easy",
    "question": "Góc nào lớn hơn góc vuông nhưng bé hơn góc bẹt?",
    "options": [
      "Góc bẹt",
      "Góc tù",
      "Góc nhọn",
      "Không có góc nào"
    ],
    "correctIndex": 1,
    "hint": "Góc tù nằm giữa góc vuông và góc bẹt.",
    "explanation": "Bước 1: Nhớ thứ tự độ lớn các góc: góc nhọn < góc vuông (90°) < góc tù < góc bẹt (180°).\nBước 2: Góc có số đo nằm giữa 90° và 180° chính là góc tù.\nBước 3: Kết luận: Đáp án đúng là góc tù."
  },
  {
    "id": "T07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hình học & Góc",
    "category": "geometry",
    "difficulty": "medium",
    "question": "Góc bẹt có số đo bằng bao nhiêu góc vuông?",
    "options": [
      "Bằng 3 góc vuông",
      "Bằng 4 góc vuông",
      "Bằng 1 góc vuông",
      "Bằng 2 góc vuông"
    ],
    "correctIndex": 3,
    "hint": "Góc bẹt = 180 độ, góc vuông = 90 độ.",
    "explanation": "Bước 1: Nhớ số đo cơ bản: góc vuông = 90° và góc bẹt = 180°.\nBước 2: Lấy số đo góc bẹt chia cho góc vuông: 180° : 90° = 2.\nBước 3: Kết luận: Góc bẹt bằng 2 góc vuông."
  },
  {
    "id": "T07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hình học & Góc",
    "category": "geometry",
    "difficulty": "medium",
    "question": "Hình tam giác có thể có nhiều nhất bao nhiêu góc vuông?",
    "options": [
      "2 góc vuông",
      "0 góc vuông",
      "3 góc vuông",
      "1 góc vuông"
    ],
    "correctIndex": 3,
    "hint": "Một hình tam giác chỉ có tối đa 1 góc vuông (tam giác vuông).",
    "explanation": "Bước 1: Tổng 3 góc trong một hình tam giác luôn bằng 180° (bằng 2 góc vuông).\nBước 2: Nếu có 2 góc vuông thì tổng hai góc đó đã là 180°, không còn chỗ cho góc thứ ba.\nBước 3: Kết luận: Hình tam giác có thể có nhiều nhất 1 góc vuông."
  },
  {
    "id": "T07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hình học & Góc",
    "category": "geometry",
    "difficulty": "medium",
    "question": "Khi kim giờ và kim phút của đồng hồ chỉ đúng 3 giờ thì hai kim tạo thành góc gì?",
    "options": [
      "Góc nhọn",
      "Góc tù",
      "Góc vuông",
      "Góc bẹt"
    ],
    "correctIndex": 2,
    "hint": "Kim phút chỉ số 12, kim giờ chỉ số 3 tạo thành góc 90 độ.",
    "explanation": "Bước 1: Mặt đồng hồ chia đều 12 giờ ứng với 360°, nên mỗi khoảng 1 giờ ứng với: 360° : 12 = 30°.\nBước 2: Lúc 3 giờ đúng, kim phút ở số 12 và kim giờ ở số 3 (cách nhau 3 khoảng) → góc = 3 × 30° = 90°.\nBước 3: Góc 90° là góc vuông."
  },
  {
    "id": "T07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hình học & Góc",
    "category": "geometry",
    "difficulty": "hard",
    "question": "Khi kim giờ và kim phút của đồng hồ chỉ đúng 6 giờ đúng thì hai kim tạo thành góc gì?",
    "options": [
      "Góc vuông",
      "Góc bẹt",
      "Góc tù",
      "Góc nhọn"
    ],
    "correctIndex": 1,
    "hint": "Lúc 6 giờ, một kim chỉ số 12 và một kim chỉ số 6 tạo thành một đường thẳng.",
    "explanation": "Bước 1: Mỗi khoảng 1 giờ trên mặt đồng hồ ứng với 30°.\nBước 2: Lúc 6 giờ đúng, kim phút ở số 12 và kim giờ ở số 6 (cách nhau 6 khoảng) → hai kim thẳng hàng, góc = 6 × 30° = 180°.\nBước 3: Góc 180° là góc bẹt."
  },
  {
    "id": "T07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hình học & Góc",
    "category": "geometry",
    "difficulty": "hard",
    "question": "Lúc 4 giờ đúng, góc tạo bởi kim giờ và kim phút là góc gì?",
    "options": [
      "Góc bẹt",
      "Góc tù",
      "Góc vuông",
      "Góc nhọn"
    ],
    "correctIndex": 1,
    "hint": "Góc lúc 4 giờ lớn hơn góc lúc 3 giờ (góc vuông) nên là góc tù.",
    "explanation": "Bước 1: Mỗi khoảng 1 giờ trên mặt đồng hồ ứng với 30°.\nBước 2: Lúc 4 giờ đúng, kim phút ở số 12 và kim giờ ở số 4 (cách nhau 4 khoảng) → góc = 4 × 30° = 120°.\nBước 3: Vì 90° < 120° < 180° nên đó là góc tù."
  },
  {
    "id": "T07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hình học & Góc",
    "category": "geometry",
    "difficulty": "hard",
    "question": "Một hình tứ giác có 2 góc vuông và 1 góc tù thì góc còn lại chắc chắn là góc gì?",
    "options": [
      "Góc nhọn",
      "Góc vuông",
      "Góc tù",
      "Góc bẹt"
    ],
    "correctIndex": 0,
    "hint": "Tổng 4 góc tứ giác bằng 4 góc vuông (360 độ).",
    "explanation": "Bước 1: Nhớ quy tắc: Tổng 4 góc của một hình tứ giác bằng 360° (4 góc vuông).\nBước 2: Đã có 2 góc vuông (180°) và 1 góc tù (> 90°), nên tổng 3 góc này lớn hơn 180° + 90° = 270°.\nBước 3: Góc còn lại = 360° − (tổng 3 góc đó) < 90° → chắc chắn là góc nhọn."
  },
  {
    "id": "T07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hình học & Góc",
    "category": "geometry",
    "difficulty": "hard",
    "question": "Cho 3 tia chung gốc OA, OB, OC sao cho góc AOB là góc vuông, góc BOC là góc nhọn. Khi đó góc AOC tạo bởi hai tia ngoài cùng là góc gì nếu tia OB nằm giữa OA và OC?",
    "options": [
      "Góc nhọn",
      "Góc vuông",
      "Góc tù",
      "Góc bẹt"
    ],
    "correctIndex": 2,
    "hint": "Góc AOC = Góc AOB + Góc BOC = Góc vuông + Góc nhọn > Góc vuông.",
    "explanation": "Bước 1: Vì tia OB nằm giữa OA và OC nên: góc AOC = góc AOB + góc BOC.\nBước 2: Góc AOB = 90° (góc vuông) và 0° < góc BOC < 90° (góc nhọn).\nBước 3: Suy ra 90° < góc AOC < 180°, nên góc AOC là góc tù."
  },
  {
    "id": "T07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hình học & Góc",
    "category": "geometry",
    "difficulty": "hard",
    "question": "Trong các thời điểm sau, thời điểm nào kim giờ và kim phút tạo thành góc nhọn?",
    "options": [
      "2 giờ đúng",
      "4 giờ đúng",
      "3 giờ đúng",
      "6 giờ đúng"
    ],
    "correctIndex": 0,
    "hint": "Lúc 2 giờ đúng, góc giữa kim giờ và kim phút nhỏ hơn góc vuông (60 độ).",
    "explanation": "Bước 1: Nhớ mỗi khoảng 1 giờ trên mặt đồng hồ ứng với 30°.\nBước 2: Tính góc ở các thời điểm: 2 giờ là 60°; 3 giờ là 90°; 4 giờ là 120°; 6 giờ là 180°.\nBước 3: Chỉ có 60° < 90° nên thời điểm tạo góc nhọn là 2 giờ đúng."
  },
  {
    "id": "T08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đường thẳng vuông góc & Song song",
    "category": "geometry",
    "difficulty": "easy",
    "question": "Hai đường thẳng vuông góc với nhau tạo thành mấy góc vuông?",
    "options": [
      "4 góc vuông",
      "1 góc vuông",
      "2 góc vuông",
      "3 góc vuông"
    ],
    "correctIndex": 0,
    "hint": "Hai đường thẳng cắt nhau vuông góc tạo ra 4 góc vuông tại điểm giao.",
    "explanation": "Bước 1: Vẽ hai đường thẳng cắt nhau vuông góc giống như dấu cộng (+).\nBước 2: Đếm số góc xung quanh điểm giao nhau: có 4 góc bằng nhau và mỗi góc đều là góc vuông (90°).\nBước 3: Kết luận: Tạo thành 4 góc vuông."
  },
  {
    "id": "T08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đường thẳng vuông góc & Song song",
    "category": "geometry",
    "difficulty": "easy",
    "question": "Dụng cụ nào dùng để kiểm tra và vẽ hai đường thẳng vuông góc?",
    "options": [
      "Cân đồng hồ",
      "Thước dây",
      "Com-pa",
      "Thước ê-ke"
    ],
    "correctIndex": 3,
    "hint": "Thước ê-ke có một góc vuông.",
    "explanation": "Bước 1: Nhớ công dụng của các dụng cụ học tập: thước dây đo độ dài, com-pa vẽ đường tròn, cân đo khối lượng.\nBước 2: Thước ê-ke có sẵn một góc vuông chuẩn (90°).\nBước 3: Kết luận: Ta dùng thước ê-ke để kiểm tra và vẽ hai đường thẳng vuông góc."
  },
  {
    "id": "T08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đường thẳng vuông góc & Song song",
    "category": "geometry",
    "difficulty": "medium",
    "question": "Hai đường thẳng song song với nhau là hai đường thẳng:",
    "options": [
      "Vuông góc với nhau",
      "Tạo thành góc tù",
      "Không bao giờ cắt nhau",
      "Cắt nhau tại 1 điểm"
    ],
    "correctIndex": 2,
    "hint": "Hai đường ray xe lửa hoặc hai mép đối diện của thước kẻ là hình ảnh của 2 đường thẳng song song.",
    "explanation": "Bước 1: Nhớ hình ảnh thực tế của hai đường thẳng song song như hai đường ray xe lửa hoặc hai mép đối diện của thước kẻ.\nBước 2: Dù kéo dài mãi về hai phía, khoảng cách giữa chúng luôn giữ nguyên.\nBước 3: Kết luận: Hai đường thẳng song song là hai đường thẳng không bao giờ cắt nhau."
  },
  {
    "id": "T08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đường thẳng vuông góc & Song song",
    "category": "geometry",
    "difficulty": "medium",
    "question": "Trong hình chữ nhật ABCD, cặp cạnh nào dưới đây song song với nhau?",
    "options": [
      "AD và CD",
      "AB và BC",
      "AC và BD",
      "AB và CD"
    ],
    "correctIndex": 3,
    "hint": "Hình chữ nhật có hai cặp cạnh đối diện song song và bằng nhau (AB song song CD, AD song song BC).",
    "explanation": "Bước 1: Nhớ đặc điểm hình chữ nhật ABCD: hai cạnh liên tiếp vuông góc nhau, hai cạnh đối diện song song và bằng nhau.\nBước 2: Xác định các cặp cạnh đối diện: AB đối diện CD; AD đối diện BC.\nBước 3: Kết luận: Trong các đáp án, cặp cạnh song song là AB và CD."
  },
  {
    "id": "T08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đường thẳng vuông góc & Song song",
    "category": "geometry",
    "difficulty": "medium",
    "question": "Hình vuông ABCD có bao nhiêu cặp cạnh song song với nhau?",
    "options": [
      "2 cặp",
      "4 cặp",
      "3 cặp",
      "1 cặp"
    ],
    "correctIndex": 0,
    "hint": "AB song song CD và AD song song BC (2 cặp).",
    "explanation": "Bước 1: Hình vuông ABCD có 4 cạnh theo vòng tròn: AB, BC, CD, DA.\nBước 2: Liệt kê các cặp cạnh đối diện song song: cặp thứ nhất là AB và CD; cặp thứ hai là AD và BC.\nBước 3: Kết luận: Hình vuông có tất cả 2 cặp cạnh song song."
  },
  {
    "id": "T08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đường thẳng vuông góc & Song song",
    "category": "geometry",
    "difficulty": "hard",
    "question": "Nếu đường thẳng a song song với đường thẳng b, và đường thẳng c vuông góc với đường thẳng a thì đường thẳng c như thế nào với đường thẳng b?",
    "options": [
      "Vuông góc với đường thẳng b",
      "Trùng với đường thẳng b",
      "Không cắt đường thẳng b",
      "Song song với đường thẳng b"
    ],
    "correctIndex": 0,
    "hint": "Đường thẳng vuông góc với 1 trong 2 đường song song thì cũng vuông góc với đường còn lại.",
    "explanation": "Bước 1: Nhớ tính chất: a song song với b nên mọi đường thẳng cắt vuông góc với a đều giữ nguyên góc 90° khi đi tới b.\nBước 2: Em có thể tưởng tượng vạch kẻ ngang là a, b song song nhau; đường thẳng c đứng thẳng vuông góc với a thì cũng đứng thẳng vuông góc với b.\nBước 3: Kết luận: Đường thẳng c vuông góc với đường thẳng b."
  },
  {
    "id": "T08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đường thẳng vuông góc & Song song",
    "category": "geometry",
    "difficulty": "hard",
    "question": "Trong một hình vuông ABCD, có bao nhiêu cặp cạnh vuông góc với nhau?",
    "options": [
      "1 cặp",
      "2 cặp",
      "4 cặp",
      "8 cặp"
    ],
    "correctIndex": 2,
    "hint": "(AB, BC), (BC, CD), (CD, DA), (DA, AB).",
    "explanation": "Bước 1: Hình vuông ABCD có 4 góc vuông tại 4 đỉnh A, B, C, D.\nBước 2: Mỗi góc vuông tương ứng với 1 cặp cạnh vuông góc: (AB, BC), (BC, CD), (CD, DA), (DA, AB).\nBước 3: Kết luận: Hình vuông ABCD có tất cả 4 cặp cạnh vuông góc với nhau."
  },
  {
    "id": "T08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đường thẳng vuông góc & Song song",
    "category": "geometry",
    "difficulty": "hard",
    "question": "Cho hình thang vuông ABCD có góc A và góc D vuông. Cặp cạnh nào vuông góc với cạnh AD?",
    "options": [
      "AC và BD",
      "BC và CD",
      "AB và BC",
      "AB và CD"
    ],
    "correctIndex": 3,
    "hint": "Góc A vuông nghĩa là AB vuông góc AD. Góc D vuông nghĩa là CD vuông góc AD.",
    "explanation": "Bước 1: Góc A vuông nghĩa là hai cạnh kề đỉnh A là AB và AD vuông góc với nhau.\nBước 2: Góc D vuông nghĩa là hai cạnh kề đỉnh D là CD và AD vuông góc với nhau.\nBước 3: Kết luận: Cặp cạnh vuông góc với AD là AB và CD."
  },
  {
    "id": "T08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đường thẳng vuông góc & Song song",
    "category": "geometry",
    "difficulty": "hard",
    "question": "Qua một điểm M nằm ngoài đường thẳng a, ta có thể vẽ được bao nhiêu đường thẳng song song với đường thẳng a?",
    "options": [
      "Chỉ duy nhất 1 đường thẳng",
      "Vô số đường thẳng",
      "2 đường thẳng",
      "Không vẽ được"
    ],
    "correctIndex": 0,
    "hint": "Tiên đề Ơ-clit: Qua một điểm ngoài đường thẳng chỉ vẽ được duy nhất 1 đường song song với nó.",
    "explanation": "Bước 1: Nhớ tính chất cơ bản về đường thẳng song song (tiên đề Ơ-clit).\nBước 2: Qua một điểm M nằm ngoài đường thẳng a, nếu vẽ đường thẳng thứ hai song song với a thì nó sẽ trùng khít với đường thứ nhất.\nBước 3: Kết luận: Chỉ vẽ được duy nhất 1 đường thẳng song song với a."
  },
  {
    "id": "T08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đường thẳng vuông góc & Song song",
    "category": "geometry",
    "difficulty": "hard",
    "question": "Hai đường chéo của hình thoi có quan hệ hình học nào sau đây?",
    "options": [
      "Không bao giờ cắt nhau",
      "Song song với nhau",
      "Vuông góc với nhau",
      "Bằng nhau"
    ],
    "correctIndex": 2,
    "hint": "Đặc điểm hình thoi: Hai đường chéo vuông góc với nhau tại trung điểm.",
    "explanation": "Bước 1: Nhớ các đặc điểm của hình thoi: 4 cạnh bằng nhau, các cặp cạnh đối diện song song.\nBước 2: Xét hai đường chéo của hình thoi: chúng không nhất thiết bằng nhau (chỉ bằng nhau khi là hình vuông), nhưng luôn cắt nhau tại trung điểm của mỗi đường và tạo thành 4 góc vuông.\nBước 3: Kết luận: Hai đường chéo của hình thoi vuông góc với nhau."
  },
  {
    "id": "T09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Biểu thức chứa chữ",
    "category": "natural_num",
    "difficulty": "easy",
    "question": "Nếu a = 15 thì giá trị của biểu thức 45 + a là:",
    "options": [
      "60",
      "55",
      "50",
      "65"
    ],
    "correctIndex": 0,
    "hint": "Thay chữ a bằng số 15 vào biểu thức rồi tính.",
    "explanation": "Bước 1: Xác định giá trị cần thay: a = 15.\nBước 2: Thay chữ a bằng số 15 vào biểu thức: 45 + a = 45 + 15.\nBước 3: Tính ra kết quả: 45 + 15 = 60."
  },
  {
    "id": "T09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Biểu thức chứa chữ",
    "category": "natural_num",
    "difficulty": "easy",
    "question": "Với m = 8 thì giá trị của biểu thức 64 : m là:",
    "options": [
      "9",
      "6",
      "8",
      "7"
    ],
    "correctIndex": 2,
    "hint": "64 : 8 = 8.",
    "explanation": "Bước 1: Xác định giá trị cần thay: m = 8.\nBước 2: Thay m = 8 vào biểu thức: 64 : m = 64 : 8.\nBước 3: Tính ra kết quả: 64 : 8 = 8."
  },
  {
    "id": "T09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Biểu thức chứa chữ",
    "category": "natural_num",
    "difficulty": "medium",
    "question": "Tính giá trị của biểu thức (a + b) × c với a = 12, b = 18, c = 4.",
    "options": [
      "84",
      "150",
      "90",
      "120"
    ],
    "correctIndex": 3,
    "hint": "Tính trong ngoặc (a + b) trước, rồi nhân với c.",
    "explanation": "Bước 1: Thay các giá trị a = 12, b = 18, c = 4 vào biểu thức: (12 + 18) × 4.\nBước 2: Thực hiện phép tính trong ngoặc trước: 12 + 18 = 30.\nBước 3: Nhân với 4: 30 × 4 = 120."
  },
  {
    "id": "T09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Biểu thức chứa chữ",
    "category": "natural_num",
    "difficulty": "medium",
    "question": "Chu vi hình vuông có cạnh độ dài a được tính theo công thức nào?",
    "options": [
      "P = (a + 4) × 2",
      "P = a + 4",
      "P = a × 4",
      "P = a × a"
    ],
    "correctIndex": 2,
    "hint": "Chu vi hình vuông = cạnh nhân với 4.",
    "explanation": "Bước 1: Nhớ khái niệm chu vi: là tổng độ dài 4 cạnh xung quanh hình vuông.\nBước 2: Vì hình vuông có 4 cạnh đều bằng a nên: P = a + a + a + a.\nBước 3: Viết gọn thành công thức: P = a × 4."
  },
  {
    "id": "T09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Biểu thức chứa chữ",
    "category": "natural_num",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: a × b - c với a = 25, b = 4, c = 35.",
    "options": [
      "55",
      "65",
      "75",
      "100"
    ],
    "correctIndex": 1,
    "hint": "25 × 4 = 100. 100 - 35 = 65.",
    "explanation": "Bước 1: Thay a = 25, b = 4, c = 35 vào biểu thức: 25 × 4 − 35.\nBước 2: Thực hiện phép nhân trước: 25 × 4 = 100.\nBước 3: Thực hiện phép trừ: 100 − 35 = 65."
  },
  {
    "id": "T09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Biểu thức chứa chữ",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Biết chu vi hình chữ nhật tính theo công thức P = (a + b) × 2 (a, b cùng đơn vị đo). Nếu chiều dài a = 25 cm, chiều rộng b = 15 cm thì chu vi P là:",
    "options": [
      "40 cm",
      "100 cm",
      "60 cm",
      "80 cm"
    ],
    "correctIndex": 3,
    "hint": "P = (25 + 15) × 2.",
    "explanation": "Bước 1: Áp dụng công thức chu vi hình chữ nhật P = (a + b) × 2 với a = 25 cm, b = 15 cm (đã cùng đơn vị cm).\nBước 2: Tính tổng trong ngoặc: 25 + 15 = 40 cm.\nBước 3: Nhân đôi để ra chu vi: 40 × 2 = 80 cm."
  },
  {
    "id": "T09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Biểu thức chứa chữ",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Biết diện tích hình chữ nhật là S = a × b. Nếu tăng chiều dài a lên gấp 2 lần và giữ nguyên chiều rộng b thì diện tích S mới sẽ thay đổi như thế nào?",
    "options": [
      "Tăng lên gấp 4 lần",
      "Tăng lên gấp 2 lần",
      "Tăng thêm 2 đơn vị",
      "Không thay đổi"
    ],
    "correctIndex": 1,
    "hint": "S_mới = (2 × a) × b = 2 × (a × b) = 2 × S.",
    "explanation": "Bước 1: Diện tích ban đầu là S = a × b.\nBước 2: Khi tăng chiều dài lên gấp 2 lần (thành 2 × a), diện tích mới là: (2 × a) × b = 2 × (a × b) = 2 × S.\nBước 3: Kết luận: Diện tích mới tăng lên gấp 2 lần."
  },
  {
    "id": "T09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Biểu thức chứa chữ",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Cho biểu thức: A = 1 250 - (x + y). Để biểu thức A đạt giá trị lớn nhất thì x và y phải là các số tự nhiên nào?",
    "options": [
      "Không xác định",
      "x = 1250, y = 0",
      "x = 0, y = 0",
      "x = 1, y = 1"
    ],
    "correctIndex": 2,
    "hint": "Số bị trừ không đổi, để hiệu lớn nhất thì số trừ (x + y) phải bé nhất (bằng 0).",
    "explanation": "Bước 1: Trong hiệu 1 250 − (x + y), số bị trừ 1 250 không đổi. Muốn hiệu lớn nhất thì số trừ (x + y) phải bé nhất có thể.\nBước 2: Vì x và y là số tự nhiên nên giá trị bé nhất của mỗi số là 0.\nBước 3: Khi x = 0 và y = 0 thì x + y = 0 và A đạt giá trị lớn nhất là 1 250."
  },
  {
    "id": "T09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Biểu thức chứa chữ",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Cho a, b, c là 3 số tự nhiên liên tiếp tăng dần. Biểu thức (a + c) : 2 luôn luôn có giá trị bằng:",
    "options": [
      "b",
      "a",
      "c",
      "b + 1"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ: a = 2, b = 3, c = 4. (2 + 4) : 2 = 6 : 2 = 3 = b.",
    "explanation": "Bước 1: Vì a, b, c là 3 số tự nhiên liên tiếp tăng dần nên a = b − 1 và c = b + 1.\nBước 2: Cộng a và c: a + c = (b − 1) + (b + 1) = 2 × b.\nBước 3: Chia cho 2: (2 × b) : 2 = b (em có thể thử với 2, 3, 4: (2 + 4) : 2 = 3)."
  },
  {
    "id": "T09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Biểu thức chứa chữ",
    "category": "natural_num",
    "difficulty": "hard",
    "question": "Tìm giá trị của x biết: 450 : (x - 15) = 15",
    "options": [
      "x = 30",
      "x = 15",
      "x = 60",
      "x = 45"
    ],
    "correctIndex": 3,
    "hint": "x - 15 = 450 : 15 = 30. x = 30 + 15 = 45.",
    "explanation": "Bước 1: Coi (x − 15) là số chia. Muốn tìm số chia ta lấy số bị chia chia cho thương: x − 15 = 450 : 15.\nBước 2: Tính ra: x − 15 = 30.\nBước 3: Tìm số bị trừ x: x = 30 + 15 = 45."
  }
];
