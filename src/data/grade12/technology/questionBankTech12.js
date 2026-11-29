// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH CÔNG NGHỆ 12 LỚP 12
// CHUẨN ĐỀ THI TỐT NGHIỆP THPT 2026 (GDPT MỚI)
// DÀNH CHO HỌC SINH NGUYỄN NHẬT MINH (TRƯỜNG PTTH NGÔ GIA TỰ)
// 35 TUẦN - 350 BÀI TẬP CỤ THỂ, BÀI TOÁN TÍNH TOÁN, CÔNG THỨC & LỜI GIẢI CHI TIẾT

export const STAGES_TECH12 = [
  {
    "id": 1,
    "title": "Chặng 1: Hệ Thống Điện Ba Pha & Máy Biến Áp",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Mạch điện 3 pha, nối sao/tam giác, máy biến áp và động cơ không đồng bộ",
    "icon": "BookOpen",
    "color": "from-lime-600 to-emerald-700"
  },
  {
    "id": 2,
    "title": "Chặng 2: Mạng Điện Hạ Áp & An Toàn Sử Dụng Điện",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Thiết bị đóng cắt (Aptomat, rơle), chống giật và tiết kiệm điện năng",
    "icon": "Compass",
    "color": "from-amber-600 to-orange-700"
  },
  {
    "id": 3,
    "title": "Chặng 3: Kĩ Thuật Điện Tử & Vi Điều Khiển Ứng Dụng",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Linh kiện bán dẫn, mạch chỉnh lưu, khuếch đại và cảm biến IoT",
    "icon": "Award",
    "color": "from-blue-600 to-indigo-700"
  },
  {
    "id": 4,
    "title": "Chặng 4: Năng Lượng Tái Tạo & Luyện Đề Tốt Nghiệp 2026",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Điện mặt trời, điện gió và luyện đề thi Công nghệ Quốc gia",
    "icon": "GraduationCap",
    "color": "from-purple-600 to-pink-600"
  }
];

export const TOPIC_CATEGORIES_TECH12 = [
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
    "name": "Đề Thi Tốt Nghiệp THPT",
    "color": "bg-amber-100 text-amber-800"
  }
];

export const WEEKS_METADATA_TECH12 = {
  "1": {
    "title": "Hệ thống điện quốc gia",
    "stageId": 1,
    "category": "theory",
    "desc": "Nguồn điện, truyền tải, phân phối, các cấp điện áp và vai trò của trạm biến áp trong hệ thống điện quốc gia"
  },
  "2": {
    "title": "Mạch điện xoay chiều một pha",
    "stageId": 1,
    "category": "application",
    "desc": "Giá trị hiệu dụng, tần số, chu kì, công suất P-Q-S và hệ số công suất cosφ"
  },
  "3": {
    "title": "Mạch ba pha nối hình sao",
    "stageId": 1,
    "category": "application",
    "desc": "Nguồn ba pha, điện áp pha - điện áp dây, quan hệ Ud = √3.Up, tải nối sao"
  },
  "4": {
    "title": "Mạch ba pha nối tam giác và công suất",
    "stageId": 1,
    "category": "application",
    "desc": "Tải nối tam giác, quan hệ Id = √3.Ip, công thức P = √3.Ud.Id.cosφ"
  },
  "5": {
    "title": "Tải không đối xứng và dây trung tính",
    "stageId": 1,
    "category": "advanced",
    "desc": "Mạng ba pha bốn dây, vai trò dây trung tính, đấu tải một pha vào mạng ba pha"
  },
  "6": {
    "title": "Máy biến áp một pha",
    "stageId": 1,
    "category": "theory",
    "desc": "Cấu tạo, nguyên lí, tỉ số biến áp k = U1/U2 = N1/N2 = I2/I1, hiệu suất"
  },
  "7": {
    "title": "Máy biến áp ba pha",
    "stageId": 1,
    "category": "application",
    "desc": "Tổ nối dây Y/Δ, tính điện áp dòng điện dây và pha, công suất định mức, máy biến áp tự ngẫu"
  },
  "8": {
    "title": "Động cơ không đồng bộ ba pha",
    "stageId": 1,
    "category": "application",
    "desc": "Cấu tạo, nguyên lí, tốc độ đồng bộ n1 = 60f/p, hệ số trượt, đấu sao - tam giác"
  },
  "9": {
    "title": "Ôn tập chặng 1",
    "stageId": 1,
    "category": "exam",
    "desc": "Tổng hợp hệ thống điện, mạch ba pha, máy biến áp và động cơ không đồng bộ"
  },
  "10": {
    "title": "Khí cụ điện bảo vệ",
    "stageId": 2,
    "category": "theory",
    "desc": "Cầu chì, aptomat, rơle nhiệt: chức năng, thông số định mức và cách chọn"
  },
  "11": {
    "title": "Khí cụ điện đóng cắt và điều khiển",
    "stageId": 2,
    "category": "theory",
    "desc": "Công tắc, cầu dao, ổ cắm, nút nhấn, rơle, contactor (khởi động từ) và mạch điều khiển động cơ"
  },
  "12": {
    "title": "Mạng điện trong nhà",
    "stageId": 2,
    "category": "application",
    "desc": "Sơ đồ nguyên lí - sơ đồ lắp đặt, chọn dây dẫn, aptomat và thiết bị cho mạng điện sinh hoạt"
  },
  "13": {
    "title": "Thiết bị điện gia dụng",
    "stageId": 2,
    "category": "application",
    "desc": "Bàn là, bếp điện, nồi cơm, quạt, máy giặt: thông số, điện năng tiêu thụ A = P.t"
  },
  "14": {
    "title": "Điều hòa, tủ lạnh và tiền điện",
    "stageId": 2,
    "category": "application",
    "desc": "Công suất lạnh BTU, nhãn năng lượng, tính tiền điện theo bậc thang"
  },
  "15": {
    "title": "An toàn điện",
    "stageId": 2,
    "category": "theory",
    "desc": "Tác hại dòng điện qua cơ thể, điện áp an toàn, nối đất, nối không, RCD"
  },
  "16": {
    "title": "Sơ cứu và phòng tránh tai nạn điện",
    "stageId": 2,
    "category": "application",
    "desc": "Cách sơ cứu người bị điện giật, dụng cụ bảo hộ, quy tắc an toàn khi sửa chữa, phòng cháy do điện"
  },
  "17": {
    "title": "Tiết kiệm điện năng",
    "stageId": 2,
    "category": "advanced",
    "desc": "Biện pháp tiết kiệm điện, so sánh đèn LED - đèn sợi đốt, tính điện năng và tiền tiết kiệm"
  },
  "18": {
    "title": "Ôn tập chặng 2",
    "stageId": 2,
    "category": "exam",
    "desc": "Tổng hợp khí cụ điện, mạng điện trong nhà, thiết bị gia dụng, an toàn và tiết kiệm điện"
  },
  "19": {
    "title": "Điện trở, tụ điện, cuộn cảm",
    "stageId": 3,
    "category": "application",
    "desc": "Linh kiện thụ động: vạch màu điện trở, ghép nối tiếp - song song, dung kháng, cảm kháng"
  },
  "20": {
    "title": "Điốt bán dẫn và LED",
    "stageId": 3,
    "category": "application",
    "desc": "Tiếp giáp p-n, phân cực thuận - ngược, điốt ổn áp, tính điện trở hạn dòng cho LED"
  },
  "21": {
    "title": "Tranzito lưỡng cực BJT",
    "stageId": 3,
    "category": "application",
    "desc": "Cấu tạo n-p-n / p-n-p, chế độ khuếch đại - khóa, hệ số β, IC = β.IB"
  },
  "22": {
    "title": "Thyristor, triac, IC và linh kiện quang điện tử",
    "stageId": 3,
    "category": "theory",
    "desc": "Thyristor, triac, diac, IC tuyến tính - số, quang điện trở, photodiode, optocoupler"
  },
  "23": {
    "title": "Mạch chỉnh lưu",
    "stageId": 3,
    "category": "application",
    "desc": "Chỉnh lưu nửa chu kì, hai nửa chu kì, cầu điốt; giá trị trung bình, tụ lọc, điện áp ngược"
  },
  "24": {
    "title": "Mạch nguồn một chiều và ổn áp",
    "stageId": 3,
    "category": "advanced",
    "desc": "Sơ đồ khối nguồn một chiều, ổn áp bằng điốt zener và IC 78xx, tính toán nguồn"
  },
  "25": {
    "title": "Mạch khuếch đại",
    "stageId": 3,
    "category": "application",
    "desc": "Khuếch đại tranzito mắc E chung, khuếch đại thuật toán (op-amp) đảo và không đảo"
  },
  "26": {
    "title": "Mạch tạo xung và mạch logic",
    "stageId": 3,
    "category": "advanced",
    "desc": "IC 555, mạch dao động đa hài, cổng logic cơ bản AND, OR, NOT, NAND, NOR, XOR"
  },
  "27": {
    "title": "Cảm biến, vi điều khiển và IoT",
    "stageId": 3,
    "category": "advanced",
    "desc": "Cảm biến nhiệt - quang - khoảng cách, vi điều khiển Arduino, ADC, PWM, khái niệm IoT; ôn tập chặng 3"
  },
  "28": {
    "title": "Tổng quan năng lượng tái tạo",
    "stageId": 4,
    "category": "theory",
    "desc": "Khái niệm, phân loại, ưu nhược điểm các nguồn năng lượng tái tạo và tình hình ở Việt Nam"
  },
  "29": {
    "title": "Điện mặt trời",
    "stageId": 4,
    "category": "application",
    "desc": "Pin quang điện, công suất đỉnh Wp, hiệu suất, sản lượng điện, hệ thống điện mặt trời độc lập và hòa lưới"
  },
  "30": {
    "title": "Điện gió, thủy điện và các nguồn khác",
    "stageId": 4,
    "category": "application",
    "desc": "Công suất gió P = ½.ρ.A.v³, công suất thủy điện P = ρ.g.Q.H.η, sinh khối, địa nhiệt"
  },
  "31": {
    "title": "Truyền tải điện và lưới điện thông minh",
    "stageId": 4,
    "category": "advanced",
    "desc": "Tổn hao ΔP = I²R, nâng điện áp truyền tải, hệ số công suất, lưới điện thông minh"
  },
  "32": {
    "title": "Luyện đề 1: Điện ba pha và khí cụ điện",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề tổng hợp hệ thống điện, mạch ba pha, máy biến áp, động cơ, khí cụ điện bảo vệ"
  },
  "33": {
    "title": "Luyện đề 2: Linh kiện và mạch điện tử",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề tổng hợp linh kiện bán dẫn, chỉnh lưu, nguồn, khuếch đại, mạch xung, logic, cảm biến"
  },
  "34": {
    "title": "Luyện đề 3: An toàn, tiết kiệm điện và năng lượng tái tạo",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề tổng hợp an toàn điện, thiết bị gia dụng, tiết kiệm điện, năng lượng tái tạo và truyền tải điện"
  },
  "35": {
    "title": "Đề thi thử tốt nghiệp THPT 2026",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề tổng hợp toàn bộ chương trình Công nghệ 12 hướng Công nghiệp theo cấu trúc đề thi tốt nghiệp"
  }
};

export const QUESTION_BANK_TECH12 = [
  {
    "id": "T12_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thống điện quốc gia",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hệ thống điện quốc gia bao gồm những thành phần chính nào?",
    "options": [
      "Chỉ gồm các nhà máy điện và máy phát điện",
      "Chỉ gồm đường dây tải điện và trạm biến áp",
      "Nhà máy điện, ắc quy và pin dự phòng",
      "Nguồn điện, lưới điện (truyền tải và phân phối) và các hộ tiêu thụ điện"
    ],
    "correctIndex": 3,
    "hint": "Điện đi từ nơi sản xuất, qua mạng dẫn điện, đến nơi sử dụng: hãy nêu đủ ba khâu này.",
    "explanation": "1) Hệ thống điện quốc gia là tập hợp các phần tử có liên quan chặt chẽ với nhau: nguồn điện, lưới điện và các hộ tiêu thụ điện (phụ tải).\n2) Nguồn điện gồm các nhà máy nhiệt điện, thủy điện, điện gió, điện mặt trời... Lưới điện gồm trạm biến áp và đường dây truyền tải, phân phối. Hộ tiêu thụ gồm công nghiệp, nông nghiệp, dịch vụ, sinh hoạt.\n3) Các phương án còn lại chỉ nêu được một hoặc hai khâu nên thiếu, không phải toàn bộ hệ thống."
  },
  {
    "id": "T12_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thống điện quốc gia",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tần số của dòng điện xoay chiều trong lưới điện quốc gia Việt Nam là bao nhiêu?",
    "options": [
      "50 Hz",
      "100 Hz",
      "220 Hz",
      "60 Hz"
    ],
    "correctIndex": 0,
    "hint": "Đây là tần số quy định cho điện sinh hoạt ở Việt Nam, ứng với chu kì 0,02 s.",
    "explanation": "Lưới điện Việt Nam dùng tần số tiêu chuẩn f = 50 Hz, tương ứng chu kì T = 1/f = 0,02 s.\n60 Hz là tần số của lưới điện Mỹ, Canada... nên dễ bị nhầm. 100 Hz là tần số gợn sóng sau chỉnh lưu toàn kì từ lưới 50 Hz, còn 220 V là điện áp chứ không phải tần số.\nMẹo nhớ: thiết bị gia dụng Việt Nam ghi 220 V - 50 Hz."
  },
  {
    "id": "T12_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thống điện quốc gia",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trạm biến áp đặt ngay cạnh nhà máy điện có nhiệm vụ chính là gì?",
    "options": [
      "Tăng điện áp để truyền tải điện đi xa với tổn hao nhỏ",
      "Tăng dòng điện để truyền tải được công suất lớn",
      "Giảm điện áp để cấp cho nhà máy tự dùng",
      "Chuyển dòng điện xoay chiều thành một chiều"
    ],
    "correctIndex": 0,
    "hint": "Công suất không đổi, điện áp tăng thì dòng điện trên đường dây thay đổi thế nào và tổn hao I²R ra sao?",
    "explanation": "1) Máy phát điện thường phát ở điện áp 6 - 22 kV, chưa đủ cao để truyền đi xa.\n2) Trạm tăng áp nâng lên 110, 220 hoặc 500 kV. Với công suất P không đổi, điện áp U tăng thì dòng I = P/U giảm, tổn hao ΔP = I²R giảm theo bình phương.\n3) Phương án 'tăng dòng điện' làm tổn hao tăng nên sai; biến áp không biến đổi xoay chiều thành một chiều (đó là việc của mạch chỉnh lưu)."
  },
  {
    "id": "T12_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thống điện quốc gia",
    "category": "theory",
    "difficulty": "medium",
    "question": "Theo cách phân loại cấp điện áp thường dùng (hạ áp ≤ 1 kV, trung áp 1 - 35 kV, cao áp 35 - 220 kV, siêu cao áp > 220 kV), điện áp 110 kV thuộc cấp nào?",
    "options": [
      "Cao áp",
      "Hạ áp",
      "Trung áp",
      "Siêu cao áp"
    ],
    "correctIndex": 0,
    "hint": "So sánh 110 kV với các khoảng giá trị của từng cấp.",
    "explanation": "1) 110 kV nằm trong khoảng 35 kV đến 220 kV nên thuộc cấp cao áp.\n2) Trung áp là khoảng 1 - 35 kV (ví dụ lưới phân phối 22 kV). Siêu cao áp là trên 220 kV (ví dụ đường dây 500 kV). Hạ áp là từ 1 kV trở xuống (ví dụ 380/220 V trong sinh hoạt).\nLưu ý các cấp điện áp phổ biến của lưới truyền tải Việt Nam: 110 kV, 220 kV, 500 kV."
  },
  {
    "id": "T12_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thống điện quốc gia",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đường dây tải điện 500 kV Bắc - Nam thuộc cấp điện áp nào và có vai trò gì?",
    "options": [
      "Hạ áp, cấp điện cho các thiết bị gia dụng",
      "Trung áp, phân phối điện trong khu dân cư",
      "Cao áp, cấp điện trực tiếp cho hộ gia đình",
      "Siêu cao áp, liên kết các miền để truyền tải công suất lớn đi xa"
    ],
    "correctIndex": 3,
    "hint": "500 kV lớn hơn 220 kV; đường dây này nối các miền của đất nước.",
    "explanation": "1) 500 kV lớn hơn 220 kV nên thuộc cấp siêu cao áp.\n2) Đường dây 500 kV là trục xương sống của lưới truyền tải, nối miền Bắc - Trung - Nam, giúp truyền tải công suất lớn, điều hòa nguồn điện giữa các miền và nâng cao độ tin cậy của hệ thống.\n3) Điện cấp trực tiếp cho hộ gia đình là điện hạ áp 380/220 V sau nhiều lần hạ áp, nên các phương án còn lại sai."
  },
  {
    "id": "T12_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thống điện quốc gia",
    "category": "theory",
    "difficulty": "medium",
    "question": "Lưới điện hạ áp ba pha bốn dây dùng cho sinh hoạt ở Việt Nam có điện áp dây và điện áp pha lần lượt là:",
    "options": [
      "380 V và 220 V",
      "380 V và 110 V",
      "220 V và 127 V",
      "220 V và 380 V"
    ],
    "correctIndex": 0,
    "hint": "Điện áp dây luôn lớn hơn điện áp pha √3 lần.",
    "explanation": "Lưới hạ áp 0,4 kV (ba pha bốn dây) có điện áp dây Ud = 380 V, điện áp pha Up = 220 V. Kiểm tra: Ud = √3.Up = 1,732 × 220 ≈ 380 V.\nCặp '220 V và 380 V' bị đảo thứ tự nên sai; cặp 220 V - 127 V ứng với lưới cũ 220/127 V; 380 V - 110 V không thỏa Ud = √3.Up.\nGia đình dùng một pha nên lấy điện áp 220 V giữa một dây pha và dây trung tính."
  },
  {
    "id": "T12_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thống điện quốc gia",
    "category": "theory",
    "difficulty": "medium",
    "question": "Loại nhà máy điện nào sau đây KHÔNG thuộc nhóm sử dụng năng lượng tái tạo?",
    "options": [
      "Nhiệt điện đốt than",
      "Điện gió",
      "Thủy điện",
      "Điện mặt trời"
    ],
    "correctIndex": 0,
    "hint": "Năng lượng tái tạo là loại có thể tự bổ sung liên tục trong tự nhiên, không bị cạn kiệt.",
    "explanation": "1) Than đá là nhiên liệu hóa thạch, hình thành qua hàng triệu năm, dùng hết thì không tái tạo kịp nên nhiệt điện than không phải năng lượng tái tạo, đồng thời thải nhiều CO₂.\n2) Mặt trời, gió, dòng nước đều là nguồn liên tục được bổ sung trong tự nhiên nên điện mặt trời, điện gió, thủy điện thuộc nhóm năng lượng tái tạo."
  },
  {
    "id": "T12_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thống điện quốc gia",
    "category": "application",
    "difficulty": "hard",
    "question": "Với cùng công suất truyền tải, cùng đường dây và cùng hệ số công suất, nếu nâng điện áp truyền tải lên 10 lần thì công suất hao phí trên đường dây thay đổi thế nào?",
    "options": [
      "Tăng 100 lần",
      "Giảm 100 lần",
      "Giảm 10 lần",
      "Giảm 1000 lần"
    ],
    "correctIndex": 1,
    "hint": "Công thức ΔP = P²R/(U²cos²φ): ΔP tỉ lệ với 1/U².",
    "explanation": "1) Dòng điện trên dây I = P/(U.cosφ).\n2) Hao phí ΔP = I².R = P².R/(U².cos²φ), nghĩa là ΔP tỉ lệ nghịch với U².\n3) U tăng 10 lần thì ΔP giảm 10² = 100 lần.\nNhầm lẫn thường gặp: cho rằng ΔP tỉ lệ nghịch với U (giảm 10 lần) vì quên rằng dòng điện bị bình phương trong công thức I²R."
  },
  {
    "id": "T12_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thống điện quốc gia",
    "category": "theory",
    "difficulty": "hard",
    "question": "Trình tự đúng của quá trình đưa điện từ nhà máy đến hộ gia đình là:",
    "options": [
      "Nhà máy → trạm tăng áp → trạm hạ áp phân phối → đường dây truyền tải → hộ tiêu thụ",
      "Nhà máy → trạm hạ áp → đường dây truyền tải → trạm tăng áp → hộ tiêu thụ",
      "Nhà máy → đường dây phân phối → trạm tăng áp → đường dây truyền tải → hộ tiêu thụ",
      "Nhà máy → trạm tăng áp → đường dây truyền tải → trạm hạ áp trung gian → lưới phân phối trung áp → trạm hạ áp phân phối → hộ tiêu thụ"
    ],
    "correctIndex": 3,
    "hint": "Điện áp phải tăng cao trước khi đi xa, rồi hạ dần từng cấp khi đến gần nơi dùng.",
    "explanation": "Điện áp máy phát (6 - 22 kV) được trạm tăng áp nâng lên 110 - 220 - 500 kV để truyền tải đi xa. Gần nơi tiêu thụ, trạm hạ áp trung gian hạ xuống trung áp (ví dụ 22 kV) cấp cho lưới phân phối, cuối cùng trạm hạ áp phân phối (22/0,4 kV) hạ xuống 380/220 V cấp cho hộ dùng điện.\nCác thứ tự khác sai vì hạ áp trước khi truyền tải xa sẽ gây tổn hao rất lớn, hoặc đặt trạm phân phối trước đường dây truyền tải là phi logic."
  },
  {
    "id": "T12_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ thống điện quốc gia",
    "category": "application",
    "difficulty": "hard",
    "question": "Truyền tải điện một pha công suất 10 MW (cosφ = 1) bằng đường dây có điện trở tổng cộng 4 Ω ở điện áp 100 kV. Công suất hao phí trên đường dây là:",
    "options": [
      "4 kW",
      "4 MW",
      "400 kW",
      "40 kW"
    ],
    "correctIndex": 3,
    "hint": "Tính I = P/U trước, sau đó ΔP = I²R.",
    "explanation": "1) Dòng điện: I = P/U = 10 × 10⁶ / (100 × 10³) = 100 A.\n2) Hao phí: ΔP = I².R = 100² × 4 = 40 000 W = 40 kW.\n3) Tỉ lệ hao phí = 40 kW / 10 000 kW = 0,4%.\nNếu nhầm điện áp là 10 kV thì I = 1000 A, ΔP = 4 MW; nếu nhầm đơn vị sẽ ra 4 kW hoặc 400 kW. Luôn đổi MW, kV về W, V trước khi tính."
  },
  {
    "id": "T12_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch điện xoay chiều một pha",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi nói điện áp ở ổ cắm điện gia đình là 220 V, đó là giá trị nào của điện áp xoay chiều?",
    "options": [
      "Giá trị cực đại",
      "Giá trị hiệu dụng",
      "Giá trị tức thời",
      "Giá trị trung bình trong một chu kì"
    ],
    "correctIndex": 1,
    "hint": "Các thiết bị đo và nhãn thiết bị đều dùng giá trị tương đương với dòng một chiều về tác dụng nhiệt.",
    "explanation": "Giá trị hiệu dụng là giá trị của dòng (hoặc điện áp) một chiều gây ra cùng tác dụng nhiệt như dòng xoay chiều. Vôn kế, ampe kế xoay chiều và nhãn thiết bị đều thể hiện giá trị hiệu dụng.\nGiá trị cực đại của lưới 220 V là 220√2 ≈ 311 V. Giá trị trung bình trong một chu kì của dòng điện xoay chiều hình sin bằng 0, nên không dùng để mô tả.\nVì vậy 220 V là giá trị hiệu dụng."
  },
  {
    "id": "T12_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch điện xoay chiều một pha",
    "category": "application",
    "difficulty": "easy",
    "question": "Dòng điện xoay chiều tần số 50 Hz có chu kì bằng bao nhiêu?",
    "options": [
      "0,2 s",
      "0,05 s",
      "50 s",
      "0,02 s"
    ],
    "correctIndex": 3,
    "hint": "Chu kì và tần số là hai đại lượng nghịch đảo của nhau: T = 1/f.",
    "explanation": "1) Công thức: T = 1/f.\n2) Thay số: T = 1/50 = 0,02 s = 20 ms.\nNhư vậy trong mỗi giây dòng điện lặp lại 50 chu kì, mỗi chu kì đổi chiều 2 lần nên có 100 lần đổi chiều trong 1 giây. Đáp án 0,2 s sai do chia nhầm 1/5; 0,05 s sai do nhầm 1/20; 50 s là giá trị của tần số, không phải chu kì."
  },
  {
    "id": "T12_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch điện xoay chiều một pha",
    "category": "application",
    "difficulty": "easy",
    "question": "Điện áp hiệu dụng của lưới điện là 220 V thì giá trị cực đại (biên độ) của điện áp xấp xỉ bằng:",
    "options": [
      "220 V",
      "440 V",
      "155 V",
      "311 V"
    ],
    "correctIndex": 3,
    "hint": "Với đại lượng hình sin: giá trị cực đại = giá trị hiệu dụng × √2.",
    "explanation": "1) Công thức: U₀ = U√2.\n2) Thay số: U₀ = 220 × 1,414 ≈ 311 V.\nPhương án 155 V là kết quả khi chia cho √2 (U/√2 = 155,6) - sai chiều tính. 440 V là gấp đôi, vô căn cứ. 220 V là giá trị hiệu dụng chứ không phải cực đại.\nNhờ vậy tụ điện dùng trong mạch 220 V phải chịu điện áp tối thiểu hơn 311 V."
  },
  {
    "id": "T12_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch điện xoay chiều một pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Điện áp tức thời hai đầu một đoạn mạch là u = 311cos(100πt) V. Tần số của điện áp này là:",
    "options": [
      "100π Hz",
      "311 Hz",
      "50 Hz",
      "100 Hz"
    ],
    "correctIndex": 2,
    "hint": "Tần số góc ω = 2πf.",
    "explanation": "1) Từ biểu thức u = U₀cos(ωt) suy ra ω = 100π rad/s.\n2) Công thức: f = ω/(2π) = 100π/(2π) = 50 Hz.\n3) Giá trị hiệu dụng U = 311/√2 ≈ 220 V.\nLỗi thường gặp: lấy f = 100 Hz do bỏ quên hệ số π, hoặc lấy ω = 100π làm tần số. 311 là biên độ chứ không phải tần số."
  },
  {
    "id": "T12_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch điện xoay chiều một pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Bàn là điện (tải thuần trở) khi làm việc ở điện áp 220 V có dòng điện 5 A. Công suất tiêu thụ của bàn là bằng:",
    "options": [
      "1100 W",
      "44 W",
      "1100 var",
      "220 W"
    ],
    "correctIndex": 0,
    "hint": "Tải thuần trở có cosφ = 1, P = U.I.cosφ.",
    "explanation": "1) Tải thuần trở nên u và i cùng pha, cosφ = 1.\n2) Công thức: P = U.I.cosφ = 220 × 5 × 1 = 1100 W.\n3) Phương án 44 W là kết quả U/I = 44 (đó là điện trở 44 Ω chứ không phải công suất). 220 W là giá trị điện áp. Công suất của bàn là là công suất tác dụng (đơn vị W), không phải công suất phản kháng."
  },
  {
    "id": "T12_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch điện xoay chiều một pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Một động cơ điện một pha làm việc ở 220 V, 5 A, hệ số công suất cosφ = 0,8. Công suất phản kháng Q của động cơ là:",
    "options": [
      "880 var",
      "550 var",
      "660 var",
      "1100 var"
    ],
    "correctIndex": 2,
    "hint": "Q = U.I.sinφ với sinφ = √(1 - cos²φ).",
    "explanation": "1) Công suất biểu kiến: S = U.I = 220 × 5 = 1100 VA.\n2) cosφ = 0,8 nên sinφ = √(1 - 0,64) = 0,6.\n3) Q = U.I.sinφ = 1100 × 0,6 = 660 var.\nKiểm tra: S² = P² + Q² → P = 1100 × 0,8 = 880 W; 880² + 660² = 774400 + 435600 = 1 210 000 = 1100². Đáp án 880 là công suất tác dụng P; 1100 là S."
  },
  {
    "id": "T12_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch điện xoay chiều một pha",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cặp đơn vị nào sau đây ghép đúng cho công suất tác dụng P, công suất phản kháng Q và công suất biểu kiến S?",
    "options": [
      "P: var; Q: VA; S: W",
      "P: W; Q: var; S: VA",
      "P: VA; Q: W; S: var",
      "P: W; Q: VA; S: var"
    ],
    "correctIndex": 1,
    "hint": "Công suất tác dụng sinh công ra nhiệt, cơ năng nên dùng đơn vị oát.",
    "explanation": "Công suất tác dụng P = U.I.cosφ có đơn vị oát (W); công suất phản kháng Q = U.I.sinφ có đơn vị vôn-ampe phản kháng (var); công suất biểu kiến S = U.I có đơn vị vôn-ampe (VA).\nQuan hệ: S² = P² + Q², cosφ = P/S.\nCác phương án khác hoán đổi đơn vị nên sai. Mẹo nhớ: W cho công thực, var cho công 'qua lại' không sinh ra công, VA là tổng 'bề ngoài'."
  },
  {
    "id": "T12_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch điện xoay chiều một pha",
    "category": "application",
    "difficulty": "hard",
    "question": "Một tải một pha có công suất tác dụng 2,2 kW, hệ số công suất cosφ = 0,8, nối vào điện áp 220 V. Dòng điện chạy qua tải là:",
    "options": [
      "15,6 A",
      "10 A",
      "8 A",
      "12,5 A"
    ],
    "correctIndex": 3,
    "hint": "Từ P = U.I.cosφ suy ra I = P/(U.cosφ).",
    "explanation": "1) Công thức: I = P/(U.cosφ).\n2) Thay số: I = 2200/(220 × 0,8) = 2200/176 = 12,5 A.\n3) Nếu cosφ = 1 thì I = 10 A: đây là kết quả khi quên hệ số công suất. 8 A sai do nhân thêm cosφ thay vì chia. 15,6 A sai do chia cho cos²φ (2200/(220 × 0,64)).\nHệ số cosφ nhỏ làm dòng điện tăng, gây tổn hao và sụt áp lớn hơn."
  },
  {
    "id": "T12_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch điện xoay chiều một pha",
    "category": "application",
    "difficulty": "hard",
    "question": "Một tải có công suất tác dụng P và điện áp U không đổi. Khi nâng hệ số công suất từ 0,7 lên 0,95 thì dòng điện chạy trên đường dây giảm khoảng bao nhiêu phần trăm?",
    "options": [
      "Khoảng 26%",
      "Khoảng 36%",
      "Khoảng 70%",
      "Khoảng 5%"
    ],
    "correctIndex": 0,
    "hint": "I = P/(U.cosφ), nên I₂/I₁ = cosφ₁/cosφ₂.",
    "explanation": "1) Với P, U không đổi: I = P/(U.cosφ).\n2) Tỉ số: I₂/I₁ = cosφ₁/cosφ₂ = 0,7/0,95 ≈ 0,737.\n3) Dòng điện giảm 1 - 0,737 ≈ 0,263 = 26,3%.\nÝ nghĩa: nâng cosφ (bằng tụ bù) giúp giảm dòng, giảm tổn hao I²R (giảm 1 - 0,737² ≈ 46%) và sụt áp trên đường dây. Đáp án 36% sai vì lấy (0,95 - 0,7)/0,7 = 35,7% - đó là mức tăng của cosφ, không phải mức giảm của dòng điện."
  },
  {
    "id": "T12_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch điện xoay chiều một pha",
    "category": "application",
    "difficulty": "hard",
    "question": "Dòng điện chạy qua một tải có biểu thức i = 5√2.cos(100πt - π/6) A. Số chỉ của ampe kế xoay chiều mắc nối tiếp với tải là:",
    "options": [
      "2,5 A",
      "10 A",
      "5√2 ≈ 7,07 A",
      "5 A"
    ],
    "correctIndex": 3,
    "hint": "Ampe kế xoay chiều đo giá trị hiệu dụng, bằng biên độ chia √2.",
    "explanation": "1) Biên độ dòng điện I₀ = 5√2 A.\n2) Giá trị hiệu dụng I = I₀/√2 = 5√2/√2 = 5 A.\n3) Ampe kế xoay chiều chỉ giá trị hiệu dụng nên số chỉ là 5 A.\n7,07 A chính là biên độ I₀ (nhầm giữa biên độ và hiệu dụng). Góc pha -π/6 chỉ cho biết dòng chậm pha π/6 so với gốc, không ảnh hưởng đến số chỉ."
  },
  {
    "id": "T12_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối hình sao",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguồn điện xoay chiều ba pha đối xứng gồm ba suất điện động có đặc điểm nào sau đây?",
    "options": [
      "Cùng biên độ, tần số khác nhau, lệch pha 120°",
      "Cùng tần số, biên độ khác nhau, lệch pha 90°",
      "Cùng biên độ, cùng tần số, cùng pha",
      "Cùng biên độ, cùng tần số, lệch pha nhau 120° (2π/3)"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhớ vòng tròn 360° chia đều cho ba pha.",
    "explanation": "Nguồn ba pha đối xứng có ba suất điện động hình sin cùng biên độ E₀, cùng tần số, lệch pha đôi một 2π/3 (120°). Nhờ đó tổng tức thời của ba suất điện động luôn bằng 0.\nPhương án 'cùng pha' sẽ không tạo được từ trường quay; lệch 90° là mạch hai pha; tần số khác nhau thì không thể lệch pha cố định theo thời gian."
  },
  {
    "id": "T12_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối hình sao",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong mạng điện ba pha bốn dây 380/220 V, điện áp giữa một dây pha và dây trung tính là:",
    "options": [
      "660 V",
      "220 V (điện áp pha)",
      "380 V (điện áp dây)",
      "110 V"
    ],
    "correctIndex": 1,
    "hint": "Điện áp giữa dây pha và dây trung tính gọi là điện áp pha.",
    "explanation": "Điện áp giữa một dây pha và dây trung tính là điện áp pha Up = 220 V. Điện áp giữa hai dây pha là điện áp dây Ud = 380 V.\nKiểm tra: Ud = √3.Up = 1,732 × 220 ≈ 380 V.\nĐó là lí do các thiết bị 220 V gia đình cắm vào một dây pha và dây trung tính, còn động cơ 380 V cần cấp ba dây pha."
  },
  {
    "id": "T12_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối hình sao",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi nguồn hoặc tải ba pha đối xứng nối hình sao, quan hệ giữa điện áp dây Ud và điện áp pha Up là:",
    "options": [
      "Ud = Up",
      "Ud = Up/√3",
      "Ud = √3.Up",
      "Ud = 3.Up"
    ],
    "correctIndex": 2,
    "hint": "Điện áp dây là hiệu của hai điện áp pha lệch nhau 120°.",
    "explanation": "Điện áp dây là hiệu hai điện áp pha lệch pha 120°: U_AB = U_A - U_B. Biên độ của hiệu hai vectơ cùng độ lớn Up hợp góc 120° là 2.Up.cos30° = √3.Up.\nVậy khi nối sao: Ud = √3.Up còn dòng điện dây bằng dòng điện pha (Id = Ip).\nNhầm 'Ud = Up' là đặc điểm của cách nối tam giác."
  },
  {
    "id": "T12_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối hình sao",
    "category": "application",
    "difficulty": "medium",
    "question": "Một nguồn ba pha nối hình sao có điện áp pha 127 V. Điện áp dây của nguồn xấp xỉ là:",
    "options": [
      "127 V",
      "220 V",
      "73 V",
      "381 V"
    ],
    "correctIndex": 1,
    "hint": "Áp dụng Ud = √3.Up cho nối sao.",
    "explanation": "1) Công thức: Ud = √3.Up.\n2) Thay số: Ud = 1,732 × 127 ≈ 220 V.\nĐây là lưới điện 220/127 V trước đây. Đáp án 73 V sai do chia cho √3 (127/√3 = 73,3). 381 V = 3 × 127, sai do lấy hệ số 3 thay cho √3. 127 V là điện áp pha."
  },
  {
    "id": "T12_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối hình sao",
    "category": "application",
    "difficulty": "medium",
    "question": "Ba điện trở thuần giống nhau, mỗi điện trở 22 Ω, nối hình sao vào mạng ba pha 380/220 V. Dòng điện chạy trong mỗi dây pha là:",
    "options": [
      "17,3 A",
      "30 A",
      "5,77 A",
      "10 A"
    ],
    "correctIndex": 3,
    "hint": "Mỗi điện trở chịu điện áp pha 220 V; nối sao thì Id = Ip.",
    "explanation": "1) Tải nối sao: mỗi pha chịu Up = 220 V.\n2) Dòng pha: Ip = Up/R = 220/22 = 10 A.\n3) Nối sao nên dòng dây Id = Ip = 10 A.\nNếu nhầm mỗi pha chịu 380 V thì I = 380/22 = 17,3 A; nếu chia cho √3 sẽ ra 5,77 A. Cả hai đều do áp dụng sai quan hệ của nối sao."
  },
  {
    "id": "T12_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối hình sao",
    "category": "application",
    "difficulty": "medium",
    "question": "Ba điện trở mỗi cái 44 Ω nối hình sao vào mạng ba pha có điện áp dây 380 V (điện áp pha 220 V). Tổng công suất tiêu thụ là:",
    "options": [
      "1100 W",
      "3300 W",
      "≈ 1,9 kW",
      "≈ 9,8 kW"
    ],
    "correctIndex": 1,
    "hint": "Tính công suất một pha P = Up²/R rồi nhân 3.",
    "explanation": "1) Dòng pha: Ip = Up/R = 220/44 = 5 A.\n2) Công suất một pha: P₁ = Ip².R = 5² × 44 = 1100 W.\n3) Tổng công suất: P = 3 × 1100 = 3300 W = 3,3 kW.\nĐáp án 1100 W chỉ là một pha; 9,8 kW là kết quả khi cho mỗi điện trở chịu 380 V (3 × 380²/44 ≈ 9845 W), tức nhầm sang cách đấu tam giác; 1,9 kW có được khi chia 3300 W cho √3 một cách vô căn cứ."
  },
  {
    "id": "T12_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối hình sao",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi tải ba pha nối hình sao là đối xứng (ba tải giống hệt nhau), dòng điện chạy trong dây trung tính có giá trị:",
    "options": [
      "Bằng √3 lần dòng điện một pha",
      "Bằng 3 lần dòng điện một pha",
      "Bằng dòng điện một pha",
      "Bằng 0"
    ],
    "correctIndex": 3,
    "hint": "Tổng ba dòng điện hình sin cùng biên độ, lệch pha 120° bằng bao nhiêu?",
    "explanation": "Dòng trong dây trung tính là tổng vectơ I_N = I_A + I_B + I_C. Với tải đối xứng, ba dòng cùng độ lớn, lệch 120° nên tổng bằng 0.\nVì vậy ở tải đối xứng (như động cơ ba pha) có thể bỏ dây trung tính (nối sao ba dây). Khi tải không đối xứng, tổng khác 0 nên cần dây trung tính để giữ điện áp pha ổn định."
  },
  {
    "id": "T12_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối hình sao",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với nguồn ba pha đối xứng thứ tự pha A - B - C nối sao, điện áp dây U_AB so với điện áp pha U_A có đặc điểm nào?",
    "options": [
      "Có độ lớn 3.Up và cùng pha với U_A",
      "Có độ lớn Up và sớm pha 120° so với U_A",
      "Có độ lớn √3.Up và sớm pha 30° so với U_A",
      "Có độ lớn √3.Up và chậm pha 30° so với U_A"
    ],
    "correctIndex": 2,
    "hint": "U_AB = U_A - U_B, trong đó U_B chậm pha 120° so với U_A.",
    "explanation": "1) U_AB = U_A - U_B với U_B chậm pha 120° so với U_A.\n2) Vẽ vectơ: hiệu của hai vectơ cùng độ lớn Up, lệch 120°, cho độ lớn 2.Up.cos30° = √3.Up.\n3) Vectơ hiệu này nằm lệch về phía U_A một góc 30°, tức U_AB sớm pha 30° so với U_A.\nCác điện áp dây cũng lệch nhau 120° và sớm pha 30° so với điện áp pha tương ứng."
  },
  {
    "id": "T12_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối hình sao",
    "category": "application",
    "difficulty": "hard",
    "question": "Một động cơ ba pha có ba cuộn dây, mỗi cuộn dây có điện áp định mức 220 V. Để động cơ làm việc bình thường với mạng ba pha 380/220 V (Ud = 380 V) thì phải đấu:",
    "options": [
      "Hình tam giác hoặc hình sao đều được",
      "Chỉ cần nối một cuộn vào một pha",
      "Hình tam giác (Δ)",
      "Hình sao (Y)"
    ],
    "correctIndex": 3,
    "hint": "Cuộn dây chỉ được chịu điện áp bằng điện áp định mức 220 V của nó.",
    "explanation": "1) Nối sao: mỗi cuộn chịu điện áp pha Up = Ud/√3 = 380/√3 = 220 V đúng bằng định mức, động cơ làm việc bình thường.\n2) Nối tam giác: mỗi cuộn chịu điện áp dây 380 V, vượt định mức 220 V → dòng điện quá lớn, cháy cuộn dây.\n3) Quy tắc: điện áp định mức của cuộn dây bằng điện áp pha thì đấu sao; bằng điện áp dây thì đấu tam giác."
  },
  {
    "id": "T12_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối hình sao",
    "category": "application",
    "difficulty": "hard",
    "question": "Ba tải giống nhau, mỗi tải gồm R = 6 Ω nối tiếp với cảm kháng X_L = 8 Ω, nối hình sao vào mạng ba pha có điện áp pha 220 V. Công suất tác dụng của cả mạch ba pha là:",
    "options": [
      "8,7 kW",
      "5,2 kW",
      "2,9 kW",
      "14,5 kW"
    ],
    "correctIndex": 0,
    "hint": "Tính tổng trở Z = √(R² + X²), dòng Ip = Up/Z, rồi P = 3.Ip².R.",
    "explanation": "1) Tổng trở mỗi pha: Z = √(6² + 8²) = 10 Ω.\n2) Dòng pha: Ip = Up/Z = 220/10 = 22 A (cosφ = R/Z = 0,6).\n3) Công suất: P = 3.Ip².R = 3 × 22² × 6 = 3 × 484 × 6 = 8712 W ≈ 8,7 kW.\nĐáp án 14,5 kW là công suất biểu kiến S = 3 × 220 × 22 = 14 520 VA (quên cosφ). 5,2 kW nhân thêm cosφ lần nữa. 2,9 kW chỉ là công suất của một pha."
  },
  {
    "id": "T12_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối tam giác và công suất",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi tải ba pha đối xứng nối hình tam giác, quan hệ giữa điện áp dây Ud và điện áp pha Up là:",
    "options": [
      "Ud = Up",
      "Ud = √3.Up",
      "Ud = 3.Up",
      "Ud = Up/√3"
    ],
    "correctIndex": 0,
    "hint": "Mỗi pha tải được nối trực tiếp giữa hai dây pha.",
    "explanation": "Trong cách nối tam giác, mỗi pha của tải được nối trực tiếp vào hai dây pha của nguồn nên điện áp đặt lên mỗi pha tải chính là điện áp dây: Ud = Up.\nNgược lại, dòng điện dây lớn hơn dòng điện pha √3 lần. Hệ thức Ud = √3.Up chỉ đúng với cách nối sao, nên đây là chỗ học sinh hay nhầm giữa hai cách nối."
  },
  {
    "id": "T12_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối tam giác và công suất",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi tải ba pha đối xứng nối hình tam giác, quan hệ giữa dòng điện dây Id và dòng điện pha Ip là:",
    "options": [
      "Id = Ip/√3",
      "Id = √3.Ip",
      "Id = Ip",
      "Id = 3.Ip"
    ],
    "correctIndex": 1,
    "hint": "Tại mỗi đỉnh của tam giác, dòng dây bằng hiệu của hai dòng pha lệch nhau 120°.",
    "explanation": "Tại mỗi nút của tam giác, dòng dây bằng hiệu vectơ của hai dòng pha kề nhau, hai dòng này lệch pha 120° nên độ lớn của hiệu là √3.Ip.\nVậy nối tam giác: Id = √3.Ip, Ud = Up. Nối sao thì ngược lại: Ud = √3.Up, Id = Ip.\nMẹo nhớ: đại lượng 'nằm trên dây' ở cách nối tam giác là dòng điện nên dòng dây lớn hơn dòng pha √3 lần."
  },
  {
    "id": "T12_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối tam giác và công suất",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công suất tác dụng của mạch điện ba pha đối xứng được tính theo điện áp dây Ud và dòng điện dây Id bằng công thức:",
    "options": [
      "P = √3.Ud.Id.sinφ",
      "P = √3.Ud.Id.cosφ",
      "P = 3.Ud.Id.cosφ",
      "P = Ud.Id.cosφ"
    ],
    "correctIndex": 1,
    "hint": "Công thức này dùng chung cho cả nối sao và nối tam giác.",
    "explanation": "Với tải đối xứng, P = 3.Up.Ip.cosφ. Nối sao có Up = Ud/√3, Ip = Id nên P = 3.(Ud/√3).Id.cosφ = √3.Ud.Id.cosφ. Nối tam giác có Up = Ud, Ip = Id/√3 cho cùng kết quả.\nVậy P = √3.Ud.Id.cosφ, với φ là góc lệch pha giữa điện áp pha và dòng pha. Dùng sinφ cho công suất phản kháng Q; bỏ √3 là công thức của một pha."
  },
  {
    "id": "T12_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối tam giác và công suất",
    "category": "application",
    "difficulty": "medium",
    "question": "Ba điện trở giống nhau, mỗi điện trở 38 Ω, nối hình tam giác vào mạng ba pha có điện áp dây 380 V. Dòng điện dây xấp xỉ là:",
    "options": [
      "5,8 A",
      "17,3 A",
      "30 A",
      "10 A"
    ],
    "correctIndex": 1,
    "hint": "Tính dòng pha Ip = Up/R với Up = Ud, rồi Id = √3.Ip.",
    "explanation": "1) Nối tam giác: điện áp mỗi pha Up = Ud = 380 V.\n2) Dòng pha: Ip = Up/R = 380/38 = 10 A.\n3) Dòng dây: Id = √3.Ip = 1,732 × 10 ≈ 17,3 A.\nĐáp án 10 A là dòng pha (không đổi sang dòng dây); 5,8 A sai do chia cho √3; 30 A sai do nhân 3."
  },
  {
    "id": "T12_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối tam giác và công suất",
    "category": "application",
    "difficulty": "medium",
    "question": "Ba điện trở giống nhau lần lượt đấu hình sao rồi đấu hình tam giác vào cùng một mạng ba pha. Công suất tiêu thụ khi đấu tam giác so với khi đấu sao là:",
    "options": [
      "Lớn gấp 3 lần",
      "Bằng nhau",
      "Lớn gấp √3 lần",
      "Nhỏ hơn 3 lần"
    ],
    "correctIndex": 0,
    "hint": "Điện áp đặt lên mỗi điện trở khác nhau ở hai cách đấu: Ud/√3 và Ud.",
    "explanation": "1) Đấu sao: mỗi điện trở chịu Ud/√3 nên P_Y = 3.(Ud/√3)²/R = Ud²/R.\n2) Đấu tam giác: mỗi điện trở chịu Ud nên P_Δ = 3.Ud²/R.\n3) Tỉ số P_Δ/P_Y = 3.\nỨng dụng: bếp, lò điện ba pha có thể đổi cách đấu để thay đổi công suất; động cơ khởi động Y - Δ giảm dòng khởi động 3 lần."
  },
  {
    "id": "T12_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối tam giác và công suất",
    "category": "application",
    "difficulty": "medium",
    "question": "Lò điện ba pha gồm ba điện trở R = 20 Ω nối hình tam giác vào mạng ba pha có điện áp dây 380 V. Công suất của lò xấp xỉ là:",
    "options": [
      "7,3 kW",
      "21,7 kW",
      "7,2 kW",
      "37,5 kW"
    ],
    "correctIndex": 1,
    "hint": "Mỗi điện trở chịu 380 V: P = 3.Ud²/R.",
    "explanation": "1) Mỗi điện trở chịu điện áp dây Ud = 380 V, dòng pha Ip = 380/20 = 19 A.\n2) Công suất: P = 3.Ip².R = 3 × 19² × 20 = 3 × 361 × 20 = 21 660 W ≈ 21,7 kW.\nĐáp án 7,2 kW là công suất của một điện trở (380²/20 = 7220 W); 7,3 kW là công suất khi đấu hình sao (3 × 220²/20 = 7260 W), chỉ bằng 1/3; 37,5 kW do nhân thêm √3 vào kết quả đúng."
  },
  {
    "id": "T12_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối tam giác và công suất",
    "category": "application",
    "difficulty": "medium",
    "question": "Động cơ ba pha nhận từ lưới điện áp dây 380 V, dòng điện dây 15 A, hệ số công suất cosφ = 0,8. Công suất điện động cơ tiêu thụ xấp xỉ là:",
    "options": [
      "4,6 kW",
      "7,9 kW",
      "13,7 kW",
      "9,9 kW"
    ],
    "correctIndex": 1,
    "hint": "P = √3.Ud.Id.cosφ với √3 ≈ 1,732.",
    "explanation": "1) Công thức: P = √3.Ud.Id.cosφ.\n2) Thay số: P = 1,732 × 380 × 15 × 0,8 ≈ 7898 W ≈ 7,9 kW.\nĐáp án 4,6 kW do quên √3 (380 × 15 × 0,8 = 4560 W). 9,9 kW do quên cosφ (√3 × 380 × 15 = 9873 VA, đó là công suất biểu kiến S). 13,7 kW do dùng hệ số 3 thay cho √3."
  },
  {
    "id": "T12_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối tam giác và công suất",
    "category": "application",
    "difficulty": "hard",
    "question": "Động cơ ba pha công suất điện tiêu thụ 11 kW, cosφ = 0,85, làm việc ở điện áp dây 380 V. Dòng điện dây xấp xỉ là:",
    "options": [
      "11,4 A",
      "34,1 A",
      "19,7 A",
      "16,7 A"
    ],
    "correctIndex": 2,
    "hint": "Suy ra từ P = √3.Ud.Id.cosφ: Id = P/(√3.Ud.cosφ).",
    "explanation": "1) Id = P/(√3.Ud.cosφ).\n2) Mẫu số: √3 × 380 × 0,85 = 1,732 × 380 × 0,85 ≈ 559,4.\n3) Id = 11 000/559,4 ≈ 19,7 A.\nĐáp án 34,1 A do quên √3; 11,4 A do dùng hệ số 3 thay cho √3; 16,7 A do quên cosφ (11 000/658,2). Kiểm tra nhanh: cosφ < 1 thì dòng phải lớn hơn trường hợp cosφ = 1 (16,7 A)."
  },
  {
    "id": "T12_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối tam giác và công suất",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ba cuộn dây giống nhau, mỗi cuộn có R = 8 Ω nối tiếp X_L = 6 Ω, nối hình tam giác vào mạng ba pha có điện áp dây 380 V. Công suất tác dụng của mạch ba pha xấp xỉ là:",
    "options": [
      "11,6 kW",
      "34,7 kW",
      "43,3 kW",
      "26,0 kW"
    ],
    "correctIndex": 1,
    "hint": "Tính Z, Ip = Ud/Z, cosφ = R/Z rồi P = 3.Ip².R.",
    "explanation": "1) Tổng trở mỗi pha: Z = √(8² + 6²) = 10 Ω; cosφ = R/Z = 0,8.\n2) Nối tam giác: Up = Ud = 380 V nên Ip = 380/10 = 38 A.\n3) P = 3.Ip².R = 3 × 38² × 8 = 3 × 1444 × 8 = 34 656 W ≈ 34,7 kW.\nĐáp án 43,3 kW là S = 3 × 380 × 38 (quên cosφ); 26,0 kW do nhầm dùng sinφ = 0,6; 11,6 kW là công suất khi đấu sao (bằng 1/3)."
  },
  {
    "id": "T12_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Mạch ba pha nối tam giác và công suất",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Động cơ ba pha đang đấu tam giác, nếu chuyển sang đấu sao rồi nối vào cùng lưới thì (so với khi đấu tam giác) dòng điện dây và công suất của động cơ thay đổi thế nào?",
    "options": [
      "Dòng điện dây không đổi, công suất giảm 3 lần",
      "Dòng điện dây giảm 3 lần, công suất không đổi",
      "Cả dòng điện dây và công suất đều giảm √3 lần",
      "Cả dòng điện dây và công suất đều giảm 3 lần"
    ],
    "correctIndex": 3,
    "hint": "Khi đấu sao, mỗi cuộn dây chỉ chịu điện áp Ud/√3.",
    "explanation": "1) Đấu tam giác: Ip = Ud/Z, Id = √3.Ud/Z, P = 3.Ud²/Z (theo phần tác dụng).\n2) Đấu sao: Ip = Id = Ud/(√3.Z), P = Ud²/Z.\n3) Tỉ số dòng dây: Id_Y/Id_Δ = [Ud/(√3.Z)]/[√3.Ud/Z] = 1/3. Tỉ số công suất cũng là 1/3.\nĐây là nguyên lí khởi động Y - Δ: khởi động bằng sao để giảm dòng 3 lần (đồng thời mô men giảm 3 lần), sau đó chuyển sang tam giác."
  },
  {
    "id": "T12_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tải không đối xứng và dây trung tính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao mạng điện sinh hoạt thường dùng hệ thống ba pha bốn dây (3 dây pha và 1 dây trung tính)?",
    "options": [
      "Để biến dòng điện xoay chiều thành một chiều",
      "Để giảm tần số của dòng điện",
      "Chỉ để tăng điện áp lên 660 V",
      "Cấp được hai mức điện áp: 220 V (pha - trung tính) và 380 V (pha - pha)"
    ],
    "correctIndex": 3,
    "hint": "Hãy xem các điện áp có thể lấy ra giữa dây pha - dây trung tính và giữa hai dây pha.",
    "explanation": "Mạng ba pha bốn dây 380/220 V cho phép lấy hai mức điện áp: giữa một dây pha và dây trung tính là 220 V (phục vụ thiết bị một pha gia dụng), giữa hai dây pha là 380 V (phục vụ động cơ ba pha, máy bơm, thiết bị công suất lớn).\nDây trung tính không làm tăng điện áp hay đổi tần số, cũng không chỉnh lưu dòng điện."
  },
  {
    "id": "T12_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tải không đối xứng và dây trung tính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vai trò chính của dây trung tính trong mạng ba pha bốn dây khi tải không đối xứng là gì?",
    "options": [
      "Thay dây nối đất bảo vệ cho thiết bị",
      "Làm tăng điện áp dây lên √3 lần",
      "Làm cho dòng điện ở ba pha luôn bằng nhau",
      "Giữ cho điện áp đặt lên các tải ở từng pha ổn định xấp xỉ 220 V"
    ],
    "correctIndex": 3,
    "hint": "Điểm trung tính của tải phải được giữ trùng điện thế với điểm trung tính của nguồn.",
    "explanation": "Dây trung tính nối điểm trung tính của nguồn với điểm trung tính của tải, buộc điện áp mỗi pha tải bằng điện áp pha của nguồn (220 V) dù các tải ở ba pha khác nhau. Dòng điện chạy trong dây trung tính là tổng vectơ ba dòng pha.\nDây trung tính không làm dòng ba pha bằng nhau (dòng phụ thuộc tải), và không thay được dây nối đất bảo vệ PE."
  },
  {
    "id": "T12_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tải không đối xứng và dây trung tính",
    "category": "application",
    "difficulty": "easy",
    "question": "Một quạt điện 220 V một pha muốn hoạt động bình thường trong mạng ba pha bốn dây 380/220 V thì phải được nối giữa:",
    "options": [
      "Một dây pha và dây trung tính",
      "Hai dây pha bất kì",
      "Hai dây trung tính",
      "Ba dây pha"
    ],
    "correctIndex": 0,
    "hint": "Điện áp cần có giữa hai đầu thiết bị là 220 V.",
    "explanation": "Thiết bị một pha 220 V cần điện áp 220 V = điện áp pha, tức nối giữa một dây pha và dây trung tính.\nNếu nối giữa hai dây pha, điện áp đặt lên thiết bị là 380 V, vượt định mức và sẽ làm cháy thiết bị. Ba dây pha dành cho tải ba pha; dây trung tính chỉ có một nên không thể nối 'hai dây trung tính'."
  },
  {
    "id": "T12_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tải không đối xứng và dây trung tính",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạng ba pha bốn dây 380/220 V cấp điện cho ba điện trở nối sao: R_A = 22 Ω, R_B = 44 Ω, R_C = 11 Ω. Dòng điện chạy qua pha C là:",
    "options": [
      "34,6 A",
      "20 A",
      "10 A",
      "5 A"
    ],
    "correctIndex": 1,
    "hint": "Mỗi pha chịu điện áp pha 220 V nhờ dây trung tính: I = Up/R.",
    "explanation": "1) Có dây trung tính nên điện áp mỗi pha tải đều là Up = 220 V.\n2) Pha C: I_C = 220/11 = 20 A. (Tương tự I_A = 220/22 = 10 A, I_B = 220/44 = 5 A.)\nĐáp án 10 A và 5 A là dòng pha A và B. 34,6 A = 380/11 sai do dùng điện áp dây 380 V thay cho điện áp pha."
  },
  {
    "id": "T12_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tải không đối xứng và dây trung tính",
    "category": "application",
    "difficulty": "medium",
    "question": "Với ba điện trở nối sao R_A = 22 Ω, R_B = 44 Ω, R_C = 11 Ω cắm vào mạng ba pha bốn dây 380/220 V (điện áp pha 220 V), tổng công suất tác dụng là:",
    "options": [
      "3,3 kW",
      "7,7 kW",
      "23,1 kW",
      "12,7 kW"
    ],
    "correctIndex": 1,
    "hint": "Cộng công suất từng pha: P = Up²/R cho mỗi pha.",
    "explanation": "1) P_A = 220²/22 = 2200 W; P_B = 220²/44 = 1100 W; P_C = 220²/11 = 4400 W.\n2) Tổng: P = 2200 + 1100 + 4400 = 7700 W = 7,7 kW.\nVới tải không đối xứng không dùng công thức √3.Ud.Id.cosφ (chỉ đúng khi đối xứng) mà phải cộng công suất từng pha. Đáp án 23,1 kW = 3 × 7,7 kW do nhân thêm 3, còn 3,3 kW là kết quả của tải đối xứng 44 Ω."
  },
  {
    "id": "T12_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tải không đối xứng và dây trung tính",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong mạng ba pha bốn dây cấp điện cho các tải một pha không đều, nếu dây trung tính bị đứt thì hậu quả nào sau đây có thể xảy ra?",
    "options": [
      "Không có thay đổi nào vì dòng điện vẫn cân bằng",
      "Điện áp trên các pha lệch nhau, pha tải nhẹ bị tăng áp có thể làm cháy thiết bị",
      "Điện áp ở mọi pha đều tăng lên 380 V",
      "Điện áp ở mọi pha đều giảm đúng bằng 0"
    ],
    "correctIndex": 1,
    "hint": "Điểm trung tính của tải không còn được giữ cố định điện thế bằng điểm trung tính của nguồn.",
    "explanation": "Khi đứt dây trung tính, tải nối sao chỉ còn ba dây pha. Điểm trung tính của tải 'trôi' điện thế, điện áp ở các pha trở nên lệch nhau: pha có tải nhỏ (điện trở lớn) bị đặt điện áp cao hơn 220 V, có thể tới gần 380 V, làm cháy thiết bị 220 V; pha tải lớn bị điện áp thấp.\nVì thế không đặt cầu chì hoặc cầu dao một cực trên dây trung tính."
  },
  {
    "id": "T12_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tải không đối xứng và dây trung tính",
    "category": "theory",
    "difficulty": "hard",
    "question": "Khi lắp đặt điện cho một tòa nhà dùng mạng ba pha bốn dây, việc chia các tải một pha sao cho công suất ở ba pha xấp xỉ bằng nhau nhằm mục đích chính nào?",
    "options": [
      "Tăng điện áp dây lên trên 380 V",
      "Tăng tần số của lưới điện",
      "Giảm dòng điện trong dây trung tính và sụt áp, tránh quá tải một pha",
      "Giúp thiết bị không cần nối đất"
    ],
    "correctIndex": 2,
    "hint": "Dòng trung tính bằng tổng vectơ ba dòng pha: khi ba dòng bằng nhau thì tổng này thay đổi thế nào?",
    "explanation": "Khi tải ba pha cân bằng, ba dòng pha cùng độ lớn, lệch 120° nên tổng vectơ (dòng trung tính) gần bằng 0. Nhờ đó tránh quá tải một pha, giảm sụt áp, giảm tổn hao và dây trung tính không bị nóng.\nChia tải đều không làm đổi điện áp dây hay tần số, và hoàn toàn không thay thế được việc nối đất an toàn cho thiết bị."
  },
  {
    "id": "T12_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tải không đối xứng và dây trung tính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mạng ba pha bốn dây 380/220 V có tải thuần trở: pha A và pha B mỗi pha 10 A, pha C không tải (0 A). Độ lớn dòng điện trong dây trung tính là:",
    "options": [
      "0 A",
      "20 A",
      "17,3 A",
      "10 A"
    ],
    "correctIndex": 3,
    "hint": "Dòng trung tính là tổng vectơ của hai dòng lệch pha 120° và có cùng độ lớn.",
    "explanation": "1) Dòng trung tính I_N = I_A + I_B + I_C (vectơ), với I_C = 0.\n2) Hai vectơ cùng độ lớn 10 A hợp góc 120°, độ lớn tổng = 2 × 10 × cos(60°) = 10 A.\n3) Vậy I_N = 10 A.\nĐáp án 20 A do cộng số học (coi hai dòng cùng pha), 17,3 A do nhầm tính √3, 0 A chỉ đúng khi cả ba pha cân bằng."
  },
  {
    "id": "T12_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tải không đối xứng và dây trung tính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mạng ba pha bốn dây có tải thuần trở: I_A = 10 A, I_B = 10 A, I_C = 25 A. Độ lớn dòng điện trong dây trung tính là:",
    "options": [
      "25 A",
      "15 A",
      "5 A",
      "45 A"
    ],
    "correctIndex": 1,
    "hint": "Tách I_C = 10 A + 15 A: phần 10 A cùng với I_A và I_B tạo thành bộ ba cân bằng.",
    "explanation": "1) Tách I_C = 10 + 15 (A). Ba dòng 10 A của ba pha lập thành hệ cân bằng nên tổng vectơ bằng 0.\n2) Phần còn lại là 15 A chạy ở pha C, nên dòng trung tính có độ lớn 15 A.\nĐáp án 45 A là tổng số học 10 + 10 + 25 (sai vì bỏ qua góc lệch pha 120°); 25 A là dòng pha C; 5 A là kết quả sai khi lấy 25 - 10 - 10."
  },
  {
    "id": "T12_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tải không đối xứng và dây trung tính",
    "category": "application",
    "difficulty": "hard",
    "question": "Một ngôi nhà có 6 tải một pha có công suất 4 kW, 3 kW, 3 kW, 2 kW, 2 kW, 1 kW (tổng 15 kW) cần chia vào ba pha. Cách chia nào cân bằng nhất?",
    "options": [
      "Pha 1: 4 + 2 kW; pha 2: 3 + 2 kW; pha 3: 3 + 1 kW",
      "Pha 1: 4 + 3 + 3 kW; pha 2: 2 + 2 kW; pha 3: 1 kW",
      "Pha 1: 4 + 1 kW; pha 2: 3 + 2 kW; pha 3: 3 + 2 kW",
      "Pha 1: 4 + 3 kW; pha 2: 3 + 2 kW; pha 3: 2 + 1 kW"
    ],
    "correctIndex": 2,
    "hint": "Mục tiêu: mỗi pha xấp xỉ 15/3 = 5 kW.",
    "explanation": "1) Tổng 15 kW chia cho 3 pha, lí tưởng mỗi pha 5 kW.\n2) Phương án đúng: 4 + 1 = 5 kW; 3 + 2 = 5 kW; 3 + 2 = 5 kW, ba pha bằng nhau tuyệt đối.\n3) Các phương án khác: (7; 5; 3), (10; 4; 1) và (6; 5; 4) đều lệch, trong đó (10; 4; 1) là tệ nhất.\nCân bằng tải làm dòng trung tính gần 0 và tránh quá tải từng pha."
  },
  {
    "id": "T12_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp một pha",
    "category": "theory",
    "difficulty": "easy",
    "question": "Máy biến áp một pha có cấu tạo cơ bản gồm các bộ phận nào?",
    "options": [
      "Hai điện cực và chất điện phân",
      "Một thanh nam châm vĩnh cửu và một cuộn dây",
      "Một rôto lồng sóc và một stato",
      "Lõi thép ghép từ các lá thép kĩ thuật điện và hai cuộn dây (sơ cấp, thứ cấp)"
    ],
    "correctIndex": 3,
    "hint": "Máy biến áp không có bộ phận chuyển động, chỉ gồm mạch từ và các cuộn dây.",
    "explanation": "Máy biến áp một pha gồm lõi thép (ghép từ các lá thép kĩ thuật điện mỏng, cách điện với nhau để giảm dòng điện xoáy Fu-cô) và hai cuộn dây quấn trên lõi: cuộn sơ cấp nối nguồn, cuộn thứ cấp nối tải.\nRôto, stato là cấu tạo của động cơ; điện cực và chất điện phân là cấu tạo của pin, ắc quy."
  },
  {
    "id": "T12_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp một pha",
    "category": "theory",
    "difficulty": "easy",
    "question": "Máy biến áp hoạt động dựa trên hiện tượng nào và chỉ làm việc được với loại dòng điện nào?",
    "options": [
      "Cảm ứng điện từ; dòng điện một chiều",
      "Tác dụng nhiệt của dòng điện; xoay chiều",
      "Cảm ứng điện từ; dòng điện xoay chiều",
      "Hiện tượng quang điện; một chiều"
    ],
    "correctIndex": 2,
    "hint": "Cần từ thông biến thiên trong lõi thép để sinh suất điện động trong cuộn thứ cấp.",
    "explanation": "Dòng điện xoay chiều ở cuộn sơ cấp tạo từ thông biến thiên trong lõi thép. Từ thông này xuyên qua cuộn thứ cấp và gây ra suất điện động cảm ứng (hiện tượng cảm ứng điện từ).\nDòng điện một chiều tạo từ thông không đổi nên không sinh ra suất điện động ở thứ cấp, máy biến áp không làm việc được."
  },
  {
    "id": "T12_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp một pha",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với máy biến áp lí tưởng, hệ số biến áp k được xác định bằng công thức nào sau đây?",
    "options": [
      "k = U₂/U₁ = N₁/N₂ = I₁/I₂",
      "k = U₁.U₂ = N₁.N₂",
      "k = U₁/U₂ = N₂/N₁ = I₂/I₁",
      "k = U₁/U₂ = N₁/N₂ = I₂/I₁"
    ],
    "correctIndex": 3,
    "hint": "Điện áp tỉ lệ thuận với số vòng dây, nhưng dòng điện tỉ lệ nghịch.",
    "explanation": "Máy biến áp lí tưởng (bỏ qua tổn hao): U₁/U₂ = N₁/N₂ = k; công suất không đổi U₁.I₁ = U₂.I₂ nên I₂/I₁ = U₁/U₂ = k.\nk > 1 là máy hạ áp (U₂ < U₁), k < 1 là máy tăng áp.\nCác phương án khác đảo tỉ số số vòng dây hoặc dòng điện nên sai."
  },
  {
    "id": "T12_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp một pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Máy biến áp lí tưởng có cuộn sơ cấp N₁ = 1100 vòng, cuộn thứ cấp N₂ = 60 vòng. Đặt vào sơ cấp điện áp 220 V thì điện áp thứ cấp là:",
    "options": [
      "≈ 4033 V",
      "120 V",
      "1,2 V",
      "12 V"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng U₂/U₁ = N₂/N₁ rồi suy ra U₂.",
    "explanation": "1) Công thức: U₂/U₁ = N₂/N₁.\n2) Thay số: U₂ = 220 × 60/1100 = 12 V.\n3) Đây là máy hạ áp với k = 1100/60 ≈ 18,3.\nĐáp án 4033 V có được khi lấy ngược tỉ số (220 × 1100/60), nhầm máy hạ áp thành tăng áp; 1,2 V và 120 V sai bậc 10 do tính nhẩm sai tỉ số 60/1100."
  },
  {
    "id": "T12_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp một pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Máy biến áp lí tưởng hạ điện áp từ 220 V xuống 12 V, cung cấp cho tải thuần trở công suất 24 W. Dòng điện chạy trong cuộn sơ cấp là:",
    "options": [
      "≈ 0,545 A",
      "2 A",
      "≈ 0,109 A",
      "≈ 36,7 A"
    ],
    "correctIndex": 2,
    "hint": "Máy biến áp lí tưởng: P₁ = P₂ = 24 W, I₁ = P₁/U₁.",
    "explanation": "1) Máy lí tưởng: P₁ = P₂ = 24 W.\n2) I₁ = P₁/U₁ = 24/220 ≈ 0,109 A (còn dòng thứ cấp I₂ = 24/12 = 2 A).\n3) Kiểm tra bằng tỉ số: I₁/I₂ = U₂/U₁ = 12/220 → I₁ = 2 × 12/220 = 0,109 A.\nĐáp án 2 A là dòng thứ cấp; 36,7 A = 2 × 220/12 do nhân sai chiều tỉ số; dòng sơ cấp luôn nhỏ hơn dòng thứ cấp ở máy hạ áp."
  },
  {
    "id": "T12_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp một pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Một máy biến áp lí tưởng tăng áp từ 110 V lên 220 V, cuộn sơ cấp có 500 vòng. Số vòng dây của cuộn thứ cấp là:",
    "options": [
      "500 vòng",
      "250 vòng",
      "1000 vòng",
      "2000 vòng"
    ],
    "correctIndex": 2,
    "hint": "Áp dụng N₂/N₁ = U₂/U₁ rồi suy ra N₂.",
    "explanation": "1) Công thức: N₂/N₁ = U₂/U₁.\n2) Thay số: N₂ = 500 × 220/110 = 1000 vòng.\n3) Máy tăng áp có N₂ > N₁ và k = 0,5 < 1.\nĐáp án 250 vòng là kết quả lấy ngược tỉ số; 500 vòng chỉ đúng khi U₂ = U₁; 2000 vòng sai do nhân thêm một hệ số 2."
  },
  {
    "id": "T12_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp một pha",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ở máy biến áp hạ áp, cuộn dây nào được quấn bằng dây có tiết diện lớn hơn và vì sao?",
    "options": [
      "Hai cuộn dùng dây giống nhau vì cùng công suất nên cùng dòng",
      "Cuộn thứ cấp, vì dòng điện qua cuộn này lớn hơn",
      "Cuộn sơ cấp, vì điện áp ở đó cao hơn",
      "Cuộn sơ cấp, vì có nhiều vòng dây hơn"
    ],
    "correctIndex": 1,
    "hint": "Công suất hai cuộn xấp xỉ bằng nhau: điện áp thấp thì dòng như thế nào?",
    "explanation": "Ở máy hạ áp U₂ < U₁ nên I₂ > I₁ (vì U₁I₁ ≈ U₂I₂). Cuộn thứ cấp có dòng lớn nên phải dùng dây tiết diện lớn để giảm nóng, nhưng có ít vòng hơn. Cuộn sơ cấp nhiều vòng nhưng dây nhỏ vì dòng nhỏ.\nLà sai nếu cho rằng 'cùng công suất thì cùng dòng', vì dòng điện còn phụ thuộc điện áp."
  },
  {
    "id": "T12_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp một pha",
    "category": "application",
    "difficulty": "hard",
    "question": "Máy biến áp nhận công suất sơ cấp 1000 W, thứ cấp cấp cho tải thuần trở 220 V - 4 A. Hiệu suất của máy biến áp là:",
    "options": [
      "75%",
      "92%",
      "80%",
      "88%"
    ],
    "correctIndex": 3,
    "hint": "η = P₂/P₁, với P₂ = U₂.I₂.cosφ.",
    "explanation": "1) Tải thuần trở nên cosφ = 1: P₂ = U₂.I₂ = 220 × 4 = 880 W.\n2) Hiệu suất: η = P₂/P₁ = 880/1000 = 0,88 = 88%.\n3) Công suất tổn hao: ΔP = 1000 - 880 = 120 W (tổn hao đồng trong dây quấn và tổn hao sắt trong lõi thép).\nĐáp án 80% do tính nhầm tỉ số; 92% và 75% không có cơ sở tính toán."
  },
  {
    "id": "T12_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp một pha",
    "category": "application",
    "difficulty": "hard",
    "question": "Một máy biến áp lí tưởng hạ áp từ 220 V xuống 36 V cho một đèn 36 V - 60 W. Cuộn sơ cấp có 1100 vòng. Số vòng thứ cấp N₂ và dòng sơ cấp I₁ lần lượt xấp xỉ là:",
    "options": [
      "180 vòng; 0,27 A",
      "180 vòng; 1,67 A",
      "180 vòng; 0,16 A",
      "6700 vòng; 0,27 A"
    ],
    "correctIndex": 0,
    "hint": "N₂ = N₁.U₂/U₁ và I₁ = P/U₁ (đèn sợi đốt cosφ = 1).",
    "explanation": "1) N₂ = 1100 × 36/220 = 180 vòng.\n2) Công suất sơ cấp bằng công suất đèn (máy lí tưởng): I₁ = P/U₁ = 60/220 ≈ 0,27 A.\n3) Dòng thứ cấp I₂ = 60/36 ≈ 1,67 A (là dòng qua đèn).\nĐáp án có 1,67 A đã nhầm dòng sơ cấp với dòng thứ cấp; 6700 vòng là kết quả tính ngược tỉ số; 0,16 A không khớp với P = 60 W."
  },
  {
    "id": "T12_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp một pha",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu vô ý nối cuộn sơ cấp của máy biến áp 220 V vào nguồn một chiều 220 V thì hiện tượng nào xảy ra?",
    "options": [
      "Máy chạy bình thường nhưng tiêu thụ ít điện hơn",
      "Điện áp thứ cấp tăng gấp đôi",
      "Thứ cấp có điện áp ra bình thường như khi dùng xoay chiều",
      "Dòng điện rất lớn chạy qua cuộn sơ cấp làm nóng và có thể cháy cuộn dây, thứ cấp không có điện áp ra"
    ],
    "correctIndex": 3,
    "hint": "Với dòng một chiều, cuộn dây chỉ còn điện trở thuần rất nhỏ, và từ thông không biến thiên.",
    "explanation": "1) Dòng một chiều không tạo từ thông biến thiên nên không có suất điện động tự cảm cản dòng và không cảm ứng sang thứ cấp (U₂ = 0).\n2) Dòng điện chỉ bị giới hạn bởi điện trở thuần R rất nhỏ của dây quấn: I = U/R rất lớn (vài chục A trở lên).\n3) Nhiệt Q = I²Rt làm cháy cách điện, cháy cuộn dây. Vì vậy phải dùng máy biến áp đúng loại nguồn xoay chiều."
  },
  {
    "id": "T12_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp ba pha",
    "category": "theory",
    "difficulty": "easy",
    "question": "Máy biến áp ba pha thông dụng có lõi thép và dây quấn được bố trí như thế nào?",
    "options": [
      "Không có lõi thép, chỉ có ba cuộn dây đặt song song",
      "Lõi thép có ba trụ, mỗi trụ quấn một cuộn sơ cấp và một cuộn thứ cấp",
      "Lõi thép có hai trụ, mỗi trụ quấn ba cuộn thứ cấp",
      "Lõi thép chỉ có một trụ, quấn ba cuộn dây chồng lên nhau"
    ],
    "correctIndex": 1,
    "hint": "Ba pha cần ba bộ cuộn dây, mỗi bộ ứng với một pha.",
    "explanation": "Máy biến áp ba pha thông dụng có lõi thép ba trụ. Trên mỗi trụ có một cuộn dây sơ cấp và một cuộn dây thứ cấp của cùng một pha; vậy tổng cộng có ba cuộn sơ cấp và ba cuộn thứ cấp. Các cuộn sơ cấp và thứ cấp được nối sao hoặc tam giác tùy tổ nối dây.\nLõi thép là bắt buộc vì cần mạch từ khép kín để truyền từ thông; một trụ hay hai trụ không đủ cho ba pha lệch nhau 120°."
  },
  {
    "id": "T12_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp ba pha",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kí hiệu tổ nối dây Δ/Y của máy biến áp ba pha cho biết điều gì?",
    "options": [
      "Cuộn sơ cấp nối tam giác, cuộn thứ cấp nối sao",
      "Cả hai cuộn đều nối tam giác",
      "Cuộn sơ cấp nối sao, cuộn thứ cấp nối tam giác",
      "Cả hai cuộn đều nối sao"
    ],
    "correctIndex": 0,
    "hint": "Kí hiệu viết theo thứ tự: sơ cấp trước, thứ cấp sau, dấu gạch chéo ngăn cách.",
    "explanation": "Trong kí hiệu tổ nối dây, chữ đứng trước dấu gạch chéo chỉ cách nối cuộn sơ cấp (cao áp), chữ đứng sau chỉ cách nối cuộn thứ cấp (hạ áp). Δ/Y nghĩa là sơ cấp nối tam giác, thứ cấp nối sao. Kí hiệu Y/Δ ngược lại.\nChữ n (như Yn hoặc Y₀) báo là điểm trung tính của hình sao được đưa ra ngoài thành dây trung tính."
  },
  {
    "id": "T12_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp ba pha",
    "category": "theory",
    "difficulty": "easy",
    "question": "Máy biến áp phân phối 22/0,4 kV thường có thứ cấp nối sao có dây trung tính (Yn). Mục đích chính là:",
    "options": [
      "Tăng điện áp thứ cấp lên √3 lần",
      "Giảm tần số của lưới điện hạ áp",
      "Lấy ra được cả điện áp dây 380 V và điện áp pha 220 V cho tải ba pha và một pha",
      "Để máy biến áp chạy được bằng điện một chiều"
    ],
    "correctIndex": 2,
    "hint": "Điện áp pha chỉ lấy được khi có điểm trung tính.",
    "explanation": "Thứ cấp nối sao có dây trung tính cho phép lấy điện áp dây 380 V (giữa hai dây pha) cấp cho động cơ ba pha và điện áp pha 220 V (pha - trung tính) cấp cho thiết bị một pha sinh hoạt. Đó là hệ thống 380/220 V ba pha bốn dây.\nCách nối sao không làm tăng điện áp hay đổi tần số, và máy biến áp không làm việc được với điện một chiều."
  },
  {
    "id": "T12_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp ba pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Máy biến áp ba pha 22/0,4 kV nối Δ/Y. Tỉ số điện áp dây U₁d/U₂d là:",
    "options": [
      "220",
      "31,8",
      "95,3",
      "55"
    ],
    "correctIndex": 3,
    "hint": "Điện áp dây hai phía là 22 kV và 0,4 kV: chia 22 cho 0,4.",
    "explanation": "1) Điện áp định mức của máy biến áp ba pha ghi theo điện áp dây: U₁d = 22 kV, U₂d = 0,4 kV.\n2) Tỉ số điện áp dây: U₁d/U₂d = 22/0,4 = 55.\nLưu ý: tỉ số số vòng dây mỗi pha k_pha = N₁/N₂ khác 55 vì tổ nối Δ/Y có hệ số √3: U₁p = 22 kV (Δ), U₂p = 0,4/√3 = 0,231 kV nên N₁/N₂ = 22/0,231 ≈ 95,3. Đáp án 95,3 là tỉ số vòng dây, 31,8 = 55/√3."
  },
  {
    "id": "T12_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp ba pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Thứ cấp của máy biến áp 22/0,4 kV nối sao, điện áp dây 0,4 kV. Điện áp pha thứ cấp xấp xỉ là:",
    "options": [
      "231 V",
      "400 V",
      "693 V",
      "133 V"
    ],
    "correctIndex": 0,
    "hint": "Nối sao: Up = Ud/√3.",
    "explanation": "1) Nối sao: Ud = √3.Up nên Up = Ud/√3.\n2) Thay số: Up = 400/1,732 ≈ 231 V.\n3) Giá trị này gần với điện áp 220 V của lưới sinh hoạt (nhà sản xuất cho phép dao động quanh 220 V).\nĐáp án 400 V là điện áp dây; 693 V = 400 × √3 nhân sai chiều; 133 V = 400/3 chia nhầm hệ số."
  },
  {
    "id": "T12_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp ba pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Máy biến áp ba pha có công suất định mức 400 kVA, điện áp thứ cấp định mức (điện áp dây) 0,4 kV. Dòng điện dây thứ cấp định mức xấp xỉ là:",
    "options": [
      "577 A",
      "333 A",
      "1732 A",
      "1000 A"
    ],
    "correctIndex": 0,
    "hint": "S = √3.U.I nên I = S/(√3.U).",
    "explanation": "1) Công thức: S_đm = √3.U₂đm.I₂đm.\n2) Suy ra I₂đm = S/(√3.U) = 400 000/(1,732 × 400) = 400 000/692,8 ≈ 577 A.\nĐáp án 1000 A do quên √3 (400/0,4); 333 A do chia cho 3 thay vì √3; 1732 A do nhân với √3 thay vì chia."
  },
  {
    "id": "T12_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp ba pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Máy biến áp ba pha 400 kVA, điện áp sơ cấp định mức 22 kV (điện áp dây). Dòng điện dây sơ cấp định mức xấp xỉ là:",
    "options": [
      "6,06 A",
      "10,5 A",
      "400 A",
      "18,2 A"
    ],
    "correctIndex": 1,
    "hint": "I₁ = S/(√3.U₁) với S tính bằng VA, U₁ bằng V (hoặc kVA và kV).",
    "explanation": "1) Công thức: I₁ = S/(√3.U₁) = 400/(1,732 × 22) kVA/kV.\n2) Mẫu: 1,732 × 22 = 38,1; I₁ = 400/38,1 ≈ 10,5 A.\n3) Kiểm tra bằng tỉ số: I₂/I₁ = 577/10,5 ≈ 55 đúng bằng tỉ số điện áp dây.\nĐáp án 18,2 A do quên √3 (400/22); 6,06 A do chia cho 3 thay vì √3; 400 A là công suất, không phải dòng."
  },
  {
    "id": "T12_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp ba pha",
    "category": "application",
    "difficulty": "hard",
    "question": "Máy biến áp ba pha 250 kVA làm việc đầy tải với cosφ = 0,8 ở phía thứ cấp, tổng tổn hao (đồng + sắt) là 3 kW. Hiệu suất của máy xấp xỉ là:",
    "options": [
      "1,5%",
      "98,5%",
      "97%",
      "98,8%"
    ],
    "correctIndex": 1,
    "hint": "P₂ = S.cosφ; η = P₂/(P₂ + ΔP).",
    "explanation": "1) Công suất tác dụng đưa ra tải: P₂ = S.cosφ = 250 × 0,8 = 200 kW.\n2) Công suất vào: P₁ = P₂ + ΔP = 200 + 3 = 203 kW.\n3) Hiệu suất: η = 200/203 ≈ 0,985 = 98,5%.\nĐáp án 98,8% do dùng S thay P₂ (250/253). Đáp án 97% do hiểu nhầm tổn hao 3 kW là 3%. Đáp án 1,5% là tỉ lệ tổn hao (3/203), không phải hiệu suất."
  },
  {
    "id": "T12_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp ba pha",
    "category": "theory",
    "difficulty": "hard",
    "question": "So với máy biến áp hai cuộn dây có cùng công suất, máy biến áp tự ngẫu có nhược điểm chính nào?",
    "options": [
      "Không thay đổi được điện áp",
      "Chỉ dùng được với dòng điện một chiều",
      "Giữa cuộn sơ cấp và thứ cấp có liên hệ điện trực tiếp, không cách li",
      "Tổn hao đồng và sắt lớn hơn"
    ],
    "correctIndex": 2,
    "hint": "Máy tự ngẫu có chung một phần cuộn dây cho cả sơ cấp và thứ cấp.",
    "explanation": "Máy biến áp tự ngẫu chỉ có một cuộn dây, sơ cấp và thứ cấp dùng chung một phần cuộn dây. Ưu điểm là tiết kiệm đồng, nhẹ, tổn hao nhỏ, hiệu suất cao. Nhược điểm chính là giữa hai phía có liên hệ trực tiếp về điện, không cách li như máy hai cuộn dây nên kém an toàn (điện áp cao có thể lọt sang phía hạ áp khi sự cố).\nVì thế các thiết bị cần cách li an toàn (đèn 36 V cho nơi ẩm ướt) phải dùng máy hai cuộn dây."
  },
  {
    "id": "T12_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp ba pha",
    "category": "application",
    "difficulty": "hard",
    "question": "Một máy biến áp tự ngẫu có cuộn dây 880 vòng được nối vào nguồn 220 V (toàn bộ cuộn dây). Để lấy ra điện áp 36 V thì cần lấy đầu ra tại vị trí cách đầu chung bao nhiêu vòng?",
    "options": [
      "880 vòng",
      "5378 vòng",
      "144 vòng",
      "36 vòng"
    ],
    "correctIndex": 2,
    "hint": "Điện áp tỉ lệ với số vòng: U₂/U₁ = N₂/N₁.",
    "explanation": "1) Với máy tự ngẫu lí tưởng: U₂/U₁ = N₂/N₁.\n2) N₂ = N₁.U₂/U₁ = 880 × 36/220 = 144 vòng.\n3) Mỗi vòng dây ứng với 220/880 = 0,25 V nên 36 V cần 36/0,25 = 144 vòng, kết quả trùng khớp.\nĐáp án 5378 vòng có được khi lấy ngược tỉ số (880 × 220/36); 880 vòng là toàn bộ cuộn dây (cho 220 V); 36 vòng chỉ nhầm số vòng với số vôn."
  },
  {
    "id": "T12_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Động cơ không đồng bộ ba pha",
    "category": "theory",
    "difficulty": "easy",
    "question": "Động cơ không đồng bộ ba pha gồm hai bộ phận chính nào?",
    "options": [
      "Cuộn sơ cấp và cuộn thứ cấp",
      "Phần cảm (nam châm vĩnh cửu) và phần ứng",
      "Stato (có ba cuộn dây) và rôto (lồng sóc hoặc dây quấn)",
      "Cổ góp và chổi than"
    ],
    "correctIndex": 2,
    "hint": "Một bộ phận đứng yên tạo từ trường quay, một bộ phận quay bên trong.",
    "explanation": "Động cơ không đồng bộ ba pha gồm stato (phần đứng yên, có lõi thép và ba cuộn dây đặt lệch nhau 120° trong không gian) và rôto (phần quay, loại lồng sóc hoặc loại dây quấn).\nCổ góp - chổi than là cấu tạo của động cơ một chiều; cuộn sơ cấp - thứ cấp là cấu tạo của máy biến áp; động cơ này không dùng nam châm vĩnh cửu."
  },
  {
    "id": "T12_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Động cơ không đồng bộ ba pha",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên lí làm việc của động cơ không đồng bộ ba pha dựa trên cơ sở nào?",
    "options": [
      "Hiện tượng quang điện làm rôto quay",
      "Tác dụng nhiệt của dòng điện làm giãn nở rôto",
      "Từ trường quay do dòng ba pha tạo ra quét qua rôto, cảm ứng dòng điện trong rôto và sinh lực từ làm rôto quay",
      "Dòng điện một chiều chạy qua cổ góp làm khung dây quay"
    ],
    "correctIndex": 2,
    "hint": "Ba dòng điện lệch pha 120° trong ba cuộn dây lệch 120° trong không gian tạo ra từ trường quay.",
    "explanation": "Dòng điện ba pha chạy trong ba cuộn dây stato lệch nhau 120° tạo ra từ trường quay với tốc độ n₁ = 60f/p. Từ trường quay cắt các thanh dẫn của rôto, cảm ứng ra suất điện động và dòng điện; dòng này chịu lực từ tạo mômen quay làm rôto quay theo chiều từ trường.\nCác phương án còn lại mô tả động cơ một chiều hoặc hiện tượng vật lí khác, không liên quan."
  },
  {
    "id": "T12_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Động cơ không đồng bộ ba pha",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao động cơ này được gọi là động cơ 'không đồng bộ'?",
    "options": [
      "Ba pha điện không cùng tần số",
      "Rôto và stato quay ngược chiều nhau",
      "Tốc độ quay của rôto luôn bằng tốc độ của từ trường quay",
      "Tốc độ quay của rôto luôn nhỏ hơn tốc độ của từ trường quay"
    ],
    "correctIndex": 3,
    "hint": "Nếu rôto quay cùng tốc độ với từ trường thì không còn cảm ứng điện từ trong rôto.",
    "explanation": "Để có suất điện động cảm ứng trong rôto thì từ trường quay phải quét qua rôto, nghĩa là n < n₁. Do rôto luôn quay chậm hơn từ trường quay nên gọi là 'không đồng bộ' (khác với động cơ đồng bộ có n = n₁). Độ chênh lệch được đặc trưng bằng hệ số trượt s = (n₁ - n)/n₁.\nPhương án 'bằng nhau' là đặc trưng của động cơ đồng bộ."
  },
  {
    "id": "T12_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Động cơ không đồng bộ ba pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Động cơ không đồng bộ ba pha có số đôi cực p = 2 được cấp điện tần số 50 Hz. Tốc độ từ trường quay là:",
    "options": [
      "750 vòng/phút",
      "3000 vòng/phút",
      "1000 vòng/phút",
      "1500 vòng/phút"
    ],
    "correctIndex": 3,
    "hint": "n₁ = 60.f/p (vòng/phút).",
    "explanation": "1) Công thức: n₁ = 60.f/p.\n2) Thay số: n₁ = 60 × 50/2 = 1500 vòng/phút.\nĐáp án 3000 vòng/phút ứng với p = 1; 1000 vòng/phút ứng với p = 3; 750 vòng/phút ứng với p = 4. Cần nhớ: số đôi cực tăng thì tốc độ giảm."
  },
  {
    "id": "T12_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Động cơ không đồng bộ ba pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Một động cơ không đồng bộ ba pha cấp điện 50 Hz có tốc độ từ trường quay 750 vòng/phút. Số đôi cực từ p là:",
    "options": [
      "3",
      "2",
      "4",
      "8"
    ],
    "correctIndex": 2,
    "hint": "Từ n₁ = 60f/p suy ra p = 60f/n₁.",
    "explanation": "1) p = 60.f/n₁ = 60 × 50/750 = 3000/750 = 4.\n2) Động cơ có 4 đôi cực (8 cực từ).\nKiểm tra các đáp án khác: p = 2 cho 1500 vòng/phút, p = 3 cho 1000 vòng/phút. Đáp án 8 là số cực từ (2p), không phải số đôi cực."
  },
  {
    "id": "T12_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Động cơ không đồng bộ ba pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Động cơ không đồng bộ ba pha có tốc độ từ trường quay n₁ = 1500 vòng/phút, tốc độ rôto n = 1440 vòng/phút. Hệ số trượt s là:",
    "options": [
      "0,4%",
      "4%",
      "60%",
      "96%"
    ],
    "correctIndex": 1,
    "hint": "s = (n₁ - n)/n₁.",
    "explanation": "1) Công thức: s = (n₁ - n)/n₁.\n2) Thay số: s = (1500 - 1440)/1500 = 60/1500 = 0,04 = 4%.\nĐáp án 96% là n/n₁ (tỉ số tốc độ), không phải hệ số trượt; 60 là độ chênh tốc độ (vòng/phút), không phải phần trăm; 0,4% sai do dịch dấu phẩy. Động cơ bình thường có s khoảng 2% - 6% lúc đầy tải."
  },
  {
    "id": "T12_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Động cơ không đồng bộ ba pha",
    "category": "theory",
    "difficulty": "medium",
    "question": "Muốn đảo chiều quay của động cơ không đồng bộ ba pha ta làm cách nào?",
    "options": [
      "Tăng điện áp nguồn lên cao hơn",
      "Nối dây trung tính vào stato",
      "Đổi chỗ hai trong ba dây pha cấp cho stato",
      "Đổi chỗ cả ba dây pha cho nhau theo vòng tròn"
    ],
    "correctIndex": 2,
    "hint": "Chiều quay của từ trường phụ thuộc vào thứ tự pha.",
    "explanation": "Chiều quay của từ trường quay phụ thuộc thứ tự pha A - B - C. Đổi chỗ hai pha bất kì làm thứ tự pha thành đảo ngược nên từ trường quay ngược lại, rôto quay ngược chiều.\nĐổi cả ba dây theo vòng tròn (A→B→C→A) vẫn giữ nguyên thứ tự pha nên không đổi chiều quay. Tăng điện áp chỉ làm tăng mômen, không đổi chiều."
  },
  {
    "id": "T12_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Động cơ không đồng bộ ba pha",
    "category": "application",
    "difficulty": "hard",
    "question": "Động cơ không đồng bộ ba pha 4 cực (p = 2), tần số 50 Hz, hệ số trượt s = 3%. Tốc độ quay của rôto là:",
    "options": [
      "1500 vòng/phút",
      "1485 vòng/phút",
      "1545 vòng/phút",
      "1455 vòng/phút"
    ],
    "correctIndex": 3,
    "hint": "n = n₁(1 - s) với n₁ = 60f/p.",
    "explanation": "1) Tốc độ từ trường quay: n₁ = 60 × 50/2 = 1500 vòng/phút.\n2) Từ s = (n₁ - n)/n₁ suy ra n = n₁(1 - s) = 1500 × (1 - 0,03) = 1500 × 0,97 = 1455 vòng/phút.\nĐáp án 1500 chỉ đúng khi s = 0; 1545 do cộng thay vì trừ; 1485 ứng với s = 1%. Rôto luôn quay chậm hơn từ trường nên n < n₁."
  },
  {
    "id": "T12_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Động cơ không đồng bộ ba pha",
    "category": "application",
    "difficulty": "hard",
    "question": "Động cơ ba pha có công suất cơ định mức 7,5 kW, hiệu suất η = 0,88, cosφ = 0,85, nối vào mạng có điện áp dây 380 V. Dòng điện dây xấp xỉ là:",
    "options": [
      "8,8 A",
      "26,4 A",
      "15,2 A",
      "13,4 A"
    ],
    "correctIndex": 2,
    "hint": "Công suất điện P₁ = P_cơ/η rồi I = P₁/(√3.Ud.cosφ).",
    "explanation": "1) Công suất điện động cơ nhận: P₁ = P_cơ/η = 7500/0,88 ≈ 8523 W.\n2) Mẫu: √3.Ud.cosφ = 1,732 × 380 × 0,85 ≈ 559,4.\n3) I = 8523/559,4 ≈ 15,2 A.\nĐáp án 13,4 A do quên chia cho hiệu suất; 26,4 A do quên √3; 8,8 A do dùng hệ số 3 thay cho √3."
  },
  {
    "id": "T12_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Động cơ không đồng bộ ba pha",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một động cơ không đồng bộ ba pha có p = 2 được cấp qua biến tần, tần số đầu ra giảm từ 50 Hz xuống 25 Hz. Tốc độ từ trường quay mới là:",
    "options": [
      "3000 vòng/phút",
      "750 vòng/phút",
      "1500 vòng/phút",
      "375 vòng/phút"
    ],
    "correctIndex": 1,
    "hint": "n₁ tỉ lệ thuận với tần số: n₁ = 60f/p.",
    "explanation": "1) Công thức: n₁ = 60.f/p = 60 × 25/2 = 750 vòng/phút.\n2) Tốc độ giảm một nửa vì f giảm một nửa (p không đổi).\nĐáp án 1500 là tốc độ ở 50 Hz (chưa đổi); 375 do giảm tới 4 lần; 3000 ứng với tăng tần số lên 100 Hz. Biến tần là phương pháp điều chỉnh tốc độ êm, hiệu quả và được dùng phổ biến trong công nghiệp."
  },
  {
    "id": "T12_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập chặng 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong hệ thống điện ba pha bốn dây, điện áp dây 380 V thì điện áp pha là bao nhiêu?",
    "options": [
      "660 V",
      "110 V",
      "220 V",
      "380 V"
    ],
    "correctIndex": 2,
    "hint": "Nối sao: điện áp pha bằng điện áp dây chia √3.",
    "explanation": "Với nguồn nối sao đối xứng, Ud = √3.Up nên Up = Ud/√3 = 380/1,732 ≈ 220 V.\nCác đáp án khác sai: 380 V là điện áp dây; 660 V ≈ 380 × √3 nhân sai chiều; 110 V = 220/2 không có cơ sở.\nHệ thống 380/220 V là chuẩn của lưới hạ áp Việt Nam."
  },
  {
    "id": "T12_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập chặng 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Máy biến áp có thể thay đổi điện áp của loại dòng điện nào?",
    "options": [
      "Cả dòng điện một chiều và xoay chiều như nhau",
      "Chỉ dòng điện có tần số trên 1 MHz",
      "Dòng điện một chiều không đổi",
      "Dòng điện xoay chiều"
    ],
    "correctIndex": 3,
    "hint": "Cần từ thông biến thiên theo thời gian.",
    "explanation": "Máy biến áp làm việc dựa trên cảm ứng điện từ, cần từ thông biến thiên nên chỉ làm việc với dòng điện xoay chiều (thường 50 Hz). Dòng một chiều không đổi chỉ làm nóng cuộn dây và không truyền được năng lượng sang thứ cấp.\nMáy biến áp công suất lớn dùng tần số 50 Hz chứ không phải tần số cao trên 1 MHz (loại đó thuộc nguồn xung)."
  },
  {
    "id": "T12_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập chặng 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Công thức tính tốc độ từ trường quay của động cơ không đồng bộ ba pha (n₁ tính bằng vòng/phút, f là tần số, p là số đôi cực) là:",
    "options": [
      "n₁ = 60f/p",
      "n₁ = 2πf/p",
      "n₁ = f/(60p)",
      "n₁ = 60p/f"
    ],
    "correctIndex": 0,
    "hint": "Tần số tăng thì tốc độ tăng, số đôi cực tăng thì tốc độ giảm.",
    "explanation": "Từ trường quay thực hiện f/p vòng trong 1 giây, tức n₁ = 60f/p vòng/phút. Ví dụ: f = 50 Hz, p = 1 cho 3000 vòng/phút; p = 2 cho 1500 vòng/phút.\nCác công thức còn lại sai về quan hệ tỉ lệ: n₁ không thể tỉ lệ thuận với p hay tỉ lệ nghịch với f, còn 2πf/p là tốc độ góc (rad/s) khi p = 1 chứ không có đơn vị vòng/phút."
  },
  {
    "id": "T12_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập chặng 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ba điện trở mỗi cái 10 Ω nối hình sao vào mạng ba pha 380/220 V. Tổng công suất tiêu thụ xấp xỉ là:",
    "options": [
      "25,1 kW",
      "14,5 kW",
      "43,3 kW",
      "4,8 kW"
    ],
    "correctIndex": 1,
    "hint": "Mỗi pha chịu 220 V: P = 3.Up²/R.",
    "explanation": "1) Nối sao nên Up = 220 V; công suất một pha P₁ = Up²/R = 220²/10 = 4840 W.\n2) Tổng: P = 3 × 4840 = 14 520 W ≈ 14,5 kW.\nĐáp án 4,8 kW chỉ là một pha; 43,3 kW là công suất khi đấu tam giác (3 × 380²/10 = 43 320 W); 25,1 kW = 14,5 × √3 do nhân sai hệ số."
  },
  {
    "id": "T12_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập chặng 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Máy biến áp lí tưởng 220 V/110 V, dòng điện thứ cấp I₂ = 5 A. Dòng điện sơ cấp I₁ là:",
    "options": [
      "5 A",
      "10 A",
      "1,25 A",
      "2,5 A"
    ],
    "correctIndex": 3,
    "hint": "Máy lí tưởng bảo toàn công suất: U₁I₁ = U₂I₂.",
    "explanation": "1) Máy lí tưởng: U₁.I₁ = U₂.I₂.\n2) I₁ = I₂.U₂/U₁ = 5 × 110/220 = 2,5 A.\n3) Máy hạ áp nên dòng sơ cấp nhỏ hơn dòng thứ cấp.\nĐáp án 10 A do lấy ngược tỉ số; 5 A chỉ đúng khi U₁ = U₂; 1,25 A do chia thêm một lần cho 2."
  },
  {
    "id": "T12_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập chặng 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Động cơ không đồng bộ ba pha có tốc độ từ trường quay 1000 vòng/phút, tốc độ rôto 940 vòng/phút. Hệ số trượt là:",
    "options": [
      "0,6%",
      "6%",
      "60%",
      "94%"
    ],
    "correctIndex": 1,
    "hint": "s = (n₁ - n)/n₁.",
    "explanation": "1) s = (1000 - 940)/1000 = 60/1000 = 0,06 = 6%.\n2) Giá trị này hợp lí: động cơ làm việc có hệ số trượt vài phần trăm.\nĐáp án 94% là tỉ số n/n₁; 60% do chia nhầm cho 100; 0,6% do dịch dấu phẩy."
  },
  {
    "id": "T12_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập chặng 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đường dây truyền tải ba pha, công suất 20 MW, điện áp dây 220 kV, cosφ = 1, điện trở mỗi dây 10 Ω. Công suất hao phí trên đường dây xấp xỉ là:",
    "options": [
      "82,6 kW",
      "27,5 kW",
      "8,26 kW",
      "248 kW"
    ],
    "correctIndex": 0,
    "hint": "Dòng dây I = P/(√3.Ud.cosφ); hao phí ΔP = 3.I².R.",
    "explanation": "1) Dòng điện dây: I = 20×10⁶/(1,732 × 220×10³) = 20×10⁶/381 050 ≈ 52,49 A.\n2) Hao phí trên ba dây: ΔP = 3.I².R = 3 × 52,49² × 10 ≈ 3 × 2755 × 10 ≈ 82 600 W ≈ 82,6 kW.\nĐáp án 27,5 kW chỉ là hao phí của một dây; 248 kW do nhân thêm 3 lần nữa; 8,26 kW do tính thiếu một hệ số 10."
  },
  {
    "id": "T12_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập chặng 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Máy biến áp ba pha 10/0,4 kV nối Δ/Y, công suất định mức 160 kVA. Dòng điện dây định mức phía thứ cấp xấp xỉ là:",
    "options": [
      "400 A",
      "133 A",
      "231 A",
      "693 A"
    ],
    "correctIndex": 2,
    "hint": "I₂ = S/(√3.U₂) với U₂ = 400 V.",
    "explanation": "1) Công thức: I₂đm = S_đm/(√3.U₂đm) = 160 000/(1,732 × 400) = 160 000/692,8 ≈ 231 A.\n2) Dòng sơ cấp tương ứng I₁đm = 160/(1,732 × 10) ≈ 9,24 A.\nĐáp án 400 A do chia S cho U mà quên √3 (160/0,4); 133 A do chia cho 3 thay vì √3; 693 A do nhân với √3 thay vì chia."
  },
  {
    "id": "T12_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập chặng 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Động cơ không đồng bộ ba pha 4 cực, tần số lưới 50 Hz, đang chạy với hệ số trượt s = 4%. Tần số của dòng điện cảm ứng trong rôto là:",
    "options": [
      "1 Hz",
      "2 Hz",
      "48 Hz",
      "50 Hz"
    ],
    "correctIndex": 1,
    "hint": "Từ trường quay chỉ chuyển động tương đối với rôto với tốc độ (n₁ - n): f₂ = s.f₁.",
    "explanation": "1) Tốc độ từ trường quay: n₁ = 60 × 50/2 = 1500 vòng/phút; tốc độ rôto n = 1500 × 0,96 = 1440 vòng/phút.\n2) Tốc độ tương đối giữa từ trường và rôto là n₁ - n = 60 vòng/phút = 1 vòng/s, với 2 đôi cực thì tần số f₂ = p.(n₁ - n)/60 = 2 × 60/60 = 2 Hz.\n3) Hoặc f₂ = s.f₁ = 0,04 × 50 = 2 Hz.\nĐáp án 50 Hz chỉ đúng lúc khởi động (s = 1); 48 Hz do lấy f₁ - f₂; 1 Hz do quên số đôi cực."
  },
  {
    "id": "T12_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập chặng 1",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một phân xưởng có tải ba pha công suất tác dụng 30 kW, cosφ = 0,7. Công suất phản kháng cần bù bằng tụ để nâng hệ số công suất lên 0,95 là (xấp xỉ):",
    "options": [
      "40,5 kvar",
      "20,7 kvar",
      "9,9 kvar",
      "30,6 kvar"
    ],
    "correctIndex": 1,
    "hint": "Q_c = P.(tanφ₁ - tanφ₂).",
    "explanation": "1) cosφ₁ = 0,7 → tanφ₁ = √(1 - 0,49)/0,7 ≈ 1,020; cosφ₂ = 0,95 → tanφ₂ = √(1 - 0,9025)/0,95 ≈ 0,329.\n2) Q_c = P.(tanφ₁ - tanφ₂) = 30 × (1,020 - 0,329) ≈ 20,7 kvar.\nĐáp án 30,6 kvar là công suất phản kháng trước khi bù (30 × 1,020); 9,9 kvar là công suất phản kháng còn lại sau khi bù (30 × 0,329); 40,5 kvar do cộng hai giá trị tan thay vì trừ."
  },
  {
    "id": "T12_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện bảo vệ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cầu chì bảo vệ mạch điện bằng nguyên tắc nào?",
    "options": [
      "Làm tăng điện trở để giảm điện áp",
      "Dây chảy tự động ngắt rồi đóng lại khi hết sự cố",
      "Từ trường của cuộn dây hút thanh sắt để ngắt mạch",
      "Dây chảy nóng chảy và đứt khi dòng điện vượt quá giá trị cho phép, làm hở mạch"
    ],
    "correctIndex": 3,
    "hint": "Cầu chì là khí cụ điện chỉ dùng một lần, sau khi tác động phải thay dây chảy.",
    "explanation": "Cầu chì có dây chảy làm bằng chì hoặc hợp kim dễ nóng chảy mắc nối tiếp với mạch. Khi quá tải hoặc ngắn mạch, dòng lớn làm dây chảy nóng đến nhiệt độ nóng chảy, dây đứt và mạch hở, bảo vệ thiết bị.\nSau khi tác động, dây chảy bị hỏng phải thay mới, cầu chì không tự đóng lại như aptomat. Cuộn dây hút thanh sắt là nguyên lí của cơ cấu từ (aptomat, rơle điện từ)."
  },
  {
    "id": "T12_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện bảo vệ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ưu điểm lớn nhất của aptomat so với cầu chì trong mạng điện sinh hoạt là gì?",
    "options": [
      "Không bao giờ bị ngắt khi ngắn mạch",
      "Chỉ bảo vệ khi điện áp tăng cao",
      "Có thể đóng lại để sử dụng tiếp sau khi khắc phục sự cố, không phải thay linh kiện",
      "Có giá rẻ hơn cầu chì"
    ],
    "correctIndex": 2,
    "hint": "Nhắc lại: cầu chì cháy phải thay dây chảy, còn aptomat chỉ cần gạt cần đóng lại.",
    "explanation": "Aptomat (CB) tích hợp chức năng đóng cắt và bảo vệ quá tải, ngắn mạch. Khi tác động (nhảy), chỉ cần khắc phục sự cố rồi gạt cần đóng lại, không phải thay thế linh kiện như cầu chì. Aptomat còn tác động nhanh, chính xác và dùng được làm công tắc tổng.\nGiá aptomat thường cao hơn cầu chì; aptomat tác động khi ngắn mạch (nên đáp án 'không bao giờ ngắt' là sai) và không chuyên bảo vệ điện áp tăng."
  },
  {
    "id": "T12_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện bảo vệ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Rơle nhiệt trong mạch điều khiển động cơ điện có chức năng chính là bảo vệ chống:",
    "options": [
      "Ngắn mạch tức thời",
      "Quá tải (dòng điện lớn hơn định mức kéo dài)",
      "Điện giật cho người",
      "Sụt tần số lưới điện"
    ],
    "correctIndex": 1,
    "hint": "Rơle nhiệt dùng băng kép nóng lên và uốn cong nên cần có thời gian tác động.",
    "explanation": "Rơle nhiệt có băng kép (hai kim loại có hệ số giãn nở khác nhau). Khi dòng điện lớn hơn định mức kéo dài, băng kép nóng lên, cong và đẩy cơ cấu mở tiếp điểm thường đóng trong mạch điều khiển để cắt contactor, bảo vệ động cơ khi quá tải.\nVì băng kép nóng lên chậm nên không kịp bảo vệ ngắn mạch (dòng rất lớn, tức thời) - việc đó do cầu chì hoặc aptomat đảm nhiệm. Rơle nhiệt cũng không chống điện giật."
  },
  {
    "id": "T12_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện bảo vệ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong aptomat thông dụng, bộ phận nào tác động nhanh để cắt mạch khi xảy ra ngắn mạch?",
    "options": [
      "Điện trở nhiệt NTC",
      "Băng kép (cơ cấu nhiệt)",
      "Tụ điện lọc",
      "Cơ cấu điện từ (cuộn dây và lõi sắt)"
    ],
    "correctIndex": 3,
    "hint": "Ngắn mạch có dòng rất lớn, cần cơ cấu phản ứng gần như tức thời.",
    "explanation": "Aptomat có hai cơ cấu bảo vệ: cơ cấu nhiệt (băng kép) tác động chậm, bảo vệ quá tải; cơ cấu điện từ (cuộn dây tạo từ trường hút lõi sắt) tác động rất nhanh (vài mili giây) khi dòng ngắn mạch lớn gấp nhiều lần định mức.\nBăng kép cần thời gian nóng lên nên không kịp bảo vệ ngắn mạch; NTC và tụ điện không phải bộ phận cắt mạch trong aptomat."
  },
  {
    "id": "T12_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện bảo vệ",
    "category": "application",
    "difficulty": "medium",
    "question": "Một mạch điện gia đình có các thiết bị tổng công suất 3,3 kW, điện áp 220 V. Biết aptomat được chọn theo dãy 6 - 10 - 16 - 20 - 25 - 32 A và nên có hệ số dự phòng khoảng 1,25. Dòng định mức aptomat nên chọn là:",
    "options": [
      "20 A",
      "32 A",
      "10 A",
      "6 A"
    ],
    "correctIndex": 0,
    "hint": "Tính dòng làm việc I = P/U, nhân hệ số dự phòng rồi chọn giá trị chuẩn gần nhất không nhỏ hơn.",
    "explanation": "1) Dòng làm việc: I = P/U = 3300/220 = 15 A.\n2) Dòng chọn tối thiểu: 1,25 × 15 = 18,75 A.\n3) Chọn giá trị chuẩn nhỏ nhất không nhỏ hơn 18,75 A là 20 A.\nAptomat 10 A và 6 A nhỏ hơn dòng làm việc nên sẽ nhảy liên tục. Aptomat 32 A quá lớn, dòng 25 - 30 A chạy trong dây tiết diện nhỏ vẫn không làm aptomat nhảy, dây dẫn có thể quá nóng, mất tác dụng bảo vệ."
  },
  {
    "id": "T12_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện bảo vệ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vì sao tuyệt đối không được dùng dây đồng hoặc dây thép to thay cho dây chảy của cầu chì?",
    "options": [
      "Vì dây đồng làm tăng điện áp trong mạch",
      "Vì dây đồng bị gỉ nhanh hơn chì",
      "Dây đồng, thép chịu được dòng lớn hơn nhiều nên khi quá tải không đứt, mất tác dụng bảo vệ và dây dẫn có thể cháy",
      "Vì dây đồng dẫn điện kém hơn chì"
    ],
    "correctIndex": 2,
    "hint": "Dây chảy phải nóng chảy ở dòng định mức đã tính cho dây dẫn của mạch.",
    "explanation": "Dây chảy được chọn sao cho nóng chảy khi dòng vượt giá trị an toàn của dây dẫn và thiết bị. Dây đồng hoặc thép có nhiệt độ nóng chảy cao và tiết diện lớn nên không đứt khi quá tải; dòng lớn tiếp tục chạy làm dây dẫn, cách điện nóng lên, dễ gây cháy nổ.\nDây đồng dẫn điện tốt hơn chì (chứ không kém) và chuyện gỉ hay điện áp không phải lí do chính."
  },
  {
    "id": "T12_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện bảo vệ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hai thông số định mức cơ bản nhất cần xem khi chọn aptomat hoặc cầu chì là:",
    "options": [
      "Dòng điện định mức và điện áp định mức (kèm khả năng cắt ngắn mạch)",
      "Tần số và nhiệt độ môi trường",
      "Màu sắc và kích thước vỏ",
      "Khối lượng và giá thành"
    ],
    "correctIndex": 0,
    "hint": "Khí cụ bảo vệ phải chịu được dòng làm việc và điện áp của mạch mà nó bảo vệ.",
    "explanation": "Khi chọn khí cụ bảo vệ cần quan tâm: dòng điện định mức I_đm (lớn hơn dòng làm việc của tải), điện áp định mức U_đm (không nhỏ hơn điện áp mạng) và dòng cắt ngắn mạch (khả năng ngắt an toàn dòng ngắn mạch có thể xảy ra tại điểm lắp, thường ghi 4,5 kA hoặc 6 kA).\nMàu sắc, kích thước, khối lượng hay giá thành không quyết định khả năng bảo vệ."
  },
  {
    "id": "T12_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện bảo vệ",
    "category": "application",
    "difficulty": "hard",
    "question": "Một ổ cắm đôi (chịu tối đa 16 A) cùng lúc cấp điện cho bàn là 1,1 kW, bếp điện 2 kW và ấm đun nước 1,5 kW ở 220 V. Tổng dòng điện qua ổ cắm xấp xỉ là:",
    "options": [
      "20,9 A",
      "6,8 A",
      "4,6 A",
      "9,1 A"
    ],
    "correctIndex": 0,
    "hint": "Cộng công suất rồi I = P/U (các thiết bị thuần trở, cosφ = 1).",
    "explanation": "1) Tổng công suất: 1,1 + 2 + 1,5 = 4,6 kW = 4600 W.\n2) Dòng điện: I = P/U = 4600/220 ≈ 20,9 A.\n3) Giá trị này lớn hơn 16 A nên ổ cắm bị quá tải, dây và tiếp điểm nóng, có nguy cơ cháy.\nĐáp án 9,1 A chỉ là dòng của bếp (2000/220); 6,8 A chỉ là của ấm (1500/220); 4,6 A do lấy số kW làm số A (nhầm đơn vị)."
  },
  {
    "id": "T12_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện bảo vệ",
    "category": "application",
    "difficulty": "hard",
    "question": "Tại một điểm của mạng điện 220 V, điện trở tổng cộng của mạch khi xảy ra ngắn mạch là 0,11 Ω. Dòng điện ngắn mạch xấp xỉ là:",
    "options": [
      "24,2 A",
      "20 000 A",
      "200 A",
      "2000 A"
    ],
    "correctIndex": 3,
    "hint": "Định luật Ôm: I = U/R.",
    "explanation": "1) Khi ngắn mạch, dòng chỉ bị giới hạn bởi điện trở rất nhỏ của dây dẫn: I = U/R.\n2) Thay số: I = 220/0,11 = 2000 A.\n3) Dòng này gấp hàng trăm lần dòng làm việc (vài chục A), nên khí cụ bảo vệ phải cắt gần như tức thời và có dòng cắt không nhỏ hơn 2 kA.\nĐáp án 24,2 A do nhân thay vì chia (220 × 0,11); 20 000 A và 200 A sai bậc 10 do bấm sai dấu phẩy."
  },
  {
    "id": "T12_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện bảo vệ",
    "category": "application",
    "difficulty": "hard",
    "question": "Động cơ ba pha tiêu thụ công suất điện 5,5 kW, cosφ = 0,85, điện áp dây 380 V. Dòng điện định mức xấp xỉ để chỉnh rơle nhiệt là:",
    "options": [
      "29,4 A",
      "8,4 A",
      "17,0 A",
      "9,8 A"
    ],
    "correctIndex": 3,
    "hint": "I = P/(√3.Ud.cosφ).",
    "explanation": "1) Công thức: I = P/(√3.Ud.cosφ).\n2) Mẫu số: 1,732 × 380 × 0,85 ≈ 559,4.\n3) I = 5500/559,4 ≈ 9,8 A, rơle nhiệt được chỉnh gần giá trị dòng này (khoảng 9,8 - 10 A).\nĐáp án 17,0 A do quên √3 (5500/(380 × 0,85)); 8,4 A do quên cosφ (5500/658,2); 29,4 A do tính theo điện áp pha 220 V không chia √3."
  },
  {
    "id": "T12_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện đóng cắt và điều khiển",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công tắc điện trong nhà có chức năng gì?",
    "options": [
      "Biến đổi điện áp xoay chiều",
      "Bảo vệ mạch khi ngắn mạch",
      "Đóng, cắt dòng điện cho thiết bị (như đèn, quạt) bằng tay",
      "Đo điện năng tiêu thụ"
    ],
    "correctIndex": 2,
    "hint": "Hãy nghĩ đến thao tác bật tắt đèn hằng ngày.",
    "explanation": "Công tắc điện dùng để đóng, cắt mạch điện của thiết bị tiêu thụ công suất nhỏ (đèn, quạt) bằng thao tác tay. Trong mạch, công tắc phải mắc nối tiếp với thiết bị và mắc vào dây pha để khi tắt thì thiết bị không còn mang điện.\nChức năng bảo vệ do cầu chì, aptomat đảm nhiệm; đo điện năng là việc của công tơ; biến đổi điện áp là việc của máy biến áp."
  },
  {
    "id": "T12_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện đóng cắt và điều khiển",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong mạch điều khiển động cơ, nút nhấn dùng để dừng (Stop) thường là loại nào?",
    "options": [
      "Nút nhấn tự giữ cơ khí vĩnh viễn",
      "Nút nhấn cảm ứng điện dung",
      "Nút nhấn thường mở (NO)",
      "Nút nhấn thường đóng (NC)"
    ],
    "correctIndex": 3,
    "hint": "Khi ấn nút Stop thì mạch phải bị cắt; khi không ấn mạch phải thông.",
    "explanation": "Nút nhấn thường đóng (NC) có tiếp điểm đóng khi không bị tác động và mở ra khi ấn. Vì vậy nút Stop dùng loại NC mắc nối tiếp trong mạch cuộn hút: ấn Stop làm hở mạch, cuộn hút mất điện, động cơ dừng.\nNút Start thì dùng loại thường mở (NO): ấn vào mới đóng mạch cho cuộn hút."
  },
  {
    "id": "T12_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện đóng cắt và điều khiển",
    "category": "theory",
    "difficulty": "easy",
    "question": "Contactor (khởi động từ) là khí cụ điện dùng để:",
    "options": [
      "Đóng cắt từ xa các mạch điện công suất lớn bằng lực hút của nam châm điện",
      "Đo dòng điện trong mạch",
      "Lọc nhiễu điện từ",
      "Biến đổi điện áp xoay chiều thành một chiều"
    ],
    "correctIndex": 0,
    "hint": "Cuộn hút nhỏ, điều khiển được tiếp điểm chịu dòng lớn.",
    "explanation": "Contactor gồm cuộn hút, mạch từ, các tiếp điểm chính (chịu dòng lớn trong mạch động lực) và tiếp điểm phụ (mạch điều khiển). Khi cuộn hút có điện, lõi thép hút nắp làm các tiếp điểm đổi trạng thái, cho phép điều khiển động cơ công suất lớn từ xa bằng tín hiệu điện nhỏ.\nNó không đo dòng, không biến đổi điện áp và không dùng để lọc nhiễu."
  },
  {
    "id": "T12_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện đóng cắt và điều khiển",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tiếp điểm chính của contactor được dùng trong mạch nào?",
    "options": [
      "Mạch tín hiệu báo đèn",
      "Mạch động lực (mạch công suất đưa điện tới động cơ)",
      "Mạch điều khiển điện áp thấp bằng vi điều khiển",
      "Mạch nối đất bảo vệ"
    ],
    "correctIndex": 1,
    "hint": "Tiếp điểm chính có kích thước lớn và chịu dòng điện lớn.",
    "explanation": "Contactor có hai loại tiếp điểm: tiếp điểm chính (có kích thước lớn, thường có 3 cặp cho ba pha) đóng cắt mạch động lực, chịu dòng lớn của động cơ; tiếp điểm phụ nhỏ hơn, dùng trong mạch điều khiển, tự giữ và tín hiệu.\nMạch tín hiệu, mạch vi điều khiển chỉ dòng rất nhỏ nên dùng tiếp điểm phụ hoặc rơle trung gian. Không dùng tiếp điểm contactor để nối đất."
  },
  {
    "id": "T12_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện đóng cắt và điều khiển",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi cuộn hút của contactor có điện thì các tiếp điểm thay đổi trạng thái như thế nào?",
    "options": [
      "Tiếp điểm thường mở vẫn mở, thường đóng vẫn đóng",
      "Tất cả tiếp điểm đều mở ra",
      "Tất cả tiếp điểm đều đóng lại",
      "Tiếp điểm thường mở đóng lại, tiếp điểm thường đóng mở ra"
    ],
    "correctIndex": 3,
    "hint": "Từ 'thường' chỉ trạng thái khi cuộn hút chưa có điện.",
    "explanation": "Trạng thái 'thường mở' (NO) và 'thường đóng' (NC) được định nghĩa lúc cuộn hút chưa có điện. Khi cuộn hút có điện, lõi thép hút nên mọi tiếp điểm đảo trạng thái: NO đóng lại, NC mở ra. Khi cuộn hút mất điện, lò xo đưa các tiếp điểm về vị trí ban đầu.\nCác phương án còn lại bỏ qua việc tiếp điểm NC và NO tác động ngược nhau."
  },
  {
    "id": "T12_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện đóng cắt và điều khiển",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong mạch khởi động động cơ có tự giữ, tiếp điểm phụ của contactor được mắc như thế nào với nút nhấn Start (thường mở)?",
    "options": [
      "Tiếp điểm phụ thường mở mắc song song với nút Start",
      "Tiếp điểm phụ thường mở mắc nối tiếp với nút Start",
      "Tiếp điểm phụ thường đóng mắc song song với nút Start",
      "Tiếp điểm phụ thường đóng mắc nối tiếp với nút Stop và Start"
    ],
    "correctIndex": 0,
    "hint": "Sau khi nhả nút Start, cuộn hút phải vẫn có điện nhờ một đường khác.",
    "explanation": "1) Ấn Start: cuộn hút có điện, contactor hút, tiếp điểm phụ thường mở đóng lại.\n2) Tiếp điểm này mắc song song với Start nên khi nhả nút Start, cuộn hút vẫn được cấp điện qua tiếp điểm phụ: đó là tự giữ (duy trì).\n3) Ấn Stop (thường đóng, nối tiếp) làm mất điện cuộn hút, tự giữ cũng mất. Nhờ vậy khi mất điện lưới rồi có lại, động cơ không tự chạy lại, bảo đảm an toàn.\nNối tiếp với Start thì không tự giữ được, vì tiếp điểm chưa đóng khi chưa ấn Start."
  },
  {
    "id": "T12_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện đóng cắt và điều khiển",
    "category": "theory",
    "difficulty": "medium",
    "question": "Rơle trung gian thường được dùng với mục đích nào trong mạch điều khiển?",
    "options": [
      "Bảo vệ động cơ khi quá tải",
      "Chuyển dòng một chiều thành xoay chiều",
      "Khuếch đại tín hiệu điều khiển và tăng số tiếp điểm điều khiển",
      "Đo nhiệt độ môi trường"
    ],
    "correctIndex": 2,
    "hint": "Rơle trung gian có cuộn hút nhỏ và nhiều cặp tiếp điểm.",
    "explanation": "Rơle trung gian có cấu tạo như contactor nhỏ, cuộn hút dùng dòng bé, nhiều cặp tiếp điểm. Nó dùng để khuếch đại tín hiệu (tín hiệu nhỏ điều khiển mạch có dòng lớn hơn), nhân tiếp điểm và cách li mạch điều khiển điện áp thấp với mạch điện áp cao.\nBảo vệ quá tải là nhiệm vụ của rơle nhiệt; rơle trung gian không đo nhiệt độ, không đổi loại dòng điện."
  },
  {
    "id": "T12_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện đóng cắt và điều khiển",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong mạch đảo chiều quay động cơ ba pha dùng hai contactor (thuận và nghịch), vì sao phải có khóa liên động giữa hai contactor?",
    "options": [
      "Để hai contactor không thể cùng đóng, tránh ngắn mạch giữa các pha trong mạch động lực",
      "Để giảm điện áp đặt vào động cơ",
      "Để động cơ tự đảo chiều liên tục",
      "Để tăng tốc độ động cơ"
    ],
    "correctIndex": 0,
    "hint": "Hai contactor thuận, nghịch hoán đổi thứ tự hai dây pha.",
    "explanation": "Contactor thuận và nghịch cấp điện cho động cơ với thứ tự pha khác nhau (hoán đổi hai dây pha). Nếu cả hai cùng đóng thì hai dây pha bị nối thẳng với nhau qua các tiếp điểm chính, gây ngắn mạch pha - pha rất nguy hiểm.\nKhóa liên động (dùng tiếp điểm phụ thường đóng của contactor này mắc nối tiếp vào cuộn hút của contactor kia, hoặc khóa cơ khí) bảo đảm khi một contactor đã đóng thì contactor còn lại không thể đóng. Khóa liên động không liên quan đến tốc độ hay điện áp động cơ."
  },
  {
    "id": "T12_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện đóng cắt và điều khiển",
    "category": "application",
    "difficulty": "hard",
    "question": "Để rơle nhiệt cắt contactor khi động cơ quá tải, tiếp điểm của rơle nhiệt phải đặt ở vị trí nào?",
    "options": [
      "Tiếp điểm thường mở của rơle nhiệt mắc song song với nút Start",
      "Tiếp điểm thường mở mắc nối tiếp với nút Stop",
      "Tiếp điểm thường đóng của rơle nhiệt mắc nối tiếp trong mạch cuộn hút contactor",
      "Tiếp điểm thường đóng mắc song song với cuộn hút"
    ],
    "correctIndex": 2,
    "hint": "Khi quá tải thì tiếp điểm phải ngắt (mở) mạch cuộn hút.",
    "explanation": "Phần tử nhiệt của rơle nhiệt mắc nối tiếp trong mạch động lực; tiếp điểm của nó (loại thường đóng) mắc nối tiếp trong mạch điều khiển với cuộn hút. Khi quá tải, băng kép nóng cong, mở tiếp điểm thường đóng này, cuộn hút mất điện, contactor nhả, động cơ dừng.\nNếu dùng tiếp điểm thường mở thì ở trạng thái bình thường mạch cuộn hút hở, động cơ không chạy được; mắc song song với cuộn hút hay với Start sẽ không cắt được mạch."
  },
  {
    "id": "T12_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khí cụ điện đóng cắt và điều khiển",
    "category": "application",
    "difficulty": "hard",
    "question": "Một contactor có cuộn hút định mức 220 V xoay chiều, nếu vô ý cấp vào hai pha của lưới 380 V thì có thể xảy ra điều gì?",
    "options": [
      "Dòng qua cuộn hút tăng rất lớn, cuộn dây nóng và có thể cháy",
      "Contactor hoạt động bình thường nhưng nhả chậm hơn",
      "Contactor không hút nhưng cuộn hút không bị hỏng",
      "Điện áp trên cuộn hút giảm xuống còn 127 V"
    ],
    "correctIndex": 0,
    "hint": "Điện áp đặt vào cuộn dây lớn hơn định mức 380/220 ≈ 1,7 lần.",
    "explanation": "Cuộn hút thiết kế để làm việc ở 220 V. Cấp 380 V (gấp khoảng 1,73 lần định mức), dòng điện và từ thông tăng vượt mức, tổn hao đồng và tổn hao sắt tăng mạnh, cuộn dây nóng nhanh, cháy cách điện trong thời gian ngắn.\nĐiện áp 380 V đặt trực tiếp lên cuộn nên không giảm xuống 127 V. Ngược lại, nếu cấp điện áp quá thấp thì cuộn hút không đủ lực hút, contactor kêu rung và cũng nóng cuộn dây."
  },
  {
    "id": "T12_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Mạng điện trong nhà",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sự khác nhau cơ bản giữa sơ đồ nguyên lí và sơ đồ lắp đặt của mạng điện là gì?",
    "options": [
      "Sơ đồ nguyên lí chỉ vẽ nguồn, sơ đồ lắp đặt chỉ vẽ tải",
      "Sơ đồ nguyên lí thể hiện mối liên hệ điện giữa các phần tử; sơ đồ lắp đặt thể hiện vị trí thực tế lắp các phần tử",
      "Hai sơ đồ hoàn toàn giống nhau",
      "Sơ đồ nguyên lí thể hiện vị trí lắp, sơ đồ lắp đặt thể hiện nguyên lí"
    ],
    "correctIndex": 1,
    "hint": "Một sơ đồ trả lời câu hỏi 'hoạt động thế nào', sơ đồ kia trả lời 'đặt ở đâu'.",
    "explanation": "Sơ đồ nguyên lí vẽ các phần tử bằng kí hiệu và nối chúng theo quan hệ điện, giúp hiểu nguyên lí làm việc, không cần đúng vị trí thực. Sơ đồ lắp đặt chỉ rõ vị trí đặt các phần tử (bảng điện, công tắc, ổ cắm, đèn) và đường đi của dây dẫn trong thực tế, dùng để thi công.\nHai loại sơ đồ phục vụ hai mục đích khác nhau nên không thể coi như nhau."
  },
  {
    "id": "T12_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Mạng điện trong nhà",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo chiều dòng điện từ lưới vào nhà, thứ tự thiết bị ở bảng điện tổng thường là:",
    "options": [
      "Công tơ điện → aptomat tổng → các aptomat nhánh → thiết bị tiêu thụ",
      "Thiết bị tiêu thụ → aptomat → công tơ",
      "Aptomat nhánh → công tơ → aptomat tổng → thiết bị",
      "Công tơ → thiết bị tiêu thụ → aptomat tổng"
    ],
    "correctIndex": 0,
    "hint": "Điện năng đi qua công tơ ngay khi vào nhà để được tính toàn bộ lượng điện sử dụng.",
    "explanation": "Điện từ lưới đi qua công tơ để đo điện năng toàn nhà, tiếp đến aptomat tổng để đóng cắt và bảo vệ toàn bộ mạng, sau đó chia ra các aptomat nhánh (chiếu sáng, ổ cắm, điều hòa, bình nóng lạnh...) rồi mới đến thiết bị tiêu thụ.\nThứ tự khác sai vì công tơ phải đo mọi tải, và khí cụ bảo vệ phải đặt trước tải mà nó bảo vệ."
  },
  {
    "id": "T12_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Mạng điện trong nhà",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công tơ điện dùng để đo đại lượng nào và có đơn vị thông dụng là gì?",
    "options": [
      "Điện áp, đơn vị V",
      "Điện năng tiêu thụ, đơn vị kWh",
      "Công suất tức thời, đơn vị kW",
      "Dòng điện, đơn vị A"
    ],
    "correctIndex": 1,
    "hint": "Tiền điện hằng tháng tính theo số 'đơn vị' điện đã dùng.",
    "explanation": "Công tơ điện đo điện năng A = P.t tiêu thụ của hộ dùng điện. Đơn vị thông dụng là kilôoát giờ (kWh), còn gọi là 1 'số' điện: 1 kWh = 1000 W × 1 h = 3,6 × 10⁶ J.\nCông suất đo bằng oát kế (kW); điện áp đo bằng vôn kế; dòng điện đo bằng ampe kế."
  },
  {
    "id": "T12_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Mạng điện trong nhà",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vì sao công tắc điện trong mạng điện một pha phải mắc nối tiếp ở dây pha mà không mắc ở dây trung tính?",
    "options": [
      "Để khi tắt công tắc thì thiết bị không còn mang điện áp so với đất, an toàn khi chạm vào",
      "Để điện áp trên thiết bị tăng lên 380 V",
      "Để thiết bị tiêu thụ ít điện hơn",
      "Vì dây trung tính không dẫn điện được"
    ],
    "correctIndex": 0,
    "hint": "Dây pha có điện thế so với đất khoảng 220 V, còn dây trung tính gần 0 V.",
    "explanation": "Dây pha có điện thế 220 V so với đất, còn dây trung tính có điện thế xấp xỉ 0. Nếu công tắc đặt ở dây trung tính thì khi tắt, dây pha vẫn nối tới thiết bị; người chạm vào phần mang điện của đèn, quạt khi sửa chữa vẫn có thể bị điện giật.\nĐặt công tắc ở dây pha thì khi tắt, thiết bị được cách li khỏi dây pha, an toàn hơn. Vị trí công tắc không làm thay đổi điện năng hay điện áp trên thiết bị."
  },
  {
    "id": "T12_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Mạng điện trong nhà",
    "category": "application",
    "difficulty": "medium",
    "question": "Dây đồng dùng trong nhà có mật độ dòng điện cho phép 6 A/mm². Để dẫn dòng 15 A thì tiết diện dây tối thiểu cần là:",
    "options": [
      "2,5 mm²",
      "90 mm²",
      "6 mm²",
      "1,5 mm²"
    ],
    "correctIndex": 0,
    "hint": "S = I/J với J là mật độ dòng cho phép.",
    "explanation": "1) Công thức: S ≥ I/J.\n2) Thay số: S ≥ 15/6 = 2,5 mm².\n3) Vậy dây 2,5 mm² là tiết diện chuẩn nhỏ nhất đáp ứng.\nDây 1,5 mm² chỉ chịu được 1,5 × 6 = 9 A, sẽ nóng quá mức khi tải 15 A; 6 mm² và 90 mm² quá lớn, tốn kém. Đáp án 90 mm² có từ phép nhân 15 × 6 do nhầm chiều công thức."
  },
  {
    "id": "T12_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Mạng điện trong nhà",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạch ổ cắm trong phòng cấp điện đồng thời cho thiết bị tổng công suất 3500 W ở điện áp 220 V (cosφ = 1). Dòng điện qua mạch là:",
    "options": [
      "≈ 3,5 A",
      "≈ 770 A",
      "≈ 15,9 A",
      "≈ 1,6 A"
    ],
    "correctIndex": 2,
    "hint": "I = P/U (P đổi ra W).",
    "explanation": "1) P = 3500 W, U = 220 V, cosφ = 1.\n2) I = P/U = 3500/220 ≈ 15,9 A.\nDòng này cho biết nên chọn dây có tiết diện S ≥ 15,9/6 ≈ 2,65 mm² (tức dây 4 mm² theo dãy chuẩn) và aptomat từ 20 A trở lên.\nĐáp án 770 A do nhân thay vì chia (3500 × 0,22); 3,5 A do nhầm 3500 W thành 3,5 A; 1,6 A sai bậc 10 do bấm sai dấu phẩy."
  },
  {
    "id": "T12_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Mạng điện trong nhà",
    "category": "application",
    "difficulty": "medium",
    "question": "Muốn điều khiển một bóng đèn ở cầu thang từ hai vị trí (tầng trên và tầng dưới) độc lập nhau thì dùng loại công tắc nào?",
    "options": [
      "Hai công tắc ba cực (công tắc hai ngả) nối với nhau bằng hai dây",
      "Một công tắc hai cực và một ổ cắm",
      "Hai công tắc hai cực mắc nối tiếp",
      "Hai công tắc hai cực mắc song song"
    ],
    "correctIndex": 0,
    "hint": "Mỗi công tắc phải chuyển được mạch sang một trong hai đường dây.",
    "explanation": "Hai công tắc ba cực (3 chân, loại chuyển mạch) có chân chung nối nguồn (công tắc 1) và đèn (công tắc 2); hai chân còn lại của hai công tắc được nối chéo với nhau bằng hai dây. Khi đổi vị trí ở bất kì công tắc nào thì trạng thái sáng/tắt của đèn đổi, nên bật tắt được từ cả hai nơi.\nHai công tắc hai cực nối tiếp thì cả hai phải đóng đèn mới sáng; mắc song song thì chỉ cần một công tắc đóng là đèn sáng nhưng không thể tắt từ nơi kia."
  },
  {
    "id": "T12_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Mạng điện trong nhà",
    "category": "application",
    "difficulty": "hard",
    "question": "Một ngôi nhà có điều hòa 2,2 kW, bình nóng lạnh 2,5 kW, bếp từ 2 kW và các thiết bị khác 0,8 kW (tổng 7,5 kW). Với hệ số đồng thời 0,7, điện áp 220 V, cosφ = 1, dòng định mức aptomat tổng nên chọn trong dãy 16 - 20 - 25 - 32 - 40 - 63 A (hệ số dự phòng 1,25) là:",
    "options": [
      "40 A",
      "20 A",
      "32 A",
      "63 A"
    ],
    "correctIndex": 2,
    "hint": "Công suất tính toán P_tt = P × k_đt; I = P_tt/U; nhân hệ số dự phòng.",
    "explanation": "1) Công suất tính toán: P_tt = 7,5 × 0,7 = 5,25 kW.\n2) Dòng làm việc: I = 5250/220 ≈ 23,9 A.\n3) Có dự phòng: 1,25 × 23,9 ≈ 29,8 A, chọn giá trị chuẩn nhỏ nhất không nhỏ hơn là 32 A.\nAptomat 20 A nhỏ hơn dòng làm việc nên sẽ nhảy; 40 A và 63 A lớn hơn mức cần thiết, mất tác dụng bảo vệ dây dẫn (nhất là khi dây tổng chọn theo 32 A)."
  },
  {
    "id": "T12_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Mạng điện trong nhà",
    "category": "application",
    "difficulty": "hard",
    "question": "Dây đồng tiết diện 2,5 mm², điện trở suất 1,7 × 10⁻⁸ Ω.m, dài 50 m kéo đến tải (chiều dài đường đi và về tổng cộng 100 m), dòng tải 15 A. Độ sụt điện áp trên dây xấp xỉ là:",
    "options": [
      "10,2 V",
      "5,1 V",
      "0,68 V",
      "102 V"
    ],
    "correctIndex": 0,
    "hint": "R = ρL/S với L là tổng chiều dài dây đi và về; ΔU = I.R.",
    "explanation": "1) Điện trở dây: R = ρL/S = 1,7×10⁻⁸ × 100/(2,5×10⁻⁶) = 0,68 Ω.\n2) Sụt áp: ΔU = I.R = 15 × 0,68 = 10,2 V, tức khoảng 4,6% của 220 V, nằm ở mức giới hạn cho phép (thường ≤ 5%).\nĐáp án 5,1 V do chỉ tính dây đi (50 m) mà quên dây về; 0,68 là điện trở (đơn vị Ω), không phải điện áp; 102 V sai do dịch bậc 10."
  },
  {
    "id": "T12_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Mạng điện trong nhà",
    "category": "theory",
    "difficulty": "hard",
    "question": "Khi thiết kế mạng điện trong nhà, vì sao nên chia thành nhiều mạch nhánh (chiếu sáng, ổ cắm, điều hòa, bình nước nóng...) mỗi mạch có aptomat riêng?",
    "options": [
      "Để tiêu thụ nhiều điện hơn",
      "Để sự cố ở một mạch không làm mất điện cả nhà, dễ tìm lỗi và đặt dây - aptomat phù hợp từng tải",
      "Để tăng điện áp trên mỗi mạch",
      "Để không cần dùng dây nối đất"
    ],
    "correctIndex": 1,
    "hint": "Hãy nghĩ đến việc một thiết bị bị chập thì có nên mất điện toàn nhà không.",
    "explanation": "Chia mạch giúp: (1) sự cố hoặc quá tải ở một nhánh chỉ làm nhảy aptomat nhánh đó, các nhánh khác vẫn có điện; (2) dễ phát hiện, sửa chữa; (3) chọn dây dẫn và aptomat đúng với tải (điều hòa, bình nóng lạnh công suất lớn dùng dây to và aptomat riêng); (4) cân bằng tải giữa các pha.\nChia mạch không làm tăng điện áp hay điện năng, và không thay thế được việc nối đất bảo vệ."
  },
  {
    "id": "T12_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thiết bị điện gia dụng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bàn là điện hoạt động dựa trên tác dụng nào của dòng điện?",
    "options": [
      "Tác dụng từ: nam châm điện sinh ra lực",
      "Tác dụng phát quang: phát ra ánh sáng",
      "Tác dụng nhiệt: dây đốt (điện trở) nóng lên khi có dòng điện chạy qua",
      "Tác dụng hóa học: phân li chất điện phân"
    ],
    "correctIndex": 2,
    "hint": "Bàn là có dây đốt làm bằng hợp kim điện trở suất lớn, chịu nhiệt tốt.",
    "explanation": "Bàn là điện là đồ dùng loại điện - nhiệt. Phần tử chính là dây đốt (điện trở) làm bằng hợp kim niken - crom có điện trở suất lớn và chịu được nhiệt độ cao. Dòng điện chạy qua gây ra nhiệt Q = I²Rt làm nóng đế bàn là.\nTác dụng từ, hóa học và phát quang là nguyên lí của các thiết bị khác như quạt, mạ điện, đèn."
  },
  {
    "id": "T12_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thiết bị điện gia dụng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo nguyên lí biến đổi năng lượng, quạt điện và máy giặt thuộc nhóm đồ dùng điện nào?",
    "options": [
      "Điện - nhiệt",
      "Điện - cơ",
      "Điện - quang",
      "Điện - hóa"
    ],
    "correctIndex": 1,
    "hint": "Hai thiết bị này đều biến điện năng thành chuyển động quay.",
    "explanation": "Quạt điện, máy giặt, máy bơm nước dùng động cơ điện biến điện năng thành cơ năng nên thuộc nhóm điện - cơ. Bàn là, bếp điện, nồi cơm điện thuộc nhóm điện - nhiệt; bóng đèn thuộc nhóm điện - quang; thiết bị mạ điện, sạc ắc quy thuộc nhóm điện - hóa.\nCần phân biệt dạng năng lượng ra có ích để xếp nhóm đúng."
  },
  {
    "id": "T12_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thiết bị điện gia dụng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trên nhãn một bàn là ghi '220 V - 1000 W'. Số liệu này cho biết điều gì?",
    "options": [
      "Điện áp tối đa 1000 V và công suất 220 W",
      "Dòng điện định mức 220 A và điện áp 1000 V",
      "Điện áp định mức 220 V và công suất định mức 1000 W",
      "Tần số 220 Hz và công suất 1000 W"
    ],
    "correctIndex": 2,
    "hint": "Đơn vị V là vôn, đơn vị W là oát.",
    "explanation": "Số liệu kĩ thuật trên nhãn: 220 V là điện áp định mức (điện áp mà thiết bị làm việc bình thường, đúng bằng điện áp lưới), 1000 W là công suất định mức (công suất tiêu thụ khi làm việc ở điện áp định mức).\nNếu nối vào điện áp thấp hơn 220 V thì công suất thực tế nhỏ hơn 1000 W; nối điện áp cao hơn sẽ làm hỏng thiết bị."
  },
  {
    "id": "T12_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thiết bị điện gia dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Một bàn là 220 V - 1000 W dùng ở điện áp định mức trong 2 giờ. Điện năng tiêu thụ là:",
    "options": [
      "1000 kWh",
      "2 kWh",
      "0,5 kWh",
      "2000 kWh"
    ],
    "correctIndex": 1,
    "hint": "A = P.t, đổi công suất sang kW và thời gian sang giờ.",
    "explanation": "1) Công thức: A = P.t.\n2) Đổi: P = 1000 W = 1 kW, t = 2 h.\n3) A = 1 × 2 = 2 kWh = 2 'số' điện (hay 7,2 × 10⁶ J).\nĐáp án 2000 kWh do để nguyên W mà gán đơn vị kWh; 0,5 kWh do chia thay vì nhân (P/t); 1000 kWh là chỉ lấy số của công suất."
  },
  {
    "id": "T12_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thiết bị điện gia dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Nồi cơm điện có công suất 700 W, điện áp định mức 220 V (tải thuần trở). Dòng điện định mức xấp xỉ là:",
    "options": [
      "3,18 A",
      "7,0 A",
      "0,31 A",
      "154 A"
    ],
    "correctIndex": 0,
    "hint": "Công suất P = U.I nên I = P/U.",
    "explanation": "1) Nồi cơm điện là tải thuần trở nên cosφ = 1.\n2) I = P/U = 700/220 ≈ 3,18 A.\nĐáp án 0,31 A do chia ngược (220/700); 154 A do nhân (700 × 0,22); 7,0 A do lấy 700 chia 100 một cách tùy tiện. Biết dòng định mức giúp chọn dây và ổ cắm phù hợp."
  },
  {
    "id": "T12_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thiết bị điện gia dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Bếp điện ghi 220 V - 1000 W. Điện trở của dây đốt (khi làm việc ở điện áp định mức) xấp xỉ là:",
    "options": [
      "220 Ω",
      "22 Ω",
      "48,4 Ω",
      "4,5 Ω"
    ],
    "correctIndex": 2,
    "hint": "Từ P = U²/R suy ra R = U²/P.",
    "explanation": "1) Công thức: R = U²/P.\n2) Thay số: R = 220²/1000 = 48 400/1000 = 48,4 Ω.\n3) Kiểm tra: dòng I = U/R = 220/48,4 ≈ 4,55 A, và P = U.I = 220 × 4,55 ≈ 1000 W.\nĐáp án 4,5 Ω nhầm R = P/U (thực ra đó là dòng điện 4,5 A); 220 Ω lấy luôn số vôn; 22 Ω do tính nhẩm sai."
  },
  {
    "id": "T12_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thiết bị điện gia dụng",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quạt điện có công suất 60 W chạy 8 giờ mỗi ngày. Điện năng tiêu thụ trong 30 ngày là:",
    "options": [
      "144 kWh",
      "0,48 kWh",
      "1,8 kWh",
      "14,4 kWh"
    ],
    "correctIndex": 3,
    "hint": "A = P.t với t = 8 × 30 giờ; đổi W ra kW.",
    "explanation": "1) Tổng thời gian: t = 8 × 30 = 240 h.\n2) Công suất: P = 60 W = 0,06 kW.\n3) A = P.t = 0,06 × 240 = 14,4 kWh.\nĐáp án 0,48 kWh chỉ là một ngày (0,06 × 8); 1,8 kWh do nhân 60 × 30 mà bỏ giờ; 144 kWh sai bậc 10 do đổi đơn vị sai."
  },
  {
    "id": "T12_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thiết bị điện gia dụng",
    "category": "application",
    "difficulty": "hard",
    "question": "Một bàn là 220 V - 1000 W (coi điện trở dây đốt không đổi) được cắm nhầm vào nguồn 110 V. Công suất thực tế của bàn là là:",
    "options": [
      "125 W",
      "250 W",
      "500 W",
      "1000 W"
    ],
    "correctIndex": 1,
    "hint": "R không đổi: P = U²/R, nên P tỉ lệ với U².",
    "explanation": "1) Điện trở dây đốt: R = U²/P = 220²/1000 = 48,4 Ω.\n2) Công suất ở 110 V: P' = U'²/R = 110²/48,4 = 12100/48,4 = 250 W.\n3) Hoặc P'/P = (U'/U)² = (1/2)² = 1/4 nên P' = 250 W.\nĐáp án 500 W do cho rằng P tỉ lệ thuận với U; 1000 W là công suất định mức ở 220 V; 125 W do bình phương thêm một lần nữa."
  },
  {
    "id": "T12_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thiết bị điện gia dụng",
    "category": "application",
    "difficulty": "hard",
    "question": "Nồi cơm điện 700 W nấu cơm trong 40 phút, sau đó chuyển sang chế độ giữ ấm 50 W trong 4 giờ. Điện năng tiêu thụ trong cả quá trình xấp xỉ là:",
    "options": [
      "0,67 kWh",
      "3,27 kWh",
      "0,2 kWh",
      "0,47 kWh"
    ],
    "correctIndex": 0,
    "hint": "Tính điện năng từng giai đoạn A = P.t (đổi phút ra giờ) rồi cộng lại.",
    "explanation": "1) Giai đoạn nấu: A₁ = 0,7 kW × (40/60) h ≈ 0,467 kWh.\n2) Giai đoạn giữ ấm: A₂ = 0,05 kW × 4 h = 0,2 kWh.\n3) Tổng: A = A₁ + A₂ ≈ 0,667 ≈ 0,67 kWh.\nĐáp án 0,47 kWh bỏ qua giai đoạn giữ ấm; 0,2 kWh chỉ tính giữ ấm; 3,27 kWh do dùng 700 W cho cả 4 giờ 40 phút."
  },
  {
    "id": "T12_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thiết bị điện gia dụng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ấm điện 220 V - 1000 W đun 2 lít nước (khối lượng 2 kg, nhiệt dung riêng 4200 J/kg.K) từ 25 °C đến 100 °C trong 11 phút ở điện áp định mức. Hiệu suất của ấm xấp xỉ là:",
    "options": [
      "95,5%",
      "57,3%",
      "105%",
      "80%"
    ],
    "correctIndex": 0,
    "hint": "H = Q_ích/Q_toàn phần; Q_ích = m.c.Δt, Q_toàn phần = P.t.",
    "explanation": "1) Nhiệt lượng có ích: Q_ích = m.c.Δt = 2 × 4200 × (100 - 25) = 630 000 J.\n2) Điện năng tiêu thụ: Q_tp = P.t = 1000 × (11 × 60) = 660 000 J.\n3) Hiệu suất: H = 630 000/660 000 ≈ 0,955 = 95,5%.\nĐáp án 105% vô lí vì hiệu suất không thể lớn hơn 100% (do lấy ngược Q_tp/Q_ích); 57,3% do lấy thời gian 11 (phút) thay vì 660 s trong Q_tp; 80% là con số tùy tiện, không suy ra được từ số liệu."
  },
  {
    "id": "T12_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Điều hòa, tủ lạnh và tiền điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công suất lạnh của máy điều hòa không khí thường được ghi bằng đơn vị nào?",
    "options": [
      "BTU/h (hoặc HP)",
      "Vôn (V)",
      "Ampe giờ (Ah)",
      "Lux"
    ],
    "correctIndex": 0,
    "hint": "Máy điều hòa 9000 hoặc 12000 là số ghi theo đơn vị này.",
    "explanation": "Công suất lạnh (khả năng lấy nhiệt khỏi phòng) của điều hòa thường được ghi bằng BTU/h (1 BTU/h ≈ 0,293 W) hoặc mã lực HP (1 HP ≈ 9000 BTU/h). Điều hòa 9000 BTU/h phù hợp phòng khoảng 15 m², 12000 BTU/h phù hợp phòng khoảng 20 - 25 m².\nLux là đơn vị độ rọi, Ah là đơn vị dung lượng ắc quy, V là đơn vị điện áp."
  },
  {
    "id": "T12_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Điều hòa, tủ lạnh và tiền điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi chọn mua tủ lạnh, nhãn năng lượng có nhiều sao hơn (ví dụ 5 sao so với 3 sao) cho biết điều gì?",
    "options": [
      "Thiết bị có dung tích lớn hơn",
      "Thiết bị có hiệu suất sử dụng năng lượng cao hơn, tiết kiệm điện hơn",
      "Thiết bị có công suất tiêu thụ lớn hơn",
      "Thiết bị có giá rẻ hơn"
    ],
    "correctIndex": 1,
    "hint": "Nhãn năng lượng xếp hạng mức hiệu quả sử dụng điện của sản phẩm.",
    "explanation": "Nhãn năng lượng (nhãn tiết kiệm năng lượng) xếp hạng thiết bị theo hiệu suất sử dụng năng lượng; số sao càng nhiều nghĩa là càng tiết kiệm điện, với cùng công dụng thì tiêu thụ ít điện năng hơn. Do đó dù giá mua ban đầu có thể cao hơn, về lâu dài sẽ tiết kiệm tiền điện.\nNhãn không cho biết dung tích hay giá bán."
  },
  {
    "id": "T12_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Điều hòa, tủ lạnh và tiền điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong điều hòa và tủ lạnh, chất làm lạnh (môi chất) tuần hoàn qua các bộ phận chính nào?",
    "options": [
      "Dàn nóng → dàn lạnh → máy nén → van tiết lưu",
      "Máy nén → dàn nóng → van tiết lưu → dàn lạnh → trở về máy nén",
      "Dàn lạnh → máy nén → van tiết lưu → dàn nóng",
      "Máy nén → dàn lạnh → dàn nóng → van tiết lưu"
    ],
    "correctIndex": 1,
    "hint": "Môi chất được nén nóng lên rồi tỏa nhiệt trước khi giãn nở và hấp thụ nhiệt.",
    "explanation": "Máy nén nén hơi môi chất lên áp suất và nhiệt độ cao; hơi nóng tỏa nhiệt ra ngoài ở dàn nóng và ngưng tụ thành lỏng; qua van tiết lưu (ống mao dẫn) áp suất giảm, môi chất lạnh đi; ở dàn lạnh môi chất bay hơi, hấp thụ nhiệt của phòng (hoặc ngăn tủ) và làm lạnh; hơi lại trở về máy nén tiếp tục chu trình.\nCác thứ tự khác đảo trình tự nén - ngưng tụ - tiết lưu - bay hơi nên sai."
  },
  {
    "id": "T12_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Điều hòa, tủ lạnh và tiền điện",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ưu điểm chủ yếu giúp điều hòa inverter tiết kiệm điện hơn điều hòa thông thường là:",
    "options": [
      "Dùng điện một chiều trực tiếp từ lưới",
      "Máy nén thay đổi tốc độ nhờ biến tần, giữ nhiệt độ ổn định thay vì bật - tắt liên tục",
      "Không cần dàn nóng",
      "Máy nén luôn chạy hết công suất"
    ],
    "correctIndex": 1,
    "hint": "Biến tần (inverter) thay đổi tần số dòng cấp cho động cơ máy nén.",
    "explanation": "Điều hòa thông thường dùng máy nén chạy tốc độ cố định, đạt nhiệt độ thì ngắt, nóng lên thì bật lại với dòng khởi động lớn. Điều hòa inverter dùng biến tần thay đổi tần số điện cấp cho máy nén (n₁ = 60f/p), nên chạy chậm lại khi phòng đã đủ lạnh, duy trì nhiệt độ ổn định, giảm dòng khởi động, ít ồn và tiết kiệm điện khoảng 30 - 50%.\nMáy luôn chạy hết công suất sẽ tốn điện hơn; mọi điều hòa đều cần dàn nóng."
  },
  {
    "id": "T12_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Điều hòa, tủ lạnh và tiền điện",
    "category": "application",
    "difficulty": "medium",
    "question": "Giả sử giá điện sinh hoạt (chưa VAT) như sau: bậc 1 (1 - 50 kWh): 2000 đ/kWh; bậc 2 (51 - 100 kWh): 2100 đ/kWh; bậc 3 (101 - 200 kWh): 2400 đ/kWh. Một hộ dùng 120 kWh trong tháng phải trả (chưa VAT) bao nhiêu tiền?",
    "options": [
      "288 000 đồng",
      "300 000 đồng",
      "240 000 đồng",
      "253 000 đồng"
    ],
    "correctIndex": 3,
    "hint": "Tính từng bậc: 50 kWh đầu, 50 kWh tiếp theo, rồi phần còn lại.",
    "explanation": "1) Bậc 1: 50 kWh × 2000 = 100 000 đ.\n2) Bậc 2: 50 kWh × 2100 = 105 000 đ.\n3) Bậc 3: (120 - 100) = 20 kWh × 2400 = 48 000 đ.\n4) Tổng: 100 000 + 105 000 + 48 000 = 253 000 đồng.\nĐáp án 288 000 đồng do tính cả 120 kWh theo giá bậc 3 (120 × 2400); 240 000 đồng do tính cả 120 kWh theo giá bậc 1 (120 × 2000). Giá điện tính lũy tiến từng bậc, không áp một giá cho toàn bộ."
  },
  {
    "id": "T12_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Điều hòa, tủ lạnh và tiền điện",
    "category": "application",
    "difficulty": "medium",
    "question": "Điều hòa có công suất lạnh 12 000 BTU/h. Biết 1 BTU/h ≈ 0,293 W, công suất lạnh tương đương xấp xỉ:",
    "options": [
      "3,5 kW",
      "1,0 kW",
      "12 kW",
      "41 kW"
    ],
    "correctIndex": 0,
    "hint": "Nhân số BTU/h với 0,293 để ra oát.",
    "explanation": "1) Công thức: P = 12 000 × 0,293 W.\n2) P ≈ 3516 W ≈ 3,5 kW.\nĐáp án 12 kW coi BTU/h bằng W; 1,0 kW do chia sai; 41 kW do nhân với 3,412 (hệ số đổi ngược W sang BTU/h). Lưu ý đây là công suất lạnh, còn công suất điện tiêu thụ của điều hòa chỉ khoảng 1 - 1,2 kW."
  },
  {
    "id": "T12_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Điều hòa, tủ lạnh và tiền điện",
    "category": "application",
    "difficulty": "medium",
    "question": "Điều hòa có công suất lạnh 3,5 kW và công suất điện tiêu thụ 1,0 kW. Hệ số hiệu suất năng lượng EER (tỉ số công suất lạnh trên công suất điện) bằng:",
    "options": [
      "2,5",
      "0,29",
      "3,5",
      "4,5"
    ],
    "correctIndex": 2,
    "hint": "EER = công suất lạnh/công suất điện tiêu thụ.",
    "explanation": "1) Công thức: EER = P_lạnh/P_điện.\n2) EER = 3,5/1,0 = 3,5.\n3) Ý nghĩa: mỗi 1 kWh điện tiêu thụ sinh ra 3,5 kWh lạnh; EER càng lớn thiết bị càng tiết kiệm điện.\nĐáp án 0,29 do lấy ngược tỉ số; 4,5 do cộng 3,5 + 1; 2,5 do trừ 3,5 - 1. Máy lạnh có thể có EER lớn hơn 1 vì nó chỉ 'vận chuyển' nhiệt chứ không sinh nhiệt."
  },
  {
    "id": "T12_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Điều hòa, tủ lạnh và tiền điện",
    "category": "application",
    "difficulty": "hard",
    "question": "Điều hòa tiêu thụ trung bình 1 kW khi chạy, dùng 8 giờ mỗi ngày trong 30 ngày. Với giá điện trung bình 2500 đ/kWh, tiền điện của riêng điều hòa trong tháng là:",
    "options": [
      "600 000 đồng",
      "6 000 000 đồng",
      "20 000 đồng",
      "75 000 đồng"
    ],
    "correctIndex": 0,
    "hint": "Điện năng A = P.t (kWh), rồi nhân với đơn giá.",
    "explanation": "1) Điện năng: A = 1 kW × 8 h × 30 ngày = 240 kWh.\n2) Tiền điện: T = 240 × 2500 = 600 000 đồng.\nĐáp án 75 000 đồng do nhân 30 × 2500 (bỏ qua 8 giờ); 20 000 đồng do 8 × 2500; 6 000 000 đồng sai bậc 10. Điều hòa là thiết bị tốn điện bậc nhất trong gia đình nên cần dùng hợp lí."
  },
  {
    "id": "T12_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Điều hòa, tủ lạnh và tiền điện",
    "category": "application",
    "difficulty": "hard",
    "question": "Tủ lạnh có công suất 150 W khi máy nén chạy; máy nén hoạt động trung bình 40% thời gian của một ngày (24 giờ). Điện năng tủ lạnh tiêu thụ mỗi ngày là:",
    "options": [
      "2,16 kWh",
      "0,06 kWh",
      "3,6 kWh",
      "1,44 kWh"
    ],
    "correctIndex": 3,
    "hint": "Thời gian chạy thực tế = 0,4 × 24 giờ.",
    "explanation": "1) Thời gian máy nén chạy: t = 0,4 × 24 = 9,6 h.\n2) Điện năng: A = P.t = 0,15 kW × 9,6 h = 1,44 kWh/ngày (khoảng 43 kWh/tháng).\nĐáp án 3,6 kWh do tính chạy liên tục 24 giờ (0,15 × 24); 2,16 kWh ứng với 60% thời gian; 0,06 kWh do 150 × 0,4 = 60 Wh nhưng quên nhân với 24 giờ."
  },
  {
    "id": "T12_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Điều hòa, tủ lạnh và tiền điện",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một điều hòa thường tiêu thụ 1000 W, một điều hòa inverter cùng công suất lạnh tiêu thụ trung bình 700 W. Cùng chạy 8 giờ/ngày, 30 ngày, giá 2500 đ/kWh, dùng điều hòa inverter tiết kiệm được bao nhiêu tiền mỗi tháng?",
    "options": [
      "600 000 đồng",
      "420 000 đồng",
      "72 000 đồng",
      "180 000 đồng"
    ],
    "correctIndex": 3,
    "hint": "Điện năng chênh lệch = (1,0 - 0,7) kW × 240 h.",
    "explanation": "1) Công suất chênh lệch: 1,0 - 0,7 = 0,3 kW.\n2) Điện năng tiết kiệm: 0,3 × 8 × 30 = 72 kWh.\n3) Tiền tiết kiệm: 72 × 2500 = 180 000 đồng/tháng.\nĐáp án 600 000 đồng là tiền điện của điều hòa thường; 420 000 đồng là tiền điện của điều hòa inverter (0,7 × 240 × 2500); 72 000 đồng là số kWh tiết kiệm chứ không phải số tiền."
  },
  {
    "id": "T12_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điện áp nào sau đây được coi là điện áp an toàn cho người trong điều kiện bình thường (khô ráo)?",
    "options": [
      "Không quá 36 V",
      "Không quá 110 V",
      "Không quá 380 V",
      "Không quá 220 V"
    ],
    "correctIndex": 0,
    "hint": "Đèn pin, đèn bàn học dùng điện áp thấp chỉ vài vôn đến vài chục vôn.",
    "explanation": "Theo quy định an toàn điện, điện áp an toàn đối với người ở điều kiện khô ráo thường lấy không quá 36 V; nơi ẩm ướt, dẫn điện tốt (hầm, nồi hơi) lấy không quá 12 V. Điện áp 110 V, 220 V, 380 V đều nguy hiểm vì có thể gây dòng điện đủ lớn qua cơ thể.\nVì vậy đèn dùng ở nơi ẩm ướt thường dùng biến áp hạ xuống 12 V hoặc 24 V."
  },
  {
    "id": "T12_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dòng điện xoay chiều 50 Hz đi qua cơ thể người có thể bắt đầu gây nguy hiểm đến tính mạng ở ngưỡng khoảng:",
    "options": [
      "3 A",
      "30 mA",
      "0,3 mA",
      "30 A"
    ],
    "correctIndex": 1,
    "hint": "Đơn vị mA là miliampe (1 mA = 0,001 A), ngưỡng này rất nhỏ so với dòng của thiết bị gia dụng.",
    "explanation": "Dòng điện qua cơ thể khoảng 1 mA mới chỉ gây cảm giác tê; khoảng 10 mA gây co giật, không tự rời tay khỏi vật mang điện; từ 30 mA trở lên có thể làm rối loạn nhịp tim, ngừng thở, nguy hiểm đến tính mạng; vài trăm mA thường gây tử vong.\nVì thế các aptomat chống giật (RCD) thường được đặt ngưỡng tác động 30 mA. Mức 0,3 mA quá nhỏ để nguy hiểm, 3 A và 30 A là rất lớn (không phải 'bắt đầu')."
  },
  {
    "id": "T12_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nối đất bảo vệ cho thiết bị điện là biện pháp:",
    "options": [
      "Bọc kín thiết bị bằng vỏ nhựa",
      "Giảm điện áp nguồn xuống 36 V",
      "Nối dây pha trực tiếp xuống đất để tiết kiệm điện",
      "Nối vỏ kim loại của thiết bị với hệ thống nối đất để dòng rò thoát xuống đất, hạn chế điện áp trên vỏ"
    ],
    "correctIndex": 3,
    "hint": "Khi vỏ thiết bị bị chạm điện, dòng cần có đường thoát an toàn thay vì đi qua người.",
    "explanation": "Nối đất bảo vệ là nối các phần kim loại thông thường không mang điện (vỏ tủ lạnh, máy giặt, bình nóng lạnh...) với cọc hoặc lưới nối đất. Khi dây pha chạm vỏ, dòng sự cố thoát qua dây tiếp đất xuống đất, đồng thời làm aptomat hoặc RCD tác động cắt nguồn; điện áp trên vỏ được hạn chế nên người chạm vào ít nguy hiểm hơn.\nNối dây pha xuống đất là hành động gây ngắn mạch chứ không tiết kiệm điện; bọc vỏ nhựa là biện pháp cách điện, khác với nối đất."
  },
  {
    "id": "T12_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn điện",
    "category": "application",
    "difficulty": "medium",
    "question": "Người chạm tay vào dây pha 220 V và đứng trên nền ẩm, coi điện trở cơ thể cùng với nền là 1500 Ω. Dòng điện qua người xấp xỉ là:",
    "options": [
      "330 mA",
      "6,8 mA",
      "147 mA",
      "1,47 mA"
    ],
    "correctIndex": 2,
    "hint": "Định luật Ôm: I = U/R.",
    "explanation": "1) Công thức: I = U/R.\n2) Thay số: I = 220/1500 ≈ 0,147 A = 147 mA.\n3) So với ngưỡng nguy hiểm 30 mA thì dòng này lớn gấp khoảng 5 lần, rất nguy hiểm đến tính mạng.\nĐáp án 6,8 mA là kết quả sai (1500/220 = 6,8 là số Ω mỗi vôn); 330 mA do nhân 220 × 1,5; 1,47 mA do sai bậc 100."
  },
  {
    "id": "T12_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn điện",
    "category": "theory",
    "difficulty": "medium",
    "question": "Aptomat chống giật (RCD, ELCB) tự động cắt mạch khi phát hiện điều gì?",
    "options": [
      "Dòng điện rò xuống đất (chênh lệch giữa dòng đi và dòng về) vượt ngưỡng cho phép, thường 30 mA",
      "Điện áp lưới tăng thêm 5%",
      "Nhiệt độ phòng vượt 30 °C",
      "Tần số lưới thay đổi 1 Hz"
    ],
    "correctIndex": 0,
    "hint": "Khi có người bị giật, một phần dòng điện không quay về theo dây trung tính.",
    "explanation": "RCD có cuộn cảm biến dòng so sánh dòng điện đi trong dây pha và dòng điện về trong dây trung tính. Bình thường hai dòng bằng nhau; khi có dòng rò xuống đất qua người hoặc vỏ thiết bị thì hai dòng chênh lệch. Nếu độ chênh vượt ngưỡng (loại gia đình thường 30 mA), RCD cắt mạch trong khoảng dưới 0,1 giây.\nRCD không phản ứng với nhiệt độ phòng, độ lệch tần số hay điện áp lưới."
  },
  {
    "id": "T12_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn điện",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi dây điện cao áp bị đứt rơi xuống đất, để thoát ra khỏi vùng nguy hiểm do điện áp bước ta nên làm gì?",
    "options": [
      "Chạy thật nhanh với những bước dài",
      "Chụm hai chân và nhảy từng bước nhỏ (hoặc bước thật nhỏ) ra xa",
      "Nằm sấp lên mặt đất để cách xa dây",
      "Đứng yên dang hai chân thật rộng"
    ],
    "correctIndex": 1,
    "hint": "Điện áp bước là hiệu điện thế giữa hai chân đặt ở hai điểm khác nhau trên mặt đất quanh điểm chạm.",
    "explanation": "Quanh điểm dây điện chạm đất, dòng điện lan tỏa làm điện thế mặt đất giảm dần theo khoảng cách. Hai chân đặt ở hai điểm khác nhau chịu hiệu điện thế (điện áp bước); bước càng dài thì hiệu điện thế càng lớn, dòng đi qua chân - cơ thể càng nguy hiểm.\nVì vậy phải chụm hai chân hoặc bước thật nhỏ, không chạy bước dài, không nằm sấp (làm tăng diện tích tiếp xúc), không dang chân rộng."
  },
  {
    "id": "T12_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn điện",
    "category": "theory",
    "difficulty": "medium",
    "question": "Bước đầu tiên bắt buộc trước khi sửa chữa mạch điện trong nhà là:",
    "options": [
      "Đứng trên ghế sắt để tiện thao tác",
      "Đeo găng tay rồi sửa ngay khi còn điện",
      "Cắt nguồn điện (tắt aptomat/ cầu dao), treo biển báo và kiểm tra không còn điện bằng bút thử điện",
      "Chỉ cần tắt công tắc của thiết bị"
    ],
    "correctIndex": 2,
    "hint": "Phải bảo đảm mạch không còn mang điện trước khi chạm vào dây dẫn.",
    "explanation": "Quy tắc an toàn: (1) cắt nguồn điện bằng aptomat hoặc cầu dao của mạch cần sửa; (2) treo biển 'Cấm đóng điện, có người đang làm việc' hoặc có người canh; (3) dùng bút thử điện kiểm tra xác nhận không còn điện; (4) sửa chữa với dụng cụ cách điện.\nChỉ tắt công tắc thiết bị chưa đủ nếu công tắc đặt sai dây trung tính. Ghế sắt dẫn điện nên cực kì nguy hiểm."
  },
  {
    "id": "T12_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn điện",
    "category": "application",
    "difficulty": "hard",
    "question": "Vỏ một thiết bị bị chạm dây pha 220 V. Điện trở nối đất vỏ thiết bị là R_đ = 4 Ω, điện trở nối đất của điểm trung tính nguồn là R₀ = 4 Ω (bỏ qua các điện trở khác). Điện áp xuất hiện trên vỏ thiết bị so với đất là:",
    "options": [
      "27,5 V",
      "110 V",
      "55 V",
      "220 V"
    ],
    "correctIndex": 1,
    "hint": "Hai điện trở nối đất mắc nối tiếp; dòng I = U/(R_đ + R₀), điện áp vỏ U_vỏ = I.R_đ.",
    "explanation": "1) Mạch sự cố: pha → vỏ → R_đ → đất → R₀ → trung tính: hai điện trở nối đất nối tiếp.\n2) Dòng sự cố: I = 220/(4 + 4) = 27,5 A.\n3) Điện áp trên vỏ: U_vỏ = I.R_đ = 27,5 × 4 = 110 V.\nGiá trị 110 V vẫn lớn hơn 36 V nên chỉ nối đất thôi chưa đủ an toàn tuyệt đối; cần kết hợp aptomat hoặc RCD để cắt nhanh. Đáp án 220 V coi như không có điện trở nối đất; 55 V và 27,5 V sai do tính nhầm tỉ số hoặc lấy giá trị dòng điện làm điện áp."
  },
  {
    "id": "T12_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn điện",
    "category": "theory",
    "difficulty": "hard",
    "question": "Vì sao người đứng trên ghế gỗ khô chạm vào một dây pha ít nguy hiểm hơn nhiều so với người đứng trên nền đất ẩm chạm vào dây đó?",
    "options": [
      "Ghế gỗ làm tăng điện trở của dây pha",
      "Ghế gỗ khô có điện trở rất lớn nên mạch qua người và đất bị hở, dòng điện qua người rất nhỏ",
      "Người trên ghế gỗ không có điện trở",
      "Ghế gỗ làm điện áp dây pha giảm xuống 36 V"
    ],
    "correctIndex": 1,
    "hint": "Dòng điện cần một mạch kín: pha → người → đất → trung tính của nguồn.",
    "explanation": "Điện áp 220 V ở dây pha chỉ gây dòng qua người khi có mạch kín từ dây pha qua người, xuống đất rồi trở về điểm nối đất của nguồn (trung tính). Ghế gỗ khô có điện trở rất lớn (hàng trăm kΩ đến MΩ), làm tổng điện trở mạch lớn nên dòng qua người rất nhỏ (dưới 1 mA). Nền đất ẩm có điện trở nhỏ nên dòng lớn gây giật.\nGhế gỗ không làm đổi điện áp nguồn; người luôn có điện trở nhất định nên phương án cuối vô lí."
  },
  {
    "id": "T12_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn điện",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biết ngưỡng dòng điện nguy hiểm là 30 mA và điện trở cơ thể người tối thiểu khoảng 1000 Ω. Điện áp tiếp xúc tối đa còn tương đối an toàn xấp xỉ là:",
    "options": [
      "0,03 V",
      "30 V",
      "≈ 33 300 V",
      "220 V"
    ],
    "correctIndex": 1,
    "hint": "U = I.R với I đổi sang ampe.",
    "explanation": "1) Đổi: I = 30 mA = 0,03 A; R = 1000 Ω.\n2) Điện áp: U = I.R = 0,03 × 1000 = 30 V.\n3) Giá trị 30 V gần với mức điện áp an toàn 36 V quy định (khô ráo); ở nơi ẩm điện trở người giảm nên mức an toàn giảm còn 12 V.\nĐáp án 33 300 V do chia R cho I (1000/0,03) thay vì nhân; 0,03 V do nhầm hai lần đơn vị; 220 V là điện áp lưới, nguy hiểm."
  },
  {
    "id": "T12_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Sơ cứu và phòng tránh tai nạn điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi phát hiện người bị điện giật, việc đầu tiên cần làm là gì?",
    "options": [
      "Tạt nước vào nạn nhân",
      "Nhanh chóng cắt nguồn điện (ngắt aptomat, cầu dao hoặc rút phích điện)",
      "Dùng tay kéo ngay nạn nhân ra khỏi dây điện",
      "Chờ người có chuyên môn đến mới được làm gì"
    ],
    "correctIndex": 1,
    "hint": "Phải tách nạn nhân khỏi nguồn điện nhưng bản thân người cứu không được bị giật.",
    "explanation": "Mỗi giây nạn nhân còn tiếp xúc với dòng điện thì tổn thương càng nặng, nên việc đầu tiên là cắt nguồn điện bằng aptomat, cầu dao hoặc rút phích cắm. Nếu dùng tay trần kéo nạn nhân khi còn điện thì người cứu cũng bị giật theo. Tạt nước làm tăng độ dẫn điện, nguy hiểm hơn.\nKhông được chờ đợi vì cứu chậm vài phút có thể gây ngừng tim, ngừng thở không hồi phục."
  },
  {
    "id": "T12_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Sơ cứu và phòng tránh tai nạn điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu không thể cắt ngay nguồn điện, cách tách nạn nhân khỏi dây điện an toàn nhất là:",
    "options": [
      "Đứng trên vật cách điện khô, dùng gậy gỗ hoặc tre khô gạt dây điện ra khỏi người nạn nhân",
      "Dùng tay trần kéo áo nạn nhân",
      "Dội nước để làm nguội dây điện",
      "Dùng gậy sắt gạt dây điện ra"
    ],
    "correctIndex": 0,
    "hint": "Vật dùng để gạt phải không dẫn điện và phải khô.",
    "explanation": "Khi chưa cắt được nguồn, người cứu phải tự cách điện với đất (đứng trên ván gỗ khô, ghế nhựa) và dùng vật cách điện khô (gậy gỗ, tre khô, ống nhựa) gạt hoặc cắt dây điện khỏi nạn nhân.\nGậy sắt dẫn điện nên người cứu bị giật; tay trần kéo nạn nhân dẫn dòng điện truyền sang người cứu; nước làm tăng nguy cơ dẫn điện."
  },
  {
    "id": "T12_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Sơ cứu và phòng tránh tai nạn điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dụng cụ bảo hộ nào sau đây dùng để bảo vệ người thợ khi làm việc với điện?",
    "options": [
      "Găng tay vải thường ướt",
      "Dép kim loại",
      "Mũ và áo bằng kim loại",
      "Găng tay cách điện, ủng cách điện, thảm cách điện"
    ],
    "correctIndex": 3,
    "hint": "Dụng cụ phải làm bằng vật liệu cách điện, chịu được cấp điện áp làm việc.",
    "explanation": "Dụng cụ bảo hộ điện gồm: găng tay và ủng cách điện (cao su đặc biệt, đã thử nghiệm điện áp), thảm hoặc sào cách điện, kìm - tua vít có tay cầm cách điện, bút thử điện.\nGăng vải ướt, dép kim loại, áo mũ kim loại đều dẫn điện hoặc không đảm bảo cách điện, làm tăng nguy cơ bị điện giật."
  },
  {
    "id": "T12_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Sơ cứu và phòng tránh tai nạn điện",
    "category": "theory",
    "difficulty": "medium",
    "question": "Sau khi tách nạn nhân khỏi nguồn điện, nạn nhân bất tỉnh, ngừng thở và không có mạch. Quy trình hồi sinh tim phổi (CPR) thường dùng cho người lớn là:",
    "options": [
      "Chỉ thổi ngạt, không cần ép tim",
      "Ép tim 30 lần rồi thổi ngạt 2 lần, lặp lại; ép với tần số khoảng 100 - 120 lần/phút",
      "Vỗ mạnh vào lưng nạn nhân nhiều lần",
      "Ép tim 2 lần rồi thổi ngạt 30 lần"
    ],
    "correctIndex": 1,
    "hint": "Tỉ lệ ép tim : thổi ngạt chuẩn là 30 : 2.",
    "explanation": "Nạn nhân ngừng tim, ngừng thở cần hồi sinh tim phổi ngay: đặt nạn nhân nằm ngửa trên mặt phẳng cứng, ép tim ở nửa dưới xương ức sâu khoảng 5 cm, tần số 100 - 120 lần/phút, sau 30 lần ép thì thổi ngạt 2 lần (mỗi lần khoảng 1 giây), lặp lại cho đến khi có người cấp cứu đến hoặc nạn nhân tỉnh.\nChỉ thổi ngạt mà không ép tim thì máu không lưu thông. Tỉ lệ 2 : 30 bị đảo ngược; vỗ lưng không phải kĩ thuật hồi sinh."
  },
  {
    "id": "T12_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Sơ cứu và phòng tránh tai nạn điện",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nạn nhân bị điện giật đã được tách khỏi nguồn điện và tỉnh táo trở lại. Việc cần làm tiếp theo là:",
    "options": [
      "Cho nạn nhân tự đi làm việc tiếp",
      "Cho nằm nghỉ nơi thoáng, theo dõi nhịp thở, mạch và đưa đi khám vì có thể bị rối loạn nhịp tim hoặc bỏng điện",
      "Không cần theo dõi vì đã tỉnh",
      "Ép nạn nhân uống nhiều nước đá"
    ],
    "correctIndex": 1,
    "hint": "Dòng điện qua cơ thể có thể gây tổn thương bên trong dù bề ngoài ít dấu hiệu.",
    "explanation": "Dòng điện qua cơ thể có thể gây rối loạn nhịp tim xuất hiện muộn, bỏng sâu bên trong hoặc tổn thương thần kinh dù nạn nhân đã tỉnh. Vì thế cần cho nằm nghỉ nơi thoáng, nới lỏng quần áo, theo dõi nhịp thở và mạch, ủ ấm, và đưa tới cơ sở y tế kiểm tra.\nKhông để nạn nhân tự làm việc tiếp hay bỏ qua theo dõi; uống nước đá không có ích."
  },
  {
    "id": "T12_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Sơ cứu và phòng tránh tai nạn điện",
    "category": "theory",
    "difficulty": "medium",
    "question": "Mối nối dây điện lỏng lẻo (tiếp xúc kém) dễ gây cháy vì nguyên nhân chính nào?",
    "options": [
      "Dòng điện bị đổi chiều liên tục",
      "Tần số dòng điện tăng lên gấp đôi",
      "Điện áp ở mối nối tăng lên 380 V",
      "Điện trở tiếp xúc tăng lớn nên khi có dòng điện chạy qua tỏa nhiều nhiệt (Q = I²Rt)"
    ],
    "correctIndex": 3,
    "hint": "Nhiệt lượng tỏa ra trên một đoạn dây phụ thuộc điện trở đoạn đó và bình phương dòng điện.",
    "explanation": "Mối nối lỏng làm diện tích tiếp xúc giảm, điện trở tiếp xúc R tăng. Theo định luật Jun - Len-xơ Q = I²Rt, nhiệt lượng tỏa ra trên mối nối tăng mạnh, làm nóng, oxi hóa tiếp, điện trở càng tăng, có thể phát tia lửa và cháy lớp cách điện.\nĐiện áp, chiều dòng điện hay tần số không bị đổi bởi mối nối lỏng; vì vậy cần xiết chặt đầu nối và dùng đầu cốt đúng loại."
  },
  {
    "id": "T12_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Sơ cứu và phòng tránh tai nạn điện",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi thiết bị điện đang cháy, biện pháp xử lí đúng là:",
    "options": [
      "Cắt nguồn điện trước, sau đó dùng bình chữa cháy bột hoặc CO₂ để dập lửa",
      "Cứ để cháy hết rồi mới cắt điện",
      "Dùng chăn ướt ôm sát thiết bị khi vẫn cắm điện",
      "Tạt nước trực tiếp vào thiết bị khi còn điện"
    ],
    "correctIndex": 0,
    "hint": "Nước dẫn điện, nên tránh dùng khi mạch còn điện.",
    "explanation": "Với đám cháy do điện, bước đầu tiên là cắt nguồn điện (aptomat, cầu dao) để loại bỏ nguy cơ điện giật và nguyên nhân cháy. Sau đó dùng bình chữa cháy bột khô hoặc khí CO₂ (không dẫn điện) dập lửa.\nNước và chăn ướt khi còn điện dẫn điện, có thể gây giật cho người chữa cháy; để cháy lan rất nguy hiểm."
  },
  {
    "id": "T12_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Sơ cứu và phòng tránh tai nạn điện",
    "category": "application",
    "difficulty": "hard",
    "question": "Một mối nối dây điện kém có điện trở tiếp xúc 0,5 Ω, dòng điện chạy qua là 10 A trong 10 phút. Nhiệt lượng tỏa ra tại mối nối là:",
    "options": [
      "50 J",
      "300 000 J",
      "30 000 J",
      "3000 J"
    ],
    "correctIndex": 2,
    "hint": "Q = I².R.t với t đổi ra giây.",
    "explanation": "1) Đổi thời gian: t = 10 phút = 600 s.\n2) Nhiệt lượng: Q = I².R.t = 10² × 0,5 × 600 = 100 × 0,5 × 600 = 30 000 J = 30 kJ.\n3) Công suất tỏa nhiệt tại mối nối là I²R = 50 W, đủ để làm nóng đỏ và cháy cách điện nếu nhiệt tập trung trong vùng nhỏ.\nĐáp án 3000 J do dùng t = 60 s; 50 J do quên nhân thời gian (chỉ là công suất 50 W); 300 000 J sai bậc 10."
  },
  {
    "id": "T12_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Sơ cứu và phòng tránh tai nạn điện",
    "category": "application",
    "difficulty": "hard",
    "question": "Máy nước nóng 4,4 kW - 220 V được nối bằng dây đồng tiết diện 2,5 mm² (mật độ dòng cho phép 6 A/mm²). Nhận xét nào đúng?",
    "options": [
      "An toàn, vì 2,5 mm² dùng được cho mọi thiết bị",
      "An toàn, vì dòng chỉ khoảng 2 A",
      "Không an toàn: dòng 20 A vượt dòng cho phép 15 A của dây, cần dây tối thiểu khoảng 3,33 mm² (chọn 4 mm²)",
      "Không an toàn, nhưng chỉ cần thay dây 1,5 mm²"
    ],
    "correctIndex": 2,
    "hint": "Tính I = P/U, so sánh với I_cho phép = J × S.",
    "explanation": "1) Dòng làm việc: I = P/U = 4400/220 = 20 A.\n2) Dòng cho phép của dây 2,5 mm²: I_cp = 6 × 2,5 = 15 A < 20 A nên dây bị quá tải, nóng, lão hóa cách điện và có nguy cơ cháy.\n3) Tiết diện tối thiểu: S = I/J = 20/6 ≈ 3,33 mm², chọn dây chuẩn 4 mm² (chịu 24 A).\nDây 1,5 mm² còn nhỏ hơn (9 A) nên càng nguy hiểm; kết luận 'dòng chỉ 2 A' do chia sai bậc 10."
  },
  {
    "id": "T12_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Sơ cứu và phòng tránh tai nạn điện",
    "category": "theory",
    "difficulty": "hard",
    "question": "Trình tự cấp cứu hợp lí nhất khi gặp người bị điện giật nặng (bất tỉnh, ngừng thở) là:",
    "options": [
      "Gọi người thân → chờ đợi → cắt điện",
      "Cắt nguồn điện → kiểm tra ý thức, nhịp thở → gọi cấp cứu 115 → ép tim, thổi ngạt cho tới khi có hỗ trợ",
      "Ép tim ngay khi nạn nhân còn dính dây điện → cắt nguồn → gọi 115",
      "Dội nước lạnh → ép tim → cắt nguồn điện"
    ],
    "correctIndex": 1,
    "hint": "An toàn của người cứu và việc dừng dòng điện phải đến trước mọi thao tác chạm vào nạn nhân.",
    "explanation": "1) Cắt nguồn điện để bảo đảm an toàn cho cả nạn nhân và người cứu.\n2) Kiểm tra ý thức, nhịp thở, mạch.\n3) Gọi cấp cứu 115 (hoặc nhờ người xung quanh gọi) càng sớm càng tốt.\n4) Bắt đầu hồi sinh tim phổi (30 lần ép : 2 lần thổi ngạt) liên tục tới khi có nhân viên y tế.\nCác thứ tự còn lại sai vì chạm vào nạn nhân khi chưa cắt điện, hoặc trì hoãn cấp cứu, hoặc dùng nước làm tăng nguy cơ điện giật."
  },
  {
    "id": "T12_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tiết kiệm điện năng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiết kiệm điện năng mang lại lợi ích nào sau đây?",
    "options": [
      "Giảm chi phí tiền điện, giảm tải cho hệ thống điện và giảm phát thải khí nhà kính",
      "Làm tăng nhu cầu xây dựng nhà máy điện",
      "Làm tăng giá điện sinh hoạt",
      "Làm thiết bị điện nhanh hỏng hơn"
    ],
    "correctIndex": 0,
    "hint": "Dùng ít điện hơn thì cần phát ít điện hơn và tốn ít nhiên liệu hơn.",
    "explanation": "Tiết kiệm điện giúp: (1) giảm chi phí tiền điện của gia đình; (2) giảm tải, tránh quá tải hệ thống điện vào giờ cao điểm, giảm nhu cầu đầu tư nguồn và lưới điện; (3) giảm lượng nhiên liệu hóa thạch phải đốt, từ đó giảm phát thải CO₂ và bảo vệ môi trường.\nCác phương án còn lại đi ngược với mục đích của tiết kiệm điện."
  },
  {
    "id": "T12_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tiết kiệm điện năng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nên hạn chế sử dụng đồng thời các thiết bị công suất lớn (điều hòa, bình nóng lạnh, bếp điện) vào thời điểm nào?",
    "options": [
      "Giờ cao điểm, khi nhu cầu điện của toàn hệ thống lớn nhất",
      "Bất kì lúc nào cũng như nhau",
      "Chỉ vào ban ngày nắng",
      "Giữa đêm khuya khi ít người dùng"
    ],
    "correctIndex": 0,
    "hint": "Giờ cao điểm là lúc nhu cầu điện của cả xã hội đạt đỉnh trong ngày.",
    "explanation": "Giờ cao điểm (thường vào buổi tối khi mọi gia đình cùng dùng điện, cùng một số khung giờ buổi sáng và chiều) là lúc phụ tải của hệ thống lớn nhất, dễ quá tải và phải huy động cả các nguồn phát đắt tiền. Hạn chế bật cùng lúc nhiều thiết bị công suất lớn trong khung giờ này giúp giảm tải hệ thống.\nGiờ thấp điểm (đêm khuya) hệ thống còn dư công suất nên dùng điện vào giờ đó là hợp lí."
  },
  {
    "id": "T12_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tiết kiệm điện năng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao đèn LED tiết kiệm điện hơn đèn sợi đốt?",
    "options": [
      "Vì LED chỉ cháy sáng được một nửa thời gian",
      "Vì LED làm điện áp lưới giảm",
      "Vì LED không cần dòng điện để phát sáng",
      "Hiệu suất phát quang cao, phần lớn điện năng biến thành ánh sáng, ít tỏa nhiệt"
    ],
    "correctIndex": 3,
    "hint": "Đèn sợi đốt biến phần lớn điện năng thành nhiệt (khoảng 90 - 95%).",
    "explanation": "Đèn sợi đốt chỉ khoảng 5 - 10% điện năng chuyển thành ánh sáng, phần còn lại thành nhiệt. Đèn LED phát sáng nhờ tái hợp điện tử - lỗ trống trong tiếp giáp p-n, hiệu suất phát quang cao, ít tỏa nhiệt, tuổi thọ lớn (25 000 - 50 000 giờ).\nLED vẫn cần dòng điện chạy qua; không làm giảm điện áp lưới, và không nhấp nháy giảm một nửa thời gian."
  },
  {
    "id": "T12_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tiết kiệm điện năng",
    "category": "application",
    "difficulty": "medium",
    "question": "Một bóng đèn sợi đốt 60 W được thay bằng bóng LED 9 W có cùng quang thông. Công suất tiêu thụ giảm bao nhiêu phần trăm?",
    "options": [
      "85%",
      "15%",
      "51%",
      "8,5%"
    ],
    "correctIndex": 0,
    "hint": "Phần giảm = (60 - 9)/60.",
    "explanation": "1) Công suất giảm: 60 - 9 = 51 W.\n2) Tỉ lệ giảm: 51/60 = 0,85 = 85%.\nĐáp án 15% là tỉ lệ 9/60 (phần còn lại phải trả, chứ không phải phần tiết kiệm); 51% lấy số oát chênh làm tỉ lệ phần trăm; 8,5% sai bậc 10."
  },
  {
    "id": "T12_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tiết kiệm điện năng",
    "category": "application",
    "difficulty": "medium",
    "question": "Thay 10 bóng sợi đốt 60 W bằng 10 bóng LED 9 W, mỗi ngày dùng 5 giờ. Điện năng tiết kiệm được trong 30 ngày là:",
    "options": [
      "76,5 kWh",
      "765 kWh",
      "15,3 kWh",
      "90 kWh"
    ],
    "correctIndex": 0,
    "hint": "Công suất chênh lệch tổng = 10 × (60 - 9) W; điện năng = công suất × 150 giờ.",
    "explanation": "1) Công suất tiết kiệm: 10 × (60 - 9) = 510 W = 0,51 kW.\n2) Thời gian dùng: 5 × 30 = 150 h.\n3) Điện năng tiết kiệm: A = 0,51 × 150 = 76,5 kWh.\nĐáp án 90 kWh là điện năng của riêng 10 bóng sợi đốt (0,6 × 150), chưa trừ phần LED vẫn dùng; 15,3 kWh do dùng 30 h thay vì 150 h; 765 kWh sai bậc 10."
  },
  {
    "id": "T12_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tiết kiệm điện năng",
    "category": "application",
    "difficulty": "medium",
    "question": "Một chiếc tivi ở chế độ chờ (standby) tiêu thụ 5 W. Nếu mỗi ngày có 20 giờ để ở chế độ chờ thì điện năng hao phí trong 30 ngày là:",
    "options": [
      "0,3 kWh",
      "3 kWh",
      "30 kWh",
      "0,1 kWh"
    ],
    "correctIndex": 1,
    "hint": "A = P.t với t = 20 × 30 giờ; đổi ra kWh.",
    "explanation": "1) Thời gian chờ: t = 20 × 30 = 600 h.\n2) Công suất: 5 W = 0,005 kW.\n3) A = 0,005 × 600 = 3 kWh.\nNếu cả nhà có nhiều thiết bị chờ (tivi, đầu thu, máy tính, sạc) thì lượng điện hao phí đáng kể. Đáp án 0,1 kWh là điện năng một ngày (0,005 × 20); 30 kWh và 0,3 kWh sai bậc 10."
  },
  {
    "id": "T12_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tiết kiệm điện năng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Biện pháp nào sau đây giúp tiết kiệm điện khi sử dụng điều hòa?",
    "options": [
      "Đặt nhiệt độ khoảng 26 - 28 °C, đóng kín cửa phòng, vệ sinh lưới lọc định kì",
      "Mở cửa sổ khi đang bật điều hòa",
      "Đặt nhiệt độ thấp nhất để phòng nhanh lạnh",
      "Không bao giờ vệ sinh dàn lạnh"
    ],
    "correctIndex": 0,
    "hint": "Chênh lệch nhiệt độ trong - ngoài càng lớn thì máy càng phải làm việc nhiều.",
    "explanation": "Mỗi khi đặt nhiệt độ cao hơn 1 °C thì điện năng tiêu thụ giảm khoảng vài phần trăm. Mức 26 - 28 °C vừa thoải mái vừa tiết kiệm. Đóng kín cửa giữ lạnh, lưới lọc sạch giúp lưu lượng gió tốt, máy nén chạy ít hơn.\nĐặt nhiệt độ quá thấp không làm phòng lạnh nhanh hơn mà làm máy chạy lâu và tốn điện; mở cửa làm thất thoát lạnh; lưới lọc bẩn làm tăng tiêu hao."
  },
  {
    "id": "T12_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tiết kiệm điện năng",
    "category": "application",
    "difficulty": "hard",
    "question": "Tủ lạnh cũ tiêu thụ 1,8 kWh/ngày được thay bằng tủ lạnh tiết kiệm điện 0,9 kWh/ngày. Với giá điện trung bình 2500 đ/kWh, số tiền tiết kiệm được trong 1 năm (365 ngày) là:",
    "options": [
      "2 250 đồng",
      "328 500 đồng",
      "1 642 500 đồng",
      "821 250 đồng"
    ],
    "correctIndex": 3,
    "hint": "Điện năng tiết kiệm mỗi ngày = 1,8 - 0,9 kWh.",
    "explanation": "1) Điện năng tiết kiệm mỗi ngày: 1,8 - 0,9 = 0,9 kWh.\n2) Trong một năm: 0,9 × 365 = 328,5 kWh.\n3) Tiền tiết kiệm: 328,5 × 2500 = 821 250 đồng.\nĐáp án 1 642 500 đồng là tiền điện của tủ cũ trong một năm; 328 500 là số kWh nhân nhầm đơn vị; 2 250 đồng chỉ là tiền điện tiết kiệm một ngày."
  },
  {
    "id": "T12_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tiết kiệm điện năng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bóng sợi đốt 60 W giá 8 000 đ; bóng LED 9 W cùng quang thông giá 40 000 đ. Giá điện 2500 đ/kWh, mỗi ngày dùng 5 giờ. Sau khoảng bao nhiêu ngày thì tiền điện tiết kiệm được bù đủ phần chênh lệch giá mua?",
    "options": [
      "≈ 13 ngày",
      "≈ 50 ngày",
      "≈ 63 ngày",
      "≈ 5 ngày"
    ],
    "correctIndex": 1,
    "hint": "Chênh lệch giá mua = 40 000 - 8 000; tiết kiệm mỗi ngày = 0,051 kW × 5 h × 2500.",
    "explanation": "1) Chênh lệch giá mua: 40 000 - 8 000 = 32 000 đ.\n2) Điện năng tiết kiệm mỗi ngày: (60 - 9) W = 0,051 kW; 0,051 × 5 = 0,255 kWh.\n3) Tiền tiết kiệm mỗi ngày: 0,255 × 2500 = 637,5 đ.\n4) Số ngày hoàn vốn: 32 000/637,5 ≈ 50,2 ngày.\nĐáp án 63 ngày có từ việc không trừ giá bóng sợi đốt (40 000/637,5); 13 ngày do giả sử tiết kiệm 1 kWh mỗi ngày (32 000/2500); 5 ngày sai bậc 10."
  },
  {
    "id": "T12_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tiết kiệm điện năng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đèn sợi đốt 60 W phát quang thông 700 lm; đèn LED 9 W phát quang thông 800 lm. Hiệu suất phát quang (lm/W) của đèn LED xấp xỉ gấp bao nhiêu lần đèn sợi đốt?",
    "options": [
      "≈ 7,6 lần",
      "≈ 1,1 lần",
      "≈ 76 lần",
      "≈ 6,7 lần"
    ],
    "correctIndex": 0,
    "hint": "Hiệu suất phát quang = quang thông/công suất; so sánh tỉ số của hai đèn.",
    "explanation": "1) Đèn sợi đốt: 700/60 ≈ 11,7 lm/W.\n2) Đèn LED: 800/9 ≈ 88,9 lm/W.\n3) Tỉ số: 88,9/11,7 ≈ 7,6 lần.\nĐáp án 1,1 lần là tỉ số của quang thông (800/700) bỏ qua công suất; 6,7 lần là tỉ số công suất (60/9) bỏ qua quang thông; 76 lần sai bậc 10. Chỉ khi xét cả hai đại lượng mới so sánh đúng hiệu quả."
  },
  {
    "id": "T12_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập chặng 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Thiết bị nào được dùng để bảo vệ động cơ điện ba pha khỏi bị quá tải kéo dài?",
    "options": [
      "Nút nhấn thường mở",
      "Công tắc hành trình",
      "Rơle nhiệt",
      "Công tơ điện"
    ],
    "correctIndex": 2,
    "hint": "Thiết bị này có băng kép nóng lên khi dòng lớn kéo dài.",
    "explanation": "Rơle nhiệt có băng kép nóng lên và cong khi dòng điện vượt định mức trong thời gian đủ dài, đẩy mở tiếp điểm thường đóng trong mạch cuộn hút contactor làm động cơ dừng. Công tắc hành trình chỉ cảm nhận vị trí cơ khí; nút nhấn dùng để điều khiển bằng tay; công tơ điện đo điện năng.\nNgắn mạch thì dùng cầu chì hoặc aptomat bảo vệ."
  },
  {
    "id": "T12_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập chặng 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "1 kWh (một 'số' điện) bằng bao nhiêu jun?",
    "options": [
      "3,6 × 10³ kJ/s",
      "3,6 × 10⁶ J",
      "3600 J",
      "1000 J"
    ],
    "correctIndex": 1,
    "hint": "1 kWh = 1000 W × 3600 s.",
    "explanation": "1 kWh = 1000 W × 3600 s = 3 600 000 J = 3,6 × 10⁶ J.\nĐáp án 3600 J chỉ đúng với 1 Wh; 1000 J sai vì lấy riêng phần kilô; '3,6 × 10³ kJ/s' sai đơn vị vì kJ/s là đơn vị công suất. Nhớ: 1 Wh = 3600 J, 1 kWh = 3,6 MJ."
  },
  {
    "id": "T12_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập chặng 2",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đồ dùng điện nào sau đây thuộc nhóm điện - nhiệt?",
    "options": [
      "Nồi cơm điện",
      "Máy bơm nước",
      "Quạt điện",
      "Bóng đèn LED"
    ],
    "correctIndex": 0,
    "hint": "Nhóm điện - nhiệt biến điện năng thành nhiệt năng có ích.",
    "explanation": "Nồi cơm điện, bàn là, bếp điện, ấm điện dùng dây điện trở nóng lên nhờ dòng điện (tác dụng nhiệt) nên thuộc nhóm điện - nhiệt.\nQuạt điện và máy bơm nước biến điện năng thành cơ năng (điện - cơ); bóng đèn LED biến điện năng thành quang năng (điện - quang)."
  },
  {
    "id": "T12_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập chặng 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Bình nước nóng 2,5 kW - 220 V. Chọn aptomat theo dãy 6 - 10 - 16 - 20 - 25 A với hệ số dự phòng 1,25. Aptomat phù hợp là:",
    "options": [
      "10 A",
      "16 A",
      "6 A",
      "25 A"
    ],
    "correctIndex": 1,
    "hint": "I = P/U, nhân hệ số dự phòng rồi chọn giá trị chuẩn nhỏ nhất không nhỏ hơn.",
    "explanation": "1) Dòng làm việc: I = 2500/220 ≈ 11,4 A.\n2) Có dự phòng: 1,25 × 11,4 ≈ 14,2 A.\n3) Giá trị chuẩn nhỏ nhất không nhỏ hơn 14,2 A là 16 A.\nAptomat 10 A và 6 A nhỏ hơn dòng làm việc nên nhảy liên tục; aptomat 25 A lớn quá mức, giảm khả năng bảo vệ dây dẫn."
  },
  {
    "id": "T12_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập chặng 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một gia đình dùng mỗi ngày: 4 bóng LED 10 W bật 6 giờ; tủ lạnh 1,2 kWh; điều hòa 1 kW chạy 5 giờ. Giá điện phẳng 2500 đ/kWh. Tiền điện 30 ngày là:",
    "options": [
      "393 000 đồng",
      "16 100 đồng",
      "483 000 đồng",
      "465 000 đồng"
    ],
    "correctIndex": 2,
    "hint": "Tính điện năng mỗi ngày của từng thiết bị rồi cộng, nhân 30 và nhân đơn giá.",
    "explanation": "1) Đèn: 4 × 10 W × 6 h = 240 Wh = 0,24 kWh.\n2) Tủ lạnh: 1,2 kWh. Điều hòa: 1 kW × 5 h = 5 kWh.\n3) Tổng mỗi ngày: 0,24 + 1,2 + 5 = 6,44 kWh; trong 30 ngày: 193,2 kWh.\n4) Tiền điện: 193,2 × 2500 = 483 000 đồng.\nĐáp án 16 100 đồng chỉ là tiền điện của một ngày (6,44 × 2500); 465 000 đồng do bỏ sót điện năng của đèn LED; 393 000 đồng do bỏ sót tủ lạnh."
  },
  {
    "id": "T12_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập chặng 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Dây đồng tiết diện 1,5 mm² (mật độ dòng cho phép 6 A/mm²). Nguyên tắc nào đúng khi chọn aptomat bảo vệ cho dây này?",
    "options": [
      "Không cần quan tâm tiết diện dây",
      "Dòng định mức aptomat không được lớn hơn dòng cho phép của dây (9 A)",
      "Aptomat phải có dòng định mức nhỏ hơn dòng làm việc của tải",
      "Dòng định mức aptomat phải lớn hơn rất nhiều dòng cho phép của dây (ví dụ 63 A)"
    ],
    "correctIndex": 1,
    "hint": "Dòng cho phép của dây là I = J.S; aptomat phải cắt trước khi dây quá nóng.",
    "explanation": "1) Dòng cho phép của dây: I = J.S = 6 × 1,5 = 9 A.\n2) Aptomat có nhiệm vụ cắt trước khi dây nóng quá mức, nên dòng định mức aptomat ≤ dòng cho phép của dây (và ≥ dòng làm việc của tải).\n3) Chọn aptomat 63 A cho dây 9 A thì dây có thể cháy mà aptomat không nhảy.\nĐáp án 'nhỏ hơn dòng làm việc của tải' sai vì aptomat sẽ nhảy ngay khi tải làm việc bình thường."
  },
  {
    "id": "T12_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập chặng 2",
    "category": "exam",
    "difficulty": "medium",
    "question": "Máy nước nóng 220 V - 2200 W (coi điện trở không đổi) làm việc khi điện áp thực tế chỉ còn 198 V. Công suất thực tế là:",
    "options": [
      "1980 W",
      "1600 W",
      "1782 W",
      "2200 W"
    ],
    "correctIndex": 2,
    "hint": "R không đổi nên P tỉ lệ với bình phương điện áp: P' = P.(U'/U)².",
    "explanation": "1) Tỉ số điện áp: 198/220 = 0,9.\n2) Công suất: P' = P.(0,9)² = 2200 × 0,81 = 1782 W.\n3) Công suất giảm 19% dù điện áp chỉ giảm 10%, vì P tỉ lệ với U².\nĐáp án 1980 W do cho P tỉ lệ thuận với U; 2200 W là định mức; 1600 W không có cơ sở tính."
  },
  {
    "id": "T12_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập chặng 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ấm điện 220 V - 1000 W, hiệu suất 90%, đun 1,5 kg nước từ 20 °C đến 100 °C (c = 4200 J/kg.K). Thời gian đun là:",
    "options": [
      "560 s (≈ 9 phút 20 giây)",
      "700 s",
      "454 s",
      "504 s"
    ],
    "correctIndex": 0,
    "hint": "Q_ích = m.c.Δt; điện năng cần = Q_ích/H; t = A/P.",
    "explanation": "1) Nhiệt lượng có ích: Q_ích = 1,5 × 4200 × (100 - 20) = 504 000 J.\n2) Điện năng ấm cần: A = Q_ích/H = 504 000/0,9 = 560 000 J.\n3) Thời gian: t = A/P = 560 000/1000 = 560 s ≈ 9 phút 20 giây.\nĐáp án 504 s bỏ qua hiệu suất (coi H = 100%); 454 s do nhân với 0,9 thay vì chia cho 0,9; 700 s do tính nhầm độ tăng nhiệt là 100 °C (quên nhiệt độ ban đầu 20 °C)."
  },
  {
    "id": "T12_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập chặng 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thứ tự các khí cụ điện trong mạch động lực của động cơ ba pha (từ nguồn đến động cơ) có bảo vệ và điều khiển là:",
    "options": [
      "Rơle nhiệt → động cơ → contactor → aptomat",
      "Contactor → động cơ → rơle nhiệt → aptomat",
      "Aptomat → tiếp điểm chính contactor → rơle nhiệt → động cơ",
      "Động cơ → aptomat → rơle nhiệt → contactor"
    ],
    "correctIndex": 2,
    "hint": "Thiết bị bảo vệ ngắn mạch đặt đầu tiên, rơle nhiệt nằm ngay trước tải mà nó bảo vệ.",
    "explanation": "Mạch động lực chuẩn: nguồn ba pha → aptomat (đóng cắt, bảo vệ ngắn mạch và quá tải lớn) → tiếp điểm chính của contactor (đóng cắt từ xa) → phần tử nhiệt của rơle nhiệt (đo dòng tải để bảo vệ quá tải) → động cơ.\nKhí cụ bảo vệ ngắn mạch phải đặt phía nguồn để bảo vệ cả các thiết bị phía sau; các phương án khác đặt động cơ hay rơle nhiệt không đúng vị trí nên không làm việc đúng chức năng."
  },
  {
    "id": "T12_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập chặng 2",
    "category": "exam",
    "difficulty": "hard",
    "question": "Động cơ ba pha nhận công suất điện 3 kW, cosφ = 0,8, điện áp dây 380 V. Chọn aptomat ba pha theo dãy 6 - 10 - 16 - 20 A với hệ số dự phòng 1,25 (kể cả dòng khởi động). Aptomat phù hợp là:",
    "options": [
      "6 A",
      "20 A",
      "16 A",
      "10 A"
    ],
    "correctIndex": 3,
    "hint": "Tính I = P/(√3.Ud.cosφ) rồi nhân 1,25.",
    "explanation": "1) Dòng điện: I = 3000/(1,732 × 380 × 0,8) = 3000/526,6 ≈ 5,7 A.\n2) Có dự phòng: 1,25 × 5,7 ≈ 7,1 A.\n3) Giá trị chuẩn nhỏ nhất không nhỏ hơn 7,1 A là 10 A.\nAptomat 6 A nhỏ hơn 7,1 A nên có thể nhảy khi khởi động; 16 A và 20 A lớn hơn nhiều so với cần thiết nên kém hiệu quả bảo vệ."
  },
  {
    "id": "T12_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Điện trở, tụ điện, cuộn cảm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công dụng chính của điện trở trong mạch điện tử là gì?",
    "options": [
      "Lưu trữ năng lượng dưới dạng điện trường",
      "Hạn chế dòng điện và phân chia điện áp trong mạch",
      "Lưu trữ năng lượng dưới dạng từ trường",
      "Chỉnh lưu dòng điện xoay chiều"
    ],
    "correctIndex": 1,
    "hint": "Điện trở được đo bằng đơn vị ôm (Ω) và mang tính chất cản trở dòng điện.",
    "explanation": "Điện trở cản trở dòng điện, dùng để hạn chế dòng qua LED, tranzito, vi mạch, để chia điện áp (cầu phân áp), tạo mức logic, và làm tải tỏa nhiệt (như dây đốt).\nLưu trữ năng lượng điện trường là chức năng của tụ điện; lưu trữ năng lượng từ trường là của cuộn cảm; chỉnh lưu là chức năng của điốt."
  },
  {
    "id": "T12_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Điện trở, tụ điện, cuộn cảm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính chất nào sau đây của tụ điện là đúng?",
    "options": [
      "Cho cả dòng một chiều và xoay chiều đi qua như nhau",
      "Ngăn cả dòng một chiều và xoay chiều",
      "Cho dòng một chiều đi qua và ngăn dòng xoay chiều",
      "Ngăn dòng điện một chiều và cho dòng điện xoay chiều đi qua"
    ],
    "correctIndex": 3,
    "hint": "Tụ điện gồm hai bản cực cách điện với nhau, nên dòng một chiều không thể đi qua lớp điện môi.",
    "explanation": "Tụ điện gồm hai bản cực song song ngăn cách bằng lớp điện môi. Với dòng một chiều, tụ nạp đầy rồi không có dòng chạy qua (coi như hở mạch). Với dòng xoay chiều, tụ liên tục nạp - xả nên có dòng xoay chiều chạy qua mạch; tần số càng cao dòng càng dễ đi qua (dung kháng giảm).\nVì vậy tụ được dùng để nối tầng khuếch đại, lọc nguồn. Đơn vị điện dung là fara (F)."
  },
  {
    "id": "T12_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Điện trở, tụ điện, cuộn cảm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cuộn cảm có tính chất nào sau đây khi làm việc trong mạch điện?",
    "options": [
      "Ngăn mọi loại dòng điện",
      "Cho dòng một chiều đi qua dễ dàng, cản trở dòng xoay chiều (nhất là tần số cao)",
      "Có điện trở bằng vô cùng với dòng một chiều",
      "Ngăn dòng một chiều, cho dòng xoay chiều đi qua tự do"
    ],
    "correctIndex": 1,
    "hint": "Cuộn cảm là cuộn dây dẫn quấn lại, chỉ có điện trở thuần nhỏ với dòng không đổi.",
    "explanation": "Cuộn cảm (cuộn dây có thể có lõi) đối với dòng một chiều chỉ có điện trở thuần rất nhỏ nên dòng đi qua dễ. Với dòng xoay chiều, suất điện động tự cảm cản trở sự biến thiên của dòng; cảm kháng X_L = 2πfL tăng theo tần số nên cản trở dòng tần số cao mạnh hơn.\nTính chất này ngược với tụ điện; vì vậy hai linh kiện thường được dùng trong mạch lọc."
  },
  {
    "id": "T12_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Điện trở, tụ điện, cuộn cảm",
    "category": "application",
    "difficulty": "medium",
    "question": "Điện trở có 4 vạch màu theo thứ tự: vàng, tím, đỏ, nhũ vàng (vàng kim). Giá trị và sai số của điện trở là:",
    "options": [
      "4,7 kΩ ± 5%",
      "4,7 kΩ ± 10%",
      "47 Ω ± 5%",
      "47 kΩ ± 5%"
    ],
    "correctIndex": 0,
    "hint": "Mã màu: vàng = 4, tím = 7, đỏ = 2 (hệ số nhân ×10²), nhũ vàng = ±5%.",
    "explanation": "1) Vạch 1: vàng = 4; vạch 2: tím = 7.\n2) Vạch 3 (hệ số nhân): đỏ = ×10² = ×100.\n3) Giá trị: 47 × 100 = 4700 Ω = 4,7 kΩ; vạch 4: nhũ vàng = sai số ±5%.\nĐáp án 47 Ω do nhân với 10⁰; 47 kΩ do nhân với 10³ (màu cam); sai số ±10% ứng với nhũ bạc."
  },
  {
    "id": "T12_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Điện trở, tụ điện, cuộn cảm",
    "category": "application",
    "difficulty": "medium",
    "question": "Ba điện trở R₁ = 100 Ω, R₂ = 220 Ω, R₃ = 180 Ω mắc nối tiếp. Điện trở tương đương là:",
    "options": [
      "400 Ω",
      "500 Ω",
      "≈ 49,7 Ω",
      "320 Ω"
    ],
    "correctIndex": 1,
    "hint": "Nối tiếp: R_td = R₁ + R₂ + R₃.",
    "explanation": "1) Mắc nối tiếp: R_td = R₁ + R₂ + R₃ = 100 + 220 + 180 = 500 Ω.\n2) Dòng điện qua ba điện trở bằng nhau, còn điện áp chia theo tỉ lệ điện trở.\nĐáp án 49,7 Ω là điện trở tương đương khi mắc song song (1/R = 1/100 + 1/220 + 1/180); 400 Ω do quên R₁; 320 Ω do quên R₃."
  },
  {
    "id": "T12_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Điện trở, tụ điện, cuộn cảm",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai điện trở R₁ = 30 Ω và R₂ = 60 Ω mắc song song. Điện trở tương đương là:",
    "options": [
      "90 Ω",
      "20 Ω",
      "1800 Ω",
      "45 Ω"
    ],
    "correctIndex": 1,
    "hint": "Song song: R_td = R₁.R₂/(R₁ + R₂).",
    "explanation": "1) Công thức hai điện trở song song: R_td = R₁.R₂/(R₁ + R₂).\n2) Thay số: R_td = 30 × 60/(30 + 60) = 1800/90 = 20 Ω.\n3) R_td luôn nhỏ hơn điện trở nhỏ nhất (20 < 30).\nĐáp án 90 Ω là tổng (nối tiếp); 45 Ω là trung bình cộng; 1800 Ω là tích R₁.R₂ (quên chia cho tổng)."
  },
  {
    "id": "T12_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Điện trở, tụ điện, cuộn cảm",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai tụ điện C₁ = 10 µF và C₂ = 40 µF mắc nối tiếp. Điện dung tương đương là:",
    "options": [
      "400 µF",
      "8 µF",
      "25 µF",
      "50 µF"
    ],
    "correctIndex": 1,
    "hint": "Nối tiếp tụ: C_td = C₁.C₂/(C₁ + C₂) (ngược với điện trở).",
    "explanation": "1) Hai tụ nối tiếp: 1/C_td = 1/C₁ + 1/C₂ nên C_td = C₁.C₂/(C₁ + C₂).\n2) Thay số: C_td = 10 × 40/(10 + 40) = 400/50 = 8 µF.\n3) C_td luôn nhỏ hơn tụ nhỏ nhất.\nĐáp án 50 µF là tổng (đúng khi ghép song song); 25 µF là trung bình cộng; 400 µF là tích (quên chia cho tổng)."
  },
  {
    "id": "T12_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Điện trở, tụ điện, cuộn cảm",
    "category": "application",
    "difficulty": "hard",
    "question": "Tụ điện C = 100 µF được nối vào lưới điện tần số 50 Hz. Dung kháng của tụ là:",
    "options": [
      "≈ 0,0314 Ω",
      "≈ 3,18 Ω",
      "≈ 318 Ω",
      "≈ 31,8 Ω"
    ],
    "correctIndex": 3,
    "hint": "X_C = 1/(2πfC), đổi µF ra F (1 µF = 10⁻⁶ F).",
    "explanation": "1) Đổi đơn vị: C = 100 µF = 100 × 10⁻⁶ F = 10⁻⁴ F.\n2) Dung kháng: X_C = 1/(2πfC) = 1/(2π × 50 × 10⁻⁴) = 1/0,031416 ≈ 31,8 Ω.\nĐáp án 0,0314 Ω là giá trị của 2πfC (quên lấy nghịch đảo); 3,18 Ω ứng với C = 1000 µF; 318 Ω ứng với C = 10 µF (sai bậc 10 khi đổi đơn vị)."
  },
  {
    "id": "T12_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Điện trở, tụ điện, cuộn cảm",
    "category": "application",
    "difficulty": "hard",
    "question": "Cuộn cảm có độ tự cảm L = 0,1 H (bỏ qua điện trở thuần) mắc vào lưới 50 Hz. Cảm kháng của cuộn cảm là:",
    "options": [
      "≈ 0,0318 Ω",
      "≈ 31,4 Ω",
      "5 Ω",
      "≈ 314 Ω"
    ],
    "correctIndex": 1,
    "hint": "Cảm kháng tỉ lệ thuận với tần số: X_L = 2πfL.",
    "explanation": "1) Công thức: X_L = 2πfL.\n2) Thay số: X_L = 2π × 50 × 0,1 = 10π ≈ 31,4 Ω.\n3) Cảm kháng tăng theo tần số, ngược với dung kháng.\nĐáp án 0,0318 Ω là 1/(2πfL) (dùng nhầm công thức dung kháng); 5 Ω là tích f × L không nhân với 2π; 314 Ω ứng với L = 1 H."
  },
  {
    "id": "T12_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Điện trở, tụ điện, cuộn cảm",
    "category": "application",
    "difficulty": "hard",
    "question": "Tụ điện C = 100 µF được đặt vào điện áp xoay chiều 220 V - 50 Hz. Dòng điện hiệu dụng qua tụ xấp xỉ là:",
    "options": [
      "≈ 69 A",
      "≈ 6,9 A",
      "≈ 0,14 A",
      "≈ 2,2 A"
    ],
    "correctIndex": 1,
    "hint": "Tính dung kháng X_C = 1/(2πfC), sau đó I = U/X_C.",
    "explanation": "1) Dung kháng: X_C = 1/(2π × 50 × 100 × 10⁻⁶) ≈ 31,8 Ω.\n2) Dòng điện: I = U/X_C = 220/31,8 ≈ 6,9 A.\n3) Dòng này sớm pha π/2 so với điện áp, công suất tác dụng của tụ lí tưởng bằng 0.\nĐáp án 0,14 A do lấy X_C/U (đảo tỉ số); 69 A ứng với C = 1000 µF (sai bậc 10); 2,2 A do nhầm X_C = 100 Ω khi lấy luôn số của C."
  },
  {
    "id": "T12_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Điốt bán dẫn và LED",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điốt bán dẫn có cấu tạo cơ bản gồm:",
    "options": [
      "Hai tiếp giáp p-n với ba cực: B, C, E",
      "Ba lớp bán dẫn p-n-p với cực G",
      "Một tiếp giáp p-n với hai cực: anot (A) và catot (K)",
      "Hai bản cực kim loại cách điện bằng điện môi"
    ],
    "correctIndex": 2,
    "hint": "Điốt chỉ có hai cực, ứng với hai lớp bán dẫn loại p và loại n.",
    "explanation": "Điốt bán dẫn gồm một lớp bán dẫn loại p ghép với một lớp bán dẫn loại n tạo thành một tiếp giáp p-n. Cực nối với bán dẫn p gọi là anot (A), cực nối với bán dẫn n gọi là catot (K).\nTranzito mới có hai tiếp giáp và ba cực (B, C, E); tụ điện mới có hai bản cực và điện môi."
  },
  {
    "id": "T12_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Điốt bán dẫn và LED",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điốt bán dẫn dẫn điện (phân cực thuận) khi:",
    "options": [
      "Anot có điện thế cao hơn catot và điện áp vượt ngưỡng (khoảng 0,6 - 0,7 V với điốt silic)",
      "Catot có điện thế cao hơn anot",
      "Điện áp giữa anot và catot bằng 0",
      "Anot và catot có cùng điện thế"
    ],
    "correctIndex": 0,
    "hint": "Cực dương của nguồn phải nối vào anot (bán dẫn p).",
    "explanation": "Phân cực thuận là cực dương nguồn nối với anot (p), cực âm nối với catot (n). Khi điện áp thuận đủ lớn (khoảng 0,6 - 0,7 V với Si, 0,2 - 0,3 V với Ge) thì điện trở của điốt giảm mạnh và dòng điện thuận chạy qua.\nNếu catot có điện thế cao hơn anot (phân cực ngược) điốt gần như không dẫn điện (chỉ có dòng rò rất nhỏ)."
  },
  {
    "id": "T12_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Điốt bán dẫn và LED",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính chất đặc trưng của điốt bán dẫn thông thường là gì?",
    "options": [
      "Phát ra ánh sáng khi có dòng chạy qua",
      "Khuếch đại dòng điện",
      "Cho dòng điện đi qua theo cả hai chiều như nhau",
      "Chỉ cho dòng điện đi qua theo một chiều (từ anot sang catot)"
    ],
    "correctIndex": 3,
    "hint": "Tính chất này giúp biến dòng xoay chiều thành dòng một chiều.",
    "explanation": "Điốt có tính dẫn điện một chiều: dẫn khi phân cực thuận, gần như không dẫn khi phân cực ngược. Nhờ đó nó dùng để chỉnh lưu dòng xoay chiều thành một chiều, tách sóng, bảo vệ mạch.\nKhuếch đại là chức năng của tranzito; phát sáng là chức năng của điốt phát quang (LED), một loại điốt đặc biệt."
  },
  {
    "id": "T12_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Điốt bán dẫn và LED",
    "category": "theory",
    "difficulty": "medium",
    "question": "Điện áp ngưỡng thông (điện áp thuận khi dẫn) điển hình của điốt silic (Si) là:",
    "options": [
      "Khoảng 12 V",
      "Khoảng 0,2 - 0,3 V",
      "Khoảng 5 - 6 V",
      "Khoảng 0,6 - 0,7 V"
    ],
    "correctIndex": 3,
    "hint": "Điốt gecmani có điện áp ngưỡng thấp hơn điốt silic.",
    "explanation": "Điốt silic có điện áp thuận khi dẫn khoảng 0,6 - 0,7 V (thường lấy 0,7 V khi tính toán). Điốt gecmani chỉ khoảng 0,2 - 0,3 V. Các giá trị lớn như 5 V hay 12 V là mức điện áp của nguồn hoặc điện áp ổn định của điốt zener, không phải điện áp thuận.\nKhi tính mạch, điện áp rơi trên điốt dẫn coi như hằng số 0,7 V (Si)."
  },
  {
    "id": "T12_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Điốt bán dẫn và LED",
    "category": "application",
    "difficulty": "medium",
    "question": "Một LED đỏ có điện áp thuận 2 V, dòng làm việc 20 mA, được nối với nguồn 5 V qua điện trở hạn dòng. Điện trở cần dùng là:",
    "options": [
      "250 Ω",
      "100 Ω",
      "150 Ω",
      "0,15 Ω"
    ],
    "correctIndex": 2,
    "hint": "R = (U_nguồn - U_LED)/I, đổi mA ra A.",
    "explanation": "1) Điện áp rơi trên điện trở: U_R = 5 - 2 = 3 V.\n2) Dòng I = 20 mA = 0,02 A.\n3) R = U_R/I = 3/0,02 = 150 Ω (chọn điện trở chuẩn 150 Ω).\nĐáp án 250 Ω do quên trừ điện áp của LED (5/0,02); 100 Ω do chỉ lấy U_LED (2/0,02); 0,15 Ω do dùng mA như A (3/20)."
  },
  {
    "id": "T12_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Điốt bán dẫn và LED",
    "category": "theory",
    "difficulty": "medium",
    "question": "Điốt zener được dùng để ổn định điện áp vì nó làm việc ở vùng nào?",
    "options": [
      "Vùng không phân cực",
      "Vùng điện áp ngược vượt quá giới hạn gây hỏng vĩnh viễn",
      "Vùng phân cực thuận ở điện áp 0,7 V",
      "Vùng phân cực ngược khi bị đánh thủng thuận nghịch, giữ điện áp gần không đổi"
    ],
    "correctIndex": 3,
    "hint": "Điện áp ngược trên điốt zener hầu như không đổi dù dòng ngược thay đổi trong một khoảng.",
    "explanation": "Điốt zener được chế tạo để phân cực ngược và làm việc ở vùng đánh thủng zener (thuận nghịch, không hỏng nếu dòng không vượt giá trị cho phép). Ở vùng này điện áp hai đầu giữ gần như không đổi bằng U_Z (ví dụ 5,1 V; 6,2 V; 9,1 V) khi dòng ngược thay đổi, nên dùng để ổn áp.\nNếu dòng ngược vượt quá giới hạn thì điốt hỏng nhiệt, vì vậy phải mắc nối tiếp điện trở hạn dòng."
  },
  {
    "id": "T12_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Điốt bán dẫn và LED",
    "category": "application",
    "difficulty": "medium",
    "question": "Dùng đồng hồ vạn năng ở thang đo điện trở để thử điốt, kết quả nào cho thấy điốt còn tốt?",
    "options": [
      "Một chiều đo điện trở nhỏ, đổi chiều que đo điện trở rất lớn",
      "Cả hai chiều đo điện trở rất nhỏ (gần 0)",
      "Cả hai chiều đo điện trở rất lớn (vô cùng)",
      "Hai chiều đo điện trở bằng nhau và vừa phải"
    ],
    "correctIndex": 0,
    "hint": "Điốt chỉ dẫn một chiều nên điện trở thuận và ngược khác nhau rất nhiều.",
    "explanation": "Điốt tốt có điện trở thuận nhỏ (khoảng vài trăm Ω đến vài kΩ) và điện trở ngược rất lớn (hàng trăm kΩ trở lên hoặc không kim nhúc nhích). Nếu cả hai chiều điện trở rất nhỏ thì điốt bị chập; nếu cả hai chiều rất lớn thì điốt bị đứt; hai chiều gần bằng nhau thì điốt bị hỏng, mất tính chỉnh lưu."
  },
  {
    "id": "T12_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Điốt bán dẫn và LED",
    "category": "application",
    "difficulty": "hard",
    "question": "Nguồn một chiều 12 V nối tiếp với điốt silic (điện áp thuận 0,7 V, phân cực thuận) và điện trở 1 kΩ. Dòng điện trong mạch xấp xỉ là:",
    "options": [
      "12 mA",
      "11,3 mA",
      "12,7 mA",
      "1,13 mA"
    ],
    "correctIndex": 1,
    "hint": "Điện áp trên điện trở = 12 - 0,7 V; I = U_R/R.",
    "explanation": "1) Điện áp trên điện trở: U_R = 12 - 0,7 = 11,3 V.\n2) Dòng điện: I = U_R/R = 11,3/1000 = 0,0113 A = 11,3 mA.\nĐáp án 12 mA do bỏ qua điện áp rơi trên điốt; 12,7 mA do cộng 0,7 thay vì trừ; 1,13 mA do dịch sai một bậc 10 khi đổi đơn vị."
  },
  {
    "id": "T12_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Điốt bán dẫn và LED",
    "category": "application",
    "difficulty": "hard",
    "question": "Điốt zener U_Z = 5,1 V mắc nối tiếp điện trở R = 270 Ω vào nguồn 9 V (chưa có tải). Dòng qua điốt zener xấp xỉ là:",
    "options": [
      "18,9 mA",
      "14,4 mA",
      "52,2 mA",
      "33,3 mA"
    ],
    "correctIndex": 1,
    "hint": "Điện áp trên điện trở R là 9 - 5,1 V.",
    "explanation": "1) Điện áp rơi trên R: U_R = 9 - 5,1 = 3,9 V.\n2) Dòng qua R cũng là dòng qua zener (chưa có tải): I = 3,9/270 ≈ 0,01444 A = 14,4 mA.\nĐáp án 33,3 mA do quên trừ U_Z (9/270); 18,9 mA do lấy U_Z/R (5,1/270); 52,2 mA do cộng 9 + 5,1 thay vì trừ."
  },
  {
    "id": "T12_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Điốt bán dẫn và LED",
    "category": "application",
    "difficulty": "hard",
    "question": "Hai LED đỏ giống nhau (mỗi LED có điện áp thuận 2 V) mắc nối tiếp với một điện trở vào nguồn 9 V, dòng yêu cầu 15 mA. Điện trở cần dùng xấp xỉ là:",
    "options": [
      "467 Ω",
      "333 Ω",
      "267 Ω",
      "600 Ω"
    ],
    "correctIndex": 1,
    "hint": "Điện áp rơi trên R = 9 - 2 × 2 V.",
    "explanation": "1) Hai LED nối tiếp: tổng điện áp rơi 2 × 2 = 4 V.\n2) Điện áp trên điện trở: U_R = 9 - 4 = 5 V.\n3) R = U_R/I = 5/0,015 ≈ 333 Ω (chọn điện trở chuẩn gần nhất 330 Ω).\nĐáp án 467 Ω do chỉ trừ một LED (7/0,015); 600 Ω do quên trừ điện áp LED (9/0,015); 267 Ω do lấy tổng điện áp LED chia dòng (4/0,015)."
  },
  {
    "id": "T12_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tranzito lưỡng cực BJT",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tranzito lưỡng cực BJT có ba cực và hai loại cấu tạo lần lượt là:",
    "options": [
      "B (gốc), C (góp), E (phát); loại NPN và PNP",
      "D, S, G; loại kênh n và kênh p",
      "A, K, G; loại NPN và PNP",
      "Vcc, GND, OUT; loại một chiều và xoay chiều"
    ],
    "correctIndex": 0,
    "hint": "BJT = Bipolar Junction Transistor; ba lớp bán dẫn xen kẽ.",
    "explanation": "Tranzito BJT gồm ba lớp bán dẫn xen kẽ tạo hai tiếp giáp p-n, có ba cực: cực gốc B (Base), cực góp C (Collector), cực phát E (Emitter). Có hai loại: NPN (hai lớp n kẹp một lớp p) và PNP (hai lớp p kẹp một lớp n).\nA, K, G là cực của thyristor; D, S, G là cực của MOSFET; Vcc, GND, OUT là chân của vi mạch."
  },
  {
    "id": "T12_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tranzito lưỡng cực BJT",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để tranzito NPN silic hoạt động ở chế độ khuếch đại, điều kiện phân cực nào là đúng?",
    "options": [
      "Tiếp giáp B-E phân cực thuận (U_BE ≈ 0,6 - 0,7 V) và tiếp giáp B-C phân cực ngược",
      "B-E phân cực ngược, B-C phân cực thuận",
      "Cả hai tiếp giáp B-E và B-C phân cực ngược",
      "U_BE = 0 V"
    ],
    "correctIndex": 0,
    "hint": "Điện áp trên cực B phải cao hơn cực E khoảng 0,7 V và cực C cao hơn cực B.",
    "explanation": "Ở chế độ khuếch đại (vùng tích cực), tiếp giáp B-E phân cực thuận (U_BE ≈ 0,6 - 0,7 V với Si) để có dòng cực gốc I_B, tiếp giáp B-C phân cực ngược (U_C > U_B) để dòng cực góp I_C = β.I_B chạy mạnh.\nNếu cả hai tiếp giáp phân cực ngược thì tranzito ở chế độ ngắt; cả hai thuận thì ở chế độ bão hòa."
  },
  {
    "id": "T12_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tranzito lưỡng cực BJT",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quan hệ giữa các dòng điện I_B, I_C, I_E của tranzito là:",
    "options": [
      "I_C = I_B + I_E",
      "I_E = I_B + I_C",
      "I_E = I_C - I_B",
      "I_B = I_C + I_E"
    ],
    "correctIndex": 1,
    "hint": "Theo định luật nút (Kirchhoff 1), dòng vào cực nào bằng tổng dòng ra các cực còn lại.",
    "explanation": "Với tranzito NPN, dòng I_B và I_C đi vào, dòng I_E đi ra, theo định luật nút: I_E = I_B + I_C. Vì I_B rất nhỏ so với I_C nên I_E ≈ I_C.\nCác hệ thức còn lại sai: ví dụ I_C = I_B + I_E sẽ cho I_C lớn hơn I_E, trái với nguyên lí bảo toàn điện tích."
  },
  {
    "id": "T12_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tranzito lưỡng cực BJT",
    "category": "application",
    "difficulty": "medium",
    "question": "Tranzito có hệ số khuếch đại dòng β = 100, dòng cực gốc I_B = 40 µA. Dòng cực góp I_C là:",
    "options": [
      "4 mA",
      "400 mA",
      "4,04 mA",
      "0,4 µA"
    ],
    "correctIndex": 0,
    "hint": "I_C = β.I_B, đổi µA ra mA (1 mA = 1000 µA).",
    "explanation": "1) Công thức: I_C = β.I_B.\n2) Thay số: I_C = 100 × 40 µA = 4000 µA = 4 mA.\nĐáp án 4,04 mA là dòng cực phát I_E = I_B + I_C; 0,4 µA do chia thay vì nhân (40/100); 400 mA do sai bậc 100 khi đổi đơn vị."
  },
  {
    "id": "T12_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tranzito lưỡng cực BJT",
    "category": "application",
    "difficulty": "medium",
    "question": "Một tranzito có dòng cực góp I_C = 6 mA khi dòng cực gốc I_B = 40 µA. Hệ số khuếch đại dòng β bằng:",
    "options": [
      "1500",
      "150",
      "≈ 0,0067",
      "15"
    ],
    "correctIndex": 1,
    "hint": "β = I_C/I_B, cần đổi hai dòng về cùng đơn vị.",
    "explanation": "1) Đổi đơn vị: I_C = 6 mA = 6000 µA.\n2) β = I_C/I_B = 6000/40 = 150.\nĐáp án 0,0067 do chia ngược (40/6000); 15 và 1500 do đổi đơn vị sai một bậc 10."
  },
  {
    "id": "T12_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tranzito lưỡng cực BJT",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi tranzito làm việc như một khóa điện tử, hai trạng thái làm việc là:",
    "options": [
      "Ngắt và đánh thủng",
      "Ngắt (dòng I_C ≈ 0) và bão hòa (U_CE rất nhỏ, khoảng 0,2 V)",
      "Chỉ có trạng thái bão hòa",
      "Khuếch đại tuyến tính và chỉnh lưu"
    ],
    "correctIndex": 1,
    "hint": "Khóa điện tử giống công tắc: hoặc hở mạch hoàn toàn, hoặc đóng mạch hoàn toàn.",
    "explanation": "Ở chế độ ngắt, U_BE nhỏ hơn ngưỡng (< 0,6 V), I_B = 0 và I_C ≈ 0: khóa mở, coi như hở mạch. Ở chế độ bão hòa, I_B đủ lớn, I_C đạt giá trị cực đại do mạch ngoài quyết định, U_CE rất nhỏ (khoảng 0,2 V): khóa đóng.\nChế độ khuếch đại tuyến tính nằm giữa hai trạng thái đó, không dùng cho khóa; 'đánh thủng' là hỏng linh kiện."
  },
  {
    "id": "T12_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tranzito lưỡng cực BJT",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong mạch khuếch đại tranzito mắc E chung, tín hiệu ra so với tín hiệu vào có đặc điểm nào?",
    "options": [
      "Khuếch đại điện áp và đảo pha 180°",
      "Khuếch đại điện áp và cùng pha",
      "Chỉ khuếch đại dòng điện và đảo pha 90°",
      "Không khuếch đại, chỉ cùng pha"
    ],
    "correctIndex": 0,
    "hint": "Tín hiệu vào đưa vào cực B, tín hiệu ra lấy ở cực C.",
    "explanation": "Mạch E chung có cực phát E là điểm chung của đầu vào (B - E) và đầu ra (C - E). Khi điện áp vào tăng, I_B tăng, I_C tăng làm điện áp rơi trên R_C tăng nên điện áp U_CE = V_CC - I_C.R_C giảm: tín hiệu ra ngược pha (lệch 180°) với tín hiệu vào, đồng thời được khuếch đại cả dòng và điện áp (hệ số khuếch đại công suất lớn).\nMạch C chung (lặp emitter) mới cùng pha nhưng gần như không khuếch đại điện áp."
  },
  {
    "id": "T12_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tranzito lưỡng cực BJT",
    "category": "application",
    "difficulty": "hard",
    "question": "Tranzito dùng làm khóa đóng cắt tải 100 mA, β = 100. Để chắc chắn bão hòa, lấy I_B gấp 2 lần giá trị tối thiểu (I_B = 2.I_C/β). Tín hiệu điều khiển 5 V, U_BE = 0,7 V. Điện trở nối với cực gốc xấp xỉ là:",
    "options": [
      "4,3 kΩ",
      "2,15 kΩ",
      "2,5 kΩ",
      "43 Ω"
    ],
    "correctIndex": 1,
    "hint": "Tính I_B = 2 × 100 mA/100 = 2 mA, rồi R_B = (5 - 0,7)/I_B.",
    "explanation": "1) Dòng cực gốc cần thiết: I_B = 2.I_C/β = 2 × 100 mA/100 = 2 mA.\n2) Điện áp trên R_B: 5 - 0,7 = 4,3 V.\n3) R_B = 4,3 V/2 mA = 2150 Ω ≈ 2,15 kΩ.\nĐáp án 4,3 kΩ ứng với I_B = 1 mA (không có hệ số an toàn); 2,5 kΩ do quên trừ U_BE (5/2 mA); 43 Ω do tính dòng 100 mA thay cho dòng I_B."
  },
  {
    "id": "T12_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tranzito lưỡng cực BJT",
    "category": "application",
    "difficulty": "hard",
    "question": "Mạch tranzito có V_CC = 12 V, điện trở tải ở cực góp R_C = 1 kΩ, dòng I_C = 5 mA (bỏ qua điện trở ở cực E). Điện áp U_CE bằng:",
    "options": [
      "12 V",
      "7 V",
      "17 V",
      "5 V"
    ],
    "correctIndex": 1,
    "hint": "U_CE = V_CC - I_C.R_C.",
    "explanation": "1) Điện áp rơi trên R_C: I_C.R_C = 5 mA × 1 kΩ = 5 V.\n2) U_CE = V_CC - I_C.R_C = 12 - 5 = 7 V.\nĐáp án 5 V là điện áp trên R_C chứ không phải U_CE; 12 V chỉ đúng khi I_C = 0 (tranzito ngắt); 17 V do cộng thay vì trừ."
  },
  {
    "id": "T12_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tranzito lưỡng cực BJT",
    "category": "application",
    "difficulty": "hard",
    "question": "Với mạch trên (U_CE = 7 V, I_C = 5 mA), công suất tiêu tán trên tranzito xấp xỉ là:",
    "options": [
      "35 mW",
      "25 mW",
      "60 mW",
      "350 mW"
    ],
    "correctIndex": 0,
    "hint": "P = U_CE.I_C (bỏ qua công suất ở mạch gốc).",
    "explanation": "1) Công suất tiêu tán trên tranzito: P = U_CE.I_C = 7 V × 5 mA = 35 mW.\n2) Phần công suất còn lại của nguồn nằm ở R_C: 5 V × 5 mA = 25 mW; tổng công suất nguồn 12 V × 5 mA = 60 mW = 35 + 25.\nĐáp án 60 mW là công suất toàn mạch (V_CC.I_C); 25 mW là công suất trên R_C; 350 mW sai bậc 10."
  },
  {
    "id": "T12_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Thyristor, triac, IC và linh kiện quang điện tử",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thyristor có ba cực nào và điều kiện để thyristor dẫn điện là gì?",
    "options": [
      "Máng D, nguồn S, cổng G; U_GS > 0",
      "Anot A, catot K, cực điều khiển G; U_AK > 0 và có xung dòng điều khiển ở cực G",
      "Anot A, catot K, cực gốc B; không cần điều khiển",
      "Bazơ B, góp C, phát E; U_BE > 0,7 V"
    ],
    "correctIndex": 1,
    "hint": "Thyristor là điốt có điều khiển: cần phân cực thuận và một xung kích mở.",
    "explanation": "Thyristor có cấu tạo bốn lớp bán dẫn p-n-p-n với ba cực: anot A, catot K và cực điều khiển G. Muốn mở thyristor cần: (1) điện áp U_AK > 0 (phân cực thuận), (2) đưa xung dòng nhỏ vào cực G. Sau khi đã mở, dù xung G mất thì thyristor vẫn dẫn miễn là dòng anot lớn hơn dòng duy trì.\nB, C, E là cực của tranzito BJT; D, S, G là cực của MOSFET."
  },
  {
    "id": "T12_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Thyristor, triac, IC và linh kiện quang điện tử",
    "category": "theory",
    "difficulty": "easy",
    "question": "Triac khác thyristor ở điểm cơ bản nào và thường dùng để làm gì?",
    "options": [
      "Chỉ dẫn theo một chiều, dùng chỉnh lưu nguồn một chiều",
      "Dẫn điện được theo cả hai chiều, dùng điều chỉnh công suất mạch xoay chiều (điều chỉnh độ sáng đèn, tốc độ quạt)",
      "Khuếch đại điện áp tín hiệu nhỏ",
      "Phát ra ánh sáng khi có dòng chạy qua"
    ],
    "correctIndex": 1,
    "hint": "Triac tương đương hai thyristor mắc song song ngược chiều.",
    "explanation": "Triac (Triode for Alternating Current) có ba cực (A₁, A₂, G) và tương đương hai thyristor mắc song song ngược chiều, nên dẫn điện được ở cả hai nửa chu kì của dòng xoay chiều khi có xung kích mở. Thay đổi góc mở sẽ thay đổi điện áp hiệu dụng ra tải, nên triac dùng để điều chỉnh độ sáng đèn (dimmer), tốc độ quạt, nhiệt độ mỏ hàn.\nThyristor mới chỉ dẫn một chiều; khuếch đại là của tranzito; phát sáng là của LED."
  },
  {
    "id": "T12_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Thyristor, triac, IC và linh kiện quang điện tử",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mạch tích hợp (IC) là gì?",
    "options": [
      "Một loại cuộn cảm có lõi sắt",
      "Một điện trở có ba chân",
      "Một tụ điện điện phân kích thước lớn",
      "Mạch điện tử có nhiều linh kiện (tranzito, điện trở, tụ...) được chế tạo trên một chip bán dẫn nhỏ trong cùng một vỏ"
    ],
    "correctIndex": 3,
    "hint": "Chữ IC viết tắt của Integrated Circuit.",
    "explanation": "IC (Integrated Circuit) là mạch điện tử có nhiều linh kiện như tranzito, điốt, điện trở, tụ điện được tích hợp trên một đế bán dẫn rất nhỏ rồi đóng vào một vỏ có các chân ra. IC giúp thiết bị nhỏ gọn, tin cậy, tiêu thụ ít năng lượng, giá thành thấp.\nTheo chức năng, IC chia thành IC tuyến tính (analog: khuếch đại thuật toán, ổn áp, 555) và IC số (cổng logic, bộ đếm, vi điều khiển)."
  },
  {
    "id": "T12_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Thyristor, triac, IC và linh kiện quang điện tử",
    "category": "theory",
    "difficulty": "medium",
    "question": "Quang điện trở (LDR) có tính chất nào sau đây?",
    "options": [
      "Điện trở tăng khi cường độ ánh sáng tăng",
      "Chỉ dẫn điện khi ánh sáng tắt hoàn toàn",
      "Điện trở không phụ thuộc ánh sáng",
      "Điện trở giảm khi cường độ ánh sáng chiếu vào tăng"
    ],
    "correctIndex": 3,
    "hint": "LDR = Light Dependent Resistor, dùng trong mạch tự động bật đèn khi trời tối.",
    "explanation": "Quang điện trở làm bằng chất bán dẫn (như CdS), khi ánh sáng chiếu vào sinh thêm hạt dẫn nên điện trở giảm: từ vài trăm kΩ đến MΩ trong tối xuống vài trăm Ω khi sáng.\nTính chất này dùng trong mạch tự động bật đèn đường, báo sáng tối, đo độ sáng. Các phát biểu còn lại trái với bản chất của LDR."
  },
  {
    "id": "T12_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Thyristor, triac, IC và linh kiện quang điện tử",
    "category": "theory",
    "difficulty": "medium",
    "question": "Quang điốt (photodiode) thường được sử dụng ở chế độ nào và dòng điện thay đổi ra sao khi tăng ánh sáng?",
    "options": [
      "Phân cực ngược; dòng điện giảm khi ánh sáng mạnh hơn",
      "Phân cực thuận; dòng thuận giảm khi ánh sáng mạnh hơn",
      "Không phân cực; dòng luôn bằng 0",
      "Phân cực ngược; dòng điện ngược tăng khi ánh sáng mạnh hơn"
    ],
    "correctIndex": 3,
    "hint": "Ánh sáng tạo thêm cặp điện tử - lỗ trống tại tiếp giáp p-n.",
    "explanation": "Quang điốt là điốt có tiếp giáp p-n để hở cho ánh sáng chiếu vào. Khi phân cực ngược, ở bóng tối chỉ có dòng ngược rất nhỏ; khi chiếu sáng, photon tạo thêm cặp điện tử - lỗ trống làm dòng ngược tăng tỉ lệ với cường độ sáng. Vì vậy photodiode dùng làm cảm biến ánh sáng, đầu thu hồng ngoại, thu tín hiệu quang.\nPhân cực thuận thì điốt dẫn như bình thường, không còn tính nhạy sáng rõ rệt."
  },
  {
    "id": "T12_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Thyristor, triac, IC và linh kiện quang điện tử",
    "category": "theory",
    "difficulty": "medium",
    "question": "Optocoupler (opto cách li) gồm một LED và một phần tử nhận quang (như phototranzito) đặt trong cùng một vỏ. Công dụng chính của nó là:",
    "options": [
      "Tạo điện áp ổn định 5 V",
      "Chỉnh lưu dòng xoay chiều",
      "Khuếch đại điện áp xoay chiều lưới",
      "Cách li điện giữa mạch điều khiển điện áp thấp và mạch công suất, truyền tín hiệu bằng ánh sáng"
    ],
    "correctIndex": 3,
    "hint": "Hai mạch chỉ liên hệ với nhau bằng ánh sáng, không có đường dẫn điện chung.",
    "explanation": "Trong optocoupler, mạch vào làm LED phát sáng, ánh sáng chiếu sang phototranzito ở mạch ra làm nó dẫn. Hai mạch được cách li điện hoàn toàn (thường chịu được cách điện vài kV), nên bảo vệ vi điều khiển, người sử dụng và loại bỏ nhiễu khi điều khiển tải công suất hoặc điện áp lưới.\nKhuếch đại điện áp lưới, chỉnh lưu hay ổn áp không phải chức năng của optocoupler."
  },
  {
    "id": "T12_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Thyristor, triac, IC và linh kiện quang điện tử",
    "category": "theory",
    "difficulty": "medium",
    "question": "Sau khi đã mở, thyristor sẽ tắt khi nào?",
    "options": [
      "Khi dòng điện qua thyristor giảm xuống dưới dòng duy trì hoặc điện áp U_AK đổi dấu",
      "Khi tăng dòng ở cực G",
      "Khi tăng điện áp U_AK lên",
      "Khi xung ở cực điều khiển G mất đi"
    ],
    "correctIndex": 0,
    "hint": "Cực điều khiển chỉ có tác dụng mở, không có tác dụng tắt.",
    "explanation": "Thyristor đã mở thì cực G mất quyền điều khiển, nó chỉ tắt khi dòng anot giảm xuống dưới dòng duy trì I_H hoặc khi U_AK đảo dấu (phân cực ngược). Trong mạch xoay chiều, thyristor tự tắt ở cuối nửa chu kì dương khi dòng qua 0.\nXung G mất hay tăng dòng G không làm tắt; tăng U_AK thì thyristor vẫn dẫn."
  },
  {
    "id": "T12_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Thyristor, triac, IC và linh kiện quang điện tử",
    "category": "application",
    "difficulty": "hard",
    "question": "Mạch chỉnh lưu một nửa chu kì dùng thyristor với tải thuần trở, điện áp nguồn xoay chiều hiệu dụng U = 220 V, góc mở α = 60°. Biết U_tb = 0,45.U.(1 + cosα)/2. Điện áp trung bình trên tải xấp xỉ là:",
    "options": [
      "148,5 V",
      "74,3 V",
      "99 V",
      "49,5 V"
    ],
    "correctIndex": 1,
    "hint": "Thay cos60° = 0,5 vào công thức.",
    "explanation": "1) Công thức: U_tb = 0,45.U.(1 + cosα)/2.\n2) Thay số: U_tb = 0,45 × 220 × (1 + 0,5)/2 = 99 × 0,75 = 74,25 V ≈ 74,3 V.\n3) Khi α = 0° (mở hoàn toàn) U_tb = 99 V (chỉnh lưu không điều khiển); khi α tăng thì U_tb giảm.\nĐáp án 99 V ứng với α = 0°; 49,5 V ứng với α = 90°; 148,5 V do bỏ chia 2 (99 × 1,5)."
  },
  {
    "id": "T12_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Thyristor, triac, IC và linh kiện quang điện tử",
    "category": "theory",
    "difficulty": "hard",
    "question": "IC ổn áp họ 78xx (ví dụ 7805) cho điện áp ra +5 V ổn định. Để IC làm việc đúng, điện áp đầu vào một chiều tối thiểu thường vào khoảng:",
    "options": [
      "3 V",
      "5 V",
      "7 V",
      "2 V"
    ],
    "correctIndex": 2,
    "hint": "IC tuyến tính ổn áp cần chênh lệch điện áp vào - ra (dropout) khoảng 2 V.",
    "explanation": "IC 78xx là ổn áp tuyến tính nên điện áp vào phải lớn hơn điện áp ra một khoảng tối thiểu (điện áp rơi dropout khoảng 2 V). Với 7805, U_vào tối thiểu ≈ 5 + 2 = 7 V và tối đa khoảng 35 V; thường dùng 8 - 12 V.\nNếu U_vào chỉ bằng 5 V hoặc thấp hơn thì IC không đủ chênh áp để ổn định, điện áp ra sẽ tụt xuống theo điện áp vào."
  },
  {
    "id": "T12_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Thyristor, triac, IC và linh kiện quang điện tử",
    "category": "application",
    "difficulty": "hard",
    "question": "Mạch phân áp gồm quang điện trở LDR nối tiếp với điện trở R = 10 kΩ vào nguồn 5 V, điện áp lấy ra ở hai đầu R. Khi sáng LDR = 1 kΩ. Điện áp trên R khi sáng xấp xỉ là:",
    "options": [
      "2,5 V",
      "5 V",
      "4,55 V",
      "0,45 V"
    ],
    "correctIndex": 2,
    "hint": "U_R = U.R/(R + R_LDR).",
    "explanation": "1) Công thức phân áp: U_R = U.R/(R + R_LDR).\n2) Thay số: U_R = 5 × 10/(10 + 1) = 50/11 ≈ 4,55 V.\n3) Khi tối, nếu R_LDR = 100 kΩ thì U_R = 5 × 10/110 ≈ 0,45 V. Hiệu điện thế này đủ phân biệt hai trạng thái sáng - tối để điều khiển tranzito hoặc vi điều khiển.\nĐáp án 0,45 V là điện áp lúc tối; 2,5 V chỉ đúng khi hai điện trở bằng nhau; 5 V coi LDR bằng 0."
  },
  {
    "id": "T12_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch chỉnh lưu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mạch chỉnh lưu có nhiệm vụ gì?",
    "options": [
      "Tăng điện áp xoay chiều lên cao",
      "Biến đổi dòng một chiều thành xoay chiều",
      "Tạo dao động có tần số cao",
      "Biến đổi dòng điện xoay chiều thành dòng điện một chiều"
    ],
    "correctIndex": 3,
    "hint": "Điốt chỉ dẫn điện theo một chiều nên được dùng trong mạch này.",
    "explanation": "Mạch chỉnh lưu dùng điốt (tính dẫn điện một chiều) để biến đổi dòng xoay chiều thành dòng điện một chiều nhấp nhô, rồi qua mạch lọc để thành điện áp một chiều tương đối phẳng. Đây là khối quan trọng trong bộ nguồn của mọi thiết bị điện tử.\nBiến một chiều thành xoay chiều là nghịch lưu; tăng điện áp là máy biến áp; tạo dao động là mạch dao động."
  },
  {
    "id": "T12_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch chỉnh lưu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số điốt dùng trong mạch chỉnh lưu nửa chu kì và mạch chỉnh lưu cầu (toàn kì dùng cầu) lần lượt là:",
    "options": [
      "1 điốt và 2 điốt",
      "2 điốt và 2 điốt",
      "1 điốt và 4 điốt",
      "4 điốt và 1 điốt"
    ],
    "correctIndex": 2,
    "hint": "Mạch cầu có tên gọi vì 4 điốt mắc thành hình cầu.",
    "explanation": "Chỉnh lưu nửa chu kì chỉ cần một điốt, chỉ dẫn trong nửa chu kì dương. Chỉnh lưu cầu dùng 4 điốt mắc thành cầu, mỗi nửa chu kì có hai điốt dẫn (đôi này luân phiên) nên cả hai nửa chu kì đều có dòng qua tải theo một chiều.\nChỉnh lưu toàn kì dùng biến áp có điểm giữa mới dùng 2 điốt; nhưng mạch cầu thì luôn là 4 điốt."
  },
  {
    "id": "T12_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch chỉnh lưu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong bộ nguồn một chiều, tụ điện lọc được mắc như thế nào và có tác dụng gì?",
    "options": [
      "Mắc song song với nguồn xoay chiều, làm giảm tần số",
      "Mắc nối tiếp với điốt, làm tăng dòng điện",
      "Mắc nối tiếp với tải, làm tăng điện áp",
      "Mắc song song với tải, làm giảm độ nhấp nhô của điện áp sau chỉnh lưu"
    ],
    "correctIndex": 3,
    "hint": "Tụ nạp khi điện áp tăng và phóng khi điện áp giảm.",
    "explanation": "Tụ lọc có điện dung lớn (thường là tụ hóa) mắc song song với tải. Khi điện áp chỉnh lưu tăng, tụ nạp; khi điện áp giảm, tụ phóng điện qua tải bù lại, nhờ đó điện áp trên tải phẳng hơn, giảm độ nhấp nhô.\nNối tiếp với tải sẽ ngăn dòng một chiều; tụ không làm tăng điện áp hay đổi tần số nguồn xoay chiều."
  },
  {
    "id": "T12_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch chỉnh lưu",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạch chỉnh lưu nửa chu kì có điện áp hiệu dụng cuộn thứ cấp U₂ = 12 V (không có tụ lọc, bỏ qua sụt áp điốt). Giá trị trung bình điện áp ra là (U_tb = 0,45.U₂):",
    "options": [
      "5,4 V",
      "10,8 V",
      "17 V",
      "12 V"
    ],
    "correctIndex": 0,
    "hint": "Chỉnh lưu nửa chu kì: U_tb = 0,45.U₂.",
    "explanation": "1) Công thức: U_tb = U₀/π = U₂√2/π ≈ 0,45.U₂.\n2) Thay số: U_tb = 0,45 × 12 = 5,4 V.\nĐáp án 10,8 V là kết quả của mạch toàn kì (0,9.U₂); 17 V là giá trị đỉnh U₀ = 12√2 ≈ 16,97 V; 12 V là giá trị hiệu dụng của điện áp xoay chiều."
  },
  {
    "id": "T12_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch chỉnh lưu",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạch chỉnh lưu cầu có điện áp hiệu dụng cuộn thứ cấp U₂ = 12 V (không có tụ lọc, bỏ qua sụt áp điốt). Giá trị trung bình điện áp ra là (U_tb = 0,9.U₂):",
    "options": [
      "≈ 17,0 V",
      "12,0 V",
      "5,4 V",
      "10,8 V"
    ],
    "correctIndex": 3,
    "hint": "Chỉnh lưu toàn kì: U_tb = 2U₀/π = 0,9.U₂.",
    "explanation": "1) Công thức: U_tb = 2U₂√2/π ≈ 0,9.U₂.\n2) Thay số: U_tb = 0,9 × 12 = 10,8 V.\nChỉnh lưu toàn kì cho giá trị trung bình gấp đôi chỉnh lưu nửa chu kì (5,4 V). Đáp án 17,0 V là giá trị đỉnh U₀ của điện áp xoay chiều; 12 V là giá trị hiệu dụng."
  },
  {
    "id": "T12_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch chỉnh lưu",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạch chỉnh lưu cầu có U₂ = 24 V (hiệu dụng). Điện áp ngược cực đại đặt lên mỗi điốt khi không dẫn xấp xỉ là:",
    "options": [
      "33,9 V",
      "24 V",
      "21,6 V",
      "48 V"
    ],
    "correctIndex": 0,
    "hint": "Điện áp ngược cực đại bằng giá trị đỉnh của điện áp thứ cấp U₂√2.",
    "explanation": "1) Điện áp thứ cấp có giá trị đỉnh U₀ = U₂√2 = 24 × 1,414 ≈ 33,9 V.\n2) Trong mạch cầu, điốt đang tắt chịu điện áp ngược tối đa bằng giá trị đỉnh này: U_ng,max ≈ 33,9 V.\n3) Vì vậy phải chọn điốt có điện áp ngược chịu đựng lớn hơn 34 V (thực tế chọn có dự phòng, ví dụ 50 V - 100 V).\nĐáp án 24 V là hiệu dụng; 48 V = 2 × 24 là đại lượng của mạch dùng biến áp có điểm giữa; 21,6 V = 0,9 × 24 là giá trị trung bình."
  },
  {
    "id": "T12_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch chỉnh lưu",
    "category": "application",
    "difficulty": "medium",
    "question": "Điện áp lưới tần số 50 Hz được chỉnh lưu toàn kì (mạch cầu). Tần số của thành phần nhấp nhô (gợn sóng) của điện áp sau chỉnh lưu là:",
    "options": [
      "50 Hz",
      "25 Hz",
      "200 Hz",
      "100 Hz"
    ],
    "correctIndex": 3,
    "hint": "Mỗi chu kì lưới tạo ra hai xung điện áp sau chỉnh lưu toàn kì.",
    "explanation": "Điện áp xoay chiều 50 Hz có 50 chu kì mỗi giây, mỗi chu kì có hai nửa chu kì. Chỉnh lưu toàn kì biến cả hai nửa chu kì thành xung cùng chiều nên số xung mỗi giây gấp đôi: f_gợn = 2 × 50 = 100 Hz. Nhờ tần số gợn sóng cao hơn nên tụ lọc làm việc hiệu quả hơn.\nChỉnh lưu nửa chu kì mới có tần số gợn sóng 50 Hz bằng tần số lưới."
  },
  {
    "id": "T12_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch chỉnh lưu",
    "category": "application",
    "difficulty": "hard",
    "question": "Nguồn một chiều dùng chỉnh lưu cầu 50 Hz, tụ lọc C = 2200 µF, dòng tải I = 0,5 A. Độ gợn sóng đỉnh - đỉnh gần đúng ΔU ≈ I/(f_r.C), với f_r là tần số gợn sóng, bằng:",
    "options": [
      "≈ 0,0227 V",
      "≈ 22,7 V",
      "≈ 2,27 V",
      "≈ 4,5 V"
    ],
    "correctIndex": 2,
    "hint": "Tần số gợn sóng sau chỉnh lưu cầu là 100 Hz; đổi C = 2200 µF = 2,2 × 10⁻³ F.",
    "explanation": "1) Tần số gợn sóng: f_r = 100 Hz; C = 2,2 × 10⁻³ F.\n2) ΔU ≈ I/(f_r.C) = 0,5/(100 × 2,2 × 10⁻³) = 0,5/0,22 ≈ 2,27 V.\nĐáp án 4,5 V ứng với f_r = 50 Hz (dùng tần số lưới thay vì 100 Hz); 0,0227 V và 22,7 V sai bậc 100 và bậc 10 khi đổi đơn vị. Muốn giảm gợn sóng cần tăng C hoặc giảm dòng tải."
  },
  {
    "id": "T12_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch chỉnh lưu",
    "category": "application",
    "difficulty": "hard",
    "question": "Mạch chỉnh lưu cầu có U₂ = 12 V (hiệu dụng), tải thuần trở R = 100 Ω, không có tụ lọc. Dòng điện trung bình qua tải xấp xỉ là (bỏ qua sụt áp điốt):",
    "options": [
      "54 mA",
      "120 mA",
      "108 mA",
      "170 mA"
    ],
    "correctIndex": 2,
    "hint": "U_tb = 0,9.U₂ rồi I_tb = U_tb/R.",
    "explanation": "1) Điện áp trung bình: U_tb = 0,9 × 12 = 10,8 V.\n2) Dòng điện trung bình: I_tb = U_tb/R = 10,8/100 = 0,108 A = 108 mA.\nĐáp án 54 mA ứng với chỉnh lưu nửa chu kì (U_tb = 5,4 V); 120 mA dùng điện áp hiệu dụng 12 V; 170 mA dùng điện áp đỉnh 17 V."
  },
  {
    "id": "T12_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch chỉnh lưu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mạch chỉnh lưu cầu U₂ = 12 V (hiệu dụng), có tụ lọc đủ lớn, tải nhẹ, mỗi điốt silic sụt 0,7 V (có hai điốt dẫn cùng lúc). Điện áp một chiều ra xấp xỉ bằng:",
    "options": [
      "10,8 V",
      "≈ 17,0 V",
      "≈ 18,4 V",
      "≈ 15,6 V"
    ],
    "correctIndex": 3,
    "hint": "Có tụ lọc, điện áp ra gần bằng giá trị đỉnh U₂√2 trừ đi sụt áp trên hai điốt.",
    "explanation": "1) Giá trị đỉnh: U₂√2 = 12 × 1,414 ≈ 17,0 V.\n2) Trong mạch cầu mỗi lúc có hai điốt dẫn nối tiếp, sụt áp 2 × 0,7 = 1,4 V.\n3) Điện áp ra ≈ 17,0 - 1,4 = 15,6 V.\nĐáp án 17,0 V bỏ qua sụt áp điốt; 18,4 V do cộng thay vì trừ; 10,8 V là giá trị trung bình của mạch không có tụ lọc."
  },
  {
    "id": "T12_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch nguồn một chiều và ổn áp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sơ đồ khối đúng của một bộ nguồn một chiều từ lưới điện xoay chiều là:",
    "options": [
      "Lọc → biến áp → ổn áp → chỉnh lưu",
      "Chỉnh lưu → biến áp → ổn áp → lọc",
      "Biến áp → chỉnh lưu → lọc → ổn áp",
      "Ổn áp → lọc → chỉnh lưu → biến áp"
    ],
    "correctIndex": 2,
    "hint": "Điện áp xoay chiều phải được hạ áp rồi chỉnh lưu trước khi lọc và ổn định.",
    "explanation": "Bộ nguồn một chiều gồm: (1) biến áp hạ điện áp lưới xuống mức cần thiết, (2) mạch chỉnh lưu đổi xoay chiều thành một chiều nhấp nhô, (3) mạch lọc làm phẳng điện áp, (4) mạch ổn áp giữ điện áp ra không đổi khi lưới hoặc tải thay đổi.\nThứ tự khác vô lí vì không thể lọc hoặc ổn áp một chiều khi chưa chỉnh lưu."
  },
  {
    "id": "T12_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch nguồn một chiều và ổn áp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chức năng của khối lọc trong bộ nguồn một chiều là gì?",
    "options": [
      "Giữ điện áp ra cố định khi dòng tải thay đổi",
      "Làm phẳng điện áp một chiều sau chỉnh lưu, giảm độ nhấp nhô",
      "Đổi điện áp một chiều thành xoay chiều",
      "Hạ điện áp xoay chiều của lưới"
    ],
    "correctIndex": 1,
    "hint": "Sau chỉnh lưu điện áp một chiều vẫn nhấp nhô theo hình xung.",
    "explanation": "Sau chỉnh lưu điện áp vẫn nhấp nhô. Khối lọc (thường là tụ điện lớn, đôi khi kèm cuộn cảm hoặc mạch RC) làm phẳng điện áp, giảm độ gợn sóng.\nHạ điện áp là việc của biến áp; giữ điện áp cố định khi tải đổi là việc của khối ổn áp; đổi một chiều thành xoay chiều là nghịch lưu."
  },
  {
    "id": "T12_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch nguồn một chiều và ổn áp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khối ổn áp trong bộ nguồn có chức năng gì?",
    "options": [
      "Giữ điện áp ra ổn định khi điện áp lưới hoặc dòng tải thay đổi",
      "Tăng điện áp ra lên gấp đôi",
      "Biến đổi dòng xoay chiều thành một chiều",
      "Giảm tần số lưới từ 50 Hz xuống 25 Hz"
    ],
    "correctIndex": 0,
    "hint": "Thiết bị điện tử nhạy cảm cần điện áp cấp ổn định.",
    "explanation": "Điện áp lưới thường dao động ± 10% và dòng tải cũng thay đổi, làm điện áp một chiều sau lọc thay đổi theo. Khối ổn áp (điốt zener, IC 78xx...) giữ điện áp ra gần như không đổi, bảo vệ mạch điện tử.\nChỉnh lưu là việc của khối chỉnh lưu; ổn áp không làm tăng gấp đôi điện áp hay đổi tần số."
  },
  {
    "id": "T12_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch nguồn một chiều và ổn áp",
    "category": "theory",
    "difficulty": "medium",
    "question": "IC ổn áp 7812 cho điện áp ra là bao nhiêu?",
    "options": [
      "+12 V",
      "+7,8 V",
      "+5 V",
      "-12 V"
    ],
    "correctIndex": 0,
    "hint": "Hai chữ số cuối của mã IC họ 78xx chỉ điện áp ra (V).",
    "explanation": "Họ IC ổn áp 78xx cho điện áp ra dương, hai chữ số cuối là giá trị điện áp: 7805 (+5 V), 7809 (+9 V), 7812 (+12 V), 7815 (+15 V). Họ 79xx cho điện áp ra âm (7912: -12 V).\nVì thế 7812 cho +12 V, không phải -12 V (đó là 7912), không phải +5 V (7805), và '7,8 V' chỉ là cách đọc sai số hiệu."
  },
  {
    "id": "T12_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch nguồn một chiều và ổn áp",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạch ổn áp zener 5,1 V cấp cho tải 20 mA từ nguồn 12 V. Để zener có dòng làm việc tối thiểu 10 mA, điện trở nối tiếp R cần là (R = (U_vào - U_Z)/(I_Z + I_tải)):",
    "options": [
      "345 Ω",
      "230 Ω",
      "690 Ω",
      "400 Ω"
    ],
    "correctIndex": 1,
    "hint": "Dòng qua R bằng tổng dòng zener và dòng tải: 10 mA + 20 mA.",
    "explanation": "1) Điện áp trên R: 12 - 5,1 = 6,9 V.\n2) Dòng qua R: I_R = I_Z + I_tải = 10 + 20 = 30 mA = 0,03 A.\n3) R = 6,9/0,03 = 230 Ω.\nĐáp án 345 Ω do chỉ dùng dòng tải 20 mA (6,9/0,02); 690 Ω do chỉ dùng dòng zener 10 mA (6,9/0,01); 400 Ω do dùng cả 12 V (12/0,03) mà quên trừ U_Z."
  },
  {
    "id": "T12_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch nguồn một chiều và ổn áp",
    "category": "application",
    "difficulty": "medium",
    "question": "IC 7805 nhận điện áp vào 12 V, cấp ra 5 V cho tải 0,5 A. Công suất tiêu tán (tỏa nhiệt) trên IC xấp xỉ là:",
    "options": [
      "8,5 W",
      "6 W",
      "3,5 W",
      "2,5 W"
    ],
    "correctIndex": 2,
    "hint": "P = (U_vào - U_ra).I.",
    "explanation": "1) IC ổn áp tuyến tính chịu phần điện áp chênh lệch: U = 12 - 5 = 7 V.\n2) Công suất tiêu tán: P = 7 × 0,5 = 3,5 W.\n3) Công suất này lớn nên IC phải gắn tản nhiệt.\nĐáp án 2,5 W là công suất của tải (5 × 0,5); 6 W là công suất lấy từ nguồn (12 × 0,5); 8,5 W do cộng 12 + 5 thay vì trừ."
  },
  {
    "id": "T12_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch nguồn một chiều và ổn áp",
    "category": "application",
    "difficulty": "medium",
    "question": "Bộ nguồn 5 V gồm biến áp 220 V/9 V, mạch cầu chỉnh lưu, tụ lọc lớn và IC 7805. Điện áp một chiều trước IC xấp xỉ (tải nhẹ, 2 điốt dẫn sụt 1,4 V) là:",
    "options": [
      "≈ 8,1 V",
      "≈ 11,3 V",
      "9 V",
      "≈ 12,7 V"
    ],
    "correctIndex": 1,
    "hint": "U_đỉnh = U₂√2 rồi trừ sụt áp điốt.",
    "explanation": "1) Giá trị đỉnh: 9 × 1,414 ≈ 12,7 V.\n2) Trừ sụt áp hai điốt: 12,7 - 1,4 ≈ 11,3 V (lớn hơn 7 V nên IC 7805 làm việc tốt).\nĐáp án 12,7 V bỏ qua sụt áp điốt; 8,1 V = 0,9 × 9 là giá trị trung bình khi không có tụ lọc; 9 V là điện áp hiệu dụng của xoay chiều."
  },
  {
    "id": "T12_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch nguồn một chiều và ổn áp",
    "category": "application",
    "difficulty": "hard",
    "question": "Nguồn ổn áp tuyến tính dùng IC 7805 có điện áp vào 12 V và điện áp ra 5 V (bỏ qua dòng nuôi IC). Hiệu suất của khối ổn áp là:",
    "options": [
      "≈ 71,4%",
      "100%",
      "≈ 41,7%",
      "≈ 58,3%"
    ],
    "correctIndex": 2,
    "hint": "Cùng một dòng điện I: η = (U_ra.I)/(U_vào.I).",
    "explanation": "1) Dòng vào bằng dòng ra (bỏ qua dòng nuôi): η = P_ra/P_vào = (5.I)/(12.I) = 5/12.\n2) η ≈ 0,417 = 41,7%.\n3) Phần còn lại 58,3% chuyển thành nhiệt trên IC. Hiệu suất giảm khi chênh lệch điện áp vào - ra càng lớn; vì thế nguồn xung (hiệu suất 80 - 90%) được dùng khi công suất lớn.\nĐáp án 58,3% là tỉ lệ tổn hao; 71,4% = 5/7 là khi U_vào chỉ 7 V; 100% là không thể với ổn áp tuyến tính."
  },
  {
    "id": "T12_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch nguồn một chiều và ổn áp",
    "category": "application",
    "difficulty": "hard",
    "question": "Điốt zener 5,1 V có công suất tiêu tán cực đại 0,5 W. Dòng điện cực đại cho phép qua zener xấp xỉ là:",
    "options": [
      "98 mA",
      "9,8 mA",
      "2,55 A",
      "980 mA"
    ],
    "correctIndex": 0,
    "hint": "I_max = P_max/U_Z.",
    "explanation": "1) Công suất tiêu tán trên zener: P = U_Z.I_Z.\n2) I_max = P_max/U_Z = 0,5/5,1 ≈ 0,098 A = 98 mA.\nĐáp án 9,8 mA và 980 mA sai bậc 10; 2,55 A do nhân (5,1 × 0,5) thay vì chia. Khi thiết kế phải bảo đảm dòng zener trong mọi trường hợp (kể cả khi ngắt tải) nhỏ hơn 98 mA."
  },
  {
    "id": "T12_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch nguồn một chiều và ổn áp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mạch ổn áp zener 5,1 V, điện trở nối tiếp R = 230 Ω, nguồn vào 12 V. Khi tháo hẳn tải (I_tải = 0), dòng qua zener xấp xỉ là:",
    "options": [
      "30 mA",
      "10 mA",
      "0 mA",
      "52 mA"
    ],
    "correctIndex": 0,
    "hint": "Khi không có tải, toàn bộ dòng qua R đi vào zener: I = (12 - 5,1)/R.",
    "explanation": "1) Điện áp trên R: 12 - 5,1 = 6,9 V.\n2) Khi không có tải, I_Z = 6,9/230 = 0,03 A = 30 mA.\n3) Giá trị này nhỏ hơn dòng tối đa của zener 0,5 W (98 mA) nên mạch vẫn an toàn.\nĐáp án 10 mA là dòng zener khi tải 20 mA (lúc thiết kế); 52 mA do quên trừ U_Z (12/230); 0 mA sai vì dòng qua R không mất khi bỏ tải mà chuyển hết vào zener."
  },
  {
    "id": "T12_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch khuếch đại",
    "category": "application",
    "difficulty": "easy",
    "question": "Chức năng chính của mạch khuếch đại trong các thiết bị điện tử là gì?",
    "options": [
      "Lưu trữ dữ liệu nhị phân",
      "Biến đổi dòng điện xoay chiều thành một chiều",
      "Tăng biên độ (điện áp, dòng điện hoặc công suất) của tín hiệu điện mà không làm méo dạng tín hiệu",
      "Ngắt mạch khi quá tải"
    ],
    "correctIndex": 2,
    "hint": "Đưa tín hiệu nhỏ từ micro, cảm biến lên mức đủ lớn để điều khiển loa hoặc cơ cấu chấp hành.",
    "explanation": "Mạch khuếch đại dùng năng lượng nguồn một chiều để khuếch đại tín hiệu yếu ở đầu vào."
  },
  {
    "id": "T12_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch khuếch đại",
    "category": "application",
    "difficulty": "easy",
    "question": "Khuếch đại thuật toán (Op-Amp) lý tưởng có hai đầu vào là:",
    "options": [
      "Cực Anode và Cathode",
      "Đầu vào xoay chiều và đầu vào một chiều",
      "Đầu vào đảo (kí hiệu dấu -) và đầu vào không đảo (kí hiệu dấu +)",
      "Chân B và chân E"
    ],
    "correctIndex": 2,
    "hint": "Tín hiệu đưa vào (-) sẽ bị đảo pha 180° ở đầu ra; đưa vào (+) sẽ cùng pha.",
    "explanation": "Op-Amp là IC khuếch đại vi sai có hệ số khuếch đại vòng hở rất lớn với hai ngõ vào (-) và (+)."
  },
  {
    "id": "T12_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch khuếch đại",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong mạch khuếch đại ĐẢO dùng Op-Amp có điện trở đầu vào R₁ = 10 kΩ và điện trở hồi tiếp R_ht = 100 kΩ. Hệ số khuếch đại điện áp K_u của mạch bằng:",
    "options": [
      "-10",
      "11",
      "10",
      "-11"
    ],
    "correctIndex": 0,
    "hint": "Công thức mạch khuếch đại đảo: K_u = -R_ht / R₁.",
    "explanation": "K_u = -100 / 10 = -10 (dấu trừ biểu thị tín hiệu ra ngược pha với tín hiệu vào)."
  },
  {
    "id": "T12_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch khuếch đại",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong mạch khuếch đại KHÔNG ĐẢO dùng Op-Amp có R₁ = 10 kΩ và R_ht = 40 kΩ. Hệ số khuếch đại điện áp K_u bằng:",
    "options": [
      "-4",
      "5",
      "4",
      "0,25"
    ],
    "correctIndex": 1,
    "hint": "Công thức mạch khuếch đại không đảo: K_u = 1 + (R_ht / R₁).",
    "explanation": "K_u = 1 + (40 / 10) = 1 + 4 = 5 (tín hiệu ra cùng pha với tín hiệu vào)."
  },
  {
    "id": "T12_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch khuếch đại",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạch khuếch đại dùng transistor lưỡng cực (BJT) mắc theo kiểu Emitter chung (EC) có đặc điểm nổi bật là:",
    "options": [
      "Chỉ khuếch đại dòng điện, không khuếch đại điện áp",
      "Hệ số khuếch đại điện áp luôn nhỏ hơn 1",
      "Khuếch đại cả dòng điện và điện áp (hệ số khuếch đại công suất lớn), tín hiệu ra ngược pha với tín hiệu vào",
      "Không cần cấp nguồn một chiều"
    ],
    "correctIndex": 2,
    "hint": "Mắc E chung là kiểu mắc phổ biến nhất trong các tầng khuếch đại tín hiệu nhỏ.",
    "explanation": "Mạch EC cho hệ số khuếch đại công suất cao nhất và đảo pha 180° giữa ngõ vào B và ngõ ra C."
  },
  {
    "id": "T12_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch khuếch đại",
    "category": "application",
    "difficulty": "medium",
    "question": "Vai trò của hồi tiếp âm (nối một phần tín hiệu ra qua R_ht về đầu vào đảo) trong mạch Op-Amp là gì?",
    "options": [
      "Tăng độ nhiễu và làm bão hòa đầu ra ngay lập tức",
      "Làm cho mạch tự dao động tạo xung vuông",
      "Ngắt nguồn điện cấp cho IC",
      "Ổn định hệ số khuếch đại theo tỉ số điện trở ngoài, giảm méo dạng và mở rộng dải thông"
    ],
    "correctIndex": 3,
    "hint": "Hồi tiếp âm giúp mạch hoạt động tuyến tính, ổn định và ít phụ thuộc vào nhiệt độ.",
    "explanation": "Nhờ hồi tiếp âm, hệ số khuếch đại chỉ phụ thuộc vào R_ht và R₁ bên ngoài."
  },
  {
    "id": "T12_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch khuếch đại",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một mạch khuếch đại không đảo dùng Op-Amp có nguồn nuôi ±12 V, hệ số khuếch đại K_u = 11. Nếu điện áp vào U_vào = 0,5 V thì điện áp ra U_ra bằng:",
    "options": [
      "0,5 V",
      "5,5 V",
      "-5,5 V",
      "12 V"
    ],
    "correctIndex": 1,
    "hint": "U_ra = K_u × U_vào.",
    "explanation": "U_ra = 11 × 0,5 = 5,5 V (nhỏ hơn điện áp bão hòa nguồn ±12 V nên mạch khuếch đại tuyến tính không bị xén đỉnh)."
  },
  {
    "id": "T12_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch khuếch đại",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi điện áp đầu vào quá lớn làm tích K_u · U_vào vượt quá điện áp nguồn nuôi ±U_cc của Op-Amp, hiện tượng gì sẽ xảy ra ở tín hiệu đầu ra?",
    "options": [
      "Bão hòa (xén đỉnh tín hiệu đầu ra ở mức gần ±U_cc) gây méo phi tuyến",
      "Mạch tự động giảm hệ số khuếch đại về 0",
      "Điện áp đầu ra tăng lên vô hạn",
      "Tín hiệu đầu ra không bị thay đổi hình dạng"
    ],
    "correctIndex": 0,
    "hint": "Đầu ra Op-Amp không thể vượt quá điện áp nguồn cấp cho nó.",
    "explanation": "Hiện tượng bão hòa làm đỉnh sóng sin bị cắt phẳng (méo tiếng trong âm thanh)."
  },
  {
    "id": "T12_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch khuếch đại",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mạch lặp điện áp (Voltage Follower) dùng Op-Amp (nối trực tiếp đầu ra về đầu vào đảo, tín hiệu vào chân +) có hệ số khuếch đại K_u bằng 1 dùng để làm gì?",
    "options": [
      "Chỉnh lưu dòng xoay chiều",
      "Đảo pha tín hiệu 180°",
      "Khuếch đại điện áp lên 100 lần",
      "Phối hợp trở kháng (tổng trở vào rất lớn, tổng trở ra rất nhỏ) để cách ly tầng nguồn tín hiệu yếu khỏi tải"
    ],
    "correctIndex": 3,
    "hint": "Đệm tín hiệu (Buffer) giữa cảm biến và mạch xử lý.",
    "explanation": "Mạch đệm có K_u = 1 giúp truyền nguyên vẹn điện áp mà không làm sụt áp nguồn tín hiệu."
  },
  {
    "id": "T12_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch khuếch đại",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong mạch khuếch đại đảo dùng Op-Amp, điểm nối giữa R₁, R_ht và đầu vào đảo (-) được gọi là 'đất ảo' (Virtual Ground) vì:",
    "options": [
      "Đầu vào không đảo (+) nối đất (0 V) và nhờ hồi tiếp âm nên điện thế tại đầu vào đảo (-) xấp xỉ bằng 0 V dù không nối đất trực tiếp",
      "Chân đó bị chạm chập ra vỏ máy",
      "Mạch không dùng dây nối đất",
      "Điện áp tại đó luôn bằng điện áp nguồn +U_cc"
    ],
    "correctIndex": 0,
    "hint": "Với Op-Amp lý tưởng trong vùng tuyến tính, U_+ ≈ U_-.",
    "explanation": "Khái niệm đất ảo giúp dễ dàng thiết lập công thức tính dòng điện và hệ số khuếch đại của mạch đảo."
  },
  {
    "id": "T12_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch tạo xung và mạch logic",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mạch tạo xung đa hài tự dao động dùng để làm gì?",
    "options": [
      "Biến đổi dòng xoay chiều thành một chiều phẳng",
      "Biến đổi năng lượng dòng điện một chiều thành dao động xung vuông có chu kì và tần số xác định",
      "Ổn định điện áp lưới 220 V",
      "Khuếch đại âm thanh công suất lớn"
    ],
    "correctIndex": 1,
    "hint": "Thường tạo xung nhịp cho mạch nháy đèn LED, còi báo động, đồng hồ số.",
    "explanation": "Mạch đa hài tự dao động liên tục chuyển đổi giữa hai trạng thái mức cao (1) và mức thấp (0)."
  },
  {
    "id": "T12_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch tạo xung và mạch logic",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cổng logic cơ bản nào cho đầu ra bằng 1 KHI VÀ CHỈ KHI tất cả các đầu vào đều bằng 1?",
    "options": [
      "Cổng XOR",
      "Cổng OR",
      "Cổng AND",
      "Cổng NOT"
    ],
    "correctIndex": 2,
    "hint": "Phép nhân logic Y = A · B.",
    "explanation": "Cổng AND chỉ cho ngõ ra mức cao (1) khi mọi ngõ vào đều ở mức cao (1)."
  },
  {
    "id": "T12_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch tạo xung và mạch logic",
    "category": "application",
    "difficulty": "medium",
    "question": "Cổng logic NOT (cổng đảo) thực hiện phép toán nào với đầu vào A?",
    "options": [
      "Nhân đôi tần số xung",
      "Đảo trạng thái logic (A = 0 thì Y = 1; A = 1 thì Y = 0)",
      "Cộng hai đầu vào",
      "Giữ nguyên trạng thái đầu vào"
    ],
    "correctIndex": 1,
    "hint": "Y = Ā.",
    "explanation": "Cổng NOT có một đầu vào và một đầu ra luôn ngược trạng thái với đầu vào."
  },
  {
    "id": "T12_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch tạo xung và mạch logic",
    "category": "application",
    "difficulty": "medium",
    "question": "Cổng logic nào cho đầu ra bằng 1 khi có ÍT NHẤT MỘT đầu vào bằng 1?",
    "options": [
      "Cổng NAND",
      "Cổng NOR",
      "Cổng AND",
      "Cổng OR"
    ],
    "correctIndex": 3,
    "hint": "Phép cộng logic Y = A + B.",
    "explanation": "Cổng OR chỉ cho đầu ra bằng 0 khi tất cả các đầu vào đều bằng 0."
  },
  {
    "id": "T12_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch tạo xung và mạch logic",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho cổng NAND 2 đầu vào A = 1 và B = 1. Giá trị đầu ra Y của cổng NAND bằng:",
    "options": [
      "Không xác định",
      "2",
      "1",
      "0"
    ],
    "correctIndex": 3,
    "hint": "NAND = NOT + AND (đảo của cổng AND).",
    "explanation": "A · B = 1 · 1 = 1, sau đó đảo qua NOT cho ra Y = 0."
  },
  {
    "id": "T12_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch tạo xung và mạch logic",
    "category": "application",
    "difficulty": "medium",
    "question": "Cổng XOR (Exclusive OR) 2 đầu vào cho đầu ra bằng 1 khi nào?",
    "options": [
      "Khi cả hai đầu vào đều bằng 0",
      "Trong mọi trường hợp",
      "Khi hai đầu vào có giá trị KHÁC NHAU (một bằng 0, một bằng 1)",
      "Khi cả hai đầu vào đều bằng 1"
    ],
    "correctIndex": 2,
    "hint": "Cổng so sánh khác nhau: 0⊕1 = 1, 1⊕0 = 1, còn 0⊕0 = 0, 1⊕1 = 0.",
    "explanation": "Cổng XOR dùng nhiều trong mạch cộng nhị phân (Half Adder) và kiểm tra chẵn lẻ."
  },
  {
    "id": "T12_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch tạo xung và mạch logic",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong mạch tạo xung đa hài dùng IC định thời 555 (mắc chế độ Astable), tần số xung đầu ra phụ thuộc vào các linh kiện bên ngoài nào?",
    "options": [
      "Chỉ phụ thuộc vào nhiệt độ phòng",
      "Không thể thay đổi tần số",
      "Chỉ phụ thuộc vào cuộn cảm L",
      "Các điện trở R₁, R₂ và tụ điện C (f ≈ 1,44 / [(R₁ + 2R₂)·C])"
    ],
    "correctIndex": 3,
    "hint": "Thời gian nạp và xả của tụ C qua hai điện trở R₁, R₂ quyết định chu kì xung.",
    "explanation": "Thay đổi R₁, R₂ hoặc C sẽ điều chỉnh được chu kì T và tần số f của xung vuông IC 555."
  },
  {
    "id": "T12_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch tạo xung và mạch logic",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một hệ thống cảnh báo cháy có 2 cảm biến khói A và B, và 1 công tắc kích hoạt khẩn cấp bằng tay C. Chuông kêu (Y = 1) khi cả 2 cảm biến cùng phát hiện khói HOẶC công tắc C được nhấn. Biểu thức logic của Y là:",
    "options": [
      "Y = A + B + C",
      "Y = (A + B)·C",
      "Y = A·B·C",
      "Y = A·B + C"
    ],
    "correctIndex": 3,
    "hint": "'Cả A và B' là phép AND (A·B); 'HOẶC C' là phép OR (+ C).",
    "explanation": "Biểu thức tổ hợp logic chính xác là Y = (A · B) + C."
  },
  {
    "id": "T12_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch tạo xung và mạch logic",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong mạch đa hài tự dao động đối xứng dùng 2 transistor (với R₁ = R₂ = R và C₁ = C₂ = C), chu kì xung gần đúng được tính theo công thức:",
    "options": [
      "T = R / C",
      "T ≈ 1,4 · R · C",
      "T = 2π√(LC)",
      "T = R · C / 10"
    ],
    "correctIndex": 1,
    "hint": "Mỗi nửa chu kì tụ phóng nạp khoảng 0,7·R·C (tức ln2 · R·C).",
    "explanation": "T = 2 · (ln 2) · R · C ≈ 1,386 · R · C ≈ 1,4 · R · C."
  },
  {
    "id": "T12_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch tạo xung và mạch logic",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tính giá trị ngõ ra Y của mạch logic: A = 1, B = 0 đi qua cổng NOR, sau đó kết quả đi qua cổng NOT.",
    "options": [
      "0",
      "1",
      "Không xác định",
      "0,5"
    ],
    "correctIndex": 1,
    "hint": "NOR(1, 0) = NOT(1 OR 0) = NOT(1) = 0; sau đó qua NOT(0) = 1.",
    "explanation": "NOR nối tiếp NOT tương đương với cổng OR: 1 OR 0 = 1."
  },
  {
    "id": "T12_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Cảm biến, vi điều khiển và IoT",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Cảm biến (Sensor) trong hệ thống tự động hóa có vai trò gì?",
    "options": [
      "Cung cấp nguồn điện 220 V cho động cơ",
      "Khuếch đại công suất ra loa",
      "Thu nhận các đại lượng vật lý/hóa học từ môi trường (nhiệt độ, ánh sáng, độ ẩm, khoảng cách...) và chuyển đổi thành tín hiệu điện",
      "Lưu trữ dữ liệu trên đám mây"
    ],
    "correctIndex": 2,
    "hint": "Đóng vai trò như 'giác quan' của hệ thống điện tử thông minh.",
    "explanation": "Cảm biến chuyển đại lượng không điện thành tín hiệu điện để vi điều khiển xử lý."
  },
  {
    "id": "T12_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Cảm biến, vi điều khiển và IoT",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Vi điều khiển (Microcontroller - như trên bo mạch Arduino Uno) tích hợp sẵn những thành phần chính nào trên một vi mạch?",
    "options": [
      "Màn hình cảm ứng 15 inch",
      "Bộ xử lý trung tâm (CPU), bộ nhớ (ROM/Flash, RAM) và các cổng vào/ra (I/O) ngoại vi",
      "Chỉ có một con điện trở và một tụ điện",
      "Máy biến áp công suất lớn và cầu dao"
    ],
    "correctIndex": 1,
    "hint": "Là một 'máy tính thu nhỏ' trên một chip duy nhất.",
    "explanation": "Vi điều khiển chứa CPU, bộ nhớ và các giao tiếp I/O, ADC, PWM để điều khiển thiết bị."
  },
  {
    "id": "T12_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Cảm biến, vi điều khiển và IoT",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Bộ chuyển đổi ADC (Analog-to-Digital Converter) trong vi điều khiển có nhiệm vụ gì?",
    "options": [
      "Chuyển đổi tín hiệu điện áp tương tự liên tục (từ cảm biến) thành giá trị số nhị phân để CPU xử lý",
      "Điều khiển tốc độ động cơ bằng xung",
      "Chuyển đổi điện xoay chiều thành một chiều",
      "Phát sóng Wi-Fi tốc độ cao"
    ],
    "correctIndex": 0,
    "hint": "Analog (tương tự) → Digital (số).",
    "explanation": "Ví dụ ADC 10-bit trên Arduino chuyển điện áp 0–5 V thành số nguyên từ 0 đến 1023."
  },
  {
    "id": "T12_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Cảm biến, vi điều khiển và IoT",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Kỹ thuật điều chế độ rộng xung PWM (Pulse Width Modulation) trên chân vi điều khiển thường dùng để làm gì?",
    "options": [
      "Kết nối mạng dây Ethernet",
      "Đo nhiệt độ môi trường",
      "Điều chỉnh độ sáng đèn LED, tốc độ quay động cơ DC hoặc góc quay động cơ Servo bằng cách thay đổi tỉ lệ thời gian mức cao (Duty Cycle)",
      "Tăng điện áp lưới lên 500 kV"
    ],
    "correctIndex": 2,
    "hint": "Thay đổi điện áp trung bình đầu ra bằng xung vuông tần số cao.",
    "explanation": "PWM là phương pháp tiết kiệm năng lượng và hiệu quả cao để điều khiển công suất tải một chiều."
  },
  {
    "id": "T12_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Cảm biến, vi điều khiển và IoT",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Quang trở (LDR) hoạt động dựa trên nguyên lý nào?",
    "options": [
      "Phát sáng khi có dòng điện chạy qua",
      "Điện trở của linh kiện giảm mạnh khi cường độ ánh sáng chiếu vào tăng lên",
      "Thay đổi điện dung khi có từ trường",
      "Tạo ra điện áp 220 V từ nhiệt độ"
    ],
    "correctIndex": 1,
    "hint": "Ứng dụng làm đèn đường tự động bật khi trời tối.",
    "explanation": "Khi trời tối, điện trở LDR tăng cao, mạch phân áp thay đổi điện áp kích hoạt rơle bật đèn."
  },
  {
    "id": "T12_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Cảm biến, vi điều khiển và IoT",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Hệ thống IoT (Internet of Things - Internet vạn vật) trong nhà thông minh gồm 3 lớp kiến trúc cơ bản nào?",
    "options": [
      "Chỉ gồm dây dẫn đồng và cầu chì",
      "Lớp cảm biến/thiết bị đầu cuối → Lớp mạng truyền thông (Wi-Fi, Bluetooth, 4G/5G) → Lớp xử lý ứng dụng & đám mây",
      "Lớp cơ khí, lớp thủy lực và lớp nhiệt học",
      "Chỉ có duy nhất một chiếc điện thoại"
    ],
    "correctIndex": 1,
    "hint": "Thu thập dữ liệu → Truyền dẫn → Xử lý và điều khiển từ xa.",
    "explanation": "IoT kết nối các thiết bị vật lý với Internet để giám sát và điều khiển thông minh."
  },
  {
    "id": "T12_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Cảm biến, vi điều khiển và IoT",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một cảm biến nhiệt độ LM35 cho điện áp ra tỉ lệ tuyến tính với nhiệt độ là 10 mV/°C. Nếu bộ ADC 10-bit (0–1023 ứng với 0–5 V) đọc được giá trị số là 61, nhiệt độ đo được xấp xỉ là:",
    "options": [
      "45 °C",
      "60 °C",
      "30 °C",
      "15 °C"
    ],
    "correctIndex": 2,
    "hint": "U_vào ≈ (61 / 1023) × 5000 mV ≈ 298 mV ≈ 300 mV. Chia cho 10 mV/°C.",
    "explanation": "U ≈ 300 mV ⇒ Nhiệt độ t = 300 / 10 = 30 °C."
  },
  {
    "id": "T12_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Cảm biến, vi điều khiển và IoT",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cảm biến siêu âm HC-SR04 đo khoảng cách đến vật cản bằng cách nào?",
    "options": [
      "Đo độ ẩm không khí",
      "Phát xung sóng siêu âm và đo thời gian t từ lúc phát đến khi thu lại sóng phản xạ (d = v·t / 2)",
      "Đo cường độ ánh sáng mặt trời",
      "Đo từ trường Trái Đất"
    ],
    "correctIndex": 1,
    "hint": "Chia đôi vì sóng đi rồi dội ngược lại.",
    "explanation": "Với tốc độ âm thanh trong không khí ~340 m/s, đo được thời gian bay t sẽ tính chính xác khoảng cách."
  },
  {
    "id": "T12_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Cảm biến, vi điều khiển và IoT",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để dùng chân xuất tín hiệu 5 V dòng nhỏ (tối đa ~20 mA) của vi điều khiển điều khiển bật/tắt một máy bơm nước 220 V – 1000 W, ta phải ghép nối qua linh kiện trung gian nào?",
    "options": [
      "Dùng trực tiếp điện trở 10 Ω",
      "Nối qua tụ điện nhỏ",
      "Mô-đun Rơle (Relay) hoặc Triac cách li quang (Opto-Triac) cùng transistor kích",
      "Nối trực tiếp dây 220 V vào chân vi điều khiển"
    ],
    "correctIndex": 2,
    "hint": "Cần cách li điện áp cao 220 V với mạch điều khiển 5 V và khuếch đại dòng điều khiển.",
    "explanation": "Rơle/Opto bảo vệ an toàn cho vi điều khiển khỏi cháy nổ và đóng cắt được tải công suất lớn."
  },
  {
    "id": "T12_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Cảm biến, vi điều khiển và IoT",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong nông nghiệp thông minh IoT (tưới cây tự động theo độ ẩm đất), thứ tự các khối trong sơ đồ điều khiển vòng kín là:",
    "options": [
      "Vi điều khiển → Đám mây → Không cần máy bơm",
      "Chỉ có máy bơm chạy liên tục 24/24",
      "Máy bơm nước → Cảm biến → Vi điều khiển",
      "Cảm biến độ ẩm đất → Vi điều khiển (so sánh ngưỡng) → Mạch kích rơle → Máy bơm nước → Đất (thay đổi độ ẩm quay lại cảm biến)"
    ],
    "correctIndex": 3,
    "hint": "Vòng kín có đường phản hồi từ kết quả thực tế về cảm biến.",
    "explanation": "Hệ thống tự động dừng bơm khi độ ẩm đất đạt ngưỡng cài đặt, giúp tiết kiệm nước và điện."
  },
  {
    "id": "T12_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng quan năng lượng tái tạo",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguồn năng lượng nào sau đây KHÔNG phải là năng lượng tái tạo?",
    "options": [
      "Năng lượng thủy triều",
      "Năng lượng gió",
      "Than đá và dầu mỏ",
      "Năng lượng mặt trời"
    ],
    "correctIndex": 2,
    "hint": "Nhiên liệu hóa thạch mất hàng trăm triệu năm mới hình thành nên sẽ cạn kiệt.",
    "explanation": "Than đá, dầu mỏ, khí tự nhiên là nguồn năng lượng không tái tạo và gây phát thải khí nhà kính."
  },
  {
    "id": "T12_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng quan năng lượng tái tạo",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ưu điểm môi trường nổi bật nhất của các nguồn năng lượng tái tạo (mặt trời, gió, thủy điện) là:",
    "options": [
      "Hầu như không phát thải khí nhà kính CO₂ và khí độc hại trong quá trình vận hành, nguồn tài nguyên vô tận",
      "Chi phí xây dựng ban đầu bằng 0",
      "Không phụ thuộc vào điều kiện thời tiết và địa hình",
      "Có thể đặt nhà máy ở bất kỳ căn phòng kín nào"
    ],
    "correctIndex": 0,
    "hint": "Góp phần chống biến đổi khí hậu và bảo vệ không khí sạch.",
    "explanation": "Năng lượng tái tạo là chìa khóa cho quá trình chuyển dịch năng lượng xanh."
  },
  {
    "id": "T12_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng quan năng lượng tái tạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhược điểm kỹ thuật chung lớn nhất của điện mặt trời và điện gió khi hòa vào lưới điện quốc gia là gì?",
    "options": [
      "Tính bất định, gián đoạn phụ thuộc vào thời tiết (nắng/gió theo giờ, theo mùa) gây khó khăn cho việc cân bằng cung – cầu hệ thống điện",
      "Tiêu tốn quá nhiều dầu diesel để khởi động",
      "Gây cạn kiệt tầng ozon",
      "Tạo ra quá nhiều tro xỉ than độc hại"
    ],
    "correctIndex": 0,
    "hint": "Ban đêm không có nắng, lúc lặng gió không phát điện.",
    "explanation": "Cần kết hợp hệ thống lưu trữ năng lượng (pin BESS, thủy điện tích năng) và lưới điện thông minh để ổn định."
  },
  {
    "id": "T12_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng quan năng lượng tái tạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Năng lượng sinh khối (Biomass) có nguồn gốc từ đâu?",
    "options": [
      "Từ chất hữu cơ của thực vật, phụ phẩm nông lâm nghiệp (trấu, bã mía, gỗ vụn) và chất thải chăn nuôi (biogas)",
      "Từ quặng uranium trong lòng đất",
      "Từ sức hút của Mặt Trăng",
      "Từ nhiệt lượng của lõi Trái Đất"
    ],
    "correctIndex": 0,
    "hint": "Tận dụng phế phụ phẩm nông nghiệp ở Việt Nam rất dồi dào.",
    "explanation": "Đốt trấu, bã mía (tại nhà máy đường) và khí sinh học biogas giúp vừa xử lý rác vừa phát điện."
  },
  {
    "id": "T12_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng quan năng lượng tái tạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Năng lượng địa nhiệt (Geothermal energy) khai thác nguồn nhiệt từ đâu?",
    "options": [
      "Dòng chảy sông suối trên mặt đất",
      "Nguồn nhiệt tự nhiên nằm sâu trong lòng vỏ Trái Đất (nước nóng, hơi nước ngầm)",
      "Sóng biển ngoài khơi",
      "Ánh sáng Mặt Trời chiếu lên mái nhà"
    ],
    "correctIndex": 1,
    "hint": "Geo = Đất, Thermal = Nhiệt.",
    "explanation": "Địa nhiệt hoạt động ổn định 24/24 giờ không phụ thuộc thời tiết, rất phổ biến ở Iceland, Mỹ, Philippines."
  },
  {
    "id": "T12_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng quan năng lượng tái tạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Việt Nam có tiềm năng phát triển mạnh nhất hai loại hình năng lượng tái tạo mới nào trong Quy hoạch điện VIII?",
    "options": [
      "Điện địa nhiệt núi lửa",
      "Điện băng tan",
      "Điện mặt trời và điện gió (cả trên bờ và ngoài khơi)",
      "Điện hạt nhân nhiệt hạch"
    ],
    "correctIndex": 2,
    "hint": "Bờ biển dài hơn 3.260 km gió mạnh và số giờ nắng cao ở miền Trung – Nam.",
    "explanation": "Việt Nam thuộc nhóm quốc gia có bức xạ mặt trời và tiềm năng gió ngoài khơi hàng đầu Đông Nam Á."
  },
  {
    "id": "T12_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng quan năng lượng tái tạo",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hệ thống lưu trữ năng lượng bằng pin (BESS) và thủy điện tích năng đóng vai trò gì trong lưới điện có tỉ trọng năng lượng tái tạo cao?",
    "options": [
      "Thay thế hoàn toàn đường dây truyền tải",
      "Làm tăng lượng điện bị lãng phí",
      "Chuyển điện xoay chiều thành than đá",
      "Tích trữ điện dư thừa vào giờ thấp điểm/nắng gió mạnh và phát bù lại vào giờ cao điểm hoặc khi thiếu nắng gió"
    ],
    "correctIndex": 3,
    "hint": "Đóng vai trò 'bộ đệm' san bằng phụ tải.",
    "explanation": "Lưu trữ năng lượng giúp giải quyết bài toán thừa điện buổi trưa và thiếu điện buổi tối."
  },
  {
    "id": "T12_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng quan năng lượng tái tạo",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khái niệm 'Phát thải ròng bằng 0' (Net Zero) mà Việt Nam cam kết đạt vào năm 2050 có nghĩa là gì?",
    "options": [
      "Tổng lượng khí nhà kính phát thải ra khí quyển được cân bằng bằng lượng khí được hấp thụ hoặc loại bỏ (qua rừng, công nghệ thu giữ carbon và chuyển sang năng lượng sạch)",
      "Cấm con người thở ra khí CO₂",
      "Đóng cửa toàn bộ nhà máy sản xuất",
      "Ngừng sử dụng hoàn toàn điện năng"
    ],
    "correctIndex": 0,
    "hint": "Phát thải = Hấp thụ/Loại bỏ.",
    "explanation": "Chuyển dịch sang năng lượng tái tạo là giải pháp trụ cột để đạt mục tiêu Net Zero 2050."
  },
  {
    "id": "T12_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng quan năng lượng tái tạo",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vấn đề môi trường cần quan tâm xử lý đối với các tấm pin mặt trời và cánh tuabin gió sau khi hết tuổi thọ (20–25 năm) là:",
    "options": [
      "Đốt ngoài trời gây khói độc",
      "Chôn lấp chung với rác thải sinh hoạt",
      "Vứt thẳng xuống biển",
      "Xây dựng quy trình thu gom, tái chế vật liệu (silic, thủy tinh, kim loại, vật liệu composite) để tránh rác thải công nghiệp"
    ],
    "correctIndex": 3,
    "hint": "Kinh tế tuần hoàn trong ngành năng lượng tái tạo.",
    "explanation": "Tái chế pin mặt trời giúp thu hồi các vật liệu quý và bảo vệ môi trường lâu dài."
  },
  {
    "id": "T12_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng quan năng lượng tái tạo",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nguồn năng lượng nào sau đây được xếp vào nhóm năng lượng tái tạo NHƯNG cần đánh giá kỹ tác động sinh thái khi xây dựng hồ chứa lớn làm ngập rừng và thay đổi dòng chảy hạ lưu?",
    "options": [
      "Thủy điện quy mô lớn",
      "Điện mặt trời áp mái",
      "Điện gió trên bờ",
      "Pin nhiên liệu hydro xanh"
    ],
    "correctIndex": 0,
    "hint": "Đập thủy điện lớn giữ phù sa và ảnh hưởng di cư của cá.",
    "explanation": "Thủy điện là năng lượng sạch ít phát thải CO₂ nhưng cần quy hoạch hài hòa với sinh thái lưu vực sông."
  },
  {
    "id": "T12_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Điện mặt trời",
    "category": "application",
    "difficulty": "easy",
    "question": "Tấm pin quang điện (Solar PV) biến đổi trực tiếp dạng năng lượng nào thành điện năng?",
    "options": [
      "Nhiệt năng thành cơ năng",
      "Hóa năng thành quang năng",
      "Quang năng (năng lượng ánh sáng Mặt Trời) thành điện năng một chiều (DC)",
      "Cơ năng thành điện năng xoay chiều"
    ],
    "correctIndex": 2,
    "hint": "Dựa trên hiệu ứng quang điện trong chất bán dẫn (thường là Silic).",
    "explanation": "Tế bào quang điện sinh ra dòng điện một chiều (DC) khi có ánh sáng chiếu vào."
  },
  {
    "id": "T12_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Điện mặt trời",
    "category": "application",
    "difficulty": "easy",
    "question": "Thiết bị bắt buộc phải có trong hệ thống điện mặt trời hòa lưới để biến đổi dòng điện một chiều (DC) từ tấm pin thành dòng điện xoay chiều (AC) 220 V / 50 Hz là:",
    "options": [
      "Điốt chỉnh lưu",
      "Cầu chì",
      "Máy biến áp một chiều",
      "Bộ nghịch lưu (Inverter)"
    ],
    "correctIndex": 3,
    "hint": "DC → AC dùng Inverter.",
    "explanation": "Inverter hòa lưới đồng bộ tần số, pha và điện áp với lưới điện quốc gia."
  },
  {
    "id": "T12_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Điện mặt trời",
    "category": "application",
    "difficulty": "medium",
    "question": "Đơn vị 'Wp' (Watt-peak) ghi trên tấm pin mặt trời biểu thị thông số gì?",
    "options": [
      "Điện áp định mức của lưới điện",
      "Tuổi thọ của tấm pin tính bằng năm",
      "Công suất tiêu thụ của tấm pin vào ban đêm",
      "Công suất cực đại mà tấm pin tạo ra trong điều kiện thử nghiệm tiêu chuẩn (STC: cường độ bức xạ 1000 W/m², nhiệt độ tế bào 25°C)"
    ],
    "correctIndex": 3,
    "hint": "P = peak (đỉnh) ở điều kiện chuẩn.",
    "explanation": "Ví dụ một hệ thống 5 kWp gồm 10 tấm pin loại 500 Wp."
  },
  {
    "id": "T12_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Điện mặt trời",
    "category": "application",
    "difficulty": "medium",
    "question": "Một tấm pin mặt trời có diện tích A = 2 m², hiệu suất chuyển đổi η = 20%. Khi cường độ bức xạ Mặt Trời chiếu vuông góc là I = 1.000 W/m², công suất điện tấm pin phát ra là:",
    "options": [
      "2.000 W",
      "200 W",
      "400 W",
      "500 W"
    ],
    "correctIndex": 2,
    "hint": "P_điện = I · A · η.",
    "explanation": "P_điện = 1.000 × 2 × 0,20 = 400 W."
  },
  {
    "id": "T12_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Điện mặt trời",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự khác nhau cơ bản giữa hệ thống điện mặt trời ĐỘC LẬP (Off-grid) và HÒA LƯỚI (On-grid) không lưu trữ là:",
    "options": [
      "Hai hệ thống có cấu tạo giống hệt nhau",
      "Hệ độc lập chỉ chạy được vào ban đêm",
      "Hệ hòa lưới dùng ắc quy còn hệ độc lập nối thẳng vào cột điện",
      "Hệ độc lập bắt buộc phải có bộ lưu trữ (ắc quy/pin lithium) và bộ điều khiển sạc; hệ hòa lưới không cần ắc quy nhưng sẽ ngừng phát khi lưới điện mất"
    ],
    "correctIndex": 3,
    "hint": "Hệ độc lập dùng ở vùng sâu, hải đảo chưa có điện lưới quốc gia.",
    "explanation": "Hệ hòa lưới không lưu trữ có chức năng chống phát ngược khi mất điện lưới (anti-islanding) để đảm bảo an toàn cho thợ sửa điện."
  },
  {
    "id": "T12_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Điện mặt trời",
    "category": "application",
    "difficulty": "medium",
    "question": "Tại Việt Nam (nằm ở Bắc bán cầu), để tấm pin mặt trời lắp cố định thu được sản lượng điện trung bình năm cao nhất, mặt pin nên quay về hướng nào?",
    "options": [
      "Hướng Bắc",
      "Úp thẳng xuống mặt đất",
      "Quay thẳng đứng vuông góc mặt đất về hướng Đông",
      "Hướng Nam (với góc nghiêng xấp xỉ vĩ độ địa phương, khoảng 10°–20°)"
    ],
    "correctIndex": 3,
    "hint": "Mặt Trời di chuyển chủ yếu ở phía bầu trời hướng Nam so với Việt Nam.",
    "explanation": "Quay hướng Nam và nghiêng nhẹ giúp đón bức xạ trực tiếp tối ưu quanh năm và dễ rửa trôi bụi khi trời mưa."
  },
  {
    "id": "T12_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Điện mặt trời",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một hộ gia đình lắp hệ thống điện mặt trời áp mái công suất 4 kWp. Biết khu vực có số giờ nắng đỉnh trung bình là 4,5 giờ/ngày và hiệu suất toàn hệ thống (tính cả tổn hao dây, Inverter) là 80%. Sản lượng điện trung bình mỗi ngày hệ thống tạo ra là:",
    "options": [
      "18,0 kWh",
      "14,4 kWh",
      "22,5 kWh",
      "10,0 kWh"
    ],
    "correctIndex": 1,
    "hint": "A = P_đỉnh × số giờ nắng đỉnh × hiệu suất hệ thống.",
    "explanation": "A = 4 kW × 4,5 h × 0,8 = 14,4 kWh/ngày."
  },
  {
    "id": "T12_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Điện mặt trời",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi nhiệt độ môi trường tăng quá cao (ví dụ 45°C–60°C trên mái tôn vào trưa hè), hiệu suất phát điện của tấm pin silic thay đổi như thế nào?",
    "options": [
      "Tăng vọt lên 100%",
      "Không hề bị ảnh hưởng",
      "Ngừng hoạt động hoàn toàn trên 30°C",
      "Giảm nhẹ so với điều kiện chuẩn 25°C (hệ số nhiệt công suất thường âm khoảng -0,3% đến -0,4%/°C)"
    ],
    "correctIndex": 3,
    "hint": "Pin mặt trời ưa ánh sáng mạnh nhưng mát mẻ hơn là quá nóng.",
    "explanation": "Lắp đặt tấm pin có khoảng hở thông gió phía dưới giúp giải nhiệt và giữ hiệu suất cao."
  },
  {
    "id": "T12_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Điện mặt trời",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tại sao trong các tấm pin mặt trời lại mắc thêm các điốt nhánh (Bypass Diode) song song với các chuỗi tế bào quang điện?",
    "options": [
      "Để phát sáng vào ban đêm",
      "Để biến điện một chiều thành xoay chiều",
      "Để tăng gấp đôi diện tích tấm pin",
      "Để khi một phần tấm pin bị che bóng (lá cây, bóng râm), dòng điện đi vòng qua điốt tránh sụt giảm toàn bộ công suất và tránh hiện tượng điểm nóng (hotspot) gây cháy pin"
    ],
    "correctIndex": 3,
    "hint": "Nếu không có bypass diode, một cell bị che bóng sẽ đóng vai trò như tải tiêu thụ nóng lên.",
    "explanation": "Bypass diode bảo vệ tấm pin trước hiện tượng che khuất cục bộ."
  },
  {
    "id": "T12_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Điện mặt trời",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bộ điều khiển sạc MPPT (Maximum Power Point Tracking) trong hệ thống điện mặt trời giúp ích gì?",
    "options": [
      "Tự động xoay hướng ngôi nhà theo Mặt Trời",
      "Luôn dò tìm điểm làm việc có công suất cực đại của giàn pin theo cường độ nắng và nhiệt độ thay đổi để tối ưu hóa năng lượng thu được",
      "Làm mát tấm pin bằng nước đá",
      "Ngắt kết nối toàn bộ tấm pin vào buổi trưa"
    ],
    "correctIndex": 1,
    "hint": "Maximum Power Point Tracking = Theo dõi điểm công suất cực đại.",
    "explanation": "Công nghệ MPPT giúp tăng hiệu suất thu năng lượng thêm 15–30% so với bộ điều khiển sạc PWM thông thường."
  },
  {
    "id": "T12_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Điện gió, thủy điện và các nguồn khác",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong nhà máy thủy điện, chuỗi chuyển hóa năng lượng chính xác là:",
    "options": [
      "Hóa năng → Quang năng → Điện năng",
      "Quang năng → Điện năng",
      "Nhiệt năng → Cơ năng → Điện năng",
      "Thế năng của nước (trên cao) → Động năng dòng chảy → Cơ năng quay tuabin → Điện năng"
    ],
    "correctIndex": 3,
    "hint": "Nước tích ở hồ chứa trên cao đổ xuống làm quay tuabin gắn máy phát điện.",
    "explanation": "Thủy điện khai thác thế năng trọng trường của nước."
  },
  {
    "id": "T12_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Điện gió, thủy điện và các nguồn khác",
    "category": "application",
    "difficulty": "easy",
    "question": "Công suất lý thuyết của dòng gió đi qua diện tích quét A của cánh tuabin gió tỉ lệ thuận với lũy thừa bậc mấy của tốc độ gió v?",
    "options": [
      "Không phụ thuộc vào tốc độ gió",
      "Lũy thừa bậc 3 (P = ½ · ρ · A · v³)",
      "Lũy thừa bậc 2 (v²)",
      "Lũy thừa bậc 1 (v)"
    ],
    "correctIndex": 1,
    "hint": "Động năng tỉ lệ với v², lưu lượng khối khí qua diện tích A tỉ lệ với v → công suất tỉ lệ với v³.",
    "explanation": "Vì tỉ lệ với v³ nên chỉ cần tốc độ gió tăng gấp đôi, công suất gió tăng tới 2³ = 8 lần!"
  },
  {
    "id": "T12_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Điện gió, thủy điện và các nguồn khác",
    "category": "application",
    "difficulty": "medium",
    "question": "Tại sao điện gió ngoài khơi (Offshore wind) thường cho sản lượng cao và ổn định hơn điện gió trên đất liền?",
    "options": [
      "Vì nước biển tự phát ra điện",
      "Vì chi phí kéo cáp ngầm dưới biển rẻ hơn trên bờ",
      "Vì ngoài khơi mặt biển thoáng rộng không có vật cản địa hình nên tốc độ gió mạnh, đều hơn và có thể lắp tuabin kích thước rất lớn",
      "Vì ngoài khơi không có bão"
    ],
    "correctIndex": 2,
    "hint": "Tốc độ gió ngoài khơi lớn hơn làm công suất (tỉ lệ v³) tăng vượt trội.",
    "explanation": "Dù chi phí lắp đặt cao nhưng điện gió ngoài khơi có hệ số công suất (CF) rất cao."
  },
  {
    "id": "T12_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Điện gió, thủy điện và các nguồn khác",
    "category": "application",
    "difficulty": "medium",
    "question": "Một trạm thủy điện có lưu lượng nước Q = 50 m³/s, cột áp hiệu dụng H = 40 m, hiệu suất toàn trạm η = 85%. Lấy ρ = 1.000 kg/m³ và g = 10 m/s². Công suất điện phát ra của trạm bằng:",
    "options": [
      "8,5 MW",
      "17 MW",
      "170 kW",
      "20 MW"
    ],
    "correctIndex": 1,
    "hint": "P = ρ · g · Q · H · η.",
    "explanation": "P = 1.000 × 10 × 50 × 40 × 0,85 = 17.000.000 W = 17 MW."
  },
  {
    "id": "T12_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Điện gió, thủy điện và các nguồn khác",
    "category": "application",
    "difficulty": "medium",
    "question": "Theo giới hạn Betz trong vật lý tuabin gió, một tuabin gió lý tưởng chỉ có thể trích xuất tối đa khoảng bao nhiêu phần trăm động năng của luồng gió?",
    "options": [
      "Khoảng 59,3% (16/27)",
      "90%",
      "10%",
      "100%"
    ],
    "correctIndex": 0,
    "hint": "Nếu lấy hết 100% động năng thì gió sẽ dừng lại hoàn toàn phía sau cánh quạt và không khí không thoát đi được.",
    "explanation": "Giới hạn Betz = 16/27 ≈ 59,3% là ngưỡng hiệu suất khí động học tối đa của mọi tuabin gió."
  },
  {
    "id": "T12_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Điện gió, thủy điện và các nguồn khác",
    "category": "application",
    "difficulty": "medium",
    "question": "Hộp số (Gearbox) bên trong bầu máy (Nacelle) của nhiều tuabin gió cỡ lớn dùng để làm gì?",
    "options": [
      "Đo hướng gió",
      "Chỉnh lưu điện xoay chiều thành một chiều",
      "Giảm tốc độ quay xuống 0",
      "Tăng tốc độ quay chậm của cánh quạt (khoảng 10–20 vòng/phút) lên tốc độ cao (1.000–1.500 vòng/phút) phù hợp cho máy phát điện"
    ],
    "correctIndex": 3,
    "hint": "Cánh quạt dài hàng chục mét quay rất chậm nhưng máy phát cần tốc độ cao.",
    "explanation": "Hộp số tăng tốc giúp máy phát điện đạt tần số và hiệu suất tối ưu."
  },
  {
    "id": "T12_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Điện gió, thủy điện và các nguồn khác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một tuabin gió có đường kính cánh quạt D = 80 m (bán kính R = 40 m). Nếu tốc độ gió tăng từ 5 m/s lên 10 m/s (tăng gấp đôi), công suất điện thu được sẽ tăng lên bao nhiêu lần (giả sử chưa vượt công suất định mức)?",
    "options": [
      "2 lần",
      "6 lần",
      "4 lần",
      "8 lần"
    ],
    "correctIndex": 3,
    "hint": "P tỉ lệ thuận với v³.",
    "explanation": "Khi v tăng 2 lần thì P tăng 2³ = 8 lần."
  },
  {
    "id": "T12_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Điện gió, thủy điện và các nguồn khác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thủy điện tích năng (Pumped-storage hydroelectricity, như dự án Bác Ái ở Ninh Thuận) hoạt động theo cơ chế nào?",
    "options": [
      "Chỉ xả nước một chiều ra biển",
      "Giờ thấp điểm dùng điện dư bơm nước từ hồ dưới lên hồ trên cao; giờ cao điểm xả nước từ hồ trên xuống phát điện",
      "Đun sôi nước bằng than đá",
      "Dùng sức gió để đẩy nước"
    ],
    "correctIndex": 1,
    "hint": "Hoạt động như một 'viên pin khổng lồ' bằng nước.",
    "explanation": "Thủy điện tích năng giúp điều tần, tích trữ điện năng dư từ điện mặt trời và điện gió."
  },
  {
    "id": "T12_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Điện gió, thủy điện và các nguồn khác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi tốc độ gió vượt quá ngưỡng an toàn (Cut-out speed, thường khoảng 25 m/s khi có bão lớn), hệ thống điều khiển tuabin gió sẽ tự động làm gì?",
    "options": [
      "Tự động hạ thấp cột tháp xuống đất",
      "Xoay góc nghiêng cánh (Pitch control) về vị trí xuôi gió và đóng phanh hãm dừng tuabin để bảo vệ kết cấu không bị gãy đổ",
      "Tăng tốc độ quay lên mức tối đa",
      "Ngắt toàn bộ lưới điện quốc gia"
    ],
    "correctIndex": 1,
    "hint": "Bảo vệ tuabin trước gió bão quá mạnh.",
    "explanation": "Mỗi tuabin gió đều có ngưỡng Cut-in (bắt đầu phát ~3–4 m/s), Rated (định mức ~12 m/s) và Cut-out (dừng bảo vệ ~25 m/s)."
  },
  {
    "id": "T12_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Điện gió, thủy điện và các nguồn khác",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tính công suất gió đi qua một tuabin có bán kính cánh R = 10 m, tốc độ gió v = 10 m/s, khối lượng riêng không khí ρ = 1,2 kg/m³ (lấy π ≈ 3,14). Nếu hiệu suất tuabin đạt 40%, công suất điện tạo ra xấp xỉ là:",
    "options": [
      "75,36 kW",
      "37,68 kW",
      "188,4 kW",
      "150,7 kW"
    ],
    "correctIndex": 0,
    "hint": "A = πR² = 314 m². P_gió = 0,5 × 1,2 × 314 × 10³ = 188,4 kW. P_điện = 40% × P_gió.",
    "explanation": "P_điện = 0,4 × 188,4 = 75,36 kW."
  },
  {
    "id": "T12_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Truyền tải điện và lưới điện thông minh",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Để giảm hao phí điện năng ΔP = I²R trên đường dây truyền tải đi xa, giải pháp hiệu quả và phổ biến nhất hiện nay là:",
    "options": [
      "Tăng chiều dài đường dây lên gấp đôi",
      "Dùng máy biến áp tăng điện áp truyền tải U lên rất cao (110 kV, 220 kV, 500 kV) trước khi truyền đi",
      "Giảm điện áp xuống còn 12 V",
      "Dùng dây dẫn bằng sắt cho rẻ"
    ],
    "correctIndex": 1,
    "hint": "ΔP = P²·R / (U²·cos²φ), tăng U lên n lần thì hao phí giảm n² lần.",
    "explanation": "Truyền tải cao áp giảm mạnh dòng điện I, từ đó giảm tổn thất nhiệt I²R trên dây."
  },
  {
    "id": "T12_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Truyền tải điện và lưới điện thông minh",
    "category": "advanced",
    "difficulty": "easy",
    "question": "Đặc trưng cốt lõi của 'Lưới điện thông minh' (Smart Grid) so với lưới điện truyền thống là gì?",
    "options": [
      "Mọi thao tác đóng cắt đều làm thủ công bằng tay",
      "Không sử dụng trạm biến áp",
      "Tích hợp công nghệ số, cảm biến, truyền thông hai chiều để giám sát, điều khiển tự động và kết nối linh hoạt nguồn năng lượng tái tạo phân tán",
      "Chỉ truyền điện một chiều từ nhà máy đến hộ dân mà không có phản hồi"
    ],
    "correctIndex": 2,
    "hint": "Dòng điện và dòng thông tin hai chiều.",
    "explanation": "Smart Grid giúp giảm tổn thất, tự cô lập sự cố nhanh và tích hợp hiệu quả điện mặt trời áp mái, trạm sạc xe điện."
  },
  {
    "id": "T12_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Truyền tải điện và lưới điện thông minh",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Nếu tăng điện áp truyền tải từ 22 kV lên 220 kV (tăng 10 lần) trong khi công suất truyền tải P và hệ số công suất không đổi, công suất hao phí ΔP trên cùng đường dây sẽ:",
    "options": [
      "Giảm 10 lần",
      "Giảm 20 lần",
      "Tăng 100 lần",
      "Giảm 100 lần"
    ],
    "correctIndex": 3,
    "hint": "ΔP tỉ lệ nghịch với U².",
    "explanation": "U tăng 10 lần ⇒ ΔP giảm 10² = 100 lần."
  },
  {
    "id": "T12_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Truyền tải điện và lưới điện thông minh",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Công tơ điện thông minh (Smart Meter) trong gia đình mang lại lợi ích gì?",
    "options": [
      "Làm tăng hóa đơn tiền điện mỗi tháng",
      "Tự động tạo ra điện năng miễn phí",
      "Đo đếm điện năng từ xa tự động theo thời gian thực, hỗ trợ biểu giá điện theo giờ cao điểm/thấp điểm và ghi nhận cả điện phát lên lưới (nếu có điện mặt trời)",
      "Thay thế hoàn toàn aptomat chống giật"
    ],
    "correctIndex": 2,
    "hint": "Đo đếm hai chiều và truyền dữ liệu tự động về trung tâm điều độ.",
    "explanation": "Smart Meter là thành phần quan trọng của lưới điện thông minh ở phía hộ tiêu thụ."
  },
  {
    "id": "T12_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Truyền tải điện và lưới điện thông minh",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong lưới điện xoay chiều, nâng cao hệ số công suất cosφ của phụ tải (bằng cách lắp tụ bù) có tác dụng gì?",
    "options": [
      "Gây cháy động cơ điện",
      "Làm giảm điện áp nguồn",
      "Làm tăng tiền phạt công suất phản kháng",
      "Giảm dòng điện trên dây dẫn, từ đó giảm tổn thất công suất ΔP, giảm sụt áp và nâng cao khả năng tải của máy biến áp"
    ],
    "correctIndex": 3,
    "hint": "I = P / (U · cosφ); cosφ càng gần 1 thì I càng nhỏ.",
    "explanation": "Bù công suất phản kháng là biện pháp tiết kiệm điện rất hiệu quả trong công nghiệp."
  },
  {
    "id": "T12_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Truyền tải điện và lưới điện thông minh",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Lưới điện siêu nhỏ (Microgrid) là gì?",
    "options": [
      "Một chiếc đèn pin dùng pin tiểu",
      "Một hệ thống điện cục bộ gồm nguồn phát (như điện mặt trời, pin lưu trữ) và các phụ tải có thể vận hành nối lưới hoặc tách độc lập khi lưới chính gặp sự cố",
      "Đường dây 500 kV xuyên quốc gia",
      "Mạch điện tử bên trong điện thoại di động"
    ],
    "correctIndex": 1,
    "hint": "Rất hữu ích cho bệnh viện, khu công nghiệp, hải đảo hoặc khu dân cư thông minh.",
    "explanation": "Microgrid nâng cao độ tin cậy cấp điện và khả năng tự chủ năng lượng tại chỗ."
  },
  {
    "id": "T12_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Truyền tải điện và lưới điện thông minh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Truyền tải một công suất điện P = 50 MW trên đường dây có điện trở tổng R = 8 Ω ở điện áp U = 100 kV (coi cosφ = 1). Công suất hao phí trên đường dây là:",
    "options": [
      "20 MW",
      "0,5 MW",
      "2 MW (4%)",
      "4 MW"
    ],
    "correctIndex": 2,
    "hint": "I = P / U = (50×10⁶) / (100×10³) = 500 A. ΔP = I² · R.",
    "explanation": "ΔP = 500² × 8 = 250.000 × 8 = 2.000.000 W = 2 MW (chiếm 2/50 = 4%)."
  },
  {
    "id": "T12_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Truyền tải điện và lưới điện thông minh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tại sao hệ thống truyền tải điện cao áp 500 kV thường sử dụng dây phân pha (mỗi pha gồm 2, 3 hoặc 4 dây dẫn tách rời nhau bằng khung định vị)?",
    "options": [
      "Chỉ để trang trí cho cột điện đẹp hơn",
      "Để giảm điện cảm đường dây và hạn chế hiện tượng phóng điện vầng quang gây tổn thất điện năng và nhiễu vô tuyến",
      "Để tăng điện trở dây dẫn",
      "Để làm dây nặng hơn chống gió thổi"
    ],
    "correctIndex": 1,
    "hint": "Ở điện áp cực cao 500 kV, cường độ điện trường quanh dây rất lớn dễ ion hóa không khí (vầng quang).",
    "explanation": "Phân pha tăng bán kính tương đương của dây dẫn, giảm tổn thất vầng quang và tăng khả năng truyền tải."
  },
  {
    "id": "T12_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Truyền tải điện và lưới điện thông minh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chức năng 'tự phục hồi' (Self-healing) của lưới điện thông minh hoạt động như thế nào khi có sự cố đứt dây ở một nhánh?",
    "options": [
      "Chờ người dân gọi điện báo rồi mới đi tìm chỗ hỏng",
      "Cảm biến phát hiện vị trí sự cố, thiết bị đóng cắt tự động cô lập nhanh đoạn hỏng và chuyển hướng cấp điện từ mạch vòng dự phòng cho các khu vực còn lại",
      "Cắt điện toàn bộ cả nước trong 1 tuần",
      "Dây đồng tự hàn gắn lại bằng phép màu"
    ],
    "correctIndex": 1,
    "hint": "Hệ thống tự động hóa phân phối (DAS) thu hẹp phạm vi mất điện chỉ còn vài phút.",
    "explanation": "Tự động cô lập sự cố và tái cấu trúc lưới giúp nâng cao độ tin cậy cung cấp điện."
  },
  {
    "id": "T12_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Truyền tải điện và lưới điện thông minh",
    "category": "exam",
    "difficulty": "hard",
    "question": "Quản lý nhu cầu phụ tải (Demand Response) trong lưới điện thông minh khuyến khích người dùng làm gì?",
    "options": [
      "Dịch chuyển một phần hoạt động tiêu thụ điện lớn (như sạc xe điện, chạy máy giặt, bơm nước) từ giờ cao điểm sang giờ thấp điểm để tránh quá tải lưới",
      "Ngắt cầu dao tổng cả ngày",
      "Không sử dụng thiết bị điện",
      "Bật tất cả điều hòa và bình nóng lạnh vào đúng 19 giờ tối"
    ],
    "correctIndex": 0,
    "hint": "Làm phẳng biểu đồ phụ tải, giảm chi phí đầu tư nhà máy điện dự phòng.",
    "explanation": "Giá điện theo khung giờ khuyến khích khách hàng chủ động điều chỉnh thói quen dùng điện hợp lý."
  },
  {
    "id": "T12_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 1: Điện ba pha và khí cụ điện",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong mạng điện ba pha bốn dây (380 V / 220 V) ở Việt Nam, điện áp giữa một dây pha và dây trung tính gọi là gì và có giá trị hiệu dụng bằng bao nhiêu?",
    "options": [
      "Điện áp pha U_p = 380 V",
      "Điện áp dây U_d = 220 V",
      "Điện áp pha U_p = 220 V",
      "Điện áp dây U_d = 380 V"
    ],
    "correctIndex": 2,
    "hint": "Tải sinh hoạt gia đình mắc giữa 1 dây pha và dây trung tính để lấy 220 V.",
    "explanation": "Trong lưới hạ áp 3 pha 4 dây ở nước ta: U_d = 380 V, U_p = 220 V."
  },
  {
    "id": "T12_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 1: Điện ba pha và khí cụ điện",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khí cụ điện nào dùng để tự động đóng/cắt mạch điện khi xảy ra quá tải hoặc ngắn mạch, và có thể đóng lại bằng tay sau khi khắc phục sự cố mà không cần thay mới?",
    "options": [
      "Cầu chì dây chảy",
      "Công tắc gạt thường",
      "Aptomat (CB - Circuit Breaker)",
      "Ổ cắm điện"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt Aptomat (đóng lại được) với Cầu chì (đứt dây chảy phải thay mới).",
    "explanation": "Aptomat bảo vệ quá tải (nhờ thanh lưỡng kim nhiệt) và ngắn mạch (nhờ cuộn điện từ)."
  },
  {
    "id": "T12_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 1: Điện ba pha và khí cụ điện",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một tải ba pha đối xứng gồm 3 điện trở thuần R = 20 Ω nối HÌNH SAO vào nguồn 3 pha có điện áp dây U_d = 380 V (U_p = 220 V). Dòng điện dây I_d chạy vào tải bằng:",
    "options": [
      "11 A",
      "6,35 A",
      "19 A",
      "33 A"
    ],
    "correctIndex": 0,
    "hint": "Nối sao: U_p = 220 V, I_d = I_p = U_p / R.",
    "explanation": "I_p = 220 / 20 = 11 A. Vì nối sao nên I_d = I_p = 11 A."
  },
  {
    "id": "T12_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 1: Điện ba pha và khí cụ điện",
    "category": "exam",
    "difficulty": "medium",
    "question": "Động cơ không đồng bộ ba pha quay được là nhờ hiện tượng vật lý nào?",
    "options": [
      "Từ trường quay do dòng điện ba pha tạo ra ở Stato quét qua các thanh dẫn Rôto làm xuất hiện dòng điện cảm ứng và lực từ kéo Rôto quay theo",
      "Sự giãn nở nhiệt của trục động cơ",
      "Từ trường đứng yên của nam châm vĩnh cửu không đổi",
      "Lực đẩy tĩnh điện giữa các cực pin"
    ],
    "correctIndex": 0,
    "hint": "Tốc độ quay rôto n luôn nhỏ hơn tốc độ từ trường quay n₁ (nên gọi là 'không đồng bộ').",
    "explanation": "Động cơ KĐB 3 pha có cấu tạo đơn giản, bền bỉ và phổ biến nhất trong công nghiệp."
  },
  {
    "id": "T12_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 1: Điện ba pha và khí cụ điện",
    "category": "exam",
    "difficulty": "medium",
    "question": "Để đảo chiều quay của động cơ không đồng bộ ba pha, người thợ điện chỉ cần thực hiện thao tác nào?",
    "options": [
      "Đổi chỗ hai trong ba dây pha cấp vào động cơ",
      "Đảo chiều cả ba dây pha theo vòng tròn (A→B→C→A)",
      "Ngắt dây nối đất",
      "Tăng tần số lưới điện lên gấp đôi"
    ],
    "correctIndex": 0,
    "hint": "Đổi 2 dây pha bất kỳ làm đảo chiều quay của từ trường Stato.",
    "explanation": "Giữ nguyên 1 pha và tráo đổi 2 pha còn lại sẽ đảo ngược thứ tự pha, làm động cơ quay ngược lại."
  },
  {
    "id": "T12_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 1: Điện ba pha và khí cụ điện",
    "category": "exam",
    "difficulty": "medium",
    "question": "Rơle nhiệt (Thermal Overload Relay) lắp trong mạch điều khiển động cơ có chức năng chính là:",
    "options": [
      "Tăng tốc độ động cơ",
      "Bảo vệ động cơ khỏi tình trạng quá tải kéo dài (mất pha hoặc kẹt trục) bằng cách ngắt mạch điều khiển công-tắc-tơ",
      "Biến đổi điện áp 380 V thành 220 V",
      "Cắt ngắn mạch tức thời trong 0,001 giây"
    ],
    "correctIndex": 1,
    "hint": "Rơle nhiệt có quán tính nhiệt nên chỉ tác động khi quá tải, không dùng cắt ngắn mạch.",
    "explanation": "Thường kết hợp Aptomat (chống ngắn mạch) + Công-tắc-tơ + Rơle nhiệt (chống quá tải) để bảo vệ động cơ toàn diện."
  },
  {
    "id": "T12_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 1: Điện ba pha và khí cụ điện",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một máy biến áp ba pha có tổ nối dây Y/Δ (sơ cấp nối sao, thứ cấp nối tam giác), tỉ số vòng dây mỗi pha N₁/N₂ = 10. Nếu đặt điện áp dây sơ cấp U_d1 = 22 kV thì điện áp dây thứ cấp U_d2 là:",
    "options": [
      "2,2 kV",
      "1,27 kV (≈ 2,2 / √3 kV)",
      "3,8 kV",
      "220 kV"
    ],
    "correctIndex": 1,
    "hint": "Sơ cấp nối sao: U_p1 = 22 / √3 ≈ 12,7 kV. Thứ cấp nối tam giác: U_d2 = U_p2 = U_p1 / 10.",
    "explanation": "U_p1 = 22 / √3 ≈ 12,7 kV ⇒ U_p2 = 12,7 / 10 = 1,27 kV. Vì thứ cấp nối tam giác nên U_d2 = U_p2 ≈ 1,27 kV."
  },
  {
    "id": "T12_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 1: Điện ba pha và khí cụ điện",
    "category": "exam",
    "difficulty": "hard",
    "question": "Công thức tính công suất tác dụng P của một tải ba pha đối xứng (áp dụng cho cả nối sao và nối tam giác) là:",
    "options": [
      "P = U_p · I_p",
      "P = U_d · I_d · cosφ",
      "P = √3 · U_d · I_d · cosφ",
      "P = 3 · U_d · I_d · cosφ"
    ],
    "correctIndex": 2,
    "hint": "P = 3 · U_p · I_p · cosφ = √3 · U_d · I_d · cosφ.",
    "explanation": "Công thức tổng quát theo đại lượng dây luôn có hệ số √3."
  },
  {
    "id": "T12_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 1: Điện ba pha và khí cụ điện",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một động cơ ba pha 4 cực (p = 2 đôi cực) đấu vào lưới điện 50 Hz. Tốc độ từ trường quay n₁ của động cơ bằng:",
    "options": [
      "1.500 vòng/phút",
      "750 vòng/phút",
      "3.000 vòng/phút",
      "1.000 vòng/phút"
    ],
    "correctIndex": 0,
    "hint": "n₁ = 60 · f / p (vòng/phút) với p là số đôi cực từ.",
    "explanation": "Với 4 cực ⇒ p = 2 đôi cực ⇒ n₁ = 60 × 50 / 2 = 1.500 vòng/phút."
  },
  {
    "id": "T12_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 1: Điện ba pha và khí cụ điện",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tại sao dây trung tính trong mạng điện ba pha bốn dây cấp cho khu dân cư KHÔNG được phép lắp cầu chì hay công tắc riêng lẻ?",
    "options": [
      "Vì dây trung tính làm bằng nhựa cách điện",
      "Vì dây trung tính luôn có dòng điện lớn hơn dây pha gấp 10 lần",
      "Để tiết kiệm tiền mua cầu chì",
      "Nếu đứt dây trung tính khi tải 3 pha không đối xứng, điện áp các pha sẽ bị lệch mạnh (có pha tăng vọt gần 380 V, pha tụt thấp) gây cháy hỏng thiết bị điện"
    ],
    "correctIndex": 3,
    "hint": "Dây trung tính giữ cho điện áp mỗi pha luôn ổn định ở mức 220 V dù các hộ dùng điện khác nhau.",
    "explanation": "Mất trung tính là sự cố cực kỳ nguy hiểm gây hư hỏng hàng loạt thiết bị điện 1 pha."
  },
  {
    "id": "T12_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 2: Linh kiện và mạch điện tử",
    "category": "exam",
    "difficulty": "easy",
    "question": "Linh kiện điện tử thụ động nào cho phép dòng điện xoay chiều đi qua (cản trở tùy theo tần số) nhưng ngăn cản dòng điện một chiều đi qua?",
    "options": [
      "Điốt chỉnh lưu",
      "Cuộn cảm",
      "Điện trở thuần",
      "Tụ điện (Capacitor)"
    ],
    "correctIndex": 3,
    "hint": "Dung kháng X_C = 1/(2πfC); khi f = 0 (một chiều) thì X_C → ∞.",
    "explanation": "Tụ điện chặn thành phần một chiều (DC) và cho thành phần xoay chiều (AC) truyền qua."
  },
  {
    "id": "T12_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 2: Linh kiện và mạch điện tử",
    "category": "exam",
    "difficulty": "easy",
    "question": "Một điện trở 4 vạch màu có thứ tự màu: Nâu – Đen – Đỏ – Nhũ vàng. Giá trị điện trở của nó là:",
    "options": [
      "120 Ω ± 10%",
      "10 kΩ ± 5%",
      "100 Ω ± 5%",
      "1.000 Ω (1 kΩ) ± 5%"
    ],
    "correctIndex": 3,
    "hint": "Nâu (1), Đen (0), Đỏ (×10² = 100), Nhũ vàng (±5%).",
    "explanation": "10 × 10² = 1.000 Ω = 1 kΩ, sai số ±5%."
  },
  {
    "id": "T12_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 2: Linh kiện và mạch điện tử",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong mạch chỉnh lưu cầu 4 điốt (Full-wave Bridge Rectifier) dùng điện áp lưới 50 Hz, tần số gợn sóng của điện áp sau chỉnh lưu (trước khi lọc) là:",
    "options": [
      "25 Hz",
      "200 Hz",
      "50 Hz",
      "100 Hz"
    ],
    "correctIndex": 3,
    "hint": "Cả hai nửa chu kì dương và âm đều được lật thành xung dương.",
    "explanation": "Chỉnh lưu hai nửa chu kì cho tần số xung gợn sóng f_ra = 2 × f_vào = 100 Hz."
  },
  {
    "id": "T12_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 2: Linh kiện và mạch điện tử",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điốt Zener (điốt ổn áp) hoạt động ổn định điện áp ở chế độ phân cực nào?",
    "options": [
      "Phân cực ngược (tại vùng đánh thủng Zener an toàn, nối tiếp điện trở hạn dòng)",
      "Không cần điện trở hạn dòng",
      "Phân cực thuận hoàn toàn",
      "Chỉ dùng cho dòng điện xoay chiều"
    ],
    "correctIndex": 0,
    "hint": "Khi phân cực ngược đạt điện áp V_Z, điện áp hai đầu điốt giữ gần như không đổi.",
    "explanation": "Điốt Zener luôn mắc ngược song song với tải để ghim điện áp ra bằng V_Z."
  },
  {
    "id": "T12_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 2: Linh kiện và mạch điện tử",
    "category": "exam",
    "difficulty": "medium",
    "question": "IC ổn áp tuyến tính họ 78xx (ví dụ LM7805, LM7812) có chức năng gì?",
    "options": [
      "Tạo điện áp một chiều dương ổn định ở đầu ra (7805 ra +5 V, 7812 ra +12 V) khi điện áp đầu vào cao hơn tối thiểu 2–3 V",
      "Khuếch đại tín hiệu radio FM",
      "Chuyển đổi +5 V lên +220 V AC",
      "Tạo điện áp âm ổn định (đó là họ 79xx)"
    ],
    "correctIndex": 0,
    "hint": "Hai chữ số cuối 'xx' chỉ giá trị điện áp đầu ra ổn định.",
    "explanation": "IC 7805 cho nguồn +5 V rất chuẩn để cấp cho vi điều khiển và mạch số."
  },
  {
    "id": "T12_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 2: Linh kiện và mạch điện tử",
    "category": "exam",
    "difficulty": "medium",
    "question": "Transistor lưỡng cực NPN dẫn điện bão hòa (đóng vai trò khóa điện tử đóng mạch) khi:",
    "options": [
      "Chân C bị hở mạch",
      "Tiếp giáp B-E được phân cực thuận (U_BE ≥ 0,7 V đối với Silic) và dòng I_B đủ lớn",
      "Cực B nối âm hơn cực E",
      "U_BE = 0 V"
    ],
    "correctIndex": 1,
    "hint": "Có dòng kích nhỏ vào chân B để mở dòng lớn từ C sang E.",
    "explanation": "Khi U_BE < 0,5 V thì transistor khóa (ngắt); khi có dòng I_B đủ lớn thì dẫn bão hòa."
  },
  {
    "id": "T12_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 2: Linh kiện và mạch điện tử",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một đèn LED đỏ có điện áp thuận U_LED = 2 V, dòng làm việc định mức I_LED = 20 mA. Để mắc LED này vào nguồn +12 V DC, cần mắc nối tiếp một điện trở hạn dòng R có giá trị:",
    "options": [
      "600 Ω",
      "50 Ω",
      "500 Ω",
      "100 Ω"
    ],
    "correctIndex": 2,
    "hint": "R = (U_nguồn - U_LED) / I_LED = (12 - 2) / 0,02.",
    "explanation": "R = 10 / 0,02 = 500 Ω (thực tế chọn điện trở chuẩn gần nhất là 510 Ω hoặc 560 Ω)."
  },
  {
    "id": "T12_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 2: Linh kiện và mạch điện tử",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thứ tự đúng của 4 khối cơ bản trong một bộ nguồn một chiều ổn áp tuyến tính (từ lưới 220 V AC ra 5 V DC) là:",
    "options": [
      "Mạch lọc → Mạch ổn áp → Biến áp → Chỉnh lưu",
      "Biến áp hạ áp → Mạch chỉnh lưu → Mạch lọc (tụ lọc) → Mạch ổn áp",
      "Ổn áp → Chỉnh lưu → Biến áp → Mạch lọc",
      "Chỉnh lưu → Biến áp → Ổn áp → Mạch lọc"
    ],
    "correctIndex": 1,
    "hint": "Hạ áp AC → Đổi sang DC nhấp nhô → San phẳng → Giữ ổn định.",
    "explanation": "Đây là sơ đồ khối chuẩn của mọi bộ nguồn tuyến tính."
  },
  {
    "id": "T12_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 2: Linh kiện và mạch điện tử",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cho mạch logic gồm 2 đầu vào A, B: Y = NOT(A AND B) OR (A AND B). Giá trị của Y luôn bằng bao nhiêu với mọi A, B?",
    "options": [
      "Luôn bằng 1",
      "Bằng A",
      "Luôn bằng 0",
      "Bằng B"
    ],
    "correctIndex": 0,
    "hint": "Đặt X = A AND B; biểu thức có dạng X̄ + X.",
    "explanation": "Theo luật bù đại số Boole: X̄ + X = 1 với mọi X."
  },
  {
    "id": "T12_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 2: Linh kiện và mạch điện tử",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tại sao trong các bộ sạc điện thoại nhỏ gọn hiện nay người ta dùng mạch nguồn xung (SMPS) thay cho biến áp sắt từ 50 Hz nặng nề?",
    "options": [
      "Vì nguồn xung không dùng bất kỳ linh kiện bán dẫn nào",
      "Vì biến áp sắt từ 50 Hz không hạ áp được",
      "Vì nguồn xung đóng cắt ở tần số cao (hàng chục đến hàng trăm kHz) giúp giảm mạnh kích thước biến áp, nâng hiệu suất (>85%) và tỏa ít nhiệt",
      "Vì nguồn xung có khối lượng nặng hơn 10 lần"
    ],
    "correctIndex": 2,
    "hint": "Tần số càng cao thì lõi biến áp càng nhỏ gọn.",
    "explanation": "Công nghệ nguồn xung giúp thu nhỏ kích thước cục sạc và tiết kiệm điện năng."
  },
  {
    "id": "T12_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 3: An toàn, tiết kiệm điện và năng lượng tái tạo",
    "category": "exam",
    "difficulty": "easy",
    "question": "Thiết bị bảo vệ chống giật RCD / ELCB (Aptomat chống dòng rò) hoạt động dựa trên nguyên lý nào?",
    "options": [
      "Đo nhiệt độ phòng để ngắt điều hòa",
      "Chỉ ngắt khi có sét đánh trực tiếp",
      "So sánh dòng điện đi qua dây pha và dòng điện về trên dây trung tính; nếu chênh lệch vượt ngưỡng (thường 15–30 mA) do rò điện sẽ ngắt mạch tức thì",
      "Đo điện áp lưới khi tăng lên 500 V"
    ],
    "correctIndex": 2,
    "hint": "Phát hiện dòng rò qua cơ thể người hoặc vỏ thiết bị ra đất.",
    "explanation": "Aptomat chống giật 30 mA cắt điện trong vài chục mili-giây, bảo vệ tính mạng con người."
  },
  {
    "id": "T12_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 3: An toàn, tiết kiệm điện và năng lượng tái tạo",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhãn năng lượng có số sao càng nhiều (từ 1 sao đến 5 sao) dán trên tủ lạnh, máy giặt, điều hòa biểu thị điều gì?",
    "options": [
      "Thiết bị có công suất nhỏ nhất",
      "Hiệu suất sử dụng năng lượng càng cao, thiết bị càng tiết kiệm điện",
      "Thiết bị có giá bán đắt nhất",
      "Thiết bị tiêu thụ càng nhiều điện năng"
    ],
    "correctIndex": 1,
    "hint": "Nhãn năng lượng so sánh 5 sao của Bộ Công Thương.",
    "explanation": "Thiết bị đạt 5 sao là tiết kiệm điện năng nhất trong cùng phân khúc."
  },
  {
    "id": "T12_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 3: An toàn, tiết kiệm điện và năng lượng tái tạo",
    "category": "exam",
    "difficulty": "medium",
    "question": "Biện pháp nào giúp tiết kiệm điện hiệu quả nhất khi sử dụng điều hòa nhiệt độ trong gia đình?",
    "options": [
      "Bật điều hòa ở 16°C rồi mở toang cửa sổ",
      "Liên tục bật tắt điều hòa mỗi 5 phút một lần",
      "Cài đặt nhiệt độ hợp lý (26–28°C), đóng kín phòng, vệ sinh lưới lọc định kỳ và chọn máy công nghệ Inverter",
      "Chọn máy công suất quá nhỏ cho phòng quá rộng"
    ],
    "correctIndex": 2,
    "hint": "Mỗi 1°C tăng lên trong khoảng cài đặt giúp tiết kiệm khoảng 7–10% điện năng.",
    "explanation": "Sử dụng đúng cách và công nghệ Inverter giảm đáng kể hóa đơn tiền điện."
  },
  {
    "id": "T12_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 3: An toàn, tiết kiệm điện và năng lượng tái tạo",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong gia đình, một ấm siêu tốc 220 V – 1.800 W đun sôi nước mất 5 phút mỗi ngày. Điện năng ấm tiêu thụ trong 30 ngày là:",
    "options": [
      "18 kWh",
      "4,5 kWh",
      "9,0 kWh",
      "1,5 kWh"
    ],
    "correctIndex": 1,
    "hint": "5 phút/ngày × 30 ngày = 150 phút = 2,5 giờ. A = P(kW) × t(h) = 1,8 × 2,5.",
    "explanation": "A = 1,8 kW × 2,5 h = 4,5 kWh (4,5 số điện)."
  },
  {
    "id": "T12_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 3: An toàn, tiết kiệm điện và năng lượng tái tạo",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi phát hiện người bị điện giật hạ áp (220 V) vẫn đang dính vào dây dẫn điện, hành động cấp cứu ĐÚNG ĐẮN đầu tiên phải làm là:",
    "options": [
      "Chạy tới dùng tay không kéo nạn nhân ra ngay lập tức",
      "Đứng nhìn chờ xe cứu thương đến mới cắt điện",
      "Nhanh chóng cắt nguồn điện (ngắt cầu dao/aptomat) hoặc dùng vật cách điện khô (gậy gỗ khô, nhựa) gạt dây điện ra khỏi nạn nhân",
      "Tạt nước lạnh vào người nạn nhân"
    ],
    "correctIndex": 2,
    "hint": "Tuyệt đối bảo đảm an toàn cho người cứu trước khi tiếp cận nạn nhân.",
    "explanation": "Tách nạn nhân khỏi nguồn điện an toàn rồi mới tiến hành sơ cứu hô hấp nhân tạo, ép tim."
  },
  {
    "id": "T12_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 3: An toàn, tiết kiệm điện và năng lượng tái tạo",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nối đất bảo vệ (nối vỏ kim loại của máy giặt, bình nóng lạnh với cọc tiếp địa) có tác dụng gì?",
    "options": [
      "Khi có rò điện ra vỏ, phần lớn dòng sự cố chạy xuống đất giữ điện áp trên vỏ ở mức thấp và giúp aptomat/RCD cắt nhanh, bảo vệ người chạm phải",
      "Thay thế cho dây pha nóng",
      "Giúp máy giặt chạy nhanh hơn",
      "Giảm công suất tiêu thụ của thiết bị"
    ],
    "correctIndex": 0,
    "hint": "Rất cần thiết cho các thiết bị vỏ kim loại đặt ở nơi ẩm ướt.",
    "explanation": "Dây nối đất (thường màu vàng sọc xanh) tạo lối thoát an toàn cho dòng rò."
  },
  {
    "id": "T12_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 3: An toàn, tiết kiệm điện và năng lượng tái tạo",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một phòng có tổng công suất tải chiếu sáng và ổ cắm là P = 4,4 kW ở điện áp 220 V (cosφ = 1). Nếu dùng dây đồng có mật độ dòng cho phép J = 5 A/mm², tiết diện dây dẫn chuẩn nhỏ nhất nên chọn là:",
    "options": [
      "1,5 mm²",
      "4 mm²",
      "2,5 mm²",
      "10 mm²"
    ],
    "correctIndex": 1,
    "hint": "I = P / U = 4400 / 220 = 20 A. S ≥ I / J = 20 / 5 = 4 mm².",
    "explanation": "Tiết diện tối thiểu là 4 mm² (dây 2,5 mm² chỉ chịu được ~12,5–15 A sẽ bị quá nhiệt)."
  },
  {
    "id": "T12_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 3: An toàn, tiết kiệm điện và năng lượng tái tạo",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khoảng cách an toàn tối thiểu cần giữ khi tiếp cận khu vực dây điện cao áp (ví dụ 22 kV trở lên) bị đứt rơi xuống đất là:",
    "options": [
      "Không lại gần trong bán kính ít nhất 10 m vì có nguy cơ điện áp bước gây giật chết người",
      "Cầm gậy sắt gạt dây ra",
      "Chỉ cần đi dép vải mỏng",
      "Có thể bước bình thường tới sát dây 0,5 m"
    ],
    "correctIndex": 0,
    "hint": "Điện thế trên mặt đất giảm dần theo khoảng cách từ điểm chạm đất tạo ra 'điện áp bước' giữa hai chân.",
    "explanation": "Nếu lỡ ở gần điểm chạm đất cao áp, phải chụm hai chân nhảy lò cò ra xa ít nhất 10 m, không bước sải dài."
  },
  {
    "id": "T12_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 3: An toàn, tiết kiệm điện và năng lượng tái tạo",
    "category": "exam",
    "difficulty": "hard",
    "question": "Công tắc điện một cực điều khiển bóng đèn trong nhà bắt buộc phải mắc nối tiếp trên dây nào?",
    "options": [
      "Dây pha (dây nóng)",
      "Mắc song song với bóng đèn",
      "Dây trung tính (dây nguội)",
      "Dây nối đất"
    ],
    "correctIndex": 0,
    "hint": "Khi tắt công tắc, bóng đèn phải được cắt hoàn toàn khỏi điện áp pha 220 V.",
    "explanation": "Nếu mắc nhầm trên dây trung tính, khi tắt công tắc đui đèn vẫn còn điện áp 220 V rất nguy hiểm khi thay bóng."
  },
  {
    "id": "T12_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề 3: An toàn, tiết kiệm điện và năng lượng tái tạo",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong hệ thống điện mặt trời áp mái có lưu trữ (Hybrid), chế độ ưu tiên tiêu thụ thường được cài đặt tối ưu theo thứ tự:",
    "options": [
      "Xả cạn pin lưu trữ trước vào ban ngày",
      "Chỉ dùng điện lưới và tắt hết tấm pin",
      "Bán hết điện mặt trời rồi mua lại điện lưới giá cao",
      "Tải dùng trực tiếp điện mặt trời → Dư nạp vào pin lưu trữ → Dư nữa mới phát lên lưới (hoặc hạn chế phát ngược); thiếu thì lấy từ pin rồi mới lấy điện lưới"
    ],
    "correctIndex": 3,
    "hint": "Tự sản tự tiêu tại chỗ tối đa hóa hiệu quả kinh tế.",
    "explanation": "Tối ưu tự tiêu dùng tại chỗ giúp giảm tối đa lượng điện phải mua từ lưới vào giờ cao điểm."
  },
  {
    "id": "T12_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử tốt nghiệp THPT 2026",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong hệ thống điện quốc gia, cấp điện áp nào được quy ước là đường dây truyền tải xương sống Bắc – Nam của Việt Nam?",
    "options": [
      "500 kV",
      "380 V",
      "220 V",
      "12 V"
    ],
    "correctIndex": 0,
    "hint": "Đường dây siêu cao áp 500 kV mạch 1, 2, 3.",
    "explanation": "Đường dây 500 kV liên kết hệ thống điện cả nước từ Bắc vào Nam."
  },
  {
    "id": "T12_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử tốt nghiệp THPT 2026",
    "category": "exam",
    "difficulty": "easy",
    "question": "Linh kiện bán dẫn nào chỉ cho dòng điện đi qua theo một chiều từ Anode (A) sang Cathode (K) và phát sáng khi có dòng thuận chạy qua?",
    "options": [
      "Điện trở nhiệt",
      "Cuộn cảm",
      "Điốt phát quang (LED)",
      "Tụ hóa"
    ],
    "correctIndex": 2,
    "hint": "Light Emitting Diode.",
    "explanation": "LED vừa có tính chất chỉnh lưu một chiều của điốt, vừa phát quang hiệu suất cao."
  },
  {
    "id": "T12_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử tốt nghiệp THPT 2026",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một máy biến áp lí tưởng một pha có số vòng dây sơ cấp N₁ = 2.200 vòng, thứ cấp N₂ = 120 vòng. Khi đặt vào sơ cấp điện áp hiệu dụng U₁ = 220 V, điện áp ra U₂ bằng:",
    "options": [
      "24 V",
      "110 V",
      "6 V",
      "12 V"
    ],
    "correctIndex": 3,
    "hint": "U₁ / U₂ = N₁ / N₂.",
    "explanation": "U₂ = 220 × (120 / 2200) = 12 V."
  },
  {
    "id": "T12_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử tốt nghiệp THPT 2026",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một mạch khuếch đại đảo dùng Op-Amp có R₁ = 5 kΩ, R_ht = 25 kΩ. Nếu điện áp vào U_vào = 0,4 V thì điện áp ra U_ra bằng:",
    "options": [
      "-2,4 V",
      "-2 V",
      "2 V",
      "2,4 V"
    ],
    "correctIndex": 1,
    "hint": "K_u = -R_ht / R₁ = -25 / 5 = -5; U_ra = K_u · U_vào.",
    "explanation": "U_ra = -5 × 0,4 = -2 V."
  },
  {
    "id": "T12_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử tốt nghiệp THPT 2026",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ở một gia đình dùng hệ thống điện 1 pha 220 V, có các thiết bị bật đồng thời: 1 điều hòa 1.100 W, 1 nồi cơm 660 W và 4 đèn LED mỗi bóng 20 W (coi cosφ = 1). Tổng dòng điện chạy qua aptomat tổng là:",
    "options": [
      "4,2 A",
      "8,36 A (chọn aptomat 15 A hoặc 16 A)",
      "32 A",
      "18,4 A"
    ],
    "correctIndex": 1,
    "hint": "Tổng công suất P = 1100 + 660 + 80 = 1840 W. I = P / U = 1840 / 220.",
    "explanation": "I = 1840 / 220 ≈ 8,36 A; chọn aptomat định mức 16 A (có hệ số dự phòng khởi động)."
  },
  {
    "id": "T12_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử tốt nghiệp THPT 2026",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong mạch điều khiển chiếu sáng tự động hành lang dùng vi điều khiển, thiết bị nào đóng vai trò 'cảm biến phát hiện chuyển động của người'?",
    "options": [
      "Cảm biến pH nước",
      "Cảm biến độ mặn",
      "Cảm biến hồng ngoại thụ động (PIR)",
      "Cảm biến lưu lượng khí gas"
    ],
    "correctIndex": 2,
    "hint": "Passive Infrared Sensor phát hiện bức xạ nhiệt hồng ngoại từ cơ thể người di chuyển.",
    "explanation": "Cảm biến PIR kết hợp quang trở giúp đèn chỉ bật khi trời tối và có người đi qua."
  },
  {
    "id": "T12_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử tốt nghiệp THPT 2026",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một tải ba pha đối xứng nối HÌNH TAM GIÁC vào lưới 3 pha U_d = 380 V. Mỗi pha của tải gồm điện trở R = 30 Ω mắc nối tiếp cuộn cảm có cảm kháng X_L = 40 Ω. Tổng dòng điện dây I_d của tải bằng:",
    "options": [
      "13,16 A (≈ 7,6 × √3 A)",
      "4,4 A",
      "22,8 A",
      "7,6 A"
    ],
    "correctIndex": 0,
    "hint": "Nối tam giác: U_p = U_d = 380 V. Z_p = √(30² + 40²) = 50 Ω ⇒ I_p = 380/50 = 7,6 A ⇒ I_d = √3 · I_p.",
    "explanation": "I_d = 7,6 × 1,732 ≈ 13,16 A."
  },
  {
    "id": "T12_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử tốt nghiệp THPT 2026",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một cổng logic có bảng chân lý: ngõ ra Y = 0 khi A=0, B=0; Y = 1 khi A=0, B=1; Y = 1 khi A=1, B=0; Y = 0 khi A=1, B=1. Đây là cổng logic nào?",
    "options": [
      "Cổng NAND",
      "Cổng NOR",
      "Cổng XOR",
      "Cổng OR"
    ],
    "correctIndex": 2,
    "hint": "Ngõ ra bằng 1 khi hai ngõ vào khác nhau.",
    "explanation": "Bảng chân lý trên đúng với định nghĩa cổng XOR (A ⊕ B)."
  },
  {
    "id": "T12_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử tốt nghiệp THPT 2026",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một trang trại lắp đặt 20 tấm pin mặt trời loại 500 Wp (tổng 10 kWp). Nếu trung bình một năm nhận được 1.400 giờ nắng đỉnh chuẩn và hiệu suất toàn hệ thống là 80%, sản lượng điện thu được trong 1 năm là:",
    "options": [
      "11.200 kWh",
      "22.400 kWh",
      "14.000 kWh",
      "5.600 kWh"
    ],
    "correctIndex": 0,
    "hint": "A = 10 kW × 1.400 h × 0,8.",
    "explanation": "A = 14.000 × 0,8 = 11.200 kWh/năm."
  },
  {
    "id": "T12_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử tốt nghiệp THPT 2026",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi làm bài thi Công nghệ Công nghiệp 12 theo cấu trúc THPT mới, lưu ý quan trọng nhất ở các bài toán tính toán mạch ba pha và điện mặt trời là:",
    "options": [
      "Không cần kiểm tra đơn vị",
      "Bỏ qua hệ số công suất cosφ khi tính công suất P",
      "Phân biệt chính xác mắc Sao (U_d = √3·U_p, I_d = I_p) với mắc Tam giác (U_d = U_p, I_d = √3·I_p) và đổi đúng đơn vị kW, MW, mA, kΩ trước khi tính",
      "Luôn áp dụng U_d = U_p cho mọi cách đấu dây"
    ],
    "correctIndex": 2,
    "hint": "Sai một hệ số √3 hoặc nhầm kW/W là sai ngay đáp số.",
    "explanation": "Nắm chắc công thức mạch ba pha, linh kiện điện tử và năng lượng tái tạo giúp đạt điểm tối đa."
  }
];

export const getQuestionsByWeekTech12 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_TECH12.filter(q => q.week === num);
};

export const getFilteredQuestionsTech12 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_TECH12];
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
