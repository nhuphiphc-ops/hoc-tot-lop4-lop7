// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH TOÁN 1 LỚP 1
// CHUẨN CHƯƠNG TRÌNH GIÁO DỤC PHỔ THÔNG GDPT 2018
// 35 TUẦN HỌC - 350 CÂU HỎI ĐA DẠNG, CHÍNH XÁC & LỜI GIẢI TỪNG BƯỚC

export const STAGES_MATH1 = [
  {
    "id": 1,
    "title": "Chặng 1: Làm Quen Số Đến 10",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Các số 0 đến 10, so sánh, tách gộp số, vị trí và hình phẳng",
    "icon": "BookOpen",
    "color": "from-amber-400 to-orange-500"
  },
  {
    "id": 2,
    "title": "Chặng 2: Cộng Trừ Phạm Vi 10",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Phép cộng, phép trừ trong phạm vi 10, hình khối và ôn tập học kì 1",
    "icon": "Compass",
    "color": "from-emerald-400 to-teal-500"
  },
  {
    "id": 3,
    "title": "Chặng 3: Các Số Đến 20 & Tròn Chục",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Số từ 11 đến 20, cộng trừ không nhớ phạm vi 20, các số tròn chục và đo độ dài",
    "icon": "Award",
    "color": "from-blue-400 to-indigo-500"
  },
  {
    "id": 4,
    "title": "Chặng 4: Phạm Vi 100 & Thời Gian",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Các số đến 100, cộng trừ không nhớ, ngày trong tuần, xem giờ đúng và ôn tập cuối năm",
    "icon": "GraduationCap",
    "color": "from-pink-400 to-rose-500"
  }
];

export const TOPIC_CATEGORIES_MATH1 = [
  {
    "id": "theory",
    "name": "Nhận Biết & Trực Quan",
    "color": "bg-blue-100 text-blue-800"
  },
  {
    "id": "application",
    "name": "Thông Hiểu & Làm Quen",
    "color": "bg-emerald-100 text-emerald-800"
  },
  {
    "id": "advanced",
    "name": "Tư Duy & Sáng Tạo",
    "color": "bg-purple-100 text-purple-800"
  },
  {
    "id": "exam",
    "name": "Đố Vui & Ôn Tập",
    "color": "bg-amber-100 text-amber-800"
  }
];

export const WEEKS_METADATA_MATH1 = {
  "1": {
    "title": "Vị trí trong không gian",
    "desc": "Nhận biết trên, dưới, trái, phải, trước, sau và ở giữa"
  },
  "2": {
    "title": "Các số 0, 1, 2, 3, 4, 5",
    "desc": "Nhận biết, đếm và viết các số từ 0 đến 5"
  },
  "3": {
    "title": "Các số 6, 7, 8, 9, 10",
    "desc": "Nhận biết, đếm và viết các số từ 6 đến 10"
  },
  "4": {
    "title": "Nhiều hơn, ít hơn, bằng nhau",
    "desc": "So sánh số lượng đồ vật qua ghép đôi tương ứng"
  },
  "5": {
    "title": "So sánh các số (dấu <, >, =)",
    "desc": "Dùng dấu lớn hơn, bé hơn, bằng nhau để so sánh các số đến 10"
  },
  "6": {
    "title": "Tách – gộp số từ 2 đến 5",
    "desc": "Phân tích cấu tạo và gộp các số nhỏ trong phạm vi 5"
  },
  "7": {
    "title": "Tách – gộp số từ 6 đến 10",
    "desc": "Phân tích cấu tạo và gộp các số trong phạm vi 10"
  },
  "8": {
    "title": "Hình vuông, tròn, tam giác, chữ nhật",
    "desc": "Nhận diện và gọi tên các hình phẳng quen thuộc quanh em"
  },
  "9": {
    "title": "Ôn tập giữa học kì 1",
    "desc": "Củng cố đếm, so sánh, tách gộp số đến 10, vị trí và hình phẳng"
  },
  "10": {
    "title": "Phép cộng trong phạm vi 5",
    "desc": "Làm quen phép cộng, dấu cộng và cộng hai số đến 5"
  },
  "11": {
    "title": "Phép cộng trong phạm vi 10",
    "desc": "Tính tổng các số trong phạm vi 10 và tính nhẩm với số 0"
  },
  "12": {
    "title": "Phép trừ trong phạm vi 5",
    "desc": "Làm quen phép trừ, dấu trừ và trừ hai số đến 5"
  },
  "13": {
    "title": "Phép trừ trong phạm vi 10",
    "desc": "Tính hiệu trong phạm vi 10 và tính nhẩm với số 0"
  },
  "14": {
    "title": "Mối quan hệ cộng – trừ phạm vi 10",
    "desc": "Lập bốn phép tính từ ba số và tìm số còn thiếu"
  },
  "15": {
    "title": "Tính giá trị biểu thức hai phép tính",
    "desc": "Thực hiện cộng trừ liên tiếp từ trái sang phải trong phạm vi 10"
  },
  "16": {
    "title": "Khối lập phương và khối hộp chữ nhật",
    "desc": "Nhận biết hai hình khối cơ bản và đồ vật có dạng tương tự"
  },
  "17": {
    "title": "Bài toán có lời văn phạm vi 10",
    "desc": "Giải toán thêm vào, bớt đi bằng phép cộng hoặc phép trừ"
  },
  "18": {
    "title": "Ôn tập cuối học kì 1",
    "desc": "Tổng hợp phép cộng trừ phạm vi 10, so sánh và nhận dạng hình khối"
  },
  "19": {
    "title": "Các số từ 11 đến 15",
    "desc": "Đọc, viết và cấu tạo chục, đơn vị của các số từ 11 đến 15"
  },
  "20": {
    "title": "Các số từ 16 đến 20",
    "desc": "Đọc, viết, đếm xuôi ngược và tách chục, đơn vị đến 20"
  },
  "21": {
    "title": "So sánh các số trong phạm vi 20",
    "desc": "Sắp xếp thứ tự, tìm số lớn nhất, bé nhất từ 0 đến 20"
  },
  "22": {
    "title": "Phép cộng không nhớ phạm vi 20",
    "desc": "Cộng dạng 12 + 3, 10 + 5 và tính nhẩm nhanh trong phạm vi 20"
  },
  "23": {
    "title": "Phép trừ không nhớ phạm vi 20",
    "desc": "Trừ dạng 17 − 4, 15 − 5 và trừ liên tiếp trong phạm vi 20"
  },
  "24": {
    "title": "Các số tròn chục",
    "desc": "Nhận biết 10, 20, ..., 90 và cộng trừ các số tròn chục"
  },
  "25": {
    "title": "Cấu tạo các số từ 21 đến 60",
    "desc": "Đọc, viết, xác định số chục và số đơn vị từ 21 đến 60"
  },
  "26": {
    "title": "Cấu tạo các số từ 61 đến 100",
    "desc": "Đọc, viết, nhận biết số liền trước, liền sau và bảng số 100"
  },
  "27": {
    "title": "Đo độ dài bằng xăng-ti-mét",
    "desc": "Ước lượng, đọc vạch thước cm và cộng trừ số đo độ dài"
  },
  "28": {
    "title": "So sánh các số trong phạm vi 100",
    "desc": "So sánh hai số có hai chữ số và sắp xếp tăng, giảm dần"
  },
  "29": {
    "title": "Cộng không nhớ số hai chữ số với số một chữ số",
    "desc": "Tính nhẩm và đặt tính cộng dạng 24 + 5, 62 + 6 không nhớ"
  },
  "30": {
    "title": "Cộng không nhớ hai số có hai chữ số",
    "desc": "Đặt tính theo cột dọc cộng dạng 32 + 45 không nhớ"
  },
  "31": {
    "title": "Trừ không nhớ số hai chữ số cho số một chữ số",
    "desc": "Tính nhẩm và đặt tính trừ dạng 48 − 5, 76 − 4 không nhớ"
  },
  "32": {
    "title": "Trừ không nhớ hai số có hai chữ số",
    "desc": "Đặt tính theo cột dọc trừ dạng 67 − 24 không nhớ"
  },
  "33": {
    "title": "Các ngày trong tuần",
    "desc": "Nhận biết thứ tự 7 ngày trong tuần, hôm qua, hôm nay, ngày mai"
  },
  "34": {
    "title": "Xem giờ đúng trên đồng hồ",
    "desc": "Nhận biết kim ngắn, kim dài và đọc giờ đúng từ 1 giờ đến 12 giờ"
  },
  "35": {
    "title": "Ôn tập cuối năm học",
    "desc": "Tổng hợp số đến 100, cộng trừ không nhớ, hình học, đo độ dài và thời gian"
  }
};

export const QUESTION_BANK_MATH1 = [
  {
    "id": "G1_MATH_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí trong không gian",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trên bàn có quyển sách, dưới gầm bàn có đôi dép. Hỏi đôi dép ở vị trí nào so với cái bàn?",
    "options": [
      "Ở trước cái bàn",
      "Ở bên phải cái bàn",
      "Ở trên cái bàn",
      "Ở dưới cái bàn"
    ],
    "correctIndex": 3,
    "hint": "Em hình dung vị trí gầm bàn nằm cao hơn hay thấp hơn mặt bàn.",
    "explanation": "Bước 1: Xác định đồ vật làm mốc là cái bàn.\nBước 2: Gầm bàn nằm ở phía thấp hơn mặt bàn.\nBước 3: Vì đôi dép nằm dưới gầm bàn nên đôi dép ở dưới cái bàn."
  },
  {
    "id": "G1_MATH_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí trong không gian",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi em ngồi ngay ngắn nhìn lên bảng, chiếc đèn trần ở vị trí nào so với đầu em?",
    "options": [
      "Ở trên đầu em",
      "Ở dưới chân em",
      "Ở bên trái em",
      "Ở sau lưng em"
    ],
    "correctIndex": 0,
    "hint": "Em ngước mắt lên phía trần nhà sẽ thấy chiếc đèn ở đâu.",
    "explanation": "Bước 1: Đèn trần được gắn trên cao ở trần lớp học.\nBước 2: Khi ngồi học, đầu em ở phía thấp hơn trần nhà.\nBước 3: Do đó chiếc đèn trần ở trên đầu em."
  },
  {
    "id": "G1_MATH_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí trong không gian",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bàn tay nào em thường dùng để cầm bút viết chữ khi ngồi học đúng tư thế (với đa số học sinh)?",
    "options": [
      "Cả hai chân",
      "Khuỷu tay trái",
      "Tay phải",
      "Tay trái"
    ],
    "correctIndex": 2,
    "hint": "Em nhớ lại bên nào là bên cầm thìa ăn cơm và cầm bút viết quen thuộc.",
    "explanation": "Bước 1: Đa số học sinh cầm bút và cầm thìa bằng cùng một tay.\nBước 2: Bàn tay đó nằm ở phía bên phải cơ thể.\nBước 3: Vậy đó là tay phải."
  },
  {
    "id": "G1_MATH_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí trong không gian",
    "category": "application",
    "difficulty": "easy",
    "question": "Ba bạn xếp hàng dọc theo thứ tự: An đứng đầu, Bình đứng kế An, Chi đứng cuối. Bạn nào đứng ở giữa?",
    "options": [
      "Bình",
      "Không có ai",
      "Chi",
      "An"
    ],
    "correctIndex": 0,
    "hint": "Tìm bạn có một bạn đứng trước và một bạn đứng sau.",
    "explanation": "Bước 1: Xét thứ tự hàng dọc: An → Bình → Chi.\nBước 2: An ở đầu hàng (trước Bình), Chi ở cuối hàng (sau Bình).\nBước 3: Bạn nằm giữa An và Chi là Bình."
  },
  {
    "id": "G1_MATH_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí trong không gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Trên giá sách có 3 đồ vật xếp từ trái sang phải: quả bóng, gấu bông, ô tô đồ chơi. Đồ vật nào ở bên trái gấu bông?",
    "options": [
      "Cả quả bóng và ô tô",
      "Quả bóng",
      "Ô tô đồ chơi",
      "Không có đồ vật nào"
    ],
    "correctIndex": 1,
    "hint": "Em đọc lại thứ tự từ trái sang phải: bóng → gấu → ô tô.",
    "explanation": "Bước 1: Ghi lại thứ tự từ trái sang phải: Quả bóng, gấu bông, ô tô đồ chơi.\nBước 2: Vật đứng ngay trước gấu bông về phía trái là vật ở bên trái gấu bông.\nBước 3: Vậy đó là quả bóng."
  },
  {
    "id": "G1_MATH_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí trong không gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Trên kệ gỗ 3 tầng: tầng trên để cốc nước, tầng giữa để bình hoa, tầng dưới để sách. Vật nào nằm ngay phía dưới bình hoa?",
    "options": [
      "Cốc nước",
      "Sách",
      "Hộp bút",
      "Đèn ngủ"
    ],
    "correctIndex": 1,
    "hint": "Bình hoa ở tầng giữa, hãy xem tầng thấp hơn nó để gì.",
    "explanation": "Bước 1: Thứ tự các tầng từ trên xuống dưới: cốc nước → bình hoa → sách.\nBước 2: Tầng nằm ngay phía dưới tầng giữa là tầng dưới.\nBước 3: Trên tầng dưới để sách nên sách nằm ngay dưới bình hoa."
  },
  {
    "id": "G1_MATH_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí trong không gian",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong hàng ngang nhìn thẳng vào bảng, Minh đứng bên trái Lan, còn Hà đứng bên phải Lan. Thứ tự từ trái sang phải là gì?",
    "options": [
      "Hà, Lan, Minh",
      "Lan, Minh, Hà",
      "Minh, Lan, Hà",
      "Minh, Hà, Lan"
    ],
    "correctIndex": 2,
    "hint": "Đặt Lan ở giữa rồi xếp Minh sang trái, Hà sang phải.",
    "explanation": "Bước 1: Đặt Lan làm mốc ở vị trí giữa.\nBước 2: Minh ở bên trái Lan nên xếp Minh trước Lan; Hà ở bên phải Lan nên xếp Hà sau Lan.\nBước 3: Thứ tự từ trái sang phải là: Minh, Lan, Hà."
  },
  {
    "id": "G1_MATH_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí trong không gian",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một hàng dọc có 4 bạn đi về phía trước: Nam đi sau Mai, Tú đi trước Mai, Khoa đi sau Nam. Hỏi ai đi đầu hàng?",
    "options": [
      "Mai",
      "Nam",
      "Tú",
      "Khoa"
    ],
    "correctIndex": 2,
    "hint": "Em nối lần lượt từng cặp trước – sau để tìm người đứng trước tất cả.",
    "explanation": "Bước 1: Từ dữ kiện: Tú đứng trước Mai, Nam đứng sau Mai → Tú, Mai, Nam.\nBước 2: Khoa đứng sau Nam → thứ tự từ trước ra sau là Tú, Mai, Nam, Khoa.\nBước 3: Người đứng đầu hàng là Tú."
  },
  {
    "id": "G1_MATH_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí trong không gian",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chú mèo nằm dưới cái ghế, chú chim đậu trên tán cây, cái ghế đặt dưới gốc cây. Con vật nào ở vị trí cao nhất?",
    "options": [
      "Chú chim",
      "Cả mèo và chim bằng nhau",
      "Cái ghế",
      "Chú mèo"
    ],
    "correctIndex": 0,
    "hint": "So sánh độ cao của tán cây, cái ghế và mặt đất dưới ghế.",
    "explanation": "Bước 1: Thứ tự từ thấp lên cao: dưới ghế (chú mèo) → cái ghế → tán cây (chú chim).\nBước 2: Vị trí cao nhất trong ba vị trí là tán cây.\nBước 3: Do đó chú chim ở vị trí cao nhất."
  },
  {
    "id": "G1_MATH_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vị trí trong không gian",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trên bàn ăn xếp thẳng hàng từ trái sang phải gồm: bát, thìa, cốc, đĩa. Vật nào nằm giữa thìa và đĩa?",
    "options": [
      "Thìa",
      "Đĩa",
      "Cốc",
      "Bát"
    ],
    "correctIndex": 2,
    "hint": "Em xác định vị trí của thìa và đĩa trong dãy rồi nhìn vật kẹp giữa.",
    "explanation": "Bước 1: Dãy từ trái sang phải: bát → thìa → cốc → đĩa.\nBước 2: Khoảng giữa thìa và đĩa chỉ có đúng một đồ vật.\nBước 3: Đồ vật đó là cái cốc."
  },
  {
    "id": "G1_MATH_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 0, 1, 2, 3, 4, 5",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong rổ không có quả táo nào cả. Em dùng số nào để chỉ số quả táo trong rổ?",
    "options": [
      "0",
      "2",
      "1",
      "5"
    ],
    "correctIndex": 0,
    "hint": "Số nào biểu thị không có đồ vật nào?",
    "explanation": "Bước 1: Đọc đề bài: trong rổ không có quả táo nào.\nBước 2: Số dùng để chỉ số lượng bằng không (không có gì) là số 0.\nBước 3: Vậy chọn số 0."
  },
  {
    "id": "G1_MATH_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 0, 1, 2, 3, 4, 5",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dãy số nào dưới đây được viết đúng theo thứ tự từ bé đến lớn?",
    "options": [
      "1, 0, 2, 3, 4, 5",
      "0, 2, 1, 3, 4, 5",
      "5, 4, 3, 2, 1, 0",
      "0, 1, 2, 3, 4, 5"
    ],
    "correctIndex": 3,
    "hint": "Đếm xuôi bắt đầu từ số không có gì rồi tăng dần từng 1 đơn vị.",
    "explanation": "Bước 1: Đếm xuôi từ bé đến lớn: 0 → 1 → 2 → 3 → 4 → 5.\nBước 2: Kiểm tra từng cặp số liên tiếp: mỗi số sau lớn hơn số trước 1 đơn vị.\nBước 3: Dãy đúng là 0, 1, 2, 3, 4, 5."
  },
  {
    "id": "G1_MATH_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 0, 1, 2, 3, 4, 5",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số nào đứng ngay sau số 3 khi đếm xuôi?",
    "options": [
      "5",
      "4",
      "2",
      "1"
    ],
    "correctIndex": 1,
    "hint": "Em đếm nối tiếp: 1, 2, 3, ... số tiếp theo là mấy?",
    "explanation": "Bước 1: Đếm xuôi theo thứ tự: 0, 1, 2, 3, 4, 5.\nBước 2: Số đứng liền ngay phía sau số 3 là số lớn hơn 3 đúng 1 đơn vị.\nBước 3: Ta có 3 + 1 = 4, vậy số cần tìm là 4."
  },
  {
    "id": "G1_MATH_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 0, 1, 2, 3, 4, 5",
    "category": "application",
    "difficulty": "easy",
    "question": "Trên bàn có 3 chiếc bút chì màu đỏ và 1 chiếc bút chì màu xanh. Hỏi trên bàn có tất cả mấy chiếc bút chì?",
    "options": [
      "5 chiếc",
      "4 chiếc",
      "2 chiếc",
      "3 chiếc"
    ],
    "correctIndex": 1,
    "hint": "Em đếm tiếp thêm 1 bắt đầu từ 3.",
    "explanation": "Bước 1: Có 3 bút chì đỏ và thêm 1 bút chì xanh.\nBước 2: Đếm gộp lại: 3 → 4 (tức là 3 + 1 = 4).\nBước 3: Trên bàn có tất cả 4 chiếc bút chì."
  },
  {
    "id": "G1_MATH_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 0, 1, 2, 3, 4, 5",
    "category": "application",
    "difficulty": "medium",
    "question": "Một chú chó có mấy cái chân?",
    "options": [
      "5 cái chân",
      "3 cái chân",
      "2 cái chân",
      "4 cái chân"
    ],
    "correctIndex": 3,
    "hint": "Em đếm hai chân trước và hai chân sau của chú chó.",
    "explanation": "Bước 1: Chú chó có 2 chân trước và 2 chân sau.\nBước 2: Đếm tất cả số chân: 1, 2, 3, 4 (tức là 2 + 2 = 4).\nBước 3: Vậy chú chó có 4 cái chân."
  },
  {
    "id": "G1_MATH_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 0, 1, 2, 3, 4, 5",
    "category": "application",
    "difficulty": "medium",
    "question": "Em xòe đủ một bàn tay thì có tất cả mấy ngón tay?",
    "options": [
      "2 ngón tay",
      "5 ngón tay",
      "3 ngón tay",
      "4 ngón tay"
    ],
    "correctIndex": 1,
    "hint": "Đếm lần lượt từ ngón cái đến ngón út trên một bàn tay.",
    "explanation": "Bước 1: Một bàn tay gồm ngón cái, ngón trỏ, ngón giữa, ngón áp út và ngón út.\nBước 2: Đếm lần lượt: 1, 2, 3, 4, 5.\nBước 3: Vậy một bàn tay có 5 ngón tay."
  },
  {
    "id": "G1_MATH_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 0, 1, 2, 3, 4, 5",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Tìm số còn thiếu trong dãy đếm ngược sau: 5, 4, ?, 2, 1, 0.",
    "options": [
      "3",
      "1",
      "2",
      "4"
    ],
    "correctIndex": 0,
    "hint": "Dãy đang giảm dần từng 1 đơn vị từ 5 về 0.",
    "explanation": "Bước 1: Quan sát quy luật: mỗi số đứng sau bé hơn số đứng trước 1 đơn vị.\nBước 2: Số đứng sau 4 và trước 2 là 4 − 1 = 3.\nBước 3: Kiểm tra lại: 5, 4, 3, 2, 1, 0 → chính xác là số 3."
  },
  {
    "id": "G1_MATH_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 0, 1, 2, 3, 4, 5",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Số nào nằm giữa số 1 và số 4 nhưng gần số 4 hơn?",
    "options": [
      "3",
      "0",
      "5",
      "2"
    ],
    "correctIndex": 0,
    "hint": "Giữa 1 và 4 chỉ có hai số là 2 và 3. Hãy xem số nào liền kề với 4.",
    "explanation": "Bước 1: Các số nằm giữa 1 và 4 là 2 và 3.\nBước 2: Khoảng cách từ 2 đến 4 là 4 − 2 = 2; từ 3 đến 4 là 4 − 3 = 1.\nBước 3: Vì 1 < 2 nên số 3 gần số 4 hơn."
  },
  {
    "id": "G1_MATH_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 0, 1, 2, 3, 4, 5",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trên đĩa có 2 quả cam. Bà cất đi cả 2 quả cam để vắt nước. Hỏi trên đĩa còn lại mấy quả cam?",
    "options": [
      "3 quả",
      "0 quả",
      "2 quả",
      "1 quả"
    ],
    "correctIndex": 1,
    "hint": "Khi lấy đi hết toàn bộ đồ vật trên đĩa thì còn lại số nào?",
    "explanation": "Bước 1: Ban đầu trên đĩa có 2 quả cam.\nBước 2: Bà đã lấy đi hết 2 quả nên thực hiện 2 − 2 = 0.\nBước 3: Trên đĩa còn lại 0 quả cam."
  },
  {
    "id": "G1_MATH_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 0, 1, 2, 3, 4, 5",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong các số 0, 2, 4, 1, 5, 3, số nào là số bé nhất khác 0?",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 1,
    "hint": "Em loại bỏ số 0 trước, sau đó chọn số bé nhất trong các số còn lại.",
    "explanation": "Bước 1: Bỏ số 0, các số còn lại là: 2, 4, 1, 5, 3.\nBước 2: Sắp xếp từ bé đến lớn: 1, 2, 3, 4, 5.\nBước 3: Số bé nhất khác 0 là số 1."
  },
  {
    "id": "G1_MATH_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 6, 7, 8, 9, 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số nào đứng liền sau số 8 khi đếm xuôi?",
    "options": [
      "10",
      "9",
      "6",
      "7"
    ],
    "correctIndex": 1,
    "hint": "Em đếm nối tiếp: 6, 7, 8, ...",
    "explanation": "Bước 1: Đếm xuôi từ 6 đến 10: 6, 7, 8, 9, 10.\nBước 2: Số đứng ngay sau số 8 lớn hơn 8 đúng 1 đơn vị.\nBước 3: Ta có 8 + 1 = 9, nên số cần tìm là 9."
  },
  {
    "id": "G1_MATH_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 6, 7, 8, 9, 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một tuần lễ có tất cả bao nhiêu ngày?",
    "options": [
      "7 ngày",
      "8 ngày",
      "6 ngày",
      "5 ngày"
    ],
    "correctIndex": 0,
    "hint": "Đếm từ thứ Hai đến Chủ nhật.",
    "explanation": "Bước 1: Kể tên các ngày: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật.\nBước 2: Đếm lần lượt: 1, 2, 3, 4, 5, 6, 7.\nBước 3: Một tuần lễ có tất cả 7 ngày."
  },
  {
    "id": "G1_MATH_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 6, 7, 8, 9, 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai bàn tay xòe hết các ngón thì có tất cả bao nhiêu ngón tay?",
    "options": [
      "6 ngón tay",
      "10 ngón tay",
      "9 ngón tay",
      "8 ngón tay"
    ],
    "correctIndex": 1,
    "hint": "Mỗi bàn tay có 5 ngón, em gộp cả hai bàn tay lại.",
    "explanation": "Bước 1: Bàn tay trái có 5 ngón tay, bàn tay phải có 5 ngón tay.\nBước 2: Đếm gộp hai bàn tay: 5 + 5 = 10.\nBước 3: Hai bàn tay có tất cả 10 ngón tay."
  },
  {
    "id": "G1_MATH_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 6, 7, 8, 9, 10",
    "category": "application",
    "difficulty": "easy",
    "question": "Con số nào được viết bằng chữ số 1 đứng trước và chữ số 0 đứng sau?",
    "options": [
      "01",
      "9",
      "8",
      "10"
    ],
    "correctIndex": 3,
    "hint": "Đây là số lớn nhất em học trong phạm vi 10.",
    "explanation": "Bước 1: Ghép chữ số 1 ở bên trái và chữ số 0 ở bên phải ta được 10.\nBước 2: Đọc số này là mười.\nBước 3: Đáp án đúng là 10."
  },
  {
    "id": "G1_MATH_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 6, 7, 8, 9, 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Trên cành có 6 con chim, lát sau có thêm 2 con chim bay đến đậu cùng. Hỏi trên cành có tất cả mấy con chim?",
    "options": [
      "7 con chim",
      "6 con chim",
      "9 con chim",
      "8 con chim"
    ],
    "correctIndex": 3,
    "hint": "Đếm tiếp 2 lần bắt đầu từ 6.",
    "explanation": "Bước 1: Ban đầu có 6 con chim trên cành.\nBước 2: Đếm thêm 2 con nữa: 6 → 7 → 8 (tức là 6 + 2 = 8).\nBước 3: Trên cành có tất cả 8 con chim."
  },
  {
    "id": "G1_MATH_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 6, 7, 8, 9, 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Số nào đứng liền trước số 7?",
    "options": [
      "9",
      "6",
      "8",
      "5"
    ],
    "correctIndex": 1,
    "hint": "Em đếm ngược từ 7 lùi 1 bước.",
    "explanation": "Bước 1: Trong dãy số 5, 6, 7, 8, số liền trước bé hơn số đã cho 1 đơn vị.\nBước 2: Tính 7 − 1 = 6.\nBước 3: Vậy số đứng liền trước số 7 là 6."
  },
  {
    "id": "G1_MATH_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 6, 7, 8, 9, 10",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Tìm hai số còn thiếu trong dãy đếm xuôi: 5, ?, 7, ?, 9, 10.",
    "options": [
      "4 và 8",
      "6 và 9",
      "7 và 8",
      "6 và 8"
    ],
    "correctIndex": 3,
    "hint": "Điền các số tự nhiên liên tiếp vào vị trí giữa 5 – 7 và 7 – 9.",
    "explanation": "Bước 1: Số nằm giữa 5 và 7 là 5 + 1 = 6.\nBước 2: Số nằm giữa 7 và 9 là 7 + 1 = 8.\nBước 3: Dãy hoàn chỉnh: 5, 6, 7, 8, 9, 10 → chọn 6 và 8."
  },
  {
    "id": "G1_MATH_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 6, 7, 8, 9, 10",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Có bao nhiêu số nằm giữa số 5 và số 10 (không tính 5 và 10)?",
    "options": [
      "4 số",
      "6 số",
      "5 số",
      "3 số"
    ],
    "correctIndex": 0,
    "hint": "Em liệt kê từng số lớn hơn 5 và bé hơn 10 rồi đếm.",
    "explanation": "Bước 1: Liệt kê các số lớn hơn 5 và bé hơn 10: 6, 7, 8, 9.\nBước 2: Đếm số lượng các số vừa liệt kê: 1, 2, 3, 4.\nBước 3: Có tất cả 4 số."
  },
  {
    "id": "G1_MATH_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 6, 7, 8, 9, 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong dãy số 6, 7, 8, 9, 10, số nào có nét viết tròn giống như hai vòng tròn xếp chồng lên nhau?",
    "options": [
      "10",
      "6",
      "9",
      "8"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhớ hình dáng quen thuộc của số tám giống người tuyết nhỏ.",
    "explanation": "Bước 1: Quan sát hình dạng các chữ số: số 6 cong dưới, số 9 cong trên, số 10 gồm 1 và 0.\nBước 2: Số 8 gồm hai vòng tròn khép kín nối nhau trên và dưới.\nBước 3: Đáp án đúng là số 8."
  },
  {
    "id": "G1_MATH_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Các số 6, 7, 8, 9, 10",
    "category": "exam",
    "difficulty": "hard",
    "question": "Lan đếm lùi từ 10 xuống 6: 10, 9, 8, 7, 6. Hỏi Lan đã đọc tất cả bao nhiêu số?",
    "options": [
      "6 số",
      "4 số",
      "5 số",
      "3 số"
    ],
    "correctIndex": 2,
    "hint": "Em đếm từng số Lan đã đọc trong dãy.",
    "explanation": "Bước 1: Liệt kê từng số Lan đọc: (1) 10, (2) 9, (3) 8, (4) 7, (5) 6.\nBước 2: Tổng cộng có 5 số trong dãy đếm ngược đó.\nBước 3: Vậy Lan đã đọc tất cả 5 số."
  },
  {
    "id": "G1_MATH_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiều hơn, ít hơn, bằng nhau",
    "category": "theory",
    "difficulty": "easy",
    "question": "Có 4 bạn nhỏ và 4 chiếc mũ. Khi mỗi bạn đội đúng 1 chiếc mũ thì số mũ như thế nào so với số bạn?",
    "options": [
      "Nhiều hơn",
      "Không so sánh được",
      "Bằng nhau",
      "Ít hơn"
    ],
    "correctIndex": 2,
    "hint": "Ghép đôi 1 bạn với 1 mũ xem có thừa bạn hay thừa mũ không.",
    "explanation": "Bước 1: Ghép từng cặp: 1 bạn – 1 mũ, tất cả ghép đủ 4 cặp.\nBước 2: Không thừa bạn nào và cũng không thừa chiếc mũ nào.\nBước 3: Số mũ bằng số bạn."
  },
  {
    "id": "G1_MATH_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiều hơn, ít hơn, bằng nhau",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trên đĩa có 5 cái bánh và 3 cái thìa. Nhóm nào ít hơn?",
    "options": [
      "Không biết được",
      "Hai nhóm bằng nhau",
      "Nhóm bánh ít hơn",
      "Nhóm thìa ít hơn"
    ],
    "correctIndex": 3,
    "hint": "Ghép 1 bánh với 1 thìa, nhóm nào hết trước là nhóm ít hơn.",
    "explanation": "Bước 1: Ghép đôi được 3 cặp (bánh – thìa).\nBước 2: Còn thừa 5 − 3 = 2 cái bánh chưa có thìa ghép cùng.\nBước 3: Vì hết thìa trước nên nhóm thìa ít hơn."
  },
  {
    "id": "G1_MATH_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiều hơn, ít hơn, bằng nhau",
    "category": "theory",
    "difficulty": "easy",
    "question": "Có 6 chú thỏ và 4 củ cà rốt. Hỏi số thỏ như thế nào so với số cà rốt?",
    "options": [
      "Nhiều hơn",
      "Bằng nhau",
      "Ít hơn",
      "Kém hơn"
    ],
    "correctIndex": 0,
    "hint": "Nếu mỗi chú thỏ lấy 1 củ cà rốt thì còn chú thỏ nào chưa có không?",
    "explanation": "Bước 1: Ghép 1 chú thỏ với 1 củ cà rốt được 4 cặp.\nBước 2: Còn thừa 6 − 4 = 2 chú thỏ chưa có cà rốt.\nBước 3: Vậy số thỏ nhiều hơn số cà rốt."
  },
  {
    "id": "G1_MATH_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiều hơn, ít hơn, bằng nhau",
    "category": "application",
    "difficulty": "easy",
    "question": "Bình có 3 quả bóng bay, An có 5 quả bóng bay. Hỏi Bình ít hơn An mấy quả bóng bay?",
    "options": [
      "3 quả",
      "2 quả",
      "1 quả",
      "8 quả"
    ],
    "correctIndex": 1,
    "hint": "Ghép đôi 3 quả của Bình với 3 quả của An rồi đếm phần còn dư.",
    "explanation": "Bước 1: An có 5 quả, Bình có 3 quả.\nBước 2: Sau khi ghép đôi 3 cặp bằng nhau, An còn dư 5 − 3 = 2 quả.\nBước 3: Vậy Bình ít hơn An 2 quả bóng bay."
  },
  {
    "id": "G1_MATH_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiều hơn, ít hơn, bằng nhau",
    "category": "application",
    "difficulty": "medium",
    "question": "Trên bàn có 7 cái cốc nhưng chỉ có 5 ống hút. Cần thêm mấy ống hút để số ống hút bằng số cốc?",
    "options": [
      "2 ống hút",
      "3 ống hút",
      "1 ống hút",
      "4 ống hút"
    ],
    "correctIndex": 0,
    "hint": "Đếm từ 5 lên 7 xem cần thêm mấy đơn vị.",
    "explanation": "Bước 1: Số cốc là 7, số ống hút là 5.\nBước 2: Số ống hút còn thiếu là 7 − 5 = 2.\nBước 3: Cần thêm 2 ống hút để hai nhóm bằng nhau."
  },
  {
    "id": "G1_MATH_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiều hơn, ít hơn, bằng nhau",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhà Mai nuôi 4 con gà trống và 6 con gà mái. Câu nào dưới đây đúng?",
    "options": [
      "Số gà mái ít hơn số gà trống",
      "Số gà trống nhiều hơn số gà mái",
      "Số gà mái nhiều hơn số gà trống",
      "Số gà trống bằng số gà mái"
    ],
    "correctIndex": 2,
    "hint": "So sánh số lượng 4 và 6.",
    "explanation": "Bước 1: Có 4 con gà trống và 6 con gà mái.\nBước 2: Vì 6 nhiều hơn 4 (dư 2 con khi ghép đôi).\nBước 3: Nên số gà mái nhiều hơn số gà trống."
  },
  {
    "id": "G1_MATH_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiều hơn, ít hơn, bằng nhau",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Lọ hoa xanh có 8 bông hoa, lọ hoa đỏ có 5 bông hoa. Phải bớt ở lọ xanh mấy bông để hai lọ có số hoa bằng nhau?",
    "options": [
      "3 bông hoa",
      "4 bông hoa",
      "2 bông hoa",
      "5 bông hoa"
    ],
    "correctIndex": 0,
    "hint": "Tìm phần hoa lọ xanh nhiều hơn lọ đỏ.",
    "explanation": "Bước 1: Lọ xanh có 8 bông, lọ đỏ có 5 bông.\nBước 2: Phần lọ xanh nhiều hơn lọ đỏ là 8 − 5 = 3 bông.\nBước 3: Cần bớt 3 bông ở lọ xanh để cả hai lọ cùng có 5 bông."
  },
  {
    "id": "G1_MATH_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiều hơn, ít hơn, bằng nhau",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đĩa A có 6 quả mận, đĩa B có 4 quả mận. Phải chuyển mấy quả từ đĩa A sang đĩa B để hai đĩa bằng nhau?",
    "options": [
      "3 quả",
      "1 quả",
      "2 quả",
      "4 quả"
    ],
    "correctIndex": 1,
    "hint": "Nếu chuyển thử 1 quả sang đĩa B, em đếm xem mỗi đĩa còn mấy quả.",
    "explanation": "Bước 1: Ban đầu đĩa A có 6 quả, đĩa B có 4 quả.\nBước 2: Chuyển 1 quả từ A sang B: đĩa A còn 6 − 1 = 5 quả, đĩa B có 4 + 1 = 5 quả.\nBước 3: Hai đĩa đều có 5 quả bằng nhau → cần chuyển 1 quả."
  },
  {
    "id": "G1_MATH_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiều hơn, ít hơn, bằng nhau",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nhóm hình tròn có 5 hình, nhóm hình vuông ít hơn nhóm hình tròn nhưng nhiều hơn 3 hình. Nhóm hình vuông có mấy hình?",
    "options": [
      "2 hình",
      "3 hình",
      "4 hình",
      "5 hình"
    ],
    "correctIndex": 2,
    "hint": "Số nào nằm giữa 3 và 5?",
    "explanation": "Bước 1: Số hình vuông ít hơn 5 và nhiều hơn 3.\nBước 2: Trong dãy số tự nhiên, số duy nhất nằm giữa 3 và 5 là 4.\nBước 3: Vậy nhóm hình vuông có 4 hình."
  },
  {
    "id": "G1_MATH_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Nhiều hơn, ít hơn, bằng nhau",
    "category": "exam",
    "difficulty": "hard",
    "question": "Có 3 rổ quả: rổ cam có 5 quả, rổ táo có 7 quả, rổ lê có 6 quả. Rổ nào ít quả nhất?",
    "options": [
      "Rổ cam và rổ lê bằng nhau",
      "Rổ táo",
      "Rổ cam",
      "Rổ lê"
    ],
    "correctIndex": 2,
    "hint": "So sánh ba số 5, 7, 6 để tìm số bé nhất.",
    "explanation": "Bước 1: Số quả mỗi rổ: cam 5, táo 7, lê 6.\nBước 2: Sắp xếp từ ít đến nhiều: 5 < 6 < 7.\nBước 3: Vậy rổ cam ít quả nhất."
  },
  {
    "id": "G1_MATH_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh các số (dấu <, >, =)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điền dấu thích hợp vào chỗ chấm: 3 ... 7",
    "options": [
      "<",
      "=",
      ">",
      "+"
    ],
    "correctIndex": 0,
    "hint": "Đếm xuôi xem số 3 hay số 7 đứng trước.",
    "explanation": "Bước 1: Trên dãy số 0, 1, 2, 3, 4, 5, 6, 7, số 3 đứng trước số 7.\nBước 2: Số đứng trước thì bé hơn số đứng sau nên 3 bé hơn 7.\nBước 3: Ta điền dấu < (3 < 7)."
  },
  {
    "id": "G1_MATH_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh các số (dấu <, >, =)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điền dấu thích hợp vào chỗ chấm: 9 ... 5",
    "options": [
      "<",
      ">",
      "−",
      "="
    ],
    "correctIndex": 1,
    "hint": "Miệng cá sấu há về phía số lớn hơn.",
    "explanation": "Bước 1: Số 9 đứng sau số 5 khi đếm xuôi nên 9 lớn hơn 5.\nBước 2: Dùng dấu lớn hơn (>) hướng về phía số 9.\nBước 3: Ta điền dấu > (9 > 5)."
  },
  {
    "id": "G1_MATH_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh các số (dấu <, >, =)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điền dấu thích hợp vào chỗ chấm: 6 ... 6",
    "options": [
      "+",
      "<",
      "=",
      ">"
    ],
    "correctIndex": 2,
    "hint": "Hai số giống hệt nhau thì dùng dấu gì?",
    "explanation": "Bước 1: Vế trái là số 6, vế phải cũng là số 6.\nBước 2: Hai số có giá trị như nhau thì bằng nhau.\nBước 3: Ta điền dấu = (6 = 6)."
  },
  {
    "id": "G1_MATH_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh các số (dấu <, >, =)",
    "category": "application",
    "difficulty": "easy",
    "question": "So sánh nào dưới đây là ĐÚNG?",
    "options": [
      "8 < 4",
      "7 = 6",
      "4 < 8",
      "5 > 9"
    ],
    "correctIndex": 2,
    "hint": "Kiểm tra lần lượt từng phép so sánh xem mũi nhọn có chỉ vào số bé hơn không.",
    "explanation": "Bước 1: Kiểm tra: 8 < 4 sai, 5 > 9 sai, 7 = 6 sai.\nBước 2: Còn lại 4 < 8: số 4 đúng là bé hơn số 8.\nBước 3: Vậy so sánh đúng là 4 < 8."
  },
  {
    "id": "G1_MATH_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh các số (dấu <, >, =)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong các số 7, 2, 9, 4, số nào lớn nhất?",
    "options": [
      "7",
      "2",
      "4",
      "9"
    ],
    "correctIndex": 3,
    "hint": "Số lớn nhất là số đứng cuối cùng khi đếm xuôi.",
    "explanation": "Bước 1: Sắp xếp các số đã cho theo thứ tự từ bé đến lớn: 2, 4, 7, 9.\nBước 2: Số đứng cuối cùng là số lớn nhất.\nBước 3: Vậy số lớn nhất là 9."
  },
  {
    "id": "G1_MATH_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh các số (dấu <, >, =)",
    "category": "application",
    "difficulty": "medium",
    "question": "Sắp xếp các số 5, 1, 8, 3 theo thứ tự từ bé đến lớn:",
    "options": [
      "1, 5, 3, 8",
      "8, 5, 3, 1",
      "3, 1, 5, 8",
      "1, 3, 5, 8"
    ],
    "correctIndex": 3,
    "hint": "Tìm số bé nhất đặt trước, số lớn nhất đặt cuối.",
    "explanation": "Bước 1: Trong bốn số 5, 1, 8, 3: bé nhất là 1, tiếp theo là 3.\nBước 2: Hai số còn lại là 5 và 8, ta có 5 < 8.\nBước 3: Thứ tự từ bé đến lớn là: 1, 3, 5, 8."
  },
  {
    "id": "G1_MATH_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh các số (dấu <, >, =)",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Điền số thích hợp vào chỗ chấm để được 7 < ... < 9:",
    "options": [
      "6",
      "8",
      "7",
      "10"
    ],
    "correctIndex": 1,
    "hint": "Tìm số tự nhiên lớn hơn 7 và bé hơn 9.",
    "explanation": "Bước 1: Cần tìm số vừa lớn hơn 7 vừa bé hơn 9.\nBước 2: Đếm xuôi: 7, 8, 9.\nBước 3: Chỉ có số 8 thỏa mãn 7 < 8 < 9."
  },
  {
    "id": "G1_MATH_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh các số (dấu <, >, =)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Có bao nhiêu số từ 0 đến 10 có thể điền vào chỗ chấm để: ... < 4?",
    "options": [
      "5 số",
      "2 số",
      "3 số",
      "4 số"
    ],
    "correctIndex": 3,
    "hint": "Đừng quên số 0 nhé! Liệt kê tất cả các số bé hơn 4.",
    "explanation": "Bước 1: Các số từ 0 đến 10 bé hơn 4 là: 0, 1, 2, 3.\nBước 2: Đếm số lượng: 0 (một), 1 (hai), 2 (ba), 3 (bốn).\nBước 3: Vậy có tất cả 4 số thỏa mãn."
  },
  {
    "id": "G1_MATH_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh các số (dấu <, >, =)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điền dấu thích hợp vào chỗ chấm: 0 ... 1",
    "options": [
      "<",
      "−",
      ">",
      "="
    ],
    "correctIndex": 0,
    "hint": "Số 0 là số bé nhất trong các số từ 0 đến 10.",
    "explanation": "Bước 1: 0 biểu thị không có gì, còn 1 biểu thị có một vật.\nBước 2: Vì không có gì ít hơn một vật nên 0 bé hơn 1.\nBước 3: Điền dấu < (0 < 1)."
  },
  {
    "id": "G1_MATH_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh các số (dấu <, >, =)",
    "category": "exam",
    "difficulty": "hard",
    "question": "An có 8 viên bi, Bình có 6 viên bi, Chi có số bi nhiều hơn Bình nhưng ít hơn An. Hỏi Chi có mấy viên bi?",
    "options": [
      "7 viên bi",
      "5 viên bi",
      "6 viên bi",
      "9 viên bi"
    ],
    "correctIndex": 0,
    "hint": "Tìm số nằm giữa 6 và 8.",
    "explanation": "Bước 1: Số bi của Chi thỏa mãn: 6 < số bi của Chi < 8.\nBước 2: Số tự nhiên duy nhất nằm giữa 6 và 8 là 7.\nBước 3: Vậy Chi có 7 viên bi."
  },
  {
    "id": "G1_MATH_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 2 đến 5",
    "category": "theory",
    "difficulty": "easy",
    "question": "Gộp 2 và 1 thì được mấy?",
    "options": [
      "4",
      "2",
      "1",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Giơ 2 ngón tay trái và 1 ngón tay phải rồi đếm tổng.",
    "explanation": "Bước 1: Lấy 2 đơn vị gộp thêm 1 đơn vị.\nBước 2: Thực hiện 2 + 1 = 3.\nBước 3: Vậy gộp 2 và 1 được 3."
  },
  {
    "id": "G1_MATH_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 2 đến 5",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số 4 gồm 2 và mấy?",
    "options": [
      "4",
      "3",
      "2",
      "1"
    ],
    "correctIndex": 2,
    "hint": "Từ 4 que tính, tách ra 2 que tính, đếm phần còn lại.",
    "explanation": "Bước 1: Ta có tất cả 4 đơn vị, tách riêng 2 đơn vị.\nBước 2: Phần còn lại là 4 − 2 = 2.\nBước 3: Vậy 4 gồm 2 và 2."
  },
  {
    "id": "G1_MATH_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 2 đến 5",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số 5 gồm 3 và mấy?",
    "options": [
      "4",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Trên một bàn tay có 5 ngón, cụp 3 ngón xuống còn mấy ngón xòe?",
    "explanation": "Bước 1: Tách 5 thành hai phần, một phần là 3.\nBước 2: Phần còn lại là 5 − 3 = 2.\nBước 3: Vậy 5 gồm 3 và 2."
  },
  {
    "id": "G1_MATH_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 2 đến 5",
    "category": "application",
    "difficulty": "easy",
    "question": "Minh có 5 viên kẹo, Minh muốn chia vào 2 túi sao cho không túi nào rỗng. Nếu túi thứ nhất có 1 viên thì túi thứ hai có mấy viên?",
    "options": [
      "4 viên",
      "5 viên",
      "3 viên",
      "2 viên"
    ],
    "correctIndex": 0,
    "hint": "Tách 5 thành 1 và số nào?",
    "explanation": "Bước 1: Tổng số kẹo là 5 viên, túi thứ nhất có 1 viên.\nBước 2: Túi thứ hai có số kẹo là 5 − 1 = 4 viên.\nBước 3: Đáp án là 4 viên."
  },
  {
    "id": "G1_MATH_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 2 đến 5",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách tách số 3 nào dưới đây là ĐÚNG (thành hai số đều khác 0)?",
    "options": [
      "3 gồm 2 và 2",
      "3 gồm 1 và 2",
      "3 gồm 1 và 3",
      "3 gồm 1 và 1"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra tổng của hai số trong từng đáp án xem có bằng 3 không.",
    "explanation": "Bước 1: Kiểm tra: 1 + 1 = 2 (sai), 2 + 2 = 4 (sai), 1 + 3 = 4 (sai).\nBước 2: Kiểm tra: 1 + 2 = 3 (đúng).\nBước 3: Vậy 3 gồm 1 và 2."
  },
  {
    "id": "G1_MATH_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 2 đến 5",
    "category": "application",
    "difficulty": "medium",
    "question": "Gộp 4 quả bóng đỏ và 1 quả bóng vàng được tất cả mấy quả bóng?",
    "options": [
      "3 quả",
      "5 quả",
      "6 quả",
      "4 quả"
    ],
    "correctIndex": 1,
    "hint": "Đếm tiếp thêm 1 từ 4.",
    "explanation": "Bước 1: Có 4 quả đỏ và 1 quả vàng.\nBước 2: Gộp lại: 4 + 1 = 5.\nBước 3: Được tất cả 5 quả bóng."
  },
  {
    "id": "G1_MATH_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 2 đến 5",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Tách 4 bông hoa thành 2 bó sao cho hai bó bằng nhau. Mỗi bó có mấy bông hoa?",
    "options": [
      "1 bông hoa",
      "3 bông hoa",
      "2 bông hoa",
      "4 bông hoa"
    ],
    "correctIndex": 2,
    "hint": "Hai số giống nhau nào gộp lại bằng 4?",
    "explanation": "Bước 1: Muốn hai bó bằng nhau, ta tách 4 thành hai phần giống nhau.\nBước 2: Ta có 4 gồm 2 và 2 (vì 2 + 2 = 4).\nBước 3: Mỗi bó có 2 bông hoa."
  },
  {
    "id": "G1_MATH_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 2 đến 5",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Số 5 tách thành hai số khác nhau có tất cả mấy cách (không kể thứ tự và không dùng số 0)?",
    "options": [
      "1 cách",
      "4 cách",
      "3 cách",
      "2 cách"
    ],
    "correctIndex": 3,
    "hint": "Liệt kê các cặp hai số cộng lại bằng 5 như 1 và 4, 2 và 3...",
    "explanation": "Bước 1: Các cặp hai số khác 0 gộp lại bằng 5 là: (1 và 4) và (2 và 3).\nBước 2: Vì không kể thứ tự nên (4 và 1) trùng với (1 và 4), (3 và 2) trùng với (2 và 3).\nBước 3: Vậy có tất cả 2 cách."
  },
  {
    "id": "G1_MATH_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 2 đến 5",
    "category": "exam",
    "difficulty": "medium",
    "question": "Số 2 gồm 1 và mấy?",
    "options": [
      "1",
      "0",
      "2",
      "3"
    ],
    "correctIndex": 0,
    "hint": "Tách 2 cái bánh thành 1 cái và phần còn lại.",
    "explanation": "Bước 1: Có 2 cái bánh, lấy riêng ra 1 cái.\nBước 2: Còn lại 2 − 1 = 1 cái.\nBước 3: Vậy 2 gồm 1 và 1."
  },
  {
    "id": "G1_MATH_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 2 đến 5",
    "category": "exam",
    "difficulty": "hard",
    "question": "Hoa có 5 viên phấn. Hoa chia đều 5 viên phấn thành 3 phần đều có phấn. Cách chia nào đúng?",
    "options": [
      "1, 1 và 2",
      "1, 2 và 3",
      "1, 2 và 2",
      "2, 2 và 2"
    ],
    "correctIndex": 2,
    "hint": "Cộng ba số trong từng lựa chọn xem nhóm nào bằng đúng 5.",
    "explanation": "Bước 1: Thử từng phương án: 1 + 1 + 2 = 4; 2 + 2 + 2 = 6; 1 + 2 + 3 = 6.\nBước 2: Kiểm tra 1 + 2 + 2 = 5 (đúng).\nBước 3: Vậy cách chia đúng là 1, 2 và 2."
  },
  {
    "id": "G1_MATH_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 6 đến 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số 6 gồm 4 và mấy?",
    "options": [
      "3",
      "1",
      "4",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Từ 6 que tính tách ra 4 que thì còn lại mấy que?",
    "explanation": "Bước 1: Tách 6 thành hai phần, đã biết một phần là 4.\nBước 2: Phần còn lại là 6 − 4 = 2.\nBước 3: Vậy 6 gồm 4 và 2."
  },
  {
    "id": "G1_MATH_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 6 đến 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Gộp 5 và 3 thì được mấy?",
    "options": [
      "8",
      "9",
      "7",
      "6"
    ],
    "correctIndex": 0,
    "hint": "Một bàn tay 5 ngón gộp thêm 3 ngón bên tay kia.",
    "explanation": "Bước 1: Đếm tiếp từ 5 thêm 3 đơn vị: 6, 7, 8.\nBước 2: Ta có 5 + 3 = 8.\nBước 3: Vậy gộp 5 và 3 được 8."
  },
  {
    "id": "G1_MATH_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 6 đến 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số 10 gồm 7 và mấy?",
    "options": [
      "5",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 2,
    "hint": "Giơ đủ 10 ngón tay, cụp 7 ngón xuống xem còn mấy ngón.",
    "explanation": "Bước 1: Từ 10 tách ra 7 đơn vị.\nBước 2: Phần còn lại là 10 − 7 = 3.\nBước 3: Vậy 10 gồm 7 và 3."
  },
  {
    "id": "G1_MATH_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 6 đến 10",
    "category": "application",
    "difficulty": "easy",
    "question": "Bà có 7 quả trứng, bà để 2 quả vào bát nhỏ, số còn lại để vào rổ. Trong rổ có mấy quả trứng?",
    "options": [
      "4 quả",
      "5 quả",
      "3 quả",
      "6 quả"
    ],
    "correctIndex": 1,
    "hint": "Tách 7 thành 2 và số còn lại.",
    "explanation": "Bước 1: Tổng số trứng là 7 quả, đã để vào bát 2 quả.\nBước 2: Số trứng còn lại trong rổ là 7 − 2 = 5 quả.\nBước 3: Đáp án là 5 quả."
  },
  {
    "id": "G1_MATH_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 6 đến 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Số 9 gồm 5 và mấy?",
    "options": [
      "6",
      "4",
      "3",
      "5"
    ],
    "correctIndex": 1,
    "hint": "Từ 9 đếm bớt đi 5 để biết số còn lại.",
    "explanation": "Bước 1: Ta biết 9 gồm 5 và một số chưa biết.\nBước 2: Tính 9 − 5 = 4.\nBước 3: Vậy 9 gồm 5 và 4."
  },
  {
    "id": "G1_MATH_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 6 đến 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai cặp số nào cùng gộp lại được đúng bằng 10?",
    "options": [
      "6 và 3; 8 và 2",
      "5 và 4; 7 và 3",
      "9 và 2; 6 và 4",
      "6 và 4; 8 và 2"
    ],
    "correctIndex": 3,
    "hint": "Cộng từng cặp số ở mỗi đáp án để kiểm tra xem cả hai có cùng ra 10 không.",
    "explanation": "Bước 1: Kiểm tra cặp thứ nhất: 6 + 4 = 10.\nBước 2: Kiểm tra cặp thứ hai: 8 + 2 = 10.\nBước 3: Cả hai cặp đều gộp được 10 nên đáp án là 6 và 4; 8 và 2."
  },
  {
    "id": "G1_MATH_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 6 đến 10",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Tách 8 cái bánh vào 2 hộp bằng nhau. Mỗi hộp có mấy cái bánh?",
    "options": [
      "4 cái bánh",
      "2 cái bánh",
      "5 cái bánh",
      "3 cái bánh"
    ],
    "correctIndex": 0,
    "hint": "Hai số giống nhau nào gộp lại bằng 8?",
    "explanation": "Bước 1: Muốn hai hộp bằng nhau, ta tách 8 thành hai phần giống nhau.\nBước 2: Vì 4 + 4 = 8 nên 8 gồm 4 và 4.\nBước 3: Mỗi hộp có 4 cái bánh."
  },
  {
    "id": "G1_MATH_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 6 đến 10",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nam có 9 viên bi xanh và đỏ, biết số bi xanh nhiều hơn số bi đỏ đúng 1 viên. Nam có mấy viên bi xanh?",
    "options": [
      "3 viên bi xanh",
      "5 viên bi xanh",
      "4 viên bi xanh",
      "6 viên bi xanh"
    ],
    "correctIndex": 1,
    "hint": "Tìm hai số liên tiếp gộp lại bằng 9.",
    "explanation": "Bước 1: Thử các cách tách 9: 4 + 5 = 9.\nBước 2: Số bi xanh nhiều hơn bi đỏ đúng 1 viên (5 − 4 = 1).\nBước 3: Vậy Nam có 5 viên bi xanh."
  },
  {
    "id": "G1_MATH_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 6 đến 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Gộp 3, 2 và 5 lại thì được số nào?",
    "options": [
      "10",
      "9",
      "7",
      "8"
    ],
    "correctIndex": 0,
    "hint": "Gộp 3 và 2 trước rồi gộp thêm 5.",
    "explanation": "Bước 1: Gộp 3 và 2 được 3 + 2 = 5.\nBước 2: Tiếp tục gộp 5 với 5 được 5 + 5 = 10.\nBước 3: Kết quả là 10."
  },
  {
    "id": "G1_MATH_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tách – gộp số từ 6 đến 10",
    "category": "exam",
    "difficulty": "hard",
    "question": "An muốn tách 10 cái bánh vào 2 đĩa sao cho số bánh ở hai đĩa bằng nhau hoàn toàn. An nên chọn cặp số nào?",
    "options": [
      "2 và 8",
      "5 và 5",
      "4 và 6",
      "3 và 7"
    ],
    "correctIndex": 1,
    "hint": "Tìm cặp hai số giống nhau gộp lại bằng 10.",
    "explanation": "Bước 1: Xét hai bàn tay: mỗi bàn tay có 5 ngón, gộp lại bằng 10.\nBước 2: Kiểm tra các cặp: 4 và 6 (lệch nhau), 3 và 7 (lệch nhau), 2 và 8 (lệch nhau).\nBước 3: Cặp số bằng nhau gộp lại thành 10 là 5 và 5."
  },
  {
    "id": "G1_MATH_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hình vuông, tròn, tam giác, chữ nhật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mặt đồng hồ tròn treo tường có dạng hình gì?",
    "options": [
      "Hình chữ nhật",
      "Hình vuông",
      "Hình tam giác",
      "Hình tròn"
    ],
    "correctIndex": 3,
    "hint": "Đường viền của mặt đồng hồ này cong tròn khép kín, không có góc nhọn.",
    "explanation": "Bước 1: Quan sát đường viền mặt đồng hồ: cong tròn đều, không có cạnh thẳng hay góc nhọn.\nBước 2: Hình có đường viền cong tròn như vậy là hình tròn.\nBước 3: Vậy đáp án là hình tròn."
  },
  {
    "id": "G1_MATH_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hình vuông, tròn, tam giác, chữ nhật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hình tam giác có mấy cạnh thẳng?",
    "options": [
      "0 cạnh",
      "4 cạnh",
      "2 cạnh",
      "3 cạnh"
    ],
    "correctIndex": 3,
    "hint": "Tên gọi tam giác gợi ý số lượng cạnh là ba.",
    "explanation": "Bước 1: Quan sát một hình tam giác (như biển báo nguy hiểm hoặc miếng bánh pizza cắt lát).\nBước 2: Đếm các cạnh thẳng bao quanh hình: 1, 2, 3.\nBước 3: Vậy hình tam giác có 3 cạnh."
  },
  {
    "id": "G1_MATH_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hình vuông, tròn, tam giác, chữ nhật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hình nào có 4 cạnh thẳng bằng nhau?",
    "options": [
      "Hình vuông",
      "Hình tam giác",
      "Hình tròn",
      "Hình chữ nhật dài"
    ],
    "correctIndex": 0,
    "hint": "Gạch lát nền nhà hoặc chiếc khăn tay gấp vuông thường có hình này.",
    "explanation": "Bước 1: Hình tròn không có cạnh thẳng; hình tam giác chỉ có 3 cạnh.\nBước 2: Hình vuông có đủ 4 cạnh thẳng và 4 cạnh đều dài bằng nhau.\nBước 3: Vậy đáp án là hình vuông."
  },
  {
    "id": "G1_MATH_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hình vuông, tròn, tam giác, chữ nhật",
    "category": "application",
    "difficulty": "easy",
    "question": "Cánh cửa ra vào lớp học hoặc mặt bảng lớp em thường có dạng hình gì?",
    "options": [
      "Hình tròn",
      "Hình bầu dục",
      "Hình chữ nhật",
      "Hình tam giác"
    ],
    "correctIndex": 2,
    "hint": "Nó có 4 cạnh thẳng, gồm 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau.",
    "explanation": "Bước 1: Mặt bảng lớp có 4 cạnh thẳng, chiều dài lớn hơn chiều rộng.\nBước 2: Hình có 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau là hình chữ nhật.\nBước 3: Vậy đáp án là hình chữ nhật."
  },
  {
    "id": "G1_MATH_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hình vuông, tròn, tam giác, chữ nhật",
    "category": "application",
    "difficulty": "medium",
    "question": "Biển báo giao thông nguy hiểm thường có dạng hình gì?",
    "options": [
      "Hình chữ nhật",
      "Hình vuông",
      "Hình tam giác",
      "Hình tròn"
    ],
    "correctIndex": 2,
    "hint": "Biển báo này có 3 cạnh và 3 góc nhọn (viền đỏ, nền vàng).",
    "explanation": "Bước 1: Quan sát biển báo nguy hiểm trên đường: có 3 cạnh thẳng tạo thành 3 đỉnh.\nBước 2: Hình có 3 cạnh thẳng là hình tam giác.\nBước 3: Vậy biển báo nguy hiểm có dạng hình tam giác."
  },
  {
    "id": "G1_MATH_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hình vuông, tròn, tam giác, chữ nhật",
    "category": "application",
    "difficulty": "medium",
    "question": "Chiếc đĩa ăn cơm, bánh xe đạp và đồng xu đều có dạng chung là hình gì?",
    "options": [
      "Hình chữ nhật",
      "Hình vuông",
      "Hình tam giác",
      "Hình tròn"
    ],
    "correctIndex": 3,
    "hint": "Cả ba vật đều lăn được dễ dàng vì không có góc cạnh.",
    "explanation": "Bước 1: Xét đặc điểm chung của đĩa, bánh xe và đồng xu: đều có đường viền cong tròn khép kín.\nBước 2: Chúng không có cạnh thẳng nào.\nBước 3: Vậy cả ba đều có dạng hình tròn."
  },
  {
    "id": "G1_MATH_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hình vuông, tròn, tam giác, chữ nhật",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Khi ghép 2 hình vuông giống hệt nhau đặt sát cạnh nhau thành một hàng ngang, em thu được hình mới là hình gì?",
    "options": [
      "Hình chữ nhật",
      "Hình tròn",
      "Hình tam giác",
      "Một hình vuông lớn hơn"
    ],
    "correctIndex": 0,
    "hint": "Chiều ngang giờ dài gấp đôi chiều cao đấy!",
    "explanation": "Bước 1: Mỗi hình vuông có cạnh bằng nhau; đặt 2 hình sát nhau theo hàng ngang.\nBước 2: Hình mới có 4 cạnh thẳng: 2 cạnh dài (bằng 2 lần cạnh hình vuông) và 2 cạnh ngắn (bằng 1 lần cạnh hình vuông).\nBước 3: Vậy hình mới là hình chữ nhật."
  },
  {
    "id": "G1_MATH_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hình vuông, tròn, tam giác, chữ nhật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ một tờ giấy hình vuông, em cắt thẳng một đường nối hai góc đối diện. Em thu được hai hình gì?",
    "options": [
      "Hai hình chữ nhật",
      "Hai hình tam giác",
      "Hai hình vuông",
      "Hai hình tròn"
    ],
    "correctIndex": 1,
    "hint": "Đường chéo chia hình vuông làm đôi, mỗi mảnh còn lại mấy cạnh?",
    "explanation": "Bước 1: Hình vuông có 4 góc; đường cắt đi chéo qua 2 góc đối diện.\nBước 2: Mỗi mảnh cắt có 2 cạnh của hình vuông ban đầu và 1 cạnh mới từ đường cắt → 3 cạnh.\nBước 3: Vậy em thu được hai hình tam giác."
  },
  {
    "id": "G1_MATH_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hình vuông, tròn, tam giác, chữ nhật",
    "category": "exam",
    "difficulty": "medium",
    "question": "Để xếp được 2 hình tam giác rời nhau bằng que tính, em cần ít nhất bao nhiêu que tính bằng nhau?",
    "options": [
      "6 que tính",
      "5 que tính",
      "4 que tính",
      "8 que tính"
    ],
    "correctIndex": 0,
    "hint": "Mỗi hình tam giác cần 3 que tính; hai hình rời nhau thì cộng lại.",
    "explanation": "Bước 1: Một hình tam giác có 3 cạnh nên cần 3 que tính.\nBước 2: Hai hình tam giác rời nhau cần: 3 + 3 = 6 que tính.\nBước 3: Vậy cần ít nhất 6 que tính."
  },
  {
    "id": "G1_MATH_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hình vuông, tròn, tam giác, chữ nhật",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một bức tranh ghép gồm 1 hình chữ nhật làm thân nhà, 1 hình tam giác làm mái nhà, 2 hình vuông làm cửa sổ và 1 hình tròn làm mặt trời. Hỏi bức tranh có tất cả mấy hình phẳng?",
    "options": [
      "5 hình",
      "3 hình",
      "6 hình",
      "4 hình"
    ],
    "correctIndex": 0,
    "hint": "Cộng số lượng từng loại hình: chữ nhật, tam giác, vuông, tròn.",
    "explanation": "Bước 1: Liệt kê số lượng: 1 chữ nhật + 1 tam giác + 2 vuông + 1 tròn.\nBước 2: Tính tổng: 1 + 1 + 2 + 1 = 5.\nBước 3: Bức tranh có tất cả 5 hình phẳng."
  },
  {
    "id": "G1_MATH_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa học kì 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số nào nằm giữa số 8 và số 10?",
    "options": [
      "7",
      "10",
      "6",
      "9"
    ],
    "correctIndex": 3,
    "hint": "Đếm xuôi: 7, 8, ?, 10.",
    "explanation": "Bước 1: Xét dãy số tự nhiên liên tiếp: 7, 8, 9, 10.\nBước 2: Số lớn hơn 8 và bé hơn 10 là số 9.\nBước 3: Vậy chọn số 9."
  },
  {
    "id": "G1_MATH_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa học kì 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điền dấu thích hợp vào chỗ chấm: 10 ... 8",
    "options": [
      ">",
      "+",
      "=",
      "<"
    ],
    "correctIndex": 0,
    "hint": "Số 10 đứng sau số 8 khi đếm xuôi.",
    "explanation": "Bước 1: Đếm xuôi: 8, 9, 10 nên 10 lớn hơn 8.\nBước 2: Dùng dấu lớn hơn (>).\nBước 3: Ta được 10 > 8."
  },
  {
    "id": "G1_MATH_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa học kì 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cờ tổ quốc Việt Nam và quyển vở học sinh có dạng hình gì?",
    "options": [
      "Hình tam giác",
      "Hình chữ nhật",
      "Hình tròn",
      "Hình vuông"
    ],
    "correctIndex": 1,
    "hint": "Cả hai đều có 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau.",
    "explanation": "Bước 1: Quan sát lá cờ và quyển vở: đều có 4 cạnh thẳng, chiều dài lớn hơn chiều rộng.\nBước 2: Đó là đặc điểm của hình chữ nhật.\nBước 3: Đáp án đúng là hình chữ nhật."
  },
  {
    "id": "G1_MATH_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa học kì 1",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong hộp có 6 bút xanh và 3 bút đỏ. Hỏi số bút xanh nhiều hơn số bút đỏ mấy chiếc?",
    "options": [
      "3 chiếc",
      "9 chiếc",
      "2 chiếc",
      "4 chiếc"
    ],
    "correctIndex": 0,
    "hint": "Ghép đôi 3 cặp bút xanh – đỏ rồi đếm số bút xanh còn thừa.",
    "explanation": "Bước 1: Có 6 bút xanh và 3 bút đỏ.\nBước 2: Phần nhiều hơn là 6 − 3 = 3.\nBước 3: Số bút xanh nhiều hơn số bút đỏ 3 chiếc."
  },
  {
    "id": "G1_MATH_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa học kì 1",
    "category": "application",
    "difficulty": "medium",
    "question": "Gộp 6 và 4 rồi tách bớt đi 2 thì còn lại mấy?",
    "options": [
      "9",
      "8",
      "6",
      "7"
    ],
    "correctIndex": 1,
    "hint": "Thực hiện lần lượt từ trái sang phải: gộp trước, tách sau.",
    "explanation": "Bước 1: Bước gộp: 6 + 4 = 10.\nBước 2: Bước tách bớt: 10 − 2 = 8.\nBước 3: Vậy còn lại 8."
  },
  {
    "id": "G1_MATH_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa học kì 1",
    "category": "application",
    "difficulty": "medium",
    "question": "Sắp xếp các số 9, 0, 5, 10, 3 theo thứ tự từ lớn đến bé:",
    "options": [
      "0, 3, 5, 9, 10",
      "10, 5, 9, 3, 0",
      "10, 9, 5, 3, 0",
      "9, 10, 5, 3, 0"
    ],
    "correctIndex": 2,
    "hint": "Tìm số lớn nhất xếp đầu tiên và số bé nhất xếp cuối cùng.",
    "explanation": "Bước 1: Trong năm số 9, 0, 5, 10, 3: lớn nhất là 10, tiếp theo là 9.\nBước 2: Các số còn lại giảm dần: 5, 3, 0.\nBước 3: Dãy từ lớn đến bé: 10, 9, 5, 3, 0."
  },
  {
    "id": "G1_MATH_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa học kì 1",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong hàng ngang 5 bạn: Lan đứng ở chính giữa. Hỏi bên trái Lan có mấy bạn?",
    "options": [
      "3 bạn",
      "1 bạn",
      "2 bạn",
      "4 bạn"
    ],
    "correctIndex": 2,
    "hint": "Bỏ Lan ra ở giữa, số bạn còn lại chia đều sang bên trái và bên phải.",
    "explanation": "Bước 1: Hàng có 5 bạn, Lan ở giữa nên còn lại 5 − 1 = 4 bạn.\nBước 2: Tách đều 4 bạn sang hai bên trái và phải: 4 gồm 2 và 2.\nBước 3: Vậy bên trái Lan có 2 bạn."
  },
  {
    "id": "G1_MATH_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa học kì 1",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm tất cả số tự nhiên vừa lớn hơn 4 vừa bé hơn 7:",
    "options": [
      "5, 6 và 7",
      "4 và 5",
      "5 và 6",
      "6 và 7"
    ],
    "correctIndex": 2,
    "hint": "Không lấy hai số đầu mút 4 và 7.",
    "explanation": "Bước 1: Đếm từ 4 đến 7: 4, 5, 6, 7.\nBước 2: Các số nằm giữa (lớn hơn 4 và bé hơn 7) là 5 và 6.\nBước 3: Đáp án đúng là 5 và 6."
  },
  {
    "id": "G1_MATH_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa học kì 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cần ít nhất mấy hình tam giác giống nhau (cắt theo đường chéo) để ghép lại thành 1 hình chữ nhật?",
    "options": [
      "2 hình tam giác",
      "4 hình tam giác",
      "5 hình tam giác",
      "3 hình tam giác"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại khi cắt đôi một hình chữ nhật theo đường chéo em được mấy mảnh.",
    "explanation": "Bước 1: Một hình chữ nhật cắt theo 1 đường chéo cho ra 2 hình tam giác giống nhau.\nBước 2: Ngược lại, ghép 2 hình tam giác đó sát cạnh dài lại sẽ tạo thành hình chữ nhật.\nBước 3: Vậy cần ít nhất 2 hình tam giác."
  },
  {
    "id": "G1_MATH_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giữa học kì 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bé xếp các khối giấy phẳng trên bàn: 3 hình tròn, 4 hình vuông, 2 hình tam giác. Bé lấy đi 1 hình vuông để xếp nhà. Hỏi tổng số hình phẳng còn lại trên bàn là mấy?",
    "options": [
      "8 hình",
      "6 hình",
      "7 hình",
      "9 hình"
    ],
    "correctIndex": 0,
    "hint": "Tính tổng ban đầu trước rồi bớt đi 1.",
    "explanation": "Bước 1: Tổng số hình phẳng ban đầu: 3 + 4 + 2 = 9 hình.\nBước 2: Sau khi lấy đi 1 hình vuông: 9 − 1 = 8 hình.\nBước 3: Trên bàn còn lại 8 hình phẳng."
  },
  {
    "id": "G1_MATH_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 5",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép tính 2 + 1 là bao nhiêu?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 2,
    "hint": "Đếm thêm 1 bắt đầu từ 2.",
    "explanation": "Bước 1: Hiểu phép cộng 2 + 1 là gộp 2 với 1.\nBước 2: Đếm nối tiếp từ 2 thêm 1 bước: 2 → 3.\nBước 3: Vậy 2 + 1 = 3."
  },
  {
    "id": "G1_MATH_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 5",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 1 + 4 = ?",
    "options": [
      "3",
      "5",
      "4",
      "2"
    ],
    "correctIndex": 1,
    "hint": "Đổi chỗ để cộng nhanh hơn: lấy 4 đếm thêm 1.",
    "explanation": "Bước 1: Trong phép cộng, đổi chỗ hai số vẫn cho cùng kết quả: 1 + 4 = 4 + 1.\nBước 2: Đếm thêm 1 từ 4 ta được 5.\nBước 3: Vậy 1 + 4 = 5."
  },
  {
    "id": "G1_MATH_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 5",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phép tính nào cho kết quả bằng 4?",
    "options": [
      "1 + 2",
      "1 + 4",
      "2 + 2",
      "2 + 3"
    ],
    "correctIndex": 2,
    "hint": "Tính nhẩm từng phép cộng ở 4 đáp án rồi chọn phép có tổng bằng 4.",
    "explanation": "Bước 1: Kiểm tra: 1 + 2 = 3, 2 + 3 = 5, 1 + 4 = 5.\nBước 2: Kiểm tra: 2 + 2 = 4 (đúng).\nBước 3: Vậy phép tính cần chọn là 2 + 2."
  },
  {
    "id": "G1_MATH_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 5",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong vườn có 2 cây hoa hồng, mẹ trồng thêm 3 cây hoa cúc. Hỏi trong vườn có tất cả mấy cây hoa?",
    "options": [
      "5 cây hoa",
      "3 cây hoa",
      "2 cây hoa",
      "4 cây hoa"
    ],
    "correctIndex": 0,
    "hint": "Bài toán hỏi 'tất cả', em dùng phép cộng.",
    "explanation": "Bước 1: Xác định phép tính: gộp 2 cây và 3 cây → 2 + 3.\nBước 2: Thực hiện phép tính: 2 + 3 = 5.\nBước 3: Đáp số: 5 cây hoa."
  },
  {
    "id": "G1_MATH_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 5",
    "category": "application",
    "difficulty": "medium",
    "question": "Điền số thích hợp vào chỗ chấm: 3 + ... = 5",
    "options": [
      "4",
      "2",
      "1",
      "3"
    ],
    "correctIndex": 1,
    "hint": "Từ 3 cần đếm thêm mấy để được 5?",
    "explanation": "Bước 1: Đếm tiếp từ 3 đến 5: 4 (1 bước), 5 (2 bước).\nBước 2: Kiểm tra lại: 3 + 2 = 5 (đúng).\nBước 3: Số cần điền là 2."
  },
  {
    "id": "G1_MATH_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 5",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính nhanh: 4 + 0 = ?",
    "options": [
      "0",
      "5",
      "3",
      "4"
    ],
    "correctIndex": 3,
    "hint": "Số nào cộng với 0 cũng bằng chính số đó.",
    "explanation": "Bước 1: Ghi nhớ quy tắc: cộng với 0 nghĩa là không thêm gì cả.\nBước 2: Có 4 thêm 0 thì vẫn bằng 4.\nBước 3: Vậy 4 + 0 = 4."
  },
  {
    "id": "G1_MATH_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 5",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Điền dấu thích hợp vào chỗ chấm: 1 + 3 ... 2 + 2",
    "options": [
      ">",
      "<",
      "=",
      "+"
    ],
    "correctIndex": 2,
    "hint": "Tính kết quả cả hai vế rồi mới so sánh.",
    "explanation": "Bước 1: Tính vế trái: 1 + 3 = 4.\nBước 2: Tính vế phải: 2 + 2 = 4.\nBước 3: Vì 4 = 4 nên ta điền dấu =."
  },
  {
    "id": "G1_MATH_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 5",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai phép cộng nào dưới đây có kết quả BẰNG NHAU?",
    "options": [
      "1 + 3 và 4 + 0",
      "1 + 2 và 2 + 2",
      "2 + 3 và 1 + 3",
      "0 + 5 và 2 + 2"
    ],
    "correctIndex": 0,
    "hint": "Tính tổng của từng phép tính trong mỗi cặp.",
    "explanation": "Bước 1: Kiểm tra 1 + 3 = 4 và 4 + 0 = 4 (cùng bằng 4).\nBước 2: Các cặp khác lệch kết quả: (3 và 4), (5 và 4), (5 và 4).\nBước 3: Chọn cặp 1 + 3 và 4 + 0."
  },
  {
    "id": "G1_MATH_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 5",
    "category": "exam",
    "difficulty": "medium",
    "question": "Dĩa trái có 1 quả dâu, dĩa phải có 2 quả dâu, mẹ đặt thêm vào dĩa trái 2 quả nữa. Tổng cộng hai dĩa có mấy quả dâu?",
    "options": [
      "3 quả dâu",
      "5 quả dâu",
      "4 quả dâu",
      "2 quả dâu"
    ],
    "correctIndex": 1,
    "hint": "Cộng tất cả số dâu ban đầu và số dâu mẹ đặt thêm.",
    "explanation": "Bước 1: Số dâu ban đầu ở hai dĩa: 1 + 2 = 3 quả.\nBước 2: Cộng thêm 2 quả mẹ đặt vào: 3 + 2 = 5 quả.\nBước 3: Tổng cộng hai dĩa có 5 quả dâu."
  },
  {
    "id": "G1_MATH_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 5",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tìm số thích hợp điền vào ô trống sao cho 2 + ? < 5 và ? là số lớn nhất có thể:",
    "options": [
      "2",
      "3",
      "1",
      "0"
    ],
    "correctIndex": 0,
    "hint": "Thử lần lượt ? = 3, 2, 1 xem số lớn nhất nào làm tổng vẫn bé hơn 5.",
    "explanation": "Bước 1: Thử ? = 3: 2 + 3 = 5 (không bé hơn 5, loại).\nBước 2: Thử ? = 2: 2 + 2 = 4 < 5 (thỏa mãn).\nBước 3: Vậy số lớn nhất có thể điền là 2."
  },
  {
    "id": "G1_MATH_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 4 + 3 = ?",
    "options": [
      "5",
      "6",
      "8",
      "7"
    ],
    "correctIndex": 3,
    "hint": "Giơ 4 ngón tay, đếm thêm 3 ngón nữa.",
    "explanation": "Bước 1: Bắt đầu từ số 4, đếm thêm 3 đơn vị.\nBước 2: Đếm lần lượt: 5, 6, 7.\nBước 3: Vậy 4 + 3 = 7."
  },
  {
    "id": "G1_MATH_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép tính 6 + 4 là:",
    "options": [
      "8",
      "7",
      "9",
      "10"
    ],
    "correctIndex": 3,
    "hint": "6 và 4 là cặp số bạn thân gộp lại thành số tròn chục nào?",
    "explanation": "Bước 1: Nhớ cấu tạo số 10: 10 gồm 6 và 4.\nBước 2: Đếm kiểm tra: 6 → 7 → 8 → 9 → 10.\nBước 3: Vậy 6 + 4 = 10."
  },
  {
    "id": "G1_MATH_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 0 + 9 = ?",
    "options": [
      "10",
      "0",
      "9",
      "8"
    ],
    "correctIndex": 2,
    "hint": "Số 0 cộng với bất kỳ số nào cũng cho kết quả là số đó.",
    "explanation": "Bước 1: Áp dụng quy tắc cộng với số 0: 0 + 9 = 9 + 0.\nBước 2: Không thêm vào đơn vị nào nên giá trị giữ nguyên là 9.\nBước 3: Vậy 0 + 9 = 9."
  },
  {
    "id": "G1_MATH_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 10",
    "category": "application",
    "difficulty": "easy",
    "question": "Trên kệ có 5 quyển truyện tranh và 3 quyển truyện cổ tích. Hỏi trên kệ có tất cả mấy quyển truyện?",
    "options": [
      "7 quyển",
      "9 quyển",
      "6 quyển",
      "8 quyển"
    ],
    "correctIndex": 3,
    "hint": "Gộp số truyện tranh và truyện cổ tích bằng phép cộng.",
    "explanation": "Bước 1: Viết phép tính: 5 + 3.\nBước 2: Đếm thêm 3 từ 5: 6, 7, 8 → 5 + 3 = 8.\nBước 3: Trên kệ có tất cả 8 quyển truyện."
  },
  {
    "id": "G1_MATH_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Điền số thích hợp vào chỗ chấm: 7 + ... = 10",
    "options": [
      "3",
      "4",
      "2",
      "5"
    ],
    "correctIndex": 0,
    "hint": "Cặp số nào gộp với 7 để tròn 10?",
    "explanation": "Bước 1: Đếm từ 7 lên 10: 8 (1), 9 (2), 10 (3).\nBước 2: Kiểm tra lại: 7 + 3 = 10 (đúng).\nBước 3: Số cần điền là 3."
  },
  {
    "id": "G1_MATH_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính: 2 + 7 = ?",
    "options": [
      "7",
      "9",
      "8",
      "10"
    ],
    "correctIndex": 1,
    "hint": "Đổi thành 7 + 2 rồi đếm thêm 2 cho nhanh.",
    "explanation": "Bước 1: Đổi chỗ hai số: 2 + 7 = 7 + 2.\nBước 2: Đếm thêm 2 từ 7: 8, 9.\nBước 3: Vậy 2 + 7 = 9."
  },
  {
    "id": "G1_MATH_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 10",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Điền dấu thích hợp vào chỗ chấm: 5 + 4 ... 6 + 2",
    "options": [
      "+",
      "=",
      ">",
      "<"
    ],
    "correctIndex": 2,
    "hint": "Tính tổng ở bên trái và bên phải trước khi điền dấu.",
    "explanation": "Bước 1: Vế trái: 5 + 4 = 9.\nBước 2: Vế phải: 6 + 2 = 8.\nBước 3: Vì 9 > 8 nên điền dấu >."
  },
  {
    "id": "G1_MATH_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 10",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phép cộng nào có kết quả LỚN NHẤT trong các phép tính sau?",
    "options": [
      "2 + 6",
      "4 + 5",
      "1 + 7",
      "3 + 7"
    ],
    "correctIndex": 3,
    "hint": "Tính kết quả cả 4 phép cộng rồi so sánh tìm số lớn nhất.",
    "explanation": "Bước 1: Tính từng phép tính: 3 + 7 = 10, 4 + 5 = 9, 2 + 6 = 8, 1 + 7 = 8.\nBước 2: So sánh: 10 > 9 > 8.\nBước 3: Vậy 3 + 7 có kết quả lớn nhất."
  },
  {
    "id": "G1_MATH_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đội bóng của Nam có 4 bạn mặc áo đỏ và 4 bạn mặc áo xanh. Đội bóng có tất cả mấy bạn?",
    "options": [
      "9 bạn",
      "6 bạn",
      "8 bạn",
      "7 bạn"
    ],
    "correctIndex": 2,
    "hint": "Gộp 4 với 4 bằng phép cộng.",
    "explanation": "Bước 1: Lập phép tính cộng: 4 + 4.\nBước 2: Tính kết quả: 4 + 4 = 8.\nBước 3: Đội bóng có tất cả 8 bạn."
  },
  {
    "id": "G1_MATH_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Phép cộng trong phạm vi 10",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho ba số 3, 5, 2. Hãy cộng tất cả ba số đó lại với nhau:",
    "options": [
      "9",
      "10",
      "8",
      "11"
    ],
    "correctIndex": 1,
    "hint": "Cộng hai số trước rồi cộng tiếp số thứ ba.",
    "explanation": "Bước 1: Lấy 3 + 5 = 8.\nBước 2: Cộng tiếp với 2: 8 + 2 = 10.\nBước 3: Kết quả là 10."
  },
  {
    "id": "G1_MATH_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 5",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 4 − 1 = ?",
    "options": [
      "3",
      "5",
      "2",
      "4"
    ],
    "correctIndex": 0,
    "hint": "Đếm lùi 1 bước từ số 4.",
    "explanation": "Bước 1: Phép trừ 4 − 1 nghĩa là có 4 bớt đi 1.\nBước 2: Đếm lùi 1 từ 4 được 3.\nBước 3: Vậy 4 − 1 = 3."
  },
  {
    "id": "G1_MATH_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 5",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép tính 5 − 2 là:",
    "options": [
      "2",
      "1",
      "4",
      "3"
    ],
    "correctIndex": 3,
    "hint": "Giơ 5 ngón tay, cụp xuống 2 ngón rồi đếm số ngón còn lại.",
    "explanation": "Bước 1: Có 5, bớt đi 2.\nBước 2: Đếm lùi 2 bước từ 5: 4, 3.\nBước 3: Vậy 5 − 2 = 3."
  },
  {
    "id": "G1_MATH_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 5",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 3 − 3 = ?",
    "options": [
      "1",
      "3",
      "2",
      "0"
    ],
    "correctIndex": 3,
    "hint": "Hai số giống nhau trừ đi nhau thì còn lại mấy?",
    "explanation": "Bước 1: Có 3 cái kẹo, ăn hết cả 3 cái.\nBước 2: Số kẹo còn lại là 0.\nBước 3: Vậy 3 − 3 = 0."
  },
  {
    "id": "G1_MATH_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 5",
    "category": "application",
    "difficulty": "easy",
    "question": "Trên cành cây có 5 chiếc lá, gió thổi rụng 1 chiếc lá. Hỏi trên cành còn lại mấy chiếc lá?",
    "options": [
      "6 chiếc lá",
      "4 chiếc lá",
      "2 chiếc lá",
      "3 chiếc lá"
    ],
    "correctIndex": 1,
    "hint": "Bị rụng đi là bớt đi, em dùng phép trừ.",
    "explanation": "Bước 1: Ban đầu có 5 chiếc lá, bớt đi 1 chiếc lá → 5 − 1.\nBước 2: Thực hiện phép trừ: 5 − 1 = 4.\nBước 3: Trên cành còn lại 4 chiếc lá."
  },
  {
    "id": "G1_MATH_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 5",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính: 5 − 0 = ?",
    "options": [
      "5",
      "1",
      "0",
      "4"
    ],
    "correctIndex": 0,
    "hint": "Trừ đi 0 nghĩa là không bớt đi cái nào cả.",
    "explanation": "Bước 1: Một số trừ đi 0 vẫn bằng chính số đó.\nBước 2: Có 5 không bớt đi gì nên vẫn còn nguyên 5.\nBước 3: Vậy 5 − 0 = 5."
  },
  {
    "id": "G1_MATH_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 5",
    "category": "application",
    "difficulty": "medium",
    "question": "Điền số thích hợp vào chỗ chấm: 4 − ... = 2",
    "options": [
      "1",
      "3",
      "2",
      "0"
    ],
    "correctIndex": 2,
    "hint": "Từ 4 phải bớt đi mấy để còn 2?",
    "explanation": "Bước 1: Đếm lùi từ 4 về 2: 3 (1 bước), 2 (2 bước).\nBước 2: Kiểm tra lại: 4 − 2 = 2 (đúng).\nBước 3: Số cần điền là 2."
  },
  {
    "id": "G1_MATH_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 5",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Điền dấu thích hợp vào chỗ chấm: 5 − 3 ... 4 − 1",
    "options": [
      "<",
      ">",
      "−",
      "="
    ],
    "correctIndex": 0,
    "hint": "Tính kết quả từng vế trước khi so sánh.",
    "explanation": "Bước 1: Tính vế trái: 5 − 3 = 2.\nBước 2: Tính vế phải: 4 − 1 = 3.\nBước 3: Vì 2 < 3 nên ta điền dấu <."
  },
  {
    "id": "G1_MATH_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 5",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điền số thích hợp vào ô trống: ? − 2 = 3",
    "options": [
      "1",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 3,
    "hint": "Số nào bớt đi 2 thì còn lại 3? Em có thể gộp 3 và 2 lại.",
    "explanation": "Bước 1: Muốn tìm số ban đầu, gộp phần còn lại (3) với phần đã bớt (2).\nBước 2: Tính 3 + 2 = 5.\nBước 3: Kiểm tra: 5 − 2 = 3 (đúng) → đáp án là 5."
  },
  {
    "id": "G1_MATH_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 5",
    "category": "exam",
    "difficulty": "medium",
    "question": "Bình có 4 quả bóng bay, 2 quả bị bay mất. Hỏi Bình còn lại mấy quả bóng bay?",
    "options": [
      "1 quả",
      "3 quả",
      "6 quả",
      "2 quả"
    ],
    "correctIndex": 3,
    "hint": "Thực hiện phép trừ số bóng ban đầu cho số bóng bay mất.",
    "explanation": "Bước 1: Ban đầu Bình có 4 quả, mất đi 2 quả.\nBước 2: Phép tính: 4 − 2 = 2.\nBước 3: Bình còn lại 2 quả bóng bay."
  },
  {
    "id": "G1_MATH_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 5",
    "category": "exam",
    "difficulty": "hard",
    "question": "Phép trừ nào dưới đây cho kết quả BÉ NHẤT?",
    "options": [
      "5 − 4",
      "4 − 4",
      "5 − 2",
      "3 − 1"
    ],
    "correctIndex": 1,
    "hint": "Tính lần lượt từng phép trừ rồi tìm kết quả nhỏ nhất.",
    "explanation": "Bước 1: Tính: 4 − 4 = 0; 5 − 4 = 1; 3 − 1 = 2; 5 − 2 = 3.\nBước 2: So sánh: 0 < 1 < 2 < 3.\nBước 3: Vậy 4 − 4 cho kết quả bé nhất."
  },
  {
    "id": "G1_MATH_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 8 − 3 = ?",
    "options": [
      "4",
      "7",
      "5",
      "6"
    ],
    "correctIndex": 2,
    "hint": "Đếm lùi 3 bước bắt đầu từ 8.",
    "explanation": "Bước 1: Bắt đầu từ 8, đếm lùi 3 bước: 7, 6, 5.\nBước 2: Kiểm tra bằng phép cộng: 5 + 3 = 8.\nBước 3: Vậy 8 − 3 = 5."
  },
  {
    "id": "G1_MATH_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 10 − 6 = ?",
    "options": [
      "5",
      "3",
      "6",
      "4"
    ],
    "correctIndex": 3,
    "hint": "Giơ đủ 10 ngón tay, cụp 6 ngón xuống xem còn mấy ngón.",
    "explanation": "Bước 1: Nhớ cấu tạo số 10: 10 gồm 6 và 4.\nBước 2: Nên bớt đi 6 từ 10 sẽ còn lại 4.\nBước 3: Vậy 10 − 6 = 4."
  },
  {
    "id": "G1_MATH_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 9 − 0 = ?",
    "options": [
      "0",
      "10",
      "8",
      "9"
    ],
    "correctIndex": 3,
    "hint": "Số nào trừ đi 0 cũng giữ nguyên giá trị.",
    "explanation": "Bước 1: Trừ đi 0 nghĩa là không bớt đi đơn vị nào.\nBước 2: Giá trị ban đầu là 9 không thay đổi.\nBước 3: Vậy 9 − 0 = 9."
  },
  {
    "id": "G1_MATH_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 10",
    "category": "application",
    "difficulty": "easy",
    "question": "Mẹ mua 9 quả trứng gà, mẹ đã dùng 4 quả để làm bánh. Hỏi mẹ còn lại mấy quả trứng gà?",
    "options": [
      "4 quả",
      "3 quả",
      "6 quả",
      "5 quả"
    ],
    "correctIndex": 3,
    "hint": "Dùng phép trừ để tìm số trứng còn lại.",
    "explanation": "Bước 1: Lập phép tính: 9 − 4.\nBước 2: Thực hiện phép trừ: 9 − 4 = 5.\nBước 3: Mẹ còn lại 5 quả trứng gà."
  },
  {
    "id": "G1_MATH_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Điền số thích hợp vào chỗ chấm: 10 − ... = 3",
    "options": [
      "5",
      "8",
      "7",
      "6"
    ],
    "correctIndex": 2,
    "hint": "Số 10 gồm 3 và mấy?",
    "explanation": "Bước 1: Muốn tìm số bị bớt đi, ta lấy 10 − 3 = 7.\nBước 2: Kiểm tra lại: 10 − 7 = 3 (đúng).\nBước 3: Số cần điền là 7."
  },
  {
    "id": "G1_MATH_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính: 7 − 5 = ?",
    "options": [
      "2",
      "4",
      "1",
      "3"
    ],
    "correctIndex": 0,
    "hint": "Em có thể đếm tiến từ 5 lên 7 xem cách nhau mấy đơn vị.",
    "explanation": "Bước 1: Đếm tiến từ 5 lên 7: 6 (1), 7 (2).\nBước 2: Vậy 5 + 2 = 7 → 7 − 5 = 2.\nBước 3: Đáp án là 2."
  },
  {
    "id": "G1_MATH_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 10",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Điền dấu thích hợp vào chỗ chấm: 9 − 4 ... 10 − 5",
    "options": [
      ">",
      "=",
      "<",
      "+"
    ],
    "correctIndex": 1,
    "hint": "Tính từng phép trừ ở hai bên dấu chấm rồi so sánh.",
    "explanation": "Bước 1: Tính vế trái: 9 − 4 = 5.\nBước 2: Tính vế phải: 10 − 5 = 5.\nBước 3: Vì 5 = 5 nên điền dấu =."
  },
  {
    "id": "G1_MATH_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 10",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phép trừ nào dưới đây có kết quả bằng 6?",
    "options": [
      "9 − 2",
      "10 − 5",
      "10 − 4",
      "8 − 3"
    ],
    "correctIndex": 2,
    "hint": "Tính nhanh từng phương án để tìm đúng kết quả bằng 6.",
    "explanation": "Bước 1: Kiểm tra: 9 − 2 = 7; 8 − 3 = 5; 10 − 5 = 5.\nBước 2: Kiểm tra: 10 − 4 = 6 (đúng).\nBước 3: Vậy chọn 10 − 4."
  },
  {
    "id": "G1_MATH_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong hộp có 8 cái bút màu. Minh lấy ra 8 cái để tô tranh. Hỏi trong hộp còn lại mấy cái bút màu?",
    "options": [
      "8 cái",
      "0 cái",
      "2 cái",
      "1 cái"
    ],
    "correctIndex": 1,
    "hint": "Lấy ra hết toàn bộ số bút thì trong hộp còn lại gì?",
    "explanation": "Bước 1: Ban đầu có 8 cái, lấy đi 8 cái.\nBước 2: Phép tính: 8 − 8 = 0.\nBước 3: Trong hộp còn lại 0 cái bút màu."
  },
  {
    "id": "G1_MATH_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phép trừ trong phạm vi 10",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bà hái được 10 quả ổi. Bà biếu hàng xóm 3 quả, phần còn lại để trên bàn. Hỏi số ổi trên bàn nhiều hơn số ổi bà đã biếu mấy quả?",
    "options": [
      "7 quả",
      "4 quả",
      "5 quả",
      "3 quả"
    ],
    "correctIndex": 1,
    "hint": "Tìm số ổi còn lại trên bàn trước, sau đó lấy số đó trừ đi 3.",
    "explanation": "Bước 1: Số ổi còn lại trên bàn: 10 − 3 = 7 quả.\nBước 2: Số ổi trên bàn nhiều hơn số ổi đã biếu: 7 − 3 = 4 quả.\nBước 3: Đáp án đúng là 4 quả."
  },
  {
    "id": "G1_MATH_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Mối quan hệ cộng – trừ phạm vi 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Từ phép cộng 3 + 5 = 8, ta viết được phép trừ nào đúng?",
    "options": [
      "8 − 2 = 6",
      "8 − 4 = 4",
      "8 − 3 = 5",
      "5 − 3 = 2"
    ],
    "correctIndex": 2,
    "hint": "Lấy tổng trừ đi một trong hai số đã cộng sẽ ra số còn lại.",
    "explanation": "Bước 1: Trong 3 + 5 = 8, tổng là 8, hai số hạng là 3 và 5.\nBước 2: Lấy tổng 8 trừ đi 3 ta được số còn lại là 5.\nBước 3: Vậy phép trừ đúng là 8 − 3 = 5."
  },
  {
    "id": "G1_MATH_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Mối quan hệ cộng – trừ phạm vi 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cho ba số 4, 6, 10. Phép tính nào KHÔNG được lập từ bộ ba số này?",
    "options": [
      "4 + 6 = 10",
      "10 − 4 = 6",
      "6 + 4 = 10",
      "10 − 2 = 8"
    ],
    "correctIndex": 3,
    "hint": "Mỗi phép tính chỉ được dùng đúng ba chữ số 4, 6 và 10.",
    "explanation": "Bước 1: Bộ bốn phép tính từ 4, 6, 10 là: 4 + 6 = 10; 6 + 4 = 10; 10 − 4 = 6; 10 − 6 = 4.\nBước 2: Phép tính 10 − 2 = 8 chứa số 2 và 8 không thuộc bộ ba số.\nBước 3: Vậy chọn 10 − 2 = 8."
  },
  {
    "id": "G1_MATH_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Mối quan hệ cộng – trừ phạm vi 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Biết 2 + 7 = 9. Không cần đếm lại, em hãy cho biết 9 − 7 bằng mấy?",
    "options": [
      "7",
      "1",
      "3",
      "2"
    ],
    "correctIndex": 3,
    "hint": "Dùng mối quan hệ ngược lại giữa phép cộng và phép trừ.",
    "explanation": "Bước 1: Từ 2 + 7 = 9, tổng là 9.\nBước 2: Lấy tổng 9 trừ đi 7 thì kết quả chính là số hạng còn lại.\nBước 3: Vậy 9 − 7 = 2."
  },
  {
    "id": "G1_MATH_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Mối quan hệ cộng – trừ phạm vi 10",
    "category": "application",
    "difficulty": "easy",
    "question": "Tìm số thích hợp điền vào chỗ chấm: ... + 4 = 9",
    "options": [
      "6",
      "5",
      "4",
      "3"
    ],
    "correctIndex": 1,
    "hint": "Lấy tổng 9 trừ đi 4.",
    "explanation": "Bước 1: Muốn tìm số còn thiếu trong phép cộng, lấy tổng trừ số đã biết.\nBước 2: Tính 9 − 4 = 5.\nBước 3: Thử lại: 5 + 4 = 9 (đúng) → số cần điền là 5."
  },
  {
    "id": "G1_MATH_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Mối quan hệ cộng – trừ phạm vi 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm số thích hợp điền vào chỗ chấm: ... − 5 = 4",
    "options": [
      "10",
      "9",
      "1",
      "8"
    ],
    "correctIndex": 1,
    "hint": "Lấy kết quả 4 cộng thêm phần đã trừ là 5.",
    "explanation": "Bước 1: Muốn tìm số ban đầu trước khi trừ, lấy 4 + 5.\nBước 2: Tính 4 + 5 = 9.\nBước 3: Kiểm tra lại: 9 − 5 = 4 (đúng) → chọn 9."
  },
  {
    "id": "G1_MATH_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Mối quan hệ cộng – trừ phạm vi 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ ba số 2, 5, 7, lập được tất cả mấy phép tính cộng và trừ khác nhau?",
    "options": [
      "4 phép tính",
      "5 phép tính",
      "3 phép tính",
      "2 phép tính"
    ],
    "correctIndex": 0,
    "hint": "Có 2 phép cộng đổi chỗ và 2 phép trừ tương ứng.",
    "explanation": "Bước 1: Hai phép cộng: 2 + 5 = 7 và 5 + 2 = 7.\nBước 2: Hai phép trừ: 7 − 2 = 5 và 7 − 5 = 2.\nBước 3: Tổng cộng có 4 phép tính."
  },
  {
    "id": "G1_MATH_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Mối quan hệ cộng – trừ phạm vi 10",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Nếu 6 + ? = 10 và ? + ★ = 9 thì ★ bằng số nào?",
    "options": [
      "4",
      "6",
      "5",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Tìm số ? trước, rồi thay vào phép tính thứ hai để tìm ★.",
    "explanation": "Bước 1: Từ 6 + ? = 10 suy ra ? = 10 − 6 = 4.\nBước 2: Thay ? = 4 vào 4 + ★ = 9 suy ra ★ = 9 − 4 = 5.\nBước 3: Vậy ★ = 5."
  },
  {
    "id": "G1_MATH_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Mối quan hệ cộng – trừ phạm vi 10",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biết số đó cộng thêm 3 thì bằng 8. Hỏi số đó trừ đi 2 thì bằng mấy?",
    "options": [
      "6",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 1,
    "hint": "Tìm 'số đó' bằng phép trừ 8 − 3 trước.",
    "explanation": "Bước 1: Tìm số bí ẩn: ? + 3 = 8 → ? = 8 − 3 = 5.\nBước 2: Lấy số đó trừ đi 2: 5 − 2 = 3.\nBước 3: Kết quả là 3."
  },
  {
    "id": "G1_MATH_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Mối quan hệ cộng – trừ phạm vi 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho bộ ba số 5, 5, 10. Hỏi viết được tất cả mấy phép tính cộng và trừ khác nhau?",
    "options": [
      "1 phép tính",
      "3 phép tính",
      "4 phép tính",
      "2 phép tính"
    ],
    "correctIndex": 3,
    "hint": "Vì hai số 5 giống hệt nhau nên đổi chỗ không tạo ra phép tính mới!",
    "explanation": "Bước 1: Phép cộng duy nhất: 5 + 5 = 10.\nBước 2: Phép trừ duy nhất: 10 − 5 = 5.\nBước 3: Vậy chỉ viết được 2 phép tính khác nhau."
  },
  {
    "id": "G1_MATH_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Mối quan hệ cộng – trừ phạm vi 10",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong hai phép tính ? + 4 = 10 và 10 − 4 = ?, cả hai dấu hỏi đều chỉ chung một số. Đó là số nào?",
    "options": [
      "6",
      "5",
      "7",
      "4"
    ],
    "correctIndex": 0,
    "hint": "Tính 10 − 4 để tìm số chung cho cả hai dấu hỏi.",
    "explanation": "Bước 1: Từ 10 − 4 = ? ta tính được ? = 6.\nBước 2: Kiểm tra phép đầu tiên: 6 + 4 = 10 (đúng).\nBước 3: Vậy cả hai dấu hỏi cùng chỉ số 6."
  },
  {
    "id": "G1_MATH_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị biểu thức hai phép tính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 2 + 3 + 4 = ?",
    "options": [
      "9",
      "8",
      "10",
      "7"
    ],
    "correctIndex": 0,
    "hint": "Cộng từ trái sang phải: 2 + 3 trước rồi cộng thêm 4.",
    "explanation": "Bước 1: Thực hiện phép cộng đầu tiên: 2 + 3 = 5.\nBước 2: Lấy kết quả cộng tiếp: 5 + 4 = 9.\nBước 3: Vậy 2 + 3 + 4 = 9."
  },
  {
    "id": "G1_MATH_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị biểu thức hai phép tính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 9 − 3 − 2 = ?",
    "options": [
      "4",
      "5",
      "6",
      "3"
    ],
    "correctIndex": 0,
    "hint": "Trừ lần lượt từ trái sang phải.",
    "explanation": "Bước 1: Thực hiện 9 − 3 = 6.\nBước 2: Lấy 6 trừ tiếp cho 2: 6 − 2 = 4.\nBước 3: Vậy 9 − 3 − 2 = 4."
  },
  {
    "id": "G1_MATH_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị biểu thức hai phép tính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 5 + 4 − 2 = ?",
    "options": [
      "9",
      "7",
      "6",
      "8"
    ],
    "correctIndex": 1,
    "hint": "Làm phép cộng bên trái trước rồi trừ đi 2.",
    "explanation": "Bước 1: Bước tính trái sang phải: 5 + 4 = 9.\nBước 2: Tiếp tục trừ 2: 9 − 2 = 7.\nBước 3: Vậy 5 + 4 − 2 = 7."
  },
  {
    "id": "G1_MATH_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị biểu thức hai phép tính",
    "category": "application",
    "difficulty": "easy",
    "question": "Tính: 8 − 5 + 4 = ?",
    "options": [
      "7",
      "6",
      "3",
      "8"
    ],
    "correctIndex": 0,
    "hint": "Tính 8 − 5 trước rồi cộng 4.",
    "explanation": "Bước 1: Thực hiện phép trừ bên trái: 8 − 5 = 3.\nBước 2: Cộng thêm 4: 3 + 4 = 7.\nBước 3: Vậy 8 − 5 + 4 = 7."
  },
  {
    "id": "G1_MATH_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị biểu thức hai phép tính",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính: 10 − 4 + 2 = ?",
    "options": [
      "6",
      "9",
      "4",
      "8"
    ],
    "correctIndex": 3,
    "hint": "Trừ 4 trước để được 6, sau đó mới cộng 2.",
    "explanation": "Bước 1: Thực hiện từ trái sang phải: 10 − 4 = 6.\nBước 2: Cộng tiếp với 2: 6 + 2 = 8.\nBước 3: Vậy 10 − 4 + 2 = 8."
  },
  {
    "id": "G1_MATH_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị biểu thức hai phép tính",
    "category": "application",
    "difficulty": "medium",
    "question": "Trên xe buýt có 6 hành khách. Tới trạm, 2 người xuống và 4 người lên. Hỏi trên xe bây giờ có mấy hành khách?",
    "options": [
      "10 hành khách",
      "8 hành khách",
      "4 hành khách",
      "6 hành khách"
    ],
    "correctIndex": 1,
    "hint": "Người xuống là trừ (−), người lên là cộng (+).",
    "explanation": "Bước 1: Lập biểu thức: 6 − 2 + 4.\nBước 2: Tính từ trái sang phải: 6 − 2 = 4, rồi 4 + 4 = 8.\nBước 3: Trên xe bây giờ có 8 hành khách."
  },
  {
    "id": "G1_MATH_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị biểu thức hai phép tính",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Điền dấu thích hợp vào chỗ chấm: 3 + 5 − 2 ... 10 − 4 + 1",
    "options": [
      ">",
      "=",
      "+",
      "<"
    ],
    "correctIndex": 3,
    "hint": "Tính từng biểu thức ở mỗi bên rồi so sánh hai số kết quả.",
    "explanation": "Bước 1: Vế trái: 3 + 5 − 2 = 8 − 2 = 6.\nBước 2: Vế phải: 10 − 4 + 1 = 6 + 1 = 7.\nBước 3: Vì 6 < 7 nên điền dấu <."
  },
  {
    "id": "G1_MATH_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị biểu thức hai phép tính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điền số thích hợp vào ô trống: 4 + ? − 3 = 6",
    "options": [
      "7",
      "4",
      "6",
      "5"
    ],
    "correctIndex": 3,
    "hint": "Nghĩ ngược lại: số nào trừ 3 thì bằng 6? Rồi tìm số cộng với 4 ra số đó.",
    "explanation": "Bước 1: Đặt cả cụm (4 + ?) là một số: số đó − 3 = 6 → 4 + ? = 6 + 3 = 9.\nBước 2: Tìm số ?: 9 − 4 = 5.\nBước 3: Kiểm tra lại: 4 + 5 − 3 = 9 − 3 = 6 (đúng) → chọn 5."
  },
  {
    "id": "G1_MATH_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị biểu thức hai phép tính",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tính nhanh biểu thức: 7 + 0 − 0 + 2 = ?",
    "options": [
      "8",
      "9",
      "10",
      "7"
    ],
    "correctIndex": 1,
    "hint": "Cộng hay trừ 0 không làm thay đổi giá trị.",
    "explanation": "Bước 1: 7 + 0 = 7; 7 − 0 = 7.\nBước 2: Lấy 7 cộng thêm 2: 7 + 2 = 9.\nBước 3: Kết quả là 9."
  },
  {
    "id": "G1_MATH_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị biểu thức hai phép tính",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cần điền hai dấu nào lần lượt vào hai chỗ chấm để được phép tính đúng: 6 ... 3 ... 2 = 5?",
    "options": [
      "+ và +",
      "− và −",
      "− và +",
      "+ và −"
    ],
    "correctIndex": 2,
    "hint": "Thử lần lượt từng cặp dấu vào 6 ... 3 ... 2 xem cặp nào ra 5.",
    "explanation": "Bước 1: Thử (+, +): 6 + 3 + 2 = 11 (sai); (−, −): 6 − 3 − 2 = 1 (sai); (+, −): 6 + 3 − 2 = 7 (sai).\nBước 2: Thử (−, +): 6 − 3 + 2 = 3 + 2 = 5 (đúng).\nBước 3: Đáp án là − và +."
  },
  {
    "id": "G1_MATH_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Con xúc xắc (quân súc sắc) và khối rubik 3 tầng có dạng hình khối gì?",
    "options": [
      "Hình vuông phẳng",
      "Khối lập phương",
      "Khối hộp chữ nhật",
      "Hình tròn"
    ],
    "correctIndex": 1,
    "hint": "Đồ vật này có 6 mặt phẳng đều là hình vuông bằng nhau.",
    "explanation": "Bước 1: Quan sát 6 mặt của con xúc xắc và khối rubik: cả 6 mặt đều là hình vuông bằng nhau.\nBước 2: Hình khối có 6 mặt đều là hình vuông bằng nhau là khối lập phương.\nBước 3: Vậy đáp án là khối lập phương."
  },
  {
    "id": "G1_MATH_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hộp sữa tươi hình chữ nhật, quyển sách giáo khoa và viên gạch xây nhà có dạng hình khối gì?",
    "options": [
      "Hình chữ nhật phẳng",
      "Khối hộp chữ nhật",
      "Hình tam giác",
      "Khối lập phương"
    ],
    "correctIndex": 1,
    "hint": "Chúng có các mặt là hình chữ nhật và có bề dày rõ rệt.",
    "explanation": "Bước 1: Hộp sữa, quyển sách và viên gạch có dạng không gian 3 chiều gồm 6 mặt phẳng.\nBước 2: Các mặt đối diện bằng nhau và có dạng hình chữ nhật.\nBước 3: Vậy chúng đều có dạng khối hộp chữ nhật."
  },
  {
    "id": "G1_MATH_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mỗi khối lập phương có tất cả mấy mặt phẳng?",
    "options": [
      "6 mặt",
      "5 mặt",
      "4 mặt",
      "8 mặt"
    ],
    "correctIndex": 0,
    "hint": "Đếm mặt trên, dưới, trước, sau, trái và phải của con xúc xắc.",
    "explanation": "Bước 1: Gồm 2 mặt (trên, dưới), 2 mặt (trước, sau) và 2 mặt (trái, phải).\nBước 2: Tính tổng: 2 + 2 + 2 = 6 mặt.\nBước 3: Vậy khối lập phương có 6 mặt phẳng."
  },
  {
    "id": "G1_MATH_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "application",
    "difficulty": "easy",
    "question": "Chiếc hộp đựng giày thường có dạng hình khối nào?",
    "options": [
      "Hình tròn",
      "Khối hộp chữ nhật",
      "Hình tam giác",
      "Khối lập phương"
    ],
    "correctIndex": 1,
    "hint": "Chiều dài hộp giày thường lớn hơn chiều rộng và chiều cao.",
    "explanation": "Bước 1: Hộp đựng giày có chiều dài lớn hơn chiều rộng nên các mặt không phải hình vuông bằng nhau.\nBước 2: Các mặt của hộp giày là hình chữ nhật.\nBước 3: Do đó hộp giày có dạng khối hộp chữ nhật."
  },
  {
    "id": "G1_MATH_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "application",
    "difficulty": "medium",
    "question": "Khác biệt chính giữa khối lập phương và khối hộp chữ nhật là gì?",
    "options": [
      "Khối hộp chữ nhật chỉ có 4 mặt",
      "Khối lập phương có nhiều mặt hơn",
      "Khối lập phương có tất cả 6 mặt đều là hình vuông bằng nhau",
      "Khối lập phương không xếp chồng được"
    ],
    "correctIndex": 2,
    "hint": "Cả hai đều có 6 mặt, hãy chú ý hình dạng các mặt.",
    "explanation": "Bước 1: Cả khối lập phương và khối hộp chữ nhật đều có 6 mặt và xếp chồng lên nhau được.\nBước 2: Điểm khác biệt: khối lập phương có cả 6 mặt đều là hình vuông bằng nhau.\nBước 3: Đáp án đúng là khẳng định đầu tiên."
  },
  {
    "id": "G1_MATH_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "application",
    "difficulty": "medium",
    "question": "Vật nào dưới đây CÓ DẠNG khối lập phương?",
    "options": [
      "Hộp quà hình vuông đều các mặt",
      "Hộp bút dài",
      "Viên phấn viết bảng",
      "Cái bát ăn cơm"
    ],
    "correctIndex": 0,
    "hint": "Chọn đồ vật có chiều dài, rộng và cao bằng nhau.",
    "explanation": "Bước 1: Hộp bút dài có dạng khối hộp chữ nhật; bát và viên phấn không có 6 mặt vuông.\nBước 2: Hộp quà có cả 6 mặt đều là hình vuông bằng nhau chính là khối lập phương.\nBước 3: Vậy chọn hộp quà hình vuông đều các mặt."
  },
  {
    "id": "G1_MATH_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Bé xếp 2 khối lập phương bằng nhau đặt sát cạnh nhau thành 1 hàng ngang. Hình khối mới tạo thành là gì?",
    "options": [
      "Khối lập phương lớn hơn",
      "Hình vuông phẳng",
      "Khối hộp chữ nhật",
      "Hình chữ nhật phẳng"
    ],
    "correctIndex": 2,
    "hint": "Chiều dài bây giờ gấp đôi chiều rộng và chiều cao.",
    "explanation": "Bước 1: Khi đặt sát 2 khối lập phương bằng nhau theo hàng ngang, chiều cao và chiều rộng giữ nguyên.\nBước 2: Chiều dài tăng gấp đôi so với ban đầu.\nBước 3: Hình khối mới có 4 mặt hình chữ nhật và 2 mặt hình vuông → là khối hộp chữ nhật."
  },
  {
    "id": "G1_MATH_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cần ít nhất bao nhiêu khối lập phương nhỏ bằng nhau để ghép thành một khối lập phương LỚN hơn?",
    "options": [
      "8 khối",
      "4 khối",
      "2 khối",
      "6 khối"
    ],
    "correctIndex": 0,
    "hint": "Cần xếp 2 tầng, mỗi tầng có 4 khối (2 hàng × 2 cột).",
    "explanation": "Bước 1: Tầng dưới xếp vuông 2 hàng, mỗi hàng 2 khối → 2 + 2 = 4 khối.\nBước 2: Tầng trên xếp y hệt tầng dưới → thêm 4 khối.\nBước 3: Tổng cộng cần 4 + 4 = 8 khối lập phương nhỏ."
  },
  {
    "id": "G1_MATH_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi đặt một khối lập phương đứng yên trên mặt bàn phẳng và nhìn thẳng vào 1 mặt của nó, em thấy mặt đó có dạng hình gì?",
    "options": [
      "Hình vuông",
      "Hình tam giác",
      "Hình chữ nhật dài",
      "Hình tròn"
    ],
    "correctIndex": 0,
    "hint": "Mọi mặt của khối lập phương đều giống nhau.",
    "explanation": "Bước 1: Khối lập phương gồm 6 mặt bằng nhau.\nBước 2: Mỗi mặt của nó là một hình vuông.\nBước 3: Vậy khi nhìn thẳng vào 1 mặt ta thấy hình vuông."
  },
  {
    "id": "G1_MATH_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trên bàn có 3 khối lập phương và 5 khối hộp chữ nhật. Em cất đi 2 khối hộp chữ nhật. Hỏi số khối hộp chữ nhật còn lại bằng số khối lập phương không?",
    "options": [
      "Không còn khối nào",
      "Không bằng, lập phương nhiều hơn",
      "Không bằng, hộp chữ nhật nhiều hơn",
      "Bằng nhau (cùng có 3 khối)"
    ],
    "correctIndex": 3,
    "hint": "Tính số khối hộp chữ nhật còn lại sau khi cất đi 2 khối.",
    "explanation": "Bước 1: Số khối hộp chữ nhật còn lại: 5 − 2 = 3 khối.\nBước 2: Số khối lập phương trên bàn vẫn là 3 khối.\nBước 3: Vì 3 = 3 nên hai loại bằng nhau (cùng có 3 khối)."
  },
  {
    "id": "G1_MATH_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Bài toán có lời văn phạm vi 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tổ Một có 4 bạn nam và 5 bạn nữ. Hỏi tổ Một có tất cả bao nhiêu bạn?",
    "options": [
      "9 bạn",
      "8 bạn",
      "1 bạn",
      "10 bạn"
    ],
    "correctIndex": 0,
    "hint": "Từ 'tất cả' gợi ý em thực hiện phép cộng.",
    "explanation": "Bước 1: Viết phép tính: 4 + 5.\nBước 2: Thực hiện cộng: 4 + 5 = 9.\nBước 3: Đáp số: 9 bạn."
  },
  {
    "id": "G1_MATH_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Bài toán có lời văn phạm vi 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trên sân có 7 con gà, 2 con chạy vào chuồng. Hỏi trên sân còn lại mấy con gà?",
    "options": [
      "9 con gà",
      "4 con gà",
      "5 con gà",
      "6 con gà"
    ],
    "correctIndex": 2,
    "hint": "Từ 'còn lại' sau khi chạy đi gợi ý dùng phép trừ.",
    "explanation": "Bước 1: Viết phép tính: 7 − 2.\nBước 2: Thực hiện trừ: 7 − 2 = 5.\nBước 3: Đáp số: 5 con gà."
  },
  {
    "id": "G1_MATH_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Bài toán có lời văn phạm vi 10",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hà gấp được 6 chiếc thuyền giấy, chị gấp thêm cho Hà 3 chiếc nữa. Hỏi Hà có tất cả mấy chiếc thuyền giấy?",
    "options": [
      "8 chiếc",
      "3 chiếc",
      "9 chiếc",
      "10 chiếc"
    ],
    "correctIndex": 2,
    "hint": "Gấp thêm nghĩa là thêm vào, em dùng phép cộng.",
    "explanation": "Bước 1: Viết phép tính: 6 + 3.\nBước 2: Thực hiện cộng: 6 + 3 = 9.\nBước 3: Đáp số: 9 chiếc thuyền giấy."
  },
  {
    "id": "G1_MATH_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Bài toán có lời văn phạm vi 10",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong hồ có 10 con cá vàng. Bác An vớt ra 4 con cá. Hỏi trong hồ còn lại mấy con cá vàng?",
    "options": [
      "6 con cá",
      "5 con cá",
      "4 con cá",
      "7 con cá"
    ],
    "correctIndex": 0,
    "hint": "Lấy số cá ban đầu trừ đi số cá đã vớt ra.",
    "explanation": "Bước 1: Viết phép tính: 10 − 4.\nBước 2: Thực hiện trừ: 10 − 4 = 6.\nBước 3: Đáp số: 6 con cá vàng."
  },
  {
    "id": "G1_MATH_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Bài toán có lời văn phạm vi 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Nam có 5 viên bi, Tú cho Nam thêm 5 viên bi nữa. Hỏi bây giờ Nam có tất cả mấy viên bi?",
    "options": [
      "9 viên bi",
      "0 viên bi",
      "8 viên bi",
      "10 viên bi"
    ],
    "correctIndex": 3,
    "hint": "Cộng số bi Nam có ban đầu với số bi Tú cho thêm.",
    "explanation": "Bước 1: Lập phép tính cộng: 5 + 5.\nBước 2: Tính kết quả: 5 + 5 = 10.\nBước 3: Bây giờ Nam có 10 viên bi."
  },
  {
    "id": "G1_MATH_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Bài toán có lời văn phạm vi 10",
    "category": "application",
    "difficulty": "medium",
    "question": "Lan có 8 bông hoa, Lan tặng cô giáo 3 bông, tặng mẹ 2 bông. Hỏi Lan còn lại mấy bông hoa?",
    "options": [
      "2 bông hoa",
      "3 bông hoa",
      "4 bông hoa",
      "5 bông hoa"
    ],
    "correctIndex": 1,
    "hint": "Trừ lần lượt số hoa tặng cô giáo và số hoa tặng mẹ.",
    "explanation": "Bước 1: Sau khi tặng cô giáo: 8 − 3 = 5 bông.\nBước 2: Sau khi tặng mẹ: 5 − 2 = 3 bông.\nBước 3: Lan còn lại 3 bông hoa."
  },
  {
    "id": "G1_MATH_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Bài toán có lời văn phạm vi 10",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Bình có 7 cái nhãn vở. Bình cho em gái một số nhãn vở thì Bình còn lại 4 cái. Hỏi Bình đã cho em gái mấy cái nhãn vở?",
    "options": [
      "5 cái",
      "3 cái",
      "2 cái",
      "4 cái"
    ],
    "correctIndex": 1,
    "hint": "Lấy số ban đầu trừ đi số còn lại để tìm số đã cho.",
    "explanation": "Bước 1: Lập phép tính: 7 − ? = 4.\nBước 2: Số đã cho đi là: 7 − 4 = 3.\nBước 3: Bình đã cho em gái 3 cái nhãn vở."
  },
  {
    "id": "G1_MATH_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Bài toán có lời văn phạm vi 10",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trên bàn có một số quả quýt. Mẹ đặt thêm 4 quả nữa thì đếm được tất cả 9 quả. Hỏi lúc đầu trên bàn có mấy quả quýt?",
    "options": [
      "13 quả quýt",
      "6 quả quýt",
      "5 quả quýt",
      "4 quả quýt"
    ],
    "correctIndex": 2,
    "hint": "Lấy tổng 9 quả trừ đi 4 quả mẹ mới đặt thêm.",
    "explanation": "Bước 1: Ta có mối quan hệ: ? + 4 = 9.\nBước 2: Lúc đầu có: 9 − 4 = 5 quả quýt.\nBước 3: Kiểm tra: 5 + 4 = 9 (đúng)."
  },
  {
    "id": "G1_MATH_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Bài toán có lời văn phạm vi 10",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đội văn nghệ có 3 bạn hát, 4 bạn múa và 2 bạn đánh đàn. Hỏi đội văn nghệ có tất cả bao nhiêu bạn?",
    "options": [
      "9 bạn",
      "7 bạn",
      "8 bạn",
      "10 bạn"
    ],
    "correctIndex": 0,
    "hint": "Cộng cả ba nhóm bạn lại với nhau.",
    "explanation": "Bước 1: Tính 3 + 4 = 7 bạn.\nBước 2: Cộng thêm 2 bạn đánh đàn: 7 + 2 = 9 bạn.\nBước 3: Đội văn nghệ có tất cả 9 bạn."
  },
  {
    "id": "G1_MATH_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Bài toán có lời văn phạm vi 10",
    "category": "exam",
    "difficulty": "hard",
    "question": "Anh có 8 viên kẹo, anh cho em 2 viên thì lúc này số kẹo của hai anh em bằng nhau. Hỏi lúc đầu em có mấy viên kẹo?",
    "options": [
      "2 viên kẹo",
      "5 viên kẹo",
      "4 viên kẹo",
      "6 viên kẹo"
    ],
    "correctIndex": 2,
    "hint": "Tìm số kẹo của anh sau khi cho em trước, đó cũng là số kẹo của em sau khi nhận!",
    "explanation": "Bước 1: Sau khi cho em, anh còn lại: 8 − 2 = 6 viên kẹo.\nBước 2: Vì lúc đó hai anh em bằng nhau nên em cũng có 6 viên (đã gồm 2 viên anh cho).\nBước 3: Lúc đầu em có: 6 − 2 = 4 viên kẹo."
  },
  {
    "id": "G1_MATH_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập cuối học kì 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 6 + 3 = ?",
    "options": [
      "7",
      "9",
      "10",
      "8"
    ],
    "correctIndex": 1,
    "hint": "Đếm thêm 3 bước bắt đầu từ 6.",
    "explanation": "Bước 1: Từ 6 đếm tiếp 3 đơn vị: 7, 8, 9.\nBước 2: Ta có 6 + 3 = 9.\nBước 3: Chọn đáp án 9."
  },
  {
    "id": "G1_MATH_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập cuối học kì 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 10 − 7 = ?",
    "options": [
      "5",
      "3",
      "2",
      "4"
    ],
    "correctIndex": 1,
    "hint": "Nhớ cặp số tạo thành 10: 7 đi với mấy?",
    "explanation": "Bước 1: Vì 7 + 3 = 10 nên 10 − 7 = 3.\nBước 2: Kiểm tra bằng đếm lùi: 10 → 3.\nBước 3: Đáp án là 3."
  },
  {
    "id": "G1_MATH_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập cuối học kì 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các đồ vật sau, đồ vật nào có dạng khối lập phương?",
    "options": [
      "Mảnh giấy tam giác",
      "Cái bánh xe đạp",
      "Con xúc xắc",
      "Quyển vở học sinh"
    ],
    "correctIndex": 2,
    "hint": "Tìm đồ vật có 6 mặt phẳng đều là hình vuông bằng nhau.",
    "explanation": "Bước 1: Quyển vở là khối hộp chữ nhật; bánh xe là hình tròn; mảnh giấy là hình tam giác.\nBước 2: Con xúc xắc có 6 mặt vuông bằng nhau → là khối lập phương.\nBước 3: Đáp án đúng là con xúc xắc."
  },
  {
    "id": "G1_MATH_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập cuối học kì 1",
    "category": "application",
    "difficulty": "easy",
    "question": "Tính giá trị biểu thức: 9 − 4 + 3 = ?",
    "options": [
      "8",
      "6",
      "9",
      "7"
    ],
    "correctIndex": 0,
    "hint": "Làm lần lượt từ trái sang phải.",
    "explanation": "Bước 1: Tính 9 − 4 = 5.\nBước 2: Lấy 5 + 3 = 8.\nBước 3: Kết quả là 8."
  },
  {
    "id": "G1_MATH_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập cuối học kì 1",
    "category": "application",
    "difficulty": "medium",
    "question": "Điền dấu thích hợp vào chỗ chấm: 8 − 2 ... 4 + 3",
    "options": [
      "=",
      ">",
      "<",
      "+"
    ],
    "correctIndex": 2,
    "hint": "Tính kết quả cả hai phép tính trước rồi mới so sánh.",
    "explanation": "Bước 1: Vế trái: 8 − 2 = 6.\nBước 2: Vế phải: 4 + 3 = 7.\nBước 3: Vì 6 < 7 nên điền dấu <."
  },
  {
    "id": "G1_MATH_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập cuối học kì 1",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm số thích hợp điền vào chỗ chấm: 3 + ... = 10",
    "options": [
      "5",
      "8",
      "6",
      "7"
    ],
    "correctIndex": 3,
    "hint": "Lấy 10 trừ đi 3.",
    "explanation": "Bước 1: Ta có 10 − 3 = 7.\nBước 2: Thử lại: 3 + 7 = 10 (đúng).\nBước 3: Số cần điền là 7."
  },
  {
    "id": "G1_MATH_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập cuối học kì 1",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Nhà Mai nuôi 5 con vịt trắng và 4 con vịt khoang. Mẹ bán đi 3 con vịt. Hỏi nhà Mai còn lại mấy con vịt?",
    "options": [
      "6 con vịt",
      "7 con vịt",
      "5 con vịt",
      "8 con vịt"
    ],
    "correctIndex": 0,
    "hint": "Tính tổng số vịt ban đầu trước rồi trừ số vịt đã bán.",
    "explanation": "Bước 1: Tổng số vịt ban đầu: 5 + 4 = 9 con.\nBước 2: Số vịt còn lại sau khi bán: 9 − 3 = 6 con.\nBước 3: Đáp số: 6 con vịt."
  },
  {
    "id": "G1_MATH_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập cuối học kì 1",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm số lớn nhất có thể điền vào chỗ chấm để: 9 − ... > 4",
    "options": [
      "3",
      "6",
      "5",
      "4"
    ],
    "correctIndex": 3,
    "hint": "Thử lần lượt số 5, 4, 3 vào chỗ chấm.",
    "explanation": "Bước 1: Thử số 5: 9 − 5 = 4 (không lớn hơn 4, loại).\nBước 2: Thử số 4: 9 − 4 = 5 > 4 (đúng).\nBước 3: Vậy số lớn nhất có thể điền là 4."
  },
  {
    "id": "G1_MATH_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập cuối học kì 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong các số 10, 4, 7, 1, 8, hiệu của số lớn nhất và số bé nhất là:",
    "options": [
      "9",
      "8",
      "10",
      "7"
    ],
    "correctIndex": 0,
    "hint": "Tìm số lớn nhất và số bé nhất trong dãy rồi trừ nhau.",
    "explanation": "Bước 1: Số lớn nhất là 10, số bé nhất là 1.\nBước 2: Hiệu giữa chúng: 10 − 1 = 9.\nBước 3: Đáp án là 9."
  },
  {
    "id": "G1_MATH_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập cuối học kì 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bé xếp một tháp đồ chơi gồm 2 khối hộp chữ nhật ở dưới, 3 khối lập phương ở giữa và 1 khối lập phương ở trên cùng. Hỏi tháp có tất cả mấy khối lập phương?",
    "options": [
      "5 khối",
      "3 khối",
      "6 khối",
      "4 khối"
    ],
    "correctIndex": 3,
    "hint": "Đọc kỹ câu hỏi: chỉ đếm khối LẬP PHƯƠNG thôi nhé!",
    "explanation": "Bước 1: Phần giữa có 3 khối lập phương, phần trên cùng có 1 khối lập phương.\nBước 2: Không tính 2 khối hộp chữ nhật ở dưới.\nBước 3: Tổng số khối lập phương: 3 + 1 = 4 khối."
  },
  {
    "id": "G1_MATH_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 11 đến 15",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số gồm 1 chục và 2 đơn vị là số nào?",
    "options": [
      "21",
      "12",
      "11",
      "13"
    ],
    "correctIndex": 1,
    "hint": "1 chục là 10, gộp thêm 2 đơn vị.",
    "explanation": "Bước 1: 1 chục bằng 10.\nBước 2: Gộp 10 với 2 đơn vị: 10 + 2 = 12.\nBước 3: Vậy số đó là 12."
  },
  {
    "id": "G1_MATH_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 11 đến 15",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số 14 được đọc bằng chữ là gì?",
    "options": [
      "Bốn mươi mốt",
      "Mười năm",
      "Mười ba",
      "Mười bốn"
    ],
    "correctIndex": 3,
    "hint": "Chữ số 1 ở hàng chục đọc là 'mười', chữ số 4 đọc là 'bốn'.",
    "explanation": "Bước 1: Số 14 gồm 1 chục và 4 đơn vị.\nBước 2: Đọc hàng chục là 'mười', hàng đơn vị là 'bốn'.\nBước 3: Cách đọc đúng là 'Mười bốn'."
  },
  {
    "id": "G1_MATH_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 11 đến 15",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số 15 gồm mấy chục và mấy đơn vị?",
    "options": [
      "5 chục và 1 đơn vị",
      "1 chục và 4 đơn vị",
      "2 chục và 5 đơn vị",
      "1 chục và 5 đơn vị"
    ],
    "correctIndex": 3,
    "hint": "Chữ số bên trái chỉ số chục, chữ số bên phải chỉ số đơn vị.",
    "explanation": "Bước 1: Số 15 có chữ số 1 đứng trước (hàng chục) và chữ số 5 đứng sau (hàng đơn vị).\nBước 2: Phân tích: 15 = 10 + 5.\nBước 3: Vậy 15 gồm 1 chục và 5 đơn vị."
  },
  {
    "id": "G1_MATH_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 11 đến 15",
    "category": "application",
    "difficulty": "easy",
    "question": "Số nào đứng liền sau số 12?",
    "options": [
      "11",
      "13",
      "14",
      "15"
    ],
    "correctIndex": 1,
    "hint": "Đếm nối tiếp: 10, 11, 12, ...",
    "explanation": "Bước 1: Số liền sau lớn hơn số đã cho đúng 1 đơn vị.\nBước 2: Tính 12 + 1 = 13.\nBước 3: Vậy số liền sau số 12 là 13."
  },
  {
    "id": "G1_MATH_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 11 đến 15",
    "category": "application",
    "difficulty": "medium",
    "question": "Một bó có 10 que tính và bên ngoài có thêm 1 que tính rời. Hỏi có tất cả bao nhiêu que tính?",
    "options": [
      "20 que tính",
      "10 que tính",
      "11 que tính",
      "12 que tính"
    ],
    "correctIndex": 2,
    "hint": "1 bó chục là 10 que tính, cộng thêm 1 que rời.",
    "explanation": "Bước 1: 1 bó chục tương ứng 10 que tính.\nBước 2: Cộng thêm 1 que tính rời: 10 + 1 = 11.\nBước 3: Có tất cả 11 que tính."
  },
  {
    "id": "G1_MATH_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 11 đến 15",
    "category": "application",
    "difficulty": "medium",
    "question": "Điền số còn thiếu vào dãy đếm xuôi: 11, ?, 13, 14, ?",
    "options": [
      "12 và 15",
      "12 và 16",
      "10 và 15",
      "11 và 15"
    ],
    "correctIndex": 0,
    "hint": "Mỗi số đứng sau lớn hơn số đứng trước đúng 1 đơn vị.",
    "explanation": "Bước 1: Số đứng giữa 11 và 13 là 11 + 1 = 12.\nBước 2: Số đứng sau 14 là 14 + 1 = 15.\nBước 3: Dãy hoàn chỉnh: 11, 12, 13, 14, 15."
  },
  {
    "id": "G1_MATH_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 11 đến 15",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Chữ số 5 trong số 15 có giá trị là bao nhiêu?",
    "options": [
      "5 đơn vị",
      "1 chục",
      "15 đơn vị",
      "5 chục"
    ],
    "correctIndex": 0,
    "hint": "Xem chữ số 5 đang đứng ở hàng nào (bên trái hay bên phải).",
    "explanation": "Bước 1: Trong số có hai chữ số, bên trái là hàng chục, bên phải là hàng đơn vị.\nBước 2: Chữ số 5 đứng ở bên phải nên thuộc hàng đơn vị.\nBước 3: Giá trị của chữ số 5 là 5 đơn vị."
  },
  {
    "id": "G1_MATH_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 11 đến 15",
    "category": "advanced",
    "difficulty": "hard",
    "question": "An viết đúng số 'mười lăm'. Hỏi An đã viết số nào?",
    "options": [
      "14",
      "105",
      "15",
      "51"
    ],
    "correctIndex": 2,
    "hint": "Chú ý cách đọc đặc biệt của số 5 đứng sau 'mười': đọc là 'lăm'.",
    "explanation": "Bước 1: Tiếng 'mười' chỉ 1 chục (10).\nBước 2: Tiếng 'lăm' sau 'mười' chỉ 5 đơn vị.\nBước 3: Ghép lại: 10 + 5 = 15."
  },
  {
    "id": "G1_MATH_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 11 đến 15",
    "category": "exam",
    "difficulty": "medium",
    "question": "Số nào nằm liền trước số 14?",
    "options": [
      "15",
      "11",
      "12",
      "13"
    ],
    "correctIndex": 3,
    "hint": "Trừ đi 1 đơn vị từ số 14.",
    "explanation": "Bước 1: Số liền trước bé hơn số đã cho đúng 1 đơn vị.\nBước 2: Tính 14 − 1 = 13.\nBước 3: Đáp án là 13."
  },
  {
    "id": "G1_MATH_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 11 đến 15",
    "category": "exam",
    "difficulty": "hard",
    "question": "Minh có 1 chục viên bi xanh và 3 viên bi đỏ. Hỏi Minh có tất cả bao nhiêu viên bi?",
    "options": [
      "14 viên bi",
      "13 viên bi",
      "31 viên bi",
      "4 viên bi"
    ],
    "correctIndex": 1,
    "hint": "Đổi 1 chục thành 10 rồi cộng thêm 3.",
    "explanation": "Bước 1: Đổi đơn vị: 1 chục = 10 viên bi xanh.\nBước 2: Tổng số bi: 10 + 3 = 13 viên bi.\nBước 3: Đáp số: 13 viên bi."
  },
  {
    "id": "G1_MATH_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 16 đến 20",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số gồm 1 chục và 7 đơn vị là số nào?",
    "options": [
      "18",
      "71",
      "17",
      "16"
    ],
    "correctIndex": 2,
    "hint": "1 chục là 10, thêm 7 đơn vị.",
    "explanation": "Bước 1: 1 chục = 10.\nBước 2: Cộng thêm 7 đơn vị: 10 + 7 = 17.\nBước 3: Số cần tìm là 17."
  },
  {
    "id": "G1_MATH_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 16 đến 20",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số 20 gồm mấy chục và mấy đơn vị?",
    "options": [
      "2 chục và 0 đơn vị",
      "2 chục và 2 đơn vị",
      "0 chục và 2 đơn vị",
      "1 chục và 0 đơn vị"
    ],
    "correctIndex": 0,
    "hint": "Hai bó chục que tính ghép lại được số nào?",
    "explanation": "Bước 1: Chữ số 2 đứng ở hàng chục → 2 chục (tức là 20).\nBước 2: Chữ số 0 đứng ở hàng đơn vị → 0 đơn vị.\nBước 3: Vậy 20 gồm 2 chục và 0 đơn vị."
  },
  {
    "id": "G1_MATH_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 16 đến 20",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số 19 đọc là gì?",
    "options": [
      "Chín mươi",
      "Mười chín",
      "Mười tám",
      "Hai mươi"
    ],
    "correctIndex": 1,
    "hint": "Hàng chục là 1 đọc là 'mười', hàng đơn vị là 9.",
    "explanation": "Bước 1: 19 = 10 + 9.\nBước 2: Đọc phần chục 'mười' ghép phần đơn vị 'chín'.\nBước 3: Cách đọc đúng là 'Mười chín'."
  },
  {
    "id": "G1_MATH_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 16 đến 20",
    "category": "application",
    "difficulty": "easy",
    "question": "Đếm ngược từ 20 về 16 thì ta có dãy số nào đúng?",
    "options": [
      "20, 19, 18, 17, 16",
      "20, 18, 19, 17, 16",
      "16, 17, 18, 19, 20",
      "20, 19, 17, 18, 16"
    ],
    "correctIndex": 0,
    "hint": "Mỗi số đứng sau giảm đi 1 đơn vị.",
    "explanation": "Bước 1: Bắt đầu từ 20, lần lượt trừ 1: 20 → 19 → 18 → 17 → 16.\nBước 2: Kiểm tra hiệu từng cặp liền kề đều là 1.\nBước 3: Dãy đúng là 20, 19, 18, 17, 16."
  },
  {
    "id": "G1_MATH_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 16 đến 20",
    "category": "application",
    "difficulty": "medium",
    "question": "Hộp bút chì màu có 1 chục cây màu đậm và 8 cây màu nhạt. Hỏi cả hộp có bao nhiêu cây bút chì màu?",
    "options": [
      "18 cây",
      "19 cây",
      "16 cây",
      "9 cây"
    ],
    "correctIndex": 0,
    "hint": "1 chục cây là 10 cây, cộng thêm 8 cây.",
    "explanation": "Bước 1: Đổi 1 chục = 10 cây bút chì màu đậm.\nBước 2: Tính tổng: 10 + 8 = 18 cây.\nBước 3: Cả hộp có 18 cây bút chì màu."
  },
  {
    "id": "G1_MATH_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 16 đến 20",
    "category": "application",
    "difficulty": "medium",
    "question": "Số nào đứng liền trước số 20?",
    "options": [
      "21",
      "10",
      "18",
      "19"
    ],
    "correctIndex": 3,
    "hint": "Lấy 20 bớt đi 1 đơn vị.",
    "explanation": "Bước 1: Số liền trước bé hơn số đã cho 1 đơn vị.\nBước 2: Tính 20 − 1 = 19.\nBước 3: Vậy số đứng liền trước số 20 là 19."
  },
  {
    "id": "G1_MATH_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 16 đến 20",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Một số gồm 1 chục và số đơn vị liền sau của 5. Số đó là số nào?",
    "options": [
      "16",
      "17",
      "14",
      "15"
    ],
    "correctIndex": 0,
    "hint": "Tìm số liền sau của 5 trước rồi ghép với 1 chục.",
    "explanation": "Bước 1: Số liền sau của 5 là 5 + 1 = 6.\nBước 2: Ghép 1 chục (10) với 6 đơn vị: 10 + 6 = 16.\nBước 3: Số cần tìm là 16."
  },
  {
    "id": "G1_MATH_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 16 đến 20",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong các số từ 16 đến 20, có tất cả bao nhiêu số?",
    "options": [
      "6 số",
      "3 số",
      "4 số",
      "5 số"
    ],
    "correctIndex": 3,
    "hint": "Liệt kê đủ cả 16 và 20 rồi đếm từng số.",
    "explanation": "Bước 1: Liệt kê các số: 16, 17, 18, 19, 20.\nBước 2: Đếm lần lượt: (1) 16, (2) 17, (3) 18, (4) 19, (5) 20.\nBước 3: Có tất cả 5 số."
  },
  {
    "id": "G1_MATH_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 16 đến 20",
    "category": "exam",
    "difficulty": "medium",
    "question": "2 chục cái bánh tương ứng với bao nhiêu cái bánh?",
    "options": [
      "2 cái bánh",
      "20 cái bánh",
      "10 cái bánh",
      "12 cái bánh"
    ],
    "correctIndex": 1,
    "hint": "Mỗi chục bằng 10 cái.",
    "explanation": "Bước 1: 1 chục bằng 10.\nBước 2: 2 chục là 10 + 10 = 20.\nBước 3: Đáp án là 20 cái bánh."
  },
  {
    "id": "G1_MATH_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các số từ 16 đến 20",
    "category": "exam",
    "difficulty": "hard",
    "question": "Số nào nằm chính giữa số 16 và số 20 trên tia số?",
    "options": [
      "16",
      "19",
      "17",
      "18"
    ],
    "correctIndex": 3,
    "hint": "Liệt kê các số từ 16 đến 20 rồi chọn số đứng giữa.",
    "explanation": "Bước 1: Dãy số từ 16 đến 20 là: 16, 17, 18, 19, 20.\nBước 2: Bên trái 18 có 2 số (16, 17); bên phải 18 có 2 số (19, 20).\nBước 3: Vậy số nằm chính giữa là 18."
  },
  {
    "id": "G1_MATH_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số trong phạm vi 20",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điền dấu thích hợp vào chỗ chấm: 14 ... 18",
    "options": [
      "+",
      "=",
      "<",
      ">"
    ],
    "correctIndex": 2,
    "hint": "Hai số đều có 1 chục, hãy so sánh hàng đơn vị (4 và 8).",
    "explanation": "Bước 1: So sánh chữ số hàng chục: đều là 1 (bằng nhau).\nBước 2: So sánh chữ số hàng đơn vị: 4 < 8.\nBước 3: Vậy 14 < 18, điền dấu <."
  },
  {
    "id": "G1_MATH_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số trong phạm vi 20",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điền dấu thích hợp vào chỗ chấm: 20 ... 19",
    "options": [
      "−",
      "=",
      "<",
      ">"
    ],
    "correctIndex": 3,
    "hint": "So sánh chữ số hàng chục trước: 2 chục và 1 chục.",
    "explanation": "Bước 1: Số 20 có 2 chục; số 19 có 1 chục.\nBước 2: Vì 2 chục lớn hơn 1 chục nên 20 > 19.\nBước 3: Điền dấu >."
  },
  {
    "id": "G1_MATH_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số trong phạm vi 20",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số nào dưới đây BÉ NHẤT?",
    "options": [
      "15",
      "11",
      "19",
      "13"
    ],
    "correctIndex": 1,
    "hint": "Các số đều có 1 chục, số có chữ số đơn vị nhỏ nhất là số bé nhất.",
    "explanation": "Bước 1: So sánh hàng đơn vị của 11, 15, 19, 13 là: 1, 5, 9, 3.\nBước 2: Số bé nhất là 1.\nBước 3: Vậy số bé nhất là 11."
  },
  {
    "id": "G1_MATH_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số trong phạm vi 20",
    "category": "application",
    "difficulty": "easy",
    "question": "Sắp xếp các số 17, 12, 20, 15 theo thứ tự từ bé đến lớn:",
    "options": [
      "12, 15, 17, 20",
      "15, 12, 17, 20",
      "20, 17, 15, 12",
      "12, 17, 15, 20"
    ],
    "correctIndex": 0,
    "hint": "Chọn số bé nhất đặt đầu tiên, số lớn nhất (20) đặt cuối.",
    "explanation": "Bước 1: So sánh các số có 1 chục: 12 < 15 < 17.\nBước 2: Số 20 có 2 chục nên lớn nhất.\nBước 3: Dãy từ bé đến lớn: 12, 15, 17, 20."
  },
  {
    "id": "G1_MATH_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số trong phạm vi 20",
    "category": "application",
    "difficulty": "medium",
    "question": "Lan có 16 nhãn vở, Hà có 14 nhãn vở, Minh có 18 nhãn vở. Ai có nhiều nhãn vở nhất?",
    "options": [
      "Hà",
      "Lan và Minh bằng nhau",
      "Minh",
      "Lan"
    ],
    "correctIndex": 2,
    "hint": "So sánh ba số 16, 14, 18.",
    "explanation": "Bước 1: Xếp số nhãn vở theo thứ tự tăng dần: 14 < 16 < 18.\nBước 2: 18 là số lớn nhất, tương ứng số nhãn vở của Minh.\nBước 3: Vậy Minh có nhiều nhãn vở nhất."
  },
  {
    "id": "G1_MATH_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số trong phạm vi 20",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong các số 9, 12, 10, 15, số nào lớn hơn 10 nhưng bé hơn 15?",
    "options": [
      "10",
      "12",
      "15",
      "9"
    ],
    "correctIndex": 1,
    "hint": "Chỉ chọn số nằm giữa 10 và 15.",
    "explanation": "Bước 1: Loại 9 (bé hơn 10), loại 10 (bằng 10), loại 15 (bằng 15).\nBước 2: Kiểm tra 12: 10 < 12 < 15 (đúng).\nBước 3: Vậy số cần tìm là 12."
  },
  {
    "id": "G1_MATH_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số trong phạm vi 20",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Điền dấu thích hợp vào chỗ chấm: 10 + 6 ... 17",
    "options": [
      "<",
      "=",
      "+",
      ">"
    ],
    "correctIndex": 0,
    "hint": "Tính 10 + 6 trước rồi so sánh với 17.",
    "explanation": "Bước 1: Tính vế trái: 10 + 6 = 16.\nBước 2: So sánh 16 với 17: vì 6 < 7 nên 16 < 17.\nBước 3: Điền dấu <."
  },
  {
    "id": "G1_MATH_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số trong phạm vi 20",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Có bao nhiêu số tự nhiên lớn hơn 15 và bé hơn 20?",
    "options": [
      "2 số",
      "3 số",
      "5 số",
      "4 số"
    ],
    "correctIndex": 3,
    "hint": "Liệt kê các số nằm giữa 15 và 20 (không tính 15 và 20).",
    "explanation": "Bước 1: Các số lớn hơn 15 và bé hơn 20 là: 16, 17, 18, 19.\nBước 2: Đếm số lượng: 1, 2, 3, 4.\nBước 3: Có tất cả 4 số."
  },
  {
    "id": "G1_MATH_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số trong phạm vi 20",
    "category": "exam",
    "difficulty": "medium",
    "question": "So sánh nào dưới đây là SAI?",
    "options": [
      "20 > 18",
      "13 < 17",
      "19 < 16",
      "15 = 15"
    ],
    "correctIndex": 2,
    "hint": "Kiểm tra hàng đơn vị của hai số 19 và 16.",
    "explanation": "Bước 1: Kiểm tra: 13 < 17 (đúng), 15 = 15 (đúng), 20 > 18 (đúng).\nBước 2: Kiểm tra: 19 < 16 sai vì 9 > 6 nên 19 > 16.\nBước 3: Vậy so sánh sai là 19 < 16."
  },
  {
    "id": "G1_MATH_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số trong phạm vi 20",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tìm số LỚN NHẤT có hai chữ số nhưng vẫn bé hơn 19:",
    "options": [
      "17",
      "18",
      "19",
      "20"
    ],
    "correctIndex": 1,
    "hint": "Số liền trước của 19 là số lớn nhất bé hơn 19.",
    "explanation": "Bước 1: Các số có hai chữ số bé hơn 19 là: 10, 11, ..., 17, 18.\nBước 2: Số lớn nhất trong dãy đó là 18.\nBước 3: Vậy đáp án đúng là 18."
  },
  {
    "id": "G1_MATH_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phép cộng không nhớ phạm vi 20",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 10 + 5 = ?",
    "options": [
      "14",
      "15",
      "16",
      "50"
    ],
    "correctIndex": 1,
    "hint": "1 chục gộp với 5 đơn vị.",
    "explanation": "Bước 1: 10 là 1 chục, cộng thêm 5 đơn vị.\nBước 2: Viết chữ số 1 ở hàng chục, chữ số 5 ở hàng đơn vị.\nBước 3: Vậy 10 + 5 = 15."
  },
  {
    "id": "G1_MATH_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phép cộng không nhớ phạm vi 20",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 12 + 3 = ?",
    "options": [
      "15",
      "14",
      "16",
      "13"
    ],
    "correctIndex": 0,
    "hint": "Cộng phần đơn vị trước (2 + 3) rồi giữ nguyên 1 chục.",
    "explanation": "Bước 1: Tách 12 thành 10 + 2.\nBước 2: Cộng hàng đơn vị: 2 + 3 = 5.\nBước 3: Ghép với 10: 10 + 5 = 15."
  },
  {
    "id": "G1_MATH_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phép cộng không nhớ phạm vi 20",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 14 + 4 = ?",
    "options": [
      "19",
      "18",
      "16",
      "17"
    ],
    "correctIndex": 1,
    "hint": "Lấy 4 đơn vị cộng 4 đơn vị rồi ghép với 1 chục.",
    "explanation": "Bước 1: Cộng hàng đơn vị: 4 + 4 = 8.\nBước 2: Giữ nguyên hàng chục là 1 chục (10).\nBước 3: Ta có 10 + 8 = 18."
  },
  {
    "id": "G1_MATH_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phép cộng không nhớ phạm vi 20",
    "category": "application",
    "difficulty": "easy",
    "question": "Bình có 11 viên bi, mẹ mua cho Bình thêm 6 viên bi nữa. Hỏi Bình có tất cả bao nhiêu viên bi?",
    "options": [
      "17 viên bi",
      "15 viên bi",
      "18 viên bi",
      "16 viên bi"
    ],
    "correctIndex": 0,
    "hint": "Dùng phép cộng 11 + 6.",
    "explanation": "Bước 1: Lập phép tính: 11 + 6.\nBước 2: Cộng đơn vị: 1 + 6 = 7, giữ 1 chục → 17.\nBước 3: Bình có tất cả 17 viên bi."
  },
  {
    "id": "G1_MATH_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phép cộng không nhớ phạm vi 20",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính: 5 + 13 = ?",
    "options": [
      "17",
      "16",
      "18",
      "19"
    ],
    "correctIndex": 2,
    "hint": "Đổi chỗ thành 13 + 5 để dễ cộng hơn.",
    "explanation": "Bước 1: Đổi chỗ hai số hạng: 5 + 13 = 13 + 5.\nBước 2: Cộng đơn vị: 3 + 5 = 8.\nBước 3: Ghép 1 chục: 10 + 8 = 18."
  },
  {
    "id": "G1_MATH_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phép cộng không nhớ phạm vi 20",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính: 16 + 4 = ?",
    "options": [
      "18",
      "10",
      "19",
      "20"
    ],
    "correctIndex": 3,
    "hint": "6 + 4 tròn 1 chục mới, gộp với 1 chục cũ.",
    "explanation": "Bước 1: Cộng đơn vị: 6 + 4 = 10 (được thêm 1 chục).\nBước 2: Gộp với 1 chục ban đầu: 10 + 10 = 20.\nBước 3: Vậy 16 + 4 = 20."
  },
  {
    "id": "G1_MATH_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phép cộng không nhớ phạm vi 20",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Điền dấu thích hợp vào chỗ chấm: 11 + 5 ... 13 + 2",
    "options": [
      ">",
      "<",
      "=",
      "+"
    ],
    "correctIndex": 0,
    "hint": "Tính kết quả từng vế trước rồi so sánh.",
    "explanation": "Bước 1: Vế trái: 11 + 5 = 16.\nBước 2: Vế phải: 13 + 2 = 15.\nBước 3: Vì 16 > 15 nên điền dấu >."
  },
  {
    "id": "G1_MATH_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phép cộng không nhớ phạm vi 20",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tính biểu thức hai phép cộng: 10 + 3 + 5 = ?",
    "options": [
      "17",
      "19",
      "16",
      "18"
    ],
    "correctIndex": 3,
    "hint": "Cộng từ trái sang phải từng bước.",
    "explanation": "Bước 1: Tính 10 + 3 = 13.\nBước 2: Cộng tiếp 5: 13 + 5 = 18.\nBước 3: Vậy kết quả là 18."
  },
  {
    "id": "G1_MATH_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phép cộng không nhớ phạm vi 20",
    "category": "exam",
    "difficulty": "medium",
    "question": "Lớp 1A trồng được 12 cây xanh buổi sáng và 7 cây xanh buổi chiều. Hỏi cả ngày lớp 1A trồng được bao nhiêu cây xanh?",
    "options": [
      "20 cây xanh",
      "19 cây xanh",
      "17 cây xanh",
      "18 cây xanh"
    ],
    "correctIndex": 1,
    "hint": "Cộng số cây trồng buổi sáng với buổi chiều.",
    "explanation": "Bước 1: Lập phép tính: 12 + 7.\nBước 2: Cộng đơn vị: 2 + 7 = 9, ghép 1 chục → 19.\nBước 3: Cả ngày lớp 1A trồng được 19 cây xanh."
  },
  {
    "id": "G1_MATH_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Phép cộng không nhớ phạm vi 20",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tìm số thích hợp điền vào ô trống: 12 + ? = 19",
    "options": [
      "8",
      "5",
      "7",
      "6"
    ],
    "correctIndex": 2,
    "hint": "Lấy tổng 19 trừ đi 12 (chú ý 2 + ? = 9).",
    "explanation": "Bước 1: Ở hàng đơn vị cần 2 + ? = 9 → ? = 9 − 2 = 7.\nBước 2: Kiểm tra lại: 12 + 7 = 19 (đúng).\nBước 3: Số cần điền là 7."
  },
  {
    "id": "G1_MATH_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phép trừ không nhớ phạm vi 20",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 15 − 5 = ?",
    "options": [
      "9",
      "10",
      "11",
      "5"
    ],
    "correctIndex": 1,
    "hint": "Tách 15 thành 10 và 5, bớt đi 5 còn lại mấy?",
    "explanation": "Bước 1: Số 15 gồm 10 và 5.\nBước 2: Bớt đi 5 đơn vị: 5 − 5 = 0.\nBước 3: Còn lại 1 chục, vậy 15 − 5 = 10."
  },
  {
    "id": "G1_MATH_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phép trừ không nhớ phạm vi 20",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 17 − 4 = ?",
    "options": [
      "12",
      "15",
      "14",
      "13"
    ],
    "correctIndex": 3,
    "hint": "Trừ phần đơn vị (7 − 4) và giữ nguyên 1 chục.",
    "explanation": "Bước 1: Trừ hàng đơn vị: 7 − 4 = 3.\nBước 2: Giữ nguyên hàng chục là 1 chục (10).\nBước 3: Ghép lại: 10 + 3 = 13."
  },
  {
    "id": "G1_MATH_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phép trừ không nhớ phạm vi 20",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 19 − 6 = ?",
    "options": [
      "14",
      "13",
      "12",
      "11"
    ],
    "correctIndex": 1,
    "hint": "Lấy 9 trừ 6 rồi giữ nguyên chữ số 1 ở hàng chục.",
    "explanation": "Bước 1: Trừ hàng đơn vị: 9 − 6 = 3.\nBước 2: Giữ nguyên 1 chục (10).\nBước 3: Vậy 19 − 6 = 13."
  },
  {
    "id": "G1_MATH_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phép trừ không nhớ phạm vi 20",
    "category": "application",
    "difficulty": "easy",
    "question": "Trên sạp có 18 quả bưởi, bác bán hàng đã bán đi 5 quả. Hỏi trên sạp còn lại bao nhiêu quả bưởi?",
    "options": [
      "15 quả bưởi",
      "14 quả bưởi",
      "12 quả bưởi",
      "13 quả bưởi"
    ],
    "correctIndex": 3,
    "hint": "Thực hiện phép trừ 18 − 5.",
    "explanation": "Bước 1: Lập phép tính: 18 − 5.\nBước 2: Trừ đơn vị: 8 − 5 = 3, giữ 1 chục → 13.\nBước 3: Trên sạp còn lại 13 quả bưởi."
  },
  {
    "id": "G1_MATH_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phép trừ không nhớ phạm vi 20",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính: 16 − 10 = ?",
    "options": [
      "5",
      "6",
      "7",
      "10"
    ],
    "correctIndex": 1,
    "hint": "Bớt đi đúng 1 chục từ số 16.",
    "explanation": "Bước 1: Số 16 gồm 1 chục (10) và 6 đơn vị.\nBước 2: Bớt đi 1 chục: 10 − 10 = 0.\nBước 3: Chỉ còn lại 6 đơn vị, vậy 16 − 10 = 6."
  },
  {
    "id": "G1_MATH_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phép trừ không nhớ phạm vi 20",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính biểu thức: 18 − 3 − 4 = ?",
    "options": [
      "10",
      "11",
      "12",
      "13"
    ],
    "correctIndex": 1,
    "hint": "Thực hiện trừ liên tiếp từ trái sang phải.",
    "explanation": "Bước 1: Tính 18 − 3 = 15.\nBước 2: Trừ tiếp cho 4: 15 − 4 = 11.\nBước 3: Kết quả là 11."
  },
  {
    "id": "G1_MATH_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phép trừ không nhớ phạm vi 20",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Điền dấu thích hợp vào chỗ chấm: 19 − 7 ... 15 − 2",
    "options": [
      "−",
      ">",
      "<",
      "="
    ],
    "correctIndex": 2,
    "hint": "Tính kết quả cả hai vế rồi so sánh.",
    "explanation": "Bước 1: Vế trái: 19 − 7 = 12.\nBước 2: Vế phải: 15 − 2 = 13.\nBước 3: Vì 12 < 13 nên điền dấu <."
  },
  {
    "id": "G1_MATH_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phép trừ không nhớ phạm vi 20",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hộp có 19 cái bánh, em ăn 4 cái, chị ăn 3 cái. Hỏi trong hộp còn lại bao nhiêu cái bánh?",
    "options": [
      "11 cái bánh",
      "12 cái bánh",
      "13 cái bánh",
      "15 cái bánh"
    ],
    "correctIndex": 1,
    "hint": "Trừ lần lượt số bánh em ăn và số bánh chị ăn.",
    "explanation": "Bước 1: Sau khi em ăn 4 cái: 19 − 4 = 15 cái.\nBước 2: Sau khi chị ăn 3 cái: 15 − 3 = 12 cái.\nBước 3: Trong hộp còn lại 12 cái bánh."
  },
  {
    "id": "G1_MATH_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phép trừ không nhớ phạm vi 20",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tính nhanh: 14 + 5 − 7 = ?",
    "options": [
      "12",
      "13",
      "14",
      "11"
    ],
    "correctIndex": 0,
    "hint": "Cộng trước từ trái sang phải rồi mới trừ.",
    "explanation": "Bước 1: Tính 14 + 5 = 19.\nBước 2: Lấy 19 − 7 = 12.\nBước 3: Kết quả là 12."
  },
  {
    "id": "G1_MATH_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phép trừ không nhớ phạm vi 20",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tìm số thích hợp điền vào ô trống: 18 − ? = 11",
    "options": [
      "9",
      "6",
      "8",
      "7"
    ],
    "correctIndex": 3,
    "hint": "Tính 18 − 11 để tìm số đã bị trừ đi.",
    "explanation": "Bước 1: Muốn tìm số bị trừ bớt, lấy 18 − 11.\nBước 2: Trừ đơn vị: 8 − 1 = 7; hàng chục: 1 − 1 = 0 → kết quả 7.\nBước 3: Kiểm tra: 18 − 7 = 11 (đúng)."
  },
  {
    "id": "G1_MATH_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số tròn chục",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số nào dưới đây là số tròn chục?",
    "options": [
      "23",
      "14",
      "45",
      "40"
    ],
    "correctIndex": 3,
    "hint": "Số tròn chục có chữ số tận cùng (hàng đơn vị) là chữ số 0.",
    "explanation": "Bước 1: Các số tròn chục gồm: 10, 20, 30, 40, 50, 60, 70, 80, 90.\nBước 2: Số có chữ số hàng đơn vị bằng 0 trong các lựa chọn là 40.\nBước 3: Vậy chọn số 40."
  },
  {
    "id": "G1_MATH_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số tròn chục",
    "category": "theory",
    "difficulty": "easy",
    "question": "5 chục bằng bao nhiêu?",
    "options": [
      "55",
      "5",
      "15",
      "50"
    ],
    "correctIndex": 3,
    "hint": "Mỗi chục bằng 10, viết thêm chữ số 0 sau số 5.",
    "explanation": "Bước 1: 1 chục = 10.\nBước 2: 5 chục = 50.\nBước 3: Vậy 5 chục bằng 50."
  },
  {
    "id": "G1_MATH_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số tròn chục",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 20 + 30 = ?",
    "options": [
      "23",
      "50",
      "60",
      "40"
    ],
    "correctIndex": 1,
    "hint": "Cộng nhẩm: 2 chục + 3 chục = mấy chục?",
    "explanation": "Bước 1: Đổi sang chục: 20 là 2 chục, 30 là 3 chục.\nBước 2: Tính 2 chục + 3 chục = 5 chục.\nBước 3: 5 chục viết là 50."
  },
  {
    "id": "G1_MATH_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số tròn chục",
    "category": "application",
    "difficulty": "easy",
    "question": "Tính: 80 − 50 = ?",
    "options": [
      "3",
      "40",
      "20",
      "30"
    ],
    "correctIndex": 3,
    "hint": "Nhẩm 8 chục trừ 5 chục.",
    "explanation": "Bước 1: 80 là 8 chục, 50 là 5 chục.\nBước 2: Tính 8 chục − 5 chục = 3 chục.\nBước 3: 3 chục viết là 30."
  },
  {
    "id": "G1_MATH_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số tròn chục",
    "category": "application",
    "difficulty": "medium",
    "question": "Cửa hàng có 40 quả bóng bay đỏ và 30 quả bóng bay vàng. Hỏi cửa hàng có tất cả bao nhiêu quả bóng bay?",
    "options": [
      "70 quả bóng bay",
      "80 quả bóng bay",
      "60 quả bóng bay",
      "50 quả bóng bay"
    ],
    "correctIndex": 0,
    "hint": "Cộng hai số tròn chục 40 và 30.",
    "explanation": "Bước 1: Lập phép tính: 40 + 30.\nBước 2: Nhẩm: 4 chục + 3 chục = 7 chục = 70.\nBước 3: Cửa hàng có tất cả 70 quả bóng bay."
  },
  {
    "id": "G1_MATH_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số tròn chục",
    "category": "application",
    "difficulty": "medium",
    "question": "Điền số tròn chục còn thiếu vào dãy: 30, 40, ?, 60, ?, 80",
    "options": [
      "50 và 65",
      "50 và 70",
      "45 và 65",
      "40 và 70"
    ],
    "correctIndex": 1,
    "hint": "Mỗi số đứng sau lớn hơn số đứng trước đúng 1 chục (10).",
    "explanation": "Bước 1: Số sau 40 là 40 + 10 = 50.\nBước 2: Số sau 60 là 60 + 10 = 70.\nBước 3: Dãy hoàn chỉnh: 30, 40, 50, 60, 70, 80."
  },
  {
    "id": "G1_MATH_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số tròn chục",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Tính biểu thức: 90 − 40 + 20 = ?",
    "options": [
      "80",
      "60",
      "70",
      "30"
    ],
    "correctIndex": 2,
    "hint": "Tính nhẩm theo chục từ trái sang phải.",
    "explanation": "Bước 1: 9 chục − 4 chục = 5 chục (50).\nBước 2: 5 chục + 2 chục = 7 chục (70).\nBước 3: Vậy kết quả là 70."
  },
  {
    "id": "G1_MATH_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số tròn chục",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bà có 60 cái nhãn vở. Bà cho cháu 20 cái và cho hàng xóm 10 cái. Hỏi bà còn lại bao nhiêu cái nhãn vở?",
    "options": [
      "30 cái",
      "50 cái",
      "40 cái",
      "20 cái"
    ],
    "correctIndex": 0,
    "hint": "Trừ lần lượt 20 rồi trừ tiếp 10 từ 60.",
    "explanation": "Bước 1: Sau khi cho cháu: 60 − 20 = 40 cái.\nBước 2: Sau khi cho hàng xóm: 40 − 10 = 30 cái.\nBước 3: Bà còn lại 30 cái nhãn vở."
  },
  {
    "id": "G1_MATH_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số tròn chục",
    "category": "exam",
    "difficulty": "medium",
    "question": "Số tròn chục LỚN NHẤT có hai chữ số là số nào?",
    "options": [
      "90",
      "80",
      "100",
      "99"
    ],
    "correctIndex": 0,
    "hint": "Chú ý hai điều kiện: phải là số tròn chục VÀ chỉ có hai chữ số.",
    "explanation": "Bước 1: Số 100 có ba chữ số (loại); số 99 không phải tròn chục (loại).\nBước 2: Trong các số tròn chục hai chữ số (10 đến 90), số lớn nhất là 90.\nBước 3: Vậy chọn số 90."
  },
  {
    "id": "G1_MATH_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số tròn chục",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điền dấu thích hợp vào chỗ chấm: 30 + 40 ... 90 − 20",
    "options": [
      "<",
      "+",
      ">",
      "="
    ],
    "correctIndex": 3,
    "hint": "Tính kết quả từng vế trước rồi so sánh.",
    "explanation": "Bước 1: Vế trái: 30 + 40 = 70.\nBước 2: Vế phải: 90 − 20 = 70.\nBước 3: Vì 70 = 70 nên điền dấu =."
  },
  {
    "id": "G1_MATH_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 21 đến 60",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số gồm 3 chục và 7 đơn vị là số nào?",
    "options": [
      "36",
      "73",
      "30",
      "37"
    ],
    "correctIndex": 3,
    "hint": "Viết chữ số chỉ chục (3) trước, chữ số chỉ đơn vị (7) sau.",
    "explanation": "Bước 1: 3 chục = 30.\nBước 2: Cộng thêm 7 đơn vị: 30 + 7 = 37.\nBước 3: Số cần tìm là 37."
  },
  {
    "id": "G1_MATH_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 21 đến 60",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số 45 gồm mấy chục và mấy đơn vị?",
    "options": [
      "5 chục và 4 đơn vị",
      "40 chục và 5 đơn vị",
      "4 chục và 5 đơn vị",
      "4 chục và 0 đơn vị"
    ],
    "correctIndex": 2,
    "hint": "Đọc chữ số bên trái trước (chục), bên phải sau (đơn vị).",
    "explanation": "Bước 1: Trong số 45, chữ số 4 đứng ở hàng chục, chữ số 5 đứng ở hàng đơn vị.\nBước 2: Phân tích: 45 = 40 + 5.\nBước 3: Vậy 45 gồm 4 chục và 5 đơn vị."
  },
  {
    "id": "G1_MATH_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 21 đến 60",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số 21 được đọc đúng là gì?",
    "options": [
      "Mười hai",
      "Hai một",
      "Hai mươi một",
      "Hai mươi mốt"
    ],
    "correctIndex": 3,
    "hint": "Từ 21 trở đi, chữ số 1 ở hàng đơn vị được đọc là 'mốt'.",
    "explanation": "Bước 1: Hàng chục là 2 đọc là 'hai mươi'.\nBước 2: Hàng đơn vị là 1 sau 'mươi' đọc là 'mốt'.\nBước 3: Cách đọc đúng là 'Hai mươi mốt'."
  },
  {
    "id": "G1_MATH_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 21 đến 60",
    "category": "application",
    "difficulty": "easy",
    "question": "Viết số: 'Năm mươi tư' (hay 'Năm mươi bốn'):",
    "options": [
      "50",
      "54",
      "45",
      "55"
    ],
    "correctIndex": 1,
    "hint": "Năm mươi là 5 chục, tư là 4 đơn vị.",
    "explanation": "Bước 1: Chữ số hàng chục là 5 (năm mươi = 50).\nBước 2: Chữ số hàng đơn vị là 4 (tư = 4).\nBước 3: Viết là 54."
  },
  {
    "id": "G1_MATH_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 21 đến 60",
    "category": "application",
    "difficulty": "medium",
    "question": "Số nào đứng liền sau số 39?",
    "options": [
      "41",
      "30",
      "40",
      "38"
    ],
    "correctIndex": 2,
    "hint": "Thêm 1 vào 39 sẽ tròn thêm một chục mới.",
    "explanation": "Bước 1: Số liền sau lớn hơn 39 đúng 1 đơn vị.\nBước 2: Tính 39 + 1 = 40.\nBước 3: Đáp án là 40."
  },
  {
    "id": "G1_MATH_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 21 đến 60",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong số 58, chữ số nào nằm ở hàng chục?",
    "options": [
      "8",
      "0",
      "58",
      "5"
    ],
    "correctIndex": 3,
    "hint": "Chữ số ở bên trái là hàng chục.",
    "explanation": "Bước 1: Số 58 có hai chữ số: 5 đứng bên trái và 8 đứng bên phải.\nBước 2: Hàng chục luôn nằm ở phía bên trái.\nBước 3: Vậy chữ số hàng chục là 5."
  },
  {
    "id": "G1_MATH_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 21 đến 60",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Tìm số gồm 4 chục và số đơn vị bằng số bé nhất lớn hơn 0:",
    "options": [
      "40",
      "14",
      "41",
      "42"
    ],
    "correctIndex": 2,
    "hint": "Số tự nhiên bé nhất lớn hơn 0 là số 1.",
    "explanation": "Bước 1: Số bé nhất lớn hơn 0 là 1.\nBước 2: Ghép 4 chục (40) với 1 đơn vị.\nBước 3: Ta được số 41."
  },
  {
    "id": "G1_MATH_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 21 đến 60",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một số có hai chữ số, hàng chục là 3, hàng đơn vị gấp đôi hàng chục. Số đó là số nào?",
    "options": [
      "63",
      "36",
      "33",
      "39"
    ],
    "correctIndex": 1,
    "hint": "Gấp đôi của 3 là 3 + 3.",
    "explanation": "Bước 1: Chữ số hàng chục là 3.\nBước 2: Chữ số hàng đơn vị gấp đôi 3: 3 + 3 = 6.\nBước 3: Ghép lại ta được số 36."
  },
  {
    "id": "G1_MATH_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 21 đến 60",
    "category": "exam",
    "difficulty": "medium",
    "question": "Phân tích đúng của số 52 thành tổng của chục và đơn vị là:",
    "options": [
      "20 + 5",
      "50 + 2",
      "50 + 20",
      "5 + 2"
    ],
    "correctIndex": 1,
    "hint": "5 chục là 50, cộng thêm 2 đơn vị.",
    "explanation": "Bước 1: Số 52 có chữ số 5 ở hàng chục (giá trị 50).\nBước 2: Chữ số 2 ở hàng đơn vị (giá trị 2).\nBước 3: Viết thành tổng: 52 = 50 + 2."
  },
  {
    "id": "G1_MATH_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 21 đến 60",
    "category": "exam",
    "difficulty": "hard",
    "question": "Số nào nằm giữa 49 và 51?",
    "options": [
      "52",
      "50",
      "48",
      "45"
    ],
    "correctIndex": 1,
    "hint": "Đếm nối tiếp từ 49 thêm 1.",
    "explanation": "Bước 1: Đếm xuôi: 49, 50, 51.\nBước 2: Số duy nhất nằm giữa 49 và 51 là 50.\nBước 3: Vậy chọn số 50."
  },
  {
    "id": "G1_MATH_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 61 đến 100",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số gồm 7 chục và 4 đơn vị là số nào?",
    "options": [
      "75",
      "47",
      "70",
      "74"
    ],
    "correctIndex": 3,
    "hint": "Ghép 7 chục (70) với 4 đơn vị.",
    "explanation": "Bước 1: 7 chục bằng 70.\nBước 2: Cộng thêm 4 đơn vị: 70 + 4 = 74.\nBước 3: Số cần tìm là 74."
  },
  {
    "id": "G1_MATH_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 61 đến 100",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số 100 gồm bao nhiêu chục?",
    "options": [
      "100 chục",
      "9 chục",
      "1 chục",
      "10 chục"
    ],
    "correctIndex": 3,
    "hint": "Cứ 10 đơn vị là 1 chục; trong 100 có mấy nhóm 10?",
    "explanation": "Bước 1: Đếm theo chục: 10, 20, 30, 40, 50, 60, 70, 80, 90, 100.\nBước 2: Có tất cả 10 số tròn chục đến 100.\nBước 3: Vậy 100 gồm 10 chục."
  },
  {
    "id": "G1_MATH_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 61 đến 100",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số liền sau của số 99 là số nào?",
    "options": [
      "98",
      "100",
      "101",
      "90"
    ],
    "correctIndex": 1,
    "hint": "99 thêm 1 đơn vị sẽ thành số nhỏ nhất có 3 chữ số.",
    "explanation": "Bước 1: Số liền sau lớn hơn số đã cho 1 đơn vị.\nBước 2: Tính 99 + 1 = 100.\nBước 3: Vậy số liền sau của 99 là 100."
  },
  {
    "id": "G1_MATH_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 61 đến 100",
    "category": "application",
    "difficulty": "easy",
    "question": "Số 86 đọc là gì?",
    "options": [
      "Tám mươi lăm",
      "Sáu mươi tám",
      "Tám sáu chục",
      "Tám mươi sáu"
    ],
    "correctIndex": 3,
    "hint": "Chữ số 8 ở hàng chục đọc 'tám mươi', chữ số 6 đọc 'sáu'.",
    "explanation": "Bước 1: 86 = 80 + 6.\nBước 2: Đọc phần chục rồi đến phần đơn vị.\nBước 3: Cách đọc đúng là 'Tám mươi sáu'."
  },
  {
    "id": "G1_MATH_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 61 đến 100",
    "category": "application",
    "difficulty": "medium",
    "question": "Số liền trước của số 70 là số nào?",
    "options": [
      "68",
      "60",
      "69",
      "71"
    ],
    "correctIndex": 2,
    "hint": "Từ 70 lùi về 1 đơn vị.",
    "explanation": "Bước 1: Số liền trước bé hơn số đã cho đúng 1 đơn vị.\nBước 2: Tính 70 − 1 = 69.\nBước 3: Đáp án là 69."
  },
  {
    "id": "G1_MATH_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 61 đến 100",
    "category": "application",
    "difficulty": "medium",
    "question": "Số có hai chữ số LỚN NHẤT là số nào?",
    "options": [
      "99",
      "90",
      "98",
      "100"
    ],
    "correctIndex": 0,
    "hint": "Cả hai chữ số hàng chục và hàng đơn vị đều chọn chữ số lớn nhất.",
    "explanation": "Bước 1: Chữ số lớn nhất là chữ số 9.\nBước 2: Đặt 9 ở cả hàng chục và hàng đơn vị ta được 99.\nBước 3: Số 100 có 3 chữ số nên không phải số có 2 chữ số."
  },
  {
    "id": "G1_MATH_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 61 đến 100",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Từ hai chữ số 7 và 9, em viết được những số có hai chữ số KHÁC NHAU nào?",
    "options": [
      "77 và 99",
      "79, 97 và 77",
      "Chỉ viết được 79",
      "79 và 97"
    ],
    "correctIndex": 3,
    "hint": "Hai chữ số trong mỗi số không được lặp lại.",
    "explanation": "Bước 1: Đặt 7 ở hàng chục, 9 ở hàng đơn vị ta được 79.\nBước 2: Đặt 9 ở hàng chục, 7 ở hàng đơn vị ta được 97.\nBước 3: Vậy viết được 2 số: 79 và 97."
  },
  {
    "id": "G1_MATH_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 61 đến 100",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong bảng số từ 1 đến 100, các số có chữ số hàng chục và hàng đơn vị giống nhau từ 61 đến 100 là:",
    "options": [
      "60, 70, 80, 90",
      "66, 77, 88, 100",
      "66, 77, 88, 99",
      "66, 77, 88"
    ],
    "correctIndex": 2,
    "hint": "Tìm các số lặp lại chữ số từ 61 đến 99.",
    "explanation": "Bước 1: Xét hàng chục là 6 → 66; hàng chục 7 → 77.\nBước 2: Hàng chục 8 → 88; hàng chục 9 → 99.\nBước 3: Số 100 có 3 chữ số nên không xét → chọn 66, 77, 88, 99."
  },
  {
    "id": "G1_MATH_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 61 đến 100",
    "category": "exam",
    "difficulty": "medium",
    "question": "Số gồm 8 chục và 0 đơn vị viết là:",
    "options": [
      "08",
      "80",
      "88",
      "81"
    ],
    "correctIndex": 1,
    "hint": "8 chục tương ứng số tròn chục nào?",
    "explanation": "Bước 1: Hàng chục viết 8, hàng đơn vị viết 0.\nBước 2: Ghép lại ta được số 80.\nBước 3: Đáp án là 80."
  },
  {
    "id": "G1_MATH_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo các số từ 61 đến 100",
    "category": "exam",
    "difficulty": "hard",
    "question": "Số liền trước của số 90 là A, số liền sau của số 88 là B. So sánh A và B:",
    "options": [
      "A > B",
      "A = 91, B = 87",
      "A < B",
      "A = B (cùng bằng 89)"
    ],
    "correctIndex": 3,
    "hint": "Tính lần lượt A và B rồi so sánh.",
    "explanation": "Bước 1: Số liền trước của 90 là A = 90 − 1 = 89.\nBước 2: Số liền sau của 88 là B = 88 + 1 = 89.\nBước 3: Vậy A = B (cùng bằng 89)."
  },
  {
    "id": "G1_MATH_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Đo độ dài bằng xăng-ti-mét",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kí hiệu viết tắt của đơn vị đo độ dài xăng-ti-mét là gì?",
    "options": [
      "dm",
      "cm",
      "kg",
      "m"
    ],
    "correctIndex": 1,
    "hint": "Trên thước kẻ học sinh có ghi hai chữ cái thường cạnh vạch số 0.",
    "explanation": "Bước 1: Đơn vị đo độ dài ngắn lớp 1 học là xăng-ti-mét.\nBước 2: Tên viết tắt chuẩn quốc tế là cm.\nBước 3: Đáp án đúng là cm."
  },
  {
    "id": "G1_MATH_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Đo độ dài bằng xăng-ti-mét",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi dùng thước kẻ đo độ dài chiếc bút chì, một đầu của bút chì phải đặt trùng với vạch số mấy?",
    "options": [
      "Vạch số 0",
      "Vạch số 2",
      "Vạch số 1",
      "Mép ngoài cùng không có vạch"
    ],
    "correctIndex": 0,
    "hint": "Độ dài luôn bắt đầu đếm từ số 0.",
    "explanation": "Bước 1: Đặt thước sát dọc theo mép chiếc bút chì.\nBước 2: Đặt một đầu bút chì đúng vào vạch số 0 trên thước.\nBước 3: Đầu kia chạm vạch nào thì đó chính là độ dài bút chì (theo cm)."
  },
  {
    "id": "G1_MATH_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Đo độ dài bằng xăng-ti-mét",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một chiếc bút chì đặt từ vạch 0 đến vạch 12 trên thước kẻ cm thì chiếc bút chì dài bao nhiêu?",
    "options": [
      "10 cm",
      "12 cm",
      "13 cm",
      "11 cm"
    ],
    "correctIndex": 1,
    "hint": "Khi bắt đầu ở vạch 0, số ở đầu kia chính là độ dài.",
    "explanation": "Bước 1: Đầu trái đặt đúng vạch 0.\nBước 2: Đầu phải trùng với vạch 12 trên thước cm.\nBước 3: Vậy bút chì dài 12 cm."
  },
  {
    "id": "G1_MATH_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Đo độ dài bằng xăng-ti-mét",
    "category": "application",
    "difficulty": "easy",
    "question": "Tính: 8 cm + 5 cm = ?",
    "options": [
      "13",
      "14 cm",
      "12 cm",
      "13 cm"
    ],
    "correctIndex": 3,
    "hint": "Cộng hai số đo rồi nhớ ghi kèm đơn vị cm.",
    "explanation": "Bước 1: Thực hiện phép cộng hai số: 8 + 5 = 13.\nBước 2: Giữ nguyên đơn vị đo xăng-ti-mét (cm).\nBước 3: Kết quả là 13 cm."
  },
  {
    "id": "G1_MATH_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Đo độ dài bằng xăng-ti-mét",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính: 17 cm − 6 cm = ?",
    "options": [
      "11 cm",
      "11",
      "10 cm",
      "12 cm"
    ],
    "correctIndex": 0,
    "hint": "Trừ phần số trước rồi viết lại đơn vị cm.",
    "explanation": "Bước 1: Thực hiện phép trừ: 17 − 6 = 11.\nBước 2: Ghi kèm đơn vị đo cm.\nBước 3: Vậy 17 cm − 6 cm = 11 cm."
  },
  {
    "id": "G1_MATH_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Đo độ dài bằng xăng-ti-mét",
    "category": "application",
    "difficulty": "medium",
    "question": "Băng giấy xanh dài 14 cm, băng giấy đỏ dài 10 cm. Hỏi băng giấy xanh dài hơn băng giấy đỏ mấy xăng-ti-mét?",
    "options": [
      "3 cm",
      "5 cm",
      "4 cm",
      "24 cm"
    ],
    "correctIndex": 2,
    "hint": "Lấy độ dài băng giấy xanh trừ đi độ dài băng giấy đỏ.",
    "explanation": "Bước 1: Lập phép tính: 14 cm − 10 cm.\nBước 2: Tính 14 − 10 = 4.\nBước 3: Băng giấy xanh dài hơn băng giấy đỏ 4 cm."
  },
  {
    "id": "G1_MATH_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Đo độ dài bằng xăng-ti-mét",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Một cục tẩy đặt dọc theo thước kẻ, đầu trái ở vạch số 3, đầu phải ở vạch số 8. Hỏi cục tẩy dài mấy xăng-ti-mét?",
    "options": [
      "5 cm",
      "11 cm",
      "3 cm",
      "8 cm"
    ],
    "correctIndex": 0,
    "hint": "Vì không đặt từ vạch 0, em lấy số ở đầu phải trừ số ở đầu trái.",
    "explanation": "Bước 1: Đầu phải ở vạch 8, đầu trái ở vạch 3.\nBước 2: Độ dài cục tẩy là hiệu hai vạch: 8 − 3 = 5.\nBước 3: Cục tẩy dài 5 cm."
  },
  {
    "id": "G1_MATH_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Đo độ dài bằng xăng-ti-mét",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sợi dây dài 18 cm. Bé cắt đi 5 cm rồi lại cắt thêm 3 cm nữa. Sợi dây còn lại dài bao nhiêu?",
    "options": [
      "13 cm",
      "9 cm",
      "11 cm",
      "10 cm"
    ],
    "correctIndex": 3,
    "hint": "Trừ lần lượt hai đoạn dây đã cắt đi.",
    "explanation": "Bước 1: Sau lần cắt thứ nhất: 18 cm − 5 cm = 13 cm.\nBước 2: Sau lần cắt thứ hai: 13 cm − 3 cm = 10 cm.\nBước 3: Sợi dây còn lại dài 10 cm."
  },
  {
    "id": "G1_MATH_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Đo độ dài bằng xăng-ti-mét",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cây bút chì ban đầu dài 15 cm, sau một tuần gọt bút chỉ còn dài 12 cm. Hỏi bút chì đã ngắn đi mấy xăng-ti-mét?",
    "options": [
      "4 cm",
      "27 cm",
      "3 cm",
      "2 cm"
    ],
    "correctIndex": 2,
    "hint": "Lấy độ dài ban đầu trừ đi độ dài còn lại.",
    "explanation": "Bước 1: Lập phép tính: 15 cm − 12 cm.\nBước 2: Tính 15 − 12 = 3.\nBước 3: Bút chì đã ngắn đi 3 cm."
  },
  {
    "id": "G1_MATH_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Đo độ dài bằng xăng-ti-mét",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nối hai đoạn dây thẳng tiếp nối nhau: đoạn thứ nhất dài 10 cm, đoạn thứ hai dài 9 cm. Cả sợi dây nối dài bao nhiêu?",
    "options": [
      "1 cm",
      "19 cm",
      "18 cm",
      "20 cm"
    ],
    "correctIndex": 1,
    "hint": "Cộng độ dài của hai đoạn dây lại.",
    "explanation": "Bước 1: Lập phép tính: 10 cm + 9 cm.\nBước 2: Tính 10 + 9 = 19.\nBước 3: Cả sợi dây sau khi nối dài 19 cm."
  },
  {
    "id": "G1_MATH_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh các số trong phạm vi 100",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điền dấu thích hợp vào chỗ chấm: 35 ... 53",
    "options": [
      ">",
      "=",
      "<",
      "+"
    ],
    "correctIndex": 2,
    "hint": "So sánh chữ số hàng chục trước: 3 chục và 5 chục.",
    "explanation": "Bước 1: Số 35 có chữ số hàng chục là 3; số 53 có chữ số hàng chục là 5.\nBước 2: Vì 3 < 5 nên 35 < 53.\nBước 3: Ta điền dấu <."
  },
  {
    "id": "G1_MATH_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh các số trong phạm vi 100",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điền dấu thích hợp vào chỗ chấm: 68 ... 62",
    "options": [
      "=",
      "<",
      ">",
      "−"
    ],
    "correctIndex": 2,
    "hint": "Hai số có cùng hàng chục là 6, hãy so sánh hàng đơn vị.",
    "explanation": "Bước 1: Chữ số hàng chục giống nhau đều là 6.\nBước 2: So sánh chữ số hàng đơn vị: 8 > 2.\nBước 3: Vậy 68 > 62, điền dấu >."
  },
  {
    "id": "G1_MATH_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh các số trong phạm vi 100",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các số 42, 29, 71, 58, số nào LỚN NHẤT?",
    "options": [
      "58",
      "29",
      "42",
      "71"
    ],
    "correctIndex": 3,
    "hint": "Tìm số có chữ số hàng chục lớn nhất.",
    "explanation": "Bước 1: Chữ số hàng chục của các số lần lượt là: 4, 2, 7, 5.\nBước 2: Chữ số hàng chục lớn nhất là 7 (tương ứng số 71).\nBước 3: Vậy số lớn nhất là 71."
  },
  {
    "id": "G1_MATH_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh các số trong phạm vi 100",
    "category": "application",
    "difficulty": "easy",
    "question": "Sắp xếp các số 84, 39, 65, 27 theo thứ tự từ bé đến lớn:",
    "options": [
      "27, 39, 65, 84",
      "39, 27, 65, 84",
      "27, 65, 39, 84",
      "84, 65, 39, 27"
    ],
    "correctIndex": 0,
    "hint": "Sắp xếp theo thứ tự tăng dần của chữ số hàng chục: 2, 3, 6, 8.",
    "explanation": "Bước 1: Xét chữ số hàng chục: 2 < 3 < 6 < 8.\nBước 2: Tương ứng với thứ tự các số: 27 < 39 < 65 < 84.\nBước 3: Dãy đúng là 27, 39, 65, 84."
  },
  {
    "id": "G1_MATH_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh các số trong phạm vi 100",
    "category": "application",
    "difficulty": "medium",
    "question": "Bà có 46 quả cam, bác Ba có 51 quả cam, cô Lan có 49 quả cam. Ai có ít cam nhất?",
    "options": [
      "Cô Lan",
      "Bác Ba",
      "Bà và cô Lan bằng nhau",
      "Bà"
    ],
    "correctIndex": 3,
    "hint": "So sánh ba số 46, 51, 49 để tìm số bé nhất.",
    "explanation": "Bước 1: Loại 51 vì hàng chục là 5 lớn hơn 4.\nBước 2: So sánh 46 và 49: cùng hàng chục 4, nhưng 6 < 9 → 46 < 49.\nBước 3: Số ít nhất là 46 quả cam của bà."
  },
  {
    "id": "G1_MATH_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh các số trong phạm vi 100",
    "category": "application",
    "difficulty": "medium",
    "question": "Điền dấu thích hợp vào chỗ chấm: 40 + 5 ... 54",
    "options": [
      "<",
      "=",
      "+",
      ">"
    ],
    "correctIndex": 0,
    "hint": "Tính 40 + 5 trước rồi so sánh với 54.",
    "explanation": "Bước 1: Vế trái: 40 + 5 = 45.\nBước 2: So sánh 45 và 54: hàng chục 4 < 5 nên 45 < 54.\nBước 3: Điền dấu <."
  },
  {
    "id": "G1_MATH_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh các số trong phạm vi 100",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Sắp xếp các số 73, 37, 79, 31 theo thứ tự từ lớn đến bé:",
    "options": [
      "31, 37, 73, 79",
      "79, 73, 31, 37",
      "79, 73, 37, 31",
      "73, 79, 37, 31"
    ],
    "correctIndex": 2,
    "hint": "So sánh nhóm hàng chục 7 trước (79 và 73), rồi đến nhóm hàng chục 3 (37 và 31).",
    "explanation": "Bước 1: Nhóm hàng chục 7: vì 9 > 3 nên 79 > 73.\nBước 2: Nhóm hàng chục 3: vì 7 > 1 nên 37 > 31.\nBước 3: Thứ tự từ lớn đến bé: 79, 73, 37, 31."
  },
  {
    "id": "G1_MATH_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh các số trong phạm vi 100",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm chữ số thích hợp điền vào chỗ chấm để được số bé nhất thỏa mãn: 6? > 67",
    "options": [
      "7",
      "9",
      "8",
      "6"
    ],
    "correctIndex": 2,
    "hint": "Các chữ số thay được phải lớn hơn 7, chọn chữ số bé nhất trong số đó.",
    "explanation": "Bước 1: Cùng hàng chục là 6 nên cần chữ số hàng đơn vị lớn hơn 7.\nBước 2: Các chữ số thỏa mãn là 8 và 9.\nBước 3: Chữ số bé nhất cần chọn là 8 (được số 68)."
  },
  {
    "id": "G1_MATH_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh các số trong phạm vi 100",
    "category": "exam",
    "difficulty": "medium",
    "question": "Số nào dưới đây vừa lớn hơn 85 vừa bé hơn 90 và là số có tận cùng bằng 7?",
    "options": [
      "97",
      "86",
      "77",
      "87"
    ],
    "correctIndex": 3,
    "hint": "Liệt kê các số nằm giữa 85 và 90.",
    "explanation": "Bước 1: Các số lớn hơn 85 và bé hơn 90 là: 86, 87, 88, 89.\nBước 2: Số có chữ số tận cùng bằng 7 là 87.\nBước 3: Vậy chọn 87."
  },
  {
    "id": "G1_MATH_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "So sánh các số trong phạm vi 100",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong các số 100, 99, 98, 89, hiệu của số lớn nhất và số liền trước nó là:",
    "options": [
      "10",
      "2",
      "11",
      "1"
    ],
    "correctIndex": 3,
    "hint": "Số lớn nhất là 100, tìm số đứng ngay trước nó trong dãy đã cho.",
    "explanation": "Bước 1: Số lớn nhất trong dãy là 100.\nBước 2: Số liền trước của 100 là 99.\nBước 3: Hiệu cần tìm: 100 − 99 = 1."
  },
  {
    "id": "G1_MATH_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ số hai chữ số với số một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 24 + 5 = ?",
    "options": [
      "39",
      "74",
      "29",
      "28"
    ],
    "correctIndex": 2,
    "hint": "Cộng hàng đơn vị: 4 + 5, giữ nguyên hàng chục là 2.",
    "explanation": "Bước 1: Cộng chữ số hàng đơn vị: 4 + 5 = 9.\nBước 2: Hạ chữ số hàng chục là 2.\nBước 3: Kết quả là 29."
  },
  {
    "id": "G1_MATH_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ số hai chữ số với số một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 62 + 6 = ?",
    "options": [
      "69",
      "86",
      "68",
      "67"
    ],
    "correctIndex": 2,
    "hint": "Lấy 2 đơn vị cộng 6 đơn vị rồi ghép với 6 chục.",
    "explanation": "Bước 1: Hàng đơn vị: 2 + 6 = 8.\nBước 2: Hàng chục giữ nguyên: 6.\nBước 3: Vậy 62 + 6 = 68."
  },
  {
    "id": "G1_MATH_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ số hai chữ số với số một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 40 + 7 = ?",
    "options": [
      "46",
      "48",
      "47",
      "74"
    ],
    "correctIndex": 2,
    "hint": "4 chục cộng thêm 7 đơn vị.",
    "explanation": "Bước 1: Hàng đơn vị: 0 + 7 = 7.\nBước 2: Hàng chục giữ nguyên: 4.\nBước 3: Vậy 40 + 7 = 47."
  },
  {
    "id": "G1_MATH_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ số hai chữ số với số một chữ số",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi đặt tính dọc cho phép cộng 35 + 4, chữ số 4 phải viết thẳng cột với chữ số nào?",
    "options": [
      "Bên trái chữ số 3",
      "Chữ số 3",
      "Chữ số 5",
      "Đứng giữa 3 và 5"
    ],
    "correctIndex": 2,
    "hint": "Chữ số đơn vị luôn đặt thẳng cột với chữ số đơn vị.",
    "explanation": "Bước 1: Trong số 35, chữ số 3 là hàng chục, chữ số 5 là hàng đơn vị.\nBước 2: Số 4 là số có 1 chữ số nên thuộc hàng đơn vị.\nBước 3: Vậy chữ số 4 viết thẳng cột với chữ số 5."
  },
  {
    "id": "G1_MATH_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ số hai chữ số với số một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Lớp 1B có 31 học sinh, nay chuyển thêm vào 6 học sinh mới. Hỏi lớp 1B có tất cả bao nhiêu học sinh?",
    "options": [
      "37 học sinh",
      "91 học sinh",
      "38 học sinh",
      "36 học sinh"
    ],
    "correctIndex": 0,
    "hint": "Thực hiện phép cộng 31 + 6.",
    "explanation": "Bước 1: Lập phép tính: 31 + 6.\nBước 2: Hàng đơn vị: 1 + 6 = 7; hàng chục giữ 3 → 37.\nBước 3: Lớp 1B có tất cả 37 học sinh."
  },
  {
    "id": "G1_MATH_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ số hai chữ số với số một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính: 5 + 73 = ?",
    "options": [
      "79",
      "77",
      "78",
      "87"
    ],
    "correctIndex": 2,
    "hint": "Đổi thành 73 + 5 để dễ tính hơn.",
    "explanation": "Bước 1: Đổi chỗ hai số hạng: 5 + 73 = 73 + 5.\nBước 2: Hàng đơn vị: 3 + 5 = 8; hàng chục giữ 7.\nBước 3: Vậy kết quả là 78."
  },
  {
    "id": "G1_MATH_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ số hai chữ số với số một chữ số",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: 52 + 3 + 4 = ?",
    "options": [
      "59",
      "57",
      "58",
      "60"
    ],
    "correctIndex": 0,
    "hint": "Cộng lần lượt từ trái sang phải.",
    "explanation": "Bước 1: Tính 52 + 3 = 55.\nBước 2: Cộng tiếp 4: 55 + 4 = 59.\nBước 3: Kết quả là 59."
  },
  {
    "id": "G1_MATH_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ số hai chữ số với số một chữ số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm số thích hợp điền vào ô trống: 42 + ? = 49",
    "options": [
      "7",
      "8",
      "6",
      "5"
    ],
    "correctIndex": 0,
    "hint": "So sánh hai chữ số hàng đơn vị: 2 cộng mấy bằng 9?",
    "explanation": "Bước 1: Hàng chục không đổi (đều là 4).\nBước 2: Hàng đơn vị: 2 + ? = 9 → ? = 9 − 2 = 7.\nBước 3: Kiểm tra: 42 + 7 = 49 (đúng)."
  },
  {
    "id": "G1_MATH_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ số hai chữ số với số một chữ số",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sợi dây thứ nhất dài 81 cm, sợi dây thứ hai dài 8 cm. Cả hai sợi dây dài bao nhiêu xăng-ti-mét?",
    "options": [
      "98 cm",
      "90 cm",
      "88 cm",
      "89 cm"
    ],
    "correctIndex": 3,
    "hint": "Cộng hai số đo rồi ghi kèm đơn vị cm.",
    "explanation": "Bước 1: Lập phép tính: 81 cm + 8 cm.\nBước 2: Hàng đơn vị: 1 + 8 = 9; hàng chục giữ 8 → 89.\nBước 3: Cả hai sợi dây dài 89 cm."
  },
  {
    "id": "G1_MATH_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ số hai chữ số với số một chữ số",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điền dấu thích hợp vào chỗ chấm: 33 + 5 ... 31 + 6",
    "options": [
      ">",
      "+",
      "<",
      "="
    ],
    "correctIndex": 0,
    "hint": "Tính tổng cả hai vế rồi mới so sánh.",
    "explanation": "Bước 1: Vế trái: 33 + 5 = 38.\nBước 2: Vế phải: 31 + 6 = 37.\nBước 3: Vì 38 > 37 nên điền dấu >."
  },
  {
    "id": "G1_MATH_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ hai số có hai chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 32 + 45 = ?",
    "options": [
      "76",
      "77",
      "78",
      "67"
    ],
    "correctIndex": 1,
    "hint": "Cộng đơn vị với đơn vị, cộng chục với chục.",
    "explanation": "Bước 1: Hàng đơn vị: 2 + 5 = 7.\nBước 2: Hàng chục: 3 + 4 = 7.\nBước 3: Vậy 32 + 45 = 77."
  },
  {
    "id": "G1_MATH_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ hai số có hai chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 21 + 56 = ?",
    "options": [
      "78",
      "76",
      "77",
      "67"
    ],
    "correctIndex": 2,
    "hint": "Lấy 1 + 6 ở hàng đơn vị và 2 + 5 ở hàng chục.",
    "explanation": "Bước 1: Hàng đơn vị: 1 + 6 = 7.\nBước 2: Hàng chục: 2 + 5 = 7.\nBước 3: Vậy 21 + 56 = 77."
  },
  {
    "id": "G1_MATH_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ hai số có hai chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 43 + 35 = ?",
    "options": [
      "88",
      "68",
      "77",
      "78"
    ],
    "correctIndex": 3,
    "hint": "Đặt tính thẳng cột: chục thẳng chục, đơn vị thẳng đơn vị.",
    "explanation": "Bước 1: Cộng hàng đơn vị: 3 + 5 = 8.\nBước 2: Cộng hàng chục: 4 + 3 = 7.\nBước 3: Kết quả là 78."
  },
  {
    "id": "G1_MATH_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ hai số có hai chữ số",
    "category": "application",
    "difficulty": "easy",
    "question": "Thùng thứ nhất có 24 lít dầu, thùng thứ hai có 32 lít dầu. Hỏi cả hai thùng có tất cả bao nhiêu lít dầu?",
    "options": [
      "46 lít dầu",
      "57 lít dầu",
      "56 lít dầu",
      "55 lít dầu"
    ],
    "correctIndex": 2,
    "hint": "Thực hiện phép cộng 24 + 32.",
    "explanation": "Bước 1: Lập phép tính: 24 + 32.\nBước 2: Đơn vị: 4 + 2 = 6; chục: 2 + 3 = 5 → 56.\nBước 3: Cả hai thùng có 56 lít dầu."
  },
  {
    "id": "G1_MATH_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ hai số có hai chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính: 60 + 28 = ?",
    "options": [
      "86",
      "80",
      "88",
      "78"
    ],
    "correctIndex": 2,
    "hint": "Cộng 6 chục với 2 chục, giữ nguyên 8 đơn vị.",
    "explanation": "Bước 1: Hàng đơn vị: 0 + 8 = 8.\nBước 2: Hàng chục: 6 + 2 = 8.\nBước 3: Vậy 60 + 28 = 88."
  },
  {
    "id": "G1_MATH_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ hai số có hai chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Vườn nhà bác Tư có 45 cây cam và 34 cây bưởi. Hỏi vườn nhà bác Tư có tất cả bao nhiêu cây?",
    "options": [
      "79 cây",
      "89 cây",
      "78 cây",
      "69 cây"
    ],
    "correctIndex": 0,
    "hint": "Cộng số cây cam với số cây bưởi.",
    "explanation": "Bước 1: Lập phép tính: 45 + 34.\nBước 2: Đơn vị: 5 + 4 = 9; chục: 4 + 3 = 7 → 79.\nBước 3: Vườn nhà bác Tư có tất cả 79 cây."
  },
  {
    "id": "G1_MATH_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ hai số có hai chữ số",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Điền dấu thích hợp vào chỗ chấm: 31 + 25 ... 22 + 34",
    "options": [
      "<",
      "+",
      "=",
      ">"
    ],
    "correctIndex": 2,
    "hint": "Tính từng phép cộng ở hai vế rồi so sánh kết quả.",
    "explanation": "Bước 1: Vế trái: 31 + 25 = 56.\nBước 2: Vế phải: 22 + 34 = 56.\nBước 3: Vì 56 = 56 nên điền dấu =."
  },
  {
    "id": "G1_MATH_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ hai số có hai chữ số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm tổng của số lớn nhất có một chữ số và số 50:",
    "options": [
      "59",
      "58",
      "60",
      "51"
    ],
    "correctIndex": 0,
    "hint": "Số lớn nhất có một chữ số là 9.",
    "explanation": "Bước 1: Xác định số lớn nhất có một chữ số: đó là số 9.\nBước 2: Thực hiện phép cộng: 50 + 9 = 59.\nBước 3: Đáp án là 59."
  },
  {
    "id": "G1_MATH_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ hai số có hai chữ số",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tính biểu thức: 12 + 23 + 41 = ?",
    "options": [
      "75",
      "76",
      "66",
      "77"
    ],
    "correctIndex": 1,
    "hint": "Cộng hai số đầu trước rồi cộng tiếp số thứ ba.",
    "explanation": "Bước 1: Tính 12 + 23 = 35.\nBước 2: Cộng tiếp 41: 35 + 41 = 76.\nBước 3: Vậy kết quả là 76."
  },
  {
    "id": "G1_MATH_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cộng không nhớ hai số có hai chữ số",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thay mỗi dấu ? bằng cùng một chữ số sao cho: ?2 + 3? = 76",
    "options": [
      "5",
      "2",
      "4",
      "3"
    ],
    "correctIndex": 2,
    "hint": "Xem hàng đơn vị trước: 2 + ? = 6.",
    "explanation": "Bước 1: Xét hàng đơn vị: 2 + ? = 6 → ? = 4.\nBước 2: Kiểm tra hàng chục: 4 + 3 = 7 (khớp với 76).\nBước 3: Vậy chữ số cần tìm là 4 (42 + 34 = 76)."
  },
  {
    "id": "G1_MATH_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ số hai chữ số cho số một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 48 − 5 = ?",
    "options": [
      "43",
      "44",
      "34",
      "42"
    ],
    "correctIndex": 0,
    "hint": "Trừ hàng đơn vị (8 − 5) và giữ nguyên hàng chục (4).",
    "explanation": "Bước 1: Hàng đơn vị: 8 − 5 = 3.\nBước 2: Hàng chục giữ nguyên là 4.\nBước 3: Vậy 48 − 5 = 43."
  },
  {
    "id": "G1_MATH_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ số hai chữ số cho số một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 76 − 4 = ?",
    "options": [
      "36",
      "71",
      "73",
      "72"
    ],
    "correctIndex": 3,
    "hint": "Lấy 6 trừ 4 rồi ghép với 7 chục.",
    "explanation": "Bước 1: Hàng đơn vị: 6 − 4 = 2.\nBước 2: Hàng chục giữ nguyên là 7.\nBước 3: Vậy 76 − 4 = 72."
  },
  {
    "id": "G1_MATH_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ số hai chữ số cho số một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 59 − 9 = ?",
    "options": [
      "49",
      "5",
      "50",
      "51"
    ],
    "correctIndex": 2,
    "hint": "Bỏ hết 9 đơn vị từ 59 thì còn lại đúng số tròn chục nào?",
    "explanation": "Bước 1: Hàng đơn vị: 9 − 9 = 0.\nBước 2: Hàng chục giữ nguyên là 5.\nBước 3: Vậy 59 − 9 = 50."
  },
  {
    "id": "G1_MATH_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ số hai chữ số cho số một chữ số",
    "category": "application",
    "difficulty": "easy",
    "question": "Quyển truyện dày 38 trang. Minh đã đọc được 6 trang. Hỏi Minh còn phải đọc bao nhiêu trang nữa?",
    "options": [
      "31 trang",
      "32 trang",
      "33 trang",
      "44 trang"
    ],
    "correctIndex": 1,
    "hint": "Lấy tổng số trang trừ đi số trang đã đọc.",
    "explanation": "Bước 1: Lập phép tính: 38 − 6.\nBước 2: Đơn vị: 8 − 6 = 2; chục giữ nguyên 3 → 32.\nBước 3: Minh còn phải đọc 32 trang nữa."
  },
  {
    "id": "G1_MATH_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ số hai chữ số cho số một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính: 87 − 0 = ?",
    "options": [
      "87",
      "86",
      "80",
      "0"
    ],
    "correctIndex": 0,
    "hint": "Bất kỳ số nào trừ đi 0 vẫn bằng chính nó.",
    "explanation": "Bước 1: Trừ đi 0 nghĩa là không bớt đơn vị nào.\nBước 2: Giá trị 87 giữ nguyên.\nBước 3: Vậy 87 − 0 = 87."
  },
  {
    "id": "G1_MATH_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ số hai chữ số cho số một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Một tấm vải dài 65 cm, cô thợ may cắt đi 3 cm. Hỏi tấm vải còn lại dài bao nhiêu?",
    "options": [
      "61 cm",
      "62 cm",
      "63 cm",
      "68 cm"
    ],
    "correctIndex": 1,
    "hint": "Thực hiện phép trừ 65 − 3 rồi ghi đơn vị cm.",
    "explanation": "Bước 1: Lập phép tính: 65 cm − 3 cm.\nBước 2: Đơn vị: 5 − 3 = 2; chục giữ 6 → 62.\nBước 3: Tấm vải còn lại dài 62 cm."
  },
  {
    "id": "G1_MATH_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ số hai chữ số cho số một chữ số",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Tính biểu thức: 98 − 5 − 2 = ?",
    "options": [
      "91",
      "93",
      "92",
      "90"
    ],
    "correctIndex": 0,
    "hint": "Trừ lần lượt từ trái sang phải.",
    "explanation": "Bước 1: Tính 98 − 5 = 93.\nBước 2: Trừ tiếp 2: 93 − 2 = 91.\nBước 3: Kết quả là 91."
  },
  {
    "id": "G1_MATH_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ số hai chữ số cho số một chữ số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm số thích hợp điền vào ô trống: 69 − ? = 63",
    "options": [
      "5",
      "7",
      "4",
      "6"
    ],
    "correctIndex": 3,
    "hint": "So sánh chữ số hàng đơn vị: 9 trừ mấy bằng 3?",
    "explanation": "Bước 1: Hàng chục giữ nguyên là 6.\nBước 2: Hàng đơn vị: 9 − ? = 3 → ? = 9 − 3 = 6.\nBước 3: Kiểm tra: 69 − 6 = 63 (đúng)."
  },
  {
    "id": "G1_MATH_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ số hai chữ số cho số một chữ số",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điền dấu thích hợp vào chỗ chấm: 47 − 4 ... 45 − 3",
    "options": [
      "<",
      "−",
      ">",
      "="
    ],
    "correctIndex": 2,
    "hint": "Tính kết quả từng vế rồi so sánh.",
    "explanation": "Bước 1: Vế trái: 47 − 4 = 43.\nBước 2: Vế phải: 45 − 3 = 42.\nBước 3: Vì 43 > 42 nên điền dấu >."
  },
  {
    "id": "G1_MATH_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ số hai chữ số cho số một chữ số",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trang có 57 cái nhãn vở. Trang dùng 4 cái dán vở Toán và 2 cái dán vở Tiếng Việt. Hỏi Trang còn lại bao nhiêu cái nhãn vở?",
    "options": [
      "50 cái",
      "52 cái",
      "51 cái",
      "53 cái"
    ],
    "correctIndex": 2,
    "hint": "Trừ lần lượt số nhãn vở đã dùng cho cả hai quyển vở.",
    "explanation": "Bước 1: Sau khi dán vở Toán: 57 − 4 = 53 cái.\nBước 2: Sau khi dán vở Tiếng Việt: 53 − 2 = 51 cái.\nBước 3: Trang còn lại 51 cái nhãn vở."
  },
  {
    "id": "G1_MATH_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ hai số có hai chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 67 − 24 = ?",
    "options": [
      "44",
      "34",
      "42",
      "43"
    ],
    "correctIndex": 3,
    "hint": "Trừ đơn vị cho đơn vị, trừ chục cho chục.",
    "explanation": "Bước 1: Hàng đơn vị: 7 − 4 = 3.\nBước 2: Hàng chục: 6 − 2 = 4.\nBước 3: Vậy 67 − 24 = 43."
  },
  {
    "id": "G1_MATH_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ hai số có hai chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 89 − 35 = ?",
    "options": [
      "55",
      "54",
      "45",
      "53"
    ],
    "correctIndex": 1,
    "hint": "Lấy 9 − 5 ở hàng đơn vị và 8 − 3 ở hàng chục.",
    "explanation": "Bước 1: Hàng đơn vị: 9 − 5 = 4.\nBước 2: Hàng chục: 8 − 3 = 5.\nBước 3: Vậy 89 − 35 = 54."
  },
  {
    "id": "G1_MATH_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ hai số có hai chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 75 − 45 = ?",
    "options": [
      "31",
      "20",
      "30",
      "40"
    ],
    "correctIndex": 2,
    "hint": "Hai chữ số hàng đơn vị đều là 5 nên trừ nhau bằng 0.",
    "explanation": "Bước 1: Hàng đơn vị: 5 − 5 = 0.\nBước 2: Hàng chục: 7 − 4 = 3.\nBước 3: Vậy 75 − 45 = 30."
  },
  {
    "id": "G1_MATH_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ hai số có hai chữ số",
    "category": "application",
    "difficulty": "easy",
    "question": "Rổ cam có 58 quả. Mẹ đem biếu bà 23 quả. Hỏi trong rổ còn lại bao nhiêu quả cam?",
    "options": [
      "25 quả cam",
      "35 quả cam",
      "36 quả cam",
      "34 quả cam"
    ],
    "correctIndex": 1,
    "hint": "Thực hiện phép trừ 58 − 23.",
    "explanation": "Bước 1: Lập phép tính: 58 − 23.\nBước 2: Đơn vị: 8 − 3 = 5; chục: 5 − 2 = 3 → 35.\nBước 3: Trong rổ còn lại 35 quả cam."
  },
  {
    "id": "G1_MATH_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ hai số có hai chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính: 94 − 91 = ?",
    "options": [
      "3",
      "4",
      "2",
      "13"
    ],
    "correctIndex": 0,
    "hint": "Khi hàng chục trừ nhau bằng 0 thì không cần viết chữ số 0 đứng đầu.",
    "explanation": "Bước 1: Hàng đơn vị: 4 − 1 = 3.\nBước 2: Hàng chục: 9 − 9 = 0.\nBước 3: Vậy 94 − 91 = 3."
  },
  {
    "id": "G1_MATH_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ hai số có hai chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Đội A trồng được 47 cây, đội B trồng được 25 cây. Đội A trồng nhiều hơn đội B bao nhiêu cây?",
    "options": [
      "23 cây",
      "72 cây",
      "22 cây",
      "21 cây"
    ],
    "correctIndex": 2,
    "hint": "Lấy số cây đội A trừ đi số cây đội B.",
    "explanation": "Bước 1: Lập phép tính: 47 − 25.\nBước 2: Đơn vị: 7 − 5 = 2; chục: 4 − 2 = 2 → 22.\nBước 3: Đội A trồng nhiều hơn đội B 22 cây."
  },
  {
    "id": "G1_MATH_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ hai số có hai chữ số",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: 78 − 23 + 12 = ?",
    "options": [
      "66",
      "67",
      "68",
      "57"
    ],
    "correctIndex": 1,
    "hint": "Thực hiện phép trừ trước rồi cộng sau.",
    "explanation": "Bước 1: Tính 78 − 23 = 55.\nBước 2: Cộng thêm 12: 55 + 12 = 67.\nBước 3: Kết quả là 67."
  },
  {
    "id": "G1_MATH_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ hai số có hai chữ số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hiệu của số lớn nhất có hai chữ số (99) và số 45 là:",
    "options": [
      "54",
      "44",
      "53",
      "55"
    ],
    "correctIndex": 0,
    "hint": "Lập phép trừ 99 − 45.",
    "explanation": "Bước 1: Số lớn nhất có hai chữ số là 99.\nBước 2: Tính 99 − 45: đơn vị 9 − 5 = 4; chục 9 − 4 = 5.\nBước 3: Kết quả là 54."
  },
  {
    "id": "G1_MATH_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ hai số có hai chữ số",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cây tre dài 86 cm, người ta cưa bớt đi một đoạn thì còn lại 52 cm. Hỏi đoạn đã cưa dài bao nhiêu?",
    "options": [
      "35 cm",
      "33 cm",
      "44 cm",
      "34 cm"
    ],
    "correctIndex": 3,
    "hint": "Lấy độ dài ban đầu trừ đi độ dài còn lại.",
    "explanation": "Bước 1: Lập phép tính: 86 cm − 52 cm.\nBước 2: Đơn vị: 6 − 2 = 4; chục: 8 − 5 = 3 → 34.\nBước 3: Đoạn đã cưa dài 34 cm."
  },
  {
    "id": "G1_MATH_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Trừ không nhớ hai số có hai chữ số",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điền số thích hợp vào chỗ chấm: ... + 32 = 76",
    "options": [
      "43",
      "45",
      "34",
      "44"
    ],
    "correctIndex": 3,
    "hint": "Lấy tổng 76 trừ đi số đã biết 32.",
    "explanation": "Bước 1: Lập phép tính ngược: 76 − 32.\nBước 2: Đơn vị: 6 − 2 = 4; chục: 7 − 3 = 4 → 44.\nBước 3: Kiểm tra: 44 + 32 = 76 (đúng)."
  },
  {
    "id": "G1_MATH_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các ngày trong tuần",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngày đầu tiên trong tuần lễ đi học là thứ mấy?",
    "options": [
      "Thứ Ba",
      "Thứ Hai",
      "Chủ nhật",
      "Thứ Bảy"
    ],
    "correctIndex": 1,
    "hint": "Sáng đầu tuần em thường làm lễ chào cờ vào thứ mấy?",
    "explanation": "Bước 1: Thứ tự 7 ngày trong tuần: Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu, Thứ Bảy, Chủ nhật.\nBước 2: Ngày bắt đầu tuần lễ đi học (ngày chào cờ) là Thứ Hai.\nBước 3: Đáp án là Thứ Hai."
  },
  {
    "id": "G1_MATH_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các ngày trong tuần",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngày đứng ngay sau Thứ Năm là thứ mấy?",
    "options": [
      "Thứ Bảy",
      "Thứ Sáu",
      "Thứ Tư",
      "Chủ nhật"
    ],
    "correctIndex": 1,
    "hint": "Đọc tiếp thứ tự: Thứ Tư, Thứ Năm, ...",
    "explanation": "Bước 1: Thứ tự các ngày: ... Thứ Năm → Thứ Sáu → Thứ Bảy ...\nBước 2: Ngày kế tiếp sau Thứ Năm là Thứ Sáu.\nBước 3: Đáp án đúng là Thứ Sáu."
  },
  {
    "id": "G1_MATH_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các ngày trong tuần",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngày đứng ngay trước Chủ nhật là thứ mấy?",
    "options": [
      "Thứ Sáu",
      "Thứ Hai",
      "Thứ Bảy",
      "Thứ Năm"
    ],
    "correctIndex": 2,
    "hint": "Em thường được nghỉ cuối tuần vào hai ngày nào liên tiếp?",
    "explanation": "Bước 1: Hai ngày cuối tuần liên tiếp là Thứ Bảy và Chủ nhật.\nBước 2: Ngày đứng liền trước Chủ nhật là Thứ Bảy.\nBước 3: Đáp án đúng là Thứ Bảy."
  },
  {
    "id": "G1_MATH_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các ngày trong tuần",
    "category": "application",
    "difficulty": "easy",
    "question": "Nếu hôm nay là Thứ Tư thì ngày mai là thứ mấy?",
    "options": [
      "Thứ Sáu",
      "Thứ Ba",
      "Thứ Hai",
      "Thứ Năm"
    ],
    "correctIndex": 3,
    "hint": "Ngày mai là ngày ngay sau hôm nay.",
    "explanation": "Bước 1: Hôm nay là Thứ Tư.\nBước 2: Ngày mai là ngày kế sau Thứ Tư: Thứ Tư → Thứ Năm.\nBước 3: Vậy ngày mai là Thứ Năm."
  },
  {
    "id": "G1_MATH_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các ngày trong tuần",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu hôm nay là Thứ Ba thì hôm qua là thứ mấy?",
    "options": [
      "Thứ Năm",
      "Chủ nhật",
      "Thứ Tư",
      "Thứ Hai"
    ],
    "correctIndex": 3,
    "hint": "Hôm qua là ngày ngay trước hôm nay.",
    "explanation": "Bước 1: Hôm nay là Thứ Ba.\nBước 2: Lùi lại 1 ngày trước Thứ Ba là Thứ Hai.\nBước 3: Vậy hôm qua là Thứ Hai."
  },
  {
    "id": "G1_MATH_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các ngày trong tuần",
    "category": "application",
    "difficulty": "medium",
    "question": "Học sinh lớp 1 thường đi học 5 ngày từ Thứ Hai đến Thứ Sáu. Em được nghỉ học mấy ngày cuối tuần?",
    "options": [
      "4 ngày",
      "3 ngày",
      "2 ngày",
      "1 ngày"
    ],
    "correctIndex": 2,
    "hint": "Một tuần có 7 ngày, em đã đi học 5 ngày.",
    "explanation": "Bước 1: Một tuần lễ có 7 ngày, trừ đi 5 ngày đi học.\nBước 2: Tính: 7 − 5 = 2 ngày (Thứ Bảy và Chủ nhật).\nBước 3: Em được nghỉ 2 ngày cuối tuần."
  },
  {
    "id": "G1_MATH_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các ngày trong tuần",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Nếu hôm nay là Thứ Sáu thì ngày kia (2 ngày nữa) là ngày nào?",
    "options": [
      "Thứ Bảy",
      "Thứ Hai",
      "Thứ Năm",
      "Chủ nhật"
    ],
    "correctIndex": 3,
    "hint": "Đếm tiến thêm 2 ngày kể từ Thứ Sáu.",
    "explanation": "Bước 1: Hôm nay: Thứ Sáu.\nBước 2: Thêm 1 ngày (ngày mai): Thứ Bảy.\nBước 3: Thêm 1 ngày nữa (ngày kia): Chủ nhật."
  },
  {
    "id": "G1_MATH_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các ngày trong tuần",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu hôm qua là Thứ Bảy thì hôm nay là ngày nào và ngày mai là thứ mấy?",
    "options": [
      "Hôm nay Thứ Hai, ngày mai Thứ Ba",
      "Hôm nay Chủ nhật, ngày mai Thứ Hai",
      "Hôm nay Thứ Sáu, ngày mai Thứ Bảy",
      "Hôm nay Chủ nhật, ngày mai Thứ Bảy"
    ],
    "correctIndex": 1,
    "hint": "Tìm hôm nay (sau Thứ Bảy) trước rồi tìm ngày mai.",
    "explanation": "Bước 1: Hôm qua là Thứ Bảy → hôm nay là Chủ nhật.\nBước 2: Ngày kế tiếp sau Chủ nhật là đầu tuần mới: Thứ Hai.\nBước 3: Vậy hôm nay Chủ nhật, ngày mai Thứ Hai."
  },
  {
    "id": "G1_MATH_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các ngày trong tuần",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ngày nào nằm giữa Thứ Hai và Thứ Tư?",
    "options": [
      "Thứ Sáu",
      "Thứ Ba",
      "Chủ nhật",
      "Thứ Năm"
    ],
    "correctIndex": 1,
    "hint": "Đọc thứ tự: Thứ Hai, ?, Thứ Tư.",
    "explanation": "Bước 1: Thứ tự ba ngày liên tiếp: Thứ Hai → Thứ Ba → Thứ Tư.\nBước 2: Ngày nằm chính giữa là Thứ Ba.\nBước 3: Đáp án là Thứ Ba."
  },
  {
    "id": "G1_MATH_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Các ngày trong tuần",
    "category": "exam",
    "difficulty": "hard",
    "question": "Minh có lịch học bơi vào Thứ Ba. Nếu hôm nay là Chủ nhật thì mấy ngày nữa Minh đến lịch học bơi?",
    "options": [
      "4 ngày nữa",
      "2 ngày nữa",
      "3 ngày nữa",
      "1 ngày nữa"
    ],
    "correctIndex": 1,
    "hint": "Đếm tiến từ Chủ nhật đến Thứ Ba.",
    "explanation": "Bước 1: Từ Chủ nhật đếm sang Thứ Hai là 1 ngày.\nBước 2: Từ Thứ Hai đếm sang Thứ Ba là thêm 1 ngày nữa (tổng cộng 2 ngày).\nBước 3: Vậy 2 ngày nữa Minh đến lịch học bơi."
  },
  {
    "id": "G1_MATH_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xem giờ đúng trên đồng hồ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trên mặt đồng hồ kim, kim nào dùng để chỉ giờ?",
    "options": [
      "Kim ngắn",
      "Vòng tròn ngoài cùng",
      "Kim giây mảnh nhất",
      "Kim dài"
    ],
    "correctIndex": 0,
    "hint": "Kim chỉ giờ ngắn hơn kim chỉ phút.",
    "explanation": "Bước 1: Đồng hồ cơ bản có kim ngắn và kim dài.\nBước 2: Kim ngắn chỉ giờ; kim dài chỉ phút.\nBước 3: Vậy kim chỉ giờ là kim ngắn."
  },
  {
    "id": "G1_MATH_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xem giờ đúng trên đồng hồ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi đồng hồ chỉ GIỜ ĐÚNG, kim dài luôn chỉ vào số mấy?",
    "options": [
      "Số 9",
      "Số 3",
      "Số 12",
      "Số 6"
    ],
    "correctIndex": 2,
    "hint": "Số nằm trên đỉnh cao nhất của mặt đồng hồ.",
    "explanation": "Bước 1: Khi đọc giờ đúng (ví dụ 3 giờ, 7 giờ, 9 giờ), kim dài đứng thẳng lên trên.\nBước 2: Vị trí trên đỉnh mặt đồng hồ là số 12.\nBước 3: Vậy kim dài luôn chỉ vào số 12."
  },
  {
    "id": "G1_MATH_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xem giờ đúng trên đồng hồ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kim ngắn chỉ số 7, kim dài chỉ số 12. Đồng hồ đang chỉ mấy giờ?",
    "options": [
      "12 giờ",
      "8 giờ",
      "7 giờ",
      "6 giờ"
    ],
    "correctIndex": 2,
    "hint": "Kim dài chỉ 12 nên đọc số ở đầu kim ngắn.",
    "explanation": "Bước 1: Kim dài chỉ số 12 báo hiệu giờ đúng.\nBước 2: Kim ngắn chỉ số 7.\nBước 3: Vậy đồng hồ đang chỉ 7 giờ."
  },
  {
    "id": "G1_MATH_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xem giờ đúng trên đồng hồ",
    "category": "application",
    "difficulty": "easy",
    "question": "Kim ngắn chỉ số 9, kim dài chỉ số 12. Em đọc là mấy giờ?",
    "options": [
      "9 giờ",
      "3 giờ",
      "10 giờ",
      "12 giờ"
    ],
    "correctIndex": 0,
    "hint": "Đọc đúng giờ theo vị trí kim ngắn.",
    "explanation": "Bước 1: Kim dài ở số 12 → giờ đúng.\nBước 2: Kim ngắn ở số 9.\nBước 3: Đồng hồ chỉ 9 giờ."
  },
  {
    "id": "G1_MATH_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xem giờ đúng trên đồng hồ",
    "category": "application",
    "difficulty": "medium",
    "question": "Kim ngắn và kim dài cùng chỉ trùng vào số 12. Hỏi lúc này đồng hồ chỉ mấy giờ?",
    "options": [
      "1 giờ",
      "6 giờ",
      "11 giờ",
      "12 giờ"
    ],
    "correctIndex": 3,
    "hint": "Vào buổi trưa khi hai kim chập lại thẳng đứng là mấy giờ?",
    "explanation": "Bước 1: Kim dài chỉ số 12 → giờ đúng.\nBước 2: Kim ngắn cũng chỉ đúng vào số 12.\nBước 3: Vậy đồng hồ chỉ 12 giờ."
  },
  {
    "id": "G1_MATH_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xem giờ đúng trên đồng hồ",
    "category": "application",
    "difficulty": "medium",
    "question": "Mặt đồng hồ có kim ngắn chỉ số 6 và kim dài chỉ số 12. Hai kim lúc này tạo thành đường gì?",
    "options": [
      "Hình tròn",
      "Đường nằm ngang",
      "Đường thẳng đứng",
      "Hình tam giác"
    ],
    "correctIndex": 2,
    "hint": "Số 12 ở trên cùng, số 6 ở dưới cùng đối diện nhau.",
    "explanation": "Bước 1: Số 12 nằm ở đỉnh trên, số 6 nằm ở đáy dưới của mặt đồng hồ.\nBước 2: Kim dài chỉ lên 12, kim ngắn chỉ xuống 6.\nBước 3: Hai kim nối thành một đường thẳng đứng (chỉ 6 giờ)."
  },
  {
    "id": "G1_MATH_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xem giờ đúng trên đồng hồ",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Bây giờ là 8 giờ sáng. Em học bài xong sau 2 giờ nữa thì lúc đó đồng hồ chỉ mấy giờ?",
    "options": [
      "11 giờ",
      "9 giờ",
      "6 giờ",
      "10 giờ"
    ],
    "correctIndex": 3,
    "hint": "Cộng thêm 2 giờ vào 8 giờ.",
    "explanation": "Bước 1: Thời điểm bắt đầu: 8 giờ.\nBước 2: Sau 2 giờ nữa: 8 + 2 = 10 giờ.\nBước 3: Lúc đó đồng hồ chỉ 10 giờ."
  },
  {
    "id": "G1_MATH_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xem giờ đúng trên đồng hồ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lan ăn tối lúc 7 giờ tối và đi ngủ sau đó 2 giờ. Kim ngắn đồng hồ chỉ số mấy khi Lan đi ngủ?",
    "options": [
      "Số 9",
      "Số 8",
      "Số 10",
      "Số 12"
    ],
    "correctIndex": 0,
    "hint": "Tính giờ Lan đi ngủ trước, sau đó suy ra vị trí kim ngắn.",
    "explanation": "Bước 1: Giờ Lan đi ngủ: 7 + 2 = 9 giờ tối.\nBước 2: Lúc 9 giờ đúng, kim dài chỉ số 12.\nBước 3: Kim ngắn chỉ số 9."
  },
  {
    "id": "G1_MATH_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xem giờ đúng trên đồng hồ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Để biểu diễn 3 giờ đúng trên đồng hồ kim, vị trí của kim ngắn và kim dài lần lượt là:",
    "options": [
      "Kim ngắn chỉ số 3, kim dài chỉ số 12",
      "Kim ngắn chỉ số 3, kim dài chỉ số 6",
      "Cả hai kim chỉ số 3",
      "Kim ngắn chỉ số 12, kim dài chỉ số 3"
    ],
    "correctIndex": 0,
    "hint": "Nhớ kim ngắn chỉ giờ, kim dài chỉ số 12 khi giờ đúng.",
    "explanation": "Bước 1: 3 giờ đúng nên kim dài chỉ số 12.\nBước 2: Kim ngắn chỉ giờ nên chỉ đúng số 3.\nBước 3: Đáp án là kim ngắn chỉ số 3, kim dài chỉ số 12."
  },
  {
    "id": "G1_MATH_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Xem giờ đúng trên đồng hồ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bộ phim hoạt hình bắt đầu lúc 5 giờ chiều và kết thúc lúc 6 giờ chiều. Bộ phim kéo dài bao lâu?",
    "options": [
      "2 giờ",
      "3 giờ",
      "1 giờ",
      "11 giờ"
    ],
    "correctIndex": 2,
    "hint": "Lấy giờ kết thúc trừ giờ bắt đầu.",
    "explanation": "Bước 1: Giờ bắt đầu là 5 giờ, giờ kết thúc là 6 giờ.\nBước 2: Khoảng thời gian: 6 − 5 = 1 giờ.\nBước 3: Bộ phim kéo dài 1 giờ."
  },
  {
    "id": "G1_MATH_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 42 + 27 = ?",
    "options": [
      "59",
      "69",
      "79",
      "68"
    ],
    "correctIndex": 1,
    "hint": "Cộng đơn vị trước (2 + 7), sau đó cộng chục (4 + 2).",
    "explanation": "Bước 1: Hàng đơn vị: 2 + 7 = 9.\nBước 2: Hàng chục: 4 + 2 = 6.\nBước 3: Vậy 42 + 27 = 69."
  },
  {
    "id": "G1_MATH_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính: 86 − 34 = ?",
    "options": [
      "53",
      "52",
      "42",
      "51"
    ],
    "correctIndex": 1,
    "hint": "Trừ đơn vị (6 − 4), sau đó trừ chục (8 − 3).",
    "explanation": "Bước 1: Hàng đơn vị: 6 − 4 = 2.\nBước 2: Hàng chục: 8 − 3 = 5.\nBước 3: Vậy 86 − 34 = 52."
  },
  {
    "id": "G1_MATH_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số gồm 9 chục và 5 đơn vị là số nào?",
    "options": [
      "90",
      "96",
      "95",
      "59"
    ],
    "correctIndex": 2,
    "hint": "9 chục là 90, thêm 5 đơn vị.",
    "explanation": "Bước 1: Chữ số hàng chục là 9 (90).\nBước 2: Chữ số hàng đơn vị là 5.\nBước 3: Ghép lại ta được số 95."
  },
  {
    "id": "G1_MATH_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm học",
    "category": "application",
    "difficulty": "easy",
    "question": "Trên cây có 25 quả cam chín và 14 quả cam xanh. Hỏi trên cây có tất cả bao nhiêu quả cam?",
    "options": [
      "39 quả cam",
      "11 quả cam",
      "38 quả cam",
      "49 quả cam"
    ],
    "correctIndex": 0,
    "hint": "Dùng phép cộng 25 + 14.",
    "explanation": "Bước 1: Lập phép tính: 25 + 14.\nBước 2: Đơn vị: 5 + 4 = 9; chục: 2 + 1 = 3 → 39.\nBước 3: Trên cây có tất cả 39 quả cam."
  },
  {
    "id": "G1_MATH_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm học",
    "category": "application",
    "difficulty": "medium",
    "question": "Khối hình nào có cả 6 mặt đều là hình vuông bằng nhau?",
    "options": [
      "Hình tam giác",
      "Khối hộp chữ nhật",
      "Khối lập phương",
      "Hình tròn"
    ],
    "correctIndex": 2,
    "hint": "Nhớ hình dạng của con xúc xắc.",
    "explanation": "Bước 1: Khối hộp chữ nhật có các mặt hình chữ nhật; hình tam giác và hình tròn là hình phẳng.\nBước 2: Khối lập phương có đúng 6 mặt đều là hình vuông bằng nhau.\nBước 3: Đáp án là khối lập phương."
  },
  {
    "id": "G1_MATH_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm học",
    "category": "application",
    "difficulty": "medium",
    "question": "Băng giấy A dài 24 cm, băng giấy B dài 13 cm. Cả hai băng giấy nối lại dài bao nhiêu?",
    "options": [
      "11 cm",
      "36 cm",
      "38 cm",
      "37 cm"
    ],
    "correctIndex": 3,
    "hint": "Cộng hai số đo rồi kèm đơn vị cm.",
    "explanation": "Bước 1: Lập phép tính: 24 cm + 13 cm.\nBước 2: Đơn vị: 4 + 3 = 7; chục: 2 + 1 = 3 → 37.\nBước 3: Cả hai băng giấy dài 37 cm."
  },
  {
    "id": "G1_MATH_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm học",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Tính giá trị biểu thức: 65 − 20 + 13 = ?",
    "options": [
      "59",
      "48",
      "57",
      "58"
    ],
    "correctIndex": 3,
    "hint": "Thực hiện trừ trước từ trái sang phải rồi cộng 13.",
    "explanation": "Bước 1: Tính 65 − 20 = 45.\nBước 2: Cộng tiếp 13: 45 + 13 = 58.\nBước 3: Kết quả là 58."
  },
  {
    "id": "G1_MATH_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm học",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hôm nay là Thứ Năm. Mai nói 3 ngày nữa là ngày sinh nhật của Mai. Hỏi sinh nhật Mai rơi vào ngày nào trong tuần?",
    "options": [
      "Thứ Hai",
      "Chủ nhật",
      "Thứ Sáu",
      "Thứ Bảy"
    ],
    "correctIndex": 1,
    "hint": "Đếm tiến 3 ngày sau Thứ Năm.",
    "explanation": "Bước 1: Thêm 1 ngày: Thứ Sáu.\nBước 2: Thêm 2 ngày: Thứ Bảy.\nBước 3: Thêm 3 ngày: Chủ nhật → sinh nhật Mai vào Chủ nhật."
  },
  {
    "id": "G1_MATH_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm học",
    "category": "exam",
    "difficulty": "medium",
    "question": "Kim ngắn đồng hồ chỉ số 10, kim dài chỉ số 12. Một giờ nữa sẽ là mấy giờ?",
    "options": [
      "11 giờ",
      "10 giờ",
      "9 giờ",
      "12 giờ"
    ],
    "correctIndex": 0,
    "hint": "Đọc giờ hiện tại trước rồi cộng thêm 1 giờ.",
    "explanation": "Bước 1: Kim ngắn ở 10, kim dài ở 12 → hiện tại là 10 giờ.\nBước 2: Một giờ nữa là: 10 + 1 = 11 giờ.\nBước 3: Đáp án là 11 giờ."
  },
  {
    "id": "G1_MATH_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập cuối năm học",
    "category": "exam",
    "difficulty": "hard",
    "question": "Từ 3 số 24, 35, 59, hiệu của số lớn nhất trừ số bé nhất là:",
    "options": [
      "34",
      "11",
      "35",
      "24"
    ],
    "correctIndex": 2,
    "hint": "Chọn số lớn nhất là 59 và số bé nhất là 24 rồi thực hiện phép trừ.",
    "explanation": "Bước 1: Số lớn nhất là 59, số bé nhất là 24.\nBước 2: Tính 59 − 24: đơn vị 9 − 4 = 5; chục 5 − 2 = 3.\nBước 3: Kết quả là 35."
  }
];

export const getQuestionsByWeekMath1 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_MATH1.filter(q => q.week === num);
};

export const getFilteredQuestionsMath1 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_MATH1];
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
