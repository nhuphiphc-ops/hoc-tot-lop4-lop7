// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH TOÁN LỚP 3
// CHUẨN CHƯƠNG TRÌNH GDPT 2018 — 35 TUẦN × 10 CÂU = 350 CÂU HỎI
// MỌI LỜI GIẢI ĐỀU CÓ TỪNG BƯỚC CHI TIẾT (Bước 1 → Bước 2 → Bước 3)

export const STAGES_MATH3 = [
  {
    "id": 1,
    "title": "Chặng 1: Ôn Tập & Bảng Nhân Chia Từ 3 Đến 9",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Các số đến 1.000, cộng trừ có nhớ, bảng nhân chia 3–9 và một phần mấy",
    "icon": "BookOpen",
    "color": "from-amber-600 to-orange-700"
  },
  {
    "id": 2,
    "title": "Chặng 2: Phép Nhân Chia, Hình Học Phẳng & Đại Lượng Đo",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Gấp/giảm một số lần, nhân chia số 2–3 chữ số, mm, g, ml, °C, chu vi và biểu thức số",
    "icon": "Compass",
    "color": "from-emerald-600 to-teal-700"
  },
  {
    "id": 3,
    "title": "Chặng 3: Các Số Đến 10.000, 100.000 & Diện Tích",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Chữ số La Mã, xem đồng hồ, cộng trừ nhân chia số 4–5 chữ số và diện tích (cm²)",
    "icon": "Award",
    "color": "from-blue-600 to-indigo-700"
  },
  {
    "id": 4,
    "title": "Chặng 4: Hình Khối, Thống Kê & Ôn Tập Cuối Năm",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Khối lập phương/hộp chữ nhật, tiền Việt Nam, lịch, rút về đơn vị, bảng số liệu và xác suất",
    "icon": "GraduationCap",
    "color": "from-purple-600 to-pink-700"
  }
];

export const TOPIC_CATEGORIES_MATH3 = [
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

export const WEEKS_METADATA_MATH3 = {
  "1": {
    "title": "Ôn tập các số đến 1.000",
    "desc": "Đọc, viết, so sánh và phân tích cấu tạo số có ba chữ số"
  },
  "2": {
    "title": "Phép cộng và phép trừ trong phạm vi 1.000",
    "desc": "Cộng, trừ có nhớ và giải bài toán hơn kém trong phạm vi 1.000"
  },
  "3": {
    "title": "Bảng nhân 3 và bảng chia 3",
    "desc": "Thành thạo bảng nhân chia 3 và bài toán chia đều thành 3 phần"
  },
  "4": {
    "title": "Bảng nhân 4 và bảng chia 4",
    "desc": "Thành thạo bảng nhân chia 4 và ứng dụng đếm chân, xếp nhóm"
  },
  "5": {
    "title": "Bảng nhân 6 và bảng chia 6",
    "desc": "Thành thạo bảng nhân chia 6 và giải toán có lời văn"
  },
  "6": {
    "title": "Bảng nhân 7 và bảng chia 7",
    "desc": "Thành thạo bảng nhân chia 7 và bài toán tính theo tuần lễ"
  },
  "7": {
    "title": "Bảng nhân 8 và bảng chia 8",
    "desc": "Thành thạo bảng nhân chia 8 và ứng dụng thực tế"
  },
  "8": {
    "title": "Bảng nhân 9 và bảng chia 9",
    "desc": "Thành thạo bảng nhân chia 9 và khám phá quy luật tổng chữ số"
  },
  "9": {
    "title": "Một phần mấy của một số",
    "desc": "Nhận biết và tìm một phần hai đến một phần chín của một số"
  },
  "10": {
    "title": "Gấp một số lên một số lần và giảm một số đi một số lần",
    "desc": "Phân biệt gấp/giảm với thêm/bớt và giải toán hai bước"
  },
  "11": {
    "title": "Nhân số có hai, ba chữ số với số có một chữ số",
    "desc": "Đặt tính nhân không nhớ, có nhớ và vận dụng thực tế"
  },
  "12": {
    "title": "Chia số có hai, ba chữ số cho số có một chữ số",
    "desc": "Thực hiện phép chia hết, chia có dư và lưu ý về số dư"
  },
  "13": {
    "title": "Đơn vị đo độ dài: Mi-li-mét",
    "desc": "Nhận biết mm, đổi đơn vị m, dm, cm, mm và tính toán độ dài"
  },
  "14": {
    "title": "Đơn vị đo khối lượng và dung tích: Gam, Mi-li-lít",
    "desc": "Đổi đơn vị kg ↔ g, lít ↔ ml và giải toán thực tế"
  },
  "15": {
    "title": "Nhiệt độ và đơn vị độ C",
    "desc": "Đọc nhiệt kế, so sánh nhiệt độ thời tiết và cơ thể người"
  },
  "16": {
    "title": "Điểm ở giữa, trung điểm, góc vuông và hình tròn",
    "desc": "Nhận biết trung điểm, góc vuông bằng ê ke, tâm và bán kính hình tròn"
  },
  "17": {
    "title": "Hình chữ nhật, hình vuông và chu vi",
    "desc": "Đặc điểm hình chữ nhật, hình vuông và công thức tính chu vi"
  },
  "18": {
    "title": "Tính giá trị của biểu thức số",
    "desc": "Thứ tự thực hiện phép tính có ngoặc và không có ngoặc"
  },
  "19": {
    "title": "Các số có bốn chữ số (phạm vi 10.000)",
    "desc": "Đọc, viết, cấu tạo hàng nghìn, trăm, chục, đơn vị"
  },
  "20": {
    "title": "So sánh các số đến 10.000 và làm tròn số",
    "desc": "So sánh, sắp xếp và làm tròn số đến hàng chục, trăm, nghìn"
  },
  "21": {
    "title": "Chữ số La Mã và xem đồng hồ",
    "desc": "Nhận biết chữ số La Mã I–XX và xem đồng hồ chính xác đến từng phút"
  },
  "22": {
    "title": "Cộng và trừ các số trong phạm vi 10.000",
    "desc": "Đặt tính cộng trừ có nhớ và giải bài toán thực tế"
  },
  "23": {
    "title": "Nhân và chia số có bốn chữ số với số có một chữ số",
    "desc": "Nhân, chia hết và chia có dư số có bốn chữ số với số có một chữ số"
  },
  "24": {
    "title": "Các số có năm chữ số (phạm vi 100.000)",
    "desc": "Đọc, viết, phân tích hàng chục nghìn, nghìn, trăm, chục, đơn vị"
  },
  "25": {
    "title": "Cộng và trừ các số trong phạm vi 100.000",
    "desc": "Tính cộng trừ có nhớ phạm vi 100.000 và ước lượng"
  },
  "26": {
    "title": "Nhân và chia số có năm chữ số với số có một chữ số",
    "desc": "Đặt tính nhân, chia số có năm chữ số và giải toán nhiều bước"
  },
  "27": {
    "title": "Diện tích hình chữ nhật và hình vuông",
    "desc": "Đơn vị xăng-ti-mét vuông (cm²), tính diện tích kết hợp chu vi"
  },
  "28": {
    "title": "Khối lập phương và khối hộp chữ nhật",
    "desc": "Nhận biết đỉnh, cạnh, mặt và phân biệt khối lập phương với khối hộp chữ nhật"
  },
  "29": {
    "title": "Tiền Việt Nam và mua sắm thông minh",
    "desc": "Nhận biết mệnh giá, cộng trừ tiền Việt Nam và tính tiền thừa"
  },
  "30": {
    "title": "Ngày, tháng, năm và lịch",
    "desc": "Số ngày trong từng tháng, năm thường, năm nhuận và xem lịch"
  },
  "31": {
    "title": "Bài toán rút về đơn vị",
    "desc": "Giải bài toán hai bước rút về đơn vị (dạng 1 và dạng 2)"
  },
  "32": {
    "title": "Thu thập, phân loại và đọc bảng số liệu thống kê",
    "desc": "Đọc hiểu bảng số liệu, tìm nhiều nhất, ít nhất, tổng và hiệu"
  },
  "33": {
    "title": "Khả năng xảy ra của một sự kiện",
    "desc": "Nhận biết sự kiện chắc chắn, có thể hoặc không thể xảy ra"
  },
  "34": {
    "title": "Ôn tập tổng hợp số học và giải toán",
    "desc": "Ôn luyện phép tính đến 100.000, biểu thức số và rút về đơn vị"
  },
  "35": {
    "title": "Ôn tập tổng hợp hình học, đo lường và thống kê",
    "desc": "Tổng ôn chu vi, diện tích, đơn vị đo, đồng hồ, tiền và số liệu"
  }
};

export const QUESTION_BANK_MATH3 = [
  {
    "id": "G3_MATH_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập các số đến 1.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số \"bảy trăm linh tám\" được viết là:",
    "options": [
      "780",
      "708",
      "807",
      "7008"
    ],
    "correctIndex": 1,
    "hint": "Hàng trăm là 7, hàng chục là 0 (đọc là \"linh\"), hàng đơn vị là 8.",
    "explanation": "Bước 1: Xác định từng hàng: 7 trăm, 0 chục và 8 đơn vị.\nBước 2: Viết các chữ số lần lượt từ trái sang phải: 7, 0, 8.\nBước 3: Vậy số \"bảy trăm linh tám\" là 708."
  },
  {
    "id": "G3_MATH_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập các số đến 1.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong số 594, chữ số 9 có giá trị là bao nhiêu?",
    "options": [
      "9",
      "90",
      "590",
      "900"
    ],
    "correctIndex": 1,
    "hint": "Xem chữ số 9 đứng ở hàng nào trong số có ba chữ số 594.",
    "explanation": "Bước 1: Phân tích số 594: 5 ở hàng trăm, 9 ở hàng chục, 4 ở hàng đơn vị.\nBước 2: Chữ số 9 ở hàng chục tương ứng với 9 chục.\nBước 3: Vậy chữ số 9 có giá trị là 90."
  },
  {
    "id": "G3_MATH_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập các số đến 1.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số liền sau của số 699 là:",
    "options": [
      "700",
      "690",
      "709",
      "698"
    ],
    "correctIndex": 0,
    "hint": "Số liền sau luôn lớn hơn số đã cho đúng 1 đơn vị.",
    "explanation": "Bước 1: Muốn tìm số liền sau của một số, ta lấy số đó cộng thêm 1.\nBước 2: Thực hiện phép tính: 699 + 1 = 700.\nBước 3: Vậy số liền sau của 699 là 700."
  },
  {
    "id": "G3_MATH_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập các số đến 1.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số gồm 4 trăm, 6 chục và 2 đơn vị là:",
    "options": [
      "642",
      "426",
      "460",
      "462"
    ],
    "correctIndex": 3,
    "hint": "Ghép lần lượt chữ số hàng trăm, hàng chục rồi đến hàng đơn vị.",
    "explanation": "Bước 1: Ta có 4 trăm = 400, 6 chục = 60, 2 đơn vị = 2.\nBước 2: Cộng các giá trị lại: 400 + 60 + 2 = 462.\nBước 3: Vậy số cần tìm là 462."
  },
  {
    "id": "G3_MATH_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập các số đến 1.000",
    "category": "application",
    "difficulty": "medium",
    "question": "Dãy số nào sau đây được xếp theo thứ tự từ bé đến lớn?",
    "options": [
      "345; 354; 435; 453",
      "345; 435; 354; 453",
      "453; 435; 354; 345",
      "354; 345; 435; 453"
    ],
    "correctIndex": 0,
    "hint": "So sánh hàng trăm trước, nếu bằng nhau thì so sánh tiếp đến hàng chục.",
    "explanation": "Bước 1: Nhóm các số có hàng trăm là 3 gồm 345 và 354; ta có 345 < 354.\nBước 2: Nhóm các số có hàng trăm là 4 gồm 435 và 453; ta có 435 < 453.\nBước 3: Sắp xếp từ bé đến lớn: 345; 354; 435; 453."
  },
  {
    "id": "G3_MATH_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập các số đến 1.000",
    "category": "application",
    "difficulty": "medium",
    "question": "Số lớn nhất có ba chữ số khác nhau được lập từ các chữ số 2, 7, 5 là:",
    "options": [
      "777",
      "572",
      "752",
      "725"
    ],
    "correctIndex": 2,
    "hint": "Để số lớn nhất, hãy đặt chữ số lớn nhất ở hàng trăm và nhỏ nhất ở hàng đơn vị.",
    "explanation": "Bước 1: Sắp xếp các chữ số 2, 7, 5 theo thứ tự giảm dần: 7 > 5 > 2.\nBước 2: Đặt 7 ở hàng trăm, 5 ở hàng chục, 2 ở hàng đơn vị.\nBước 3: Vậy số lớn nhất lập được là 752."
  },
  {
    "id": "G3_MATH_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập các số đến 1.000",
    "category": "application",
    "difficulty": "medium",
    "question": "Số liền trước của số 500 là:",
    "options": [
      "501",
      "499",
      "490",
      "409"
    ],
    "correctIndex": 1,
    "hint": "Lùi lại 1 đơn vị từ số tròn trăm 500.",
    "explanation": "Bước 1: Số liền trước kém số đã cho đúng 1 đơn vị.\nBước 2: Thực hiện phép tính: 500 − 1 = 499.\nBước 3: Vậy số liền trước của 500 là 499."
  },
  {
    "id": "G3_MATH_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập các số đến 1.000",
    "category": "exam",
    "difficulty": "medium",
    "question": "Từ 3 tấm thẻ 0, 4, 9, có thể ghép được số bé nhất có ba chữ số là:",
    "options": [
      "904",
      "490",
      "409",
      "049"
    ],
    "correctIndex": 2,
    "hint": "Chữ số hàng trăm không thể bằng 0, hãy chọn chữ số bé nhất khác 0.",
    "explanation": "Bước 1: Hàng trăm khác 0 nên chữ số hàng trăm bé nhất là 4.\nBước 2: Còn lại 0 và 9, xếp 0 ở hàng chục để số bé nhất, 9 ở hàng đơn vị.\nBước 3: Vậy số bé nhất có ba chữ số ghép được là 409."
  },
  {
    "id": "G3_MATH_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập các số đến 1.000",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Có bao nhiêu số tròn trăm ở giữa 200 và 900 (không tính 200 và 900)?",
    "options": [
      "6 số",
      "7 số",
      "8 số",
      "5 số"
    ],
    "correctIndex": 0,
    "hint": "Hãy liệt kê từ 300 đến 800 rồi đếm số lượng.",
    "explanation": "Bước 1: Các số tròn trăm nằm giữa 200 và 900 là: 300, 400, 500, 600, 700, 800.\nBước 2: Đếm lần lượt các số trong danh sách vừa liệt kê được 6 số.\nBước 3: Vậy có tất cả 6 số tròn trăm thỏa mãn điều kiện."
  },
  {
    "id": "G3_MATH_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập các số đến 1.000",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một số có ba chữ số có chữ số hàng trăm là 6, chữ số hàng chục bằng một nửa chữ số hàng trăm, chữ số hàng đơn vị là số lớn nhất có một chữ số. Số đó là:",
    "options": [
      "638",
      "639",
      "369",
      "629"
    ],
    "correctIndex": 1,
    "hint": "Tìm lần lượt hàng trăm, hàng chục (6 ÷ 2) và hàng đơn vị (lớn nhất có 1 chữ số).",
    "explanation": "Bước 1: Chữ số hàng trăm là 6; chữ số hàng chục là 6 ÷ 2 = 3.\nBước 2: Số lớn nhất có một chữ số là 9 nên chữ số hàng đơn vị là 9.\nBước 3: Ghép ba chữ số lại ta được số 639."
  },
  {
    "id": "G3_MATH_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép cộng và phép trừ trong phạm vi 1.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép tính 348 + 215 là:",
    "options": [
      "565",
      "563",
      "543",
      "553"
    ],
    "correctIndex": 1,
    "hint": "Cộng từ hàng đơn vị: 8 + 5 = 13, viết 3 nhớ 1 sang hàng chục.",
    "explanation": "Bước 1: Hàng đơn vị: 8 + 5 = 13, viết 3 nhớ 1.\nBước 2: Hàng chục: 4 + 1 + 1 (nhớ) = 6, viết 6; hàng trăm: 3 + 2 = 5, viết 5.\nBước 3: Vậy 348 + 215 = 563."
  },
  {
    "id": "G3_MATH_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép cộng và phép trừ trong phạm vi 1.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép tính 762 − 329 là:",
    "options": [
      "443",
      "433",
      "435",
      "423"
    ],
    "correctIndex": 1,
    "hint": "Ở hàng đơn vị 2 không trừ được 9, mượn 1 chục thành 12 − 9.",
    "explanation": "Bước 1: Hàng đơn vị: 12 − 9 = 3, viết 3 nhớ 1.\nBước 2: Hàng chục: 6 − (2 + 1) = 3, viết 3; hàng trăm: 7 − 3 = 4, viết 4.\nBước 3: Vậy 762 − 329 = 433."
  },
  {
    "id": "G3_MATH_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép cộng và phép trừ trong phạm vi 1.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính nhẩm: 450 + 350 = ?",
    "options": [
      "750",
      "850",
      "800",
      "700"
    ],
    "correctIndex": 2,
    "hint": "Tách 400 + 300 = 700 và 50 + 50 = 100 rồi cộng lại.",
    "explanation": "Bước 1: Cộng phần trăm: 400 + 300 = 700.\nBước 2: Cộng phần chục: 50 + 50 = 100.\nBước 3: Cộng hai kết quả: 700 + 100 = 800."
  },
  {
    "id": "G3_MATH_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép cộng và phép trừ trong phạm vi 1.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính giá trị của số cần tìm biết: ? − 185 = 240",
    "options": [
      "55",
      "325",
      "415",
      "425"
    ],
    "correctIndex": 3,
    "hint": "Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ.",
    "explanation": "Bước 1: Số cần tìm đóng vai trò là số bị trừ.\nBước 2: Áp dụng quy tắc: số bị trừ = hiệu + số trừ = 240 + 185.\nBước 3: Thực hiện phép cộng được 240 + 185 = 425."
  },
  {
    "id": "G3_MATH_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép cộng và phép trừ trong phạm vi 1.000",
    "category": "application",
    "difficulty": "medium",
    "question": "Cửa hàng sáng bán được 275 kg gạo, chiều bán được nhiều hơn sáng 68 kg. Buổi chiều cửa hàng bán được bao nhiêu ki-lô-gam gạo?",
    "options": [
      "207 kg",
      "343 kg",
      "353 kg",
      "333 kg"
    ],
    "correctIndex": 1,
    "hint": "\"Nhiều hơn\" nghĩa là ta lấy số gạo buổi sáng cộng thêm 68 kg.",
    "explanation": "Bước 1: Bài toán cho biết buổi chiều bán nhiều hơn buổi sáng 68 kg.\nBước 2: Số gạo bán buổi chiều: 275 + 68 = 343 (kg).\nBước 3: Đáp số: 343 kg gạo."
  },
  {
    "id": "G3_MATH_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép cộng và phép trừ trong phạm vi 1.000",
    "category": "application",
    "difficulty": "medium",
    "question": "Thư viện có 840 quyển sách. Sau khi cho học sinh mượn 365 quyển, thư viện còn lại bao nhiêu quyển sách?",
    "options": [
      "485 quyển",
      "465 quyển",
      "475 quyển",
      "575 quyển"
    ],
    "correctIndex": 2,
    "hint": "Lấy tổng số sách ban đầu trừ đi số sách đã cho mượn.",
    "explanation": "Bước 1: Xác định phép tính trừ vì số sách giảm đi sau khi cho mượn.\nBước 2: Thực hiện phép trừ: 840 − 365 = 475 (quyển).\nBước 3: Đáp số: Thư viện còn lại 475 quyển sách."
  },
  {
    "id": "G3_MATH_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép cộng và phép trừ trong phạm vi 1.000",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm số trừ biết số bị trừ là 612 và hiệu là 287.",
    "options": [
      "899",
      "335",
      "315",
      "325"
    ],
    "correctIndex": 3,
    "hint": "Muốn tìm số trừ, lấy số bị trừ trừ đi hiệu.",
    "explanation": "Bước 1: Áp dụng công thức: số trừ = số bị trừ − hiệu.\nBước 2: Thay số: 612 − 287 = 325.\nBước 3: Vậy số trừ cần tìm là 325."
  },
  {
    "id": "G3_MATH_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép cộng và phép trừ trong phạm vi 1.000",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tổng của số lớn nhất có hai chữ số và số bé nhất có ba chữ số là:",
    "options": [
      "190",
      "198",
      "199",
      "200"
    ],
    "correctIndex": 2,
    "hint": "Nhớ lại số lớn nhất có 2 chữ số là 99, số bé nhất có 3 chữ số là 100.",
    "explanation": "Bước 1: Số lớn nhất có hai chữ số là 99.\nBước 2: Số bé nhất có ba chữ số là 100.\nBước 3: Tổng của hai số là: 99 + 100 = 199."
  },
  {
    "id": "G3_MATH_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép cộng và phép trừ trong phạm vi 1.000",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một kho hàng có 900 thùng sữa. Lần đầu xuất đi 285 thùng, lần sau xuất đi 315 thùng. Kho hàng còn lại bao nhiêu thùng sữa?",
    "options": [
      "300 thùng",
      "600 thùng",
      "290 thùng",
      "310 thùng"
    ],
    "correctIndex": 0,
    "hint": "Tính tổng số thùng đã xuất hai lần trước (285 + 315 tròn trăm!).",
    "explanation": "Bước 1: Tổng số thùng sữa đã xuất: 285 + 315 = 600 (thùng).\nBước 2: Số thùng sữa còn lại: 900 − 600 = 300 (thùng).\nBước 3: Đáp số: 300 thùng sữa."
  },
  {
    "id": "G3_MATH_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Phép cộng và phép trừ trong phạm vi 1.000",
    "category": "advanced",
    "difficulty": "hard",
    "question": "An có 185 viên bi, Bình có ít hơn An 36 viên bi. Hỏi cả hai bạn có tất cả bao nhiêu viên bi?",
    "options": [
      "149 viên bi",
      "344 viên bi",
      "324 viên bi",
      "334 viên bi"
    ],
    "correctIndex": 3,
    "hint": "Tìm số bi của Bình trước, sau đó cộng số bi của hai bạn lại.",
    "explanation": "Bước 1: Số bi của Bình là: 185 − 36 = 149 (viên bi).\nBước 2: Tổng số bi của cả hai bạn: 185 + 149 = 334 (viên bi).\nBước 3: Đáp số: 334 viên bi."
  },
  {
    "id": "G3_MATH_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 3 và bảng chia 3",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân 3 × 7 là:",
    "options": [
      "24",
      "21",
      "27",
      "18"
    ],
    "correctIndex": 1,
    "hint": "Đếm thêm 3 bảy lần: 3, 6, 9, 12, 15, 18, ...",
    "explanation": "Bước 1: Nhớ lại bảng nhân 3: 3 × 6 = 18.\nBước 2: Thêm 1 lần 3 nữa: 18 + 3 = 21.\nBước 3: Vậy 3 × 7 = 21."
  },
  {
    "id": "G3_MATH_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 3 và bảng chia 3",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép chia 27 ÷ 3 là:",
    "options": [
      "9",
      "7",
      "8",
      "6"
    ],
    "correctIndex": 0,
    "hint": "Hãy nghĩ: 3 nhân mấy thì bằng 27?",
    "explanation": "Bước 1: Liên hệ giữa phép nhân và phép chia trong bảng 3.\nBước 2: Ta có 3 × 9 = 27.\nBước 3: Suy ra 27 ÷ 3 = 9."
  },
  {
    "id": "G3_MATH_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 3 và bảng chia 3",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tích của 3 và 8 là:",
    "options": [
      "11",
      "27",
      "21",
      "24"
    ],
    "correctIndex": 3,
    "hint": "Tích nghĩa là kết quả của phép nhân.",
    "explanation": "Bước 1: Lập phép nhân giữa 3 và 8: 3 × 8.\nBước 2: Tra bảng nhân 3: 3 × 8 = 24.\nBước 3: Vậy tích của 3 và 8 là 24."
  },
  {
    "id": "G3_MATH_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 3 và bảng chia 3",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số nào chia cho 3 được thương bằng 6?",
    "options": [
      "21",
      "18",
      "9",
      "2"
    ],
    "correctIndex": 1,
    "hint": "Muốn tìm số bị chia, lấy thương nhân với số chia.",
    "explanation": "Bước 1: Bài toán yêu cầu tìm số bị chia khi biết thương là 6 và số chia là 3.\nBước 2: Thực hiện phép nhân: 6 × 3 = 18.\nBước 3: Thử lại: 18 ÷ 3 = 6 (đúng). Vậy số đó là 18."
  },
  {
    "id": "G3_MATH_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 3 và bảng chia 3",
    "category": "application",
    "difficulty": "medium",
    "question": "Mỗi đĩa có 3 quả cam. Hỏi 9 đĩa như thế có tất cả bao nhiêu quả cam?",
    "options": [
      "24 quả cam",
      "30 quả cam",
      "27 quả cam",
      "12 quả cam"
    ],
    "correctIndex": 2,
    "hint": "Số cam trên 9 đĩa bằng số cam 1 đĩa nhân với 9.",
    "explanation": "Bước 1: Mỗi đĩa có 3 quả cam, lấy 9 lần 3.\nBước 2: Phép tính: 3 × 9 = 27 (quả cam).\nBước 3: Đáp số: 27 quả cam."
  },
  {
    "id": "G3_MATH_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 3 và bảng chia 3",
    "category": "application",
    "difficulty": "medium",
    "question": "Cô giáo chia đều 24 quyển vở cho 3 tổ. Hỏi mỗi tổ được mấy quyển vở?",
    "options": [
      "6 quyển vở",
      "9 quyển vở",
      "8 quyển vở",
      "7 quyển vở"
    ],
    "correctIndex": 2,
    "hint": "\"Chia đều\" cho 3 tổ nghĩa là thực hiện phép chia cho 3.",
    "explanation": "Bước 1: Số vở mỗi tổ nhận bằng tổng số vở chia cho số tổ.\nBước 2: Thực hiện phép chia: 24 ÷ 3 = 8 (quyển vở).\nBước 3: Đáp số: Mỗi tổ được 8 quyển vở."
  },
  {
    "id": "G3_MATH_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 3 và bảng chia 3",
    "category": "application",
    "difficulty": "medium",
    "question": "Giá trị của biểu thức 3 × 5 + 14 là:",
    "options": [
      "30",
      "29",
      "28",
      "57"
    ],
    "correctIndex": 1,
    "hint": "Trong biểu thức có nhân và cộng, ta thực hiện phép nhân trước.",
    "explanation": "Bước 1: Tính phép nhân trước: 3 × 5 = 15.\nBước 2: Thực hiện phép cộng: 15 + 14 = 29.\nBước 3: Vậy giá trị biểu thức là 29."
  },
  {
    "id": "G3_MATH_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 3 và bảng chia 3",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điền số thích hợp vào chỗ chấm: 3 × 4 = 24 ÷ ...",
    "options": [
      "6",
      "2",
      "4",
      "3"
    ],
    "correctIndex": 1,
    "hint": "Tính vế trái 3 × 4 trước, sau đó tìm xem 24 chia mấy được kết quả đó.",
    "explanation": "Bước 1: Tính vế trái: 3 × 4 = 12.\nBước 2: Ta cần tìm số để 24 ÷ ... = 12.\nBước 3: Vì 24 ÷ 2 = 12 nên số thích hợp là 2."
  },
  {
    "id": "G3_MATH_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 3 và bảng chia 3",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mỗi xe ba gác có 3 bánh xe. Một bãi đỗ có 7 xe ba gác và 2 xe đạp (mỗi xe 2 bánh). Hỏi có tất cả bao nhiêu bánh xe?",
    "options": [
      "25 bánh xe",
      "23 bánh xe",
      "21 bánh xe",
      "27 bánh xe"
    ],
    "correctIndex": 0,
    "hint": "Tính riêng số bánh xe ba gác và số bánh xe đạp rồi cộng lại.",
    "explanation": "Bước 1: Số bánh xe ba gác: 3 × 7 = 21 (bánh).\nBước 2: Số bánh xe đạp: 2 × 2 = 4 (bánh).\nBước 3: Tổng số bánh xe: 21 + 4 = 25 (bánh xe)."
  },
  {
    "id": "G3_MATH_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 3 và bảng chia 3",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một sợi dây dài 30 cm được cắt thành các đoạn bằng nhau, mỗi đoạn dài 3 cm. Cần thực hiện bao nhiêu nhát cắt?",
    "options": [
      "8 nhát cắt",
      "11 nhát cắt",
      "9 nhát cắt",
      "10 nhát cắt"
    ],
    "correctIndex": 2,
    "hint": "Tìm số đoạn cắt được trước; lưu ý số nhát cắt luôn ít hơn số đoạn là 1!",
    "explanation": "Bước 1: Số đoạn dây cắt được: 30 ÷ 3 = 10 (đoạn).\nBước 2: Để chia 1 sợi dây thành 10 đoạn thì số nhát cắt = số đoạn − 1.\nBước 3: Số nhát cắt cần thực hiện: 10 − 1 = 9 (nhát cắt)."
  },
  {
    "id": "G3_MATH_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 4 và bảng chia 4",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân 4 × 6 là:",
    "options": [
      "28",
      "20",
      "24",
      "26"
    ],
    "correctIndex": 2,
    "hint": "Có thể nhớ 4 × 5 = 20 rồi cộng thêm 4.",
    "explanation": "Bước 1: Lấy mốc quen thuộc trong bảng nhân 4: 4 × 5 = 20.\nBước 2: Cộng thêm 1 lần 4 nữa: 20 + 4 = 24.\nBước 3: Vậy 4 × 6 = 24."
  },
  {
    "id": "G3_MATH_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 4 và bảng chia 4",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép chia 36 ÷ 4 là:",
    "options": [
      "7",
      "9",
      "8",
      "10"
    ],
    "correctIndex": 1,
    "hint": "Hỏi ngược lại: 4 nhân mấy thì bằng 36?",
    "explanation": "Bước 1: Nhẩm bảng nhân 4 để tìm thừa số còn lại.\nBước 2: Ta có 4 × 9 = 36.\nBước 3: Suy ra 36 ÷ 4 = 9."
  },
  {
    "id": "G3_MATH_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 4 và bảng chia 4",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phép tính nào dưới đây có kết quả bằng 32?",
    "options": [
      "4 × 9",
      "4 × 6",
      "4 × 8",
      "4 × 7"
    ],
    "correctIndex": 2,
    "hint": "Kiểm tra từng tích trong bảng nhân 4.",
    "explanation": "Bước 1: Tính lần lượt: 4 × 6 = 24; 4 × 7 = 28.\nBước 2: Tiếp tục tính: 4 × 8 = 32; 4 × 9 = 36.\nBước 3: Vậy phép tính đúng là 4 × 8."
  },
  {
    "id": "G3_MATH_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 4 và bảng chia 4",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thương của 28 và 4 là:",
    "options": [
      "24",
      "7",
      "6",
      "8"
    ],
    "correctIndex": 1,
    "hint": "\"Thương\" là kết quả của phép chia.",
    "explanation": "Bước 1: Lập phép chia 28 cho 4: 28 ÷ 4.\nBước 2: Vì 4 × 7 = 28 nên 28 ÷ 4 = 7.\nBước 3: Vậy thương của 28 và 4 là 7."
  },
  {
    "id": "G3_MATH_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 4 và bảng chia 4",
    "category": "application",
    "difficulty": "medium",
    "question": "Mỗi bàn ăn có 4 cái ghế. Hỏi 7 bàn ăn như thế có tất cả bao nhiêu cái ghế?",
    "options": [
      "32 cái ghế",
      "11 cái ghế",
      "28 cái ghế",
      "24 cái ghế"
    ],
    "correctIndex": 2,
    "hint": "Số ghế gấp 7 lần số ghế của một bàn.",
    "explanation": "Bước 1: Mỗi bàn có 4 ghế, ta cần tính tổng của 7 bàn.\nBước 2: Thực hiện phép nhân: 4 × 7 = 28 (cái ghế).\nBước 3: Đáp số: 28 cái ghế."
  },
  {
    "id": "G3_MATH_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 4 và bảng chia 4",
    "category": "application",
    "difficulty": "medium",
    "question": "Có 40 quả táo xếp đều vào 4 túi. Hỏi mỗi túi có bao nhiêu quả táo?",
    "options": [
      "10 quả táo",
      "12 quả táo",
      "9 quả táo",
      "8 quả táo"
    ],
    "correctIndex": 0,
    "hint": "Xếp đều vào 4 túi tức là lấy 40 chia 4.",
    "explanation": "Bước 1: Số táo trong mỗi túi bằng tổng số táo chia cho số túi.\nBước 2: Phép tính: 40 ÷ 4 = 10 (quả táo).\nBước 3: Đáp số: Mỗi túi có 10 quả táo."
  },
  {
    "id": "G3_MATH_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 4 và bảng chia 4",
    "category": "application",
    "difficulty": "medium",
    "question": "Một con mèo có 4 chân. Hỏi trong sân có 6 con mèo thì có tất cả bao nhiêu cái chân?",
    "options": [
      "10 cái chân",
      "24 cái chân",
      "20 cái chân",
      "28 cái chân"
    ],
    "correctIndex": 1,
    "hint": "Lấy số chân của 1 con mèo nhân với 6 con mèo.",
    "explanation": "Bước 1: Mỗi con mèo có 4 chân.\nBước 2: Tổng số chân của 6 con mèo: 4 × 6 = 24 (cái chân).\nBước 3: Đáp số: 24 cái chân."
  },
  {
    "id": "G3_MATH_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 4 và bảng chia 4",
    "category": "exam",
    "difficulty": "medium",
    "question": "So sánh hai biểu thức: 4 × 9 và 3 × 9 + 9.",
    "options": [
      "4 × 9 lớn hơn",
      "Bằng nhau (=)",
      "Không so sánh được",
      "4 × 9 bé hơn"
    ],
    "correctIndex": 1,
    "hint": "Tính giá trị từng vế rồi so sánh hai số với nhau.",
    "explanation": "Bước 1: Tính vế trái: 4 × 9 = 36.\nBước 2: Tính vế phải: 3 × 9 + 9 = 27 + 9 = 36.\nBước 3: Vì 36 = 36 nên hai biểu thức bằng nhau."
  },
  {
    "id": "G3_MATH_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 4 và bảng chia 4",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm một số biết rằng lấy số đó nhân với 4 rồi trừ đi 12 thì được 20.",
    "options": [
      "7",
      "6",
      "8",
      "9"
    ],
    "correctIndex": 2,
    "hint": "Làm ngược lại từ cuối: cộng thêm 12 trước, sau đó chia cho 4.",
    "explanation": "Bước 1: Số đó sau khi nhân với 4 bằng: 20 + 12 = 32.\nBước 2: Số cần tìm là: 32 ÷ 4 = 8.\nBước 3: Kiểm tra lại: 8 × 4 − 12 = 32 − 12 = 20 (đúng)."
  },
  {
    "id": "G3_MATH_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 4 và bảng chia 4",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong vườn có 32 cái chân thỏ (mỗi con thỏ 4 chân). Người ta nhốt đều số thỏ đó vào 2 chuồng. Hỏi mỗi chuồng có mấy con thỏ?",
    "options": [
      "8 con thỏ",
      "4 con thỏ",
      "6 con thỏ",
      "16 con thỏ"
    ],
    "correctIndex": 1,
    "hint": "Bước đầu tính số con thỏ có tất cả, sau đó chia đều cho 2 chuồng.",
    "explanation": "Bước 1: Tổng số con thỏ là: 32 ÷ 4 = 8 (con thỏ).\nBước 2: Số thỏ trong mỗi chuồng là: 8 ÷ 2 = 4 (con thỏ).\nBước 3: Đáp số: Mỗi chuồng có 4 con thỏ."
  },
  {
    "id": "G3_MATH_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 6 và bảng chia 6",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân 6 × 7 là:",
    "options": [
      "36",
      "42",
      "44",
      "48"
    ],
    "correctIndex": 1,
    "hint": "Nhẩm 6 × 6 = 36 rồi cộng thêm 6.",
    "explanation": "Bước 1: Biết 6 × 6 = 36 trong bảng nhân 6.\nBước 2: Cộng thêm 1 lần 6 nữa: 36 + 6 = 42.\nBước 3: Vậy 6 × 7 = 42."
  },
  {
    "id": "G3_MATH_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 6 và bảng chia 6",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép chia 54 ÷ 6 là:",
    "options": [
      "7",
      "6",
      "9",
      "8"
    ],
    "correctIndex": 2,
    "hint": "Nhớ xem 6 nhân mấy bằng 54.",
    "explanation": "Bước 1: Dựa vào bảng nhân 6: 6 × 8 = 48, 6 × 9 = 54.\nBước 2: Do đó phép chia ngược lại: 54 ÷ 6 = 9.\nBước 3: Vậy kết quả là 9."
  },
  {
    "id": "G3_MATH_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 6 và bảng chia 6",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tích của 6 và 8 là:",
    "options": [
      "42",
      "54",
      "46",
      "48"
    ],
    "correctIndex": 3,
    "hint": "Cộng 6 vào kết quả của 6 × 7.",
    "explanation": "Bước 1: Tích của 6 và 8 viết là 6 × 8.\nBước 2: Thực hiện tính: 6 × 7 = 42, thêm 6 được 42 + 6 = 48.\nBước 3: Vậy 6 × 8 = 48."
  },
  {
    "id": "G3_MATH_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 6 và bảng chia 6",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điền số thích hợp vào chỗ chấm: 36 ÷ 6 = ...",
    "options": [
      "6",
      "8",
      "7",
      "5"
    ],
    "correctIndex": 0,
    "hint": "6 lần số nào bằng 36?",
    "explanation": "Bước 1: Trong bảng nhân 6, ta có 6 × 6 = 36.\nBước 2: Chuyển sang phép chia: 36 ÷ 6 = 6.\nBước 3: Vậy số cần điền là 6."
  },
  {
    "id": "G3_MATH_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 6 và bảng chia 6",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hộp bút có 6 chiếc bút chì màu. Hỏi 9 hộp bút như thế có bao nhiêu chiếc bút chì màu?",
    "options": [
      "45 chiếc",
      "54 chiếc",
      "48 chiếc",
      "56 chiếc"
    ],
    "correctIndex": 1,
    "hint": "Nhân số bút trong 1 hộp với số hộp.",
    "explanation": "Bước 1: Mỗi hộp có 6 chiếc bút, có tất cả 9 hộp.\nBước 2: Tổng số bút chì màu: 6 × 9 = 54 (chiếc).\nBước 3: Đáp số: 54 chiếc bút chì màu."
  },
  {
    "id": "G3_MATH_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 6 và bảng chia 6",
    "category": "application",
    "difficulty": "medium",
    "question": "Mẹ chia đều 42 cái bánh vào 6 đĩa. Hỏi mỗi đĩa có bao nhiêu cái bánh?",
    "options": [
      "6 cái bánh",
      "7 cái bánh",
      "9 cái bánh",
      "8 cái bánh"
    ],
    "correctIndex": 1,
    "hint": "Chia đều tổng số bánh cho 6 đĩa.",
    "explanation": "Bước 1: Số bánh trên mỗi đĩa là kết quả phép chia 42 cho 6.\nBước 2: Thực hiện tính: 42 ÷ 6 = 7 (cái bánh).\nBước 3: Đáp số: Mỗi đĩa có 7 cái bánh."
  },
  {
    "id": "G3_MATH_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 6 và bảng chia 6",
    "category": "application",
    "difficulty": "medium",
    "question": "Một con côn trùng có 6 chân. Hỏi 5 con côn trùng như thế có tất cả bao nhiêu chân?",
    "options": [
      "30 chân",
      "11 chân",
      "36 chân",
      "24 chân"
    ],
    "correctIndex": 0,
    "hint": "Lấy 6 chân nhân với 5 con.",
    "explanation": "Bước 1: Mỗi con côn trùng có 6 chân.\nBước 2: Số chân của 5 con côn trùng: 6 × 5 = 30 (chân).\nBước 3: Đáp số: 30 chân."
  },
  {
    "id": "G3_MATH_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 6 và bảng chia 6",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong các phép tính sau, phép tính nào có kết quả lớn nhất?",
    "options": [
      "48 ÷ 6",
      "6 × 7",
      "6 × 9",
      "60 ÷ 6"
    ],
    "correctIndex": 2,
    "hint": "Tính nhanh kết quả cả 4 phép tính rồi chọn số lớn nhất.",
    "explanation": "Bước 1: Tính từng đáp án: 48 ÷ 6 = 8; 60 ÷ 6 = 10.\nBước 2: Tiếp tục tính: 6 × 7 = 42; 6 × 9 = 54.\nBước 3: So sánh: 54 lớn nhất nên chọn 6 × 9."
  },
  {
    "id": "G3_MATH_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 6 và bảng chia 6",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lan có 60 bông hoa, Lan tặng bạn 12 bông. Số hoa còn lại Lan cắm đều vào 6 lọ. Hỏi mỗi lọ có bao nhiêu bông hoa?",
    "options": [
      "10 bông hoa",
      "7 bông hoa",
      "8 bông hoa",
      "6 bông hoa"
    ],
    "correctIndex": 2,
    "hint": "Tìm số hoa còn lại sau khi tặng trước, rồi mới chia cho 6 lọ.",
    "explanation": "Bước 1: Số hoa còn lại sau khi tặng bạn: 60 − 12 = 48 (bông hoa).\nBước 2: Số hoa trong mỗi lọ: 48 ÷ 6 = 8 (bông hoa).\nBước 3: Đáp số: Mỗi lọ có 8 bông hoa."
  },
  {
    "id": "G3_MATH_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 6 và bảng chia 6",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Dãy số 6; 12; 18; 24; ...; 36; 42. Số còn thiếu ở vị trí dấu ba chấm là:",
    "options": [
      "26",
      "32",
      "30",
      "28"
    ],
    "correctIndex": 2,
    "hint": "Mỗi số đứng sau hơn số đứng trước đúng 6 đơn vị.",
    "explanation": "Bước 1: Nhận xét quy luật: 12 − 6 = 6; 18 − 12 = 6; 24 − 18 = 6.\nBước 2: Dãy số là các tích liên tiếp trong bảng nhân 6.\nBước 3: Số cần điền là 24 + 6 = 30 (tức 6 × 5 = 30)."
  },
  {
    "id": "G3_MATH_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 7 và bảng chia 7",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân 7 × 8 là:",
    "options": [
      "49",
      "63",
      "54",
      "56"
    ],
    "correctIndex": 3,
    "hint": "Nhẩm 7 × 7 = 49 rồi cộng thêm 7.",
    "explanation": "Bước 1: Ghi nhớ tích quen thuộc: 7 × 7 = 49.\nBước 2: Cộng thêm 1 lần 7: 49 + 7 = 56.\nBước 3: Vậy 7 × 8 = 56."
  },
  {
    "id": "G3_MATH_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 7 và bảng chia 7",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép chia 63 ÷ 7 là:",
    "options": [
      "7",
      "6",
      "8",
      "9"
    ],
    "correctIndex": 3,
    "hint": "Hỏi ngược lại: 7 nhân mấy bằng 63?",
    "explanation": "Bước 1: Dựa vào bảng nhân 7: 7 × 8 = 56, 7 × 9 = 63.\nBước 2: Suy ra phép chia tương ứng: 63 ÷ 7 = 9.\nBước 3: Vậy kết quả là 9."
  },
  {
    "id": "G3_MATH_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 7 và bảng chia 7",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mỗi tuần lễ có 7 ngày. Hỏi 4 tuần lễ có tất cả bao nhiêu ngày?",
    "options": [
      "21 ngày",
      "24 ngày",
      "28 ngày",
      "35 ngày"
    ],
    "correctIndex": 2,
    "hint": "Lấy số ngày trong 1 tuần lễ nhân với 4.",
    "explanation": "Bước 1: 1 tuần lễ gồm 7 ngày.\nBước 2: 4 tuần lễ có số ngày là: 7 × 4 = 28 (ngày).\nBước 3: Đáp số: 28 ngày."
  },
  {
    "id": "G3_MATH_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 7 và bảng chia 7",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tích của 7 và 6 bằng:",
    "options": [
      "42",
      "49",
      "48",
      "35"
    ],
    "correctIndex": 0,
    "hint": "Phép nhân có tính chất giao hoán: 7 × 6 = 6 × 7.",
    "explanation": "Bước 1: Áp dụng tính chất giao hoán: 7 × 6 = 6 × 7.\nBước 2: Trong bảng nhân 7: 7 × 6 = 42.\nBước 3: Vậy tích cần tìm là 42."
  },
  {
    "id": "G3_MATH_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 7 và bảng chia 7",
    "category": "application",
    "difficulty": "medium",
    "question": "Một kỳ nghỉ hè kéo dài 49 ngày. Hỏi kỳ nghỉ đó dài đúng mấy tuần lễ?",
    "options": [
      "6 tuần lễ",
      "7 tuần lễ",
      "8 tuần lễ",
      "9 tuần lễ"
    ],
    "correctIndex": 1,
    "hint": "Đổi từ ngày sang tuần lễ bằng cách chia cho 7.",
    "explanation": "Bước 1: Mỗi tuần lễ có 7 ngày.\nBước 2: Số tuần lễ tương ứng là: 49 ÷ 7 = 7 (tuần lễ).\nBước 3: Đáp số: 7 tuần lễ."
  },
  {
    "id": "G3_MATH_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 7 và bảng chia 7",
    "category": "application",
    "difficulty": "medium",
    "question": "Minh gấp được 7 con hạc giấy mỗi ngày. Sau 9 ngày Minh gấp được bao nhiêu con hạc giấy?",
    "options": [
      "56 con",
      "70 con",
      "63 con",
      "54 con"
    ],
    "correctIndex": 2,
    "hint": "Lấy số hạc giấy gấp mỗi ngày nhân với 9 ngày.",
    "explanation": "Bước 1: Mỗi ngày Minh gấp được 7 con hạc giấy.\nBước 2: Sau 9 ngày số hạc giấy Minh gấp được: 7 × 9 = 63 (con).\nBước 3: Đáp số: 63 con hạc giấy."
  },
  {
    "id": "G3_MATH_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 7 và bảng chia 7",
    "category": "application",
    "difficulty": "medium",
    "question": "Bác nông dân thu hoạch 35 kg cam, đóng đều vào 7 túi. Hỏi mỗi túi nặng bao nhiêu ki-lô-gam?",
    "options": [
      "6 kg",
      "7 kg",
      "5 kg",
      "4 kg"
    ],
    "correctIndex": 2,
    "hint": "Đóng đều vào 7 túi nên ta thực hiện phép chia 35 cho 7.",
    "explanation": "Bước 1: Khối lượng cam ở mỗi túi bằng tổng khối lượng chia cho số túi.\nBước 2: Thực hiện phép chia: 35 ÷ 7 = 5 (kg).\nBước 3: Đáp số: Mỗi túi nặng 5 kg."
  },
  {
    "id": "G3_MATH_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 7 và bảng chia 7",
    "category": "exam",
    "difficulty": "medium",
    "question": "Giá trị của biểu thức 7 × 5 + 25 là:",
    "options": [
      "70",
      "60",
      "55",
      "50"
    ],
    "correctIndex": 1,
    "hint": "Nhân trước cộng sau: tính 7 × 5 trước khi cộng 25.",
    "explanation": "Bước 1: Tính phép nhân trước: 7 × 5 = 35.\nBước 2: Cộng tiếp với 25: 35 + 25 = 60.\nBước 3: Vậy giá trị biểu thức là 60."
  },
  {
    "id": "G3_MATH_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 7 và bảng chia 7",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm số dư lớn nhất có thể có trong một phép chia cho 7.",
    "options": [
      "8",
      "7",
      "6",
      "5"
    ],
    "correctIndex": 2,
    "hint": "Số dư luôn phải nhỏ hơn số chia ít nhất 1 đơn vị.",
    "explanation": "Bước 1: Quy tắc: trong phép chia có dư, số dư luôn bé hơn số chia.\nBước 2: Ở đây số chia là 7 nên các số dư có thể là: 1, 2, 3, 4, 5, 6.\nBước 3: Vậy số dư lớn nhất có thể có là 6."
  },
  {
    "id": "G3_MATH_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 7 và bảng chia 7",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thứ Hai tuần này là ngày 5. Hỏi sau đúng 3 tuần lễ nữa là ngày bao nhiêu?",
    "options": [
      "28",
      "19",
      "21",
      "26"
    ],
    "correctIndex": 3,
    "hint": "Tính số ngày trong 3 tuần lễ rồi cộng thêm vào ngày 5.",
    "explanation": "Bước 1: Số ngày trong 3 tuần lễ là: 7 × 3 = 21 (ngày).\nBước 2: Ngày sau đó là: 5 + 21 = 26.\nBước 3: Đáp số: Ngày 26 (cùng là thứ Hai)."
  },
  {
    "id": "G3_MATH_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 8 và bảng chia 8",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân 8 × 6 là:",
    "options": [
      "46",
      "56",
      "42",
      "48"
    ],
    "correctIndex": 3,
    "hint": "Nhớ 8 × 5 = 40 rồi cộng thêm 8.",
    "explanation": "Bước 1: Xuất phát từ phép tính dễ nhớ: 8 × 5 = 40.\nBước 2: Thêm 1 lần 8 nữa: 40 + 8 = 48.\nBước 3: Vậy 8 × 6 = 48."
  },
  {
    "id": "G3_MATH_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 8 và bảng chia 8",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép chia 72 ÷ 8 là:",
    "options": [
      "7",
      "9",
      "8",
      "6"
    ],
    "correctIndex": 1,
    "hint": "Nhẩm bảng nhân 8: 8 nhân mấy được 72?",
    "explanation": "Bước 1: Tìm thừa số còn thiếu sao cho 8 × ? = 72.\nBước 2: Ta có 8 × 9 = 72.\nBước 3: Suy ra 72 ÷ 8 = 9."
  },
  {
    "id": "G3_MATH_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 8 và bảng chia 8",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân 8 × 8 là:",
    "options": [
      "64",
      "72",
      "62",
      "56"
    ],
    "correctIndex": 0,
    "hint": "Bàn cờ vua có 8 hàng, mỗi hàng 8 ô vuông.",
    "explanation": "Bước 1: Trong bảng nhân 8, ta có 8 × 7 = 56.\nBước 2: Cộng thêm 8: 56 + 8 = 64.\nBước 3: Vậy 8 × 8 = 64."
  },
  {
    "id": "G3_MATH_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 8 và bảng chia 8",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thương của 56 và 8 là:",
    "options": [
      "7",
      "8",
      "6",
      "9"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại 8 × 7 bằng bao nhiêu.",
    "explanation": "Bước 1: Phép chia cần thực hiện là 56 ÷ 8.\nBước 2: Vì 8 × 7 = 56 nên thương bằng 7.\nBước 3: Vậy đáp án đúng là 7."
  },
  {
    "id": "G3_MATH_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 8 và bảng chia 8",
    "category": "application",
    "difficulty": "medium",
    "question": "Một con bạch tuộc có 8 xúc tu. Hỏi 7 con bạch tuộc có tất cả bao nhiêu xúc tu?",
    "options": [
      "56 xúc tu",
      "64 xúc tu",
      "48 xúc tu",
      "54 xúc tu"
    ],
    "correctIndex": 0,
    "hint": "Nhân số xúc tu của 1 con với 7 con.",
    "explanation": "Bước 1: Mỗi con bạch tuộc có 8 xúc tu.\nBước 2: Số xúc tu của 7 con là: 8 × 7 = 56 (xúc tu).\nBước 3: Đáp số: 56 xúc tu."
  },
  {
    "id": "G3_MATH_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 8 và bảng chia 8",
    "category": "application",
    "difficulty": "medium",
    "question": "Người ta chia đều 48 lít mật ong vào 8 can. Hỏi mỗi can chứa bao nhiêu lít mật ong?",
    "options": [
      "7 lít",
      "8 lít",
      "5 lít",
      "6 lít"
    ],
    "correctIndex": 3,
    "hint": "Lấy tổng số lít mật ong chia cho số can.",
    "explanation": "Bước 1: Chia đều 48 lít vào 8 can dùng phép chia 48 ÷ 8.\nBước 2: Thực hiện tính: 48 ÷ 8 = 6 (lít).\nBước 3: Đáp số: Mỗi can chứa 6 lít mật ong."
  },
  {
    "id": "G3_MATH_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 8 và bảng chia 8",
    "category": "application",
    "difficulty": "medium",
    "question": "Mỗi gói bánh có 8 chiếc bánh. Mẹ mua 5 gói rồi chia đều cho 4 anh em. Hỏi mỗi bạn được mấy chiếc bánh?",
    "options": [
      "5 chiếc bánh",
      "10 chiếc bánh",
      "12 chiếc bánh",
      "8 chiếc bánh"
    ],
    "correctIndex": 1,
    "hint": "Tính tổng số bánh mẹ mua trước, sau đó chia cho 4 anh em.",
    "explanation": "Bước 1: Tổng số bánh mẹ mua là: 8 × 5 = 40 (chiếc bánh).\nBước 2: Mỗi bạn nhận được: 40 ÷ 4 = 10 (chiếc bánh).\nBước 3: Đáp số: 10 chiếc bánh."
  },
  {
    "id": "G3_MATH_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 8 và bảng chia 8",
    "category": "exam",
    "difficulty": "medium",
    "question": "Số cần điền vào chỗ chấm trong phép tính ... ÷ 8 = 4 là:",
    "options": [
      "2",
      "32",
      "12",
      "24"
    ],
    "correctIndex": 1,
    "hint": "Muốn tìm số bị chia ta lấy thương nhân với số chia.",
    "explanation": "Bước 1: Số cần tìm đóng vai trò là số bị chia.\nBước 2: Áp dụng quy tắc: số bị chia = 4 × 8 = 32.\nBước 3: Thử lại: 32 ÷ 8 = 4 (đúng). Vậy điền 32."
  },
  {
    "id": "G3_MATH_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 8 và bảng chia 8",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một lớp có 32 học sinh xếp thành các hàng, mỗi hàng 8 học sinh. Khi đồng diễn, mỗi hàng có thêm 2 bạn lớp khác vào. Hỏi có tất cả bao nhiêu học sinh đồng diễn?",
    "options": [
      "38 học sinh",
      "42 học sinh",
      "40 học sinh",
      "34 học sinh"
    ],
    "correctIndex": 2,
    "hint": "Tìm số hàng trước, sau đó tính tổng số học sinh mỗi hàng mới rồi nhân lại.",
    "explanation": "Bước 1: Số hàng ban đầu là: 32 ÷ 8 = 4 (hàng).\nBước 2: Mỗi hàng sau khi thêm có: 8 + 2 = 10 (học sinh).\nBước 3: Tổng số học sinh đồng diễn: 4 × 10 = 40 (học sinh)."
  },
  {
    "id": "G3_MATH_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 8 và bảng chia 8",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong một phép nhân, một thừa số là 8. Nếu tăng thừa số kia thêm 3 đơn vị thì tích tăng thêm bao nhiêu đơn vị?",
    "options": [
      "16",
      "11",
      "3",
      "24"
    ],
    "correctIndex": 3,
    "hint": "Mỗi đơn vị tăng thêm ở thừa số kia làm tích tăng thêm 1 lần 8.",
    "explanation": "Bước 1: Khi thừa số kia tăng thêm 1 đơn vị thì tích tăng thêm 8 đơn vị.\nBước 2: Vậy khi tăng thêm 3 đơn vị, tích tăng thêm 3 lần 8.\nBước 3: Phép tính: 8 × 3 = 24 (đơn vị)."
  },
  {
    "id": "G3_MATH_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 9 và bảng chia 9",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân 9 × 6 là:",
    "options": [
      "63",
      "56",
      "45",
      "54"
    ],
    "correctIndex": 3,
    "hint": "Nhẩm mẹo bảng 9: 10 × 6 = 60, trừ đi 6 là xong!",
    "explanation": "Bước 1: Dùng cách nhân nhẩm: 9 × 6 = 10 × 6 − 6.\nBước 2: Tính nhanh: 60 − 6 = 54.\nBước 3: Vậy 9 × 6 = 54."
  },
  {
    "id": "G3_MATH_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 9 và bảng chia 9",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép chia 81 ÷ 9 là:",
    "options": [
      "8",
      "7",
      "10",
      "9"
    ],
    "correctIndex": 3,
    "hint": "9 nhân mấy thì bằng 81?",
    "explanation": "Bước 1: Dựa vào bảng nhân 9: 9 × 9 = 81.\nBước 2: Chuyển sang phép chia: 81 ÷ 9 = 9.\nBước 3: Vậy kết quả là 9."
  },
  {
    "id": "G3_MATH_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 9 và bảng chia 9",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân 9 × 7 là:",
    "options": [
      "72",
      "56",
      "63",
      "54"
    ],
    "correctIndex": 2,
    "hint": "Tổng hai chữ số của kết quả luôn bằng 9.",
    "explanation": "Bước 1: Tính 10 × 7 = 70.\nBước 2: Bớt đi 7: 70 − 7 = 63.\nBước 3: Kiểm tra tổng chữ số: 6 + 3 = 9 (đúng quy luật bảng nhân 9). Vậy đáp án là 63."
  },
  {
    "id": "G3_MATH_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 9 và bảng chia 9",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thương của 45 và 9 là:",
    "options": [
      "4",
      "6",
      "7",
      "5"
    ],
    "correctIndex": 3,
    "hint": "Nhẩm 9 nhân với số nào để được 45.",
    "explanation": "Bước 1: Lập phép chia 45 ÷ 9.\nBước 2: Trong bảng nhân 9 có 9 × 5 = 45.\nBước 3: Suy ra 45 ÷ 9 = 5."
  },
  {
    "id": "G3_MATH_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 9 và bảng chia 9",
    "category": "application",
    "difficulty": "medium",
    "question": "Có 72 quyển truyện xếp đều vào 9 ngăn tủ. Hỏi mỗi ngăn tủ có bao nhiêu quyển truyện?",
    "options": [
      "7 quyển",
      "9 quyển",
      "8 quyển",
      "6 quyển"
    ],
    "correctIndex": 2,
    "hint": "Chia đều 72 quyển truyện cho 9 ngăn.",
    "explanation": "Bước 1: Xếp đều nghĩa là thực hiện phép chia.\nBước 2: Số truyện mỗi ngăn: 72 ÷ 9 = 8 (quyển).\nBước 3: Đáp số: Mỗi ngăn có 8 quyển truyện."
  },
  {
    "id": "G3_MATH_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 9 và bảng chia 9",
    "category": "application",
    "difficulty": "medium",
    "question": "Một đội bóng rổ cần 9 quả bóng để tập luyện. Hỏi 8 đội bóng rổ như thế cần bao nhiêu quả bóng?",
    "options": [
      "63 quả bóng",
      "81 quả bóng",
      "72 quả bóng",
      "70 quả bóng"
    ],
    "correctIndex": 2,
    "hint": "Lấy số bóng của 1 đội nhân với 8 đội.",
    "explanation": "Bước 1: Mỗi đội bóng cần 9 quả bóng.\nBước 2: 8 đội cần số quả bóng là: 9 × 8 = 72 (quả bóng).\nBước 3: Đáp số: 72 quả bóng."
  },
  {
    "id": "G3_MATH_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 9 và bảng chia 9",
    "category": "application",
    "difficulty": "medium",
    "question": "Giá trị của biểu thức 9 × 4 + 9 × 2 là:",
    "options": [
      "45",
      "63",
      "36",
      "54"
    ],
    "correctIndex": 3,
    "hint": "Tính từng tích hoặc gộp lại thành 9 × (4 + 2).",
    "explanation": "Bước 1: Nhận xét nhanh: 9 × 4 + 9 × 2 = 9 × (4 + 2) = 9 × 6.\nBước 2: Tính tích: 9 × 6 = 54.\nBước 3: Kiểm tra lại: 36 + 18 = 54 (đúng)."
  },
  {
    "id": "G3_MATH_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 9 và bảng chia 9",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong các số 36; 54; 64; 81, số nào KHÔNG chia hết cho 9?",
    "options": [
      "54",
      "64",
      "36",
      "81"
    ],
    "correctIndex": 1,
    "hint": "Thử cộng các chữ số của từng số: số chia hết cho 9 có tổng chữ số bằng 9.",
    "explanation": "Bước 1: Kiểm tra tổng chữ số: 3 + 6 = 9; 5 + 4 = 9; 8 + 1 = 9 đều chia hết cho 9.\nBước 2: Xét số 64: 6 + 4 = 10, không chia hết cho 9 (64 = 9 × 7 dư 1).\nBước 3: Vậy số không chia hết cho 9 là 64."
  },
  {
    "id": "G3_MATH_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 9 và bảng chia 9",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tích của 9 với một số có một chữ số là 54. Nếu gấp số đó lên 2 lần rồi nhân với 9 thì được kết quả mới là:",
    "options": [
      "72",
      "108",
      "96",
      "118"
    ],
    "correctIndex": 1,
    "hint": "Tìm số ban đầu bằng 54 ÷ 9, rồi gấp đôi lên và nhân 9.",
    "explanation": "Bước 1: Số ban đầu là: 54 ÷ 9 = 6.\nBước 2: Gấp số đó lên 2 lần được: 6 × 2 = 12.\nBước 3: Kết quả mới: 12 × 9 = 108 (hoặc 54 × 2 = 108)."
  },
  {
    "id": "G3_MATH_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bảng nhân 9 và bảng chia 9",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một cửa hàng có 9 thùng cam, mỗi thùng 9 kg. Sau khi bán đi 26 kg, cửa hàng còn lại bao nhiêu ki-lô-gam cam?",
    "options": [
      "55 kg",
      "54 kg",
      "45 kg",
      "65 kg"
    ],
    "correctIndex": 0,
    "hint": "Tính tổng số ki-lô-gam cam ban đầu trước rồi trừ số đã bán.",
    "explanation": "Bước 1: Tổng số cam ban đầu: 9 × 9 = 81 (kg).\nBước 2: Số cam còn lại sau khi bán: 81 − 26 = 55 (kg).\nBước 3: Đáp số: 55 kg cam."
  },
  {
    "id": "G3_MATH_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Một phần mấy của một số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Muốn tìm 1/4 của 24 quả táo, ta làm phép tính nào?",
    "options": [
      "24 ÷ 4 = 6 (quả)",
      "24 − 4 = 20 (quả)",
      "24 × 4 = 96 (quả)",
      "24 + 4 = 28 (quả)"
    ],
    "correctIndex": 0,
    "hint": "Tìm một phần mấy của một số ta thực hiện phép chia.",
    "explanation": "Bước 1: Quy tắc: muốn tìm 1/n của một số, ta lấy số đó chia cho n.\nBước 2: Ở đây cần tìm 1/4 của 24 nên ta chia 24 cho 4.\nBước 3: Thực hiện tính: 24 ÷ 4 = 6 (quả)."
  },
  {
    "id": "G3_MATH_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Một phần mấy của một số",
    "category": "theory",
    "difficulty": "easy",
    "question": "1/3 của 27 bông hoa là bao nhiêu bông hoa?",
    "options": [
      "12 bông hoa",
      "8 bông hoa",
      "9 bông hoa",
      "6 bông hoa"
    ],
    "correctIndex": 2,
    "hint": "Lấy tổng số hoa chia cho 3.",
    "explanation": "Bước 1: Để tìm 1/3 của 27, ta chia 27 thành 3 phần bằng nhau.\nBước 2: Thực hiện phép chia: 27 ÷ 3 = 9 (bông hoa).\nBước 3: Vậy 1/3 của 27 bông hoa là 9 bông hoa."
  },
  {
    "id": "G3_MATH_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Một phần mấy của một số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một chiếc bánh được chia thành 8 phần bằng nhau. Bé ăn 1 phần thì bé đã ăn mấy phần của chiếc bánh?",
    "options": [
      "1/6 chiếc bánh",
      "1/8 chiếc bánh",
      "1/7 chiếc bánh",
      "1/4 chiếc bánh"
    ],
    "correctIndex": 1,
    "hint": "Mẫu số ở dưới là tổng số phần bằng nhau đã chia.",
    "explanation": "Bước 1: Chiếc bánh được chia thành tất cả 8 phần bằng nhau.\nBước 2: Bé ăn 1 phần trong 8 phần bằng nhau đó.\nBước 3: Vậy bé đã ăn 1/8 chiếc bánh."
  },
  {
    "id": "G3_MATH_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Một phần mấy của một số",
    "category": "theory",
    "difficulty": "easy",
    "question": "1/5 của 45 phút là:",
    "options": [
      "9 phút",
      "8 phút",
      "10 phút",
      "5 phút"
    ],
    "correctIndex": 0,
    "hint": "Lấy 45 phút chia cho 5.",
    "explanation": "Bước 1: Muốn tìm 1/5 của 45 phút, ta lấy 45 chia cho 5.\nBước 2: Tính nhẩm: 45 ÷ 5 = 9 (phút).\nBước 3: Vậy đáp án đúng là 9 phút."
  },
  {
    "id": "G3_MATH_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Một phần mấy của một số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cuộn dây dài 48 m. Người ta cắt lấy 1/6 cuộn dây để buộc hàng. Đoạn dây đã cắt dài bao nhiêu mét?",
    "options": [
      "8 m",
      "9 m",
      "7 m",
      "6 m"
    ],
    "correctIndex": 0,
    "hint": "Lấy chiều dài cả cuộn dây chia cho 6.",
    "explanation": "Bước 1: Đoạn dây cắt ra bằng 1/6 chiều dài cuộn dây.\nBước 2: Chiều dài đoạn dây đã cắt: 48 ÷ 6 = 8 (m).\nBước 3: Đáp số: 8 m."
  },
  {
    "id": "G3_MATH_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Một phần mấy của một số",
    "category": "application",
    "difficulty": "medium",
    "question": "Một thùng có 56 lít dầu. Đã bán đi 1/7 số dầu đó. Hỏi đã bán bao nhiêu lít dầu?",
    "options": [
      "6 lít",
      "7 lít",
      "8 lít",
      "9 lít"
    ],
    "correctIndex": 2,
    "hint": "Tính 1/7 của 56 bằng phép chia cho 7.",
    "explanation": "Bước 1: Số dầu đã bán bằng 1/7 của 56 lít.\nBước 2: Thực hiện phép chia: 56 ÷ 7 = 8 (lít).\nBước 3: Đáp số: Đã bán 8 lít dầu."
  },
  {
    "id": "G3_MATH_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Một phần mấy của một số",
    "category": "application",
    "difficulty": "medium",
    "question": "1/2 giờ bằng bao nhiêu phút?",
    "options": [
      "30 phút",
      "45 phút",
      "20 phút",
      "15 phút"
    ],
    "correctIndex": 0,
    "hint": "Đổi 1 giờ = 60 phút rồi tìm 1/2 của 60.",
    "explanation": "Bước 1: Ta biết 1 giờ = 60 phút.\nBước 2: Tìm 1/2 của 60 phút: 60 ÷ 2 = 30 (phút).\nBước 3: Vậy 1/2 giờ = 30 phút."
  },
  {
    "id": "G3_MATH_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Một phần mấy của một số",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong các phân số sau, phần nào lớn hơn khi cùng lấy của một chiếc bánh: 1/2 hay 1/4?",
    "options": [
      "1/2 chiếc bánh",
      "1/4 chiếc bánh",
      "Chưa xác định được",
      "Hai phần bằng nhau"
    ],
    "correctIndex": 0,
    "hint": "Càng chia ít phần bằng nhau thì mỗi phần sẽ càng lớn.",
    "explanation": "Bước 1: Chia bánh thành 2 phần bằng nhau thì mỗi phần chiếm một nửa chiếc bánh.\nBước 2: Chia bánh thành 4 phần bằng nhau thì mỗi phần chỉ bằng một nửa của 1/2.\nBước 3: Vậy 1/2 chiếc bánh lớn hơn 1/4 chiếc bánh."
  },
  {
    "id": "G3_MATH_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Một phần mấy của một số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lan có 36 viên kẹo. Lan cho em 1/4 số kẹo của mình. Hỏi Lan còn lại bao nhiêu viên kẹo?",
    "options": [
      "24 viên kẹo",
      "32 viên kẹo",
      "27 viên kẹo",
      "9 viên kẹo"
    ],
    "correctIndex": 2,
    "hint": "Tìm số kẹo đã cho em trước, sau đó trừ đi để tìm số kẹo còn lại.",
    "explanation": "Bước 1: Số kẹo Lan đã cho em: 36 ÷ 4 = 9 (viên kẹo).\nBước 2: Số kẹo Lan còn lại: 36 − 9 = 27 (viên kẹo).\nBước 3: Đáp số: 27 viên kẹo."
  },
  {
    "id": "G3_MATH_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Một phần mấy của một số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mẹ hái được 63 quả na. Biết 1/9 số quả na đó là quả xanh, còn lại là quả chín. Hỏi số quả chín nhiều hơn số quả xanh bao nhiêu quả?",
    "options": [
      "42 quả",
      "56 quả",
      "49 quả",
      "7 quả"
    ],
    "correctIndex": 2,
    "hint": "Tìm số quả xanh, tìm số quả chín rồi tính hiệu giữa hai số.",
    "explanation": "Bước 1: Số quả na xanh: 63 ÷ 9 = 7 (quả).\nBước 2: Số quả na chín: 63 − 7 = 56 (quả).\nBước 3: Số quả chín nhiều hơn quả xanh: 56 − 7 = 49 (quả)."
  },
  {
    "id": "G3_MATH_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp một số lên một số lần và giảm một số đi một số lần",
    "category": "theory",
    "difficulty": "easy",
    "question": "Muốn gấp số 12 lên 4 lần, ta thực hiện phép tính nào?",
    "options": [
      "12 × 4 = 48",
      "12 + 4 = 16",
      "12 ÷ 4 = 3",
      "12 − 4 = 8"
    ],
    "correctIndex": 0,
    "hint": "\"Gấp một số lên một số lần\" nghĩa là làm phép nhân.",
    "explanation": "Bước 1: Ghi nhớ quy tắc: muốn gấp một số lên nhiều lần, ta lấy số đó nhân với số lần.\nBước 2: Thực hiện phép nhân: 12 × 4 = 48.\nBước 3: Vậy kết quả đúng là 12 × 4 = 48."
  },
  {
    "id": "G3_MATH_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp một số lên một số lần và giảm một số đi một số lần",
    "category": "theory",
    "difficulty": "easy",
    "question": "Muốn giảm số 42 đi 6 lần, ta được kết quả là:",
    "options": [
      "7",
      "48",
      "36",
      "8"
    ],
    "correctIndex": 0,
    "hint": "\"Giảm đi một số lần\" nghĩa là thực hiện phép chia.",
    "explanation": "Bước 1: Quy tắc: muốn giảm một số đi một số lần, ta lấy số đó chia cho số lần.\nBước 2: Thực hiện phép chia: 42 ÷ 6 = 7.\nBước 3: Vậy kết quả sau khi giảm là 7."
  },
  {
    "id": "G3_MATH_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp một số lên một số lần và giảm một số đi một số lần",
    "category": "theory",
    "difficulty": "easy",
    "question": "Gấp 15 lên 3 lần ta được:",
    "options": [
      "5",
      "18",
      "35",
      "45"
    ],
    "correctIndex": 3,
    "hint": "Lấy 15 nhân với 3 (tách 10 × 3 và 5 × 3 rồi cộng lại).",
    "explanation": "Bước 1: Áp dụng phép nhân: 15 × 3.\nBước 2: Tính nhẩm: 10 × 3 = 30 và 5 × 3 = 15.\nBước 3: Cộng hai kết quả: 30 + 15 = 45."
  },
  {
    "id": "G3_MATH_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp một số lên một số lần và giảm một số đi một số lần",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giảm 56 kg đi 8 lần ta được:",
    "options": [
      "8 kg",
      "64 kg",
      "7 kg",
      "48 kg"
    ],
    "correctIndex": 2,
    "hint": "Chia khối lượng 56 kg cho 8.",
    "explanation": "Bước 1: Cụm từ \"giảm đi 8 lần\" tương ứng với phép chia cho 8.\nBước 2: Thực hiện phép chia: 56 ÷ 8 = 7 (kg).\nBước 3: Đáp số: 7 kg."
  },
  {
    "id": "G3_MATH_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp một số lên một số lần và giảm một số đi một số lần",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn thẳng AB dài 9 cm. Đoạn thẳng CD dài gấp 5 lần đoạn thẳng AB. Đoạn thẳng CD dài bao nhiêu xăng-ti-mét?",
    "options": [
      "45 cm",
      "14 cm",
      "36 cm",
      "54 cm"
    ],
    "correctIndex": 0,
    "hint": "Lấy độ dài đoạn AB nhân với 5.",
    "explanation": "Bước 1: Đoạn CD dài gấp 5 lần đoạn AB nên ta thực hiện phép nhân.\nBước 2: Độ dài đoạn CD: 9 × 5 = 45 (cm).\nBước 3: Đáp số: 45 cm."
  },
  {
    "id": "G3_MATH_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp một số lên một số lần và giảm một số đi một số lần",
    "category": "application",
    "difficulty": "medium",
    "question": "Sợi dây thứ nhất dài 64 m. Sợi dây thứ hai có độ dài bằng sợi dây thứ nhất giảm đi 8 lần. Sợi dây thứ hai dài bao nhiêu mét?",
    "options": [
      "56 m",
      "9 m",
      "6 m",
      "8 m"
    ],
    "correctIndex": 3,
    "hint": "Lấy chiều dài sợi dây thứ nhất chia cho 8.",
    "explanation": "Bước 1: Chiều dài sợi thứ hai giảm 8 lần so với sợi thứ nhất.\nBước 2: Thực hiện phép chia: 64 ÷ 8 = 8 (m).\nBước 3: Đáp số: 8 m."
  },
  {
    "id": "G3_MATH_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp một số lên một số lần và giảm một số đi một số lần",
    "category": "application",
    "difficulty": "medium",
    "question": "Con 9 tuổi, tuổi bố gấp 4 lần tuổi con. Hỏi bố bao nhiêu tuổi?",
    "options": [
      "36 tuổi",
      "45 tuổi",
      "32 tuổi",
      "13 tuổi"
    ],
    "correctIndex": 0,
    "hint": "Lấy tuổi con nhân với 4 lần.",
    "explanation": "Bước 1: Tuổi bố gấp 4 lần tuổi con nên ta nhân tuổi con với 4.\nBước 2: Số tuổi của bố: 9 × 4 = 36 (tuổi).\nBước 3: Đáp số: Bố 36 tuổi."
  },
  {
    "id": "G3_MATH_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp một số lên một số lần và giảm một số đi một số lần",
    "category": "exam",
    "difficulty": "medium",
    "question": "Phân biệt kết quả của hai yêu cầu: \"gấp 8 lên 4 lần\" và \"thêm vào 8 bốn đơn vị\". Hai kết quả đó hơn kém nhau bao nhiêu đơn vị?",
    "options": [
      "24",
      "20",
      "12",
      "32"
    ],
    "correctIndex": 1,
    "hint": "Tính 8 × 4 và 8 + 4, sau đó lấy số lớn trừ số bé.",
    "explanation": "Bước 1: Gấp 8 lên 4 lần được: 8 × 4 = 32.\nBước 2: Thêm 4 đơn vị vào 8 được: 8 + 4 = 12.\nBước 3: Hiệu giữa hai kết quả: 32 − 12 = 20."
  },
  {
    "id": "G3_MATH_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp một số lên một số lần và giảm một số đi một số lần",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thùng nhỏ có 14 lít dầu, thùng to có số dầu gấp 3 lần thùng nhỏ. Hỏi cả hai thùng có tất cả bao nhiêu lít dầu?",
    "options": [
      "52 lít",
      "64 lít",
      "56 lít",
      "42 lít"
    ],
    "correctIndex": 2,
    "hint": "Tính số dầu ở thùng to trước, sau đó cộng cả hai thùng.",
    "explanation": "Bước 1: Số dầu ở thùng to: 14 × 3 = 42 (lít).\nBước 2: Tổng số dầu ở cả hai thùng: 14 + 42 = 56 (lít).\nBước 3: Đáp số: 56 lít dầu."
  },
  {
    "id": "G3_MATH_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp một số lên một số lần và giảm một số đi một số lần",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một số sau khi giảm đi 4 lần rồi gấp lên 3 lần thì được 27. Số ban đầu là:",
    "options": [
      "36",
      "9",
      "32",
      "48"
    ],
    "correctIndex": 0,
    "hint": "Làm ngược lại từ 27: chia cho 3 rồi nhân với 4.",
    "explanation": "Bước 1: Trước khi gấp 3 lần, số đó là: 27 ÷ 3 = 9.\nBước 2: Trước khi giảm 4 lần, số ban đầu là: 9 × 4 = 36.\nBước 3: Thử lại: 36 ÷ 4 = 9; 9 × 3 = 27 (đúng). Vậy số ban đầu là 36."
  },
  {
    "id": "G3_MATH_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có hai, ba chữ số với số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân 23 × 3 là:",
    "options": [
      "59",
      "69",
      "96",
      "66"
    ],
    "correctIndex": 1,
    "hint": "Nhân lần lượt từ phải sang trái: 3 × 3 và 2 × 3.",
    "explanation": "Bước 1: Hàng đơn vị: 3 × 3 = 9, viết 9.\nBước 2: Hàng chục: 2 × 3 = 6, viết 6.\nBước 3: Vậy 23 × 3 = 69."
  },
  {
    "id": "G3_MATH_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có hai, ba chữ số với số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân 121 × 4 là:",
    "options": [
      "481",
      "464",
      "444",
      "484"
    ],
    "correctIndex": 3,
    "hint": "Nhân từng chữ số của 121 với 4 từ hàng đơn vị đến hàng trăm.",
    "explanation": "Bước 1: Hàng đơn vị: 1 × 4 = 4; hàng chục: 2 × 4 = 8.\nBước 2: Hàng trăm: 1 × 4 = 4.\nBước 3: Ghép lại ta được: 121 × 4 = 484."
  },
  {
    "id": "G3_MATH_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có hai, ba chữ số với số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân có nhớ 36 × 4 là:",
    "options": [
      "134",
      "142",
      "124",
      "144"
    ],
    "correctIndex": 3,
    "hint": "6 × 4 = 24, viết 4 nhớ 2 sang hàng chục.",
    "explanation": "Bước 1: Hàng đơn vị: 6 × 4 = 24, viết 4 nhớ 2.\nBước 2: Hàng chục: 3 × 4 = 12, thêm 2 (nhớ) bằng 14.\nBước 3: Vậy 36 × 4 = 144."
  },
  {
    "id": "G3_MATH_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có hai, ba chữ số với số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính nhẩm nhanh: 300 × 3 = ?",
    "options": [
      "900",
      "90",
      "600",
      "303"
    ],
    "correctIndex": 0,
    "hint": "Nhẩm 3 trăm × 3 = 9 trăm.",
    "explanation": "Bước 1: Đọc 300 là 3 trăm.\nBước 2: Thực hiện tính: 3 trăm × 3 = 9 trăm.\nBước 3: Vậy 300 × 3 = 900."
  },
  {
    "id": "G3_MATH_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có hai, ba chữ số với số có một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Mỗi xe ô tô khách chở được 45 hành khách. Hỏi 5 xe như thế chở được bao nhiêu hành khách?",
    "options": [
      "225 hành khách",
      "215 hành khách",
      "235 hành khách",
      "205 hành khách"
    ],
    "correctIndex": 0,
    "hint": "Lấy số khách của 1 xe nhân với 5.",
    "explanation": "Bước 1: Số khách 5 xe chở được: 45 × 5.\nBước 2: Tính: 5 × 5 = 25 (viết 5 nhớ 2); 4 × 5 + 2 = 22.\nBước 3: Đáp số: 225 hành khách."
  },
  {
    "id": "G3_MATH_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có hai, ba chữ số với số có một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Mỗi quyển sách có 138 trang. Hỏi 3 quyển sách như thế có tất cả bao nhiêu trang?",
    "options": [
      "414 trang",
      "424 trang",
      "404 trang",
      "394 trang"
    ],
    "correctIndex": 0,
    "hint": "Thực hiện phép nhân có nhớ 138 × 3 từ phải sang trái.",
    "explanation": "Bước 1: Hàng đơn vị: 8 × 3 = 24 (viết 4 nhớ 2).\nBước 2: Hàng chục: 3 × 3 + 2 = 11 (viết 1 nhớ 1); hàng trăm: 1 × 3 + 1 = 4.\nBước 3: Đáp số: 414 trang sách."
  },
  {
    "id": "G3_MATH_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có hai, ba chữ số với số có một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Kết quả của phép tính 207 × 4 là:",
    "options": [
      "828",
      "848",
      "808",
      "824"
    ],
    "correctIndex": 0,
    "hint": "Chú ý chữ số 0 ở hàng chục: 0 × 4 + 2 (nhớ) = 2.",
    "explanation": "Bước 1: Hàng đơn vị: 7 × 4 = 28, viết 8 nhớ 2.\nBước 2: Hàng chục: 0 × 4 + 2 = 2; hàng trăm: 2 × 4 = 8.\nBước 3: Vậy 207 × 4 = 828."
  },
  {
    "id": "G3_MATH_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có hai, ba chữ số với số có một chữ số",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong các phép nhân sau, phép nhân nào cho tích LỚN NHẤT?",
    "options": [
      "165 × 5",
      "134 × 6",
      "398 × 2",
      "205 × 4"
    ],
    "correctIndex": 0,
    "hint": "Tính lần lượt cả bốn tích rồi so sánh các số có ba chữ số.",
    "explanation": "Bước 1: Tính: 205 × 4 = 820; 134 × 6 = 804.\nBước 2: Tính tiếp: 398 × 2 = 796; 165 × 5 = 825.\nBước 3: So sánh: 825 > 820 > 804 > 796 nên chọn 165 × 5."
  },
  {
    "id": "G3_MATH_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có hai, ba chữ số với số có một chữ số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một cửa hàng bán được 125 kg đường trong ngày thứ nhất. Ngày thứ hai bán được gấp 3 lần ngày thứ nhất. Hỏi cả hai ngày cửa hàng bán được bao nhiêu ki-lô-gam đường?",
    "options": [
      "475 kg",
      "375 kg",
      "525 kg",
      "500 kg"
    ],
    "correctIndex": 3,
    "hint": "Tính số đường bán ngày thứ hai trước, rồi cộng cả hai ngày.",
    "explanation": "Bước 1: Ngày thứ hai bán được: 125 × 3 = 375 (kg).\nBước 2: Cả hai ngày bán được: 125 + 375 = 500 (kg).\nBước 3: Đáp số: 500 kg đường."
  },
  {
    "id": "G3_MATH_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nhân số có hai, ba chữ số với số có một chữ số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tích của số nhỏ nhất có ba chữ số khác nhau với 7 là:",
    "options": [
      "784",
      "700",
      "721",
      "714"
    ],
    "correctIndex": 3,
    "hint": "Số nhỏ nhất có 3 chữ số khác nhau là 102 (không phải 100 hay 123).",
    "explanation": "Bước 1: Số nhỏ nhất có ba chữ số khác nhau là 102.\nBước 2: Nhân 102 với 7: 100 × 7 + 2 × 7 = 700 + 14 = 714.\nBước 3: Vậy tích cần tìm là 714."
  },
  {
    "id": "G3_MATH_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai, ba chữ số cho số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép chia 68 ÷ 2 là:",
    "options": [
      "24",
      "36",
      "32",
      "34"
    ],
    "correctIndex": 3,
    "hint": "Chia lần lượt từ trái sang phải: 6 ÷ 2 rồi đến 8 ÷ 2.",
    "explanation": "Bước 1: Hàng chục: 6 ÷ 2 = 3, viết 3.\nBước 2: Hàng đơn vị: 8 ÷ 2 = 4, viết 4.\nBước 3: Vậy 68 ÷ 2 = 34."
  },
  {
    "id": "G3_MATH_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai, ba chữ số cho số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép chia 96 ÷ 3 là:",
    "options": [
      "32",
      "33",
      "31",
      "23"
    ],
    "correctIndex": 0,
    "hint": "Chia hàng chục 9 cho 3 rồi chia hàng đơn vị 6 cho 3.",
    "explanation": "Bước 1: 9 chục ÷ 3 = 3 chục, viết 3.\nBước 2: 6 đơn vị ÷ 3 = 2 đơn vị, viết 2.\nBước 3: Vậy 96 ÷ 3 = 32."
  },
  {
    "id": "G3_MATH_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai, ba chữ số cho số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phép chia 57 ÷ 4 có thương và số dư là:",
    "options": [
      "15 (dư 1)",
      "14 (dư 1)",
      "13 (dư 5)",
      "14 (dư 2)"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra ngược lại: thương × 4 + số dư = 57 và số dư < 4.",
    "explanation": "Bước 1: 5 ÷ 4 = 1 (dư 1); hạ 7 được 17.\nBước 2: 17 ÷ 4 = 4 (dư 1).\nBước 3: Kiểm tra: 14 × 4 + 1 = 57. Vậy thương là 14, dư 1."
  },
  {
    "id": "G3_MATH_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai, ba chữ số cho số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép chia 848 ÷ 4 là:",
    "options": [
      "222",
      "214",
      "212",
      "202"
    ],
    "correctIndex": 2,
    "hint": "Chia từng chữ số 8, 4, 8 lần lượt cho 4.",
    "explanation": "Bước 1: 8 ÷ 4 = 2; 4 ÷ 4 = 1; 8 ÷ 4 = 2.\nBước 2: Ghép các chữ số của thương lại được 212.\nBước 3: Thử lại: 212 × 4 = 848 (đúng)."
  },
  {
    "id": "G3_MATH_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai, ba chữ số cho số có một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Một xưởng may có 95 m vải. Mỗi bộ quần áo cần 3 m vải. Hỏi may được nhiều nhất bao nhiêu bộ quần áo và còn thừa mấy mét vải?",
    "options": [
      "31 bộ (thừa 2 m)",
      "32 bộ (thừa 1 m)",
      "30 bộ (thừa 5 m)",
      "31 bộ (thừa 1 m)"
    ],
    "correctIndex": 0,
    "hint": "Thực hiện phép chia có dư 95 ÷ 3.",
    "explanation": "Bước 1: 9 ÷ 3 = 3; hạ 5, 5 ÷ 3 = 1 (dư 2).\nBước 2: Kiểm tra lại: 31 × 3 + 2 = 95.\nBước 3: Vậy may được nhiều nhất 31 bộ quần áo và thừa 2 m vải."
  },
  {
    "id": "G3_MATH_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai, ba chữ số cho số có một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Cô giáo chia đều 126 quyển vở cho 6 bạn học sinh giỏi. Mỗi bạn nhận được bao nhiêu quyển vở?",
    "options": [
      "20 quyển vở",
      "21 quyển vở",
      "22 quyển vở",
      "19 quyển vở"
    ],
    "correctIndex": 1,
    "hint": "Lấy 12 chục chia cho 6 trước, sau đó lấy 6 đơn vị chia cho 6.",
    "explanation": "Bước 1: 12 ÷ 6 = 2, viết 2.\nBước 2: Hạ 6, 6 ÷ 6 = 1, viết 1.\nBước 3: Vậy mỗi bạn nhận được 21 quyển vở."
  },
  {
    "id": "G3_MATH_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai, ba chữ số cho số có một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Kết quả của phép chia 618 ÷ 6 là:",
    "options": [
      "103",
      "130",
      "13",
      "104"
    ],
    "correctIndex": 0,
    "hint": "Khi hạ 1 xuống mà 1 < 6, đừng quên viết chữ số 0 ở hàng chục của thương!",
    "explanation": "Bước 1: 6 ÷ 6 = 1; hạ 1, 1 < 6 nên viết 0 vào thương.\nBước 2: Hạ tiếp 8 được 18; 18 ÷ 6 = 3.\nBước 3: Thử lại: 103 × 6 = 618. Vậy kết quả là 103."
  },
  {
    "id": "G3_MATH_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai, ba chữ số cho số có một chữ số",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong một phép chia cho 5, thương bằng 18 và số dư là 3. Số bị chia là:",
    "options": [
      "90",
      "95",
      "87",
      "93"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng công thức: số bị chia = thương × số chia + số dư.",
    "explanation": "Bước 1: Tính tích thương × số chia: 18 × 5 = 90.\nBước 2: Cộng thêm số dư: 90 + 3 = 93.\nBước 3: Vậy số bị chia cần tìm là 93."
  },
  {
    "id": "G3_MATH_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai, ba chữ số cho số có một chữ số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Có 74 học sinh đi tham quan bằng ô tô, mỗi xe chở được tối đa 8 học sinh. Cần ít nhất bao nhiêu xe ô tô để chở hết tất cả học sinh?",
    "options": [
      "9 xe",
      "11 xe",
      "8 xe",
      "10 xe"
    ],
    "correctIndex": 3,
    "hint": "Nếu còn dư học sinh dù chỉ 1 bạn thì vẫn phải thêm 1 xe nữa!",
    "explanation": "Bước 1: Thực hiện phép chia: 74 ÷ 8 = 9 (dư 2 học sinh).\nBước 2: 9 xe chỉ chở được 72 học sinh, còn 2 học sinh cần thêm 1 xe nữa.\nBước 3: Số xe ít nhất cần dùng: 9 + 1 = 10 (xe)."
  },
  {
    "id": "G3_MATH_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Chia số có hai, ba chữ số cho số có một chữ số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một phép chia cho 6 có thương là 24 và số dư là số dư lớn nhất có thể có. Số bị chia là:",
    "options": [
      "148",
      "144",
      "150",
      "149"
    ],
    "correctIndex": 3,
    "hint": "Số dư lớn nhất khi chia cho 6 là 5 (nhỏ hơn 6 đúng 1 đơn vị).",
    "explanation": "Bước 1: Số dư lớn nhất trong phép chia cho 6 là 5.\nBước 2: Tính 24 × 6 = 144.\nBước 3: Cộng thêm số dư lớn nhất: 144 + 5 = 149."
  },
  {
    "id": "G3_MATH_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo độ dài: Mi-li-mét",
    "category": "theory",
    "difficulty": "easy",
    "question": "1 xăng-ti-mét (cm) bằng bao nhiêu mi-li-mét (mm)?",
    "options": [
      "10 mm",
      "100 mm",
      "1 000 mm",
      "5 mm"
    ],
    "correctIndex": 0,
    "hint": "Đếm số vạch nhỏ giữa 0 và 1 cm trên thước kẻ học sinh.",
    "explanation": "Bước 1: Quan sát thước kẻ: giữa hai vạch xăng-ti-mét liên tiếp có 10 khoảng nhỏ bằng nhau.\nBước 2: Mỗi khoảng nhỏ đó là 1 mi-li-mét (1 mm).\nBước 3: Vậy 1 cm = 10 mm."
  },
  {
    "id": "G3_MATH_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo độ dài: Mi-li-mét",
    "category": "theory",
    "difficulty": "easy",
    "question": "1 mét (m) bằng bao nhiêu mi-li-mét (mm)?",
    "options": [
      "10 000 mm",
      "10 mm",
      "1 000 mm",
      "100 mm"
    ],
    "correctIndex": 2,
    "hint": "Đổi từ m sang cm (100 cm), sau đó đổi từ cm sang mm.",
    "explanation": "Bước 1: Ta có 1 m = 100 cm.\nBước 2: Mỗi cm bằng 10 mm nên 100 cm = 100 × 10 = 1000 mm.\nBước 3: Vậy 1 m = 1 000 mm."
  },
  {
    "id": "G3_MATH_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo độ dài: Mi-li-mét",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đổi đơn vị: 7 cm = ... mm.",
    "options": [
      "70 mm",
      "17 mm",
      "7 000 mm",
      "700 mm"
    ],
    "correctIndex": 0,
    "hint": "Nhân số đo xăng-ti-mét với 10.",
    "explanation": "Bước 1: Áp dụng mối quan hệ 1 cm = 10 mm.\nBước 2: Tính: 7 × 10 = 70 (mm).\nBước 3: Vậy 7 cm = 70 mm."
  },
  {
    "id": "G3_MATH_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo độ dài: Mi-li-mét",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đổi đơn vị: 1 dm = ... mm.",
    "options": [
      "10 mm",
      "50 mm",
      "100 mm",
      "1 000 mm"
    ],
    "correctIndex": 2,
    "hint": "1 dm = 10 cm, mà 1 cm = 10 mm.",
    "explanation": "Bước 1: Chuyển đổi qua đơn vị trung gian cm: 1 dm = 10 cm.\nBước 2: Đổi sang mm: 10 cm = 10 × 10 = 100 mm.\nBước 3: Vậy 1 dm = 100 mm."
  },
  {
    "id": "G3_MATH_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo độ dài: Mi-li-mét",
    "category": "application",
    "difficulty": "medium",
    "question": "Đổi đơn vị: 4 cm 6 mm = ... mm.",
    "options": [
      "406 mm",
      "46 mm",
      "10 mm",
      "64 mm"
    ],
    "correctIndex": 1,
    "hint": "Đổi 4 cm ra mm rồi cộng thêm 6 mm.",
    "explanation": "Bước 1: Đổi 4 cm = 40 mm.\nBước 2: Cộng thêm 6 mm: 40 + 6 = 46 (mm).\nBước 3: Vậy 4 cm 6 mm = 46 mm."
  },
  {
    "id": "G3_MATH_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo độ dài: Mi-li-mét",
    "category": "application",
    "difficulty": "medium",
    "question": "Kết quả của phép tính 35 mm + 48 mm là:",
    "options": [
      "93 mm",
      "85 mm",
      "83 mm",
      "73 mm"
    ],
    "correctIndex": 2,
    "hint": "Hai số đã cùng đơn vị mm nên ta cộng bình thường.",
    "explanation": "Bước 1: Kiểm tra đơn vị: cả hai số đều là mm.\nBước 2: Thực hiện phép cộng: 35 + 48 = 83.\nBước 3: Ghi kèm đơn vị: 83 mm."
  },
  {
    "id": "G3_MATH_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo độ dài: Mi-li-mét",
    "category": "application",
    "difficulty": "medium",
    "question": "Một cây bút chì mới dài 18 cm. Sau khi gọt vài lần, bút chì ngắn đi 25 mm. Hỏi cây bút chì còn dài bao nhiêu mi-li-mét?",
    "options": [
      "155 mm",
      "145 mm",
      "15 mm",
      "165 mm"
    ],
    "correctIndex": 0,
    "hint": "Nhớ đổi 18 cm ra đơn vị mm trước khi làm phép trừ!",
    "explanation": "Bước 1: Đổi cùng đơn vị mm: 18 cm = 180 mm.\nBước 2: Chiều dài còn lại: 180 − 25 = 155 (mm).\nBước 3: Đáp số: 155 mm."
  },
  {
    "id": "G3_MATH_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo độ dài: Mi-li-mét",
    "category": "exam",
    "difficulty": "medium",
    "question": "Vật nào sau đây thường có độ dày khoảng 1 mm?",
    "options": [
      "Một chiếc bàn học",
      "Cánh cửa gỗ lớp học",
      "Một quyển từ điển dày",
      "Một đồng xu mỏng hoặc 10 tờ giấy vở"
    ],
    "correctIndex": 3,
    "hint": "1 mm rất nhỏ, chỉ bằng 1 vạch nhỏ nhất trên thước kẻ học sinh.",
    "explanation": "Bước 1: 1 mm bằng 1/10 xăng-ti-mét nên rất mỏng.\nBước 2: Bàn học, từ điển và cánh cửa gỗ đều dày hơn nhiều (từ vài cm).\nBước 3: Một đồng xu mỏng hoặc xấp 10 tờ giấy vở dày khoảng 1 mm."
  },
  {
    "id": "G3_MATH_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo độ dài: Mi-li-mét",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Con kiến bò từ A đến B dài 2 dm 4 cm, rồi bò tiếp từ B đến C dài 160 mm. Hỏi con kiến đã bò tất cả bao nhiêu xăng-ti-mét?",
    "options": [
      "184 cm",
      "42 cm",
      "38 cm",
      "40 cm"
    ],
    "correctIndex": 3,
    "hint": "Đổi cả hai quãng đường sang cùng đơn vị cm trước khi cộng.",
    "explanation": "Bước 1: Đổi 2 dm 4 cm = 20 cm + 4 cm = 24 cm.\nBước 2: Đổi 160 mm = 16 cm.\nBước 3: Tổng quãng đường: 24 + 16 = 40 (cm)."
  },
  {
    "id": "G3_MATH_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo độ dài: Mi-li-mét",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đường gấp khúc MNPQ gồm 3 đoạn thẳng: MN = 5 cm, NP = 65 mm, PQ = 1 dm. Độ dài đường gấp khúc MNPQ tính bằng mm là:",
    "options": [
      "175 mm",
      "125 mm",
      "205 mm",
      "215 mm"
    ],
    "correctIndex": 3,
    "hint": "Đổi cả MN và PQ sang đơn vị mm rồi cộng cả ba đoạn lại.",
    "explanation": "Bước 1: Đổi cùng đơn vị mm: MN = 5 cm = 50 mm; PQ = 1 dm = 100 mm.\nBước 2: Cộng độ dài ba đoạn: 50 + 65 + 100 = 215 (mm).\nBước 3: Đáp số: 215 mm."
  },
  {
    "id": "G3_MATH_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo khối lượng và dung tích: Gam, Mi-li-lít",
    "category": "theory",
    "difficulty": "easy",
    "question": "1 ki-lô-gam (kg) bằng bao nhiêu gam (g)?",
    "options": [
      "10 g",
      "10 000 g",
      "1 000 g",
      "100 g"
    ],
    "correctIndex": 2,
    "hint": "Tiền tố \"ki-lô\" trong toán học luôn có nghĩa là 1 000.",
    "explanation": "Bước 1: Ghi nhớ bảng đơn vị đo khối lượng: 1 kg = 1 000 g.\nBước 2: Ví dụ: 1 gói đường lớn 1 kg nặng bằng 1 000 g.\nBước 3: Vậy đáp án đúng là 1 000 g."
  },
  {
    "id": "G3_MATH_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo khối lượng và dung tích: Gam, Mi-li-lít",
    "category": "theory",
    "difficulty": "easy",
    "question": "1 lít (l) bằng bao nhiêu mi-li-lít (ml)?",
    "options": [
      "10 ml",
      "500 ml",
      "1 000 ml",
      "100 ml"
    ],
    "correctIndex": 2,
    "hint": "1 chai nước suối lớn 1 lít bằng 2 chai nhỏ 500 ml cộng lại.",
    "explanation": "Bước 1: 1 lít gồm 1 000 mi-li-lít: 1 l = 1 000 ml.\nBước 2: Kiểm tra: 500 ml + 500 ml = 1 000 ml = 1 l.\nBước 3: Vậy đáp án đúng là 1 000 ml."
  },
  {
    "id": "G3_MATH_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo khối lượng và dung tích: Gam, Mi-li-lít",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đổi đơn vị: 3 kg 250 g = ... g.",
    "options": [
      "550 g",
      "325 g",
      "3 250 g",
      "3 025 g"
    ],
    "correctIndex": 2,
    "hint": "Đổi 3 kg ra 3 000 g rồi cộng với 250 g.",
    "explanation": "Bước 1: Đổi 3 kg = 3 000 g.\nBước 2: Cộng thêm 250 g: 3 000 + 250 = 3250 (g).\nBước 3: Vậy 3 kg 250 g = 3 250 g."
  },
  {
    "id": "G3_MATH_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo khối lượng và dung tích: Gam, Mi-li-lít",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đổi đơn vị: 2 lít = ... ml.",
    "options": [
      "200 ml",
      "2 500 ml",
      "2 000 ml",
      "20 ml"
    ],
    "correctIndex": 2,
    "hint": "Mỗi lít bằng 1 000 ml.",
    "explanation": "Bước 1: Áp dụng quy đổi 1 l = 1 000 ml.\nBước 2: Tính: 2 × 1 000 = 2000 (ml).\nBước 3: Vậy 2 lít = 2 000 ml."
  },
  {
    "id": "G3_MATH_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo khối lượng và dung tích: Gam, Mi-li-lít",
    "category": "application",
    "difficulty": "medium",
    "question": "Một túi đường nặng 500 g và một túi muối nặng 350 g. Hỏi cả hai túi nặng bao nhiêu gam?",
    "options": [
      "150 g",
      "950 g",
      "850 g",
      "750 g"
    ],
    "correctIndex": 2,
    "hint": "Hai túi đều tính bằng gam nên cộng trực tiếp hai số.",
    "explanation": "Bước 1: Cả hai túi cùng đơn vị là gam (g).\nBước 2: Tổng khối lượng hai túi: 500 + 350 = 850 (g).\nBước 3: Đáp số: 850 g."
  },
  {
    "id": "G3_MATH_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo khối lượng và dung tích: Gam, Mi-li-lít",
    "category": "application",
    "difficulty": "medium",
    "question": "Một chai sữa tươi có dung tích 1 lít. Bé uống hết 320 ml sữa. Trong chai còn lại bao nhiêu mi-li-lít sữa?",
    "options": [
      "780 ml",
      "620 ml",
      "680 ml",
      "720 ml"
    ],
    "correctIndex": 2,
    "hint": "Đổi 1 lít thành 1 000 ml trước khi thực hiện phép trừ.",
    "explanation": "Bước 1: Đổi đơn vị: 1 lít = 1 000 ml.\nBước 2: Lượng sữa còn lại: 1 000 − 320 = 680 (ml).\nBước 3: Đáp số: 680 ml sữa."
  },
  {
    "id": "G3_MATH_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo khối lượng và dung tích: Gam, Mi-li-lít",
    "category": "application",
    "difficulty": "medium",
    "question": "Gói bánh thứ nhất nặng 240 g, gói bánh thứ hai nặng gấp 3 lần gói thứ nhất. Gói bánh thứ hai nặng bao nhiêu gam?",
    "options": [
      "620 g",
      "243 g",
      "720 g",
      "740 g"
    ],
    "correctIndex": 2,
    "hint": "Lấy khối lượng gói thứ nhất nhân với 3.",
    "explanation": "Bước 1: Gói thứ hai nặng gấp 3 lần gói thứ nhất.\nBước 2: Khối lượng gói thứ hai: 240 × 3 = 720 (g).\nBước 3: Đáp số: 720 g."
  },
  {
    "id": "G3_MATH_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo khối lượng và dung tích: Gam, Mi-li-lít",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đĩa cân bên trái có 1 quả dưa hấu. Đĩa cân bên phải có 2 quả cân 1 kg và 1 quả cân 500 g. Khi cân thăng bằng, quả dưa hấu nặng bao nhiêu gam?",
    "options": [
      "2 050 g",
      "1 500 g",
      "3 000 g",
      "2 500 g"
    ],
    "correctIndex": 3,
    "hint": "Cộng tổng khối lượng các quả cân bên phải rồi đổi sang gam.",
    "explanation": "Bước 1: Đổi 2 quả cân 1 kg: 2 kg = 2 000 g.\nBước 2: Cộng thêm quả cân 500 g: 2 000 + 500 = 2500 (g).\nBước 3: Vì cân thăng bằng nên quả dưa hấu nặng 2 500 g."
  },
  {
    "id": "G3_MATH_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo khối lượng và dung tích: Gam, Mi-li-lít",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bác bán hàng rót đều 1 lít nước cam vào 4 chiếc cốc giống hệt nhau. Hỏi mỗi cốc chứa bao nhiêu mi-li-lít nước cam?",
    "options": [
      "200 ml",
      "125 ml",
      "250 ml",
      "500 ml"
    ],
    "correctIndex": 2,
    "hint": "Đổi 1 lít = 1 000 ml rồi chia đều cho 4 cốc.",
    "explanation": "Bước 1: Đổi đơn vị: 1 lít = 1 000 ml.\nBước 2: Lượng nước cam trong mỗi cốc: 1 000 ÷ 4 = 250 (ml).\nBước 3: Đáp số: Mỗi cốc chứa 250 ml nước cam."
  },
  {
    "id": "G3_MATH_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Đơn vị đo khối lượng và dung tích: Gam, Mi-li-lít",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một bình nước đầy chứa 1 500 ml nước. Nếu đổ ra 3 ly, mỗi ly 250 ml, thì trong bình còn lại bao nhiêu mi-li-lít nước?",
    "options": [
      "1 250 ml",
      "850 ml",
      "750 ml",
      "650 ml"
    ],
    "correctIndex": 2,
    "hint": "Tính tổng lượng nước đã đổ ra 3 ly trước, rồi trừ khỏi 1 500 ml.",
    "explanation": "Bước 1: Tổng lượng nước đổ ra 3 ly: 250 × 3 = 750 (ml).\nBước 2: Lượng nước còn lại trong bình: 1 500 − 750 = 750 (ml).\nBước 3: Đáp số: 750 ml nước."
  },
  {
    "id": "G3_MATH_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt độ và đơn vị độ C",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đơn vị đo nhiệt độ thường dùng ở Việt Nam là:",
    "options": [
      "Mi-li-lít (ml)",
      "Độ C (kí hiệu °C)",
      "Mi-li-mét (mm)",
      "Gam (g)"
    ],
    "correctIndex": 1,
    "hint": "Nhớ xem dự báo thời tiết trên ti vi thường đọc \"30 ...\".",
    "explanation": "Bước 1: Gam đo khối lượng, mi-li-lít đo dung tích, mi-li-mét đo độ dài.\nBước 2: Nhiệt độ được đo bằng nhiệt kế với đơn vị độ C, kí hiệu là °C.\nBước 3: Vậy đáp án đúng là Độ C (kí hiệu °C)."
  },
  {
    "id": "G3_MATH_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt độ và đơn vị độ C",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhiệt độ cơ thể người bình thường khỏe mạnh khoảng:",
    "options": [
      "0 °C",
      "100 °C",
      "10 °C",
      "37 °C"
    ],
    "correctIndex": 3,
    "hint": "Nhiệt kế y tế báo người bị sốt khi vượt quá 37,5 °C – 38 °C.",
    "explanation": "Bước 1: 0 °C là nhiệt độ nước đá đông đặc; 100 °C là nhiệt độ nước sôi.\nBước 2: Nhiệt độ cơ thể người bình thường ổn định khoảng 37 °C.\nBước 3: Vậy đáp án đúng là 37 °C."
  },
  {
    "id": "G3_MATH_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt độ và đơn vị độ C",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nước sôi trong điều kiện bình thường ở nhiệt độ:",
    "options": [
      "0 °C",
      "100 °C",
      "50 °C",
      "37 °C"
    ],
    "correctIndex": 1,
    "hint": "Nước đá tan ở 0 °C, còn nước sôi ở nhiệt độ cao nhất là bao nhiêu?",
    "explanation": "Bước 1: Trên thang đo độ C, có hai mốc quan trọng cần nhớ.\nBước 2: Nước đóng băng ở 0 °C và sôi ở 100 °C.\nBước 3: Vậy nước sôi ở 100 °C."
  },
  {
    "id": "G3_MATH_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt độ và đơn vị độ C",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cách đọc đúng của \"28 °C\" là:",
    "options": [
      "Hai tám không độ",
      "Hai mươi tám độ C",
      "Hai mươi tám xăng-ti-mét",
      "Hai mươi tám gam"
    ],
    "correctIndex": 1,
    "hint": "Đọc số trước rồi đọc tên đơn vị °C là \"độ C\".",
    "explanation": "Bước 1: Số 28 đọc là \"hai mươi tám\".\nBước 2: Kí hiệu °C đọc là \"độ C\".\nBước 3: Vậy 28 °C đọc là \"Hai mươi tám độ C\"."
  },
  {
    "id": "G3_MATH_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt độ và đơn vị độ C",
    "category": "application",
    "difficulty": "medium",
    "question": "Sáng sớm nhiệt độ tại Sa Pa là 12 °C. Đến trưa nhiệt độ tăng thêm 9 °C. Nhiệt độ buổi trưa ở Sa Pa là:",
    "options": [
      "19 °C",
      "3 °C",
      "21 °C",
      "22 °C"
    ],
    "correctIndex": 2,
    "hint": "\"Tăng thêm\" nghĩa là cộng thêm vào nhiệt độ ban đầu.",
    "explanation": "Bước 1: Nhiệt độ buổi sáng là 12 °C.\nBước 2: Đến trưa tăng thêm 9 °C nên ta cộng: 12 + 9 = 21 (°C).\nBước 3: Đáp số: 21 °C."
  },
  {
    "id": "G3_MATH_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt độ và đơn vị độ C",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhiệt độ phòng trước khi bật điều hòa là 33 °C. Sau khi bật điều hòa, nhiệt độ giảm xuống còn 26 °C. Nhiệt độ phòng đã giảm đi bao nhiêu độ C?",
    "options": [
      "6 °C",
      "8 °C",
      "7 °C",
      "59 °C"
    ],
    "correctIndex": 2,
    "hint": "Lấy nhiệt độ cao ban đầu trừ đi nhiệt độ sau khi giảm.",
    "explanation": "Bước 1: Nhiệt độ trước khi bật: 33 °C; sau khi bật: 26 °C.\nBước 2: Mức giảm nhiệt độ: 33 − 26 = 7 (°C).\nBước 3: Đáp số: Giảm đi 7 °C."
  },
  {
    "id": "G3_MATH_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt độ và đơn vị độ C",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho nhiệt độ buổi trưa ở ba nơi: Hà Nội 34 °C, Đà Lạt 22 °C, TP. Hồ Chí Minh 36 °C. Nơi nào mát nhất?",
    "options": [
      "TP. Hồ Chí Minh (36 °C)",
      "Hà Nội (34 °C)",
      "Đà Lạt (22 °C)",
      "Cả ba nơi mát bằng nhau"
    ],
    "correctIndex": 2,
    "hint": "Nhiệt độ càng thấp thì trời càng mát.",
    "explanation": "Bước 1: So sánh ba nhiệt độ: 22 °C < 34 °C < 36 °C.\nBước 2: Nhiệt độ thấp nhất là 22 °C thuộc về Đà Lạt.\nBước 3: Vậy Đà Lạt là nơi mát nhất."
  },
  {
    "id": "G3_MATH_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt độ và đơn vị độ C",
    "category": "exam",
    "difficulty": "medium",
    "question": "Dụng cụ nào sau đây dùng để đo nhiệt độ cơ thể khi bé bị sốt?",
    "options": [
      "Thước cuộn",
      "Ca đong mi-li-lít",
      "Nhiệt kế y tế",
      "Cân đồng hồ"
    ],
    "correctIndex": 2,
    "hint": "Cân đo khối lượng, thước đo độ dài, còn đo độ C dùng dụng cụ gì?",
    "explanation": "Bước 1: Phân loại công dụng: cân đo khối lượng, ca đong đo dung tích, thước đo độ dài.\nBước 2: Nhiệt kế y tế được thiết kế chuyên để đo nhiệt độ cơ thể người.\nBước 3: Vậy đáp án đúng là nhiệt kế y tế."
  },
  {
    "id": "G3_MATH_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt độ và đơn vị độ C",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhiệt độ trong phòng là 29 °C, còn nhiệt độ trong ngăn mát tủ lạnh là 5 °C. Nhiệt độ trong phòng cao hơn trong ngăn mát tủ lạnh bao nhiêu độ C?",
    "options": [
      "34 °C",
      "25 °C",
      "24 °C",
      "22 °C"
    ],
    "correctIndex": 2,
    "hint": "Lấy nhiệt độ cao hơn trừ đi nhiệt độ thấp hơn.",
    "explanation": "Bước 1: Xác định hai mức nhiệt độ: 29 °C và 5 °C.\nBước 2: Chênh lệch nhiệt độ: 29 − 5 = 24 (°C).\nBước 3: Đáp số: Cao hơn 24 °C."
  },
  {
    "id": "G3_MATH_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nhiệt độ và đơn vị độ C",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một cốc nước nóng đang ở 68 °C. Cứ sau mỗi 5 phút, nhiệt độ nước giảm đi 6 °C. Hỏi sau 15 phút, nhiệt độ cốc nước là bao nhiêu độ C?",
    "options": [
      "50 °C",
      "56 °C",
      "62 °C",
      "44 °C"
    ],
    "correctIndex": 0,
    "hint": "15 phút gồm mấy lần 5 phút? Tính tổng số độ giảm rồi trừ khỏi 68 °C.",
    "explanation": "Bước 1: Số lần giảm trong 15 phút: 15 ÷ 5 = 3 (lần).\nBước 2: Tổng số độ giảm đi: 6 × 3 = 18 (°C).\nBước 3: Nhiệt độ sau 15 phút: 68 − 18 = 50 (°C)."
  },
  {
    "id": "G3_MATH_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm ở giữa, trung điểm, góc vuông và hình tròn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để kiểm tra một góc có phải là góc vuông hay không, em dùng dụng cụ nào?",
    "options": [
      "Cân đĩa",
      "Ê ke",
      "Compa",
      "Nhiệt kế"
    ],
    "correctIndex": 1,
    "hint": "Dụng cụ hình tam giác có một góc vuông trong hộp đồ dùng học tập.",
    "explanation": "Bước 1: Compa dùng vẽ đường tròn, nhiệt kế đo nhiệt độ, cân đo khối lượng.\nBước 2: Ê ke có sẵn một góc vuông chuẩn để đặt trùng kiểm tra góc vuông.\nBước 3: Vậy đáp án đúng là ê ke."
  },
  {
    "id": "G3_MATH_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm ở giữa, trung điểm, góc vuông và hình tròn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điểm M là trung điểm của đoạn thẳng AB khi nào?",
    "options": [
      "M nằm ngoài đoạn thẳng AB",
      "MA dài gấp đôi MB",
      "M nằm giữa A, B và MA = MB",
      "M chỉ cần nằm giữa A và B"
    ],
    "correctIndex": 2,
    "hint": "Trung điểm phải thỏa mãn đủ hai điều kiện: ở giữa và chia đoạn thẳng làm đôi.",
    "explanation": "Bước 1: Điều kiện 1: ba điểm A, M, B thẳng hàng và M nằm giữa A, B.\nBước 2: Điều kiện 2: khoảng cách MA bằng khoảng cách MB.\nBước 3: Vậy M là trung điểm của AB khi M nằm giữa A, B và MA = MB."
  },
  {
    "id": "G3_MATH_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm ở giữa, trung điểm, góc vuông và hình tròn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong một hình tròn tâm O, độ dài đường kính gấp mấy lần độ dài bán kính?",
    "options": [
      "Gấp 2 lần",
      "Bằng nhau",
      "Gấp 4 lần",
      "Gấp 3 lần"
    ],
    "correctIndex": 0,
    "hint": "Đường kính đi qua tâm nối hai điểm trên đường tròn nên gồm 2 bán kính.",
    "explanation": "Bước 1: Bán kính nối tâm O đến 1 điểm trên đường tròn.\nBước 2: Đường kính nối 2 điểm trên đường tròn và đi qua tâm O nên dài bằng 2 bán kính.\nBước 3: Vậy đường kính gấp 2 lần bán kính."
  },
  {
    "id": "G3_MATH_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm ở giữa, trung điểm, góc vuông và hình tròn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một hình tròn có bán kính dài 5 cm. Độ dài đường kính của hình tròn đó là:",
    "options": [
      "10 cm",
      "20 cm",
      "5 cm",
      "15 cm"
    ],
    "correctIndex": 0,
    "hint": "Lấy bán kính nhân với 2 để tìm đường kính.",
    "explanation": "Bước 1: Áp dụng công thức: đường kính = bán kính × 2.\nBước 2: Thay số: 5 × 2 = 10 (cm).\nBước 3: Vậy đường kính hình tròn là 10 cm."
  },
  {
    "id": "G3_MATH_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm ở giữa, trung điểm, góc vuông và hình tròn",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn thẳng PQ dài 18 cm. Biết K là trung điểm của PQ. Độ dài đoạn thẳng PK là:",
    "options": [
      "16 cm",
      "6 cm",
      "36 cm",
      "9 cm"
    ],
    "correctIndex": 3,
    "hint": "Trung điểm chia đoạn thẳng thành hai phần bằng nhau.",
    "explanation": "Bước 1: Vì K là trung điểm của PQ nên PK = KQ = PQ ÷ 2.\nBước 2: Thực hiện phép chia: 18 ÷ 2 = 9 (cm).\nBước 3: Đáp số: PK dài 9 cm."
  },
  {
    "id": "G3_MATH_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm ở giữa, trung điểm, góc vuông và hình tròn",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình tròn tâm I có đường kính dài 14 cm. Bán kính của hình tròn đó dài bao nhiêu xăng-ti-mét?",
    "options": [
      "28 cm",
      "12 cm",
      "6 cm",
      "7 cm"
    ],
    "correctIndex": 3,
    "hint": "Bán kính bằng một nửa đường kính.",
    "explanation": "Bước 1: Áp dụng công thức: bán kính = đường kính ÷ 2.\nBước 2: Thực hiện tính: 14 ÷ 2 = 7 (cm).\nBước 3: Đáp số: Bán kính dài 7 cm."
  },
  {
    "id": "G3_MATH_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm ở giữa, trung điểm, góc vuông và hình tròn",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đồng hồ chỉ đúng 3 giờ (hoặc 9 giờ), kim giờ và kim phút tạo thành góc gì?",
    "options": [
      "Góc nhọn bé hơn góc vuông",
      "Không tạo thành góc",
      "Góc tù lớn hơn góc vuông",
      "Góc vuông"
    ],
    "correctIndex": 3,
    "hint": "Quan sát vị trí số 12 và số 3 trên mặt đồng hồ tròn.",
    "explanation": "Bước 1: Lúc 3 giờ đúng, kim phút chỉ số 12, kim giờ chỉ số 3.\nBước 2: Khoảng cách từ số 12 đến số 3 đúng bằng 1/4 vòng tròn.\nBước 3: Đặt ê ke vào ta thấy hai kim tạo thành một góc vuông."
  },
  {
    "id": "G3_MATH_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm ở giữa, trung điểm, góc vuông và hình tròn",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong một hình tròn tâm O, các bán kính OA, OB, OC có mối quan hệ như thế nào?",
    "options": [
      "OA dài gấp đôi OB",
      "Bán kính vẽ ngang luôn dài hơn",
      "Bán kính càng vẽ sau càng dài",
      "Đều có độ dài bằng nhau (OA = OB = OC)"
    ],
    "correctIndex": 3,
    "hint": "Mọi điểm trên đường tròn đều cách tâm O một khoảng như nhau.",
    "explanation": "Bước 1: Theo định nghĩa đường tròn, các điểm A, B, C đều cách đều tâm O.\nBước 2: Các đoạn OA, OB, OC đều là bán kính của cùng một hình tròn.\nBước 3: Do đó OA = OB = OC."
  },
  {
    "id": "G3_MATH_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm ở giữa, trung điểm, góc vuông và hình tròn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cho đoạn thẳng AB. Điểm M là trung điểm của AB, điểm N là trung điểm của MB. Biết NB = 4 cm. Độ dài đoạn thẳng AB là:",
    "options": [
      "16 cm",
      "20 cm",
      "8 cm",
      "12 cm"
    ],
    "correctIndex": 0,
    "hint": "Tính độ dài đoạn MB trước (gấp đôi NB), rồi tính AB (gấp đôi MB).",
    "explanation": "Bước 1: Vì N là trung điểm MB nên MB = NB × 2 = 4 × 2 = 8 (cm).\nBước 2: Vì M là trung điểm AB nên AB = MB × 2 = 8 × 2 = 16 (cm).\nBước 3: Đáp số: Đoạn thẳng AB dài 16 cm."
  },
  {
    "id": "G3_MATH_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Điểm ở giữa, trung điểm, góc vuông và hình tròn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai hình tròn bằng nhau được xếp sát cạnh nhau trong một khung hình chữ nhật sao cho vừa khít chiều dài. Biết mỗi hình tròn có bán kính 6 cm. Chiều dài khung hình chữ nhật là:",
    "options": [
      "18 cm",
      "12 cm",
      "24 cm",
      "36 cm"
    ],
    "correctIndex": 2,
    "hint": "Chiều dài khung bằng tổng đường kính của cả 2 hình tròn.",
    "explanation": "Bước 1: Đường kính của mỗi hình tròn là: 6 × 2 = 12 (cm).\nBước 2: Hai hình tròn xếp sát nhau nên chiều dài khung bằng 2 lần đường kính: 12 × 2 = 24 (cm).\nBước 3: Đáp số: 24 cm."
  },
  {
    "id": "G3_MATH_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Hình chữ nhật, hình vuông và chu vi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hình chữ nhật có đặc điểm nào đúng về góc và cạnh?",
    "options": [
      "Có 4 góc vuông, 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau",
      "Chỉ có 2 góc vuông ở phía trên",
      "Có 3 góc vuông và 4 cạnh bằng nhau",
      "Có 4 góc vuông và 4 cạnh đều bằng nhau"
    ],
    "correctIndex": 0,
    "hint": "Phân biệt hình chữ nhật với hình vuông (4 cạnh bằng nhau).",
    "explanation": "Bước 1: Hình chữ nhật có 4 đỉnh và cả 4 góc đều là góc vuông.\nBước 2: Hai cạnh dài có độ dài bằng nhau, hai cạnh ngắn có độ dài bằng nhau.\nBước 3: Vậy đáp án đúng là: 4 góc vuông, 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau."
  },
  {
    "id": "G3_MATH_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Hình chữ nhật, hình vuông và chu vi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Muốn tính chu vi hình chữ nhật (cùng đơn vị đo), ta lấy:",
    "options": [
      "(Chiều dài + chiều rộng) × 2",
      "Chiều dài × 4",
      "Chiều dài × chiều rộng",
      "Chiều dài + chiều rộng"
    ],
    "correctIndex": 0,
    "hint": "Hình chữ nhật gồm 2 chiều dài và 2 chiều rộng.",
    "explanation": "Bước 1: Chu vi là tổng độ dài tất cả 4 cạnh xung quanh hình.\nBước 2: Với hình chữ nhật: dài + rộng + dài + rộng = (dài + rộng) × 2.\nBước 3: Vậy công thức đúng là (Chiều dài + chiều rộng) × 2."
  },
  {
    "id": "G3_MATH_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Hình chữ nhật, hình vuông và chu vi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chu vi của hình vuông có cạnh dài 7 cm là:",
    "options": [
      "21 cm",
      "14 cm",
      "28 cm",
      "49 cm"
    ],
    "correctIndex": 2,
    "hint": "Hình vuông có 4 cạnh bằng nhau nên lấy cạnh nhân 4.",
    "explanation": "Bước 1: Áp dụng công thức chu vi hình vuông: P = cạnh × 4.\nBước 2: Thay số: 7 × 4 = 28 (cm).\nBước 3: Đáp số: 28 cm."
  },
  {
    "id": "G3_MATH_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Hình chữ nhật, hình vuông và chu vi",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một hình chữ nhật có chiều dài 9 cm và chiều rộng 5 cm. Chu vi của hình đó là:",
    "options": [
      "14 cm",
      "28 cm",
      "23 cm",
      "45 cm"
    ],
    "correctIndex": 1,
    "hint": "Cộng dài và rộng trước, sau đó nhân với 2.",
    "explanation": "Bước 1: Tính nửa chu vi (dài + rộng): 9 + 5 = 14 (cm).\nBước 2: Tính chu vi: 14 × 2 = 28 (cm).\nBước 3: Đáp số: 28 cm."
  },
  {
    "id": "G3_MATH_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Hình chữ nhật, hình vuông và chu vi",
    "category": "application",
    "difficulty": "medium",
    "question": "Một mảnh vườn hình chữ nhật có chiều dài 16 m, chiều rộng 10 m. Người ta rào xung quanh mảnh vườn. Chiều dài hàng rào là:",
    "options": [
      "26 m",
      "52 m",
      "42 m",
      "160 m"
    ],
    "correctIndex": 1,
    "hint": "Chiều dài hàng rào chính là chu vi của mảnh vườn hình chữ nhật.",
    "explanation": "Bước 1: Rào xung quanh mảnh vườn nghĩa là tính chu vi hình chữ nhật.\nBước 2: Tính tổng dài và rộng: 16 + 10 = 26 (m).\nBước 3: Chu vi mảnh vườn: 26 × 2 = 52 (m)."
  },
  {
    "id": "G3_MATH_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Hình chữ nhật, hình vuông và chu vi",
    "category": "application",
    "difficulty": "medium",
    "question": "Một khung tranh hình vuông có chu vi là 36 cm. Độ dài mỗi cạnh khung tranh là:",
    "options": [
      "18 cm",
      "9 cm",
      "12 cm",
      "8 cm"
    ],
    "correctIndex": 1,
    "hint": "Biết chu vi hình vuông, muốn tìm độ dài 1 cạnh ta chia chu vi cho 4.",
    "explanation": "Bước 1: Chu vi hình vuông gồm 4 cạnh bằng nhau.\nBước 2: Độ dài 1 cạnh là: 36 ÷ 4 = 9 (cm).\nBước 3: Thử lại: 9 × 4 = 36 cm (đúng)."
  },
  {
    "id": "G3_MATH_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Hình chữ nhật, hình vuông và chu vi",
    "category": "application",
    "difficulty": "medium",
    "question": "Một tấm bìa hình chữ nhật có chiều dài 2 dm và chiều rộng 8 cm. Chu vi tấm bìa đó là:",
    "options": [
      "160 cm",
      "56 cm",
      "20 cm",
      "36 cm"
    ],
    "correctIndex": 1,
    "hint": "Cẩn thận hai đơn vị đo khác nhau (dm và cm), hãy đổi cùng về cm trước!",
    "explanation": "Bước 1: Đổi cùng đơn vị cm: 2 dm = 20 cm.\nBước 2: Tính nửa chu vi: 20 + 8 = 28 (cm).\nBước 3: Tính chu vi: 28 × 2 = 56 (cm)."
  },
  {
    "id": "G3_MATH_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Hình chữ nhật, hình vuông và chu vi",
    "category": "exam",
    "difficulty": "medium",
    "question": "Hình nào có chu vi lớn hơn: hình vuông cạnh 6 cm hay hình chữ nhật có chiều dài 8 cm, chiều rộng 5 cm?",
    "options": [
      "Hình chữ nhật (26 cm > 24 cm)",
      "Hai hình bằng nhau",
      "Hình vuông (24 cm > 26 cm)",
      "Không tính được"
    ],
    "correctIndex": 0,
    "hint": "Tính riêng chu vi từng hình rồi so sánh hai số.",
    "explanation": "Bước 1: Chu vi hình vuông: 6 × 4 = 24 (cm).\nBước 2: Chu vi hình chữ nhật: (8 + 5) × 2 = 26 (cm).\nBước 3: Vì 26 cm > 24 cm nên hình chữ nhật có chu vi lớn hơn."
  },
  {
    "id": "G3_MATH_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Hình chữ nhật, hình vuông và chu vi",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một sân chơi hình chữ nhật có chiều dài 24 m. Chiều rộng bằng 1/3 chiều dài. Chu vi sân chơi đó là:",
    "options": [
      "72 m",
      "56 m",
      "32 m",
      "64 m"
    ],
    "correctIndex": 3,
    "hint": "Tìm chiều rộng trước (24 ÷ 3), sau đó mới áp dụng công thức chu vi.",
    "explanation": "Bước 1: Chiều rộng sân chơi là: 24 ÷ 3 = 8 (m).\nBước 2: Nửa chu vi sân chơi là: 24 + 8 = 32 (m).\nBước 3: Chu vi sân chơi là: 32 × 2 = 64 (m)."
  },
  {
    "id": "G3_MATH_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Hình chữ nhật, hình vuông và chu vi",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một hình chữ nhật có chu vi 44 cm và chiều dài là 14 cm. Chiều rộng của hình chữ nhật đó là:",
    "options": [
      "8 cm",
      "15 cm",
      "30 cm",
      "7 cm"
    ],
    "correctIndex": 0,
    "hint": "Tính nửa chu vi (chu vi ÷ 2) trước, rồi trừ đi chiều dài.",
    "explanation": "Bước 1: Nửa chu vi (tổng dài và rộng): 44 ÷ 2 = 22 (cm).\nBước 2: Chiều rộng hình chữ nhật: 22 − 14 = 8 (cm).\nBước 3: Thử lại: (14 + 8) × 2 = 44 cm (đúng)."
  },
  {
    "id": "G3_MATH_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị của biểu thức số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong biểu thức chỉ có phép cộng và phép trừ (không có ngoặc), ta thực hiện theo thứ tự nào?",
    "options": [
      "Cộng trước rồi mới trừ",
      "Từ trái sang phải",
      "Trừ trước rồi mới cộng",
      "Từ phải sang trái"
    ],
    "correctIndex": 1,
    "hint": "Với các phép tính ngang cấp, ta làm tuần tự theo chiều đọc sách.",
    "explanation": "Bước 1: Phép cộng và phép trừ có cùng mức ưu tiên.\nBước 2: Nếu không có dấu ngoặc đơn, ta thực hiện lần lượt từ trái sang phải.\nBước 3: Vậy đáp án đúng là từ trái sang phải."
  },
  {
    "id": "G3_MATH_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị của biểu thức số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giá trị của biểu thức 120 + 80 × 2 là:",
    "options": [
      "200",
      "360",
      "280",
      "400"
    ],
    "correctIndex": 2,
    "hint": "Nhân chia trước, cộng trừ sau!",
    "explanation": "Bước 1: Thực hiện phép nhân trước: 80 × 2 = 160.\nBước 2: Thực hiện phép cộng sau: 120 + 160 = 280.\nBước 3: Vậy giá trị biểu thức là 280."
  },
  {
    "id": "G3_MATH_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị của biểu thức số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giá trị của biểu thức (25 + 15) × 3 là:",
    "options": [
      "100",
      "120",
      "70",
      "90"
    ],
    "correctIndex": 1,
    "hint": "Có dấu ngoặc đơn thì luôn tính trong ngoặc trước!",
    "explanation": "Bước 1: Tính giá trị trong ngoặc trước: 25 + 15 = 40.\nBước 2: Nhân kết quả với 3: 40 × 3 = 120.\nBước 3: Vậy giá trị biểu thức là 120."
  },
  {
    "id": "G3_MATH_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị của biểu thức số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giá trị của biểu thức 180 − 60 ÷ 3 là:",
    "options": [
      "160",
      "140",
      "40",
      "120"
    ],
    "correctIndex": 0,
    "hint": "Thực hiện phép chia 60 ÷ 3 trước khi lấy 180 trừ đi.",
    "explanation": "Bước 1: Thực hiện phép chia trước: 60 ÷ 3 = 20.\nBước 2: Thực hiện phép trừ sau: 180 − 20 = 160.\nBước 3: Vậy giá trị biểu thức là 160."
  },
  {
    "id": "G3_MATH_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị của biểu thức số",
    "category": "application",
    "difficulty": "medium",
    "question": "Giá trị của biểu thức 450 − 150 + 75 là:",
    "options": [
      "225",
      "375",
      "350",
      "325"
    ],
    "correctIndex": 1,
    "hint": "Chỉ có trừ và cộng nên làm từ trái sang phải.",
    "explanation": "Bước 1: Làm từ trái sang phải, tính 450 − 150 = 300.\nBước 2: Cộng tiếp với 75: 300 + 75 = 375.\nBước 3: Vậy giá trị biểu thức là 375."
  },
  {
    "id": "G3_MATH_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị của biểu thức số",
    "category": "application",
    "difficulty": "medium",
    "question": "Giá trị của biểu thức 84 ÷ (2 + 4) là:",
    "options": [
      "21",
      "16",
      "46",
      "14"
    ],
    "correctIndex": 3,
    "hint": "Cộng 2 + 4 trong ngoặc trước, rồi lấy 84 chia cho kết quả đó.",
    "explanation": "Bước 1: Tính trong ngoặc: 2 + 4 = 6.\nBước 2: Thực hiện phép chia: 84 ÷ 6 = 14.\nBước 3: Vậy giá trị biểu thức là 14."
  },
  {
    "id": "G3_MATH_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị của biểu thức số",
    "category": "application",
    "difficulty": "medium",
    "question": "Giá trị của biểu thức 25 × 4 − 38 là:",
    "options": [
      "52",
      "72",
      "138",
      "62"
    ],
    "correctIndex": 3,
    "hint": "Nhớ cặp số tròn trăm: 25 × 4 = 100.",
    "explanation": "Bước 1: Tính phép nhân trước: 25 × 4 = 100.\nBước 2: Thực hiện phép trừ: 100 − 38 = 62.\nBước 3: Vậy giá trị biểu thức là 62."
  },
  {
    "id": "G3_MATH_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị của biểu thức số",
    "category": "exam",
    "difficulty": "medium",
    "question": "So sánh giá trị hai biểu thức: A = 60 + 40 × 2 và B = (60 + 40) × 2.",
    "options": [
      "B lớn hơn A là 60",
      "A bằng B",
      "A lớn hơn B là 60",
      "B lớn hơn A là 40"
    ],
    "correctIndex": 0,
    "hint": "Tính riêng A và B rồi tìm hiệu giữa hai giá trị.",
    "explanation": "Bước 1: Tính A: 60 + 40 × 2 = 60 + 80 = 140.\nBước 2: Tính B: (60 + 40) × 2 = 100 × 2 = 200.\nBước 3: So sánh: 200 − 140 = 60, vậy B lớn hơn A là 60."
  },
  {
    "id": "G3_MATH_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị của biểu thức số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cần thêm dấu ngoặc đơn vào biểu thức 48 − 16 ÷ 4 để được kết quả bằng 8 thì viết đúng là:",
    "options": [
      "(48 − 16) ÷ 4",
      "48 − (16) ÷ 4",
      "(48 − 16 ÷ 4)",
      "48 − (16 ÷ 4)"
    ],
    "correctIndex": 0,
    "hint": "Thử đặt ngoặc bao quanh phép trừ 48 − 16 rồi kiểm tra kết quả.",
    "explanation": "Bước 1: Không đặt ngoặc thì 48 − 16 ÷ 4 = 48 − 4 = 44.\nBước 2: Đặt ngoặc vào phép trừ: (48 − 16) ÷ 4 = 32 ÷ 4 = 8.\nBước 3: Kết quả đúng bằng 8 nên cách viết đúng là (48 − 16) ÷ 4."
  },
  {
    "id": "G3_MATH_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Tính giá trị của biểu thức số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mẹ mua 3 hộp sữa giá 12 000 đồng mỗi hộp và 1 ổ bánh mì giá 15 000 đồng. Biểu thức tính tổng số tiền mẹ phải trả là:",
    "options": [
      "12 000 × 3 + 15 000",
      "12 000 + 15 000 + 3",
      "12 000 + 15 000 × 3",
      "(12 000 + 15 000) × 3"
    ],
    "correctIndex": 0,
    "hint": "Chỉ mua 3 hộp sữa và 1 ổ bánh mì (không phải 3 ổ bánh mì).",
    "explanation": "Bước 1: Số tiền mua 3 hộp sữa là: 12 000 × 3 (đồng).\nBước 2: Số tiền mua 1 ổ bánh mì là: 15 000 (đồng).\nBước 3: Tổng số tiền phải trả là: 12 000 × 3 + 15 000 (= 51 000 đồng)."
  },
  {
    "id": "G3_MATH_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có bốn chữ số (phạm vi 10.000)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số \"ba nghìn không trăm bốn mươi hai\" được viết là:",
    "options": [
      "3 042",
      "3 420",
      "3 402",
      "30 042"
    ],
    "correctIndex": 0,
    "hint": "Hàng trăm là 0, hàng chục là 4, hàng đơn vị là 2.",
    "explanation": "Bước 1: Phân tích theo hàng: 3 nghìn, 0 trăm, 4 chục, 2 đơn vị.\nBước 2: Viết các chữ số lần lượt từ trái sang phải: 3, 0, 4, 2.\nBước 3: Vậy số cần tìm là 3 042."
  },
  {
    "id": "G3_MATH_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có bốn chữ số (phạm vi 10.000)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong số 6 825, chữ số 6 thuộc hàng nào?",
    "options": [
      "Hàng chục nghìn",
      "Hàng nghìn",
      "Hàng trăm",
      "Hàng chục"
    ],
    "correctIndex": 1,
    "hint": "Đếm từ phải sang trái: đơn vị → chục → trăm → nghìn.",
    "explanation": "Bước 1: Liệt kê từ phải sang trái: 5 là đơn vị, 2 là chục, 8 là trăm.\nBước 2: Chữ số 6 đứng thứ tư từ phải sang trái nên thuộc hàng nghìn.\nBước 3: Giá trị của chữ số 6 là 6 000."
  },
  {
    "id": "G3_MATH_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có bốn chữ số (phạm vi 10.000)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số gồm 5 nghìn, 7 trăm và 9 đơn vị được viết là:",
    "options": [
      "5 079",
      "5 790",
      "579",
      "5 709"
    ],
    "correctIndex": 3,
    "hint": "Không có hàng chục nghĩa là chữ số hàng chục bằng 0.",
    "explanation": "Bước 1: Ta có 5 nghìn = 5 000, 7 trăm = 700, 0 chục = 0, 9 đơn vị = 9.\nBước 2: Cộng các giá trị lại: 5 000 + 700 + 0 + 9 = 5 709.\nBước 3: Vậy số đó là 5 709."
  },
  {
    "id": "G3_MATH_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có bốn chữ số (phạm vi 10.000)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số 10 000 đọc là:",
    "options": [
      "Mười trăm",
      "Một trăm nghìn",
      "Một nghìn",
      "Mười nghìn"
    ],
    "correctIndex": 3,
    "hint": "Số liền sau của 9 999 là 10 000.",
    "explanation": "Bước 1: Số 10 000 có 1 chữ số 1 và 4 chữ số 0 theo sau.\nBước 2: Đọc nhóm nghìn trước: 10 nghìn (mười nghìn).\nBước 3: Vậy 10 000 đọc là \"Mười nghìn\"."
  },
  {
    "id": "G3_MATH_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có bốn chữ số (phạm vi 10.000)",
    "category": "application",
    "difficulty": "medium",
    "question": "Số liền sau của số 4 999 là:",
    "options": [
      "5 000",
      "4 100",
      "4 998",
      "5 001"
    ],
    "correctIndex": 0,
    "hint": "Cộng thêm 1 đơn vị vào 4 999.",
    "explanation": "Bước 1: Số liền sau hơn số đã cho đúng 1 đơn vị.\nBước 2: Tính: 4 999 + 1 = 5 000.\nBước 3: Vậy số liền sau của 4 999 là 5 000."
  },
  {
    "id": "G3_MATH_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có bốn chữ số (phạm vi 10.000)",
    "category": "application",
    "difficulty": "medium",
    "question": "Số liền trước của số 8 000 là:",
    "options": [
      "7 999",
      "8 001",
      "7 900",
      "7 990"
    ],
    "correctIndex": 0,
    "hint": "Bớt đi 1 đơn vị từ số tròn nghìn 8 000.",
    "explanation": "Bước 1: Số liền trước kém số đã cho 1 đơn vị.\nBước 2: Tính: 8 000 − 1 = 7 999.\nBước 3: Vậy số liền trước của 8 000 là 7 999."
  },
  {
    "id": "G3_MATH_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có bốn chữ số (phạm vi 10.000)",
    "category": "application",
    "difficulty": "medium",
    "question": "Viết số 7 438 thành tổng theo các hàng:",
    "options": [
      "700 + 400 + 30 + 8",
      "7 000 + 400 + 30 + 8",
      "7 000 + 40 + 300 + 8",
      "7 000 + 400 + 3 + 8"
    ],
    "correctIndex": 1,
    "hint": "Xác định đúng giá trị của từng chữ số 7, 4, 3, 8.",
    "explanation": "Bước 1: 7 ở hàng nghìn = 7 000; 4 ở hàng trăm = 400.\nBước 2: 3 ở hàng chục = 30; 8 ở hàng đơn vị = 8.\nBước 3: Vậy 7 438 = 7 000 + 400 + 30 + 8."
  },
  {
    "id": "G3_MATH_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có bốn chữ số (phạm vi 10.000)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Quy luật dãy số: 2 100; 2 200; 2 300; ...; 2 500. Số thích hợp điền vào chỗ chấm là:",
    "options": [
      "2 450",
      "2 350",
      "3 400",
      "2 400"
    ],
    "correctIndex": 3,
    "hint": "Mỗi số tiếp theo tăng thêm bao nhiêu đơn vị?",
    "explanation": "Bước 1: Tính khoảng cách giữa hai số liên tiếp: 2 200 − 2 100 = 100.\nBước 2: Cộng thêm 100 vào 2 300: 2 300 + 100 = 2 400.\nBước 3: Kiểm tra: 2 400 + 100 = 2 500 (đúng quy luật)."
  },
  {
    "id": "G3_MATH_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có bốn chữ số (phạm vi 10.000)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Số lớn nhất có bốn chữ số khác nhau là:",
    "options": [
      "9 867",
      "9 786",
      "9 876",
      "9 999"
    ],
    "correctIndex": 2,
    "hint": "Chọn 4 chữ số lớn nhất khác nhau và xếp giảm dần từ trái sang phải.",
    "explanation": "Bước 1: Bốn chữ số lớn nhất khác nhau là 9, 8, 7, 6.\nBước 2: Xếp chữ số lớn nhất ở hàng cao nhất: 9 876.\nBước 3: Vậy số cần tìm là 9 876."
  },
  {
    "id": "G3_MATH_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có bốn chữ số (phạm vi 10.000)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Số bé nhất có bốn chữ số khác nhau là:",
    "options": [
      "1 023",
      "1 000",
      "1 234",
      "0 123"
    ],
    "correctIndex": 0,
    "hint": "Hàng nghìn bé nhất khác 0 là 1, sau đó đến 0, 2, 3.",
    "explanation": "Bước 1: Chữ số hàng nghìn không được bằng 0 nên chọn nhỏ nhất là 1.\nBước 2: Còn lại các chữ số nhỏ nhất khác 1 là 0, 2, 3 xếp theo thứ tự tăng dần.\nBước 3: Vậy số bé nhất có bốn chữ số khác nhau là 1 023."
  },
  {
    "id": "G3_MATH_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số đến 10.000 và làm tròn số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dấu thích hợp điền vào chỗ chấm: 4 528 ... 4 582 là:",
    "options": [
      "≥",
      ">",
      "=",
      "<"
    ],
    "correctIndex": 3,
    "hint": "Hàng nghìn và hàng trăm đều bằng nhau, hãy so sánh chữ số hàng chục.",
    "explanation": "Bước 1: Hàng nghìn đều là 4; hàng trăm đều là 5.\nBước 2: So sánh hàng chục: 2 < 8.\nBước 3: Vậy 4 528 < 4 582."
  },
  {
    "id": "G3_MATH_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số đến 10.000 và làm tròn số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Làm tròn số 47 đến hàng chục ta được:",
    "options": [
      "40",
      "100",
      "50",
      "45"
    ],
    "correctIndex": 2,
    "hint": "Chữ số hàng đơn vị là 7 (từ 5 trở lên) nên ta làm tròn lên.",
    "explanation": "Bước 1: Số 47 nằm giữa 40 và 50.\nBước 2: Chữ số hàng đơn vị là 7 ≥ 5 nên ta làm tròn lên chục tiếp theo.\nBước 3: Vậy làm tròn 47 đến hàng chục được 50."
  },
  {
    "id": "G3_MATH_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số đến 10.000 và làm tròn số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Làm tròn số 342 đến hàng trăm ta được:",
    "options": [
      "400",
      "340",
      "350",
      "300"
    ],
    "correctIndex": 3,
    "hint": "Nhìn chữ số hàng chục (là 4 < 5) để quyết định làm tròn xuống.",
    "explanation": "Bước 1: Xét chữ số ngay sau hàng trăm là chữ số hàng chục: 4.\nBước 2: Vì 4 < 5 nên ta giữ nguyên hàng trăm và thay các chữ số sau bằng 0.\nBước 3: Vậy làm tròn 342 đến hàng trăm được 300."
  },
  {
    "id": "G3_MATH_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số đến 10.000 và làm tròn số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các số 6 120; 5 980; 6 095; 6 201, số lớn nhất là:",
    "options": [
      "5 980",
      "6 201",
      "6 095",
      "6 120"
    ],
    "correctIndex": 1,
    "hint": "Loại 5 980 trước, sau đó so sánh hàng trăm của các số còn lại.",
    "explanation": "Bước 1: So sánh hàng nghìn: ba số 6 120; 6 095; 6 201 lớn hơn 5 980.\nBước 2: So sánh hàng trăm của ba số này: 2 > 1 > 0.\nBước 3: Vậy số lớn nhất là 6 201."
  },
  {
    "id": "G3_MATH_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số đến 10.000 và làm tròn số",
    "category": "application",
    "difficulty": "medium",
    "question": "Làm tròn số 2 680 đến hàng nghìn ta được:",
    "options": [
      "2 600",
      "2 000",
      "2 700",
      "3 000"
    ],
    "correctIndex": 3,
    "hint": "Chữ số hàng trăm là 6 ≥ 5 nên làm tròn lên hàng nghìn tiếp theo.",
    "explanation": "Bước 1: Số 2 680 nằm giữa hai số tròn nghìn là 2 000 và 3 000.\nBước 2: Chữ số hàng trăm là 6 ≥ 5 nên ta làm tròn lên.\nBước 3: Vậy kết quả là 3 000."
  },
  {
    "id": "G3_MATH_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số đến 10.000 và làm tròn số",
    "category": "application",
    "difficulty": "medium",
    "question": "Khoảng cách từ Hà Nội đến Đà Nẵng khoảng 764 km. Nếu làm tròn đến hàng trăm, quãng đường đó khoảng:",
    "options": [
      "760 km",
      "800 km",
      "1 000 km",
      "700 km"
    ],
    "correctIndex": 1,
    "hint": "Xét chữ số hàng chục của 764 là 6.",
    "explanation": "Bước 1: Cần làm tròn 764 đến hàng trăm.\nBước 2: Chữ số hàng chục là 6 ≥ 5 nên ta tăng hàng trăm từ 7 lên 8.\nBước 3: Vậy quãng đường khoảng 800 km."
  },
  {
    "id": "G3_MATH_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số đến 10.000 và làm tròn số",
    "category": "application",
    "difficulty": "medium",
    "question": "Dãy số nào được sắp xếp theo thứ tự từ LỚN ĐẾN BÉ?",
    "options": [
      "8 405; 7 999; 8 045; 7 850",
      "8 045; 8 405; 7 999; 7 850",
      "8 405; 8 045; 7 999; 7 850",
      "7 850; 7 999; 8 045; 8 405"
    ],
    "correctIndex": 2,
    "hint": "Chú ý thứ tự giảm dần từ trái sang phải.",
    "explanation": "Bước 1: Kiểm tra từng cặp số liền kề: 8 405 > 8 045 (cùng nghìn 8, trăm 4 > 0).\nBước 2: Tiếp tục: 8 045 > 7 999 (nghìn 8 > 7); 7 999 > 7 850 (trăm 9 > 8).\nBước 3: Vậy dãy đúng là 8 405; 8 045; 7 999; 7 850."
  },
  {
    "id": "G3_MATH_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số đến 10.000 và làm tròn số",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chữ số nào điền vào dấu * để 5 *42 < 5 242 là đúng?",
    "options": [
      "3",
      "1",
      "5",
      "2"
    ],
    "correctIndex": 1,
    "hint": "So sánh hàng trăm: * phải bé hơn 2.",
    "explanation": "Bước 1: Hai số đều có hàng nghìn là 5, hàng chục là 4, hàng đơn vị là 2.\nBước 2: Để 5 *42 < 5 242 thì chữ số hàng trăm * phải bé hơn 2 (chọn 0 hoặc 1).\nBước 3: Trong các đáp án, chữ số phù hợp duy nhất là 1."
  },
  {
    "id": "G3_MATH_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số đến 10.000 và làm tròn số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Có bao nhiêu số tự nhiên khi làm tròn đến hàng chục thì được 60?",
    "options": [
      "5 số",
      "11 số",
      "9 số",
      "10 số"
    ],
    "correctIndex": 3,
    "hint": "Liệt kê từ 55 đến 64 rồi đếm (bao gồm cả chính số 60).",
    "explanation": "Bước 1: Các số làm tròn lên 60: 55, 56, 57, 58, 59 (5 số).\nBước 2: Các số giữ nguyên hoặc làm tròn xuống 60: 60, 61, 62, 63, 64 (5 số).\nBước 3: Tổng cộng có: 5 + 5 = 10 số."
  },
  {
    "id": "G3_MATH_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "So sánh các số đến 10.000 và làm tròn số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một sân vận động đón 4 490 khán giả. Một tờ báo viết tròn đến hàng nghìn là 4 000, một tờ báo khác viết tròn đến hàng trăm là 4 500. Nhận xét nào đúng?",
    "options": [
      "Cả hai tờ báo đều làm tròn đúng theo mức hàng đã chọn",
      "Cả hai tờ báo đều làm tròn sai",
      "Chỉ tờ báo viết 4 500 là đúng",
      "Chỉ tờ báo viết 4 000 là đúng"
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra lại từng quy tắc: làm tròn đến hàng nghìn nhìn hàng trăm (4), làm tròn đến hàng trăm nhìn hàng chục (9).",
    "explanation": "Bước 1: Làm tròn 4 490 đến hàng nghìn: hàng trăm là 4 < 5 → 4 000 (đúng).\nBước 2: Làm tròn 4 490 đến hàng trăm: hàng chục là 9 ≥ 5 → 4 500 (đúng).\nBước 3: Vậy cả hai tờ báo đều làm tròn đúng theo mức hàng riêng."
  },
  {
    "id": "G3_MATH_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chữ số La Mã và xem đồng hồ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chữ số La Mã IX có giá trị là bao nhiêu?",
    "options": [
      "9",
      "6",
      "11",
      "4"
    ],
    "correctIndex": 0,
    "hint": "Chữ I (1) đứng bên trái X (10) nghĩa là lấy 10 − 1.",
    "explanation": "Bước 1: Trong chữ số La Mã: I = 1, X = 10.\nBước 2: I đứng trước X thì ta trừ đi: 10 − 1 = 9.\nBước 3: Vậy IX = 9."
  },
  {
    "id": "G3_MATH_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chữ số La Mã và xem đồng hồ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số 14 được viết bằng chữ số La Mã là:",
    "options": [
      "XIIII",
      "XIV",
      "XVI",
      "IXV"
    ],
    "correctIndex": 1,
    "hint": "Tách 14 = 10 + 4, nhớ 4 là IV.",
    "explanation": "Bước 1: Tách số: 14 = 10 + 4.\nBước 2: Viết từng phần: 10 là X, 4 là IV.\nBước 3: Ghép lại ta được XIV."
  },
  {
    "id": "G3_MATH_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chữ số La Mã và xem đồng hồ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số La Mã XVIII biểu thị số nào?",
    "options": [
      "17",
      "13",
      "18",
      "19"
    ],
    "correctIndex": 2,
    "hint": "X = 10, V = 5, III = 3 → cộng tất cả lại.",
    "explanation": "Bước 1: Giải nghĩa từng kí hiệu: X = 10, V = 5, III = 3.\nBước 2: Cộng các giá trị lại: 10 + 5 + 3 = 18.\nBước 3: Vậy XVIII = 18."
  },
  {
    "id": "G3_MATH_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chữ số La Mã và xem đồng hồ",
    "category": "theory",
    "difficulty": "easy",
    "question": "1 giờ có 60 phút. Khi kim phút chỉ đúng số 4 thì tương ứng với bao nhiêu phút?",
    "options": [
      "20 phút",
      "25 phút",
      "4 phút",
      "15 phút"
    ],
    "correctIndex": 0,
    "hint": "Mỗi khoảng từ một số đến số tiếp theo trên đồng hồ là 5 phút.",
    "explanation": "Bước 1: Từ số 12 đến số 4 gồm 4 khoảng số.\nBước 2: Mỗi khoảng là 5 phút nên: 4 × 5 = 20 (phút).\nBước 3: Vậy kim phút chỉ số 4 là 20 phút."
  },
  {
    "id": "G3_MATH_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chữ số La Mã và xem đồng hồ",
    "category": "application",
    "difficulty": "medium",
    "question": "Đồng hồ chỉ 7 giờ 45 phút còn được gọi là:",
    "options": [
      "8 giờ kém 15 phút",
      "7 giờ rưỡi",
      "8 giờ kém 45 phút",
      "7 giờ kém 15 phút"
    ],
    "correctIndex": 0,
    "hint": "Còn thiếu bao nhiêu phút nữa thì tròn 8 giờ?",
    "explanation": "Bước 1: Tính số phút còn thiếu đến giờ kế tiếp (8 giờ): 60 − 45 = 15 (phút).\nBước 2: Vì gần sang 8 giờ nên ta đọc là \"8 giờ kém 15 phút\".\nBước 3: Vậy đáp án đúng là 8 giờ kém 15 phút."
  },
  {
    "id": "G3_MATH_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chữ số La Mã và xem đồng hồ",
    "category": "application",
    "difficulty": "medium",
    "question": "An bắt đầu học bài lúc 19 giờ 15 phút và học xong lúc 20 giờ. Hỏi An đã học bài trong bao lâu?",
    "options": [
      "15 phút",
      "45 phút",
      "30 phút",
      "60 phút"
    ],
    "correctIndex": 1,
    "hint": "Lấy 20 giờ (tức 19 giờ 60 phút) trừ đi 19 giờ 15 phút.",
    "explanation": "Bước 1: Đổi 20 giờ = 19 giờ 60 phút.\nBước 2: Thời gian An học bài: 60 − 15 = 45 (phút).\nBước 3: Đáp số: 45 phút."
  },
  {
    "id": "G3_MATH_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chữ số La Mã và xem đồng hồ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trên một mặt đồng hồ dùng chữ số La Mã, kim giờ chỉ số VII và kim phút chỉ số XII. Đồng hồ đang chỉ mấy giờ?",
    "options": [
      "7 giờ đúng",
      "12 giờ 35 phút",
      "8 giờ đúng",
      "6 giờ đúng"
    ],
    "correctIndex": 0,
    "hint": "VII = 5 + 2 = 7, kim phút chỉ XII (số 12) là giờ đúng.",
    "explanation": "Bước 1: Chuyển đổi chữ số La Mã: VII = 5 + 2 = 7.\nBước 2: XII = 12 nên kim phút chỉ số 12 tức là giờ đúng.\nBước 3: Vậy đồng hồ chỉ 7 giờ đúng."
  },
  {
    "id": "G3_MATH_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chữ số La Mã và xem đồng hồ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Dãy chữ số La Mã nào được sắp xếp theo thứ tự tăng dần?",
    "options": [
      "IV; VI; XI; IX; XV",
      "IV; IX; VI; XI; XV",
      "IV; VI; IX; XI; XV",
      "VI; IV; IX; XI; XV"
    ],
    "correctIndex": 2,
    "hint": "Đổi mỗi chữ số La Mã sang số thường để kiểm tra.",
    "explanation": "Bước 1: Đổi sang số thường: IV = 4, VI = 6, IX = 9, XI = 11, XV = 15.\nBước 2: Kiểm tra thứ tự: 4 < 6 < 9 < 11 < 15 (tăng dần đúng).\nBước 3: Vậy đáp án đúng là IV; VI; IX; XI; XV."
  },
  {
    "id": "G3_MATH_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chữ số La Mã và xem đồng hồ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bố đi làm về lúc 17 giờ 25 phút. Trước đó, bố đi trên đường mất 35 phút. Hỏi bố bắt đầu rời công ty lúc mấy giờ?",
    "options": [
      "17 giờ 00 phút",
      "16 giờ 40 phút",
      "18 giờ 00 phút",
      "16 giờ 50 phút"
    ],
    "correctIndex": 3,
    "hint": "Lùi lại 25 phút về 17 giờ 00 phút, sau đó lùi tiếp 10 phút nữa.",
    "explanation": "Bước 1: Tách 35 phút = 25 phút + 10 phút.\nBước 2: 17 giờ 25 phút lùi 25 phút được 17 giờ đúng.\nBước 3: 17 giờ đúng lùi tiếp 10 phút được 16 giờ 50 phút (vì 60 − 10 = 50)."
  },
  {
    "id": "G3_MATH_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Chữ số La Mã và xem đồng hồ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cách viết đúng của số 20 bằng chữ số La Mã là:",
    "options": [
      "XX",
      "IIX",
      "VVVV",
      "XIIX"
    ],
    "correctIndex": 0,
    "hint": "Mỗi chữ X là 10, hai chữ X ghép lại bằng 20.",
    "explanation": "Bước 1: Ta biết X có giá trị là 10.\nBước 2: Ghép hai chữ X liên tiếp: 10 + 10 = 20.\nBước 3: Vậy 20 viết bằng chữ số La Mã là XX."
  },
  {
    "id": "G3_MATH_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 10.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép cộng 3 425 + 2 164 là:",
    "options": [
      "5 489",
      "5 588",
      "5 689",
      "5 589"
    ],
    "correctIndex": 3,
    "hint": "Phép cộng không nhớ: cộng thẳng từng cột từ phải sang trái.",
    "explanation": "Bước 1: Đơn vị: 5 + 4 = 9; chục: 2 + 6 = 8.\nBước 2: Trăm: 4 + 1 = 5; nghìn: 3 + 2 = 5.\nBước 3: Vậy 3 425 + 2 164 = 5 589."
  },
  {
    "id": "G3_MATH_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 10.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép trừ 7 856 − 3 421 là:",
    "options": [
      "4 425",
      "4 535",
      "4 335",
      "4 435"
    ],
    "correctIndex": 3,
    "hint": "Trừ lần lượt từng cột 6−1, 5−2, 8−4 và 7−3 từ phải sang trái.",
    "explanation": "Bước 1: Đơn vị: 6 − 1 = 5; chục: 5 − 2 = 3.\nBước 2: Trăm: 8 − 4 = 4; nghìn: 7 − 3 = 4.\nBước 3: Vậy 7 856 − 3 421 = 4 435."
  },
  {
    "id": "G3_MATH_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 10.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính nhẩm: 4 000 + 5 000 − 2 000 = ?",
    "options": [
      "6 000",
      "8 000",
      "7 000",
      "9 000"
    ],
    "correctIndex": 2,
    "hint": "Nhẩm theo nghìn: 4 nghìn + 5 nghìn − 2 nghìn.",
    "explanation": "Bước 1: Làm từ trái sang phải: 4 000 + 5 000 = 9 000.\nBước 2: Trừ tiếp 2 000: 9 000 − 2 000 = 7 000.\nBước 3: Vậy kết quả là 7 000."
  },
  {
    "id": "G3_MATH_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 10.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép cộng có nhớ 2 568 + 1 745 là:",
    "options": [
      "3 313",
      "4 313",
      "4 213",
      "4 303"
    ],
    "correctIndex": 1,
    "hint": "Cẩn thận cộng nhớ sang từng hàng tiếp theo.",
    "explanation": "Bước 1: Đơn vị: 8 + 5 = 13 (viết 3 nhớ 1); chục: 6 + 4 + 1 = 11 (viết 1 nhớ 1).\nBước 2: Trăm: 5 + 7 + 1 = 13 (viết 3 nhớ 1); nghìn: 2 + 1 + 1 = 4.\nBước 3: Vậy 2 568 + 1 745 = 4 313."
  },
  {
    "id": "G3_MATH_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 10.000",
    "category": "application",
    "difficulty": "medium",
    "question": "Đội thứ nhất trồng được 1 850 cây xanh. Đội thứ hai trồng được nhiều hơn đội thứ nhất 475 cây. Đội thứ hai trồng được bao nhiêu cây xanh?",
    "options": [
      "2 225 cây",
      "2 425 cây",
      "2 325 cây",
      "1 375 cây"
    ],
    "correctIndex": 2,
    "hint": "\"Nhiều hơn\" nên thực hiện phép cộng.",
    "explanation": "Bước 1: Số cây đội thứ hai trồng bằng số cây đội thứ nhất cộng thêm 475.\nBước 2: Thực hiện phép tính: 1 850 + 475 = 2 325 (cây).\nBước 3: Đáp số: 2 325 cây xanh."
  },
  {
    "id": "G3_MATH_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 10.000",
    "category": "application",
    "difficulty": "medium",
    "question": "Kho thóc có 6 200 kg thóc. Người ta đã chở đi 2 650 kg. Trong kho còn lại bao nhiêu ki-lô-gam thóc?",
    "options": [
      "3 650 kg",
      "4 550 kg",
      "3 550 kg",
      "3 450 kg"
    ],
    "correctIndex": 2,
    "hint": "Lấy tổng số thóc ban đầu trừ đi số thóc đã chở đi.",
    "explanation": "Bước 1: Số thóc còn lại = số thóc ban đầu − số thóc đã xuất.\nBước 2: Thực hiện phép trừ: 6 200 − 2 650 = 3 550 (kg).\nBước 3: Đáp số: 3 550 kg thóc."
  },
  {
    "id": "G3_MATH_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 10.000",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm số hạng chưa biết trong phép tính: ? + 3 480 = 7 000.",
    "options": [
      "3 420",
      "3 620",
      "3 520",
      "4 520"
    ],
    "correctIndex": 2,
    "hint": "Muốn tìm số hạng chưa biết, lấy tổng trừ đi số hạng đã biết.",
    "explanation": "Bước 1: Áp dụng quy tắc: số hạng chưa biết = tổng − số hạng đã biết.\nBước 2: Tính: 7 000 − 3 480 = 3 520.\nBước 3: Thử lại: 3 520 + 3 480 = 7 000 (đúng)."
  },
  {
    "id": "G3_MATH_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 10.000",
    "category": "exam",
    "difficulty": "medium",
    "question": "Kết quả của phép tính 9 000 − 4 567 là:",
    "options": [
      "4 543",
      "5 433",
      "4 443",
      "4 433"
    ],
    "correctIndex": 3,
    "hint": "Kiểm tra ngược lại bằng phép cộng: 4 567 + kết quả phải bằng 9 000.",
    "explanation": "Bước 1: Trừ từ phải sang trái có nhớ liên tiếp: 10 − 7 = 3 (nhớ 1).\nBước 2: 10 − 7 = 3 (nhớ 1); 10 − 6 = 4 (nhớ 1); 9 − 5 = 4.\nBước 3: Kiểm tra: 4 567 + 4 433 = 9 000. Vậy đáp án là 4 433."
  },
  {
    "id": "G3_MATH_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 10.000",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một xã thu hoạch vụ chiêm được 3 650 kg cà phê, vụ mùa thu hoạch kém vụ chiêm 420 kg. Cả hai vụ xã đó thu hoạch được bao nhiêu ki-lô-gam cà phê?",
    "options": [
      "7 720 kg",
      "3 230 kg",
      "6 780 kg",
      "6 880 kg"
    ],
    "correctIndex": 3,
    "hint": "Tìm số cà phê vụ mùa trước, sau đó cộng hai vụ lại.",
    "explanation": "Bước 1: Vụ mùa thu hoạch được: 3 650 − 420 = 3 230 (kg).\nBước 2: Cả hai vụ thu hoạch được: 3 650 + 3 230 = 6 880 (kg).\nBước 3: Đáp số: 6 880 kg cà phê."
  },
  {
    "id": "G3_MATH_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 10.000",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Quãng đường từ nhà An đến công viên dài 4 500 m. An đã đi được 1 850 m rồi đi tiếp 1 150 m nữa. An còn cách công viên bao nhiêu mét?",
    "options": [
      "3 000 m",
      "1 500 m",
      "1 400 m",
      "1 600 m"
    ],
    "correctIndex": 1,
    "hint": "Cộng hai đoạn đường An đã đi trước (tổng là số tròn nghìn!).",
    "explanation": "Bước 1: Tổng quãng đường An đã đi: 1 850 + 1 150 = 3 000 (m).\nBước 2: Quãng đường còn lại đến công viên: 4 500 − 3 000 = 1 500 (m).\nBước 3: Đáp số: 1 500 m."
  },
  {
    "id": "G3_MATH_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có bốn chữ số với số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân 1 203 × 3 là:",
    "options": [
      "3 606",
      "3 069",
      "3 609",
      "3 639"
    ],
    "correctIndex": 2,
    "hint": "Nhân từng chữ số từ phải sang trái: 3, 0, 2, 1 đều nhân với 3.",
    "explanation": "Bước 1: Đơn vị: 3 × 3 = 9; chục: 0 × 3 = 0.\nBước 2: Trăm: 2 × 3 = 6; nghìn: 1 × 3 = 3.\nBước 3: Vậy 1 203 × 3 = 3 609."
  },
  {
    "id": "G3_MATH_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có bốn chữ số với số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép chia 8 426 ÷ 2 là:",
    "options": [
      "4 212",
      "4 231",
      "4 213",
      "4 123"
    ],
    "correctIndex": 2,
    "hint": "Chia từng chữ số từ trái sang phải cho 2.",
    "explanation": "Bước 1: 8 ÷ 2 = 4; 4 ÷ 2 = 2.\nBước 2: 2 ÷ 2 = 1; 6 ÷ 2 = 3.\nBước 3: Vậy 8 426 ÷ 2 = 4 213."
  },
  {
    "id": "G3_MATH_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có bốn chữ số với số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính nhẩm nhanh: 2 000 × 4 = ?",
    "options": [
      "8 000",
      "80 000",
      "6 000",
      "800"
    ],
    "correctIndex": 0,
    "hint": "Nhẩm 2 nghìn × 4 = 8 nghìn.",
    "explanation": "Bước 1: 2 000 chính là 2 nghìn.\nBước 2: 2 nghìn × 4 = 8 nghìn.\nBước 3: Vậy 2 000 × 4 = 8 000."
  },
  {
    "id": "G3_MATH_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có bốn chữ số với số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính nhẩm nhanh: 9 000 ÷ 3 = ?",
    "options": [
      "3 000",
      "300",
      "6 000",
      "30"
    ],
    "correctIndex": 0,
    "hint": "Nhẩm 9 nghìn ÷ 3 = 3 nghìn.",
    "explanation": "Bước 1: 9 000 đọc là 9 nghìn.\nBước 2: 9 nghìn ÷ 3 = 3 nghìn.\nBước 3: Vậy 9 000 ÷ 3 = 3 000."
  },
  {
    "id": "G3_MATH_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có bốn chữ số với số có một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Kết quả của phép nhân có nhớ 1 428 × 4 là:",
    "options": [
      "4 712",
      "5 712",
      "5 702",
      "5 612"
    ],
    "correctIndex": 1,
    "hint": "Nhân từ phải sang trái và đừng quên cộng phần nhớ sang hàng tiếp theo.",
    "explanation": "Bước 1: 8 × 4 = 32 (viết 2 nhớ 3); 2 × 4 + 3 = 11 (viết 1 nhớ 1).\nBước 2: 4 × 4 + 1 = 17 (viết 7 nhớ 1); 1 × 4 + 1 = 5.\nBước 3: Vậy 1 428 × 4 = 5 712."
  },
  {
    "id": "G3_MATH_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có bốn chữ số với số có một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Một kho có 3 648 kg gạo chia đều cho 4 đại lý. Mỗi đại lý nhận được bao nhiêu ki-lô-gam gạo?",
    "options": [
      "922 kg",
      "812 kg",
      "902 kg",
      "912 kg"
    ],
    "correctIndex": 3,
    "hint": "Chia 36 trăm cho 4 trước, sau đó chia 4 chục và 8 đơn vị cho 4.",
    "explanation": "Bước 1: 36 ÷ 4 = 9; hạ 4, 4 ÷ 4 = 1.\nBước 2: Hạ 8, 8 ÷ 4 = 2.\nBước 3: Thử lại: 912 × 4 = 3 648. Đáp số: 912 kg gạo."
  },
  {
    "id": "G3_MATH_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có bốn chữ số với số có một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Một xưởng sản xuất mỗi ngày làm được 1 250 chiếc khẩu trang. Trong 6 ngày, xưởng làm được bao nhiêu chiếc khẩu trang?",
    "options": [
      "7 800 chiếc",
      "6 500 chiếc",
      "7 200 chiếc",
      "7 500 chiếc"
    ],
    "correctIndex": 3,
    "hint": "Thực hiện phép nhân 1 250 × 6.",
    "explanation": "Bước 1: Tính 1 000 × 6 = 6 000 và 250 × 6 = 1 500.\nBước 2: Cộng hai kết quả: 6 000 + 1 500 = 7 500.\nBước 3: Đáp số: 7 500 chiếc khẩu trang."
  },
  {
    "id": "G3_MATH_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có bốn chữ số với số có một chữ số",
    "category": "exam",
    "difficulty": "medium",
    "question": "Phép chia 4 217 ÷ 4 có số dư bằng bao nhiêu?",
    "options": [
      "Chia hết (dư 0)",
      "Dư 3",
      "Dư 2",
      "Dư 1"
    ],
    "correctIndex": 3,
    "hint": "Thực hiện phép chia từ trái sang phải, chú ý chữ số tận cùng.",
    "explanation": "Bước 1: 4 ÷ 4 = 1; hạ 2 không chia được 4 nên viết 0; hạ 1 thành 21 ÷ 4 = 5 (dư 1).\nBước 2: Hạ 7 thành 17; 17 ÷ 4 = 4 (dư 1).\nBước 3: Kiểm tra: 1 054 × 4 + 1 = 4 217. Vậy số dư là 1."
  },
  {
    "id": "G3_MATH_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có bốn chữ số với số có một chữ số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm số bị chia khi biết chia số đó cho 5 thì được thương là 1 324 và số dư là 4.",
    "options": [
      "6 616",
      "6 620",
      "6 628",
      "6 624"
    ],
    "correctIndex": 3,
    "hint": "Số bị chia = thương × số chia + số dư.",
    "explanation": "Bước 1: Tính tích 1 324 × 5 = 6 620.\nBước 2: Cộng thêm số dư: 6 620 + 4 = 6 624.\nBước 3: Vậy số bị chia cần tìm là 6 624."
  },
  {
    "id": "G3_MATH_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có bốn chữ số với số có một chữ số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giá trị của biểu thức 1 500 × 3 − 2 480 ÷ 2 là:",
    "options": [
      "1 010",
      "3 240",
      "3 360",
      "3 260"
    ],
    "correctIndex": 3,
    "hint": "Tính riêng tích 1 500 × 3 và thương 2 480 ÷ 2 trước, rồi mới lấy hiệu.",
    "explanation": "Bước 1: Tính phép nhân: 1 500 × 3 = 4 500.\nBước 2: Tính phép chia: 2 480 ÷ 2 = 1 240.\nBước 3: Thực hiện phép trừ: 4 500 − 1 240 = 3 260."
  },
  {
    "id": "G3_MATH_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có năm chữ số (phạm vi 100.000)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số \"ba mươi hai nghìn bốn trăm linh năm\" được viết là:",
    "options": [
      "32 450",
      "32 405",
      "32 045",
      "320 405"
    ],
    "correctIndex": 1,
    "hint": "Hàng chục nghìn là 3, nghìn là 2, trăm là 4, chục là 0, đơn vị là 5.",
    "explanation": "Bước 1: Phân tích từng hàng: 3 chục nghìn, 2 nghìn, 4 trăm, 0 chục, 5 đơn vị.\nBước 2: Ghép theo thứ tự từ trái sang phải: 32 405.\nBước 3: Vậy đáp án đúng là 32 405."
  },
  {
    "id": "G3_MATH_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có năm chữ số (phạm vi 100.000)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong số 74 519, chữ số 7 có giá trị là:",
    "options": [
      "70 000",
      "700 000",
      "7 000",
      "700"
    ],
    "correctIndex": 0,
    "hint": "Chữ số 7 đứng ở hàng thứ năm từ phải sang trái (hàng chục nghìn).",
    "explanation": "Bước 1: Xác định hàng của chữ số 7: đơn vị (9), chục (1), trăm (5), nghìn (4), chục nghìn (7).\nBước 2: 7 chục nghìn bằng 70 000.\nBước 3: Vậy giá trị của chữ số 7 là 70 000."
  },
  {
    "id": "G3_MATH_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có năm chữ số (phạm vi 100.000)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số lớn nhất có năm chữ số là:",
    "options": [
      "98 765",
      "99 999",
      "100 000",
      "10 000"
    ],
    "correctIndex": 1,
    "hint": "Số có 5 chữ số lớn nhất khi cả 5 chữ số đều lớn nhất.",
    "explanation": "Bước 1: Mỗi chữ số lớn nhất có thể chọn là 9.\nBước 2: Đặt 9 vào cả năm hàng từ chục nghìn đến đơn vị.\nBước 3: Vậy số lớn nhất có năm chữ số là 99 999."
  },
  {
    "id": "G3_MATH_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có năm chữ số (phạm vi 100.000)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số liền sau của 99 999 là:",
    "options": [
      "99 998",
      "99 900",
      "10 000",
      "100 000"
    ],
    "correctIndex": 3,
    "hint": "Cộng thêm 1 đơn vị vào 99 999.",
    "explanation": "Bước 1: Số liền sau lớn hơn số đã cho 1 đơn vị.\nBước 2: Tính: 99 999 + 1 = 100 000.\nBước 3: Đọc là \"Một trăm nghìn\"."
  },
  {
    "id": "G3_MATH_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có năm chữ số (phạm vi 100.000)",
    "category": "application",
    "difficulty": "medium",
    "question": "Số gồm 6 chục nghìn, 5 nghìn, 3 chục và 8 đơn vị là:",
    "options": [
      "65 308",
      "65 038",
      "65 380",
      "60 538"
    ],
    "correctIndex": 1,
    "hint": "Cẩn thận hàng trăm không nhắc đến nghĩa là chữ số hàng trăm bằng 0.",
    "explanation": "Bước 1: 6 chục nghìn = 60 000; 5 nghìn = 5 000; 0 trăm = 0.\nBước 2: 3 chục = 30; 8 đơn vị = 8.\nBước 3: Cộng tất cả: 60 000 + 5 000 + 30 + 8 = 65 038."
  },
  {
    "id": "G3_MATH_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có năm chữ số (phạm vi 100.000)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong các số 48 920; 49 015; 48 999; 49 102, số BÉ NHẤT là:",
    "options": [
      "49 015",
      "48 999",
      "48 920",
      "49 102"
    ],
    "correctIndex": 2,
    "hint": "So sánh hàng nghìn trước: chọn nhóm 48 nghìn, rồi so sánh hàng chục.",
    "explanation": "Bước 1: Nhóm hàng nghìn bé hơn là 48 920 và 48 999 (cùng hàng trăm là 9).\nBước 2: So sánh hàng chục: 2 < 9 nên 48 920 < 48 999.\nBước 3: Vậy số bé nhất là 48 920."
  },
  {
    "id": "G3_MATH_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có năm chữ số (phạm vi 100.000)",
    "category": "application",
    "difficulty": "medium",
    "question": "Số 50 008 đọc đúng là:",
    "options": [
      "Năm nghìn không trăm linh tám",
      "Năm mươi nghìn không trăm linh tám",
      "Năm mươi nghìn tám trăm",
      "Năm mươi nghìn tám mươi"
    ],
    "correctIndex": 1,
    "hint": "Đọc nhóm nghìn là \"50 nghìn\", sau đó đọc hàng trăm (0) và hàng chục (0).",
    "explanation": "Bước 1: Phần nghìn: 50 → \"năm mươi nghìn\".\nBước 2: Phần còn lại: 008 → \"không trăm linh tám\".\nBước 3: Ghép lại: \"Năm mươi nghìn không trăm linh tám\"."
  },
  {
    "id": "G3_MATH_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có năm chữ số (phạm vi 100.000)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Làm tròn số 73 840 đến hàng chục nghìn ta được:",
    "options": [
      "70 000",
      "74 000",
      "73 000",
      "80 000"
    ],
    "correctIndex": 0,
    "hint": "Xét chữ số hàng nghìn (là 3 < 5) để quyết định làm tròn xuống.",
    "explanation": "Bước 1: Cần làm tròn đến hàng chục nghìn nên nhìn chữ số hàng nghìn.\nBước 2: Chữ số hàng nghìn là 3 < 5 nên làm tròn xuống.\nBước 3: Vậy kết quả là 70 000."
  },
  {
    "id": "G3_MATH_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có năm chữ số (phạm vi 100.000)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ 5 tấm thẻ 0, 1, 3, 6, 8, số bé nhất có năm chữ số khác nhau lập được là:",
    "options": [
      "10 386",
      "01 368",
      "13 068",
      "10 368"
    ],
    "correctIndex": 3,
    "hint": "Hàng chục nghìn không thể bằng 0, hãy chọn 1 rồi xếp các số còn lại tăng dần.",
    "explanation": "Bước 1: Chữ số hàng chục nghìn bé nhất khác 0 là 1.\nBước 2: Còn 4 chữ số 0, 3, 6, 8 xếp tăng dần ở các hàng còn lại: 0, 3, 6, 8.\nBước 3: Vậy số bé nhất lập được là 10 368."
  },
  {
    "id": "G3_MATH_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các số có năm chữ số (phạm vi 100.000)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điền số tiếp theo vào dãy: 20 000; 35 000; 50 000; 65 000; ...",
    "options": [
      "80 000",
      "75 000",
      "85 000",
      "90 000"
    ],
    "correctIndex": 0,
    "hint": "Tìm hiệu giữa hai số đứng liền nhau trong dãy.",
    "explanation": "Bước 1: Hiệu hai số liên tiếp: 35 000 − 20 000 = 15 000.\nBước 2: Kiểm tra: 50 000 − 35 000 = 15 000; 65 000 − 50 000 = 15 000.\nBước 3: Số tiếp theo: 65 000 + 15 000 = 80 000."
  },
  {
    "id": "G3_MATH_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 100.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính nhẩm: 40 000 + 35 000 = ?",
    "options": [
      "70 000",
      "65 000",
      "85 000",
      "75 000"
    ],
    "correctIndex": 3,
    "hint": "Cộng 40 nghìn với 35 nghìn.",
    "explanation": "Bước 1: Tách 35 000 = 30 000 + 5 000.\nBước 2: 40 000 + 30 000 = 70 000.\nBước 3: Cộng thêm 5 000 được 75 000."
  },
  {
    "id": "G3_MATH_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 100.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính nhẩm: 90 000 − 25 000 = ?",
    "options": [
      "75 000",
      "70 000",
      "55 000",
      "65 000"
    ],
    "correctIndex": 3,
    "hint": "Lấy 90 nghìn trừ 20 nghìn, rồi trừ tiếp 5 nghìn.",
    "explanation": "Bước 1: 90 000 − 20 000 = 70 000.\nBước 2: 70 000 − 5 000 = 65 000.\nBước 3: Vậy kết quả là 65 000."
  },
  {
    "id": "G3_MATH_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 100.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép cộng 24 315 + 13 462 là:",
    "options": [
      "38 777",
      "37 787",
      "37 777",
      "37 677"
    ],
    "correctIndex": 2,
    "hint": "Cộng thẳng từng cột từ hàng đơn vị đến hàng chục nghìn.",
    "explanation": "Bước 1: Đơn vị: 5 + 2 = 7; chục: 1 + 6 = 7; trăm: 3 + 4 = 7.\nBước 2: Nghìn: 4 + 3 = 7; chục nghìn: 2 + 1 = 3.\nBước 3: Vậy kết quả là 37 777."
  },
  {
    "id": "G3_MATH_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 100.000",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép trừ 68 594 − 24 352 là:",
    "options": [
      "45 242",
      "44 242",
      "44 232",
      "43 242"
    ],
    "correctIndex": 1,
    "hint": "Phép trừ không nhớ: trừ lần lượt từ hàng đơn vị đến hàng chục nghìn.",
    "explanation": "Bước 1: Đơn vị: 4 − 2 = 2; chục: 9 − 5 = 4; trăm: 5 − 3 = 2.\nBước 2: Nghìn: 8 − 4 = 4; chục nghìn: 6 − 2 = 4.\nBước 3: Vậy kết quả là 44 242."
  },
  {
    "id": "G3_MATH_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 100.000",
    "category": "application",
    "difficulty": "medium",
    "question": "Một nhà máy tháng Một sản xuất được 38 450 sản phẩm, tháng Hai sản xuất được 42 780 sản phẩm. Cả hai tháng nhà máy sản xuất được:",
    "options": [
      "81 230 sản phẩm",
      "81 130 sản phẩm",
      "80 230 sản phẩm",
      "71 230 sản phẩm"
    ],
    "correctIndex": 0,
    "hint": "Cộng có nhớ số sản phẩm của hai tháng lại.",
    "explanation": "Bước 1: Hàng đơn vị: 0; chục: 5 + 8 = 13 (viết 3 nhớ 1); trăm: 4 + 7 + 1 = 12 (viết 2 nhớ 1).\nBước 2: Nghìn: 8 + 2 + 1 = 11 (viết 1 nhớ 1); chục nghìn: 3 + 4 + 1 = 8.\nBước 3: Đáp số: 81 230 sản phẩm."
  },
  {
    "id": "G3_MATH_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 100.000",
    "category": "application",
    "difficulty": "medium",
    "question": "Mẹ mang 100 000 đồng đi chợ và đã chi tiêu hết 63 500 đồng. Mẹ còn lại bao nhiêu tiền?",
    "options": [
      "35 500 đồng",
      "36 500 đồng",
      "46 500 đồng",
      "37 500 đồng"
    ],
    "correctIndex": 1,
    "hint": "Lấy 100 000 trừ 63 000 trước, rồi trừ tiếp 500.",
    "explanation": "Bước 1: 100 000 − 63 000 = 37 000 (đồng).\nBước 2: 37 000 − 500 = 36 500 (đồng).\nBước 3: Đáp số: Mẹ còn lại 36 500 đồng."
  },
  {
    "id": "G3_MATH_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 100.000",
    "category": "application",
    "difficulty": "medium",
    "question": "Tìm số bị trừ biết số trừ là 18 250 và hiệu là 27 750.",
    "options": [
      "47 000",
      "9 500",
      "45 000",
      "46 000"
    ],
    "correctIndex": 3,
    "hint": "Số bị trừ bằng hiệu cộng với số trừ.",
    "explanation": "Bước 1: Áp dụng công thức: số bị trừ = hiệu + số trừ.\nBước 2: Tính: 27 750 + 18 250 = 46 000.\nBước 3: Vậy số bị trừ là 46 000."
  },
  {
    "id": "G3_MATH_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 100.000",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ước lượng nhanh (làm tròn đến hàng nghìn) tổng 29 850 + 40 120 gần bằng số nào nhất?",
    "options": [
      "75 000",
      "60 000",
      "70 000",
      "80 000"
    ],
    "correctIndex": 2,
    "hint": "29 850 làm tròn thành 30 000; 40 120 làm tròn thành 40 000.",
    "explanation": "Bước 1: Làm tròn 29 850 đến hàng nghìn được 30 000.\nBước 2: Làm tròn 40 120 đến hàng nghìn được 40 000.\nBước 3: Cộng ước lượng: 30 000 + 40 000 = 70 000."
  },
  {
    "id": "G3_MATH_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 100.000",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tổng số học sinh của hai cụm trường trong huyện là 28 400 học sinh. Cụm A có 15 650 học sinh. Hỏi cụm A nhiều hơn cụm B bao nhiêu học sinh?",
    "options": [
      "2 900 học sinh",
      "12 750 học sinh",
      "2 800 học sinh",
      "3 900 học sinh"
    ],
    "correctIndex": 0,
    "hint": "Tìm số học sinh cụm B trước, sau đó lấy số học sinh cụm A trừ cụm B.",
    "explanation": "Bước 1: Số học sinh cụm B: 28 400 − 15 650 = 12 750 (học sinh).\nBước 2: Cụm A nhiều hơn cụm B: 15 650 − 12 750 = 2 900 (học sinh).\nBước 3: Đáp số: 2 900 học sinh."
  },
  {
    "id": "G3_MATH_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Cộng và trừ các số trong phạm vi 100.000",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một kho xăng đầu tháng có 85 000 lít. Tuần đầu bán 24 600 lít, tuần sau bán 35 400 lít. Trong kho còn lại bao nhiêu lít xăng?",
    "options": [
      "26 000 lít",
      "24 000 lít",
      "35 000 lít",
      "25 000 lít"
    ],
    "correctIndex": 3,
    "hint": "Nhận xét nhanh: 24 600 + 35 400 là số tròn chục nghìn!",
    "explanation": "Bước 1: Tổng số xăng bán trong hai tuần: 24 600 + 35 400 = 60 000 (lít).\nBước 2: Số xăng còn lại trong kho: 85 000 − 60 000 = 25 000 (lít).\nBước 3: Đáp số: 25 000 lít xăng."
  },
  {
    "id": "G3_MATH_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có năm chữ số với số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính nhẩm: 20 000 × 3 = ?",
    "options": [
      "6 000",
      "60 000",
      "90 000",
      "50 000"
    ],
    "correctIndex": 1,
    "hint": "2 chục nghìn nhân 3 bằng 6 chục nghìn.",
    "explanation": "Bước 1: 20 000 là 2 chục nghìn.\nBước 2: 2 chục nghìn × 3 = 6 chục nghìn.\nBước 3: Vậy 20 000 × 3 = 60 000."
  },
  {
    "id": "G3_MATH_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có năm chữ số với số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính nhẩm: 80 000 ÷ 4 = ?",
    "options": [
      "2 000",
      "20 000",
      "40 000",
      "200"
    ],
    "correctIndex": 1,
    "hint": "8 chục nghìn chia 4 bằng 2 chục nghìn.",
    "explanation": "Bước 1: 80 000 là 8 chục nghìn.\nBước 2: 8 chục nghìn ÷ 4 = 2 chục nghìn.\nBước 3: Vậy 80 000 ÷ 4 = 20 000."
  },
  {
    "id": "G3_MATH_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có năm chữ số với số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép nhân 12 314 × 2 là:",
    "options": [
      "25 628",
      "24 626",
      "24 628",
      "24 528"
    ],
    "correctIndex": 2,
    "hint": "Nhân từng chữ số của 12 314 với 2 (không có nhớ).",
    "explanation": "Bước 1: 4 × 2 = 8; 1 × 2 = 2; 3 × 2 = 6.\nBước 2: 2 × 2 = 4; 1 × 2 = 2.\nBước 3: Vậy 12 314 × 2 = 24 628."
  },
  {
    "id": "G3_MATH_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có năm chữ số với số có một chữ số",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép chia 63 936 ÷ 3 là:",
    "options": [
      "21 212",
      "21 312",
      "21 311",
      "21 322"
    ],
    "correctIndex": 1,
    "hint": "Chia lần lượt từng chữ số cho 3 từ trái sang phải.",
    "explanation": "Bước 1: 6 ÷ 3 = 2; 3 ÷ 3 = 1; 9 ÷ 3 = 3.\nBước 2: 3 ÷ 3 = 1; 6 ÷ 3 = 2.\nBước 3: Vậy 63 936 ÷ 3 = 21 312."
  },
  {
    "id": "G3_MATH_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có năm chữ số với số có một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Mỗi đôi tất có giá 15 500 đồng. Mẹ mua 4 đôi tất thì phải trả bao nhiêu tiền?",
    "options": [
      "62 000 đồng",
      "61 000 đồng",
      "58 000 đồng",
      "60 000 đồng"
    ],
    "correctIndex": 0,
    "hint": "Tách 15 000 × 4 và 500 × 4 rồi cộng lại.",
    "explanation": "Bước 1: 15 000 × 4 = 60 000 (đồng).\nBước 2: 500 × 4 = 2 000 (đồng).\nBước 3: Tổng số tiền: 60 000 + 2 000 = 62 000 (đồng)."
  },
  {
    "id": "G3_MATH_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có năm chữ số với số có một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Một cuộn vải dài 24 680 m được giao đều cho 5 xưởng may. Mỗi xưởng nhận được bao nhiêu mét vải?",
    "options": [
      "4 936 m",
      "4 836 m",
      "4 926 m",
      "4 946 m"
    ],
    "correctIndex": 0,
    "hint": "Thực hiện phép chia 24 680 cho 5 từng bước cẩn thận.",
    "explanation": "Bước 1: 24 ÷ 5 = 4 (dư 4); hạ 6 → 46 ÷ 5 = 9 (dư 1).\nBước 2: Hạ 8 → 18 ÷ 5 = 3 (dư 3); hạ 0 → 30 ÷ 5 = 6.\nBước 3: Thử lại: 4 936 × 5 = 24 680. Đáp số: 4 936 m."
  },
  {
    "id": "G3_MATH_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có năm chữ số với số có một chữ số",
    "category": "application",
    "difficulty": "medium",
    "question": "Kết quả của phép nhân có nhớ 14 235 × 5 là:",
    "options": [
      "71 175",
      "72 175",
      "70 175",
      "71 075"
    ],
    "correctIndex": 0,
    "hint": "Thực hiện phép nhân từ phải sang trái và nhớ chính xác.",
    "explanation": "Bước 1: 5 × 5 = 25 (viết 5 nhớ 2); 3 × 5 + 2 = 17 (viết 7 nhớ 1).\nBước 2: 2 × 5 + 1 = 11 (viết 1 nhớ 1); 4 × 5 + 1 = 21 (viết 1 nhớ 2); 1 × 5 + 2 = 7.\nBước 3: Vậy kết quả là 71 175."
  },
  {
    "id": "G3_MATH_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có năm chữ số với số có một chữ số",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một quyển sổ có giá 24 000 đồng. Mua 3 quyển sổ rồi đưa cô bán hàng tờ 100 000 đồng thì được trả lại bao nhiêu tiền?",
    "options": [
      "24 000 đồng",
      "72 000 đồng",
      "28 000 đồng",
      "38 000 đồng"
    ],
    "correctIndex": 2,
    "hint": "Tính tổng tiền 3 quyển sổ trước, sau đó lấy 100 000 trừ đi.",
    "explanation": "Bước 1: Tiền mua 3 quyển sổ: 24 000 × 3 = 72 000 (đồng).\nBước 2: Tiền được trả lại: 100 000 − 72 000 = 28 000 (đồng).\nBước 3: Đáp số: 28 000 đồng."
  },
  {
    "id": "G3_MATH_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có năm chữ số với số có một chữ số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tìm số dư trong phép chia 45 679 ÷ 3.",
    "options": [
      "Dư 1",
      "Dư 3",
      "Dư 2",
      "Chia hết (dư 0)"
    ],
    "correctIndex": 0,
    "hint": "Mẹo nhỏ: cộng các chữ số của 45 679 rồi chia cho 3 để kiểm tra số dư.",
    "explanation": "Bước 1: Thực hiện chia: 45 ÷ 3 = 15; 6 ÷ 3 = 2; 7 ÷ 3 = 2 (dư 1); 19 ÷ 3 = 6 (dư 1).\nBước 2: Kiểm tra lại: 15 226 × 3 + 1 = 45 679.\nBước 3: Vậy phép chia có số dư là 1."
  },
  {
    "id": "G3_MATH_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Nhân và chia số có năm chữ số với số có một chữ số",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giá trị của biểu thức (12 500 + 7 500) × 4 − 15 000 là:",
    "options": [
      "80 000",
      "75 000",
      "65 000",
      "55 000"
    ],
    "correctIndex": 2,
    "hint": "Tính trong ngoặc trước (12 500 + 7 500 tròn chục nghìn!).",
    "explanation": "Bước 1: Tính trong ngoặc: 12 500 + 7 500 = 20 000.\nBước 2: Nhân với 4: 20 000 × 4 = 80 000.\nBước 3: Trừ 15 000: 80 000 − 15 000 = 65 000."
  },
  {
    "id": "G3_MATH_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Diện tích hình chữ nhật và hình vuông",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đơn vị thường dùng để đo diện tích các hình nhỏ trên giấy ô li ở lớp 3 là:",
    "options": [
      "Mi-li-lít (ml)",
      "Xăng-ti-mét vuông (cm²)",
      "Xăng-ti-mét (cm)",
      "Mi-li-mét (mm)"
    ],
    "correctIndex": 1,
    "hint": "Diện tích luôn gắn với đơn vị có chữ \"vuông\" và số ² nhỏ ở góc trên.",
    "explanation": "Bước 1: cm và mm dùng để đo độ dài; ml dùng để đo dung tích.\nBước 2: Xăng-ti-mét vuông (cm²) là diện tích của hình vuông cạnh 1 cm.\nBước 3: Vậy đáp án đúng là xăng-ti-mét vuông (cm²)."
  },
  {
    "id": "G3_MATH_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Diện tích hình chữ nhật và hình vuông",
    "category": "theory",
    "difficulty": "easy",
    "question": "Diện tích hình chữ nhật có chiều dài 8 cm và chiều rộng 5 cm là:",
    "options": [
      "26 cm²",
      "40 cm²",
      "40 cm",
      "13 cm²"
    ],
    "correctIndex": 1,
    "hint": "Diện tích = chiều dài × chiều rộng (đơn vị cm²).",
    "explanation": "Bước 1: Áp dụng công thức diện tích hình chữ nhật: S = dài × rộng.\nBước 2: Thay số: 8 × 5 = 40 (cm²).\nBước 3: Đáp số: 40 cm² (phân biệt với đơn vị chu vi là cm)."
  },
  {
    "id": "G3_MATH_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Diện tích hình chữ nhật và hình vuông",
    "category": "theory",
    "difficulty": "easy",
    "question": "Diện tích hình vuông có cạnh dài 6 cm là:",
    "options": [
      "36 cm²",
      "36 cm",
      "12 cm²",
      "24 cm²"
    ],
    "correctIndex": 0,
    "hint": "Diện tích hình vuông = cạnh × cạnh.",
    "explanation": "Bước 1: Áp dụng công thức diện tích hình vuông: S = cạnh × cạnh.\nBước 2: Thay số: 6 × 6 = 36 (cm²).\nBước 3: Đáp số: 36 cm²."
  },
  {
    "id": "G3_MATH_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Diện tích hình chữ nhật và hình vuông",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một hình gồm 9 ô vuông, mỗi ô vuông có diện tích 1 cm². Diện tích hình đó là:",
    "options": [
      "18 cm²",
      "3 cm²",
      "9 cm",
      "9 cm²"
    ],
    "correctIndex": 3,
    "hint": "Đếm tổng số ô vuông 1 cm² tạo nên hình.",
    "explanation": "Bước 1: Mỗi ô vuông đơn vị có diện tích 1 cm².\nBước 2: Hình gồm 9 ô vuông nên diện tích là 9 × 1 = 9 (cm²).\nBước 3: Vậy diện tích hình đó là 9 cm²."
  },
  {
    "id": "G3_MATH_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Diện tích hình chữ nhật và hình vuông",
    "category": "application",
    "difficulty": "medium",
    "question": "Một tấm thiệp hình chữ nhật có chiều dài 15 cm và chiều rộng 8 cm. Diện tích tấm thiệp là:",
    "options": [
      "110 cm²",
      "46 cm²",
      "23 cm²",
      "120 cm²"
    ],
    "correctIndex": 3,
    "hint": "Nhân chiều dài 15 với chiều rộng 8.",
    "explanation": "Bước 1: Công thức diện tích hình chữ nhật: S = dài × rộng.\nBước 2: Tính: 15 × 8 = 10 × 8 + 5 × 8 = 80 + 40 = 120 (cm²).\nBước 3: Đáp số: 120 cm²."
  },
  {
    "id": "G3_MATH_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Diện tích hình chữ nhật và hình vuông",
    "category": "application",
    "difficulty": "medium",
    "question": "Một viên gạch hoa hình vuông có cạnh dài 20 cm. Diện tích viên gạch đó là:",
    "options": [
      "80 cm²",
      "200 cm²",
      "400 cm²",
      "40 cm²"
    ],
    "correctIndex": 2,
    "hint": "Lấy cạnh 20 cm nhân với chính nó (20 × 20).",
    "explanation": "Bước 1: Áp dụng công thức diện tích hình vuông: S = cạnh × cạnh.\nBước 2: Tính nhẩm: 20 × 20 = 400 (cm²).\nBước 3: Đáp số: 400 cm²."
  },
  {
    "id": "G3_MATH_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Diện tích hình chữ nhật và hình vuông",
    "category": "application",
    "difficulty": "medium",
    "question": "Một miếng bìa hình chữ nhật có chiều dài 1 dm và chiều rộng 7 cm. Diện tích miếng bìa đó là:",
    "options": [
      "34 cm²",
      "70 cm²",
      "7 cm²",
      "70 cm"
    ],
    "correctIndex": 1,
    "hint": "Đổi 1 dm sang cm trước khi nhân với 7 cm!",
    "explanation": "Bước 1: Đưa về cùng đơn vị cm: 1 dm = 10 cm.\nBước 2: Tính diện tích: 10 × 7 = 70 (cm²).\nBước 3: Đáp số: 70 cm²."
  },
  {
    "id": "G3_MATH_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Diện tích hình chữ nhật và hình vuông",
    "category": "exam",
    "difficulty": "medium",
    "question": "So sánh diện tích của hình vuông cạnh 6 cm và hình chữ nhật chiều dài 9 cm, chiều rộng 4 cm.",
    "options": [
      "Hình chữ nhật có diện tích lớn hơn",
      "Hai hình có diện tích bằng nhau (36 cm²)",
      "Hình vuông có diện tích lớn hơn",
      "Không so sánh được"
    ],
    "correctIndex": 1,
    "hint": "Tính riêng diện tích từng hình rồi so sánh hai số.",
    "explanation": "Bước 1: Diện tích hình vuông: 6 × 6 = 36 (cm²).\nBước 2: Diện tích hình chữ nhật: 9 × 4 = 36 (cm²).\nBước 3: Vì 36 cm² = 36 cm² nên hai hình có diện tích bằng nhau."
  },
  {
    "id": "G3_MATH_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Diện tích hình chữ nhật và hình vuông",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một hình vuông có chu vi là 32 cm. Diện tích của hình vuông đó là:",
    "options": [
      "64 cm²",
      "56 cm²",
      "32 cm²",
      "128 cm²"
    ],
    "correctIndex": 0,
    "hint": "Từ chu vi tìm độ dài 1 cạnh trước (chia cho 4), rồi mới tính diện tích.",
    "explanation": "Bước 1: Độ dài cạnh hình vuông là: 32 ÷ 4 = 8 (cm).\nBước 2: Diện tích hình vuông là: 8 × 8 = 64 (cm²).\nBước 3: Đáp số: 64 cm²."
  },
  {
    "id": "G3_MATH_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Diện tích hình chữ nhật và hình vuông",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một mảnh giấy hình chữ nhật có chiều dài 12 cm, chiều rộng bằng 1/3 chiều dài. Diện tích mảnh giấy đó là:",
    "options": [
      "36 cm²",
      "16 cm²",
      "32 cm²",
      "48 cm²"
    ],
    "correctIndex": 3,
    "hint": "Tìm chiều rộng trước (12 ÷ 3), sau đó lấy dài × rộng.",
    "explanation": "Bước 1: Chiều rộng mảnh giấy: 12 ÷ 3 = 4 (cm).\nBước 2: Diện tích mảnh giấy: 12 × 4 = 48 (cm²).\nBước 3: Đáp số: 48 cm²."
  },
  {
    "id": "G3_MATH_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một khối lập phương có bao nhiêu đỉnh?",
    "options": [
      "8 đỉnh",
      "12 đỉnh",
      "6 đỉnh",
      "4 đỉnh"
    ],
    "correctIndex": 0,
    "hint": "Mặt trên có 4 đỉnh và mặt dưới có 4 đỉnh.",
    "explanation": "Bước 1: Khối lập phương gồm 4 đỉnh ở mặt trên.\nBước 2: Khối lập phương gồm 4 đỉnh ở mặt dưới.\nBước 3: Tổng số đỉnh: 4 + 4 = 8 (đỉnh)."
  },
  {
    "id": "G3_MATH_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một khối hộp chữ nhật có bao nhiêu mặt?",
    "options": [
      "12 mặt",
      "4 mặt",
      "8 mặt",
      "6 mặt"
    ],
    "correctIndex": 3,
    "hint": "Đếm như một chiếc hộp quà: trên, dưới, trái, phải, trước, sau.",
    "explanation": "Bước 1: Gồm 2 mặt đối diện: trên và dưới.\nBước 2: Gồm 4 mặt xung quanh: trước, sau, trái và phải.\nBước 3: Tổng số mặt: 2 + 4 = 6 (mặt)."
  },
  {
    "id": "G3_MATH_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mỗi khối lập phương có bao nhiêu cạnh?",
    "options": [
      "12 cạnh",
      "16 cạnh",
      "8 cạnh",
      "6 cạnh"
    ],
    "correctIndex": 0,
    "hint": "4 cạnh mặt trên + 4 cạnh mặt dưới + 4 cạnh đứng.",
    "explanation": "Bước 1: Đếm mặt trên có 4 cạnh, mặt dưới có 4 cạnh.\nBước 2: Đếm 4 cạnh nối thẳng đứng giữa mặt trên và mặt dưới.\nBước 3: Tổng số cạnh: 4 + 4 + 4 = 12 (cạnh)."
  },
  {
    "id": "G3_MATH_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Các mặt của khối lập phương đều có dạng hình gì?",
    "options": [
      "Hình vuông bằng nhau",
      "Hình tròn bằng nhau",
      "Hình chữ nhật khác kích thước",
      "Hình tam giác đều"
    ],
    "correctIndex": 0,
    "hint": "Hãy nghĩ đến một viên xúc xắc hoặc khối Ru-bích.",
    "explanation": "Bước 1: Khối lập phương có tất cả 12 cạnh đều bằng nhau.\nBước 2: Do đó cả 6 mặt đều là những hình vuông bằng nhau.\nBước 3: Vậy đáp án đúng là hình vuông bằng nhau."
  },
  {
    "id": "G3_MATH_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "application",
    "difficulty": "medium",
    "question": "Đồ vật nào sau đây có dạng khối hộp chữ nhật?",
    "options": [
      "Quả bóng đá và viên bi ve",
      "Chiếc nón lá và ốc quế kem",
      "Hộp sữa tươi hình chữ nhật và viên gạch xây nhà",
      "Viên xúc xắc và khối Ru-bích"
    ],
    "correctIndex": 2,
    "hint": "Tìm vật có 6 mặt phẳng là hình chữ nhật (dài, rộng, cao khác nhau).",
    "explanation": "Bước 1: Quả bóng/viên bi là khối cầu; nón lá là khối nón; xúc xắc là khối lập phương.\nBước 2: Hộp sữa tươi và viên gạch có 6 mặt đều là hình chữ nhật.\nBước 3: Vậy đáp án đúng là hộp sữa tươi và viên gạch xây nhà."
  },
  {
    "id": "G3_MATH_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "application",
    "difficulty": "medium",
    "question": "Mỗi mặt của khối hộp chữ nhật là hình chữ nhật nên hai mặt đối diện của nó như thế nào?",
    "options": [
      "Không thể xác định",
      "Một mặt lớn hơn gấp đôi mặt kia",
      "Luôn bằng nhau",
      "Luôn khác kích thước"
    ],
    "correctIndex": 2,
    "hint": "Mặt trên và mặt dưới của hộp giày luôn trùng khít nhau.",
    "explanation": "Bước 1: Khối hộp chữ nhật có 3 cặp mặt đối diện: trên – dưới, trước – sau, trái – phải.\nBước 2: Mỗi cặp mặt đối diện luôn có kích thước bằng nhau hoàn toàn.\nBước 3: Vậy đáp án đúng là luôn bằng nhau."
  },
  {
    "id": "G3_MATH_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "application",
    "difficulty": "medium",
    "question": "Bé cần làm khung 1 khối lập phương bằng que tính, mỗi cạnh dài 5 cm. Tổng chiều dài que tính bé cần dùng là:",
    "options": [
      "40 cm",
      "60 cm",
      "50 cm",
      "30 cm"
    ],
    "correctIndex": 1,
    "hint": "Khối lập phương có tất cả 12 cạnh bằng nhau.",
    "explanation": "Bước 1: Khối lập phương có 12 cạnh và mỗi cạnh dài 5 cm.\nBước 2: Tổng độ dài que tính cần dùng: 12 × 5 = 60 (cm).\nBước 3: Đáp số: 60 cm."
  },
  {
    "id": "G3_MATH_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi đứng yên nhìn một khối hộp chữ nhật từ bất kỳ hướng nào (không xuyên thấu), em nhìn thấy tối đa bao nhiêu mặt cùng lúc?",
    "options": [
      "6 mặt",
      "4 mặt",
      "3 mặt",
      "1 mặt"
    ],
    "correctIndex": 2,
    "hint": "Hãy cầm hộp bút hình chữ nhật lên nhìn thẳng vào 1 đỉnh góc trên.",
    "explanation": "Bước 1: Nếu nhìn thẳng vào 1 mặt: thấy 1 mặt.\nBước 2: Nếu nhìn vào 1 cạnh: thấy 2 mặt.\nBước 3: Nếu nhìn xiên vào 1 đỉnh: thấy tối đa 3 mặt cùng lúc."
  },
  {
    "id": "G3_MATH_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một khối lập phương lớn được ghép từ các khối lập phương nhỏ cạnh 1 cm. Biết mỗi cạnh khối lớn dài 2 cm. Cần tất cả bao nhiêu khối lập phương nhỏ?",
    "options": [
      "6 khối",
      "8 khối",
      "12 khối",
      "4 khối"
    ],
    "correctIndex": 1,
    "hint": "Mỗi tầng có 2 × 2 = 4 khối nhỏ, mà có 2 tầng chồng lên nhau.",
    "explanation": "Bước 1: Mỗi tầng của khối lập phương lớn có: 2 × 2 = 4 (khối nhỏ).\nBước 2: Chiều cao khối lớn gồm 2 tầng như vậy.\nBước 3: Tổng số khối lập phương nhỏ: 4 × 2 = 8 (khối)."
  },
  {
    "id": "G3_MATH_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Khối lập phương và khối hộp chữ nhật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một khung dây thép dạng khối hộp chữ nhật có chiều dài 10 cm, chiều rộng 6 cm và chiều cao 4 cm. Tổng chiều dài dây thép cần dùng là:",
    "options": [
      "40 cm",
      "60 cm",
      "80 cm",
      "20 cm"
    ],
    "correctIndex": 2,
    "hint": "Khối hộp chữ nhật có 4 chiều dài, 4 chiều rộng và 4 chiều cao.",
    "explanation": "Bước 1: Tổng 1 chiều dài, 1 chiều rộng và 1 chiều cao: 10 + 6 + 4 = 20 (cm).\nBước 2: Mỗi kích thước xuất hiện đúng 4 lần trong khung khối hộp chữ nhật.\nBước 3: Tổng chiều dài dây thép: 20 × 4 = 80 (cm)."
  },
  {
    "id": "G3_MATH_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tiền Việt Nam và mua sắm thông minh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mệnh giá nào sau đây là tiền Việt Nam đang lưu hành hợp pháp?",
    "options": [
      "25 000 đồng",
      "70 000 đồng",
      "50 000 đồng",
      "15 000 đồng"
    ],
    "correctIndex": 2,
    "hint": "Nhớ các tờ tiền quen thuộc: 10k, 20k, 50k, 100k, 200k, 500k.",
    "explanation": "Bước 1: Các mệnh giá tiền giấy/polime Việt Nam phổ biến: 1 000, 2 000, 5 000, 10 000, 20 000, 50 000, 100 000, 200 000, 500 000 đồng.\nBước 2: Không có tờ tiền mệnh giá 15 000, 25 000 hay 70 000 đồng.\nBước 3: Vậy đáp án đúng là 50 000 đồng."
  },
  {
    "id": "G3_MATH_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tiền Việt Nam và mua sắm thông minh",
    "category": "theory",
    "difficulty": "easy",
    "question": "1 tờ 20 000 đồng đổi được mấy tờ 5 000 đồng?",
    "options": [
      "2 tờ",
      "4 tờ",
      "5 tờ",
      "3 tờ"
    ],
    "correctIndex": 1,
    "hint": "Nhẩm 20 ÷ 5 bằng bao nhiêu.",
    "explanation": "Bước 1: Ta thực hiện phép chia 20 000 ÷ 5 000.\nBước 2: Tính nhanh: 20 ÷ 5 = 4.\nBước 3: Vậy đổi được 4 tờ 5 000 đồng."
  },
  {
    "id": "G3_MATH_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tiền Việt Nam và mua sắm thông minh",
    "category": "theory",
    "difficulty": "easy",
    "question": "An có 1 tờ 10 000 đồng và 2 tờ 2 000 đồng. Tổng số tiền An có là:",
    "options": [
      "12 000 đồng",
      "14 000 đồng",
      "20 000 đồng",
      "16 000 đồng"
    ],
    "correctIndex": 1,
    "hint": "Tính 2 tờ 2 000 đồng trước rồi cộng thêm 10 000 đồng.",
    "explanation": "Bước 1: Tiền của 2 tờ 2 000 đồng: 2 000 × 2 = 4 000 (đồng).\nBước 2: Tổng số tiền An có: 10 000 + 4 000 = 14 000 (đồng).\nBước 3: Đáp số: 14 000 đồng."
  },
  {
    "id": "G3_MATH_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tiền Việt Nam và mua sắm thông minh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đổi 1 tờ 100 000 đồng được mấy tờ 20 000 đồng?",
    "options": [
      "2 tờ",
      "5 tờ",
      "4 tờ",
      "10 tờ"
    ],
    "correctIndex": 1,
    "hint": "Nhẩm 100 nghìn chia 20 nghìn.",
    "explanation": "Bước 1: Thực hiện phép chia: 100 000 ÷ 20 000.\nBước 2: Rút gọn cùng chia 10 000 được 10 ÷ 2 = 5.\nBước 3: Vậy đổi được 5 tờ 20 000 đồng."
  },
  {
    "id": "G3_MATH_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tiền Việt Nam và mua sắm thông minh",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quyển vở giá 8 000 đồng và một chiếc bút mực giá 12 000 đồng. Mua 1 quyển vở và 1 chiếc bút mực hết bao nhiêu tiền?",
    "options": [
      "18 000 đồng",
      "20 000 đồng",
      "19 000 đồng",
      "22 000 đồng"
    ],
    "correctIndex": 1,
    "hint": "Cộng giá tiền của hai món đồ lại với nhau.",
    "explanation": "Bước 1: Giá quyển vở: 8 000 đồng; giá bút mực: 12 000 đồng.\nBước 2: Tổng số tiền: 8 000 + 12 000 = 20 000 (đồng).\nBước 3: Đáp số: 20 000 đồng."
  },
  {
    "id": "G3_MATH_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tiền Việt Nam và mua sắm thông minh",
    "category": "application",
    "difficulty": "medium",
    "question": "Bình mua một quả bóng giá 35 000 đồng và đưa bác bán hàng tờ 50 000 đồng. Bác bán hàng phải trả lại Bình bao nhiêu tiền?",
    "options": [
      "15 000 đồng",
      "20 000 đồng",
      "25 000 đồng",
      "10 000 đồng"
    ],
    "correctIndex": 0,
    "hint": "Tiền thừa = tiền đưa − tiền hàng.",
    "explanation": "Bước 1: Áp dụng: tiền trả lại = số tiền đưa − giá quả bóng.\nBước 2: Tính: 50 000 − 35 000 = 15 000 (đồng).\nBước 3: Đáp số: 15 000 đồng."
  },
  {
    "id": "G3_MATH_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tiền Việt Nam và mua sắm thông minh",
    "category": "application",
    "difficulty": "medium",
    "question": "Mẹ mua 3 túi bắp cải, mỗi túi giá 15 000 đồng. Mẹ phải trả cô bán hàng bao nhiêu tiền?",
    "options": [
      "35 000 đồng",
      "45 000 đồng",
      "50 000 đồng",
      "40 000 đồng"
    ],
    "correctIndex": 1,
    "hint": "Nhân giá tiền 1 túi với 3.",
    "explanation": "Bước 1: Mỗi túi giá 15 000 đồng, mua 3 túi.\nBước 2: Tổng số tiền phải trả: 15 000 × 3 = 45 000 (đồng).\nBước 3: Đáp số: 45 000 đồng."
  },
  {
    "id": "G3_MATH_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tiền Việt Nam và mua sắm thông minh",
    "category": "exam",
    "difficulty": "medium",
    "question": "Lan có 30 000 đồng. Nếu mua hộp bút màu giá 27 000 đồng, Lan còn lại số tiền vừa đủ mua món đồ nào?",
    "options": [
      "Một cây bút giá 4 000 đồng",
      "Một cục tẩy giá 3 000 đồng",
      "Một chiếc thước giá 5 000 đồng",
      "Một quyển truyện giá 10 000 đồng"
    ],
    "correctIndex": 1,
    "hint": "Tính số tiền Lan còn lại sau khi mua hộp bút màu trước.",
    "explanation": "Bước 1: Số tiền còn lại của Lan: 30 000 − 27 000 = 3 000 (đồng).\nBước 2: So sánh giá các món đồ với 3 000 đồng.\nBước 3: Vậy Lan vừa đủ mua một cục tẩy giá 3 000 đồng."
  },
  {
    "id": "G3_MATH_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tiền Việt Nam và mua sắm thông minh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cửa hàng có khuyến mãi: mỗi lốc sữa giá 24 000 đồng, mua 3 lốc được giảm ngay 5 000 đồng trên tổng hóa đơn. Mẹ mua 3 lốc sữa phải trả bao nhiêu tiền?",
    "options": [
      "62 000 đồng",
      "72 000 đồng",
      "57 000 đồng",
      "67 000 đồng"
    ],
    "correctIndex": 3,
    "hint": "Tính giá gốc 3 lốc sữa rồi trừ đi 5 000 đồng tiền giảm giá.",
    "explanation": "Bước 1: Tổng tiền 3 lốc sữa chưa giảm: 24 000 × 3 = 72 000 (đồng).\nBước 2: Trừ tiền khuyến mãi: 72 000 − 5 000 = 67 000 (đồng).\nBước 3: Đáp số: 67 000 đồng."
  },
  {
    "id": "G3_MATH_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tiền Việt Nam và mua sắm thông minh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một quyển vở giá 7 000 đồng. Với tờ 50 000 đồng, em có thể mua được nhiều nhất bao nhiêu quyển vở đó và còn thừa bao nhiêu tiền?",
    "options": [
      "7 quyển vở (thừa 1 000 đồng)",
      "8 quyển vở (thiếu 6 000 đồng)",
      "6 quyển vở (thừa 8 000 đồng)",
      "7 quyển vở (thừa 3 000 đồng)"
    ],
    "correctIndex": 0,
    "hint": "Thực hiện phép chia có dư 50 ÷ 7.",
    "explanation": "Bước 1: Chia 50 000 cho 7 000 (nhẩm 50 ÷ 7 = 7 dư 1).\nBước 2: Kiểm tra: 7 000 × 7 = 49 000 (đồng).\nBước 3: Tiền còn thừa: 50 000 − 49 000 = 1 000 (đồng)."
  },
  {
    "id": "G3_MATH_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Ngày, tháng, năm và lịch",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một năm dương lịch có tất cả bao nhiêu tháng?",
    "options": [
      "12 tháng",
      "14 tháng",
      "11 tháng",
      "10 tháng"
    ],
    "correctIndex": 0,
    "hint": "Từ tháng Một (tháng 1) đến tháng Mười hai (tháng 12).",
    "explanation": "Bước 1: Một năm dương lịch bắt đầu từ tháng 1 và kết thúc ở tháng 12.\nBước 2: Đếm từ 1 đến 12 được đúng 12 tháng.\nBước 3: Vậy một năm có 12 tháng."
  },
  {
    "id": "G3_MATH_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Ngày, tháng, năm và lịch",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các tháng sau, tháng nào có đúng 30 ngày?",
    "options": [
      "Tháng Ba (tháng 3)",
      "Tháng Năm (tháng 5)",
      "Tháng Tư (tháng 4)",
      "Tháng Một (tháng 1)"
    ],
    "correctIndex": 2,
    "hint": "Nhớ câu mẹo: \"Tháng Tư, Sáu, Chín, Mười một có 30 ngày\".",
    "explanation": "Bước 1: Các tháng có 31 ngày: 1, 3, 5, 7, 8, 10, 12.\nBước 2: Các tháng có 30 ngày: 4, 6, 9, 11.\nBước 3: Vậy trong các lựa chọn trên, tháng Tư có 30 ngày."
  },
  {
    "id": "G3_MATH_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Ngày, tháng, năm và lịch",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tháng Hai của năm thường có bao nhiêu ngày?",
    "options": [
      "31 ngày",
      "30 ngày",
      "28 ngày",
      "29 ngày"
    ],
    "correctIndex": 2,
    "hint": "Năm nhuận tháng Hai mới có 29 ngày, còn năm thường ít hơn 1 ngày.",
    "explanation": "Bước 1: Tháng Hai là tháng ngắn nhất trong năm.\nBước 2: Năm thường: tháng Hai có 28 ngày (cả năm 365 ngày).\nBước 3: Năm nhuận: tháng Hai có 29 ngày (cả năm 366 ngày)."
  },
  {
    "id": "G3_MATH_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Ngày, tháng, năm và lịch",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai tháng liền nhau nào đều có 31 ngày?",
    "options": [
      "Tháng 6 và tháng 7",
      "Tháng 8 và tháng 9",
      "Tháng 4 và tháng 5",
      "Tháng 7 và tháng 8"
    ],
    "correctIndex": 3,
    "hint": "Nhớ quy tắc nắm tay đếm khớp xương ở giữa hai bàn tay.",
    "explanation": "Bước 1: Tháng 1 (31), tháng 2 (28/29), tháng 3 (31), tháng 4 (30), tháng 5 (31), tháng 6 (30).\nBước 2: Tháng 7 (31) và tháng 8 (31) đứng liền nhau.\nBước 3: Vậy cặp tháng liền nhau cùng có 31 ngày là tháng 7 và tháng 8."
  },
  {
    "id": "G3_MATH_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Ngày, tháng, năm và lịch",
    "category": "application",
    "difficulty": "medium",
    "question": "Ngày Quốc tế Thiếu nhi là 1 tháng 6. Trước ngày đó 2 ngày là ngày bao nhiêu?",
    "options": [
      "Ngày 31 tháng 5",
      "Ngày 30 tháng 5",
      "Ngày 29 tháng 5",
      "Ngày 28 tháng 5"
    ],
    "correctIndex": 1,
    "hint": "Nhớ tháng 5 có 31 ngày! Lùi lại 1 ngày là 31/5, lùi tiếp 1 ngày nữa là...?",
    "explanation": "Bước 1: Tháng 5 có 31 ngày.\nBước 2: Lùi 1 ngày từ 1/6 là ngày 31 tháng 5.\nBước 3: Lùi thêm 1 ngày nữa là ngày 30 tháng 5."
  },
  {
    "id": "G3_MATH_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Ngày, tháng, năm và lịch",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu ngày 28 tháng 8 là thứ Năm thì ngày 31 tháng 8 cùng năm đó là thứ mấy?",
    "options": [
      "Thứ Bảy",
      "Thứ Hai",
      "Chủ nhật",
      "Thứ Sáu"
    ],
    "correctIndex": 2,
    "hint": "Đếm tiến thêm 3 ngày từ thứ Năm.",
    "explanation": "Bước 1: Số ngày cách nhau: 31 − 28 = 3 (ngày).\nBước 2: Đếm tiến từ thứ Năm: +1 thứ Sáu, +2 thứ Bảy, +3 Chủ nhật.\nBước 3: Vậy ngày 31 tháng 8 là Chủ nhật."
  },
  {
    "id": "G3_MATH_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Ngày, tháng, năm và lịch",
    "category": "application",
    "difficulty": "medium",
    "question": "Ngày Nhà giáo Việt Nam là 20 tháng 11. Nếu ngày 20 tháng 11 là thứ Sáu thì ngày 27 tháng 11 là thứ mấy?",
    "options": [
      "Chủ nhật",
      "Thứ Năm",
      "Thứ Bảy",
      "Thứ Sáu"
    ],
    "correctIndex": 3,
    "hint": "Cách nhau đúng 7 ngày (1 tuần lễ) thì giữ nguyên thứ!",
    "explanation": "Bước 1: Tính số ngày cách nhau: 27 − 20 = 7 (ngày).\nBước 2: 7 ngày bằng đúng 1 tuần lễ nên thứ trong tuần lặp lại như cũ.\nBước 3: Vậy ngày 27 tháng 11 vẫn là thứ Sáu."
  },
  {
    "id": "G3_MATH_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Ngày, tháng, năm và lịch",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong một năm, có tất cả bao nhiêu tháng có 31 ngày?",
    "options": [
      "6 tháng",
      "7 tháng",
      "5 tháng",
      "8 tháng"
    ],
    "correctIndex": 1,
    "hint": "Liệt kê các tháng có 31 ngày rồi đếm số lượng.",
    "explanation": "Bước 1: Các tháng có 31 ngày là: tháng 1, 3, 5, 7, 8, 10, 12.\nBước 2: Đếm số lượng trong danh sách trên: được 7 tháng.\nBước 3: Kiểm tra tổng: 7 tháng (31 ngày) + 4 tháng (30 ngày) + 1 tháng 2 = 12 tháng."
  },
  {
    "id": "G3_MATH_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Ngày, tháng, năm và lịch",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ngày 30 tháng 4 năm đó là thứ Tư. Hỏi ngày 1 tháng 5 cùng năm là thứ mấy?",
    "options": [
      "Chủ nhật",
      "Thứ Ba",
      "Thứ Sáu",
      "Thứ Năm"
    ],
    "correctIndex": 3,
    "hint": "Tháng 4 có bao nhiêu ngày? Ngày tiếp theo sau 30/4 chính là 1/5!",
    "explanation": "Bước 1: Tháng 4 có đúng 30 ngày.\nBước 2: Vì vậy ngay sau ngày 30 tháng 4 là ngày 1 tháng 5.\nBước 3: Thứ Tư hôm nay thì ngày mai là thứ Năm."
  },
  {
    "id": "G3_MATH_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Ngày, tháng, năm và lịch",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bác Hồ sinh ngày 19 tháng 5 năm 1890. Năm 2026 là kỉ niệm bao nhiêu năm ngày sinh của Bác Hồ?",
    "options": [
      "146 năm",
      "135 năm",
      "126 năm",
      "136 năm"
    ],
    "correctIndex": 3,
    "hint": "Lấy năm 2026 trừ đi năm 1890.",
    "explanation": "Bước 1: Số năm kỉ niệm = năm hiện tại − năm sinh.\nBước 2: Thực hiện phép trừ: 2 026 − 1 890 = 136 (năm).\nBước 3: Đáp số: 136 năm."
  },
  {
    "id": "G3_MATH_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Bài toán rút về đơn vị",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bước đầu tiên của bài toán \"rút về đơn vị\" thường là đi tìm:",
    "options": [
      "Giá trị của 1 phần (1 đơn vị)",
      "Tổng của tất cả các phần",
      "Hiệu giữa hai số lớn nhất",
      "Tích của hai số ban đầu"
    ],
    "correctIndex": 0,
    "hint": "\"Rút về đơn vị\" tức là tìm xem 1 cái / 1 hộp / 1 túi có bao nhiêu.",
    "explanation": "Bước 1: Đọc kĩ cụm từ \"rút về đơn vị\" → đưa về 1 đơn vị.\nBước 2: Bước 1: dùng phép chia để tìm giá trị của 1 phần.\nBước 3: Bước 2: dựa vào giá trị 1 phần để tìm giá trị nhiều phần hoặc số phần."
  },
  {
    "id": "G3_MATH_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Bài toán rút về đơn vị",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mua 4 quyển vở cùng loại hết 32 000 đồng. Hỏi 1 quyển vở giá bao nhiêu tiền?",
    "options": [
      "6 000 đồng",
      "128 000 đồng",
      "9 000 đồng",
      "8 000 đồng"
    ],
    "correctIndex": 3,
    "hint": "Chia tổng số tiền cho 4 quyển vở.",
    "explanation": "Bước 1: 4 quyển vở cùng loại có giá bằng nhau.\nBước 2: Giá tiền 1 quyển vở: 32 000 ÷ 4 = 8 000 (đồng).\nBước 3: Đáp số: 8 000 đồng."
  },
  {
    "id": "G3_MATH_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Bài toán rút về đơn vị",
    "category": "theory",
    "difficulty": "easy",
    "question": "Có 35 kg đường chia đều vào 5 túi. Hỏi 3 túi như thế nặng bao nhiêu ki-lô-gam?",
    "options": [
      "14 kg",
      "28 kg",
      "7 kg",
      "21 kg"
    ],
    "correctIndex": 3,
    "hint": "Tìm 1 túi nặng mấy kg trước, rồi nhân với 3 túi.",
    "explanation": "Bước 1: Bước 1 (rút về 1 túi): 35 ÷ 5 = 7 (kg).\nBước 2: Bước 2 (tìm 3 túi): 7 × 3 = 21 (kg).\nBước 3: Đáp số: 21 kg đường."
  },
  {
    "id": "G3_MATH_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Bài toán rút về đơn vị",
    "category": "theory",
    "difficulty": "easy",
    "question": "Rót đều 42 lít nước vào 6 can. Hỏi 4 can như thế chứa bao nhiêu lít nước?",
    "options": [
      "28 lít",
      "35 lít",
      "7 lít",
      "21 lít"
    ],
    "correctIndex": 0,
    "hint": "Tìm số lít trong 1 can trước, sau đó nhân 4.",
    "explanation": "Bước 1: Số lít nước trong 1 can: 42 ÷ 6 = 7 (lít).\nBước 2: Số lít nước trong 4 can: 7 × 4 = 28 (lít).\nBước 3: Đáp số: 28 lít nước."
  },
  {
    "id": "G3_MATH_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Bài toán rút về đơn vị",
    "category": "application",
    "difficulty": "medium",
    "question": "Xếp đều 54 cái bánh vào 6 hộp. Hỏi có 72 cái bánh thì xếp được vào mấy hộp như thế?",
    "options": [
      "9 hộp",
      "7 hộp",
      "8 hộp",
      "6 hộp"
    ],
    "correctIndex": 2,
    "hint": "Bước 1 tìm số bánh trong 1 hộp; bước 2 lấy 72 chia cho số bánh đó.",
    "explanation": "Bước 1: Số bánh trong 1 hộp: 54 ÷ 6 = 9 (cái bánh).\nBước 2: Số hộp cần để xếp 72 cái bánh: 72 ÷ 9 = 8 (hộp).\nBước 3: Đáp số: 8 hộp."
  },
  {
    "id": "G3_MATH_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Bài toán rút về đơn vị",
    "category": "application",
    "difficulty": "medium",
    "question": "Mua 5 chiếc bút bi hết 25 000 đồng. Hỏi mua 8 chiếc bút bi cùng loại hết bao nhiêu tiền?",
    "options": [
      "35 000 đồng",
      "40 000 đồng",
      "45 000 đồng",
      "30 000 đồng"
    ],
    "correctIndex": 1,
    "hint": "Tìm giá 1 chiếc bút bi trước rồi nhân với 8.",
    "explanation": "Bước 1: Giá tiền 1 chiếc bút bi: 25 000 ÷ 5 = 5 000 (đồng).\nBước 2: Giá tiền 8 chiếc bút bi: 5 000 × 8 = 40 000 (đồng).\nBước 3: Đáp số: 40 000 đồng."
  },
  {
    "id": "G3_MATH_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Bài toán rút về đơn vị",
    "category": "application",
    "difficulty": "medium",
    "question": "Một ô tô đi trong 3 giờ được 165 km (quãng đường mỗi giờ bằng nhau). Hỏi trong 5 giờ ô tô đó đi được bao nhiêu ki-lô-mét?",
    "options": [
      "275 km",
      "330 km",
      "265 km",
      "220 km"
    ],
    "correctIndex": 0,
    "hint": "Tính quãng đường đi trong 1 giờ (165 ÷ 3) trước, rồi nhân 5.",
    "explanation": "Bước 1: Trong 1 giờ ô tô đi được: 165 ÷ 3 = 55 (km).\nBước 2: Trong 5 giờ ô tô đi được: 55 × 5 = 275 (km).\nBước 3: Đáp số: 275 km."
  },
  {
    "id": "G3_MATH_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Bài toán rút về đơn vị",
    "category": "exam",
    "difficulty": "medium",
    "question": "Có 48 viên bi xếp đều vào 8 túi. Nếu có 30 viên bi thì xếp được vào mấy túi như thế?",
    "options": [
      "6 túi",
      "5 túi",
      "4 túi",
      "7 túi"
    ],
    "correctIndex": 1,
    "hint": "Tìm số bi mỗi túi trước, rồi chia 30 cho số bi mỗi túi.",
    "explanation": "Bước 1: Số bi trong 1 túi: 48 ÷ 8 = 6 (viên bi).\nBước 2: Số túi để xếp 30 viên bi: 30 ÷ 6 = 5 (túi).\nBước 3: Đáp số: 5 túi."
  },
  {
    "id": "G3_MATH_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Bài toán rút về đơn vị",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một công nhân làm việc 4 ngày được 140 sản phẩm (mỗi ngày làm như nhau). Để làm được 245 sản phẩm thì công nhân đó cần làm mấy ngày?",
    "options": [
      "8 ngày",
      "6 ngày",
      "9 ngày",
      "7 ngày"
    ],
    "correctIndex": 3,
    "hint": "Tìm số sản phẩm làm được trong 1 ngày trước.",
    "explanation": "Bước 1: Số sản phẩm làm trong 1 ngày: 140 ÷ 4 = 35 (sản phẩm).\nBước 2: Số ngày để làm 245 sản phẩm: 245 ÷ 35 = 7 (ngày).\nBước 3: Kiểm tra: 35 × 7 = 245 (đúng). Đáp số: 7 ngày."
  },
  {
    "id": "G3_MATH_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Bài toán rút về đơn vị",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Xếp đều 64 quyển sách vào 8 chồng. Người ta lấy đi 3 chồng sách để tặng thư viện. Hỏi còn lại bao nhiêu quyển sách?",
    "options": [
      "48 quyển sách",
      "32 quyển sách",
      "24 quyển sách",
      "40 quyển sách"
    ],
    "correctIndex": 3,
    "hint": "Cách nhanh: còn lại 8 − 3 = 5 chồng; tìm 1 chồng có bao nhiêu quyển rồi nhân 5!",
    "explanation": "Bước 1: Số sách trong 1 chồng: 64 ÷ 8 = 8 (quyển).\nBước 2: Số chồng sách còn lại: 8 − 3 = 5 (chồng).\nBước 3: Số sách còn lại: 8 × 5 = 40 (quyển sách)."
  },
  {
    "id": "G3_MATH_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thu thập, phân loại và đọc bảng số liệu thống kê",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bảng ghi số cây 4 tổ lớp 3A trồng được: Tổ 1: 18 cây; Tổ 2: 24 cây; Tổ 3: 15 cây; Tổ 4: 21 cây. Tổ nào trồng được nhiều cây nhất?",
    "options": [
      "Tổ 4",
      "Tổ 2",
      "Tổ 1",
      "Tổ 3"
    ],
    "correctIndex": 1,
    "hint": "So sánh bốn số 18, 24, 15, 21 để tìm số lớn nhất.",
    "explanation": "Bước 1: Sắp xếp số cây theo thứ tự tăng dần: 15 < 18 < 21 < 24.\nBước 2: Số lớn nhất là 24 cây, thuộc về Tổ 2.\nBước 3: Vậy Tổ 2 trồng được nhiều cây nhất."
  },
  {
    "id": "G3_MATH_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thu thập, phân loại và đọc bảng số liệu thống kê",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vẫn với số liệu trồng cây (Tổ 1: 18; Tổ 2: 24; Tổ 3: 15; Tổ 4: 21). Cả lớp 3A trồng được tất cả bao nhiêu cây?",
    "options": [
      "72 cây",
      "68 cây",
      "82 cây",
      "78 cây"
    ],
    "correctIndex": 3,
    "hint": "Cộng số cây của cả 4 tổ lại với nhau.",
    "explanation": "Bước 1: Cộng nhóm 1: 18 + 24 = 42 (cây).\nBước 2: Cộng nhóm 2: 15 + 21 = 36 (cây).\nBước 3: Tổng số cây: 42 + 36 = 78 (cây)."
  },
  {
    "id": "G3_MATH_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thu thập, phân loại và đọc bảng số liệu thống kê",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bảng kiểm đếm hoa quả học sinh yêu thích: Cam 12 bạn; Xoài 16 bạn; Táo 9 bạn; Chuối 14 bạn. Loại quả nào có ÍT bạn chọn nhất?",
    "options": [
      "Quả chuối (14 bạn)",
      "Quả táo (9 bạn)",
      "Quả cam (12 bạn)",
      "Quả xoài (16 bạn)"
    ],
    "correctIndex": 1,
    "hint": "Tìm số nhỏ nhất trong bốn số liệu.",
    "explanation": "Bước 1: Đọc số lượng từng loại quả: Cam 12, Xoài 16, Táo 9, Chuối 14.\nBước 2: So sánh: 9 < 12 < 14 < 16.\nBước 3: Vậy quả táo có ít bạn chọn nhất (9 bạn)."
  },
  {
    "id": "G3_MATH_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thu thập, phân loại và đọc bảng số liệu thống kê",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dựa vào bảng hoa quả (Cam: 12; Xoài: 16; Táo: 9; Chuối: 14), số bạn thích xoài nhiều hơn số bạn thích táo bao nhiêu bạn?",
    "options": [
      "25 bạn",
      "6 bạn",
      "8 bạn",
      "7 bạn"
    ],
    "correctIndex": 3,
    "hint": "Lấy số bạn thích xoài trừ đi số bạn thích táo.",
    "explanation": "Bước 1: Số bạn thích xoài: 16 bạn; số bạn thích táo: 9 bạn.\nBước 2: Thực hiện phép trừ: 16 − 9 = 7 (bạn).\nBước 3: Đáp số: Nhiều hơn 7 bạn."
  },
  {
    "id": "G3_MATH_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thu thập, phân loại và đọc bảng số liệu thống kê",
    "category": "application",
    "difficulty": "medium",
    "question": "Thống kê số sách quyên góp trong 4 ngày: Thứ Hai 35 quyển, Thứ Ba 42 quyển, Thứ Tư 28 quyển, Thứ Năm 45 quyển. Tổng số sách cả 4 ngày là:",
    "options": [
      "160 quyển",
      "135 quyển",
      "150 quyển",
      "140 quyển"
    ],
    "correctIndex": 2,
    "hint": "Ghép cặp tròn chục: (35 + 45) và (42 + 28).",
    "explanation": "Bước 1: Cặp 1: 35 + 45 = 80 (quyển).\nBước 2: Cặp 2: 42 + 28 = 70 (quyển).\nBước 3: Tổng cả 4 ngày: 80 + 70 = 150 (quyển)."
  },
  {
    "id": "G3_MATH_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thu thập, phân loại và đọc bảng số liệu thống kê",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi dùng gạch chéo để kiểm đếm (mỗi bó 5 vạch), bạn Nam đếm được 3 bó 5 vạch và thêm 4 vạch lẻ. Tổng số đồ vật bạn Nam đếm được là:",
    "options": [
      "20",
      "12",
      "15",
      "19"
    ],
    "correctIndex": 3,
    "hint": "Tính 3 bó × 5 rồi cộng thêm 4 vạch lẻ.",
    "explanation": "Bước 1: 3 bó mỗi bó 5 vạch: 5 × 3 = 15 (vạch).\nBước 2: Cộng thêm 4 vạch lẻ: 15 + 4 = 19.\nBước 3: Vậy tổng số đồ vật là 19."
  },
  {
    "id": "G3_MATH_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thu thập, phân loại và đọc bảng số liệu thống kê",
    "category": "application",
    "difficulty": "medium",
    "question": "Bảng đo chiều cao 4 bạn: An 132 cm; Bình 128 cm; Chi 135 cm; Dũng 130 cm. Bạn cao nhất cao hơn bạn thấp nhất bao nhiêu xăng-ti-mét?",
    "options": [
      "8 cm",
      "7 cm",
      "3 cm",
      "5 cm"
    ],
    "correctIndex": 1,
    "hint": "Tìm bạn cao nhất (số lớn nhất) và bạn thấp nhất (số bé nhất), rồi trừ nhau.",
    "explanation": "Bước 1: Bạn cao nhất là Chi (135 cm); bạn thấp nhất là Bình (128 cm).\nBước 2: Hiệu chiều cao: 135 − 128 = 7 (cm).\nBước 3: Đáp số: Cao hơn 7 cm."
  },
  {
    "id": "G3_MATH_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thu thập, phân loại và đọc bảng số liệu thống kê",
    "category": "exam",
    "difficulty": "medium",
    "question": "Số bánh bán được tại một tiệm trong 3 buổi: Sáng 120 cái, Trưa 85 cái, Chiều 145 cái. Buổi chiều bán nhiều hơn buổi sáng bao nhiêu cái?",
    "options": [
      "15 cái",
      "25 cái",
      "60 cái",
      "35 cái"
    ],
    "correctIndex": 1,
    "hint": "Đọc đúng số liệu buổi chiều và buổi sáng rồi thực hiện phép trừ.",
    "explanation": "Bước 1: Số bánh buổi chiều: 145 cái; buổi sáng: 120 cái.\nBước 2: Hiệu số bánh: 145 − 120 = 25 (cái).\nBước 3: Đáp số: Nhiều hơn 25 cái bánh."
  },
  {
    "id": "G3_MATH_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thu thập, phân loại và đọc bảng số liệu thống kê",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong bảng số liệu 3 lớp quyên góp giấy vụn: 3A góp 24 kg, 3B góp 30 kg, cả 3 lớp 3A, 3B, 3C góp tổng cộng 82 kg. Lớp 3C góp được bao nhiêu ki-lô-gam?",
    "options": [
      "32 kg",
      "28 kg",
      "26 kg",
      "54 kg"
    ],
    "correctIndex": 1,
    "hint": "Cộng số giấy của 3A và 3B trước, rồi lấy tổng 82 trừ đi.",
    "explanation": "Bước 1: Tổng số giấy vụn của 3A và 3B: 24 + 30 = 54 (kg).\nBước 2: Số giấy vụn của lớp 3C: 82 − 54 = 28 (kg).\nBước 3: Đáp số: Lớp 3C góp được 28 kg."
  },
  {
    "id": "G3_MATH_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thu thập, phân loại và đọc bảng số liệu thống kê",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một cửa hàng thống kê số chai nước cam bán được trong 4 ngày liên tiếp: 18, 22, 26, 30 (chai). Nếu quy luật này tiếp tục, ngày thứ 5 cửa hàng sẽ bán được khoảng:",
    "options": [
      "32 chai",
      "34 chai",
      "36 chai",
      "40 chai"
    ],
    "correctIndex": 1,
    "hint": "Tìm mức tăng giữa hai ngày liên tiếp trong bảng.",
    "explanation": "Bước 1: Quan sát chênh lệch: 22 − 18 = 4; 26 − 22 = 4; 30 − 26 = 4.\nBước 2: Mỗi ngày cửa hàng bán tăng thêm 4 chai so với ngày trước.\nBước 3: Ngày thứ 5 dự đoán bán được: 30 + 4 = 34 (chai)."
  },
  {
    "id": "G3_MATH_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Khả năng xảy ra của một sự kiện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong hộp kín chỉ có 5 viên bi màu đỏ. Nhắm mắt lấy ngẫu nhiên 1 viên bi. Sự kiện \"lấy được viên bi màu đỏ\" là:",
    "options": [
      "Chưa đủ dữ liệu",
      "Chắc chắn xảy ra",
      "Có thể xảy ra",
      "Không thể xảy ra"
    ],
    "correctIndex": 1,
    "hint": "Trong hộp chỉ toàn bi đỏ, liệu có lấy ra màu khác được không?",
    "explanation": "Bước 1: Thành phần trong hộp: 100% là bi màu đỏ (không có màu khác).\nBước 2: Do đó dù lấy viên nào cũng đều là bi đỏ.\nBước 3: Vậy sự kiện \"lấy được viên bi màu đỏ\" là chắc chắn xảy ra."
  },
  {
    "id": "G3_MATH_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Khả năng xảy ra của một sự kiện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vẫn trong hộp chỉ có 5 viên bi đỏ, sự kiện \"lấy được 1 viên bi màu xanh\" là:",
    "options": [
      "Chắc chắn xảy ra",
      "Rất dễ xảy ra",
      "Có thể xảy ra",
      "Không thể xảy ra"
    ],
    "correctIndex": 3,
    "hint": "Trong hộp không hề có viên bi màu xanh nào.",
    "explanation": "Bước 1: Trong hộp hoàn toàn không chứa bi màu xanh.\nBước 2: Vì vậy không bao giờ có thể lấy được bi xanh.\nBước 3: Vậy sự kiện này là không thể xảy ra."
  },
  {
    "id": "G3_MATH_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Khả năng xảy ra của một sự kiện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong hộp có 3 quả bóng vàng và 2 quả bóng xanh. Lấy ngẫu nhiên 1 quả bóng. Sự kiện \"lấy được quả bóng xanh\" là:",
    "options": [
      "Chắc chắn xảy ra",
      "Không thể xảy ra",
      "Luôn luôn sai",
      "Có thể xảy ra"
    ],
    "correctIndex": 3,
    "hint": "Vì trong hộp có cả màu vàng lẫn màu xanh nên không chắc chắn, cũng không thể nói là không thể.",
    "explanation": "Bước 1: Hộp có cả hai loại bóng là vàng và xanh.\nBước 2: Ta có thể bốc trúng bóng xanh, nhưng cũng có thể bốc trúng bóng vàng.\nBước 3: Vậy sự kiện này là có thể xảy ra."
  },
  {
    "id": "G3_MATH_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Khả năng xảy ra của một sự kiện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi gieo một con xúc xắc 6 mặt (đánh số từ 1 đến 6), sự kiện \"xuất hiện mặt 7 chấm\" là:",
    "options": [
      "Có thể xảy ra",
      "Chắc chắn xảy ra",
      "Không thể xảy ra",
      "Thỉnh thoảng xảy ra"
    ],
    "correctIndex": 2,
    "hint": "Con xúc xắc bình thường chỉ có các mặt từ 1 đến 6 chấm.",
    "explanation": "Bước 1: Các mặt có thể xuất hiện là: 1, 2, 3, 4, 5, 6 chấm.\nBước 2: Không có mặt nào có 7 chấm.\nBước 3: Vậy sự kiện \"xuất hiện mặt 7 chấm\" là không thể xảy ra."
  },
  {
    "id": "G3_MATH_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Khả năng xảy ra của một sự kiện",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự kiện nào sau đây là CHẮC CHẮN xảy ra trong thực tế?",
    "options": [
      "Tung đồng xu sẽ ra mặt ngửa",
      "Sau ngày thứ Hai sẽ là ngày thứ Ba",
      "Ngày mai trời sẽ mưa to",
      "Hôm nay lớp sẽ kiểm tra toán"
    ],
    "correctIndex": 1,
    "hint": "Tìm sự kiện là quy luật bất biến, không phụ thuộc may rủi.",
    "explanation": "Bước 1: Trời mưa, mặt đồng xu và lịch kiểm tra đều chỉ \"có thể\" xảy ra.\nBước 2: Thứ tự các ngày trong tuần là cố định: thứ Hai xong luôn đến thứ Ba.\nBước 3: Vậy đáp án đúng là \"Sau ngày thứ Hai sẽ là ngày thứ Ba\"."
  },
  {
    "id": "G3_MATH_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Khả năng xảy ra của một sự kiện",
    "category": "application",
    "difficulty": "medium",
    "question": "Một túi đựng 4 thẻ số: 2, 4, 6, 8. An rút ngẫu nhiên 1 thẻ. Sự kiện \"An rút được thẻ mang số chẵn\" là:",
    "options": [
      "Chắc chắn xảy ra",
      "Có thể xảy ra",
      "Không thể xảy ra",
      "Chỉ xảy ra một nửa"
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra xem cả 4 số 2, 4, 6, 8 đều là số chẵn hay không.",
    "explanation": "Bước 1: Cả 4 tấm thẻ đều ghi số chẵn (2, 4, 6, 8).\nBước 2: Không có tấm thẻ nào ghi số lẻ trong túi.\nBước 3: Do đó An chắc chắn rút được thẻ mang số chẵn."
  },
  {
    "id": "G3_MATH_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Khả năng xảy ra của một sự kiện",
    "category": "application",
    "difficulty": "medium",
    "question": "An có 1 chiếc hộp gồm 6 bút chì màu xanh và 1 bút chì màu đỏ. Khi An nhắm mắt rút 1 chiếc bút, nhận xét nào đúng?",
    "options": [
      "Không thể rút được bút đỏ",
      "Có thể rút được bút xanh hoặc bút đỏ, nhưng khả năng bút xanh nhiều hơn",
      "Bút đỏ có khả năng được rút nhiều hơn",
      "Chắc chắn rút được bút xanh"
    ],
    "correctIndex": 1,
    "hint": "Vì vẫn có 1 bút đỏ nên vẫn \"có thể\" rút trúng; tuy nhiên bút xanh nhiều hơn hẳn.",
    "explanation": "Bước 1: Trong hộp có cả bút xanh (6 chiếc) và bút đỏ (1 chiếc).\nBước 2: Do có cả hai màu nên màu nào cũng có thể được rút ra.\nBước 3: Vì số bút xanh (6) > số bút đỏ (1) nên khả năng rút được bút xanh cao hơn."
  },
  {
    "id": "G3_MATH_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Khả năng xảy ra của một sự kiện",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong bình kín có 2 quả táo, 2 quả lê và 2 quả cam. Rút ngẫu nhiên 1 quả. Sự kiện nào KHÔNG THỂ xảy ra?",
    "options": [
      "Rút được quả chuối",
      "Rút được quả lê",
      "Rút được quả cam",
      "Rút được quả táo"
    ],
    "correctIndex": 0,
    "hint": "Tìm loại quả không có mặt trong bình.",
    "explanation": "Bước 1: Danh sách quả trong bình chỉ gồm: táo, lê, cam.\nBước 2: Không có quả chuối nào trong bình.\nBước 3: Vậy sự kiện \"rút được quả chuối\" không thể xảy ra."
  },
  {
    "id": "G3_MATH_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Khả năng xảy ra của một sự kiện",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Có 2 chiếc hộp: hộp A chứa 5 bi vàng; hộp B chứa 3 bi vàng và 2 bi tím. Nếu muốn CHẮC CHẮN lấy được bi vàng ngay lần đầu mà không nhìn, em phải chọn hộp nào?",
    "options": [
      "Hộp A",
      "Hộp nào cũng chắc chắn như nhau",
      "Hộp B",
      "Không hộp nào chắc chắn"
    ],
    "correctIndex": 0,
    "hint": "Chọn hộp không chứa viên bi khác màu nào.",
    "explanation": "Bước 1: Hộp B có lẫn bi tím nên vẫn có thể bốc nhầm bi tím.\nBước 2: Hộp A chỉ có duy nhất bi màu vàng.\nBước 3: Vậy muốn chắc chắn lấy được bi vàng, em phải chọn hộp A."
  },
  {
    "id": "G3_MATH_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Khả năng xảy ra của một sự kiện",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong hộp có 4 viên bi xanh và 3 viên bi vàng. Phải lấy ra ít nhất bao nhiêu viên bi (không nhìn vào hộp) để CHẮC CHẮN có ít nhất 1 viên bi vàng?",
    "options": [
      "2 viên bi",
      "3 viên bi",
      "5 viên bi",
      "4 viên bi"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ đến trường hợp kém may mắn nhất: lấy trúng hết toàn bộ bi xanh trước!",
    "explanation": "Bước 1: Trường hợp xấu nhất là em lấy liên tiếp trúng hết cả 4 viên bi xanh trước.\nBước 2: Đến viên tiếp theo (viên thứ 4 + 1 = 5), trong hộp chỉ còn bi vàng.\nBước 3: Vậy cần lấy ít nhất 5 viên bi để chắc chắn có ít nhất 1 viên bi vàng."
  },
  {
    "id": "G3_MATH_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp số học và giải toán",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kết quả của phép tính 35 420 + 24 580 là:",
    "options": [
      "59 900",
      "60 900",
      "59 000",
      "60 000"
    ],
    "correctIndex": 3,
    "hint": "Chú ý phần trăm và chục: 420 + 580 = 1 000.",
    "explanation": "Bước 1: Cộng phần trăm và chục: 420 + 580 = 1 000.\nBước 2: Cộng phần nghìn: 35 000 + 24 000 = 59 000.\nBước 3: Cộng hai kết quả: 59 000 + 1 000 = 60 000."
  },
  {
    "id": "G3_MATH_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp số học và giải toán",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số \"chín mươi lăm nghìn không trăm bảy mươi\" được viết là:",
    "options": [
      "95 007",
      "90 570",
      "95 700",
      "95 070"
    ],
    "correctIndex": 3,
    "hint": "Hàng chục nghìn 9, nghìn 5, trăm 0, chục 7, đơn vị 0.",
    "explanation": "Bước 1: Phân tích từng hàng: 9 chục nghìn, 5 nghìn, 0 trăm, 7 chục, 0 đơn vị.\nBước 2: Viết theo thứ tự từ trái sang phải: 95 070.\nBước 3: Vậy đáp án đúng là 95 070."
  },
  {
    "id": "G3_MATH_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp số học và giải toán",
    "category": "theory",
    "difficulty": "easy",
    "question": "Giá trị của biểu thức 420 ÷ 6 + 130 là:",
    "options": [
      "210",
      "190",
      "90",
      "200"
    ],
    "correctIndex": 3,
    "hint": "Thực hiện phép chia trước, rồi mới cộng với 130.",
    "explanation": "Bước 1: Tính phép chia trước: 420 ÷ 6 = 70.\nBước 2: Cộng tiếp với 130: 70 + 130 = 200.\nBước 3: Vậy giá trị biểu thức là 200."
  },
  {
    "id": "G3_MATH_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp số học và giải toán",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tìm số cần điền: ? × 7 = 63.",
    "options": [
      "6",
      "8",
      "7",
      "9"
    ],
    "correctIndex": 3,
    "hint": "Muốn tìm thừa số chưa biết, lấy tích chia cho thừa số đã biết.",
    "explanation": "Bước 1: Số cần tìm là thừa số chưa biết.\nBước 2: Áp dụng quy tắc: 63 ÷ 7 = 9.\nBước 3: Thử lại: 9 × 7 = 63 (đúng)."
  },
  {
    "id": "G3_MATH_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp số học và giải toán",
    "category": "application",
    "difficulty": "medium",
    "question": "1/8 của 96 kg gạo là:",
    "options": [
      "8 kg",
      "12 kg",
      "16 kg",
      "14 kg"
    ],
    "correctIndex": 1,
    "hint": "Lấy 96 chia cho 8.",
    "explanation": "Bước 1: Muốn tìm 1/8 của 96 kg, ta thực hiện phép chia 96 ÷ 8.\nBước 2: Chia lần lượt: 9 ÷ 8 = 1 (dư 1); hạ 6 → 16 ÷ 8 = 2.\nBước 3: Vậy kết quả là 12 kg gạo."
  },
  {
    "id": "G3_MATH_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp số học và giải toán",
    "category": "application",
    "difficulty": "medium",
    "question": "Mua 6 quyển truyện cùng loại hết 72 000 đồng. Hỏi mua 4 quyển truyện như thế hết bao nhiêu tiền?",
    "options": [
      "42 000 đồng",
      "54 000 đồng",
      "36 000 đồng",
      "48 000 đồng"
    ],
    "correctIndex": 3,
    "hint": "Tìm giá 1 quyển truyện trước, rồi nhân 4.",
    "explanation": "Bước 1: Giá 1 quyển truyện: 72 000 ÷ 6 = 12 000 (đồng).\nBước 2: Giá 4 quyển truyện: 12 000 × 4 = 48 000 (đồng).\nBước 3: Đáp số: 48 000 đồng."
  },
  {
    "id": "G3_MATH_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp số học và giải toán",
    "category": "application",
    "difficulty": "medium",
    "question": "Kết quả của phép tính 80 000 − 25 600 là:",
    "options": [
      "54 400",
      "53 400",
      "55 400",
      "64 400"
    ],
    "correctIndex": 0,
    "hint": "Trừ 25 000 trước, rồi trừ tiếp 600.",
    "explanation": "Bước 1: 80 000 − 25 000 = 55 000.\nBước 2: 55 000 − 600 = 54 400.\nBước 3: Thử lại: 54 400 + 25 600 = 80 000 (đúng)."
  },
  {
    "id": "G3_MATH_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp số học và giải toán",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tìm số bị chia biết số chia là 6, thương là 1 205 và số dư là 5.",
    "options": [
      "7 225",
      "7 230",
      "7 235",
      "7 245"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng: số bị chia = thương × số chia + số dư.",
    "explanation": "Bước 1: Tính 1 205 × 6 = 7 230.\nBước 2: Cộng thêm số dư: 7 230 + 5 = 7 235.\nBước 3: Vậy số bị chia cần tìm là 7 235."
  },
  {
    "id": "G3_MATH_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp số học và giải toán",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lớp 3A có 36 học sinh. Số học sinh giỏi chiếm 1/4 lớp, còn lại là học sinh khá và đạt. Hỏi số học sinh khá và đạt nhiều hơn số học sinh giỏi bao nhiêu bạn?",
    "options": [
      "9 bạn",
      "27 bạn",
      "18 bạn",
      "12 bạn"
    ],
    "correctIndex": 2,
    "hint": "Tìm số học sinh giỏi, số học sinh còn lại rồi lấy hiệu.",
    "explanation": "Bước 1: Số học sinh giỏi: 36 ÷ 4 = 9 (bạn).\nBước 2: Số học sinh khá và đạt: 36 − 9 = 27 (bạn).\nBước 3: Chênh lệch: 27 − 9 = 18 (bạn)."
  },
  {
    "id": "G3_MATH_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp số học và giải toán",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một đoàn xe gồm 5 xe chở hàng. 2 xe đầu mỗi xe chở 1 850 kg, 3 xe sau mỗi xe chở 1 200 kg. Cả đoàn xe chở được bao nhiêu ki-lô-gam hàng?",
    "options": [
      "7 100 kg",
      "6 300 kg",
      "7 300 kg",
      "3 050 kg"
    ],
    "correctIndex": 2,
    "hint": "Tính tổng khối lượng của 2 xe đầu và 3 xe sau rồi cộng lại.",
    "explanation": "Bước 1: 2 xe đầu chở được: 1 850 × 2 = 3 700 (kg).\nBước 2: 3 xe sau chở được: 1 200 × 3 = 3 600 (kg).\nBước 3: Tổng khối lượng cả đoàn xe: 3 700 + 3 600 = 7 300 (kg)."
  },
  {
    "id": "G3_MATH_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp hình học, đo lường và thống kê",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đổi đơn vị: 2 m 5 cm = ... cm.",
    "options": [
      "205 cm",
      "250 cm",
      "2 005 cm",
      "25 cm"
    ],
    "correctIndex": 0,
    "hint": "Đổi 2 m = 200 cm rồi cộng thêm 5 cm.",
    "explanation": "Bước 1: 1 m = 100 cm nên 2 m = 200 cm.\nBước 2: Cộng thêm 5 cm: 200 + 5 = 205 (cm).\nBước 3: Vậy 2 m 5 cm = 205 cm."
  },
  {
    "id": "G3_MATH_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp hình học, đo lường và thống kê",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một hình vuông có cạnh 9 cm. Chu vi và diện tích của hình vuông đó lần lượt là:",
    "options": [
      "36 cm và 81 cm²",
      "18 cm và 81 cm²",
      "81 cm và 36 cm²",
      "36 cm² và 81 cm"
    ],
    "correctIndex": 0,
    "hint": "Nhớ đúng thứ tự và đơn vị: chu vi (cm) = cạnh × 4; diện tích (cm²) = cạnh × cạnh.",
    "explanation": "Bước 1: Chu vi hình vuông: 9 × 4 = 36 (cm).\nBước 2: Diện tích hình vuông: 9 × 9 = 81 (cm²).\nBước 3: Vậy đáp án đúng là 36 cm và 81 cm²."
  },
  {
    "id": "G3_MATH_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp hình học, đo lường và thống kê",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồng hồ chỉ 10 giờ 50 phút nghĩa là:",
    "options": [
      "10 giờ kém 10 phút",
      "10 giờ rưỡi",
      "11 giờ kém 10 phút",
      "11 giờ kém 50 phút"
    ],
    "correctIndex": 2,
    "hint": "Tính số phút còn thiếu để đến 11 giờ đúng.",
    "explanation": "Bước 1: Số phút còn thiếu đến 11 giờ: 60 − 50 = 10 (phút).\nBước 2: Cách đọc giờ kém: giờ tiếp theo kém số phút còn thiếu.\nBước 3: Vậy 10 giờ 50 phút là 11 giờ kém 10 phút."
  },
  {
    "id": "G3_MATH_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp hình học, đo lường và thống kê",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong một khối hộp chữ nhật có số đỉnh, số cạnh, số mặt lần lượt là:",
    "options": [
      "8 đỉnh, 12 cạnh, 6 mặt",
      "4 đỉnh, 12 cạnh, 6 mặt",
      "6 đỉnh, 12 cạnh, 8 mặt",
      "8 đỉnh, 8 cạnh, 6 mặt"
    ],
    "correctIndex": 0,
    "hint": "Khối hộp chữ nhật và khối lập phương có cùng số đỉnh, cạnh và mặt.",
    "explanation": "Bước 1: Khối hộp chữ nhật có 4 đỉnh trên và 4 đỉnh dưới → 8 đỉnh.\nBước 2: Có 4 cạnh trên, 4 cạnh dưới và 4 cạnh đứng → 12 cạnh.\nBước 3: Có 2 mặt đáy và 4 mặt xung quanh → 6 mặt."
  },
  {
    "id": "G3_MATH_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp hình học, đo lường và thống kê",
    "category": "application",
    "difficulty": "medium",
    "question": "Đổi đơn vị: 4 kg 60 g = ... g.",
    "options": [
      "4 060 g",
      "4 600 g",
      "40 060 g",
      "460 g"
    ],
    "correctIndex": 0,
    "hint": "1 kg = 1 000 g; chú ý chữ số 0 ở hàng trăm.",
    "explanation": "Bước 1: Đổi 4 kg = 4 000 g.\nBước 2: Cộng thêm 60 g: 4 000 + 60 = 4 060 (g).\nBước 3: Vậy 4 kg 60 g = 4 060 g."
  },
  {
    "id": "G3_MATH_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp hình học, đo lường và thống kê",
    "category": "application",
    "difficulty": "medium",
    "question": "Mảnh đất hình chữ nhật có chiều dài 18 m và chiều rộng 12 m. Chu vi mảnh đất đó là:",
    "options": [
      "30 m",
      "216 m",
      "60 m",
      "48 m"
    ],
    "correctIndex": 2,
    "hint": "Lấy (dài + rộng) × 2.",
    "explanation": "Bước 1: Tính nửa chu vi: 18 + 12 = 30 (m).\nBước 2: Tính chu vi: 30 × 2 = 60 (m).\nBước 3: Đáp số: 60 m."
  },
  {
    "id": "G3_MATH_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp hình học, đo lường và thống kê",
    "category": "application",
    "difficulty": "medium",
    "question": "Bác bán hàng có 2 lít nước ép trái cây, đã rót đầy 5 chai nhỏ mỗi chai 250 ml. Trong bình còn lại bao nhiêu mi-li-lít nước ép?",
    "options": [
      "1 750 ml",
      "1 250 ml",
      "650 ml",
      "750 ml"
    ],
    "correctIndex": 3,
    "hint": "Đổi 2 lít = 2 000 ml, tính lượng nước trong 5 chai rồi trừ đi.",
    "explanation": "Bước 1: Đổi 2 lít = 2 000 ml.\nBước 2: Lượng nước ép trong 5 chai: 250 × 5 = 1 250 (ml).\nBước 3: Lượng còn lại trong bình: 2 000 − 1 250 = 750 (ml)."
  },
  {
    "id": "G3_MATH_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp hình học, đo lường và thống kê",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một tờ 100 000 đồng đủ để mua 2 quyển sách giá 38 000 đồng mỗi quyển và nhận lại bao nhiêu tiền thừa?",
    "options": [
      "28 000 đồng",
      "62 000 đồng",
      "34 000 đồng",
      "24 000 đồng"
    ],
    "correctIndex": 3,
    "hint": "Tính tổng tiền 2 quyển sách trước, rồi lấy 100 000 trừ đi.",
    "explanation": "Bước 1: Tiền mua 2 quyển sách: 38 000 × 2 = 76 000 (đồng).\nBước 2: Tiền thừa nhận lại: 100 000 − 76 000 = 24 000 (đồng).\nBước 3: Đáp số: 24 000 đồng."
  },
  {
    "id": "G3_MATH_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp hình học, đo lường và thống kê",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một hình chữ nhật có chu vi 36 cm và chiều dài 11 cm. Diện tích của hình chữ nhật đó là:",
    "options": [
      "77 cm²",
      "99 cm²",
      "66 cm²",
      "275 cm²"
    ],
    "correctIndex": 0,
    "hint": "Tìm nửa chu vi, suy ra chiều rộng, rồi lấy dài × rộng.",
    "explanation": "Bước 1: Nửa chu vi hình chữ nhật: 36 ÷ 2 = 18 (cm).\nBước 2: Chiều rộng hình chữ nhật: 18 − 11 = 7 (cm).\nBước 3: Diện tích hình chữ nhật: 11 × 7 = 77 (cm²)."
  },
  {
    "id": "G3_MATH_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp hình học, đo lường và thống kê",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong hộp có 3 bi trắng và 3 bi đen. Bé lấy ngẫu nhiên 1 viên bi. Nếu bé không nhìn và lấy thêm đến tổng cộng 4 viên bi, sự kiện \"có cả bi trắng và bi đen\" là:",
    "options": [
      "Cần lấy thêm 2 viên nữa",
      "Không thể xảy ra",
      "Có thể xảy ra",
      "Chắc chắn xảy ra"
    ],
    "correctIndex": 3,
    "hint": "Mỗi màu chỉ có 3 viên mà bé lấy tới 4 viên bi!",
    "explanation": "Bước 1: Mỗi màu chỉ có tối đa 3 viên bi (3 trắng, 3 đen).\nBước 2: Khi lấy 4 viên, dù cả 3 viên đầu cùng một màu thì viên thứ 4 bắt buộc phải khác màu.\nBước 3: Vậy sự kiện \"có cả bi trắng và bi đen\" chắc chắn xảy ra."
  }
];

export const getQuestionsByWeekMath3 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_MATH3.filter(q => q.week === num);
};

export const getFilteredQuestionsMath3 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_MATH3];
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
