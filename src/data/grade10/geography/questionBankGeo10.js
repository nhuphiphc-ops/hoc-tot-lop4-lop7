// NGÂN HÀNG CÂU HỎI ĐỊA LÍ 10 - CHUẨN CHƯƠNG TRÌNH GDPT 2018
// 35 TUẦN HỌC - 350 CÂU HỎI ĐẶC SẮC CÓ ĐÁP ÁN, GỢI Ý VÀ LỜI GIẢI CHI TIẾT

export const STAGES_GEO10 = [
  {
    "id": 1,
    "title": "Chặng 1: Bản Đồ, Trái Đất, Thạch Quyển & Khí Quyển",
    "subtitle": "Tuần 1 - Tuần 9",
    "range": "Tuần 1 - Tuần 9",
    "weeks": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
    ],
    "semester": 1,
    "desc": "Phương pháp biểu hiện bản đồ, chuyển động của Trái Đất, thuyết kiến tạo mảng, nội lực - ngoại lực và khí quyển",
    "icon": "Compass",
    "color": "from-sky-500 to-blue-600"
  },
  {
    "id": 2,
    "title": "Chặng 2: Thủy Quyển, Sinh Quyển, Quy Luật Thống Nhất & Hoàn Chỉnh Của Lớp Vỏ Địa Lí",
    "subtitle": "Tuần 10 - Tuần 18",
    "range": "Tuần 10 - Tuần 18",
    "weeks": [
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      18
    ],
    "semester": 1,
    "desc": "Nước lục địa, biển và đại dương, đất, sinh quyển, các quy luật của lớp vỏ địa lí và ôn tập cuối học kì 1",
    "icon": "Waves",
    "color": "from-teal-500 to-emerald-600"
  },
  {
    "id": 3,
    "title": "Chặng 3: Địa Lí Dân Cư, Nguồn Lực Phát Triển Kinh Tế & Địa Lí Nông - Lâm - Ngư Nghiệp",
    "subtitle": "Tuần 19 - Tuần 27",
    "range": "Tuần 19 - Tuần 27",
    "weeks": [
      19,
      20,
      21,
      22,
      23,
      24,
      25,
      26,
      27
    ],
    "semester": 2,
    "desc": "Dân số, đô thị hóa, nguồn lực và cơ cấu kinh tế, nông nghiệp, lâm nghiệp, thủy sản trên thế giới",
    "icon": "Users",
    "color": "from-amber-500 to-orange-600"
  },
  {
    "id": 4,
    "title": "Chặng 4: Địa Lí Công Nghiệp, Dịch Vụ, Phát Triển Bền Vững & Tổng Ôn 10",
    "subtitle": "Tuần 28 - Tuần 35",
    "range": "Tuần 28 - Tuần 35",
    "weeks": [
      28,
      29,
      30,
      31,
      32,
      33,
      34,
      35
    ],
    "semester": 2,
    "desc": "Công nghiệp, giao thông, thông tin liên lạc, thương mại, du lịch, phát triển bền vững và tổng ôn toàn năm",
    "icon": "GraduationCap",
    "color": "from-indigo-500 to-purple-600"
  }
];

export const TOPIC_CATEGORIES_GEO10 = [
  {
    "id": "theory",
    "name": "Nhận Biết & Lý Thuyết",
    "label": "Nhận Biết & Lý Thuyết",
    "icon": "📘",
    "color": "bg-blue-100 text-blue-800"
  },
  {
    "id": "application",
    "name": "Thông Hiểu & Vận Dụng",
    "label": "Thông Hiểu & Vận Dụng",
    "icon": "🧭",
    "color": "bg-emerald-100 text-emerald-800"
  },
  {
    "id": "advanced",
    "name": "Vận Dụng Nâng Cao",
    "label": "Vận Dụng Nâng Cao",
    "icon": "🌍",
    "color": "bg-purple-100 text-purple-800"
  },
  {
    "id": "exam",
    "name": "Ôn Tập & Đề Thi Tổng Hợp",
    "label": "Ôn Tập & Đề Thi Tổng Hợp",
    "icon": "🎯",
    "color": "bg-amber-100 text-amber-800"
  }
];

export const WEEKS_METADATA_GEO10 = {
  "1": {
    "title": "Môn Địa lí với định hướng nghề nghiệp & các phương pháp biểu hiện bản đồ",
    "stageId": 1,
    "category": "theory",
    "desc": "Vai trò của môn Địa lí, định hướng nghề nghiệp và các phương pháp kí hiệu, đường chuyển động, bản đồ - biểu đồ, chấm điểm, khoanh vùng."
  },
  "2": {
    "title": "Sử dụng bản đồ trong học tập, đời sống & GPS, bản đồ số",
    "stageId": 1,
    "category": "theory",
    "desc": "Nguyên tắc chọn và khai thác bản đồ, tỉ lệ bản đồ, định vị toàn cầu (GPS) và bản đồ số trong đời sống."
  },
  "3": {
    "title": "Trái Đất & hệ quả địa lí của chuyển động tự quay quanh trục",
    "stageId": 1,
    "category": "theory",
    "desc": "Cấu tạo Trái Đất, sự luân phiên ngày đêm, giờ trên Trái Đất, đường chuyển ngày quốc tế và lực Cô-ri-ô-lít."
  },
  "4": {
    "title": "Hệ quả địa lí của chuyển động quanh Mặt Trời của Trái Đất",
    "stageId": 1,
    "category": "theory",
    "desc": "Chuyển động biểu kiến của Mặt Trời, các mùa trong năm, sự thay đổi độ dài ngày đêm theo vĩ độ và theo mùa."
  },
  "5": {
    "title": "Thạch quyển & thuyết kiến tạo mảng",
    "stageId": 1,
    "category": "application",
    "desc": "Cấu trúc vỏ Trái Đất, thạch quyển, 7 mảng kiến tạo lớn và các dạng ranh giới mảng (xô vào nhau, tách xa nhau, trượt ngang)."
  },
  "6": {
    "title": "Nội lực & tác động của nội lực đến địa hình bề mặt Trái Đất",
    "stageId": 1,
    "category": "application",
    "desc": "Khái niệm nội lực, vận động kiến tạo theo phương thẳng đứng và phương nằm ngang (uốn nếp, đứt gãy), động đất và núi lửa."
  },
  "7": {
    "title": "Ngoại lực & tác động của ngoại lực đến địa hình bề mặt Trái Đất",
    "stageId": 1,
    "category": "application",
    "desc": "Quá trình phong hóa (lí học, hóa học, sinh học), bóc mòn (xâm thực, thổi mòn, mài mòn), vận chuyển và bồi tụ."
  },
  "8": {
    "title": "Khí quyển, nhiệt độ không khí & khí áp trên Trái Đất",
    "stageId": 1,
    "category": "application",
    "desc": "Cấu tạo khí quyển, phân bố nhiệt độ theo vĩ độ, lục địa - đại dương, địa hình; các đai khí áp và nguyên nhân thay đổi khí áp."
  },
  "9": {
    "title": "Gió, mưa & ôn tập giữa học kì 1",
    "stageId": 1,
    "category": "exam",
    "desc": "Các loại gió chính (Tín phong, Tây ôn đới, Đông cực, gió mùa, gió địa phương), nhân tố ảnh hưởng lượng mưa và ôn tập giữa kì 1."
  },
  "10": {
    "title": "Thủy quyển & nước trên lục địa",
    "stageId": 2,
    "category": "theory",
    "desc": "Khái niệm thủy quyển, vòng tuần hoàn nước, các nhân tố ảnh hưởng chế độ nước sông, hồ, nước ngầm và băng tuyết."
  },
  "11": {
    "title": "Nước biển và đại dương",
    "stageId": 2,
    "category": "theory",
    "desc": "Tính chất nước biển (nhiệt độ, độ muối), sóng biển, sóng thần, thủy triều và quy luật hoạt động của các dòng biển nóng, lạnh."
  },
  "12": {
    "title": "Đất trên Trái Đất & các nhân tố hình thành đất",
    "stageId": 2,
    "category": "theory",
    "desc": "Khái niệm đất, lớp vỏ phong hóa và vai trò của đá mẹ, khí hậu, sinh vật, địa hình, thời gian, con người đến sự hình thành đất."
  },
  "13": {
    "title": "Sinh quyển & phân bố sinh vật trên Trái Đất",
    "stageId": 2,
    "category": "theory",
    "desc": "Khái niệm, giới hạn sinh quyển và các nhân tố (khí hậu, đất, địa hình, sinh vật, con người) ảnh hưởng đến sự phân bố sinh vật."
  },
  "14": {
    "title": "Quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí",
    "stageId": 2,
    "category": "application",
    "desc": "Khái niệm lớp vỏ địa lí, nguyên nhân, biểu hiện và ý nghĩa thực tiễn của quy luật thống nhất và hoàn chỉnh."
  },
  "15": {
    "title": "Quy luật địa đới của lớp vỏ địa lí",
    "stageId": 2,
    "category": "application",
    "desc": "Nguyên nhân và biểu hiện của quy luật địa đới qua vòng đai nhiệt, đai khí áp - gió, đới khí hậu, đới đất và đới thực vật."
  },
  "16": {
    "title": "Quy luật phi địa đới (đai cao và địa ô)",
    "stageId": 2,
    "category": "application",
    "desc": "Nguyên nhân và biểu hiện của quy luật đai cao theo độ cao địa hình và quy luật địa ô theo kinh độ."
  },
  "17": {
    "title": "Tổng hợp địa lí tự nhiên đại cương & kĩ năng xử lí số liệu",
    "stageId": 2,
    "category": "advanced",
    "desc": "Liên hệ giữa thạch quyển, khí quyển, thủy quyển, thổ nhưỡng và sinh quyển; kĩ năng tính giờ, nhiệt độ, biên độ nhiệt và lượng mưa."
  },
  "18": {
    "title": "Ôn tập và kiểm tra cuối học kì 1",
    "stageId": 2,
    "category": "exam",
    "desc": "Tổng hợp kiến thức trọng tâm học kì 1: Bản đồ, Trái Đất, Thạch quyển, Khí quyển, Thủy quyển, Đất, Sinh quyển và các quy luật địa lí."
  },
  "19": {
    "title": "Dân số thế giới, gia tăng dân số & cơ cấu sinh học",
    "stageId": 3,
    "category": "theory",
    "desc": "Quy mô dân số, gia tăng tự nhiên, gia tăng cơ học, gia tăng thực tế, cơ cấu dân số theo tuổi, giới tính và tháp dân số."
  },
  "20": {
    "title": "Cơ cấu xã hội của dân số & phân bố dân cư thế giới",
    "stageId": 3,
    "category": "theory",
    "desc": "Cơ cấu lao động theo khu vực kinh tế, cơ cấu theo trình độ văn hóa, mật độ dân số và các nhân tố ảnh hưởng phân bố dân cư."
  },
  "21": {
    "title": "Đô thị hóa trên thế giới",
    "stageId": 3,
    "category": "application",
    "desc": "Khái niệm, đặc điểm đô thị hóa hiện đại, các nhân tố tác động và ảnh hưởng của đô thị hóa đến kinh tế - xã hội, môi trường."
  },
  "22": {
    "title": "Các nguồn lực phát triển kinh tế & cơ cấu nền kinh tế",
    "stageId": 3,
    "category": "theory",
    "desc": "Phân loại nguồn lực (tự nhiên, kinh tế - xã hội; bên trong, bên ngoài) và ba bộ phận của cơ cấu nền kinh tế."
  },
  "23": {
    "title": "Tiêu chí đánh giá phát triển kinh tế & tổ chức lãnh thổ kinh tế",
    "stageId": 3,
    "category": "theory",
    "desc": "Các chỉ tiêu GDP, GNI, GDP/người, GNI/người, cơ cấu kinh tế và ý nghĩa của các tiêu chí trong so sánh quốc tế."
  },
  "24": {
    "title": "Vai trò, đặc điểm & nhân tố phát triển nông nghiệp",
    "stageId": 3,
    "category": "application",
    "desc": "Đặc thù sản xuất nông nghiệp (tính mùa vụ, đối tượng là cây trồng - vật nuôi) và các nhân tố tự nhiên, kinh tế - xã hội."
  },
  "25": {
    "title": "Địa lí các ngành trồng trọt và chăn nuôi trên thế giới",
    "stageId": 3,
    "category": "application",
    "desc": "Phân bố và đặc điểm sinh thái của cây lương thực (lúa gạo, lúa mì, ngô), cây công nghiệp và các vật nuôi chủ yếu."
  },
  "26": {
    "title": "Địa lí lâm nghiệp, thủy sản & tổ chức lãnh thổ nông nghiệp",
    "stageId": 3,
    "category": "application",
    "desc": "Vai trò rừng, trồng - khai thác rừng, nuôi trồng - đánh bắt thủy sản và các hình thức tổ chức lãnh thổ nông nghiệp."
  },
  "27": {
    "title": "Ôn tập giữa học kì 2 (Dân cư, Nguồn lực & Nông - Lâm - Ngư nghiệp)",
    "stageId": 3,
    "category": "exam",
    "desc": "Hệ thống hóa kiến thức về dân số, đô thị hóa, nguồn lực, cơ cấu kinh tế và địa lí nông nghiệp, lâm nghiệp, thủy sản."
  },
  "28": {
    "title": "Vai trò, đặc điểm & nhân tố phát triển công nghiệp",
    "stageId": 4,
    "category": "theory",
    "desc": "Đặc điểm sản xuất công nghiệp (hai giai đoạn, không gian tập trung) và các nhân tố ảnh hưởng đến sự phát triển, phân bố công nghiệp."
  },
  "29": {
    "title": "Địa lí các ngành công nghiệp chủ yếu trên thế giới",
    "stageId": 4,
    "category": "application",
    "desc": "Đặc điểm và phân bố của công nghiệp khai thác than - dầu khí, điện lực, luyện kim, cơ khí, điện tử - tin học, dệt may, thực phẩm."
  },
  "30": {
    "title": "Tổ chức lãnh thổ công nghiệp & khái quát ngành dịch vụ",
    "stageId": 4,
    "category": "application",
    "desc": "Điểm công nghiệp, khu công nghiệp, trung tâm công nghiệp, vùng công nghiệp; vai trò, đặc điểm và nhân tố phát triển dịch vụ."
  },
  "31": {
    "title": "Địa lí giao thông vận tải và bưu chính viễn thông",
    "stageId": 4,
    "category": "application",
    "desc": "Ưu nhược điểm và phân bố các loại hình GTVT (đường bộ, sắt, sông, biển, hàng không) cùng vai trò bưu chính viễn thông."
  },
  "32": {
    "title": "Địa lí thương mại, tài chính ngân hàng và du lịch",
    "stageId": 4,
    "category": "application",
    "desc": "Nội thương, ngoại thương, cán cân xuất nhập khẩu, vai trò tài chính ngân hàng và sự phát triển của ngành du lịch thế giới."
  },
  "33": {
    "title": "Môi trường, tài nguyên thiên nhiên & phát triển bền vững",
    "stageId": 4,
    "category": "advanced",
    "desc": "Mối quan hệ giữa môi trường - phát triển, sử dụng hợp lí tài nguyên, tăng trưởng xanh và ba trụ cột phát triển bền vững."
  },
  "34": {
    "title": "Luyện đề tổng hợp Địa lí 10 - Tự nhiên, Dân cư & Kinh tế",
    "stageId": 4,
    "category": "exam",
    "desc": "Bộ câu hỏi vận dụng, phân tích tình huống và tính toán tổng hợp cho cả 4 mảng kiến thức trọng tâm Địa lí 10."
  },
  "35": {
    "title": "Tổng ôn toàn bộ chương trình Địa lí 10 (GDPT 2018)",
    "stageId": 4,
    "category": "exam",
    "desc": "Rà soát toàn diện kiến thức bản đồ, địa lí tự nhiên đại cương, dân cư, các ngành kinh tế và phát triển bền vững."
  }
};

export const QUESTION_BANK_GEO10 = [
  {
    "id": "Geo10_W1_Q1",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Môn Địa lí với định hướng nghề nghiệp & các phương pháp biểu hiện bản đồ",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong chương trình GDPT 2018, môn Địa lí cấp THPT thuộc nhóm môn học nào?",
    "options": [
      "Khoa học tự nhiên",
      "Công nghệ và nghệ thuật",
      "Giáo dục thể chất và quốc phòng",
      "Khoa học xã hội"
    ],
    "correctIndex": 3,
    "hint": "Xét vị trí của môn Địa lí trong phân nhóm môn lựa chọn lớp 10.",
    "explanation": "Theo chương trình GDPT 2018, Địa lí thuộc nhóm môn Khoa học xã hội, đồng thời có tính tổng hợp giữa tự nhiên và kinh tế - xã hội."
  },
  {
    "id": "Geo10_W1_Q2",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Môn Địa lí với định hướng nghề nghiệp & các phương pháp biểu hiện bản đồ",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để biểu hiện vị trí và quy mô của các nhà máy thủy điện trên bản đồ, người ta thường dùng phương pháp nào?",
    "options": [
      "Phương pháp kí hiệu",
      "Phương pháp chấm điểm",
      "Phương pháp khoanh vùng",
      "Phương pháp đường chuyển động"
    ],
    "correctIndex": 0,
    "hint": "Đối tượng phân bố theo từng điểm cụ thể trên bản đồ.",
    "explanation": "Phương pháp kí hiệu dùng để biểu hiện các đối tượng phân bố theo những điểm cụ thể như nhà máy, mỏ khoáng sản, sân bay, thành phố."
  },
  {
    "id": "Geo10_W1_Q3",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Môn Địa lí với định hướng nghề nghiệp & các phương pháp biểu hiện bản đồ",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phương pháp đường chuyển động thích hợp nhất để thể hiện nội dung nào sau đây?",
    "options": [
      "Hướng di chuyển của bão và các luồng di dân",
      "Sự phân bố các mỏ dầu khí ngoài khơi",
      "Mật độ dân số theo từng tỉnh",
      "Cơ cấu sử dụng đất của một quốc gia"
    ],
    "correctIndex": 0,
    "hint": "Nghĩ đến đối tượng có hướng đi, tốc độ hoặc khối lượng vận động.",
    "explanation": "Phương pháp đường chuyển động thể hiện sự di chuyển của các hiện tượng tự nhiên và kinh tế - xã hội như hướng bão, gió, dòng biển, luồng xuất nhập khẩu."
  },
  {
    "id": "Geo10_W1_Q4",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Môn Địa lí với định hướng nghề nghiệp & các phương pháp biểu hiện bản đồ",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Phương pháp bản đồ - biểu đồ có khả năng thể hiện rõ nhất đặc điểm nào của đối tượng địa lí?",
    "options": [
      "Ranh giới phân bố chính xác của từng cây trồng riêng lẻ",
      "Vị trí tọa độ tuyệt đối của các đỉnh núi cao",
      "Tốc độ di chuyển của đối tượng theo không gian",
      "Giá trị tổng cộng và cơ cấu của đối tượng theo từng đơn vị lãnh thổ"
    ],
    "correctIndex": 3,
    "hint": "Các biểu đồ tròn, cột được đặt vào bên trong từng đơn vị hành chính.",
    "explanation": "Phương pháp bản đồ - biểu đồ đặt biểu đồ vào phạm vi từng đơn vị lãnh thổ (tỉnh, nước) để thể hiện giá trị tổng cộng và cơ cấu của hiện tượng."
  },
  {
    "id": "Geo10_W1_Q5",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Môn Địa lí với định hướng nghề nghiệp & các phương pháp biểu hiện bản đồ",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi muốn thể hiện sự phân bố phân tán, không đều của dân cư hoặc một loại gia súc trên bản đồ bằng các điểm có giá trị bằng nhau, nên chọn phương pháp nào?",
    "options": [
      "Phương pháp kí hiệu đường",
      "Phương pháp đẳng trị",
      "Phương pháp chấm điểm",
      "Phương pháp nền chất lượng"
    ],
    "correctIndex": 2,
    "hint": "Mỗi dấu chấm ứng với một số lượng đơn vị nhất định.",
    "explanation": "Phương pháp chấm điểm biểu hiện các đối tượng phân bố phân tán bằng các điểm chấm có giá trị bằng nhau (ví dụ: 1 chấm = 10 000 người)."
  },
  {
    "id": "Geo10_W1_Q6",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Môn Địa lí với định hướng nghề nghiệp & các phương pháp biểu hiện bản đồ",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Để thể hiện vùng phân bố các dân tộc hoặc các khu bảo tồn thiên nhiên trên bản đồ, phương pháp nào phù hợp nhất?",
    "options": [
      "Phương pháp khoanh vùng",
      "Phương pháp chấm điểm",
      "Phương pháp đường chuyển động",
      "Phương pháp bản đồ - biểu đồ"
    ],
    "correctIndex": 0,
    "hint": "Dùng đường viền, màu sắc hoặc gạch chéo bao lấy phạm vi phân bố.",
    "explanation": "Phương pháp khoanh vùng được dùng cho các đối tượng phân bố theo vùng không liên tục hoặc xen kẽ như vùng trồng lúa, dân tộc, khu bảo tồn."
  },
  {
    "id": "Geo10_W1_Q7",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Môn Địa lí với định hướng nghề nghiệp & các phương pháp biểu hiện bản đồ",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Ngành nghề nào sau đây gắn liền trực tiếp nhất với kiến thức Địa lí tự nhiên?",
    "options": [
      "Phẫu thuật thẩm mĩ tại bệnh viện",
      "Khí tượng thủy văn và dự báo thiên tai",
      "Biên tập âm nhạc và nghệ thuật biểu diễn",
      "Thiết kế phần mềm kế toán doanh nghiệp"
    ],
    "correctIndex": 1,
    "hint": "Lựa chọn ngành nghề cần hiểu sâu về khí quyển, thủy quyển và môi trường.",
    "explanation": "Kiến thức Địa lí tự nhiên là nền tảng trực tiếp cho các ngành khí tượng thủy văn, địa chất, quản lí tài nguyên, môi trường và du lịch sinh thái."
  },
  {
    "id": "Geo10_W1_Q8",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Môn Địa lí với định hướng nghề nghiệp & các phương pháp biểu hiện bản đồ",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Khả năng nào của phương pháp kí hiệu giúp người đọc nhận biết được quy mô lớn nhỏ của các đối tượng?",
    "options": [
      "Tô màu nền đều khắp bề mặt lãnh thổ",
      "Kẻ các mũi tên song song cùng chiều",
      "Vẽ các đường đồng mức cách đều nhau",
      "Thay đổi kích thước của kí hiệu theo tỉ lệ hoặc bậc giá trị"
    ],
    "correctIndex": 3,
    "hint": "So sánh kí hiệu của Hà Nội, TP. Hồ Chí Minh với một thị xã nhỏ trên bản đồ.",
    "explanation": "Phương pháp kí hiệu có thể biểu hiện quy mô, số lượng đối tượng bằng cách thay đổi kích thước kí hiệu theo giá trị."
  },
  {
    "id": "Geo10_W1_Q9",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Môn Địa lí với định hướng nghề nghiệp & các phương pháp biểu hiện bản đồ",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Sự khác biệt cơ bản giữa phương pháp khoanh vùng và phương pháp nền chất lượng trên bản đồ là gì?",
    "options": [
      "Khoanh vùng chỉ dùng để thể hiện số liệu tuyệt đối, còn nền chất lượng thể hiện hướng di chuyển",
      "Nền chất lượng dùng biểu đồ tròn, còn khoanh vùng dùng các mũi tên đậm nhạt",
      "Nền chất lượng phân chia toàn bộ lãnh thổ thành các vùng không chồng lấn, còn khoanh vùng chỉ bao quanh phạm vi có đối tượng",
      "Khoanh vùng chỉ áp dụng cho bản đồ thế giới, còn nền chất lượng chỉ dùng cho bản đồ xã"
    ],
    "correctIndex": 2,
    "hint": "So sánh bản đồ các nước trên thế giới với bản đồ phân bố các loài thực vật quý hiếm.",
    "explanation": "Phương pháp nền chất lượng chia toàn bộ lãnh thổ thành các khu vực dựa trên một dấu hiệu chất lượng (như đất, khí hậu, hành chính) và không chồng lấn; khoanh vùng chỉ khoanh phạm vi phân bố đối tượng."
  },
  {
    "id": "Geo10_W1_Q10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Môn Địa lí với định hướng nghề nghiệp & các phương pháp biểu hiện bản đồ",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để thể hiện đồng thời lưu lượng hàng hóa vận chuyển và hướng xuất khẩu gạo từ Việt Nam đi các khu vực trên thế giới, cách thể hiện hợp lí nhất là:",
    "options": [
      "Đặt các chấm tròn bằng nhau rải đều trên đại dương",
      "Tô màu nền đồng nhất cho toàn bộ các nước nhập khẩu",
      "Dùng các đường đẳng trị nối các cảng biển có cùng vĩ độ",
      "Dùng các mũi tên có hướng khác nhau và độ dày tương ứng với khối lượng hàng hóa"
    ],
    "correctIndex": 3,
    "hint": "Độ dày của đường chuyển động có ý nghĩa thể hiện khối lượng.",
    "explanation": "Trong phương pháp đường chuyển động, chiều mũi tên thể hiện hướng di chuyển còn độ dày (bề rộng) của mũi tên phản ánh khối lượng hoặc tốc độ của luồng hàng hóa."
  },
  {
    "id": "Geo10_W2_Q1",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng bản đồ trong học tập, đời sống & GPS, bản đồ số",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên tắc đầu tiên khi sử dụng bản đồ trong học tập Địa lí là gì?",
    "options": [
      "Chỉ dùng bản đồ hành chính cho mọi chủ đề tự nhiên",
      "Chỉ sử dụng bản đồ có kích thước khổ giấy lớn nhất",
      "Bỏ qua bảng chú giải để đọc nhanh hơn",
      "Chọn bản đồ phù hợp với nội dung và mục đích nghiên cứu"
    ],
    "correctIndex": 3,
    "hint": "Muốn tìm hiểu khí hậu thì không thể chỉ nhìn bản đồ dân cư.",
    "explanation": "Khi sử dụng bản đồ, bước quan trọng đầu tiên là chọn bản đồ đúng chủ đề, tỉ lệ phù hợp với mục đích học tập hoặc nghiên cứu."
  },
  {
    "id": "Geo10_W2_Q2",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng bản đồ trong học tập, đời sống & GPS, bản đồ số",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hệ thống định vị toàn cầu GPS hoạt động dựa trên cơ sở nào?",
    "options": [
      "Tín hiệu từ mạng lưới vệ tinh nhân tạo quay quanh Trái Đất",
      "Sóng âm phản xạ từ tầng mây đối lưu",
      "La bàn từ trường đặt ở hai cực Trái Đất",
      "Các trạm phát sóng vô tuyến chỉ đặt dưới đáy biển"
    ],
    "correctIndex": 0,
    "hint": "GPS là viết tắt của Global Positioning System.",
    "explanation": "GPS sử dụng tín hiệu từ hệ thống các vệ tinh nhân tạo trên quỹ đạo Trái Đất để xác định chính xác tọa độ địa lí và độ cao của một điểm."
  },
  {
    "id": "Geo10_W2_Q3",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng bản đồ trong học tập, đời sống & GPS, bản đồ số",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trên bản đồ tỉ lệ 1 : 1 000 000, khoảng cách 1 cm trên bản đồ ứng với bao nhiêu kilômét ngoài thực tế?",
    "options": [
      "1 000 km",
      "100 km",
      "1 km",
      "10 km"
    ],
    "correctIndex": 3,
    "hint": "Đổi 1 000 000 cm ra đơn vị kilômét (chia cho 100 000).",
    "explanation": "1 000 000 cm = 10 000 m = 10 km. Do đó, 1 cm trên bản đồ tỉ lệ 1 : 1 000 000 tương ứng với 10 km ngoài thực địa."
  },
  {
    "id": "Geo10_W2_Q4",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng bản đồ trong học tập, đời sống & GPS, bản đồ số",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "So với bản đồ giấy truyền thống, ưu điểm nổi bật của bản đồ số là gì?",
    "options": [
      "Chỉ hiển thị được duy nhất một lớp thông tin hành chính",
      "Dễ dàng cập nhật, phóng to thu nhỏ và tích hợp tìm đường trực tuyến",
      "Không bị ảnh hưởng bởi sai số phép chiếu bản đồ",
      "Không cần bất kì thiết bị điện tử hay nguồn năng lượng nào"
    ],
    "correctIndex": 1,
    "hint": "Liên hệ trải nghiệm khi dùng Google Maps hoặc ứng dụng bản đồ trên điện thoại.",
    "explanation": "Bản đồ số cho phép cập nhật dữ liệu nhanh, thay đổi tỉ lệ linh hoạt, tra cứu nhiều lớp thông tin và hỗ trợ dẫn đường trực tiếp."
  },
  {
    "id": "Geo10_W2_Q5",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng bản đồ trong học tập, đời sống & GPS, bản đồ số",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi đọc một bản đồ mới, bước cần thực hiện ngay sau khi đọc tên bản đồ là gì?",
    "options": [
      "Đo khoảng cách bằng thước ngay mà không cần quy đổi",
      "Xem bảng chú giải và tỉ lệ bản đồ",
      "Chép lại toàn bộ hệ thống kinh tuyến và vĩ tuyến",
      "Tự suy đoán ý nghĩa màu sắc theo kinh nghiệm cá nhân"
    ],
    "correctIndex": 1,
    "hint": "Hiểu ngôn ngữ kí hiệu trước khi phân tích đối tượng.",
    "explanation": "Bảng chú giải giúp hiểu đúng ý nghĩa các kí hiệu, màu sắc; tỉ lệ bản đồ giúp xác định mức độ thu nhỏ và tính khoảng cách thực tế."
  },
  {
    "id": "Geo10_W2_Q6",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng bản đồ trong học tập, đời sống & GPS, bản đồ số",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Khoảng cách giữa hai thành phố trên bản đồ tỉ lệ 1 : 2 500 000 là 4 cm. Khoảng cách thực tế theo đường chim bay giữa hai thành phố đó là:",
    "options": [
      "25 km",
      "100 km",
      "10 km",
      "250 km"
    ],
    "correctIndex": 1,
    "hint": "Tính 4 × 2 500 000 cm rồi đổi ra km.",
    "explanation": "4 cm × 2 500 000 = 10 000 000 cm = 100 km."
  },
  {
    "id": "Geo10_W2_Q7",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng bản đồ trong học tập, đời sống & GPS, bản đồ số",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong đời sống hiện nay, ứng dụng nào sau đây KHÔNG dựa vào công nghệ GPS và bản đồ số?",
    "options": [
      "Theo dõi hành trình tàu cá và phòng chống thiên tai",
      "Dẫn đường cho máy bay và tàu biển vượt đại dương",
      "Đo nhiệt độ cơ thể bằng nhiệt kế thủy ngân",
      "Điều phối xe công nghệ và giao hàng trực tuyến"
    ],
    "correctIndex": 2,
    "hint": "Chọn hoạt động không liên quan tới xác định vị trí địa lí.",
    "explanation": "Nhiệt kế thủy ngân hoạt động nhờ sự giãn nở nhiệt của chất lỏng, không sử dụng GPS hay bản đồ số."
  },
  {
    "id": "Geo10_W2_Q8",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng bản đồ trong học tập, đời sống & GPS, bản đồ số",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi muốn so sánh chi tiết mạng lưới đường giao thông trong một quận nội thành, em nên chọn bản đồ có đặc điểm nào?",
    "options": [
      "Bản đồ tỉ lệ lớn",
      "Lược đồ phân bố các châu lục",
      "Bản đồ tỉ lệ nhỏ",
      "Bản đồ thế giới tỉ lệ 1 : 100 000 000"
    ],
    "correctIndex": 0,
    "hint": "Phạm vi càng hẹp và cần càng chi tiết thì tỉ lệ càng lớn.",
    "explanation": "Bản đồ tỉ lệ lớn (như 1 : 5 000 đến 1 : 25 000) thể hiện phạm vi lãnh thổ hẹp với mức độ chi tiết cao."
  },
  {
    "id": "Geo10_W2_Q9",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng bản đồ trong học tập, đời sống & GPS, bản đồ số",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Khi phân tích mối quan hệ giữa địa hình và sự phân bố sông ngòi của một lãnh thổ, cách làm khoa học nhất là:",
    "options": [
      "Loại bỏ hoàn toàn bản đồ địa hình và chỉ dùng bảng số liệu nhiệt độ",
      "Chỉ đọc bản đồ mật độ dân số để suy ra hướng chảy của sông",
      "Đối chiếu chồng ghép thông tin giữa bản đồ địa hình và bản đồ sông ngòi cùng khu vực",
      "Chỉ dùng bản đồ tỉ lệ càng nhỏ càng tốt để thấy ít chi tiết"
    ],
    "correctIndex": 2,
    "hint": "Cần kết hợp các bản đồ thành phần liên quan trực tiếp.",
    "explanation": "Để rút ra mối quan hệ nhân quả trong Địa lí, cần đọc và đối chiếu các bản đồ chuyên đề có liên quan (như địa hình với sông ngòi)."
  },
  {
    "id": "Geo10_W2_Q10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng bản đồ trong học tập, đời sống & GPS, bản đồ số",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mọi bản đồ phẳng đều tồn tại sai số về hình dạng, diện tích hoặc khoảng cách so với quả địa cầu là vì:",
    "options": [
      "Máy in bản đồ hiện đại không đủ độ phân giải",
      "Không thể trải phẳng hoàn toàn một mặt cong hình cầu mà không bị biến dạng",
      "Mực in luôn làm lệch đường kinh tuyến gốc",
      "Hệ tọa độ địa lí thay đổi mỗi tháng một lần"
    ],
    "correctIndex": 1,
    "hint": "Thử cắt và ép phẳng một vỏ quả cam sẽ thấy hiện tượng nứt hoặc co giãn.",
    "explanation": "Trái Đất có dạng gần cầu nên khi chiếu lên mặt phẳng bằng các phép chiếu bản đồ đều không thể giữ nguyên đồng thời cả góc, diện tích và độ dài."
  },
  {
    "id": "Geo10_W3_Q1",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Trái Đất & hệ quả địa lí của chuyển động tự quay quanh trục",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trái Đất tự quay quanh trục theo hướng nào khi nhìn từ cực Bắc xuống?",
    "options": [
      "Từ nam lên bắc",
      "Từ đông sang tây (cùng chiều kim đồng hồ)",
      "Từ bắc xuống nam",
      "Từ tây sang đông (ngược chiều kim đồng hồ)"
    ],
    "correctIndex": 3,
    "hint": "Liên tưởng hiện tượng Mặt Trời mọc ở hướng đông và lặn ở hướng tây.",
    "explanation": "Trái Đất tự quay quanh trục tưởng tượng theo hướng từ tây sang đông, nên nhìn từ cực Bắc thấy quay ngược chiều kim đồng hồ."
  },
  {
    "id": "Geo10_W3_Q2",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Trái Đất & hệ quả địa lí của chuyển động tự quay quanh trục",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bề mặt Trái Đất được chia thành bao nhiêu múi giờ, mỗi múi giờ rộng bao nhiêu kinh độ?",
    "options": [
      "24 múi giờ, mỗi múi rộng 30° kinh tuyến",
      "18 múi giờ, mỗi múi rộng 20° kinh tuyến",
      "24 múi giờ, mỗi múi rộng 15° kinh tuyến",
      "12 múi giờ, mỗi múi rộng 30° kinh tuyến"
    ],
    "correctIndex": 2,
    "hint": "Lấy 360° chia cho 24 giờ trong một ngày đêm.",
    "explanation": "Một ngày đêm có 24 giờ tương ứng 360° kinh tuyến nên Trái Đất có 24 múi giờ, mỗi múi giờ rộng 15°."
  },
  {
    "id": "Geo10_W3_Q3",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Trái Đất & hệ quả địa lí của chuyển động tự quay quanh trục",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên nhân trực tiếp sinh ra hiện tượng ngày và đêm luân phiên nhau khắp mọi nơi trên Trái Đất là do:",
    "options": [
      "Trái Đất quay quanh Mặt Trời theo quỹ đạo elip",
      "Mặt Trăng quay xung quanh Trái Đất",
      "Trái Đất có bầu khí quyển dày đặc",
      "Trái Đất hình cầu và tự quay quanh trục"
    ],
    "correctIndex": 3,
    "hint": "Cần hai yếu tố: một nửa được chiếu sáng và sự tự quay.",
    "explanation": "Vì Trái Đất có dạng hình cầu nên Mặt Trời chỉ chiếu sáng một nửa; do Trái Đất tự quay quanh trục nên ngày và đêm luân phiên liên tục."
  },
  {
    "id": "Geo10_W3_Q4",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Trái Đất & hệ quả địa lí của chuyển động tự quay quanh trục",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Do tác động của lực Cô-ri-ô-lít, các vật thể chuyển động ngang trên bề mặt Trái Đất bị lệch hướng như thế nào?",
    "options": [
      "Luôn lệch về phía xích đạo ở cả hai bán cầu",
      "Lệch về bên phải ở bán cầu Bắc và lệch về bên trái ở bán cầu Nam",
      "Lệch về bên trái ở bán cầu Bắc và lệch về bên phải ở bán cầu Nam",
      "Luôn lệch về phía đông ở cả hai bán cầu"
    ],
    "correctIndex": 1,
    "hint": "Nhìn theo hướng chuyển động của vật để xác định bên phải và bên trái.",
    "explanation": "Lực Cô-ri-ô-lít làm vật thể chuyển động ngang lệch hướng về bên phải ở bán cầu Bắc và bên trái ở bán cầu Nam."
  },
  {
    "id": "Geo10_W3_Q5",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Trái Đất & hệ quả địa lí của chuyển động tự quay quanh trục",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đường chuyển ngày quốc tế trên Trái Đất được quy ước đi qua khu vực nào?",
    "options": [
      "Đúng kinh tuyến 0° đi qua Luân Đôn",
      "Gần kinh tuyến 180° giữa Thái Bình Dương",
      "Đúng đường Xích đạo đi qua châu Phi",
      "Kinh tuyến 105°Đ đi qua Việt Nam"
    ],
    "correctIndex": 1,
    "hint": "Chọn nơi ít dân cư trên đại dương để tránh xáo trộn ngày trong cùng một quốc gia.",
    "explanation": "Đường chuyển ngày quốc tế được quy ước gần kinh tuyến 180° (có uốn lượn để không cắt ngang các đảo và lãnh thổ có người ở)."
  },
  {
    "id": "Geo10_W3_Q6",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Trái Đất & hệ quả địa lí của chuyển động tự quay quanh trục",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi Việt Nam (múi giờ số 7) đang là 19 giờ cùng ngày, thì tại Tô-ki-ô (múi giờ số 9) đang là mấy giờ?",
    "options": [
      "20 giờ cùng ngày",
      "16 giờ cùng ngày",
      "21 giờ cùng ngày",
      "17 giờ cùng ngày"
    ],
    "correctIndex": 2,
    "hint": "Tô-ki-ô ở phía đông Việt Nam 2 múi giờ nên giờ sớm hơn 2 giờ.",
    "explanation": "Chênh lệch múi giờ là 9 - 7 = 2 giờ. Tô-ki-ô ở phía đông nên giờ nhanh hơn: 19 + 2 = 21 giờ cùng ngày."
  },
  {
    "id": "Geo10_W3_Q7",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Trái Đất & hệ quả địa lí của chuyển động tự quay quanh trục",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đi tàu biển qua đường chuyển ngày quốc tế từ phía đông sang phía tây (tức từ bán cầu Tây sang bán cầu Đông), lịch ngày sẽ thay đổi thế nào?",
    "options": [
      "Lùi lại 1 ngày lịch",
      "Tăng thêm 2 ngày lịch",
      "Tăng thêm 1 ngày lịch",
      "Giữ nguyên ngày lịch"
    ],
    "correctIndex": 2,
    "hint": "Bán cầu Đông đón ngày mới sớm hơn bán cầu Tây.",
    "explanation": "Đi từ đông sang tây qua kinh tuyến 180° (từ vùng ngày muộn sang vùng ngày sớm) phải cộng thêm 1 ngày lịch."
  },
  {
    "id": "Geo10_W3_Q8",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Trái Đất & hệ quả địa lí của chuyển động tự quay quanh trục",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi ở Luân Đôn (múi giờ 0) là 10 giờ ngày 15/5, thì ở Niu Oóc (múi giờ -5) là:",
    "options": [
      "5 giờ ngày 15/5",
      "15 giờ ngày 14/5",
      "5 giờ ngày 16/5",
      "15 giờ ngày 15/5"
    ],
    "correctIndex": 0,
    "hint": "Niu Oóc ở phía tây Luân Đôn 5 múi giờ nên giờ chậm hơn.",
    "explanation": "Giờ Niu Oóc = 10 - 5 = 5 giờ ngày 15/5."
  },
  {
    "id": "Geo10_W3_Q9",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Trái Đất & hệ quả địa lí của chuyển động tự quay quanh trục",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Vận tốc dài do tự quay quanh trục của Trái Đất thay đổi theo vĩ độ như thế nào?",
    "options": [
      "Lớn nhất ở Xích đạo và giảm dần về hai cực bằng 0",
      "Nhỏ nhất ở Xích đạo và lớn nhất ở hai cực",
      "Bằng nhau ở tất cả mọi vĩ độ trên Trái Đất",
      "Chỉ lớn ở vùng chí tuyến và bằng 0 ở Xích đạo"
    ],
    "correctIndex": 0,
    "hint": "Chu vi vòng vĩ tuyến lớn nhất ở Xích đạo và thu thành điểm tại hai cực.",
    "explanation": "Do bán kính vòng vĩ tuyến giảm dần từ Xích đạo về hai cực nên vận tốc dài cực đại ở Xích đạo (~1 670 km/h) và bằng 0 ở hai cực."
  },
  {
    "id": "Geo10_W3_Q10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Trái Đất & hệ quả địa lí của chuyển động tự quay quanh trục",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một trận chung kết bóng đá bắt đầu lúc 20 giờ ngày 10/12 tại nước chủ nhà ở múi giờ số 3. Khán giả ở Hà Nội (múi giờ số 7) xem truyền hình trực tiếp vào lúc:",
    "options": [
      "0 giờ ngày 11/12",
      "23 giờ ngày 10/12",
      "16 giờ ngày 10/12",
      "2 giờ ngày 11/12"
    ],
    "correctIndex": 0,
    "hint": "Hà Nội hơn múi giờ số 3 là 4 tiếng.",
    "explanation": "Chênh lệch múi giờ: 7 - 3 = 4 giờ. Giờ ở Hà Nội: 20 + 4 = 24 giờ ngày 10/12, tức 0 giờ ngày 11/12."
  },
  {
    "id": "Geo10_W4_Q1",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ quả địa lí của chuyển động quanh Mặt Trời của Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong khi chuyển động quanh Mặt Trời, trục Trái Đất nghiêng với mặt phẳng quỹ đạo một góc không đổi là:",
    "options": [
      "66°33'",
      "23°27'",
      "90°00'",
      "45°00'"
    ],
    "correctIndex": 0,
    "hint": "Lưu ý góc nghiêng với mặt phẳng quỹ đạo khác với góc nghiêng với đường thẳng đứng (23°27').",
    "explanation": "Trục Trái Đất luôn nghiêng với mặt phẳng quỹ đạo (hoàng đạo) một góc không đổi 66°33' và không đổi phương."
  },
  {
    "id": "Geo10_W4_Q2",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ quả địa lí của chuyển động quanh Mặt Trời của Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vào ngày nào hằng năm, Mặt Trời lên thiên đỉnh tại chí tuyến Bắc (23°27'B)?",
    "options": [
      "Ngày Thu phân (22 hoặc 23/9)",
      "Ngày Xuân phân (20 hoặc 21/3)",
      "Ngày Hạ chí (21 hoặc 22/6)",
      "Ngày Đông chí (21 hoặc 22/12)"
    ],
    "correctIndex": 2,
    "hint": "Đây là ngày bắt đầu mùa hạ ở bán cầu Bắc.",
    "explanation": "Ngày 21 hoặc 22/6 (Hạ chí), bán cầu Bắc ngả nhiều nhất về phía Mặt Trời nên Mặt Trời lên thiên đỉnh tại chí tuyến Bắc."
  },
  {
    "id": "Geo10_W4_Q3",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ quả địa lí của chuyển động quanh Mặt Trời của Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khu vực nào trên Trái Đất có hai lần Mặt Trời lên thiên đỉnh trong một năm?",
    "options": [
      "Khu vực nằm từ vòng cực đến cực ở hai bán cầu",
      "Khu vực nằm giữa chí tuyến Bắc và chí tuyến Nam",
      "Khu vực ôn đới phía bắc chí tuyến Bắc",
      "Hai điểm cực Bắc và cực Nam"
    ],
    "correctIndex": 1,
    "hint": "Phạm vi chuyển động biểu kiến của Mặt Trời.",
    "explanation": "Vùng nội chí tuyến (từ 23°27'N đến 23°27'B) có hai lần Mặt Trời lên thiên đỉnh mỗi năm (riêng hai chí tuyến có 1 lần)."
  },
  {
    "id": "Geo10_W4_Q4",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ quả địa lí của chuyển động quanh Mặt Trời của Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nguyên nhân chủ yếu sinh ra các mùa khác nhau trên Trái Đất là do:",
    "options": [
      "Khoảng cách từ Trái Đất tới Mặt Trời thay đổi mạnh theo ngày",
      "Ảnh hưởng của lực hút Mặt Trăng đến thủy quyển",
      "Trục Trái Đất nghiêng và không đổi phương khi chuyển động quanh Mặt Trời",
      "Tốc độ tự quay của Trái Đất nhanh dần về mùa hạ"
    ],
    "correctIndex": 2,
    "hint": "Sự thay đổi luân phiên bán cầu nào ngả về phía Mặt Trời.",
    "explanation": "Do trục nghiêng 66°33' và không đổi phương khi quay quanh Mặt Trời, bán cầu Bắc và Nam luân phiên ngả về Mặt Trời tạo ra 4 mùa rõ rệt."
  },
  {
    "id": "Geo10_W4_Q5",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ quả địa lí của chuyển động quanh Mặt Trời của Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ở bán cầu Bắc, khoảng thời gian nào có ngày dài hơn đêm rõ rệt nhất?",
    "options": [
      "Ngày Hạ chí (22/6)",
      "Ngày Xuân phân (21/3)",
      "Ngày Thu phân (23/9)",
      "Ngày Đông chí (22/12)"
    ],
    "correctIndex": 0,
    "hint": "Lúc này đường phân chia sáng tối nằm xa cực Bắc nhất.",
    "explanation": "Vào ngày Hạ chí (22/6), bán cầu Bắc nhận được nhiều ánh sáng nhất trong năm và có ngày dài nhất, đêm ngắn nhất."
  },
  {
    "id": "Geo10_W4_Q6",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ quả địa lí của chuyển động quanh Mặt Trời của Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Tại địa điểm nào trên Trái Đất quanh năm luôn có độ dài ngày bằng độ dài đêm (mỗi phần đều khoảng 12 giờ)?",
    "options": [
      "Trên chí tuyến Bắc",
      "Trên đường Xích đạo",
      "Tại cực Nam",
      "Trên vòng cực Bắc"
    ],
    "correctIndex": 1,
    "hint": "Đường phân chia sáng tối luôn chia đôi đường vĩ tuyến này.",
    "explanation": "Đường phân chia sáng tối luôn cắt đường Xích đạo thành hai phần bằng nhau nên quanh năm tại Xích đạo ngày và đêm dài bằng nhau."
  },
  {
    "id": "Geo10_W4_Q7",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ quả địa lí của chuyển động quanh Mặt Trời của Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi bán cầu Bắc đang là mùa hạ (tháng 6 - 7), thì bán cầu Nam đang ở mùa nào?",
    "options": [
      "Mùa thu",
      "Mùa xuân",
      "Mùa hạ",
      "Mùa đông"
    ],
    "correctIndex": 3,
    "hint": "Hai bán cầu luôn có mùa trái ngược nhau.",
    "explanation": "Do trục Trái Đất nghiêng, khi bán cầu Bắc ngả về phía Mặt Trời (mùa hạ) thì bán cầu Nam chếch xa Mặt Trời (mùa đông)."
  },
  {
    "id": "Geo10_W4_Q8",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ quả địa lí của chuyển động quanh Mặt Trời của Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong ngày 22/12 (Đông chí), khu vực nào trên Trái Đất có hiện tượng ngày dài suốt 24 giờ?",
    "options": [
      "Từ Xích đạo đến chí tuyến Nam",
      "Từ chí tuyến Bắc đến vòng cực Bắc",
      "Từ vòng cực Bắc đến cực Bắc",
      "Từ vòng cực Nam đến cực Nam"
    ],
    "correctIndex": 3,
    "hint": "Lúc này toàn bộ bán cầu Nam ngả nhiều nhất về Mặt Trời.",
    "explanation": "Vào ngày Đông chí (22/12), toàn bộ khu vực từ vòng cực Nam (66°33'N) đến cực Nam (90°N) nằm hoàn toàn trong vùng chiếu sáng."
  },
  {
    "id": "Geo10_W4_Q9",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ quả địa lí của chuyển động quanh Mặt Trời của Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Từ ngày 21/3 đến ngày 22/6, hiện tượng độ dài ngày và đêm ở Việt Nam (nằm ở bán cầu Bắc) diễn biến ra sao?",
    "options": [
      "Đêm dài suốt 24 giờ ở miền Bắc",
      "Ngày ngắn hơn đêm và độ dài ngày giảm dần",
      "Ngày dài hơn đêm và độ dài ngày tăng dần",
      "Ngày và đêm luôn bằng nhau tuyệt đối"
    ],
    "correctIndex": 2,
    "hint": "Mặt Trời chuyển động biểu kiến từ Xích đạo lên chí tuyến Bắc.",
    "explanation": "Từ Xuân phân (21/3) đến Hạ chí (22/6), ở bán cầu Bắc (trong đó có Việt Nam) ngày dài hơn đêm và càng gần 22/6 ngày càng dài thêm."
  },
  {
    "id": "Geo10_W4_Q10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hệ quả địa lí của chuyển động quanh Mặt Trời của Trái Đất",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận xét nào đúng về sự chênh lệch độ dài giữa ngày và đêm theo vĩ độ trên Trái Đất?",
    "options": [
      "Chênh lệch độ dài ngày đêm đạt cực đại ở vùng chí tuyến",
      "Mọi vĩ độ trên Trái Đất đều có chênh lệch ngày đêm như nhau",
      "Càng gần Xích đạo, sự chênh lệch độ dài ngày và đêm càng lớn",
      "Càng xa Xích đạo về hai cực, sự chênh lệch độ dài ngày và đêm càng lớn"
    ],
    "correctIndex": 3,
    "hint": "So sánh Xích đạo (chênh 0 giờ) với vòng cực (có ngày hoặc đêm dài 24 giờ).",
    "explanation": "Càng lên vĩ độ cao, góc giao nhau giữa đường phân chia sáng tối và trục Trái Đất khiến độ dài ngày và đêm chênh lệch càng mạnh."
  },
  {
    "id": "Geo10_W5_Q1",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thạch quyển & thuyết kiến tạo mảng",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thạch quyển bao gồm những bộ phận nào của Trái Đất?",
    "options": [
      "Chỉ riêng lớp vỏ lục địa bằng đá granit",
      "Vỏ Trái Đất và phần trên cùng của lớp Manti",
      "Toàn bộ lớp Manti và nhân trong",
      "Toàn bộ vỏ Trái Đất và nhân ngoài"
    ],
    "correctIndex": 1,
    "hint": "Ranh giới phía dưới thạch quyển là lớp vật chất mềm quánh (quyển mềm).",
    "explanation": "Thạch quyển gồm vỏ Trái Đất và phần trên cùng của lớp Manti (độ dày trung bình khoảng 100 km), nằm trên quyển mềm."
  },
  {
    "id": "Geo10_W5_Q2",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thạch quyển & thuyết kiến tạo mảng",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo thuyết kiến tạo mảng, thạch quyển được cấu tạo bởi bao nhiêu mảng kiến tạo lớn?",
    "options": [
      "24 mảng kiến tạo lớn",
      "12 mảng kiến tạo lớn",
      "7 mảng kiến tạo lớn",
      "3 mảng kiến tạo lớn"
    ],
    "correctIndex": 2,
    "hint": "Các mảng lớn: Âu-Á, Phi, Ấn Độ-Ô-xtrây-li-a, Thái Bình Dương, Bắc Mỹ, Nam Mỹ, Nam Cực.",
    "explanation": "Thuyết kiến tạo mảng chỉ ra thạch quyển gồm 7 mảng lớn và một số mảng nhỏ di chuyển trên lớp quyển mềm."
  },
  {
    "id": "Geo10_W5_Q3",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thạch quyển & thuyết kiến tạo mảng",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vỏ lục địa khác vỏ đại dương chủ yếu ở đặc điểm nào?",
    "options": [
      "Vỏ đại dương dày gấp ba lần vỏ lục địa",
      "Vỏ lục địa dày hơn và có thêm tầng đá granit",
      "Vỏ lục địa mỏng hơn và chỉ có tầng đá bazan",
      "Vỏ lục địa không có tầng đá trầm tích"
    ],
    "correctIndex": 1,
    "hint": "Độ dày trung bình vỏ lục địa khoảng 35 km, vỏ đại dương khoảng 5-10 km.",
    "explanation": "Vỏ lục địa dày trung bình 35-40 km (có tầng trầm tích, granit, bazan); vỏ đại dương mỏng hơn (5-10 km) và không có tầng granit."
  },
  {
    "id": "Geo10_W5_Q4",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thạch quyển & thuyết kiến tạo mảng",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vành đai lửa Thái Bình Dương là khu vực tập trung dày đặc các hiện tượng nào?",
    "options": [
      "Bão cát sa mạc và sóng lặng quanh năm",
      "Băng hà dày và đồng bằng phù sa rộng lớn",
      "Rừng lá kim và hồ kiến tạo đóng băng",
      "Động đất và núi lửa hoạt động mạnh"
    ],
    "correctIndex": 3,
    "hint": "Đây là nơi tiếp xúc xô húc của nhiều mảng kiến tạo lớn.",
    "explanation": "Vành đai lửa Thái Bình Dương nằm dọc ranh giới tiếp xúc các mảng kiến tạo nên thường xuyên xảy ra động đất và núi lửa."
  },
  {
    "id": "Geo10_W5_Q5",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thạch quyển & thuyết kiến tạo mảng",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Dãy núi trẻ Hi-ma-lay-a hùng vĩ được hình thành do hai mảng kiến tạo nào xô vào nhau?",
    "options": [
      "Mảng Bắc Mỹ và mảng Nam Mỹ",
      "Mảng Ấn Độ - Ô-xtrây-li-a và mảng Âu - Á",
      "Mảng Thái Bình Dương và mảng Phi",
      "Mảng Âu - Á và mảng Nam Cực"
    ],
    "correctIndex": 1,
    "hint": "Châu Á và bán đảo Ấn Độ là nơi dãy Hi-ma-lay-a nhô cao.",
    "explanation": "Sự xô húc mạnh giữa mảng lục địa Ấn Độ - Ô-xtrây-li-a và mảng Âu - Á đã đẩy vật chất lên cao tạo thành dãy Hi-ma-lay-a."
  },
  {
    "id": "Geo10_W5_Q6",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thạch quyển & thuyết kiến tạo mảng",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Sống núi ngầm giữa đại dương (như sống núi giữa Đại Tây Dương) được hình thành tại kiểu ranh giới mảng nào?",
    "options": [
      "Ranh giới xô vào nhau (hội tụ)",
      "Ranh giới tách xa nhau (phân kì)",
      "Ranh giới trượt ngang ổn định",
      "Khu vực nằm sâu trong tâm mảng lục địa"
    ],
    "correctIndex": 1,
    "hint": "Khi hai mảng rời xa nhau, macma từ dưới trào lên tạo vỏ đại dương mới.",
    "explanation": "Ở ranh giới tách giãn, macma trào lên nguội đi hình thành sống núi ngầm giữa đại dương và làm mở rộng đáy đại dương."
  },
  {
    "id": "Geo10_W5_Q7",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thạch quyển & thuyết kiến tạo mảng",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Hiện tượng mảng đại dương nặng hơn chui xuống dưới mảng lục địa (hút chìm) thường tạo ra dạng địa hình nào ở ven bờ?",
    "options": [
      "Vực biển sâu, cung đảo và dãy núi uốn nếp trẻ",
      "Bồn địa trầm tích yên tĩnh tuyệt đối",
      "Đồng bằng châu thổ rộng lớn không có núi",
      "Sống núi ngầm ở giữa lục địa"
    ],
    "correctIndex": 0,
    "hint": "Quan sát dãy An-đét hoặc rãnh sâu Ma-ri-a-na ở Thái Bình Dương.",
    "explanation": "Tại đới hút chìm giữa mảng đại dương và mảng lục địa thường hình thành rãnh đại dương sâu, dãy núi trẻ và chuỗi đảo núi lửa."
  },
  {
    "id": "Geo10_W5_Q8",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thạch quyển & thuyết kiến tạo mảng",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Nguyên nhân chủ yếu làm cho các mảng kiến tạo trên thạch quyển luôn di chuyển chậm chạp là:",
    "options": [
      "Áp suất của các chỏm băng hai cực",
      "Lực quay của Mặt Trăng quanh Trái Đất",
      "Dòng đối lưu vật chất quánh dẻo trong lớp Manti trên",
      "Sức gió mạnh thổi trên bề mặt đại dương"
    ],
    "correctIndex": 2,
    "hint": "Năng lượng bên trong Trái Đất vận động như nước sôi trong nồi.",
    "explanation": "Các dòng đối lưu vật chất nóng, quánh dẻo trong lớp Manti trên tạo ra lực đẩy kéo khiến các mảng kiến tạo dịch chuyển."
  },
  {
    "id": "Geo10_W5_Q9",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thạch quyển & thuyết kiến tạo mảng",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Đường nứt gãy San An-đơ-rê-át (California, Hoa Kỳ) nổi tiếng với động đất là ví dụ điển hình của kiểu ranh giới nào?",
    "options": [
      "Ranh giới xô vào tạo núi cao Hi-ma-lay-a",
      "Ranh giới trượt ngang (bảo toàn)",
      "Ranh giới bồi tụ đồng bằng ven biển",
      "Ranh giới tách giãn giữa đại dương"
    ],
    "correctIndex": 1,
    "hint": "Hai mảng Thái Bình Dương và Bắc Mỹ cọ xát trượt ngang qua nhau.",
    "explanation": "Ranh giới trượt ngang khiến hai mảng trượt qua nhau theo phương ngang, tích tụ ứng suất gây động đất mạnh nhưng ít núi lửa."
  },
  {
    "id": "Geo10_W5_Q10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Thạch quyển & thuyết kiến tạo mảng",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Dựa vào thuyết kiến tạo mảng, vì sao diện tích Đại Tây Dương đang có xu hướng mở rộng trong khi Thái Bình Dương có xu hướng thu hẹp?",
    "options": [
      "Đại Tây Dương có nhiều sông đổ vào hơn Thái Bình Dương",
      "Thái Bình Dương nằm gần Xích đạo nên bay hơi mạnh hơn",
      "Mực nước biển ở Đại Tây Dương dâng nhanh hơn do băng tan",
      "Đại Tây Dương có sống núi tách giãn ở giữa, còn Thái Bình Dương có nhiều đới hút chìm quanh rìa"
    ],
    "correctIndex": 3,
    "hint": "So sánh loại ranh giới mảng chiếm ưu thế của hai đại dương.",
    "explanation": "Sống núi giữa Đại Tây Dương đẩy hai mảng châu Mỹ và Âu - Phi tách xa nhau; trong khi rìa Thái Bình Dương có nhiều đới hút chìm tiêu hủy vỏ đại dương."
  },
  {
    "id": "Geo10_W6_Q1",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nội lực & tác động của nội lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nội lực là lực có nguồn gốc phát sinh từ đâu?",
    "options": [
      "Chuyển động của gió và sóng biển",
      "Hoạt động sản xuất của con người",
      "Bên trong Trái Đất",
      "Bức xạ Mặt Trời chiếu xuống mặt đất"
    ],
    "correctIndex": 2,
    "hint": "Đối lập với ngoại lực bên ngoài.",
    "explanation": "Nội lực phát sinh từ năng lượng bên trong Trái Đất (như phân hủy phóng xạ, dịch chuyển vật chất, phản ứng hóa học)."
  },
  {
    "id": "Geo10_W6_Q2",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nội lực & tác động của nội lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác động tổng quát của nội lực đến địa hình bề mặt Trái Đất là:",
    "options": [
      "Làm bề mặt Trái Đất trở nên gồ ghề, tạo ra các lục địa, đại dương và dãy núi",
      "Làm tan chảy toàn bộ lớp băng ở hai cực",
      "Chỉ tạo ra các cồn cát nhỏ ven bờ biển",
      "San bằng mọi chỗ cao để lấp đầy các chỗ trũng"
    ],
    "correctIndex": 0,
    "hint": "Nội lực là lực kiến tạo nên khung xương địa hình lớn.",
    "explanation": "Nội lực làm nâng lên, hạ xuống, uốn nếp hoặc đứt gãy vỏ Trái Đất, khiến địa hình gồ ghề, phân hóa mạnh."
  },
  {
    "id": "Geo10_W6_Q3",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nội lực & tác động của nội lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hiện tượng các lớp đá mềm dẻo bị uốn cong thành nếp lồi, nếp lõm nhưng không bị phá vỡ tính liên tục gọi là:",
    "options": [
      "Hiện tượng phong hóa hóa học",
      "Hiện tượng đứt gãy",
      "Hiện tượng uốn nếp",
      "Hiện tượng mài mòn bờ biển"
    ],
    "correctIndex": 2,
    "hint": "Xảy ra khi các đá còn độ dẻo chịu lực nén ngang.",
    "explanation": "Uốn nếp xảy ra ở những vùng đá mềm, chịu tác động của vận động kiến tạo theo phương nằm ngang tạo thành các dãy núi uốn nếp."
  },
  {
    "id": "Geo10_W6_Q4",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nội lực & tác động của nội lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vận động kiến tạo theo phương thẳng đứng (vận động nâng lên, hạ xuống) thường gây ra hiện tượng gì ở quy mô lớn?",
    "options": [
      "Biển tiến và biển thoái",
      "Tạo ngay lập tức các hố sâu núi lửa",
      "Tạo ra các cơn bão nhiệt đới ngoài khơi",
      "Phá hủy đá thành bùn sét mịn trong vài giờ"
    ],
    "correctIndex": 0,
    "hint": "Khi lục địa hạ xuống nước biển tràn vào; khi nâng lên nước biển rút đi.",
    "explanation": "Vận động nâng lên - hạ xuống diễn ra chậm và trên diện rộng, gây hiện tượng biển tiến và biển thoái (như vùng đất thấp Hà Lan bị hạ xuống)."
  },
  {
    "id": "Geo10_W6_Q5",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nội lực & tác động của nội lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Địa hào Biển Đỏ và dãy hồ dài ở Đông Phi là kết quả tiêu biểu của hiện tượng kiến tạo nào?",
    "options": [
      "Hoạt động bồi tụ phù sa của các con sông lớn",
      "Hiện tượng uốn nếp ở các đá trầm tích mềm",
      "Hiện tượng đứt gãy do lực kéo giãn theo phương nằm ngang",
      "Sự xói mòn của dòng biển lạnh ven bờ"
    ],
    "correctIndex": 2,
    "hint": "Các khối đá cứng bị nứt vỡ và sụt lún ở giữa.",
    "explanation": "Khi đá cứng chịu lực căng giãn mạnh, chúng bị đứt gãy; khối ở giữa sụt xuống tạo thành địa hào (Biển Đỏ, hồ Bai-can, thung lũng Đông Phi)."
  },
  {
    "id": "Geo10_W6_Q6",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nội lực & tác động của nội lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Dạng địa hình được nâng lên giữa hai đường đứt gãy tạo thành dãy núi khối tảng hoặc cao nguyên gọi là:",
    "options": [
      "Bãi bồi ven sông",
      "Địa hào",
      "Cồn cát di động",
      "Địa lũy"
    ],
    "correctIndex": 3,
    "hint": "Trái ngược với địa hào bị sụt xuống.",
    "explanation": "Trong hiện tượng đứt gãy, bộ phận bị nâng trồi lên cao gọi là địa lũy, còn bộ phận bị sụt lún xuống gọi là địa hào."
  },
  {
    "id": "Geo10_W6_Q7",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nội lực & tác động của nội lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhận định nào sau đây phản ánh đúng mối quan hệ giữa núi lửa và đất đai xung quanh?",
    "options": [
      "Dung nham núi lửa phong hóa lâu ngày tạo thành đất đỏ bazan rất màu mỡ",
      "Tro bụi núi lửa làm đất mất sạch chất khoáng vĩnh viễn",
      "Mọi vùng gần núi lửa đều biến thành hoang mạc cát trắng",
      "Núi lửa chỉ phun ra nước lạnh nên không tạo đất trồng"
    ],
    "correctIndex": 0,
    "hint": "Liên hệ với vùng đất đỏ bazan ở Tây Nguyên nước ta.",
    "explanation": "Tuy gây thiên tai khi phun trào, nhưng về lâu dài dung nham và tro bụi núi lửa phong hóa tạo ra đất bazan giàu khoáng chất, thuận lợi trồng cây công nghiệp."
  },
  {
    "id": "Geo10_W6_Q8",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nội lực & tác động của nội lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao động đất lại thường xảy ra dữ dội nhất ở các khu vực ven bờ Thái Bình Dương như Nhật Bản, Phi-líp-pin, Chi-lê?",
    "options": [
      "Có mật độ sông ngòi dày đặc nhất thế giới",
      "Nằm sát ranh giới tiếp xúc hoạt động của các mảng kiến tạo lớn",
      "Chịu tác động trực tiếp của gió Tây ôn đới mạnh",
      "Nhiệt độ không khí quanh năm biến động thất thường"
    ],
    "correctIndex": 1,
    "hint": "Gắn chặt với vị trí các đới hút chìm.",
    "explanation": "Các quốc gia trên nằm trên vành đai lửa Thái Bình Dương, nơi các mảng kiến tạo va chạm, trượt cọ xát liên tục giải phóng năng lượng gây động đất."
  },
  {
    "id": "Geo10_W6_Q9",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nội lực & tác động của nội lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Yếu tố quyết định một khối đá khi chịu tác động nén ép của lực nằm ngang sẽ bị uốn nếp hay đứt gãy là:",
    "options": [
      "Độ mặn của nước biển gần nhất",
      "Tính chất cứng hay dẻo của đá và cường độ lực tác động",
      "Lượng mưa trung bình năm tại khu vực đó",
      "Khoảng cách từ vùng đá đến đường Xích đạo"
    ],
    "correctIndex": 1,
    "hint": "Thử uốn một thanh đất sét dẻo so với một thanh gỗ khô giòn.",
    "explanation": "Đá mềm dẻo chịu nén ép từ từ dễ bị uốn nếp; đá cứng giòn hoặc lực tác động quá nhanh, mạnh sẽ bị gãy vỡ tạo thành đứt gãy."
  },
  {
    "id": "Geo10_W6_Q10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Nội lực & tác động của nội lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi động đất xảy ra dưới đáy đại dương với cường độ lớn và làm dịch chuyển đột ngột một khối đất đá thẳng đứng, thiên tai thứ cấp nguy hiểm nhất có thể phát sinh là:",
    "options": [
      "Mưa axit diện rộng",
      "Hạn hán kéo dài nhiều năm",
      "Sương muối dày đặc ở vùng núi",
      "Sóng thần (tsunami)"
    ],
    "correctIndex": 3,
    "hint": "Năng lượng đẩy cả cột nước khổng lồ tạo ra những đợt sóng lan nhanh.",
    "explanation": "Động đất lớn dưới đáy biển làm biến dạng địa hình đáy và đẩy khối nước lớn dao động, hình thành sóng thần tàn phá vùng ven biển."
  },
  {
    "id": "Geo10_W7_Q1",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Ngoại lực & tác động của ngoại lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguồn năng lượng chủ yếu sinh ra các quá trình ngoại lực trên bề mặt Trái Đất là:",
    "options": [
      "Năng lượng của bức xạ Mặt Trời",
      "Sự phun trào macma từ núi lửa ngầm",
      "Nhiệt lượng từ nhân trong Trái Đất",
      "Phản ứng phân rã phóng xạ trong lớp Manti"
    ],
    "correctIndex": 0,
    "hint": "Bức xạ Mặt Trời tạo ra gió, mưa, dòng chảy, băng hà...",
    "explanation": "Ngoại lực bắt nguồn từ bên ngoài bề mặt Trái Đất, chủ yếu là năng lượng bức xạ Mặt Trời (và một phần tác động của sinh vật, con người)."
  },
  {
    "id": "Geo10_W7_Q2",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Ngoại lực & tác động của ngoại lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quá trình phá hủy đá và khoáng vật thành những mảnh vụn nhỏ hơn nhưng KHÔNG làm thay đổi thành phần hóa học gọi là:",
    "options": [
      "Phong hóa hóa học",
      "Phong hóa sinh học",
      "Phong hóa lí học",
      "Bồi tụ châu thổ"
    ],
    "correctIndex": 2,
    "hint": "Nguyên nhân chủ yếu do sự thay đổi nhiệt độ đột ngột hoặc nước đóng băng.",
    "explanation": "Phong hóa lí học làm đá bị nứt vỡ cơ học thành mảnh nhỏ do thay đổi nhiệt độ, đóng băng nước hay ma sát mà giữ nguyên tính chất hóa học."
  },
  {
    "id": "Geo10_W7_Q3",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Ngoại lực & tác động của ngoại lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quá trình ngoại lực làm cho địa hình bề mặt Trái Đất biến đổi theo xu hướng chung nào?",
    "options": [
      "Tạo ra các mảng lục địa và sống núi ngầm mới",
      "Hình thành đứt gãy sâu hàng chục kilômét",
      "Nâng các dãy núi trẻ lên cao mãi mãi",
      "Phá hủy các nơi cao và bồi lấp các nơi trũng để san bằng địa hình"
    ],
    "correctIndex": 3,
    "hint": "Ngoại lực và nội lực luôn đối lập nhưng đồng thời tác động.",
    "explanation": "Ngoại lực có xu hướng bóc mòn, hạ thấp các dạng địa hình cao và bồi tụ vào các vùng trũng, góp phần san bằng địa hình."
  },
  {
    "id": "Geo10_W7_Q4",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Ngoại lực & tác động của ngoại lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Địa hình cacxtơ (như hang động, thạch nhũ ở Phong Nha - Kẻ Bàng, Vịnh Hạ Long) là sản phẩm tiêu biểu của quá trình nào?",
    "options": [
      "Sự bồi tụ phù sa của sông lớn ven biển",
      "Phong hóa hóa học ở vùng đá vôi có khí hậu ẩm",
      "Hoạt động thổi mòn của gió ở sa mạc",
      "Phong hóa lí học ở vùng hoang mạc khô nóng"
    ],
    "correctIndex": 1,
    "hint": "Nước mưa hòa tan CO2 tạo axit yếu ăn mòn đá vôi.",
    "explanation": "Địa hình cacxtơ được tạo ra chủ yếu do nước chứa CO2 hòa tan đá vôi (quá trình phong hóa hóa học) trong điều kiện nóng ẩm."
  },
  {
    "id": "Geo10_W7_Q5",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Ngoại lực & tác động của ngoại lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Phong hóa lí học diễn ra mạnh mẽ nhất ở kiểu vùng khí hậu nào?",
    "options": [
      "Vùng hoang mạc khô nóng và vùng núi cao có băng giá",
      "Vùng rừng ngập mặn ven biển nhiệt đới",
      "Vùng đồng bằng xích đạo nóng ẩm mưa quanh năm",
      "Khu vực đáy đại dương sâu ít biến động nhiệt"
    ],
    "correctIndex": 0,
    "hint": "Nơi có biên độ nhiệt ngày đêm lớn hoặc nước đóng - tan băng liên tục.",
    "explanation": "Chênh lệch nhiệt độ lớn giữa ngày và đêm (ở hoang mạc) hoặc hiện tượng đóng - tan băng (ở vùng lạnh, núi cao) khiến đá giãn nở không đều rồi nứt vỡ."
  },
  {
    "id": "Geo10_W7_Q6",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Ngoại lực & tác động của ngoại lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Dạng địa hình nào sau đây là sản phẩm đặc trưng của quá trình bồi tụ do dòng chảy sông?",
    "options": [
      "Hẻm núi sâu hình chữ V",
      "Vách biển thẳng đứng do sóng đánh",
      "Đồng bằng châu thổ và bãi bồi ven sông",
      "Cột đá hình nấm ở hoang mạc"
    ],
    "correctIndex": 2,
    "hint": "Vật liệu phù sa lắng đọng khi dòng nước giảm tốc độ.",
    "explanation": "Khi sông chảy ra vùng địa hình bằng phẳng hoặc đổ ra biển, tốc độ dòng chảy giảm làm phù sa lắng đọng tạo thành bãi bồi, đồng bằng châu thổ."
  },
  {
    "id": "Geo10_W7_Q7",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Ngoại lực & tác động của ngoại lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Dạng địa hình cồn cát, đụn cát ở vùng sa mạc và ven biển miền Trung Việt Nam chủ yếu do nhân tố ngoại lực nào tạo thành?",
    "options": [
      "Quá trình vận chuyển và bồi tụ của gió",
      "Hoạt động hòa tan đá vôi của nước ngầm",
      "Sức đẩy của dòng hải lưu nóng",
      "Quá trình xâm thực của băng hà"
    ],
    "correctIndex": 0,
    "hint": "Ở vùng khô hạn, vật liệu cát nhỏ dễ bị thổi bay và tích tụ lại.",
    "explanation": "Gió có vai trò thổi mòn, vận chuyển và bồi tụ cát thành các đụn cát, cồn cát ở hoang mạc và vùng bờ biển."
  },
  {
    "id": "Geo10_W7_Q8",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Ngoại lực & tác động của ngoại lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Rễ cây luồn sâu vào kẽ nứt làm tách vỡ đá và chất tiết hữu cơ từ rêu, địa y ăn mòn bề mặt đá thuộc loại phong hóa nào?",
    "options": [
      "Phong hóa sinh học",
      "Phong hóa lí học thuần túy",
      "Bồi tụ ven biển",
      "Vận động uốn nếp"
    ],
    "correctIndex": 0,
    "hint": "Có sự tham gia trực tiếp của sinh vật.",
    "explanation": "Phong hóa sinh học xảy ra dưới tác động cơ học (rễ cây, động vật đào hang) và hóa học (chất tiết của sinh vật) làm biến đổi đá."
  },
  {
    "id": "Geo10_W7_Q9",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Ngoại lực & tác động của ngoại lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Mối quan hệ giữa nội lực và ngoại lực trong việc hình thành địa hình Trái Đất được mô tả chính xác nhất là:",
    "options": [
      "Chỉ có nội lực mới hoạt động, ngoại lực chỉ xuất hiện sau khi nội lực ngừng hẳn",
      "Hai lực đối lập nhau nhưng diễn ra đồng thời, không ngừng tác động qua lại tạo nên địa hình hiện tại",
      "Ngoại lực làm địa hình gồ ghề còn nội lực làm san phẳng địa hình",
      "Hai lực luôn tác động cùng chiều để nâng cao lục địa"
    ],
    "correctIndex": 1,
    "hint": "Bề mặt Trái Đất là kết quả của sự giằng co giữa hai lực này.",
    "explanation": "Nội lực tạo các dạng địa hình lớn gồ ghề, còn ngoại lực phá hủy - bồi tụ san bằng. Cả hai diễn ra đồng thời và tạo nên diện mạo địa hình."
  },
  {
    "id": "Geo10_W7_Q10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Ngoại lực & tác động của ngoại lực đến địa hình bề mặt Trái Đất",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tại sao ở vùng đồi núi nhiệt đới ẩm bị mất lớp phủ thực vật rừng, quá trình xâm thực và xói mòn đất lại tăng vọt?",
    "options": [
      "Nhiệt độ không khí giảm đột ngột làm đóng băng toàn bộ sườn đồi",
      "Đất mất rừng sẽ tự động chuyển hóa thành đá bazan cứng chắc",
      "Không còn tán cây cản lực hạt mưa và rễ cây giữ đất nên nước chảy tràn cuốn trôi nhanh lớp đất mặt",
      "Mất rừng làm gió ngừng thổi hoàn toàn ở vùng đồi núi"
    ],
    "correctIndex": 2,
    "hint": "Xét vai trò che chắn và giữ nước, giữ đất của thực vật.",
    "explanation": "Mất rừng làm tăng dòng chảy mặt, hạt mưa bắn trực tiếp phá vỡ cấu trúc đất và thiếu bộ rễ giữ đất, khiến xói mòn, lũ quét, sạt lở xảy ra mạnh."
  },
  {
    "id": "Geo10_W8_Q1",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Khí quyển, nhiệt độ không khí & khí áp trên Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hầu hết các hiện tượng thời tiết như mây, mưa, gió, bão, sấm chớp diễn ra ở tầng nào của khí quyển?",
    "options": [
      "Tầng bình lưu",
      "Tầng giữa",
      "Tầng đối lưu",
      "Tầng nhiệt"
    ],
    "correctIndex": 2,
    "hint": "Tầng sát mặt đất nhất, tập trung khoảng 80% khối lượng không khí.",
    "explanation": "Tầng đối lưu nằm sát mặt đất, chứa hầu hết hơi nước và không khí nên là nơi diễn ra mọi hiện tượng thời tiết."
  },
  {
    "id": "Geo10_W8_Q2",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Khí quyển, nhiệt độ không khí & khí áp trên Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong tầng đối lưu, trung bình khi lên cao thêm 100 m thì nhiệt độ không khí giảm khoảng bao nhiêu?",
    "options": [
      "1,5 °C",
      "2,0 °C",
      "0,1 °C",
      "0,6 °C"
    ],
    "correctIndex": 3,
    "hint": "Quy luật giảm nhiệt độ theo độ cao ở sườn đón gió hoặc không khí ẩm.",
    "explanation": "Ở tầng đối lưu, trung bình lên cao 100 m nhiệt độ không khí giảm 0,6 °C (lên cao 1 000 m giảm 6 °C)."
  },
  {
    "id": "Geo10_W8_Q3",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Khí quyển, nhiệt độ không khí & khí áp trên Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguồn cung cấp nhiệt trực tiếp và chủ yếu làm nóng tầng đối lưu của khí quyển là:",
    "options": [
      "Ánh sáng phản xạ từ bề mặt Mặt Trăng",
      "Bề mặt Trái Đất được Mặt Trời đốt nóng rồi bức xạ nhiệt ngược lên",
      "Bức xạ Mặt Trời được không khí hấp thụ trực tiếp 100%",
      "Nhiệt lượng tỏa ra từ lõi sắt - niken bên trong Trái Đất"
    ],
    "correctIndex": 1,
    "hint": "Vì thế càng lên cao xa mặt đất, nhiệt độ càng giảm.",
    "explanation": "Khí quyển hấp thụ trực tiếp rất ít bức xạ Mặt Trời; phần lớn nhiệt do mặt đất hấp thụ rồi bức xạ sóng dài làm nóng không khí phía trên."
  },
  {
    "id": "Geo10_W8_Q4",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Khí quyển, nhiệt độ không khí & khí áp trên Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ở khu vực Xích đạo quanh năm hình thành đai khí áp nào?",
    "options": [
      "Đai áp cao chí tuyến",
      "Đai áp cao cực",
      "Đai áp thấp Xích đạo",
      "Đai áp thấp ôn đới"
    ],
    "correctIndex": 2,
    "hint": "Nhiệt độ cao làm không khí giãn nở, bốc lên cao.",
    "explanation": "Vùng Xích đạo nóng quanh năm nên không khí giãn nở, bốc lên cao khiến tỉ trọng giảm, hình thành đai áp thấp nhiệt lực."
  },
  {
    "id": "Geo10_W8_Q5",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Khí quyển, nhiệt độ không khí & khí áp trên Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nguyên nhân hình thành các đai áp cao cận chí tuyến (khoảng vĩ độ 30°B và 30°N) chủ yếu là do:",
    "options": [
      "Nhiệt độ bề mặt thấp nhất trên toàn Trái Đất",
      "Không có ánh sáng Mặt Trời chiếu xuống quanh năm",
      "Sóng thần từ đại dương đẩy không khí dâng lên",
      "Nguyên nhân động lực (không khí từ Xích đạo lên cao tràn về bị nén xuống)"
    ],
    "correctIndex": 3,
    "hint": "Chú ý nơi đây rất nóng nhưng vẫn là áp cao.",
    "explanation": "Đai áp cao chí tuyến hình thành do nguyên nhân động lực: không khí nóng từ Xích đạo bốc lên di chuyển về hai cực rồi dồn nén đi xuống quanh vĩ độ 30°."
  },
  {
    "id": "Geo10_W8_Q6",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Khí quyển, nhiệt độ không khí & khí áp trên Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Chân một ngọn núi ở độ cao 200 m có nhiệt độ là 26 °C. Giả sử không khí giảm đều 0,6 °C khi lên cao 100 m, nhiệt độ tại đỉnh núi cao 2 200 m là:",
    "options": [
      "18 °C",
      "16 °C",
      "12 °C",
      "14 °C"
    ],
    "correctIndex": 3,
    "hint": "Độ chênh cao = 2 200 - 200 = 2 000 m, tức giảm 20 × 0,6 = 12 °C.",
    "explanation": "Chênh lệch độ cao 2 000 m tương ứng giảm 20 × 0,6 = 12 °C. Nhiệt độ ở đỉnh = 26 - 12 = 14 °C."
  },
  {
    "id": "Geo10_W8_Q7",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Khí quyển, nhiệt độ không khí & khí áp trên Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi so sánh biên độ nhiệt độ năm của vùng sâu trong lục địa với vùng ven biển cùng vĩ độ, nhận xét nào đúng?",
    "options": [
      "Vùng ven biển có mùa đông lạnh sâu hơn nhiều so với tâm lục địa",
      "Lục địa có biên độ nhiệt độ năm lớn hơn vì đất nóng nhanh và nguội nhanh hơn nước",
      "Hai nơi có biên độ nhiệt hoàn toàn bằng nhau",
      "Ven biển có biên độ nhiệt độ năm lớn hơn vì nước giữ nhiệt kém hơn đất"
    ],
    "correctIndex": 1,
    "hint": "So sánh sự hấp thụ và tỏa nhiệt của đất liền và nước biển.",
    "explanation": "Đất liền nóng nhanh hơn và lạnh nhanh hơn nước biển nên càng vào sâu trong lục địa, biên độ nhiệt ngày và năm càng lớn."
  },
  {
    "id": "Geo10_W8_Q8",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Khí quyển, nhiệt độ không khí & khí áp trên Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Tầng bình lưu có vai trò vô cùng quan trọng đối với sự sống trên Trái Đất vì chứa lớp khí nào?",
    "options": [
      "Lớp ô-dôn hấp thụ phần lớn tia tử ngoại có hại",
      "Lớp hơi nước đặc dày ngăn cản toàn bộ ánh sáng nhìn thấy",
      "Lớp băng vĩnh cửu giúp làm mát đại dương",
      "Lớp khí ni-tơ lỏng tạo ra mưa rào nhiệt đới"
    ],
    "correctIndex": 0,
    "hint": "Ở độ cao khoảng 22-25 km trong tầng bình lưu.",
    "explanation": "Tầng bình lưu chứa tầng ô-dôn (O3) giúp hấp thụ tia cực tím (UV) từ Mặt Trời, bảo vệ sinh vật trên mặt đất."
  },
  {
    "id": "Geo10_W8_Q9",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Khí quyển, nhiệt độ không khí & khí áp trên Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Nhiệt độ không khí trung bình năm giảm dần từ Xích đạo về hai cực chủ yếu là do:",
    "options": [
      "Càng về hai cực, khí áp càng cao làm mất nhiệt nhanh",
      "Góc chiếu của tia sáng Mặt Trời (góc nhập xạ) giảm dần từ Xích đạo về hai cực",
      "Càng gần hai cực, mật độ đại dương càng thấp",
      "Trái Đất chỉ quay ở vùng Xích đạo còn hai cực đứng yên"
    ],
    "correctIndex": 1,
    "hint": "Góc chiếu càng lớn thì lượng nhiệt trên một đơn vị diện tích càng lớn.",
    "explanation": "Do Trái Đất hình cầu nên góc chiếu tia sáng Mặt Trời giảm dần từ Xích đạo về cực, kéo theo lượng bức xạ mặt đất nhận được giảm dần."
  },
  {
    "id": "Geo10_W8_Q10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Khí quyển, nhiệt độ không khí & khí áp trên Trái Đất",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao vào mùa hạ, trên lục địa Á - Âu hình thành trung tâm áp thấp trong khi trên các đại dương lân cận hình thành áp cao?",
    "options": [
      "Mùa hạ lục địa nóng nhanh hơn đại dương nên không khí bốc lên gây áp thấp trên đất liền",
      "Lục địa luôn có độ cao thấp hơn mực nước biển trung bình",
      "Mùa hạ đại dương đóng băng hoàn toàn làm khí áp tăng vọt",
      "Mùa hạ Trái Đất ngừng tự quay làm gió tích tụ ngoài biển"
    ],
    "correctIndex": 0,
    "hint": "Đây cũng chính là cơ chế tạo ra gió mùa mùa hạ ở châu Á.",
    "explanation": "Sự nóng lên nhanh của lục địa so với đại dương vào mùa hạ tạo ra vùng áp thấp nhiệt lực trên đất liền và áp cao tương đối trên biển."
  },
  {
    "id": "Geo10_W9_Q1",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Gió, mưa & ôn tập giữa học kì 1",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Gió Tín phong (Gió Mậu dịch) thổi thường xuyên từ đai áp nào về đai áp nào?",
    "options": [
      "Từ áp cao cận chí tuyến về áp thấp Xích đạo",
      "Từ áp thấp Xích đạo về áp cao cận chí tuyến",
      "Từ áp cao cực về áp thấp ôn đới",
      "Từ áp cao cận chí tuyến về áp thấp ôn đới"
    ],
    "correctIndex": 0,
    "hint": "Thổi quanh năm hướng đông bắc ở bán cầu Bắc và đông nam ở bán cầu Nam.",
    "explanation": "Gió Tín phong thổi đều đặn quanh năm từ hai đai áp cao chí tuyến (30°B, 30°N) về đai áp thấp Xích đạo."
  },
  {
    "id": "Geo10_W9_Q2",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Gió, mưa & ôn tập giữa học kì 1",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Gió Tây ôn đới có hướng thổi chủ đạo ở bán cầu Bắc là hướng nào?",
    "options": [
      "Tây bắc",
      "Đông bắc",
      "Tây nam",
      "Đông nam"
    ],
    "correctIndex": 2,
    "hint": "Gió đi từ áp cao 30°B lên áp thấp 60°B và bị lệch phải.",
    "explanation": "Ở bán cầu Bắc, gió thổi từ áp cao chí tuyến về áp thấp ôn đới bị lực Cô-ri-ô-lít lệch về bên phải thành hướng tây nam."
  },
  {
    "id": "Geo10_W9_Q3",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Gió, mưa & ôn tập giữa học kì 1",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Gió phơn (ví dụ gió Lào ở miền Trung Việt Nam) thường mang lại kiểu thời tiết nào cho sườn khuất gió?",
    "options": [
      "Mưa rào kéo dài nhiều ngày",
      "Sương mù dày đặc quanh năm",
      "Lạnh và ẩm ướt",
      "Khô và nóng"
    ],
    "correctIndex": 3,
    "hint": "Sau khi trút hết mưa ở sườn đón gió, khí vượt núi đi xuống bị nén nóng lên.",
    "explanation": "Khi vượt núi sang sườn khuất gió, không khí mất hơi ẩm và khi đi xuống nhiệt độ tăng nhanh (1 °C/100 m), gây hiệu ứng phơn khô nóng."
  },
  {
    "id": "Geo10_W9_Q4",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Gió, mưa & ôn tập giữa học kì 1",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khu vực nào trên Trái Đất thường có lượng mưa trung bình năm lớn nhất?",
    "options": [
      "Vùng chí tuyến",
      "Trung tâm các hoang mạc lục địa",
      "Vùng Xích đạo",
      "Vùng cận cực"
    ],
    "correctIndex": 2,
    "hint": "Nơi có áp thấp thường xuyên, nhiệt độ cao và bốc hơi mạnh.",
    "explanation": "Vùng Xích đạo có nhiệt độ cao, đại dương rộng và áp thấp thống trị nên không khí ẩm bốc lên mạnh, gây mưa nhiều quanh năm."
  },
  {
    "id": "Geo10_W9_Q5",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Gió, mưa & ôn tập giữa học kì 1",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở vùng ven biển vào ban ngày, gió biển thường thổi theo hướng nào?",
    "options": [
      "Từ đất liền ra biển",
      "Từ tầng đối lưu thổi thẳng đứng lên trên",
      "Từ biển vào đất liền",
      "Song song với đường bờ biển"
    ],
    "correctIndex": 2,
    "hint": "Ban ngày đất liền nóng nhanh hơn biển nên áp suất trên đất liền thấp hơn.",
    "explanation": "Ban ngày đất liền nóng nhanh hình thành áp thấp tương đối, còn biển mát hơn (áp cao hơn) nên gió thổi từ biển vào đất liền."
  },
  {
    "id": "Geo10_W9_Q6",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Gió, mưa & ôn tập giữa học kì 1",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vùng nào trên thế giới nổi bật với khí hậu rất ít mưa do có đai áp cao chí tuyến ngự trị và dòng biển lạnh chảy qua ven bờ?",
    "options": [
      "Lưu vực sông A-ma-dôn và Công-gô",
      "Đông Nam Á và quần đảo In-đô-nê-xi-a",
      "Miền Tây châu Âu và bờ tây Ca-na-đa",
      "Hoang mạc Xa-ha-ra, Na-míp và A-ta-ca-ma"
    ],
    "correctIndex": 3,
    "hint": "Áp cao làm không khí giáng xuống, dòng biển lạnh ngăn bốc hơi.",
    "explanation": "Dòng biển lạnh ven bờ kết hợp áp cao chí tuyến khiến hơi nước khó bốc lên ngưng tụ, tạo nên các hoang mạc khô hạn như A-ta-ca-ma, Na-míp."
  },
  {
    "id": "Geo10_W9_Q7",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Gió, mưa & ôn tập giữa học kì 1",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nguyên nhân chủ yếu làm cho gió mùa ở Nam Á và Đông Nam Á thay đổi hướng theo mùa là:",
    "options": [
      "Hoạt động phun trào của vành đai lửa Thái Bình Dương",
      "Sự nóng lên và lạnh đi không đều giữa lục địa và đại dương theo mùa",
      "Sự thay đổi độ dài ngày đêm tại đường Xích đạo",
      "Lực ma sát giữa gió đất và gió thung lũng ban đêm"
    ],
    "correctIndex": 1,
    "hint": "Mùa đông lục địa lạnh (áp cao), mùa hạ lục địa nóng (áp thấp).",
    "explanation": "Chênh lệch khí áp theo mùa giữa lục địa Á - Âu và các đại dương lân cận (Thái Bình Dương, Ấn Độ Dương) là nguyên nhân chính sinh ra gió mùa."
  },
  {
    "id": "Geo10_W9_Q8",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Gió, mưa & ôn tập giữa học kì 1",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Ôn tập giữa kì 1) Khi cùng nhìn một sườn núi, sườn đón gió ẩm sẽ có đặc điểm mưa như thế nào so với sườn khuất gió?",
    "options": [
      "Mưa nhiều hơn và độ ẩm không khí cao hơn",
      "Lượng mưa hai sườn hoàn toàn bằng nhau",
      "Sườn đón gió chỉ có sương muối không có mưa",
      "Mưa ít hơn và khô nóng hơn hẳn"
    ],
    "correctIndex": 0,
    "hint": "Không khí ẩm gặp núi bị đẩy lên cao, lạnh đi và ngưng tụ thành mưa.",
    "explanation": "Không khí ẩm gặp địa hình núi cao bị chặn lại, dâng lên làm nhiệt độ giảm nhanh và ngưng tụ tạo mưa lớn ở sườn đón gió."
  },
  {
    "id": "Geo10_W9_Q9",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Gió, mưa & ôn tập giữa học kì 1",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "hard",
    "question": "(Ôn tập giữa kì 1) Cặp kết nối nào dưới đây mô tả đúng hoàn toàn giữa hiện tượng và nguyên nhân sinh ra nó?",
    "options": [
      "Thung lũng sông hình chữ V — Hoạt động bồi tụ phù sa ở cửa biển",
      "Biên độ nhiệt lớn ở tâm lục địa — Do ảnh hưởng của dòng biển nóng",
      "Mùa trên Trái Đất — Trục nghiêng 66°33' không đổi phương khi quay quanh Mặt Trời",
      "Động đất và núi lửa — Gió mùa hoạt động mạnh vào mùa hạ"
    ],
    "correctIndex": 2,
    "hint": "Loại trừ ba đáp án ghép sai giữa tự nhiên và nguyên nhân.",
    "explanation": "Bốn mùa trên Trái Đất là hệ quả của chuyển động quanh Mặt Trời với trục nghiêng không đổi phương. Ba cặp còn lại đều sai nguyên nhân."
  },
  {
    "id": "Geo10_W9_Q10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Gió, mưa & ôn tập giữa học kì 1",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "hard",
    "question": "(Ôn tập giữa kì 1) Một luồng khí ẩm có nhiệt độ 28 °C ở chân núi sườn đón gió (độ cao 0 m). Khi vượt qua đỉnh núi cao 2 000 m, biết sườn đón gió lên cao 100 m giảm 0,6 °C, sườn khuất gió xuống 100 m tăng 1 °C. Nhiệt độ ở chân núi sườn khuất gió (độ cao 0 m) là:",
    "options": [
      "36 °C",
      "32 °C",
      "40 °C",
      "28 °C"
    ],
    "correctIndex": 0,
    "hint": "Đỉnh núi = 28 - (20 × 0,6) = 16 °C; xuống sườn khuất gió + (20 × 1) = +20 °C.",
    "explanation": "Lên đỉnh 2 000 m: nhiệt độ còn 28 - 12 = 16 °C. Xuống 2 000 m sườn khuất gió: 16 + 20 = 36 °C (hiệu ứng phơn nóng khô)."
  },
  {
    "id": "Geo10_W10_Q1",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thủy quyển & nước trên lục địa",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thủy quyển là lớp nước trên Trái Đất, bao gồm toàn bộ nước trong:",
    "options": [
      "Chỉ nước trong các đại dương và biển lớn",
      "Các biển, đại dương, nước trên lục địa và hơi nước trong khí quyển",
      "Chỉ nước sông, hồ và nước ngầm trên lục địa",
      "Chỉ phần băng tuyết vĩnh cửu ở hai cực"
    ],
    "correctIndex": 1,
    "hint": "Thủy quyển bao gồm nước ở cả ba trạng thái: lỏng, rắn và hơi.",
    "explanation": "Thủy quyển gồm toàn bộ nước ở biển và đại dương, nước trên lục địa (sông, hồ, đầm lầy, nước ngầm, băng tuyết) và hơi nước trong khí quyển."
  },
  {
    "id": "Geo10_W10_Q2",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thủy quyển & nước trên lục địa",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguồn nước nào chiếm tỉ lệ thể tích lớn nhất trong toàn bộ thủy quyển Trái Đất?",
    "options": [
      "Nước ngầm tầng sâu",
      "Nước biển và đại dương",
      "Nước sông và hồ nước ngọt",
      "Băng tuyết trên đỉnh núi cao"
    ],
    "correctIndex": 1,
    "hint": "Chiếm trên 97% tổng lượng nước toàn cầu.",
    "explanation": "Nước mặn ở các biển và đại dương chiếm hơn 97% tổng lượng nước trên Trái Đất; nước ngọt chỉ chiếm chưa tới 3%."
  },
  {
    "id": "Geo10_W10_Q3",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thủy quyển & nước trên lục địa",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phần lớn lượng nước ngọt trên Trái Đất hiện nay tồn tại ở dạng nào?",
    "options": [
      "Băng tuyết ở hai cực và trên các đỉnh núi cao",
      "Nước chảy trong các con sông lớn",
      "Nước tích tụ trong các hồ lục địa",
      "Hơi nước lơ lửng trong tầng đối lưu"
    ],
    "correctIndex": 0,
    "hint": "Lượng nước ngọt dễ khai thác trên sông hồ rất nhỏ so với dạng rắn này.",
    "explanation": "Trong tổng lượng nước ngọt ít ỏi của Trái Đất, phần lớn (khoảng 2/3) bị khóa trong băng hà ở hai cực và vùng núi cao."
  },
  {
    "id": "Geo10_W10_Q4",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thủy quyển & nước trên lục địa",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nhân tố nào giúp điều hòa chế độ nước sông tự nhiên tốt nhất, làm giảm nguy cơ lũ lụt đột ngột?",
    "options": [
      "Hồ, đầm tự nhiên và lớp phủ thực vật rừng",
      "Mặt đất bê tông hóa hoàn toàn ở đô thị",
      "Địa hình dốc đứng không có cây cối",
      "Chế độ mưa tập trung dữ dội trong 1 - 2 tháng"
    ],
    "correctIndex": 0,
    "hint": "Giữ nước vào mùa mưa và nhả nước từ từ vào mùa khô.",
    "explanation": "Hồ, đầm đóng vai trò như bể chứa điều tiết dòng chảy; rừng giúp thấm nước vào lòng đất, giảm tốc độ chảy tràn mùa lũ."
  },
  {
    "id": "Geo10_W10_Q5",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thủy quyển & nước trên lục địa",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao các sông ở vùng khí hậu nhiệt đới ẩm gió mùa (như Việt Nam) lại có chế độ nước phân hóa hai mùa rõ rệt?",
    "options": [
      "Nguồn cung cấp nước chủ yếu là nước mưa và mưa phân hóa theo mùa",
      "Mùa đông các sông đều đóng băng dày đặc",
      "Chế độ thủy triều chỉ hoạt động 6 tháng mỗi năm",
      "Băng tuyết trên đỉnh núi chỉ tan vào mùa đông"
    ],
    "correctIndex": 0,
    "hint": "Chế độ nước sông phản ánh sát chế độ mưa của khu vực.",
    "explanation": "Do nguồn cấp nước chính là mưa, mùa mưa sông nhiều nước (mùa lũ), mùa khô ít mưa nên mực nước hạ thấp (mùa cạn)."
  },
  {
    "id": "Geo10_W10_Q6",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thủy quyển & nước trên lục địa",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Các sông ở vùng ôn đới lạnh (như sông Ê-nít-xây, Lê-na ở Xi-bia) thường có lũ lớn vào mùa nào?",
    "options": [
      "Mùa khô không có nguồn nước cấp",
      "Giữa mùa đông khi nhiệt độ thấp nhất",
      "Mùa xuân khi băng tuyết tan",
      "Cuối mùa thu khi lá rụng"
    ],
    "correctIndex": 2,
    "hint": "Khi nhiệt độ tăng vượt 0 °C, tuyết và băng tích tụ cả mùa đông tan nhanh.",
    "explanation": "Vào mùa xuân, băng tuyết trên lưu vực tan ồ ạt đổ về sông làm mực nước dâng nhanh tạo nên lũ băng tuyết tan."
  },
  {
    "id": "Geo10_W10_Q7",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thủy quyển & nước trên lục địa",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Loại hồ nào có nguồn gốc hình thành từ khúc uốn của dòng sông bị tách rời khỏi dòng chính?",
    "options": [
      "Hồ kiến tạo",
      "Hồ miệng núi lửa",
      "Hồ băng hà",
      "Hồ móng ngựa (hồ vết tích)"
    ],
    "correctIndex": 3,
    "hint": "Quan sát hình dạng cong giống móng ngựa dọc đồng bằng sông.",
    "explanation": "Hồ móng ngựa hình thành do sông uốn khúc, khi dòng chảy cắt thẳng qua cổ khúc uốn sẽ để lại đoạn sông cũ bị bồi lấp hai đầu."
  },
  {
    "id": "Geo10_W10_Q8",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thủy quyển & nước trên lục địa",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Một trong những nguyên nhân trực tiếp làm cho độ cao tầng nước ngầm tại nhiều đồng bằng lớn bị suy giảm nhanh chóng là:",
    "options": [
      "Nhiệt độ tầng bình lưu giảm nhanh vào mùa đông",
      "Các dòng biển lạnh chảy xa bờ hơn",
      "Khai thác nước ngầm quá mức và giảm diện tích mặt đất thấm nước do bê tông hóa",
      "Lượng hơi nước trong đại dương tăng đột biến"
    ],
    "correctIndex": 2,
    "hint": "Cân bằng giữa lượng nước bổ cập và lượng bơm hút.",
    "explanation": "Bơm hút quá mức cùng việc mở rộng mặt phủ bê tông, mất rừng làm giảm khả năng thấm bổ sung nước ngầm, thậm chí gây sụt lún mặt đất."
  },
  {
    "id": "Geo10_W10_Q9",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thủy quyển & nước trên lục địa",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Điểm khác biệt chính giữa vòng tuần hoàn nhỏ và vòng tuần hoàn lớn của nước là:",
    "options": [
      "Vòng tuần hoàn nhỏ diễn ra nhờ nước ngầm sâu hàng kilômét",
      "Vòng tuần hoàn lớn chỉ gồm hai khâu là bốc hơi và ngưng tụ trên đại dương",
      "Vòng tuần hoàn lớn có sự tham gia vận chuyển hơi nước từ biển vào đất liền và dòng chảy từ lục địa ra biển",
      "Vòng tuần hoàn nhỏ chỉ diễn ra trên lục địa không có mặt biển"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt xem quá trình có đi qua lục địa hay không.",
    "explanation": "Vòng tuần hoàn nhỏ gồm bốc hơi - ngưng tụ - mưa trên biển. Vòng tuần hoàn lớn đưa ẩm vào lục địa gây mưa rồi chảy qua sông, ngầm về biển."
  },
  {
    "id": "Geo10_W10_Q10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thủy quyển & nước trên lục địa",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trên cùng một lưu vực sông, nếu xây dựng hồ thủy điện hoặc hồ chứa ở thượng lưu thì chế độ dòng chảy ở hạ lưu thường biến đổi như thế nào?",
    "options": [
      "Lưu lượng mùa lũ giảm bớt và lưu lượng mùa cạn tăng lên",
      "Nước sông hạ lưu chuyển thành nước mặn như nước biển",
      "Dòng chảy hạ lưu hoàn toàn ngừng chảy quanh năm",
      "Lưu lượng mùa lũ tăng vọt gấp đôi so với tự nhiên"
    ],
    "correctIndex": 0,
    "hint": "Chức năng tích nước mùa mưa và xả nước phát điện mùa khô của hồ chứa.",
    "explanation": "Hồ chứa giữ một phần nước lũ vào mùa mưa để hạn chế ngập lụt hạ lưu và xả nước vào mùa khô phục vụ phát điện, tưới tiêu."
  },
  {
    "id": "Geo10_W11_Q1",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nước biển và đại dương",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Độ muối trung bình của nước biển và đại dương trên Trái Đất khoảng bao nhiêu?",
    "options": [
      "75‰",
      "35‰",
      "5‰",
      "10‰"
    ],
    "correctIndex": 1,
    "hint": "Đọc là 35 phần nghìn (khoảng 35 g muối trong 1 lít nước biển).",
    "explanation": "Độ muối trung bình của đại dương thế giới là 35‰, thay đổi tùy theo tương quan giữa lượng bốc hơi, lượng mưa và nước sông đổ vào."
  },
  {
    "id": "Geo10_W11_Q2",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nước biển và đại dương",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên nhân chủ yếu gây ra sóng biển thông thường trên mặt đại dương là:",
    "options": [
      "Lực hút của Mặt Trăng và Mặt Trời",
      "Gió thổi trên mặt biển",
      "Sự chuyển động của các dòng sông ngầm",
      "Độ mặn không đều giữa các vĩ độ"
    ],
    "correctIndex": 1,
    "hint": "Gió càng mạnh và thổi càng lâu thì sóng càng cao.",
    "explanation": "Sóng biển thông thường được tạo thành do ma sát của gió tác động lên bề mặt nước biển."
  },
  {
    "id": "Geo10_W11_Q3",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nước biển và đại dương",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thủy triều trên Trái Đất hình thành chủ yếu do nguyên nhân nào?",
    "options": [
      "Động đất và núi lửa dưới đáy biển",
      "Lực hấp dẫn của Mặt Trăng và Mặt Trời tác động lên Trái Đất",
      "Hiện tượng tan băng ở Bắc Băng Dương",
      "Sức thổi mạnh của gió Tín phong quanh năm"
    ],
    "correctIndex": 1,
    "hint": "Hiện tượng nước biển dâng lên, hạ xuống có chu kì trong ngày và tháng.",
    "explanation": "Thủy triều sinh ra chủ yếu do lực hút của Mặt Trăng (và một phần từ Mặt Trời) kết hợp với lực li tâm do Trái Đất chuyển động."
  },
  {
    "id": "Geo10_W11_Q4",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nước biển và đại dương",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Dao động thủy triều lớn nhất (triều cường) xảy ra khi Mặt Trăng, Mặt Trời và Trái Đất nằm ở vị trí nào?",
    "options": [
      "Khi Trái Đất ở xa Mặt Trời nhất",
      "Mặt Trăng nằm ở phía sau Mặt Trời",
      "Tạo thành một góc vuông 90° (ngày trăng khuyết)",
      "Thẳng hàng với nhau (ngày trăng tròn và không trăng)"
    ],
    "correctIndex": 3,
    "hint": "Hai lực hấp dẫn cùng phương, cộng hưởng với nhau.",
    "explanation": "Vào ngày không trăng (Sóc) và trăng tròn (Vọng), Mặt Trời - Mặt Trăng - Trái Đất thẳng hàng làm lực hút cộng hưởng tạo triều cường lớn nhất."
  },
  {
    "id": "Geo10_W11_Q5",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nước biển và đại dương",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao vùng biển chí tuyến thường có độ muối cao hơn vùng biển Xích đạo?",
    "options": [
      "Vùng chí tuyến có nhiều sông lớn đổ ra nhất thế giới",
      "Vùng Xích đạo bị băng hà bao phủ một phần",
      "Vùng Xích đạo không nhận được ánh sáng Mặt Trời",
      "Vùng chí tuyến có lượng bốc hơi lớn hơn nhiều so với lượng mưa"
    ],
    "correctIndex": 3,
    "hint": "So sánh lượng mưa và lượng bốc hơi ở hai đai khí áp khác nhau.",
    "explanation": "Ở Xích đạo mưa rất nhiều và nhiều sông lớn đổ vào nên độ muối giảm (~34‰); ở chí tuyến áp cao ít mưa, bốc hơi mạnh nên độ muối cao nhất (~36-37‰)."
  },
  {
    "id": "Geo10_W11_Q6",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nước biển và đại dương",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Quy luật nào đúng về sự phân bố dòng biển nóng và dòng biển lạnh trên bề mặt đại dương?",
    "options": [
      "Tất cả các dòng biển trên Trái Đất đều chảy từ bắc xuống nam",
      "Dòng biển nóng thường xuất phát từ vùng Xích đạo chảy về hai cực; dòng biển lạnh chảy từ vĩ độ cao về Xích đạo",
      "Dòng biển lạnh luôn chảy về phía hai cực",
      "Dòng biển nóng chỉ tồn tại ở Bắc Băng Dương"
    ],
    "correctIndex": 1,
    "hint": "So sánh nhiệt độ vùng phát xuất với vùng mà dòng biển đi qua.",
    "explanation": "Dòng biển nóng chảy từ vĩ độ thấp (nóng) về vĩ độ cao (lạnh hơn); dòng biển lạnh xuất phát từ vĩ độ cao chảy về Xích đạo."
  },
  {
    "id": "Geo10_W11_Q7",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nước biển và đại dương",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Ảnh hưởng của dòng biển nóng đến khí hậu vùng ven bờ nơi nó chảy qua là:",
    "options": [
      "Ngăn cản hoàn toàn sự bốc hơi của nước biển",
      "Làm nhiệt độ không khí tăng lên và mưa nhiều hơn",
      "Gây đóng băng cảng biển suốt mùa hạ",
      "Làm nhiệt độ giảm mạnh và hình thành hoang mạc ven biển"
    ],
    "correctIndex": 1,
    "hint": "Liên hệ với khí hậu Tây Âu ấm ẩm nhờ dòng biển nóng Bắc Đại Tây Dương.",
    "explanation": "Dòng biển nóng làm không khí bên trên ấm và ẩm hơn, thúc đẩy đối lưu tạo mưa cho vùng ven bờ (ví dụ Tây Âu ấm hơn miền Đông Ca-na-đa cùng vĩ độ)."
  },
  {
    "id": "Geo10_W11_Q8",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nước biển và đại dương",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Những ngư trường đánh bắt hải sản lớn nhất thế giới thường hình thành ở khu vực nào trên đại dương?",
    "options": [
      "Nơi giao nhau giữa các dòng biển nóng và dòng biển lạnh",
      "Giữa tâm các vùng biển tĩnh lặng độ muối cao nhất",
      "Các khu vực rãnh đại dương sâu trên 10 000 m",
      "Vùng ven bờ chỉ có gió phơn khô nóng"
    ],
    "correctIndex": 0,
    "hint": "Nơi có dòng đối lưu giàu dinh dưỡng, sinh vật phù du phát triển mạnh.",
    "explanation": "Nơi dòng biển nóng và lạnh gặp nhau tạo điều kiện giàu ôxi, chất dinh dưỡng và sinh vật phù du, thu hút lượng lớn cá sinh sống."
  },
  {
    "id": "Geo10_W11_Q9",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nước biển và đại dương",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Nhiệt độ nước biển tầng mặt thay đổi theo vĩ độ theo xu hướng chung nào?",
    "options": [
      "Cao nhất ở vùng Xích đạo và giảm dần về hai cực",
      "Thấp nhất ở vùng Xích đạo và cao nhất ở vùng ôn đới",
      "Không thay đổi ở mọi vĩ độ do nước biển luân chuyển liên tục",
      "Chỉ nóng lên ở khu vực hai vòng cực"
    ],
    "correctIndex": 0,
    "hint": "Cũng phụ thuộc vào góc chiếu Mặt Trời giống như nhiệt độ không khí.",
    "explanation": "Nhiệt độ nước biển tầng mặt chủ yếu do bức xạ Mặt Trời quy định, nên giảm dần từ khoảng 27-28 °C ở Xích đạo xuống dưới 0 °C gần hai cực."
  },
  {
    "id": "Geo10_W11_Q10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Nước biển và đại dương",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi sóng thần tiến từ ngoài khơi sâu vào vùng bờ biển nông, đặc điểm của sóng thay đổi như thế nào?",
    "options": [
      "Tốc độ tăng gấp đôi còn chiều cao sóng xẹp xuống bằng phẳng",
      "Tốc độ truyền sóng giảm xuống nhưng chiều cao cột sóng tăng vọt",
      "Nước biển luôn rút ra xa và không bao giờ tràn vào bờ",
      "Sóng thần tự động tan biến ngay khi chạm thềm lục địa"
    ],
    "correctIndex": 1,
    "hint": "Năng lượng khối nước khổng lồ bị dồn nén khi đáy biển nông dần.",
    "explanation": "Ngoài khơi sóng thần rất nhanh (hàng trăm km/h) nhưng biên độ nhỏ; khi vào gần bờ nước nông, ma sát làm giảm tốc độ và đẩy cột nước dựng đứng rất cao."
  },
  {
    "id": "Geo10_W12_Q1",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đất trên Trái Đất & các nhân tố hình thành đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đất (thổ nhưỡng) là lớp vật chất tơi xốp ở bề mặt lục địa, có đặc trưng cơ bản nhất là:",
    "options": [
      "Độ dẫn điện cao",
      "Độ phì",
      "Độ cứng như đá bazan",
      "Nhiệt độ luôn dưới 0 °C"
    ],
    "correctIndex": 1,
    "hint": "Đặc tính giúp cung cấp nước, khí và chất dinh dưỡng cho thực vật sinh trưởng.",
    "explanation": "Độ phì là khả năng của đất cung cấp nước, nhiệt, khí và các chất dinh dưỡng cần thiết cho thực vật sinh trưởng và phát triển."
  },
  {
    "id": "Geo10_W12_Q2",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đất trên Trái Đất & các nhân tố hình thành đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân tố nào cung cấp nguồn vật chất vô cơ và quyết định thành phần khoáng vật ban đầu của đất?",
    "options": [
      "Thời gian",
      "Đá mẹ",
      "Khí hậu",
      "Sinh vật"
    ],
    "correctIndex": 1,
    "hint": "Lớp đá gốc nằm dưới đất bị phong hóa tạo thành.",
    "explanation": "Đá mẹ là nguồn gốc sinh ra thành phần vô cơ của đất, ảnh hưởng trực tiếp đến màu sắc, thành phần cơ giới và tính chất đất."
  },
  {
    "id": "Geo10_W12_Q3",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đất trên Trái Đất & các nhân tố hình thành đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân tố đóng vai trò chủ đạo trong việc tạo ra chất hữu cơ (mùn) cho đất là:",
    "options": [
      "Lực hấp dẫn của Mặt Trăng",
      "Địa hình sườn dốc",
      "Tầng ô-dôn trên cao",
      "Sinh vật (thực vật, động vật, vi sinh vật)"
    ],
    "correctIndex": 3,
    "hint": "Xác thực vật và động vật được vi sinh vật phân giải.",
    "explanation": "Sinh vật cung cấp chất hữu cơ (xác sinh vật) và vi sinh vật phân giải thành mùn, giữ vai trò quyết định đến độ phì của đất."
  },
  {
    "id": "Geo10_W12_Q4",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đất trên Trái Đất & các nhân tố hình thành đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khí hậu tác động trực tiếp đến quá trình hình thành đất chủ yếu thông qua hai yếu tố nào?",
    "options": [
      "Tốc độ gió bão và tia cực tím",
      "Nhiệt độ và độ ẩm (lượng mưa)",
      "Số giờ nắng ban đêm và sương mù",
      "Áp suất khí quyển và hướng gió"
    ],
    "correctIndex": 1,
    "hint": "Quyết định tốc độ phong hóa đá và phân giải chất hữu cơ.",
    "explanation": "Nhiệt độ và ẩm làm biến đổi đá gốc, quyết định cường độ rửa trôi, tích tụ khoáng chất và tốc độ phân hủy xác sinh vật."
  },
  {
    "id": "Geo10_W12_Q5",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đất trên Trái Đất & các nhân tố hình thành đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao ở vùng núi cao dốc đứng, tầng đất thường mỏng và dễ bị xói mòn hơn so với vùng đồng bằng?",
    "options": [
      "Đá mẹ ở vùng núi hoàn toàn không thể bị phong hóa",
      "Lượng mưa ở vùng núi luôn bằng 0",
      "Độ dốc lớn làm nước mưa chảy mạnh cuốn trôi đất mặt nhanh hơn tốc độ hình thành đất",
      "Không có sinh vật nào sinh sống trên vùng đồi núi"
    ],
    "correctIndex": 2,
    "hint": "Xét tác động của yếu tố địa hình đến dòng chảy mặt.",
    "explanation": "Địa hình dốc làm gia tăng tốc độ rửa trôi và xói mòn vật liệu phong hóa, khiến tầng đất trên sườn dốc thường mỏng hơn vùng bằng phẳng."
  },
  {
    "id": "Geo10_W12_Q6",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đất trên Trái Đất & các nhân tố hình thành đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Đất feralit màu đỏ vàng đặc trưng ở vùng nhiệt đới ẩm (như Việt Nam) có màu đỏ vàng là do:",
    "options": [
      "Giàu xác đá vôi trắng chưa bị phong hóa",
      "Được hình thành hoàn toàn từ băng tuyết đóng rắn",
      "Chứa tỉ lệ muối biển rất cao do triều cường",
      "Tích tụ nhiều ôxít sắt và ôxít nhôm khi các chất bazơ dễ tan bị rửa trôi"
    ],
    "correctIndex": 3,
    "hint": "Tên gọi 'feralit' xuất phát từ Fe (sắt) và Al (nhôm).",
    "explanation": "Trong điều kiện nhiệt đới ẩm mưa nhiều, quá trình phong hóa diễn ra mạnh, rửa trôi các chất bazơ dễ tan và tích tụ ôxít sắt (Fe), nhôm (Al) tạo màu đỏ vàng."
  },
  {
    "id": "Geo10_W12_Q7",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đất trên Trái Đất & các nhân tố hình thành đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vai trò của nhân tố thời gian đối với sự hình thành đất được thể hiện rõ nhất ở điểm nào?",
    "options": [
      "Thời gian càng dài đất càng biến thành dung nham núi lửa",
      "Đất hình thành xong trong vài ngày rồi biến mất",
      "Đất trẻ luôn có tầng đất dày hơn đất cổ",
      "Thời gian hình thành đất càng dài thì tầng đất càng dày và quá trình phong hóa càng hoàn thiện"
    ],
    "correctIndex": 3,
    "hint": "Đất cần hàng trăm đến hàng nghìn năm để phát triển.",
    "explanation": "Thời gian tác động của các nhân tố hình thành đất (tuổi đất) càng lâu thì mức độ phân hóa tầng đất càng rõ rệt và dày hơn."
  },
  {
    "id": "Geo10_W12_Q8",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đất trên Trái Đất & các nhân tố hình thành đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhân tố nào có thể tác động theo cả hai chiều hướng: cải tạo làm tăng độ phì đất hoặc gây suy thoái, xói mòn đất?",
    "options": [
      "Nhiệt độ trung bình năm",
      "Con người",
      "Đá mẹ",
      "Độ cao địa hình"
    ],
    "correctIndex": 1,
    "hint": "Nghĩ đến thâm canh, bón phân hữu cơ đối lập với chặt phá rừng và lạm dụng hóa chất.",
    "explanation": "Thông qua trồng rừng, bón phân hợp lí, làm thủy lợi, con người cải tạo đất; ngược lại phá rừng, lạm dụng hóa chất làm đất bạc màu, xói mòn."
  },
  {
    "id": "Geo10_W12_Q9",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đất trên Trái Đất & các nhân tố hình thành đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Vì sao đất vùng đài nguyên ở cận cực có tầng đất mỏng, nghèo mùn và bị đóng băng theo mùa?",
    "options": [
      "Độ dốc địa hình vượt quá 60 độ trên toàn vùng",
      "Do bị khai thác trồng lúa nước liên tục quanh năm",
      "Lượng mưa quá lớn gây rửa trôi toàn bộ mùn xuống biển",
      "Nhiệt độ quá thấp làm chậm cả quá trình phong hóa đá lẫn sự phân giải xác sinh vật"
    ],
    "correctIndex": 3,
    "hint": "Hoạt động vi sinh vật bị ức chế mạnh dưới nhiệt độ lạnh giá.",
    "explanation": "Khí hậu cận cực lạnh giá quanh năm khiến phong hóa yếu, sinh vật nghèo nàn và vi sinh vật hoạt động rất kém nên đất mỏng, nghèo dinh dưỡng."
  },
  {
    "id": "Geo10_W12_Q10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Đất trên Trái Đất & các nhân tố hình thành đất",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh đất ở vùng khí hậu nóng ẩm xích đạo với đất đen thảo nguyên ôn đới, vì sao đất đen thảo nguyên lại giàu mùn hơn?",
    "options": [
      "Ở thảo nguyên ôn đới, nhiệt độ vừa phải nên tốc độ phân giải không quá nhanh, giúp tích lũy mùn cao hơn vùng xích đạo nóng ẩm mưa nhiều",
      "Thảo nguyên ôn đới luôn có núi lửa phun trào mỗi năm",
      "Xích đạo không có vi sinh vật trong đất",
      "Vùng xích đạo hoàn toàn không có thực vật rụng lá"
    ],
    "correctIndex": 0,
    "hint": "Trong vùng xích đạo nóng ẩm, mùn vừa hình thành đã nhanh bị khoáng hóa và rửa trôi.",
    "explanation": "Ở thảo nguyên ôn đới, xác cỏ dồi dào, mùa đông lạnh làm chậm phân giải hoàn toàn và ít rửa trôi, giúp tích tụ tầng mùn dày tạo đất đen rất màu mỡ."
  },
  {
    "id": "Geo10_W13_Q1",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Sinh quyển & phân bố sinh vật trên Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sinh quyển là quyển chứa toàn bộ sinh vật sống trên Trái Đất, bao gồm:",
    "options": [
      "Thực vật, động vật và vi sinh vật phân bố trong phần dưới khí quyển, toàn bộ thủy quyển và phần trên thạch quyển",
      "Chỉ toàn bộ động vật sống trên mặt đất liền",
      "Toàn bộ tầng bình lưu và lớp Manti trên",
      "Chỉ thực vật rừng nhiệt đới và đồng bằng"
    ],
    "correctIndex": 0,
    "hint": "Sinh quyển không tồn tại độc lập mà giao thoa với các quyển khác.",
    "explanation": "Sinh quyển gồm toàn bộ khí quyển tầng đối lưu (đến khoảng giới hạn sự sống), toàn bộ thủy quyển và phần trên của thạch quyển (lớp đất, vỏ phong hóa)."
  },
  {
    "id": "Geo10_W13_Q2",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Sinh quyển & phân bố sinh vật trên Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân tố tự nhiên nào ảnh hưởng trực tiếp và quyết định nhất đến sự phát triển, phân bố của thực vật trên Trái Đất?",
    "options": [
      "Chiều cao của thủy triều ven biển",
      "Mật độ đường giao thông quốc gia",
      "Khí hậu (nhiệt độ, độ ẩm, ánh sáng)",
      "Độ dày của tầng đá bazan"
    ],
    "correctIndex": 2,
    "hint": "Thực vật quang hợp và trao đổi chất gắn chặt với nhiệt, ẩm và sáng.",
    "explanation": "Khí hậu thông qua nhiệt độ, nước/độ ẩm và ánh sáng quyết định trực tiếp loài thực vật nào có thể tồn tại và sinh trưởng ở mỗi vùng."
  },
  {
    "id": "Geo10_W13_Q3",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Sinh quyển & phân bố sinh vật trên Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cây ưa sáng (như phi lao, bạch đàn, gỗ tếch) thường phát triển thuận lợi nhất ở điều kiện nào?",
    "options": [
      "Sâu dưới đáy biển quá 1 000 m",
      "Nơi có ánh sáng mạnh, thoáng đãng",
      "Dưới đáy tán rừng rậm rạp quanh năm thiếu nắng",
      "Trong các hang động đá vôi tối hoàn toàn"
    ],
    "correctIndex": 1,
    "hint": "Phân biệt nhóm cây ưa sáng và nhóm cây chịu bóng.",
    "explanation": "Cây ưa sáng cần cường độ ánh sáng lớn để quang hợp hiệu quả, thường mọc nơi trống trải hoặc tầng tán cao của rừng."
  },
  {
    "id": "Geo10_W13_Q4",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Sinh quyển & phân bố sinh vật trên Trái Đất",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Thảm thực vật tự nhiên phát triển phong phú và đa dạng nhất thế giới thuộc đới nào?",
    "options": [
      "Đài nguyên cận cực",
      "Rừng mưa nhiệt đới (rừng xích đạo ẩm)",
      "Rừng lá kim phương bắc (taiga)",
      "Hoang mạc nhiệt đới"
    ],
    "correctIndex": 1,
    "hint": "Nơi hội tụ điều kiện nhiệt độ cao, ẩm ướt và ánh sáng dồi dào quanh năm.",
    "explanation": "Rừng mưa nhiệt đới có nhiệt - ẩm - ánh sáng dồi dào quanh năm, cấu trúc nhiều tầng tán và đa dạng sinh học cao nhất Trái Đất."
  },
  {
    "id": "Geo10_W13_Q5",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Sinh quyển & phân bố sinh vật trên Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao động vật thường phân bố phụ thuộc chặt chẽ vào sự phân bố của thực vật?",
    "options": [
      "Thực vật là nguồn thức ăn và nơi cư trú trực tiếp của nhiều loài động vật",
      "Thực vật tự di chuyển để kéo theo động vật đi cùng",
      "Động vật chỉ sống được dưới đất chứ không sống trên cây",
      "Động vật không chịu ảnh hưởng của nhiệt độ khí quyển"
    ],
    "correctIndex": 0,
    "hint": "Mối quan hệ thức ăn - nơi ở trong chuỗi sinh thái.",
    "explanation": "Thực vật là sinh vật sản xuất, tạo nguồn thức ăn cho động vật ăn cỏ (và gián tiếp cho động vật ăn thịt) cũng như môi trường trú ngụ."
  },
  {
    "id": "Geo10_W13_Q6",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Sinh quyển & phân bố sinh vật trên Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự thay đổi của thảm thực vật theo độ cao trên sườn núi (từ chân núi lên đỉnh núi) chủ yếu do nguyên nhân nào?",
    "options": [
      "Sự thay đổi múi giờ từ tây sang đông",
      "Tốc độ tự quay quanh trục giảm ở đỉnh núi",
      "Tác động trực tiếp của dòng biển nóng ngoài đại dương",
      "Sự thay đổi nhiệt độ và độ ẩm không khí theo độ cao địa hình"
    ],
    "correctIndex": 3,
    "hint": "Cứ lên cao 100 m nhiệt độ giảm khoảng 0,6 °C.",
    "explanation": "Độ cao làm thay đổi nhanh nhiệt độ, độ ẩm và đất, khiến các vành đai thực vật (rừng nhiệt đới -> cận nhiệt -> ôn đới -> cận cực) thay đổi theo độ cao."
  },
  {
    "id": "Geo10_W13_Q7",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Sinh quyển & phân bố sinh vật trên Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Đặc điểm thích nghi phổ biến của thực vật ở vùng hoang mạc khô nóng là:",
    "options": [
      "Có nhiều rễ chống cao để bám vào bãi bùn mặn",
      "Rụng lá hoàn toàn vào mùa mưa ẩm",
      "Lá rất rộng, bản mỏng, thân cao tới 40-50 m",
      "Lá biến thành gai, rễ đâm rất sâu hoặc lan rộng, thân mọng nước"
    ],
    "correctIndex": 3,
    "hint": "Nhằm hạn chế thoát hơi nước và hút tối đa lượng ẩm hiếm hoi.",
    "explanation": "Thực vật hoang mạc (như xương rồng) tiến hóa giảm diện tích thoát hơi nước (lá hóa gai), tích trữ nước trong thân và bộ rễ phát triển mạnh."
  },
  {
    "id": "Geo10_W13_Q8",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Sinh quyển & phân bố sinh vật trên Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Con người có thể làm mở rộng phạm vi phân bố của nhiều loài cây trồng, vật nuôi nhờ vào hoạt động nào?",
    "options": [
      "Khai thác cạn kiệt nguồn nước ngầm tầng sâu",
      "Đốt phá rừng tự nhiên để tăng hiệu ứng nhà kính",
      "Xả rác thải công nghiệp trực tiếp ra sông ngòi",
      "Lai tạo giống thích nghi tốt, xây dựng thủy lợi, nhà kính và di thực giống"
    ],
    "correctIndex": 3,
    "hint": "Liên hệ đến việc đưa cây cao su, cà phê hay cừu đi trồng, nuôi ở nhiều châu lục.",
    "explanation": "Thông qua chọn tạo giống, cải tạo đất, tưới tiêu và ứng dụng công nghệ nông nghiệp, con người đã mở rộng phân bố nhiều giống cây trồng, vật nuôi."
  },
  {
    "id": "Geo10_W13_Q9",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Sinh quyển & phân bố sinh vật trên Trái Đất",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Nhân tố đất ảnh hưởng đến sự phân bố sinh vật thông qua đặc tính nào là chủ yếu?",
    "options": [
      "Độ pH, thành phần khoáng chất, độ ẩm, độ thoáng khí và độ phì",
      "Vận tốc gió ở tầng bình lưu",
      "Tọa độ kinh tuyến của khu vực đó",
      "Tốc độ chuyển động của mảng kiến tạo bên dưới"
    ],
    "correctIndex": 0,
    "hint": "Mỗi loài cây như rừng ngập mặn hay cây chè đều ưa loại đất riêng.",
    "explanation": "Các tính chất lí, hóa, sinh của đất (như đất mặn, đất chua, đất feralit, đất phù sa) quyết định nhóm thực vật đặc trưng phát triển."
  },
  {
    "id": "Geo10_W13_Q10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Sinh quyển & phân bố sinh vật trên Trái Đất",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tại sao ở cùng một độ cao địa hình trên dãy núi lớn, thảm thực vật ở sườn đón gió ẩm và sườn khuất gió lại khác nhau rõ rệt?",
    "options": [
      "Sườn đón gió mưa nhiều nên thảm thực vật rậm rạp, sườn khuất gió khô nên thực vật nghèo nàn hơn",
      "Sườn đón gió không nhận được ánh sáng Mặt Trời quanh năm",
      "Do độ cao giữa chân núi hai sườn chênh nhau hàng chục kilômét",
      "Sườn khuất gió luôn có băng tuyết vĩnh cửu từ chân núi lên đỉnh"
    ],
    "correctIndex": 0,
    "hint": "Kết nối ảnh hưởng của địa hình đến lượng mưa và sinh vật.",
    "explanation": "Hướng sườn quyết định mức độ đón nắng và đón gió ẩm; sườn đón gió ẩm thường có vành đai thực vật phát triển mạnh và hạ thấp hơn so với sườn khô."
  },
  {
    "id": "Geo10_W14_Q1",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Lớp vỏ địa lí (lớp vỏ cảnh quan) của Trái Đất được hình thành ở nơi nào?",
    "options": [
      "Chỉ ở tầng bình lưu và tầng nhiệt của khí quyển",
      "Chỉ ở vùng đáy đại dương sâu trên 4 000 m",
      "Nơi tiếp xúc và xâm nhập lẫn nhau của khí quyển, thạch quyển, thủy quyển và sinh quyển",
      "Bên trong nhân ngoài nóng chảy của Trái Đất"
    ],
    "correctIndex": 2,
    "hint": "Độ dày khoảng 30 - 35 km bao quanh bề mặt hành tinh.",
    "explanation": "Lớp vỏ địa lí là lớp vỏ của Trái Đất tại đó các quyển bộ phận (khí quyển, thạch quyển, thủy quyển, thổ nhưỡng, sinh quyển) xâm nhập và tác động lẫn nhau."
  },
  {
    "id": "Geo10_W14_Q2",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí là quy luật về:",
    "options": [
      "Mối quan hệ quy định lẫn nhau giữa các thành phần và bộ phận của lớp vỏ địa lí",
      "Sự lặp lại hoàn toàn giống nhau ở mọi lục địa",
      "Sự thay đổi khí hậu chỉ theo hướng từ tây sang đông",
      "Sự tách rời độc lập giữa đất, khí hậu và sinh vật"
    ],
    "correctIndex": 0,
    "hint": "Thay đổi một thành phần sẽ kéo theo sự thay đổi của các thành phần còn lại.",
    "explanation": "Mọi thành phần của lớp vỏ địa lí đều liên hệ mật thiết; khi một thành phần biến đổi sẽ kéo theo sự biến đổi dây chuyền của toàn hệ thống."
  },
  {
    "id": "Geo10_W14_Q3",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên nhân tạo nên quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí là:",
    "options": [
      "Do quỹ đạo Mặt Trăng quanh Trái Đất có hình elip",
      "Chỉ do hoạt động của con người diễn ra trong vài thế kỉ gần đây",
      "Do độ mặn nước biển giữ nguyên ở mức 35‰",
      "Tất cả các thành phần của lớp vỏ địa lí đều đồng thời chịu tác động trực tiếp hoặc gián tiếp của nội lực và ngoại lực"
    ],
    "correctIndex": 3,
    "hint": "Chúng cùng tồn tại trong một không gian thống nhất và trao đổi vật chất, năng lượng.",
    "explanation": "Các quyển bộ phận cùng nằm trong lớp vỏ địa lí, trao đổi vật chất - năng lượng liên tục và chịu tác động chung của nội lực và ngoại lực."
  },
  {
    "id": "Geo10_W14_Q4",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ví dụ nào sau đây thể hiện rõ nhất quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí?",
    "options": [
      "Thành phố mở rộng đường giao thông nội thị thêm 2 km",
      "Khoảng cách từ Trái Đất đến Mặt Trời thay đổi nhẹ giữa mùa đông và mùa hạ",
      "Phá rừng đầu nguồn dẫn tới xói mòn đất, lũ lụt hạ lưu gia tăng và suy giảm đa dạng sinh học",
      "Tỉ lệ dân số thành thị tăng nhanh ở các nước đang phát triển"
    ],
    "correctIndex": 2,
    "hint": "Chọn chuỗi hệ quả liên hoàn giữa các thành phần tự nhiên.",
    "explanation": "Mất rừng (sinh vật) -> đất xói mòn (thổ nhưỡng) -> dòng chảy thay đổi gây lũ quét, hạn hán (thủy văn) -> biến đổi vi khí hậu, thể hiện tính thống nhất."
  },
  {
    "id": "Geo10_W14_Q5",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Ý nghĩa thực tiễn quan trọng nhất của quy luật thống nhất và hoàn chỉnh khi con người khai thác tự nhiên là:",
    "options": [
      "Không bao giờ cần đánh giá tác động môi trường trước khi xây đập thủy điện",
      "Tự nhiên có thể tự phục hồi nguyên trạng ngay lập tức dù bị phá hủy hoàn toàn",
      "Chỉ cần quan tâm tới lợi ích kinh tế trước mắt của một ngành duy nhất",
      "Phải nghiên cứu kĩ lưỡng và toàn diện điều kiện địa lí của lãnh thổ để tránh hậu quả dây chuyền ngoài ý muốn"
    ],
    "correctIndex": 3,
    "hint": "Phòng ngừa biến đổi tiêu cực trước khi tác động vào một mắt xích tự nhiên.",
    "explanation": "Hiểu rõ quy luật này giúp con người thận trọng, dự báo trước hệ lụy dây chuyền khi tác động vào bất kì thành phần tự nhiên nào."
  },
  {
    "id": "Geo10_W14_Q6",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi lượng khí CO2 trong khí quyển tăng cao gây biến đổi khí hậu (nóng lên toàn cầu), hệ quả dây chuyền nào thể hiện đúng quy luật thống nhất và hoàn chỉnh?",
    "options": [
      "Lực hấp dẫn Trái Đất yếu đi -> mất hoàn toàn thủy triều",
      "Tốc độ tự quay Trái Đất tăng nhanh -> một ngày chỉ còn 12 giờ",
      "Băng ở hai cực tan nhanh hơn -> mực nước biển dâng -> ngập lụt vùng đất thấp ven biển và thay đổi hệ sinh thái",
      "Băng ở hai cực dày thêm -> mực nước biển hạ thấp -> hình thành cầu đất liền giữa các châu lục"
    ],
    "correctIndex": 2,
    "hint": "Chuỗi biến đổi giữa khí quyển -> thủy quyển -> địa hình bờ biển -> sinh quyển.",
    "explanation": "Khí quyển nóng lên làm băng tan, nước biển dâng, nhiễm mặn vùng cửa sông và làm xáo trộn nhiều hệ sinh thái ven biển."
  },
  {
    "id": "Geo10_W14_Q7",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao việc chuyển hướng dòng chảy các con sông lớn để tưới cho vùng khô hạn nếu thiếu tính toán lại có thể gây suy thoái môi trường nghiêm trọng (như trường hợp Biển A-ran)?",
    "options": [
      "Làm hụt nguồn cấp nước cho hồ/biển nội địa, gây cạn kiệt, tăng độ mặn, bão muối và phá hủy hệ sinh thái",
      "Tạo ra các dãy núi uốn nếp cao đột ngột giữa đồng bằng",
      "Làm lượng mưa ở hoang mạc tăng gấp mười lần mỗi ngày",
      "Gây đóng băng ngay lập tức các con sông vùng nhiệt đới"
    ],
    "correctIndex": 0,
    "hint": "Biến đổi thành phần thủy văn kéo theo đất, khí hậu và sinh vật thay đổi.",
    "explanation": "Việc chặn và chuyển dòng sông đổ vào Biển A-ran làm biển thu hẹp mạnh, muối phơi khô phát tán theo gió gây sa mạc hóa và suy giảm sinh vật."
  },
  {
    "id": "Geo10_W14_Q8",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Mối quan hệ giữa khí hậu và địa hình thể hiện tính thống nhất ở điểm nào?",
    "options": [
      "Địa hình và khí hậu hoàn toàn không có sự tác động qua lại",
      "Khí hậu chỉ ảnh hưởng đến đá bazan còn địa hình chỉ chịu ảnh hưởng của nước biển",
      "Địa hình ảnh hưởng tới lượng mưa và nhiệt độ; ngược lại khí hậu chi phối quá trình phong hóa, bóc mòn địa hình",
      "Chỉ địa hình tác động đến khí hậu, còn khí hậu không làm biến đổi địa hình"
    ],
    "correctIndex": 2,
    "hint": "Tác động hai chiều là bản chất của tính thống nhất.",
    "explanation": "Hai thành phần luôn tác động qua lại: núi cao chặn gió ẩm gây mưa không đều; mưa, gió, nhiệt độ lại phong hóa và xâm thực làm thay đổi hình dạng núi."
  },
  {
    "id": "Geo10_W14_Q9",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Ở Việt Nam, việc xây dựng liên tiếp nhiều hồ thủy điện nhỏ và mất rừng phòng hộ có thể gây ra hệ lụy tổng hợp nào cho vùng hạ lưu?",
    "options": [
      "Thay đổi chế độ bùn cát phù sa, tăng nguy cơ sạt lở bờ sông - bờ biển và ngập lụt bất thường khi xả lũ",
      "Khiến biên độ nhiệt độ năm giảm xuống bằng 0 °C",
      "Làm tăng độ phì đất bãi bồi và xóa bỏ hoàn toàn thiên tai hạn hán",
      "Ngăn cản hoàn toàn gió mùa Đông Bắc thổi vào miền Bắc"
    ],
    "correctIndex": 0,
    "hint": "Phù sa bị giữ lại sau đập hồ chứa sẽ làm thiếu hụt vật liệu bồi tụ hạ lưu.",
    "explanation": "Hồ chứa giữ bùn cát phù sa làm hạ lưu thiếu vật liệu bồi tụ dẫn tới xói lở bờ, đồng thời điều tiết kém có thể làm trầm trọng hơn tình trạng lũ hoặc khô hạn."
  },
  {
    "id": "Geo10_W14_Q10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So với 'lớp vỏ Trái Đất', khái niệm 'lớp vỏ địa lí' có điểm khác biệt cơ bản nào?",
    "options": [
      "Lớp vỏ địa lí gồm cả phần thấp của khí quyển, toàn bộ thủy quyển, sinh quyển và phần trên của thạch quyển",
      "Lớp vỏ địa lí chỉ tồn tại trên các lục địa mà không có trên đại dương",
      "Lớp vỏ địa lí dày hơn nhiều và kéo sâu tới tận tâm Trái Đất",
      "Lớp vỏ địa lí chỉ gồm tầng đá granit và đá bazan không có nước hay không khí"
    ],
    "correctIndex": 0,
    "hint": "Vỏ Trái Đất chỉ là cấu tạo đá rắn của địa chất.",
    "explanation": "Vỏ Trái Đất thuần túy là lớp đá rắn ngoài cùng; lớp vỏ địa lí là không gian tương tác tổng hợp của khí quyển, thủy quyển, thạch quyển và sinh quyển."
  },
  {
    "id": "Geo10_W15_Q1",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật địa đới của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quy luật địa đới là sự thay đổi có quy luật của các thành phần địa lí và cảnh quan địa lí theo chiều nào?",
    "options": [
      "Theo khoảng cách từ trung tâm đô thị ra ngoại ô",
      "Theo vĩ độ (từ Xích đạo về hai cực)",
      "Theo độ cao địa hình trên sườn núi",
      "Theo kinh độ (từ đông sang tây)"
    ],
    "correctIndex": 1,
    "hint": "Từ khóa 'đới' gắn với vòng đai nhiệt và vĩ độ.",
    "explanation": "Quy luật địa đới biểu hiện qua sự thay đổi của các thành phần tự nhiên theo vĩ độ, từ Xích đạo về hai cực."
  },
  {
    "id": "Geo10_W15_Q2",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật địa đới của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên nhân gốc rễ sinh ra quy luật địa đới trên Trái Đất là do:",
    "options": [
      "Sự phân bố xen kẽ giữa lục địa và đại dương theo kinh tuyến",
      "Quá trình nâng lên và hạ xuống của các dãy núi trẻ",
      "Hoạt động khai thác khoáng sản của con người",
      "Dạng hình cầu của Trái Đất và bức xạ Mặt Trời giảm dần từ Xích đạo về hai cực"
    ],
    "correctIndex": 3,
    "hint": "Góc chiếu tia sáng Mặt Trời thay đổi theo vĩ độ.",
    "explanation": "Trái Đất hình cầu làm góc nhập xạ giảm dần từ Xích đạo về cực, khiến lượng bức xạ Mặt Trời giảm theo vĩ độ và sinh ra quy luật địa đới."
  },
  {
    "id": "Geo10_W15_Q3",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật địa đới của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trên bề mặt Trái Đất có bao nhiêu vòng đai nhiệt (tính cả ở hai bán cầu)?",
    "options": [
      "3 vòng đai nhiệt",
      "7 vòng đai nhiệt",
      "5 vòng đai nhiệt",
      "9 vòng đai nhiệt"
    ],
    "correctIndex": 1,
    "hint": "1 nóng, 2 ôn hòa, 2 lạnh và 2 băng giá vĩnh cửu.",
    "explanation": "Bao gồm: vòng đai nóng (1), hai vòng đai ôn hòa (2), hai vòng đai lạnh (2) và hai vòng đai băng giá vĩnh cửu (2)."
  },
  {
    "id": "Geo10_W15_Q4",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật địa đới của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Biểu hiện nào sau đây thuộc quy luật địa đới?",
    "options": [
      "Sự khác biệt giữa đồng bằng phù sa ven sông và cao nguyên bazan",
      "Sự thay đổi thảm thực vật từ chân núi lên đỉnh Phan-xi-păng",
      "Sự phân bố xen kẽ của 7 đai khí áp và 6 đới gió chính từ Xích đạo về cực",
      "Sự chuyển tiếp từ rừng lá rộng ven biển vào thảo nguyên trong nội địa"
    ],
    "correctIndex": 2,
    "hint": "Chọn hiện tượng xếp thành các đai vòng theo vĩ độ.",
    "explanation": "Các đai khí áp, đới gió, vòng đai nhiệt, đới khí hậu, đới đất và đới thực vật thay đổi theo vĩ độ đều là biểu hiện của quy luật địa đới."
  },
  {
    "id": "Geo10_W15_Q5",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật địa đới của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Theo thứ tự từ Xích đạo về hai cực, các đới khí hậu lớn trên mỗi bán cầu xếp lần lượt là:",
    "options": [
      "Nhiệt đới -> cực -> ôn đới -> xích đạo",
      "Xích đạo -> cận xích đạo -> nhiệt đới -> cận nhiệt -> ôn đới -> cận cực -> cực",
      "Cực -> nhiệt đới -> xích đạo -> ôn đới",
      "Ôn đới -> cận nhiệt -> xích đạo -> cực"
    ],
    "correctIndex": 1,
    "hint": "Di chuyển từ vĩ độ 0° lên tới vĩ độ 90°.",
    "explanation": "Hệ thống các đới khí hậu đối xứng qua Xích đạo gồm: xích đạo, cận xích đạo, nhiệt đới, cận nhiệt, ôn đới, cận cực và cực."
  },
  {
    "id": "Geo10_W15_Q6",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật địa đới của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Kiểu thảm thực vật rừng lá kim (taiga) và đất pốt-dôn phân bố đặc trưng ở đới khí hậu nào?",
    "options": [
      "Đới hoang mạc nhiệt đới",
      "Đới xích đạo nóng ẩm",
      "Đới ôn đới lạnh (ôn đới lục địa phía bắc)",
      "Đới băng giá vĩnh cửu quanh cực"
    ],
    "correctIndex": 2,
    "hint": "Phổ biến rộng lớn ở Ca-na-đa, Bắc Âu và Liên bang Nga.",
    "explanation": "Rừng lá kim và đất pốt-dôn hình thành ở vùng vĩ độ cao của đới ôn đới có mùa đông lạnh, tuyết rơi nhiều."
  },
  {
    "id": "Geo10_W15_Q7",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật địa đới của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Ranh giới giữa các vòng đai nhiệt trên thực tế thường được xác định dựa vào tiêu chí nào?",
    "options": [
      "Các đường kinh tuyến chẵn cách nhau 15°",
      "Biên giới hành chính giữa các quốc gia",
      "Đường bờ biển của các lục địa lớn",
      "Các đường đẳng nhiệt trung bình năm (như 20 °C, 10 °C, 0 °C)"
    ],
    "correctIndex": 3,
    "hint": "Ranh giới nhiệt thực tế hơi uốn lượn chứ không trùng khít vĩ tuyến.",
    "explanation": "Các vòng đai nhiệt dựa vào các đường đẳng nhiệt năm (đường 20 °C giới hạn vòng đai nóng, 10 °C và 0 °C phân tách ôn hòa, lạnh và băng giá)."
  },
  {
    "id": "Geo10_W15_Q8",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật địa đới của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ Xích đạo đi về phía cực Bắc, nhóm các đới đất chính lần lượt gặp (trong điều kiện điển hình) là:",
    "options": [
      "Đất đỏ vàng xích đạo/feralit -> đất đỏ nâu cận nhiệt -> đất nâu, xám/đen ôn đới -> đất pốt-dôn -> đất đài nguyên",
      "Đất đài nguyên -> đất feralit -> đất đen ôn đới -> đất băng giá",
      "Đất băng tuyết -> đất xám hoang mạc -> đất đỏ vàng xích đạo",
      "Đất đen thảo nguyên -> đất đỏ vàng xích đạo -> đất pốt-dôn"
    ],
    "correctIndex": 0,
    "hint": "Đất thay đổi tương ứng theo khí hậu và thảm thực vật từ thấp lên cao.",
    "explanation": "Phân bố các nhóm đất chính tuân thủ chặt chẽ quy luật địa đới, phản ánh sự thay đổi nhiệt, ẩm và thực vật theo vĩ độ."
  },
  {
    "id": "Geo10_W15_Q9",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật địa đới của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Tại sao ở lục địa Ô-xtrây-li-a và châu Phi, các vòng đai khí hậu và thảm thực vật có tính đối xứng khá rõ qua Xích đạo?",
    "options": [
      "Cả hai lục địa đều không có sông ngòi lớn",
      "Ở đó không tồn tại bất kì dãy núi nào cao quá 100 m",
      "Hai lục địa đều nằm hoàn toàn ở bán cầu Nam",
      "Vĩ độ kéo dài đều về cả hai bán cầu và nằm trong phạm vi chịu tác động của các đai khí áp địa đới"
    ],
    "correctIndex": 3,
    "hint": "Quan sát đường Xích đạo cắt qua giữa châu Phi.",
    "explanation": "Châu Phi nằm cân đối hai bên đường Xích đạo nên biểu hiện quy luật địa đới đối xứng rất rõ từ rừng xích đạo đến xavan, hoang mạc và cận nhiệt Địa Trung Hải."
  },
  {
    "id": "Geo10_W15_Q10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật địa đới của lớp vỏ địa lí",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao các đai đất và thảm thực vật thực tế trên bản đồ thế giới không nằm thẳng tắp song song theo đường vĩ tuyến?",
    "options": [
      "Do trục Trái Đất thay đổi góc nghiêng ngẫu nhiên mỗi năm",
      "Do chịu tác động lồng ghép của quy luật phi địa đới (phân bố lục địa - đại dương, địa hình núi, dòng biển)",
      "Do quy luật địa đới chỉ đúng trên biển chứ không đúng trên đất liền",
      "Do sai số khi vẽ đường kinh tuyến gốc ở Luân Đôn"
    ],
    "correctIndex": 1,
    "hint": "Địa đới và phi địa đới luôn diễn ra đồng thời và giao thoa.",
    "explanation": "Trên thực tế, quy luật phi địa đới (địa ô và đai cao) cùng dòng biển và gió mùa làm uốn cong hoặc gián đoạn các vành đai địa đới."
  },
  {
    "id": "Geo10_W16_Q1",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phi địa đới (đai cao và địa ô)",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quy luật phi địa đới bao gồm hai quy luật thành phần nào?",
    "options": [
      "Quy luật uốn nếp và quy luật đứt gãy",
      "Quy luật thống nhất và quy luật biến đổi khí hậu",
      "Quy luật địa đới và quy luật thủy triều",
      "Quy luật đai cao và quy luật địa ô"
    ],
    "correctIndex": 3,
    "hint": "Một theo độ cao địa hình, một theo kinh độ (gần biển hay sâu trong lục địa).",
    "explanation": "Quy luật phi địa đới là sự phân bố không phụ thuộc tính chất địa đới, gồm hai quy luật: quy luật đai cao và quy luật địa ô."
  },
  {
    "id": "Geo10_W16_Q2",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phi địa đới (đai cao và địa ô)",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên nhân chủ yếu sinh ra quy luật đai cao là:",
    "options": [
      "Sự khác biệt về độ muối giữa các đại dương",
      "Sự chuyển động biểu kiến của Mặt Trời giữa hai chí tuyến",
      "Sự phân bố xen kẽ giữa lục địa và đại dương theo vĩ tuyến",
      "Sự giảm nhanh nhiệt độ và thay đổi độ ẩm, lượng mưa theo độ cao địa hình"
    ],
    "correctIndex": 3,
    "hint": "Liên quan trực tiếp tới các dãy núi cao.",
    "explanation": "Càng lên cao nhiệt độ không khí giảm, độ ẩm và lượng mưa thay đổi dẫn đến hình thành các vành đai đất và thực vật nối tiếp nhau theo độ cao."
  },
  {
    "id": "Geo10_W16_Q3",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phi địa đới (đai cao và địa ô)",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Quy luật địa ô là sự thay đổi có quy luật của các thành phần tự nhiên và cảnh quan địa lí theo chiều nào?",
    "options": [
      "Theo vĩ độ (từ Xích đạo về cực)",
      "Theo độ cao (từ chân núi lên đỉnh núi)",
      "Theo thời gian giữa ban ngày và ban đêm",
      "Theo kinh độ (từ ven biển vào sâu trong lục địa)"
    ],
    "correctIndex": 3,
    "hint": "Nguyên nhân từ sự phân bố lục địa - đại dương.",
    "explanation": "Quy luật địa ô phản ánh sự biến đổi thiên nhiên theo kinh độ do ảnh hưởng của khoảng cách tới biển và các dãy núi chạy theo hướng kinh tuyến."
  },
  {
    "id": "Geo10_W16_Q4",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phi địa đới (đai cao và địa ô)",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nguồn năng lượng chính sinh ra quy luật phi địa đới trên Trái Đất là:",
    "options": [
      "Lượng bức xạ Mặt Trời thay đổi theo vĩ độ",
      "Lực hấp dẫn giữa Mặt Trời và các hành tinh",
      "Năng lượng bên trong Trái Đất (nội lực tạo nên lục địa, đại dương và núi cao)",
      "Ánh sáng phản xạ từ Mặt Trăng"
    ],
    "correctIndex": 2,
    "hint": "Đối lập với nguyên nhân bức xạ Mặt Trời của quy luật địa đới.",
    "explanation": "Quy luật phi địa đới có nguồn gốc chủ yếu từ nội lực, tạo nên sự phân chia lục địa - đại dương và các đai núi cao."
  },
  {
    "id": "Geo10_W16_Q5",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phi địa đới (đai cao và địa ô)",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở lục địa Á - Âu (khu vực ôn đới), đi từ bờ Đại Tây Dương vào sâu trung tâm lục địa, kiểu thảm thực vật thay đổi như thế nào?",
    "options": [
      "Hoang mạc -> rừng lá rộng -> đài nguyên -> rừng mưa nhiệt đới",
      "Rừng lá rộng -> rừng hỗn hợp -> thảo nguyên -> bán hoang mạc và hoang mạc",
      "Chỉ có duy nhất rừng ngập mặn kéo dài suốt lục địa",
      "Rừng lá kim -> băng vĩnh cửu -> rừng rậm nhiệt đới"
    ],
    "correctIndex": 1,
    "hint": "Càng xa biển, khí hậu càng khô hạn dần.",
    "explanation": "Càng vào sâu lục địa, độ ẩm không khí giảm mạnh theo quy luật địa ô nên cảnh quan chuyển từ rừng sang thảo nguyên và hoang mạc lục địa."
  },
  {
    "id": "Geo10_W16_Q6",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phi địa đới (đai cao và địa ô)",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Dãy núi nào ở Nam Mỹ tạo nên sự đối lập rõ rệt giữa sườn tây khô hạn và sườn đông ẩm ướt, thể hiện tác động mạnh mẽ của hướng núi đến quy luật địa ô?",
    "options": [
      "Dãy U-ran",
      "Dãy Hi-ma-lay-a",
      "Dãy An-đét",
      "Dãy An-pơ"
    ],
    "correctIndex": 2,
    "hint": "Dãy núi dài chạy theo hướng bắc - nam dọc bờ tây Nam Mỹ.",
    "explanation": "Dãy An-đét chạy theo hướng kinh tuyến ngăn gió ẩm từ đại dương, tạo nên sự phân hóa khí hậu và cảnh quan sâu sắc giữa hai sườn đông - tây."
  },
  {
    "id": "Geo10_W16_Q7",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phi địa đới (đai cao và địa ô)",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao một ngọn núi cao nằm ngay ở vùng Xích đạo vẫn có thể có đai băng tuyết vĩnh cửu trên đỉnh?",
    "options": [
      "Do quy luật đai cao làm nhiệt độ giảm nhanh theo độ cao (cứ lên 100 m giảm ~0,6 °C)",
      "Do ánh sáng Mặt Trời không thể chiếu tới đỉnh núi cao",
      "Do ảnh hưởng của dòng biển lạnh sâu dưới lòng đất",
      "Do vùng Xích đạo có gió Đông cực thổi quanh năm"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ đỉnh Ki-li-man-gia-rô (châu Phi) nằm gần Xích đạo nhưng đỉnh có tuyết.",
    "explanation": "Nhiệt độ giảm nhanh theo độ cao giúp đỉnh các núi cao trên 5 000 m ở gần Xích đạo vẫn duy trì nhiệt độ dưới 0 °C quanh năm."
  },
  {
    "id": "Geo10_W16_Q8",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phi địa đới (đai cao và địa ô)",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở sườn núi cao có đai rừng phát triển mạnh nhất (đai cây gỗ), sau đó lên cao hơn sẽ xuất hiện kiểu thảm thực vật nào trước khi chạm băng tuyết?",
    "options": [
      "Rừng ngập mặn ven biển",
      "Xavan nhiệt đới nóng khô",
      "Rừng mưa nhiệt đới nhiều tầng",
      "Đồng cỏ núi cao và cây bụi lùn"
    ],
    "correctIndex": 3,
    "hint": "Nhiệt độ thấp và gió mạnh khiến cây thân gỗ không thể phát triển.",
    "explanation": "Trên ngưỡng rừng ở núi cao là vành đai cây bụi, đồng cỏ núi cao, sau đó tới đá trơ và băng tuyết vĩnh cửu."
  },
  {
    "id": "Geo10_W16_Q9",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phi địa đới (đai cao và địa ô)",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Điểm giống nhau trong sự sắp xếp các vành đai thực vật của quy luật đai cao và quy luật địa đới là:",
    "options": [
      "Cả hai đều chỉ thay đổi theo hướng từ đông sang tây",
      "Cả hai đều làm cho nhiệt độ tăng nhanh lên cao hơn",
      "Trình tự chuyển biến các đới thực vật theo độ cao gần giống trình tự theo vĩ độ từ Xích đạo về cực",
      "Đều chỉ xuất hiện ở các hoang mạc khô nóng"
    ],
    "correctIndex": 2,
    "hint": "Vì ở cả hai quy luật, nhiệt độ đều có xu hướng giảm dần.",
    "explanation": "Càng lên cao hay càng lên vĩ độ cao nhiệt độ đều giảm dần, do đó thứ tự vành đai thực vật từ chân núi lên đỉnh gần tương đồng từ Xích đạo về cực."
  },
  {
    "id": "Geo10_W16_Q10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Quy luật phi địa đới (đai cao và địa ô)",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao một ngọn núi cao ở Việt Nam lại không thể có đầy đủ các vành đai giống như dãy Hi-ma-lay-a?",
    "options": [
      "Nước ta không có gió mùa nên không có mưa trên núi",
      "Độ cao tuyệt đối các đỉnh núi nước ta thấp hơn (cao nhất 3 143 m) nên chưa đạt ngưỡng băng tuyết vĩnh cửu",
      "Nước ta nằm hoàn toàn ở vòng cực Bắc",
      "Quy luật đai cao không áp dụng ở bán cầu Bắc"
    ],
    "correctIndex": 1,
    "hint": "Đỉnh Phan-xi-păng cao 3 143 m, thấp hơn nhiều so với đường tuyết vùng nhiệt đới.",
    "explanation": "Ở vùng nhiệt đới, đường tuyết vĩnh cửu nằm trên khoảng 4 800 - 5 000 m, nên đỉnh Phan-xi-păng (3 143 m) chưa có đai băng tuyết vĩnh cửu."
  },
  {
    "id": "Geo10_W17_Q1",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng hợp địa lí tự nhiên đại cương & kĩ năng xử lí số liệu",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Một trạm khí tượng có nhiệt độ tháng cao nhất là 29,4 °C (tháng 7) và tháng thấp nhất là 16,4 °C (tháng 1). Biên độ nhiệt độ năm của trạm này là:",
    "options": [
      "45,8 °C",
      "11,5 °C",
      "13,0 °C",
      "22,9 °C"
    ],
    "correctIndex": 2,
    "hint": "Biên độ nhiệt năm = nhiệt độ tháng cao nhất - nhiệt độ tháng thấp nhất.",
    "explanation": "Biên độ nhiệt độ năm = 29,4 °C - 16,4 °C = 13,0 °C."
  },
  {
    "id": "Geo10_W17_Q2",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng hợp địa lí tự nhiên đại cương & kĩ năng xử lí số liệu",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Nếu nhiệt độ trung bình 12 tháng của một địa điểm có đỉnh cao nhất rơi vào tháng 1 (26 °C) và thấp nhất vào tháng 7 (12 °C), địa điểm này nằm ở:",
    "options": [
      "Bắc cực",
      "Đúng đường Xích đạo",
      "Bán cầu Nam",
      "Bán cầu Bắc"
    ],
    "correctIndex": 2,
    "hint": "Mùa hạ ở bán cầu Nam rơi vào tháng 12 - 1 - 2.",
    "explanation": "Ở bán cầu Nam, tháng 1 là giữa mùa hạ (nhiệt độ cao nhất) và tháng 7 là giữa mùa đông (nhiệt độ thấp nhất)."
  },
  {
    "id": "Geo10_W17_Q3",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng hợp địa lí tự nhiên đại cương & kĩ năng xử lí số liệu",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Mùa mưa trên biểu đồ khí hậu thường được quy ước bắt đầu khi lượng mưa trung bình tháng đạt mức từ:",
    "options": [
      "100 mm trở lên",
      "1 000 mm trở lên",
      "500 mm trở lên",
      "10 mm trở lên"
    ],
    "correctIndex": 0,
    "hint": "Ngưỡng phổ biến trong đọc biểu đồ nhiệt độ - lượng mưa Địa lí.",
    "explanation": "Trong phân tích biểu đồ khí hậu phổ thông, những tháng có lượng mưa ≥ 100 mm thường được xếp vào các tháng mùa mưa."
  },
  {
    "id": "Geo10_W17_Q4",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng hợp địa lí tự nhiên đại cương & kĩ năng xử lí số liệu",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Một con sông có lưu lượng nước trung bình cả năm là 1 200 m³/s; trong đó tháng 8 đạt 3 100 m³/s và tháng 2 còn 350 m³/s. Tỉ lệ chênh lệch giữa tháng cao nhất và thấp nhất là gần:",
    "options": [
      "2,6 lần",
      "8,9 lần",
      "3,4 lần",
      "15,2 lần"
    ],
    "correctIndex": 1,
    "hint": "Chia lưu lượng tháng lớn nhất cho tháng nhỏ nhất: 3 100 / 350.",
    "explanation": "3 100 / 350 ≈ 8,86 lần (gần 8,9 lần), cho thấy chế độ nước sông phân mùa rất mạnh."
  },
  {
    "id": "Geo10_W17_Q5",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng hợp địa lí tự nhiên đại cương & kĩ năng xử lí số liệu",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để biểu diễn đồng thời nhiệt độ trung bình 12 tháng và lượng mưa 12 tháng trên cùng một biểu đồ khí hậu, cách vẽ chuẩn xác nhất là:",
    "options": [
      "Đường biểu diễn nhiệt độ và cột biểu diễn lượng mưa",
      "Các mũi tên hướng gió cho cả nhiệt độ và lượng mưa",
      "Hai đường tròn lồng nhau cho nhiệt độ và độ ẩm",
      "Cột chồng cho nhiệt độ và miền cho lượng mưa"
    ],
    "correctIndex": 0,
    "hint": "Đúng chuẩn biểu đồ khí hậu trong sách giáo khoa.",
    "explanation": "Biểu đồ khí hậu tiêu chuẩn dùng đường màu đỏ biểu diễn nhiệt độ (đại lượng liên tục) và cột màu xanh biểu diễn lượng mưa từng tháng."
  },
  {
    "id": "Geo10_W17_Q6",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng hợp địa lí tự nhiên đại cương & kĩ năng xử lí số liệu",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một địa điểm A (ven biển) có biên độ nhiệt năm là 6 °C và lượng mưa năm 2 200 mm; địa điểm B cùng vĩ độ (nội địa) có biên độ nhiệt năm 32 °C và lượng mưa 280 mm. Nhận xét hợp lí nhất là:",
    "options": [
      "A có mùa đông lạnh sâu hơn hẳn so với B",
      "A mang tính chất hải dương ẩm điều hòa, còn B mang tính chất lục địa khô khắc nghiệt",
      "B nằm gần dòng biển nóng hơn so với A",
      "Cả hai đều có khí hậu hoang mạc nhiệt đới"
    ],
    "correctIndex": 1,
    "hint": "So sánh biên độ nhiệt năm và tổng lượng mưa.",
    "explanation": "Biên độ nhiệt nhỏ, mưa lớn đặc trưng cho khí hậu hải dương; biên độ nhiệt lớn, mưa ít đặc trưng cho khí hậu lục địa sâu."
  },
  {
    "id": "Geo10_W17_Q7",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng hợp địa lí tự nhiên đại cương & kĩ năng xử lí số liệu",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trên bản đồ địa hình có khoảng cao đều giữa hai đường đồng mức kề nhau là 50 m. Nếu từ chân dốc đến đỉnh đồi đếm được 6 đường đồng mức tăng dần (tính từ đường 100 m), độ cao tại đường đồng mức cao nhất là:",
    "options": [
      "250 m",
      "400 m",
      "300 m",
      "350 m"
    ],
    "correctIndex": 3,
    "hint": "Bắt đầu từ 100 m, cộng thêm 5 khoảng × 50 m.",
    "explanation": "6 đường đồng mức liên tiếp tạo ra 5 khoảng cao đều: 100 + 5 × 50 = 350 m."
  },
  {
    "id": "Geo10_W17_Q8",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng hợp địa lí tự nhiên đại cương & kĩ năng xử lí số liệu",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đọc đường đồng mức trên bản đồ địa hình, khu vực có các đường đồng mức xếp càng sát nhau chứng tỏ:",
    "options": [
      "Địa hình càng dốc",
      "Địa hình càng bằng phẳng",
      "Không có sự chênh lệch độ cao",
      "Khu vực nằm dưới mực nước biển"
    ],
    "correctIndex": 0,
    "hint": "Cùng một mức chênh cao nhưng khoảng cách ngang lại rất ngắn.",
    "explanation": "Đường đồng mức sát nhau nghĩa là độ cao thay đổi nhanh trên một quãng đường ngang ngắn, tức sườn rất dốc."
  },
  {
    "id": "Geo10_W17_Q9",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng hợp địa lí tự nhiên đại cương & kĩ năng xử lí số liệu",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một trạm khí tượng ở múi giờ 0 ghi nhận nhiệt độ trung bình 12 tháng lần lượt cộng lại bằng 288 °C. Nhiệt độ trung bình năm của trạm là:",
    "options": [
      "20 °C",
      "22 °C",
      "24 °C",
      "26 °C"
    ],
    "correctIndex": 2,
    "hint": "Chia tổng nhiệt độ 12 tháng cho 12.",
    "explanation": "Nhiệt độ trung bình năm = 288 / 12 = 24 °C (đặc trưng cho vùng khí hậu nhiệt đới)."
  },
  {
    "id": "Geo10_W17_Q10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Tổng hợp địa lí tự nhiên đại cương & kĩ năng xử lí số liệu",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phát biểu nào thể hiện đúng bản chất khi giải thích sự thay đổi sinh vật từ chân núi lên đỉnh một dãy núi cao ở vùng nhiệt đới?",
    "options": [
      "Khi lên cao nhiệt độ giảm dần và độ ẩm thay đổi làm xuất hiện nối tiếp các vành đai đất và thực vật giống từ Xích đạo về cực",
      "Chiều cao không ảnh hưởng gì tới nhiệt độ nên sinh vật giống hệt nhau từ dưới lên trên",
      "Áp suất khí quyển trên đỉnh núi cao gấp đôi chân núi giúp rừng rậm hơn",
      "Ở sườn núi cao luôn nóng hơn vùng đồng bằng do gần Mặt Trời hơn"
    ],
    "correctIndex": 0,
    "hint": "Tổng hợp kiến thức khí quyển - thổ nhưỡng - sinh quyển.",
    "explanation": "Do quy luật đai cao, nhiệt độ giảm (~0,6 °C/100 m) và ẩm thay đổi tạo nên sự phân hóa thẳng đứng về đất và thảm thực vật."
  },
  {
    "id": "Geo10_W18_Q1",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "easy",
    "question": "(Ôn tập HK1) Phương pháp bản đồ phù hợp nhất để thể hiện các luồng di chuyển của bão trên Biển Đông là:",
    "options": [
      "Phương pháp đường chuyển động",
      "Phương pháp chấm điểm",
      "Phương pháp nền chất lượng",
      "Phương pháp kí hiệu hình học"
    ],
    "correctIndex": 0,
    "hint": "Cần thể hiện được hướng đi của hiện tượng.",
    "explanation": "Phương pháp đường chuyển động dùng mũi tên để biểu diễn hướng di chuyển và cường độ/tốc độ của các luồng bão."
  },
  {
    "id": "Geo10_W18_Q2",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "easy",
    "question": "(Ôn tập HK1) Giờ Việt Nam (múi giờ số 7) nhanh hơn giờ GMT (múi giờ số 0) là bao nhiêu tiếng?",
    "options": [
      "5 tiếng",
      "12 tiếng",
      "7 tiếng",
      "8 tiếng"
    ],
    "correctIndex": 2,
    "hint": "Cộng 7 giờ so với giờ gốc GMT.",
    "explanation": "Việt Nam thuộc múi giờ UTC+7, tức nhanh hơn giờ quốc tế GMT (UTC+0) là 7 giờ."
  },
  {
    "id": "Geo10_W18_Q3",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "easy",
    "question": "(Ôn tập HK1) Ranh giới hai mảng kiến tạo xô vào nhau (như Ấn Độ - Ô-xtrây-li-a và Âu - Á) thường tạo nên:",
    "options": [
      "Các dãy núi uốn nếp trẻ cao đồ sộ và động đất mạnh",
      "Các cồn cát di động ven hoang mạc",
      "Các đồng bằng châu thổ bồi tụ phù sa yên tĩnh",
      "Các sống núi ngầm tách giãn đáy đại dương"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ điển hình là dãy Hi-ma-lay-a.",
    "explanation": "Khi hai mảng lục địa xô vào nhau, vỏ Trái Đất bị ép dồn lên cao hình thành núi trẻ hùng vĩ kèm động đất thường xuyên."
  },
  {
    "id": "Geo10_W18_Q4",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Ôn tập HK1) Tầng khí quyển nào có nhiệt độ giảm dần theo độ cao và là nơi tập trung phần lớn hơi nước, mây mưa?",
    "options": [
      "Tầng nhiệt",
      "Tầng bình lưu",
      "Tầng giữa",
      "Tầng đối lưu"
    ],
    "correctIndex": 3,
    "hint": "Tầng thấp nhất tiếp xúc trực tiếp mặt đất.",
    "explanation": "Mọi hiện tượng thời tiết chủ yếu diễn ra ở tầng đối lưu; trung bình cứ lên 100 m nhiệt độ giảm 0,6 °C."
  },
  {
    "id": "Geo10_W18_Q5",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Ôn tập HK1) Nguyên nhân chủ yếu khiến lượng mưa ở khu vực Xích đạo lớn nhất trên Trái Đất là:",
    "options": [
      "Gió Đông cực thổi lạnh khô liên tục",
      "Áp thấp thống trị, nhiệt độ cao, đại dương rộng và bốc hơi mạnh",
      "Hoạt động thường xuyên của các dòng biển lạnh",
      "Không có lục địa nào nằm gần Xích đạo"
    ],
    "correctIndex": 1,
    "hint": "Hội tụ đầy đủ yếu tố nóng, ẩm và dòng khí bốc lên.",
    "explanation": "Vùng Xích đạo có nhiệt cao, bốc hơi mạnh, áp thấp hút gió ẩm hội tụ bốc lên cao ngưng tụ gây mưa dồi dào quanh năm."
  },
  {
    "id": "Geo10_W18_Q6",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Ôn tập HK1) Khi độ cao càng tăng và càng tiến vào sâu lục địa, nhận xét nào đúng về các quy luật địa lí?",
    "options": [
      "Cả hai đều làm xóa bỏ hoàn toàn sự khác biệt khí hậu",
      "Độ cao tạo nên quy luật đai cao; khoảng cách tới biển tạo nên quy luật địa ô",
      "Khoảng cách tới biển sinh ra quy luật đai cao",
      "Cả hai đều là nguyên nhân sinh ra quy luật địa đới"
    ],
    "correctIndex": 1,
    "hint": "Phân biệt hai thành phần của quy luật phi địa đới.",
    "explanation": "Đai cao biến đổi theo độ cao địa hình; địa ô biến đổi theo kinh độ do phân bố lục địa - đại dương và hướng núi."
  },
  {
    "id": "Geo10_W18_Q7",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Ôn tập HK1) Vì sao vùng biển ven bờ có dòng biển lạnh chảy qua thường ít mưa và dễ hình thành hoang mạc?",
    "options": [
      "Dòng biển lạnh làm hạ nhiệt không khí mặt biển, hạn chế bốc hơi và ngưng tụ mây",
      "Dòng biển lạnh đẩy không khí lên cao vượt tầng bình lưu",
      "Dòng biển lạnh làm nước biển đóng băng hoàn toàn ở Xích đạo",
      "Dòng biển lạnh kéo theo rất nhiều hơi nước bão nhiệt đới"
    ],
    "correctIndex": 0,
    "hint": "Không khí lạnh sát mặt biển nặng, ít bốc lên tạo mây mưa.",
    "explanation": "Không khí đi qua dòng biển lạnh bị làm mát, hạn chế đối lưu và bốc hơi, nên vùng ven bờ dễ khô hạn (như A-ta-ca-ma, Na-míp)."
  },
  {
    "id": "Geo10_W18_Q8",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "hard",
    "question": "(Ôn tập HK1) Ở bán cầu Bắc vào ngày 22/6, địa điểm nào có độ dài ban ngày lớn hơn 12 giờ và càng đi về phía Bắc ngày càng dài hơn?",
    "options": [
      "Toàn bộ các địa điểm ở phía bắc Xích đạo",
      "Chỉ riêng đường Xích đạo",
      "Chỉ riêng khu vực nằm dưới chí tuyến Nam",
      "Toàn bộ bán cầu Nam"
    ],
    "correctIndex": 0,
    "hint": "Mùa hạ ở bán cầu Bắc có ngày dài hơn đêm, đạt 24 giờ từ vòng cực Bắc.",
    "explanation": "Vào ngày Hạ chí (22/6), mọi nơi ở bán cầu Bắc đều có ngày dài hơn đêm; càng lên vĩ độ cao ngày càng dài, từ vòng cực Bắc trở lên ngày dài 24 giờ."
  },
  {
    "id": "Geo10_W18_Q9",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "hard",
    "question": "(Ôn tập HK1) Nhân tố tự nhiên nào KHÔNG phải là nhân tố cơ bản trực tiếp hình thành đất?",
    "options": [
      "Sóng thần dưới đáy đại dương sâu",
      "Khí hậu và sinh vật",
      "Địa hình và thời gian",
      "Đá mẹ"
    ],
    "correctIndex": 0,
    "hint": "Nhớ 5 nhân tố tự nhiên hình thành đất (cộng thêm con người).",
    "explanation": "Các nhân tố hình thành đất gồm đá mẹ, khí hậu, sinh vật, địa hình, thời gian và tác động của con người; sóng thần đáy đại dương không phải nhân tố cơ bản."
  },
  {
    "id": "Geo10_W18_Q10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập và kiểm tra cuối học kì 1",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "hard",
    "question": "(Ôn tập HK1) Một vụ phá rừng đầu nguồn để làm nương rẫy trên sườn dốc dẫn tới sạt lở đất, lũ quét hạ lưu và cạn kiệt nguồn nước ngầm mùa khô. Ví dụ này chứng minh rõ nhất quy luật nào?",
    "options": [
      "Thuyết kiến tạo mảng đại dương",
      "Quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí",
      "Quy luật địa đới của lớp vỏ địa lí",
      "Quy luật địa ô theo kinh tuyến"
    ],
    "correctIndex": 1,
    "hint": "Thay đổi một thành phần kéo theo cả hệ thống biến đổi dây chuyền.",
    "explanation": "Phá rừng (sinh vật) làm thay đổi đất, dòng chảy, nước ngầm và thiên tai — minh họa trực tiếp quy luật thống nhất và hoàn chỉnh."
  },
  {
    "id": "Geo10_W19_Q1",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Dân số thế giới, gia tăng dân số & cơ cấu sinh học",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tỉ suất gia tăng dân số tự nhiên được tính bằng hiệu giữa hai chỉ số nào?",
    "options": [
      "Số người trong độ tuổi lao động và ngoài độ tuổi lao động",
      "Tỉ suất sinh thô và tỉ suất tử thô",
      "Số dân thành thị và số dân nông thôn",
      "Tỉ suất nhập cư và tỉ suất xuất cư"
    ],
    "correctIndex": 1,
    "hint": "Thường được biểu thị bằng đơn vị phần trăm (%).",
    "explanation": "Gia tăng dân số tự nhiên = (Tỉ suất sinh thô - Tỉ suất tử thô) / 10 (tính theo %)."
  },
  {
    "id": "Geo10_W19_Q2",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Dân số thế giới, gia tăng dân số & cơ cấu sinh học",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Động lực trực tiếp tạo ra sự biến động quy mô dân số trên phạm vi toàn thế giới là:",
    "options": [
      "Tỉ lệ đô thị hóa nhanh",
      "Gia tăng dân số tự nhiên (chênh lệch sinh - tử)",
      "Cơ cấu dân số theo giới tính",
      "Dòng di cư giữa các quốc gia"
    ],
    "correctIndex": 1,
    "hint": "Trên toàn Trái Đất không có nhập cư hay xuất cư ra ngoài hành tinh.",
    "explanation": "Ở cấp độ từng nước có thêm gia tăng cơ học, nhưng xét trên phạm vi toàn thế giới thì chỉ có gia tăng tự nhiên mới làm thay đổi quy mô dân số."
  },
  {
    "id": "Geo10_W19_Q3",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Dân số thế giới, gia tăng dân số & cơ cấu sinh học",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tháp dân số có đáy rất rộng và đỉnh nhọn biểu thị kiểu cơ cấu dân số nào?",
    "options": [
      "Cơ cấu dân số già (tỉ suất sinh rất thấp, nhiều người cao tuổi)",
      "Cơ cấu dân số ổn định hoàn toàn",
      "Cơ cấu dân số trẻ (tỉ suất sinh cao, tuổi thọ trung bình chưa cao)",
      "Cơ cấu dân số bị suy giảm mạnh về quy mô"
    ],
    "correctIndex": 2,
    "hint": "Đáy tháp ứng với nhóm tuổi 0 - 14.",
    "explanation": "Tháp dân số đáy rộng, đỉnh nhọn đặc trưng cho dân số trẻ, thường gặp ở các nước đang phát triển có tỉ suất sinh cao."
  },
  {
    "id": "Geo10_W19_Q4",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Dân số thế giới, gia tăng dân số & cơ cấu sinh học",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Tỉ số giới tính của dân số được xác định bằng:",
    "options": [
      "Số nam tính trên 100 nữ",
      "Số nữ tính trên 1 000 trẻ sơ sinh",
      "Số người dưới 15 tuổi trên tổng dân số",
      "Số người cao tuổi trên số người trong độ tuổi lao động"
    ],
    "correctIndex": 0,
    "hint": "Đơn vị thông thường là nam/100 nữ.",
    "explanation": "Tỉ số giới tính = (Số dân nam / Số dân nữ) × 100, phản ánh tương quan nam - nữ của một lãnh thổ."
  },
  {
    "id": "Geo10_W19_Q5",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Dân số thế giới, gia tăng dân số & cơ cấu sinh học",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quốc gia có tỉ suất sinh thô là 22‰ và tỉ suất tử thô là 6‰. Tỉ suất gia tăng dân số tự nhiên của quốc gia này là:",
    "options": [
      "0,6%",
      "16%",
      "2,8%",
      "1,6%"
    ],
    "correctIndex": 3,
    "hint": "Tính (22 - 6)‰ = 16‰ rồi đổi sang phần trăm (%).",
    "explanation": "16‰ = 16 / 1 000 = 1,6%. Gia tăng tự nhiên thường được biểu diễn bằng đơn vị %."
  },
  {
    "id": "Geo10_W19_Q6",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Dân số thế giới, gia tăng dân số & cơ cấu sinh học",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Một nước có tỉ suất gia tăng tự nhiên là 0,5% và tỉ suất gia tăng cơ học (nhập cư - xuất cư) là +0,4%. Tỉ suất gia tăng dân số thực tế của nước đó là:",
    "options": [
      "0,1%",
      "0,9%",
      "2,0%",
      "0,45%"
    ],
    "correctIndex": 1,
    "hint": "Gia tăng thực tế = gia tăng tự nhiên + gia tăng cơ học.",
    "explanation": "Tỉ suất gia tăng thực tế = 0,5% + 0,4% = 0,9%."
  },
  {
    "id": "Geo10_W19_Q7",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Dân số thế giới, gia tăng dân số & cơ cấu sinh học",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhóm tuổi từ 15 đến 64 (theo phân chia chuẩn của Liên Hợp Quốc) thể hiện:",
    "options": [
      "Nhóm dân số ngoài tuổi đi học phổ thông",
      "Nhóm tuổi nghỉ hưu và cao tuổi",
      "Lực lượng dân số trong độ tuổi lao động",
      "Nhóm tuổi phụ thuộc trẻ em"
    ],
    "correctIndex": 2,
    "hint": "Đây là lực lượng chính tạo ra của cải vật chất cho xã hội.",
    "explanation": "Trong phân chia ba nhóm tuổi quốc tế: 0-14 (dưới tuổi lao động), 15-64 (trong tuổi lao động), từ 65 tuổi trở lên (trên tuổi lao động)."
  },
  {
    "id": "Geo10_W19_Q8",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Dân số thế giới, gia tăng dân số & cơ cấu sinh học",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Thách thức lớn nhất mà các quốc gia có cơ cấu dân số già (như Nhật Bản, nhiều nước châu Âu) đang phải đối mặt là:",
    "options": [
      "Thiếu hụt lao động và gia tăng chi phí phúc lợi, y tế cho người cao tuổi",
      "Bùng nổ thất nghiệp trong thanh niên dưới 18 tuổi",
      "Áp lực thiếu trường tiểu học trầm trọng do trẻ em quá đông",
      "Tỉ lệ gia tăng dân số tự nhiên vượt quá 3%/năm"
    ],
    "correctIndex": 0,
    "hint": "Tỉ lệ nhóm tuổi từ 65 trở lên tăng cao trong khi nhóm 0 - 14 thu hẹp.",
    "explanation": "Dân số già dẫn tới thiếu nhân lực sản xuất, gánh nặng lương hưu và dịch vụ chăm sóc sức khỏe người cao tuổi."
  },
  {
    "id": "Geo10_W19_Q9",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Dân số thế giới, gia tăng dân số & cơ cấu sinh học",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Nhân tố nào có tác động quyết định lâu dài làm giảm tỉ suất sinh ở nhiều quốc gia hiện nay?",
    "options": [
      "Tăng số giờ làm việc bắt buộc cho trẻ em",
      "Nâng cao trình độ dân trí, bình đẳng giới, phát triển kinh tế - xã hội và dịch vụ y tế",
      "Mở rộng diện tích hoang mạc và giảm sản lượng lương thực",
      "Giảm hoàn toàn mạng lưới đô thị"
    ],
    "correctIndex": 1,
    "hint": "Khi xã hội phát triển, phụ nữ có học vấn và nghề nghiệp cao hơn.",
    "explanation": "Sự phát triển kinh tế, nâng cao học vấn, kế hoạch hóa gia đình và vai trò của phụ nữ là những yếu tố bền vững làm giảm tỉ suất sinh."
  },
  {
    "id": "Geo10_W19_Q10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Dân số thế giới, gia tăng dân số & cơ cấu sinh học",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thuật ngữ 'cơ cấu dân số vàng' trong nhân khẩu học dùng để chỉ giai đoạn nào?",
    "options": [
      "Khi tỉ suất sinh thô vượt mức 50‰ liên tiếp 10 năm",
      "Khi toàn bộ dân số đều nằm trong nhóm tuổi trên 65",
      "Khi tỉ lệ nam giới cao gấp đôi nữ giới trên toàn quốc",
      "Khi số người trong độ tuổi lao động (15 - 64) cao gấp ít nhất hai lần số người phụ thuộc (dưới 15 và từ 65 tuổi trở lên)"
    ],
    "correctIndex": 3,
    "hint": "Tỉ số phụ thuộc ở mức thấp dưới 50%.",
    "explanation": "Thời kì cơ cấu dân số vàng mang lại nguồn nhân lực dồi dào, tỉ số phụ thuộc thấp, tạo cơ hội bứt phá kinh tế nếu đào tạo tốt."
  },
  {
    "id": "Geo10_W20_Q1",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ cấu xã hội của dân số & phân bố dân cư thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mật độ dân số được tính theo công thức nào?",
    "options": [
      "Số dân thành thị chia cho số dân nông thôn",
      "Tổng số dân chia cho tổng diện tích lãnh thổ (người/km²)",
      "Số người nhập cư trừ số người xuất cư",
      "Tổng diện tích chia cho tổng số dân"
    ],
    "correctIndex": 1,
    "hint": "Đơn vị phổ biến là người/km².",
    "explanation": "Mật độ dân số phản ánh mức độ tập trung dân cư trên một đơn vị diện tích lãnh thổ (thường tính bằng người/km²)."
  },
  {
    "id": "Geo10_W20_Q2",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ cấu xã hội của dân số & phân bố dân cư thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cơ cấu dân số theo lao động phản ánh trực tiếp nhất đặc điểm nào của một quốc gia?",
    "options": [
      "Khoảng cách từ nước đó tới Xích đạo",
      "Trình độ phát triển kinh tế và cơ cấu các ngành kinh tế",
      "Hướng di chuyển của gió mùa trong năm",
      "Địa hình núi cao hay đồng bằng ven biển"
    ],
    "correctIndex": 1,
    "hint": "Khu vực I (nông nghiệp), khu vực II (công nghiệp), khu vực III (dịch vụ).",
    "explanation": "Ở các nước phát triển, tỉ trọng lao động tập trung cao nhất ở khu vực III (dịch vụ); ở nước nông nghiệp, tỉ trọng khu vực I còn cao."
  },
  {
    "id": "Geo10_W20_Q3",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ cấu xã hội của dân số & phân bố dân cư thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khu vực nào trên thế giới có mật độ dân số tập trung đông đúc nhất?",
    "options": [
      "Đông Á, Nam Á, Đông Nam Á và Tây Âu",
      "Vùng băng giá Bắc Cực và lục địa Nam Cực",
      "Trung tâm hoang mạc Xa-ha-ra và Gô-bi",
      "Rừng rậm lưu vực sông A-ma-dôn và đỉnh Hi-ma-lay-a"
    ],
    "correctIndex": 0,
    "hint": "Những đồng bằng phù sa màu mỡ, khí hậu thuận lợi và công nghiệp phát triển.",
    "explanation": "Dân cư thế giới phân bố rất không đều, tập trung dày đặc ở Đông Á, Nam Á, Đông Nam Á, Tây Âu và Đông Bắc Hoa Kỳ."
  },
  {
    "id": "Geo10_W20_Q4",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ cấu xã hội của dân số & phân bố dân cư thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Hai tiêu chí cơ bản thường dùng để đánh giá cơ cấu dân số theo trình độ văn hóa là:",
    "options": [
      "Thu nhập bình quân đầu người và diện tích nhà ở",
      "Tỉ lệ gia tăng tự nhiên và tuổi thọ trung bình",
      "Tỉ lệ người biết chữ (từ 15 tuổi trở lên) và số năm đi học trung bình",
      "Số lượng bác sĩ và số lượng xe ô tô"
    ],
    "correctIndex": 2,
    "hint": "Phản ánh chất lượng nguồn nhân lực về mặt học vấn.",
    "explanation": "Cơ cấu trình độ văn hóa dựa chủ yếu vào tỉ lệ biết chữ của dân số từ 15 tuổi trở lên và số năm đi học trung bình."
  },
  {
    "id": "Geo10_W20_Q5",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ cấu xã hội của dân số & phân bố dân cư thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quốc gia có diện tích khoảng 331 000 km² và dân số khoảng 100 triệu người. Mật độ dân số trung bình xấp xỉ:",
    "options": [
      "1 000 người/km²",
      "33 người/km²",
      "302 người/km²",
      "150 người/km²"
    ],
    "correctIndex": 2,
    "hint": "Lấy 100 000 000 chia cho 331 000.",
    "explanation": "100 000 000 / 331 000 ≈ 302 người/km², là mức mật độ dân số cao trên thế giới."
  },
  {
    "id": "Geo10_W20_Q6",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ cấu xã hội của dân số & phân bố dân cư thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhân tố nào có tác động quyết định nhất đến sự phân bố dân cư trên thế giới hiện nay?",
    "options": [
      "Trình độ phát triển của lực lượng sản xuất và tính chất nền kinh tế",
      "Màu sắc của đá mẹ ở từng châu lục",
      "Vận tốc dài của Trái Đất khi tự quay",
      "Chiều cao trung bình của thủy triều"
    ],
    "correctIndex": 0,
    "hint": "Các nhân tố kinh tế - xã hội quyết định xu hướng phân bố hiện đại.",
    "explanation": "Dù tự nhiên tạo tiền đề thuận lợi hay khó khăn, nhưng nhân tố kinh tế - xã hội (trình độ sản xuất, công nghiệp hóa, việc làm) quyết định chủ yếu."
  },
  {
    "id": "Geo10_W20_Q7",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ cấu xã hội của dân số & phân bố dân cư thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "So với các nước đang phát triển, cơ cấu lao động theo khu vực kinh tế của các nước phát triển có đặc điểm nổi bật là:",
    "options": [
      "Tất cả lao động đều tập trung ở khai thác khoáng sản thô",
      "Tỉ trọng lao động khu vực dịch vụ (III) rất cao, khu vực nông nghiệp (I) rất thấp",
      "Không có lao động trong ngành công nghiệp chế tạo",
      "Tỉ trọng lao động nông nghiệp luôn chiếm trên 60%"
    ],
    "correctIndex": 1,
    "hint": "Chuyển dịch cơ cấu lao động gắn liền với công nghiệp hóa và kinh tế tri thức.",
    "explanation": "Ở các nước phát triển, nhờ cơ giới hóa cao nên lao động nông nghiệp chỉ vài phần trăm, còn hơn 70% tập trung trong khu vực dịch vụ."
  },
  {
    "id": "Geo10_W20_Q8",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ cấu xã hội của dân số & phân bố dân cư thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao các vùng đồng bằng châu thổ sông lớn ở châu Á (như sông Hằng, Trường Giang, sông Hồng, sông Mê Kông) lại tập trung dân cư rất đông?",
    "options": [
      "Đất phù sa màu mỡ, nguồn nước dồi dào, địa hình bằng phẳng thuận lợi sản xuất nông nghiệp và giao thông",
      "Có nhiệt độ mùa đông quanh năm dưới -20 °C",
      "Nằm ngay trên vành đai núi lửa hoạt động mạnh",
      "Cách xa hoàn toàn nguồn nước ngọt và bờ biển"
    ],
    "correctIndex": 0,
    "hint": "Kết hợp lợi thế nông nghiệp lâu đời và điều kiện sinh hoạt thuận lợi.",
    "explanation": "Đồng bằng châu thổ hội tụ đất màu mỡ, nước ngọt, giao thông dễ dàng và lịch sử khai thác nông nghiệp lúa nước lâu đời."
  },
  {
    "id": "Geo10_W20_Q9",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ cấu xã hội của dân số & phân bố dân cư thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Tỉ lệ dân số hoạt động kinh tế (dân số tham gia lực lượng lao động) KHÔNG bao gồm bộ phận nào sau đây?",
    "options": [
      "Kĩ sư công nghệ thông tin đang làm việc tại doanh nghiệp",
      "Công nhân làm việc trong nhà máy dệt may",
      "Nông dân sản xuất lúa gạo bán ra thị trường",
      "Học sinh trung học đang đi học toàn thời gian và không làm việc kiếm thu nhập"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt người có tham gia thị trường lao động và người chưa tham gia.",
    "explanation": "Dân số không hoạt động kinh tế gồm người đi học, nội trợ không hưởng lương, người nghỉ hưu và người mất khả năng lao động."
  },
  {
    "id": "Geo10_W20_Q10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Cơ cấu xã hội của dân số & phân bố dân cư thế giới",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phân tích bản đồ phân bố dân cư thế giới, vì sao miền Tây Bắc Âu có mật độ dân số cao hơn nhiều so với vùng vĩ độ tương đương ở miền Đông Ca-na-đa?",
    "options": [
      "Miền Đông Ca-na-đa có độ cao trung bình trên 5 000 m",
      "Miền Đông Ca-na-đa nằm ngay trên đường Xích đạo nóng quá mức",
      "Miền Tây Bắc Âu không có bất kì thành phố công nghiệp nào",
      "Miền Tây Bắc Âu chịu ảnh hưởng của dòng biển nóng Bắc Đại Tây Dương và gió Tây ôn đới làm khí hậu ấm ẩm, thuận lợi sinh sống"
    ],
    "correctIndex": 3,
    "hint": "Kết nối kiến thức tự nhiên (dòng biển, gió) với phân bố dân cư.",
    "explanation": "Dòng biển nóng và gió Tây ôn đới giúp Tây Bắc Âu ấm áp, cảng biển không đóng băng, thuận lợi phát triển kinh tế và thu hút dân cư."
  },
  {
    "id": "Geo10_W21_Q1",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Đô thị hóa trên thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đô thị hóa là quá trình mở rộng không gian đô thị, gia tăng số lượng và quy mô đô thị, kèm theo:",
    "options": [
      "Chuyển toàn bộ nhà máy công nghiệp thành ruộng lúa",
      "Giảm hoàn toàn quy mô dân số toàn quốc",
      "Xóa bỏ hệ thống giao thông công cộng ở thành phố",
      "Tăng tỉ lệ dân thành thị và phổ biến lối sống thành thị"
    ],
    "correctIndex": 3,
    "hint": "Gắn liền với chuyển dịch dân cư và lối sống từ nông thôn sang thành thị.",
    "explanation": "Đô thị hóa bao gồm sự gia tăng tỉ lệ dân thành thị, mở rộng mạng lưới đô thị và lan tỏa lối sống thành thị."
  },
  {
    "id": "Geo10_W21_Q2",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Đô thị hóa trên thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc điểm nổi bật của quá trình đô thị hóa trên thế giới từ nửa sau thế kỉ XX đến nay là:",
    "options": [
      "Các siêu đô thị chỉ xuất hiện ở vùng cực Bắc",
      "Dân số thành thị giảm liên tục trên mọi châu lục",
      "Tỉ lệ dân thành thị tăng nhanh và xu hướng tập trung vào các thành phố lớn, siêu đô thị",
      "Tất cả các nước phát triển đều có tỉ lệ dân thành thị dưới 20%"
    ],
    "correctIndex": 2,
    "hint": "Hiện nay hơn một nửa dân số thế giới sống ở khu vực thành thị.",
    "explanation": "Đô thị hóa hiện đại diễn ra với tốc độ nhanh, tỉ lệ dân thành thị toàn cầu vượt mốc 50% và xuất hiện nhiều siêu đô thị (trên 10 triệu dân)."
  },
  {
    "id": "Geo10_W21_Q3",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Đô thị hóa trên thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tỉ lệ dân thành thị ở các nước phát triển (như Hoa Kỳ, Nhật Bản, Đức) thường ở mức nào so với các nước đang phát triển?",
    "options": [
      "Luôn giảm xuống mức 0% khi kinh tế phát triển",
      "Cao hơn đáng kể (thường đạt trên 75 - 80%)",
      "Thấp hơn rất nhiều (chỉ dưới 15%)",
      "Bằng nhau tuyệt đối ở tất cả các quốc gia"
    ],
    "correctIndex": 1,
    "hint": "Đô thị hóa ở nước phát triển gắn liền với công nghiệp hóa sớm.",
    "explanation": "Các nước phát triển đã trải qua công nghiệp hóa từ sớm nên tỉ lệ dân thành thị rất cao, nhưng tốc độ tăng hiện nay đã chậm lại."
  },
  {
    "id": "Geo10_W21_Q4",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Đô thị hóa trên thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nhân tố nào giữ vai trò động lực quan trọng nhất thúc đẩy quá trình đô thị hóa?",
    "options": [
      "Sự mở rộng diện tích băng hà ở vùng cực",
      "Số lượng sông ngòi chảy qua lục địa",
      "Hoạt động phun trào núi lửa định kì",
      "Công nghiệp hóa và hiện đại hóa nền kinh tế"
    ],
    "correctIndex": 3,
    "hint": "Các khu công nghiệp và dịch vụ tạo nhiều việc làm, thu hút lao động.",
    "explanation": "Công nghiệp hóa, phát triển dịch vụ và khoa học công nghệ thúc đẩy chuyển dịch lao động, tạo sức hút mạnh tới các đô thị."
  },
  {
    "id": "Geo10_W21_Q5",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Đô thị hóa trên thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Tác động tích cực chủ yếu của đô thị hóa hợp lí đối với sự phát triển kinh tế - xã hội là:",
    "options": [
      "Làm cạn kiệt nhanh chóng nguồn nước sạch ở nông thôn",
      "Thu hẹp thị trường tiêu thụ hàng hóa và dịch vụ",
      "Tăng tình trạng ùn tắc giao thông và ô nhiễm không khí",
      "Thúc đẩy chuyển dịch cơ cấu kinh tế, tạo việc làm, nâng cao chất lượng sống và lan tỏa khoa học công nghệ"
    ],
    "correctIndex": 3,
    "hint": "Chọn nhóm lợi ích về tăng trưởng, hạ tầng và phúc lợi.",
    "explanation": "Đô thị là trung tâm kinh tế, văn hóa, đổi mới sáng tạo, giúp tăng năng suất lao động và mở rộng thị trường tiêu thụ."
  },
  {
    "id": "Geo10_W21_Q6",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Đô thị hóa trên thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Một hệ lụy tiêu cực phổ biến của quá trình đô thị hóa tự phát (không gắn chặt với công nghiệp hóa) ở nhiều nước đang phát triển là:",
    "options": [
      "Thiếu nhà ở, phát sinh khu ổ chuột, ùn tắc giao thông, thất nghiệp và ô nhiễm môi trường",
      "Diện tích rừng nguyên sinh tự nhiên tăng gấp đôi trong nội đô",
      "Tình trạng thiếu hụt nghiêm trọng lao động trẻ ở trung tâm thành phố",
      "Không còn bất kì nhu cầu sử dụng điện và nước sinh hoạt"
    ],
    "correctIndex": 0,
    "hint": "Khi dân số đổ dồn vượt quá khả năng đáp ứng của hạ tầng và việc làm.",
    "explanation": "Đô thị hóa quá nhanh vượt năng lực hạ tầng dễ gây quá tải giao thông, ô nhiễm không khí - rác thải, thiếu việc làm và tệ nạn xã hội."
  },
  {
    "id": "Geo10_W21_Q7",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Đô thị hóa trên thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao các nước đang phát triển hiện nay có tỉ lệ dân thành thị còn thấp hơn nước phát triển nhưng tốc độ đô thị hóa lại nhanh hơn?",
    "options": [
      "Vì các nước phát triển đang phá bỏ toàn bộ đô thị",
      "Vì tỉ suất tử ở đô thị nước đang phát triển bằng 0",
      "Vì nông nghiệp ở nước đang phát triển không cần đất đai",
      "Xuất phát điểm thấp và làn sóng di dân lớn từ nông thôn ra thành phố để tìm việc làm"
    ],
    "correctIndex": 3,
    "hint": "Hiệu ứng tăng nhanh từ nền thấp cộng với di cư nông thôn - đô thị.",
    "explanation": "Từ xuất phát điểm thấp cùng sự phát triển công nghiệp - dịch vụ và sức ép dân số nông thôn khiến tốc độ đô thị hóa ở nước đang phát triển diễn ra rất nhanh."
  },
  {
    "id": "Geo10_W21_Q8",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Đô thị hóa trên thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Khái niệm 'đô thị hóa nông thôn' hay 'nông thôn mới nâng cao' hướng tới mục tiêu chính là:",
    "options": [
      "Cấm người dân nông thôn sử dụng điện thoại và internet",
      "Chuyển toàn bộ đất nông nghiệp thành nhà máy luyện thép",
      "Di dời toàn bộ cư dân nông thôn vào ở chung tại thủ đô",
      "Đưa hạ tầng, dịch vụ, tiện ích và lối sống văn minh về vùng nông thôn nhằm giảm áp lực dồn dân vào siêu đô thị"
    ],
    "correctIndex": 3,
    "hint": "Phát triển cân bằng giữa thành thị và nông thôn.",
    "explanation": "Nâng cấp hạ tầng và dịch vụ tại nông thôn giúp cải thiện đời sống tại chỗ, hạn chế luồng di cư ồ ạt gây quá tải đô thị lớn."
  },
  {
    "id": "Geo10_W21_Q9",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Đô thị hóa trên thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Hiện tượng 'đảo nhiệt đô thị' (nhiệt độ khu vực nội thành thường cao hơn vùng ngoại ô xung quanh vài độ C) chủ yếu do:",
    "options": [
      "Nội thành nằm ở vĩ độ thấp hơn ngoại ô 10°",
      "Mật độ bê tông - nhựa đường dày đặc giữ nhiệt, thiếu cây xanh và lượng nhiệt thải từ giao thông, máy lạnh, công nghiệp",
      "Các tòa nhà cao tầng phản xạ hoàn toàn không cho gió thổi tới Xích đạo",
      "Ngoại ô luôn được dòng biển lạnh chảy xuyên qua"
    ],
    "correctIndex": 1,
    "hint": "Liên hệ trải nghiệm đi từ khu phố đông đúc ra vùng nhiều cây xanh ven đô.",
    "explanation": "Vật liệu nhân tạo (bê tông, nhựa) hấp thụ nhiệt mạnh, ít mặt nước/cây xanh và nguồn nhiệt nhân tạo cao gây ra hiệu ứng đảo nhiệt đô thị."
  },
  {
    "id": "Geo10_W21_Q10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Đô thị hóa trên thế giới",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giải pháp phát triển đô thị bền vững (đô thị xanh - đô thị thông minh) chú trọng hàng đầu vào hướng đi nào?",
    "options": [
      "Ngừng thu gom rác thải để tiết kiệm chi phí vận hành thành phố",
      "Tập trung toàn bộ dân cư và nhà máy hóa chất vào một lõi đô thị duy nhất",
      "Mở rộng vô hạn diện tích bê tông và ưu tiên tuyệt đối phương tiện cá nhân chạy xăng",
      "Phát triển giao thông công cộng ít phát thải, tăng không gian xanh, xử lí rác - nước thải và quản trị số hiệu quả"
    ],
    "correctIndex": 3,
    "hint": "Cân bằng giữa tăng trưởng kinh tế đô thị, công bằng xã hội và bảo vệ môi trường.",
    "explanation": "Đô thị bền vững kết hợp hạ tầng xanh, giao thông công cộng, năng lượng sạch và ứng dụng công nghệ số trong quản lí đô thị."
  },
  {
    "id": "Geo10_W22_Q1",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Các nguồn lực phát triển kinh tế & cơ cấu nền kinh tế",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguồn lực phát triển kinh tế được hiểu là:",
    "options": [
      "Chỉ tổng số lượng máy tính trong các trường học",
      "Chỉ duy nhất trữ lượng khoáng sản dưới lòng đất",
      "Tổng thể vị trí địa lí, tài nguyên thiên nhiên, tài sản quốc gia, nguồn nhân lực, đường lối chính sách, vốn, thị trường...",
      "Chỉ riêng nguồn viện trợ tài chính từ nước ngoài"
    ],
    "correctIndex": 2,
    "hint": "Nguồn lực gồm cả yếu tố tự nhiên và kinh tế - xã hội, trong nước và ngoài nước.",
    "explanation": "Nguồn lực phát triển kinh tế là toàn bộ các yếu tố có thể khai thác để phục vụ quá trình phát triển kinh tế - xã hội của một lãnh thổ."
  },
  {
    "id": "Geo10_W22_Q2",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Các nguồn lực phát triển kinh tế & cơ cấu nền kinh tế",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dựa vào nguồn gốc, nguồn lực phát triển kinh tế được chia thành hai nhóm lớn nào?",
    "options": [
      "Nguồn lực nông nghiệp và nguồn lực du lịch",
      "Nguồn lực tự nhiên và nguồn lực kinh tế - xã hội (cùng vị trí địa lí)",
      "Nguồn lực nội đô và nguồn lực ven biển",
      "Nguồn lực ban ngày và nguồn lực ban đêm"
    ],
    "correctIndex": 1,
    "hint": "Phân biệt giữa phân loại theo nguồn gốc và theo phạm vi lãnh thổ.",
    "explanation": "Theo nguồn gốc gồm vị trí địa lí, nguồn lực tự nhiên (đất, nước, khí hậu, khoáng sản, biển...) và nguồn lực kinh tế - xã hội (dân cư, vốn, công nghệ, chính sách, thị trường)."
  },
  {
    "id": "Geo10_W22_Q3",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Các nguồn lực phát triển kinh tế & cơ cấu nền kinh tế",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguồn lực nào sau đây thuộc nhóm nguồn lực bên ngoài (ngoại lực kinh tế)?",
    "options": [
      "Trữ lượng đất phù sa ở các đồng bằng trong nước",
      "Vốn đầu tư trực tiếp nước ngoài (FDI), công nghệ chuyển giao và thị trường quốc tế",
      "Nguồn lao động bản địa và truyền thống văn hóa dân tộc",
      "Vị trí địa lí tự nhiên của đất nước"
    ],
    "correctIndex": 1,
    "hint": "Xuất phát từ các quốc gia, tổ chức bên ngoài lãnh thổ.",
    "explanation": "Nguồn lực bên ngoài bao gồm vốn đầu tư nước ngoài, khoa học công nghệ, kinh nghiệm quản lí và thị trường từ bên ngoài lãnh thổ."
  },
  {
    "id": "Geo10_W22_Q4",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Các nguồn lực phát triển kinh tế & cơ cấu nền kinh tế",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Ba bộ phận cơ bản hợp thành cơ cấu của một nền kinh tế là:",
    "options": [
      "Cơ cấu ngành kinh tế, cơ cấu thành phần kinh tế và cơ cấu lãnh thổ kinh tế",
      "Cơ cấu đất liền, cơ cấu đại dương và cơ cấu khí quyển",
      "Cơ cấu sinh học, cơ cấu tuổi và cơ cấu giới tính",
      "Cơ cấu khí áp, cơ cấu nhiệt độ và cơ cấu lượng mưa"
    ],
    "correctIndex": 0,
    "hint": "Gắn với câu hỏi: sản xuất ngành gì, ai sở hữu và đặt ở đâu.",
    "explanation": "Cơ cấu nền kinh tế gồm cơ cấu ngành (nông - công - dịch vụ), cơ cấu thành phần (nhà nước, tư nhân, có vốn nước ngoài) và cơ cấu lãnh thổ."
  },
  {
    "id": "Geo10_W22_Q5",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Các nguồn lực phát triển kinh tế & cơ cấu nền kinh tế",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vai trò của nguồn lực tự nhiên đối với sự phát triển kinh tế được nhận định chính xác nhất là:",
    "options": [
      "Chỉ có giá trị ở các nước phát triển, không có giá trị ở nước đang phát triển",
      "Là yếu tố duy nhất quyết định sự giàu nghèo của mọi quốc gia",
      "Là tiền đề vật chất quan trọng không thể thiếu nhưng không mang tính quyết định tuyệt đối",
      "Không có bất kì ý nghĩa nào đối với nông nghiệp và công nghiệp"
    ],
    "correctIndex": 2,
    "hint": "Liên hệ Nhật Bản nghèo khoáng sản nhưng vẫn là cường quốc kinh tế.",
    "explanation": "Tài nguyên thiên nhiên là điều kiện cần tạo thuận lợi ban đầu, còn công nghệ, nhân lực và thể chế mới đóng vai trò quyết định hiệu quả."
  },
  {
    "id": "Geo10_W22_Q6",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Các nguồn lực phát triển kinh tế & cơ cấu nền kinh tế",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao nguồn lực kinh tế - xã hội (đặc biệt là khoa học công nghệ và nguồn nhân lực chất lượng cao) ngày càng giữ vai trò quyết định trong nền kinh tế hiện đại?",
    "options": [
      "Có thể thay thế hoàn toàn nhu cầu ăn uống và không khí hít thở",
      "Làm giảm tốc độ trao đổi thông tin toàn cầu",
      "Giúp nâng cao năng suất, tạo giá trị gia tăng lớn và giảm phụ thuộc vào tài nguyên thiên nhiên hữu hạn",
      "Khiến mọi quốc gia đều sở hữu trữ lượng dầu mỏ bằng nhau"
    ],
    "correctIndex": 2,
    "hint": "Kỷ nguyên cách mạng công nghiệp 4.0 và kinh tế tri thức.",
    "explanation": "Khoa học - công nghệ, nhân lực giỏi và thể chế hiệu quả giúp tối ưu hóa mọi nguồn lực khác và nâng sức cạnh tranh quốc gia."
  },
  {
    "id": "Geo10_W22_Q7",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Các nguồn lực phát triển kinh tế & cơ cấu nền kinh tế",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong cơ cấu ngành kinh tế, ngành sản xuất nào thuộc khu vực I?",
    "options": [
      "Nông nghiệp, lâm nghiệp và thủy sản",
      "Công nghiệp chế biến và xây dựng",
      "Tài chính, ngân hàng và bảo hiểm",
      "Thương mại, vận tải và du lịch"
    ],
    "correctIndex": 0,
    "hint": "Khu vực I khai thác trực tiếp tài nguyên sinh vật và đất đai.",
    "explanation": "Theo phân chia ba khu vực kinh tế: khu vực I là nông - lâm - ngư nghiệp; khu vực II là công nghiệp và xây dựng; khu vực III là dịch vụ."
  },
  {
    "id": "Geo10_W22_Q8",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Các nguồn lực phát triển kinh tế & cơ cấu nền kinh tế",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Xu hướng chuyển dịch cơ cấu ngành kinh tế tích cực của một quốc gia đang trong quá trình công nghiệp hóa là:",
    "options": [
      "Chỉ phát triển duy nhất ngành khai thác tài nguyên thô",
      "Giảm hoàn toàn khu vực III xuống 0%",
      "Tăng mạnh tỉ trọng khu vực I lên trên 80% GDP",
      "Giảm tỉ trọng khu vực I (nông - lâm - ngư), tăng tỉ trọng khu vực II (công nghiệp - xây dựng) và khu vực III (dịch vụ)"
    ],
    "correctIndex": 3,
    "hint": "Gắn với quá trình hiện đại hóa và tăng năng suất xã hội.",
    "explanation": "Quá trình công nghiệp hóa - hiện đại hóa làm tỉ trọng nông nghiệp giảm dần về giá trị (dù sản lượng vẫn tăng), trong khi công nghiệp và dịch vụ mở rộng."
  },
  {
    "id": "Geo10_W22_Q9",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Các nguồn lực phát triển kinh tế & cơ cấu nền kinh tế",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Mối quan hệ đúng giữa nguồn lực trong nước (nội lực) và nguồn lực ngoài nước (ngoại lực) trong chiến lược phát triển của một quốc gia là:",
    "options": [
      "Nội lực đóng vai trò quyết định, ngoại lực là nguồn bổ sung quan trọng để phát huy tối đa sức mạnh nội lực",
      "Ngoại lực quyết định hoàn toàn, nội lực không cần phát huy",
      "Chỉ đóng cửa sử dụng nội lực và cắt đứt mọi giao thương quốc tế",
      "Bán toàn bộ tài nguyên nội lực để đổi lấy hàng tiêu dùng ngắn hạn"
    ],
    "correctIndex": 0,
    "hint": "Cần kết hợp hài hòa giữa tự chủ và hội nhập quốc tế.",
    "explanation": "Nội lực tạo nền tảng bền vững và tự chủ; ngoại lực (vốn, công nghệ, thị trường) tạo cú hích giúp rút ngắn thời gian phát triển."
  },
  {
    "id": "Geo10_W22_Q10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Các nguồn lực phát triển kinh tế & cơ cấu nền kinh tế",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trường hợp quốc gia nào sau đây minh chứng rõ nhất rằng vị trí địa lí thuận lợi và nguồn nhân lực chất lượng cao có thể bù đắp cho việc hạn chế về tài nguyên thiên nhiên?",
    "options": [
      "Xin-ga-po và Nhật Bản",
      "Các lãnh thổ không có dân cư thường trú ở Nam Cực",
      "Các quốc gia hoàn toàn tách biệt giao thương biển",
      "Các nước chỉ xuất khẩu dầu mỏ thô không chế biến"
    ],
    "correctIndex": 0,
    "hint": "Cả hai quốc gia châu Á này đều rất ít khoáng sản, diện tích hẹp.",
    "explanation": "Xin-ga-po (vị trí ngã tư hàng hải quốc tế) và Nhật Bản (nhân lực, công nghệ hàng đầu) vươn lên thành nền kinh tế phát triển dù ít tài nguyên."
  },
  {
    "id": "Geo10_W23_Q1",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tiêu chí đánh giá phát triển kinh tế & tổ chức lãnh thổ kinh tế",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tổng sản phẩm trong nước (GDP) là:",
    "options": [
      "Tổng giá trị hàng hóa xuất khẩu trừ đi hàng hóa nhập khẩu",
      "Tổng số tiền mặt đang lưu hành tại các ngân hàng thương mại",
      "Tổng giá trị thị trường của tất cả hàng hóa và dịch vụ cuối cùng được sản xuất ra trong phạm vi lãnh thổ một nước trong một thời kì nhất định",
      "Tổng thu nhập của công dân một nước không kể đang sống ở trong hay ngoài nước"
    ],
    "correctIndex": 2,
    "hint": "Chú ý cụm từ 'trong nước' gắn với yếu tố lãnh thổ.",
    "explanation": "GDP tính toàn bộ sản phẩm hàng hóa và dịch vụ cuối cùng tạo ra trên phạm vi lãnh thổ quốc gia (kể cả doanh nghiệp nước ngoài đặt tại nước đó)."
  },
  {
    "id": "Geo10_W23_Q2",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tiêu chí đánh giá phát triển kinh tế & tổ chức lãnh thổ kinh tế",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tổng thu nhập quốc gia (GNI) khác với GDP ở điểm căn bản nào?",
    "options": [
      "GNI tính theo quyền sở hữu của công dân/quốc gia (cộng thu nhập ròng từ nước ngoài vào GDP)",
      "GNI chỉ tính giá trị của ngành nông nghiệp và lâm nghiệp",
      "GDP luôn nhỏ hơn GNI ở mọi quốc gia trên thế giới",
      "GNI chỉ tính riêng giá trị hàng hóa bán trong siêu thị"
    ],
    "correctIndex": 0,
    "hint": "GNI = GDP + thu nhập ròng từ nước ngoài.",
    "explanation": "GDP đo theo ranh giới lãnh thổ, còn GNI đo thu nhập thuộc về cư dân/tổ chức của quốc gia đó (bao gồm thu nhập nhận về trừ phần trả ra nước ngoài)."
  },
  {
    "id": "Geo10_W23_Q3",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tiêu chí đánh giá phát triển kinh tế & tổ chức lãnh thổ kinh tế",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chỉ tiêu GDP bình quân đầu người (GDP/người) được dùng chủ yếu để phản ánh:",
    "options": [
      "Mức độ ô nhiễm không khí ở từng thành phố",
      "Tỉ lệ gia tăng dân số tự nhiên hằng năm",
      "Tổng chiều dài đường biên giới trên đất liền",
      "Quy mô sản lượng kinh tế tính trung bình trên mỗi người dân của quốc gia"
    ],
    "correctIndex": 3,
    "hint": "Công thức = Tổng GDP / Tổng số dân.",
    "explanation": "GDP bình quân đầu người thường được dùng làm chỉ số tham khảo quan trọng về trình độ phát triển kinh tế và mức sống trung bình tương đối."
  },
  {
    "id": "Geo10_W23_Q4",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tiêu chí đánh giá phát triển kinh tế & tổ chức lãnh thổ kinh tế",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vì sao một số quốc gia có tổng GDP rất lớn nhưng GDP bình quân đầu người lại chỉ ở mức trung bình?",
    "options": [
      "Do quốc gia đó không có ngành công nghiệp dịch vụ",
      "Do lãnh thổ nằm hoàn toàn trên bán cầu Nam",
      "Do quy mô dân số của quốc gia đó rất đông",
      "Do tỉ lệ đô thị hóa đạt 100%"
    ],
    "correctIndex": 2,
    "hint": "So sánh mẫu số (số dân) trong phép chia GDP / dân số.",
    "explanation": "Các nước đông dân như Ấn Độ, Trung Quốc có quy mô nền kinh tế (tổng GDP) thuộc tốp đầu thế giới nhưng khi chia cho trên 1,4 tỉ dân thì bình quân đầu người thấp hơn các nước nhỏ giàu có."
  },
  {
    "id": "Geo10_W23_Q5",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tiêu chí đánh giá phát triển kinh tế & tổ chức lãnh thổ kinh tế",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quốc gia có GDP năm 2025 là 450 tỉ USD và dân số trung bình là 100 triệu người. GDP bình quân đầu người của quốc gia đó là:",
    "options": [
      "4 050 USD/người",
      "4 500 USD/người",
      "45 000 USD/người",
      "450 USD/người"
    ],
    "correctIndex": 1,
    "hint": "Đổi 450 tỉ USD / 100 triệu người = 450 000 triệu / 100 triệu.",
    "explanation": "GDP/người = 450 000 000 000 / 100 000 000 = 4 500 USD/người."
  },
  {
    "id": "Geo10_W23_Q6",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tiêu chí đánh giá phát triển kinh tế & tổ chức lãnh thổ kinh tế",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Một nước có GDP là 300 tỉ USD, thu nhập của công dân/doanh nghiệp nước này từ nước ngoài gửi về là 25 tỉ USD, và thu nhập của người/doanh nghiệp nước ngoài tạo ra trong nước chuyển ra ngoài là 45 tỉ USD. GNI của nước đó là:",
    "options": [
      "320 tỉ USD",
      "230 tỉ USD",
      "370 tỉ USD",
      "280 tỉ USD"
    ],
    "correctIndex": 3,
    "hint": "GNI = GDP + (thu vào từ nước ngoài - chi trả ra nước ngoài).",
    "explanation": "Thu nhập ròng từ nước ngoài = 25 - 45 = -20 tỉ USD. Vậy GNI = 300 + (-20) = 280 tỉ USD."
  },
  {
    "id": "Geo10_W23_Q7",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tiêu chí đánh giá phát triển kinh tế & tổ chức lãnh thổ kinh tế",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi sử dụng cơ cấu kinh tế theo ngành (GDP) để đánh giá trình độ phát triển kinh tế, nhận xét nào đúng?",
    "options": [
      "Một nước phát triển không cần có ngành thương mại và tài chính",
      "Tỉ trọng nông nghiệp càng cao chứng tỏ trình độ công nghiệp hóa càng vượt trội",
      "Tỉ trọng khu vực dịch vụ và công nghiệp hiện đại càng cao thường gắn với trình độ phát triển càng cao",
      "Cơ cấu kinh tế không thay đổi trong suốt hàng trăm năm phát triển"
    ],
    "correctIndex": 2,
    "hint": "So sánh cơ cấu GDP của nước phát triển (dịch vụ ~70%) với nước kém phát triển.",
    "explanation": "Quá trình phát triển kinh tế thể hiện qua việc nâng cao tỉ trọng công nghiệp chế biến, công nghệ cao và dịch vụ chất lượng cao trong GDP."
  },
  {
    "id": "Geo10_W23_Q8",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tiêu chí đánh giá phát triển kinh tế & tổ chức lãnh thổ kinh tế",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Hạn chế của việc chỉ dùng duy nhất GDP/người để đánh giá chất lượng sống của người dân một quốc gia là:",
    "options": [
      "Chỉ tính được ở các nước có diện tích dưới 100 000 km²",
      "Hoàn toàn không liên quan gì đến sản lượng kinh tế",
      "Chưa phản ánh được sự bất bình đẳng thu nhập, giáo dục, y tế và chất lượng môi trường",
      "Không thể quy đổi ra đồng đô la Mỹ (USD) để so sánh"
    ],
    "correctIndex": 2,
    "hint": "Vì thế Liên Hợp Quốc bổ sung thêm chỉ số phát triển con người (HDI).",
    "explanation": "GDP/người chỉ là con số trung bình kinh tế, không đo trực tiếp chênh lệch giàu nghèo, tuổi thọ, học vấn hay ô nhiễm môi trường."
  },
  {
    "id": "Geo10_W23_Q9",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tiêu chí đánh giá phát triển kinh tế & tổ chức lãnh thổ kinh tế",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Trong các nước đang thu hút lượng vốn đầu tư trực tiếp nước ngoài (FDI) rất lớn, tương quan thường thấy giữa GDP và GNI là:",
    "options": [
      "GDP và GNI luôn bằng 0 ở mọi năm tài chính",
      "GNI luôn gấp đôi GDP vì không có doanh nghiệp nước ngoài",
      "GDP chỉ bằng một nửa giá trị xuất khẩu",
      "GDP thường lớn hơn GNI do một phần lợi nhuận của doanh nghiệp FDI được chuyển về nước sở tại"
    ],
    "correctIndex": 3,
    "hint": "Doanh nghiệp FDI sản xuất trong lãnh thổ (tính vào GDP) nhưng chuyển lợi nhuận về nước mẹ.",
    "explanation": "Ở các nước nhận nhiều vốn FDI, phần lợi nhuận trả cho nhà đầu tư nước ngoài khiến thu nhập ròng từ nước ngoài âm, dẫn tới GNI < GDP."
  },
  {
    "id": "Geo10_W23_Q10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Tiêu chí đánh giá phát triển kinh tế & tổ chức lãnh thổ kinh tế",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Việc chuyển đổi tính toán sản xuất sang hướng tổ chức lãnh thổ kinh tế hợp lí (như vùng kinh tế trọng điểm, khu công nghiệp tập trung, cụm liên kết ngành) mang lại lợi ích cốt lõi nào?",
    "options": [
      "Làm triệt tiêu hoàn toàn giao thương giữa các địa phương",
      "Tận dụng lợi thế so sánh của từng vùng, chia sẻ hạ tầng và tăng hiệu quả liên kết sản xuất",
      "Đẩy mạnh việc lãng phí đất đai và năng lượng ở vùng nông thôn",
      "Khiến mọi vùng đều phải sản xuất cùng một loại hàng hóa giống hệt nhau"
    ],
    "correctIndex": 1,
    "hint": "Tổ chức không gian nhằm tối ưu hóa nguồn lực và lợi thế vùng.",
    "explanation": "Tổ chức lãnh thổ kinh tế hợp lí giúp khai thác tối đa thế mạnh từng vùng, tiết kiệm chi phí vận chuyển - hạ tầng và thúc đẩy liên kết vùng."
  },
  {
    "id": "Geo10_W24_Q1",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển nông nghiệp",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tư liệu sản xuất chủ yếu và không thể thay thế trong ngành trồng trọt là:",
    "options": [
      "Đất trồng",
      "Xưởng đúc thép",
      "Máy vi tính",
      "Dầu mỏ dưới đáy biển"
    ],
    "correctIndex": 0,
    "hint": "Sản xuất nông nghiệp gắn chặt với bề mặt đất đai.",
    "explanation": "Trong nông nghiệp, đất trồng là tư liệu sản xuất chủ yếu và đặc biệt không thể thay thế hoàn toàn bằng tư liệu khác."
  },
  {
    "id": "Geo10_W24_Q2",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển nông nghiệp",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc điểm nổi bật tạo nên tính mùa vụ rõ rệt trong sản xuất nông nghiệp là:",
    "options": [
      "Máy móc nông nghiệp chỉ chạy được vào mùa đông",
      "Đối tượng sản xuất là cơ thể sống (cây trồng, vật nuôi) phụ thuộc vào quy luật sinh học và thời tiết, khí hậu",
      "Nhà nước cấm thu hoạch nông sản vào ban ngày",
      "Sản phẩm nông nghiệp chỉ được mua bán vào tháng 1 hằng năm"
    ],
    "correctIndex": 1,
    "hint": "Thời gian sinh trưởng và phát triển của sinh vật không giống nhau.",
    "explanation": "Cây trồng và vật nuôi chịu sự chi phối của quy luật sinh học và điều kiện tự nhiên theo mùa, làm xuất hiện tính mùa vụ trong nông nghiệp."
  },
  {
    "id": "Geo10_W24_Q3",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển nông nghiệp",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân tố tự nhiên nào ảnh hưởng trực tiếp đến cơ cấu cây trồng và năng suất mùa màng thông qua chế độ nhiệt, lượng mưa và độ ẩm?",
    "options": [
      "Loại đá mẹ granit ở độ sâu 500 m",
      "Khí hậu và nguồn nước",
      "Vận tốc dòng hải lưu ở Bắc Cực",
      "Trữ lượng than đá trong lòng đất"
    ],
    "correctIndex": 1,
    "hint": "Mỗi loài cây như lúa gạo, lúa mì hay cà phê cần nhiệt - ẩm riêng.",
    "explanation": "Khí hậu quyết định khả năng sinh trưởng, số vụ gieo trồng trong năm và cơ cấu cây trồng; nguồn nước đảm bảo tưới tiêu cho sản xuất."
  },
  {
    "id": "Geo10_W24_Q4",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển nông nghiệp",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nhân tố kinh tế - xã hội nào quyết định quy mô sản xuất, hướng chuyên môn hóa và giá cả tiêu thụ nông sản?",
    "options": [
      "Khoảng cách từ vùng trồng đến Xích đạo",
      "Độ dốc của địa hình đồi núi",
      "Thị trường tiêu thụ",
      "Độ phì tự nhiên của lớp đất phù sa"
    ],
    "correctIndex": 2,
    "hint": "Sản xuất hàng hóa phải gắn liền với nhu cầu đầu ra.",
    "explanation": "Thị trường tiêu thụ (trong nước và xuất khẩu) định hướng người nông dân trồng gì, nuôi gì và quy mô lớn nhỏ ra sao."
  },
  {
    "id": "Geo10_W24_Q5",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển nông nghiệp",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Để khắc phục dần tính mùa vụ và giảm sự lệ thuộc vào thời tiết bất thường, nông nghiệp hiện đại thường đẩy mạnh biện pháp nào?",
    "options": [
      "Bỏ hoang ruộng đất vào tất cả các tháng có mưa",
      "Chỉ trồng một loại cây duy nhất kéo dài suốt 10 năm",
      "Xây dựng hệ thống thủy lợi, ứng dụng nhà kính, chọn tạo giống chịu hạn - ngắn ngày và đa dạng hóa cây trồng",
      "Ngừng hoàn toàn việc sử dụng phân bón và kĩ thuật tưới"
    ],
    "correctIndex": 2,
    "hint": "Kết hợp khoa học công nghệ và hạ tầng thủy lợi.",
    "explanation": "Công nghệ sinh học (giống mới), nhà kính, tưới tiết kiệm và đa dạng hóa sản xuất giúp chủ động hơn trước thời tiết và phân bố đều lao động."
  },
  {
    "id": "Geo10_W24_Q6",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển nông nghiệp",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Xu hướng phát triển nông nghiệp bền vững và nông nghiệp công nghệ cao trên thế giới hiện nay chú trọng:",
    "options": [
      "Đốt phá toàn bộ rừng tự nhiên để mở rộng diện tích đất canh tác",
      "Nông nghiệp hữu cơ, tiết kiệm nước, giảm hóa chất độc hại và truy xuất nguồn gốc sản phẩm",
      "Sử dụng nước thải công nghiệp chưa xử lí để tưới rau",
      "Tăng gấp nhiều lần lượng thuốc trừ sâu hóa học trên mỗi hecta"
    ],
    "correctIndex": 1,
    "hint": "Hướng tới bảo vệ sức khỏe người tiêu dùng và môi trường sinh thái.",
    "explanation": "Nông nghiệp xanh, hữu cơ và chính xác (cảm biến, IoT) giúp nâng chất lượng nông sản, giảm phát thải và bảo vệ độ phì đất lâu dài."
  },
  {
    "id": "Geo10_W24_Q7",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển nông nghiệp",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Cặp sản xuất nào cho thấy rõ ảnh hưởng của yếu tố địa hình và đất đai đến phân bố cây trồng?",
    "options": [
      "Lúa nước trồng chủ yếu trên đỉnh núi băng tuyết; cà phê trồng dưới bãi ngập mặn ven biển",
      "Cây ăn quả ôn đới chỉ trồng ở trung tâm hoang mạc Xa-ha-ra",
      "Lúa nước tập trung ở đồng bằng phù sa; cây công nghiệp lâu năm (cà phê, chè) phát triển mạnh trên đồi núi, cao nguyên đất feralit/bazan",
      "Rừng ngập mặn chỉ trồng ở cao nguyên khô nóng"
    ],
    "correctIndex": 2,
    "hint": "Liên hệ ngay vùng đồng bằng sông Cửu Long và vùng Tây Nguyên của Việt Nam.",
    "explanation": "Đồng bằng phù sa bằng phẳng thuận lợi cho cây lương thực; vùng đất đỏ bazan/feralit thoát nước tốt trên cao nguyên thích hợp cây công nghiệp lâu năm."
  },
  {
    "id": "Geo10_W24_Q8",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển nông nghiệp",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vai trò không thể thay thế của ngành nông nghiệp đối với nền kinh tế - xã hội là:",
    "options": [
      "Cung cấp lương thực, thực phẩm cho con người và nguyên liệu cho nhiều ngành công nghiệp chế biến",
      "Tạo ra toàn bộ sản lượng điện hạt nhân cho thế giới",
      "Sản xuất trực tiếp vi mạch bán dẫn và vệ tinh viễn thông",
      "Khai thác dầu thô ngoài thềm lục địa sâu"
    ],
    "correctIndex": 0,
    "hint": "An ninh lương thực là nền tảng ổn định của mọi quốc gia.",
    "explanation": "Nông nghiệp đảm bảo an ninh lương thực - thực phẩm, cung cấp nguyên liệu cho công nghiệp nhẹ/thực phẩm và tạo việc làm cho hàng tỉ người."
  },
  {
    "id": "Geo10_W24_Q9",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển nông nghiệp",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Vì sao các nước phát triển (như Hoa Kỳ, Hà Lan) dù tỉ lệ lao động nông nghiệp rất thấp (chỉ 1 - 3%) nhưng vẫn xuất khẩu nông sản hàng đầu thế giới?",
    "options": [
      "Do họ nhập khẩu 100% thực phẩm rồi không tiêu thụ",
      "Do người dân ở đó không ăn lương thực thực phẩm",
      "Do diện tích đất nông nghiệp của Hà Lan lớn nhất thế giới",
      "Do mức độ cơ giới hóa, tự động hóa, ứng dụng công nghệ sinh học và trình độ thâm canh rất cao"
    ],
    "correctIndex": 3,
    "hint": "Năng suất lao động quyết định tổng sản lượng hàng hóa.",
    "explanation": "Nhờ khoa học công nghệ, máy móc hiện đại và tổ chức trang trại lớn, năng suất nông nghiệp tại các nước phát triển vượt xa phương thức thủ công."
  },
  {
    "id": "Geo10_W24_Q10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển nông nghiệp",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khác với công nghiệp (có thể bố trí tập trung trong không gian hẹp), sản xuất nông nghiệp có đặc điểm phân bố không gian là:",
    "options": [
      "Hoàn toàn không phụ thuộc vào diện tích đất đai",
      "Luôn tập trung toàn bộ vào khu trung tâm thủ đô",
      "Chỉ đặt được trong các tầng hầm bê tông sâu dưới lòng đất",
      "Phân tán trên bề mặt lãnh thổ rộng lớn"
    ],
    "correctIndex": 3,
    "hint": "Trồng lúa hay chăn nuôi thả đồng đều cần diện tích đất rộng.",
    "explanation": "Do sử dụng đất làm tư liệu sản xuất chính và gắn với điều kiện tự nhiên từng vùng, nông nghiệp luôn mang tính phân tán rộng theo không gian."
  },
  {
    "id": "Geo10_W25_Q1",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí các ngành trồng trọt và chăn nuôi trên thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ba cây lương thực chính quan trọng nhất trên thế giới là:",
    "options": [
      "Cà phê, chè và hồ tiêu",
      "Cao su, bông và đay",
      "Khoai tây, nho và ô-liu",
      "Lúa gạo, lúa mì và ngô"
    ],
    "correctIndex": 3,
    "hint": "Cung cấp phần lớn năng lượng tinh bột cho nhân loại.",
    "explanation": "Lúa gạo, lúa mì và ngô là ba cây lương thực chủ đạo nuôi sống phần lớn dân số thế giới."
  },
  {
    "id": "Geo10_W25_Q2",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí các ngành trồng trọt và chăn nuôi trên thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cây lúa gạo ưa điều kiện khí hậu nào và phân bố tập trung chủ yếu ở đâu?",
    "options": [
      "Khí hậu cận cực; tập trung ở vùng đài nguyên Nga",
      "Khí hậu cực lạnh băng tuyết; tập trung ở Bắc Âu",
      "Khí hậu nóng ẩm, nhiều nước; tập trung mạnh ở vùng gió mùa châu Á (Đông Á, Nam Á, Đông Nam Á)",
      "Khí hậu hoang mạc khô hạn; tập trung ở trung tâm Xa-ha-ra"
    ],
    "correctIndex": 2,
    "hint": "Gắn với nền văn minh lúa nước châu Á.",
    "explanation": "Lúa gạo đòi hỏi nền nhiệt cao, độ ẩm lớn và đất phù sa giữ nước; trên 80% sản lượng lúa gạo thế giới đến từ châu Á gió mùa."
  },
  {
    "id": "Geo10_W25_Q3",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí các ngành trồng trọt và chăn nuôi trên thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "So với lúa gạo, cây lúa mì thích hợp hơn với kiểu vùng khí hậu nào?",
    "options": [
      "Khí hậu ôn đới và cận nhiệt, có mùa đông lạnh và tương đối khô ráo",
      "Khí hậu xích đạo nóng ẩm mưa quanh năm trên 3 000 mm",
      "Vùng ngập mặn cửa sông ven biển nhiệt đới",
      "Vùng đầm lầy lầy lội luôn ngập sâu 1 m"
    ],
    "correctIndex": 0,
    "hint": "Là lương thực chính của châu Âu, Bắc Mỹ, Ô-xtrây-li-a và bắc Trung Quốc.",
    "explanation": "Lúa mì chịu lạnh và chịu hạn tốt hơn lúa gạo, phân bố rộng ở đồng bằng thảo nguyên ôn đới và cận nhiệt (Hoa Kỳ, Ca-na-đa, Nga, châu Âu, Ấn Độ, Trung Quốc)."
  },
  {
    "id": "Geo10_W25_Q4",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí các ngành trồng trọt và chăn nuôi trên thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Cây cà phê, cao su và ca cao thuộc nhóm cây trồng nào và thích hợp với đới khí hậu nào?",
    "options": [
      "Cây công nghiệp nhiệt đới",
      "Cây rau màu cận cực",
      "Cây lấy gỗ lá kim phương bắc",
      "Cây lương thực ôn đới"
    ],
    "correctIndex": 0,
    "hint": "Các nước xuất khẩu lớn: Bra-xin, Việt Nam, In-đô-nê-xi-a, Thái Lan, Bờ Biển Ngà.",
    "explanation": "Cà phê, cao su, ca cao là các cây công nghiệp lâu năm đặc trưng của vùng nhiệt đới nóng ẩm, đất thoát nước tốt (như đất đỏ bazan)."
  },
  {
    "id": "Geo10_W25_Q5",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí các ngành trồng trọt và chăn nuôi trên thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao ngành chăn nuôi lợn trên thế giới thường phân bố tập trung gần các vùng trồng nhiều lương thực (như đồng bằng Trung Quốc, châu Âu, Hoa Kỳ)?",
    "options": [
      "Vì lợn là vật nuôi tạp ăn, sử dụng trực tiếp nguồn thức ăn chủ yếu từ hoa màu và phụ phẩm lương thực (ngô, ngũ cốc, cám gạo)",
      "Vì thịt lợn chỉ tiêu thụ được ở gần vĩ độ cực Nam",
      "Vì lợn phải ăn hoàn toàn cỏ khô tự nhiên trên núi đá",
      "Vì lợn chỉ sống được ở vùng hoang mạc cát không có cỏ"
    ],
    "correctIndex": 0,
    "hint": "Chăn nuôi lợn gắn chặt với cơ sở thức ăn là ngũ cốc và vùng đông dân.",
    "explanation": "Khác với trâu bò gặm cỏ trên đồng cỏ rộng, chăn nuôi lợn phụ thuộc lớn vào nguồn thức ăn từ trồng trọt (ngô, ngũ cốc) và gần thị trường tiêu thụ."
  },
  {
    "id": "Geo10_W25_Q6",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí các ngành trồng trọt và chăn nuôi trên thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Loài vật nuôi nào rất thích hợp với khí hậu khô hạn, phát triển mạnh trên các thảo nguyên và bán hoang mạc ở Ô-xtrây-li-a, Trung Quốc, Niu Di-lân?",
    "options": [
      "Vịt đồng",
      "Trâu nước",
      "Cừu",
      "Tôm sú"
    ],
    "correctIndex": 2,
    "hint": "Nổi tiếng với sản phẩm len và thịt.",
    "explanation": "Cừu chịu khô hạn tốt và gặm được cỏ ngắn, là vật nuôi thế mạnh ở các vùng thảo nguyên khô của Ô-xtrây-li-a, Trung Quốc, Niu Di-lân."
  },
  {
    "id": "Geo10_W25_Q7",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí các ngành trồng trọt và chăn nuôi trên thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự phát triển của ngành chăn nuôi bò sữa quy mô lớn thường gắn chặt với điều kiện nào?",
    "options": [
      "Đồng cỏ xanh tốt, nguồn thức ăn chế biến ổn định, khí hậu mát mẻ và gần thị trường tiêu thụ đô thị lớn",
      "Khu vực hoang mạc khô nóng không có nước uống",
      "Vùng đầm lầy ngập mặn quanh năm",
      "Nơi cách xa hoàn toàn các khu dân cư và thiếu đường giao thông"
    ],
    "correctIndex": 0,
    "hint": "Sữa tươi cần được bảo quản lạnh và vận chuyển nhanh tới người tiêu dùng.",
    "explanation": "Bò sữa ưa khí hậu mát ẩm (Tây Âu, Niu Di-lân, Hoa Kỳ) hoặc công nghệ chuồng lạnh, đồng thời đòi hỏi gần thị trường lớn và khâu chế biến sữa."
  },
  {
    "id": "Geo10_W25_Q8",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí các ngành trồng trọt và chăn nuôi trên thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Cây mía và cây củ cải đường khác nhau cơ bản về phân bố địa lí như thế nào?",
    "options": [
      "Cả hai đều chỉ trồng được ở vùng đài nguyên lạnh giá",
      "Mía chỉ trồng ở châu Âu; củ cải đường chỉ trồng ở vùng Xích đạo",
      "Mía là cây công nghiệp nhiệt đới - cận nhiệt; củ cải đường là cây công nghiệp ôn đới",
      "Hai loài đều là cây lương thực mọc hoang dưới biển"
    ],
    "correctIndex": 2,
    "hint": "Liên hệ Bra-xin, Ấn Độ (mía) với Đức, Pháp, Nga (củ cải đường).",
    "explanation": "Mía cần nhiệt độ cao và ẩm (vùng nhiệt đới); củ cải đường chịu lạnh tốt, phát triển mạnh ở vùng ôn đới châu Âu và Bắc Mỹ."
  },
  {
    "id": "Geo10_W25_Q9",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí các ngành trồng trọt và chăn nuôi trên thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Cây ngô có ưu thế nổi bật nào khiến diện tích trồng trọt của nó mở rộng rất nhanh ở nhiều châu lục hiện nay?",
    "options": [
      "Chỉ cần 5 ngày từ khi gieo hạt đến khi thu hoạch",
      "Không cần bất kì ánh sáng Mặt Trời hay nước tưới nào",
      "Có thể mọc xanh tốt trên lớp băng tuyết dày 10 m",
      "Dễ thích nghi khí hậu (cả nhiệt đới, cận nhiệt và ôn đới ấm), đồng thời vừa làm lương thực vừa làm thức ăn chăn nuôi và nguyên liệu công nghiệp (dầu ăn, nhiên liệu sinh học)"
    ],
    "correctIndex": 3,
    "hint": "Hoa Kỳ là nước sản xuất ngô hàng đầu thế giới với 'Vành đai ngô'.",
    "explanation": "Tính thích nghi rộng và giá trị đa dụng (lương thực, thức ăn gia súc, cồn sinh học) khiến ngô trở thành cây trồng quan trọng hàng đầu."
  },
  {
    "id": "Geo10_W25_Q10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí các ngành trồng trọt và chăn nuôi trên thế giới",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong nền nông nghiệp hiện đại của các nước phát triển, vai trò của ngành chăn nuôi có xu hướng biến đổi ra sao so với trồng trọt?",
    "options": [
      "Tất cả vật nuôi đều chỉ dùng để lấy sức kéo cày bừa",
      "Năng suất thịt và sữa giảm mạnh xuống mức tối thiểu",
      "Tỉ trọng giá trị của ngành chăn nuôi ngày càng tăng và có thể chiếm ưu thế cao hơn trồng trọt trong cơ cấu nông nghiệp",
      "Ngành chăn nuôi bị loại bỏ hoàn toàn để nhường đất cho lúa nước"
    ],
    "correctIndex": 2,
    "hint": "Đời sống tăng lên làm nhu cầu đạm động vật (thịt, trứng, sữa) tăng cao.",
    "explanation": "Khi thu nhập người dân tăng, cơ cấu bữa ăn dịch chuyển sang giàu đạm khiến chăn nuôi trang trại công nghiệp chiếm tỉ trọng rất cao ở các nước phát triển."
  },
  {
    "id": "Geo10_W26_Q1",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí lâm nghiệp, thủy sản & tổ chức lãnh thổ nông nghiệp",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Lâm nghiệp bao gồm hai nhóm hoạt động cơ bản nào?",
    "options": [
      "Sản xuất phân bón hóa học từ dầu mỏ",
      "Chỉ khai thác gỗ tự nhiên cho đến khi cạn kiệt",
      "Trồng rừng, bảo vệ - khoanh nuôi rừng và khai thác, chế biến lâm sản hợp lí",
      "Chỉ đánh bắt cá nước ngọt trên sông"
    ],
    "correctIndex": 2,
    "hint": "Gắn chặt giữa khâu khai thác và khâu phục hồi tài nguyên rừng.",
    "explanation": "Lâm nghiệp vừa đảm bảo cung cấp gỗ, lâm sản vừa giữ vai trò trồng mới, khoanh nuôi, bảo vệ hệ sinh thái rừng."
  },
  {
    "id": "Geo10_W26_Q2",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí lâm nghiệp, thủy sản & tổ chức lãnh thổ nông nghiệp",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vai trò sinh thái vô cùng to lớn của rừng đối với môi trường Trái Đất là:",
    "options": [
      "Làm tăng nhiệt độ toàn cầu và gây ra hiệu ứng nhà kính",
      "Ngăn cản quá trình thấm nước bổ cập nước ngầm",
      "Điều hòa khí hậu, hấp thụ CO2, nhả O2, hạn chế xói mòn đất, chống lũ lụt và bảo tồn đa dạng sinh học",
      "Làm tăng tốc độ sạt lở đất và hoang mạc hóa"
    ],
    "correctIndex": 2,
    "hint": "Rừng thường được ví như 'lá phổi xanh' của hành tinh.",
    "explanation": "Rừng điều tiết dòng chảy, giữ đất, thanh lọc không khí (hấp thụ khí nhà kính) và bảo vệ hàng triệu loài sinh vật."
  },
  {
    "id": "Geo10_W26_Q3",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí lâm nghiệp, thủy sản & tổ chức lãnh thổ nông nghiệp",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thủy sản bao gồm hai lĩnh vực hoạt động chính nào?",
    "options": [
      "Khai thác (đánh bắt) thủy sản và nuôi trồng thủy sản",
      "Trồng lúa nước và chăn nuôi gia cầm",
      "Khai thác dầu khí và luyện kim màu",
      "Chế biến gỗ và sản xuất giấy"
    ],
    "correctIndex": 0,
    "hint": "Sản lượng nuôi trồng hiện nay đang tăng nhanh hơn đánh bắt tự nhiên.",
    "explanation": "Ngành thủy sản gồm đánh bắt (nội địa, ven bờ, xa bờ) và nuôi trồng (nước ngọt, nước lợ, nước mặn)."
  },
  {
    "id": "Geo10_W26_Q4",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí lâm nghiệp, thủy sản & tổ chức lãnh thổ nông nghiệp",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vì sao trong những thập kỉ gần đây, ngành nuôi trồng thủy sản thế giới lại tăng trưởng nhanh hơn so với khai thác tự nhiên?",
    "options": [
      "Nước biển hiện nay đã đóng băng nên tàu cá không ra khơi được",
      "Cá nuôi trồng hoàn toàn không cần thức ăn và nước sạch",
      "Con người đã ngừng ăn hải sản đánh bắt từ biển",
      "Nguồn lợi cá tự nhiên ven bờ suy giảm do khai thác quá mức; nuôi trồng chủ động được sản lượng, giống loài và chất lượng"
    ],
    "correctIndex": 3,
    "hint": "So sánh tính chủ động và áp lực bảo vệ nguồn lợi biển.",
    "explanation": "Đánh bắt tự nhiên chạm giới hạn sinh thái, trong khi nuôi trồng ứng dụng công nghệ mới giúp kiểm soát tốt chất lượng và tăng sản lượng bền vững."
  },
  {
    "id": "Geo10_W26_Q5",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí lâm nghiệp, thủy sản & tổ chức lãnh thổ nông nghiệp",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Những quốc gia dẫn đầu thế giới về sản lượng gỗ tròn khai thác thường gắn với hai loại rừng lớn nào?",
    "options": [
      "Đài nguyên rêu và địa y quanh cực Bắc",
      "Thảm cây bụi gai trong hoang mạc Xa-ha-ra",
      "Rừng ngập mặn ven biển ở vùng cực Nam",
      "Rừng lá kim phương bắc (Nga, Ca-na-đa, Bắc Âu) và rừng nhiệt đới (Bra-xin, In-đô-nê-xi-a)"
    ],
    "correctIndex": 3,
    "hint": "Gỗ mềm từ rừng taiga phục vụ làm giấy, xây dựng; gỗ cứng từ rừng nhiệt đới.",
    "explanation": "Các vùng giàu tài nguyên rừng lớn nhất thế giới tập trung ở đai rừng lá kim (taiga) và vành đai rừng nhiệt đới ẩm."
  },
  {
    "id": "Geo10_W26_Q6",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí lâm nghiệp, thủy sản & tổ chức lãnh thổ nông nghiệp",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình thức tổ chức lãnh thổ nông nghiệp có trình độ sản xuất hàng hóa cao, quy mô lớn, chuyên môn hóa sâu và áp dụng cơ giới hóa mạnh ở Hoa Kỳ, Ô-xtrây-li-a là:",
    "options": [
      "Hộ nông dân tự cung tự cấp manh mún",
      "Nương rẫy du canh du cư",
      "Trang trại (nông trại hàng hóa hiện đại)",
      "Vườn cây gia đình không bán sản phẩm"
    ],
    "correctIndex": 2,
    "hint": "Sản xuất gắn chặt với thị trường và chuỗi giá trị nông sản.",
    "explanation": "Trang trại hàng hóa là hình thức tổ chức phổ biến ở nền nông nghiệp hiện đại, đạt năng suất và tỉ suất hàng hóa rất cao."
  },
  {
    "id": "Geo10_W26_Q7",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí lâm nghiệp, thủy sản & tổ chức lãnh thổ nông nghiệp",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Mục đích chính của việc đẩy mạnh đánh bắt xa bờ gắn với bảo vệ nguồn lợi ven bờ là:",
    "options": [
      "Tránh cạn kiệt nguồn hải sản gần bờ và khai thác bền vững các đàn cá lớn ngoài khơi",
      "Thu hẹp phạm vi vùng biển kinh tế của quốc gia",
      "Làm cho toàn bộ tàu thuyền không bao giờ quay về cảng",
      "Xả rác thải trực tiếp ra đại dương sâu"
    ],
    "correctIndex": 0,
    "hint": "Vùng biển gần bờ thường là nơi sinh sản của nhiều loài thủy sản.",
    "explanation": "Vùng ven bờ dễ bị đánh bắt kiệt quệ; chuyển dịch hợp lí ra xa bờ giúp bảo vệ bãi đẻ và nâng hiệu quả kinh tế gắn với bảo vệ chủ quyền biển."
  },
  {
    "id": "Geo10_W26_Q8",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí lâm nghiệp, thủy sản & tổ chức lãnh thổ nông nghiệp",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình thức 'thể tổng hợp nông nghiệp' hay 'vùng nông nghiệp chuyên môn hóa' được xây dựng nhằm:",
    "options": [
      "Xóa bỏ mọi sự khác biệt về khí hậu giữa các vùng lãnh thổ",
      "Bắt buộc vùng núi cao phải trồng lúa nước giống đồng bằng",
      "Hạn chế tối đa việc xuất khẩu nông sản ra thị trường nước ngoài",
      "Khai thác tối đa lợi thế sinh thái - kinh tế của từng vùng và liên kết chặt chẽ giữa sản xuất với công nghiệp chế biến"
    ],
    "correctIndex": 3,
    "hint": "Đúng nguyên tắc tổ chức lãnh thổ nông nghiệp hiện đại.",
    "explanation": "Vùng nông nghiệp chuyên môn hóa cho phép tập trung đầu tư hạ tầng, giống, chế biến theo đúng lợi thế so sánh của từng địa phương."
  },
  {
    "id": "Geo10_W26_Q9",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí lâm nghiệp, thủy sản & tổ chức lãnh thổ nông nghiệp",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Một trong những mối đe dọa nghiêm trọng nhất đối với ngành nuôi trồng thủy sản ven bờ hiện nay là:",
    "options": [
      "Tốc độ tự quay của Trái Đất thay đổi bất ngờ",
      "Ô nhiễm nguồn nước, dịch bệnh trên vật nuôi và biến đổi khí hậu (xâm nhập mặn, nước biển ấm lên)",
      "Áp suất khí quyển tăng lên gấp mười lần",
      "Hoạt động phun trào dung nham trên mọi cửa sông"
    ],
    "correctIndex": 1,
    "hint": "Môi trường nước sạch là điều kiện sống còn của tôm, cá nuôi.",
    "explanation": "Nước thải sinh hoạt/công nghiệp, thời tiết cực đoan và mật độ nuôi quá dày dễ bùng phát dịch bệnh và gây thiệt hại nặng cho nuôi trồng."
  },
  {
    "id": "Geo10_W26_Q10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Địa lí lâm nghiệp, thủy sản & tổ chức lãnh thổ nông nghiệp",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao việc trồng rừng ngập mặn ven biển ở các nước nhiệt đới như Việt Nam được xem là giải pháp đa mục tiêu rất hiệu quả?",
    "options": [
      "Vừa cung cấp gỗ lá kim làm giấy, vừa tạo sa mạc cát trắng ven biển",
      "Làm tăng độ mặn nước sông sâu vào tận nội đồng",
      "Khiến nhiệt độ khu vực ven biển tăng thêm 10 °C",
      "Vừa chống xói lở bờ biển, chắn sóng gió bão, hấp thụ cacbon, vừa tạo bãi đẻ cho thủy sản và phát triển du lịch sinh thái"
    ],
    "correctIndex": 3,
    "hint": "Giá trị tổng hợp về môi trường - kinh tế - phòng chống thiên tai.",
    "explanation": "Rừng ngập mặn là lá chắn tự nhiên giảm nhẹ thiên tai bão, triều cường, bảo vệ đa dạng sinh học và nâng sinh kế nuôi thủy sản sinh thái."
  },
  {
    "id": "Geo10_W27_Q1",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập giữa học kì 2 (Dân cư, Nguồn lực & Nông - Lâm - Ngư nghiệp)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "easy",
    "question": "(Ôn tập giữa kì 2) Chỉ tiêu nào phản ánh sự biến động dân số do cả sinh - tử và di cư gây ra trên một quốc gia?",
    "options": [
      "Tỉ suất tử thô",
      "Tỉ suất sinh thô",
      "Tỉ số giới tính khi sinh",
      "Tỉ suất gia tăng dân số thực tế"
    ],
    "correctIndex": 3,
    "hint": "Tổng hợp cả gia tăng tự nhiên và gia tăng cơ học.",
    "explanation": "Gia tăng dân số thực tế = gia tăng tự nhiên + gia tăng cơ học (chênh lệch nhập cư và xuất cư)."
  },
  {
    "id": "Geo10_W27_Q2",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập giữa học kì 2 (Dân cư, Nguồn lực & Nông - Lâm - Ngư nghiệp)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "easy",
    "question": "(Ôn tập giữa kì 2) Nhóm đất nông nghiệp nào rất thuận lợi cho phát triển cây lúa nước tại châu Á gió mùa?",
    "options": [
      "Đất băng tuyết vĩnh cửu vùng cực",
      "Đất xám hoang mạc khô cằn",
      "Đất phù sa màu mỡ ở các đồng bằng châu thổ sông lớn",
      "Đất đá vôi dốc đứng trên đỉnh núi"
    ],
    "correctIndex": 2,
    "hint": "Giữ nước tốt và được bồi đắp dinh dưỡng.",
    "explanation": "Lúa nước phát triển tối ưu trên đất phù sa bằng phẳng, nguồn nước tưới dồi dào ở các đồng bằng châu thổ."
  },
  {
    "id": "Geo10_W27_Q3",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập giữa học kì 2 (Dân cư, Nguồn lực & Nông - Lâm - Ngư nghiệp)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "easy",
    "question": "(Ôn tập giữa kì 2) Trong các nhân tố sau, nhân tố nào thuộc nhóm nguồn lực kinh tế - xã hội?",
    "options": [
      "Chiều dài đường bờ biển tự nhiên",
      "Trữ lượng quặng sắt trong lòng đất",
      "Khoa học công nghệ, vốn đầu tư và chất lượng nguồn nhân lực",
      "Lượng mưa trung bình năm của vùng"
    ],
    "correctIndex": 2,
    "hint": "Loại trừ ba yếu tố do thiên nhiên tạo sẵn.",
    "explanation": "Nguồn lực kinh tế - xã hội do con người và xã hội tạo ra (nhân lực, vốn, công nghệ, thị trường, cơ chế chính sách)."
  },
  {
    "id": "Geo10_W27_Q4",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập giữa học kì 2 (Dân cư, Nguồn lực & Nông - Lâm - Ngư nghiệp)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Ôn tập giữa kì 2) Một quốc gia có tổng số dân là 50 triệu người, trong đó dân số thành thị là 20 triệu người. Tỉ lệ dân thành thị của quốc gia này là:",
    "options": [
      "40%",
      "25%",
      "20%",
      "60%"
    ],
    "correctIndex": 0,
    "hint": "Tính (20 / 50) × 100%.",
    "explanation": "Tỉ lệ dân thành thị = (20 / 50) × 100% = 40% (tỉ lệ dân nông thôn là 60%)."
  },
  {
    "id": "Geo10_W27_Q5",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập giữa học kì 2 (Dân cư, Nguồn lực & Nông - Lâm - Ngư nghiệp)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Ôn tập giữa kì 2) So sánh giữa GDP và GNI, nhận định nào hoàn toàn chính xác?",
    "options": [
      "Hai chỉ số này lúc nào cũng hoàn toàn bằng nhau ở mọi nước",
      "GDP chỉ tính ngành công nghiệp, GNI chỉ tính ngành nông nghiệp",
      "GDP tính theo phạm vi lãnh thổ quốc gia, còn GNI tính theo quyền sở hữu của công dân/quốc gia đó",
      "GDP không thể chia cho tổng số dân để tính bình quân"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt yếu tố 'trong nước' và 'quốc gia'.",
    "explanation": "GDP = giá trị sản xuất trên lãnh thổ trong nước; GNI = GDP + thu nhập ròng từ nước ngoài."
  },
  {
    "id": "Geo10_W27_Q6",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập giữa học kì 2 (Dân cư, Nguồn lực & Nông - Lâm - Ngư nghiệp)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Ôn tập giữa kì 2) Sự phân bố không đồng đều của dân cư trên thế giới chịu tác động rõ rệt nhất của nhân tố nào về lâu dài?",
    "options": [
      "Độ lớn của góc nghiêng trục Trái Đất",
      "Cường độ phun trào macma giữa Đại Tây Dương",
      "Chiều quay của lực Cô-ri-ô-lít",
      "Trình độ phát triển kinh tế - xã hội và lịch sử khai thác lãnh thổ"
    ],
    "correctIndex": 3,
    "hint": "Các vùng kinh tế phát triển, đô thị lớn luôn thu hút đông dân.",
    "explanation": "Nhân tố kinh tế - xã hội (trình độ sản xuất, công nghiệp, dịch vụ, việc làm) quyết định sự phân bố dân cư hiện nay."
  },
  {
    "id": "Geo10_W27_Q7",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập giữa học kì 2 (Dân cư, Nguồn lực & Nông - Lâm - Ngư nghiệp)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Ôn tập giữa kì 2) Đặc điểm nào sau đây phản ánh đúng về cơ cấu dân số theo trình độ văn hóa cao?",
    "options": [
      "Tỉ suất tử trẻ em dưới 1 tuổi rất cao",
      "Tỉ trọng lao động giản đơn tăng nhanh nhất",
      "Tỉ lệ người biết chữ cao và số năm đi học trung bình dài",
      "Phần lớn dân số chưa từng đến trường học"
    ],
    "correctIndex": 2,
    "hint": "Hai thước đo chuẩn về học vấn dân cư.",
    "explanation": "Trình độ văn hóa cao thể hiện qua tỉ lệ biết chữ cao, số năm đi học trung bình lớn, góp phần nâng cao chất lượng nhân lực."
  },
  {
    "id": "Geo10_W27_Q8",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập giữa học kì 2 (Dân cư, Nguồn lực & Nông - Lâm - Ngư nghiệp)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "hard",
    "question": "(Ôn tập giữa kì 2) Tại sao ngành trồng trọt cây công nghiệp nhiệt đới (cà phê, cao su, chè) thường gắn chặt với khâu công nghiệp chế biến ngay tại vùng nguyên liệu?",
    "options": [
      "Vì sản phẩm sau chế biến luôn nặng gấp mười lần nguyên liệu tươi",
      "Vì máy móc chế biến không thể hoạt động trong nhà xưởng kín",
      "Nhiều nông sản dễ hư hỏng nhanh sau thu hoạch và cần sơ chế/chế biến để giữ chất lượng, tăng giá trị xuất khẩu",
      "Vì nhà nước cấm vận chuyển nông sản bằng đường bộ"
    ],
    "correctIndex": 2,
    "hint": "Liên hệ mủ cao su hay búp chè tươi sau khi hái.",
    "explanation": "Sơ chế tại chỗ giúp giảm hao hụt sau thu hoạch, giảm chi phí vận chuyển cồng kềnh và nâng cao giá trị kinh tế cho vùng trồng."
  },
  {
    "id": "Geo10_W27_Q9",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập giữa học kì 2 (Dân cư, Nguồn lực & Nông - Lâm - Ngư nghiệp)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "hard",
    "question": "(Ôn tập giữa kì 2) Ở một quốc gia đang có tỉ lệ dân nông thôn giảm nhanh nhưng hạ tầng đô thị chưa kịp mở rộng, thách thức bức thiết cần giải quyết song song là:",
    "options": [
      "Đầu tư hạ tầng giao thông - nhà ở xã hội - môi trường đô thị gắn với phát triển kinh tế nông thôn để điều tiết dòng di cư",
      "Ngừng xây dựng trường học và bệnh viện ở thành phố",
      "Cấm hoàn toàn người dân di chuyển giữa các tỉnh trong cả nước",
      "Chuyển toàn bộ ngân sách sang khai thác than đá thô"
    ],
    "correctIndex": 0,
    "hint": "Cân bằng giữa kéo giãn đô thị hóa và nâng chất lượng sống nông thôn.",
    "explanation": "Giải pháp bền vững là phát triển đô thị có quy hoạch đồng bộ kết hợp tạo việc làm, dịch vụ tốt ở nông thôn và các đô thị vệ tinh."
  },
  {
    "id": "Geo10_W27_Q10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập giữa học kì 2 (Dân cư, Nguồn lực & Nông - Lâm - Ngư nghiệp)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "hard",
    "question": "(Ôn tập giữa kì 2) Ghép đúng giữa cây trồng/vật nuôi chủ đạo và điều kiện phân bố điển hình nhất:",
    "options": [
      "Cừu lấy lông — đầm lầy ngập mặn vùng Xích đạo",
      "Lúa mì — đồng bằng thảo nguyên ôn đới và cận nhiệt tương đối khô ráo",
      "Cây cà phê — vùng khí hậu ôn đới lạnh có tuyết dày 6 tháng",
      "Lúa gạo — vùng băng giá vĩnh cửu quanh cực Bắc"
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra sự phù hợp sinh thái của từng loài nông nghiệp.",
    "explanation": "Lúa mì phù hợp khí hậu ôn đới - cận nhiệt khô mát; ba phương án còn lại đều ghép trái ngược điều kiện sinh thái."
  },
  {
    "id": "Geo10_W28_Q1",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển công nghiệp",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sản xuất công nghiệp bao gồm hai giai đoạn chính kế tiếp nhau là:",
    "options": [
      "Quảng cáo trực tuyến và vận chuyển bưu phẩm",
      "Đánh bắt cá ven bờ và phơi khô tại hộ gia đình",
      "Tác động vào đối tượng lao động để tạo nguyên liệu, rồi chế biến nguyên liệu thành tư liệu sản xuất và vật phẩm tiêu dùng",
      "Gieo trồng ngoài đồng ruộng và thu hoạch thủ công"
    ],
    "correctIndex": 2,
    "hint": "Hai giai đoạn không bắt buộc phải liền nhau về không gian hay thời gian.",
    "explanation": "Công nghiệp gồm hai giai đoạn rõ rệt: khai thác/tạo nguyên liệu và chế biến thành sản phẩm công nghiệp hoàn chỉnh."
  },
  {
    "id": "Geo10_W28_Q2",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển công nghiệp",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "So với sản xuất nông nghiệp, sản xuất công nghiệp có đặc điểm nổi bật là:",
    "options": [
      "Không tạo ra tư liệu sản xuất cho các ngành khác",
      "Có tính tập trung cao độ trong không gian và ít phụ thuộc trực tiếp vào thời tiết theo mùa",
      "Phân tán trên diện tích đất trồng rộng lớn và lệ thuộc hoàn toàn mùa vụ",
      "Chỉ sử dụng lao động thủ công không cần máy móc"
    ],
    "correctIndex": 1,
    "hint": "Một nhà máy rộng vài hecta có thể tạo giá trị lớn hơn hàng nghìn hecta đất nông nghiệp.",
    "explanation": "Công nghiệp tập trung cao về tư liệu sản xuất, nhân lực và sản phẩm trong không gian hẹp, ít bị chi phối trực tiếp bởi mùa vụ tự nhiên."
  },
  {
    "id": "Geo10_W28_Q3",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển công nghiệp",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân tố nào có tác động rất lớn tới sự phân bố của ngành công nghiệp khai khoáng?",
    "options": [
      "Độ màu mỡ của lớp đất phù sa mặt",
      "Vị trí và trữ lượng khoáng sản tự nhiên",
      "Mật độ siêu thị tại khu vực đó",
      "Chế độ gió phơn khô nóng theo mùa"
    ],
    "correctIndex": 1,
    "hint": "Muốn khai thác than, dầu khí hay quặng sắt thì phải đặt mỏ ngay nơi có trữ lượng.",
    "explanation": "Công nghiệp khai khoáng phụ thuộc chặt chẽ vào phân bố địa chất và trữ lượng các mỏ khoáng sản."
  },
  {
    "id": "Geo10_W28_Q4",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển công nghiệp",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nhóm nhân tố kinh tế - xã hội giữ vai trò quyết định đến sự phát triển và phân bố công nghiệp hiện đại là:",
    "options": [
      "Khoảng cách từ nhà máy tới cực Nam",
      "Dân cư - nguồn lao động, khoa học công nghệ, thị trường, vốn đầu tư và chính sách",
      "Chỉ riêng lượng mưa trung bình năm",
      "Độ cao trung bình của các dãy núi trẻ"
    ],
    "correctIndex": 1,
    "hint": "Những yếu tố xã hội giúp định hình công nghiệp công nghệ cao.",
    "explanation": "Trong thời đại mới, nhân lực chất lượng cao, tiến bộ khoa học - công nghệ, vốn, thị trường và chính sách quyết định chủ yếu năng lực công nghiệp."
  },
  {
    "id": "Geo10_W28_Q5",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển công nghiệp",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vai trò chủ đạo của công nghiệp trong nền kinh tế quốc dân thể hiện rõ nhất ở điểm nào?",
    "options": [
      "Xóa bỏ ngành dịch vụ tài chính và giao thông",
      "Giảm hoàn toàn nhu cầu đào tạo kĩ sư và công nhân",
      "Chỉ cung cấp trực tiếp gạo và rau xanh cho bữa ăn",
      "Cung cấp máy móc, thiết bị, năng lượng và tư liệu sản xuất cho toàn bộ các ngành kinh tế khác"
    ],
    "correctIndex": 3,
    "hint": "Thúc đẩy công nghiệp hóa, hiện đại hóa đất nước.",
    "explanation": "Công nghiệp tạo nền tảng vật chất - kĩ thuật hiện đại, nâng cao năng suất cho cả nông nghiệp lẫn dịch vụ và đảm bảo quốc phòng."
  },
  {
    "id": "Geo10_W28_Q6",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển công nghiệp",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao các nhà máy dệt may, da giày thường được bố trí gần những nơi đông dân cư?",
    "options": [
      "Vì ngành này đòi hỏi nguồn thủy điện cực lớn sát thác nước",
      "Vì nguyên liệu bông, da chỉ khai thác được dưới lòng đất đô thị",
      "Vì phải nằm ở độ cao trên 3 000 m so với mực nước biển",
      "Cần nguồn lao động dồi dào (phần lớn lao động phổ thông) và gần thị trường tiêu thụ lớn"
    ],
    "correctIndex": 3,
    "hint": "Đây là nhóm ngành công nghiệp tiêu thụ nhiều lao động và phục vụ đời sống.",
    "explanation": "Dệt may, da giày là ngành sử dụng nhiều lao động và sản phẩm phục vụ trực tiếp người dân nên thường gắn với vùng đông dân."
  },
  {
    "id": "Geo10_W28_Q7",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển công nghiệp",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Các ngành công nghiệp công nghệ cao (như sản xuất chip bán dẫn, điện tử - viễn thông, hàng không vũ trụ) ưu tiên đặt ở khu vực có lợi thế nào?",
    "options": [
      "Diện tích rừng nguyên sinh chưa có điện lưới",
      "Nguồn khoáng sản than đá thô dồi dào ngay cạnh xưởng",
      "Đội ngũ chuyên gia - lao động kĩ thuật cao, trung tâm nghiên cứu khoa học và hạ tầng kết nối tốt",
      "Chi phí vận chuyển quặng sắt rẻ nhất bằng sà lan"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ Thung lũng Silicon (Hoa Kỳ) gắn chặt với các trường đại học lớn.",
    "explanation": "Công nghiệp công nghệ cao ít phụ thuộc tài nguyên thô nhưng đòi hỏi nhân lực trình độ cao, tri thức, vốn lớn và hạ tầng hiện đại."
  },
  {
    "id": "Geo10_W28_Q8",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển công nghiệp",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao nhiều nhà máy xi măng hoặc luyện kim đen lại bố trí gần vùng nguyên liệu đá vôi, quặng sắt và than cốc?",
    "options": [
      "Vì các nhà máy này không cần giao thông vận tải",
      "Vì đá vôi chỉ sử dụng được ở nhiệt độ dưới 0 °C",
      "Để tránh xa mọi nguồn cung cấp điện năng",
      "Nhằm giảm mạnh chi phí vận chuyển nguyên liệu nặng, cồng kềnh và khối lượng lớn"
    ],
    "correctIndex": 3,
    "hint": "Một tấn thép cần nhiều tấn quặng và than đá.",
    "explanation": "Với ngành dùng nguyên liệu nặng, khối lượng hao hụt lớn khi luyện, đặt nhà máy gần vùng nguyên liệu giúp tiết kiệm đáng kể chi phí vận chuyển."
  },
  {
    "id": "Geo10_W28_Q9",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển công nghiệp",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Sự phân công lao động quốc tế trong công nghiệp hiện nay có xu hướng chuyển dịch rõ rệt như thế nào?",
    "options": [
      "Các khâu thâm dụng lao động giản đơn dịch chuyển sang nước đang phát triển; khâu nghiên cứu (R&D), thiết kế và công nghệ lõi tập trung ở nước phát triển",
      "Mọi quốc gia đều ngừng mua bán linh kiện qua biên giới",
      "Các nước phát triển chỉ tập trung vào khai thác gỗ thủ công",
      "Toàn bộ nhà máy sản xuất hàng tiêu dùng đều đóng cửa ở châu Á"
    ],
    "correctIndex": 0,
    "hint": "Liên hệ chuỗi cung ứng điện thoại thông minh toàn cầu.",
    "explanation": "Trong chuỗi giá trị toàn cầu, nước phát triển nắm khâu R&D và thương hiệu, còn nhiều nước đang phát triển tham gia lắp ráp và chế tạo."
  },
  {
    "id": "Geo10_W28_Q10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Vai trò, đặc điểm & nhân tố phát triển công nghiệp",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mối quan hệ giữa công nghiệp chế biến thực phẩm và nông nghiệp là:",
    "options": [
      "Hai ngành hoàn toàn cạnh tranh triệt tiêu lẫn nhau",
      "Công nghiệp chế biến sử dụng nguyên liệu từ nông nghiệp và giúp nâng giá trị, mở rộng đầu ra bền vững cho nông sản",
      "Công nghiệp chế biến thực phẩm chỉ sử dụng dầu mỏ và quặng đồng",
      "Nông nghiệp chỉ phát triển khi không còn nhà máy chế biến nào"
    ],
    "correctIndex": 1,
    "hint": "Liên kết chuỗi giá trị nông - công nghiệp.",
    "explanation": "Phát triển công nghiệp chế biến giúp bảo quản tốt hơn, đa dạng hóa sản phẩm, nâng giá trị gia tăng và ổn định thị trường cho nông dân."
  },
  {
    "id": "Geo10_W29_Q1",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí các ngành công nghiệp chủ yếu trên thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngành công nghiệp nào được mệnh danh là 'tiền đề' hay 'máu' của nền công nghiệp hiện đại và đi trước một bước trong quá trình công nghiệp hóa?",
    "options": [
      "Công nghiệp chế biến bánh kẹo",
      "Công nghiệp sản xuất đồ chơi trẻ em",
      "Công nghiệp dệt thủ công gia đình",
      "Công nghiệp năng lượng (khai thác nhiên liệu và điện lực)"
    ],
    "correctIndex": 3,
    "hint": "Mọi máy móc, nhà xưởng và phương tiện hiện đại đều cần điện và nhiên liệu.",
    "explanation": "Công nghiệp năng lượng (than, dầu khí, điện) tạo động lực vận hành cho mọi ngành kinh tế nên luôn giữ vai trò đi trước một bước."
  },
  {
    "id": "Geo10_W29_Q2",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí các ngành công nghiệp chủ yếu trên thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trữ lượng dầu mỏ lớn nhất thế giới tập trung chủ yếu ở khu vực nào?",
    "options": [
      "Vùng đảo Thái Bình Dương",
      "Châu Nam Cực",
      "Trung Đông (vùng vịnh Péc-xích)",
      "Tây Âu"
    ],
    "correctIndex": 2,
    "hint": "Bao gồm Ả-rập Xê-út, I-ran, I-rắc, Cô-oét, UAE...",
    "explanation": "Khu vực Trung Đông nắm giữ khoảng một nửa trữ lượng dầu mỏ đã xác minh trên thế giới."
  },
  {
    "id": "Geo10_W29_Q3",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí các ngành công nghiệp chủ yếu trên thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngành công nghiệp nào đóng vai trò 'trái tim' của công nghiệp nặng vì cung cấp máy móc, thiết bị cho toàn bộ nền kinh tế?",
    "options": [
      "Công nghiệp làm gốm truyền thống",
      "Công nghiệp cơ khí",
      "Công nghiệp may mặc",
      "Công nghiệp sản xuất nước giải khát"
    ],
    "correctIndex": 1,
    "hint": "Chế tạo công cụ, dây chuyền, ô tô, tàu thủy, máy bay...",
    "explanation": "Cơ khí tạo ra hệ thống máy móc và thiết bị phục vụ sản xuất, vận tải, xây dựng và đời sống."
  },
  {
    "id": "Geo10_W29_Q4",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí các ngành công nghiệp chủ yếu trên thế giới",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Nguồn năng lượng tái tạo đang được nhiều quốc gia ưu tiên phát triển mạnh nhằm giảm phát thải khí nhà kính là:",
    "options": [
      "Đốt dầu mazut trực tiếp trong nội đô",
      "Khai thác than bùn diện rộng",
      "Điện mặt trời, điện gió, thủy điện và năng lượng sinh khối",
      "Nhiệt điện than đá không qua lọc khí"
    ],
    "correctIndex": 2,
    "hint": "Các nguồn năng lượng sạch, ít phát thải cacbon khi vận hành.",
    "explanation": "Chuyển dịch năng lượng xanh thúc đẩy mở rộng điện gió, điện mặt trời, thủy điện và sinh khối thay thế dần nhiên liệu hóa thạch."
  },
  {
    "id": "Geo10_W29_Q5",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí các ngành công nghiệp chủ yếu trên thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Ngành công nghiệp điện tử - tin học có đặc điểm nổi bật là:",
    "options": [
      "Ít gây ô nhiễm môi trường, không đòi hỏi nhiều kim loại thô nhưng yêu cầu trình độ lao động và công nghệ rất cao",
      "Chỉ sản xuất được các vật liệu xây dựng nặng",
      "Tiêu thụ hàng triệu tấn quặng sắt mỗi ngày ngay tại xưởng",
      "Phải đặt sát các mỏ than lớn ngoài trời"
    ],
    "correctIndex": 0,
    "hint": "Là ngành mũi nhọn của cuộc Cách mạng công nghiệp hiện đại.",
    "explanation": "Công nghiệp điện tử - tin học có giá trị gia tăng lớn, ít gây ô nhiễm nặng nhưng đòi hỏi lao động kĩ thuật cao, vốn R&D lớn."
  },
  {
    "id": "Geo10_W29_Q6",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí các ngành công nghiệp chủ yếu trên thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Sản lượng than đá khai thác hàng đầu thế giới hiện nay tập trung ở các quốc gia nào?",
    "options": [
      "Xin-ga-po, Nhật Bản và Hà Lan",
      "Trung Quốc, Ấn Độ, Hoa Kỳ, Ô-xtrây-li-a và In-đô-nê-xi-a",
      "Thụy Sĩ, Áo và Bỉ",
      "A-rập Xê-út và Cô-oét"
    ],
    "correctIndex": 1,
    "hint": "Các nước có bể than lớn và quy mô nhiệt điện/luyện kim cao.",
    "explanation": "Trung Quốc, Ấn Độ, Hoa Kỳ, In-đô-nê-xi-a và Ô-xtrây-li-a là những nước sản xuất than đá lớn nhất thế giới."
  },
  {
    "id": "Geo10_W29_Q7",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí các ngành công nghiệp chủ yếu trên thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm khác biệt về phân bố giữa công nghiệp thực phẩm và công nghiệp khai thác dầu khí là:",
    "options": [
      "Công nghiệp thực phẩm phân bố rộng khắp gắn với nguồn nguyên liệu và dân cư; còn dầu khí chỉ tập trung nơi có mỏ và cảng trung chuyển",
      "Công nghiệp thực phẩm không cần tiêu thụ điện hay nước",
      "Dầu khí phân bố đều ở mọi xã, còn thực phẩm chỉ có ở vùng vịnh Péc-xích",
      "Hai ngành luôn đặt chung trong một tòa nhà văn phòng"
    ],
    "correctIndex": 0,
    "hint": "Nhu cầu lương thực - thực phẩm có mặt ở mọi khu dân cư.",
    "explanation": "Thực phẩm có mặt ở hầu khắp mọi nơi trên thế giới; khai thác dầu khí gắn chặt với cấu trúc địa chất chứa dầu."
  },
  {
    "id": "Geo10_W29_Q8",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí các ngành công nghiệp chủ yếu trên thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Ưu thế nổi bật của nhà máy thủy điện so với nhà máy nhiệt điện than là:",
    "options": [
      "Hoàn toàn không tốn diện tích đất làm hồ chứa",
      "Không phụ thuộc vào chế độ nước sông và lượng mưa",
      "Xây dựng xong trong vòng một tháng ở giữa hoang mạc",
      "Nguồn năng lượng tái tạo, chi phí vận hành thấp và không phát thải trực tiếp khí CO2 khi phát điện"
    ],
    "correctIndex": 3,
    "hint": "Lợi dụng thế năng của dòng nước chảy từ cao xuống thấp.",
    "explanation": "Thủy điện dùng năng lượng nước tái tạo, ít phát thải khí nhà kính nhưng đòi hỏi vốn đầu tư ban đầu lớn và địa hình, thủy văn thuận lợi."
  },
  {
    "id": "Geo10_W29_Q9",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí các ngành công nghiệp chủ yếu trên thế giới",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Nhược điểm môi trường lớn nhất của ngành công nghiệp nhiệt điện chạy bằng than và luyện kim truyền thống là:",
    "options": [
      "Làm tầng ô-dôn dày lên gấp đôi trong một tuần",
      "Phát thải lượng lớn khí nhà kính (CO2), bụi mịn và khí gây mưa axit (SO2, NOx)",
      "Tiêu thụ hoàn toàn lượng CO2 dư thừa trong khí quyển",
      "Làm tăng độ phủ của rừng ngập mặn ven biển"
    ],
    "correctIndex": 1,
    "hint": "Gắn chặt với vấn đề biến đổi khí hậu và ô nhiễm không khí.",
    "explanation": "Đốt nhiên liệu hóa thạch phát thải nhiều CO2, SO2, bụi mịn gây ô nhiễm không khí, mưa axit và gia tăng hiệu ứng nhà kính."
  },
  {
    "id": "Geo10_W29_Q10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí các ngành công nghiệp chủ yếu trên thế giới",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao các quốc gia phát triển như Nhật Bản, Hàn Quốc dù rất nghèo tài nguyên dầu mỏ và quặng sắt vẫn xây dựng được ngành luyện kim và lọc hóa dầu hàng đầu?",
    "options": [
      "Tận dụng giao thông đường biển giá rẻ để nhập khẩu nguyên liệu thô, kết hợp công nghệ cao và cảng nước sâu",
      "Họ tự biến nước biển mặn trực tiếp thành quặng sắt",
      "Họ không hề sử dụng thép và xăng dầu trong sản xuất",
      "Họ đào đường hầm xuyên Trái Đất để lấy khoáng sản từ châu Mỹ"
    ],
    "correctIndex": 0,
    "hint": "Vận chuyển đường biển giúp tối ưu chi phí cho hàng rời khối lượng lớn.",
    "explanation": "Các trung tâm luyện kim, lọc hóa dầu lớn của Nhật Bản, Hàn Quốc đều đặt sát ven biển có cảng nước sâu để nhập nguyên liệu và xuất thành phẩm thuận lợi."
  },
  {
    "id": "Geo10_W30_Q1",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ chức lãnh thổ công nghiệp & khái quát ngành dịch vụ",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hình thức tổ chức lãnh thổ công nghiệp nhỏ nhất, thường gồm 1 - 2 xí nghiệp nằm gần nguồn nguyên liệu hoặc thị trường, chưa có mối liên hệ sản xuất phức tạp là:",
    "options": [
      "Trung tâm công nghiệp",
      "Vùng công nghiệp",
      "Điểm công nghiệp",
      "Khu công nghiệp"
    ],
    "correctIndex": 2,
    "hint": "Cấp độ đơn giản nhất trong 4 hình thức cơ bản.",
    "explanation": "Điểm công nghiệp là hình thức đơn giản nhất, thường đồng nhất với một điểm dân cư và gồm 1 - 2 xí nghiệp độc lập."
  },
  {
    "id": "Geo10_W30_Q2",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ chức lãnh thổ công nghiệp & khái quát ngành dịch vụ",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khu công nghiệp tập trung có đặc điểm nổi bật là:",
    "options": [
      "Hoàn toàn không được trang bị điện, nước hay đường giao thông",
      "Chỉ gồm một tiệm may nhỏ trong khu dân cư",
      "Là toàn bộ một tỉnh có mật độ dân cư trên 2 000 người/km²",
      "Có ranh giới rõ ràng, tập trung nhiều xí nghiệp dùng chung kết cấu hạ tầng và hưởng ưu đãi đầu tư, không có dân cư sinh sống bên trong"
    ],
    "correctIndex": 3,
    "hint": "Khác với trung tâm công nghiệp là có ranh giới rành mạch và không có dân cư ở trong.",
    "explanation": "Khu công nghiệp được quy hoạch rõ ranh giới, hạ tầng đồng bộ, chuyên sản xuất hàng xuất khẩu/công nghiệp và không có dân cư sinh sống."
  },
  {
    "id": "Geo10_W30_Q3",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ chức lãnh thổ công nghiệp & khái quát ngành dịch vụ",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vai trò cơ bản nhất của khu vực dịch vụ (khu vực III) trong nền kinh tế là:",
    "options": [
      "Khai thác trực tiếp quặng sắt từ lòng đất",
      "Luyện gang thép tại lò cao",
      "Trồng trọt lúa gạo và cà phê quy mô lớn",
      "Kết nối sản xuất với tiêu dùng, hỗ trợ lưu thông hàng hóa, vốn, thông tin và nâng cao chất lượng đời sống"
    ],
    "correctIndex": 3,
    "hint": "Dịch vụ không trực tiếp tạo ra sản phẩm vật chất dạng thô như nông/công nghiệp.",
    "explanation": "Ngành dịch vụ thúc đẩy các ngành khác phát triển, phân phối hàng hóa, giải quyết việc làm và đáp ứng nhu cầu tinh thần - đời sống."
  },
  {
    "id": "Geo10_W30_Q4",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ chức lãnh thổ công nghiệp & khái quát ngành dịch vụ",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong nền kinh tế của các nước phát triển hiện nay, khu vực dịch vụ thường đóng góp khoảng bao nhiêu phần trăm GDP?",
    "options": [
      "Trên 70% GDP",
      "Đúng 5% GDP",
      "Dưới 10% GDP",
      "Khoảng 15 - 20% GDP"
    ],
    "correctIndex": 0,
    "hint": "Cao vượt trội so với nông nghiệp và công nghiệp.",
    "explanation": "Tỉ trọng dịch vụ trong GDP của các nước phát triển (Hoa Kỳ, Anh, Pháp, Nhật Bản...) thường đạt trên 70%, thậm chí gần 80%."
  },
  {
    "id": "Geo10_W30_Q5",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ chức lãnh thổ công nghiệp & khái quát ngành dịch vụ",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm khác biệt rõ nhất giữa 'trung tâm công nghiệp' và 'khu công nghiệp' là:",
    "options": [
      "Khu công nghiệp luôn bao trùm toàn bộ nhiều tỉnh thành",
      "Trung tâm công nghiệp nhỏ hơn điểm công nghiệp rất nhiều",
      "Trung tâm công nghiệp chỉ có đúng một xí nghiệp gỗ",
      "Trung tâm công nghiệp gắn với đô thị vừa/lớn, có dân cư sinh sống và nhiều xí nghiệp liên kết chặt chẽ quanh ngành hạt nhân"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: trung tâm công nghiệp TP. Hồ Chí Minh, Hà Nội, Hải Phòng.",
    "explanation": "Trung tâm công nghiệp là một đô thị có các khu/cụm công nghiệp, điểm công nghiệp và xí nghiệp hạt nhân liên kết mật thiết."
  },
  {
    "id": "Geo10_W30_Q6",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ chức lãnh thổ công nghiệp & khái quát ngành dịch vụ",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhân tố nào có vai trò quan trọng hàng đầu thúc đẩy sự phát triển và phân bố các ngành dịch vụ tiêu dùng (bán lẻ, ăn uống, giải trí, giáo dục)?",
    "options": [
      "Hàm lượng mùn trong đất feralit",
      "Quy mô dân số và mức thu nhập (sức mua) của người dân",
      "Độ dốc của sườn núi phía tây",
      "Trữ lượng dầu mỏ nằm ngoài khơi sâu"
    ],
    "correctIndex": 1,
    "hint": "Đông dân và thu nhập cao thì nhu cầu tiêu dùng dịch vụ càng lớn.",
    "explanation": "Sự phân bố dân cư và mức sống trực tiếp quyết định sức mua, quy mô và chất lượng mạng lưới dịch vụ tiêu dùng."
  },
  {
    "id": "Geo10_W30_Q7",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ chức lãnh thổ công nghiệp & khái quát ngành dịch vụ",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình thức tổ chức lãnh thổ công nghiệp có quy mô không gian lớn nhất, gồm nhiều trung tâm công nghiệp, khu công nghiệp liên kết theo chuyên môn hóa chung là:",
    "options": [
      "Điểm công nghiệp",
      "Phân xưởng gia công",
      "Tổ hợp thủ công",
      "Vùng công nghiệp"
    ],
    "correctIndex": 3,
    "hint": "Có thể trải rộng trên một phần lãnh thổ quốc gia (như vùng công nghiệp Đông Bắc Hoa Kỳ).",
    "explanation": "Vùng công nghiệp là cấp cao nhất của tổ chức lãnh thổ công nghiệp với trình độ liên kết và chuyên môn hóa sâu."
  },
  {
    "id": "Geo10_W30_Q8",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ chức lãnh thổ công nghiệp & khái quát ngành dịch vụ",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Khoa học - công nghệ và chuyển đổi số đã tác động mạnh mẽ nhất tới ngành dịch vụ thông qua xu hướng nào?",
    "options": [
      "Phát triển thương mại điện tử, ngân hàng số, du lịch thông minh và dịch vụ làm việc từ xa",
      "Thu hẹp tốc độ trao đổi thông tin xuống bằng thế kỉ XIX",
      "Bắt buộc người mua phải trực tiếp đi tàu thủy qua biên giới để mua hàng",
      "Làm ngừng trệ mọi hoạt động thanh toán điện tử"
    ],
    "correctIndex": 0,
    "hint": "Công nghệ phá vỡ nhiều giới hạn về khoảng cách không gian.",
    "explanation": "Công nghệ số tạo ra các mô hình dịch vụ mới nhanh hơn, tiện lợi hơn như fintech, e-commerce và logistics thông minh."
  },
  {
    "id": "Geo10_W30_Q9",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ chức lãnh thổ công nghiệp & khái quát ngành dịch vụ",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Vì sao các ngành dịch vụ kinh doanh (tư vấn tài chính, kiểm toán, phần mềm doanh nghiệp, bảo hiểm) thường tập trung dày đặc tại các siêu đô thị như Niu Oóc, Luân Đôn, Tô-ki-ô, Xin-ga-po?",
    "options": [
      "Vì giá thuê văn phòng tại đây luôn bằng 0 đồng",
      "Vì ở đó không có bất kì tuyến đường hàng không nào",
      "Đây là nơi hội tụ trụ sở tập đoàn đa quốc gia, sàn giao dịch tài chính, nguồn nhân lực tinh hoa và hạ tầng thông tin tối tân",
      "Vì không cần sử dụng mạng lưới viễn thông quốc tế"
    ],
    "correctIndex": 2,
    "hint": "Gắn liền với vai trò các 'đô thị toàn cầu'.",
    "explanation": "Các trung tâm tài chính - thương mại thế giới tập trung dòng vốn, thông tin, khách hàng doanh nghiệp và nhân lực trình độ cao."
  },
  {
    "id": "Geo10_W30_Q10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Tổ chức lãnh thổ công nghiệp & khái quát ngành dịch vụ",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sắp xếp đúng thứ tự từ quy mô nhỏ nhất, đơn giản nhất đến lớn nhất, phức tạp nhất của 4 hình thức tổ chức lãnh thổ công nghiệp:",
    "options": [
      "Khu công nghiệp -> Vùng công nghiệp -> Điểm công nghiệp -> Trung tâm công nghiệp",
      "Điểm công nghiệp -> Vùng công nghiệp -> Trung tâm công nghiệp -> Khu công nghiệp",
      "Điểm công nghiệp -> Khu công nghiệp -> Trung tâm công nghiệp -> Vùng công nghiệp",
      "Vùng công nghiệp -> Điểm công nghiệp -> Khu công nghiệp -> Trung tâm công nghiệp"
    ],
    "correctIndex": 2,
    "hint": "Từ 1-2 xí nghiệp -> ranh giới tập trung -> đô thị lớn -> nhiều tỉnh liên kết.",
    "explanation": "Bốn bậc tổ chức lãnh thổ công nghiệp tăng dần về quy mô và tính liên kết là: điểm -> khu -> trung tâm -> vùng công nghiệp."
  },
  {
    "id": "Geo10_W31_Q1",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí giao thông vận tải và bưu chính viễn thông",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Loại hình giao thông vận tải nào có ưu điểm linh hoạt, cơ động nhất, thích hợp cho vận chuyển chặng ngắn và trung bình, dễ kết nối cửa tới cửa?",
    "options": [
      "Đường ống",
      "Đường biển",
      "Đường ô tô (đường bộ)",
      "Đường hàng không"
    ],
    "correctIndex": 2,
    "hint": "Kết nối trực tiếp từ nhà máy tới kho hàng và hộ dân.",
    "explanation": "Đường bộ có khả năng cơ động cao, len lỏi đến nhiều địa hình và thực hiện dịch vụ vận tải 'từ cửa đến cửa'."
  },
  {
    "id": "Geo10_W31_Q2",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí giao thông vận tải và bưu chính viễn thông",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Loại hình giao thông vận tải nào đảm nhiệm phần lớn khối lượng luân chuyển hàng hóa thương mại quốc tế giữa các châu lục nhờ cước phí rẻ và sức chở cực lớn?",
    "options": [
      "Đường sắt cao tốc",
      "Đường hàng không",
      "Đường ô tô",
      "Đường biển"
    ],
    "correctIndex": 3,
    "hint": "Tàu container siêu trường, tàu chở dầu trọng tải hàng trăm nghìn tấn.",
    "explanation": "Vận tải đường biển chiếm ưu thế tuyệt đối trong giao thương liên lục địa đối với hàng khối lượng lớn, cự li xa với giá thành thấp."
  },
  {
    "id": "Geo10_W31_Q3",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí giao thông vận tải và bưu chính viễn thông",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ưu thế vượt trội nhất của giao thông vận tải đường hàng không là:",
    "options": [
      "Tốc độ vận chuyển nhanh nhất, vượt qua các trở ngại địa hình tự nhiên",
      "Cước phí rẻ nhất cho mọi loại hàng hóa nặng",
      "Chở được hàng trăm nghìn tấn than đá mỗi chuyến",
      "Không tiêu thụ bất kì nhiên liệu nào"
    ],
    "correctIndex": 0,
    "hint": "Rất thích hợp chở hành khách đi xa và hàng hóa giá trị cao, dễ hỏng.",
    "explanation": "Đường hàng không dẫn đầu về tốc độ, tối ưu cho đi lại quốc tế và vận chuyển thư tín, hàng công nghệ cao, hàng tươi sống cao cấp."
  },
  {
    "id": "Geo10_W31_Q4",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí giao thông vận tải và bưu chính viễn thông",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Loại hình giao thông vận tải chuyên dụng, ít gây thất thoát, vận hành liên tục và hiệu quả nhất để chở dầu mỏ và khí tự nhiên là:",
    "options": [
      "Đường ô tô tải nhẹ",
      "Đường sông",
      "Đường hàng không",
      "Đường ống"
    ],
    "correctIndex": 3,
    "hint": "Nối trực tiếp từ giếng khai thác tới nhà máy lọc hóa dầu.",
    "explanation": "Đường ống tiết kiệm chi phí vận hành, an toàn cao và rất phù hợp vận chuyển chất lỏng, khí (dầu mỏ, khí đốt) trên quãng đường dài."
  },
  {
    "id": "Geo10_W31_Q5",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí giao thông vận tải và bưu chính viễn thông",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Các tuyến vận tải đường biển nhộn nhịp nhất thế giới hiện nay đi qua hai kênh đào quốc tế quan trọng nào?",
    "options": [
      "Kênh đào Xuy-ê và kênh đào Pa-na-ma",
      "Sông Mê Kông và hồ Bai-can",
      "Kênh Vĩnh Tế và sông Hồng",
      "Kênh đào Vôn-ga và sông Hằng"
    ],
    "correctIndex": 0,
    "hint": "Một nối Địa Trung Hải - Biển Đỏ; một nối Đại Tây Dương - Thái Bình Dương.",
    "explanation": "Kênh đào Xuy-ê (Ai Cập) và kênh đào Pa-na-ma (Trung Mỹ) giúp rút ngắn hàng nghìn hải lí hành trình hàng hải toàn cầu."
  },
  {
    "id": "Geo10_W31_Q6",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí giao thông vận tải và bưu chính viễn thông",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhược điểm chủ yếu của ngành giao thông vận tải đường sắt là:",
    "options": [
      "Kém linh hoạt hơn đường bộ vì phải chạy trên tuyến đường ray cố định và chi phí đầu tư hạ tầng ban đầu lớn",
      "Không thể vận chuyển hàng hóa nặng như than đá hay quặng",
      "Tốc độ quá nhanh khiến không thể chở được hành khách",
      "Chỉ hoạt động được khi có gió mùa Đông Bắc thổi"
    ],
    "correctIndex": 0,
    "hint": "Không thể rẽ vào từng ngõ hẻm như xe ô tô.",
    "explanation": "Đường sắt hiệu quả cao với hàng nặng, cự li trung - xa, nhưng phụ thuộc tuyến ray cố định và vốn xây dựng lớn."
  },
  {
    "id": "Geo10_W31_Q7",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí giao thông vận tải và bưu chính viễn thông",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Hoạt động bưu chính viễn thông và Internet toàn cầu tạo ra thay đổi lớn nhất nào cho sản xuất kinh doanh?",
    "options": [
      "Làm tăng chi phí giao dịch giữa các doanh nghiệp quốc tế",
      "Khiến mọi quốc gia ngừng xuất khẩu hàng hóa",
      "Thay thế hoàn toàn việc vận chuyển hàng hóa vật lí nặng bằng sóng điện từ",
      "Rút ngắn tối đa khoảng cách thông tin, thúc đẩy thương mại điện tử và kết nối chuỗi cung ứng theo thời gian thực"
    ],
    "correctIndex": 3,
    "hint": "Truyền dữ liệu, hình ảnh, hợp đồng chỉ trong tích tắc.",
    "explanation": "Viễn thông hiện đại (cáp quang, 5G, vệ tinh) cho phép kết nối tức thì, quản trị sản xuất toàn cầu và phát triển kinh tế số."
  },
  {
    "id": "Geo10_W31_Q8",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí giao thông vận tải và bưu chính viễn thông",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao các quốc gia vùng núi cao hiểm trở (như Tây Tạng, Nê-pan) có mật độ đường sắt và đường sông thấp hơn nhiều so với vùng đồng bằng?",
    "options": [
      "Vì không khí loãng khiến đường ray tự động tan chảy",
      "Địa hình dốc, bị chia cắt mạnh gây tốn kém khi xây cầu hầm; sông thường dốc lắm thác ghềnh khó đi lại bằng tàu thuyền",
      "Vì người dân vùng núi hoàn toàn không cần giao lưu kinh tế",
      "Vì vùng núi không có bất kì loại đá xây dựng nào"
    ],
    "correctIndex": 1,
    "hint": "Điều kiện địa hình ảnh hưởng lớn tới xây dựng hạ tầng và vận hành.",
    "explanation": "Địa hình đồi núi làm tăng mạnh chi phí thi công giao thông, độ dốc lớn bất lợi cho đường sắt và làm sông chảy xiết khó giao thông thủy."
  },
  {
    "id": "Geo10_W31_Q9",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí giao thông vận tải và bưu chính viễn thông",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Khối lượng luân chuyển hàng hóa (đơn vị: tấn·km) khác với khối lượng vận chuyển (đơn vị: tấn) ở yếu tố nào?",
    "options": [
      "Khối lượng luân chuyển chỉ tính riêng hàng hóa xuất khẩu bằng máy bay",
      "Khối lượng luân chuyển tính tích giữa khối lượng vận chuyển và quãng đường vận chuyển trung bình",
      "Khối lượng vận chuyển luôn lớn hơn khối lượng luân chuyển",
      "Hai chỉ tiêu hoàn toàn giống nhau và không liên quan cự li"
    ],
    "correctIndex": 1,
    "hint": "Đơn vị có thêm nhân tố khoảng cách 'km'.",
    "explanation": "Khối lượng luân chuyển (tấn·km) = Khối lượng vận chuyển (tấn) × Cự li vận chuyển trung bình (km)."
  },
  {
    "id": "Geo10_W31_Q10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí giao thông vận tải và bưu chính viễn thông",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một công ty cần xuất khẩu 50 000 tấn quặng sắt từ Ô-xtrây-li-a sang Nhật Bản với chi phí tối ưu nhất; trong khi đó cần chuyển khẩn cấp lô chip điện tử nặng 200 kg từ Đài Loan sang Đức trong 2 ngày. Cặp loại hình vận tải phù hợp nhất là:",
    "options": [
      "Đường hàng không cho quặng sắt; đường ống cho lô chip điện tử",
      "Đường biển cho quặng sắt; đường hàng không cho lô chip điện tử",
      "Đường ống cho quặng sắt; đường biển cho lô chip điện tử",
      "Đường ô tô cho quặng sắt; đường sông nội địa cho lô chip điện tử"
    ],
    "correctIndex": 1,
    "hint": "Kết hợp trọng lượng hàng, cự li và yêu cầu thời gian giao hàng.",
    "explanation": "Hàng rời nặng giá rẻ đi đường biển; hàng gọn nhẹ, giá trị rất cao cần giao nhanh đi đường hàng không."
  },
  {
    "id": "Geo10_W32_Q1",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí thương mại, tài chính ngân hàng và du lịch",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hoạt động trao đổi, mua bán hàng hóa và dịch vụ trong phạm vi lãnh thổ một quốc gia gọi là:",
    "options": [
      "Tái xuất khẩu",
      "Chuyển khẩu quốc tế",
      "Nội thương",
      "Ngoại thương"
    ],
    "correctIndex": 2,
    "hint": "Đối lập với ngoại thương diễn ra qua biên giới quốc gia.",
    "explanation": "Nội thương là hoạt động trao đổi hàng hóa - dịch vụ diễn ra trong nội bộ một nước, đóng vai trò thống nhất thị trường trong nước."
  },
  {
    "id": "Geo10_W32_Q2",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí thương mại, tài chính ngân hàng và du lịch",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cán cân xuất nhập khẩu của một quốc gia được tính bằng:",
    "options": [
      "Giá trị hàng hóa xuất khẩu trừ đi giá trị hàng hóa nhập khẩu",
      "Tổng giá trị xuất khẩu cộng tổng giá trị nhập khẩu",
      "Tổng doanh thu ngành du lịch trừ đi thuế nhập khẩu",
      "Giá trị nhập khẩu chia cho tổng số dân"
    ],
    "correctIndex": 0,
    "hint": "Dương gọi là xuất siêu, âm gọi là nhập siêu.",
    "explanation": "Cán cân xuất nhập khẩu = Xuất khẩu - Nhập khẩu; nếu xuất > nhập là xuất siêu, nếu nhập > xuất là nhập siêu."
  },
  {
    "id": "Geo10_W32_Q3",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí thương mại, tài chính ngân hàng và du lịch",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tổ chức thương mại lớn nhất thế giới có nhiệm vụ thúc đẩy tự do hóa thương mại và giải quyết tranh chấp thương mại quốc tế là:",
    "options": [
      "Tổ chức Giáo dục, Khoa học và Văn hóa Liên Hợp Quốc (UNESCO)",
      "Tổ chức Y tế Thế giới (WHO)",
      "Tổ chức Khí tượng Thế giới (WMO)",
      "Tổ chức Thương mại Thế giới (WTO)"
    ],
    "correctIndex": 3,
    "hint": "Việt Nam chính thức gia nhập tổ chức này vào năm 2007.",
    "explanation": "WTO (World Trade Organization) thiết lập các quy tắc thương mại toàn cầu và hỗ trợ mở rộng giao thương quốc tế."
  },
  {
    "id": "Geo10_W32_Q4",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí thương mại, tài chính ngân hàng và du lịch",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vai trò chủ đạo của ngành tài chính - ngân hàng đối với nền kinh tế hiện đại là:",
    "options": [
      "Huy động, luân chuyển vốn nhàn rỗi, cấp tín dụng cho sản xuất kinh doanh và thực hiện dịch vụ thanh toán",
      "Sản xuất phân đạm phục vụ ngành nông nghiệp",
      "Khai thác trực tiếp than đá và dầu mỏ ngoài khơi",
      "Thiết kế cầu đường cao tốc liên tỉnh"
    ],
    "correctIndex": 0,
    "hint": "Được ví như 'hệ tuần hoàn máu' của nền kinh tế.",
    "explanation": "Hệ thống tài chính - ngân hàng giúp điều tiết dòng vốn, thanh toán nhanh chóng, quản lí rủi ro và thúc đẩy đầu tư phát triển."
  },
  {
    "id": "Geo10_W32_Q5",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí thương mại, tài chính ngân hàng và du lịch",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Một quốc gia năm 2025 đạt giá trị xuất khẩu 395 tỉ USD và giá trị nhập khẩu 370 tỉ USD. Nhận xét đúng về tình hình ngoại thương nước này là:",
    "options": [
      "Nhập siêu 25 tỉ USD và tổng kim ngạch đạt 765 tỉ USD",
      "Xuất siêu 765 tỉ USD và cán cân cân bằng",
      "Xuất siêu 25 tỉ USD và tổng kim ngạch xuất nhập khẩu đạt 765 tỉ USD",
      "Nhập siêu 370 tỉ USD"
    ],
    "correctIndex": 2,
    "hint": "Cán cân = 395 - 370; tổng kim ngạch = 395 + 370.",
    "explanation": "Xuất > nhập nên nước này xuất siêu 25 tỉ USD; tổng kim ngạch xuất nhập khẩu = 395 + 370 = 765 tỉ USD."
  },
  {
    "id": "Geo10_W32_Q6",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí thương mại, tài chính ngân hàng và du lịch",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Nguyên nhân chủ yếu làm cho ngành du lịch thế giới tăng trưởng nhanh chóng trong nhiều thập kỉ qua là:",
    "options": [
      "Thu nhập người dân trên toàn cầu giảm xuống mức tối thiểu",
      "Thời gian làm việc bắt buộc tăng gấp đôi mỗi ngày",
      "Mức sống và thời gian nhàn rỗi tăng, giao thông thuận tiện và nhu cầu trải nghiệm, nghỉ dưỡng đa dạng hơn",
      "Tất cả các sân bay quốc tế đều ngừng hoạt động"
    ],
    "correctIndex": 2,
    "hint": "Du lịch là nhu cầu bậc cao gắn với mức sống và hạ tầng.",
    "explanation": "Thu nhập cải thiện, hạ tầng hàng không - khách sạn phát triển cùng truyền thông số đã thúc đẩy mạnh mẽ du lịch quốc tế và nội địa."
  },
  {
    "id": "Geo10_W32_Q7",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí thương mại, tài chính ngân hàng và du lịch",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Loại hình du lịch hướng tới khám phá thiên nhiên nguyên sơ, bảo tồn môi trường và mang lại lợi ích trực tiếp cho cộng đồng bản địa gọi là:",
    "options": [
      "Du lịch sinh thái",
      "Du lịch công vụ",
      "Du lịch đánh bạc quy mô lớn",
      "Du lịch mua sắm cao cấp"
    ],
    "correctIndex": 0,
    "hint": "Gắn chặt giữa tham quan và bảo vệ hệ sinh thái tự nhiên.",
    "explanation": "Du lịch sinh thái đề cao bảo vệ môi trường, giáo dục ý thức thiên nhiên và chia sẻ lợi ích kinh tế bền vững với người dân địa phương."
  },
  {
    "id": "Geo10_W32_Q8",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí thương mại, tài chính ngân hàng và du lịch",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Đặc điểm cơ cấu hàng hóa xuất khẩu phổ biến của nhóm nước phát triển so với nhiều nước đang phát triển kém đa dạng là:",
    "options": [
      "Hai nhóm nước xuất khẩu danh mục hàng giống hệt nhau 100%",
      "Nước phát triển chủ yếu xuất khẩu hàng chế biến sâu, công nghệ cao và dịch vụ; nước đang phát triển còn xuất khẩu nhiều nông sản, nguyên liệu thô",
      "Nước đang phát triển nắm toàn bộ bản quyền phần mềm máy bay",
      "Nước phát triển chỉ xuất khẩu than đá thô chưa qua sơ chế"
    ],
    "correctIndex": 1,
    "hint": "Giá trị gia tăng trên một đơn vị hàng hóa khác biệt rất lớn.",
    "explanation": "Cơ cấu ngoại thương phản ánh trình độ công nghiệp hóa: nước phát triển xuất khẩu hàng hàm lượng công nghệ cao, nhập nguyên liệu thô."
  },
  {
    "id": "Geo10_W32_Q9",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí thương mại, tài chính ngân hàng và du lịch",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Châu lục nào hiện nay giữ vị trí thu hút lượng khách du lịch quốc tế lớn nhất thế giới nhờ mật độ dày đặc di sản văn hóa - lịch sử, hạ tầng hoàn thiện và mức sống cao?",
    "options": [
      "Châu Đại Dương",
      "Châu Âu",
      "Châu Nam Cực",
      "Châu Phi"
    ],
    "correctIndex": 1,
    "hint": "Nổi bật với Pháp, Tây Ban Nha, Ý, Đức, Anh...",
    "explanation": "Châu Âu dẫn đầu thế giới về lượng khách du lịch quốc tế nhờ di sản phong phú, giao thông thuận tiện và vị trí kết nối gần nhiều thị trường."
  },
  {
    "id": "Geo10_W32_Q10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Địa lí thương mại, tài chính ngân hàng và du lịch",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giải pháp giúp ngành du lịch phát triển bền vững tại các điểm đến nổi tiếng bị quá tải khách là:",
    "options": [
      "Xả thẳng nước thải khách sạn xuống bãi tắm ven biển",
      "Bỏ qua mọi quy định về phòng cháy và an toàn môi trường",
      "Phân luồng mùa vụ, đa dạng hóa sản phẩm, kiểm soát sức chứa môi trường và tăng cường xử lí rác thải, nâng cao ý thức du khách",
      "Xây dựng bê tông phủ kín toàn bộ rạn san hô và rừng quốc gia"
    ],
    "correctIndex": 2,
    "hint": "Cân bằng giữa doanh thu du lịch và khả năng tự phục hồi của di sản, thiên nhiên.",
    "explanation": "Du lịch bền vững cần kiểm soát sức chứa, bảo tồn tài nguyên tự nhiên - văn hóa và quản lí môi trường nghiêm ngặt."
  },
  {
    "id": "Geo10_W33_Q1",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường, tài nguyên thiên nhiên & phát triển bền vững",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phát triển bền vững được định nghĩa là sự phát triển nhằm:",
    "options": [
      "Đáp ứng nhu cầu của thế hệ hiện tại mà không làm tổn hại đến khả năng đáp ứng nhu cầu của các thế hệ tương lai",
      "Ngừng hoàn toàn mọi hoạt động sản xuất công nghiệp và nông nghiệp",
      "Chỉ tập trung tăng trưởng GDP mà bỏ qua sức khỏe cộng đồng",
      "Khai thác triệt để mọi tài nguyên thiên nhiên trong thời gian ngắn nhất"
    ],
    "correctIndex": 0,
    "hint": "Định nghĩa kinh điển trong Báo cáo Brundtland của Liên Hợp Quốc.",
    "explanation": "Phát triển bền vững là sự hài hòa lợi ích giữa hiện tại và tương lai trên cả ba trụ cột kinh tế, xã hội và môi trường."
  },
  {
    "id": "Geo10_W33_Q2",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường, tài nguyên thiên nhiên & phát triển bền vững",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ba trụ cột chính của phát triển bền vững là:",
    "options": [
      "Nông nghiệp, lâm nghiệp và ngư nghiệp",
      "Kinh tế bền vững, xã hội bền vững và môi trường bền vững",
      "Thạch quyển, khí quyển và thủy quyển",
      "Nội thương, ngoại thương và vận tải"
    ],
    "correctIndex": 1,
    "hint": "Thiếu một trong ba trụ cột này thì sự phát triển không bền vững.",
    "explanation": "Mục tiêu phát triển bền vững gắn kết chặt chẽ tăng trưởng kinh tế hiệu quả, tiến bộ - công bằng xã hội và bảo vệ môi trường."
  },
  {
    "id": "Geo10_W33_Q3",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường, tài nguyên thiên nhiên & phát triển bền vững",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tài nguyên thiên nhiên nào sau đây thuộc nhóm tài nguyên KHÔNG tái tạo (hữu hạn)?",
    "options": [
      "Than đá, dầu mỏ, khí tự nhiên và quặng kim loại",
      "Năng lượng Mặt Trời và năng lượng gió",
      "Năng lượng thủy triều",
      "Nước mưa trong vòng tuần hoàn tự nhiên"
    ],
    "correctIndex": 0,
    "hint": "Hình thành trong hàng triệu năm địa chất, khai thác hết sẽ cạn kiệt.",
    "explanation": "Nhiên liệu hóa thạch và khoáng sản hình thành cực chậm qua thời gian địa chất nên được xếp vào nhóm tài nguyên không tái tạo."
  },
  {
    "id": "Geo10_W33_Q4",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường, tài nguyên thiên nhiên & phát triển bền vững",
    "type": "multiple-choice",
    "category": "theory",
    "difficulty": "medium",
    "question": "Chức năng 'chứa đựng chất thải' của môi trường bị vượt quá giới hạn sẽ trực tiếp dẫn đến hiện tượng nào?",
    "options": [
      "Tự động tăng độ phì đất và đa dạng sinh học",
      "Ô nhiễm môi trường (không khí, nguồn nước, đất đai) và suy giảm sức khỏe con người",
      "Làm cho nước sông tự biến thành nước cất tinh khiết",
      "Làm giảm tốc độ tan băng ở hai cực"
    ],
    "correctIndex": 1,
    "hint": "Môi trường chỉ có khả năng tự làm sạch trong ngưỡng nhất định.",
    "explanation": "Khi lượng rác thải, khí thải và hóa chất vượt khả năng phân hủy, đồng hóa của tự nhiên sẽ gây ô nhiễm nghiêm trọng."
  },
  {
    "id": "Geo10_W33_Q5",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường, tài nguyên thiên nhiên & phát triển bền vững",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Định hướng 'tăng trưởng xanh' và 'kinh tế tuần hoàn' ưu tiên nguyên tắc hành động nào trong sản xuất?",
    "options": [
      "Khai thác một lần rồi vứt bỏ toàn bộ ra môi trường",
      "Tăng mạnh sử dụng túi ni-lông khó phân hủy mỗi ngày",
      "Phụ thuộc hoàn toàn vào nhiệt điện than không xử lí",
      "Tiết kiệm tài nguyên, giảm phát thải, tái sử dụng và tái chế tối đa nguyên vật liệu"
    ],
    "correctIndex": 3,
    "hint": "Mô hình khép kín biến chất thải đầu ra thành nguyên liệu đầu vào mới.",
    "explanation": "Kinh tế tuần hoàn và tăng trưởng xanh tối ưu vòng đời sản phẩm, giảm khai thác thô và giảm chất thải gây hại hệ sinh thái."
  },
  {
    "id": "Geo10_W33_Q6",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường, tài nguyên thiên nhiên & phát triển bền vững",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao các nước phát triển và đang phát triển đều phải chung tay hành động ứng phó với biến đổi khí hậu?",
    "options": [
      "Khí quyển là không gian chung toàn cầu nên phát thải ở bất kì đâu cũng tác động tới cả hành tinh",
      "Biến đổi khí hậu chỉ gây nóng lên ở đúng một thành phố nhỏ",
      "Chỉ các nước phát triển mới có người dân hít thở không khí",
      "Đại dương ngăn cản hoàn toàn khí CO2 di chuyển qua biên giới"
    ],
    "correctIndex": 0,
    "hint": "Liên quan tới cam kết quốc tế như Thỏa thuận Paris và Net Zero.",
    "explanation": "Biến đổi khí hậu là thách thức toàn cầu không phân biệt biên giới, đòi hỏi giảm phát thải, chuyển giao công nghệ xanh và hỗ trợ thích ứng."
  },
  {
    "id": "Geo10_W33_Q7",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường, tài nguyên thiên nhiên & phát triển bền vững",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Mục tiêu 'phát thải ròng bằng 0 (Net Zero)' mà nhiều quốc gia (trong đó có Việt Nam cam kết tới năm 2050) có nghĩa là:",
    "options": [
      "Cấm con người hít thở và sinh hoạt tại tất cả các đô thị",
      "Chặt hạ hết rừng tự nhiên để xây nhà máy điện mặt trời",
      "Tăng sản lượng đốt than đá lên gấp đôi so với hiện nay",
      "Tổng lượng khí nhà kính thải ra được cân bằng hoàn toàn bởi lượng khí nhà kính hấp thụ lại từ khí quyển (qua rừng, công nghệ thu giữ...)"
    ],
    "correctIndex": 3,
    "hint": "Cân bằng giữa nguồn phát thải và bể hấp thụ cacbon.",
    "explanation": "Net Zero đạt được khi phát thải khí nhà kính được cắt giảm tối đa và phần còn lại được bù đắp bằng khả năng hấp thụ tự nhiên hoặc công nghệ."
  },
  {
    "id": "Geo10_W33_Q8",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường, tài nguyên thiên nhiên & phát triển bền vững",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "medium",
    "question": "Hoạt động sử dụng đất và nước nào sau đây thể hiện tư duy phát triển bền vững trong đời sống hằng ngày?",
    "options": [
      "Rửa xe liên tục bằng nước sạch và vứt rác xuống cống thoát nước",
      "Phân loại rác tại nguồn, tiết kiệm điện nước, ưu tiên phương tiện công cộng và sản phẩm thân thiện môi trường",
      "Bật máy điều hòa 16 °C mở cửa cả ngày",
      "Mua sắm tràn lan đồ nhựa dùng một lần rồi đốt ngoài trời"
    ],
    "correctIndex": 1,
    "hint": "Thay đổi hành vi tiêu dùng góp phần giảm dấu chân sinh thái.",
    "explanation": "Tiêu dùng xanh, tiết kiệm năng lượng và phân loại rác giúp giảm áp lực lên tài nguyên và hệ thống xử lí chất thải."
  },
  {
    "id": "Geo10_W33_Q9",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường, tài nguyên thiên nhiên & phát triển bền vững",
    "type": "multiple-choice",
    "category": "application",
    "difficulty": "hard",
    "question": "Hậu quả lâu dài nhất của việc suy giảm đa dạng sinh học do phá rừng và săn bắt trái phép là:",
    "options": [
      "Ngăn chặn hoàn toàn mọi trận bão nhiệt đới",
      "Tăng độ che phủ của tầng ô-dôn tầng bình lưu",
      "Phá vỡ cân bằng hệ sinh thái, mất nguồn gen quý phục vụ nông nghiệp - y dược và giảm khả năng thích ứng tự nhiên của Trái Đất",
      "Làm cho năng suất cây trồng tự động tăng gấp đôi"
    ],
    "correctIndex": 2,
    "hint": "Mỗi loài là một mắt xích trong lưới thức ăn và kho tài nguyên di truyền.",
    "explanation": "Mất loài làm suy yếu chức năng sinh thái, giảm nguồn gen tự nhiên cho giống mới, thuốc chữa bệnh và tăng nguy cơ dịch bệnh, thiên tai."
  },
  {
    "id": "Geo10_W33_Q10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Môi trường, tài nguyên thiên nhiên & phát triển bền vững",
    "type": "multiple-choice",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao một mô hình tăng trưởng kinh tế chỉ đạt tốc độ GDP rất cao nhưng gây ô nhiễm sông ngòi nghiêm trọng và gia tăng chênh lệch giàu nghèo lại KHÔNG được coi là phát triển bền vững?",
    "options": [
      "Vì công bằng xã hội không thuộc mục tiêu phát triển của Liên Hợp Quốc",
      "Vì sông ngòi ô nhiễm không ảnh hưởng gì tới đời sống con người",
      "Vì chỉ đạt trụ cột kinh tế ngắn hạn nhưng làm tổn hại cả hai trụ cột môi trường và xã hội",
      "Vì tăng trưởng GDP càng cao lúc nào cũng là xấu"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu lại ba trụ cột phát triển bền vững.",
    "explanation": "Phát triển bền vững đòi hỏi đồng thời hiệu quả kinh tế, công bằng - tiến bộ xã hội và gìn giữ môi trường cho các thế hệ sau."
  },
  {
    "id": "Geo10_W34_Q1",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp Địa lí 10 - Tự nhiên, Dân cư & Kinh tế",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "easy",
    "question": "(Luyện đề tổng hợp) Trên bản đồ tỉ lệ 1 : 500 000, đoạn đường dài 6 cm tương ứng bao nhiêu kilômét ngoài thực tế?",
    "options": [
      "300 km",
      "60 km",
      "30 km",
      "3 km"
    ],
    "correctIndex": 2,
    "hint": "Tính 6 × 500 000 cm rồi chia cho 100 000 để ra km.",
    "explanation": "6 × 500 000 = 3 000 000 cm = 30 km."
  },
  {
    "id": "Geo10_W34_Q2",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp Địa lí 10 - Tự nhiên, Dân cư & Kinh tế",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "easy",
    "question": "(Luyện đề tổng hợp) Khi tại Luân Đôn (múi giờ 0) là 15 giờ ngày 20/10, thì tại Hà Nội (múi giờ 7) là:",
    "options": [
      "8 giờ ngày 20/10",
      "22 giờ ngày 21/10",
      "22 giờ ngày 20/10",
      "1 giờ ngày 21/10"
    ],
    "correctIndex": 2,
    "hint": "Hà Nội sớm hơn Luân Đôn 7 giờ.",
    "explanation": "15 + 7 = 22 giờ cùng ngày 20/10."
  },
  {
    "id": "Geo10_W34_Q3",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp Địa lí 10 - Tự nhiên, Dân cư & Kinh tế",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "easy",
    "question": "(Luyện đề tổng hợp) Đai khí áp nào có mặt ở cả hai vùng vĩ độ 30°B và 30°N?",
    "options": [
      "Đai áp thấp Xích đạo",
      "Đai áp cao cận chí tuyến",
      "Đai áp thấp ôn đới",
      "Đai áp cao cực"
    ],
    "correctIndex": 1,
    "hint": "Đây là khu vực hình thành nhiều hoang mạc lớn như Xa-ha-ra.",
    "explanation": "Quanh vĩ độ 30° ở cả hai bán cầu là đai áp cao cận chí tuyến (hình thành do nguyên nhân động lực)."
  },
  {
    "id": "Geo10_W34_Q4",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp Địa lí 10 - Tự nhiên, Dân cư & Kinh tế",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Luyện đề tổng hợp) Một địa phương có tổng lượng mưa cả năm là 1 850 mm và biên độ nhiệt độ năm là 5 °C. Địa phương này mang đặc điểm khí hậu gần nhất với kiểu nào?",
    "options": [
      "Hoang mạc lục địa khô hạn khắc nghiệt",
      "Nóng ẩm mưa nhiều, ít biến động nhiệt (gần hải dương hoặc xích đạo/cận xích đạo)",
      "Đài nguyên cực lạnh quanh năm",
      "Khí hậu ôn đới lục địa sâu"
    ],
    "correctIndex": 1,
    "hint": "Lượng mưa cao gần 2 000 mm và biên độ nhiệt năm nhỏ.",
    "explanation": "Mưa lớn và biên độ nhiệt năm nhỏ (5 °C) là dấu hiệu điển hình của vùng nhiệt đới/xích đạo ẩm hoặc ảnh hưởng đại dương mạnh."
  },
  {
    "id": "Geo10_W34_Q5",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp Địa lí 10 - Tự nhiên, Dân cư & Kinh tế",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Luyện đề tổng hợp) Việc xây dựng đập thủy điện trên dòng sông lớn ở vùng nhiệt đới sẽ làm thay đổi trực tiếp nhất cặp thành phần nào của lớp vỏ địa lí?",
    "options": [
      "Trục nghiêng Trái Đất và khoảng cách tới Mặt Trời",
      "Chế độ nước sông - phù sa (thủy văn) và hệ sinh thái hai bờ, lòng hồ (sinh vật)",
      "Độ cứng đá mẹ granit ở lục địa khác",
      "Thành phần tầng ô-dôn và độ sâu rãnh Ma-ri-a-na"
    ],
    "correctIndex": 1,
    "hint": "Đánh giá tác động dây chuyền theo quy luật thống nhất và hoàn chỉnh.",
    "explanation": "Đập thủy điện chặn dòng làm biến đổi mực nước, lưu lượng bùn cát phù sa và ảnh hưởng tới môi trường sống của thủy sinh, rừng ngập lòng hồ."
  },
  {
    "id": "Geo10_W34_Q6",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp Địa lí 10 - Tự nhiên, Dân cư & Kinh tế",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Luyện đề tổng hợp) Một nước có tỉ suất sinh thô 14‰, tỉ suất tử thô 9‰ và tỉ suất gia tăng cơ học +0,3%. Tỉ suất gia tăng dân số thực tế của nước này là:",
    "options": [
      "0,5%",
      "1,4%",
      "0,8%",
      "2,6%"
    ],
    "correctIndex": 2,
    "hint": "Gia tăng tự nhiên = (14 - 9)‰ = 0,5%; cộng thêm +0,3%.",
    "explanation": "Gia tăng thực tế = 0,5% + 0,3% = 0,8%."
  },
  {
    "id": "Geo10_W34_Q7",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp Địa lí 10 - Tự nhiên, Dân cư & Kinh tế",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Luyện đề tổng hợp) Trong cơ cấu GDP của một nước, khu vực I chiếm 8%, khu vực II chiếm 32%, khu vực III chiếm 60%. Nhận xét hợp lí nhất là:",
    "options": [
      "Đây là nền kinh tế dịch vụ - công nghiệp phát triển theo hướng hiện đại",
      "Đây là nền kinh tế thuần nông lạc hậu chưa công nghiệp hóa",
      "Khu vực nông nghiệp đang giữ vai trò lớn nhất trong GDP",
      "Nước này hoàn toàn không có hoạt động thương mại và du lịch"
    ],
    "correctIndex": 0,
    "hint": "So sánh tỉ trọng ba khu vực I - II - III.",
    "explanation": "Khu vực III (dịch vụ) chiếm 60% và II chiếm 32% cho thấy trình độ công nghiệp hóa - hiện đại hóa đã khá cao."
  },
  {
    "id": "Geo10_W34_Q8",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp Địa lí 10 - Tự nhiên, Dân cư & Kinh tế",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "hard",
    "question": "(Luyện đề tổng hợp) Vì sao ở cùng vĩ độ khoảng 20°B, bờ đông các lục địa thường có mưa nhiều và khí hậu ẩm hơn hẳn bờ tây các lục địa?",
    "options": [
      "Bờ đông không có bất kì đất liền nào ngăn cản Mặt Trời",
      "Bờ tây luôn nằm ở độ cao trên 6 000 m so với mực nước biển",
      "Bờ tây bị băng hà bao phủ hoàn toàn quanh năm",
      "Bờ đông đón gió ẩm từ đại dương thổi vào và thường có dòng biển nóng chảy qua; bờ tây chịu ảnh hưởng áp cao chí tuyến và dòng biển lạnh"
    ],
    "correctIndex": 3,
    "hint": "So sánh Đông Nam Á / bờ đông Nam Mỹ với Xa-ha-ra / A-ta-ca-ma.",
    "explanation": "Do gió Tín phong (thổi từ đông sang tây ở đới nóng) mang ẩm vào bờ đông kết hợp dòng biển nóng; trong khi bờ tây có dòng biển lạnh và áp cao."
  },
  {
    "id": "Geo10_W34_Q9",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp Địa lí 10 - Tự nhiên, Dân cư & Kinh tế",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "hard",
    "question": "(Luyện đề tổng hợp) Để phát triển ngành công nghiệp chế biến cà phê xuất khẩu chất lượng cao tại một vùng cao nguyên đất bazan, lợi thế then chốt kết hợp giữa nông nghiệp - công nghiệp - dịch vụ là:",
    "options": [
      "Vùng nguyên liệu cà phê ổn định, nhà máy rang xay - chế biến sâu hiện đại và hệ thống logistics, cảng biển, thương mại điện tử kết nối thị trường",
      "Chỉ khai thác cà phê tươi đổ thẳng xuống sông để tiết kiệm chi phí",
      "Xây nhà máy nhiệt điện than ngay giữa vườn cây ăn quả",
      "Không đầu tư vào vận tải mà chỉ bán trong phạm vi một xã"
    ],
    "correctIndex": 0,
    "hint": "Tư duy liên kết chuỗi giá trị ba khu vực kinh tế.",
    "explanation": "Liên kết chặt vùng nguyên liệu (I) + chế biến sâu (II) + logistics, thương hiệu và xuất khẩu (III) tạo giá trị gia tăng bền vững."
  },
  {
    "id": "Geo10_W34_Q10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tổng hợp Địa lí 10 - Tự nhiên, Dân cư & Kinh tế",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "hard",
    "question": "(Luyện đề tổng hợp) Nhận định nào tổng kết đúng nhất vai trò của công nghệ số (GPS, bản đồ số, dữ liệu lớn) đối với địa lí hiện đại?",
    "options": [
      "Làm cho bản đồ giấy và mọi kiến thức tự nhiên trở nên hoàn toàn sai lệch",
      "Thay thế nhu cầu bảo vệ rừng và giảm phát thải khí nhà kính",
      "Giúp ngừng hoàn toàn hoạt động của động đất và núi lửa",
      "Hỗ trợ thu thập, phân tích chính xác thông tin không gian phục vụ dự báo thiên tai, quy hoạch đô thị, logistics và nông nghiệp chính xác"
    ],
    "correctIndex": 3,
    "hint": "Ứng dụng thực tiễn của Địa lí gắn với thời đại số.",
    "explanation": "GIS, GPS và dữ liệu lớn nâng cao hiệu quả quản lí tài nguyên, điều phối giao thông, ứng phó biến đổi khí hậu và sản xuất thông minh."
  },
  {
    "id": "Geo10_W35_Q1",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn toàn bộ chương trình Địa lí 10 (GDPT 2018)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "easy",
    "question": "(Tổng ôn Địa lí 10) Bộ phận nào dưới đây thuộc lớp vỏ địa lí?",
    "options": [
      "Toàn bộ tầng nhiệt của khí quyển",
      "Nhân trong rắn bằng sắt và niken",
      "Phần thấp khí quyển, toàn bộ thủy quyển, sinh quyển và phần trên thạch quyển",
      "Lớp quyển mềm sâu hàng trăm kilômét"
    ],
    "correctIndex": 2,
    "hint": "Nơi giao thoa của các quyển bề mặt Trái Đất.",
    "explanation": "Lớp vỏ địa lí là nơi xâm nhập và tương tác lẫn nhau giữa khí quyển, thạch quyển, thủy quyển, thổ nhưỡng và sinh quyển."
  },
  {
    "id": "Geo10_W35_Q2",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn toàn bộ chương trình Địa lí 10 (GDPT 2018)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "easy",
    "question": "(Tổng ôn Địa lí 10) Phương pháp biểu hiện bản đồ nào thích hợp nhất để thể hiện cơ cấu giá trị sản xuất nông - lâm - ngư nghiệp của từng vùng?",
    "options": [
      "Phương pháp bản đồ - biểu đồ",
      "Phương pháp kí hiệu hình học đơn",
      "Phương pháp đường chuyển động",
      "Phương pháp chấm điểm"
    ],
    "correctIndex": 0,
    "hint": "Biểu đồ tròn hoặc cột đặt trong từng vùng lãnh thổ.",
    "explanation": "Bản đồ - biểu đồ thể hiện đồng thời quy mô tổng và cơ cấu thành phần theo từng đơn vị hành chính/lãnh thổ."
  },
  {
    "id": "Geo10_W35_Q3",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn toàn bộ chương trình Địa lí 10 (GDPT 2018)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "easy",
    "question": "(Tổng ôn Địa lí 10) Khi Trái Đất tự quay quanh trục, lực Cô-ri-ô-lít làm vật thể chuyển động ngang bị lệch hướng như thế nào ở bán cầu Nam?",
    "options": [
      "Luôn quay ngược về cực Bắc",
      "Đi thẳng tuyệt đối không đổi hướng",
      "Lệch về bên phải so với hướng chuyển động",
      "Lệch về bên trái so với hướng chuyển động"
    ],
    "correctIndex": 3,
    "hint": "Ngược lại với bán cầu Bắc (lệch phải).",
    "explanation": "Ở bán cầu Bắc lệch phải; ở bán cầu Nam lệch về bên trái theo chiều chuyển động của vật."
  },
  {
    "id": "Geo10_W35_Q4",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn toàn bộ chương trình Địa lí 10 (GDPT 2018)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Tổng ôn Địa lí 10) Sắp xếp đúng thứ tự từ Xích đạo về cực Bắc của 4 đới khí hậu chính:",
    "options": [
      "Cực -> Ôn đới -> Nhiệt đới -> Xích đạo",
      "Xích đạo -> Nhiệt đới -> Ôn đới -> Cực",
      "Nhiệt đới -> Xích đạo -> Cực -> Ôn đới",
      "Ôn đới -> Cực -> Xích đạo -> Nhiệt đới"
    ],
    "correctIndex": 1,
    "hint": "Đi dần từ góc nhập xạ lớn nhất tới nhỏ nhất.",
    "explanation": "Theo quy luật địa đới, từ Xích đạo lên cực Bắc khí hậu chuyển qua xích đạo -> cận xích đạo -> nhiệt đới -> cận nhiệt -> ôn đới -> cận cực -> cực."
  },
  {
    "id": "Geo10_W35_Q5",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn toàn bộ chương trình Địa lí 10 (GDPT 2018)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Tổng ôn Địa lí 10) Nguyên nhân chính khiến thảm thực vật từ ven biển vào sâu trong trung tâm lục địa Á - Âu biến đổi từ rừng sang thảo nguyên và hoang mạc là:",
    "options": [
      "Quy luật địa đới do vĩ độ tăng lên 90°",
      "Quy luật địa ô do càng vào sâu lục địa ảnh hưởng biển giảm, lượng mưa giảm mạnh",
      "Do trục Trái Đất quay ngược chiều ở nội địa",
      "Do mặt đất ở trung tâm lục địa không có ánh sáng"
    ],
    "correctIndex": 1,
    "hint": "Sự thay đổi theo kinh độ do khoảng cách tới đại dương.",
    "explanation": "Càng xa biển, độ ẩm càng giảm dần khiến cảnh quan chuyển hóa theo quy luật địa ô."
  },
  {
    "id": "Geo10_W35_Q6",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn toàn bộ chương trình Địa lí 10 (GDPT 2018)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Tổng ôn Địa lí 10) Một nước có tổng số dân là 80 triệu người, diện tích 200 000 km², GDP 400 tỉ USD. Mật độ dân số và GDP/người lần lượt là:",
    "options": [
      "250 người/km² và 4 000 USD/người",
      "400 người/km² và 5 000 USD/người",
      "40 người/km² và 50 000 USD/người",
      "400 người/km² và 2 000 USD/người"
    ],
    "correctIndex": 1,
    "hint": "Mật độ = 80 000 000 / 200 000; GDP/người = 400 tỉ / 80 triệu.",
    "explanation": "Mật độ = 400 người/km²; GDP bình quân đầu người = 400 000 / 80 = 5 000 USD/người."
  },
  {
    "id": "Geo10_W35_Q7",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn toàn bộ chương trình Địa lí 10 (GDPT 2018)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "medium",
    "question": "(Tổng ôn Địa lí 10) Nhân tố nào là nguồn lực bên trong quyết định lâu dài đến năng lực cạnh tranh của một quốc gia trong nền kinh tế tri thức?",
    "options": [
      "Trữ lượng cát xây dựng tại một hòn đảo nhỏ",
      "Nguồn nhân lực chất lượng cao, trình độ khoa học công nghệ và thể chế hiệu quả",
      "Diện tích hoang mạc khô nóng",
      "Nguồn viện trợ không hoàn lại từ nước ngoài"
    ],
    "correctIndex": 1,
    "hint": "Nội lực về con người, tri thức và quản trị.",
    "explanation": "Nguồn nhân lực giỏi, công nghệ và chính sách phù hợp là động lực nội sinh quan trọng nhất thúc đẩy tăng trưởng bền vững."
  },
  {
    "id": "Geo10_W35_Q8",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn toàn bộ chương trình Địa lí 10 (GDPT 2018)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "hard",
    "question": "(Tổng ôn Địa lí 10) Giải pháp nào mang tính tổng thể và bền vững nhất để kết nối tăng trưởng công nghiệp với bảo vệ môi trường?",
    "options": [
      "Ngừng toàn bộ hoạt động giao thông và đóng cửa mọi nhà máy trên thế giới",
      "Chỉ ưu tiên nhiệt điện than giá rẻ bất chấp mức độ phát thải CO2",
      "Dời tất cả nhà máy gây ô nhiễm sang xả thải trực tiếp vào đầu nguồn sông",
      "Áp dụng công nghệ sạch, kinh tế tuần hoàn, chuyển dịch sang năng lượng tái tạo và xử lí triệt để chất thải trước khi thải ra môi trường"
    ],
    "correctIndex": 3,
    "hint": "Hài hòa giữa ba trụ cột kinh tế - xã hội - môi trường.",
    "explanation": "Công nghiệp hóa xanh sử dụng năng lượng tái tạo, tái chế và kiểm soát phát thải giúp duy trì tăng trưởng mà không phá hủy hệ sinh thái."
  },
  {
    "id": "Geo10_W35_Q9",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn toàn bộ chương trình Địa lí 10 (GDPT 2018)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "hard",
    "question": "(Tổng ôn Địa lí 10) Trong 4 cặp ghép về vai trò ngành kinh tế dưới đây, cặp ghép nào ĐÚNG hoàn toàn?",
    "options": [
      "Dịch vụ chỉ bao gồm trồng lúa và chăn nuôi cừu",
      "Nông nghiệp cung cấp vi mạch bán dẫn; dịch vụ khai thác quặng sắt",
      "Công nghiệp thay thế hoàn toàn nhu cầu nước uống; nông nghiệp quản lí ngân hàng",
      "Nông nghiệp đảm bảo an ninh lương thực; công nghiệp cung cấp tư liệu sản xuất hiện đại; dịch vụ kết nối sản xuất với tiêu dùng"
    ],
    "correctIndex": 3,
    "hint": "Tổng hợp chức năng đặc trưng của 3 khu vực I - II - III.",
    "explanation": "Ba khu vực bổ trợ lẫn nhau chặt chẽ: I (lương thực, nguyên liệu), II (tư liệu sản xuất, hàng chế biến), III (lưu thông, tài chính, kết nối, đời sống)."
  },
  {
    "id": "Geo10_W35_Q10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng ôn toàn bộ chương trình Địa lí 10 (GDPT 2018)",
    "type": "multiple-choice",
    "category": "exam",
    "difficulty": "hard",
    "question": "(Tổng ôn Địa lí 10) Phát biểu nào thể hiện tư duy địa lí toàn diện nhất sau khi hoàn thành chương trình Địa lí 10 GDPT 2018?",
    "options": [
      "Kiến thức Địa lí chỉ dùng để nhớ tên thủ đô mà không có ứng dụng thực tiễn",
      "Mọi vùng lãnh thổ trên thế giới đều có điều kiện tự nhiên và dân cư giống hệt nhau",
      "Hoạt động kinh tế hoàn toàn độc lập với tự nhiên nên con người có thể khai thác vô hạn tài nguyên",
      "Tự nhiên, dân cư và kinh tế có mối liên hệ chặt chẽ, tương tác hai chiều; phát triển bền vững là mục tiêu cân bằng giữa con người với Trái Đất"
    ],
    "correctIndex": 3,
    "hint": "Tinh thần cốt lõi của môn Địa lí 10 hiện đại.",
    "explanation": "Địa lí 10 trang bị tư duy tổng hợp không gian: hiểu tự nhiên để tôn trọng quy luật, hiểu dân cư - kinh tế để tổ chức sản xuất và hướng tới phát triển bền vững."
  }
];

export const getQuestionsByWeekGeo10 = (week) => {
  const num = parseInt(week, 10);
  return QUESTION_BANK_GEO10.filter(q => q.week === num);
};

export const getFilteredQuestionsGeo10 = ({ semester, stage, category, week, difficulty, count } = {}) => {
  let filtered = QUESTION_BANK_GEO10;
  if (semester && semester !== 'all') {
    filtered = filtered.filter(q => q.semester === parseInt(semester, 10));
  }
  if (stage && stage !== 'all') {
    filtered = filtered.filter(q => q.stage === parseInt(stage, 10));
  }
  if (category && category !== 'all') {
    filtered = filtered.filter(q => q.category === category);
  }
  if (week && week !== 'all') {
    filtered = filtered.filter(q => q.week === parseInt(week, 10));
  }
  if (difficulty && difficulty !== 'all') {
    filtered = filtered.filter(q => q.difficulty === difficulty);
  }
  return count ? filtered.slice(0, count) : filtered;
};
