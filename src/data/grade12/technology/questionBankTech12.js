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
    "topic": "Thành phần của hệ thống điện quốc gia",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hệ thống điện quốc gia bao gồm những thành phần chính nào?",
    "options": [
      "Nguồn điện, lưới điện (truyền tải và phân phối) và các hộ tiêu thụ điện",
      "Chỉ gồm đường dây tải điện và trạm biến áp",
      "Nhà máy điện, ắc quy và pin dự phòng",
      "Chỉ gồm các nhà máy điện và máy phát điện"
    ],
    "correctIndex": 0,
    "hint": "Điện đi từ nơi sản xuất, qua mạng dẫn điện, đến nơi sử dụng: hãy nêu đủ ba khâu này.",
    "explanation": "1) Hệ thống điện quốc gia là tập hợp các phần tử có liên quan chặt chẽ với nhau: nguồn điện, lưới điện và các hộ tiêu thụ điện (phụ tải).\n2) Nguồn điện gồm các nhà máy nhiệt điện, thủy điện, điện gió, điện mặt trời... Lưới điện gồm trạm biến áp và đường dây truyền tải, phân phối. Hộ tiêu thụ gồm công nghiệp, nông nghiệp, dịch vụ, sinh hoạt.\n3) Các phương án còn lại chỉ nêu được một hoặc hai khâu nên thiếu, không phải toàn bộ hệ thống."
  },
  {
    "id": "T12_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tần số lưới điện Việt Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tần số của dòng điện xoay chiều trong lưới điện quốc gia Việt Nam là bao nhiêu?",
    "options": [
      "220 Hz",
      "100 Hz",
      "60 Hz",
      "50 Hz"
    ],
    "correctIndex": 3,
    "hint": "Đây là tần số quy định cho điện sinh hoạt ở Việt Nam, ứng với chu kì 0,02 s.",
    "explanation": "Lưới điện Việt Nam dùng tần số tiêu chuẩn f = 50 Hz, tương ứng chu kì T = 1/f = 0,02 s.\n60 Hz là tần số của lưới điện Mỹ, Canada... nên dễ bị nhầm. 100 Hz là tần số gợn sóng sau chỉnh lưu toàn kì từ lưới 50 Hz, còn 220 V là điện áp chứ không phải tần số.\nMẹo nhớ: thiết bị gia dụng Việt Nam ghi 220 V - 50 Hz."
  },
  {
    "id": "T12_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Vai trò của trạm biến áp tăng áp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trạm biến áp đặt ngay cạnh nhà máy điện có nhiệm vụ chính là gì?",
    "options": [
      "Giảm điện áp để cấp cho nhà máy tự dùng",
      "Chuyển dòng điện xoay chiều thành một chiều",
      "Tăng điện áp để truyền tải điện đi xa với tổn hao nhỏ",
      "Tăng dòng điện để truyền tải được công suất lớn"
    ],
    "correctIndex": 2,
    "hint": "Công suất không đổi, điện áp tăng thì dòng điện trên đường dây thay đổi thế nào và tổn hao I²R ra sao?",
    "explanation": "1) Máy phát điện thường phát ở điện áp 6 - 22 kV, chưa đủ cao để truyền đi xa.\n2) Trạm tăng áp nâng lên 110, 220 hoặc 500 kV. Với công suất P không đổi, điện áp U tăng thì dòng I = P/U giảm, tổn hao ΔP = I²R giảm theo bình phương.\n3) Phương án 'tăng dòng điện' làm tổn hao tăng nên sai; biến áp không biến đổi xoay chiều thành một chiều (đó là việc của mạch chỉnh lưu)."
  },
  {
    "id": "T12_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Phân cấp điện áp",
    "category": "theory",
    "difficulty": "medium",
    "question": "Theo cách phân loại cấp điện áp thường dùng (hạ áp ≤ 1 kV, trung áp 1 - 35 kV, cao áp 35 - 220 kV, siêu cao áp > 220 kV), điện áp 110 kV thuộc cấp nào?",
    "options": [
      "Siêu cao áp",
      "Cao áp",
      "Hạ áp",
      "Trung áp"
    ],
    "correctIndex": 1,
    "hint": "So sánh 110 kV với các khoảng giá trị của từng cấp.",
    "explanation": "1) 110 kV nằm trong khoảng 35 kV đến 220 kV nên thuộc cấp cao áp.\n2) Trung áp là khoảng 1 - 35 kV (ví dụ lưới phân phối 22 kV). Siêu cao áp là trên 220 kV (ví dụ đường dây 500 kV). Hạ áp là từ 1 kV trở xuống (ví dụ 380/220 V trong sinh hoạt).\nLưu ý các cấp điện áp phổ biến của lưới truyền tải Việt Nam: 110 kV, 220 kV, 500 kV."
  },
  {
    "id": "T12_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Đường dây 500 kV Bắc - Nam",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đường dây tải điện 500 kV Bắc - Nam thuộc cấp điện áp nào và có vai trò gì?",
    "options": [
      "Cao áp, cấp điện trực tiếp cho hộ gia đình",
      "Siêu cao áp, liên kết các miền để truyền tải công suất lớn đi xa",
      "Hạ áp, cấp điện cho các thiết bị gia dụng",
      "Trung áp, phân phối điện trong khu dân cư"
    ],
    "correctIndex": 1,
    "hint": "500 kV lớn hơn 220 kV; đường dây này nối các miền của đất nước.",
    "explanation": "1) 500 kV lớn hơn 220 kV nên thuộc cấp siêu cao áp.\n2) Đường dây 500 kV là trục xương sống của lưới truyền tải, nối miền Bắc - Trung - Nam, giúp truyền tải công suất lớn, điều hòa nguồn điện giữa các miền và nâng cao độ tin cậy của hệ thống.\n3) Điện cấp trực tiếp cho hộ gia đình là điện hạ áp 380/220 V sau nhiều lần hạ áp, nên các phương án còn lại sai."
  },
  {
    "id": "T12_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Điện áp lưới hạ áp sinh hoạt",
    "category": "theory",
    "difficulty": "medium",
    "question": "Lưới điện hạ áp ba pha bốn dây dùng cho sinh hoạt ở Việt Nam có điện áp dây và điện áp pha lần lượt là:",
    "options": [
      "380 V và 110 V",
      "220 V và 380 V",
      "220 V và 127 V",
      "380 V và 220 V"
    ],
    "correctIndex": 3,
    "hint": "Điện áp dây luôn lớn hơn điện áp pha √3 lần.",
    "explanation": "Lưới hạ áp 0,4 kV (ba pha bốn dây) có điện áp dây Ud = 380 V, điện áp pha Up = 220 V. Kiểm tra: Ud = √3.Up = 1,732 × 220 ≈ 380 V.\nCặp '220 V và 380 V' bị đảo thứ tự nên sai; cặp 220 V - 127 V ứng với lưới cũ 220/127 V; 380 V - 110 V không thỏa Ud = √3.Up.\nGia đình dùng một pha nên lấy điện áp 220 V giữa một dây pha và dây trung tính."
  },
  {
    "id": "T12_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Nhà máy sử dụng năng lượng tái tạo",
    "category": "theory",
    "difficulty": "medium",
    "question": "Loại nhà máy điện nào sau đây KHÔNG thuộc nhóm sử dụng năng lượng tái tạo?",
    "options": [
      "Nhiệt điện đốt than",
      "Điện mặt trời",
      "Điện gió",
      "Thủy điện"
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
    "topic": "Tổn hao khi tăng điện áp truyền tải",
    "category": "application",
    "difficulty": "hard",
    "question": "Với cùng công suất truyền tải, cùng đường dây và cùng hệ số công suất, nếu nâng điện áp truyền tải lên 10 lần thì công suất hao phí trên đường dây thay đổi thế nào?",
    "options": [
      "Giảm 10 lần",
      "Giảm 1000 lần",
      "Giảm 100 lần",
      "Tăng 100 lần"
    ],
    "correctIndex": 2,
    "hint": "Công thức ΔP = P²R/(U²cos²φ): ΔP tỉ lệ với 1/U².",
    "explanation": "1) Dòng điện trên dây I = P/(U.cosφ).\n2) Hao phí ΔP = I².R = P².R/(U².cos²φ), nghĩa là ΔP tỉ lệ nghịch với U².\n3) U tăng 10 lần thì ΔP giảm 10² = 100 lần.\nNhầm lẫn thường gặp: cho rằng ΔP tỉ lệ nghịch với U (giảm 10 lần) vì quên rằng dòng điện bị bình phương trong công thức I²R."
  },
  {
    "id": "T12_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Trình tự truyền tải điện",
    "category": "theory",
    "difficulty": "hard",
    "question": "Trình tự đúng của quá trình đưa điện từ nhà máy đến hộ gia đình là:",
    "options": [
      "Nhà máy → đường dây phân phối → trạm tăng áp → đường dây truyền tải → hộ tiêu thụ",
      "Nhà máy → trạm tăng áp → đường dây truyền tải → trạm hạ áp trung gian → lưới phân phối trung áp → trạm hạ áp phân phối → hộ tiêu thụ",
      "Nhà máy → trạm hạ áp → đường dây truyền tải → trạm tăng áp → hộ tiêu thụ",
      "Nhà máy → trạm tăng áp → trạm hạ áp phân phối → đường dây truyền tải → hộ tiêu thụ"
    ],
    "correctIndex": 1,
    "hint": "Điện áp phải tăng cao trước khi đi xa, rồi hạ dần từng cấp khi đến gần nơi dùng.",
    "explanation": "Điện áp máy phát (6 - 22 kV) được trạm tăng áp nâng lên 110 - 220 - 500 kV để truyền tải đi xa. Gần nơi tiêu thụ, trạm hạ áp trung gian hạ xuống trung áp (ví dụ 22 kV) cấp cho lưới phân phối, cuối cùng trạm hạ áp phân phối (22/0,4 kV) hạ xuống 380/220 V cấp cho hộ dùng điện.\nCác thứ tự khác sai vì hạ áp trước khi truyền tải xa sẽ gây tổn hao rất lớn, hoặc đặt trạm phân phối trước đường dây truyền tải là phi logic."
  },
  {
    "id": "T12_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tính tổn hao công suất trên đường dây",
    "category": "application",
    "difficulty": "hard",
    "question": "Truyền tải điện một pha công suất 10 MW (cosφ = 1) bằng đường dây có điện trở tổng cộng 4 Ω ở điện áp 100 kV. Công suất hao phí trên đường dây là:",
    "options": [
      "4 kW",
      "40 kW",
      "4 MW",
      "400 kW"
    ],
    "correctIndex": 1,
    "hint": "Tính I = P/U trước, sau đó ΔP = I²R.",
    "explanation": "1) Dòng điện: I = P/U = 10 × 10⁶ / (100 × 10³) = 100 A.\n2) Hao phí: ΔP = I².R = 100² × 4 = 40 000 W = 40 kW.\n3) Tỉ lệ hao phí = 40 kW / 10 000 kW = 0,4%.\nNếu nhầm điện áp là 10 kV thì I = 1000 A, ΔP = 4 MW; nếu nhầm đơn vị sẽ ra 4 kW hoặc 400 kW. Luôn đổi MW, kV về W, V trước khi tính."
  },
  {
    "id": "T12_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị hiệu dụng của điện áp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi nói điện áp ở ổ cắm điện gia đình là 220 V, đó là giá trị nào của điện áp xoay chiều?",
    "options": [
      "Giá trị cực đại",
      "Giá trị tức thời",
      "Giá trị hiệu dụng",
      "Giá trị trung bình trong một chu kì"
    ],
    "correctIndex": 2,
    "hint": "Các thiết bị đo và nhãn thiết bị đều dùng giá trị tương đương với dòng một chiều về tác dụng nhiệt.",
    "explanation": "Giá trị hiệu dụng là giá trị của dòng (hoặc điện áp) một chiều gây ra cùng tác dụng nhiệt như dòng xoay chiều. Vôn kế, ampe kế xoay chiều và nhãn thiết bị đều thể hiện giá trị hiệu dụng.\nGiá trị cực đại của lưới 220 V là 220√2 ≈ 311 V. Giá trị trung bình trong một chu kì của dòng điện xoay chiều hình sin bằng 0, nên không dùng để mô tả.\nVì vậy 220 V là giá trị hiệu dụng."
  },
  {
    "id": "T12_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chu kì của dòng điện xoay chiều",
    "category": "application",
    "difficulty": "easy",
    "question": "Dòng điện xoay chiều tần số 50 Hz có chu kì bằng bao nhiêu?",
    "options": [
      "0,02 s",
      "0,2 s",
      "0,05 s",
      "50 s"
    ],
    "correctIndex": 0,
    "hint": "Chu kì và tần số là hai đại lượng nghịch đảo của nhau: T = 1/f.",
    "explanation": "1) Công thức: T = 1/f.\n2) Thay số: T = 1/50 = 0,02 s = 20 ms.\nNhư vậy trong mỗi giây dòng điện lặp lại 50 chu kì, mỗi chu kì đổi chiều 2 lần nên có 100 lần đổi chiều trong 1 giây. Đáp án 0,2 s sai do chia nhầm 1/5; 0,05 s sai do nhầm 1/20; 50 s là giá trị của tần số, không phải chu kì."
  },
  {
    "id": "T12_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Giá trị cực đại của điện áp",
    "category": "application",
    "difficulty": "easy",
    "question": "Điện áp hiệu dụng của lưới điện là 220 V thì giá trị cực đại (biên độ) của điện áp xấp xỉ bằng:",
    "options": [
      "220 V",
      "311 V",
      "440 V",
      "155 V"
    ],
    "correctIndex": 1,
    "hint": "Với đại lượng hình sin: giá trị cực đại = giá trị hiệu dụng × √2.",
    "explanation": "1) Công thức: U₀ = U√2.\n2) Thay số: U₀ = 220 × 1,414 ≈ 311 V.\nPhương án 155 V là kết quả khi chia cho √2 (U/√2 = 155,6) - sai chiều tính. 440 V là gấp đôi, vô căn cứ. 220 V là giá trị hiệu dụng chứ không phải cực đại.\nNhờ vậy tụ điện dùng trong mạch 220 V phải chịu điện áp tối thiểu hơn 311 V."
  },
  {
    "id": "T12_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đọc biểu thức điện áp tức thời",
    "category": "application",
    "difficulty": "medium",
    "question": "Điện áp tức thời hai đầu một đoạn mạch là u = 311cos(100πt) V. Tần số của điện áp này là:",
    "options": [
      "100 Hz",
      "100π Hz",
      "50 Hz",
      "311 Hz"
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
    "topic": "Công suất của tải thuần trở",
    "category": "application",
    "difficulty": "medium",
    "question": "Bàn là điện (tải thuần trở) khi làm việc ở điện áp 220 V có dòng điện 5 A. Công suất tiêu thụ của bàn là bằng:",
    "options": [
      "44 W",
      "1100 var",
      "1100 W",
      "220 W"
    ],
    "correctIndex": 2,
    "hint": "Tải thuần trở có cosφ = 1, P = U.I.cosφ.",
    "explanation": "1) Tải thuần trở nên u và i cùng pha, cosφ = 1.\n2) Công thức: P = U.I.cosφ = 220 × 5 × 1 = 1100 W.\n3) Phương án 44 W là kết quả U/I = 44 (đó là điện trở 44 Ω chứ không phải công suất). 220 W là giá trị điện áp. Công suất của bàn là là công suất tác dụng (đơn vị W), không phải công suất phản kháng."
  },
  {
    "id": "T12_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Công suất phản kháng",
    "category": "application",
    "difficulty": "medium",
    "question": "Một động cơ điện một pha làm việc ở 220 V, 5 A, hệ số công suất cosφ = 0,8. Công suất phản kháng Q của động cơ là:",
    "options": [
      "1100 var",
      "660 var",
      "550 var",
      "880 var"
    ],
    "correctIndex": 1,
    "hint": "Q = U.I.sinφ với sinφ = √(1 - cos²φ).",
    "explanation": "1) Công suất biểu kiến: S = U.I = 220 × 5 = 1100 VA.\n2) cosφ = 0,8 nên sinφ = √(1 - 0,64) = 0,6.\n3) Q = U.I.sinφ = 1100 × 0,6 = 660 var.\nKiểm tra: S² = P² + Q² → P = 1100 × 0,8 = 880 W; 880² + 660² = 774400 + 435600 = 1 210 000 = 1100². Đáp án 880 là công suất tác dụng P; 1100 là S."
  },
  {
    "id": "T12_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Đơn vị các loại công suất",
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
    "topic": "Tính dòng điện theo hệ số công suất",
    "category": "application",
    "difficulty": "hard",
    "question": "Một tải một pha có công suất tác dụng 2,2 kW, hệ số công suất cosφ = 0,8, nối vào điện áp 220 V. Dòng điện chạy qua tải là:",
    "options": [
      "10 A",
      "8 A",
      "15,6 A",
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
    "topic": "Nâng cao hệ số công suất",
    "category": "application",
    "difficulty": "hard",
    "question": "Một tải có công suất tác dụng P và điện áp U không đổi. Khi nâng hệ số công suất từ 0,7 lên 0,95 thì dòng điện chạy trên đường dây giảm khoảng bao nhiêu phần trăm?",
    "options": [
      "Khoảng 5%",
      "Khoảng 36%",
      "Khoảng 70%",
      "Khoảng 26%"
    ],
    "correctIndex": 3,
    "hint": "I = P/(U.cosφ), nên I₂/I₁ = cosφ₁/cosφ₂.",
    "explanation": "1) Với P, U không đổi: I = P/(U.cosφ).\n2) Tỉ số: I₂/I₁ = cosφ₁/cosφ₂ = 0,7/0,95 ≈ 0,737.\n3) Dòng điện giảm 1 - 0,737 ≈ 0,263 = 26,3%.\nÝ nghĩa: nâng cosφ (bằng tụ bù) giúp giảm dòng, giảm tổn hao I²R (giảm 1 - 0,737² ≈ 46%) và sụt áp trên đường dây. Đáp án 36% sai vì lấy (0,95 - 0,7)/0,7 = 35,7% - đó là mức tăng của cosφ, không phải mức giảm của dòng điện."
  },
  {
    "id": "T12_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Số chỉ của ampe kế xoay chiều",
    "category": "application",
    "difficulty": "hard",
    "question": "Dòng điện chạy qua một tải có biểu thức i = 5√2.cos(100πt - π/6) A. Số chỉ của ampe kế xoay chiều mắc nối tiếp với tải là:",
    "options": [
      "10 A",
      "2,5 A",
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
    "topic": "Nguồn điện ba pha",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguồn điện xoay chiều ba pha đối xứng gồm ba suất điện động có đặc điểm nào sau đây?",
    "options": [
      "Cùng tần số, biên độ khác nhau, lệch pha 90°",
      "Cùng biên độ, cùng tần số, cùng pha",
      "Cùng biên độ, tần số khác nhau, lệch pha 120°",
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
    "topic": "Điện áp pha và điện áp dây",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong mạng điện ba pha bốn dây 380/220 V, điện áp giữa một dây pha và dây trung tính là:",
    "options": [
      "380 V (điện áp dây)",
      "660 V",
      "220 V (điện áp pha)",
      "110 V"
    ],
    "correctIndex": 2,
    "hint": "Điện áp giữa dây pha và dây trung tính gọi là điện áp pha.",
    "explanation": "Điện áp giữa một dây pha và dây trung tính là điện áp pha Up = 220 V. Điện áp giữa hai dây pha là điện áp dây Ud = 380 V.\nKiểm tra: Ud = √3.Up = 1,732 × 220 ≈ 380 V.\nĐó là lí do các thiết bị 220 V gia đình cắm vào một dây pha và dây trung tính, còn động cơ 380 V cần cấp ba dây pha."
  },
  {
    "id": "T12_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Quan hệ điện áp khi nối sao",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi nguồn hoặc tải ba pha đối xứng nối hình sao, quan hệ giữa điện áp dây Ud và điện áp pha Up là:",
    "options": [
      "Ud = 3.Up",
      "Ud = √3.Up",
      "Ud = Up",
      "Ud = Up/√3"
    ],
    "correctIndex": 1,
    "hint": "Điện áp dây là hiệu của hai điện áp pha lệch nhau 120°.",
    "explanation": "Điện áp dây là hiệu hai điện áp pha lệch pha 120°: U_AB = U_A - U_B. Biên độ của hiệu hai vectơ cùng độ lớn Up hợp góc 120° là 2.Up.cos30° = √3.Up.\nVậy khi nối sao: Ud = √3.Up còn dòng điện dây bằng dòng điện pha (Id = Ip).\nNhầm 'Ud = Up' là đặc điểm của cách nối tam giác."
  },
  {
    "id": "T12_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Tính điện áp dây từ điện áp pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Một nguồn ba pha nối hình sao có điện áp pha 127 V. Điện áp dây của nguồn xấp xỉ là:",
    "options": [
      "220 V",
      "381 V",
      "127 V",
      "73 V"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng Ud = √3.Up cho nối sao.",
    "explanation": "1) Công thức: Ud = √3.Up.\n2) Thay số: Ud = 1,732 × 127 ≈ 220 V.\nĐây là lưới điện 220/127 V trước đây. Đáp án 73 V sai do chia cho √3 (127/√3 = 73,3). 381 V = 3 × 127, sai do lấy hệ số 3 thay cho √3. 127 V là điện áp pha.\nMẹo nhớ: nối sao thì điện áp dây lớn hơn điện áp pha √3 ≈ 1,73 lần, vì vậy kết quả luôn lớn hơn số đã cho. Kiểm tra nhanh: 127 × 1,73 ≈ 220 nên đáp án nhỏ hơn 127 V (như 73 V) chắc chắn sai."
  },
  {
    "id": "T12_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Dòng điện tải nối sao",
    "category": "application",
    "difficulty": "medium",
    "question": "Ba điện trở thuần giống nhau, mỗi điện trở 22 Ω, nối hình sao vào mạng ba pha 380/220 V. Dòng điện chạy trong mỗi dây pha là:",
    "options": [
      "17,3 A",
      "10 A",
      "30 A",
      "5,77 A"
    ],
    "correctIndex": 1,
    "hint": "Mỗi điện trở chịu điện áp pha 220 V; nối sao thì Id = Ip.",
    "explanation": "1) Tải nối sao: mỗi pha chịu Up = 220 V.\n2) Dòng pha: Ip = Up/R = 220/22 = 10 A.\n3) Nối sao nên dòng dây Id = Ip = 10 A.\nNếu nhầm mỗi pha chịu 380 V thì I = 380/22 = 17,3 A; nếu chia cho √3 sẽ ra 5,77 A. Cả hai đều do áp dụng sai quan hệ của nối sao."
  },
  {
    "id": "T12_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Công suất tải điện trở nối sao",
    "category": "application",
    "difficulty": "medium",
    "question": "Ba điện trở mỗi cái 44 Ω nối hình sao vào mạng ba pha có điện áp dây 380 V (điện áp pha 220 V). Tổng công suất tiêu thụ là:",
    "options": [
      "1100 W",
      "≈ 1,9 kW",
      "≈ 9,8 kW",
      "3300 W"
    ],
    "correctIndex": 3,
    "hint": "Tính công suất một pha P = Up²/R rồi nhân 3.",
    "explanation": "1) Dòng pha: Ip = Up/R = 220/44 = 5 A.\n2) Công suất một pha: P₁ = Ip².R = 5² × 44 = 1100 W.\n3) Tổng công suất: P = 3 × 1100 = 3300 W = 3,3 kW.\nĐáp án 1100 W chỉ là một pha; 9,8 kW là kết quả khi cho mỗi điện trở chịu 380 V (3 × 380²/44 ≈ 9845 W), tức nhầm sang cách đấu tam giác; 1,9 kW có được khi chia 3300 W cho √3 một cách vô căn cứ."
  },
  {
    "id": "T12_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Dòng trong dây trung tính",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi tải ba pha nối hình sao là đối xứng (ba tải giống hệt nhau), dòng điện chạy trong dây trung tính có giá trị:",
    "options": [
      "Bằng 0",
      "Bằng 3 lần dòng điện một pha",
      "Bằng √3 lần dòng điện một pha",
      "Bằng dòng điện một pha"
    ],
    "correctIndex": 0,
    "hint": "Tổng ba dòng điện hình sin cùng biên độ, lệch pha 120° bằng bao nhiêu?",
    "explanation": "Dòng trong dây trung tính là tổng vectơ I_N = I_A + I_B + I_C. Với tải đối xứng, ba dòng cùng độ lớn, lệch 120° nên tổng bằng 0.\nVì vậy ở tải đối xứng (như động cơ ba pha) có thể bỏ dây trung tính (nối sao ba dây). Khi tải không đối xứng, tổng khác 0 nên cần dây trung tính để giữ điện áp pha ổn định."
  },
  {
    "id": "T12_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Pha của điện áp dây",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Với nguồn ba pha đối xứng thứ tự pha A - B - C nối sao, điện áp dây U_AB so với điện áp pha U_A có đặc điểm nào?",
    "options": [
      "Có độ lớn √3.Up và chậm pha 30° so với U_A",
      "Có độ lớn √3.Up và sớm pha 30° so với U_A",
      "Có độ lớn 3.Up và cùng pha với U_A",
      "Có độ lớn Up và sớm pha 120° so với U_A"
    ],
    "correctIndex": 1,
    "hint": "U_AB = U_A - U_B, trong đó U_B chậm pha 120° so với U_A.",
    "explanation": "1) U_AB = U_A - U_B với U_B chậm pha 120° so với U_A.\n2) Vẽ vectơ: hiệu của hai vectơ cùng độ lớn Up, lệch 120°, cho độ lớn 2.Up.cos30° = √3.Up.\n3) Vectơ hiệu này nằm lệch về phía U_A một góc 30°, tức U_AB sớm pha 30° so với U_A.\nCác điện áp dây cũng lệch nhau 120° và sớm pha 30° so với điện áp pha tương ứng."
  },
  {
    "id": "T12_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Chọn cách đấu động cơ",
    "category": "application",
    "difficulty": "hard",
    "question": "Một động cơ ba pha có ba cuộn dây, mỗi cuộn dây có điện áp định mức 220 V. Để động cơ làm việc bình thường với mạng ba pha 380/220 V (Ud = 380 V) thì phải đấu:",
    "options": [
      "Chỉ cần nối một cuộn vào một pha",
      "Hình tam giác (Δ)",
      "Hình sao (Y)",
      "Hình tam giác hoặc hình sao đều được"
    ],
    "correctIndex": 2,
    "hint": "Cuộn dây chỉ được chịu điện áp bằng điện áp định mức 220 V của nó.",
    "explanation": "1) Nối sao: mỗi cuộn chịu điện áp pha Up = Ud/√3 = 380/√3 = 220 V đúng bằng định mức, động cơ làm việc bình thường.\n2) Nối tam giác: mỗi cuộn chịu điện áp dây 380 V, vượt định mức 220 V → dòng điện quá lớn, cháy cuộn dây.\n3) Quy tắc: điện áp định mức của cuộn dây bằng điện áp pha thì đấu sao; bằng điện áp dây thì đấu tam giác."
  },
  {
    "id": "T12_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Công suất tải RL nối sao",
    "category": "application",
    "difficulty": "hard",
    "question": "Ba tải giống nhau, mỗi tải gồm R = 6 Ω nối tiếp với cảm kháng X_L = 8 Ω, nối hình sao vào mạng ba pha có điện áp pha 220 V. Công suất tác dụng của cả mạch ba pha là:",
    "options": [
      "2,9 kW",
      "8,7 kW",
      "14,5 kW",
      "5,2 kW"
    ],
    "correctIndex": 1,
    "hint": "Tính tổng trở Z = √(R² + X²), dòng Ip = Up/Z, rồi P = 3.Ip².R.",
    "explanation": "1) Tổng trở mỗi pha: Z = √(6² + 8²) = 10 Ω.\n2) Dòng pha: Ip = Up/Z = 220/10 = 22 A (cosφ = R/Z = 0,6).\n3) Công suất: P = 3.Ip².R = 3 × 22² × 6 = 3 × 484 × 6 = 8712 W ≈ 8,7 kW.\nĐáp án 14,5 kW là công suất biểu kiến S = 3 × 220 × 22 = 14 520 VA (quên cosφ). 5,2 kW nhân thêm cosφ lần nữa. 2,9 kW chỉ là công suất của một pha."
  },
  {
    "id": "T12_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Điện áp khi nối tam giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi tải ba pha đối xứng nối hình tam giác, quan hệ giữa điện áp dây Ud và điện áp pha Up là:",
    "options": [
      "Ud = √3.Up",
      "Ud = 3.Up",
      "Ud = Up/√3",
      "Ud = Up"
    ],
    "correctIndex": 3,
    "hint": "Mỗi pha tải được nối trực tiếp giữa hai dây pha.",
    "explanation": "Trong cách nối tam giác, mỗi pha của tải được nối trực tiếp vào hai dây pha của nguồn nên điện áp đặt lên mỗi pha tải chính là điện áp dây: Ud = Up.\nNgược lại, dòng điện dây lớn hơn dòng điện pha √3 lần. Hệ thức Ud = √3.Up chỉ đúng với cách nối sao, nên đây là chỗ học sinh hay nhầm giữa hai cách nối."
  },
  {
    "id": "T12_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Dòng điện khi nối tam giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi tải ba pha đối xứng nối hình tam giác, quan hệ giữa dòng điện dây Id và dòng điện pha Ip là:",
    "options": [
      "Id = Ip",
      "Id = √3.Ip",
      "Id = 3.Ip",
      "Id = Ip/√3"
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
    "topic": "Công thức công suất ba pha",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công suất tác dụng của mạch điện ba pha đối xứng được tính theo điện áp dây Ud và dòng điện dây Id bằng công thức:",
    "options": [
      "P = √3.Ud.Id.sinφ",
      "P = √3.Ud.Id.cosφ",
      "P = Ud.Id.cosφ",
      "P = 3.Ud.Id.cosφ"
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
    "topic": "Dòng dây khi nối tam giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Ba điện trở giống nhau, mỗi điện trở 38 Ω, nối hình tam giác vào mạng ba pha có điện áp dây 380 V. Dòng điện dây xấp xỉ là:",
    "options": [
      "5,8 A",
      "17,3 A",
      "10 A",
      "30 A"
    ],
    "correctIndex": 1,
    "hint": "Tính dòng pha Ip = Up/R với Up = Ud, rồi Id = √3.Ip.",
    "explanation": "1) Nối tam giác: điện áp mỗi pha Up = Ud = 380 V.\n2) Dòng pha: Ip = Up/R = 380/38 = 10 A.\n3) Dòng dây: Id = √3.Ip = 1,732 × 10 ≈ 17,3 A.\nĐáp án 10 A là dòng pha (không đổi sang dòng dây); 5,8 A sai do chia cho √3; 30 A sai do nhân 3.\nMẹo nhớ: tam giác thì dòng dây lớn hơn dòng pha √3 lần nên đáp án phải lớn hơn 10 A. Nếu tính ra số nhỏ hơn dòng pha (như 5,8 A) thì đã áp dụng nhầm công thức của cách nối sao."
  },
  {
    "id": "T12_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "So sánh công suất sao và tam giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Ba điện trở giống nhau lần lượt đấu hình sao rồi đấu hình tam giác vào cùng một mạng ba pha. Công suất tiêu thụ khi đấu tam giác so với khi đấu sao là:",
    "options": [
      "Lớn gấp 3 lần",
      "Bằng nhau",
      "Nhỏ hơn 3 lần",
      "Lớn gấp √3 lần"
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
    "topic": "Công suất lò điện ba pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Lò điện ba pha gồm ba điện trở R = 20 Ω nối hình tam giác vào mạng ba pha có điện áp dây 380 V. Công suất của lò xấp xỉ là:",
    "options": [
      "37,5 kW",
      "12,5 kW",
      "7,2 kW",
      "21,7 kW"
    ],
    "correctIndex": 3,
    "hint": "Mỗi điện trở chịu 380 V: P = 3.Ud²/R.",
    "explanation": "1) Mỗi điện trở chịu điện áp dây Ud = 380 V, dòng pha Ip = 380/20 = 19 A.\n2) Công suất: P = 3.Ip².R = 3 × 19² × 20 = 3 × 361 × 20 = 21 660 W ≈ 21,7 kW.\nĐáp án 7,2 kW là công suất khi đấu hình sao (Ud²/R = 380²/20 = 7220 W, chỉ bằng 1/3 so với đấu tam giác; cũng chính là công suất của một điện trở trong mạch tam giác); 12,5 kW do chia kết quả đúng cho √3 một cách vô căn cứ; 37,5 kW do nhân thêm √3 vào kết quả đúng.\nKiểm tra bằng công thức khác: P = Ud²/R × 3 = 3 × 380²/20 = 21 660 W, trùng khớp."
  },
  {
    "id": "T12_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Công suất động cơ ba pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Động cơ ba pha nhận từ lưới điện áp dây 380 V, dòng điện dây 15 A, hệ số công suất cosφ = 0,8. Công suất điện động cơ tiêu thụ xấp xỉ là:",
    "options": [
      "4,6 kW",
      "9,9 kW",
      "7,9 kW",
      "13,7 kW"
    ],
    "correctIndex": 2,
    "hint": "P = √3.Ud.Id.cosφ với √3 ≈ 1,732.",
    "explanation": "1) Công thức: P = √3.Ud.Id.cosφ.\n2) Thay số: P = 1,732 × 380 × 15 × 0,8 ≈ 7898 W ≈ 7,9 kW.\nĐáp án 4,6 kW do quên √3 (380 × 15 × 0,8 = 4560 W). 9,9 kW do quên cosφ (√3 × 380 × 15 = 9873 VA, đó là công suất biểu kiến S). 13,7 kW do dùng hệ số 3 thay cho √3."
  },
  {
    "id": "T12_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Tính dòng điện dây của động cơ",
    "category": "application",
    "difficulty": "hard",
    "question": "Động cơ ba pha công suất điện tiêu thụ 11 kW, cosφ = 0,85, làm việc ở điện áp dây 380 V. Dòng điện dây xấp xỉ là:",
    "options": [
      "34,1 A",
      "16,7 A",
      "19,7 A",
      "11,4 A"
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
    "topic": "Công suất tải RL nối tam giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ba cuộn dây giống nhau, mỗi cuộn có R = 8 Ω nối tiếp X_L = 6 Ω, nối hình tam giác vào mạng ba pha có điện áp dây 380 V. Công suất tác dụng của mạch ba pha xấp xỉ là:",
    "options": [
      "43,3 kW",
      "11,6 kW",
      "34,7 kW",
      "26,0 kW"
    ],
    "correctIndex": 2,
    "hint": "Tính Z, Ip = Ud/Z, cosφ = R/Z rồi P = 3.Ip².R.",
    "explanation": "1) Tổng trở mỗi pha: Z = √(8² + 6²) = 10 Ω; cosφ = R/Z = 0,8.\n2) Nối tam giác: Up = Ud = 380 V nên Ip = 380/10 = 38 A.\n3) P = 3.Ip².R = 3 × 38² × 8 = 3 × 1444 × 8 = 34 656 W ≈ 34,7 kW.\nĐáp án 43,3 kW là S = 3 × 380 × 38 (quên cosφ); 26,0 kW do nhầm dùng sinφ = 0,6; 11,6 kW là công suất khi đấu sao (bằng 1/3)."
  },
  {
    "id": "T12_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyển từ tam giác sang sao",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Động cơ ba pha đang đấu tam giác, nếu chuyển sang đấu sao rồi nối vào cùng lưới thì (so với khi đấu tam giác) dòng điện dây và công suất của động cơ thay đổi thế nào?",
    "options": [
      "Cả dòng điện dây và công suất đều giảm √3 lần",
      "Dòng điện dây không đổi, công suất giảm 3 lần",
      "Dòng điện dây giảm 3 lần, công suất không đổi",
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
    "topic": "Mạng ba pha bốn dây",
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
    "topic": "Vai trò dây trung tính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vai trò chính của dây trung tính trong mạng ba pha bốn dây khi tải không đối xứng là gì?",
    "options": [
      "Làm tăng điện áp dây lên √3 lần",
      "Làm cho dòng điện ở ba pha luôn bằng nhau",
      "Thay dây nối đất bảo vệ cho thiết bị",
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
    "topic": "Đấu thiết bị một pha",
    "category": "application",
    "difficulty": "easy",
    "question": "Một quạt điện 220 V một pha muốn hoạt động bình thường trong mạng ba pha bốn dây 380/220 V thì phải được nối giữa:",
    "options": [
      "Hai dây trung tính",
      "Hai dây pha bất kì",
      "Một dây pha và dây trung tính",
      "Ba dây pha"
    ],
    "correctIndex": 2,
    "hint": "Điện áp cần có giữa hai đầu thiết bị là 220 V.",
    "explanation": "Thiết bị một pha 220 V cần điện áp 220 V = điện áp pha, tức nối giữa một dây pha và dây trung tính.\nNếu nối giữa hai dây pha, điện áp đặt lên thiết bị là 380 V, vượt định mức và sẽ làm cháy thiết bị. Ba dây pha dành cho tải ba pha; dây trung tính chỉ có một nên không thể nối 'hai dây trung tính'."
  },
  {
    "id": "T12_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Dòng điện từng pha khi tải không đối xứng",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạng ba pha bốn dây 380/220 V cấp điện cho ba điện trở nối sao: R_A = 22 Ω, R_B = 44 Ω, R_C = 11 Ω. Dòng điện chạy qua pha C là:",
    "options": [
      "34,6 A",
      "10 A",
      "5 A",
      "20 A"
    ],
    "correctIndex": 3,
    "hint": "Mỗi pha chịu điện áp pha 220 V nhờ dây trung tính: I = Up/R.",
    "explanation": "1) Có dây trung tính nên điện áp mỗi pha tải đều là Up = 220 V.\n2) Pha C: I_C = 220/11 = 20 A. (Tương tự I_A = 220/22 = 10 A, I_B = 220/44 = 5 A.)\nĐáp án 10 A và 5 A là dòng pha A và B. 34,6 A = 380/11 sai do dùng điện áp dây 380 V thay cho điện áp pha."
  },
  {
    "id": "T12_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Tổng công suất tải không đối xứng",
    "category": "application",
    "difficulty": "medium",
    "question": "Với ba điện trở nối sao R_A = 22 Ω, R_B = 44 Ω, R_C = 11 Ω cắm vào mạng ba pha bốn dây 380/220 V (điện áp pha 220 V), tổng công suất tác dụng là:",
    "options": [
      "7,7 kW",
      "12,7 kW",
      "23,1 kW",
      "3,3 kW"
    ],
    "correctIndex": 0,
    "hint": "Cộng công suất từng pha: P = Up²/R cho mỗi pha.",
    "explanation": "1) P_A = 220²/22 = 2200 W; P_B = 220²/44 = 1100 W; P_C = 220²/11 = 4400 W.\n2) Tổng: P = 2200 + 1100 + 4400 = 7700 W = 7,7 kW.\nVới tải không đối xứng không dùng công thức √3.Ud.Id.cosφ (chỉ đúng khi đối xứng) mà phải cộng công suất từng pha. Đáp án 23,1 kW = 3 × 7,7 kW do nhân thêm 3, còn 3,3 kW là kết quả của tải đối xứng 44 Ω."
  },
  {
    "id": "T12_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Nguy cơ khi đứt dây trung tính",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong mạng ba pha bốn dây cấp điện cho các tải một pha không đều, nếu dây trung tính bị đứt thì hậu quả nào sau đây có thể xảy ra?",
    "options": [
      "Điện áp ở mọi pha đều tăng lên 380 V",
      "Điện áp ở mọi pha đều giảm đúng bằng 0",
      "Không có thay đổi nào vì dòng điện vẫn cân bằng",
      "Điện áp trên các pha lệch nhau, pha tải nhẹ bị tăng áp có thể làm cháy thiết bị"
    ],
    "correctIndex": 3,
    "hint": "Điểm trung tính của tải không còn được giữ cố định điện thế bằng điểm trung tính của nguồn.",
    "explanation": "Khi đứt dây trung tính, tải nối sao chỉ còn ba dây pha. Điểm trung tính của tải 'trôi' điện thế, điện áp ở các pha trở nên lệch nhau: pha có tải nhỏ (điện trở lớn) bị đặt điện áp cao hơn 220 V, có thể tới gần 380 V, làm cháy thiết bị 220 V; pha tải lớn bị điện áp thấp.\nVì thế không đặt cầu chì hoặc cầu dao một cực trên dây trung tính."
  },
  {
    "id": "T12_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phân bố tải vào các pha",
    "category": "theory",
    "difficulty": "hard",
    "question": "Khi lắp đặt điện cho một tòa nhà dùng mạng ba pha bốn dây, việc chia các tải một pha sao cho công suất ở ba pha xấp xỉ bằng nhau nhằm mục đích chính nào?",
    "options": [
      "Giảm dòng điện trong dây trung tính và sụt áp, tránh quá tải một pha",
      "Tăng tần số của lưới điện",
      "Giúp thiết bị không cần nối đất",
      "Tăng điện áp dây lên trên 380 V"
    ],
    "correctIndex": 0,
    "hint": "Dòng trung tính bằng tổng vectơ ba dòng pha: khi ba dòng bằng nhau thì tổng này thay đổi thế nào?",
    "explanation": "Khi tải ba pha cân bằng, ba dòng pha cùng độ lớn, lệch 120° nên tổng vectơ (dòng trung tính) gần bằng 0. Nhờ đó tránh quá tải một pha, giảm sụt áp, giảm tổn hao và dây trung tính không bị nóng.\nChia tải đều không làm đổi điện áp dây hay tần số, và hoàn toàn không thay thế được việc nối đất an toàn cho thiết bị."
  },
  {
    "id": "T12_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Dòng trung tính khi hai pha tải bằng nhau",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mạng ba pha bốn dây 380/220 V có tải thuần trở: pha A và pha B mỗi pha 10 A, pha C không tải (0 A). Độ lớn dòng điện trong dây trung tính là:",
    "options": [
      "20 A",
      "10 A",
      "0 A",
      "17,3 A"
    ],
    "correctIndex": 1,
    "hint": "Dòng trung tính là tổng vectơ của hai dòng lệch pha 120° và có cùng độ lớn.",
    "explanation": "1) Dòng trung tính I_N = I_A + I_B + I_C (vectơ), với I_C = 0.\n2) Hai vectơ cùng độ lớn 10 A hợp góc 120°, độ lớn tổng = 2 × 10 × cos(60°) = 10 A.\n3) Vậy I_N = 10 A.\nĐáp án 20 A do cộng số học (coi hai dòng cùng pha), 17,3 A do nhầm tính √3, 0 A chỉ đúng khi cả ba pha cân bằng."
  },
  {
    "id": "T12_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Dòng trung tính khi tải lệch",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mạng ba pha bốn dây có tải thuần trở: I_A = 10 A, I_B = 10 A, I_C = 25 A. Độ lớn dòng điện trong dây trung tính là:",
    "options": [
      "5 A",
      "25 A",
      "15 A",
      "45 A"
    ],
    "correctIndex": 2,
    "hint": "Tách I_C = 10 A + 15 A: phần 10 A cùng với I_A và I_B tạo thành bộ ba cân bằng.",
    "explanation": "1) Tách I_C = 10 + 15 (A). Ba dòng 10 A của ba pha lập thành hệ cân bằng nên tổng vectơ bằng 0.\n2) Phần còn lại là 15 A chạy ở pha C, nên dòng trung tính có độ lớn 15 A.\nĐáp án 45 A là tổng số học 10 + 10 + 25 (sai vì bỏ qua góc lệch pha 120°); 25 A là dòng pha C; 5 A là kết quả sai khi lấy 25 - 10 - 10."
  },
  {
    "id": "T12_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Phân tải cân bằng ba pha",
    "category": "application",
    "difficulty": "hard",
    "question": "Một ngôi nhà có 6 tải một pha có công suất 4 kW, 3 kW, 3 kW, 2 kW, 2 kW, 1 kW (tổng 15 kW) cần chia vào ba pha. Cách chia nào cân bằng nhất?",
    "options": [
      "Pha 1: 4 + 1 kW; pha 2: 3 + 2 kW; pha 3: 3 + 2 kW",
      "Pha 1: 4 + 3 + 3 kW; pha 2: 2 + 2 kW; pha 3: 1 kW",
      "Pha 1: 4 + 2 kW; pha 2: 3 + 2 kW; pha 3: 3 + 1 kW",
      "Pha 1: 4 + 3 kW; pha 2: 3 + 2 kW; pha 3: 2 + 1 kW"
    ],
    "correctIndex": 0,
    "hint": "Mục tiêu: mỗi pha xấp xỉ 15/3 = 5 kW.",
    "explanation": "1) Tổng 15 kW chia cho 3 pha, lí tưởng mỗi pha 5 kW.\n2) Phương án đúng: 4 + 1 = 5 kW; 3 + 2 = 5 kW; 3 + 2 = 5 kW, ba pha bằng nhau tuyệt đối.\n3) Các phương án khác: (7; 5; 3), (10; 4; 1) và (6; 5; 4) đều lệch, trong đó (10; 4; 1) là tệ nhất.\nCân bằng tải làm dòng trung tính gần 0 và tránh quá tải từng pha."
  },
  {
    "id": "T12_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Cấu tạo máy biến áp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Máy biến áp một pha có cấu tạo cơ bản gồm các bộ phận nào?",
    "options": [
      "Hai điện cực và chất điện phân",
      "Lõi thép ghép từ các lá thép kĩ thuật điện và hai cuộn dây (sơ cấp, thứ cấp)",
      "Một rôto lồng sóc và một stato",
      "Một thanh nam châm vĩnh cửu và một cuộn dây"
    ],
    "correctIndex": 1,
    "hint": "Máy biến áp không có bộ phận chuyển động, chỉ gồm mạch từ và các cuộn dây.",
    "explanation": "Máy biến áp một pha gồm lõi thép (ghép từ các lá thép kĩ thuật điện mỏng, cách điện với nhau để giảm dòng điện xoáy Fu-cô) và hai cuộn dây quấn trên lõi: cuộn sơ cấp nối nguồn, cuộn thứ cấp nối tải.\nRôto, stato là cấu tạo của động cơ; điện cực và chất điện phân là cấu tạo của pin, ắc quy."
  },
  {
    "id": "T12_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nguyên lí làm việc của máy biến áp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Máy biến áp hoạt động dựa trên hiện tượng nào và chỉ làm việc được với loại dòng điện nào?",
    "options": [
      "Cảm ứng điện từ; dòng điện xoay chiều",
      "Hiện tượng quang điện; một chiều",
      "Cảm ứng điện từ; dòng điện một chiều",
      "Tác dụng nhiệt của dòng điện; xoay chiều"
    ],
    "correctIndex": 0,
    "hint": "Cần từ thông biến thiên trong lõi thép để sinh suất điện động trong cuộn thứ cấp.",
    "explanation": "Dòng điện xoay chiều ở cuộn sơ cấp tạo từ thông biến thiên trong lõi thép. Từ thông này xuyên qua cuộn thứ cấp và gây ra suất điện động cảm ứng (hiện tượng cảm ứng điện từ).\nDòng điện một chiều tạo từ thông không đổi nên không sinh ra suất điện động ở thứ cấp, máy biến áp không làm việc được."
  },
  {
    "id": "T12_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tỉ số biến áp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Với máy biến áp lí tưởng, hệ số biến áp k được xác định bằng công thức nào sau đây?",
    "options": [
      "k = U₁/U₂ = N₂/N₁ = I₂/I₁",
      "k = U₁/U₂ = N₁/N₂ = I₂/I₁",
      "k = U₂/U₁ = N₁/N₂ = I₁/I₂",
      "k = U₁.U₂ = N₁.N₂"
    ],
    "correctIndex": 1,
    "hint": "Điện áp tỉ lệ thuận với số vòng dây, nhưng dòng điện tỉ lệ nghịch.",
    "explanation": "Máy biến áp lí tưởng (bỏ qua tổn hao): U₁/U₂ = N₁/N₂ = k; công suất không đổi U₁.I₁ = U₂.I₂ nên I₂/I₁ = U₁/U₂ = k.\nk > 1 là máy hạ áp (U₂ < U₁), k < 1 là máy tăng áp.\nCác phương án khác đảo tỉ số số vòng dây hoặc dòng điện nên sai.\nMẹo nhớ: điện áp và số vòng tỉ lệ thuận với nhau (cùng một tỉ số k), còn dòng điện tỉ lệ nghịch. Máy hạ áp có điện áp giảm nhưng dòng thứ cấp tăng lên đúng k lần, nên hai vế U và I phải đối nghịch nhau."
  },
  {
    "id": "T12_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tính điện áp thứ cấp",
    "category": "application",
    "difficulty": "medium",
    "question": "Máy biến áp lí tưởng có cuộn sơ cấp N₁ = 1100 vòng, cuộn thứ cấp N₂ = 60 vòng. Đặt vào sơ cấp điện áp 220 V thì điện áp thứ cấp là:",
    "options": [
      "12 V",
      "≈ 4033 V",
      "120 V",
      "1,2 V"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng U₂/U₁ = N₂/N₁ rồi suy ra U₂.",
    "explanation": "1) Công thức: U₂/U₁ = N₂/N₁.\n2) Thay số: U₂ = 220 × 60/1100 = 12 V.\n3) Đây là máy hạ áp với k = 1100/60 ≈ 18,3.\nĐáp án 4033 V có được khi lấy ngược tỉ số (220 × 1100/60), nhầm máy hạ áp thành tăng áp; 1,2 V và 120 V sai bậc 10 do tính nhẩm sai tỉ số 60/1100."
  },
  {
    "id": "T12_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tính dòng điện sơ cấp",
    "category": "application",
    "difficulty": "medium",
    "question": "Máy biến áp lí tưởng hạ điện áp từ 220 V xuống 12 V, cung cấp cho tải thuần trở công suất 24 W. Dòng điện chạy trong cuộn sơ cấp là:",
    "options": [
      "2 A",
      "≈ 0,109 A",
      "≈ 36,7 A",
      "≈ 0,545 A"
    ],
    "correctIndex": 1,
    "hint": "Máy biến áp lí tưởng: P₁ = P₂ = 24 W, I₁ = P₁/U₁.",
    "explanation": "1) Máy lí tưởng: P₁ = P₂ = 24 W.\n2) I₁ = P₁/U₁ = 24/220 ≈ 0,109 A (còn dòng thứ cấp I₂ = 24/12 = 2 A).\n3) Kiểm tra bằng tỉ số: I₁/I₂ = U₂/U₁ = 12/220 → I₁ = 2 × 12/220 = 0,109 A.\nĐáp án 2 A là dòng thứ cấp; 36,7 A = 2 × 220/12 do nhân sai chiều tỉ số; dòng sơ cấp luôn nhỏ hơn dòng thứ cấp ở máy hạ áp."
  },
  {
    "id": "T12_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Máy tăng áp",
    "category": "application",
    "difficulty": "medium",
    "question": "Một máy biến áp lí tưởng tăng áp từ 110 V lên 220 V, cuộn sơ cấp có 500 vòng. Số vòng dây của cuộn thứ cấp là:",
    "options": [
      "1000 vòng",
      "500 vòng",
      "2000 vòng",
      "250 vòng"
    ],
    "correctIndex": 0,
    "hint": "Áp dụng N₂/N₁ = U₂/U₁ rồi suy ra N₂.",
    "explanation": "1) Công thức: N₂/N₁ = U₂/U₁.\n2) Thay số: N₂ = 500 × 220/110 = 1000 vòng.\n3) Máy tăng áp có N₂ > N₁ và k = 0,5 < 1.\nĐáp án 250 vòng là kết quả lấy ngược tỉ số; 500 vòng chỉ đúng khi U₂ = U₁; 2000 vòng sai do nhân thêm một hệ số 2.\nMẹo nhớ: máy tăng áp thì cuộn thứ cấp có nhiều vòng hơn sơ cấp. Điện áp tăng gấp đôi (110 → 220 V) thì số vòng cũng phải tăng gấp đôi, vì vậy thứ cấp lớn hơn 500 vòng và đáp án 250 vòng là sai ngay."
  },
  {
    "id": "T12_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Tiết diện dây của các cuộn",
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
    "topic": "Hiệu suất máy biến áp",
    "category": "application",
    "difficulty": "hard",
    "question": "Máy biến áp nhận công suất sơ cấp 1000 W, thứ cấp cấp cho tải thuần trở 220 V - 4 A. Hiệu suất của máy biến áp là:",
    "options": [
      "80%",
      "92%",
      "75%",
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
    "topic": "Thiết kế cuộn thứ cấp",
    "category": "application",
    "difficulty": "hard",
    "question": "Một máy biến áp lí tưởng hạ áp từ 220 V xuống 36 V cho một đèn 36 V - 60 W. Cuộn sơ cấp có 1100 vòng. Số vòng thứ cấp N₂ và dòng sơ cấp I₁ lần lượt xấp xỉ là:",
    "options": [
      "180 vòng; 0,16 A",
      "180 vòng; 1,67 A",
      "6700 vòng; 0,27 A",
      "180 vòng; 0,27 A"
    ],
    "correctIndex": 3,
    "hint": "N₂ = N₁.U₂/U₁ và I₁ = P/U₁ (đèn sợi đốt cosφ = 1).",
    "explanation": "1) N₂ = 1100 × 36/220 = 180 vòng.\n2) Công suất sơ cấp bằng công suất đèn (máy lí tưởng): I₁ = P/U₁ = 60/220 ≈ 0,27 A.\n3) Dòng thứ cấp I₂ = 60/36 ≈ 1,67 A (là dòng qua đèn).\nĐáp án có 1,67 A đã nhầm dòng sơ cấp với dòng thứ cấp; 6700 vòng là kết quả tính ngược tỉ số; 0,16 A không khớp với P = 60 W."
  },
  {
    "id": "T12_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nối cuộn sơ cấp vào nguồn một chiều",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu vô ý nối cuộn sơ cấp của máy biến áp 220 V vào nguồn một chiều 220 V thì hiện tượng nào xảy ra?",
    "options": [
      "Máy chạy bình thường nhưng tiêu thụ ít điện hơn",
      "Dòng điện rất lớn chạy qua cuộn sơ cấp làm nóng và có thể cháy cuộn dây, thứ cấp không có điện áp ra",
      "Thứ cấp có điện áp ra bình thường như khi dùng xoay chiều",
      "Điện áp thứ cấp tăng gấp đôi"
    ],
    "correctIndex": 1,
    "hint": "Với dòng một chiều, cuộn dây chỉ còn điện trở thuần rất nhỏ, và từ thông không biến thiên.",
    "explanation": "1) Dòng một chiều không tạo từ thông biến thiên nên không có suất điện động tự cảm cản dòng và không cảm ứng sang thứ cấp (U₂ = 0).\n2) Dòng điện chỉ bị giới hạn bởi điện trở thuần R rất nhỏ của dây quấn: I = U/R rất lớn (vài chục A trở lên).\n3) Nhiệt Q = I²Rt làm cháy cách điện, cháy cuộn dây. Vì vậy phải dùng máy biến áp đúng loại nguồn xoay chiều."
  },
  {
    "id": "T12_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Cấu tạo máy biến áp ba pha",
    "category": "theory",
    "difficulty": "easy",
    "question": "Máy biến áp ba pha thông dụng có lõi thép và dây quấn được bố trí như thế nào?",
    "options": [
      "Không có lõi thép, chỉ có ba cuộn dây đặt song song",
      "Lõi thép có hai trụ, mỗi trụ quấn ba cuộn thứ cấp",
      "Lõi thép chỉ có một trụ, quấn ba cuộn dây chồng lên nhau",
      "Lõi thép có ba trụ, mỗi trụ quấn một cuộn sơ cấp và một cuộn thứ cấp"
    ],
    "correctIndex": 3,
    "hint": "Ba pha cần ba bộ cuộn dây, mỗi bộ ứng với một pha.",
    "explanation": "Máy biến áp ba pha thông dụng có lõi thép ba trụ. Trên mỗi trụ có một cuộn dây sơ cấp và một cuộn dây thứ cấp của cùng một pha; vậy tổng cộng có ba cuộn sơ cấp và ba cuộn thứ cấp. Các cuộn sơ cấp và thứ cấp được nối sao hoặc tam giác tùy tổ nối dây.\nLõi thép là bắt buộc vì cần mạch từ khép kín để truyền từ thông; một trụ hay hai trụ không đủ cho ba pha lệch nhau 120°."
  },
  {
    "id": "T12_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Ý nghĩa kí hiệu tổ nối dây",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kí hiệu tổ nối dây Δ/Y của máy biến áp ba pha cho biết điều gì?",
    "options": [
      "Cả hai cuộn đều nối sao",
      "Cả hai cuộn đều nối tam giác",
      "Cuộn sơ cấp nối tam giác, cuộn thứ cấp nối sao",
      "Cuộn sơ cấp nối sao, cuộn thứ cấp nối tam giác"
    ],
    "correctIndex": 2,
    "hint": "Kí hiệu viết theo thứ tự: sơ cấp trước, thứ cấp sau, dấu gạch chéo ngăn cách.",
    "explanation": "Trong kí hiệu tổ nối dây, chữ đứng trước dấu gạch chéo chỉ cách nối cuộn sơ cấp (cao áp), chữ đứng sau chỉ cách nối cuộn thứ cấp (hạ áp). Δ/Y nghĩa là sơ cấp nối tam giác, thứ cấp nối sao. Kí hiệu Y/Δ ngược lại.\nChữ n (như Yn hoặc Y₀) báo là điểm trung tính của hình sao được đưa ra ngoài thành dây trung tính."
  },
  {
    "id": "T12_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp phân phối Δ/Yn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Máy biến áp phân phối 22/0,4 kV thường có thứ cấp nối sao có dây trung tính (Yn). Mục đích chính là:",
    "options": [
      "Giảm tần số của lưới điện hạ áp",
      "Lấy ra được cả điện áp dây 380 V và điện áp pha 220 V cho tải ba pha và một pha",
      "Để máy biến áp chạy được bằng điện một chiều",
      "Tăng điện áp thứ cấp lên √3 lần"
    ],
    "correctIndex": 1,
    "hint": "Điện áp pha chỉ lấy được khi có điểm trung tính.",
    "explanation": "Thứ cấp nối sao có dây trung tính cho phép lấy điện áp dây 380 V (giữa hai dây pha) cấp cho động cơ ba pha và điện áp pha 220 V (pha - trung tính) cấp cho thiết bị một pha sinh hoạt. Đó là hệ thống 380/220 V ba pha bốn dây.\nCách nối sao không làm tăng điện áp hay đổi tần số, và máy biến áp không làm việc được với điện một chiều."
  },
  {
    "id": "T12_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Tỉ số điện áp dây của máy biến áp ba pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Máy biến áp ba pha 22/0,4 kV nối Δ/Y. Tỉ số điện áp dây U₁d/U₂d là:",
    "options": [
      "95,3",
      "220",
      "55",
      "31,8"
    ],
    "correctIndex": 2,
    "hint": "Điện áp dây hai phía là 22 kV và 0,4 kV: chia 22 cho 0,4.",
    "explanation": "1) Điện áp định mức của máy biến áp ba pha ghi theo điện áp dây: U₁d = 22 kV, U₂d = 0,4 kV.\n2) Tỉ số điện áp dây: U₁d/U₂d = 22/0,4 = 55.\nLưu ý: tỉ số số vòng dây mỗi pha k_pha = N₁/N₂ khác 55 vì tổ nối Δ/Y có hệ số √3: U₁p = 22 kV (Δ), U₂p = 0,4/√3 = 0,231 kV nên N₁/N₂ = 22/0,231 ≈ 95,3. Đáp án 95,3 là tỉ số vòng dây, 31,8 = 55/√3."
  },
  {
    "id": "T12_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Điện áp pha thứ cấp máy biến áp",
    "category": "application",
    "difficulty": "medium",
    "question": "Thứ cấp của máy biến áp 22/0,4 kV nối sao, điện áp dây 0,4 kV. Điện áp pha thứ cấp xấp xỉ là:",
    "options": [
      "133 V",
      "400 V",
      "231 V",
      "693 V"
    ],
    "correctIndex": 2,
    "hint": "Nối sao: Up = Ud/√3.",
    "explanation": "1) Nối sao: Ud = √3.Up nên Up = Ud/√3.\n2) Thay số: Up = 400/1,732 ≈ 231 V.\n3) Giá trị này gần với điện áp 220 V của lưới sinh hoạt (nhà sản xuất cho phép dao động quanh 220 V).\nĐáp án 400 V là điện áp dây; 693 V = 400 × √3 nhân sai chiều; 133 V = 400/3 chia nhầm hệ số."
  },
  {
    "id": "T12_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Dòng điện định mức thứ cấp",
    "category": "application",
    "difficulty": "medium",
    "question": "Máy biến áp ba pha có công suất định mức 400 kVA, điện áp thứ cấp định mức (điện áp dây) 0,4 kV. Dòng điện dây thứ cấp định mức xấp xỉ là:",
    "options": [
      "577 A",
      "1000 A",
      "1732 A",
      "333 A"
    ],
    "correctIndex": 0,
    "hint": "S = √3.U.I nên I = S/(√3.U).",
    "explanation": "1) Công thức: S_đm = √3.U₂đm.I₂đm.\n2) Suy ra I₂đm = S/(√3.U) = 400 000/(1,732 × 400) = 400 000/692,8 ≈ 577 A.\nĐáp án 1000 A do quên √3 (400/0,4); 333 A do chia cho 3 thay vì √3; 1732 A do nhân với √3 thay vì chia.\nKiểm tra: S = √3 × 400 × 577 ≈ 400 000 VA, khớp với 400 kVA. Mẹo nhớ: với máy biến áp ba pha luôn có thừa số √3 trong S = √3.U.I, nếu chia mà không có √3 thì kết quả lớn hơn thực tế khoảng 1,73 lần."
  },
  {
    "id": "T12_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Dòng điện định mức sơ cấp",
    "category": "application",
    "difficulty": "medium",
    "question": "Máy biến áp ba pha 400 kVA, điện áp sơ cấp định mức 22 kV (điện áp dây). Dòng điện dây sơ cấp định mức xấp xỉ là:",
    "options": [
      "400 A",
      "18,2 A",
      "6,06 A",
      "10,5 A"
    ],
    "correctIndex": 3,
    "hint": "I₁ = S/(√3.U₁) với S tính bằng VA, U₁ bằng V (hoặc kVA và kV).",
    "explanation": "1) Công thức: I₁ = S/(√3.U₁) = 400/(1,732 × 22) kVA/kV.\n2) Mẫu: 1,732 × 22 = 38,1; I₁ = 400/38,1 ≈ 10,5 A.\n3) Kiểm tra bằng tỉ số: I₂/I₁ = 577/10,5 ≈ 55 đúng bằng tỉ số điện áp dây.\nĐáp án 18,2 A do quên √3 (400/22); 6,06 A do chia cho 3 thay vì √3; 400 A là công suất, không phải dòng."
  },
  {
    "id": "T12_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Hiệu suất máy biến áp ba pha",
    "category": "application",
    "difficulty": "hard",
    "question": "Máy biến áp ba pha 250 kVA làm việc đầy tải với cosφ = 0,8 ở phía thứ cấp, tổng tổn hao (đồng + sắt) là 3 kW. Hiệu suất của máy xấp xỉ là:",
    "options": [
      "98,8%",
      "1,5%",
      "97%",
      "98,5%"
    ],
    "correctIndex": 3,
    "hint": "P₂ = S.cosφ; η = P₂/(P₂ + ΔP).",
    "explanation": "1) Công suất tác dụng đưa ra tải: P₂ = S.cosφ = 250 × 0,8 = 200 kW.\n2) Công suất vào: P₁ = P₂ + ΔP = 200 + 3 = 203 kW.\n3) Hiệu suất: η = 200/203 ≈ 0,985 = 98,5%.\nĐáp án 98,8% do dùng S thay P₂ (250/253). Đáp án 97% do hiểu nhầm tổn hao 3 kW là 3%. Đáp án 1,5% là tỉ lệ tổn hao (3/203), không phải hiệu suất."
  },
  {
    "id": "T12_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp tự ngẫu",
    "category": "theory",
    "difficulty": "hard",
    "question": "So với máy biến áp hai cuộn dây có cùng công suất, máy biến áp tự ngẫu có nhược điểm chính nào?",
    "options": [
      "Tổn hao đồng và sắt lớn hơn",
      "Chỉ dùng được với dòng điện một chiều",
      "Không thay đổi được điện áp",
      "Giữa cuộn sơ cấp và thứ cấp có liên hệ điện trực tiếp, không cách li"
    ],
    "correctIndex": 3,
    "hint": "Máy tự ngẫu có chung một phần cuộn dây cho cả sơ cấp và thứ cấp.",
    "explanation": "Máy biến áp tự ngẫu chỉ có một cuộn dây, sơ cấp và thứ cấp dùng chung một phần cuộn dây. Ưu điểm là tiết kiệm đồng, nhẹ, tổn hao nhỏ, hiệu suất cao. Nhược điểm chính là giữa hai phía có liên hệ trực tiếp về điện, không cách li như máy hai cuộn dây nên kém an toàn (điện áp cao có thể lọt sang phía hạ áp khi sự cố).\nVì thế các thiết bị cần cách li an toàn (đèn 36 V cho nơi ẩm ướt) phải dùng máy hai cuộn dây."
  },
  {
    "id": "T12_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Máy biến áp tự ngẫu hạ áp",
    "category": "application",
    "difficulty": "hard",
    "question": "Một máy biến áp tự ngẫu có cuộn dây 880 vòng được nối vào nguồn 220 V (toàn bộ cuộn dây). Để lấy ra điện áp 36 V thì cần lấy đầu ra tại vị trí cách đầu chung bao nhiêu vòng?",
    "options": [
      "5378 vòng",
      "144 vòng",
      "880 vòng",
      "36 vòng"
    ],
    "correctIndex": 1,
    "hint": "Điện áp tỉ lệ với số vòng: U₂/U₁ = N₂/N₁.",
    "explanation": "1) Với máy tự ngẫu lí tưởng: U₂/U₁ = N₂/N₁.\n2) N₂ = N₁.U₂/U₁ = 880 × 36/220 = 144 vòng.\n3) Mỗi vòng dây ứng với 220/880 = 0,25 V nên 36 V cần 36/0,25 = 144 vòng, kết quả trùng khớp.\nĐáp án 5378 vòng có được khi lấy ngược tỉ số (880 × 220/36); 880 vòng là toàn bộ cuộn dây (cho 220 V); 36 vòng chỉ nhầm số vòng với số vôn."
  },
  {
    "id": "T12_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Cấu tạo động cơ không đồng bộ ba pha",
    "category": "theory",
    "difficulty": "easy",
    "question": "Động cơ không đồng bộ ba pha gồm hai bộ phận chính nào?",
    "options": [
      "Cổ góp và chổi than",
      "Phần cảm (nam châm vĩnh cửu) và phần ứng",
      "Stato (có ba cuộn dây) và rôto (lồng sóc hoặc dây quấn)",
      "Cuộn sơ cấp và cuộn thứ cấp"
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
    "topic": "Nguyên lí động cơ không đồng bộ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên lí làm việc của động cơ không đồng bộ ba pha dựa trên cơ sở nào?",
    "options": [
      "Dòng điện một chiều chạy qua cổ góp làm khung dây quay",
      "Tác dụng nhiệt của dòng điện làm giãn nở rôto",
      "Từ trường quay do dòng ba pha tạo ra quét qua rôto, cảm ứng dòng điện trong rôto và sinh lực từ làm rôto quay",
      "Hiện tượng quang điện làm rôto quay"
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
    "topic": "Vì sao gọi là không đồng bộ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao động cơ này được gọi là động cơ 'không đồng bộ'?",
    "options": [
      "Ba pha điện không cùng tần số",
      "Rôto và stato quay ngược chiều nhau",
      "Tốc độ quay của rôto luôn nhỏ hơn tốc độ của từ trường quay",
      "Tốc độ quay của rôto luôn bằng tốc độ của từ trường quay"
    ],
    "correctIndex": 2,
    "hint": "Nếu rôto quay cùng tốc độ với từ trường thì không còn cảm ứng điện từ trong rôto.",
    "explanation": "Để có suất điện động cảm ứng trong rôto thì từ trường quay phải quét qua rôto, nghĩa là n < n₁. Do rôto luôn quay chậm hơn từ trường quay nên gọi là 'không đồng bộ' (khác với động cơ đồng bộ có n = n₁). Độ chênh lệch được đặc trưng bằng hệ số trượt s = (n₁ - n)/n₁.\nPhương án 'bằng nhau' là đặc trưng của động cơ đồng bộ."
  },
  {
    "id": "T12_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tốc độ từ trường quay",
    "category": "application",
    "difficulty": "medium",
    "question": "Động cơ không đồng bộ ba pha có số đôi cực p = 2 được cấp điện tần số 50 Hz. Tốc độ từ trường quay là:",
    "options": [
      "1000 vòng/phút",
      "750 vòng/phút",
      "1500 vòng/phút",
      "3000 vòng/phút"
    ],
    "correctIndex": 2,
    "hint": "n₁ = 60.f/p (vòng/phút).",
    "explanation": "1) Công thức: n₁ = 60.f/p.\n2) Thay số: n₁ = 60 × 50/2 = 1500 vòng/phút.\nĐáp án 3000 vòng/phút ứng với p = 1; 1000 vòng/phút ứng với p = 3; 750 vòng/phút ứng với p = 4. Cần nhớ: số đôi cực tăng thì tốc độ giảm.\nMẹo nhớ nhanh ở lưới 50 Hz: p = 1 → 3000, p = 2 → 1500, p = 3 → 1000, p = 4 → 750 vòng/phút. Tốc độ thực của rôto luôn nhỏ hơn một chút so với giá trị này vì có hệ số trượt vài phần trăm."
  },
  {
    "id": "T12_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tìm số đôi cực",
    "category": "application",
    "difficulty": "medium",
    "question": "Một động cơ không đồng bộ ba pha cấp điện 50 Hz có tốc độ từ trường quay 750 vòng/phút. Số đôi cực từ p là:",
    "options": [
      "3",
      "4",
      "8",
      "2"
    ],
    "correctIndex": 1,
    "hint": "Từ n₁ = 60f/p suy ra p = 60f/n₁.",
    "explanation": "1) p = 60.f/n₁ = 60 × 50/750 = 3000/750 = 4.\n2) Động cơ có 4 đôi cực (8 cực từ).\nKiểm tra các đáp án khác: p = 2 cho 1500 vòng/phút, p = 3 cho 1000 vòng/phút. Đáp án 8 là số cực từ (2p), không phải số đôi cực.\nMẹo nhớ: ở 50 Hz, n₁ = 3000/p. Với n₁ = 750 thì p = 3000/750 = 4. Khi đề cho số cực từ thì chia 2 để ra số đôi cực; ngược lại khi đề hỏi số đôi cực thì đáp án luôn là số nguyên nhỏ như 1, 2, 3, 4."
  },
  {
    "id": "T12_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ số trượt",
    "category": "application",
    "difficulty": "medium",
    "question": "Động cơ không đồng bộ ba pha có tốc độ từ trường quay n₁ = 1500 vòng/phút, tốc độ rôto n = 1440 vòng/phút. Hệ số trượt s là:",
    "options": [
      "0,4%",
      "96%",
      "4%",
      "60%"
    ],
    "correctIndex": 2,
    "hint": "s = (n₁ - n)/n₁.",
    "explanation": "1) Công thức: s = (n₁ - n)/n₁.\n2) Thay số: s = (1500 - 1440)/1500 = 60/1500 = 0,04 = 4%.\nĐáp án 96% là n/n₁ (tỉ số tốc độ), không phải hệ số trượt; 60 là độ chênh tốc độ (vòng/phút), không phải phần trăm; 0,4% sai do dịch dấu phẩy. Động cơ bình thường có s khoảng 2% - 6% lúc đầy tải."
  },
  {
    "id": "T12_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Đảo chiều quay động cơ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Muốn đảo chiều quay của động cơ không đồng bộ ba pha ta làm cách nào?",
    "options": [
      "Nối dây trung tính vào stato",
      "Đổi chỗ hai trong ba dây pha cấp cho stato",
      "Tăng điện áp nguồn lên cao hơn",
      "Đổi chỗ cả ba dây pha cho nhau theo vòng tròn"
    ],
    "correctIndex": 1,
    "hint": "Chiều quay của từ trường phụ thuộc vào thứ tự pha.",
    "explanation": "Chiều quay của từ trường quay phụ thuộc thứ tự pha A - B - C. Đổi chỗ hai pha bất kì làm thứ tự pha thành đảo ngược nên từ trường quay ngược lại, rôto quay ngược chiều.\nĐổi cả ba dây theo vòng tròn (A→B→C→A) vẫn giữ nguyên thứ tự pha nên không đổi chiều quay. Tăng điện áp chỉ làm tăng mômen, không đổi chiều."
  },
  {
    "id": "T12_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Tốc độ rôto khi biết hệ số trượt",
    "category": "application",
    "difficulty": "hard",
    "question": "Động cơ không đồng bộ ba pha 4 cực (p = 2), tần số 50 Hz, hệ số trượt s = 3%. Tốc độ quay của rôto là:",
    "options": [
      "1545 vòng/phút",
      "1485 vòng/phút",
      "1500 vòng/phút",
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
    "topic": "Dòng điện dây của động cơ",
    "category": "application",
    "difficulty": "hard",
    "question": "Động cơ ba pha có công suất cơ định mức 7,5 kW, hiệu suất η = 0,88, cosφ = 0,85, nối vào mạng có điện áp dây 380 V. Dòng điện dây xấp xỉ là:",
    "options": [
      "15,2 A",
      "26,4 A",
      "8,8 A",
      "13,4 A"
    ],
    "correctIndex": 0,
    "hint": "Công suất điện P₁ = P_cơ/η rồi I = P₁/(√3.Ud.cosφ).",
    "explanation": "1) Công suất điện động cơ nhận: P₁ = P_cơ/η = 7500/0,88 ≈ 8523 W.\n2) Mẫu: √3.Ud.cosφ = 1,732 × 380 × 0,85 ≈ 559,4.\n3) I = 8523/559,4 ≈ 15,2 A.\nĐáp án 13,4 A do quên chia cho hiệu suất; 26,4 A do quên √3; 8,8 A do dùng hệ số 3 thay cho √3.\nLưu ý: công suất ghi trên nhãn động cơ là công suất cơ ở đầu trục, nhỏ hơn công suất điện lấy từ lưới nên phải chia cho hiệu suất η trước khi tính dòng. Dòng thực luôn lớn hơn giá trị tính khi coi η = 1."
  },
  {
    "id": "T12_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Điều chỉnh tốc độ bằng biến tần",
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
    "topic": "Ôn tập điện áp ba pha",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong hệ thống điện ba pha bốn dây, điện áp dây 380 V thì điện áp pha là bao nhiêu?",
    "options": [
      "220 V",
      "110 V",
      "660 V",
      "380 V"
    ],
    "correctIndex": 0,
    "hint": "Nối sao: điện áp pha bằng điện áp dây chia √3.",
    "explanation": "Với nguồn nối sao đối xứng, Ud = √3.Up nên Up = Ud/√3 = 380/1,732 ≈ 220 V.\nCác đáp án khác sai: 380 V là điện áp dây; 660 V ≈ 380 × √3 nhân sai chiều; 110 V = 220/2 không có cơ sở.\nHệ thống 380/220 V là chuẩn của lưới hạ áp Việt Nam.\nKiểm tra ngược: 220 × 1,732 ≈ 381 ≈ 380 V đúng. Nếu hai số khác nhau thì số lớn là điện áp dây và số nhỏ là điện áp pha, tỉ số giữa chúng bằng √3 chứ không phải 2 hay 3."
  },
  {
    "id": "T12_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập máy biến áp",
    "category": "exam",
    "difficulty": "easy",
    "question": "Máy biến áp có thể thay đổi điện áp của loại dòng điện nào?",
    "options": [
      "Dòng điện xoay chiều",
      "Chỉ dòng điện có tần số trên 1 MHz",
      "Dòng điện một chiều không đổi",
      "Cả dòng điện một chiều và xoay chiều như nhau"
    ],
    "correctIndex": 0,
    "hint": "Cần từ thông biến thiên theo thời gian.",
    "explanation": "Máy biến áp làm việc dựa trên cảm ứng điện từ, cần từ thông biến thiên nên chỉ làm việc với dòng điện xoay chiều (thường 50 Hz). Dòng một chiều không đổi chỉ làm nóng cuộn dây và không truyền được năng lượng sang thứ cấp.\nMáy biến áp công suất lớn dùng tần số 50 Hz chứ không phải tần số cao trên 1 MHz (loại đó thuộc nguồn xung)."
  },
  {
    "id": "T12_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập từ trường quay",
    "category": "exam",
    "difficulty": "easy",
    "question": "Công thức tính tốc độ từ trường quay của động cơ không đồng bộ ba pha (n₁ tính bằng vòng/phút, f là tần số, p là số đôi cực) là:",
    "options": [
      "n₁ = 60f/p",
      "n₁ = 2πf/p",
      "n₁ = 60p/f",
      "n₁ = f/(60p)"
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
    "topic": "Ôn tập tải ba pha nối sao",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ba điện trở mỗi cái 10 Ω nối hình sao vào mạng ba pha 380/220 V. Tổng công suất tiêu thụ xấp xỉ là:",
    "options": [
      "43,3 kW",
      "25,1 kW",
      "14,5 kW",
      "4,8 kW"
    ],
    "correctIndex": 2,
    "hint": "Mỗi pha chịu 220 V: P = 3.Up²/R.",
    "explanation": "1) Nối sao nên Up = 220 V; công suất một pha P₁ = Up²/R = 220²/10 = 4840 W.\n2) Tổng: P = 3 × 4840 = 14 520 W ≈ 14,5 kW.\nĐáp án 4,8 kW chỉ là một pha; 43,3 kW là công suất khi đấu tam giác (3 × 380²/10 = 43 320 W); 25,1 kW = 14,5 × √3 do nhân sai hệ số."
  },
  {
    "id": "T12_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập dòng điện sơ cấp máy biến áp",
    "category": "exam",
    "difficulty": "medium",
    "question": "Máy biến áp lí tưởng 220 V/110 V, dòng điện thứ cấp I₂ = 5 A. Dòng điện sơ cấp I₁ là:",
    "options": [
      "1,25 A",
      "2,5 A",
      "10 A",
      "5 A"
    ],
    "correctIndex": 1,
    "hint": "Máy lí tưởng bảo toàn công suất: U₁I₁ = U₂I₂.",
    "explanation": "1) Máy lí tưởng: U₁.I₁ = U₂.I₂.\n2) I₁ = I₂.U₂/U₁ = 5 × 110/220 = 2,5 A.\n3) Máy hạ áp nên dòng sơ cấp nhỏ hơn dòng thứ cấp.\nĐáp án 10 A do lấy ngược tỉ số; 5 A chỉ đúng khi U₁ = U₂; 1,25 A do chia thêm một lần cho 2.\nKiểm tra bằng công suất: P₂ = 110 × 5 = 550 W, P₁ = 220 × 2,5 = 550 W, hai vế bằng nhau nên máy lí tưởng đúng. Mẹo nhớ: điện áp giảm bao nhiêu lần thì dòng điện tăng bấy nhiêu lần."
  },
  {
    "id": "T12_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập hệ số trượt",
    "category": "exam",
    "difficulty": "medium",
    "question": "Động cơ không đồng bộ ba pha có tốc độ từ trường quay 1000 vòng/phút, tốc độ rôto 940 vòng/phút. Hệ số trượt là:",
    "options": [
      "0,6%",
      "60%",
      "6%",
      "94%"
    ],
    "correctIndex": 2,
    "hint": "s = (n₁ - n)/n₁.",
    "explanation": "1) s = (1000 - 940)/1000 = 60/1000 = 0,06 = 6%.\n2) Giá trị này hợp lí: động cơ làm việc có hệ số trượt vài phần trăm.\nĐáp án 94% là tỉ số n/n₁; 60% do chia nhầm cho 100; 0,6% do dịch dấu phẩy.\nHai trường hợp biên giúp kiểm tra ý nghĩa của s: khi rôto đứng yên (lúc vừa đóng điện khởi động) n = 0 nên s = 1 (100%); khi rôto quay đồng bộ n = n₁ thì s = 0 (không còn cảm ứng nên không có mômen). Tải càng nặng thì rôto càng chậm, s càng tăng; vì vậy động cơ đang chạy bình thường chỉ có s nhỏ (2 - 6%), đáp án 94% hay 60% không hợp lí."
  },
  {
    "id": "T12_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổn hao truyền tải ba pha",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đường dây truyền tải ba pha, công suất 20 MW, điện áp dây 220 kV, cosφ = 1, điện trở mỗi dây 10 Ω. Công suất hao phí trên đường dây xấp xỉ là:",
    "options": [
      "248 kW",
      "82,6 kW",
      "27,5 kW",
      "8,26 kW"
    ],
    "correctIndex": 1,
    "hint": "Dòng dây I = P/(√3.Ud.cosφ); hao phí ΔP = 3.I².R.",
    "explanation": "1) Dòng điện dây: I = 20×10⁶/(1,732 × 220×10³) = 20×10⁶/381 050 ≈ 52,49 A.\n2) Hao phí trên ba dây: ΔP = 3.I².R = 3 × 52,49² × 10 ≈ 3 × 2755 × 10 ≈ 82 600 W ≈ 82,6 kW.\nĐáp án 27,5 kW chỉ là hao phí của một dây; 248 kW do nhân thêm 3 lần nữa; 8,26 kW do tính thiếu một hệ số 10."
  },
  {
    "id": "T12_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập dòng định mức máy biến áp",
    "category": "exam",
    "difficulty": "hard",
    "question": "Máy biến áp ba pha 10/0,4 kV nối Δ/Y, công suất định mức 160 kVA. Dòng điện dây định mức phía thứ cấp xấp xỉ là:",
    "options": [
      "693 A",
      "400 A",
      "133 A",
      "231 A"
    ],
    "correctIndex": 3,
    "hint": "I₂ = S/(√3.U₂) với U₂ = 400 V.",
    "explanation": "1) Công thức: I₂đm = S_đm/(√3.U₂đm) = 160 000/(1,732 × 400) = 160 000/692,8 ≈ 231 A.\n2) Dòng sơ cấp tương ứng I₁đm = 160/(1,732 × 10) ≈ 9,24 A.\nĐáp án 400 A do chia S cho U mà quên √3 (160/0,4); 133 A do chia cho 3 thay vì √3; 693 A do nhân với √3 thay vì chia."
  },
  {
    "id": "T12_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tần số dòng trong rôto",
    "category": "exam",
    "difficulty": "hard",
    "question": "Động cơ không đồng bộ ba pha 4 cực, tần số lưới 50 Hz, đang chạy với hệ số trượt s = 4%. Tần số của dòng điện cảm ứng trong rôto là:",
    "options": [
      "2 Hz",
      "1 Hz",
      "48 Hz",
      "50 Hz"
    ],
    "correctIndex": 0,
    "hint": "Từ trường quay chỉ chuyển động tương đối với rôto với tốc độ (n₁ - n): f₂ = s.f₁.",
    "explanation": "1) Tốc độ từ trường quay: n₁ = 60 × 50/2 = 1500 vòng/phút; tốc độ rôto n = 1500 × 0,96 = 1440 vòng/phút.\n2) Tốc độ tương đối giữa từ trường và rôto là n₁ - n = 60 vòng/phút = 1 vòng/s, với 2 đôi cực thì tần số f₂ = p.(n₁ - n)/60 = 2 × 60/60 = 2 Hz.\n3) Hoặc f₂ = s.f₁ = 0,04 × 50 = 2 Hz.\nĐáp án 50 Hz chỉ đúng lúc khởi động (s = 1); 48 Hz do lấy f₁ - f₂; 1 Hz do quên số đôi cực."
  },
  {
    "id": "T12_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập bù hệ số công suất",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một phân xưởng có tải ba pha công suất tác dụng 30 kW, cosφ = 0,7. Công suất phản kháng cần bù bằng tụ để nâng hệ số công suất lên 0,95 là (xấp xỉ):",
    "options": [
      "30,6 kvar",
      "20,7 kvar",
      "40,5 kvar",
      "9,9 kvar"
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
    "topic": "Nguyên tắc làm việc của cầu chì",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cầu chì bảo vệ mạch điện bằng nguyên tắc nào?",
    "options": [
      "Dây chảy tự động ngắt rồi đóng lại khi hết sự cố",
      "Làm tăng điện trở để giảm điện áp",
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
    "topic": "Ưu điểm của aptomat",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ưu điểm lớn nhất của aptomat so với cầu chì trong mạng điện sinh hoạt là gì?",
    "options": [
      "Không bao giờ bị ngắt khi ngắn mạch",
      "Có giá rẻ hơn cầu chì",
      "Chỉ bảo vệ khi điện áp tăng cao",
      "Có thể đóng lại để sử dụng tiếp sau khi khắc phục sự cố, không phải thay linh kiện"
    ],
    "correctIndex": 3,
    "hint": "Nhắc lại: cầu chì cháy phải thay dây chảy, còn aptomat chỉ cần gạt cần đóng lại.",
    "explanation": "Aptomat (CB) tích hợp chức năng đóng cắt và bảo vệ quá tải, ngắn mạch. Khi tác động (nhảy), chỉ cần khắc phục sự cố rồi gạt cần đóng lại, không phải thay thế linh kiện như cầu chì. Aptomat còn tác động nhanh, chính xác và dùng được làm công tắc tổng.\nGiá aptomat thường cao hơn cầu chì; aptomat tác động khi ngắn mạch (nên đáp án 'không bao giờ ngắt' là sai) và không chuyên bảo vệ điện áp tăng."
  },
  {
    "id": "T12_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Rơle nhiệt",
    "category": "theory",
    "difficulty": "easy",
    "question": "Rơle nhiệt trong mạch điều khiển động cơ điện có chức năng chính là bảo vệ chống:",
    "options": [
      "Sụt tần số lưới điện",
      "Điện giật cho người",
      "Ngắn mạch tức thời",
      "Quá tải (dòng điện lớn hơn định mức kéo dài)"
    ],
    "correctIndex": 3,
    "hint": "Rơle nhiệt dùng băng kép nóng lên và uốn cong nên cần có thời gian tác động.",
    "explanation": "Rơle nhiệt có băng kép (hai kim loại có hệ số giãn nở khác nhau). Khi dòng điện lớn hơn định mức kéo dài, băng kép nóng lên, cong và đẩy cơ cấu mở tiếp điểm thường đóng trong mạch điều khiển để cắt contactor, bảo vệ động cơ khi quá tải.\nVì băng kép nóng lên chậm nên không kịp bảo vệ ngắn mạch (dòng rất lớn, tức thời) - việc đó do cầu chì hoặc aptomat đảm nhiệm. Rơle nhiệt cũng không chống điện giật."
  },
  {
    "id": "T12_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Bộ phận bảo vệ trong aptomat",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong aptomat thông dụng, bộ phận nào tác động nhanh để cắt mạch khi xảy ra ngắn mạch?",
    "options": [
      "Băng kép (cơ cấu nhiệt)",
      "Cơ cấu điện từ (cuộn dây và lõi sắt)",
      "Điện trở nhiệt NTC",
      "Tụ điện lọc"
    ],
    "correctIndex": 1,
    "hint": "Ngắn mạch có dòng rất lớn, cần cơ cấu phản ứng gần như tức thời.",
    "explanation": "Aptomat có hai cơ cấu bảo vệ: cơ cấu nhiệt (băng kép) tác động chậm, bảo vệ quá tải; cơ cấu điện từ (cuộn dây tạo từ trường hút lõi sắt) tác động rất nhanh (vài mili giây) khi dòng ngắn mạch lớn gấp nhiều lần định mức.\nBăng kép cần thời gian nóng lên nên không kịp bảo vệ ngắn mạch; NTC và tụ điện không phải bộ phận cắt mạch trong aptomat."
  },
  {
    "id": "T12_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Chọn dòng định mức aptomat",
    "category": "application",
    "difficulty": "medium",
    "question": "Một mạch điện gia đình có các thiết bị tổng công suất 3,3 kW, điện áp 220 V. Biết aptomat được chọn theo dãy 6 - 10 - 16 - 20 - 25 - 32 A và nên có hệ số dự phòng khoảng 1,25. Dòng định mức aptomat nên chọn là:",
    "options": [
      "32 A",
      "6 A",
      "20 A",
      "10 A"
    ],
    "correctIndex": 2,
    "hint": "Tính dòng làm việc I = P/U, nhân hệ số dự phòng rồi chọn giá trị chuẩn gần nhất không nhỏ hơn.",
    "explanation": "1) Dòng làm việc: I = P/U = 3300/220 = 15 A.\n2) Dòng chọn tối thiểu: 1,25 × 15 = 18,75 A.\n3) Chọn giá trị chuẩn nhỏ nhất không nhỏ hơn 18,75 A là 20 A.\nAptomat 10 A và 6 A nhỏ hơn dòng làm việc nên sẽ nhảy liên tục. Aptomat 32 A quá lớn, dòng 25 - 30 A chạy trong dây tiết diện nhỏ vẫn không làm aptomat nhảy, dây dẫn có thể quá nóng, mất tác dụng bảo vệ."
  },
  {
    "id": "T12_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Không thay dây chảy bằng dây đồng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vì sao tuyệt đối không được dùng dây đồng hoặc dây thép to thay cho dây chảy của cầu chì?",
    "options": [
      "Vì dây đồng dẫn điện kém hơn chì",
      "Vì dây đồng làm tăng điện áp trong mạch",
      "Vì dây đồng bị gỉ nhanh hơn chì",
      "Dây đồng, thép chịu được dòng lớn hơn nhiều nên khi quá tải không đứt, mất tác dụng bảo vệ và dây dẫn có thể cháy"
    ],
    "correctIndex": 3,
    "hint": "Dây chảy phải nóng chảy ở dòng định mức đã tính cho dây dẫn của mạch.",
    "explanation": "Dây chảy được chọn sao cho nóng chảy khi dòng vượt giá trị an toàn của dây dẫn và thiết bị. Dây đồng hoặc thép có nhiệt độ nóng chảy cao và tiết diện lớn nên không đứt khi quá tải; dòng lớn tiếp tục chạy làm dây dẫn, cách điện nóng lên, dễ gây cháy nổ.\nDây đồng dẫn điện tốt hơn chì (chứ không kém) và chuyện gỉ hay điện áp không phải lí do chính."
  },
  {
    "id": "T12_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thông số định mức của khí cụ bảo vệ",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hai thông số định mức cơ bản nhất cần xem khi chọn aptomat hoặc cầu chì là:",
    "options": [
      "Tần số và nhiệt độ môi trường",
      "Dòng điện định mức và điện áp định mức (kèm khả năng cắt ngắn mạch)",
      "Màu sắc và kích thước vỏ",
      "Khối lượng và giá thành"
    ],
    "correctIndex": 1,
    "hint": "Khí cụ bảo vệ phải chịu được dòng làm việc và điện áp của mạch mà nó bảo vệ.",
    "explanation": "Khi chọn khí cụ bảo vệ cần quan tâm: dòng điện định mức I_đm (lớn hơn dòng làm việc của tải), điện áp định mức U_đm (không nhỏ hơn điện áp mạng) và dòng cắt ngắn mạch (khả năng ngắt an toàn dòng ngắn mạch có thể xảy ra tại điểm lắp, thường ghi 4,5 kA hoặc 6 kA).\nMàu sắc, kích thước, khối lượng hay giá thành không quyết định khả năng bảo vệ."
  },
  {
    "id": "T12_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Quá tải ổ cắm",
    "category": "application",
    "difficulty": "hard",
    "question": "Một ổ cắm đôi (chịu tối đa 16 A) cùng lúc cấp điện cho bàn là 1,1 kW, bếp điện 2 kW và ấm đun nước 1,5 kW ở 220 V. Tổng dòng điện qua ổ cắm xấp xỉ là:",
    "options": [
      "4,6 A",
      "9,1 A",
      "6,8 A",
      "20,9 A"
    ],
    "correctIndex": 3,
    "hint": "Cộng công suất rồi I = P/U (các thiết bị thuần trở, cosφ = 1).",
    "explanation": "1) Tổng công suất: 1,1 + 2 + 1,5 = 4,6 kW = 4600 W.\n2) Dòng điện: I = P/U = 4600/220 ≈ 20,9 A.\n3) Giá trị này lớn hơn 16 A nên ổ cắm bị quá tải, dây và tiếp điểm nóng, có nguy cơ cháy.\nĐáp án 9,1 A chỉ là dòng của bếp (2000/220); 6,8 A chỉ là của ấm (1500/220); 4,6 A do lấy số kW làm số A (nhầm đơn vị)."
  },
  {
    "id": "T12_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Dòng ngắn mạch",
    "category": "application",
    "difficulty": "hard",
    "question": "Tại một điểm của mạng điện 220 V, điện trở tổng cộng của mạch khi xảy ra ngắn mạch là 0,11 Ω. Dòng điện ngắn mạch xấp xỉ là:",
    "options": [
      "200 A",
      "20 000 A",
      "2000 A",
      "24,2 A"
    ],
    "correctIndex": 2,
    "hint": "Định luật Ôm: I = U/R.",
    "explanation": "1) Khi ngắn mạch, dòng chỉ bị giới hạn bởi điện trở rất nhỏ của dây dẫn: I = U/R.\n2) Thay số: I = 220/0,11 = 2000 A.\n3) Dòng này gấp hàng trăm lần dòng làm việc (vài chục A), nên khí cụ bảo vệ phải cắt gần như tức thời và có dòng cắt không nhỏ hơn 2 kA.\nĐáp án 24,2 A do nhân thay vì chia (220 × 0,11); 20 000 A và 200 A sai bậc 10 do bấm sai dấu phẩy."
  },
  {
    "id": "T12_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Chọn dòng đặt rơle nhiệt",
    "category": "application",
    "difficulty": "hard",
    "question": "Động cơ ba pha tiêu thụ công suất điện 5,5 kW, cosφ = 0,85, điện áp dây 380 V. Dòng điện định mức xấp xỉ để chỉnh rơle nhiệt là:",
    "options": [
      "9,8 A",
      "17,0 A",
      "8,4 A",
      "29,4 A"
    ],
    "correctIndex": 0,
    "hint": "I = P/(√3.Ud.cosφ).",
    "explanation": "1) Công thức: I = P/(√3.Ud.cosφ).\n2) Mẫu số: 1,732 × 380 × 0,85 ≈ 559,4.\n3) I = 5500/559,4 ≈ 9,8 A, rơle nhiệt được chỉnh gần giá trị dòng này (khoảng 9,8 - 10 A).\nĐáp án 17,0 A do quên √3 (5500/(380 × 0,85)); 8,4 A do quên cosφ (5500/658,2); 29,4 A do dùng công thức của tải một pha I = P/(U.cosφ) với U = 220 V (5500/(220 × 0,85)), tức coi động cơ ba pha như một tải một pha nên dòng bị tính lớn gấp √3 lần."
  },
  {
    "id": "T12_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Công tắc điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công tắc điện trong nhà có chức năng gì?",
    "options": [
      "Đóng, cắt dòng điện cho thiết bị (như đèn, quạt) bằng tay",
      "Bảo vệ mạch khi ngắn mạch",
      "Đo điện năng tiêu thụ",
      "Biến đổi điện áp xoay chiều"
    ],
    "correctIndex": 0,
    "hint": "Hãy nghĩ đến thao tác bật tắt đèn hằng ngày.",
    "explanation": "Công tắc điện dùng để đóng, cắt mạch điện của thiết bị tiêu thụ công suất nhỏ (đèn, quạt) bằng thao tác tay. Trong mạch, công tắc phải mắc nối tiếp với thiết bị và mắc vào dây pha để khi tắt thì thiết bị không còn mang điện.\nChức năng bảo vệ do cầu chì, aptomat đảm nhiệm; đo điện năng là việc của công tơ; biến đổi điện áp là việc của máy biến áp."
  },
  {
    "id": "T12_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nút nhấn dừng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong mạch điều khiển động cơ, nút nhấn dùng để dừng (Stop) thường là loại nào?",
    "options": [
      "Nút nhấn cảm ứng điện dung",
      "Nút nhấn thường đóng (NC)",
      "Nút nhấn thường mở (NO)",
      "Nút nhấn tự giữ cơ khí vĩnh viễn"
    ],
    "correctIndex": 1,
    "hint": "Khi ấn nút Stop thì mạch phải bị cắt; khi không ấn mạch phải thông.",
    "explanation": "Nút nhấn thường đóng (NC) có tiếp điểm đóng khi không bị tác động và mở ra khi ấn. Vì vậy nút Stop dùng loại NC mắc nối tiếp trong mạch cuộn hút: ấn Stop làm hở mạch, cuộn hút mất điện, động cơ dừng.\nNút Start thì dùng loại thường mở (NO): ấn vào mới đóng mạch cho cuộn hút."
  },
  {
    "id": "T12_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chức năng contactor",
    "category": "theory",
    "difficulty": "easy",
    "question": "Contactor (khởi động từ) là khí cụ điện dùng để:",
    "options": [
      "Biến đổi điện áp xoay chiều thành một chiều",
      "Đo dòng điện trong mạch",
      "Lọc nhiễu điện từ",
      "Đóng cắt từ xa các mạch điện công suất lớn bằng lực hút của nam châm điện"
    ],
    "correctIndex": 3,
    "hint": "Cuộn hút nhỏ, điều khiển được tiếp điểm chịu dòng lớn.",
    "explanation": "Contactor gồm cuộn hút, mạch từ, các tiếp điểm chính (chịu dòng lớn trong mạch động lực) và tiếp điểm phụ (mạch điều khiển). Khi cuộn hút có điện, lõi thép hút nắp làm các tiếp điểm đổi trạng thái, cho phép điều khiển động cơ công suất lớn từ xa bằng tín hiệu điện nhỏ.\nNó không đo dòng, không biến đổi điện áp và không dùng để lọc nhiễu."
  },
  {
    "id": "T12_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Tiếp điểm chính của contactor",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tiếp điểm chính của contactor được dùng trong mạch nào?",
    "options": [
      "Mạch nối đất bảo vệ",
      "Mạch động lực (mạch công suất đưa điện tới động cơ)",
      "Mạch tín hiệu báo đèn",
      "Mạch điều khiển điện áp thấp bằng vi điều khiển"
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
    "topic": "Trạng thái tiếp điểm khi cuộn hút có điện",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi cuộn hút của contactor có điện thì các tiếp điểm thay đổi trạng thái như thế nào?",
    "options": [
      "Tiếp điểm thường mở vẫn mở, thường đóng vẫn đóng",
      "Tiếp điểm thường mở đóng lại, tiếp điểm thường đóng mở ra",
      "Tất cả tiếp điểm đều đóng lại",
      "Tất cả tiếp điểm đều mở ra"
    ],
    "correctIndex": 1,
    "hint": "Từ 'thường' chỉ trạng thái khi cuộn hút chưa có điện.",
    "explanation": "Trạng thái 'thường mở' (NO) và 'thường đóng' (NC) được định nghĩa lúc cuộn hút chưa có điện. Khi cuộn hút có điện, lõi thép hút nên mọi tiếp điểm đảo trạng thái: NO đóng lại, NC mở ra. Khi cuộn hút mất điện, lò xo đưa các tiếp điểm về vị trí ban đầu.\nCác phương án còn lại bỏ qua việc tiếp điểm NC và NO tác động ngược nhau."
  },
  {
    "id": "T12_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Mạch tự giữ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong mạch khởi động động cơ có tự giữ, tiếp điểm phụ của contactor được mắc như thế nào với nút nhấn Start (thường mở)?",
    "options": [
      "Tiếp điểm phụ thường đóng mắc song song với nút Start",
      "Tiếp điểm phụ thường mở mắc nối tiếp với nút Start",
      "Tiếp điểm phụ thường mở mắc song song với nút Start",
      "Tiếp điểm phụ thường đóng mắc nối tiếp với nút Stop và Start"
    ],
    "correctIndex": 2,
    "hint": "Sau khi nhả nút Start, cuộn hút phải vẫn có điện nhờ một đường khác.",
    "explanation": "1) Ấn Start: cuộn hút có điện, contactor hút, tiếp điểm phụ thường mở đóng lại.\n2) Tiếp điểm này mắc song song với Start nên khi nhả nút Start, cuộn hút vẫn được cấp điện qua tiếp điểm phụ: đó là tự giữ (duy trì).\n3) Ấn Stop (thường đóng, nối tiếp) làm mất điện cuộn hút, tự giữ cũng mất. Nhờ vậy khi mất điện lưới rồi có lại, động cơ không tự chạy lại, bảo đảm an toàn.\nNối tiếp với Start thì không tự giữ được, vì tiếp điểm chưa đóng khi chưa ấn Start."
  },
  {
    "id": "T12_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Rơle trung gian",
    "category": "theory",
    "difficulty": "medium",
    "question": "Rơle trung gian thường được dùng với mục đích nào trong mạch điều khiển?",
    "options": [
      "Bảo vệ động cơ khi quá tải",
      "Khuếch đại tín hiệu điều khiển và tăng số tiếp điểm điều khiển",
      "Chuyển dòng một chiều thành xoay chiều",
      "Đo nhiệt độ môi trường"
    ],
    "correctIndex": 1,
    "hint": "Rơle trung gian có cuộn hút nhỏ và nhiều cặp tiếp điểm.",
    "explanation": "Rơle trung gian có cấu tạo như contactor nhỏ, cuộn hút dùng dòng bé, nhiều cặp tiếp điểm. Nó dùng để khuếch đại tín hiệu (tín hiệu nhỏ điều khiển mạch có dòng lớn hơn), nhân tiếp điểm và cách li mạch điều khiển điện áp thấp với mạch điện áp cao.\nBảo vệ quá tải là nhiệm vụ của rơle nhiệt; rơle trung gian không đo nhiệt độ, không đổi loại dòng điện."
  },
  {
    "id": "T12_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Khóa liên động đảo chiều quay",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong mạch đảo chiều quay động cơ ba pha dùng hai contactor (thuận và nghịch), vì sao phải có khóa liên động giữa hai contactor?",
    "options": [
      "Để giảm điện áp đặt vào động cơ",
      "Để tăng tốc độ động cơ",
      "Để động cơ tự đảo chiều liên tục",
      "Để hai contactor không thể cùng đóng, tránh ngắn mạch giữa các pha trong mạch động lực"
    ],
    "correctIndex": 3,
    "hint": "Hai contactor thuận, nghịch hoán đổi thứ tự hai dây pha.",
    "explanation": "Contactor thuận và nghịch cấp điện cho động cơ với thứ tự pha khác nhau (hoán đổi hai dây pha). Nếu cả hai cùng đóng thì hai dây pha bị nối thẳng với nhau qua các tiếp điểm chính, gây ngắn mạch pha - pha rất nguy hiểm.\nKhóa liên động (dùng tiếp điểm phụ thường đóng của contactor này mắc nối tiếp vào cuộn hút của contactor kia, hoặc khóa cơ khí) bảo đảm khi một contactor đã đóng thì contactor còn lại không thể đóng. Khóa liên động không liên quan đến tốc độ hay điện áp động cơ."
  },
  {
    "id": "T12_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Vị trí tiếp điểm rơle nhiệt trong mạch điều khiển",
    "category": "application",
    "difficulty": "hard",
    "question": "Để rơle nhiệt cắt contactor khi động cơ quá tải, tiếp điểm của rơle nhiệt phải đặt ở vị trí nào?",
    "options": [
      "Tiếp điểm thường đóng của rơle nhiệt mắc nối tiếp trong mạch cuộn hút contactor",
      "Tiếp điểm thường mở mắc nối tiếp với nút Stop",
      "Tiếp điểm thường đóng mắc song song với cuộn hút",
      "Tiếp điểm thường mở của rơle nhiệt mắc song song với nút Start"
    ],
    "correctIndex": 0,
    "hint": "Khi quá tải thì tiếp điểm phải ngắt (mở) mạch cuộn hút.",
    "explanation": "Phần tử nhiệt của rơle nhiệt mắc nối tiếp trong mạch động lực; tiếp điểm của nó (loại thường đóng) mắc nối tiếp trong mạch điều khiển với cuộn hút. Khi quá tải, băng kép nóng cong, mở tiếp điểm thường đóng này, cuộn hút mất điện, contactor nhả, động cơ dừng.\nNếu dùng tiếp điểm thường mở thì ở trạng thái bình thường mạch cuộn hút hở, động cơ không chạy được; mắc song song với cuộn hút hay với Start sẽ không cắt được mạch."
  },
  {
    "id": "T12_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Cấp sai điện áp cho cuộn hút",
    "category": "application",
    "difficulty": "hard",
    "question": "Một contactor có cuộn hút định mức 220 V xoay chiều, nếu vô ý cấp vào hai pha của lưới 380 V thì có thể xảy ra điều gì?",
    "options": [
      "Contactor hoạt động bình thường nhưng nhả chậm hơn",
      "Điện áp trên cuộn hút giảm xuống còn 127 V",
      "Contactor không hút nhưng cuộn hút không bị hỏng",
      "Dòng qua cuộn hút tăng rất lớn, cuộn dây nóng và có thể cháy"
    ],
    "correctIndex": 3,
    "hint": "Điện áp đặt vào cuộn dây lớn hơn định mức 380/220 ≈ 1,7 lần.",
    "explanation": "Cuộn hút thiết kế để làm việc ở 220 V. Cấp 380 V (gấp khoảng 1,73 lần định mức), dòng điện và từ thông tăng vượt mức, tổn hao đồng và tổn hao sắt tăng mạnh, cuộn dây nóng nhanh, cháy cách điện trong thời gian ngắn.\nĐiện áp 380 V đặt trực tiếp lên cuộn nên không giảm xuống 127 V. Ngược lại, nếu cấp điện áp quá thấp thì cuộn hút không đủ lực hút, contactor kêu rung và cũng nóng cuộn dây."
  },
  {
    "id": "T12_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Sơ đồ nguyên lí và sơ đồ lắp đặt",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sự khác nhau cơ bản giữa sơ đồ nguyên lí và sơ đồ lắp đặt của mạng điện là gì?",
    "options": [
      "Hai sơ đồ hoàn toàn giống nhau",
      "Sơ đồ nguyên lí chỉ vẽ nguồn, sơ đồ lắp đặt chỉ vẽ tải",
      "Sơ đồ nguyên lí thể hiện mối liên hệ điện giữa các phần tử; sơ đồ lắp đặt thể hiện vị trí thực tế lắp các phần tử",
      "Sơ đồ nguyên lí thể hiện vị trí lắp, sơ đồ lắp đặt thể hiện nguyên lí"
    ],
    "correctIndex": 2,
    "hint": "Một sơ đồ trả lời câu hỏi 'hoạt động thế nào', sơ đồ kia trả lời 'đặt ở đâu'.",
    "explanation": "Sơ đồ nguyên lí vẽ các phần tử bằng kí hiệu và nối chúng theo quan hệ điện, giúp hiểu nguyên lí làm việc, không cần đúng vị trí thực. Sơ đồ lắp đặt chỉ rõ vị trí đặt các phần tử (bảng điện, công tắc, ổ cắm, đèn) và đường đi của dây dẫn trong thực tế, dùng để thi công.\nHai loại sơ đồ phục vụ hai mục đích khác nhau nên không thể coi như nhau."
  },
  {
    "id": "T12_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Thứ tự các phần tử mạng điện trong nhà",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo chiều dòng điện từ lưới vào nhà, thứ tự thiết bị ở bảng điện tổng thường là:",
    "options": [
      "Thiết bị tiêu thụ → aptomat → công tơ",
      "Công tơ → thiết bị tiêu thụ → aptomat tổng",
      "Công tơ điện → aptomat tổng → các aptomat nhánh → thiết bị tiêu thụ",
      "Aptomat nhánh → công tơ → aptomat tổng → thiết bị"
    ],
    "correctIndex": 2,
    "hint": "Điện năng đi qua công tơ ngay khi vào nhà để được tính toàn bộ lượng điện sử dụng.",
    "explanation": "Điện từ lưới đi qua công tơ để đo điện năng toàn nhà, tiếp đến aptomat tổng để đóng cắt và bảo vệ toàn bộ mạng, sau đó chia ra các aptomat nhánh (chiếu sáng, ổ cắm, điều hòa, bình nóng lạnh...) rồi mới đến thiết bị tiêu thụ.\nThứ tự khác sai vì công tơ phải đo mọi tải, và khí cụ bảo vệ phải đặt trước tải mà nó bảo vệ."
  },
  {
    "id": "T12_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Công tơ điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công tơ điện dùng để đo đại lượng nào và có đơn vị thông dụng là gì?",
    "options": [
      "Điện năng tiêu thụ, đơn vị kWh",
      "Công suất tức thời, đơn vị kW",
      "Dòng điện, đơn vị A",
      "Điện áp, đơn vị V"
    ],
    "correctIndex": 0,
    "hint": "Tiền điện hằng tháng tính theo số 'đơn vị' điện đã dùng.",
    "explanation": "Công tơ điện đo điện năng A = P.t tiêu thụ của hộ dùng điện. Đơn vị thông dụng là kilôoát giờ (kWh), còn gọi là 1 'số' điện: 1 kWh = 1000 W × 1 h = 3,6 × 10⁶ J.\nCông suất đo bằng oát kế (kW); điện áp đo bằng vôn kế; dòng điện đo bằng ampe kế.\nMẹo nhớ: công tơ đo năng lượng đã dùng (kWh), còn công suất chỉ cho biết mức tiêu thụ tại từng thời điểm. Tiền điện hằng tháng được tính bằng số kWh nhân với đơn giá nên cần dùng công tơ để lấy số liệu."
  },
  {
    "id": "T12_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Công tắc mắc vào dây pha",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vì sao công tắc điện trong mạng điện một pha phải mắc nối tiếp ở dây pha mà không mắc ở dây trung tính?",
    "options": [
      "Vì dây trung tính không dẫn điện được",
      "Để điện áp trên thiết bị tăng lên 380 V",
      "Để khi tắt công tắc thì thiết bị không còn mang điện áp so với đất, an toàn khi chạm vào",
      "Để thiết bị tiêu thụ ít điện hơn"
    ],
    "correctIndex": 2,
    "hint": "Dây pha có điện thế so với đất khoảng 220 V, còn dây trung tính gần 0 V.",
    "explanation": "Dây pha có điện thế 220 V so với đất, còn dây trung tính có điện thế xấp xỉ 0. Nếu công tắc đặt ở dây trung tính thì khi tắt, dây pha vẫn nối tới thiết bị; người chạm vào phần mang điện của đèn, quạt khi sửa chữa vẫn có thể bị điện giật.\nĐặt công tắc ở dây pha thì khi tắt, thiết bị được cách li khỏi dây pha, an toàn hơn. Vị trí công tắc không làm thay đổi điện năng hay điện áp trên thiết bị."
  },
  {
    "id": "T12_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Chọn tiết diện dây dẫn",
    "category": "application",
    "difficulty": "medium",
    "question": "Dây đồng dùng trong nhà có mật độ dòng điện cho phép 6 A/mm². Để dẫn dòng 15 A thì tiết diện dây tối thiểu cần là:",
    "options": [
      "6 mm²",
      "90 mm²",
      "1,5 mm²",
      "2,5 mm²"
    ],
    "correctIndex": 3,
    "hint": "S = I/J với J là mật độ dòng cho phép.",
    "explanation": "1) Công thức: S ≥ I/J.\n2) Thay số: S ≥ 15/6 = 2,5 mm².\n3) Vậy dây 2,5 mm² là tiết diện chuẩn nhỏ nhất đáp ứng.\nDây 1,5 mm² chỉ chịu được 1,5 × 6 = 9 A, sẽ nóng quá mức khi tải 15 A; 6 mm² và 90 mm² quá lớn, tốn kém. Đáp án 90 mm² có từ phép nhân 15 × 6 do nhầm chiều công thức."
  },
  {
    "id": "T12_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Dòng điện của mạch ổ cắm",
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
    "topic": "Mạch đèn cầu thang",
    "category": "application",
    "difficulty": "medium",
    "question": "Muốn điều khiển một bóng đèn ở cầu thang từ hai vị trí (tầng trên và tầng dưới) độc lập nhau thì dùng loại công tắc nào?",
    "options": [
      "Một công tắc hai cực và một ổ cắm",
      "Hai công tắc ba cực (công tắc hai ngả) nối với nhau bằng hai dây",
      "Hai công tắc hai cực mắc nối tiếp",
      "Hai công tắc hai cực mắc song song"
    ],
    "correctIndex": 1,
    "hint": "Mỗi công tắc phải chuyển được mạch sang một trong hai đường dây.",
    "explanation": "Hai công tắc ba cực (3 chân, loại chuyển mạch) có chân chung nối nguồn (công tắc 1) và đèn (công tắc 2); hai chân còn lại của hai công tắc được nối chéo với nhau bằng hai dây. Khi đổi vị trí ở bất kì công tắc nào thì trạng thái sáng/tắt của đèn đổi, nên bật tắt được từ cả hai nơi.\nHai công tắc hai cực nối tiếp thì cả hai phải đóng đèn mới sáng; mắc song song thì chỉ cần một công tắc đóng là đèn sáng nhưng không thể tắt từ nơi kia."
  },
  {
    "id": "T12_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Chọn aptomat tổng",
    "category": "application",
    "difficulty": "hard",
    "question": "Một ngôi nhà có điều hòa 2,2 kW, bình nóng lạnh 2,5 kW, bếp từ 2 kW và các thiết bị khác 0,8 kW (tổng 7,5 kW). Với hệ số đồng thời 0,7, điện áp 220 V, cosφ = 1, dòng định mức aptomat tổng nên chọn trong dãy 16 - 20 - 25 - 32 - 40 - 63 A (hệ số dự phòng 1,25) là:",
    "options": [
      "63 A",
      "32 A",
      "40 A",
      "20 A"
    ],
    "correctIndex": 1,
    "hint": "Công suất tính toán P_tt = P × k_đt; I = P_tt/U; nhân hệ số dự phòng.",
    "explanation": "1) Công suất tính toán: P_tt = 7,5 × 0,7 = 5,25 kW.\n2) Dòng làm việc: I = 5250/220 ≈ 23,9 A.\n3) Có dự phòng: 1,25 × 23,9 ≈ 29,8 A, chọn giá trị chuẩn nhỏ nhất không nhỏ hơn là 32 A.\nAptomat 20 A nhỏ hơn dòng làm việc nên sẽ nhảy; 40 A và 63 A lớn hơn mức cần thiết, mất tác dụng bảo vệ dây dẫn (nhất là khi dây tổng chọn theo 32 A)."
  },
  {
    "id": "T12_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Sụt áp trên dây dẫn",
    "category": "application",
    "difficulty": "hard",
    "question": "Dây đồng tiết diện 2,5 mm², điện trở suất 1,7 × 10⁻⁸ Ω.m, dài 50 m kéo đến tải (chiều dài đường đi và về tổng cộng 100 m), dòng tải 15 A. Độ sụt điện áp trên dây xấp xỉ là:",
    "options": [
      "5,1 V",
      "0,68 V",
      "10,2 V",
      "102 V"
    ],
    "correctIndex": 2,
    "hint": "R = ρL/S với L là tổng chiều dài dây đi và về; ΔU = I.R.",
    "explanation": "1) Điện trở dây: R = ρL/S = 1,7×10⁻⁸ × 100/(2,5×10⁻⁶) = 0,68 Ω.\n2) Sụt áp: ΔU = I.R = 15 × 0,68 = 10,2 V, tức khoảng 4,6% của 220 V, nằm ở mức giới hạn cho phép (thường ≤ 5%).\nĐáp án 5,1 V do chỉ tính dây đi (50 m) mà quên dây về; 0,68 là điện trở (đơn vị Ω), không phải điện áp; 102 V sai do dịch bậc 10."
  },
  {
    "id": "T12_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Chia mạch điện trong nhà",
    "category": "theory",
    "difficulty": "hard",
    "question": "Khi thiết kế mạng điện trong nhà, vì sao nên chia thành nhiều mạch nhánh (chiếu sáng, ổ cắm, điều hòa, bình nước nóng...) mỗi mạch có aptomat riêng?",
    "options": [
      "Để tiêu thụ nhiều điện hơn",
      "Để sự cố ở một mạch không làm mất điện cả nhà, dễ tìm lỗi và đặt dây - aptomat phù hợp từng tải",
      "Để không cần dùng dây nối đất",
      "Để tăng điện áp trên mỗi mạch"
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
    "topic": "Nguyên lí của bàn là điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bàn là điện hoạt động dựa trên tác dụng nào của dòng điện?",
    "options": [
      "Tác dụng từ: nam châm điện sinh ra lực",
      "Tác dụng phát quang: phát ra ánh sáng",
      "Tác dụng hóa học: phân li chất điện phân",
      "Tác dụng nhiệt: dây đốt (điện trở) nóng lên khi có dòng điện chạy qua"
    ],
    "correctIndex": 3,
    "hint": "Bàn là có dây đốt làm bằng hợp kim điện trở suất lớn, chịu nhiệt tốt.",
    "explanation": "Bàn là điện là đồ dùng loại điện - nhiệt. Phần tử chính là dây đốt (điện trở) làm bằng hợp kim niken - crom có điện trở suất lớn và chịu được nhiệt độ cao. Dòng điện chạy qua gây ra nhiệt Q = I²Rt làm nóng đế bàn là.\nTác dụng từ, hóa học và phát quang là nguyên lí của các thiết bị khác như quạt, mạ điện, đèn."
  },
  {
    "id": "T12_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Phân loại đồ dùng điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo nguyên lí biến đổi năng lượng, quạt điện và máy giặt thuộc nhóm đồ dùng điện nào?",
    "options": [
      "Điện - quang",
      "Điện - nhiệt",
      "Điện - hóa",
      "Điện - cơ"
    ],
    "correctIndex": 3,
    "hint": "Hai thiết bị này đều biến điện năng thành chuyển động quay.",
    "explanation": "Quạt điện, máy giặt, máy bơm nước dùng động cơ điện biến điện năng thành cơ năng nên thuộc nhóm điện - cơ. Bàn là, bếp điện, nồi cơm điện thuộc nhóm điện - nhiệt; bóng đèn thuộc nhóm điện - quang; thiết bị mạ điện, sạc ắc quy thuộc nhóm điện - hóa.\nCần phân biệt dạng năng lượng ra có ích để xếp nhóm đúng."
  },
  {
    "id": "T12_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Ý nghĩa số liệu kĩ thuật trên nhãn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trên nhãn một bàn là ghi '220 V - 1000 W'. Số liệu này cho biết điều gì?",
    "options": [
      "Dòng điện định mức 220 A và điện áp 1000 V",
      "Điện áp tối đa 1000 V và công suất 220 W",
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
    "topic": "Điện năng tiêu thụ của bàn là",
    "category": "application",
    "difficulty": "medium",
    "question": "Một bàn là 220 V - 1000 W dùng ở điện áp định mức trong 2 giờ. Điện năng tiêu thụ là:",
    "options": [
      "1000 kWh",
      "0,5 kWh",
      "2000 kWh",
      "2 kWh"
    ],
    "correctIndex": 3,
    "hint": "A = P.t, đổi công suất sang kW và thời gian sang giờ.",
    "explanation": "1) Công thức: A = P.t.\n2) Đổi: P = 1000 W = 1 kW, t = 2 h.\n3) A = 1 × 2 = 2 kWh = 2 'số' điện (hay 7,2 × 10⁶ J).\nĐáp án 2000 kWh do để nguyên W mà gán đơn vị kWh; 0,5 kWh do chia thay vì nhân (P/t); 1000 kWh là chỉ lấy số của công suất.\nMẹo nhớ: khi đơn vị công suất là kW và thời gian là giờ thì điện năng ra kWh. Điện năng tiêu thụ tăng theo cả công suất lẫn thời gian, nên 1 kW dùng 2 giờ cho đúng 2 kWh, không thể là hàng nghìn kWh."
  },
  {
    "id": "T12_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Dòng điện định mức của nồi cơm điện",
    "category": "application",
    "difficulty": "medium",
    "question": "Nồi cơm điện có công suất 700 W, điện áp định mức 220 V (tải thuần trở). Dòng điện định mức xấp xỉ là:",
    "options": [
      "0,31 A",
      "3,18 A",
      "154 A",
      "7,0 A"
    ],
    "correctIndex": 1,
    "hint": "Công suất P = U.I nên I = P/U.",
    "explanation": "1) Nồi cơm điện là tải thuần trở nên cosφ = 1.\n2) I = P/U = 700/220 ≈ 3,18 A.\nĐáp án 0,31 A do chia ngược (220/700); 154 A do nhân (700 × 0,22); 7,0 A do lấy 700 chia 100 một cách tùy tiện. Biết dòng định mức giúp chọn dây và ổ cắm phù hợp.\nKiểm tra bằng cách khác: điện trở của nồi R = U²/P = 220²/700 ≈ 69,1 Ω nên I = U/R = 220/69,1 ≈ 3,18 A, trùng kết quả. Với dòng này, dây 0,75 - 1 mm² và ổ cắm 10 A là đủ, còn 154 A (cần dây hàng chục mm²) hay 0,31 A (chỉ đủ cho một bóng đèn nhỏ) đều không thể là dòng của nồi cơm 700 W."
  },
  {
    "id": "T12_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Điện trở dây đốt bếp điện",
    "category": "application",
    "difficulty": "medium",
    "question": "Bếp điện ghi 220 V - 1000 W. Điện trở của dây đốt (khi làm việc ở điện áp định mức) xấp xỉ là:",
    "options": [
      "22 Ω",
      "220 Ω",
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
    "topic": "Điện năng của quạt điện",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quạt điện có công suất 60 W chạy 8 giờ mỗi ngày. Điện năng tiêu thụ trong 30 ngày là:",
    "options": [
      "1,8 kWh",
      "14,4 kWh",
      "144 kWh",
      "0,48 kWh"
    ],
    "correctIndex": 1,
    "hint": "A = P.t với t = 8 × 30 giờ; đổi W ra kW.",
    "explanation": "1) Tổng thời gian: t = 8 × 30 = 240 h.\n2) Công suất: P = 60 W = 0,06 kW.\n3) A = P.t = 0,06 × 240 = 14,4 kWh.\nĐáp án 0,48 kWh chỉ là một ngày (0,06 × 8); 1,8 kWh do nhân 60 × 30 mà bỏ giờ; 144 kWh sai bậc 10 do đổi đơn vị sai.\nKiểm tra bằng cách khác: mỗi ngày quạt dùng 60 W × 8 h = 480 Wh = 0,48 kWh; nhân 30 ngày được 14,4 kWh. Với giá điện 2500 đ/kWh thì tiền điện của quạt khoảng 36 000 đồng/tháng, hợp lí với thực tế; con số 144 kWh (360 000 đồng) là quá lớn cho một chiếc quạt 60 W."
  },
  {
    "id": "T12_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Công suất khi điện áp thấp hơn định mức",
    "category": "application",
    "difficulty": "hard",
    "question": "Một bàn là 220 V - 1000 W (coi điện trở dây đốt không đổi) được cắm nhầm vào nguồn 110 V. Công suất thực tế của bàn là là:",
    "options": [
      "1000 W",
      "125 W",
      "500 W",
      "250 W"
    ],
    "correctIndex": 3,
    "hint": "R không đổi: P = U²/R, nên P tỉ lệ với U².",
    "explanation": "1) Điện trở dây đốt: R = U²/P = 220²/1000 = 48,4 Ω.\n2) Công suất ở 110 V: P' = U'²/R = 110²/48,4 = 12100/48,4 = 250 W.\n3) Hoặc P'/P = (U'/U)² = (1/2)² = 1/4 nên P' = 250 W.\nĐáp án 500 W do cho rằng P tỉ lệ thuận với U; 1000 W là công suất định mức ở 220 V; 125 W do bình phương thêm một lần nữa."
  },
  {
    "id": "T12_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Điện năng của nồi cơm điện",
    "category": "application",
    "difficulty": "hard",
    "question": "Nồi cơm điện 700 W nấu cơm trong 40 phút, sau đó chuyển sang chế độ giữ ấm 50 W trong 4 giờ. Điện năng tiêu thụ trong cả quá trình xấp xỉ là:",
    "options": [
      "0,47 kWh",
      "3,27 kWh",
      "0,2 kWh",
      "0,67 kWh"
    ],
    "correctIndex": 3,
    "hint": "Tính điện năng từng giai đoạn A = P.t (đổi phút ra giờ) rồi cộng lại.",
    "explanation": "1) Giai đoạn nấu: A₁ = 0,7 kW × (40/60) h ≈ 0,467 kWh.\n2) Giai đoạn giữ ấm: A₂ = 0,05 kW × 4 h = 0,2 kWh.\n3) Tổng: A = A₁ + A₂ ≈ 0,667 ≈ 0,67 kWh.\nĐáp án 0,47 kWh bỏ qua giai đoạn giữ ấm; 0,2 kWh chỉ tính giữ ấm; 3,27 kWh do dùng 700 W cho cả 4 giờ 40 phút."
  },
  {
    "id": "T12_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Hiệu suất của ấm điện",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ấm điện 220 V - 1000 W đun 2 lít nước (khối lượng 2 kg, nhiệt dung riêng 4200 J/kg.K) từ 25 °C đến 100 °C trong 11 phút ở điện áp định mức. Hiệu suất của ấm xấp xỉ là:",
    "options": [
      "57,3%",
      "80%",
      "95,5%",
      "105%"
    ],
    "correctIndex": 2,
    "hint": "H = Q_ích/Q_toàn phần; Q_ích = m.c.Δt, Q_toàn phần = P.t.",
    "explanation": "1) Nhiệt lượng có ích: Q_ích = m.c.Δt = 2 × 4200 × (100 - 25) = 630 000 J.\n2) Điện năng tiêu thụ: Q_tp = P.t = 1000 × (11 × 60) = 660 000 J.\n3) Hiệu suất: H = 630 000/660 000 ≈ 0,955 = 95,5%.\nĐáp án 105% vô lí vì hiệu suất không thể lớn hơn 100% (do lấy ngược Q_tp/Q_ích); 57,3% do lấy thời gian 11 (phút) thay vì 660 s trong Q_tp; 80% là con số tùy tiện, không suy ra được từ số liệu."
  },
  {
    "id": "T12_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Công suất lạnh của điều hòa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công suất lạnh của máy điều hòa không khí thường được ghi bằng đơn vị nào?",
    "options": [
      "Vôn (V)",
      "BTU/h (hoặc HP)",
      "Ampe giờ (Ah)",
      "Lux"
    ],
    "correctIndex": 1,
    "hint": "Máy điều hòa 9000 hoặc 12000 là số ghi theo đơn vị này.",
    "explanation": "Công suất lạnh (khả năng lấy nhiệt khỏi phòng) của điều hòa thường được ghi bằng BTU/h (1 BTU/h ≈ 0,293 W) hoặc mã lực HP (1 HP ≈ 9000 BTU/h). Điều hòa 9000 BTU/h phù hợp phòng khoảng 15 m², 12000 BTU/h phù hợp phòng khoảng 20 - 25 m².\nLux là đơn vị độ rọi, Ah là đơn vị dung lượng ắc quy, V là đơn vị điện áp."
  },
  {
    "id": "T12_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Nhãn năng lượng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi chọn mua tủ lạnh, nhãn năng lượng có nhiều sao hơn (ví dụ 5 sao so với 3 sao) cho biết điều gì?",
    "options": [
      "Thiết bị có hiệu suất sử dụng năng lượng cao hơn, tiết kiệm điện hơn",
      "Thiết bị có công suất tiêu thụ lớn hơn",
      "Thiết bị có dung tích lớn hơn",
      "Thiết bị có giá rẻ hơn"
    ],
    "correctIndex": 0,
    "hint": "Nhãn năng lượng xếp hạng mức hiệu quả sử dụng điện của sản phẩm.",
    "explanation": "Nhãn năng lượng (nhãn tiết kiệm năng lượng) xếp hạng thiết bị theo hiệu suất sử dụng năng lượng; số sao càng nhiều nghĩa là càng tiết kiệm điện, với cùng công dụng thì tiêu thụ ít điện năng hơn. Do đó dù giá mua ban đầu có thể cao hơn, về lâu dài sẽ tiết kiệm tiền điện.\nNhãn không cho biết dung tích hay giá bán."
  },
  {
    "id": "T12_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Nguyên lí làm lạnh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong điều hòa và tủ lạnh, chất làm lạnh (môi chất) tuần hoàn qua các bộ phận chính nào?",
    "options": [
      "Dàn nóng → dàn lạnh → máy nén → van tiết lưu",
      "Dàn lạnh → máy nén → van tiết lưu → dàn nóng",
      "Máy nén → dàn nóng → van tiết lưu → dàn lạnh → trở về máy nén",
      "Máy nén → dàn lạnh → dàn nóng → van tiết lưu"
    ],
    "correctIndex": 2,
    "hint": "Môi chất được nén nóng lên rồi tỏa nhiệt trước khi giãn nở và hấp thụ nhiệt.",
    "explanation": "Máy nén nén hơi môi chất lên áp suất và nhiệt độ cao; hơi nóng tỏa nhiệt ra ngoài ở dàn nóng và ngưng tụ thành lỏng; qua van tiết lưu (ống mao dẫn) áp suất giảm, môi chất lạnh đi; ở dàn lạnh môi chất bay hơi, hấp thụ nhiệt của phòng (hoặc ngăn tủ) và làm lạnh; hơi lại trở về máy nén tiếp tục chu trình.\nCác thứ tự khác đảo trình tự nén - ngưng tụ - tiết lưu - bay hơi nên sai."
  },
  {
    "id": "T12_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Điều hòa inverter",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ưu điểm chủ yếu giúp điều hòa inverter tiết kiệm điện hơn điều hòa thông thường là:",
    "options": [
      "Không cần dàn nóng",
      "Máy nén luôn chạy hết công suất",
      "Máy nén thay đổi tốc độ nhờ biến tần, giữ nhiệt độ ổn định thay vì bật - tắt liên tục",
      "Dùng điện một chiều trực tiếp từ lưới"
    ],
    "correctIndex": 2,
    "hint": "Biến tần (inverter) thay đổi tần số dòng cấp cho động cơ máy nén.",
    "explanation": "Điều hòa thông thường dùng máy nén chạy tốc độ cố định, đạt nhiệt độ thì ngắt, nóng lên thì bật lại với dòng khởi động lớn. Điều hòa inverter dùng biến tần thay đổi tần số điện cấp cho máy nén (n₁ = 60f/p), nên chạy chậm lại khi phòng đã đủ lạnh, duy trì nhiệt độ ổn định, giảm dòng khởi động, ít ồn và tiết kiệm điện khoảng 30 - 50%.\nMáy luôn chạy hết công suất sẽ tốn điện hơn; mọi điều hòa đều cần dàn nóng."
  },
  {
    "id": "T12_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tính tiền điện bậc thang",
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
    "topic": "Quy đổi BTU/h sang W",
    "category": "application",
    "difficulty": "medium",
    "question": "Điều hòa có công suất lạnh 12 000 BTU/h. Biết 1 BTU/h ≈ 0,293 W, công suất lạnh tương đương xấp xỉ:",
    "options": [
      "1,0 kW",
      "3,5 kW",
      "41 kW",
      "12 kW"
    ],
    "correctIndex": 1,
    "hint": "Nhân số BTU/h với 0,293 để ra oát.",
    "explanation": "1) Công thức: P = 12 000 × 0,293 W.\n2) P ≈ 3516 W ≈ 3,5 kW.\nĐáp án 12 kW coi BTU/h bằng W; 1,0 kW do chia sai; 41 kW do nhân với 3,412 (hệ số đổi ngược W sang BTU/h). Lưu ý đây là công suất lạnh, còn công suất điện tiêu thụ của điều hòa chỉ khoảng 1 - 1,2 kW."
  },
  {
    "id": "T12_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Hệ số hiệu suất năng lượng EER",
    "category": "application",
    "difficulty": "medium",
    "question": "Điều hòa có công suất lạnh 3,5 kW và công suất điện tiêu thụ 1,0 kW. Hệ số hiệu suất năng lượng EER (tỉ số công suất lạnh trên công suất điện) bằng:",
    "options": [
      "3,5",
      "4,5",
      "2,5",
      "0,29"
    ],
    "correctIndex": 0,
    "hint": "EER = công suất lạnh/công suất điện tiêu thụ.",
    "explanation": "1) Công thức: EER = P_lạnh/P_điện.\n2) EER = 3,5/1,0 = 3,5.\n3) Ý nghĩa: mỗi 1 kWh điện tiêu thụ sinh ra 3,5 kWh lạnh; EER càng lớn thiết bị càng tiết kiệm điện.\nĐáp án 0,29 do lấy ngược tỉ số; 4,5 do cộng 3,5 + 1; 2,5 do trừ 3,5 - 1. Máy lạnh có thể có EER lớn hơn 1 vì nó chỉ 'vận chuyển' nhiệt chứ không sinh nhiệt."
  },
  {
    "id": "T12_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tiền điện của điều hòa",
    "category": "application",
    "difficulty": "hard",
    "question": "Điều hòa tiêu thụ trung bình 1 kW khi chạy, dùng 8 giờ mỗi ngày trong 30 ngày. Với giá điện trung bình 2500 đ/kWh, tiền điện của riêng điều hòa trong tháng là:",
    "options": [
      "75 000 đồng",
      "600 000 đồng",
      "6 000 000 đồng",
      "20 000 đồng"
    ],
    "correctIndex": 1,
    "hint": "Điện năng A = P.t (kWh), rồi nhân với đơn giá.",
    "explanation": "1) Điện năng: A = 1 kW × 8 h × 30 ngày = 240 kWh.\n2) Tiền điện: T = 240 × 2500 = 600 000 đồng.\nĐáp án 75 000 đồng do nhân 30 × 2500 (bỏ qua 8 giờ); 20 000 đồng do 8 × 2500; 6 000 000 đồng sai bậc 10. Điều hòa là thiết bị tốn điện bậc nhất trong gia đình nên cần dùng hợp lí."
  },
  {
    "id": "T12_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Điện năng tủ lạnh",
    "category": "application",
    "difficulty": "hard",
    "question": "Tủ lạnh có công suất 150 W khi máy nén chạy; máy nén hoạt động trung bình 40% thời gian của một ngày (24 giờ). Điện năng tủ lạnh tiêu thụ mỗi ngày là:",
    "options": [
      "2,16 kWh",
      "1,44 kWh",
      "3,6 kWh",
      "0,06 kWh"
    ],
    "correctIndex": 1,
    "hint": "Thời gian chạy thực tế = 0,4 × 24 giờ.",
    "explanation": "1) Thời gian máy nén chạy: t = 0,4 × 24 = 9,6 h.\n2) Điện năng: A = P.t = 0,15 kW × 9,6 h = 1,44 kWh/ngày (khoảng 43 kWh/tháng).\nĐáp án 3,6 kWh do tính chạy liên tục 24 giờ (0,15 × 24); 2,16 kWh ứng với 60% thời gian; 0,06 kWh do 150 × 0,4 = 60 Wh nhưng quên nhân với 24 giờ."
  },
  {
    "id": "T12_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Tiết kiệm tiền khi đổi điều hòa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một điều hòa thường tiêu thụ 1000 W, một điều hòa inverter cùng công suất lạnh tiêu thụ trung bình 700 W. Cùng chạy 8 giờ/ngày, 30 ngày, giá 2500 đ/kWh, dùng điều hòa inverter tiết kiệm được bao nhiêu tiền mỗi tháng?",
    "options": [
      "420 000 đồng",
      "180 000 đồng",
      "600 000 đồng",
      "72 000 đồng"
    ],
    "correctIndex": 1,
    "hint": "Điện năng chênh lệch = (1,0 - 0,7) kW × 240 h.",
    "explanation": "1) Công suất chênh lệch: 1,0 - 0,7 = 0,3 kW.\n2) Điện năng tiết kiệm: 0,3 × 8 × 30 = 72 kWh.\n3) Tiền tiết kiệm: 72 × 2500 = 180 000 đồng/tháng.\nĐáp án 600 000 đồng là tiền điện của điều hòa thường; 420 000 đồng là tiền điện của điều hòa inverter (0,7 × 240 × 2500); 72 000 đồng là số kWh tiết kiệm chứ không phải số tiền."
  },
  {
    "id": "T12_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Điện áp an toàn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điện áp nào sau đây được coi là điện áp an toàn cho người trong điều kiện bình thường (khô ráo)?",
    "options": [
      "Không quá 220 V",
      "Không quá 36 V",
      "Không quá 110 V",
      "Không quá 380 V"
    ],
    "correctIndex": 1,
    "hint": "Đèn pin, đèn bàn học dùng điện áp thấp chỉ vài vôn đến vài chục vôn.",
    "explanation": "Theo quy định an toàn điện, điện áp an toàn đối với người ở điều kiện khô ráo thường lấy không quá 36 V; nơi ẩm ướt, dẫn điện tốt (hầm, nồi hơi) lấy không quá 12 V. Điện áp 110 V, 220 V, 380 V đều nguy hiểm vì có thể gây dòng điện đủ lớn qua cơ thể.\nVì vậy đèn dùng ở nơi ẩm ướt thường dùng biến áp hạ xuống 12 V hoặc 24 V."
  },
  {
    "id": "T12_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Ngưỡng dòng điện nguy hiểm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dòng điện xoay chiều 50 Hz đi qua cơ thể người có thể bắt đầu gây nguy hiểm đến tính mạng ở ngưỡng khoảng:",
    "options": [
      "30 A",
      "30 mA",
      "3 A",
      "0,3 mA"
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
    "topic": "Nối đất bảo vệ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nối đất bảo vệ cho thiết bị điện là biện pháp:",
    "options": [
      "Bọc kín thiết bị bằng vỏ nhựa",
      "Nối dây pha trực tiếp xuống đất để tiết kiệm điện",
      "Nối vỏ kim loại của thiết bị với hệ thống nối đất để dòng rò thoát xuống đất, hạn chế điện áp trên vỏ",
      "Giảm điện áp nguồn xuống 36 V"
    ],
    "correctIndex": 2,
    "hint": "Khi vỏ thiết bị bị chạm điện, dòng cần có đường thoát an toàn thay vì đi qua người.",
    "explanation": "Nối đất bảo vệ là nối các phần kim loại thông thường không mang điện (vỏ tủ lạnh, máy giặt, bình nóng lạnh...) với cọc hoặc lưới nối đất. Khi dây pha chạm vỏ, dòng sự cố thoát qua dây tiếp đất xuống đất, đồng thời làm aptomat hoặc RCD tác động cắt nguồn; điện áp trên vỏ được hạn chế nên người chạm vào ít nguy hiểm hơn.\nNối dây pha xuống đất là hành động gây ngắn mạch chứ không tiết kiệm điện; bọc vỏ nhựa là biện pháp cách điện, khác với nối đất."
  },
  {
    "id": "T12_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Dòng điện qua người chạm điện",
    "category": "application",
    "difficulty": "medium",
    "question": "Người chạm tay vào dây pha 220 V và đứng trên nền ẩm, coi điện trở cơ thể cùng với nền là 1500 Ω. Dòng điện qua người xấp xỉ là:",
    "options": [
      "6,8 mA",
      "147 mA",
      "1,47 mA",
      "330 mA"
    ],
    "correctIndex": 1,
    "hint": "Định luật Ôm: I = U/R.",
    "explanation": "1) Công thức: I = U/R.\n2) Thay số: I = 220/1500 ≈ 0,147 A = 147 mA.\n3) So với ngưỡng nguy hiểm 30 mA thì dòng này lớn gấp khoảng 5 lần, rất nguy hiểm đến tính mạng.\nĐáp án 6,8 mA là kết quả sai (1500/220 = 6,8 là số Ω mỗi vôn); 330 mA do nhân 220 × 1,5; 1,47 mA do sai bậc 100."
  },
  {
    "id": "T12_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Aptomat chống giật",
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
    "topic": "Điện áp bước",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi dây điện cao áp bị đứt rơi xuống đất, để thoát ra khỏi vùng nguy hiểm do điện áp bước ta nên làm gì?",
    "options": [
      "Chạy thật nhanh với những bước dài",
      "Nằm sấp lên mặt đất để cách xa dây",
      "Đứng yên dang hai chân thật rộng",
      "Chụm hai chân và nhảy từng bước nhỏ (hoặc bước thật nhỏ) ra xa"
    ],
    "correctIndex": 3,
    "hint": "Điện áp bước là hiệu điện thế giữa hai chân đặt ở hai điểm khác nhau trên mặt đất quanh điểm chạm.",
    "explanation": "Quanh điểm dây điện chạm đất, dòng điện lan tỏa làm điện thế mặt đất giảm dần theo khoảng cách. Hai chân đặt ở hai điểm khác nhau chịu hiệu điện thế (điện áp bước); bước càng dài thì hiệu điện thế càng lớn, dòng đi qua chân - cơ thể càng nguy hiểm.\nVì vậy phải chụm hai chân hoặc bước thật nhỏ, không chạy bước dài, không nằm sấp (làm tăng diện tích tiếp xúc), không dang chân rộng."
  },
  {
    "id": "T12_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Quy tắc trước khi sửa chữa điện",
    "category": "theory",
    "difficulty": "medium",
    "question": "Bước đầu tiên bắt buộc trước khi sửa chữa mạch điện trong nhà là:",
    "options": [
      "Đeo găng tay rồi sửa ngay khi còn điện",
      "Cắt nguồn điện (tắt aptomat/ cầu dao), treo biển báo và kiểm tra không còn điện bằng bút thử điện",
      "Đứng trên ghế sắt để tiện thao tác",
      "Chỉ cần tắt công tắc của thiết bị"
    ],
    "correctIndex": 1,
    "hint": "Phải bảo đảm mạch không còn mang điện trước khi chạm vào dây dẫn.",
    "explanation": "Quy tắc an toàn: (1) cắt nguồn điện bằng aptomat hoặc cầu dao của mạch cần sửa; (2) treo biển 'Cấm đóng điện, có người đang làm việc' hoặc có người canh; (3) dùng bút thử điện kiểm tra xác nhận không còn điện; (4) sửa chữa với dụng cụ cách điện.\nChỉ tắt công tắc thiết bị chưa đủ nếu công tắc đặt sai dây trung tính. Ghế sắt dẫn điện nên cực kì nguy hiểm."
  },
  {
    "id": "T12_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Điện áp trên vỏ thiết bị khi nối đất",
    "category": "application",
    "difficulty": "hard",
    "question": "Vỏ một thiết bị bị chạm dây pha 220 V. Điện trở nối đất vỏ thiết bị là R_đ = 4 Ω, điện trở nối đất của điểm trung tính nguồn là R₀ = 4 Ω (bỏ qua các điện trở khác). Điện áp xuất hiện trên vỏ thiết bị so với đất là:",
    "options": [
      "55 V",
      "110 V",
      "220 V",
      "27,5 V"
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
    "topic": "Đứng trên vật cách điện",
    "category": "theory",
    "difficulty": "hard",
    "question": "Vì sao người đứng trên ghế gỗ khô chạm vào một dây pha ít nguy hiểm hơn nhiều so với người đứng trên nền đất ẩm chạm vào dây đó?",
    "options": [
      "Ghế gỗ làm tăng điện trở của dây pha",
      "Ghế gỗ làm điện áp dây pha giảm xuống 36 V",
      "Ghế gỗ khô có điện trở rất lớn nên mạch qua người và đất bị hở, dòng điện qua người rất nhỏ",
      "Người trên ghế gỗ không có điện trở"
    ],
    "correctIndex": 2,
    "hint": "Dòng điện cần một mạch kín: pha → người → đất → trung tính của nguồn.",
    "explanation": "Điện áp 220 V ở dây pha chỉ gây dòng qua người khi có mạch kín từ dây pha qua người, xuống đất rồi trở về điểm nối đất của nguồn (trung tính). Ghế gỗ khô có điện trở rất lớn (hàng trăm kΩ đến MΩ), làm tổng điện trở mạch lớn nên dòng qua người rất nhỏ (dưới 1 mA). Nền đất ẩm có điện trở nhỏ nên dòng lớn gây giật.\nGhế gỗ không làm đổi điện áp nguồn; người luôn có điện trở nhất định nên phương án cuối vô lí."
  },
  {
    "id": "T12_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Tính điện áp an toàn từ ngưỡng dòng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biết ngưỡng dòng điện nguy hiểm là 30 mA và điện trở cơ thể người tối thiểu khoảng 1000 Ω. Điện áp tiếp xúc tối đa còn tương đối an toàn xấp xỉ là:",
    "options": [
      "220 V",
      "30 V",
      "≈ 33 300 V",
      "0,03 V"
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
    "topic": "Việc đầu tiên khi cấp cứu người bị điện giật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi phát hiện người bị điện giật, việc đầu tiên cần làm là gì?",
    "options": [
      "Dùng tay kéo ngay nạn nhân ra khỏi dây điện",
      "Nhanh chóng cắt nguồn điện (ngắt aptomat, cầu dao hoặc rút phích điện)",
      "Chờ người có chuyên môn đến mới được làm gì",
      "Tạt nước vào nạn nhân"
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
    "topic": "Tách nạn nhân khỏi dây điện khi chưa cắt được nguồn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu không thể cắt ngay nguồn điện, cách tách nạn nhân khỏi dây điện an toàn nhất là:",
    "options": [
      "Dùng tay trần kéo áo nạn nhân",
      "Dội nước để làm nguội dây điện",
      "Đứng trên vật cách điện khô, dùng gậy gỗ hoặc tre khô gạt dây điện ra khỏi người nạn nhân",
      "Dùng gậy sắt gạt dây điện ra"
    ],
    "correctIndex": 2,
    "hint": "Vật dùng để gạt phải không dẫn điện và phải khô.",
    "explanation": "Khi chưa cắt được nguồn, người cứu phải tự cách điện với đất (đứng trên ván gỗ khô, ghế nhựa) và dùng vật cách điện khô (gậy gỗ, tre khô, ống nhựa) gạt hoặc cắt dây điện khỏi nạn nhân.\nGậy sắt dẫn điện nên người cứu bị giật; tay trần kéo nạn nhân dẫn dòng điện truyền sang người cứu; nước làm tăng nguy cơ dẫn điện."
  },
  {
    "id": "T12_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Dụng cụ bảo hộ khi làm việc với điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dụng cụ bảo hộ nào sau đây dùng để bảo vệ người thợ khi làm việc với điện?",
    "options": [
      "Dép kim loại",
      "Găng tay cách điện, ủng cách điện, thảm cách điện",
      "Găng tay vải thường ướt",
      "Mũ và áo bằng kim loại"
    ],
    "correctIndex": 1,
    "hint": "Dụng cụ phải làm bằng vật liệu cách điện, chịu được cấp điện áp làm việc.",
    "explanation": "Dụng cụ bảo hộ điện gồm: găng tay và ủng cách điện (cao su đặc biệt, đã thử nghiệm điện áp), thảm hoặc sào cách điện, kìm - tua vít có tay cầm cách điện, bút thử điện.\nGăng vải ướt, dép kim loại, áo mũ kim loại đều dẫn điện hoặc không đảm bảo cách điện, làm tăng nguy cơ bị điện giật."
  },
  {
    "id": "T12_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hô hấp nhân tạo và ép tim",
    "category": "theory",
    "difficulty": "medium",
    "question": "Sau khi tách nạn nhân khỏi nguồn điện, nạn nhân bất tỉnh, ngừng thở và không có mạch. Quy trình hồi sinh tim phổi (CPR) thường dùng cho người lớn là:",
    "options": [
      "Ép tim 2 lần rồi thổi ngạt 30 lần",
      "Chỉ thổi ngạt, không cần ép tim",
      "Ép tim 30 lần rồi thổi ngạt 2 lần, lặp lại; ép với tần số khoảng 100 - 120 lần/phút",
      "Vỗ mạnh vào lưng nạn nhân nhiều lần"
    ],
    "correctIndex": 2,
    "hint": "Tỉ lệ ép tim : thổi ngạt chuẩn là 30 : 2.",
    "explanation": "Nạn nhân ngừng tim, ngừng thở cần hồi sinh tim phổi ngay: đặt nạn nhân nằm ngửa trên mặt phẳng cứng, ép tim ở nửa dưới xương ức sâu khoảng 5 cm, tần số 100 - 120 lần/phút, sau 30 lần ép thì thổi ngạt 2 lần (mỗi lần khoảng 1 giây), lặp lại cho đến khi có người cấp cứu đến hoặc nạn nhân tỉnh.\nChỉ thổi ngạt mà không ép tim thì máu không lưu thông. Tỉ lệ 2 : 30 bị đảo ngược; vỗ lưng không phải kĩ thuật hồi sinh."
  },
  {
    "id": "T12_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chăm sóc nạn nhân đã tỉnh",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nạn nhân bị điện giật đã được tách khỏi nguồn điện và tỉnh táo trở lại. Việc cần làm tiếp theo là:",
    "options": [
      "Không cần theo dõi vì đã tỉnh",
      "Cho nằm nghỉ nơi thoáng, theo dõi nhịp thở, mạch và đưa đi khám vì có thể bị rối loạn nhịp tim hoặc bỏng điện",
      "Ép nạn nhân uống nhiều nước đá",
      "Cho nạn nhân tự đi làm việc tiếp"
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
    "topic": "Nguyên nhân cháy do tiếp xúc kém",
    "category": "theory",
    "difficulty": "medium",
    "question": "Mối nối dây điện lỏng lẻo (tiếp xúc kém) dễ gây cháy vì nguyên nhân chính nào?",
    "options": [
      "Dòng điện bị đổi chiều liên tục",
      "Tần số dòng điện tăng lên gấp đôi",
      "Điện trở tiếp xúc tăng lớn nên khi có dòng điện chạy qua tỏa nhiều nhiệt (Q = I²Rt)",
      "Điện áp ở mối nối tăng lên 380 V"
    ],
    "correctIndex": 2,
    "hint": "Nhiệt lượng tỏa ra trên một đoạn dây phụ thuộc điện trở đoạn đó và bình phương dòng điện.",
    "explanation": "Mối nối lỏng làm diện tích tiếp xúc giảm, điện trở tiếp xúc R tăng. Theo định luật Jun - Len-xơ Q = I²Rt, nhiệt lượng tỏa ra trên mối nối tăng mạnh, làm nóng, oxi hóa tiếp, điện trở càng tăng, có thể phát tia lửa và cháy lớp cách điện.\nĐiện áp, chiều dòng điện hay tần số không bị đổi bởi mối nối lỏng; vì vậy cần xiết chặt đầu nối và dùng đầu cốt đúng loại."
  },
  {
    "id": "T12_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chữa cháy thiết bị điện",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi thiết bị điện đang cháy, biện pháp xử lí đúng là:",
    "options": [
      "Cắt nguồn điện trước, sau đó dùng bình chữa cháy bột hoặc CO₂ để dập lửa",
      "Dùng chăn ướt ôm sát thiết bị khi vẫn cắm điện",
      "Tạt nước trực tiếp vào thiết bị khi còn điện",
      "Cứ để cháy hết rồi mới cắt điện"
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
    "topic": "Nhiệt tỏa ra tại mối nối kém",
    "category": "application",
    "difficulty": "hard",
    "question": "Một mối nối dây điện kém có điện trở tiếp xúc 0,5 Ω, dòng điện chạy qua là 10 A trong 10 phút. Nhiệt lượng tỏa ra tại mối nối là:",
    "options": [
      "3000 J",
      "300 000 J",
      "30 000 J",
      "50 J"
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
    "topic": "Kiểm tra an toàn dây dẫn",
    "category": "application",
    "difficulty": "hard",
    "question": "Máy nước nóng 4,4 kW - 220 V được nối bằng dây đồng tiết diện 2,5 mm² (mật độ dòng cho phép 6 A/mm²). Nhận xét nào đúng?",
    "options": [
      "An toàn, vì dòng chỉ khoảng 2 A",
      "Không an toàn: dòng 20 A vượt dòng cho phép 15 A của dây, cần dây tối thiểu khoảng 3,33 mm² (chọn 4 mm²)",
      "An toàn, vì 2,5 mm² dùng được cho mọi thiết bị",
      "Không an toàn, nhưng chỉ cần thay dây 1,5 mm²"
    ],
    "correctIndex": 1,
    "hint": "Tính I = P/U, so sánh với I_cho phép = J × S.",
    "explanation": "1) Dòng làm việc: I = P/U = 4400/220 = 20 A.\n2) Dòng cho phép của dây 2,5 mm²: I_cp = 6 × 2,5 = 15 A < 20 A nên dây bị quá tải, nóng, lão hóa cách điện và có nguy cơ cháy.\n3) Tiết diện tối thiểu: S = I/J = 20/6 ≈ 3,33 mm², chọn dây chuẩn 4 mm² (chịu 24 A).\nDây 1,5 mm² còn nhỏ hơn (9 A) nên càng nguy hiểm; kết luận 'dòng chỉ 2 A' do chia sai bậc 10."
  },
  {
    "id": "T12_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Trình tự cấp cứu người bị điện giật",
    "category": "theory",
    "difficulty": "hard",
    "question": "Trình tự cấp cứu hợp lí nhất khi gặp người bị điện giật nặng (bất tỉnh, ngừng thở) là:",
    "options": [
      "Ép tim ngay khi nạn nhân còn dính dây điện → cắt nguồn → gọi 115",
      "Cắt nguồn điện → kiểm tra ý thức, nhịp thở → gọi cấp cứu 115 → ép tim, thổi ngạt cho tới khi có hỗ trợ",
      "Gọi người thân → chờ đợi → cắt điện",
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
    "topic": "Mục đích tiết kiệm điện năng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tiết kiệm điện năng mang lại lợi ích nào sau đây?",
    "options": [
      "Làm thiết bị điện nhanh hỏng hơn",
      "Làm tăng nhu cầu xây dựng nhà máy điện",
      "Giảm chi phí tiền điện, giảm tải cho hệ thống điện và giảm phát thải khí nhà kính",
      "Làm tăng giá điện sinh hoạt"
    ],
    "correctIndex": 2,
    "hint": "Dùng ít điện hơn thì cần phát ít điện hơn và tốn ít nhiên liệu hơn.",
    "explanation": "Tiết kiệm điện giúp: (1) giảm chi phí tiền điện của gia đình; (2) giảm tải, tránh quá tải hệ thống điện vào giờ cao điểm, giảm nhu cầu đầu tư nguồn và lưới điện; (3) giảm lượng nhiên liệu hóa thạch phải đốt, từ đó giảm phát thải CO₂ và bảo vệ môi trường.\nCác phương án còn lại đi ngược với mục đích của tiết kiệm điện."
  },
  {
    "id": "T12_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Giờ cao điểm dùng điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nên hạn chế sử dụng đồng thời các thiết bị công suất lớn (điều hòa, bình nóng lạnh, bếp điện) vào thời điểm nào?",
    "options": [
      "Giữa đêm khuya khi ít người dùng",
      "Bất kì lúc nào cũng như nhau",
      "Chỉ vào ban ngày nắng",
      "Giờ cao điểm, khi nhu cầu điện của toàn hệ thống lớn nhất"
    ],
    "correctIndex": 3,
    "hint": "Giờ cao điểm là lúc nhu cầu điện của cả xã hội đạt đỉnh trong ngày.",
    "explanation": "Giờ cao điểm (thường vào buổi tối khi mọi gia đình cùng dùng điện, cùng một số khung giờ buổi sáng và chiều) là lúc phụ tải của hệ thống lớn nhất, dễ quá tải và phải huy động cả các nguồn phát đắt tiền. Hạn chế bật cùng lúc nhiều thiết bị công suất lớn trong khung giờ này giúp giảm tải hệ thống.\nGiờ thấp điểm (đêm khuya) hệ thống còn dư công suất nên dùng điện vào giờ đó là hợp lí."
  },
  {
    "id": "T12_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Ưu điểm của đèn LED",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao đèn LED tiết kiệm điện hơn đèn sợi đốt?",
    "options": [
      "Hiệu suất phát quang cao, phần lớn điện năng biến thành ánh sáng, ít tỏa nhiệt",
      "Vì LED chỉ cháy sáng được một nửa thời gian",
      "Vì LED không cần dòng điện để phát sáng",
      "Vì LED làm điện áp lưới giảm"
    ],
    "correctIndex": 0,
    "hint": "Đèn sợi đốt biến phần lớn điện năng thành nhiệt (khoảng 90 - 95%).",
    "explanation": "Đèn sợi đốt chỉ khoảng 5 - 10% điện năng chuyển thành ánh sáng, phần còn lại thành nhiệt. Đèn LED phát sáng nhờ tái hợp điện tử - lỗ trống trong tiếp giáp p-n, hiệu suất phát quang cao, ít tỏa nhiệt, tuổi thọ lớn (25 000 - 50 000 giờ).\nLED vẫn cần dòng điện chạy qua; không làm giảm điện áp lưới, và không nhấp nháy giảm một nửa thời gian."
  },
  {
    "id": "T12_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tỉ lệ tiết kiệm công suất khi dùng LED",
    "category": "application",
    "difficulty": "medium",
    "question": "Một bóng đèn sợi đốt 60 W được thay bằng bóng LED 9 W có cùng quang thông. Công suất tiêu thụ giảm bao nhiêu phần trăm?",
    "options": [
      "15%",
      "51%",
      "8,5%",
      "85%"
    ],
    "correctIndex": 3,
    "hint": "Phần giảm = (60 - 9)/60.",
    "explanation": "1) Công suất giảm: 60 - 9 = 51 W.\n2) Tỉ lệ giảm: 51/60 = 0,85 = 85%.\nĐáp án 15% là tỉ lệ 9/60 (phần còn lại phải trả, chứ không phải phần tiết kiệm); 51% lấy số oát chênh làm tỉ lệ phần trăm; 8,5% sai bậc 10.\nMẹo nhớ: tỉ lệ giảm = phần chênh lệch chia cho giá trị ban đầu (51/60), không phải chia cho giá trị mới. Bóng LED chỉ cần 15% công suất của bóng sợi đốt cùng độ sáng, tức tiết kiệm tới 85% điện năng."
  },
  {
    "id": "T12_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Điện năng tiết kiệm khi thay 10 bóng",
    "category": "application",
    "difficulty": "medium",
    "question": "Thay 10 bóng sợi đốt 60 W bằng 10 bóng LED 9 W, mỗi ngày dùng 5 giờ. Điện năng tiết kiệm được trong 30 ngày là:",
    "options": [
      "765 kWh",
      "76,5 kWh",
      "15,3 kWh",
      "90 kWh"
    ],
    "correctIndex": 1,
    "hint": "Công suất chênh lệch tổng = 10 × (60 - 9) W; điện năng = công suất × 150 giờ.",
    "explanation": "1) Công suất tiết kiệm: 10 × (60 - 9) = 510 W = 0,51 kW.\n2) Thời gian dùng: 5 × 30 = 150 h.\n3) Điện năng tiết kiệm: A = 0,51 × 150 = 76,5 kWh.\nĐáp án 90 kWh là điện năng của riêng 10 bóng sợi đốt (0,6 × 150), chưa trừ phần LED vẫn dùng; 15,3 kWh do dùng 30 h thay vì 150 h; 765 kWh sai bậc 10."
  },
  {
    "id": "T12_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Điện năng tiêu thụ ở chế độ chờ",
    "category": "application",
    "difficulty": "medium",
    "question": "Một chiếc tivi ở chế độ chờ (standby) tiêu thụ 5 W. Nếu mỗi ngày có 20 giờ để ở chế độ chờ thì điện năng hao phí trong 30 ngày là:",
    "options": [
      "3 kWh",
      "30 kWh",
      "0,3 kWh",
      "0,1 kWh"
    ],
    "correctIndex": 0,
    "hint": "A = P.t với t = 20 × 30 giờ; đổi ra kWh.",
    "explanation": "1) Thời gian chờ: t = 20 × 30 = 600 h.\n2) Công suất: 5 W = 0,005 kW.\n3) A = 0,005 × 600 = 3 kWh.\nNếu cả nhà có nhiều thiết bị chờ (tivi, đầu thu, máy tính, sạc) thì lượng điện hao phí đáng kể. Đáp án 0,1 kWh là điện năng một ngày (0,005 × 20); 30 kWh và 0,3 kWh sai bậc 10."
  },
  {
    "id": "T12_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Sử dụng điều hòa tiết kiệm",
    "category": "theory",
    "difficulty": "medium",
    "question": "Biện pháp nào sau đây giúp tiết kiệm điện khi sử dụng điều hòa?",
    "options": [
      "Mở cửa sổ khi đang bật điều hòa",
      "Không bao giờ vệ sinh dàn lạnh",
      "Đặt nhiệt độ khoảng 26 - 28 °C, đóng kín cửa phòng, vệ sinh lưới lọc định kì",
      "Đặt nhiệt độ thấp nhất để phòng nhanh lạnh"
    ],
    "correctIndex": 2,
    "hint": "Chênh lệch nhiệt độ trong - ngoài càng lớn thì máy càng phải làm việc nhiều.",
    "explanation": "Mỗi khi đặt nhiệt độ cao hơn 1 °C thì điện năng tiêu thụ giảm khoảng vài phần trăm. Mức 26 - 28 °C vừa thoải mái vừa tiết kiệm. Đóng kín cửa giữ lạnh, lưới lọc sạch giúp lưu lượng gió tốt, máy nén chạy ít hơn.\nĐặt nhiệt độ quá thấp không làm phòng lạnh nhanh hơn mà làm máy chạy lâu và tốn điện; mở cửa làm thất thoát lạnh; lưới lọc bẩn làm tăng tiêu hao."
  },
  {
    "id": "T12_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tiết kiệm điện khi thay tủ lạnh",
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
    "topic": "Thời gian hoàn vốn khi thay đèn LED",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bóng sợi đốt 60 W giá 8 000 đ; bóng LED 9 W cùng quang thông giá 40 000 đ. Giá điện 2500 đ/kWh, mỗi ngày dùng 5 giờ. Sau khoảng bao nhiêu ngày thì tiền điện tiết kiệm được bù đủ phần chênh lệch giá mua?",
    "options": [
      "≈ 5 ngày",
      "≈ 63 ngày",
      "≈ 50 ngày",
      "≈ 13 ngày"
    ],
    "correctIndex": 2,
    "hint": "Chênh lệch giá mua = 40 000 - 8 000; tiết kiệm mỗi ngày = 0,051 kW × 5 h × 2500.",
    "explanation": "1) Chênh lệch giá mua: 40 000 - 8 000 = 32 000 đ.\n2) Điện năng tiết kiệm mỗi ngày: (60 - 9) W = 0,051 kW; 0,051 × 5 = 0,255 kWh.\n3) Tiền tiết kiệm mỗi ngày: 0,255 × 2500 = 637,5 đ.\n4) Số ngày hoàn vốn: 32 000/637,5 ≈ 50,2 ngày.\nĐáp án 63 ngày có từ việc không trừ giá bóng sợi đốt (40 000/637,5); 13 ngày do giả sử tiết kiệm 1 kWh mỗi ngày (32 000/2500); 5 ngày sai bậc 10."
  },
  {
    "id": "T12_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Hiệu suất phát quang",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đèn sợi đốt 60 W phát quang thông 700 lm; đèn LED 9 W phát quang thông 800 lm. Hiệu suất phát quang (lm/W) của đèn LED xấp xỉ gấp bao nhiêu lần đèn sợi đốt?",
    "options": [
      "≈ 6,7 lần",
      "≈ 76 lần",
      "≈ 1,1 lần",
      "≈ 7,6 lần"
    ],
    "correctIndex": 3,
    "hint": "Hiệu suất phát quang = quang thông/công suất; so sánh tỉ số của hai đèn.",
    "explanation": "1) Đèn sợi đốt: 700/60 ≈ 11,7 lm/W.\n2) Đèn LED: 800/9 ≈ 88,9 lm/W.\n3) Tỉ số: 88,9/11,7 ≈ 7,6 lần.\nĐáp án 1,1 lần là tỉ số của quang thông (800/700) bỏ qua công suất; 6,7 lần là tỉ số công suất (60/9) bỏ qua quang thông; 76 lần sai bậc 10. Chỉ khi xét cả hai đại lượng mới so sánh đúng hiệu quả."
  },
  {
    "id": "T12_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: bảo vệ động cơ",
    "category": "exam",
    "difficulty": "easy",
    "question": "Thiết bị nào được dùng để bảo vệ động cơ điện ba pha khỏi bị quá tải kéo dài?",
    "options": [
      "Công tắc hành trình",
      "Nút nhấn thường mở",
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
    "topic": "Ôn tập: đơn vị điện năng",
    "category": "exam",
    "difficulty": "easy",
    "question": "1 kWh (một 'số' điện) bằng bao nhiêu jun?",
    "options": [
      "360 000 J",
      "3600 J",
      "3,6 × 10⁶ J",
      "1000 J"
    ],
    "correctIndex": 2,
    "hint": "1 kWh = 1000 W × 3600 s.",
    "explanation": "1 kWh = 1000 W × 3600 s = 3 600 000 J = 3,6 × 10⁶ J.\nĐáp án 3600 J chỉ đúng với 1 Wh (1 W × 3600 s); 1000 J sai vì chỉ lấy hệ số kilô mà quên đổi giờ ra giây; 360 000 J sai do đổi nhầm 1 giờ thành 360 s.\nÝ nghĩa thực tế: 1 số điện (3,6 MJ) đủ đun sôi khoảng 10,7 kg nước từ 20 °C lên 100 °C nếu không hao phí (3,6×10⁶/(4200 × 80)). Khi đổi từ kWh sang jun thì nhân với 3,6 × 10⁶, đổi ngược lại thì chia."
  },
  {
    "id": "T12_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: phân loại đồ dùng điện",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đồ dùng điện nào sau đây thuộc nhóm điện - nhiệt?",
    "options": [
      "Bóng đèn LED",
      "Máy bơm nước",
      "Quạt điện",
      "Nồi cơm điện"
    ],
    "correctIndex": 3,
    "hint": "Nhóm điện - nhiệt biến điện năng thành nhiệt năng có ích.",
    "explanation": "Nồi cơm điện, bàn là, bếp điện, ấm điện dùng dây điện trở nóng lên nhờ dòng điện (tác dụng nhiệt) nên thuộc nhóm điện - nhiệt.\nQuạt điện và máy bơm nước biến điện năng thành cơ năng (điện - cơ); bóng đèn LED biến điện năng thành quang năng (điện - quang)."
  },
  {
    "id": "T12_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: chọn aptomat cho bình nước nóng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Bình nước nóng 2,5 kW - 220 V. Chọn aptomat theo dãy 6 - 10 - 16 - 20 - 25 A với hệ số dự phòng 1,25. Aptomat phù hợp là:",
    "options": [
      "25 A",
      "16 A",
      "10 A",
      "6 A"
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
    "topic": "Ôn tập: tiền điện gia đình",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một gia đình dùng mỗi ngày: 4 bóng LED 10 W bật 6 giờ; tủ lạnh 1,2 kWh; điều hòa 1 kW chạy 5 giờ. Giá điện phẳng 2500 đ/kWh. Tiền điện 30 ngày là:",
    "options": [
      "483 000 đồng",
      "465 000 đồng",
      "16 100 đồng",
      "393 000 đồng"
    ],
    "correctIndex": 0,
    "hint": "Tính điện năng mỗi ngày của từng thiết bị rồi cộng, nhân 30 và nhân đơn giá.",
    "explanation": "1) Đèn: 4 × 10 W × 6 h = 240 Wh = 0,24 kWh.\n2) Tủ lạnh: 1,2 kWh. Điều hòa: 1 kW × 5 h = 5 kWh.\n3) Tổng mỗi ngày: 0,24 + 1,2 + 5 = 6,44 kWh; trong 30 ngày: 193,2 kWh.\n4) Tiền điện: 193,2 × 2500 = 483 000 đồng.\nĐáp án 16 100 đồng chỉ là tiền điện của một ngày (6,44 × 2500); 465 000 đồng do bỏ sót điện năng của đèn LED; 393 000 đồng do bỏ sót tủ lạnh."
  },
  {
    "id": "T12_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: aptomat và dây dẫn",
    "category": "exam",
    "difficulty": "medium",
    "question": "Dây đồng tiết diện 1,5 mm² (mật độ dòng cho phép 6 A/mm²). Nguyên tắc nào đúng khi chọn aptomat bảo vệ cho dây này?",
    "options": [
      "Không cần quan tâm tiết diện dây",
      "Dòng định mức aptomat không được lớn hơn dòng cho phép của dây (9 A)",
      "Dòng định mức aptomat phải lớn hơn rất nhiều dòng cho phép của dây (ví dụ 63 A)",
      "Aptomat phải có dòng định mức nhỏ hơn dòng làm việc của tải"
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
    "topic": "Ôn tập: công suất khi điện áp sụt",
    "category": "exam",
    "difficulty": "medium",
    "question": "Máy nước nóng 220 V - 2200 W (coi điện trở không đổi) làm việc khi điện áp thực tế chỉ còn 198 V. Công suất thực tế là:",
    "options": [
      "1600 W",
      "1980 W",
      "1782 W",
      "2200 W"
    ],
    "correctIndex": 2,
    "hint": "R không đổi nên P tỉ lệ với bình phương điện áp: P' = P.(U'/U)².",
    "explanation": "1) Tỉ số điện áp: 198/220 = 0,9.\n2) Công suất: P' = P.(0,9)² = 2200 × 0,81 = 1782 W.\n3) Công suất giảm 19% dù điện áp chỉ giảm 10%, vì P tỉ lệ với U².\nĐáp án 1980 W do cho P tỉ lệ thuận với U; 2200 W là định mức; 1600 W không có cơ sở tính.\nỨng dụng: điện áp lưới sụt thấp làm thiết bị điện trở (bình nóng lạnh, bàn là) nóng chậm hơn rất nhiều, nên công suất giảm theo bình phương điện áp chứ không giảm tuyến tính như tỉ lệ 10% của điện áp."
  },
  {
    "id": "T12_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: thời gian đun nước",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ấm điện 220 V - 1000 W, hiệu suất 90%, đun 1,5 kg nước từ 20 °C đến 100 °C (c = 4200 J/kg.K). Thời gian đun là:",
    "options": [
      "504 s",
      "700 s",
      "454 s",
      "560 s (≈ 9 phút 20 giây)"
    ],
    "correctIndex": 3,
    "hint": "Q_ích = m.c.Δt; điện năng cần = Q_ích/H; t = A/P.",
    "explanation": "1) Nhiệt lượng có ích: Q_ích = 1,5 × 4200 × (100 - 20) = 504 000 J.\n2) Điện năng ấm cần: A = Q_ích/H = 504 000/0,9 = 560 000 J.\n3) Thời gian: t = A/P = 560 000/1000 = 560 s ≈ 9 phút 20 giây.\nĐáp án 504 s bỏ qua hiệu suất (coi H = 100%); 454 s do nhân với 0,9 thay vì chia cho 0,9; 700 s do tính nhầm độ tăng nhiệt là 100 °C (quên nhiệt độ ban đầu 20 °C)."
  },
  {
    "id": "T12_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: sơ đồ mạch động lực",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thứ tự các khí cụ điện trong mạch động lực của động cơ ba pha (từ nguồn đến động cơ) có bảo vệ và điều khiển là:",
    "options": [
      "Aptomat → tiếp điểm chính contactor → rơle nhiệt → động cơ",
      "Contactor → động cơ → rơle nhiệt → aptomat",
      "Động cơ → aptomat → rơle nhiệt → contactor",
      "Rơle nhiệt → động cơ → contactor → aptomat"
    ],
    "correctIndex": 0,
    "hint": "Thiết bị bảo vệ ngắn mạch đặt đầu tiên, rơle nhiệt nằm ngay trước tải mà nó bảo vệ.",
    "explanation": "Mạch động lực chuẩn: nguồn ba pha → aptomat (đóng cắt, bảo vệ ngắn mạch và quá tải lớn) → tiếp điểm chính của contactor (đóng cắt từ xa) → phần tử nhiệt của rơle nhiệt (đo dòng tải để bảo vệ quá tải) → động cơ.\nKhí cụ bảo vệ ngắn mạch phải đặt phía nguồn để bảo vệ cả các thiết bị phía sau; các phương án khác đặt động cơ hay rơle nhiệt không đúng vị trí nên không làm việc đúng chức năng."
  },
  {
    "id": "T12_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập: chọn aptomat cho động cơ ba pha",
    "category": "exam",
    "difficulty": "hard",
    "question": "Động cơ ba pha nhận công suất điện 3 kW, cosφ = 0,8, điện áp dây 380 V. Chọn aptomat ba pha theo dãy 6 - 10 - 16 - 20 A với hệ số dự phòng 1,25 (kể cả dòng khởi động). Aptomat phù hợp là:",
    "options": [
      "20 A",
      "6 A",
      "10 A",
      "16 A"
    ],
    "correctIndex": 2,
    "hint": "Tính I = P/(√3.Ud.cosφ) rồi nhân 1,25.",
    "explanation": "1) Dòng điện: I = 3000/(1,732 × 380 × 0,8) = 3000/526,6 ≈ 5,7 A.\n2) Có dự phòng: 1,25 × 5,7 ≈ 7,1 A.\n3) Giá trị chuẩn nhỏ nhất không nhỏ hơn 7,1 A là 10 A.\nAptomat 6 A nhỏ hơn 7,1 A nên có thể nhảy khi khởi động; 16 A và 20 A lớn hơn nhiều so với cần thiết nên kém hiệu quả bảo vệ."
  },
  {
    "id": "T12_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Công dụng của điện trở",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công dụng chính của điện trở trong mạch điện tử là gì?",
    "options": [
      "Chỉnh lưu dòng điện xoay chiều",
      "Lưu trữ năng lượng dưới dạng từ trường",
      "Lưu trữ năng lượng dưới dạng điện trường",
      "Hạn chế dòng điện và phân chia điện áp trong mạch"
    ],
    "correctIndex": 3,
    "hint": "Điện trở được đo bằng đơn vị ôm (Ω) và mang tính chất cản trở dòng điện.",
    "explanation": "Điện trở cản trở dòng điện, dùng để hạn chế dòng qua LED, tranzito, vi mạch, để chia điện áp (cầu phân áp), tạo mức logic, và làm tải tỏa nhiệt (như dây đốt).\nLưu trữ năng lượng điện trường là chức năng của tụ điện; lưu trữ năng lượng từ trường là của cuộn cảm; chỉnh lưu là chức năng của điốt."
  },
  {
    "id": "T12_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất của tụ điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính chất nào sau đây của tụ điện là đúng?",
    "options": [
      "Ngăn dòng điện một chiều và cho dòng điện xoay chiều đi qua",
      "Cho cả dòng một chiều và xoay chiều đi qua như nhau",
      "Cho dòng một chiều đi qua và ngăn dòng xoay chiều",
      "Ngăn cả dòng một chiều và xoay chiều"
    ],
    "correctIndex": 0,
    "hint": "Tụ điện gồm hai bản cực cách điện với nhau, nên dòng một chiều không thể đi qua lớp điện môi.",
    "explanation": "Tụ điện gồm hai bản cực song song ngăn cách bằng lớp điện môi. Với dòng một chiều, tụ nạp đầy rồi không có dòng chạy qua (coi như hở mạch). Với dòng xoay chiều, tụ liên tục nạp - xả nên có dòng xoay chiều chạy qua mạch; tần số càng cao dòng càng dễ đi qua (dung kháng giảm).\nVì vậy tụ được dùng để nối tầng khuếch đại, lọc nguồn. Đơn vị điện dung là fara (F)."
  },
  {
    "id": "T12_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất của cuộn cảm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cuộn cảm có tính chất nào sau đây khi làm việc trong mạch điện?",
    "options": [
      "Có điện trở bằng vô cùng với dòng một chiều",
      "Cho dòng một chiều đi qua dễ dàng, cản trở dòng xoay chiều (nhất là tần số cao)",
      "Ngăn dòng một chiều, cho dòng xoay chiều đi qua tự do",
      "Ngăn mọi loại dòng điện"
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
    "topic": "Đọc vạch màu điện trở",
    "category": "application",
    "difficulty": "medium",
    "question": "Điện trở có 4 vạch màu theo thứ tự: vàng, tím, đỏ, nhũ vàng (vàng kim). Giá trị và sai số của điện trở là:",
    "options": [
      "47 kΩ ± 5%",
      "4,7 kΩ ± 5%",
      "4,7 kΩ ± 10%",
      "47 Ω ± 5%"
    ],
    "correctIndex": 1,
    "hint": "Hai vạch đầu là hai chữ số, vạch ba là số mũ của 10 (hệ số nhân), vạch bốn là sai số; hãy tra bảng màu: đen 0, nâu 1, đỏ 2, cam 3, vàng 4...",
    "explanation": "1) Vạch 1: vàng = 4; vạch 2: tím = 7.\n2) Vạch 3 (hệ số nhân): đỏ = ×10² = ×100.\n3) Giá trị: 47 × 100 = 4700 Ω = 4,7 kΩ; vạch 4: nhũ vàng = sai số ±5%.\nĐáp án 47 Ω do nhân với 10⁰; 47 kΩ do nhân với 10³ (màu cam); sai số ±10% ứng với nhũ bạc.\nMẹo nhớ bảng màu: đen 0, nâu 1, đỏ 2, cam 3, vàng 4, lục 5, lam 6, tím 7, xám 8, trắng 9. Ở vạch thứ ba, hệ số nhân là 10 mũ số ứng với màu; vạch cuối: nhũ vàng ±5%, nhũ bạc ±10%."
  },
  {
    "id": "T12_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Điện trở mắc nối tiếp",
    "category": "application",
    "difficulty": "medium",
    "question": "Ba điện trở R₁ = 100 Ω, R₂ = 220 Ω, R₃ = 180 Ω mắc nối tiếp. Điện trở tương đương là:",
    "options": [
      "≈ 49,7 Ω",
      "400 Ω",
      "500 Ω",
      "320 Ω"
    ],
    "correctIndex": 2,
    "hint": "Nối tiếp: R_td = R₁ + R₂ + R₃.",
    "explanation": "1) Mắc nối tiếp: R_td = R₁ + R₂ + R₃ = 100 + 220 + 180 = 500 Ω.\n2) Dòng điện qua ba điện trở bằng nhau, còn điện áp chia theo tỉ lệ điện trở.\nĐáp án 49,7 Ω là điện trở tương đương khi mắc song song (1/R = 1/100 + 1/220 + 1/180); 400 Ω do quên R₁; 320 Ω do quên R₃."
  },
  {
    "id": "T12_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Điện trở mắc song song",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai điện trở R₁ = 30 Ω và R₂ = 60 Ω mắc song song. Điện trở tương đương là:",
    "options": [
      "45 Ω",
      "20 Ω",
      "1800 Ω",
      "90 Ω"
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
    "topic": "Tụ điện mắc nối tiếp",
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
    "topic": "Dung kháng của tụ điện",
    "category": "application",
    "difficulty": "hard",
    "question": "Tụ điện C = 100 µF được nối vào lưới điện tần số 50 Hz. Dung kháng của tụ là:",
    "options": [
      "≈ 31,8 Ω",
      "≈ 0,0314 Ω",
      "≈ 318 Ω",
      "≈ 3,18 Ω"
    ],
    "correctIndex": 0,
    "hint": "X_C = 1/(2πfC), đổi µF ra F (1 µF = 10⁻⁶ F).",
    "explanation": "1) Đổi đơn vị: C = 100 µF = 100 × 10⁻⁶ F = 10⁻⁴ F.\n2) Dung kháng: X_C = 1/(2πfC) = 1/(2π × 50 × 10⁻⁴) = 1/0,031416 ≈ 31,8 Ω.\nĐáp án 0,0314 Ω là giá trị của 2πfC (quên lấy nghịch đảo); 3,18 Ω ứng với C = 1000 µF; 318 Ω ứng với C = 10 µF (sai bậc 10 khi đổi đơn vị)."
  },
  {
    "id": "T12_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cảm kháng của cuộn cảm",
    "category": "application",
    "difficulty": "hard",
    "question": "Cuộn cảm có độ tự cảm L = 0,1 H (bỏ qua điện trở thuần) mắc vào lưới 50 Hz. Cảm kháng của cuộn cảm là:",
    "options": [
      "5 Ω",
      "≈ 0,0318 Ω",
      "≈ 314 Ω",
      "≈ 31,4 Ω"
    ],
    "correctIndex": 3,
    "hint": "Cảm kháng tỉ lệ thuận với tần số: X_L = 2πfL.",
    "explanation": "1) Công thức: X_L = 2πfL.\n2) Thay số: X_L = 2π × 50 × 0,1 = 10π ≈ 31,4 Ω.\n3) Cảm kháng tăng theo tần số, ngược với dung kháng.\nĐáp án 0,0318 Ω là 1/(2πfL) (dùng nhầm công thức dung kháng); 5 Ω là tích f × L không nhân với 2π; 314 Ω ứng với L = 1 H.\nHệ quả: ở 50 Hz cuộn này có X_L ≈ 31,4 Ω nên khi đặt vào 220 V (bỏ qua điện trở thuần) dòng chỉ khoảng 220/31,4 ≈ 7 A; còn ở tần số 1 kHz thì X_L = 2π × 1000 × 0,1 ≈ 628 Ω, dòng giảm còn 0,35 A. Với dòng một chiều (f = 0) thì X_L = 0 nên chỉ còn điện trở thuần cản dòng - đây là lí do cuộn cảm được dùng để lọc, chặn tín hiệu cao tần."
  },
  {
    "id": "T12_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Dòng điện chạy qua tụ điện",
    "category": "application",
    "difficulty": "hard",
    "question": "Tụ điện C = 100 µF được đặt vào điện áp xoay chiều 220 V - 50 Hz. Dòng điện hiệu dụng qua tụ xấp xỉ là:",
    "options": [
      "≈ 69 A",
      "≈ 6,9 A",
      "≈ 2,2 A",
      "≈ 0,14 A"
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
    "topic": "Cấu tạo của điốt",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điốt bán dẫn có cấu tạo cơ bản gồm:",
    "options": [
      "Hai bản cực kim loại cách điện bằng điện môi",
      "Ba lớp bán dẫn p-n-p với cực G",
      "Một tiếp giáp p-n với hai cực: anot (A) và catot (K)",
      "Hai tiếp giáp p-n với ba cực: B, C, E"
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
    "topic": "Điều kiện điốt dẫn điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điốt bán dẫn dẫn điện (phân cực thuận) khi:",
    "options": [
      "Điện áp giữa anot và catot bằng 0",
      "Catot có điện thế cao hơn anot",
      "Anot có điện thế cao hơn catot và điện áp vượt ngưỡng (khoảng 0,6 - 0,7 V với điốt silic)",
      "Anot và catot có cùng điện thế"
    ],
    "correctIndex": 2,
    "hint": "Cực dương của nguồn phải nối vào anot (bán dẫn p).",
    "explanation": "Phân cực thuận là cực dương nguồn nối với anot (p), cực âm nối với catot (n). Khi điện áp thuận đủ lớn (khoảng 0,6 - 0,7 V với Si, 0,2 - 0,3 V với Ge) thì điện trở của điốt giảm mạnh và dòng điện thuận chạy qua.\nNếu catot có điện thế cao hơn anot (phân cực ngược) điốt gần như không dẫn điện (chỉ có dòng rò rất nhỏ)."
  },
  {
    "id": "T12_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Tính chất chỉnh lưu của điốt",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính chất đặc trưng của điốt bán dẫn thông thường là gì?",
    "options": [
      "Khuếch đại dòng điện",
      "Phát ra ánh sáng khi có dòng chạy qua",
      "Chỉ cho dòng điện đi qua theo một chiều (từ anot sang catot)",
      "Cho dòng điện đi qua theo cả hai chiều như nhau"
    ],
    "correctIndex": 2,
    "hint": "Tính chất này giúp biến dòng xoay chiều thành dòng một chiều.",
    "explanation": "Điốt có tính dẫn điện một chiều: dẫn khi phân cực thuận, gần như không dẫn khi phân cực ngược. Nhờ đó nó dùng để chỉnh lưu dòng xoay chiều thành một chiều, tách sóng, bảo vệ mạch.\nKhuếch đại là chức năng của tranzito; phát sáng là chức năng của điốt phát quang (LED), một loại điốt đặc biệt."
  },
  {
    "id": "T12_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Điện áp ngưỡng của điốt",
    "category": "theory",
    "difficulty": "medium",
    "question": "Điện áp ngưỡng thông (điện áp thuận khi dẫn) điển hình của điốt silic (Si) là:",
    "options": [
      "Khoảng 12 V",
      "Khoảng 5 - 6 V",
      "Khoảng 0,6 - 0,7 V",
      "Khoảng 0,2 - 0,3 V"
    ],
    "correctIndex": 2,
    "hint": "Điốt gecmani có điện áp ngưỡng thấp hơn điốt silic.",
    "explanation": "Điốt silic có điện áp thuận khi dẫn khoảng 0,6 - 0,7 V (thường lấy 0,7 V khi tính toán). Điốt gecmani chỉ khoảng 0,2 - 0,3 V. Các giá trị lớn như 5 V hay 12 V là mức điện áp của nguồn hoặc điện áp ổn định của điốt zener, không phải điện áp thuận.\nKhi tính mạch, điện áp rơi trên điốt dẫn coi như hằng số 0,7 V (Si)."
  },
  {
    "id": "T12_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Điện trở hạn dòng cho LED",
    "category": "application",
    "difficulty": "medium",
    "question": "Một LED đỏ có điện áp thuận 2 V, dòng làm việc 20 mA, được nối với nguồn 5 V qua điện trở hạn dòng. Điện trở cần dùng là:",
    "options": [
      "150 Ω",
      "0,15 Ω",
      "250 Ω",
      "100 Ω"
    ],
    "correctIndex": 0,
    "hint": "R = (U_nguồn - U_LED)/I, đổi mA ra A.",
    "explanation": "1) Điện áp rơi trên điện trở: U_R = 5 - 2 = 3 V.\n2) Dòng I = 20 mA = 0,02 A.\n3) R = U_R/I = 3/0,02 = 150 Ω (chọn điện trở chuẩn 150 Ω).\nĐáp án 250 Ω do quên trừ điện áp của LED (5/0,02); 100 Ω do chỉ lấy U_LED (2/0,02); 0,15 Ω do dùng mA như A (3/20)."
  },
  {
    "id": "T12_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Điốt zener",
    "category": "theory",
    "difficulty": "medium",
    "question": "Điốt zener được dùng để ổn định điện áp vì nó làm việc ở vùng nào?",
    "options": [
      "Vùng phân cực thuận ở điện áp 0,7 V",
      "Vùng phân cực ngược khi bị đánh thủng thuận nghịch, giữ điện áp gần không đổi",
      "Vùng không phân cực",
      "Vùng điện áp ngược vượt quá giới hạn gây hỏng vĩnh viễn"
    ],
    "correctIndex": 1,
    "hint": "Điện áp ngược trên điốt zener hầu như không đổi dù dòng ngược thay đổi trong một khoảng.",
    "explanation": "Điốt zener được chế tạo để phân cực ngược và làm việc ở vùng đánh thủng zener (thuận nghịch, không hỏng nếu dòng không vượt giá trị cho phép). Ở vùng này điện áp hai đầu giữ gần như không đổi bằng U_Z (ví dụ 5,1 V; 6,2 V; 9,1 V) khi dòng ngược thay đổi, nên dùng để ổn áp.\nNếu dòng ngược vượt quá giới hạn thì điốt hỏng nhiệt, vì vậy phải mắc nối tiếp điện trở hạn dòng."
  },
  {
    "id": "T12_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Thử điốt bằng đồng hồ vạn năng",
    "category": "application",
    "difficulty": "medium",
    "question": "Dùng đồng hồ vạn năng ở thang đo điện trở để thử điốt, kết quả nào cho thấy điốt còn tốt?",
    "options": [
      "Cả hai chiều đo điện trở rất lớn (vô cùng)",
      "Hai chiều đo điện trở bằng nhau và vừa phải",
      "Một chiều đo điện trở nhỏ, đổi chiều que đo điện trở rất lớn",
      "Cả hai chiều đo điện trở rất nhỏ (gần 0)"
    ],
    "correctIndex": 2,
    "hint": "Điốt chỉ dẫn một chiều nên điện trở thuận và ngược khác nhau rất nhiều.",
    "explanation": "Điốt tốt có điện trở thuận nhỏ (khoảng vài trăm Ω đến vài kΩ) và điện trở ngược rất lớn (hàng trăm kΩ trở lên hoặc không kim nhúc nhích). Nếu cả hai chiều điện trở rất nhỏ thì điốt bị chập; nếu cả hai chiều rất lớn thì điốt bị đứt; hai chiều gần bằng nhau thì điốt bị hỏng, mất tính chỉnh lưu."
  },
  {
    "id": "T12_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Dòng điện qua điốt và điện trở",
    "category": "application",
    "difficulty": "hard",
    "question": "Nguồn một chiều 12 V nối tiếp với điốt silic (điện áp thuận 0,7 V, phân cực thuận) và điện trở 1 kΩ. Dòng điện trong mạch xấp xỉ là:",
    "options": [
      "12 mA",
      "12,7 mA",
      "1,13 mA",
      "11,3 mA"
    ],
    "correctIndex": 3,
    "hint": "Điện áp trên điện trở = 12 - 0,7 V; I = U_R/R.",
    "explanation": "1) Điện áp trên điện trở: U_R = 12 - 0,7 = 11,3 V.\n2) Dòng điện: I = U_R/R = 11,3/1000 = 0,0113 A = 11,3 mA.\nĐáp án 12 mA do bỏ qua điện áp rơi trên điốt; 12,7 mA do cộng 0,7 thay vì trừ; 1,13 mA do dịch sai một bậc 10 khi đổi đơn vị.\nCông suất tỏa nhiệt trên điốt: P = 0,7 V × 11,3 mA ≈ 7,9 mW, rất nhỏ nên điốt tín hiệu thông thường chịu được. Quy tắc áp dụng: luôn lấy điện áp nguồn trừ điện áp thuận của điốt rồi mới dùng định luật Ôm cho điện trở; với nguồn lớn (như 12 V) sai số khi bỏ qua 0,7 V chỉ khoảng 6%, nhưng với nguồn 3 V thì sai số tới 23%."
  },
  {
    "id": "T12_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch ổn áp zener",
    "category": "application",
    "difficulty": "hard",
    "question": "Điốt zener U_Z = 5,1 V mắc nối tiếp điện trở R = 270 Ω vào nguồn 9 V (chưa có tải). Dòng qua điốt zener xấp xỉ là:",
    "options": [
      "52,2 mA",
      "14,4 mA",
      "18,9 mA",
      "33,3 mA"
    ],
    "correctIndex": 1,
    "hint": "Điện áp trên điện trở R là 9 - 5,1 V.",
    "explanation": "1) Điện áp rơi trên R: U_R = 9 - 5,1 = 3,9 V.\n2) Dòng qua R cũng là dòng qua zener (chưa có tải): I = 3,9/270 ≈ 0,01444 A = 14,4 mA.\nĐáp án 33,3 mA do quên trừ U_Z (9/270); 18,9 mA do lấy U_Z/R (5,1/270); 52,2 mA do cộng 9 + 5,1 thay vì trừ.\nÝ nghĩa: dòng 14,4 mA nhỏ hơn dòng tối đa cho phép của zener công suất nhỏ (vài chục mA), nên điện trở 270 Ω đủ để bảo vệ điốt. Zener luôn phải mắc nối tiếp với điện trở hạn dòng, nếu không sẽ cháy."
  },
  {
    "id": "T12_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Hai LED mắc nối tiếp",
    "category": "application",
    "difficulty": "hard",
    "question": "Hai LED đỏ giống nhau (mỗi LED có điện áp thuận 2 V) mắc nối tiếp với một điện trở vào nguồn 9 V, dòng yêu cầu 15 mA. Điện trở cần dùng xấp xỉ là:",
    "options": [
      "333 Ω",
      "600 Ω",
      "267 Ω",
      "467 Ω"
    ],
    "correctIndex": 0,
    "hint": "Điện áp rơi trên R = 9 - 2 × 2 V.",
    "explanation": "1) Hai LED nối tiếp: tổng điện áp rơi 2 × 2 = 4 V.\n2) Điện áp trên điện trở: U_R = 9 - 4 = 5 V.\n3) R = U_R/I = 5/0,015 ≈ 333 Ω (chọn điện trở chuẩn gần nhất 330 Ω).\nĐáp án 467 Ω do chỉ trừ một LED (7/0,015); 600 Ω do quên trừ điện áp LED (9/0,015); 267 Ω do lấy tổng điện áp LED chia dòng (4/0,015)."
  },
  {
    "id": "T12_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Các cực của tranzito BJT",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tranzito lưỡng cực BJT có ba cực và hai loại cấu tạo lần lượt là:",
    "options": [
      "B (gốc), C (góp), E (phát); loại NPN và PNP",
      "Vcc, GND, OUT; loại một chiều và xoay chiều",
      "D, S, G; loại kênh n và kênh p",
      "A, K, G; loại NPN và PNP"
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
    "topic": "Điều kiện dẫn của tranzito NPN",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để tranzito NPN silic hoạt động ở chế độ khuếch đại, điều kiện phân cực nào là đúng?",
    "options": [
      "B-E phân cực ngược, B-C phân cực thuận",
      "Tiếp giáp B-E phân cực thuận (U_BE ≈ 0,6 - 0,7 V) và tiếp giáp B-C phân cực ngược",
      "Cả hai tiếp giáp B-E và B-C phân cực ngược",
      "U_BE = 0 V"
    ],
    "correctIndex": 1,
    "hint": "Điện áp trên cực B phải cao hơn cực E khoảng 0,7 V và cực C cao hơn cực B.",
    "explanation": "Ở chế độ khuếch đại (vùng tích cực), tiếp giáp B-E phân cực thuận (U_BE ≈ 0,6 - 0,7 V với Si) để có dòng cực gốc I_B, tiếp giáp B-C phân cực ngược (U_C > U_B) để dòng cực góp I_C = β.I_B chạy mạnh.\nNếu cả hai tiếp giáp phân cực ngược thì tranzito ở chế độ ngắt; cả hai thuận thì ở chế độ bão hòa."
  },
  {
    "id": "T12_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Quan hệ các dòng điện trong tranzito",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quan hệ giữa các dòng điện I_B, I_C, I_E của tranzito là:",
    "options": [
      "I_B = I_C + I_E",
      "I_E = I_C - I_B",
      "I_E = I_B + I_C",
      "I_C = I_B + I_E"
    ],
    "correctIndex": 2,
    "hint": "Theo định luật nút (Kirchhoff 1), dòng vào cực nào bằng tổng dòng ra các cực còn lại.",
    "explanation": "Với tranzito NPN, dòng I_B và I_C đi vào, dòng I_E đi ra, theo định luật nút: I_E = I_B + I_C. Vì I_B rất nhỏ so với I_C nên I_E ≈ I_C.\nCác hệ thức còn lại sai: ví dụ I_C = I_B + I_E sẽ cho I_C lớn hơn I_E, trái với nguyên lí bảo toàn điện tích.\nMẹo nhớ: dòng nhỏ I_B cộng với dòng lớn I_C tạo ra dòng cực phát I_E, nên I_E luôn là dòng lớn nhất trong ba dòng. Vì I_B rất nhỏ nên trong tính toán gần đúng thường lấy I_E ≈ I_C."
  },
  {
    "id": "T12_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tính dòng cực góp",
    "category": "application",
    "difficulty": "medium",
    "question": "Tranzito có hệ số khuếch đại dòng β = 100, dòng cực gốc I_B = 40 µA. Dòng cực góp I_C là:",
    "options": [
      "0,4 µA",
      "4 mA",
      "4,04 mA",
      "400 mA"
    ],
    "correctIndex": 1,
    "hint": "I_C = β.I_B, đổi µA ra mA (1 mA = 1000 µA).",
    "explanation": "1) Công thức: I_C = β.I_B.\n2) Thay số: I_C = 100 × 40 µA = 4000 µA = 4 mA.\nĐáp án 4,04 mA là dòng cực phát I_E = I_B + I_C; 0,4 µA do chia thay vì nhân (40/100); 400 mA do sai bậc 100 khi đổi đơn vị.\nHệ quả: dòng cực phát I_E = I_B + I_C = 0,04 + 4 = 4,04 mA, gần bằng I_C vì I_B rất nhỏ. Nếu cực góp nối với điện trở tải R_C = 1 kΩ thì điện áp rơi trên R_C là 4 mA × 1 kΩ = 4 V, tức dòng nhỏ 40 µA đã điều khiển được tải tiêu thụ dòng lớn gấp 100 lần."
  },
  {
    "id": "T12_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tính hệ số β",
    "category": "application",
    "difficulty": "medium",
    "question": "Một tranzito có dòng cực góp I_C = 6 mA khi dòng cực gốc I_B = 40 µA. Hệ số khuếch đại dòng β bằng:",
    "options": [
      "150",
      "15",
      "≈ 0,0067",
      "1500"
    ],
    "correctIndex": 0,
    "hint": "β = I_C/I_B, cần đổi hai dòng về cùng đơn vị.",
    "explanation": "1) Đổi đơn vị: I_C = 6 mA = 6000 µA.\n2) β = I_C/I_B = 6000/40 = 150.\nĐáp án 0,0067 do chia ngược (40/6000); 15 và 1500 do đổi đơn vị sai một bậc 10.\nLưu ý thực tế: β (còn kí hiệu h_FE) thay đổi theo từng linh kiện cùng loại và theo nhiệt độ, nên sổ tay chỉ cho một khoảng (ví dụ 100 - 300); giá trị 150 tính ở đây là giá trị tại điểm làm việc đã cho. Hai dòng phải đưa về cùng đơn vị (6 mA = 6000 µA) trước khi chia, vì β là hệ số không có đơn vị."
  },
  {
    "id": "T12_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tranzito làm khóa điện tử",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi tranzito làm việc như một khóa điện tử, hai trạng thái làm việc là:",
    "options": [
      "Ngắt (dòng I_C ≈ 0) và bão hòa (U_CE rất nhỏ, khoảng 0,2 V)",
      "Khuếch đại tuyến tính và chỉnh lưu",
      "Chỉ có trạng thái bão hòa",
      "Ngắt và đánh thủng"
    ],
    "correctIndex": 0,
    "hint": "Khóa điện tử giống công tắc: hoặc hở mạch hoàn toàn, hoặc đóng mạch hoàn toàn.",
    "explanation": "Ở chế độ ngắt, U_BE nhỏ hơn ngưỡng (< 0,6 V), I_B = 0 và I_C ≈ 0: khóa mở, coi như hở mạch. Ở chế độ bão hòa, I_B đủ lớn, I_C đạt giá trị cực đại do mạch ngoài quyết định, U_CE rất nhỏ (khoảng 0,2 V): khóa đóng.\nChế độ khuếch đại tuyến tính nằm giữa hai trạng thái đó, không dùng cho khóa; 'đánh thủng' là hỏng linh kiện."
  },
  {
    "id": "T12_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Khuếch đại mắc E chung",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong mạch khuếch đại tranzito mắc E chung, tín hiệu ra so với tín hiệu vào có đặc điểm nào?",
    "options": [
      "Khuếch đại điện áp và cùng pha",
      "Chỉ khuếch đại dòng điện và đảo pha 90°",
      "Không khuếch đại, chỉ cùng pha",
      "Khuếch đại điện áp và đảo pha 180°"
    ],
    "correctIndex": 3,
    "hint": "Tín hiệu vào đưa vào cực B, tín hiệu ra lấy ở cực C.",
    "explanation": "Mạch E chung có cực phát E là điểm chung của đầu vào (B - E) và đầu ra (C - E). Khi điện áp vào tăng, I_B tăng, I_C tăng làm điện áp rơi trên R_C tăng nên điện áp U_CE = V_CC - I_C.R_C giảm: tín hiệu ra ngược pha (lệch 180°) với tín hiệu vào, đồng thời được khuếch đại cả dòng và điện áp (hệ số khuếch đại công suất lớn).\nMạch C chung (lặp emitter) mới cùng pha nhưng gần như không khuếch đại điện áp."
  },
  {
    "id": "T12_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Tính điện trở cực gốc cho tranzito khóa",
    "category": "application",
    "difficulty": "hard",
    "question": "Tranzito dùng làm khóa đóng cắt tải 100 mA, β = 100. Để chắc chắn bão hòa, lấy I_B gấp 2 lần giá trị tối thiểu (I_B = 2.I_C/β). Tín hiệu điều khiển 5 V, U_BE = 0,7 V. Điện trở nối với cực gốc xấp xỉ là:",
    "options": [
      "43 Ω",
      "2,15 kΩ",
      "4,3 kΩ",
      "2,5 kΩ"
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
    "topic": "Tính điện áp U_CE",
    "category": "application",
    "difficulty": "hard",
    "question": "Mạch tranzito có V_CC = 12 V, điện trở tải ở cực góp R_C = 1 kΩ, dòng I_C = 5 mA (bỏ qua điện trở ở cực E). Điện áp U_CE bằng:",
    "options": [
      "17 V",
      "7 V",
      "12 V",
      "5 V"
    ],
    "correctIndex": 1,
    "hint": "U_CE = V_CC - I_C.R_C.",
    "explanation": "1) Điện áp rơi trên R_C: I_C.R_C = 5 mA × 1 kΩ = 5 V.\n2) U_CE = V_CC - I_C.R_C = 12 - 5 = 7 V.\nĐáp án 5 V là điện áp trên R_C chứ không phải U_CE; 12 V chỉ đúng khi I_C = 0 (tranzito ngắt); 17 V do cộng thay vì trừ.\nÝ nghĩa: U_CE = 7 V nằm giữa 0 và V_CC = 12 V nên tranzito đang ở vùng khuếch đại, điểm làm việc nằm gần giữa đường tải. Nếu U_CE gần 12 V thì tranzito ngắt, nếu gần 0,2 V thì bão hòa."
  },
  {
    "id": "T12_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Công suất tiêu tán của tranzito",
    "category": "application",
    "difficulty": "hard",
    "question": "Mạch tranzito có V_CC = 12 V, điện trở tải R_C = 1 kΩ, tranzito làm việc với U_CE = 7 V và I_C = 5 mA. Công suất tiêu tán trên tranzito xấp xỉ là:",
    "options": [
      "350 mW",
      "60 mW",
      "35 mW",
      "25 mW"
    ],
    "correctIndex": 2,
    "hint": "P = U_CE.I_C (bỏ qua công suất ở mạch gốc).",
    "explanation": "1) Công suất tiêu tán trên tranzito: P = U_CE.I_C = 7 V × 5 mA = 35 mW.\n2) Phần công suất còn lại của nguồn nằm ở R_C: 5 V × 5 mA = 25 mW; tổng công suất nguồn 12 V × 5 mA = 60 mW = 35 + 25.\nĐáp án 60 mW là công suất toàn mạch (V_CC.I_C); 25 mW là công suất trên R_C; 350 mW sai bậc 10."
  },
  {
    "id": "T12_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Cấu tạo và điều kiện mở thyristor",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thyristor có ba cực nào và điều kiện để thyristor dẫn điện là gì?",
    "options": [
      "Anot A, catot K, cực gốc B; không cần điều khiển",
      "Bazơ B, góp C, phát E; U_BE > 0,7 V",
      "Anot A, catot K, cực điều khiển G; U_AK > 0 và có xung dòng điều khiển ở cực G",
      "Máng D, nguồn S, cổng G; U_GS > 0"
    ],
    "correctIndex": 2,
    "hint": "Thyristor là điốt có điều khiển: cần phân cực thuận và một xung kích mở.",
    "explanation": "Thyristor có cấu tạo bốn lớp bán dẫn p-n-p-n với ba cực: anot A, catot K và cực điều khiển G. Muốn mở thyristor cần: (1) điện áp U_AK > 0 (phân cực thuận), (2) đưa xung dòng nhỏ vào cực G. Sau khi đã mở, dù xung G mất thì thyristor vẫn dẫn miễn là dòng anot lớn hơn dòng duy trì.\nB, C, E là cực của tranzito BJT; D, S, G là cực của MOSFET."
  },
  {
    "id": "T12_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Công dụng của triac",
    "category": "theory",
    "difficulty": "easy",
    "question": "Triac khác thyristor ở điểm cơ bản nào và thường dùng để làm gì?",
    "options": [
      "Dẫn điện được theo cả hai chiều, dùng điều chỉnh công suất mạch xoay chiều (điều chỉnh độ sáng đèn, tốc độ quạt)",
      "Chỉ dẫn theo một chiều, dùng chỉnh lưu nguồn một chiều",
      "Phát ra ánh sáng khi có dòng chạy qua",
      "Khuếch đại điện áp tín hiệu nhỏ"
    ],
    "correctIndex": 0,
    "hint": "Triac tương đương hai thyristor mắc song song ngược chiều.",
    "explanation": "Triac (Triode for Alternating Current) có ba cực (A₁, A₂, G) và tương đương hai thyristor mắc song song ngược chiều, nên dẫn điện được ở cả hai nửa chu kì của dòng xoay chiều khi có xung kích mở. Thay đổi góc mở sẽ thay đổi điện áp hiệu dụng ra tải, nên triac dùng để điều chỉnh độ sáng đèn (dimmer), tốc độ quạt, nhiệt độ mỏ hàn.\nThyristor mới chỉ dẫn một chiều; khuếch đại là của tranzito; phát sáng là của LED."
  },
  {
    "id": "T12_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm mạch tích hợp IC",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mạch tích hợp (IC) là gì?",
    "options": [
      "Một loại cuộn cảm có lõi sắt",
      "Một điện trở có ba chân",
      "Mạch điện tử có nhiều linh kiện (tranzito, điện trở, tụ...) được chế tạo trên một chip bán dẫn nhỏ trong cùng một vỏ",
      "Một tụ điện điện phân kích thước lớn"
    ],
    "correctIndex": 2,
    "hint": "Chữ IC viết tắt của Integrated Circuit.",
    "explanation": "IC (Integrated Circuit) là mạch điện tử có nhiều linh kiện như tranzito, điốt, điện trở, tụ điện được tích hợp trên một đế bán dẫn rất nhỏ rồi đóng vào một vỏ có các chân ra. IC giúp thiết bị nhỏ gọn, tin cậy, tiêu thụ ít năng lượng, giá thành thấp.\nTheo chức năng, IC chia thành IC tuyến tính (analog: khuếch đại thuật toán, ổn áp, 555) và IC số (cổng logic, bộ đếm, vi điều khiển)."
  },
  {
    "id": "T12_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Quang điện trở LDR",
    "category": "theory",
    "difficulty": "medium",
    "question": "Quang điện trở (LDR) có tính chất nào sau đây?",
    "options": [
      "Điện trở giảm khi cường độ ánh sáng chiếu vào tăng",
      "Chỉ dẫn điện khi ánh sáng tắt hoàn toàn",
      "Điện trở tăng khi cường độ ánh sáng tăng",
      "Điện trở không phụ thuộc ánh sáng"
    ],
    "correctIndex": 0,
    "hint": "LDR = Light Dependent Resistor, dùng trong mạch tự động bật đèn khi trời tối.",
    "explanation": "Quang điện trở làm bằng chất bán dẫn (như CdS), khi ánh sáng chiếu vào sinh thêm hạt dẫn nên điện trở giảm: từ vài trăm kΩ đến MΩ trong tối xuống vài trăm Ω khi sáng.\nTính chất này dùng trong mạch tự động bật đèn đường, báo sáng tối, đo độ sáng. Các phát biểu còn lại trái với bản chất của LDR."
  },
  {
    "id": "T12_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Quang điốt (photodiode)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Quang điốt (photodiode) thường được sử dụng ở chế độ nào và dòng điện thay đổi ra sao khi tăng ánh sáng?",
    "options": [
      "Không phân cực; dòng luôn bằng 0",
      "Phân cực thuận; dòng thuận giảm khi ánh sáng mạnh hơn",
      "Phân cực ngược; dòng điện ngược tăng khi ánh sáng mạnh hơn",
      "Phân cực ngược; dòng điện giảm khi ánh sáng mạnh hơn"
    ],
    "correctIndex": 2,
    "hint": "Ánh sáng tạo thêm cặp điện tử - lỗ trống tại tiếp giáp p-n.",
    "explanation": "Quang điốt là điốt có tiếp giáp p-n để hở cho ánh sáng chiếu vào. Khi phân cực ngược, ở bóng tối chỉ có dòng ngược rất nhỏ; khi chiếu sáng, photon tạo thêm cặp điện tử - lỗ trống làm dòng ngược tăng tỉ lệ với cường độ sáng. Vì vậy photodiode dùng làm cảm biến ánh sáng, đầu thu hồng ngoại, thu tín hiệu quang.\nPhân cực thuận thì điốt dẫn như bình thường, không còn tính nhạy sáng rõ rệt."
  },
  {
    "id": "T12_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Optocoupler (cách li quang)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Optocoupler (opto cách li) gồm một LED và một phần tử nhận quang (như phototranzito) đặt trong cùng một vỏ. Công dụng chính của nó là:",
    "options": [
      "Chỉnh lưu dòng xoay chiều",
      "Tạo điện áp ổn định 5 V",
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
    "topic": "Cách tắt thyristor",
    "category": "theory",
    "difficulty": "medium",
    "question": "Sau khi đã mở, thyristor sẽ tắt khi nào?",
    "options": [
      "Khi tăng điện áp U_AK lên",
      "Khi xung ở cực điều khiển G mất đi",
      "Khi dòng điện qua thyristor giảm xuống dưới dòng duy trì hoặc điện áp U_AK đổi dấu",
      "Khi tăng dòng ở cực G"
    ],
    "correctIndex": 2,
    "hint": "Cực điều khiển chỉ có tác dụng mở, không có tác dụng tắt.",
    "explanation": "Thyristor đã mở thì cực G mất quyền điều khiển, nó chỉ tắt khi dòng anot giảm xuống dưới dòng duy trì I_H hoặc khi U_AK đảo dấu (phân cực ngược). Trong mạch xoay chiều, thyristor tự tắt ở cuối nửa chu kì dương khi dòng qua 0.\nXung G mất hay tăng dòng G không làm tắt; tăng U_AK thì thyristor vẫn dẫn."
  },
  {
    "id": "T12_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Điều khiển góc mở thyristor",
    "category": "application",
    "difficulty": "hard",
    "question": "Mạch chỉnh lưu một nửa chu kì dùng thyristor với tải thuần trở, điện áp nguồn xoay chiều hiệu dụng U = 220 V, góc mở α = 60°. Biết U_tb = 0,45.U.(1 + cosα)/2. Điện áp trung bình trên tải xấp xỉ là:",
    "options": [
      "74,3 V",
      "99 V",
      "148,5 V",
      "49,5 V"
    ],
    "correctIndex": 0,
    "hint": "Thay cos60° = 0,5 vào công thức.",
    "explanation": "1) Công thức: U_tb = 0,45.U.(1 + cosα)/2.\n2) Thay số: U_tb = 0,45 × 220 × (1 + 0,5)/2 = 99 × 0,75 = 74,25 V ≈ 74,3 V.\n3) Khi α = 0° (mở hoàn toàn) U_tb = 99 V (chỉnh lưu không điều khiển); khi α tăng thì U_tb giảm.\nĐáp án 99 V ứng với α = 0°; 49,5 V ứng với α = 90°; 148,5 V do bỏ chia 2 (99 × 1,5)."
  },
  {
    "id": "T12_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "IC ổn áp 7805",
    "category": "theory",
    "difficulty": "hard",
    "question": "IC ổn áp họ 78xx (ví dụ 7805) cho điện áp ra +5 V ổn định. Để IC làm việc đúng, điện áp đầu vào một chiều tối thiểu thường vào khoảng:",
    "options": [
      "5 V",
      "7 V",
      "3 V",
      "2 V"
    ],
    "correctIndex": 1,
    "hint": "IC tuyến tính ổn áp cần chênh lệch điện áp vào - ra (dropout) khoảng 2 V.",
    "explanation": "IC 78xx là ổn áp tuyến tính nên điện áp vào phải lớn hơn điện áp ra một khoảng tối thiểu (điện áp rơi dropout khoảng 2 V). Với 7805, U_vào tối thiểu ≈ 5 + 2 = 7 V và tối đa khoảng 35 V; thường dùng 8 - 12 V.\nNếu U_vào chỉ bằng 5 V hoặc thấp hơn thì IC không đủ chênh áp để ổn định, điện áp ra sẽ tụt xuống theo điện áp vào."
  },
  {
    "id": "T12_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Mạch phân áp dùng quang điện trở",
    "category": "application",
    "difficulty": "hard",
    "question": "Mạch phân áp gồm quang điện trở LDR nối tiếp với điện trở R = 10 kΩ vào nguồn 5 V, điện áp lấy ra ở hai đầu R. Khi sáng LDR = 1 kΩ. Điện áp trên R khi sáng xấp xỉ là:",
    "options": [
      "2,5 V",
      "0,45 V",
      "4,55 V",
      "5 V"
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
    "topic": "Mục đích của mạch chỉnh lưu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mạch chỉnh lưu có nhiệm vụ gì?",
    "options": [
      "Biến đổi dòng một chiều thành xoay chiều",
      "Biến đổi dòng điện xoay chiều thành dòng điện một chiều",
      "Tạo dao động có tần số cao",
      "Tăng điện áp xoay chiều lên cao"
    ],
    "correctIndex": 1,
    "hint": "Điốt chỉ dẫn điện theo một chiều nên được dùng trong mạch này.",
    "explanation": "Mạch chỉnh lưu dùng điốt (tính dẫn điện một chiều) để biến đổi dòng xoay chiều thành dòng điện một chiều nhấp nhô, rồi qua mạch lọc để thành điện áp một chiều tương đối phẳng. Đây là khối quan trọng trong bộ nguồn của mọi thiết bị điện tử.\nBiến một chiều thành xoay chiều là nghịch lưu; tăng điện áp là máy biến áp; tạo dao động là mạch dao động."
  },
  {
    "id": "T12_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Số điốt trong các mạch chỉnh lưu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Số điốt dùng trong mạch chỉnh lưu nửa chu kì và mạch chỉnh lưu cầu (toàn kì dùng cầu) lần lượt là:",
    "options": [
      "4 điốt và 1 điốt",
      "1 điốt và 4 điốt",
      "2 điốt và 2 điốt",
      "1 điốt và 2 điốt"
    ],
    "correctIndex": 1,
    "hint": "Mạch cầu có tên gọi vì 4 điốt mắc thành hình cầu.",
    "explanation": "Chỉnh lưu nửa chu kì chỉ cần một điốt, chỉ dẫn trong nửa chu kì dương. Chỉnh lưu cầu dùng 4 điốt mắc thành cầu, mỗi nửa chu kì có hai điốt dẫn (đôi này luân phiên) nên cả hai nửa chu kì đều có dòng qua tải theo một chiều.\nChỉnh lưu toàn kì dùng biến áp có điểm giữa mới dùng 2 điốt; nhưng mạch cầu thì luôn là 4 điốt."
  },
  {
    "id": "T12_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tụ lọc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong bộ nguồn một chiều, tụ điện lọc được mắc như thế nào và có tác dụng gì?",
    "options": [
      "Mắc song song với tải, làm giảm độ nhấp nhô của điện áp sau chỉnh lưu",
      "Mắc nối tiếp với tải, làm tăng điện áp",
      "Mắc nối tiếp với điốt, làm tăng dòng điện",
      "Mắc song song với nguồn xoay chiều, làm giảm tần số"
    ],
    "correctIndex": 0,
    "hint": "Tụ nạp khi điện áp tăng và phóng khi điện áp giảm.",
    "explanation": "Tụ lọc có điện dung lớn (thường là tụ hóa) mắc song song với tải. Khi điện áp chỉnh lưu tăng, tụ nạp; khi điện áp giảm, tụ phóng điện qua tải bù lại, nhờ đó điện áp trên tải phẳng hơn, giảm độ nhấp nhô.\nNối tiếp với tải sẽ ngăn dòng một chiều; tụ không làm tăng điện áp hay đổi tần số nguồn xoay chiều."
  },
  {
    "id": "T12_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Điện áp trung bình chỉnh lưu nửa chu kì",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạch chỉnh lưu nửa chu kì có điện áp hiệu dụng cuộn thứ cấp U₂ = 12 V (không có tụ lọc, bỏ qua sụt áp điốt). Giá trị trung bình điện áp ra là (U_tb = 0,45.U₂):",
    "options": [
      "5,4 V",
      "12 V",
      "17 V",
      "10,8 V"
    ],
    "correctIndex": 0,
    "hint": "Chỉnh lưu nửa chu kì: U_tb = 0,45.U₂.",
    "explanation": "1) Công thức: U_tb = U₀/π = U₂√2/π ≈ 0,45.U₂.\n2) Thay số: U_tb = 0,45 × 12 = 5,4 V.\nĐáp án 10,8 V là kết quả của mạch toàn kì (0,9.U₂); 17 V là giá trị đỉnh U₀ = 12√2 ≈ 16,97 V; 12 V là giá trị hiệu dụng của điện áp xoay chiều.\nMẹo nhớ: chỉnh lưu nửa chu kì chỉ lấy một nửa số xung nên điện áp trung bình thấp: U_tb = 0,45.U₂. Chỉnh lưu toàn kì lấy cả hai nửa chu kì nên U_tb = 0,9.U₂, gấp đôi giá trị này."
  },
  {
    "id": "T12_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Điện áp trung bình chỉnh lưu cầu",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạch chỉnh lưu cầu có điện áp hiệu dụng cuộn thứ cấp U₂ = 12 V (không có tụ lọc, bỏ qua sụt áp điốt). Giá trị trung bình điện áp ra là (U_tb = 0,9.U₂):",
    "options": [
      "5,4 V",
      "12,0 V",
      "≈ 17,0 V",
      "10,8 V"
    ],
    "correctIndex": 3,
    "hint": "Chỉnh lưu toàn kì: U_tb = 2U₀/π = 0,9.U₂.",
    "explanation": "1) Công thức: U_tb = 2U₂√2/π ≈ 0,9.U₂.\n2) Thay số: U_tb = 0,9 × 12 = 10,8 V.\nChỉnh lưu toàn kì cho giá trị trung bình gấp đôi chỉnh lưu nửa chu kì (5,4 V). Đáp án 17,0 V là giá trị đỉnh U₀ của điện áp xoay chiều; 12 V là giá trị hiệu dụng.\nMẹo nhớ: nửa chu kì → 0,45.U₂; toàn kì (cầu) → 0,9.U₂; giá trị đỉnh → 1,414.U₂. Điện áp trung bình sau chỉnh lưu luôn nhỏ hơn giá trị đỉnh nên đáp án 17,0 V không thể là giá trị trung bình."
  },
  {
    "id": "T12_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Điện áp ngược cực đại trên điốt",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạch chỉnh lưu cầu có U₂ = 24 V (hiệu dụng). Điện áp ngược cực đại đặt lên mỗi điốt khi không dẫn xấp xỉ là:",
    "options": [
      "24 V",
      "48 V",
      "21,6 V",
      "33,9 V"
    ],
    "correctIndex": 3,
    "hint": "Điện áp ngược cực đại bằng giá trị đỉnh của điện áp thứ cấp U₂√2.",
    "explanation": "1) Điện áp thứ cấp có giá trị đỉnh U₀ = U₂√2 = 24 × 1,414 ≈ 33,9 V.\n2) Trong mạch cầu, điốt đang tắt chịu điện áp ngược tối đa bằng giá trị đỉnh này: U_ng,max ≈ 33,9 V.\n3) Vì vậy phải chọn điốt có điện áp ngược chịu đựng lớn hơn 34 V (thực tế chọn có dự phòng, ví dụ 50 V - 100 V).\nĐáp án 24 V là hiệu dụng; 48 V chỉ là nhân đôi giá trị hiệu dụng một cách vô căn cứ (mạch cầu dùng biến áp có điểm giữa mới có điện áp ngược lớn hơn, bằng 2U₂√2 với U₂ là điện áp mỗi nửa cuộn); 21,6 V = 0,9 × 24 là giá trị trung bình."
  },
  {
    "id": "T12_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tần số gợn sóng",
    "category": "application",
    "difficulty": "medium",
    "question": "Điện áp lưới tần số 50 Hz được chỉnh lưu toàn kì (mạch cầu). Tần số của thành phần nhấp nhô (gợn sóng) của điện áp sau chỉnh lưu là:",
    "options": [
      "50 Hz",
      "25 Hz",
      "100 Hz",
      "200 Hz"
    ],
    "correctIndex": 2,
    "hint": "Mỗi chu kì lưới tạo ra hai xung điện áp sau chỉnh lưu toàn kì.",
    "explanation": "Điện áp xoay chiều 50 Hz có 50 chu kì mỗi giây, mỗi chu kì có hai nửa chu kì. Chỉnh lưu toàn kì biến cả hai nửa chu kì thành xung cùng chiều nên số xung mỗi giây gấp đôi: f_gợn = 2 × 50 = 100 Hz. Nhờ tần số gợn sóng cao hơn nên tụ lọc làm việc hiệu quả hơn.\nChỉnh lưu nửa chu kì mới có tần số gợn sóng 50 Hz bằng tần số lưới."
  },
  {
    "id": "T12_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Độ gợn sóng của tụ lọc",
    "category": "application",
    "difficulty": "hard",
    "question": "Nguồn một chiều dùng chỉnh lưu cầu 50 Hz, tụ lọc C = 2200 µF, dòng tải I = 0,5 A. Độ gợn sóng đỉnh - đỉnh gần đúng ΔU ≈ I/(f_r.C), với f_r là tần số gợn sóng, bằng:",
    "options": [
      "≈ 4,5 V",
      "≈ 0,0227 V",
      "≈ 22,7 V",
      "≈ 2,27 V"
    ],
    "correctIndex": 3,
    "hint": "Tần số gợn sóng sau chỉnh lưu cầu là 100 Hz; đổi C = 2200 µF = 2,2 × 10⁻³ F.",
    "explanation": "1) Tần số gợn sóng: f_r = 100 Hz; C = 2,2 × 10⁻³ F.\n2) ΔU ≈ I/(f_r.C) = 0,5/(100 × 2,2 × 10⁻³) = 0,5/0,22 ≈ 2,27 V.\nĐáp án 4,5 V ứng với f_r = 50 Hz (dùng tần số lưới thay vì 100 Hz); 0,0227 V và 22,7 V sai bậc 100 và bậc 10 khi đổi đơn vị. Muốn giảm gợn sóng cần tăng C hoặc giảm dòng tải."
  },
  {
    "id": "T12_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Dòng điện tải sau chỉnh lưu cầu",
    "category": "application",
    "difficulty": "hard",
    "question": "Mạch chỉnh lưu cầu có U₂ = 12 V (hiệu dụng), tải thuần trở R = 100 Ω, không có tụ lọc. Dòng điện trung bình qua tải xấp xỉ là (bỏ qua sụt áp điốt):",
    "options": [
      "54 mA",
      "108 mA",
      "120 mA",
      "170 mA"
    ],
    "correctIndex": 1,
    "hint": "U_tb = 0,9.U₂ rồi I_tb = U_tb/R.",
    "explanation": "1) Điện áp trung bình: U_tb = 0,9 × 12 = 10,8 V.\n2) Dòng điện trung bình: I_tb = U_tb/R = 10,8/100 = 0,108 A = 108 mA.\nĐáp án 54 mA ứng với chỉnh lưu nửa chu kì (U_tb = 5,4 V); 120 mA dùng điện áp hiệu dụng 12 V; 170 mA dùng điện áp đỉnh 17 V.\nNhận xét: đây là dòng trung bình, được tính từ điện áp trung bình trên tải. Muốn có dòng ổn định hơn, cần mắc thêm tụ lọc song song với tải để làm phẳng điện áp sau chỉnh lưu."
  },
  {
    "id": "T12_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Điện áp ra khi có tụ lọc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mạch chỉnh lưu cầu U₂ = 12 V (hiệu dụng), có tụ lọc đủ lớn, tải nhẹ, mỗi điốt silic sụt 0,7 V (có hai điốt dẫn cùng lúc). Điện áp một chiều ra xấp xỉ bằng:",
    "options": [
      "≈ 18,4 V",
      "≈ 15,6 V",
      "≈ 17,0 V",
      "10,8 V"
    ],
    "correctIndex": 1,
    "hint": "Có tụ lọc, điện áp ra gần bằng giá trị đỉnh U₂√2 trừ đi sụt áp trên hai điốt.",
    "explanation": "1) Giá trị đỉnh: U₂√2 = 12 × 1,414 ≈ 17,0 V.\n2) Trong mạch cầu mỗi lúc có hai điốt dẫn nối tiếp, sụt áp 2 × 0,7 = 1,4 V.\n3) Điện áp ra ≈ 17,0 - 1,4 = 15,6 V.\nĐáp án 17,0 V bỏ qua sụt áp điốt; 18,4 V do cộng thay vì trừ; 10,8 V là giá trị trung bình của mạch không có tụ lọc."
  },
  {
    "id": "T12_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Sơ đồ khối nguồn một chiều",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sơ đồ khối đúng của một bộ nguồn một chiều từ lưới điện xoay chiều là:",
    "options": [
      "Lọc → biến áp → ổn áp → chỉnh lưu",
      "Biến áp → chỉnh lưu → lọc → ổn áp",
      "Ổn áp → lọc → chỉnh lưu → biến áp",
      "Chỉnh lưu → biến áp → ổn áp → lọc"
    ],
    "correctIndex": 1,
    "hint": "Điện áp xoay chiều phải được hạ áp rồi chỉnh lưu trước khi lọc và ổn định.",
    "explanation": "Bộ nguồn một chiều gồm: (1) biến áp hạ điện áp lưới xuống mức cần thiết, (2) mạch chỉnh lưu đổi xoay chiều thành một chiều nhấp nhô, (3) mạch lọc làm phẳng điện áp, (4) mạch ổn áp giữ điện áp ra không đổi khi lưới hoặc tải thay đổi.\nThứ tự khác vô lí vì không thể lọc hoặc ổn áp một chiều khi chưa chỉnh lưu."
  },
  {
    "id": "T12_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Khối lọc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chức năng của khối lọc trong bộ nguồn một chiều là gì?",
    "options": [
      "Hạ điện áp xoay chiều của lưới",
      "Đổi điện áp một chiều thành xoay chiều",
      "Giữ điện áp ra cố định khi dòng tải thay đổi",
      "Làm phẳng điện áp một chiều sau chỉnh lưu, giảm độ nhấp nhô"
    ],
    "correctIndex": 3,
    "hint": "Sau chỉnh lưu điện áp một chiều vẫn nhấp nhô theo hình xung.",
    "explanation": "Sau chỉnh lưu điện áp vẫn nhấp nhô. Khối lọc (thường là tụ điện lớn, đôi khi kèm cuộn cảm hoặc mạch RC) làm phẳng điện áp, giảm độ gợn sóng.\nHạ điện áp là việc của biến áp; giữ điện áp cố định khi tải đổi là việc của khối ổn áp; đổi một chiều thành xoay chiều là nghịch lưu."
  },
  {
    "id": "T12_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Khối ổn áp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khối ổn áp trong bộ nguồn có chức năng gì?",
    "options": [
      "Giảm tần số lưới từ 50 Hz xuống 25 Hz",
      "Biến đổi dòng xoay chiều thành một chiều",
      "Tăng điện áp ra lên gấp đôi",
      "Giữ điện áp ra ổn định khi điện áp lưới hoặc dòng tải thay đổi"
    ],
    "correctIndex": 3,
    "hint": "Thiết bị điện tử nhạy cảm cần điện áp cấp ổn định.",
    "explanation": "Điện áp lưới thường dao động ± 10% và dòng tải cũng thay đổi, làm điện áp một chiều sau lọc thay đổi theo. Khối ổn áp (điốt zener, IC 78xx...) giữ điện áp ra gần như không đổi, bảo vệ mạch điện tử.\nChỉnh lưu là việc của khối chỉnh lưu; ổn áp không làm tăng gấp đôi điện áp hay đổi tần số."
  },
  {
    "id": "T12_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Họ IC ổn áp 78xx",
    "category": "theory",
    "difficulty": "medium",
    "question": "IC ổn áp 7812 cho điện áp ra là bao nhiêu?",
    "options": [
      "-12 V",
      "+7,8 V",
      "+12 V",
      "+5 V"
    ],
    "correctIndex": 2,
    "hint": "Hai chữ số cuối của mã IC họ 78xx chỉ điện áp ra (V).",
    "explanation": "Họ IC ổn áp 78xx cho điện áp ra dương, hai chữ số cuối là giá trị điện áp: 7805 (+5 V), 7809 (+9 V), 7812 (+12 V), 7815 (+15 V). Họ 79xx cho điện áp ra âm (7912: -12 V).\nVì thế 7812 cho +12 V, không phải -12 V (đó là 7912), không phải +5 V (7805), và '7,8 V' chỉ là cách đọc sai số hiệu."
  },
  {
    "id": "T12_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Tính điện trở hạn dòng mạch zener",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạch ổn áp zener 5,1 V cấp cho tải 20 mA từ nguồn 12 V. Để zener có dòng làm việc tối thiểu 10 mA, điện trở nối tiếp R cần là (R = (U_vào - U_Z)/(I_Z + I_tải)):",
    "options": [
      "400 Ω",
      "230 Ω",
      "345 Ω",
      "690 Ω"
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
    "topic": "Công suất tiêu tán trên IC ổn áp",
    "category": "application",
    "difficulty": "medium",
    "question": "IC 7805 nhận điện áp vào 12 V, cấp ra 5 V cho tải 0,5 A. Công suất tiêu tán (tỏa nhiệt) trên IC xấp xỉ là:",
    "options": [
      "3,5 W",
      "8,5 W",
      "2,5 W",
      "6 W"
    ],
    "correctIndex": 0,
    "hint": "P = (U_vào - U_ra).I.",
    "explanation": "1) IC ổn áp tuyến tính chịu phần điện áp chênh lệch: U = 12 - 5 = 7 V.\n2) Công suất tiêu tán: P = 7 × 0,5 = 3,5 W.\n3) Công suất này lớn nên IC phải gắn tản nhiệt.\nĐáp án 2,5 W là công suất của tải (5 × 0,5); 6 W là công suất lấy từ nguồn (12 × 0,5); 8,5 W do cộng 12 + 5 thay vì trừ."
  },
  {
    "id": "T12_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Điện áp vào IC ổn áp sau chỉnh lưu",
    "category": "application",
    "difficulty": "medium",
    "question": "Bộ nguồn 5 V gồm biến áp 220 V/9 V, mạch cầu chỉnh lưu, tụ lọc lớn và IC 7805. Điện áp một chiều trước IC xấp xỉ (tải nhẹ, 2 điốt dẫn sụt 1,4 V) là:",
    "options": [
      "≈ 12,7 V",
      "≈ 8,1 V",
      "9 V",
      "≈ 11,3 V"
    ],
    "correctIndex": 3,
    "hint": "U_đỉnh = U₂√2 rồi trừ sụt áp điốt.",
    "explanation": "1) Giá trị đỉnh: 9 × 1,414 ≈ 12,7 V.\n2) Trừ sụt áp hai điốt: 12,7 - 1,4 ≈ 11,3 V (lớn hơn 7 V nên IC 7805 làm việc tốt).\nĐáp án 12,7 V bỏ qua sụt áp điốt; 8,1 V = 0,9 × 9 là giá trị trung bình khi không có tụ lọc; 9 V là điện áp hiệu dụng của xoay chiều."
  },
  {
    "id": "T12_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Hiệu suất của nguồn ổn áp tuyến tính",
    "category": "application",
    "difficulty": "hard",
    "question": "Nguồn ổn áp tuyến tính dùng IC 7805 có điện áp vào 12 V và điện áp ra 5 V (bỏ qua dòng nuôi IC). Hiệu suất của khối ổn áp là:",
    "options": [
      "100%",
      "≈ 71,4%",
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
    "topic": "Dòng cực đại của điốt zener",
    "category": "application",
    "difficulty": "hard",
    "question": "Điốt zener 5,1 V có công suất tiêu tán cực đại 0,5 W. Dòng điện cực đại cho phép qua zener xấp xỉ là:",
    "options": [
      "980 mA",
      "2,55 A",
      "9,8 mA",
      "98 mA"
    ],
    "correctIndex": 3,
    "hint": "I_max = P_max/U_Z.",
    "explanation": "1) Công suất tiêu tán trên zener: P = U_Z.I_Z.\n2) I_max = P_max/U_Z = 0,5/5,1 ≈ 0,098 A = 98 mA.\nĐáp án 9,8 mA và 980 mA sai bậc 10; 2,55 A do nhân (5,1 × 0,5) thay vì chia. Khi thiết kế phải bảo đảm dòng zener trong mọi trường hợp (kể cả khi ngắt tải) nhỏ hơn 98 mA."
  },
  {
    "id": "T12_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Dòng zener khi ngắt tải",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mạch ổn áp zener 5,1 V, điện trở nối tiếp R = 230 Ω, nguồn vào 12 V. Khi tháo hẳn tải (I_tải = 0), dòng qua zener xấp xỉ là:",
    "options": [
      "10 mA",
      "30 mA",
      "52 mA",
      "0 mA"
    ],
    "correctIndex": 1,
    "hint": "Khi không có tải, toàn bộ dòng qua R đi vào zener: I = (12 - 5,1)/R.",
    "explanation": "1) Điện áp trên R: 12 - 5,1 = 6,9 V.\n2) Khi không có tải, I_Z = 6,9/230 = 0,03 A = 30 mA.\n3) Giá trị này nhỏ hơn dòng tối đa của zener 0,5 W (98 mA) nên mạch vẫn an toàn.\nĐáp án 10 mA là dòng zener khi tải 20 mA (lúc thiết kế); 52 mA do quên trừ U_Z (12/230); 0 mA sai vì dòng qua R không mất khi bỏ tải mà chuyển hết vào zener."
  },
  {
    "id": "T12_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Chức năng mạch khuếch đại",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mạch khuếch đại có chức năng gì?",
    "options": [
      "Biến dòng xoay chiều thành một chiều",
      "Làm tăng biên độ (điện áp, dòng điện hoặc công suất) của tín hiệu mà vẫn giữ dạng tín hiệu",
      "Tạo ra tín hiệu dao động khi không có tín hiệu vào",
      "Ngắt mạch khi quá tải"
    ],
    "correctIndex": 1,
    "hint": "Tín hiệu nhỏ từ micro cần được làm 'lớn lên' trước khi đưa ra loa.",
    "explanation": "Mạch khuếch đại nhận tín hiệu yếu ở đầu vào và cho tín hiệu có biên độ lớn hơn ở đầu ra (khuếch đại điện áp, dòng điện hoặc công suất), năng lượng thêm vào lấy từ nguồn một chiều. Tín hiệu ra phải giống dạng tín hiệu vào, nếu biến dạng thì gọi là méo.\nChỉnh lưu, tạo dao động và ngắt mạch quá tải là chức năng của các mạch khác."
  },
  {
    "id": "T12_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Các ngõ vào của op-amp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khuếch đại thuật toán (op-amp) có các ngõ vào và ngõ ra nào?",
    "options": [
      "Hai ngõ ra và một ngõ vào",
      "Chỉ có một ngõ vào và một ngõ ra",
      "Ngõ vào đảo (-), ngõ vào không đảo (+) và một ngõ ra",
      "Ba ngõ vào B, C, E"
    ],
    "correctIndex": 2,
    "hint": "Op-amp khuếch đại hiệu điện áp giữa hai ngõ vào.",
    "explanation": "Op-amp có hai ngõ vào: ngõ vào đảo (-) và ngõ vào không đảo (+), và một ngõ ra, thêm hai chân cấp nguồn (+V_CC, -V_EE). Điện áp ra tỉ lệ với hiệu điện áp giữa hai ngõ vào, nhân với hệ số khuếch đại rất lớn (khoảng 10⁵). Tín hiệu đưa vào ngõ (-) thì ngõ ra đảo pha, đưa vào ngõ (+) thì cùng pha.\nB, C, E là các cực của tranzito BJT."
  },
  {
    "id": "T12_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hệ số khuếch đại điện áp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hệ số khuếch đại điện áp A_u của mạch khuếch đại được định nghĩa là:",
    "options": [
      "A_u = U_ra.U_vào",
      "A_u = U_ra/U_vào",
      "A_u = U_vào/U_ra",
      "A_u = U_ra - U_vào"
    ],
    "correctIndex": 1,
    "hint": "Hệ số khuếch đại cho biết tín hiệu ra gấp bao nhiêu lần tín hiệu vào.",
    "explanation": "Hệ số khuếch đại điện áp là tỉ số giữa biên độ điện áp ra và điện áp vào: A_u = U_ra/U_vào. Nếu A_u âm thì tín hiệu ra ngược pha với tín hiệu vào (như mạch E chung hoặc op-amp đảo).\nCác công thức còn lại không phải định nghĩa: tỉ số ngược là độ suy giảm, hiệu hoặc tích không thể hiện bội số khuếch đại."
  },
  {
    "id": "T12_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Khuếch đại đảo dùng op-amp",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạch khuếch đại đảo dùng op-amp có R₁ = 10 kΩ (ở ngõ vào) và R_f = 100 kΩ (hồi tiếp). Hệ số khuếch đại điện áp là:",
    "options": [
      "-10",
      "-0,1",
      "+10",
      "-11"
    ],
    "correctIndex": 0,
    "hint": "Mạch đảo: A_u = -R_f/R₁.",
    "explanation": "1) Công thức mạch đảo: A_u = -R_f/R₁.\n2) Thay số: A_u = -100/10 = -10.\n3) Dấu âm thể hiện tín hiệu ra ngược pha tín hiệu vào.\nĐáp án +10 bỏ quên dấu; -11 là nhầm với công thức mạch không đảo (1 + R_f/R₁ = 11, dương); -0,1 do lấy ngược tỉ số R₁/R_f.\nVí dụ áp dụng: đưa vào 0,1 V một chiều thì ra -1 V; đưa tín hiệu xoay chiều biên độ 0,2 V thì ra biên độ 2 V nhưng đảo pha 180°. Trong mạch đảo, trở kháng vào xấp xỉ bằng R₁ = 10 kΩ (vì ngõ vào đảo là điểm đất ảo), khác với mạch không đảo có trở kháng vào rất lớn."
  },
  {
    "id": "T12_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Khuếch đại không đảo dùng op-amp",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạch khuếch đại không đảo dùng op-amp có R₁ = 10 kΩ và R_f = 100 kΩ. Hệ số khuếch đại điện áp là:",
    "options": [
      "+1,1",
      "+11",
      "+10",
      "-10"
    ],
    "correctIndex": 1,
    "hint": "Mạch không đảo: A_u = 1 + R_f/R₁.",
    "explanation": "1) Công thức mạch không đảo: A_u = 1 + R_f/R₁.\n2) Thay số: A_u = 1 + 100/10 = 11.\n3) Dấu dương: tín hiệu ra cùng pha tín hiệu vào.\nĐáp án +10 do quên số 1; -10 là kết quả mạch đảo; +1,1 do dịch sai bậc 10.\nHệ quả: mạch không đảo luôn có A_u ≥ 1 (khi R_f = 0 mạch thành bộ đệm lặp điện áp với A_u = 1), còn mạch đảo có thể có độ lớn nhỏ hơn 1. Ví dụ: vào 0,5 V thì ra 11 × 0,5 = 5,5 V, cùng dấu với tín hiệu vào; trở kháng vào của mạch này rất lớn nên hầu như không lấy dòng từ nguồn tín hiệu."
  },
  {
    "id": "T12_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Điện áp ra của mạch khuếch đại đảo",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạch khuếch đại đảo có A_u = -10, điện áp vào một chiều 0,2 V, nguồn cấp ± 12 V. Điện áp ra là:",
    "options": [
      "+2 V",
      "-2 V",
      "-2,2 V",
      "-0,02 V"
    ],
    "correctIndex": 1,
    "hint": "U_ra = A_u.U_vào, kiểm tra không vượt nguồn cấp.",
    "explanation": "1) U_ra = A_u.U_vào = -10 × 0,2 = -2 V.\n2) |U_ra| = 2 V nhỏ hơn nguồn cấp 12 V nên op-amp làm việc ở vùng tuyến tính, kết quả hợp lệ.\nĐáp án +2 V bỏ qua dấu âm của mạch đảo; -0,02 V do chia thay vì nhân; -2,2 V do cộng U_vào vào kết quả (nhầm công thức mạch không đảo)."
  },
  {
    "id": "T12_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Tụ ghép tầng",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong mạch khuếch đại nhiều tầng, tụ điện dùng để nối giữa các tầng (tụ ghép, tụ liên lạc) có tác dụng gì?",
    "options": [
      "Làm tăng hệ số khuếch đại β của tranzito",
      "Ngăn tín hiệu xoay chiều và cho dòng một chiều đi qua",
      "Tăng điện áp nguồn cung cấp",
      "Truyền tín hiệu xoay chiều từ tầng này sang tầng sau và ngăn thành phần một chiều (phân cực) giữa các tầng"
    ],
    "correctIndex": 3,
    "hint": "Mỗi tầng có chế độ phân cực một chiều riêng, không được ảnh hưởng lẫn nhau.",
    "explanation": "Mỗi tầng khuếch đại cần có điểm làm việc (phân cực một chiều) riêng. Tụ ghép cho tín hiệu xoay chiều đi qua nhờ dung kháng nhỏ, đồng thời chặn thành phần một chiều nên không làm thay đổi phân cực của tầng sau. Vì vậy tụ ghép phải có điện dung đủ lớn để dung kháng 1/(2πfC) nhỏ ở tần số tín hiệu thấp nhất.\nTụ không tăng điện áp nguồn; hệ số β do cấu tạo tranzito và điểm làm việc quyết định, tụ ghép không làm thay đổi β."
  },
  {
    "id": "T12_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bão hòa của op-amp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mạch khuếch đại đảo A_u = -10 dùng op-amp cấp nguồn ± 12 V, điện áp vào một chiều +2 V. Điện áp ra thực tế khoảng bao nhiêu?",
    "options": [
      "0 V",
      "+12 V",
      "-20 V",
      "Gần -12 V (bị giới hạn bởi nguồn cấp, op-amp bão hòa)"
    ],
    "correctIndex": 3,
    "hint": "Điện áp ra không thể vượt quá điện áp nguồn cấp của op-amp.",
    "explanation": "1) Tính theo lí thuyết: U_ra = -10 × 2 = -20 V.\n2) Nhưng op-amp chỉ có nguồn ± 12 V, điện áp ra không thể vượt giá trị nguồn (thực tế chỉ đến khoảng ± 10 - 11 V, tức gần -12 V).\n3) Khi đó op-amp ở trạng thái bão hòa và tín hiệu ra bị méo (xén đỉnh).\nĐáp án -20 V là giá trị tính nhưng không thực hiện được; +12 V sai dấu (mạch đảo cho điện áp âm khi vào dương); 0 V sai vì có tín hiệu vào."
  },
  {
    "id": "T12_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Khuếch đại nhiều tầng",
    "category": "application",
    "difficulty": "hard",
    "question": "Hai tầng khuếch đại mắc nối tiếp có hệ số khuếch đại A_u1 = -10 và A_u2 = -5. Điện áp vào 10 mV, điện áp ra là:",
    "options": [
      "-0,5 V",
      "0,5 V",
      "5 V",
      "0,15 V"
    ],
    "correctIndex": 1,
    "hint": "Hệ số khuếch đại toàn mạch bằng tích các hệ số của từng tầng.",
    "explanation": "1) Hệ số khuếch đại tổng: A_u = A_u1 × A_u2 = (-10) × (-5) = +50.\n2) Điện áp ra: U_ra = 50 × 10 mV = 500 mV = 0,5 V.\n3) Hai lần đảo pha nên tín hiệu ra cùng pha với tín hiệu vào (không âm).\nĐáp án 0,15 V do cộng 10 + 5 thay vì nhân; -0,5 V quên rằng hai dấu âm triệt tiêu; 5 V sai bậc 10."
  },
  {
    "id": "T12_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Hệ số khuếch đại tính bằng dB",
    "category": "application",
    "difficulty": "hard",
    "question": "Một mạch khuếch đại điện áp có hệ số khuếch đại A_u = 100 lần. Tính bằng đề-xi-ben (dB), độ lợi điện áp là (G = 20.lg A_u):",
    "options": [
      "20 dB",
      "40 dB",
      "100 dB",
      "2 dB"
    ],
    "correctIndex": 1,
    "hint": "Dùng G = 20.lg(A_u) với lg100 = 2.",
    "explanation": "1) Công thức độ lợi điện áp: G = 20.lg(A_u).\n2) Thay số: G = 20 × lg100 = 20 × 2 = 40 dB.\nĐáp án 20 dB là kết quả dùng công thức 10.lg (áp dụng cho công suất); 100 dB nhầm giá trị lần với dB; 2 dB chỉ là lg100 mà quên nhân với 20.\nMẹo nhớ: dB cho điện áp dùng hệ số 20, cho công suất dùng hệ số 10. A_u = 10 ứng với 20 dB, 100 ứng với 40 dB, 1000 ứng với 60 dB: mỗi lần nhân 10 thì cộng thêm 20 dB."
  },
  {
    "id": "T12_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cổng NOT",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cổng logic NOT có chức năng gì?",
    "options": [
      "Cho ra 1 khi hai đầu vào khác nhau",
      "Cho ra 1 khi cả hai đầu vào bằng 1",
      "Đảo mức logic đầu vào (vào 1 thì ra 0, vào 0 thì ra 1)",
      "Cho ra 1 khi có ít nhất một đầu vào bằng 1"
    ],
    "correctIndex": 2,
    "hint": "Cổng NOT còn gọi là cổng đảo, chỉ có một đầu vào.",
    "explanation": "Cổng NOT (đảo) có một đầu vào và một đầu ra, đầu ra luôn ngược mức logic với đầu vào: Y = Ā. Cổng AND cho ra 1 chỉ khi cả hai đầu vào bằng 1; cổng OR cho ra 1 khi có ít nhất một đầu vào bằng 1; cổng XOR cho ra 1 khi hai đầu vào khác nhau.\nHiểu rõ bảng chân lí của các cổng này là nền tảng của mạch số."
  },
  {
    "id": "T12_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cổng AND",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cổng AND hai đầu vào (A, B) cho đầu ra Y = 1 khi nào?",
    "options": [
      "Khi A = 0 và B = 0",
      "Khi A = 1 hoặc B = 1",
      "Khi A khác B",
      "Chỉ khi A = 1 và B = 1"
    ],
    "correctIndex": 3,
    "hint": "Hàm AND còn gọi là phép nhân logic: Y = A.B.",
    "explanation": "Cổng AND thực hiện phép nhân logic Y = A.B nên đầu ra chỉ bằng 1 khi tất cả các đầu vào đều bằng 1. Các trường hợp còn lại cho Y = 0.\nA = 1 hoặc B = 1 là điều kiện của cổng OR; A = B = 0 cho Y = 1 ở cổng NOR; A khác B là điều kiện của cổng XOR.\nVí dụ thực tế: đèn chỉ sáng khi cả hai công tắc nối tiếp cùng đóng chính là hàm AND (1 × 1 = 1, các trường hợp còn lại bằng 0); mạch hai công tắc song song là hàm OR. Với bảng chân lí 4 dòng (0,0), (0,1), (1,0), (1,1), AND cho đầu ra 0, 0, 0, 1."
  },
  {
    "id": "T12_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cổng OR",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cổng OR hai đầu vào (A, B) cho đầu ra Y = 0 khi nào?",
    "options": [
      "Khi A = 1 và B = 0",
      "Khi A = 1 và B = 1",
      "Khi A = 0 và B = 1",
      "Chỉ khi A = 0 và B = 0"
    ],
    "correctIndex": 3,
    "hint": "Hàm OR là phép cộng logic: Y = A + B.",
    "explanation": "Cổng OR thực hiện phép cộng logic Y = A + B nên đầu ra bằng 1 khi ít nhất một đầu vào bằng 1; chỉ bằng 0 khi tất cả đầu vào đều bằng 0.\nCác tổ hợp (1,1), (1,0), (0,1) đều cho Y = 1 nên không thể là đáp án.\nVí dụ thực tế: hệ thống báo động có nhiều cảm biến cửa nối song song vào cổng OR, chỉ cần một cửa bị mở (đầu vào bằng 1) là chuông kêu; chuông chỉ im (Y = 0) khi mọi cảm biến đều ở mức 0. Bảng chân lí của OR theo thứ tự (0,0), (0,1), (1,0), (1,1) là 0, 1, 1, 1."
  },
  {
    "id": "T12_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cổng NAND",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cổng NAND hai đầu vào cho đầu ra bằng 0 trong trường hợp nào?",
    "options": [
      "A = 0 và B = 0",
      "A = 1 và B = 1",
      "A = 0 và B = 1",
      "A = 1 và B = 0"
    ],
    "correctIndex": 1,
    "hint": "NAND là NOT của AND.",
    "explanation": "NAND = NOT(AND): Y = NOT(A.B). Cổng AND cho 1 chỉ khi A = B = 1, nên NAND cho 0 chỉ khi A = B = 1 và cho 1 ở các trường hợp còn lại.\nCổng NAND là cổng 'vạn năng': chỉ cần dùng NAND có thể xây dựng mọi cổng logic khác.\nMẹo nhớ: NAND cho đầu ra ngược với AND, tức bảng chân lí là 1, 1, 1, 0 (ứng với (0,0), (0,1), (1,0), (1,1)). Tương tự NOR cho ngược với OR, bảng chân lí là 1, 0, 0, 0."
  },
  {
    "id": "T12_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Cổng XOR",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cổng XOR (hoặc loại trừ) hai đầu vào cho đầu ra bằng 1 khi nào?",
    "options": [
      "Khi hai đầu vào khác nhau",
      "Chỉ khi cả hai đầu vào bằng 1",
      "Chỉ khi cả hai đầu vào bằng 0",
      "Khi hai đầu vào giống nhau"
    ],
    "correctIndex": 0,
    "hint": "XOR = 1 khi số đầu vào bằng 1 là lẻ.",
    "explanation": "Bảng chân lí của XOR: (0,0) → 0; (0,1) → 1; (1,0) → 1; (1,1) → 0. Do đó đầu ra bằng 1 khi hai đầu vào khác nhau (số đầu vào bằng 1 là số lẻ).\nKhi hai đầu vào giống nhau, XOR cho 0 (còn XNOR cho 1). Cả hai bằng 1 là điều kiện đầu ra 1 của AND, cả hai bằng 0 là điều kiện của NOR."
  },
  {
    "id": "T12_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Hàm logic ba biến",
    "category": "application",
    "difficulty": "medium",
    "question": "Cho hàm logic Y = (A AND B) OR (NOT C). Tổ hợp (A, B, C) nào sau đây cho Y = 1?",
    "options": [
      "A = 1, B = 1, C = 1",
      "A = 1, B = 0, C = 1",
      "A = 0, B = 0, C = 1",
      "A = 0, B = 1, C = 1"
    ],
    "correctIndex": 0,
    "hint": "Tính từng vế: A AND B và NOT C, rồi OR hai kết quả.",
    "explanation": "1) (1,1,1): A.B = 1 → Y = 1 OR 0 = 1.\n2) (0,1,1): A.B = 0, NOT C = 0 → Y = 0.\n3) (1,0,1): A.B = 0, NOT C = 0 → Y = 0.\n4) (0,0,1): A.B = 0, NOT C = 0 → Y = 0.\nChỉ tổ hợp (1,1,1) cho Y = 1 trong số các đáp án (ngoài ra mọi tổ hợp có C = 0 cũng cho Y = 1)."
  },
  {
    "id": "T12_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Tần số 555 đa hài không ổn",
    "category": "application",
    "difficulty": "medium",
    "question": "IC 555 mắc đa hài không ổn (astable) có R₁ = 1 kΩ, R₂ = 10 kΩ, C = 10 µF. Tần số dao động f = 1,44/((R₁ + 2R₂).C) xấp xỉ là:",
    "options": [
      "6,86 Hz",
      "3,43 Hz",
      "0,146 Hz",
      "68,6 Hz"
    ],
    "correctIndex": 0,
    "hint": "R₁ + 2R₂ = 21 kΩ; C = 10⁻⁵ F.",
    "explanation": "1) R₁ + 2R₂ = 1000 + 2 × 10 000 = 21 000 Ω; C = 10 µF = 10⁻⁵ F.\n2) f = 1,44/(21 000 × 10⁻⁵) = 1,44/0,21 ≈ 6,86 Hz.\nĐáp án 0,146 là chu kì T ≈ 0,146 s (nhầm chu kì với tần số); 68,6 Hz do sai bậc 10 khi đổi C; 3,43 Hz do dùng hằng số 0,72 thay cho 1,44."
  },
  {
    "id": "T12_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Hệ số lấp đầy của 555",
    "category": "application",
    "difficulty": "hard",
    "question": "IC 555 astable có R₁ = 1 kΩ, R₂ = 10 kΩ. Biết thời gian mức cao t_H = 0,693.(R₁ + R₂).C và thời gian mức thấp t_L = 0,693.R₂.C. Hệ số lấp đầy (duty cycle) D = t_H/(t_H + t_L) xấp xỉ là:",
    "options": [
      "50%",
      "52,4%",
      "47,6%",
      "90,9%"
    ],
    "correctIndex": 1,
    "hint": "D = (R₁ + R₂)/(R₁ + 2R₂).",
    "explanation": "1) D = t_H/(t_H + t_L) = (R₁ + R₂)/(R₁ + 2R₂).\n2) Thay số: D = (1 + 10)/(1 + 20) = 11/21 ≈ 0,524 = 52,4%.\nĐáp án 47,6% là tỉ lệ thời gian mức thấp (10/21); 50% chỉ đúng khi R₁ rất nhỏ so với R₂; 90,9% do tính nhầm R₂/(R₁ + R₂). Mạch 555 astable cơ bản luôn có D > 50%."
  },
  {
    "id": "T12_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "555 đơn ổn",
    "category": "application",
    "difficulty": "hard",
    "question": "IC 555 mắc đơn ổn (monostable) có R = 100 kΩ, C = 10 µF. Biết độ rộng xung ra T = 1,1.R.C. Độ rộng xung là:",
    "options": [
      "1,1 s",
      "0,69 s",
      "11 s",
      "1,0 s"
    ],
    "correctIndex": 0,
    "hint": "R.C = 10⁵ Ω × 10⁻⁵ F = 1 s.",
    "explanation": "1) R.C = 100 000 Ω × 10 × 10⁻⁶ F = 1 s.\n2) T = 1,1.R.C = 1,1 s.\nĐáp án 1,0 s quên hệ số 1,1; 0,69 s dùng hằng số 0,693 (đó là hằng số của mạch xả - nạp tụ khác); 11 s sai bậc 10. Mạch đơn ổn dùng để tạo xung có độ rộng cố định khi có xung kích.\nMẹo nhớ: 555 đơn ổn tạo một xung duy nhất có độ rộng T = 1,1.R.C mỗi lần được kích; còn mạch đa hài không ổn tạo dãy xung liên tục với tần số f = 1,44/((R₁ + 2R₂).C)."
  },
  {
    "id": "T12_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Bộ đếm nhị phân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bộ đếm nhị phân đồng bộ dùng 4 flip-flop (đếm lên từ 0) có thể đếm đến giá trị lớn nhất là:",
    "options": [
      "8",
      "16",
      "15 (16 trạng thái từ 0 đến 15)",
      "4"
    ],
    "correctIndex": 2,
    "hint": "Bộ đếm n flip-flop có 2ⁿ trạng thái, bắt đầu từ 0.",
    "explanation": "1) Bộ đếm 4 bit có 2⁴ = 16 trạng thái khác nhau.\n2) Các trạng thái được đánh số từ 0000 đến 1111, tức từ 0 đến 15.\n3) Sau giá trị 15 bộ đếm quay về 0 (modulo 16).\nĐáp án 16 là số trạng thái nhưng không phải giá trị đếm lớn nhất; 8 là 2³ (3 flip-flop); 4 là số flip-flop."
  },
  {
    "id": "T12_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm cảm biến",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cảm biến là thiết bị có chức năng gì?",
    "options": [
      "Khuếch đại công suất cho loa",
      "Biến đổi điện áp xoay chiều thành một chiều",
      "Biến đổi đại lượng cần đo (nhiệt độ, ánh sáng, khoảng cách...) thành tín hiệu điện",
      "Lưu trữ chương trình cho vi điều khiển"
    ],
    "correctIndex": 2,
    "hint": "Cảm biến là 'giác quan' của hệ thống điều khiển.",
    "explanation": "Cảm biến (sensor) chuyển đại lượng vật lí hoặc hóa học cần đo như nhiệt độ, độ sáng, độ ẩm, khoảng cách, khí gas thành tín hiệu điện (điện áp, dòng điện, điện trở) để mạch điện tử hoặc vi điều khiển xử lí.\nChỉnh lưu, khuếch đại công suất, bộ nhớ là chức năng của các khối khác."
  },
  {
    "id": "T12_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Vi điều khiển Arduino",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vi điều khiển trong bo mạch Arduino Uno hoạt động ở mức điện áp logic nào?",
    "options": [
      "12 V xoay chiều",
      "0,7 V",
      "5 V",
      "220 V"
    ],
    "correctIndex": 2,
    "hint": "Mức logic cao của Arduino Uno dùng chung với nhiều cảm biến TTL.",
    "explanation": "Arduino Uno dùng vi điều khiển ATmega328P làm việc ở điện áp 5 V; mức logic cao là gần 5 V, mức thấp gần 0 V, mỗi chân ra tối đa khoảng 20 mA. Bo mạch có thể cấp nguồn 7 - 12 V qua cổng DC (có IC ổn áp trên bo) hoặc 5 V qua cổng USB.\n220 V xoay chiều là điện lưới, tuyệt đối không nối trực tiếp vào Arduino; 0,7 V là điện áp thuận của điốt silic."
  },
  {
    "id": "T12_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Khái niệm IoT",
    "category": "theory",
    "difficulty": "easy",
    "question": "IoT (Internet of Things) là gì?",
    "options": [
      "Một loại động cơ điện ba pha",
      "Một loại điốt phát quang",
      "Một kiểu chỉnh lưu dòng điện",
      "Mạng lưới các thiết bị vật lí (có cảm biến, vi điều khiển) kết nối với nhau và với Internet để thu thập và trao đổi dữ liệu"
    ],
    "correctIndex": 3,
    "hint": "Chữ 'Internet' trong tên gọi cho biết thiết bị được nối mạng.",
    "explanation": "IoT là Internet vạn vật: các thiết bị như cảm biến, đèn, khóa cửa, máy bơm... được gắn vi điều khiển và mô-đun kết nối (Wi-Fi, Bluetooth, Zigbee, LoRa) để thu thập dữ liệu, gửi lên Internet và nhận lệnh điều khiển từ xa. Ví dụ: nhà thông minh, nông nghiệp thông minh, giám sát môi trường.\nCác phương án khác là tên các linh kiện hoặc thiết bị điện không liên quan."
  },
  {
    "id": "T12_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Điện áp từ giá trị ADC",
    "category": "application",
    "difficulty": "medium",
    "question": "Arduino Uno có bộ ADC 10 bit (giá trị 0 - 1023) với điện áp tham chiếu 5 V. Khi hàm analogRead trả về 512, điện áp ở chân đo xấp xỉ là:",
    "options": [
      "5,0 V",
      "1,0 V",
      "0,5 V",
      "2,5 V"
    ],
    "correctIndex": 3,
    "hint": "U = giá trị ADC × 5/1023.",
    "explanation": "1) Công thức: U = (giá trị ADC/1023) × V_ref.\n2) Thay số: U = (512/1023) × 5 ≈ 2,50 V.\nGiá trị 512 xấp xỉ một nửa thang đo nên điện áp xấp xỉ một nửa 5 V. Đáp án 5,0 V ứng với giá trị 1023; 1,0 V ứng với giá trị khoảng 205; 0,5 V ứng với khoảng 102.\nMẹo nhớ: giá trị ADC tỉ lệ thuận với điện áp: 0 ↔ 0 V, 512 ↔ 2,5 V, 1023 ↔ 5 V. Mỗi mức ứng với 5/1023 ≈ 4,89 mV nên để quy đổi nhanh chỉ cần nhân giá trị ADC với 4,89 mV."
  },
  {
    "id": "T12_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Độ phân giải ADC",
    "category": "application",
    "difficulty": "medium",
    "question": "ADC 10 bit với điện áp tham chiếu 5 V. Độ phân giải (điện áp tương ứng với 1 mức) xấp xỉ là:",
    "options": [
      "48,9 mV",
      "0,49 mV",
      "9,77 mV",
      "4,89 mV"
    ],
    "correctIndex": 3,
    "hint": "Độ phân giải = V_ref/(2¹⁰ - 1).",
    "explanation": "1) ADC 10 bit có 2¹⁰ = 1024 mức (0 - 1023).\n2) Độ phân giải: 5 V/1023 ≈ 4,89 mV mỗi mức.\nĐáp án 48,9 mV và 0,49 mV sai bậc 10 khi đổi đơn vị; 9,77 mV tương ứng ADC 9 bit hoặc V_ref = 10 V (5/512). Độ phân giải nhỏ cho phép phân biệt tín hiệu tốt hơn."
  },
  {
    "id": "T12_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Điều chế độ rộng xung PWM",
    "category": "application",
    "difficulty": "medium",
    "question": "Trên Arduino, lệnh analogWrite(pin, 128) (thang 0 - 255) tạo xung PWM có độ rộng xung khoảng 50% và điện áp 5 V ở mức cao. Điện áp trung bình ở chân xấp xỉ là:",
    "options": [
      "1,28 V",
      "0,5 V",
      "5 V",
      "2,5 V"
    ],
    "correctIndex": 3,
    "hint": "U_tb = D × 5 V với D = 128/255.",
    "explanation": "1) Hệ số lấp đầy: D = 128/255 ≈ 0,502 (50%).\n2) Điện áp trung bình: U_tb = D × 5 ≈ 2,5 V.\nPWM dùng để điều khiển độ sáng LED, tốc độ động cơ. Đáp án 5 V ứng với giá trị 255 (D = 100%); 1,28 V ứng với giá trị khoảng 65 (D = 25%); 0,5 V ứng với D = 10%."
  },
  {
    "id": "T12_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Cảm biến nhiệt độ LM35",
    "category": "application",
    "difficulty": "medium",
    "question": "Cảm biến nhiệt độ LM35 cho điện áp ra 10 mV ứng với mỗi °C. Khi điện áp ra là 0,30 V thì nhiệt độ đo được là:",
    "options": [
      "0,3 °C",
      "300 °C",
      "30 °C",
      "3 °C"
    ],
    "correctIndex": 2,
    "hint": "T = U_ra/(0,01 V/°C).",
    "explanation": "1) Hệ số cảm biến: 10 mV/°C = 0,01 V/°C.\n2) Nhiệt độ: T = 0,30/0,01 = 30 °C.\nĐáp án 3 °C do chia 0,3 cho 0,1 nhầm hệ số; 300 °C do dùng nhầm 1 mV/°C; 0,3 °C do coi 0,3 V ứng với 0,3 °C.\nMẹo nhớ: LM35 là cảm biến tuyến tính: cứ tăng 1 °C thì điện áp ra tăng 10 mV, ở 0 °C điện áp bằng 0 V. Vì thế nhiệt độ (°C) bằng điện áp (mV) chia cho 10, ví dụ 300 mV ứng với 30 °C."
  },
  {
    "id": "T12_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Cảm biến siêu âm HC-SR04",
    "category": "application",
    "difficulty": "hard",
    "question": "Cảm biến siêu âm đo khoảng cách phát xung và nhận tiếng vang sau t = 2,9 ms. Với tốc độ âm thanh 343 m/s, khoảng cách tới vật xấp xỉ là:",
    "options": [
      "49,7 cm",
      "24,9 cm",
      "99,4 cm",
      "4,97 cm"
    ],
    "correctIndex": 0,
    "hint": "Sóng đi tới vật rồi phản xạ về: d = v.t/2.",
    "explanation": "1) Thời gian: t = 2,9 ms = 2,9 × 10⁻³ s.\n2) Quãng đường sóng đi và về: v.t = 343 × 0,0029 ≈ 0,995 m.\n3) Khoảng cách tới vật: d = v.t/2 ≈ 0,497 m ≈ 49,7 cm.\nĐáp án 99,4 cm quên chia đôi (cả đi và về); 24,9 cm chia thêm một lần 2; 4,97 cm sai bậc 10.\nỨng dụng: cảm biến HC-SR04 phát xung siêu âm, đo thời gian từ lúc phát đến khi nhận tiếng vang rồi chia đôi để ra quãng đường một chiều. Với v = 343 m/s, mỗi centimet ứng với khoảng 58 µs thời gian đi và về."
  },
  {
    "id": "T12_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Đọc nhiệt độ từ giá trị ADC",
    "category": "exam",
    "difficulty": "hard",
    "question": "Arduino (ADC 10 bit, V_ref = 5 V) đọc cảm biến LM35 (10 mV/°C) và nhận giá trị ADC là 102. Nhiệt độ tính được xấp xỉ là:",
    "options": [
      "102 °C",
      "4,99 °C",
      "24,9 °C",
      "49,9 °C"
    ],
    "correctIndex": 3,
    "hint": "Đổi ADC ra điện áp U = 102 × 5/1023 rồi chia 0,01 V/°C.",
    "explanation": "1) Điện áp: U = 102 × 5/1023 ≈ 0,4985 V.\n2) Nhiệt độ: T = U/0,01 = 0,4985/0,01 ≈ 49,9 °C.\nĐáp án 102 °C nhầm giá trị ADC là độ C; 4,99 °C do chia cho 0,1 V/°C; 24,9 °C do dùng hệ số 20 mV/°C.\nMẹo nhớ: giá trị ADC = 102 xấp xỉ 1/10 thang đo (1023) nên điện áp xấp xỉ 0,5 V, mà LM35 có 10 mV/°C nên nhiệt độ gần 50 °C. Dùng cách ước lượng này để kiểm tra kết quả tính toán."
  },
  {
    "id": "T12_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập: kiến trúc hệ thống IoT",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một hệ thống IoT điều khiển đèn từ xa qua điện thoại thường gồm các thành phần nào, theo thứ tự truyền dữ liệu từ thiết bị đến người dùng?",
    "options": [
      "Cảm biến → vi điều khiển có mô-đun Wi-Fi → mạng Internet/đám mây → ứng dụng trên điện thoại",
      "Ứng dụng → cảm biến → Internet → đèn",
      "Mạng Internet → ứng dụng → vi điều khiển → biến áp",
      "Cảm biến → ứng dụng → đèn → Internet"
    ],
    "correctIndex": 0,
    "hint": "Dữ liệu từ thiết bị phải được xử lí, truyền qua mạng rồi hiển thị cho người dùng.",
    "explanation": "Hệ thống IoT gồm ba lớp: (1) lớp thiết bị: cảm biến và cơ cấu chấp hành (đèn, rơle) nối vi điều khiển; (2) lớp kết nối: mô-đun Wi-Fi/Bluetooth/LoRa đưa dữ liệu lên Internet hoặc đám mây (MQTT, HTTP); (3) lớp ứng dụng: ứng dụng web hoặc di động hiển thị dữ liệu và gửi lệnh về.\nChiều điều khiển ngược lại: lệnh đi từ ứng dụng qua Internet đến vi điều khiển rồi bật tắt đèn. Các thứ tự khác không có logic truyền dữ liệu."
  },
  {
    "id": "T12_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Khái niệm năng lượng tái tạo",
    "category": "theory",
    "difficulty": "easy",
    "question": "Năng lượng tái tạo là gì?",
    "options": [
      "Năng lượng sinh ra từ việc đốt than đá nhiều lần",
      "Năng lượng lấy từ các nguồn tự nhiên được bổ sung liên tục, không bị cạn kiệt (mặt trời, gió, nước...)",
      "Năng lượng chỉ tạo ra từ pin và ắc quy",
      "Năng lượng lấy từ nhiên liệu hóa thạch như than, dầu, khí"
    ],
    "correctIndex": 1,
    "hint": "'Tái tạo' nghĩa là nguồn có thể tự phục hồi trong thời gian ngắn theo thang thời gian của con người.",
    "explanation": "Năng lượng tái tạo là năng lượng từ các nguồn tự nhiên được bổ sung liên tục trong thời gian ngắn như bức xạ mặt trời, gió, dòng nước, thủy triều, địa nhiệt, sinh khối. Các nguồn này không bị cạn kiệt như than, dầu, khí (nhiên liệu hóa thạch cần hàng triệu năm mới hình thành).\nPin, ắc quy chỉ lưu trữ năng lượng chứ không phải nguồn năng lượng sơ cấp."
  },
  {
    "id": "T12_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Nhận biết nguồn không tái tạo",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguồn năng lượng nào sau đây KHÔNG thuộc nhóm năng lượng tái tạo?",
    "options": [
      "Gió",
      "Dầu mỏ",
      "Bức xạ mặt trời",
      "Dòng chảy của sông"
    ],
    "correctIndex": 1,
    "hint": "Hãy tìm nguồn là nhiên liệu hóa thạch.",
    "explanation": "Dầu mỏ là nhiên liệu hóa thạch hình thành qua hàng triệu năm, trữ lượng hữu hạn và khi đốt thải nhiều CO₂ nên không phải năng lượng tái tạo. Gió, bức xạ mặt trời và dòng chảy của sông được thiên nhiên bổ sung liên tục nên thuộc nhóm tái tạo.\nMẹo nhớ: than - dầu - khí là hóa thạch, không tái tạo."
  },
  {
    "id": "T12_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Ưu điểm của năng lượng tái tạo",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ưu điểm nổi bật của các nguồn năng lượng tái tạo so với nhiên liệu hóa thạch là:",
    "options": [
      "Không cần đầu tư thiết bị ban đầu",
      "Luôn cho công suất ổn định bất kể thời tiết",
      "Nguồn dồi dào, ít phát thải khí nhà kính và ô nhiễm trong quá trình vận hành",
      "Có thể dùng để chế tạo xăng dầu"
    ],
    "correctIndex": 2,
    "hint": "Hãy nghĩ tới tác động đến môi trường và khả năng cạn kiệt.",
    "explanation": "Năng lượng tái tạo dồi dào, hầu như không cạn kiệt, phát thải khí nhà kính và chất ô nhiễm rất thấp khi vận hành, góp phần giảm biến đổi khí hậu và giảm phụ thuộc nhập khẩu nhiên liệu.\nNhược điểm là phụ thuộc thời tiết (không ổn định), chi phí đầu tư ban đầu lớn, nên hai phát biểu 'ổn định bất kể thời tiết' và 'không cần đầu tư' đều sai."
  },
  {
    "id": "T12_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Nhược điểm của điện gió và điện mặt trời",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nhược điểm kĩ thuật chính của điện mặt trời và điện gió đối với hệ thống điện là gì?",
    "options": [
      "Phải đốt nhiên liệu liên tục",
      "Chỉ dùng được vào ban đêm",
      "Công suất biến động theo thời tiết và thời gian, không chủ động điều chỉnh được",
      "Phát thải nhiều khí CO₂ khi vận hành"
    ],
    "correctIndex": 2,
    "hint": "Ban đêm hoặc lúc lặng gió thì các nguồn này gần như không phát điện.",
    "explanation": "Điện mặt trời chỉ phát khi có nắng (không phát ban đêm, giảm khi mây mù), điện gió phụ thuộc tốc độ gió. Do đó công suất biến động, khó dự báo chính xác và không chủ động điều chỉnh như nhiệt điện, khiến hệ thống cần nguồn dự phòng hoặc hệ thống lưu trữ.\nHai nguồn này không đốt nhiên liệu và không phát thải CO₂ khi vận hành; điện mặt trời phát ban ngày chứ không phải ban đêm."
  },
  {
    "id": "T12_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng sinh khối",
    "category": "theory",
    "difficulty": "medium",
    "question": "Năng lượng sinh khối được tạo ra từ nguồn nào sau đây?",
    "options": [
      "Từ hơi nước sâu dưới lòng đất",
      "Từ phản ứng phân hạch hạt nhân",
      "Chất hữu cơ như rơm rạ, trấu, bã mía, gỗ, phân gia súc",
      "Chỉ từ than đá"
    ],
    "correctIndex": 2,
    "hint": "Sinh khối là vật chất có nguồn gốc từ thực vật và động vật.",
    "explanation": "Sinh khối là các chất hữu cơ có nguồn gốc sinh học: phụ phẩm nông nghiệp (rơm rạ, trấu, bã mía), gỗ củi, chất thải chăn nuôi, rác hữu cơ. Có thể đốt trực tiếp để phát nhiệt - điện hoặc lên men kị khí tạo biogas (chủ yếu là CH₄).\nThan đá là nhiên liệu hóa thạch; phân hạch là năng lượng hạt nhân; hơi nước sâu dưới lòng đất thuộc năng lượng địa nhiệt."
  },
  {
    "id": "T12_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Năng lượng địa nhiệt",
    "category": "theory",
    "difficulty": "medium",
    "question": "Năng lượng địa nhiệt là năng lượng khai thác từ:",
    "options": [
      "Nhiệt bên trong lòng Trái Đất (hơi nước, nước nóng sâu dưới đất)",
      "Sức gió ở tầng cao",
      "Lực hấp dẫn của Mặt Trăng",
      "Bức xạ mặt trời chiếu xuống mặt đất"
    ],
    "correctIndex": 0,
    "hint": "'Địa' là đất, 'nhiệt' là nhiệt.",
    "explanation": "Địa nhiệt khai thác nhiệt năng từ lòng đất (do phân rã phóng xạ và nhiệt còn lại của Trái Đất), dưới dạng hơi nước và nước nóng tại các vùng núi lửa, suối nước nóng; hơi này quay tuabin phát điện.\nBức xạ mặt trời là điện mặt trời; sức gió là điện gió; lực hấp dẫn Mặt Trăng gây thủy triều (năng lượng thủy triều)."
  },
  {
    "id": "T12_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Hệ số công suất của nhà máy điện gió",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhà máy điện gió công suất lắp đặt 100 MW sản xuất được 280 GWh trong một năm (8760 giờ). Hệ số công suất (capacity factor) CF = sản lượng thực/(công suất lắp đặt × 8760 h) xấp xỉ là:",
    "options": [
      "80%",
      "64%",
      "32%",
      "3,2%"
    ],
    "correctIndex": 2,
    "hint": "Đổi 280 GWh = 280 000 MWh; công suất tối đa có thể phát trong năm = 100 × 8760 MWh.",
    "explanation": "1) Điện năng lí thuyết tối đa: 100 MW × 8760 h = 876 000 MWh.\n2) Sản lượng thực: 280 GWh = 280 000 MWh.\n3) CF = 280 000/876 000 ≈ 0,32 = 32%.\nĐáp án 3,2% sai bậc 10; 64% do dùng 4380 giờ (nửa năm) làm mẫu số; 80% là giá trị không hợp lí với điện gió (điện gió thường đạt 25 - 45%)."
  },
  {
    "id": "T12_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Lượng CO₂ giảm phát thải",
    "category": "application",
    "difficulty": "hard",
    "question": "Một nhà máy điện mặt trời sản xuất 10 GWh mỗi năm, thay thế điện nhiệt than có hệ số phát thải giả định 0,9 kg CO₂ cho mỗi kWh. Lượng CO₂ tránh được mỗi năm là:",
    "options": [
      "9 tấn",
      "9000 tấn",
      "90 000 tấn",
      "900 tấn"
    ],
    "correctIndex": 1,
    "hint": "Đổi 10 GWh = 10⁷ kWh; nhân với 0,9 kg/kWh rồi đổi kg ra tấn.",
    "explanation": "1) Điện năng: 10 GWh = 10 × 10⁶ kWh = 10⁷ kWh.\n2) Lượng CO₂: 10⁷ × 0,9 = 9 × 10⁶ kg = 9000 tấn.\nĐáp án 900 tấn, 90 000 tấn và 9 tấn sai bậc 10 hoặc 1000 khi đổi đơn vị GWh - kWh và kg - tấn. Đây là con số giả định để làm bài toán; hệ số thực tế phụ thuộc loại than và công nghệ."
  },
  {
    "id": "T12_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Tỉ lệ công suất năng lượng tái tạo",
    "category": "application",
    "difficulty": "hard",
    "question": "Một hệ thống điện có tổng công suất đặt 80 000 MW, trong đó các nguồn năng lượng tái tạo (gió, mặt trời, thủy điện nhỏ...) có công suất 24 000 MW. Tỉ lệ năng lượng tái tạo trong tổng công suất đặt là:",
    "options": [
      "70%",
      "3,33%",
      "30%",
      "42,9%"
    ],
    "correctIndex": 2,
    "hint": "Tỉ lệ = công suất NLTT/tổng công suất × 100%.",
    "explanation": "1) Tỉ lệ = 24 000/80 000 = 0,30 = 30%.\n2) Phần còn lại 56 000 MW (70%) là các nguồn khác.\nĐáp án 70% là phần không phải NLTT; 42,9% = 24 000/56 000 là tỉ lệ so với phần còn lại (sai mẫu số); 3,33% sai bậc 10. Lưu ý công suất đặt khác sản lượng: NLTT biến động nên sản lượng thực có thể thấp hơn tỉ lệ công suất."
  },
  {
    "id": "T12_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Giải pháp tích hợp năng lượng tái tạo",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giải pháp nào giúp lưới điện tiếp nhận được nhiều năng lượng tái tạo có công suất biến động?",
    "options": [
      "Kết hợp hệ thống lưu trữ năng lượng, nguồn điều chỉnh linh hoạt, dự báo công suất và lưới điện thông minh",
      "Tăng điện áp lưới lên 1000 kV",
      "Tắt toàn bộ nguồn điện truyền thống",
      "Chỉ lắp thêm đèn chiếu sáng cho đường dây"
    ],
    "correctIndex": 0,
    "hint": "Cần cân bằng công suất tức thời giữa phát và tiêu thụ khi nguồn tái tạo thay đổi.",
    "explanation": "Hệ thống điện luôn phải cân bằng công suất phát và tải. Khi nguồn tái tạo biến động cần: (1) lưu trữ (pin, thủy điện tích năng) để lưu điện dư và bù lúc thiếu; (2) nguồn linh hoạt (thủy điện, nhiệt điện khí) điều chỉnh nhanh; (3) dự báo công suất theo thời tiết; (4) lưới điện thông minh và điều khiển phụ tải.\nTắt hết nguồn truyền thống làm mất ổn định hệ thống; đèn hoặc tăng điện áp 1000 kV không liên quan."
  },
  {
    "id": "T12_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Pin quang điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Pin quang điện (tấm pin mặt trời) biến đổi dạng năng lượng nào thành dạng nào?",
    "options": [
      "Điện năng xoay chiều thành điện năng một chiều",
      "Cơ năng thành điện năng xoay chiều",
      "Nhiệt năng thành cơ năng",
      "Quang năng (ánh sáng mặt trời) thành điện năng một chiều"
    ],
    "correctIndex": 3,
    "hint": "Hiệu ứng quang điện trong ở tiếp giáp p-n của chất bán dẫn silic.",
    "explanation": "Pin quang điện làm bằng các tế bào bán dẫn silic có tiếp giáp p-n. Photon ánh sáng làm xuất hiện cặp điện tử - lỗ trống, điện trường tại tiếp giáp tách chúng tạo ra dòng điện một chiều ở hai điện cực.\nChuyển xoay chiều thành một chiều là chỉnh lưu; chuyển nhiệt năng hay cơ năng thành điện năng là máy phát nhiệt điện hoặc máy phát điện."
  },
  {
    "id": "T12_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Bộ nghịch lưu inverter",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong hệ thống điện mặt trời hòa lưới, bộ nghịch lưu (inverter) có chức năng gì?",
    "options": [
      "Biến đổi điện xoay chiều thành điện một chiều để nạp ắc quy",
      "Biến đổi điện một chiều (DC) từ tấm pin thành điện xoay chiều (AC) cùng tần số và pha với lưới",
      "Làm mát tấm pin",
      "Nâng điện áp lưới lên cao áp"
    ],
    "correctIndex": 1,
    "hint": "Điện lưới và thiết bị gia dụng dùng điện xoay chiều 220 V - 50 Hz.",
    "explanation": "Tấm pin cho điện một chiều DC, trong khi lưới điện và thiết bị gia dụng dùng AC 220 V - 50 Hz. Inverter chuyển DC thành AC đồng bộ về tần số và pha với lưới, đồng thời có các chức năng bảo vệ, theo dõi điểm công suất cực đại (MPPT).\nBộ nạp ắc quy mới chuyển AC thành DC; việc nâng điện áp lên cao áp thuộc máy biến áp; inverter không có chức năng làm mát."
  },
  {
    "id": "T12_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Công suất đỉnh Wp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công suất đỉnh Wp của một tấm pin mặt trời là:",
    "options": [
      "Công suất lớn nhất mà lưới điện cho phép",
      "Công suất phát ra trong điều kiện chuẩn thử nghiệm (bức xạ 1000 W/m², nhiệt độ tế bào 25 °C)",
      "Công suất khi trời mưa",
      "Công suất trung bình cả ngày"
    ],
    "correctIndex": 1,
    "hint": "Wp = Watt peak, đo theo điều kiện thử nghiệm tiêu chuẩn.",
    "explanation": "Wp (watt peak) là công suất cực đại danh định của tấm pin đo ở điều kiện chuẩn STC: bức xạ 1000 W/m², nhiệt độ tế bào 25 °C, phổ khối không khí AM 1,5. Ngoài thực tế, công suất thường thấp hơn do bức xạ nhỏ hơn, nhiệt độ cao, bụi bẩn...\nCông suất trung bình cả ngày nhỏ hơn Wp rất nhiều (vì có ban đêm); lúc mưa công suất giảm mạnh."
  },
  {
    "id": "T12_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Sản lượng một tấm pin",
    "category": "application",
    "difficulty": "medium",
    "question": "Một tấm pin 550 Wp ở nơi có số giờ nắng quy đổi 4,5 giờ/ngày (bức xạ chuẩn 1000 W/m²), hiệu suất toàn hệ thống (tổn hao) 80%. Điện năng tấm pin cung cấp mỗi ngày là:",
    "options": [
      "0,44 kWh",
      "2,475 kWh",
      "19,8 kWh",
      "1,98 kWh"
    ],
    "correctIndex": 3,
    "hint": "E = P(kWp) × giờ nắng × hiệu suất hệ thống.",
    "explanation": "1) E = 0,55 kWp × 4,5 h × 0,8 = 1,98 kWh/ngày.\n2) Khoảng 59 kWh mỗi tháng (30 ngày).\nĐáp án 2,475 kWh bỏ qua tổn hao 20% (0,55 × 4,5); 0,44 kWh là 0,55 × 0,8 (quên số giờ nắng); 19,8 kWh sai bậc 10.\nÝ nghĩa: giờ nắng quy đổi là số giờ bức xạ ở mức chuẩn 1000 W/m² tương đương với tổng năng lượng nhận được trong ngày. Hệ số hiệu suất 80% phản ánh tổn hao do nhiệt độ, bụi bẩn, dây dẫn và inverter."
  },
  {
    "id": "T12_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Sản lượng hệ thống 5 kWp",
    "category": "application",
    "difficulty": "medium",
    "question": "Hệ thống điện mặt trời hòa lưới công suất 5 kWp, số giờ nắng quy đổi 4 giờ/ngày, hệ số hiệu suất toàn hệ thống PR = 0,8. Sản lượng điện mỗi ngày là:",
    "options": [
      "160 kWh",
      "3,2 kWh",
      "16 kWh",
      "20 kWh"
    ],
    "correctIndex": 2,
    "hint": "E = P × h × PR.",
    "explanation": "1) E = 5 kWp × 4 h × 0,8 = 16 kWh/ngày.\n2) Trong 30 ngày: 480 kWh.\nĐáp án 20 kWh bỏ qua hệ số PR; 3,2 kWh là 4 × 0,8 (quên công suất 5 kWp); 160 kWh sai bậc 10.\nÝ nghĩa: PR (Performance Ratio) thường 0,75 - 0,85 cho hệ thống tốt, phản ánh các tổn hao thực tế. Công thức tổng quát: E (kWh/ngày) = P (kWp) × số giờ nắng quy đổi × PR; nhân 30 ngày để có sản lượng tháng."
  },
  {
    "id": "T12_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Số tấm pin cần dùng",
    "category": "application",
    "difficulty": "medium",
    "question": "Để lắp hệ thống điện mặt trời 5,5 kWp bằng các tấm pin 550 Wp, cần số tấm pin là:",
    "options": [
      "100 tấm",
      "11 tấm",
      "10 tấm",
      "5 tấm"
    ],
    "correctIndex": 2,
    "hint": "Số tấm = công suất hệ thống/công suất mỗi tấm (cùng đơn vị).",
    "explanation": "1) Đổi: 5,5 kWp = 5500 Wp.\n2) Số tấm = 5500/550 = 10 tấm.\nĐáp án 5 tấm do chia nhầm cho 1100 Wp; 11 tấm do dùng công suất tấm là 500 Wp; 100 tấm sai bậc 10.\nNhận xét: khi chọn số tấm cần đổi kWp sang Wp trước (1 kWp = 1000 Wp). Trong thực tế còn phải kiểm tra điện áp chuỗi tấm pin phù hợp với dải điện áp đầu vào MPPT của inverter, và diện tích mái đủ chỗ lắp."
  },
  {
    "id": "T12_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Hiệu suất tấm pin",
    "category": "application",
    "difficulty": "medium",
    "question": "Tấm pin diện tích 2,6 m², công suất 550 W ở điều kiện chuẩn (bức xạ 1000 W/m²). Hiệu suất chuyển đổi của tấm pin xấp xỉ là:",
    "options": [
      "21,2%",
      "2,12%",
      "26,2%",
      "55%"
    ],
    "correctIndex": 0,
    "hint": "η = P_điện/(bức xạ × diện tích).",
    "explanation": "1) Công suất ánh sáng chiếu lên tấm: 1000 × 2,6 = 2600 W.\n2) Hiệu suất: η = 550/2600 ≈ 0,2115 ≈ 21,2%.\nĐáp án 55% do chia cho 1000 mà quên diện tích; 2,12% sai bậc 10; 26,2% do dùng diện tích 2,1 m². Pin silic thương mại hiện nay có hiệu suất khoảng 18 - 23%."
  },
  {
    "id": "T12_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Dung lượng ắc quy hệ độc lập",
    "category": "application",
    "difficulty": "hard",
    "question": "Hệ điện mặt trời độc lập có tải 3 kWh/ngày, cần dự phòng 1 ngày không nắng, ắc quy 12 V, độ sâu xả cho phép 50%, hiệu suất ắc quy - inverter 90%. Dung lượng ắc quy cần xấp xỉ:",
    "options": [
      "278 Ah",
      "500 Ah",
      "250 Ah",
      "556 Ah"
    ],
    "correctIndex": 3,
    "hint": "C (Ah) = E (Wh)/(U × DoD × η).",
    "explanation": "1) E = 3 kWh = 3000 Wh.\n2) C = E/(U × DoD × η) = 3000/(12 × 0,5 × 0,9) = 3000/5,4 ≈ 556 Ah.\nĐáp án 250 Ah bỏ qua cả độ sâu xả và hiệu suất (3000/12); 278 Ah bỏ qua độ sâu xả (3000/(12 × 0,9)); 500 Ah bỏ qua hiệu suất (3000/(12 × 0,5)). Độ sâu xả nhỏ để tăng tuổi thọ ắc quy."
  },
  {
    "id": "T12_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thời gian hoàn vốn điện mặt trời",
    "category": "application",
    "difficulty": "hard",
    "question": "Hệ điện mặt trời 5 kWp giá 60 triệu đồng, sản lượng 16 kWh/ngày (365 ngày/năm), giá điện 2500 đ/kWh. Thời gian hoàn vốn (bỏ qua chi phí vận hành) xấp xỉ là:",
    "options": [
      "8,2 năm",
      "1,4 năm",
      "12,3 năm",
      "4,1 năm"
    ],
    "correctIndex": 3,
    "hint": "Tiền tiết kiệm mỗi năm = sản lượng năm × đơn giá; thời gian = vốn/tiền tiết kiệm.",
    "explanation": "1) Sản lượng năm: 16 × 365 = 5840 kWh.\n2) Tiền điện tiết kiệm mỗi năm: 5840 × 2500 = 14,6 triệu đồng.\n3) Thời gian hoàn vốn: 60/14,6 ≈ 4,1 năm.\nĐáp án 8,2 năm ứng với sản lượng chỉ bằng nửa; 12,3 năm ứng với 1/3 sản lượng; 1,4 năm do nhân thêm 3 lần sản lượng."
  },
  {
    "id": "T12_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Ghép nối tiếp các tấm pin",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ba tấm pin giống nhau, mỗi tấm có U_mp = 40 V và I_mp = 10 A. Khi ghép nối tiếp cả ba tấm thì điện áp và dòng điện của dãy là:",
    "options": [
      "40 V - 30 A",
      "120 V - 10 A",
      "40 V - 10 A",
      "120 V - 30 A"
    ],
    "correctIndex": 1,
    "hint": "Nối tiếp: điện áp cộng, dòng không đổi.",
    "explanation": "1) Ghép nối tiếp: điện áp cộng lại, U = 3 × 40 = 120 V.\n2) Dòng điện bằng dòng của mỗi tấm: I = 10 A.\n3) Công suất: 120 × 10 = 1200 W = 3 × 400 W.\nĐáp án 40 V - 30 A là kết quả ghép song song (dòng cộng, điện áp không đổi); 120 V - 30 A sai vì công suất sẽ gấp 9 lần một tấm; 40 V - 10 A chỉ là một tấm."
  },
  {
    "id": "T12_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Nguyên lí điện gió",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên lí biến đổi năng lượng trong tuabin điện gió là:",
    "options": [
      "Thế năng của gió → nhiệt năng → điện năng",
      "Động năng của gió → cơ năng quay cánh → máy phát biến thành điện năng",
      "Nhiệt năng của gió → quang năng → điện năng",
      "Hóa năng của gió → điện năng trực tiếp"
    ],
    "correctIndex": 1,
    "hint": "Gió thổi làm quay cánh quạt, trục quay nối với máy phát điện.",
    "explanation": "Gió chuyển động có động năng thổi vào cánh, làm roto quay (cơ năng). Qua hộp số hoặc trực tiếp, roto nối với máy phát điện biến cơ năng thành điện năng, sau đó qua máy biến áp hòa vào lưới.\nCác chuỗi khác sai dạng năng lượng: gió không mang hóa năng hay thế năng, và không qua trạng thái quang năng."
  },
  {
    "id": "T12_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Nguyên lí thủy điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong nhà máy thủy điện, quá trình biến đổi năng lượng diễn ra theo thứ tự nào?",
    "options": [
      "Hóa năng → nhiệt năng → điện năng",
      "Nhiệt năng → cơ năng → điện năng",
      "Thế năng của nước → động năng của dòng nước → cơ năng quay tuabin → điện năng ở máy phát",
      "Quang năng → điện năng"
    ],
    "correctIndex": 2,
    "hint": "Nước ở hồ trên cao có thế năng lớn.",
    "explanation": "Nước ở hồ chứa trên cao có thế năng. Khi xả xuống theo đường ống áp lực, thế năng đổi thành động năng của dòng nước, làm quay tuabin (cơ năng), tuabin kéo máy phát điện biến cơ năng thành điện năng. Công suất phụ thuộc lưu lượng và độ cao cột nước.\nChuỗi nhiệt năng - cơ năng - điện năng là của nhiệt điện, quang năng - điện năng là của điện mặt trời."
  },
  {
    "id": "T12_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Biogas",
    "category": "theory",
    "difficulty": "easy",
    "question": "Biogas được tạo ra từ quá trình nào và thành phần chính của nó là gì?",
    "options": [
      "Đốt cháy than đá; thành phần chính là CO₂",
      "Phân hạch urani; thành phần chính là He",
      "Điện phân nước; thành phần chính là H₂O",
      "Phân hủy kị khí chất hữu cơ; thành phần chính là khí metan (CH₄)"
    ],
    "correctIndex": 3,
    "hint": "Hầm ủ biogas từ phân gia súc là ví dụ quen thuộc.",
    "explanation": "Biogas hình thành khi vi sinh vật phân hủy chất hữu cơ (phân gia súc, rác hữu cơ, bùn thải) trong điều kiện thiếu oxi. Thành phần chính là khí metan CH₄ (khoảng 50 - 70%) và CO₂, có thể đốt để đun nấu, chạy máy phát điện.\nĐốt than, điện phân nước hay phân hạch là các quá trình khác, không tạo ra biogas."
  },
  {
    "id": "T12_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Công suất gió có sẵn",
    "category": "application",
    "difficulty": "medium",
    "question": "Công suất gió đi qua rôto: P = ½.ρ.A.v³. Tuabin có bán kính cánh 40 m (A = πr² ≈ 5027 m²), không khí ρ = 1,2 kg/m³, tốc độ gió v = 10 m/s. Công suất của luồng gió xấp xỉ là:",
    "options": [
      "6,03 MW",
      "3,02 MW",
      "0,30 MW",
      "1,51 MW"
    ],
    "correctIndex": 1,
    "hint": "P = 0,5 × 1,2 × 5027 × 10³ (W).",
    "explanation": "1) Diện tích quét: A = π × 40² ≈ 5027 m².\n2) P = ½.ρ.A.v³ = 0,5 × 1,2 × 5027 × 1000 ≈ 3,016 × 10⁶ W ≈ 3,02 MW.\nĐáp án 0,30 MW do dùng v² (100) thay cho v³; 6,03 MW do quên hệ số ½; 1,51 MW do nhân hệ số ½ hai lần.\nÝ nghĩa: đây là công suất có sẵn trong luồng gió, tuabin chỉ thu được một phần (C_p ≤ 59,3%). Công suất tỉ lệ với diện tích quét (bình phương bán kính cánh) và lập phương tốc độ gió nên tăng cánh hoặc đặt nơi gió mạnh rất có lợi."
  },
  {
    "id": "T12_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Ảnh hưởng của tốc độ gió",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu tốc độ gió tăng gấp đôi (các yếu tố khác không đổi) thì công suất của luồng gió qua rôto tăng:",
    "options": [
      "2 lần",
      "4 lần",
      "8 lần",
      "16 lần"
    ],
    "correctIndex": 2,
    "hint": "P tỉ lệ với v³.",
    "explanation": "Công suất gió P = ½.ρ.A.v³ tỉ lệ với lập phương tốc độ gió. Khi v tăng gấp 2 thì P tăng 2³ = 8 lần.\nVì vậy vị trí đặt tuabin có gió mạnh hơn một chút cũng làm tăng sản lượng rất nhiều. Đáp án 2 lần nhầm với tỉ lệ thuận; 4 lần là tỉ lệ bình phương; 16 lần là lũy thừa bốn - cả hai đều không đúng với công thức."
  },
  {
    "id": "T12_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Công suất thực của tuabin gió",
    "category": "application",
    "difficulty": "medium",
    "question": "Với luồng gió có công suất 3,02 MW, tuabin có hệ số công suất C_p = 0,4 (hiệu suất thu năng lượng gió). Công suất cơ thu được xấp xỉ là:",
    "options": [
      "7,55 MW",
      "3,02 MW",
      "1,21 MW",
      "0,30 MW"
    ],
    "correctIndex": 2,
    "hint": "P_thu = C_p × P_gió.",
    "explanation": "1) Công suất thu: P = C_p × P_gió = 0,4 × 3,02 = 1,208 MW ≈ 1,21 MW.\n2) Tuabin không thể thu hết năng lượng gió, giới hạn lí thuyết (Betz) là C_p ≤ 59,3%; thực tế đạt khoảng 35 - 45%.\nĐáp án 3,02 MW coi C_p = 1; 0,30 MW sai bậc 10; 7,55 MW do chia cho 0,4 thay vì nhân."
  },
  {
    "id": "T12_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Công suất thủy điện",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhà máy thủy điện có lưu lượng nước Q = 50 m³/s, cột nước H = 80 m, hiệu suất toàn bộ η = 0,9, g = 9,81 m/s², khối lượng riêng nước 1000 kg/m³. Công suất phát điện xấp xỉ là (P = ρ.g.Q.H.η):",
    "options": [
      "35,3 MW",
      "353 MW",
      "39,2 MW",
      "3,53 MW"
    ],
    "correctIndex": 0,
    "hint": "P = 1000 × 9,81 × 50 × 80 × 0,9 (W).",
    "explanation": "1) P = ρ.g.Q.H.η = 1000 × 9,81 × 50 × 80 × 0,9.\n2) 1000 × 9,81 × 50 × 80 = 39 240 000 W; nhân 0,9 được 35 316 000 W ≈ 35,3 MW.\nĐáp án 39,2 MW bỏ qua hiệu suất (η = 1); 3,53 MW và 353 MW sai bậc 10 khi đổi đơn vị.\nKiểm tra bậc đại lượng: nhà máy có lưu lượng 50 m³/s và cột nước 80 m thuộc loại thủy điện cỡ vừa nên công suất hàng chục MW là hợp lí. Công thức P = ρ.g.Q.H.η cho kết quả bằng W khi dùng các đơn vị SI."
  },
  {
    "id": "T12_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Sản lượng thủy điện",
    "category": "application",
    "difficulty": "hard",
    "question": "Nhà máy thủy điện công suất trung bình 35,316 MW hoạt động 6000 giờ trong năm. Sản lượng điện của năm là:",
    "options": [
      "35,3 GWh",
      "309,4 GWh",
      "21,2 GWh",
      "211,9 GWh"
    ],
    "correctIndex": 3,
    "hint": "A = P.t (MWh) rồi đổi sang GWh.",
    "explanation": "1) A = P.t = 35,316 MW × 6000 h = 211 896 MWh.\n2) Đổi: 211 896 MWh ≈ 211,9 GWh.\nĐáp án 309,4 GWh ứng với hoạt động cả năm 8760 giờ (35,316 × 8760); 21,2 GWh sai bậc 10; 35,3 GWh chỉ là giá trị công suất, không phải sản lượng.\nMẹo nhớ: điện năng = công suất × thời gian, MW × h = MWh, và 1 GWh = 1000 MWh. Sản lượng thực tế luôn nhỏ hơn giá trị khi chạy liên tục cả năm (8760 giờ) vì có mùa khô, bảo dưỡng và điều độ hệ thống điện."
  },
  {
    "id": "T12_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Giới hạn Betz",
    "category": "theory",
    "difficulty": "hard",
    "question": "Theo giới hạn Betz, tuabin gió lí tưởng chỉ có thể thu tối đa bao nhiêu phần trăm năng lượng của luồng gió?",
    "options": [
      "Khoảng 59,3% (16/27)",
      "100%",
      "Khoảng 85%",
      "Khoảng 33%"
    ],
    "correctIndex": 0,
    "hint": "Sau khi qua tuabin, không khí vẫn phải thoát đi với một tốc độ nào đó nên không thể thu hết động năng của gió; nhớ giới hạn lí thuyết do nhà vật lí Albert Betz tìm ra.",
    "explanation": "Giới hạn Betz cho biết tuabin gió không thể thu toàn bộ động năng của gió, vì sau tuabin gió vẫn phải thoát đi với một tốc độ nhất định. Giá trị cực đại lí thuyết là C_p max = 16/27 ≈ 0,593 = 59,3%. Trong thực tế do tổn thất cơ khí, khí động học, hiệu suất chỉ khoảng 35 - 45%.\nNếu thu được 100% thì gió phải dừng hẳn sau tuabin và không thể thoát ra - trái với thực tế."
  },
  {
    "id": "T12_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Sản lượng trang trại điện gió",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trang trại điện gió công suất lắp đặt 100 MW có hệ số công suất CF = 35%. Sản lượng điện một năm (8760 giờ) là:",
    "options": [
      "306,6 GWh",
      "438 GWh",
      "876 GWh",
      "30,7 GWh"
    ],
    "correctIndex": 0,
    "hint": "A = P × 8760 × CF.",
    "explanation": "1) Sản lượng tối đa nếu phát liên tục: 100 MW × 8760 h = 876 000 MWh = 876 GWh.\n2) Nhân hệ số công suất: 876 × 0,35 = 306,6 GWh.\nĐáp án 876 GWh ứng với CF = 100%; 30,7 GWh sai bậc 10; 438 GWh ứng với CF = 50%.\nÝ nghĩa: hệ số công suất CF = 35% là mức điển hình của điện gió trên bờ, nghĩa là cả năm nhà máy phát tương đương 35% thời gian ở công suất định mức. Sản lượng = công suất × 8760 × CF."
  },
  {
    "id": "T12_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Lí do truyền tải điện áp cao",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao khi truyền tải điện đi xa người ta phải dùng điện áp rất cao?",
    "options": [
      "Để tăng điện trở của dây dẫn",
      "Để giảm dòng điện trên đường dây, từ đó giảm hao phí điện năng I²R",
      "Để tăng tần số của dòng điện",
      "Để dòng điện chuyển thành một chiều"
    ],
    "correctIndex": 1,
    "hint": "Với cùng công suất P = U.I, điện áp U lớn thì dòng I thế nào?",
    "explanation": "Với công suất truyền tải P không đổi, dòng điện I = P/U (một pha, cosφ = 1) nên U tăng thì I giảm. Hao phí trên đường dây ΔP = I²R giảm theo bình phương dòng. Ví dụ tăng U lên 10 lần thì hao phí giảm 100 lần.\nCác phương án còn lại sai: truyền tải không làm thay đổi tần số, không làm tăng điện trở dây (muốn giảm hao phí phải giảm điện trở hoặc dòng) và không biến xoay chiều thành một chiều."
  },
  {
    "id": "T12_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Lưới điện thông minh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Lưới điện thông minh (smart grid) có đặc điểm cơ bản nào?",
    "options": [
      "Chỉ dùng điện áp 220 V",
      "Chỉ dùng đường dây điện bằng dây đồng",
      "Chỉ truyền điện một chiều từ nhà máy đến hộ dùng, không có thông tin phản hồi",
      "Ứng dụng công nghệ thông tin, cảm biến và điều khiển tự động, có dòng năng lượng và thông tin hai chiều"
    ],
    "correctIndex": 3,
    "hint": "Lưới 'thông minh' có khả năng giám sát và phản ứng tự động.",
    "explanation": "Lưới điện thông minh tích hợp cảm biến, công tơ thông minh, mạng truyền thông và phần mềm điều khiển để giám sát thời gian thực, tự phát hiện và cô lập sự cố, tích hợp nguồn phân tán (điện mặt trời mái nhà) và cho phép người dùng tham gia điều chỉnh tiêu thụ. Đặc trưng là dòng điện và dòng thông tin đều hai chiều.\nLưới truyền thống mới là một chiều, ít phản hồi."
  },
  {
    "id": "T12_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Công tơ điện thông minh",
    "category": "theory",
    "difficulty": "easy",
    "question": "So với công tơ cơ truyền thống, công tơ điện tử thông minh (smart meter) có ưu điểm nào?",
    "options": [
      "Không cần nguồn điện để hoạt động",
      "Tự động tăng điện áp lưới",
      "Làm giảm điện năng tiêu thụ của thiết bị",
      "Đo điện năng chính xác và gửi dữ liệu từ xa theo thời gian thực cho công ty điện lực"
    ],
    "correctIndex": 3,
    "hint": "Công tơ thông minh có mô-đun truyền thông.",
    "explanation": "Công tơ thông minh đo điện năng bằng mạch điện tử, ghi lại biểu đồ phụ tải theo từng khoảng thời gian, và truyền dữ liệu từ xa (RF, PLC, 4G...) về trung tâm; giúp không phải ghi chỉ số thủ công, áp dụng giá điện theo thời gian sử dụng, phát hiện mất điện nhanh.\nNó vẫn cần nguồn để hoạt động, không tự làm giảm tiêu thụ của thiết bị, và không điều chỉnh điện áp lưới."
  },
  {
    "id": "T12_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tổn hao công suất đường dây ba pha",
    "category": "application",
    "difficulty": "medium",
    "question": "Đường dây truyền tải ba pha 220 kV truyền công suất 50 MW với cosφ = 1, điện trở mỗi dây 8 Ω. Công suất hao phí trên ba dây xấp xỉ là:",
    "options": [
      "4,13 MW",
      "138 kW",
      "413 kW",
      "1,24 MW"
    ],
    "correctIndex": 2,
    "hint": "I = P/(√3.U.cosφ); ΔP = 3.I².R.",
    "explanation": "1) Dòng điện dây: I = 50×10⁶/(1,732 × 220×10³) ≈ 131,2 A.\n2) Hao phí ba dây: ΔP = 3.I².R = 3 × 131,2² × 8 ≈ 3 × 17 213 × 8 ≈ 413 kW.\nĐáp án 138 kW chỉ là hao phí một dây; 1,24 MW do nhân thêm 3 lần nữa; 4,13 MW sai bậc 10.\nLưu ý: công suất truyền tải 50 MW là công suất ba pha tổng; dòng điện tính bằng I = P/(√3.U) trên mỗi dây và hao phí phải nhân với 3 vì có ba dây pha cùng tải dòng. Hao phí tỉ lệ với bình phương dòng điện."
  },
  {
    "id": "T12_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Tỉ lệ tổn hao truyền tải",
    "category": "application",
    "difficulty": "medium",
    "question": "Một đường dây ba pha truyền công suất 50 MW và có công suất hao phí 413 kW. Tỉ lệ hao phí so với công suất truyền tải xấp xỉ là:",
    "options": [
      "8,3%",
      "0,083%",
      "0,83%",
      "83%"
    ],
    "correctIndex": 2,
    "hint": "Tỉ lệ = ΔP/P × 100%, đổi cùng đơn vị (kW).",
    "explanation": "1) Đổi: P = 50 MW = 50 000 kW.\n2) Tỉ lệ hao phí: 413/50 000 = 0,00826 ≈ 0,83%.\n3) Hiệu suất truyền tải ≈ 99,17%.\nĐáp án 8,3%, 0,083% và 83% sai bậc 10 do đổi đơn vị MW - kW không chính xác.\nNhận xét: hao phí chỉ khoảng 0,83% chứng tỏ truyền tải ở 220 kV rất hiệu quả. Nếu truyền ở điện áp thấp hơn nhiều lần thì tỉ lệ hao phí tăng theo bình phương, đó là lí do phải dùng trạm tăng áp ở đầu đường dây."
  },
  {
    "id": "T12_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Ảnh hưởng của hệ số công suất đến tổn hao",
    "category": "application",
    "difficulty": "medium",
    "question": "Cùng công suất P và điện áp U truyền tải, nếu hệ số công suất giảm từ cosφ = 1 xuống 0,8 thì hao phí trên đường dây tăng khoảng:",
    "options": [
      "56%",
      "20%",
      "36%",
      "25%"
    ],
    "correctIndex": 0,
    "hint": "ΔP tỉ lệ nghịch với cos²φ.",
    "explanation": "1) ΔP = P².R/(U².cos²φ) nên ΔP tỉ lệ với 1/cos²φ.\n2) Tỉ số: ΔP₂/ΔP₁ = 1/0,8² = 1/0,64 ≈ 1,5625.\n3) Tăng 56,25% ≈ 56%.\nĐáp án 25% là 1/0,8 - 1 (chỉ tính dòng điện tăng 25%, quên bình phương); 20% và 36% là các giá trị 1 - 0,8 và 1 - 0,64 (giảm chứ không phải tăng)."
  },
  {
    "id": "T12_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Dây dẫn đường dây truyền tải trên không",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vì sao đường dây truyền tải điện trên không thường dùng dây nhôm lõi thép (ACSR)?",
    "options": [
      "Nhôm là chất cách điện nên an toàn",
      "Nhôm nhẹ, dẫn điện tốt và rẻ; lõi thép tăng độ bền cơ để chịu lực căng trên khoảng cột dài",
      "Để làm tăng điện trở dây giảm dòng điện",
      "Thép dẫn điện tốt hơn đồng nên dùng làm lõi"
    ],
    "correctIndex": 1,
    "hint": "Dây trên không cần nhẹ, ít tốn kém và đủ bền cơ học.",
    "explanation": "Dây ACSR (Aluminium Conductor Steel Reinforced) gồm các sợi nhôm bện quanh lõi thép. Nhôm dẫn điện tốt (điện trở suất 2,8×10⁻⁸ Ω.m), nhẹ và rẻ hơn đồng; lõi thép cung cấp độ bền kéo để dây không đứt khi vượt khoảng cột dài hàng trăm mét. Dòng điện chủ yếu chạy trong lớp nhôm.\nThép dẫn điện kém hơn đồng; nhôm là chất dẫn điện chứ không cách điện; mục tiêu là giảm chứ không tăng điện trở."
  },
  {
    "id": "T12_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Truyền tải điện một chiều cao áp HVDC",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ưu điểm kĩ thuật của truyền tải điện một chiều cao áp (HVDC) so với xoay chiều trên khoảng cách rất xa là:",
    "options": [
      "Dùng được trực tiếp cho động cơ ba pha gia đình",
      "Điện áp luôn thấp hơn 1 kV",
      "Hao phí nhỏ do không có tổn hao cảm kháng và dung kháng của đường dây, có thể liên kết hai lưới khác tần số",
      "Không cần trạm biến đổi ở hai đầu"
    ],
    "correctIndex": 2,
    "hint": "Điện một chiều không có cảm kháng, dung kháng của đường dây.",
    "explanation": "Với dòng một chiều, điện áp không biến thiên nên không có cảm kháng và dung kháng của đường dây, không có hiệu ứng bề mặt và giảm tổn hao khi truyền tải khoảng cách hàng trăm đến hàng nghìn km hoặc cáp ngầm dưới biển. HVDC còn cho phép liên kết hai hệ thống xoay chiều có tần số hoặc pha khác nhau.\nNhược điểm là phải có trạm chỉnh lưu - nghịch lưu đắt tiền ở hai đầu; điện áp truyền tải là hàng trăm kV nên các phương án 'không cần trạm' và 'dưới 1 kV' đều sai."
  },
  {
    "id": "T12_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hiệu quả của việc nâng điện áp truyền tải",
    "category": "application",
    "difficulty": "hard",
    "question": "Nhà máy công suất 10 MW (cosφ = 1) truyền điện bằng đường dây có điện trở tương đương 5 Ω (coi như truyền một pha). Nếu truyền ở 10 kV thì hao phí 5 MW; nếu nâng lên 100 kV thì công suất hao phí là:",
    "options": [
      "50 kW",
      "5 MW",
      "500 kW",
      "5 kW"
    ],
    "correctIndex": 0,
    "hint": "I = P/U = 10⁷/10⁵; ΔP = I².R.",
    "explanation": "1) Ở 100 kV: I = P/U = 10×10⁶/(100×10³) = 100 A.\n2) ΔP = I².R = 100² × 5 = 50 000 W = 50 kW.\n3) So với 10 kV (I = 1000 A, ΔP = 5 MW) hao phí giảm 100 lần khi U tăng 10 lần.\nĐáp án 500 kW ứng với giảm 10 lần (nhầm ΔP tỉ lệ 1/U); 5 kW sai bậc 10; 5 MW là hao phí ở 10 kV."
  },
  {
    "id": "T12_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Hiệu suất truyền tải sau khi nâng áp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một đường dây truyền công suất 10 MW tới nơi tiêu thụ, công suất hao phí trên dây là 50 kW. Hiệu suất truyền tải của đường dây xấp xỉ là:",
    "options": [
      "99,95%",
      "99,5%",
      "50%",
      "95%"
    ],
    "correctIndex": 1,
    "hint": "H = (P - ΔP)/P.",
    "explanation": "1) Công suất đến nơi tiêu thụ: 10 000 - 50 = 9950 kW.\n2) Hiệu suất truyền tải: H = 9950/10 000 = 0,995 = 99,5%.\nĐáp án 50% ứng với hao phí 5 MW (truyền ở 10 kV); 95% ứng với hao phí 500 kW; 99,95% ứng với hao phí 5 kW. Việc nâng điện áp từ 10 kV lên 100 kV nâng hiệu suất từ 50% lên 99,5%."
  },
  {
    "id": "T12_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 1: tính số vòng dây máy biến áp",
    "category": "exam",
    "difficulty": "easy",
    "question": "Máy biến áp lí tưởng có cuộn sơ cấp 1000 vòng nối vào lưới 220 V. Để thứ cấp có điện áp 24 V thì số vòng dây thứ cấp xấp xỉ là:",
    "options": [
      "218 vòng",
      "24 vòng",
      "9167 vòng",
      "109 vòng"
    ],
    "correctIndex": 3,
    "hint": "Áp dụng N₂/N₁ = U₂/U₁ cho máy biến áp lí tưởng.",
    "explanation": "1) Công thức: N₂/N₁ = U₂/U₁.\n2) Thay số: N₂ = 1000 × 24/220 ≈ 109 vòng.\nĐáp án 9167 vòng do lấy ngược tỉ số (1000 × 220/24); 218 vòng gấp đôi giá trị đúng; 24 vòng nhầm số vòng với số vôn. Đây là máy hạ áp nên N₂ < N₁.\nMẹo nhớ: máy hạ áp có N₂ < N₁ và k = N₁/N₂ = 220/24 ≈ 9,17. Luôn kiểm tra kết quả bằng cách so sánh với số vòng sơ cấp: nếu điện áp thứ cấp nhỏ hơn thì số vòng thứ cấp cũng phải nhỏ hơn."
  },
  {
    "id": "T12_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 1: tốc độ từ trường quay động cơ 6 cực",
    "category": "exam",
    "difficulty": "easy",
    "question": "Động cơ không đồng bộ ba pha có 6 cực từ, tần số lưới 50 Hz. Tốc độ từ trường quay là:",
    "options": [
      "1000 vòng/phút",
      "750 vòng/phút",
      "1500 vòng/phút",
      "3000 vòng/phút"
    ],
    "correctIndex": 0,
    "hint": "6 cực từ ứng với p = 3 đôi cực.",
    "explanation": "1) Số đôi cực: p = 6/2 = 3.\n2) n₁ = 60.f/p = 60 × 50/3 = 1000 vòng/phút.\nĐáp án 1500 vòng/phút ứng với 4 cực (p = 2); 750 vòng/phút ứng với 8 cực (p = 4); 3000 vòng/phút ứng với 2 cực (p = 1).\nMẹo nhớ: số cực từ = 2p. Ở 50 Hz: 2 cực → 3000, 4 cực → 1500, 6 cực → 1000, 8 cực → 750 vòng/phút. Tốc độ của rôto luôn thấp hơn một chút (do hệ số trượt) so với các giá trị này."
  },
  {
    "id": "T12_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 1: cách mắc cầu chì",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cầu chì bảo vệ một thiết bị điện một pha được mắc như thế nào trong mạch?",
    "options": [
      "Mắc song song với thiết bị, ở hai đầu nguồn",
      "Mắc nối tiếp ở dây trung tính",
      "Mắc nối tiếp với thiết bị, ở dây pha",
      "Mắc song song với dây nối đất"
    ],
    "correctIndex": 2,
    "hint": "Dòng điện của thiết bị phải đi qua dây chảy thì dây chảy mới đứt khi quá dòng.",
    "explanation": "Cầu chì mắc nối tiếp với thiết bị cần bảo vệ để toàn bộ dòng điện của thiết bị chạy qua dây chảy; khi dòng vượt quá giá trị cho phép, dây chảy nóng chảy làm hở mạch. Trong mạng điện, cầu chì đặt ở dây pha, không đặt ở dây trung tính.\nMắc song song với thiết bị sẽ gây ngắn mạch nguồn; đặt ở dây trung tính có nguy cơ mất trung tính, gây lệch áp trên các pha."
  },
  {
    "id": "T12_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 1: dòng dây tải RL nối tam giác",
    "category": "exam",
    "difficulty": "medium",
    "question": "Mỗi pha của tải ba pha đối xứng gồm R = 12 Ω nối tiếp X_L = 16 Ω, nối tam giác vào mạng ba pha có điện áp dây 380 V. Dòng điện dây xấp xỉ là:",
    "options": [
      "11,0 A",
      "32,9 A",
      "57 A",
      "19 A"
    ],
    "correctIndex": 1,
    "hint": "Z = √(R² + X²) = 20 Ω; Ip = Ud/Z; Id = √3.Ip.",
    "explanation": "1) Tổng trở mỗi pha: Z = √(12² + 16²) = 20 Ω.\n2) Nối tam giác: Up = Ud = 380 V nên Ip = 380/20 = 19 A.\n3) Dòng dây: Id = √3.Ip = 1,732 × 19 ≈ 32,9 A.\nĐáp án 19 A là dòng pha; 11,0 A do chia cho √3 (nhầm với nối sao); 57 A do nhân 3 thay vì √3.\nMẹo nhớ: nối tam giác thì Up = Ud và Id = √3.Ip. Khi tính cần nhớ tổng trở Z = √(R² + X²) và dòng pha Ip = Up/Z; đáp án dòng dây phải lớn hơn dòng pha khoảng 1,73 lần."
  },
  {
    "id": "T12_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 1: công suất tải RL nối tam giác",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tải ba pha đối xứng, mỗi pha gồm R = 12 Ω nối tiếp X_L = 16 Ω, nối tam giác vào mạng có điện áp dây 380 V (dòng pha Ip = 19 A). Công suất tác dụng của mạch ba pha là:",
    "options": [
      "4,3 kW",
      "21,7 kW",
      "17,3 kW",
      "13,0 kW"
    ],
    "correctIndex": 3,
    "hint": "Công suất tác dụng chỉ tỏa trên điện trở R của ba pha: P = 3.Ip².R.",
    "explanation": "1) P = 3.Ip².R = 3 × 19² × 12 = 3 × 361 × 12 = 12 996 W ≈ 13,0 kW.\n2) Kiểm tra: cosφ = R/Z = 0,6; S = √3.Ud.Id = 1,732 × 380 × 32,9 ≈ 21 660 VA; P = S.cosφ ≈ 12 996 W.\nĐáp án 21,7 kW là công suất biểu kiến (quên cosφ); 17,3 kW do dùng sinφ = 0,8; 4,3 kW là công suất một pha."
  },
  {
    "id": "T12_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 1: dòng sơ cấp máy biến áp ba pha",
    "category": "exam",
    "difficulty": "medium",
    "question": "Máy biến áp ba pha 630 kVA, điện áp sơ cấp 22 kV (điện áp dây). Dòng điện dây sơ cấp định mức xấp xỉ là:",
    "options": [
      "909 A",
      "9,5 A",
      "16,5 A",
      "28,6 A"
    ],
    "correctIndex": 2,
    "hint": "I₁ = S/(√3.U₁).",
    "explanation": "1) I₁ = S/(√3.U₁) = 630/(1,732 × 22) kVA/kV = 630/38,1 ≈ 16,5 A.\n2) Dòng thứ cấp (0,4 kV): I₂ = 630/(1,732 × 0,4) ≈ 909 A.\nĐáp án 28,6 A do quên √3 (630/22); 9,5 A do chia cho 3 thay vì √3; 909 A là dòng thứ cấp.\nMẹo nhớ: dòng ở phía điện áp cao nhỏ hơn rất nhiều so với phía hạ áp (16,5 A so với 909 A), tỉ số bằng tỉ số điện áp dây (22/0,4 = 55). Dùng tỉ số này để kiểm tra kết quả."
  },
  {
    "id": "T12_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 1: dòng đặt rơle nhiệt",
    "category": "exam",
    "difficulty": "medium",
    "question": "Động cơ ba pha nhận công suất điện 4 kW, cosφ = 0,8, điện áp dây 380 V. Dòng điện định mức xấp xỉ dùng để chỉnh rơle nhiệt là:",
    "options": [
      "22,7 A",
      "6,1 A",
      "7,6 A",
      "13,2 A"
    ],
    "correctIndex": 2,
    "hint": "I = P/(√3.Ud.cosφ).",
    "explanation": "1) Mẫu số: √3.Ud.cosφ = 1,732 × 380 × 0,8 ≈ 526,6.\n2) I = 4000/526,6 ≈ 7,6 A.\nĐáp án 13,2 A do quên √3; 6,1 A do quên cosφ (4000/658,2); 22,7 A do dùng điện áp pha 220 V và quên √3.\nỨng dụng: rơle nhiệt thường được chỉnh bằng khoảng dòng định mức của động cơ (có thể 1,0 - 1,2 lần). Dòng điện lấy từ P/(√3.Ud.cosφ) là dòng định mức theo công suất điện, vì vậy cần có đủ cả √3 và cosφ trong mẫu số."
  },
  {
    "id": "T12_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 1: dòng trung tính khi tải lệch",
    "category": "exam",
    "difficulty": "hard",
    "question": "Mạng ba pha bốn dây có tải thuần trở: pha A có dòng 5 A, pha B có dòng 10 A, pha C không tải. Độ lớn dòng điện trong dây trung tính xấp xỉ là:",
    "options": [
      "5 A",
      "11,2 A",
      "15 A",
      "8,66 A"
    ],
    "correctIndex": 3,
    "hint": "Hai dòng lệch pha 120°: I_N² = I_A² + I_B² + 2.I_A.I_B.cos120°.",
    "explanation": "1) I_N = I_A + I_B (vectơ), góc giữa I_A và I_B là 120°.\n2) I_N² = 5² + 10² + 2 × 5 × 10 × cos120° = 25 + 100 - 50 = 75.\n3) I_N = √75 ≈ 8,66 A.\nĐáp án 15 A do cộng số học; 11,2 A = √125 do coi hai dòng vuông góc; 5 A là dòng pha A.\nMẹo nhớ: dòng trung tính là tổng vectơ của các dòng pha, không phải tổng số học. Hai dòng lệch pha 120° có tổng nhỏ hơn tổng số học; với hai dòng bằng nhau thì tổng bằng đúng độ lớn mỗi dòng."
  },
  {
    "id": "T12_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 1: mômen động cơ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Động cơ không đồng bộ ba pha 4 cực, 50 Hz, công suất cơ ở đầu trục 11 kW, tốc độ rôto n = 1460 vòng/phút. Mômen quay ở đầu trục xấp xỉ (M = P/ω, ω = 2πn/60) là:",
    "options": [
      "70 N.m",
      "7,5 N.m",
      "72 N.m",
      "152 N.m"
    ],
    "correctIndex": 2,
    "hint": "Tính ω = 2π × 1460/60 rad/s rồi M = P/ω.",
    "explanation": "1) Tốc độ góc: ω = 2π × 1460/60 ≈ 152,9 rad/s.\n2) Mômen: M = P/ω = 11 000/152,9 ≈ 72 N.m (cũng bằng 9550.P(kW)/n = 9550 × 11/1460 ≈ 72 N.m).\nĐáp án 70 N.m do dùng tốc độ từ trường quay 1500 thay cho tốc độ rôto 1460; 7,5 N.m do lấy P/n (quên hệ số 9,55 hay 60/2π); 152 N.m chính là tốc độ góc ω chứ không phải mômen."
  },
  {
    "id": "T12_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 1: chọn aptomat cho động cơ 11 kW",
    "category": "exam",
    "difficulty": "hard",
    "question": "Động cơ ba pha công suất cơ 11 kW, hiệu suất 0,89, cosφ = 0,85, điện áp dây 380 V. Chọn aptomat theo dãy 20 - 25 - 32 - 40 - 50 A với hệ số dự phòng 1,25. Aptomat phù hợp là:",
    "options": [
      "25 A",
      "32 A",
      "20 A",
      "40 A"
    ],
    "correctIndex": 1,
    "hint": "P_điện = P_cơ/η; I = P_điện/(√3.Ud.cosφ); nhân 1,25.",
    "explanation": "1) Công suất điện: P₁ = 11/0,89 ≈ 12,36 kW.\n2) Dòng điện: I = 12 360/(1,732 × 380 × 0,85) = 12 360/559,4 ≈ 22,1 A.\n3) Có dự phòng: 1,25 × 22,1 ≈ 27,6 A; giá trị chuẩn nhỏ nhất không nhỏ hơn là 32 A.\nAptomat 25 A và 20 A nhỏ hơn 27,6 A nên dễ nhảy khi khởi động; 40 A lớn hơn mức cần thiết, kém an toàn cho dây dẫn."
  },
  {
    "id": "T12_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 2: đọc vạch màu điện trở",
    "category": "exam",
    "difficulty": "easy",
    "question": "Điện trở có 4 vạch màu theo thứ tự: cam, cam, nâu, nhũ vàng. Giá trị của điện trở là:",
    "options": [
      "3,3 kΩ ± 5%",
      "33 kΩ ± 5%",
      "330 Ω ± 5%",
      "33 Ω ± 5%"
    ],
    "correctIndex": 2,
    "hint": "Hai vạch đầu cho hai chữ số, vạch ba là số mũ của 10 (hệ số nhân), vạch bốn là sai số; tra bảng màu: đen 0, nâu 1, đỏ 2, cam 3...",
    "explanation": "1) Hai vạch đầu: cam - cam = 33.\n2) Vạch thứ ba nâu = ×10¹ = ×10.\n3) Giá trị: 33 × 10 = 330 Ω, sai số ±5% (nhũ vàng).\nĐáp án 33 Ω do nhân 10⁰ (màu đen); 3,3 kΩ do nhân 10² (màu đỏ); 33 kΩ do nhân 10³ (màu cam).\nMẹo nhớ bảng màu: đen 0, nâu 1, đỏ 2, cam 3, vàng 4, lục 5, lam 6, tím 7, xám 8, trắng 9. Vạch thứ ba là số mũ của 10 (nâu = ×10), vạch thứ tư nhũ vàng chỉ sai số ±5%."
  },
  {
    "id": "T12_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 2: số chân của IC 555",
    "category": "exam",
    "difficulty": "easy",
    "question": "IC định thời 555 loại vỏ DIP thông dụng có bao nhiêu chân?",
    "options": [
      "8 chân",
      "16 chân",
      "14 chân",
      "3 chân"
    ],
    "correctIndex": 0,
    "hint": "Các chân gồm GND, Trigger, Output, Reset, Control, Threshold, Discharge, VCC.",
    "explanation": "IC 555 loại DIP thông dụng có 8 chân: 1 - GND, 2 - Trigger, 3 - Output, 4 - Reset, 5 - Control voltage, 6 - Threshold, 7 - Discharge, 8 - VCC. Dòng 556 là IC kép (hai bộ 555) có 14 chân.\n16 chân là của nhiều IC số (ví dụ 4017); 3 chân là số chân của tranzito hoặc IC ổn áp 78xx."
  },
  {
    "id": "T12_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 2: cổng NOR",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cổng NOR hai đầu vào cho đầu ra bằng 1 trong trường hợp nào?",
    "options": [
      "Chỉ khi cả hai đầu vào bằng 0",
      "Khi có ít nhất một đầu vào bằng 1",
      "Chỉ khi cả hai đầu vào bằng 1",
      "Khi hai đầu vào khác nhau"
    ],
    "correctIndex": 0,
    "hint": "NOR là cổng OR có thêm cổng NOT ở đầu ra.",
    "explanation": "NOR = NOT(OR): Y = NOT(A + B). Cổng OR cho 1 khi có ít nhất một đầu vào bằng 1, nên NOR cho 0 trong các trường hợp đó và chỉ cho 1 khi cả hai đầu vào bằng 0.\nCả hai bằng 1 cho đầu ra 1 ở AND; hai đầu vào khác nhau cho 1 ở XOR.\nMẹo nhớ: NOR là OR đảo nên bảng chân lí là 1, 0, 0, 0 ứng với (0,0), (0,1), (1,0), (1,1). Cũng giống NAND, NOR là cổng vạn năng: chỉ dùng NOR có thể xây dựng mọi cổng logic khác."
  },
  {
    "id": "T12_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 2: điện áp ra mạch cầu có tụ lọc",
    "category": "exam",
    "difficulty": "medium",
    "question": "Mạch chỉnh lưu cầu, điện áp thứ cấp 18 V (hiệu dụng), có tụ lọc lớn, tải nhẹ, hai điốt Si dẫn cùng lúc mỗi cái sụt 0,7 V. Điện áp một chiều ra xấp xỉ là:",
    "options": [
      "16,2 V",
      "25,5 V",
      "26,9 V",
      "24,1 V"
    ],
    "correctIndex": 3,
    "hint": "U ≈ U₂√2 - 2 × 0,7.",
    "explanation": "1) Giá trị đỉnh: 18 × 1,414 ≈ 25,5 V.\n2) Trừ sụt áp hai điốt: 25,5 - 1,4 ≈ 24,1 V.\nĐáp án 25,5 V bỏ qua sụt áp điốt; 16,2 V = 0,9 × 18 là giá trị trung bình khi không có tụ lọc; 26,9 V do cộng thay vì trừ sụt áp.\nMẹo nhớ: tụ lọc làm điện áp ra tiến sát giá trị đỉnh U₂√2 chứ không phải giá trị trung bình 0,9.U₂, nên mạch có tụ lọc cho điện áp cao hơn mạch không có tụ. Trong mạch cầu luôn trừ sụt áp của hai điốt."
  },
  {
    "id": "T12_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 2: điện trở hạn dòng cho LED trắng",
    "category": "exam",
    "difficulty": "medium",
    "question": "LED trắng có điện áp thuận 3,2 V, dòng làm việc 20 mA, nguồn 12 V. Điện trở hạn dòng cần dùng xấp xỉ là:",
    "options": [
      "160 Ω",
      "440 Ω",
      "600 Ω",
      "0,44 Ω"
    ],
    "correctIndex": 1,
    "hint": "R = (U_nguồn - U_LED)/I.",
    "explanation": "1) Điện áp trên R: 12 - 3,2 = 8,8 V.\n2) R = 8,8/0,02 = 440 Ω (chọn điện trở chuẩn 470 Ω).\n3) Công suất tỏa trên R: 8,8 × 0,02 ≈ 0,18 W nên dùng điện trở 1/4 W là đủ.\nĐáp án 600 Ω do quên trừ U_LED; 160 Ω chỉ lấy U_LED chia dòng; 0,44 Ω do dùng mA như A."
  },
  {
    "id": "T12_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 2: tính U_CE của tranzito",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tranzito β = 200, dòng I_B = 25 µA, V_CC = 12 V, R_C = 1,2 kΩ (bỏ qua điện trở ở cực E). Điện áp U_CE xấp xỉ là:",
    "options": [
      "0,2 V",
      "12 V",
      "6 V",
      "18 V"
    ],
    "correctIndex": 2,
    "hint": "I_C = β.I_B; U_CE = V_CC - I_C.R_C.",
    "explanation": "1) I_C = β.I_B = 200 × 25 µA = 5000 µA = 5 mA.\n2) Điện áp trên R_C: 5 mA × 1,2 kΩ = 6 V.\n3) U_CE = 12 - 6 = 6 V (nằm giữa 0 và V_CC, tranzito ở vùng khuếch đại).\nĐáp án 12 V ứng với tranzito ngắt; 0,2 V ứng với bão hòa; 18 V do cộng thay vì trừ.\nÝ nghĩa: U_CE = 6 V đúng bằng một nửa V_CC nên điểm làm việc nằm giữa đường tải, thuận lợi cho tín hiệu dao động đối xứng. Khi chọn R_B thích hợp, ta có thể đặt điểm làm việc tại U_CE ≈ V_CC/2."
  },
  {
    "id": "T12_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 2: op-amp không đảo",
    "category": "exam",
    "difficulty": "medium",
    "question": "Mạch khuếch đại không đảo dùng op-amp có R₁ = 4,7 kΩ và R_f = 47 kΩ, điện áp vào 0,5 V (nguồn cấp ± 12 V). Điện áp ra là:",
    "options": [
      "5,0 V",
      "5,5 V",
      "-5,0 V",
      "0,55 V"
    ],
    "correctIndex": 1,
    "hint": "A_u = 1 + R_f/R₁.",
    "explanation": "1) A_u = 1 + R_f/R₁ = 1 + 47/4,7 = 11.\n2) U_ra = A_u.U_vào = 11 × 0,5 = 5,5 V (nhỏ hơn nguồn cấp nên không bão hòa).\nĐáp án 5,0 V do quên số 1 (dùng 10); -5,0 V là kết quả của mạch đảo; 0,55 V sai bậc 10.\nLưu ý: luôn kiểm tra điện áp ra có vượt nguồn cấp của op-amp hay không; ở đây 5,5 V nhỏ hơn 12 V nên mạch làm việc tuyến tính. Nếu điện áp tính ra lớn hơn nguồn thì op-amp bị bão hòa và ngõ ra bị cắt đỉnh."
  },
  {
    "id": "T12_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 2: tần số IC 555",
    "category": "exam",
    "difficulty": "hard",
    "question": "IC 555 mắc đa hài không ổn có R₁ = 4,7 kΩ, R₂ = 47 kΩ, C = 0,1 µF. Tần số dao động f = 1,44/((R₁ + 2R₂).C) xấp xỉ là:",
    "options": [
      "14,6 kHz",
      "1,46 kHz",
      "73 Hz",
      "146 Hz"
    ],
    "correctIndex": 3,
    "hint": "R₁ + 2R₂ = 98,7 kΩ; C = 10⁻⁷ F.",
    "explanation": "1) R₁ + 2R₂ = 4,7 + 94 = 98,7 kΩ = 98 700 Ω; C = 0,1 µF = 10⁻⁷ F.\n2) (R₁ + 2R₂).C = 98 700 × 10⁻⁷ ≈ 9,87 × 10⁻³ s.\n3) f = 1,44/9,87 × 10⁻³ ≈ 146 Hz.\nĐáp án 73 Hz do dùng hằng số 0,72 thay cho 1,44; 1,46 kHz và 14,6 kHz sai bậc 10, 100 khi đổi đơn vị C."
  },
  {
    "id": "T12_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 2: công suất tiêu tán IC 7812",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nguồn tuyến tính gồm biến áp 220 V/15 V, cầu chỉnh lưu, tụ lọc lớn và IC 7812, dòng tải 0,4 A. Điện áp trước IC xấp xỉ 15√2 - 1,4 ≈ 19,8 V. Công suất tiêu tán trên IC xấp xỉ là:",
    "options": [
      "7,9 W",
      "3,1 W",
      "4,8 W",
      "1,2 W"
    ],
    "correctIndex": 1,
    "hint": "P = (U_vào - U_ra).I với U_ra = 12 V.",
    "explanation": "1) Điện áp rơi trên IC: 19,8 - 12 = 7,8 V.\n2) Công suất tiêu tán: P = 7,8 × 0,4 ≈ 3,1 W (phải gắn tản nhiệt).\nĐáp án 1,2 W do dùng 15 V - 12 V (quên rằng tụ lọc làm điện áp lên giá trị đỉnh); 7,9 W là công suất lấy từ tụ (19,8 × 0,4); 4,8 W là công suất của tải (12 × 0,4)."
  },
  {
    "id": "T12_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 2: giá trị ADC của cảm biến ánh sáng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Mạch phân áp dùng LDR đưa điện áp 2,0 V vào chân analog của Arduino (ADC 10 bit, V_ref = 5 V). Giá trị analogRead xấp xỉ là:",
    "options": [
      "409",
      "818",
      "512",
      "205"
    ],
    "correctIndex": 0,
    "hint": "Giá trị = U/V_ref × 1023.",
    "explanation": "1) Giá trị ADC = (U/V_ref) × 1023 = (2,0/5) × 1023 = 0,4 × 1023 ≈ 409.\n2) Với 10 bit có 1024 mức; mỗi mức ≈ 4,89 mV.\nĐáp án 205 ứng với 1,0 V; 818 ứng với 4,0 V; 512 ứng với 2,5 V (một nửa thang đo).\nỨng dụng: giá trị ADC cho phép vi điều khiển so sánh với một ngưỡng (ví dụ 400) để bật đèn khi trời tối. Cách quy đổi nhanh: giá trị ADC ≈ U/5 × 1023, mỗi vôn ứng với khoảng 205 mức."
  },
  {
    "id": "T12_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 3: điện áp an toàn nơi ẩm ướt",
    "category": "exam",
    "difficulty": "easy",
    "question": "Ở nơi ẩm ướt, dẫn điện tốt (nhà tắm, hầm ẩm), điện áp được coi là an toàn cho người thường không vượt quá:",
    "options": [
      "36 V",
      "12 V",
      "220 V",
      "110 V"
    ],
    "correctIndex": 1,
    "hint": "Môi trường ẩm làm điện trở cơ thể giảm nên ngưỡng an toàn phải thấp hơn nơi khô ráo.",
    "explanation": "Điện trở cơ thể người giảm mạnh khi da ẩm hoặc ướt, vì vậy ngưỡng an toàn nơi ẩm ướt phải thấp hơn: không quá 12 V (nơi khô ráo bình thường là không quá 36 V). Các mức 110 V và 220 V đều rất nguy hiểm.\nVì thế đèn, dụng cụ cầm tay dùng ở nơi ẩm ướt thường cấp qua biến áp hạ xuống 12 V hoặc 24 V có cách li."
  },
  {
    "id": "T12_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 3: nhận biết năng lượng tái tạo",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nguồn năng lượng nào sau đây thuộc nhóm năng lượng tái tạo?",
    "options": [
      "Khí thiên nhiên",
      "Năng lượng thủy triều",
      "Dầu mỏ",
      "Than đá"
    ],
    "correctIndex": 1,
    "hint": "Tìm nguồn do thiên nhiên liên tục bổ sung, không phải nhiên liệu hóa thạch.",
    "explanation": "Năng lượng thủy triều do lực hấp dẫn của Mặt Trăng và Mặt Trời gây ra, liên tục lặp lại hằng ngày nên là năng lượng tái tạo. Khí thiên nhiên, than đá và dầu mỏ là nhiên liệu hóa thạch, hữu hạn và thải CO₂ khi đốt nên không phải năng lượng tái tạo.\nMẹo nhớ: năng lượng tái tạo gồm mặt trời, gió, nước (thủy điện, thủy triều), sinh khối, địa nhiệt. Nhóm không tái tạo gồm than, dầu, khí tự nhiên và urani (nhiên liệu hạt nhân) - các tài nguyên hữu hạn."
  },
  {
    "id": "T12_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 3: nguyên nhân cháy do quá tải ổ cắm",
    "category": "exam",
    "difficulty": "easy",
    "question": "Vì sao cắm nhiều thiết bị công suất lớn vào cùng một ổ cắm dễ gây cháy?",
    "options": [
      "Làm tần số dòng điện tăng gấp đôi",
      "Làm các thiết bị giảm công suất tiêu thụ",
      "Làm điện áp lưới tăng lên 380 V",
      "Tổng dòng điện vượt quá dòng cho phép của ổ cắm và dây dẫn, nhiệt tỏa ra I²R làm nóng chảy cách điện"
    ],
    "correctIndex": 3,
    "hint": "Nhiệt lượng tỏa ra tỉ lệ với bình phương dòng điện.",
    "explanation": "Nhiều thiết bị công suất lớn cắm chung một ổ cắm làm dòng tổng I = ΣP/U vượt ngưỡng cho phép của ổ cắm và dây. Theo định luật Jun - Len-xơ, nhiệt lượng Q = I²Rt tăng rất nhanh, dây và tiếp điểm quá nóng, chảy cách điện, chập cháy.\nĐiện áp, tần số của lưới không thay đổi vì cắm nhiều thiết bị; thiết bị cũng không giảm công suất."
  },
  {
    "id": "T12_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 3: tiền điện của bàn là",
    "category": "exam",
    "difficulty": "medium",
    "question": "Bàn là 2000 W dùng mỗi ngày 30 phút trong 30 ngày, giá điện 2500 đ/kWh. Tiền điện của bàn là trong tháng là:",
    "options": [
      "150 000 đồng",
      "75 000 đồng",
      "37 500 đồng",
      "7 500 đồng"
    ],
    "correctIndex": 1,
    "hint": "A = P.t = 2 kW × 0,5 h × 30 ngày.",
    "explanation": "1) Điện năng: A = 2 kW × 0,5 h × 30 = 30 kWh.\n2) Tiền điện: 30 × 2500 = 75 000 đồng.\nĐáp án 150 000 đồng ứng với dùng 1 giờ mỗi ngày; 7 500 đồng sai bậc 10; 37 500 đồng ứng với 15 phút mỗi ngày.\nMẹo nhớ: thiết bị công suất lớn nhưng dùng ít giờ vẫn tốn tiền điện đáng kể; luôn tính A = P (kW) × t (giờ) trước, rồi nhân đơn giá. Dùng bàn là gom một lần thay vì nhiều lần ngắn giúp tiết kiệm điện."
  },
  {
    "id": "T12_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 3: sản lượng điện mặt trời mái nhà",
    "category": "exam",
    "difficulty": "medium",
    "question": "Hệ điện mặt trời 3 kWp, số giờ nắng quy đổi 4,2 giờ/ngày, hệ số hiệu suất toàn hệ thống 0,8. Sản lượng mỗi ngày xấp xỉ là:",
    "options": [
      "10,1 kWh",
      "100,8 kWh",
      "12,6 kWh",
      "3,36 kWh"
    ],
    "correctIndex": 0,
    "hint": "E = P × giờ nắng × PR.",
    "explanation": "1) E = 3 kWp × 4,2 h × 0,8 = 10,08 kWh/ngày.\n2) Trong 30 ngày: khoảng 302 kWh.\nĐáp án 12,6 kWh bỏ qua hệ số hiệu suất 0,8; 3,36 kWh là 4,2 × 0,8 (quên công suất 3 kWp); 100,8 kWh sai bậc 10.\nMẹo nhớ: sản lượng mỗi ngày = công suất đỉnh (kWp) × giờ nắng quy đổi × PR; nhân 30 để có sản lượng tháng khoảng 302 kWh, đủ cho nhu cầu của một gia đình nhỏ."
  },
  {
    "id": "T12_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 3: hao phí khi nâng điện áp lưới",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cùng một đường dây, cùng công suất truyền tải và hệ số công suất. Nâng điện áp truyền tải từ 22 kV lên 35 kV thì công suất hao phí giảm khoảng:",
    "options": [
      "37,1%",
      "39,5%",
      "20%",
      "60,5%"
    ],
    "correctIndex": 3,
    "hint": "ΔP tỉ lệ nghịch với U²: tỉ số ΔP₂/ΔP₁ = (22/35)².",
    "explanation": "1) Tỉ số hao phí sau/trước: (22/35)² = 484/1225 ≈ 0,395.\n2) Hao phí giảm: 1 - 0,395 = 0,605 = 60,5%.\nĐáp án 37,1% = 1 - 22/35 (quên bình phương); 39,5% là phần hao phí còn lại, không phải phần giảm; 20% không có cơ sở tính.\nMẹo nhớ: hao phí tỉ lệ nghịch với bình phương điện áp nên tăng điện áp rất hiệu quả. Phần trăm giảm = 1 − (U₁/U₂)², không phải 1 − U₁/U₂, vì dòng điện tỉ lệ nghịch với U còn hao phí tỉ lệ với bình phương dòng."
  },
  {
    "id": "T12_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 3: tiết kiệm khi thay đèn",
    "category": "exam",
    "difficulty": "medium",
    "question": "Thay 8 bóng sợi đốt 40 W bằng 8 bóng LED 5 W, mỗi ngày dùng 6 giờ. Điện năng tiết kiệm được trong 30 ngày là:",
    "options": [
      "7,2 kWh",
      "50,4 kWh",
      "5,04 kWh",
      "57,6 kWh"
    ],
    "correctIndex": 1,
    "hint": "Công suất tiết kiệm = 8 × (40 - 5) W; nhân với 180 giờ.",
    "explanation": "1) Công suất tiết kiệm: 8 × (40 - 5) = 280 W = 0,28 kW.\n2) Thời gian: 6 × 30 = 180 h.\n3) Điện năng tiết kiệm: 0,28 × 180 = 50,4 kWh.\nĐáp án 57,6 kWh là điện năng của riêng 8 bóng sợi đốt (0,32 × 180); 7,2 kWh là của 8 bóng LED (0,04 × 180); 5,04 kWh sai bậc 10."
  },
  {
    "id": "T12_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 3: điện năng đun nước bằng bình nóng lạnh",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bình nóng lạnh 2,5 kW đun 100 lít nước (100 kg, c = 4200 J/kg.K) từ 25 °C lên 55 °C, hiệu suất 90%. Điện năng tiêu thụ xấp xỉ là:",
    "options": [
      "3,5 kWh",
      "12,6 kWh",
      "3,15 kWh",
      "3,89 kWh"
    ],
    "correctIndex": 3,
    "hint": "Q_ích = m.c.Δt; điện năng = Q_ích/H; đổi 1 kWh = 3,6 × 10⁶ J.",
    "explanation": "1) Nhiệt lượng có ích: Q = 100 × 4200 × (55 - 25) = 12,6 × 10⁶ J = 3,5 kWh.\n2) Điện năng tiêu thụ: A = Q/H = 3,5/0,9 ≈ 3,89 kWh.\n3) Thời gian đun: t = 3,89/2,5 ≈ 1,56 giờ.\nĐáp án 3,5 kWh bỏ qua hiệu suất; 3,15 kWh do nhân với 0,9 thay vì chia; 12,6 kWh là giá trị theo MJ chưa đổi sang kWh."
  },
  {
    "id": "T12_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 3: sụt áp trên đường dây cấp điện",
    "category": "exam",
    "difficulty": "hard",
    "question": "Đường dây (cả dây đi và dây về) có tổng điện trở 0,4 Ω cấp điện cho tải thuần trở 5 kW, nguồn 220 V (coi dòng tải ≈ 22,7 A). Tỉ lệ sụt áp trên đường dây so với 220 V là:",
    "options": [
      "≈ 2,0%",
      "≈ 41%",
      "≈ 4,1%",
      "≈ 8,3%"
    ],
    "correctIndex": 2,
    "hint": "ΔU = I.R rồi chia cho 220 V.",
    "explanation": "1) Sụt áp trên dây: ΔU = I.R = 22,7 × 0,4 ≈ 9,1 V.\n2) Tỉ lệ: 9,1/220 ≈ 0,0413 = 4,1%.\n3) Mức này gần giới hạn cho phép 5% (nên nếu tải tăng thì cần dây to hơn).\nĐáp án 2,0% là một nửa (chỉ tính một dây); 8,3% gấp đôi; 41% sai bậc 10.\nNhận xét: sụt áp quá 5% làm thiết bị hoạt động kém, đèn tối đi, động cơ nóng. Khi tải lớn hoặc đường dây dài, cần chọn dây có tiết diện lớn hơn để giảm điện trở và giữ sụt áp nằm trong giới hạn cho phép."
  },
  {
    "id": "T12_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề 3: điện mặt trời hòa lưới",
    "category": "exam",
    "difficulty": "hard",
    "question": "Gia đình có hệ điện mặt trời mái nhà phát 16 kWh/ngày, trong đó 8 kWh được dùng trực tiếp ban ngày, còn lại bán lên lưới. Tổng tiêu thụ của gia đình là 20 kWh/ngày. Điện năng gia đình phải mua từ lưới mỗi ngày là:",
    "options": [
      "4 kWh",
      "20 kWh",
      "8 kWh",
      "12 kWh"
    ],
    "correctIndex": 3,
    "hint": "Điện mua từ lưới = tổng tiêu thụ - phần điện mặt trời dùng trực tiếp.",
    "explanation": "1) Điện mặt trời dùng trực tiếp: 8 kWh.\n2) Điện phải mua từ lưới: 20 - 8 = 12 kWh.\n3) Phần điện dư bán lên lưới: 16 - 8 = 8 kWh.\nĐáp án 4 kWh = 20 - 16 chỉ đúng nếu mọi điện mặt trời được dùng tại chỗ (hoặc bù trừ hoàn toàn); 8 kWh là lượng điện bán đi; 20 kWh là tổng tiêu thụ."
  },
  {
    "id": "T12_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử: điện áp dây khi nối sao",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nguồn ba pha đối xứng nối hình sao có điện áp pha 110 V. Điện áp dây xấp xỉ là:",
    "options": [
      "330 V",
      "110 V",
      "63,5 V",
      "190 V"
    ],
    "correctIndex": 3,
    "hint": "Nối sao: Ud = √3.Up.",
    "explanation": "1) Công thức nối sao: Ud = √3.Up.\n2) Thay số: Ud = 1,732 × 110 ≈ 190,5 V ≈ 190 V.\nĐáp án 110 V là điện áp pha; 330 V do nhân 3 thay vì √3; 63,5 V do chia cho √3 (sai chiều tính).\nMẹo nhớ: nối sao thì Ud = √3.Up nên điện áp dây luôn lớn hơn điện áp pha khoảng 1,73 lần; ví dụ 220 V → 380 V, 127 V → 220 V, 110 V → 190 V. Dùng quy luật này kiểm tra nhanh mọi đáp án."
  },
  {
    "id": "T12_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử: hệ số khuếch đại dòng của tranzito",
    "category": "exam",
    "difficulty": "easy",
    "question": "Hệ số khuếch đại dòng điện β của tranzito BJT được tính bằng:",
    "options": [
      "β = I_B/I_C",
      "β = I_E.I_B",
      "β = I_C - I_B",
      "β = I_C/I_B"
    ],
    "correctIndex": 3,
    "hint": "Dòng cực gốc nhỏ điều khiển dòng cực góp lớn.",
    "explanation": "Hệ số khuếch đại dòng điện một chiều của tranzito là β = I_C/I_B, tức dòng cực góp gấp β lần dòng cực gốc (I_C = β.I_B). Thông thường β từ vài chục đến vài trăm. Tỉ số ngược I_B/I_C rất nhỏ, tích hoặc hiệu các dòng không phản ánh mức khuếch đại.\nMẹo nhớ: β thường được ghi là h_FE trong sổ tay linh kiện và có giá trị thay đổi theo từng linh kiện và nhiệt độ, nên khi thiết kế mạch phải để dư dòng I_B (thường gấp 2 lần giá trị tính được) để chắc chắn bão hòa."
  },
  {
    "id": "T12_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử: đại lượng không đổi của máy biến áp",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khi làm việc, máy biến áp lí tưởng làm thay đổi đại lượng nào của dòng điện xoay chiều và giữ nguyên đại lượng nào?",
    "options": [
      "Thay đổi điện áp và dòng điện; giữ nguyên tần số",
      "Thay đổi tần số; giữ nguyên điện áp",
      "Thay đổi điện áp, tần số; giữ nguyên dòng điện",
      "Thay đổi cả ba đại lượng"
    ],
    "correctIndex": 0,
    "hint": "Từ thông biến thiên trong lõi thép có cùng tần số với dòng sơ cấp.",
    "explanation": "Từ thông trong lõi thép biến thiên với tần số của dòng sơ cấp, nên suất điện động cảm ứng ở thứ cấp có cùng tần số: máy biến áp không làm thay đổi tần số. Nó làm thay đổi điện áp (theo tỉ số vòng dây) và dòng điện (tỉ lệ nghịch), công suất giữ gần như không đổi.\nCác phương án còn lại đều trái với nguyên lí này."
  },
  {
    "id": "T12_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử: tốc độ rôto khi biết hệ số trượt",
    "category": "exam",
    "difficulty": "medium",
    "question": "Động cơ không đồng bộ ba pha 4 cực, tần số 50 Hz, hệ số trượt s = 5%. Tốc độ rôto là:",
    "options": [
      "1425 vòng/phút",
      "1575 vòng/phút",
      "1475 vòng/phút",
      "1500 vòng/phút"
    ],
    "correctIndex": 0,
    "hint": "n = n₁(1 - s), n₁ = 60f/p.",
    "explanation": "1) n₁ = 60 × 50/2 = 1500 vòng/phút.\n2) n = n₁(1 - s) = 1500 × 0,95 = 1425 vòng/phút.\nĐáp án 1500 chỉ đúng khi s = 0; 1575 do cộng thay vì trừ; 1475 ứng với s = 1,67%.\nMẹo nhớ: tốc độ rôto luôn nhỏ hơn tốc độ từ trường quay n₁ nên đáp án lớn hơn 1500 vòng/phút (như 1575) có thể loại ngay. Hệ số trượt càng lớn thì tốc độ rôto càng giảm so với n₁."
  },
  {
    "id": "T12_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử: dòng sơ cấp máy biến áp",
    "category": "exam",
    "difficulty": "medium",
    "question": "Máy biến áp lí tưởng 220 V/12 V cấp cho tải thuần trở 36 W. Dòng điện sơ cấp xấp xỉ là:",
    "options": [
      "18,3 A",
      "3 A",
      "0,0545 A",
      "0,164 A"
    ],
    "correctIndex": 3,
    "hint": "Máy lí tưởng: P₁ = P₂ = 36 W, I₁ = P₁/U₁.",
    "explanation": "1) Máy lí tưởng nên P₁ = P₂ = 36 W.\n2) I₁ = P₁/U₁ = 36/220 ≈ 0,164 A.\n3) Dòng thứ cấp: I₂ = 36/12 = 3 A.\nĐáp án 3 A là dòng thứ cấp; 0,0545 A = 12/220 là tỉ số điện áp (không phải dòng); 18,3 A = 220/12 là tỉ số biến áp bị nhầm thành dòng.\nMẹo nhớ: ở máy hạ áp, dòng sơ cấp nhỏ hơn dòng thứ cấp đúng k lần (k = 220/12 ≈ 18,3). Kiểm tra: 3 A/18,3 ≈ 0,164 A, trùng với kết quả từ công suất. Bỏ qua tổn hao nên P₁ = P₂."
  },
  {
    "id": "T12_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử: điện áp một chiều sau chỉnh lưu cầu",
    "category": "exam",
    "difficulty": "medium",
    "question": "Mạch chỉnh lưu cầu có điện áp hiệu dụng thứ cấp 20 V (không có tụ lọc, bỏ qua sụt áp điốt). Điện áp trung bình trên tải là:",
    "options": [
      "20 V",
      "9 V",
      "28,3 V",
      "18 V"
    ],
    "correctIndex": 3,
    "hint": "Chỉnh lưu toàn kì: U_tb = 0,9.U₂.",
    "explanation": "1) Chỉnh lưu cầu (toàn kì): U_tb = 0,9.U₂ = 0,9 × 20 = 18 V.\nĐáp án 9 V ứng với chỉnh lưu nửa chu kì (0,45.U₂); 28,3 V là giá trị đỉnh U₂√2; 20 V là giá trị hiệu dụng của điện áp xoay chiều.\nMẹo nhớ: toàn kì (cầu) 0,9.U₂; nửa chu kì 0,45.U₂; giá trị đỉnh U₂√2 = 1,414.U₂. Điện áp trung bình trên tải khi không có tụ lọc luôn nhỏ hơn điện áp hiệu dụng của thứ cấp."
  },
  {
    "id": "T12_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử: điện trở hạn dòng cho LED",
    "category": "exam",
    "difficulty": "medium",
    "question": "LED có điện áp thuận 2,1 V, dòng làm việc 15 mA, nguồn 9 V. Điện trở hạn dòng cần dùng xấp xỉ là:",
    "options": [
      "140 Ω",
      "460 Ω",
      "0,46 Ω",
      "600 Ω"
    ],
    "correctIndex": 1,
    "hint": "R = (U_nguồn - U_LED)/I.",
    "explanation": "1) Điện áp trên điện trở: 9 - 2,1 = 6,9 V.\n2) R = 6,9/0,015 = 460 Ω (chọn điện trở chuẩn 470 Ω).\nĐáp án 600 Ω quên trừ U_LED (9/0,015); 140 Ω chỉ dùng U_LED (2,1/0,015); 0,46 Ω do dùng mA như A.\nLưu ý: điện trở chuẩn thương mại thường là các giá trị E12 như 470 Ω, nên chọn 470 Ω (dòng thực khoảng 14,7 mA). Nên kiểm tra công suất điện trở: 6,9 V × 15 mA ≈ 0,1 W nên điện trở 1/4 W là đủ."
  },
  {
    "id": "T12_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử: công suất tải điện trở nối sao",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ba điện trở mỗi cái 15 Ω nối hình sao vào mạng ba pha 380/220 V (điện áp pha 220 V). Tổng công suất tiêu thụ xấp xỉ là:",
    "options": [
      "16,8 kW",
      "28,9 kW",
      "3,2 kW",
      "9,7 kW"
    ],
    "correctIndex": 3,
    "hint": "Mỗi pha chịu 220 V: P = 3.Up²/R.",
    "explanation": "1) Công suất một pha: 220²/15 = 48 400/15 ≈ 3227 W.\n2) Tổng: P = 3 × 3227 ≈ 9680 W ≈ 9,7 kW.\nĐáp án 28,9 kW là công suất khi đấu tam giác (3 × 380²/15); 3,2 kW chỉ là một pha; 16,8 kW ≈ 9,7 × √3 do nhân sai hệ số.\nMẹo nhớ: cùng ba điện trở, đấu tam giác cho công suất lớn gấp 3 lần đấu sao (28,9 kW so với 9,7 kW). Khi đề không nói rõ cách đấu thì đọc kĩ điện áp đặt lên mỗi điện trở là 220 V (sao) hay 380 V (tam giác)."
  },
  {
    "id": "T12_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử: công suất gió theo tốc độ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tốc độ gió giảm từ 12 m/s xuống 6 m/s (các yếu tố khác không đổi). Công suất của luồng gió qua rôto tuabin còn lại:",
    "options": [
      "1/16 so với ban đầu",
      "1/4 so với ban đầu",
      "1/2 so với ban đầu",
      "1/8 so với ban đầu"
    ],
    "correctIndex": 3,
    "hint": "P tỉ lệ với v³.",
    "explanation": "1) Công suất gió P = ½.ρ.A.v³ tỉ lệ với v³.\n2) v giảm 2 lần nên P giảm 2³ = 8 lần, còn 1/8.\nĐáp án 1/2 coi P tỉ lệ thuận với v; 1/4 coi P tỉ lệ với v²; 1/16 coi P tỉ lệ với v⁴.\nMẹo nhớ: công suất gió tỉ lệ với lập phương tốc độ nên giảm một nửa tốc độ thì công suất chỉ còn 12,5%. Đây là lí do vị trí đặt tuabin có tốc độ gió trung bình cao có ý nghĩa quyết định đến hiệu quả của dự án."
  },
  {
    "id": "T12_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi thử: kiểm tra quá tải aptomat tổng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhà dùng điện 220 V có aptomat tổng 32 A. Khi điều hòa 2,2 kW, bình nóng lạnh 2,5 kW, bếp từ 2,0 kW, lò vi sóng 1,2 kW (đều cosφ ≈ 1) cùng làm việc, tổng dòng điện xấp xỉ và nhận xét nào đúng?",
    "options": [
      "35,9 A, vượt 32 A nên aptomat có thể nhảy do quá tải",
      "17,9 A, an toàn",
      "359 A, aptomat nhảy do ngắn mạch",
      "7,9 A, an toàn"
    ],
    "correctIndex": 0,
    "hint": "Cộng công suất rồi I = P/U và so sánh với 32 A.",
    "explanation": "1) Tổng công suất: 2,2 + 2,5 + 2,0 + 1,2 = 7,9 kW = 7900 W.\n2) Tổng dòng điện: I = 7900/220 ≈ 35,9 A.\n3) 35,9 A > 32 A nên mạch bị quá tải; aptomat sẽ tác động (nhảy) sau một thời gian nhờ cơ cấu nhiệt, đồng thời dây dẫn nóng lên.\nĐáp án 7,9 A và 17,9 A sai do dùng nhầm kW làm A hoặc chia đôi; 359 A sai bậc 10, và đây là quá tải chứ không phải ngắn mạch."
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
