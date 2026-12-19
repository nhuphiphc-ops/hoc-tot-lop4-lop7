// NGÂN HÀNG BÀI TẬP THỦ CÔNG & ĐỒ DÙNG QUEN THUỘC LỚP 1
// CHUẨN CHƯƠNG TRÌNH GDPT 2018 - 35 TUẦN HỌC (350 CÂU HỎI ĐA DẠNG, KHÔNG TRÙNG LẶP)
// 4 CHẶNG: GIẤY MÀU & DỤNG CỤ | XÉ DÁN & GẤP GIẤY | GIỮ GÌN ĐỒ DÙNG HỌC TẬP | AN TOÀN ĐỒ DÙNG TRONG NHÀ

export const STAGES_TECH1 = [
  {
    "id": 1,
    "title": "Chặng 1: Làm Quen Giấy Màu & Dụng Cụ",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Làm quen giấy thủ công, bút sáp, thước kẻ, hồ dán và kéo đầu tròn an toàn",
    "icon": "BookOpen",
    "color": "from-amber-400 to-orange-500"
  },
  {
    "id": 2,
    "title": "Chặng 2: Xé Dán & Gấp Giấy Đơn Giản",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Thực hành xé dán hình cơ bản, cây xanh, ngôi nhà, con cá và gấp đồ chơi giấy",
    "icon": "Compass",
    "color": "from-emerald-400 to-teal-500"
  },
  {
    "id": 3,
    "title": "Chặng 3: Giữ Gìn Đồ Dùng Học Tập",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Bảo quản sách vở, bút chì, tẩy, gọt, bảng con và sắp xếp cặp sách gọn gàng",
    "icon": "Award",
    "color": "from-blue-400 to-indigo-500"
  },
  {
    "id": 4,
    "title": "Chặng 4: An Toàn Với Đồ Dùng Trong Nhà",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Phân biệt đồ dùng an toàn và vật sắc nhọn, điện, nóng, hóa chất cần tránh xa",
    "icon": "GraduationCap",
    "color": "from-pink-400 to-rose-500"
  }
];

export const TOPIC_CATEGORIES_TECH1 = [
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

export const WEEKS_METADATA_TECH1 = {
  "1": {
    "title": "Làm quen với giấy thủ công và màu sắc",
    "desc": "Nhận biết mặt màu, mặt kẻ ô, độ mỏng của giấy thủ công và chọn màu phù hợp."
  },
  "2": {
    "title": "Nhận biết hộp bút sáp và cách tô màu",
    "desc": "Làm quen bút sáp màu, cách cầm bút đúng và tô màu đều tay không lem ra ngoài."
  },
  "3": {
    "title": "Làm quen với thước kẻ và vạch chia",
    "desc": "Biết công dụng của thước kẻ để kẻ đường thẳng, giữ thước chắc và bảo quản thước."
  },
  "4": {
    "title": "Hồ dán, keo khô và cách phết keo gọn gàng",
    "desc": "Phân biệt hồ nước, keo khô; biết lấy lượng hồ vừa đủ và đậy nắp sau khi dùng."
  },
  "5": {
    "title": "Kéo đầu tròn an toàn cho bé lớp 1",
    "desc": "Nhận biết cấu tạo kéo thủ công đầu tròn, cách cầm kéo và chuyền kéo an toàn."
  },
  "6": {
    "title": "Quy tắc an toàn khi cắt giấy trong lớp",
    "desc": "Ngồi ngay ngắn khi cắt, hướng lưỡi kéo ra xa người và không đùa nghịch với kéo."
  },
  "7": {
    "title": "Sắp xếp góc bàn khi học thủ công",
    "desc": "Biết bày giấy màu, hồ dán, kéo, bút sáp gọn gàng và dễ lấy trên bàn học."
  },
  "8": {
    "title": "Giữ vệ sinh tay và lớp học sau khi làm bài",
    "desc": "Thu gom giấy vụn vào thùng rác, lau sạch vết hồ trên bàn và rửa tay bằng xà phòng."
  },
  "9": {
    "title": "Ôn tập giấy màu và dụng cụ thủ công",
    "desc": "Củng cố nhận biết công dụng, cách dùng an toàn và bảo quản dụng cụ thủ công."
  },
  "10": {
    "title": "Kỹ thuật xé giấy theo đường thẳng",
    "desc": "Biết cách bấm nhẹ tay và xé giấy màu từ từ dọc theo đường kẻ thẳng."
  },
  "11": {
    "title": "Xé dán hình vuông và hình chữ nhật",
    "desc": "Đếm cạnh, nhận biết đặc điểm hình vuông, hình chữ nhật và xé dán cân đối vào vở."
  },
  "12": {
    "title": "Xé dán hình tròn và hình tam giác",
    "desc": "Phân biệt đường cong hình tròn với ba cạnh hình tam giác khi tạo hình từ giấy màu."
  },
  "13": {
    "title": "Xé dán bức tranh cây xanh và hoa lá",
    "desc": "Phối hợp hình tròn, hình tam giác, thân cây màu nâu và tán lá xanh để dán cây đẹp."
  },
  "14": {
    "title": "Xé dán ngôi nhà thân yêu",
    "desc": "Ghép hình vuông làm tường, hình tam giác làm mái và hình chữ nhật làm cửa ra vào."
  },
  "15": {
    "title": "Xé dán con cá bơi dưới nước",
    "desc": "Kết hợp thân hình bầu dục, đuôi tam giác và rong rêu tạo bức tranh cá bơi sinh động."
  },
  "16": {
    "title": "Gấp giấy cơ bản: gấp đôi và miết nếp",
    "desc": "Đặt trùng các mép giấy, giữ chặt rồi miết nhẹ ngón tay để tạo đường gấp phẳng đẹp."
  },
  "17": {
    "title": "Gấp đồ chơi giấy: chiếc quạt và chiếc mũ",
    "desc": "Làm quen nếp gấp qua lại hình nan quạt và gấp hình tam giác làm chiếc mũ giấy xinh."
  },
  "18": {
    "title": "Gấp thuyền giấy và ôn tập học kì một",
    "desc": "Hoàn thiện sản phẩm gấp chiếc thuyền, máy bay giấy và ôn lại kỹ năng xé dán, gấp giấy."
  },
  "19": {
    "title": "Nhận biết các đồ dùng học tập thiết yếu",
    "desc": "Kể tên và nêu đúng công dụng của sách, vở, bút chì, tẩy, thước kẻ và bảng con."
  },
  "20": {
    "title": "Bọc sách vở và giữ trang giấy phẳng đẹp",
    "desc": "Biết bọc bìa sách vở, dán nhãn tên, lật trang nhẹ tay và không vẽ bậy lên sách."
  },
  "21": {
    "title": "Sử dụng và giữ gìn bút chì đúng cách",
    "desc": "Cầm bút chì đúng tư thế, gọt vừa phải, không làm rơi gãy ngòi và cất vào hộp bút."
  },
  "22": {
    "title": "Dùng cục tẩy sạch sẽ và tiết kiệm",
    "desc": "Tẩy nhẹ theo một chiều để không rách giấy, gom vụn tẩy và không bẻ vụn cục tẩy."
  },
  "23": {
    "title": "Dùng gọt bút chì an toàn và giữ vệ sinh",
    "desc": "Xoay bút nhẹ trong gọt, đổ vụn chì vào thùng rác và tránh chạm tay vào lưỡi dao nhỏ."
  },
  "24": {
    "title": "Giữ gìn thước kẻ, bảng con và khăn lau",
    "desc": "Lau sạch bảng con sau giờ học, cất phấn gọn gàng và không dùng thước để đập bàn."
  },
  "25": {
    "title": "Sắp xếp hộp bút ngăn nắp mỗi ngày",
    "desc": "Phân loại bút chì, bút màu, tẩy và gọt vào đúng ngăn để tìm nhanh khi cần dùng."
  },
  "26": {
    "title": "Xếp sách vở vào cặp theo thời khóa biểu",
    "desc": "Xếp sách to ở trong, vở nhỏ ở ngoài, chỉ mang đủ sách vở để cặp nhẹ và gọn."
  },
  "27": {
    "title": "Bàn học gọn gàng và ôn tập giữ đồ dùng",
    "desc": "Tự lau bụi, sắp xếp giá sách ngăn nắp và ôn lại thói quen bảo quản đồ dùng học tập."
  },
  "28": {
    "title": "Đồ dùng quen thuộc và an toàn trong gia đình",
    "desc": "Nhận biết đồ dùng an toàn như lược chải tóc, khăn mặt, gối nằm, thìa nhựa và cốc uống nước."
  },
  "29": {
    "title": "Tránh xa ổ điện và phích cắm điện",
    "desc": "Hiểu điện rất nguy hiểm, không thò tay hay chọc vật vào ổ điện và không chạm tay ướt vào công tắc."
  },
  "30": {
    "title": "Cẩn thận với nước nóng, ấm đun và phích nước",
    "desc": "Nhận biết hơi nóng bốc lên, không tự rót nước sôi và đứng xa ấm siêu tốc khi đang đun."
  },
  "31": {
    "title": "Phòng tránh bỏng từ bếp gas và bàn là",
    "desc": "Không nghịch nút vặn bếp gas, tránh xa xoong nồi đang nấu và không chạm vào mặt bàn là."
  },
  "32": {
    "title": "Nhận biết vật sắc nhọn nguy hiểm trong nhà",
    "desc": "Tránh xa dao gọt hoa quả, kéo lớn, kim khâu, mảnh thủy tinh vỡ và nhờ người lớn giúp đỡ."
  },
  "33": {
    "title": "Cẩn thận với chai lọ hóa chất và thuốc",
    "desc": "Không tự mở nắp chai nước rửa chén, nước tẩy hay tự uống thuốc khi chưa có bố mẹ cho phép."
  },
  "34": {
    "title": "Cách ứng xử an toàn khi gặp sự cố nhỏ",
    "desc": "Biết gọi người lớn ngay khi làm vỡ cốc, bị đứt tay, bỏng nhẹ hoặc thấy đồ điện có mùi lạ."
  },
  "35": {
    "title": "Tổng kết kỹ năng thủ công và an toàn lớp 1",
    "desc": "Ôn tập toàn diện giấy màu, xé dán, gấp giấy, giữ gìn đồ dùng học tập và an toàn ở nhà."
  }
};

export const QUESTION_BANK_TECH1 = [
  {
    "id": "G1_TECH_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với giấy thủ công và màu sắc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mặt sau của tờ giấy thủ công thường có đặc điểm gì để giúp em dễ kẻ hình?",
    "options": [
      "Có in nhiều hình con vật màu đen",
      "Có bôi sẵn một lớp hồ dính",
      "Có phủ lớp kim tuyến lấp lánh",
      "Có in sẵn các đường kẻ ô vuông nhỏ"
    ],
    "correctIndex": 3,
    "hint": "Bé lật mặt trắng của tờ giấy màu ra xem có những đường gì nhé.",
    "explanation": "Mặt sau giấy thủ công có kẻ ô vuông giúp em đếm ô, kẻ hình và cắt giấy thẳng đẹp hơn."
  },
  {
    "id": "G1_TECH_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với giấy thủ công và màu sắc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi làm tranh mặt trời rực rỡ, em nên chọn tờ giấy thủ công màu nào?",
    "options": [
      "Màu đen hoặc màu xám",
      "Màu vàng hoặc màu cam",
      "Màu nâu sẫm",
      "Màu xanh lá đậm"
    ],
    "correctIndex": 1,
    "hint": "Em hãy nghĩ xem ông mặt trời trên bầu trời buổi sáng có màu gì.",
    "explanation": "Màu vàng và màu cam gợi cảm giác ấm áp, rực rỡ giống như ánh nắng mặt trời."
  },
  {
    "id": "G1_TECH_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với giấy thủ công và màu sắc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để làm bài xé dán tán lá cây xanh tươi, tờ giấy nào phù hợp nhất?",
    "options": [
      "Giấy thủ công màu hồng phấn",
      "Giấy thủ công màu trắng trơn",
      "Giấy thủ công màu tím nhạt",
      "Giấy thủ công màu xanh lá cây"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhớ màu sắc của những chiếc lá trên cành cây ngoài sân trường.",
    "explanation": "Tán lá cây ngoài tự nhiên thường có màu xanh lá cây nên chọn giấy xanh lá sẽ rất sinh động."
  },
  {
    "id": "G1_TECH_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với giấy thủ công và màu sắc",
    "category": "application",
    "difficulty": "easy",
    "question": "Muốn lấy một tờ giấy màu trong tập giấy thủ công, em nên làm thế nào?",
    "options": [
      "Lật nhẹ từng tờ rồi tách cẩn thận để không bị rách",
      "Dùng nước làm ướt mép giấy để lấy",
      "Vò nhàu tờ giấy rồi mới giật ra",
      "Kéo mạnh cả xấp giấy ra khỏi bìa"
    ],
    "correctIndex": 0,
    "hint": "Giấy thủ công rất mỏng nên cần thao tác nhẹ nhàng như lật sách.",
    "explanation": "Lật nhẹ và tách từng tờ giúp tờ giấy giữ được độ phẳng đẹp và không làm hỏng các tờ còn lại."
  },
  {
    "id": "G1_TECH_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với giấy thủ công và màu sắc",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu em muốn vẽ đường kẻ trước khi cắt giấy màu, em nên vẽ ở mặt nào?",
    "options": [
      "Vẽ ở mặt sau có đường kẻ ô",
      "Vẽ lên mặt bàn học rồi đặt giấy lên",
      "Vẽ đậm lên mặt có màu sặc sỡ",
      "Vẽ vào bìa ngoài của tập giấy"
    ],
    "correctIndex": 0,
    "hint": "Mặt nào giúp sản phẩm sau khi dán lên vẫn đẹp và không bị lộ nét chì?",
    "explanation": "Vẽ ở mặt sau có ô kẻ vừa dễ đếm ô vừa giữ cho mặt màu phía trước luôn sạch đẹp."
  },
  {
    "id": "G1_TECH_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với giấy thủ công và màu sắc",
    "category": "application",
    "difficulty": "medium",
    "question": "Tờ giấy thủ công bị ướt nước sẽ xảy ra điều gì?",
    "options": [
      "Giấy bị nhũn, dễ rách và phai màu",
      "Giấy trở nên cứng như miếng gỗ",
      "Giấy tự dính chặt vào bàn mà không cần keo",
      "Giấy sáng bóng và dẻo như nhựa"
    ],
    "correctIndex": 0,
    "hint": "Bé hãy thử nhớ xem giấy ăn hay giấy vở gặp nước sẽ thế nào.",
    "explanation": "Giấy làm từ bột gỗ nên khi gặp nước sẽ mềm nhũn, dễ rách và có thể bị lem màu."
  },
  {
    "id": "G1_TECH_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với giấy thủ công và màu sắc",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Em còn thừa một mảnh giấy màu đỏ hình chữ nhật còn khá to, em nên làm gì?",
    "options": [
      "Vứt ngay xuống gầm bàn cho khuất mắt",
      "Xé vụn ra thành thật nhiều mảnh nhỏ",
      "Vò tròn lại ném về phía thùng rác",
      "Cất vào túi giấy vụn sạch để dùng cho bài sau"
    ],
    "correctIndex": 3,
    "hint": "Những mảnh giấy còn lớn vẫn có thể cắt thành bông hoa hay ngôi sao đấy.",
    "explanation": "Giữ lại giấy màu thừa còn sạch giúp tiết kiệm giấy và tiện dùng cho các chi tiết nhỏ sau này."
  },
  {
    "id": "G1_TECH_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với giấy thủ công và màu sắc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi dán một ngôi nhà giấy màu đỏ lên tờ giấy nền, em nên chọn giấy nền màu nào để ngôi nhà nổi bật nhất?",
    "options": [
      "Màu đỏ đậm giống hệt màu ngôi nhà",
      "Màu cam đỏ gần giống màu tường",
      "Màu xanh da trời nhạt hoặc màu trắng",
      "Màu đỏ sẫm có cùng tông màu"
    ],
    "correctIndex": 2,
    "hint": "Hai màu khác nhau rõ rệt sẽ giúp hình ảnh nổi bật hơn.",
    "explanation": "Chọn nền sáng khác hẳn màu ngôi nhà tạo độ tương phản giúp bức tranh rõ nét và đẹp mắt."
  },
  {
    "id": "G1_TECH_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với giấy thủ công và màu sắc",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhận xét nào đúng về độ dày của tờ giấy thủ công lớp một?",
    "options": [
      "Giấy khá mỏng, nhẹ và dễ xé, dễ gấp",
      "Giấy không thể uốn cong hay gấp đôi",
      "Giấy cứng như thanh sắt nhỏ",
      "Giấy dày và nặng như tấm gạch men"
    ],
    "correctIndex": 0,
    "hint": "Em có thể dễ dàng gấp đôi một tờ giấy thủ công bằng tay không?",
    "explanation": "Giấy thủ công học sinh mỏng và nhẹ nên các em lớp một dễ dàng gấp nếp và xé tạo hình."
  },
  {
    "id": "G1_TECH_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với giấy thủ công và màu sắc",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bạn Nam muốn làm lá cờ đỏ sao vàng. Nam cần chuẩn bị những tờ giấy màu nào?",
    "options": [
      "Một tờ màu tím và một mảnh màu nâu",
      "Một tờ màu đen và một mảnh màu xanh lá",
      "Một tờ màu xanh dương và một mảnh màu trắng",
      "Một tờ màu đỏ và một mảnh màu vàng"
    ],
    "correctIndex": 3,
    "hint": "Em hãy nhớ lại màu nền và màu ngôi sao của lá cờ Tổ quốc Việt Nam.",
    "explanation": "Lá cờ Việt Nam có nền màu đỏ và ngôi sao năm cánh màu vàng ở chính giữa."
  },
  {
    "id": "G1_TECH_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhận biết hộp bút sáp và cách tô màu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bút sáp màu thường được dùng để làm gì trong giờ học thủ công và mỹ thuật?",
    "options": [
      "Dán dính hai mảnh giấy vào nhau",
      "Tô màu cho hình vẽ và sản phẩm giấy",
      "Cắt rời các đường kẻ trên giấy màu",
      "Tẩy sạch vết bút chì trên trang vở"
    ],
    "correctIndex": 1,
    "hint": "Hộp bút có nhiều que màu đỏ, vàng, xanh giúp bức tranh thêm rực rỡ.",
    "explanation": "Bút sáp màu có nhiều sắc độ tươi sáng, rất tiện để tô màu và trang trí tranh."
  },
  {
    "id": "G1_TECH_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhận biết hộp bút sáp và cách tô màu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi cầm bút sáp màu để tô tranh, em nên cầm bút bằng tay nào?",
    "options": [
      "Kẹp bút giữa hai ngón chân",
      "Nắm chặt cả bàn tay như cầm cán chổi",
      "Cầm ở phần đuôi bút xa đầu sáp nhất",
      "Tay thuận của em và cầm vừa sức bằng ba ngón tay"
    ],
    "correctIndex": 3,
    "hint": "Cách cầm bút sáp cũng giống gần như cách em cầm bút chì tập viết.",
    "explanation": "Cầm bút bằng tay thuận với ba ngón tay giúp em điều khiển nét tô đều và ít mỏi tay."
  },
  {
    "id": "G1_TECH_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhận biết hộp bút sáp và cách tô màu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi mở hộp bút sáp màu để dùng, em cần làm gì với nắp hộp?",
    "options": [
      "Đặt nắp hộp ngay ngắn bên cạnh để tránh thất lạc",
      "Dùng bút sáp vẽ kín lên nắp hộp",
      "Quẳng nắp hộp xuống dưới ghế",
      "Xếp chồng giấy ướt lên mặt hộp"
    ],
    "correctIndex": 0,
    "hint": "Nắp hộp giúp bảo vệ bút sáp không bị rơi vãi sau giờ học.",
    "explanation": "Đặt nắp gọn bên cạnh giúp cuối giờ em đóng hộp dễ dàng và giữ bút không bị thất lạc."
  },
  {
    "id": "G1_TECH_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhận biết hộp bút sáp và cách tô màu",
    "category": "application",
    "difficulty": "easy",
    "question": "Để tô màu một quả táo đỏ thật đẹp, em nên di chuyển nét bút sáp thế nào?",
    "options": [
      "Chỉ chấm vài chấm rồi bỏ dở",
      "Tô đều tay theo cùng một chiều và gọn trong đường viền",
      "Ấn thật mạnh để đầu bút gãy đôi",
      "Quẹt thật mạnh ngang dọc ra ngoài tờ giấy"
    ],
    "correctIndex": 1,
    "hint": "Nếu tô đều tay và nhẹ nhàng thì màu sắc sẽ mịn và không bị lem.",
    "explanation": "Tô đều tay theo một chiều trong đường viền giúp hình vẽ kín màu, mịn màng và sạch đẹp."
  },
  {
    "id": "G1_TECH_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhận biết hộp bút sáp và cách tô màu",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu em ấn quá mạnh cây bút sáp màu xuống giấy, chuyện gì dễ xảy ra?",
    "options": [
      "Màu tô sẽ tự biến mất hoàn toàn",
      "Bút sáp tự động biến dài ra",
      "Bức tranh tự phát ra ánh sáng",
      "Đầu bút dễ bị gãy vụn và mặt giấy có thể nhàu"
    ],
    "correctIndex": 3,
    "hint": "Thân bút sáp làm bằng sáp mềm nên không chịu được lực bẻ mạnh.",
    "explanation": "Bút sáp mềm và giòn, nếu ấn quá mạnh sẽ nhanh gãy và để lại vón sáp trên tranh."
  },
  {
    "id": "G1_TECH_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhận biết hộp bút sáp và cách tô màu",
    "category": "application",
    "difficulty": "medium",
    "question": "Sau khi tô xong một màu xanh, muốn chuyển sang tô màu vàng, em nên làm gì?",
    "options": [
      "Cất cây bút xanh vào hộp rồi mới lấy cây bút vàng",
      "Cầm cùng lúc mười cây bút trong một bàn tay",
      "Bẻ ngắn cây bút xanh cho gọn",
      "Vứt cây bút xanh lăn sang bàn bạn"
    ],
    "correctIndex": 0,
    "hint": "Lấy cây nào xong cất gọn cây đó sẽ không bao giờ mất bút đâu.",
    "explanation": "Cất ngay bút đã dùng xong giúp bàn học ngăn nắp và hộp bút luôn đủ màu."
  },
  {
    "id": "G1_TECH_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhận biết hộp bút sáp và cách tô màu",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Muốn tô màu nền bầu trời rộng trên tờ giấy thủ công, em nên chọn màu nào và tô ra sao?",
    "options": [
      "Dùng màu xanh da trời nhạt, tô nhẹ nhàng đều khắp nền",
      "Dùng màu đen tô thật đậm kín cả bầu trời",
      "Chỉ tô một góc nhỏ xíu rồi dừng lại",
      "Dùng bút sáp vẽ đè lên hình ngôi nhà"
    ],
    "correctIndex": 0,
    "hint": "Bầu trời ban ngày thường có màu gì dịu mát?",
    "explanation": "Tô xanh da trời nhạt và đều tay tạo cảm giác thoáng rộng, làm nổi bật các hình khác."
  },
  {
    "id": "G1_TECH_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhận biết hộp bút sáp và cách tô màu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một cây bút sáp của em bị gãy làm đôi, em nên xử lý thế nào cho tiết kiệm?",
    "options": [
      "Dùng kéo cắt nhỏ cây bút thành bụi",
      "Vẫn giữ cả hai phần bút trong hộp để tiếp tục tô màu",
      "Bỏ hết cả hộp bút vì một cây đã gãy",
      "Ném ngay cả hai mảnh xuống sàn lớp"
    ],
    "correctIndex": 1,
    "hint": "Phần đầu bút ngắn vẫn cầm tô được những chi tiết nhỏ đấy.",
    "explanation": "Bút sáp gãy vẫn tô màu bình thường, giữ lại trong hộp giúp em học cách tiết kiệm đồ dùng."
  },
  {
    "id": "G1_TECH_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhận biết hộp bút sáp và cách tô màu",
    "category": "exam",
    "difficulty": "easy",
    "question": "Thói quen nào sau đây là không tốt khi dùng hộp bút sáp màu?",
    "options": [
      "Gặm đầu bút sáp hoặc để bút gần bếp nóng",
      "Tô nhẹ nhàng để màu lên đều đẹp",
      "Đậy kín nắp hộp sau khi tô xong",
      "Xếp bút lại theo thứ tự màu trong hộp"
    ],
    "correctIndex": 0,
    "hint": "Sáp màu gặp nóng sẽ bị chảy và không an toàn nếu cho vào miệng.",
    "explanation": "Bút sáp có thể bị tan chảy khi gặp nóng và tuyệt đối không được cho vào miệng."
  },
  {
    "id": "G1_TECH_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Nhận biết hộp bút sáp và cách tô màu",
    "category": "exam",
    "difficulty": "medium",
    "question": "Vì sao em không nên dùng bút sáp vẽ bậy lên mặt bàn học hay tường lớp?",
    "options": [
      "Vì màu sáp bám bẩn rất khó lau sạch, làm xấu lớp học",
      "Vì bút sáp sẽ kêu thật to khi vẽ lên bàn",
      "Vì bàn học sẽ tự động di chuyển",
      "Vì giấy thủ công sẽ bị mất màu theo"
    ],
    "correctIndex": 0,
    "hint": "Vết sáp dính lên tường rất khó chùi sạch bằng nước thường.",
    "explanation": "Sáp màu có chất nhờn nên bám chặt lên bàn và tường, giữ gìn bàn tường sạch là em yêu trường lớp."
  },
  {
    "id": "G1_TECH_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với thước kẻ và vạch chia",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dụng cụ học tập nào giúp em vẽ một đường kẻ thật thẳng trên giấy thủ công?",
    "options": [
      "Thước kẻ có cạnh thẳng",
      "Cuộn băng dính tròn",
      "Chiếc bút sáp màu ngắn",
      "Cục tẩy hình chữ nhật mềm"
    ],
    "correctIndex": 0,
    "hint": "Dụng cụ này dài, dẹt và dọc mép có ghi các con số.",
    "explanation": "Thước kẻ có cạnh thẳng và vạch số rõ ràng, giúp em kẻ đường thẳng ngay ngắn."
  },
  {
    "id": "G1_TECH_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với thước kẻ và vạch chia",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trên thân thước kẻ học sinh thường có in những gì?",
    "options": [
      "Các hình ảnh động vật che kín vạch số",
      "Các vạch chia khoảng đều nhau và các con số",
      "Các bài hát thiếu nhi lớp một",
      "Tên của các món ăn yêu thích"
    ],
    "correctIndex": 1,
    "hint": "Những con số bắt đầu từ 0, 1, 2, 3 giúp em đo độ dài.",
    "explanation": "Thước kẻ có các vạch chia xăng-ti-mét và số để em vừa kẻ thẳng vừa tập đo độ dài."
  },
  {
    "id": "G1_TECH_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với thước kẻ và vạch chia",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi dùng thước kẻ để kẻ một đường thẳng, em phải đặt thước thế nào?",
    "options": [
      "Đặt cạnh cong của hộp bút thay cho thước",
      "Đặt thước áp phẳng lên giấy và giữ chặt bằng tay không thuận",
      "Chỉ chạm nhẹ một đầu thước vào giấy",
      "Cầm thước lơ lửng trên mặt giấy"
    ],
    "correctIndex": 1,
    "hint": "Nếu không giữ chắc thước, đường kẻ sẽ dễ bị lệch cong.",
    "explanation": "Giữ thước áp sát mặt giấy bằng tay không thuận giúp thước không xê dịch khi kéo bút."
  },
  {
    "id": "G1_TECH_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với thước kẻ và vạch chia",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi kéo bút chì dọc theo mép thước, em nên kéo bút thế nào?",
    "options": [
      "Kéo bút cách xa mép thước một đoạn",
      "Gạch mạnh qua lại trên mặt thước",
      "Nhảy bút từng đoạn đứt quãng",
      "Kéo bút áp sát mép thước, nhẹ nhàng và đều tay"
    ],
    "correctIndex": 3,
    "hint": "Đầu bút tựa nhẹ vào cạnh thước thì nét kẻ sẽ thẳng tắp.",
    "explanation": "Tựa sát đầu bút vào mép thước giúp đường kẻ thẳng đều và đẹp mắt."
  },
  {
    "id": "G1_TECH_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với thước kẻ và vạch chia",
    "category": "application",
    "difficulty": "medium",
    "question": "Để đo chiều dài một cạnh hình vuông trên giấy, em đặt vạch số 0 của thước ở đâu?",
    "options": [
      "Đặt lệch hẳn ra ngoài tờ giấy thủ công",
      "Đặt ở vạch số lớn nhất của thước",
      "Đặt ngay chính giữa cạnh hình vuông",
      "Đặt trùng khít với một đầu của cạnh hình vuông"
    ],
    "correctIndex": 3,
    "hint": "Chúng ta luôn bắt đầu đếm từ con số đầu tiên trên thước kẻ.",
    "explanation": "Đặt vạch số 0 trùng đầu đoạn thẳng giúp em đọc đúng độ dài ở đầu còn lại."
  },
  {
    "id": "G1_TECH_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với thước kẻ và vạch chia",
    "category": "application",
    "difficulty": "medium",
    "question": "Chất liệu nào thường dùng để làm thước kẻ an toàn cho học sinh lớp một?",
    "options": [
      "Nhựa dẻo hoặc gỗ nhẵn",
      "Viên đá nặng và gồ ghề",
      "Thủy tinh mỏng dễ vỡ",
      "Mảnh kim loại có cạnh sắc bén"
    ],
    "correctIndex": 0,
    "hint": "Thước kẻ nhẹ, không sắc cạnh sẽ an toàn khi các bé sử dụng.",
    "explanation": "Thước nhựa hoặc gỗ nhẹ, nhẵn cạnh nên an toàn và bền khi học sinh lớp một sử dụng hằng ngày."
  },
  {
    "id": "G1_TECH_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với thước kẻ và vạch chia",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Em muốn kẻ một khung viền thật ngay ngắn quanh tờ giấy dán tranh, em cần dụng cụ nào?",
    "options": [
      "Bút sáp màu và cục tẩy",
      "Hồ nước và kéo đầu tròn",
      "Bút chì và thước kẻ",
      "Chỉ một tờ giấy thủ công"
    ],
    "correctIndex": 2,
    "hint": "Em cần một vật để dẫn đường thẳng và một vật để tạo nét mờ.",
    "explanation": "Kết hợp bút chì và thước kẻ giúp em kẻ khung viền thẳng, dễ tẩy nếu lỡ kẻ nhầm."
  },
  {
    "id": "G1_TECH_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với thước kẻ và vạch chia",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao không nên lấy thước kẻ nhựa để bẻ cong hay gõ mạnh xuống mặt bàn?",
    "options": [
      "Vì thước dễ bị gãy, sứt cạnh và gây tiếng ồn trong lớp",
      "Vì mặt bàn sẽ tự trở nên trơn trượt",
      "Vì thước sẽ biến thành bút sáp màu",
      "Vì các con số trên thước sẽ tự đổi chỗ"
    ],
    "correctIndex": 0,
    "hint": "Khi cạnh thước bị sứt mẻ, đường kẻ sẽ không còn thẳng nữa đâu.",
    "explanation": "Dùng thước đúng công dụng giữ thước thẳng đẹp, không sứt gãy và giữ lớp học yên tĩnh."
  },
  {
    "id": "G1_TECH_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với thước kẻ và vạch chia",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khi không dùng thước kẻ nữa, em nên cất thước ở đâu là hợp lý nhất?",
    "options": [
      "Ném lên nóc tủ ở cuối lớp",
      "Cài ngược ra ngoài quai cặp khi chạy nhảy",
      "Để gọn vào túi đựng đồ dùng hoặc ngăn cặp sách",
      "Để dưới chân ghế ngồi cho đỡ vướng"
    ],
    "correctIndex": 2,
    "hint": "Cất thước chỗ phẳng trong cặp giúp thước không bị cong gãy.",
    "explanation": "Cất thước gọn trong hộp bút dài hoặc ngăn cặp phẳng giúp thước bền và dễ tìm."
  },
  {
    "id": "G1_TECH_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Làm quen với thước kẻ và vạch chia",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cạnh của chiếc thước kẻ bị mẻ một đoạn ở giữa, điều gì xảy ra khi em kẻ qua chỗ đó?",
    "options": [
      "Thước tự liền lại ngay khi có nét chì",
      "Đường kẻ trở nên thẳng và sáng bóng hơn",
      "Đường kẻ sẽ bị cong vẹo hoặc gồ ghề ngay chỗ bị mẻ",
      "Nét chì tự động đổi thành màu đỏ"
    ],
    "correctIndex": 2,
    "hint": "Một chiếc thước có cạnh sứt sẽ không còn phẳng đều nữa.",
    "explanation": "Vết sứt trên cạnh thước làm đầu bút bị khựng lại nên nét kẻ mất độ thẳng đều."
  },
  {
    "id": "G1_TECH_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hồ dán, keo khô và cách phết keo gọn gàng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hồ dán và keo khô dùng để làm gì trong bài học thủ công?",
    "options": [
      "Giúp tẩy sạch vết mực trên trang vở",
      "Giúp kẻ các đường thẳng thật đều",
      "Giúp cắt đứt những mảnh giấy dày",
      "Giúp dán dính các mảnh giấy màu vào tờ giấy nền"
    ],
    "correctIndex": 3,
    "hint": "Khi đã xé hoặc cắt được hình bông hoa, em cần thứ gì để giữ hoa nằm yên trên giấy?",
    "explanation": "Hồ dán và keo khô tạo độ kết dính để giữ chắc các mảnh giấy thành bức tranh hoàn chỉnh."
  },
  {
    "id": "G1_TECH_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hồ dán, keo khô và cách phết keo gọn gàng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điểm khác nhau dễ thấy giữa keo khô dạng thỏi và hồ nước là gì?",
    "options": [
      "Keo khô cứng như cục đá, còn hồ nước khô cứng như cát",
      "Hồ nước dùng để vẽ tranh, keo khô dùng để tẩy chì",
      "Keo khô đặc giống thỏi sáp, còn hồ nước lỏng và ẩm hơn",
      "Keo khô có vị ngọt để ăn, còn hồ nước thì không"
    ],
    "correctIndex": 2,
    "hint": "Bé hãy nhớ khi vặn thỏi keo lên và khi bóp lọ hồ nước thì thấy khác nhau thế nào.",
    "explanation": "Keo khô dạng sáp đặc dễ bôi gọn không chảy nước, còn hồ nước dạng lỏng nên cần phết mỏng tay."
  },
  {
    "id": "G1_TECH_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hồ dán, keo khô và cách phết keo gọn gàng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi phết hồ để dán một hình vuông giấy màu, em cần bôi hồ ở mặt nào?",
    "options": [
      "Phết kín lên cả trang bìa sách giáo khoa",
      "Mặt sau có đường kẻ ô",
      "Mặt màu đẹp phía trước",
      "Bôi trực tiếp lên đầu ngón tay út rồi cọ vào bàn"
    ],
    "correctIndex": 1,
    "hint": "Em muốn khi dán xong, mặt màu rực rỡ quay lên trên đúng không nào?",
    "explanation": "Phết hồ ở mặt sau giúp mặt màu hướng lên trên sạch sẽ và bám chắc vào giấy nền."
  },
  {
    "id": "G1_TECH_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hồ dán, keo khô và cách phết keo gọn gàng",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi phết hồ lên giấy màu, em nên lấy lượng hồ như thế nào là đúng?",
    "options": [
      "Chỉ chấm một giọt thật bé ở giữa rồi bỏ mặc các góc",
      "Phết một lớp mỏng, vừa đủ đều khắp các mép hình",
      "Đổ cả vũng hồ tràn ngập khắp tờ giấy",
      "Dốc ngược chai hồ để hồ chảy xuống mặt bàn"
    ],
    "correctIndex": 1,
    "hint": "Nhiều hồ quá giấy sẽ nhăn nhúm, ít quá góc giấy sẽ bị bong ra đấy.",
    "explanation": "Phết lớp hồ mỏng đều các mép giúp hình dán phẳng đẹp, không ướt nhăn và không bị bung góc."
  },
  {
    "id": "G1_TECH_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hồ dán, keo khô và cách phết keo gọn gàng",
    "category": "application",
    "difficulty": "medium",
    "question": "Để dán một mảnh giấy nhỏ mà không bị lem bẩn ra bàn, em nên làm gì?",
    "options": [
      "Phết hồ ngay trên mặt áo đồng phục",
      "Đặt mảnh giấy đó lên một tờ giấy nháp rồi mới phết hồ",
      "Đặt thẳng mảnh giấy lên màn hình máy tính",
      "Cầm lơ lửng mảnh giấy rồi đổ hồ lên"
    ],
    "correctIndex": 1,
    "hint": "Một tờ giấy nháp lót phía dưới sẽ giữ mặt bàn luôn sạch bóng.",
    "explanation": "Lót giấy nháp khi phết hồ giúp ngăn hồ thừa dính vào bàn học hoặc dính vào tranh chính."
  },
  {
    "id": "G1_TECH_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hồ dán, keo khô và cách phết keo gọn gàng",
    "category": "application",
    "difficulty": "medium",
    "question": "Sau khi dán mảnh giấy màu vào đúng vị trí, em cần làm gì để hình bám phẳng?",
    "options": [
      "Lắc mạnh tờ giấy lên cao cho hồ bay ra",
      "Lấy tay đang dính nhiều hồ chà mạnh lên mặt màu",
      "Gập đôi bức tranh lại ngay khi hồ còn ướt sũng",
      "Đặt giấy nháp lên trên rồi miết nhẹ tay từ giữa ra ngoài"
    ],
    "correctIndex": 3,
    "hint": "Một lớp giấy nháp khô giúp em vuốt phẳng mà không lem hồ sang tay.",
    "explanation": "Miết nhẹ qua giấy nháp từ trong ra ngoài giúp hình phẳng phiu và thấm bớt phần hồ dư."
  },
  {
    "id": "G1_TECH_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hồ dán, keo khô và cách phết keo gọn gàng",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Nếu em dùng xong lọ hồ nước hoặc thỏi keo khô nhưng quên không đậy nắp thì sẽ ra sao?",
    "options": [
      "Lọ hồ chuyển thành hộp bút sáp màu",
      "Keo dễ bị khô cứng lại hoặc hồ nước đổ bẩn ra hộp bút",
      "Hồ dán tự động đầy thêm như mới mua",
      "Keo trở nên dính hơn và tự nhảy về bàn"
    ],
    "correctIndex": 1,
    "hint": "Mở nắp lâu ngoài không khí sẽ làm mất độ ẩm của hồ dán.",
    "explanation": "Đậy kín nắp ngay sau khi dùng giúp keo không khô cứng và không chảy bẩn ra cặp sách."
  },
  {
    "id": "G1_TECH_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hồ dán, keo khô và cách phết keo gọn gàng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đang dán hình bông hoa bằng keo khô, em thấy thỏi keo nhô lên quá dài. Em nên làm gì?",
    "options": [
      "Ấn thật mạnh vào giấy cho đầu keo bẹp xuống",
      "Vặn xuống cho đầu keo chỉ nhô lên một chút vừa đủ dùng",
      "Bẻ gãy phần đầu keo nhô dài cho ngắn lại",
      "Cầm ngược đáy thỏi keo đập lên bàn"
    ],
    "correctIndex": 1,
    "hint": "Nhô quá cao khi bôi dễ làm gãy thỏi keo mềm đấy.",
    "explanation": "Vặn keo nhô thấp vừa đủ giúp em phết keo đều, không làm gãy hay lem keo vào thành ống."
  },
  {
    "id": "G1_TECH_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hồ dán, keo khô và cách phết keo gọn gàng",
    "category": "exam",
    "difficulty": "easy",
    "question": "Hành động nào sau đây tuyệt đối không được làm với hồ dán và keo khô?",
    "options": [
      "Dùng giấy lau sạch vết hồ lỡ rơi xuống bàn",
      "Vặn chặt nắp lọ sau khi hoàn thành bài dán",
      "Nếm thử hồ dán hoặc bôi hồ lên tóc, áo bạn",
      "Rửa tay sạch bằng xà phòng khi dính hồ"
    ],
    "correctIndex": 2,
    "hint": "Hồ dán chỉ dùng cho giấy thôi, không phải đồ ăn hay đồ chơi nhé.",
    "explanation": "Hồ dán có chất kết dính không an toàn cho miệng và làm bẩn quần áo, tóc tai nếu nghịch."
  },
  {
    "id": "G1_TECH_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Hồ dán, keo khô và cách phết keo gọn gàng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Vì sao sau khi bôi hồ dán vào góc tờ giấy thủ công, em nên dán lên giấy nền ngay?",
    "options": [
      "Vì bức tranh sẽ tự gập làm đôi",
      "Vì tờ giấy màu sẽ tự bay lên trần nhà",
      "Vì để lâu hồ sẽ bị khô bớt và giảm độ bám dính",
      "Vì hồ sẽ biến thành nước màu xanh"
    ],
    "correctIndex": 2,
    "hint": "Keo khô hay hồ nước đều dính tốt nhất khi vừa phết xong.",
    "explanation": "Phết xong dán ngay khi hồ còn ẩm giúp các mép giấy gắn chặt và phẳng hơn."
  },
  {
    "id": "G1_TECH_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Kéo đầu tròn an toàn cho bé lớp 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kéo thủ công dành cho học sinh lớp một có đặc điểm gì để an toàn hơn kéo thường?",
    "options": [
      "Hai đầu mũi kéo được bo tròn, không nhọn hoắt",
      "Mũi kéo nhọn và sắc như chiếc kim khâu",
      "Lưỡi kéo dài gần bằng cả cánh tay",
      "Tay cầm làm bằng thủy tinh trơn trượt"
    ],
    "correctIndex": 0,
    "hint": "Bé hãy nhìn phần chóp ngoài cùng của chiếc kéo thủ công trong hộp đồ dùng.",
    "explanation": "Kéo học sinh thiết kế đầu tròn để giảm nguy cơ bị đâm xước khi các bé lỡ tay va chạm."
  },
  {
    "id": "G1_TECH_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Kéo đầu tròn an toàn cho bé lớp 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một chiếc kéo thủ công gồm hai bộ phận chính nào?",
    "options": [
      "Phần ngòi mực và phần cục tẩy cao su",
      "Phần tay cầm bằng nhựa và phần lưỡi kéo bằng kim loại",
      "Phần nắp vặn và phần thỏi keo mềm",
      "Phần dây buộc và phần vạch chia số"
    ],
    "correctIndex": 1,
    "hint": "Một phần để ngón tay em xỏ vào, một phần để cắt giấy.",
    "explanation": "Kéo gồm tay cầm giúp cầm chắc êm tay và hai lưỡi kim loại giúp cắt giấy gọn gàng."
  },
  {
    "id": "G1_TECH_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Kéo đầu tròn an toàn cho bé lớp 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi cầm kéo thủ công bằng tay phải để cắt giấy, em xỏ ngón tay thế nào?",
    "options": [
      "Cầm kéo bằng đầu ngón út và ngón áp út",
      "Xỏ cả năm ngón tay vào cùng một lỗ kéo",
      "Cầm chặt hai lưỡi kim loại rồi bóp lại",
      "Ngón cái vào lỗ trên, các ngón kia vào lỗ dưới"
    ],
    "correctIndex": 3,
    "hint": "Đặt ngón cái ở một vòng và các ngón còn lại ở vòng kia sẽ dễ đóng mở kéo.",
    "explanation": "Cách cầm đúng giúp em đóng mở lưỡi kéo linh hoạt, đường cắt đều và đỡ đau ngón tay."
  },
  {
    "id": "G1_TECH_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Kéo đầu tròn an toàn cho bé lớp 1",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi cắt một tờ giấy màu, tay không cầm kéo của em nên làm gì?",
    "options": [
      "Đặt ngón tay sát ngay trước mũi kéo đang đóng",
      "Bịt tai lại trong khi đang bấm kéo",
      "Chống cằm ngắm bạn bên cạnh cắt giấy",
      "Giữ nhẹ tờ giấy ở phía cách xa lưỡi kéo"
    ],
    "correctIndex": 3,
    "hint": "Tay giữ giấy vừa giúp giấy khỏi rung vừa phải tránh xa đường cắt.",
    "explanation": "Giữ giấy ở khoảng cách an toàn giúp đường cắt thẳng đều và không bị kéo cắt vào tay."
  },
  {
    "id": "G1_TECH_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Kéo đầu tròn an toàn cho bé lớp 1",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi bạn bên cạnh hỏi mượn kéo thủ công, em nên đưa kéo cho bạn thế nào?",
    "options": [
      "Mở rộng lưỡi kéo và chĩa mũi kéo thẳng về phía bạn",
      "Ném kéo xuống sàn rồi bảo bạn tự nhặt",
      "Đóng kín hai lưỡi kéo, cầm phần lưỡi và đưa phần tay cầm về phía bạn",
      "Tung nhẹ chiếc kéo qua bàn cho bạn tự bắt"
    ],
    "correctIndex": 2,
    "hint": "Làm sao để bạn cầm được phần nhựa an toàn nhất?",
    "explanation": "Đưa phần tay cầm và khép lưỡi kéo giúp bạn nhận kéo dễ dàng, an toàn cho cả hai."
  },
  {
    "id": "G1_TECH_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Kéo đầu tròn an toàn cho bé lớp 1",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao kéo thủ công đầu tròn chỉ nên dùng để cắt giấy mỏng?",
    "options": [
      "Vì giấy màu sẽ không còn dính hồ được",
      "Vì kéo sẽ biến mất nếu gặp bìa cứng",
      "Vì tay cầm nhựa sẽ tự chuyển màu",
      "Vì cắt đồ cứng dễ làm hỏng lưỡi kéo và khó điều khiển an toàn"
    ],
    "correctIndex": 3,
    "hint": "Đồ chơi bằng nhựa, dây điện hay kim loại cứng không phải việc của kéo học sinh.",
    "explanation": "Kéo học sinh thiết kế cho giấy thủ công; cắt vật cứng làm cùn, lệch lưỡi và có thể gây thương tích."
  },
  {
    "id": "G1_TECH_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Kéo đầu tròn an toàn cho bé lớp 1",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Nếu em lỡ cắt lệch một chút khỏi đường kẻ thẳng trên giấy màu, em nên làm gì?",
    "options": [
      "Bình tĩnh dừng lại, điều chỉnh nhẹ mũi kéo rồi cắt tiếp",
      "Bực mình vò nát cả tờ giấy màu",
      "Cắt nhanh hơn và mạnh hơn để xong cho lẹ",
      "Đóng sập kéo rồi cất hết không làm nữa"
    ],
    "correctIndex": 0,
    "hint": "Chậm rãi quan sát đường kẻ sẽ giúp tay em chuẩn hơn.",
    "explanation": "Kéo thủ công cần sự kiên nhẫn; dừng lại chỉnh hướng giúp đường cắt tiếp theo gọn đẹp."
  },
  {
    "id": "G1_TECH_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Kéo đầu tròn an toàn cho bé lớp 1",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Em cần chọn kéo cho một bạn thuận tay trái trong lớp, điều nào giúp bạn cắt thoải mái?",
    "options": [
      "Mượn chiếc kéo làm bếp thật lớn ở nhà",
      "Bảo bạn xé vụn giấy bằng răng thay vì dùng kéo",
      "Chọn kéo phù hợp tay trái hoặc có hai vòng tay cầm cân đối",
      "Ép bạn phải cắt thật nhanh bằng tay phải"
    ],
    "correctIndex": 2,
    "hint": "Tay cầm cân đối giúp ngón tay nào xỏ vào cũng không bị cấn đau.",
    "explanation": "Chiếc kéo phù hợp tay thuận giúp bé điều khiển chính xác và an toàn hơn khi cắt giấy."
  },
  {
    "id": "G1_TECH_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Kéo đầu tròn an toàn cho bé lớp 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khi cầm kéo đi từ chỗ ngồi lên nộp bài hoặc ra chỗ vứt rác, em nên làm gì?",
    "options": [
      "Kẹp kéo vào cổ áo rồi đi lại trong lớp",
      "Để kéo ngay ngắn tại bàn học, không cầm kéo đi lại",
      "Vừa cầm kéo mở lưỡi vừa chạy thật nhanh",
      "Cầm kéo vẫy chào các bạn ở bàn khác"
    ],
    "correctIndex": 1,
    "hint": "Đang đi lại rất dễ vấp ngã, vì thế đừng bao giờ mang kéo theo nhé.",
    "explanation": "Chỉ dùng kéo khi ngồi tại bàn; không cầm kéo chạy nhảy để tránh tai nạn nguy hiểm."
  },
  {
    "id": "G1_TECH_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Kéo đầu tròn an toàn cho bé lớp 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sau khi sử dụng kéo thủ công xong, em cần cất kéo ở trạng thái nào?",
    "options": [
      "Mở rộng hai lưỡi kéo nằm ngửa trên ghế ngồi",
      "Khép kín hai lưỡi kéo và đặt vào hộp đựng đồ dùng",
      "Gác chéo kéo lên mép bàn sát lối đi",
      "Bỏ lẫn vào túi đựng bánh ăn sáng"
    ],
    "correctIndex": 1,
    "hint": "Khép lưỡi kéo lại thì không ai vô tình chạm phải phần sắc.",
    "explanation": "Khép kín lưỡi và cất vào hộp bút hoặc túi thủ công giúp bảo quản kéo bền và an toàn."
  },
  {
    "id": "G1_TECH_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc an toàn khi cắt giấy trong lớp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tư thế ngồi nào là đúng và an toàn nhất khi em cắt dán giấy thủ công?",
    "options": [
      "Đứng một chân trên ghế và nghiêng người ra sau",
      "Nằm dài lên bàn để cầm kéo cắt",
      "Ngồi ngay ngắn trên ghế, hai chân đặt vững và mắt nhìn vào giấy",
      "Vừa đi quanh lớp vừa cắt giấy màu"
    ],
    "correctIndex": 2,
    "hint": "Ngồi vững vàng giúp hai bàn tay em không bị run khi cầm kéo.",
    "explanation": "Tư thế ngồi thẳng giúp em cắt chính xác, bảo vệ mắt, lưng và đảm bảo an toàn."
  },
  {
    "id": "G1_TECH_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc an toàn khi cắt giấy trong lớp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi bắt đầu cắt giấy bằng kéo, mũi kéo cần hướng về phía nào?",
    "options": [
      "Hướng xuống sát đùi khi đang cắt",
      "Hướng sang cánh tay của bạn ngồi cạnh",
      "Hướng thẳng về phía mắt và mặt của em",
      "Hướng về phía trước và ra xa cơ thể em"
    ],
    "correctIndex": 3,
    "hint": "Luôn để lưỡi kéo rời xa mình và mọi người xung quanh.",
    "explanation": "Hướng mũi kéo ra xa người là quy tắc vàng phòng tránh kéo chọc vào mặt, mắt hoặc tay."
  },
  {
    "id": "G1_TECH_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc an toàn khi cắt giấy trong lớp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồ vật nào sau đây em tuyệt đối không được dùng kéo thủ công để cắt?",
    "options": [
      "Hình vẽ trên giấy nháp trắng",
      "Tờ giấy thủ công màu vàng",
      "Mảnh giấy báo cũ để tập cắt",
      "Quần áo, tóc tai hoặc dây điện trong lớp"
    ],
    "correctIndex": 3,
    "hint": "Kéo thủ công chỉ được phép cắt giấy thôi em nhé.",
    "explanation": "Cắt tóc, quần áo làm hỏng đồ và mất an toàn; đặc biệt cắt dây điện cực kỳ nguy hiểm."
  },
  {
    "id": "G1_TECH_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc an toàn khi cắt giấy trong lớp",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong lúc cắt giấy, bạn bên cạnh nói chuyện cười đùa làm em giật mình. Em nên làm gì?",
    "options": [
      "Cầm kéo vỗ nhẹ lên vai bạn nhắc nhở",
      "Đặt kéo xuống bàn rồi mới ngẩng lên nói chuyện với bạn",
      "Vẫn vừa bấm kéo vừa quay mặt sang cười đùa",
      "Chĩa kéo về phía bạn để bảo bạn im lặng"
    ],
    "correctIndex": 1,
    "hint": "Không nên vừa cười đùa vừa giữ vật sắc trên tay.",
    "explanation": "Đặt kéo xuống bàn trước khi nói chuyện giúp em tránh bị phân tâm và không cắt nhầm vào tay."
  },
  {
    "id": "G1_TECH_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc an toàn khi cắt giấy trong lớp",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi cần cắt theo một đường dài từ dưới lên trên, em nên đưa kéo thế nào?",
    "options": [
      "Mở lưỡi kéo vừa phải và đẩy nhẹ về phía trước theo từng nhịp",
      "Vừa cắt vừa quay tờ giấy vòng tròn thật gắt",
      "Cầm ngược kéo úp ngược xuống bàn",
      "Mở kéo hết cỡ rồi giật mạnh một cái thật nhanh"
    ],
    "correctIndex": 0,
    "hint": "Cắt từng nhịp đều đặn sẽ giúp mép giấy không bị rách răng cưa.",
    "explanation": "Mở lưỡi kéo vừa phải và bấm theo từng nhịp nhẹ giúp đường cắt mượt mà, an toàn."
  },
  {
    "id": "G1_TECH_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc an toàn khi cắt giấy trong lớp",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu lỡ tay làm rơi chiếc kéo từ trên bàn xuống đất, em nên làm gì?",
    "options": [
      "Đưa ngay bàn tay ra chụp phần lưỡi kéo đang rơi",
      "Tránh chân ra cho kéo rơi hẳn xuống rồi mới cúi nhặt an toàn",
      "Cố tình đạp lên kéo cho kéo nằm im",
      "Đưa chân đá chiếc kéo bay sang bàn khác"
    ],
    "correctIndex": 1,
    "hint": "Chụp vội một vật sắc đang rơi rất dễ làm đứt tay đấy.",
    "explanation": "Đứng tránh ra đợi kéo rơi yên rồi nhặt ở phần tay cầm giúp bảo vệ tay và chân em."
  },
  {
    "id": "G1_TECH_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc an toàn khi cắt giấy trong lớp",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Khi cô giáo đang hướng dẫn mẫu cắt mới ở trên bảng, em nên để kéo ở đâu?",
    "options": [
      "Cầm sẵn kéo trên tay và bấm lách cách liên tục",
      "Chĩa kéo lên bảng để chỉ theo tay cô",
      "Giấu kéo sau lưng bạn ngồi phía trước",
      "Khép kín lưỡi kéo và đặt yên ngay ngắn trước mặt"
    ],
    "correctIndex": 3,
    "hint": "Tập trung nghe hướng dẫn trước thì lúc làm sẽ đẹp và không sai.",
    "explanation": "Đặt kéo xuống bàn khi nghe cô giảng giúp em tập trung và tránh vô tình gây thương tích."
  },
  {
    "id": "G1_TECH_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc an toàn khi cắt giấy trong lớp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu có một bạn trong lớp vô tình bị kéo xước nhẹ vào đầu ngón tay, em nên làm gì trước tiên?",
    "options": [
      "Tự lấy hồ dán phết lên vết xước của bạn",
      "Cười chê bạn rồi tiếp tục cắt bài của mình",
      "Báo ngay cho cô giáo để cô kiểm tra và sơ cứu cho bạn",
      "Lấy giấy màu đỏ quấn chặt rồi giấu cô"
    ],
    "correctIndex": 2,
    "hint": "Người lớn luôn biết cách chăm sóc vết thương đúng cách và sạch sẽ.",
    "explanation": "Báo ngay cho cô giáo giúp bạn được rửa sạch vết thương và dán băng an toàn kịp thời."
  },
  {
    "id": "G1_TECH_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc an toàn khi cắt giấy trong lớp",
    "category": "exam",
    "difficulty": "easy",
    "question": "Câu nói nào thể hiện đúng cách dùng kéo an toàn trong giờ thủ công?",
    "options": [
      "Ngồi yên khi cắt, không chĩa mũi kéo về phía ai",
      "Chạy nhanh cho kịp bạn rồi hãy cắt tiếp",
      "Mượn kéo xong cứ mở rộng lưỡi trên bàn bạn",
      "Thử cắt mép rèm cửa xem kéo có sắc không"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ quy tắc ngồi ngay ngắn và hướng lưỡi kéo đi đâu.",
    "explanation": "Ngồi yên tập trung và tránh chĩa mũi kéo là thói quen quan trọng để mọi người đều an toàn."
  },
  {
    "id": "G1_TECH_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Quy tắc an toàn khi cắt giấy trong lớp",
    "category": "exam",
    "difficulty": "medium",
    "question": "Vì sao em không nên cắt giấy ngay ở sát mép bàn học khi ngồi học đôi với bạn?",
    "options": [
      "Vì giấy thủ công sẽ tự đổi sang màu xám",
      "Vì đèn lớp học sẽ tự tắt đi",
      "Vì dễ quệt tay sang bạn bên cạnh và giấy vụn rơi vãi xuống lối đi",
      "Vì thước kẻ không nằm được ở giữa bàn"
    ],
    "correctIndex": 2,
    "hint": "Mỗi bạn cần giữ khoảng không gian riêng vừa đủ trên mặt bàn.",
    "explanation": "Cắt gọn ở phần bàn của mình giúp hai bạn không va chạm tay cầm kéo và dễ dọn giấy vụn."
  },
  {
    "id": "G1_TECH_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Sắp xếp góc bàn khi học thủ công",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trước khi bắt đầu giờ học thủ công, em cần chuẩn bị bàn học như thế nào?",
    "options": [
      "Để nguyên hộp sữa và bánh ăn dở sát lọ hồ",
      "Trải kín sách toán, sách tiếng Việt chồng lên giấy màu",
      "Cất gọn sách vở môn khác, chỉ bày đồ dùng thủ công cần thiết",
      "Đổ tung toàn bộ đồ trong cặp ra khắp mặt bàn"
    ],
    "correctIndex": 2,
    "hint": "Mặt bàn thoáng rộng sẽ giúp em có chỗ cắt dán thật thoải mái.",
    "explanation": "Cất gọn đồ không cần thiết tránh làm rách, dính hồ vào sách vở và giúp dễ tìm dụng cụ."
  },
  {
    "id": "G1_TECH_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Sắp xếp góc bàn khi học thủ công",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trên bàn thủ công, những dụng cụ nào nên đặt ở phía tay thuận của em?",
    "options": [
      "Kéo đầu tròn, bút chì và hồ dán",
      "Áo khoác đồng phục gấp lại",
      "Chiếc cặp sách thật nặng",
      "Đôi giày thể thao dự phòng"
    ],
    "correctIndex": 0,
    "hint": "Những vật em hay cầm lên dùng liên tục nên để nơi dễ với nhất.",
    "explanation": "Đặt kéo, bút, hồ phía tay thuận giúp thao tác nhanh, gọn và không với tay làm đổ đồ."
  },
  {
    "id": "G1_TECH_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Sắp xếp góc bàn khi học thủ công",
    "category": "theory",
    "difficulty": "easy",
    "question": "Lọ hồ nước đang mở nắp nên đặt ở vị trí nào trên mặt bàn?",
    "options": [
      "Đặt lên trên quyển vở tập viết mở sẵn",
      "Đặt chênh vênh ngay góc ngoài cùng của mép bàn",
      "Đặt ngay dưới tờ giấy em đang miết tay",
      "Đặt xa mép bàn và cách xa khu vực em đang cắt giấy"
    ],
    "correctIndex": 3,
    "hint": "Nếu đặt sát mép bàn, một cái quệt tay nhẹ cũng làm đổ lọ hồ đấy.",
    "explanation": "Đặt hồ nước sâu phía trong bàn giúp hạn chế rơi đổ và tránh chạm bẩn vào bài làm."
  },
  {
    "id": "G1_TECH_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Sắp xếp góc bàn khi học thủ công",
    "category": "application",
    "difficulty": "easy",
    "question": "Em có nên đặt chai nước uống đang mở nắp ngay cạnh tập giấy màu không?",
    "options": [
      "Có, để tiện đổ nước lên làm mềm giấy thủ công",
      "Không, vì lỡ đổ nước sẽ làm ướt hỏng toàn bộ giấy màu",
      "Có, để giấy màu hút nước cho dày hơn",
      "Có, để đặt lọ hồ nước lên trên nắp chai"
    ],
    "correctIndex": 1,
    "hint": "Giấy thủ công rất sợ nước đổ vào đấy bé ơi.",
    "explanation": "Nước đổ sẽ làm giấy màu nhăn nhúm, rách và phai màu nên cần để chai nước xa mặt bàn làm bài."
  },
  {
    "id": "G1_TECH_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Sắp xếp góc bàn khi học thủ công",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách nào giúp em dễ phân biệt các mảnh giấy vụn bỏ đi với mảnh giấy màu còn dùng được?",
    "options": [
      "Gom giấy vụn vào một góc riêng trên tờ giấy nháp",
      "Trộn giấy vụn vào bên trong hộp bút sáp màu",
      "Rải chung tất cả giấy vụn lẫn với hình đã cắt đẹp",
      "Thổi hết giấy vụn xuống gầm bàn mỗi khi cắt xong"
    ],
    "correctIndex": 0,
    "hint": "Tách riêng ngay từ đầu giúp cuối giờ em dọn dẹp rất nhanh.",
    "explanation": "Gom rác giấy ở một góc riêng giúp em không vứt nhầm chi tiết bài làm và giữ bàn sạch."
  },
  {
    "id": "G1_TECH_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Sắp xếp góc bàn khi học thủ công",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu em ngồi học chung bàn đôi với bạn, em nên bày đồ thủ công thế nào?",
    "options": [
      "Trải kín tập giấy màu sang trước mặt bạn",
      "Gác thước kẻ và kéo chéo ngang cả chiếc bàn",
      "Cất hết đồ dùng của bạn xuống đất cho rộng chỗ",
      "Gọn gàng trong phần bàn của mình, không lấn sang chỗ bạn"
    ],
    "correctIndex": 3,
    "hint": "Tôn trọng không gian chung giúp cả hai bạn đều học vui vẻ.",
    "explanation": "Giữ phần bàn riêng gọn gàng tránh va chạm khi dùng kéo và tạo tinh thần học tập tốt."
  },
  {
    "id": "G1_TECH_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Sắp xếp góc bàn khi học thủ công",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Cuối giờ thủ công, em vẫn chưa làm xong sản phẩm của mình. Em nên làm gì với các chi tiết nhỏ đã cắt?",
    "options": [
      "Dán tạm các mảnh giấy lên mặt bàn gỗ",
      "Xếp gọn các chi tiết vào phong bì hoặc kẹp ngay ngắn trong túi thủ công",
      "Quét tất cả các hình đã cắt vào thùng rác",
      "Để mặc các mảnh nhỏ nằm rải rác trên mặt bàn"
    ],
    "correctIndex": 1,
    "hint": "Làm sao để buổi học sau em mở ra vẫn còn nguyên đủ hình?",
    "explanation": "Cất giữ các chi tiết đang làm dở vào túi riêng giúp buổi sau tiếp tục dễ dàng, không thất lạc."
  },
  {
    "id": "G1_TECH_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Sắp xếp góc bàn khi học thủ công",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đang học thủ công, em muốn mượn bạn chiếc bút màu xanh lá. Cách làm nào lịch sự và gọn gàng nhất?",
    "options": [
      "Hỏi mượn nhẹ nhàng, dùng xong trả lại đúng tay hoặc bàn bạn",
      "Vẽ xong để bút màu của bạn rơi xuống đất",
      "Tự ý vươn tay giật lấy khi bạn đang tô màu",
      "Dùng xong ném luôn vào cặp của em mang về"
    ],
    "correctIndex": 0,
    "hint": "Hãy nói lời cảm ơn khi bạn cho mượn đồ dùng nhé.",
    "explanation": "Xin phép trước khi mượn và trả lại ngay ngắn thể hiện phép lịch sự và giữ gìn đồ cho bạn."
  },
  {
    "id": "G1_TECH_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Sắp xếp góc bàn khi học thủ công",
    "category": "exam",
    "difficulty": "easy",
    "question": "Một góc bàn học thủ công được coi là gọn gàng khi nào?",
    "options": [
      "Đủ dụng cụ cần thiết, xếp ngay ngắn và không bày rác bừa bãi",
      "Xếp thật nhiều đồ chơi không liên quan lên bàn",
      "Bút sáp, kéo, hồ rơi vãi từ bàn xuống sàn",
      "Giấy màu vứt tung tóe lẫn với đồ ăn sáng"
    ],
    "correctIndex": 0,
    "hint": "Em sẽ cảm thấy rất thoải mái khi nhìn thấy bàn học sạch sẽ.",
    "explanation": "Sắp xếp gọn gàng giúp em tập trung sáng tạo và tìm ngay đúng dụng cụ khi cần."
  },
  {
    "id": "G1_TECH_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Sắp xếp góc bàn khi học thủ công",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nếu không có túi đựng đồ dùng thủ công, em có thể bảo quản giấy màu và kéo trong cặp bằng cách nào?",
    "options": [
      "Kẹp giấy màu ướt giữa các trang sách giáo khoa",
      "Dùng một chiếc bìa nút nhựa kẹp riêng để không nhàu giấy",
      "Nhét rời từng tờ giấy vào đáy cặp dưới sách nặng",
      "Cuộn tròn giấy màu quanh thân kéo thủ công"
    ],
    "correctIndex": 1,
    "hint": "Chiếc túi nhựa có cúc bấm rất tiện để kẹp phẳng giấy màu.",
    "explanation": "Dùng bìa nút riêng giữ giấy phẳng đẹp, không bị cong mép hay lẫn với sách vở."
  },
  {
    "id": "G1_TECH_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Giữ vệ sinh tay và lớp học sau khi làm bài",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sau khi hoàn thành bài xé dán thủ công, việc đầu tiên em cần làm với giấy vụn là gì?",
    "options": [
      "Nhét hết giấy vụn vào trong ngăn bàn học",
      "Quét gọn giấy vụn xuống dưới gầm bàn",
      "Thu gom sạch sẽ tất cả giấy vụn bỏ vào thùng rác",
      "Thổi bay giấy vụn sang lối đi của tổ bên cạnh"
    ],
    "correctIndex": 2,
    "hint": "Nơi dành riêng cho rác giấy ở lớp học là ở đâu?",
    "explanation": "Bỏ giấy vụn đúng nơi quy định giúp lớp học luôn sạch đẹp và thoáng mát."
  },
  {
    "id": "G1_TECH_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Giữ vệ sinh tay và lớp học sau khi làm bài",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sau khi tay bị dính hồ dán và sáp màu, em nên rửa tay bằng gì?",
    "options": [
      "Quẹt tay lên mặt tường trắng cho khô",
      "Bôi thêm dầu ăn để hồ tự bong ra",
      "Chùi tay vào quần áo đồng phục đang mặc",
      "Nước sạch và xà phòng rửa tay"
    ],
    "correctIndex": 3,
    "hint": "Xà phòng giúp cuốn trôi chất dính và giữ bàn tay thơm tho.",
    "explanation": "Rửa tay bằng nước sạch và xà phòng loại bỏ hồ dính, vi khuẩn để bảo vệ sức khỏe."
  },
  {
    "id": "G1_TECH_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Giữ vệ sinh tay và lớp học sau khi làm bài",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi thấy một vài vết hồ dán lỡ dính trên mặt bàn học, em nên làm gì?",
    "options": [
      "Dùng khăn ẩm lau sạch ngay khi hồ còn chưa khô cứng",
      "Cậy mặt gỗ của bàn bằng mũi kéo",
      "Lấy bút sáp màu tô đè kín lên vết hồ",
      "Mặc kệ vì hôm sau sẽ có bạn khác ngồi"
    ],
    "correctIndex": 0,
    "hint": "Hồ còn mới sẽ lau đi rất nhanh bằng khăn mềm ẩm.",
    "explanation": "Lau ngay vết hồ khi còn mới giúp mặt bàn sạch bóng, không bám bụi đen về sau."
  },
  {
    "id": "G1_TECH_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Giữ vệ sinh tay và lớp học sau khi làm bài",
    "category": "application",
    "difficulty": "easy",
    "question": "Giấy vụn thủ công bị rơi xuống sàn lớp cạnh ghế em ngồi. Em nên xử lý thế nào?",
    "options": [
      "Đá nhẹ xuống dưới chân bạn ngồi bàn sau",
      "Lấy chân che lại để cô giáo không nhìn thấy",
      "Cúi nhặt lên và đem bỏ gọn vào thùng rác lớp",
      "Để nguyên đó đợi hết giờ ra chơi bác lao công quét"
    ],
    "correctIndex": 2,
    "hint": "Mỗi bạn nhặt một chút thì sàn lớp sẽ luôn sạch bong.",
    "explanation": "Chủ động nhặt rác quanh chỗ ngồi giúp rèn thói quen giữ vệ sinh chung của học sinh lớp một."
  },
  {
    "id": "G1_TECH_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Giữ vệ sinh tay và lớp học sau khi làm bài",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu thấy giấy vụn sạch và những mảnh giấy màu còn khá nguyên, em có thể phân loại ra sao?",
    "options": [
      "Ném giấy màu vào chậu cây trước cửa lớp",
      "Bỏ hết cả tập giấy mới mua vào thùng rác",
      "Mảnh to còn sạch giữ lại tái sử dụng, mẩu vụn nhỏ bỏ thùng rác giấy",
      "Đổ chung giấy vụn vào bồn rửa tay"
    ],
    "correctIndex": 2,
    "hint": "Em có thể giữ mảnh giấy sạch nào để lần sau cắt bông hoa nhỏ không?",
    "explanation": "Phân loại mảnh giấy dùng lại và giấy vụn giúp tiết kiệm và bảo vệ môi trường."
  },
  {
    "id": "G1_TECH_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Giữ vệ sinh tay và lớp học sau khi làm bài",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong khi lau tay sau giờ học thủ công, em nên mở vòi nước ở mức nào?",
    "options": [
      "Lấy tay bịt đầu vòi để bắn nước trêu bạn",
      "Mở hết cỡ để nước bắn ướt khắp sàn nhà vệ sinh",
      "Mở vòi vừa đủ chảy nhẹ và khóa chặt vòi sau khi rửa xong",
      "Rửa xong để mặc vòi nước chảy ròng ròng"
    ],
    "correctIndex": 2,
    "hint": "Nước sạch rất quý, bé nhớ tiết kiệm nước mỗi khi rửa tay nhé.",
    "explanation": "Mở nước vừa đủ và khóa kín vòi giúp tiết kiệm nước sạch và tránh trơn trượt sàn."
  },
  {
    "id": "G1_TECH_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Giữ vệ sinh tay và lớp học sau khi làm bài",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Nếu em chưa rửa tay sạch mà đã vội cầm bánh ăn giờ ra chơi thì có thể gặp điều gì?",
    "options": [
      "Tay em tự động sạch bóng khi chạm vào bánh",
      "Hồ dán và bụi bẩn dính vào đồ ăn gây hại cho bụng",
      "Chiếc bánh sẽ trở nên thơm ngon và giòn hơn",
      "Bánh sẽ đổi màu giống tờ giấy thủ công"
    ],
    "correctIndex": 1,
    "hint": "Bàn tay vừa chạm giấy, kéo và keo dán có rất nhiều bụi bẩn đấy.",
    "explanation": "Rửa tay sạch bằng xà phòng trước khi ăn giúp ngăn vi khuẩn và chất keo đi vào cơ thể."
  },
  {
    "id": "G1_TECH_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Giữ vệ sinh tay và lớp học sau khi làm bài",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Các bạn trong tổ cùng dọn vệ sinh cuối buổi thủ công thế nào cho nhanh và vui?",
    "options": [
      "Chỉ để một bạn dọn còn cả tổ ngồi nhìn",
      "Chia nhau người gom giấy vụn, người lau bàn, người sắp lại ghế",
      "Cả tổ tranh nhau đẩy rác sang tổ khác",
      "Cãi nhau xem ai làm rơi nhiều mảnh giấy hơn"
    ],
    "correctIndex": 1,
    "hint": "Mỗi người góp một tay việc khó cũng thành dễ ngay.",
    "explanation": "Phân công hợp tác giúp góc học tập sạch nhanh và gắn kết tình bạn trong tổ."
  },
  {
    "id": "G1_TECH_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Giữ vệ sinh tay và lớp học sau khi làm bài",
    "category": "exam",
    "difficulty": "easy",
    "question": "Việc làm nào giúp giữ đôi bàn tay sạch sẽ sau khi dán tranh thủ công?",
    "options": [
      "Dùng giấy lau vết hồ trên tay rồi đi rửa với xà phòng",
      "Bôi phần hồ thừa lên mũi và hai má",
      "Chà mạnh ngón tay dính hồ vào trang sách đẹp",
      "Chạm tay dính hồ vào tay áo của bạn"
    ],
    "correctIndex": 0,
    "hint": "Thói quen sạch sẽ bắt đầu từ việc chăm sóc đôi tay của em.",
    "explanation": "Lau bớt hồ rồi rửa tay xà phòng giữ tay sạch, tránh làm dính bẩn sách vở và quần áo."
  },
  {
    "id": "G1_TECH_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Giữ vệ sinh tay và lớp học sau khi làm bài",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi bàn tay vừa rửa nước xong đang ướt, em không nên chạm ngay vào vật gì?",
    "options": [
      "Tay nắm cửa mở nhẹ",
      "Tờ giấy thủ công mới và bức tranh vừa dán xong",
      "Giấy vệ sinh để thấm khô tay",
      "Chiếc khăn lau tay sạch khô"
    ],
    "correctIndex": 1,
    "hint": "Em nhớ lau khô tay trước khi chạm vào đồ giấy nhé.",
    "explanation": "Tay ướt làm giấy màu bị nhăn, loang màu và dễ rách nên cần lau khô tay trước."
  },
  {
    "id": "G1_TECH_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giấy màu và dụng cụ thủ công",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dụng cụ nào giúp em dính chặt hình ngôi nhà giấy màu lên tờ giấy nền?",
    "options": [
      "Thước kẻ nhựa có số",
      "Cây kéo đầu tròn",
      "Hồ nước hoặc keo khô",
      "Cục tẩy chì trắng"
    ],
    "correctIndex": 2,
    "hint": "Khi đã có đủ các mảnh giấy rồi, em cần chất gì để gắn chúng lại?",
    "explanation": "Hồ dán và keo khô có tác dụng kết dính các mảnh giấy thủ công lại với nhau."
  },
  {
    "id": "G1_TECH_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giấy màu và dụng cụ thủ công",
    "category": "theory",
    "difficulty": "easy",
    "question": "Em cần dùng vật nào để kẻ một đường thẳng đều từ vạch 0 đến vạch 10?",
    "options": [
      "Thước kẻ và bút chì",
      "Giấy nháp và tẩy",
      "Kéo thủ công và khăn lau",
      "Bút sáp và hồ nước"
    ],
    "correctIndex": 0,
    "hint": "Vật nào dài, thẳng và có các vạch chia con số?",
    "explanation": "Thước kẻ dẫn đường thẳng chuẩn xác, kết hợp bút chì để dễ dàng vẽ và chỉnh sửa."
  },
  {
    "id": "G1_TECH_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giấy màu và dụng cụ thủ công",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi học bài làm thủ công, bộ dụng cụ cơ bản nào em nên mang đủ trong cặp?",
    "options": [
      "Giấy màu, kéo đầu tròn, hồ dán, thước kẻ và bút sáp",
      "Gương soi, bàn chải răng và khăn tắm",
      "Dao gọt trái cây, kim khâu và kìm sắt",
      "Cốc sứ nặng, bát ăn cơm và thìa lớn"
    ],
    "correctIndex": 0,
    "hint": "Hãy kể tên những món đồ em thường dùng để cắt, dán và tô màu.",
    "explanation": "Các đồ dùng an toàn, đúng chức năng giúp em sẵn sàng thực hành mọi bài thủ công lớp một."
  },
  {
    "id": "G1_TECH_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giấy màu và dụng cụ thủ công",
    "category": "application",
    "difficulty": "medium",
    "question": "Bạn Hà cắt xong hình vuông thì cầm kéo chạy khắp lớp khoe với bạn. Em sẽ khuyên Hà thế nào?",
    "options": [
      "Hà nên để kéo lại trên bàn rồi mới cầm hình vuông đi khoe",
      "Hà nên ném kéo lên bàn cô giáo rồi chạy tiếp",
      "Hà nên mở rộng lưỡi kéo chạy nhanh hơn nữa",
      "Hà cứ chĩa kéo ra phía trước cho mọi người tránh"
    ],
    "correctIndex": 0,
    "hint": "Mang theo sản phẩm giấy thì vui, nhưng cầm kéo chạy thì có an toàn không?",
    "explanation": "Cầm kéo khi chạy nhảy rất nguy hiểm nếu vấp ngã; hãy cất kéo tại bàn trước khi di chuyển."
  },
  {
    "id": "G1_TECH_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giấy màu và dụng cụ thủ công",
    "category": "application",
    "difficulty": "medium",
    "question": "Tại sao em nên để sẵn một tờ giấy nháp trên bàn khi phết hồ dán?",
    "options": [
      "Để gói đồ ăn sáng mang xuống sân",
      "Để giữ mặt bàn và sản phẩm chính luôn sạch, không dính hồ thừa",
      "Để lau khô giày mỗi khi trời mưa",
      "Để viết thật nhiều chữ số lên đó"
    ],
    "correctIndex": 1,
    "hint": "Nếu hồ tràn khỏi mép hình màu thì nó sẽ rơi vào đâu?",
    "explanation": "Giấy nháp lót dưới hứng hết phần hồ lem, giúp bàn học sạch bóng và bức tranh không bị bẩn."
  },
  {
    "id": "G1_TECH_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giấy màu và dụng cụ thủ công",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Sắp xếp đúng thứ tự các bước: vẽ hình, cắt hình, phết hồ, dán hình là như thế nào?",
    "options": [
      "Dán hình xuống nền trước rồi mới bắt đầu vẽ và cắt",
      "Phết hồ kín tờ giấy màu rồi mới cầm kéo cắt",
      "Cắt giấy ngẫu nhiên xong mới quay lại kẻ đường",
      "Vẽ hình mặt sau, cắt theo đường kẻ, phết hồ rồi dán lên nền"
    ],
    "correctIndex": 3,
    "hint": "Em cần có hình cắt rồi mới bôi hồ lên để dán nhé.",
    "explanation": "Thực hiện đúng trình tự vẽ - cắt - phết hồ - dán giúp sản phẩm cân đối, sạch đẹp và dễ làm."
  },
  {
    "id": "G1_TECH_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giấy màu và dụng cụ thủ công",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu bức tranh dán xong bị bong mất một góc nhỏ của mái nhà giấy, em cần làm gì để sửa?",
    "options": [
      "Đổ đầy một vũng nước lên góc đang bong",
      "Xé bỏ toàn bộ ngôi nhà rồi vứt vào thùng rác",
      "Lật nhẹ góc bị bong, phết một ít hồ rồi miết nhẹ qua giấy nháp",
      "Lấy bút sáp màu chà thật mạnh lên vết bong"
    ],
    "correctIndex": 2,
    "hint": "Chỉ cần thêm chút keo ở đúng góc đó là bức tranh lại đẹp như mới.",
    "explanation": "Dặm nhẹ hồ dán và miết phẳng góc bong giúp sửa lỗi nhanh gọn mà không hỏng cả bức tranh."
  },
  {
    "id": "G1_TECH_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giấy màu và dụng cụ thủ công",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhận xét nào đúng về việc dùng kéo đầu tròn thủ công?",
    "options": [
      "Có thể dùng thoải mái để cắt quần áo và tóc",
      "Là đồ chơi có thể mang đi chĩa đùa vào bạn",
      "An toàn hơn cho học sinh nhỏ nhưng vẫn phải cắt cẩn thận",
      "Không cần khép lưỡi lại khi cất vào cặp"
    ],
    "correctIndex": 2,
    "hint": "Đầu tròn giúp giảm rủi ro nhưng lưỡi kéo vẫn cắt được giấy đấy.",
    "explanation": "Dù đầu kéo bo tròn, các em vẫn cần tuân thủ quy tắc an toàn khi cắt và khi cất giữ."
  },
  {
    "id": "G1_TECH_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giấy màu và dụng cụ thủ công",
    "category": "exam",
    "difficulty": "medium",
    "question": "Những mảnh giấy thủ công màu sắc rực rỡ có thể tạo ra sản phẩm nào dưới đây?",
    "options": [
      "Bóng đèn phát sáng cắm vào ổ điện",
      "Bức tranh xé dán ngôi nhà, cây xanh hoặc con thuyền giấy",
      "Chiếc ghế gỗ cao ngồi học bài",
      "Chiếc xoong nấu canh dùng trên bếp gas"
    ],
    "correctIndex": 1,
    "hint": "Từ tờ giấy mỏng nhẹ, em có thể xé, cắt hoặc gấp thành hình gì?",
    "explanation": "Giấy thủ công rất hợp để xé dán tranh và gấp các đồ chơi giấy nhẹ nhàng, sáng tạo."
  },
  {
    "id": "G1_TECH_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập giấy màu và dụng cụ thủ công",
    "category": "exam",
    "difficulty": "hard",
    "question": "Để giữ lớp học luôn sạch đẹp sau mỗi tiết thủ công, cả lớp cần nhớ câu nhắc nào?",
    "options": [
      "Cất gọn đồ dùng, gom giấy vụn vào thùng và rửa tay sạch sẽ",
      "Dán giấy thừa lên tường lớp làm kỷ niệm",
      "Quét giấy vụn vào gầm tủ cho khuất mắt",
      "Để rác trên bàn chờ buổi chiều mới tính"
    ],
    "correctIndex": 0,
    "hint": "Có ba việc quen thuộc: cất đồ, bỏ rác và làm sạch bàn tay.",
    "explanation": "Thói quen dọn sạch, cất gọn và rửa tay giúp lớp học văn minh, an toàn và giữ gìn sức khỏe."
  },
  {
    "id": "G1_TECH_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Kỹ thuật xé giấy theo đường thẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi xé giấy thủ công không dùng kéo, em dùng bộ phận nào của bàn tay để bấm giấy?",
    "options": [
      "Móng chân hoặc gót chân khi ngồi",
      "Phần cổ tay và khuỷu tay",
      "Cả hai bàn tay nắm chặt thành nắm đấm",
      "Đầu ngón cái và đầu ngón trỏ của hai bàn tay"
    ],
    "correctIndex": 3,
    "hint": "Hai ngón tay khéo léo nhất dùng để kẹp và xé giấy là gì nhỉ?",
    "explanation": "Dùng đầu ngón cái và ngón trỏ kẹp sát đường kẻ giúp em kiểm soát vết xé chính xác."
  },
  {
    "id": "G1_TECH_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Kỹ thuật xé giấy theo đường thẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để xé giấy thẳng đẹp, bước đầu tiên em cần làm trên mặt sau tờ giấy là gì?",
    "options": [
      "Dựa vào đường kẻ ô để bấm dấu và kẻ đường thẳng mờ",
      "Gấp nhàu tờ giấy thành quả bóng tròn",
      "Phết đầy hồ dán lên mặt trước tờ giấy",
      "Làm ướt toàn bộ mặt sau bằng nước"
    ],
    "correctIndex": 0,
    "hint": "Có sẵn đường dẫn thì tay em sẽ xé theo dễ hơn nhiều.",
    "explanation": "Mặt sau giấy thủ công có ô kẻ giúp em định hướng đường xé thẳng, đều và ngay ngắn."
  },
  {
    "id": "G1_TECH_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Kỹ thuật xé giấy theo đường thẳng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi xé giấy theo đường thẳng, em nên bấm xé với tốc độ như thế nào?",
    "options": [
      "Giật thật mạnh một phát từ đầu đến cuối tờ giấy",
      "Xé vòng quanh góc giấy trước rồi mới vào giữa",
      "Vừa nhắm mắt vừa kéo mạnh hai tay ra xa",
      "Xé từ từ, từng đoạn ngắn sát theo đường kẻ"
    ],
    "correctIndex": 3,
    "hint": "Chậm mà chắc thì đường xé sẽ không bị chạy lệch ra ngoài.",
    "explanation": "Xé từng đoạn ngắn giúp vết xé bám sát đường kẻ, tạo cạnh giấy đẹp mắt."
  },
  {
    "id": "G1_TECH_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Kỹ thuật xé giấy theo đường thẳng",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi đang xé theo đường thẳng đứng từ trên xuống, hai tay em di chuyển thế nào?",
    "options": [
      "Một tay giữ cố định, tay kia kéo nhẹ ra phía trước từng chút",
      "Giữ tờ giấy lắc qua lắc lại như cánh quạt",
      "Kéo mạnh tờ giấy xuống phía mặt đất",
      "Hai tay kéo thật mạnh ngược nhau rồi vẫy rộng"
    ],
    "correctIndex": 0,
    "hint": "Nếu một tay đứng yên làm trụ, vết xé sẽ khó bị rách chéo.",
    "explanation": "Một tay giữ giấy cố định, tay kia bấm xé nhẹ theo đường kẻ giúp đường xé chuẩn xác."
  },
  {
    "id": "G1_TECH_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Kỹ thuật xé giấy theo đường thẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu vết xé vô tình chạy lệch khỏi đường kẻ thẳng, em nên làm gì?",
    "options": [
      "Lấy nước chấm lên vết lệch cho dính lại",
      "Dừng lại ngay, đặt lại ngón tay sát đường kẻ rồi bấm xé tiếp",
      "Kéo tiếp thật nhanh cho rách hẳn tờ giấy",
      "Vò tròn tờ giấy đó bỏ ngay vào sọt rác"
    ],
    "correctIndex": 1,
    "hint": "Chỉ cần chỉnh lại vị trí đầu ngón tay là em quay về đường đúng ngay.",
    "explanation": "Dừng lại kịp thời và chỉnh tay giúp giữ được dải giấy đẹp mà không lãng phí cả tờ."
  },
  {
    "id": "G1_TECH_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Kỹ thuật xé giấy theo đường thẳng",
    "category": "application",
    "difficulty": "medium",
    "question": "Tạo ra một dải giấy màu dài từ kỹ thuật xé thẳng có thể dùng làm gì?",
    "options": [
      "Làm viên gạch cứng để xây bức tường",
      "Làm cốc hứng nước sôi từ ấm đun",
      "Làm mũi kéo để cắt bìa các-tông",
      "Làm hàng rào vườn hoa, thân cây hoặc đường kẻ viền tranh"
    ],
    "correctIndex": 3,
    "hint": "Những dải thẳng dài ghép song song nhau giống hình gì trước sân nhà?",
    "explanation": "Các dải giấy thẳng rất hữu ích để dán hàng rào, bậc thang, khung tranh hay cột cờ."
  },
  {
    "id": "G1_TECH_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Kỹ thuật xé giấy theo đường thẳng",
    "category": "advanced",
    "difficulty": "medium",
    "question": "So với đường cắt bằng kéo, mép giấy do tay xé tạo nên vẻ đẹp gì khác biệt?",
    "options": [
      "Mép giấy tự động dính keo không cần phết hồ",
      "Mép giấy cứng và sắc như lưỡi dao kim loại",
      "Mép giấy hơi xù nhẹ tự nhiên, mềm mại rất hợp xé dán tranh",
      "Mép giấy tự đổi sang nhiều màu khác nhau"
    ],
    "correctIndex": 2,
    "hint": "Khi xé cỏ cây hay mây trời, mép hơi gợn lại trông rất sinh động đấy.",
    "explanation": "Đường xé thủ công có nét xơ nhẹ tự nhiên, mang lại vẻ sinh động riêng cho tranh xé dán."
  },
  {
    "id": "G1_TECH_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Kỹ thuật xé giấy theo đường thẳng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu xé giấy ngược chiều thớ hoặc giấy quá cứng, đường xé dễ bị cong xéo. Cách nào giúp dễ xé thẳng hơn?",
    "options": [
      "Gấp nhẹ tờ giấy theo đường kẻ thẳng, miết nếp rồi mới xé",
      "Kẹp tờ giấy dưới chân bàn rồi giật thật mạnh",
      "Bôi bút sáp màu lên mặt giấy rồi mới xé",
      "Vẩy nước thật nhiều lên cả tờ giấy"
    ],
    "correctIndex": 0,
    "hint": "Một nếp gấp thẳng trước khi xé sẽ giống như một rãnh dẫn đường.",
    "explanation": "Gấp và miết thẳng trước khi xé giúp tờ giấy tách đều theo đúng đường kẻ dễ dàng hơn."
  },
  {
    "id": "G1_TECH_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Kỹ thuật xé giấy theo đường thẳng",
    "category": "exam",
    "difficulty": "easy",
    "question": "Bài tập xé giấy thẳng có lợi ích gì cho đôi tay học sinh lớp một?",
    "options": [
      "Giúp các ngón tay khéo léo, dẻo dai và phối hợp hai tay tốt hơn",
      "Giúp tay cầm nắm các vật nóng không bị bỏng",
      "Giúp không cần dùng bút chì để tập viết nữa",
      "Giúp làm vỡ các đồ vật cứng dễ dàng"
    ],
    "correctIndex": 0,
    "hint": "Đôi bàn tay bấm xé nhẹ nhàng giống như đang tập thể dục vậy.",
    "explanation": "Hoạt động xé giấy rèn luyện sự khéo léo của ngón tay, tính kiên nhẫn và khả năng quan sát."
  },
  {
    "id": "G1_TECH_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Kỹ thuật xé giấy theo đường thẳng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi xé dải giấy màu để làm hàng rào, vì sao em nên xếp các dải giấy cách đều nhau?",
    "options": [
      "Để hàng rào nhìn cân đối, ngay ngắn và đẹp mắt hơn",
      "Để hồ dán không bị bay hơi nhanh",
      "Để tốn thật nhiều giấy màu hơn bình thường",
      "Để các dải giấy tự dính vào nhau"
    ],
    "correctIndex": 0,
    "hint": "Nhìn hàng rào trước cổng trường, các thanh có thẳng đều nhau không?",
    "explanation": "Bố cục đều đặn tạo cảm giác hài hòa và giúp bức tranh thủ công rõ ràng, xinh xắn."
  },
  {
    "id": "G1_TECH_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình vuông và hình chữ nhật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi xé một hình vuông từ giấy thủ công có kẻ ô, em cần biết đặc điểm gì?",
    "options": [
      "Hình vuông có năm góc giống ngôi sao",
      "Hình vuông chỉ có ba cạnh nhọn",
      "Hình vuông hoàn toàn tròn trịa không có góc",
      "Hình vuông có bốn cạnh thẳng bằng nhau"
    ],
    "correctIndex": 3,
    "hint": "Bé hãy đếm số ô vuông ở cạnh trên và cạnh bên của hình vuông nhé.",
    "explanation": "Hình vuông luôn có bốn cạnh dài bằng nhau và bốn góc vuông ngay ngắn."
  },
  {
    "id": "G1_TECH_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình vuông và hình chữ nhật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hình chữ nhật khác hình vuông ở điểm nào dễ nhận biết nhất?",
    "options": [
      "Hình chữ nhật chỉ có đúng hai cạnh",
      "Hình chữ nhật nhỏ hơn hình tròn rất nhiều",
      "Hình chữ nhật không có cạnh thẳng nào",
      "Hình chữ nhật có hai cạnh dài bằng nhau và hai cạnh ngắn bằng nhau"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhìn quyển vở học sinh của em, chiều dài và chiều rộng có bằng nhau không?",
    "explanation": "Hình chữ nhật có cặp cạnh dài hơn và cặp cạnh ngắn hơn, tạo dáng dài hoặc cao hơn hình vuông."
  },
  {
    "id": "G1_TECH_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình vuông và hình chữ nhật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mặt sau giấy thủ công có sẵn ô vuông giúp em làm gì khi xé hình vuông?",
    "options": [
      "Tô kín màu đen vào mặt sau",
      "Đo xem tờ giấy có thấm nước hay không",
      "Cắt bỏ toàn bộ những đường kẻ ô",
      "Đếm số ô ở mỗi cạnh sao cho thật bằng nhau"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ cạnh trên 4 ô thì cạnh bên em cũng đếm mấy ô?",
    "explanation": "Đếm đúng số ô ở bốn cạnh giúp em xé được hình vuông chuẩn đẹp mà chưa cần đo thước."
  },
  {
    "id": "G1_TECH_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình vuông và hình chữ nhật",
    "category": "application",
    "difficulty": "easy",
    "question": "Em muốn xé một hình vuông có mỗi cạnh dài đúng 5 ô. Vậy em phải đánh dấu bốn cạnh như thế nào?",
    "options": [
      "Hai cạnh 5 ô và hai cạnh 2 ô",
      "Một cạnh 5 ô và ba cạnh 8 ô",
      "Mỗi cạnh đều dài đúng 5 ô vuông",
      "Bốn cạnh dài 10 ô vuông"
    ],
    "correctIndex": 2,
    "hint": "Hình vuông luôn có bốn cạnh bằng nhau mà.",
    "explanation": "Để tạo hình vuông 5 ô, cả bốn cạnh trên, dưới, trái, phải đều phải đếm đủ 5 ô."
  },
  {
    "id": "G1_TECH_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình vuông và hình chữ nhật",
    "category": "application",
    "difficulty": "medium",
    "question": "Để xé một hình chữ nhật nằm ngang làm thân xe buýt, em nên đếm số ô ra sao?",
    "options": [
      "Cạnh ngang bằng đúng cạnh dọc",
      "Cạnh ngang dài hơn cạnh dọc",
      "Cạnh dọc dài gấp đôi cạnh ngang",
      "Đánh dấu theo hình vòng tròn khép kín"
    ],
    "correctIndex": 1,
    "hint": "Một chiếc xe buýt thường có dáng dài theo chiều ngang đấy bé.",
    "explanation": "Cạnh ngang dài hơn cạnh dọc tạo hình chữ nhật nằm ngang rất giống thân chiếc xe buýt."
  },
  {
    "id": "G1_TECH_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình vuông và hình chữ nhật",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bức tranh xé dán, hình vuông và hình chữ nhật thường được dùng làm bộ phận nào?",
    "options": [
      "Quả bóng bay tròn lơ lửng",
      "Thân ngôi nhà, cửa ra vào, cửa sổ hoặc toa tàu",
      "Ông mặt trời tròn trịa trên cao",
      "Bánh xe lăn tròn trên mặt đường"
    ],
    "correctIndex": 1,
    "hint": "Những vật nào xung quanh em có góc thẳng và phẳng?",
    "explanation": "Các hình bốn cạnh góc vuông rất phù hợp làm tường nhà, cửa sổ, cánh cửa, toa tàu."
  },
  {
    "id": "G1_TECH_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình vuông và hình chữ nhật",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Nếu em lỡ xé một cạnh hình vuông hơi cong ra ngoài, em có thể sửa lại thế nào?",
    "options": [
      "Bẻ gập đôi tờ giấy nền che chỗ cong",
      "Đổ thật nhiều hồ vào mép bị cong",
      "Nhẹ nhàng bấm tỉa lại dọc đường thẳng để cạnh phẳng đều",
      "Vò nát cả hình vừa xé bỏ vào thùng rác"
    ],
    "correctIndex": 2,
    "hint": "Em chỉ cần sửa nhẹ đúng phần mép giấy bị thừa thôi.",
    "explanation": "Bấm xé chỉnh lại nhẹ nhàng giúp mép giấy ngay ngắn mà vẫn giữ được hình vuông."
  },
  {
    "id": "G1_TECH_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình vuông và hình chữ nhật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ghép hai hình vuông nhỏ giống hệt nhau đặt sát cạnh nhau trên một hàng sẽ tạo thành hình gì?",
    "options": [
      "Một hình tròn hoàn chỉnh",
      "Một hình tam giác nhọn",
      "Một hình chữ nhật nằm ngang",
      "Một ngôi sao năm cánh"
    ],
    "correctIndex": 2,
    "hint": "Bé hãy đặt thử hai mảnh giấy vuông sát nhau rồi đếm cạnh dài và cạnh ngắn xem.",
    "explanation": "Khi nối hai hình vuông bằng nhau liền cạnh, chiều dài tăng gấp đôi nên tạo thành hình chữ nhật."
  },
  {
    "id": "G1_TECH_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình vuông và hình chữ nhật",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đồ vật quen thuộc nào trong lớp có dạng gần giống hình chữ nhật?",
    "options": [
      "Chiếc nón lá đội khi trời nắng",
      "Chiếc đồng hồ tròn treo trên tường",
      "Quả bóng đá để ở góc sân",
      "Quyển vở, mặt bàn và chiếc bảng đen"
    ],
    "correctIndex": 3,
    "hint": "Bé nhìn lên bảng lớp và quyển sách trước mặt mình nhé.",
    "explanation": "Quyển vở, mặt bàn học và bảng lớp đều có hai cạnh dài, hai cạnh ngắn dạng hình chữ nhật."
  },
  {
    "id": "G1_TECH_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình vuông và hình chữ nhật",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi dán hai hình vuông cạnh nhau lên trang vở để làm hai ô cửa sổ, em nên dán thế nào cho đẹp?",
    "options": [
      "Dán thẳng hàng và cách nhau một khoảng đều nhau",
      "Dán chồng khít toàn bộ lên nhau thành một hình",
      "Dán nghiêng lệch một hình lên tận mái nhà",
      "Dán một hình mặt trước và một hình mặt sau vở"
    ],
    "correctIndex": 0,
    "hint": "Nhìn hai ô cửa sổ nhà em có nằm thẳng hàng nhau không?",
    "explanation": "Sắp xếp cân đối, thẳng hàng giúp bức tranh thủ công gọn mắt và giống thật hơn."
  },
  {
    "id": "G1_TECH_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình tròn và hình tam giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hình tròn có đặc điểm gì khác hẳn hình vuông và hình tam giác?",
    "options": [
      "Có bốn cạnh dài bằng nhau",
      "Đường bao quanh cong đều khép kín và không có góc nhọn",
      "Có đúng ba cạnh thẳng và ba góc",
      "Chỉ gồm hai đường kẻ thẳng song song"
    ],
    "correctIndex": 1,
    "hint": "Hãy thử vẽ một vòng tròn trong không khí xem có góc nhọn nào không.",
    "explanation": "Hình tròn có đường viền cong tròn đều, không có cạnh thẳng hay góc nhọn."
  },
  {
    "id": "G1_TECH_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình tròn và hình tam giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một hình tam giác được tạo bởi mấy cạnh thẳng?",
    "options": [
      "Bốn cạnh thẳng bằng nhau",
      "Một đường cong duy nhất",
      "Ba cạnh thẳng nối với nhau tạo ba góc",
      "Hai cạnh thẳng song song"
    ],
    "correctIndex": 2,
    "hint": "Tiếng 'tam' có nghĩa là số ba đấy bé.",
    "explanation": "Hình tam giác có đúng ba cạnh thẳng và ba góc khép kín."
  },
  {
    "id": "G1_TECH_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình tròn và hình tam giác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bánh xe ô tô, mặt đồng hồ và ông mặt trời thường được xé dán bằng hình gì?",
    "options": [
      "Hình vuông",
      "Hình tam giác",
      "Hình tròn",
      "Hình chữ nhật"
    ],
    "correctIndex": 2,
    "hint": "Những vật lăn được dễ dàng đều có dáng hình gì nhỉ?",
    "explanation": "Hình tròn không góc cạnh nên rất giống bánh xe, mặt đồng hồ và ông mặt trời."
  },
  {
    "id": "G1_TECH_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình tròn và hình tam giác",
    "category": "application",
    "difficulty": "easy",
    "question": "Để xé một hình tròn đẹp từ một mảnh giấy hình vuông, em nên xé bắt đầu từ đâu?",
    "options": [
      "Chỉ bấm rách ngay chính giữa tờ giấy",
      "Xé lượn vòng dần bốn góc nhọn của hình vuông",
      "Xé bỏ hoàn toàn phần ở giữa tờ giấy",
      "Xé một đường thẳng cắt đôi hình vuông"
    ],
    "correctIndex": 1,
    "hint": "Nếu cắt bỏ dần bốn góc nhọn, hình vuông sẽ tròn dần lại đấy.",
    "explanation": "Xé lượn nhẹ bốn góc của hình vuông là cách đơn giản nhất để các bé lớp một tạo hình tròn."
  },
  {
    "id": "G1_TECH_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình tròn và hình tam giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Để xé được một hình tam giác nhanh gọn từ hình chữ nhật hoặc hình vuông, em có thể làm gì?",
    "options": [
      "Gấp nếp quạt rồi xé ngang qua giữa",
      "Đánh dấu đường chéo từ một góc xuống góc đối diện rồi xé theo đường đó",
      "Xé lượn vòng tròn cả bốn góc của tờ giấy",
      "Chỉ xé một mẩu giấy nhỏ xíu ở giữa"
    ],
    "correctIndex": 1,
    "hint": "Cắt chéo qua một hình vuông sẽ tách được mấy hình ba cạnh?",
    "explanation": "Xé theo đường chéo chia hình vuông thành hai hình tam giác rất cân đối và nhanh chóng."
  },
  {
    "id": "G1_TECH_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình tròn và hình tam giác",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bức tranh vườn hoa, em dùng những hình tròn nhỏ nhiều màu sắc để ghép thành bộ phận nào?",
    "options": [
      "Thân cây to đứng thẳng",
      "Mái nhà ngói đỏ nhọn",
      "Hàng rào gỗ trước sân",
      "Nhụy hoa và các cánh hoa tròn xinh xắn"
    ],
    "correctIndex": 3,
    "hint": "Những bông hoa mai, hoa cúc có phần giữa tròn xoe phải không nào?",
    "explanation": "Hình tròn nhiều màu sắc rất dễ ghép thành nhụy hoa, cánh hoa, bóng bay hoặc chùm quả chín."
  },
  {
    "id": "G1_TECH_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình tròn và hình tam giác",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Khi em xé lượn hình tròn, vì sao cần xoay đều tờ giấy màu thay vì chỉ xoay cổ tay?",
    "options": [
      "Để tờ giấy tự rách mà không cần chạm tay",
      "Để đường xé cong mềm mượt và không bị gãy góc",
      "Để mặt sau tờ giấy đổi thành màu xanh",
      "Để tờ giấy giữ được bốn góc vuông nhọn"
    ],
    "correctIndex": 1,
    "hint": "Vừa bấm xé nhẹ vừa xoay giấy đều tay thì đường cong rất tròn.",
    "explanation": "Xoay đều tờ giấy theo vòng giúp hai ngón tay luôn ở tư thế thuận lợi, tạo đường cong đều."
  },
  {
    "id": "G1_TECH_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình tròn và hình tam giác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu em gấp đôi một hình tròn giấy màu rồi miết nếp, mở ra rồi xé theo nếp gấp đó, em sẽ được gì?",
    "options": [
      "Hai hình vuông có cạnh bằng nhau",
      "Một hình chữ nhật dài thẳng",
      "Hai hình nửa vòng tròn bằng nhau",
      "Bốn hình tam giác nhọn đều nhau"
    ],
    "correctIndex": 2,
    "hint": "Em thử tưởng tượng cắt đôi chiếc bánh pizza tròn xem ra hai miếng hình gì.",
    "explanation": "Nếp gấp qua chính giữa chia hình tròn thành hai nửa hình tròn đối xứng bằng nhau."
  },
  {
    "id": "G1_TECH_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình tròn và hình tam giác",
    "category": "exam",
    "difficulty": "easy",
    "question": "Hình tam giác thường rất hợp để xé dán bộ phận nào của ngôi nhà?",
    "options": [
      "Mặt đất phẳng nằm phía dưới nhà",
      "Bánh xe đạp tròn để ngoài sân",
      "Khung cửa sổ vuông bốn cạnh",
      "Phần mái nhà nhọn che nắng che mưa"
    ],
    "correctIndex": 3,
    "hint": "Mái ngói nhà thường dốc xuống hai bên trông như hình ba cạnh.",
    "explanation": "Hình tam giác có dáng nhọn phía trên nên rất phù hợp để dán mái nhà hoặc tán cây thông."
  },
  {
    "id": "G1_TECH_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán hình tròn và hình tam giác",
    "category": "exam",
    "difficulty": "medium",
    "question": "Em muốn xé dán một chiếc diều hoặc chiếc mũ sinh nhật. Hình cơ bản nào giúp em làm chính?",
    "options": [
      "Hình tròn hoàn toàn",
      "Hình tam giác",
      "Hình bầu dục nhỏ xíu",
      "Chỉ cần dải giấy thẳng dài"
    ],
    "correctIndex": 1,
    "hint": "Chiếc mũ giấy sinh nhật đội trên đầu có chóp nhọn giống hình nào?",
    "explanation": "Mũ sinh nhật có dáng nhọn dần lên đỉnh giống hình tam giác khi nhìn từ phía trước."
  },
  {
    "id": "G1_TECH_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán bức tranh cây xanh và hoa lá",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi xé dán một cái cây xanh đơn giản, em thường chọn giấy màu nào cho thân cây?",
    "options": [
      "Màu xanh da trời",
      "Màu trắng trơn",
      "Màu nâu",
      "Màu hồng phấn"
    ],
    "correctIndex": 2,
    "hint": "Thân gỗ của các gốc cây ngoài sân trường thường có màu gì?",
    "explanation": "Màu nâu tạo cảm giác vững chãi của thân gỗ và phân biệt rõ với tán lá xanh."
  },
  {
    "id": "G1_TECH_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán bức tranh cây xanh và hoa lá",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để làm tán lá cây tròn xum xuê, em nên chọn giấy màu nào?",
    "options": [
      "Màu xám nhạt",
      "Màu đen sẫm",
      "Màu xanh lá cây",
      "Màu tím than"
    ],
    "correctIndex": 2,
    "hint": "Những tán cây xanh mát trên sân trường mang lại bóng râm màu gì?",
    "explanation": "Màu xanh lá cây tươi mát thể hiện vẻ sống động của cây cối tự nhiên."
  },
  {
    "id": "G1_TECH_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán bức tranh cây xanh và hoa lá",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi dán tranh cây xanh, em nên sắp xếp bộ phận nào ở phía dưới và bộ phận nào ở phía trên?",
    "options": [
      "Tán lá ở dưới đáy, thân cây lơ lửng trên cao",
      "Đặt thân cây nằm ngang trên bầu trời",
      "Bông hoa dán đè kín lên toàn bộ thân cây",
      "Thân cây ở phía dưới, tán lá ở phía trên"
    ],
    "correctIndex": 3,
    "hint": "Bé quan sát một cái cây đang mọc trên mặt đất nhé.",
    "explanation": "Thân cây nâng đỡ tán lá ở trên; sắp xếp đúng vị trí giúp bức tranh hợp lý và đẹp mắt."
  },
  {
    "id": "G1_TECH_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán bức tranh cây xanh và hoa lá",
    "category": "application",
    "difficulty": "easy",
    "question": "Muốn dán một cây thông Noel xinh xắn, em có thể ghép những hình gì?",
    "options": [
      "Một hình tròn màu đỏ ở dưới và hai hình vuông trên đầu",
      "Bốn hình tròn vàng xếp thành hàng dọc",
      "Chỉ dán một đường thẳng màu đen ngang giấy",
      "Nhiều hình tam giác màu xanh xếp chồng lên một thân chữ nhật nâu"
    ],
    "correctIndex": 3,
    "hint": "Tán cây thông có dáng nhọn giống hình gì nhỉ?",
    "explanation": "Hình tam giác xanh xếp tầng lên thân cây chữ nhật tạo ra dáng cây thông rất dễ nhận biết."
  },
  {
    "id": "G1_TECH_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán bức tranh cây xanh và hoa lá",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi phết hồ để dán tán cây xanh đè nhẹ lên đỉnh thân cây, em nên dán bộ phận nào trước?",
    "options": [
      "Dán đám mây dưới gốc cây rồi mới dán lá",
      "Dán ông mặt trời đè kín vào giữa thân cây",
      "Dán thân cây trước, rồi dán tán lá chồng nhẹ lên đầu thân cây",
      "Dán thật chặt tán lá kín xuống sát đáy giấy"
    ],
    "correctIndex": 2,
    "hint": "Thứ tự từ sau ra trước, dưới lên trên sẽ làm bức tranh rất tự nhiên.",
    "explanation": "Dán thân cây trước giúp tán lá phủ nhẹ phía trên, che đẹp chỗ nối giữa thân và tán."
  },
  {
    "id": "G1_TECH_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán bức tranh cây xanh và hoa lá",
    "category": "application",
    "difficulty": "medium",
    "question": "Muốn cây ăn quả của em thêm sinh động, em có thể xé thêm chi tiết gì dán lên tán lá xanh?",
    "options": [
      "Những hình tròn nhỏ màu đỏ hoặc vàng làm quả chín",
      "Ba mái nhà ngói che kín lá cây",
      "Một chiếc thuyền giấy thật lớn trên tán cây",
      "Những hình vuông to màu nâu làm cục gạch"
    ],
    "correctIndex": 0,
    "hint": "Trên tán lá xanh, những quả cam hay quả táo nhỏ xíu có hình gì?",
    "explanation": "Các chấm tròn màu đỏ, cam, vàng nổi bật trên nền xanh lá giống những trái chín ngọt ngào."
  },
  {
    "id": "G1_TECH_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán bức tranh cây xanh và hoa lá",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Khi xé dán một vườn hoa nhiều màu, làm thế nào để bức tranh trông không bị rối mắt?",
    "options": [
      "Chọn màu hoa trùng khít với màu giấy nền",
      "Dán hoa rải đều hợp lý, chọn màu hoa nổi bật trên nền trời và cỏ",
      "Dán tất cả hoa chồng chặt lên đúng một chỗ",
      "Chỉ xé toàn một màu đen cho lá và hoa"
    ],
    "correctIndex": 1,
    "hint": "Khoảng trống hợp lý và màu sắc tươi sáng giúp bức tranh rất dịu mắt.",
    "explanation": "Phối màu hài hòa và chừa khoảng thở hợp lý giúp từng bông hoa hiện rõ trên bức tranh."
  },
  {
    "id": "G1_TECH_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán bức tranh cây xanh và hoa lá",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Em có thể thêm những hình gì ở phần nền phía trên bức tranh cây xanh cho sinh động hơn?",
    "options": [
      "Chiếc bánh xe ô tô bay trên ngọn cây",
      "Dải đất nâu che kín hết cả bầu trời",
      "Ông mặt trời tròn màu vàng và những đám mây trắng bồng bềnh",
      "Cái bàn học đặt lơ lửng cạnh tán lá"
    ],
    "correctIndex": 2,
    "hint": "Ngước mắt lên bầu trời ngày nắng, em thường nhìn thấy những gì?",
    "explanation": "Mặt trời và mây trắng tạo chiều sâu không gian, giúp bức tranh thiên nhiên trọn vẹn hơn."
  },
  {
    "id": "G1_TECH_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán bức tranh cây xanh và hoa lá",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong bức tranh cây xanh và thảm cỏ, dải giấy màu xanh lá phía dưới cùng dùng làm gì?",
    "options": [
      "Làm mái ngói đỏ của ngôi nhà",
      "Làm mặt đất phủ cỏ xanh để cây đứng vững",
      "Làm bầu trời xanh có đám mây",
      "Làm dòng sông nước chảy xiết"
    ],
    "correctIndex": 1,
    "hint": "Dải giấy trải ngang đáy bức tranh giống nơi gốc cây mọc lên.",
    "explanation": "Thảm cỏ xanh phía dưới làm nền nâng đỡ cho thân cây, giúp tranh có bố cục mặt đất rõ ràng."
  },
  {
    "id": "G1_TECH_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán bức tranh cây xanh và hoa lá",
    "category": "exam",
    "difficulty": "medium",
    "question": "Vì sao tranh xé dán cây xanh lại nhìn rất giống tán lá thật trong thiên nhiên?",
    "options": [
      "Vì mép giấy xé có nét gợn nhẹ tự nhiên giống viền lá cây",
      "Vì giấy thủ công có mùi thơm giống quả chín",
      "Vì hồ dán làm cành cây tự rung trong gió",
      "Vì tờ giấy tự đổi màu khi ra nắng"
    ],
    "correctIndex": 0,
    "hint": "Mép xé không sắc cứng như đường kéo thẳng đâu nhé.",
    "explanation": "Đường xé tự nhiên tạo hiệu ứng mềm mại, rất phù hợp thể hiện tán lá cây và đám mây."
  },
  {
    "id": "G1_TECH_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán ngôi nhà thân yêu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để xé dán một ngôi nhà đơn giản, em thường dùng hình gì để làm phần mái nhà?",
    "options": [
      "Một dải giấy thẳng mảnh",
      "Hình tròn",
      "Hình tam giác",
      "Hình chữ nhật hẹp dựng đứng"
    ],
    "correctIndex": 2,
    "hint": "Mái nhà thường có chóp cao ở giữa và dốc xuống hai bên.",
    "explanation": "Hình tam giác tạo dáng mái nhọn quen thuộc, che nắng che mưa cho ngôi nhà."
  },
  {
    "id": "G1_TECH_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán ngôi nhà thân yêu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phần thân tường của ngôi nhà thường được xé dán bằng hình nào?",
    "options": [
      "Hình tròn lăn trên đất",
      "Đường cong hình bán nguyệt",
      "Hình vuông hoặc hình chữ nhật",
      "Một dấu chấm tròn thật nhỏ"
    ],
    "correctIndex": 2,
    "hint": "Bức tường ngôi nhà đứng thẳng, có bốn góc vuông vắn.",
    "explanation": "Hình vuông hoặc hình chữ nhật tạo dáng vững chắc cho phần tường của ngôi nhà."
  },
  {
    "id": "G1_TECH_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán ngôi nhà thân yêu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để làm cửa ra vào cho ngôi nhà giấy, em nên chọn hình dạng nào?",
    "options": [
      "Hình tròn to bằng cả ngôi nhà",
      "Một đường kẻ mảnh nằm ngang",
      "Hình tam giác nhọn ngược xuống",
      "Hình chữ nhật dựng đứng"
    ],
    "correctIndex": 3,
    "hint": "Em hãy nhìn chiếc cửa lớp học mình đang mở nhé.",
    "explanation": "Cửa ra vào thường cao hơn rộng, dùng hình chữ nhật dựng đứng là hợp lý nhất."
  },
  {
    "id": "G1_TECH_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán ngôi nhà thân yêu",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi dán phần cửa ra vào và cửa sổ lên tường nhà, em nên dán ở đâu?",
    "options": [
      "Dán bên trong phần thân tường, cửa ra vào sát đáy tường",
      "Dán cửa sổ trôi lơ lửng trên đám mây",
      "Dán cửa ra vào lên tận đỉnh mái tam giác",
      "Dán cửa ra vào to vượt hẳn ra ngoài tường"
    ],
    "correctIndex": 0,
    "hint": "Bước qua cửa ra vào là em đi từ mặt đất vào nhà đấy.",
    "explanation": "Cửa ra vào đặt sát mép dưới tường và cửa sổ gọn trong tường giúp ngôi nhà hợp lý và đẹp."
  },
  {
    "id": "G1_TECH_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán ngôi nhà thân yêu",
    "category": "application",
    "difficulty": "medium",
    "question": "Tường nhà em đã chọn màu vàng sáng rồi. Em nên chọn mái nhà màu gì cho nổi bật?",
    "options": [
      "Màu đỏ hoặc màu cam đậm",
      "Màu kem rất giống màu vàng tường",
      "Màu vàng nhạt giống hệt tường",
      "Màu trắng sát màu nền giấy trắng"
    ],
    "correctIndex": 0,
    "hint": "Mái ngói nhà trong tranh thiếu nhi thường có màu rực rỡ khác màu tường.",
    "explanation": "Mái đỏ kết hợp tường vàng tạo sự tương phản tươi sáng, giúp ngôi nhà rõ nét hơn."
  },
  {
    "id": "G1_TECH_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán ngôi nhà thân yêu",
    "category": "application",
    "difficulty": "medium",
    "question": "Em muốn xé dán thêm chiếc ống khói nhỏ trên mái nhà thì đặt ở vị trí nào?",
    "options": [
      "Hình chữ nhật nhỏ nhô lên ở một bên mái nhà",
      "Đặt ở góc dưới cùng của tờ giấy",
      "Đặt nằm ngang ở giữa sân cỏ",
      "Đặt ở ngay dưới cánh cửa ra vào"
    ],
    "correctIndex": 0,
    "hint": "Khói bay lên cao nên ống khói phải ở phía trên mái.",
    "explanation": "Một hình chữ nhật nhỏ đặt trên mái giúp ngôi nhà thêm chi tiết sinh động và đáng yêu."
  },
  {
    "id": "G1_TECH_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán ngôi nhà thân yêu",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trước khi dán hồ, em nên làm bước nào với các bộ phận mái, tường và cửa?",
    "options": [
      "Phết hồ hết lên tất cả rồi mới nghĩ chỗ đặt",
      "Dán chặt mái nhà trước khi xé xong tường",
      "Cắt rời giấy nền thành nhiều mảnh nhỏ",
      "Ướm thử vị trí các hình trên tờ giấy nền cho cân đối"
    ],
    "correctIndex": 3,
    "hint": "Đặt thử chưa dán giúp em dễ xê dịch nếu ngôi nhà hơi lệch.",
    "explanation": "Ướm thử bố cục trước khi dán giúp ngôi nhà nằm ngay ngắn, không bị lệch sát mép giấy."
  },
  {
    "id": "G1_TECH_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán ngôi nhà thân yêu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu bức tranh có cả ngôi nhà và hai cây xanh, em nên sắp xếp tỷ lệ chiều cao thế nào cho hài hòa?",
    "options": [
      "Dán cả nhà lẫn cây chồng kín lên một góc giấy",
      "Ngôi nhà là hình chính nổi bật, cây xanh đặt cân đối hai bên hoặc cạnh nhà",
      "Dán ngôi nhà bị che khuất hoàn toàn sau tán lá",
      "Dán cây nhỏ bằng một hạt đậu cạnh ngôi nhà khổng lồ"
    ],
    "correctIndex": 1,
    "hint": "Hãy để mọi người nhìn vào bức tranh thấy ngôi nhà rõ nhất nhé.",
    "explanation": "Bố cục hợp lý giúp hình ảnh chính nổi bật và khung cảnh xung quanh cân đối, thoáng mắt."
  },
  {
    "id": "G1_TECH_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán ngôi nhà thân yêu",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong bức tranh ngôi nhà thân yêu, bộ phận nào giúp em phân biệt ngôi nhà với cái cây?",
    "options": [
      "Thân cây nâu gồ ghề có cành",
      "Những quả chín tròn màu đỏ",
      "Tán lá màu xanh tròn xum xuê",
      "Mái nhà tam giác, tường vuông và cửa ra vào ngay ngắn"
    ],
    "correctIndex": 3,
    "hint": "Hãy tìm những hình khối thẳng đặc trưng của đồ kiến trúc.",
    "explanation": "Ngôi nhà được tạo nên từ mái tam giác, tường vuông/chữ nhật và cửa cân đối."
  },
  {
    "id": "G1_TECH_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán ngôi nhà thân yêu",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sau khi xé dán xong ngôi nhà trên nền giấy trắng, em có thể vẽ thêm đường dẫn trước cửa bằng màu gì?",
    "options": [
      "Bút sáp màu nâu hoặc vàng nhạt làm lối đi vào nhà",
      "Bôi hồ nước đè lên toàn bộ con đường",
      "Dán một đám mây lớn che ngang cửa",
      "Bút sáp màu đen tô kín toàn bộ cửa sổ"
    ],
    "correctIndex": 0,
    "hint": "Con đường nhỏ trước cửa sẽ mời bạn bè bước vào thăm nhà.",
    "explanation": "Kết hợp thêm bút sáp vẽ lối đi, ông mặt trời hay hàng rào giúp bức tranh kể chuyện sinh động hơn."
  },
  {
    "id": "G1_TECH_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán con cá bơi dưới nước",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi xé dán một con cá bơi dưới nước, em nên dán nền tranh màu gì để làm nước?",
    "options": [
      "Màu xanh da trời hoặc xanh biển nhạt",
      "Màu nâu đậm như đất khô",
      "Màu đỏ rực như ngọn lửa",
      "Màu xám đen tối sầm"
    ],
    "correctIndex": 0,
    "hint": "Nước biển và nước hồ trong veo thường được vẽ bằng màu gì?",
    "explanation": "Nền xanh nước biển giúp các chú cá màu cam, vàng nổi bật như đang bơi lội."
  },
  {
    "id": "G1_TECH_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán con cá bơi dưới nước",
    "category": "theory",
    "difficulty": "easy",
    "question": "Em có thể ghép những hình cơ bản nào để tạo ra một con cá đơn giản?",
    "options": [
      "Hai hình vuông thật lớn xếp chồng lên nhau",
      "Thân hình bầu dục hoặc tròn và đuôi hình tam giác",
      "Một mái nhà ngói và một cái cửa sổ",
      "Bốn đường thẳng rời không nối nhau"
    ],
    "correctIndex": 1,
    "hint": "Phần đuôi cá xòe ra giống hình mấy cạnh nhỉ?",
    "explanation": "Thân tròn hoặc bầu dục ghép cùng đuôi tam giác tạo hình con cá rõ ràng, đáng yêu."
  },
  {
    "id": "G1_TECH_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán con cá bơi dưới nước",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để con cá có thể 'nhìn' thấy đường bơi trong tranh, em cần thêm chi tiết nhỏ nào trên đầu cá?",
    "options": [
      "Một chiếc lá cây màu nâu to",
      "Một chấm mắt tròn nhỏ màu đen trên nền trắng",
      "Một chiếc mái ngói nhọn trên lưng",
      "Hai bánh xe tròn ở dưới bụng"
    ],
    "correctIndex": 1,
    "hint": "Trên đầu con cá gần miệng thường có bộ phận tròn nhỏ nào?",
    "explanation": "Chiếc mắt tròn giúp chú cá giấy trở nên sinh động và có hồn hơn hẳn."
  },
  {
    "id": "G1_TECH_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán con cá bơi dưới nước",
    "category": "application",
    "difficulty": "easy",
    "question": "Em có thể xé dán thêm các dải giấy màu xanh lá uốn cong phía dưới đáy tranh để làm gì?",
    "options": [
      "Làm hàng rào trước cổng trường",
      "Làm rong rêu đung đưa dưới nước",
      "Làm ống khói trên mái nhà",
      "Làm đám mây bay trên bầu trời"
    ],
    "correctIndex": 1,
    "hint": "Dưới đáy hồ cá thường có những cây gì mềm mại màu xanh?",
    "explanation": "Những dải rong rêu xanh giúp bức tranh dưới nước thêm phong phú và tự nhiên."
  },
  {
    "id": "G1_TECH_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán con cá bơi dưới nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Để dán con cá có đuôi gắn đẹp vào thân mà không bị rời, em nên dán thế nào?",
    "options": [
      "Dán đuôi cá đè lên ngay chỗ mắt cá",
      "Dán đuôi cá ngược lên trên mặt nước",
      "Đặt mũi nhọn hình tam giác của đuôi nối nhẹ vào phía sau thân cá",
      "Đặt đuôi cá cách xa thân cá cả gang tay"
    ],
    "correctIndex": 2,
    "hint": "Đuôi cá luôn gắn ở phía sau thân để giúp cá bơi tới trước.",
    "explanation": "Nối đầu nhọn đuôi tam giác sát thân cá tạo dáng bơi mềm mại và liền mạch."
  },
  {
    "id": "G1_TECH_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán con cá bơi dưới nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu em dán ba chú cá vàng đang bơi theo hàng ngang, em nên chọn hướng đầu cá thế nào?",
    "options": [
      "Cắt bỏ hết đuôi của các chú cá",
      "Hướng đầu các chú cá quay về cùng một phía hoặc gặp nhau tự nhiên",
      "Dán ba con cá chồng kín lên đúng một vị trí",
      "Dán cá quay ngược đầu chui thẳng xuống cát"
    ],
    "correctIndex": 1,
    "hint": "Một đàn cá bơi cùng hướng trông thật vui nhộn phải không nào?",
    "explanation": "Sắp xếp đàn cá có kích thước to nhỏ và hướng bơi sinh động giúp tranh giàu chuyển động."
  },
  {
    "id": "G1_TECH_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán con cá bơi dưới nước",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Những chấm tròn nhỏ màu trắng hoặc xanh sáng dán phía trên miệng cá dùng để diễn tả điều gì?",
    "options": [
      "Những viên đá sỏi rơi trên đầu cá",
      "Những hạt mưa rơi xuống mái nhà",
      "Những bọt khí bong bóng nổi lên trong nước",
      "Những ngôi sao trên bầu trời đêm"
    ],
    "correctIndex": 2,
    "hint": "Khi cá thở dưới nước, có những hình tròn trong suốt bay lên mặt nước đấy.",
    "explanation": "Các bong bóng nước giúp người xem cảm nhận rõ chú cá đang tung tăng bơi lội."
  },
  {
    "id": "G1_TECH_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán con cá bơi dưới nước",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu giấy nền là màu xanh biển đậm, em nên chọn giấy màu nào để chú cá thật nổi bật?",
    "options": [
      "Màu xanh dương giống màu nước",
      "Màu xanh biển đậm trùng với màu nền",
      "Màu xanh đen thật tối",
      "Màu cam, vàng tươi hoặc đỏ sáng"
    ],
    "correctIndex": 3,
    "hint": "Màu ấm tươi sáng sẽ rất nổi trên nền nước xanh mát.",
    "explanation": "Sự tương phản giữa màu nóng (cam, vàng, đỏ) và nền lạnh (xanh nước) giúp cá rất bắt mắt."
  },
  {
    "id": "G1_TECH_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán con cá bơi dưới nước",
    "category": "exam",
    "difficulty": "easy",
    "question": "Một chiếc vây nhỏ trên lưng cá hoặc dưới bụng cá có thể xé bằng hình gì?",
    "options": [
      "Hình vuông thật to bằng cả thân cá",
      "Hình tam giác nhỏ",
      "Một sợi dây dài ngoằng",
      "Hình chữ nhật dài hết chiều ngang giấy"
    ],
    "correctIndex": 1,
    "hint": "Vây cá nhỏ giúp chú cá giữ thăng bằng khi bơi.",
    "explanation": "Hình tam giác nhỏ tạo chiếc vây xinh xắn và rất cân đối với thân cá."
  },
  {
    "id": "G1_TECH_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Xé dán con cá bơi dưới nước",
    "category": "exam",
    "difficulty": "medium",
    "question": "Hoàn thiện xong tranh đàn cá bơi dưới nước, em muốn bức tranh khô phẳng đẹp thì nên làm gì?",
    "options": [
      "Cuộn tròn thật chặt ngay khi hồ còn ướt sũng",
      "Gập làm bốn phần nhét ngay vào đáy cặp",
      "Đặt tranh nằm phẳng trên bàn, không gấp đôi hay kẹp ngay vào vở ướt",
      "Đem tranh nhúng vào chậu nước cho giống thật"
    ],
    "correctIndex": 2,
    "hint": "Tranh vừa dán hồ xong còn ẩm nên rất dễ dính bẩn nếu gập ngay.",
    "explanation": "Đặt tranh phẳng thoáng giúp hồ khô đều, không bị quăn mép hoặc dính sang trang giấy khác."
  },
  {
    "id": "G1_TECH_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp giấy cơ bản: gấp đôi và miết nếp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi bắt đầu gấp đôi một tờ giấy hình chữ nhật, thao tác quan trọng nhất là gì?",
    "options": [
      "Vo tròn tờ giấy rồi mới ấn xẹp xuống",
      "Đặt hai mép giấy trùng khít vào nhau rồi mới miết nếp",
      "Gấp thật lệch hai mép để một bên dài hơn",
      "Cầm giấy trên không trung rồi bấm tay ngẫu nhiên"
    ],
    "correctIndex": 1,
    "hint": "Nếu hai mép không khớp nhau, hình gấp xong sẽ bị xiêu vẹo đấy.",
    "explanation": "Đặt trùng khít các góc và mép giấy giúp sản phẩm gấp ngay ngắn, đều đẹp."
  },
  {
    "id": "G1_TECH_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp giấy cơ bản: gấp đôi và miết nếp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dùng bộ phận nào của bàn tay để miết phẳng đường gấp giấy?",
    "options": [
      "Mặt đầu ngón tay cái hoặc ngón trỏ miết nhẹ dọc nếp",
      "Dùng mũi kéo sắc rạch mạnh vào đường gấp",
      "Dùng gót chân dậm lên tờ giấy",
      "Dùng nắm đấm đập mạnh nhiều lần lên giấy"
    ],
    "correctIndex": 0,
    "hint": "Một lực miết nhẹ và đều là đủ tạo nếp gấp sắc nét.",
    "explanation": "Miết nhẹ dọc đường gấp bằng ngón tay giúp nếp thẳng sắc mà không làm rách hay bẩn giấy."
  },
  {
    "id": "G1_TECH_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp giấy cơ bản: gấp đôi và miết nếp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để gấp giấy được thẳng và dễ miết nếp, em nên đặt tờ giấy ở đâu khi gấp?",
    "options": [
      "Giơ cao lên trời bằng hai tay rồi cố miết",
      "Đặt phẳng trên mặt bàn học sạch sẽ",
      "Đặt lên trên đùi khi ngồi lắc lư",
      "Đặt lên bề mặt lồi lõm của hộp bút"
    ],
    "correctIndex": 1,
    "hint": "Một mặt phẳng cứng và sạch sẽ giúp em giữ giấy rất chắc.",
    "explanation": "Mặt bàn phẳng giúp tờ giấy không bị xê dịch, đường gấp phẳng và sắc cạnh hơn."
  },
  {
    "id": "G1_TECH_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp giấy cơ bản: gấp đôi và miết nếp",
    "category": "application",
    "difficulty": "easy",
    "question": "Từ một tờ giấy hình chữ nhật, sau khi gấp đôi theo chiều dài và mở ra, em thấy gì?",
    "options": [
      "Một đường nếp thẳng chia tờ giấy thành hai phần bằng nhau",
      "Xuất hiện một hình tròn ở chính giữa",
      "Tờ giấy biến thành một hình tam giác",
      "Tờ giấy tự đứt đôi thành hai mảnh rời"
    ],
    "correctIndex": 0,
    "hint": "Đường hằn in giữa tờ giấy sau khi mở ra gọi là gì?",
    "explanation": "Gấp đôi giúp chia chính xác tờ giấy thành hai nửa bằng nhau với một nếp thẳng ở giữa."
  },
  {
    "id": "G1_TECH_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp giấy cơ bản: gấp đôi và miết nếp",
    "category": "application",
    "difficulty": "medium",
    "question": "Để biến một tờ giấy hình chữ nhật thành hình vuông bằng cách gấp, em làm thế nào?",
    "options": [
      "Xé nhỏ cả bốn góc giấy ra cho đều",
      "Gấp đôi tờ giấy lại rồi không làm gì thêm",
      "Gấp chéo một cạnh ngắn trùng khít lên cạnh dài rồi bỏ phần giấy thừa",
      "Gấp tờ giấy thành nhiều nếp ngang liên tiếp"
    ],
    "correctIndex": 2,
    "hint": "Khi cạnh ngắn áp khít lên cạnh dài, hai cạnh kề nhau sẽ bằng nhau đấy.",
    "explanation": "Gấp chéo tạo hình tam giác có hai cạnh bằng nhau, cắt phần thừa đi em được hình vuông chuẩn."
  },
  {
    "id": "G1_TECH_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp giấy cơ bản: gấp đôi và miết nếp",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu em lỡ miết nhầm một đường gấp bị lệch, em nên làm gì?",
    "options": [
      "Mở tờ giấy ra, vuốt nhẹ nếp cũ rồi căn trùng lại mép giấy gấp lại",
      "Xé ngay tờ giấy đó vứt xuống dưới gầm bàn",
      "Dùng hồ dán bôi đầy lên đường gấp bị lệch",
      "Dùng bút sáp tô đen kín cả nếp gấp"
    ],
    "correctIndex": 0,
    "hint": "Giấy thủ công mềm nên có thể mở ra chỉnh lại nhẹ nhàng.",
    "explanation": "Vuốt phẳng và chỉnh lại đúng mép giúp em rèn tính cẩn thận và tiết kiệm giấy."
  },
  {
    "id": "G1_TECH_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp giấy cơ bản: gấp đôi và miết nếp",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Khi gấp một hình vuông theo hai đường chéo, mở ra em sẽ nhìn thấy mấy hình tam giác nhỏ?",
    "options": [
      "Hai hình vuông nhỏ giống hệt nhau",
      "Một hình tròn lớn ở chính giữa",
      "Bốn hình tam giác nhỏ bằng nhau",
      "Sáu hình chữ nhật nhỏ dài"
    ],
    "correctIndex": 2,
    "hint": "Bé hãy vẽ thử chữ X nối bốn góc hình vuông rồi đếm các góc nhỏ nhé.",
    "explanation": "Hai đường chéo cắt nhau ở tâm chia hình vuông thành bốn hình tam giác nhỏ cân đối."
  },
  {
    "id": "G1_TECH_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp giấy cơ bản: gấp đôi và miết nếp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao khi miết nếp gấp giấy, em nên giữ tay cố định ở giữa rồi miết sang hai bên?",
    "options": [
      "Để tờ giấy không bị xê dịch, giúp đường gấp thẳng phẳng không bị phồng",
      "Để tờ giấy tự gãy làm hai mảnh riêng biệt",
      "Để không bao giờ cần mở tờ giấy ra nữa",
      "Để màu sắc giấy chuyển sang sáng hơn"
    ],
    "correctIndex": 0,
    "hint": "Giữ chắc ở tâm trước giống như chốt khóa giữ hai mép giấy đúng vị trí.",
    "explanation": "Giữ giữa và miết đều sang hai phía giúp phân bố lực đều, tránh làm lệch mép hay nhăn giấy."
  },
  {
    "id": "G1_TECH_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp giấy cơ bản: gấp đôi và miết nếp",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhận xét nào đúng về các thao tác gấp giấy cơ bản của học sinh lớp một?",
    "options": [
      "Phải bôi thật nhiều hồ dán trước mỗi lần gấp",
      "Cần đặt trùng mép giấy và miết nếp đều tay trên mặt bàn phẳng",
      "Chỉ cần bóp nhẹ một góc rồi thả giấy ra",
      "Càng gấp vội vàng càng tạo ra đường gấp thẳng đẹp"
    ],
    "correctIndex": 1,
    "hint": "Kỹ thuật gấp đúng cần sự cẩn thận và chính xác ở từng mép.",
    "explanation": "Trùng mép và miết đều là hai bí quyết quan trọng nhất để mọi sản phẩm gấp giấy đều đẹp."
  },
  {
    "id": "G1_TECH_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp giấy cơ bản: gấp đôi và miết nếp",
    "category": "exam",
    "difficulty": "medium",
    "question": "Bức thiệp đơn giản tặng mẹ em có thể bắt đầu bằng kỹ thuật gấp cơ bản nào?",
    "options": [
      "Gấp chéo thành một ống nhòm tròn nhỏ",
      "Xé rách bốn cạnh giấy thành mảnh nhỏ",
      "Vò nhăn tờ giấy rồi dùng hồ dán lại",
      "Gấp đôi tờ giấy cứng cho trùng mép rồi trang trí mặt ngoài"
    ],
    "correctIndex": 3,
    "hint": "Một tấm thiệp mở ra viết lời chúc ở bên trong được gấp thế nào?",
    "explanation": "Gấp đôi gọn gàng tạo thành tấm thiệp xinh xắn có mặt bìa trang trí và mặt trong viết lời chúc."
  },
  {
    "id": "G1_TECH_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp đồ chơi giấy: chiếc quạt và chiếc mũ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi gấp chiếc quạt giấy thủ công, em phải gấp các nếp giấy như thế nào?",
    "options": [
      "Gấp cuộn tròn thật chặt giống chiếc ống",
      "Gấp lật qua lật lại đều nhau như bậc thang",
      "Gấp nhọn bốn góc vào giữa như bông hoa",
      "Chỉ gấp đôi đúng một lần duy nhất"
    ],
    "correctIndex": 1,
    "hint": "Gấp một mặt trước rồi lại lật mặt sau gấp ngược lại liên tục đấy.",
    "explanation": "Cách gấp tiến - lùi xen kẽ tạo nên các nan đều nhau, xòe ra thành chiếc quạt giấy mát."
  },
  {
    "id": "G1_TECH_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp đồ chơi giấy: chiếc quạt và chiếc mũ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để giữ phần đuôi chiếc quạt giấy không bị bung ra khi quạt, em cần làm gì?",
    "options": [
      "Để mặc các nếp xòe tung không cần giữ",
      "Nhúng phần đuôi quạt vào chậu nước lạnh",
      "Dùng kéo cắt rời toàn bộ các nếp gấp",
      "Gấp đôi phần đuôi hoặc dán nhẹ bằng mảnh giấy, hồ dán"
    ],
    "correctIndex": 3,
    "hint": "Phần tay cầm phía dưới của quạt cần được cố định chặt.",
    "explanation": "Cố định chặt phần gốc giúp chiếc quạt xòe rộng ở đầu trên và chắc tay khi cầm quạt."
  },
  {
    "id": "G1_TECH_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp đồ chơi giấy: chiếc quạt và chiếc mũ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một chiếc mũ giấy đơn giản hình tam giác có thể đội vừa nhờ phần nào?",
    "options": [
      "Đỉnh chóp nhọn phía trên cùng của mũ",
      "Một lỗ tròn nhỏ đục ngay giữa đỉnh",
      "Khoảng rỗng ở đáy chiếc mũ được gấp hai mép viền giữ chặt",
      "Mặt màu phẳng dính chặt kín hai lớp"
    ],
    "correctIndex": 2,
    "hint": "Lật hai vành dưới lên giữ phần thân mũ mở rộng thành hình chóp.",
    "explanation": "Mép vành gấp lên giúp mũ giấy giữ dáng chắc chắn và mở đáy để đội nhẹ lên đầu."
  },
  {
    "id": "G1_TECH_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp đồ chơi giấy: chiếc quạt và chiếc mũ",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi gấp chiếc quạt giấy, các nếp gấp có độ rộng đều nhau sẽ giúp ích gì?",
    "options": [
      "Chiếc quạt có thể thả nổi trên nước thật lâu",
      "Chiếc quạt mở xòe tròn đều và quạt mát, đẹp hơn",
      "Chiếc quạt tự kêu ra tiếng nhạc khi gấp",
      "Chiếc quạt biến thành chiếc hộp bút nặng"
    ],
    "correctIndex": 1,
    "hint": "Nhìn những nan quạt đều tăm tắp có đẹp hơn cái to cái bé không?",
    "explanation": "Các nếp gấp đều nhau giúp quạt cân xứng, chắc tay và dễ gấp gọn lại khi không dùng."
  },
  {
    "id": "G1_TECH_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp đồ chơi giấy: chiếc quạt và chiếc mũ",
    "category": "application",
    "difficulty": "medium",
    "question": "Để gấp chiếc quạt giấy màu sắc thật nổi bật, em nên chọn loại giấy nào?",
    "options": [
      "Tờ giấy ăn siêu mỏng dễ rách khi gặp gió",
      "Tờ giấy đã bị ướt mềm do đổ nước",
      "Miếng bìa gỗ dày không thể gấp được",
      "Tờ giấy thủ công hơi dai hoặc giấy vẽ màu sắc tươi sáng"
    ],
    "correctIndex": 3,
    "hint": "Quạt cần chịu được gió khi em phẩy nhẹ qua lại.",
    "explanation": "Giấy thủ công hoặc giấy vẽ nhẹ vừa đủ độ cứng giúp nếp quạt giữ dáng lâu và bền đẹp."
  },
  {
    "id": "G1_TECH_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp đồ chơi giấy: chiếc quạt và chiếc mũ",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi gấp chiếc mũ giấy cho chú lính hoặc đội vui chơi, em nên dùng tờ giấy cỡ nào?",
    "options": [
      "Tờ giấy báo cũ hoặc giấy khổ lớn sạch sẽ",
      "Một miếng khăn giấy ướt lau tay",
      "Một mẩu giấy vụn xé từ góc vở",
      "Một mảnh giấy màu nhỏ xíu bằng cục tẩy"
    ],
    "correctIndex": 0,
    "hint": "Để đội vừa lên đầu thì chiếc mũ cần rộng bằng tờ giấy lớn hay bé?",
    "explanation": "Dùng giấy báo sạch khổ lớn giúp chiếc mũ đội vừa đầu và tận dụng giấy cũ tiết kiệm."
  },
  {
    "id": "G1_TECH_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp đồ chơi giấy: chiếc quạt và chiếc mũ",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Nếu muốn làm một chiếc quạt tròn xòe lớn hơn, em có thể làm bằng cách nào?",
    "options": [
      "Phết nước lên mặt quạt rồi kéo giãn ra",
      "Gấp hai chiếc quạt nhỏ bằng nhau rồi dán dính hai cạnh bên vào nhau",
      "Cắt nhỏ một chiếc quạt thành nhiều mảnh vụn",
      "Gỡ phẳng toàn bộ các nếp gấp trên quạt"
    ],
    "correctIndex": 1,
    "hint": "Ghép thêm một nửa vòng quạt nữa thì chiếc quạt sẽ rộng thêm đấy.",
    "explanation": "Nối hai nan quạt giấy bằng hồ dán tạo ra chiếc quạt bán nguyệt hoặc tròn xòe rất đẹp."
  },
  {
    "id": "G1_TECH_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp đồ chơi giấy: chiếc quạt và chiếc mũ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đang gấp đến nếp cuối cùng của chiếc quạt nhưng còn thừa một mép nhỏ hẹp, em xử lý thế nào?",
    "options": [
      "Tháo hết tất cả nếp gấp ra làm lại từ đầu",
      "Bỏ mặc phần thừa rách rưới ra ngoài",
      "Vuốt nhẹ và cắt gọn phần thừa hoặc gấp lồng vào mặt sau quạt",
      "Vò nát cả chiếc quạt đã gấp xong"
    ],
    "correctIndex": 2,
    "hint": "Không cần bỏ phí công gấp đâu, chỉ cần xử lý nhẹ ở mép cuối.",
    "explanation": "Chỉnh gọn mép thừa giúp chiếc quạt giữ dáng đều đẹp và tiết kiệm công sức đã gấp."
  },
  {
    "id": "G1_TECH_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp đồ chơi giấy: chiếc quạt và chiếc mũ",
    "category": "exam",
    "difficulty": "easy",
    "question": "Chiếc quạt giấy sau khi gấp xong thường dùng để làm gì trong giờ chơi hoặc trang trí?",
    "options": [
      "Dùng để múc nước nóng uống",
      "Quạt mát nhẹ tay hoặc dán lên tường trang trí góc học tập",
      "Dùng để gọt đầu bút chì gỗ",
      "Dùng để cắt giấy màu thay cho kéo"
    ],
    "correctIndex": 1,
    "hint": "Món đồ chơi giấy này vừa mát nhẹ vừa có thể xòe đẹp trang trí.",
    "explanation": "Quạt giấy vừa là đồ chơi thân thiện, vừa làm đồ trang trí thủ công rực rỡ ở lớp học."
  },
  {
    "id": "G1_TECH_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp đồ chơi giấy: chiếc quạt và chiếc mũ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sau khi vui chơi với mũ giấy và quạt giấy xong, em nên bảo quản thế nào?",
    "options": [
      "Ngâm cả mũ và quạt vào chậu nước rửa tay",
      "Đè cặp sách thật nặng lên chiếc mũ giấy",
      "Vứt tung tóe ngoài sân trường khi trời sắp mưa",
      "Gấp gọn quạt lại, đặt mũ nơi khô ráo để dùng nhiều lần"
    ],
    "correctIndex": 3,
    "hint": "Đồ chơi bằng giấy rất dễ bẹp và hỏng khi gặp nước.",
    "explanation": "Giữ đồ chơi giấy ở nơi khô ráo và không đè nặng giúp giữ sản phẩm đẹp lâu bền."
  },
  {
    "id": "G1_TECH_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp thuyền giấy và ôn tập học kì một",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi gấp chiếc thuyền giấy đơn giản, bước cuối cùng để hiện ra dáng chiếc thuyền là gì?",
    "options": [
      "Kéo nhẹ hai đầu nhọn sang hai bên để mở khoang thuyền ở giữa",
      "Gấp chiếc thuyền cuộn tròn thành quả bóng",
      "Dùng kéo cắt bỏ toàn bộ phần giữa hình",
      "Bôi kín hồ dán vào mặt đáy chiếc thuyền"
    ],
    "correctIndex": 0,
    "hint": "Chiếc thuyền cần mở rộng lòng ở giữa để đứng vững và nổi được.",
    "explanation": "Kéo nhẹ hai đỉnh ra hai phía giúp chiếc thuyền mở khoang nổi đẹp mắt."
  },
  {
    "id": "G1_TECH_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp thuyền giấy và ôn tập học kì một",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chiếc thuyền giấy thường được dùng để chơi trò chơi nào thú vị?",
    "options": [
      "Thả nổi nhẹ trên chậu nước nhỏ hoặc bày trang trí trên bàn",
      "Dùng làm cốc uống sữa nóng buổi sáng",
      "Dùng để hứng nước sôi từ ấm điện",
      "Dùng để đập xuống mặt bàn thi xem ai kêu to"
    ],
    "correctIndex": 0,
    "hint": "Ngoài đời thực, chiếc thuyền di chuyển ở đâu nhỉ?",
    "explanation": "Thuyền giấy nổi được trên mặt nước trong một lúc trước khi giấy ngấm nước mềm ra."
  },
  {
    "id": "G1_TECH_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp thuyền giấy và ôn tập học kì một",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi gấp máy bay giấy từ tờ giấy hình chữ nhật, hai cánh máy bay cần được gấp thế nào?",
    "options": [
      "Gấp đầu máy bay vuông vắn tù đầu",
      "Cả hai cánh đều bôi hồ dính kín lại với nhau",
      "Gấp cân đối bằng nhau ở cả hai bên",
      "Một bên cánh gấp thật to, một bên cắt bỏ hết"
    ],
    "correctIndex": 2,
    "hint": "Cánh cân đối thì máy bay mới bay thẳng được nhé.",
    "explanation": "Hai cánh bằng nhau giúp máy bay giấy giữ thăng bằng và lướt nhẹ trong không khí."
  },
  {
    "id": "G1_TECH_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp thuyền giấy và ôn tập học kì một",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi chơi phóng máy bay giấy cùng bạn, em cần nhớ quy tắc an toàn nào?",
    "options": [
      "Chạy chen lấn giữa lối đi trong lớp để nhặt máy bay",
      "Không phóng thẳng về phía mắt hoặc mặt của bạn bè",
      "Phóng máy bay lên sát bóng đèn đang sáng",
      "Phóng thật mạnh sát mặt các bạn đang ngồi học"
    ],
    "correctIndex": 1,
    "hint": "Mũi máy bay giấy vẫn nhọn và có thể làm bạn đau mắt đấy.",
    "explanation": "Chỉ chơi ở chỗ thoáng rộng và không hướng mũi máy bay vào người khác để luôn an toàn."
  },
  {
    "id": "G1_TECH_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp thuyền giấy và ôn tập học kì một",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu em thả thuyền giấy xuống nước lâu, điều gì sẽ xảy ra với chiếc thuyền?",
    "options": [
      "Thuyền càng lúc càng cứng và sáng bóng hơn",
      "Thuyền biến thành chiếc thuyền gỗ thật sự",
      "Thuyền tự gấp thành chiếc máy bay rồi bay lên",
      "Giấy thấm nước dần nên thuyền mềm nhũn và chìm xuống"
    ],
    "correctIndex": 3,
    "hint": "Tờ giấy gặp nước lâu sẽ như thế nào em nhỉ?",
    "explanation": "Giấy hút nước dần nên chiếc thuyền giấy chỉ nổi được một thời gian ngắn rồi mềm rã."
  },
  {
    "id": "G1_TECH_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp thuyền giấy và ôn tập học kì một",
    "category": "application",
    "difficulty": "medium",
    "question": "Sau khi vớt chiếc thuyền giấy ướt khỏi chậu nước và không chơi nữa, em nên làm gì?",
    "options": [
      "Vứt ngay xuống giữa lối đi trơn trượt",
      "Nhét thuyền ướt vào trong hộp bút sáp màu",
      "Để mặc thuyền ướt trên mặt quyển sách tiếng Việt",
      "Vứt gọn vào thùng rác để không làm ướt bẩn bàn ghế"
    ],
    "correctIndex": 3,
    "hint": "Giấy ướt để lung tung dễ làm bẩn sàn nhà và hỏng sách vở.",
    "explanation": "Thu dọn ngay giấy ướt vào thùng rác giúp giữ khu vực vui chơi khô ráo, sạch sẽ."
  },
  {
    "id": "G1_TECH_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp thuyền giấy và ôn tập học kì một",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong học kì một, em đã học những kỹ năng thủ công chính nào với giấy màu?",
    "options": [
      "Nấu ăn trên bếp gas và dùng dao thái rau",
      "Làm quen dụng cụ, xé dán hình cơ bản và gấp giấy đơn giản",
      "Sửa chữa ổ cắm điện và bóng đèn trong nhà",
      "Lái xe đạp điện ra đường lớn một mình"
    ],
    "correctIndex": 1,
    "hint": "Hãy nhớ lại các bài học từ giấy màu, cây kéo, xé dán đến thuyền giấy nhé.",
    "explanation": "Học kì một trang bị kỹ năng dùng dụng cụ an toàn, xé dán tranh đẹp và gấp đồ chơi cơ bản."
  },
  {
    "id": "G1_TECH_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp thuyền giấy và ôn tập học kì một",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi ghép một bức tranh có cả thuyền giấy gấp nổi, mặt nước xanh và ông mặt trời, đó là sự kết hợp của kỹ năng nào?",
    "options": [
      "Chỉ dùng mỗi kỹ năng lau bàn sạch sẽ",
      "Chỉ dùng kỹ năng cất cặp theo thời khóa biểu",
      "Kết hợp kỹ năng gấp giấy và xé dán trang trí nền",
      "Chỉ sử dụng kỹ năng đo thước kẻ thẳng"
    ],
    "correctIndex": 2,
    "hint": "Con thuyền được gấp nổi còn nền biển và mặt trời được tạo bằng cách nào?",
    "explanation": "Phối hợp gấp giấy với xé dán nền tạo nên bức tranh nổi 3D vô cùng sáng tạo và sinh động."
  },
  {
    "id": "G1_TECH_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp thuyền giấy và ôn tập học kì một",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhận xét nào đúng khi ôn lại quy tắc dùng kéo an toàn trong học kì một?",
    "options": [
      "Cầm kéo mở rộng vừa đi vừa nói chuyện với bạn",
      "Ngồi yên khi cắt, hướng lưỡi ra xa người và khép kéo khi cất",
      "Dùng kéo đầu tròn để cắt tóc búp bê và quần áo",
      "Ném kéo qua bàn để bạn mượn thật nhanh"
    ],
    "correctIndex": 1,
    "hint": "Hãy chọn câu nhắc nhở đúng nhất để mọi bạn nhỏ đều an toàn.",
    "explanation": "Ngồi đúng tư thế, hướng kéo xa người và cất gọn là ba nguyên tắc an toàn cốt lõi."
  },
  {
    "id": "G1_TECH_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Gấp thuyền giấy và ôn tập học kì một",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một bức tranh xé dán đẹp mắt cần đảm bảo những yếu tố nào?",
    "options": [
      "Để nguyên các mẩu giấy vụn bám khắp tranh",
      "Dán chồng tất cả các hình vào chung một góc",
      "Phết thật nhiều hồ dán chảy lem kín cả mặt tranh",
      "Màu sắc hài hòa, bố cục cân đối, dán phẳng và sạch sẽ"
    ],
    "correctIndex": 3,
    "hint": "Bức tranh sạch, phẳng và rõ hình ảnh luôn được cô giáo khen ngợi.",
    "explanation": "Sự kết hợp giữa màu sắc, bố cục cân đối và giữ gìn vệ sinh giúp sản phẩm thật nổi bật."
  },
  {
    "id": "G1_TECH_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết các đồ dùng học tập thiết yếu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các vật sau, vật nào là đồ dùng học tập quen thuộc của học sinh lớp một?",
    "options": [
      "Nồi cơm điện, chảo rán và vá múc canh",
      "Bút chì, cục tẩy, thước kẻ và quyển vở",
      "Chiếc gối ôm, chăn bông và màn ngủ",
      "Cái chổi quét nhà, xẻng rác và xô nước"
    ],
    "correctIndex": 1,
    "hint": "Mỗi sáng em thường bỏ những món đồ nào vào cặp mang tới trường?",
    "explanation": "Bút chì, tẩy, thước kẻ và vở là những đồ dùng thiết yếu giúp em học đọc, viết và làm toán."
  },
  {
    "id": "G1_TECH_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết các đồ dùng học tập thiết yếu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Công dụng chính của quyển sách giáo khoa là gì?",
    "options": [
      "Dùng để kê chân ghế bị khập khiễng",
      "Dùng làm thớt kê khi cắt giấy bằng kéo",
      "Cung cấp bài đọc, tranh minh họa và kiến thức học tập",
      "Dùng để che mưa thay cho chiếc ô"
    ],
    "correctIndex": 2,
    "hint": "Cô giáo luôn bảo em mở trang sách ra khi bắt đầu bài học mới.",
    "explanation": "Sách giáo khoa chứa kiến thức chuẩn giúp học sinh lớp một học tập mỗi ngày."
  },
  {
    "id": "G1_TECH_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết các đồ dùng học tập thiết yếu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi cần viết tập chữ hoặc làm bài toán trên lớp, em dùng vật nào?",
    "options": [
      "Chiếc kéo đầu tròn và lọ hồ dán",
      "Chiếc lược chải tóc và bàn chải răng",
      "Quyển vở ô ly và cây bút chì",
      "Chiếc thìa ăn cơm và cái bát nhỏ"
    ],
    "correctIndex": 2,
    "hint": "Trang giấy có sẵn các ô vuông nhỏ giúp em nắn nót từng con chữ.",
    "explanation": "Vở ô ly kết hợp với bút chì giúp học sinh lớp một rèn nét chữ đúng độ cao, độ rộng."
  },
  {
    "id": "G1_TECH_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết các đồ dùng học tập thiết yếu",
    "category": "application",
    "difficulty": "easy",
    "question": "Bảng con và viên phấn dùng để làm gì trong giờ học?",
    "options": [
      "Tô màu tranh xé dán thay cho bút sáp",
      "Viết nhanh chữ hoặc phép tính để cô giáo kiểm tra",
      "Đo độ dài cạnh bàn học thay cho thước",
      "Bọc bên ngoài quyển sách để tránh rách"
    ],
    "correctIndex": 1,
    "hint": "Em thường giơ vật hình chữ nhật màu đen lên sau khi làm xong một phép tính ngắn.",
    "explanation": "Bảng con giúp học sinh luyện viết chữ, tính nhẩm nhanh và sửa lỗi tức thì ngay trên lớp."
  },
  {
    "id": "G1_TECH_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết các đồ dùng học tập thiết yếu",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu em bị viết sai một chữ số bằng bút chì trong vở, em cần dùng đồ dùng nào?",
    "options": [
      "Gọt bút chì nhỏ",
      "Thước kẻ nhựa",
      "Hộp bút sáp màu",
      "Cục tẩy sạch"
    ],
    "correctIndex": 3,
    "hint": "Vật mềm nhỏ nào giúp xóa đi nét chì trên giấy?",
    "explanation": "Cục tẩy xóa nhẹ nhàng nét bút chì sai để em viết lại ngay ngắn hơn."
  },
  {
    "id": "G1_TECH_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết các đồ dùng học tập thiết yếu",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao mỗi đồ dùng học tập đều cần được giữ gìn cẩn thận?",
    "options": [
      "Để dùng được lâu bền, học tốt và tiết kiệm tiền cho bố mẹ",
      "Để không bao giờ phải mang sách vở tới lớp",
      "Để đồ dùng tự biến thành đồ chơi mới",
      "Để có thể đem đi đổi lấy kẹo bánh"
    ],
    "correctIndex": 0,
    "hint": "Khi bút chì không gãy và vở không rách, ai sẽ vui nhất nhỉ?",
    "explanation": "Giữ gìn đồ dùng học tập thể hiện tính gọn gàng, biết trân trọng công sức của bố mẹ."
  },
  {
    "id": "G1_TECH_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết các đồ dùng học tập thiết yếu",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Khi em nhặt được một chiếc bút chì đẹp rơi ở hành lang trường không rõ của ai, em nên làm gì?",
    "options": [
      "Đem nộp cho cô giáo để tìm trả lại cho bạn bị mất",
      "Vứt ra ngoài sân cỏ cho khỏi vướng chân",
      "Bẻ gãy làm đôi rồi ném vào thùng rác",
      "Giấu nhanh vào cặp mang về nhà dùng riêng"
    ],
    "correctIndex": 0,
    "hint": "Nếu em bị mất bút chì, em có mong người nhặt được trả lại không?",
    "explanation": "Trả lại đồ nhặt được là việc làm trung thực và biết giúp đỡ bạn bè."
  },
  {
    "id": "G1_TECH_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết các đồ dùng học tập thiết yếu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu so sánh hộp bút và cái cặp sách, công dụng khác nhau của chúng là gì?",
    "options": [
      "Hộp bút to hơn cặp sách và dùng để đựng áo mưa",
      "Hộp bút dùng để viết chữ, còn cặp sách dùng để tẩy chì",
      "Hộp bút đựng các đồ nhỏ như bút, tẩy; cặp sách đựng cả sách, vở và hộp bút",
      "Cặp sách chỉ để đựng nước uống khi đi chơi"
    ],
    "correctIndex": 2,
    "hint": "Vật nào lớn hơn và đeo ở sau lưng khi em đến trường?",
    "explanation": "Phân biệt đúng công dụng giúp em sắp xếp đồ nhỏ trong hộp bút và sách vở lớn trong cặp."
  },
  {
    "id": "G1_TECH_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết các đồ dùng học tập thiết yếu",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhóm đồ dùng nào sau đây chỉ toàn là đồ dùng học tập?",
    "options": [
      "Bút chì, con dao, cái cốc, thước kẻ",
      "Vở tập viết, cái bát, khăn mặt, cái chảo",
      "Bút chì, thước kẻ, tẩy, bảng con",
      "Sách toán, hộp sữa, quả bóng, dép lê"
    ],
    "correctIndex": 2,
    "hint": "Hãy chọn nhóm mà tất cả các món đồ đều mang vào lớp để học.",
    "explanation": "Bút chì, thước kẻ, tẩy và bảng con đều là những đồ dùng học tập quen thuộc của bé."
  },
  {
    "id": "G1_TECH_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Nhận biết các đồ dùng học tập thiết yếu",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đồ dùng học tập nào giúp em đựng vừa gọn chiếc bảng con, sách và hộp bút khi đi học?",
    "options": [
      "Chiếc cặp sách học sinh",
      "Chiếc hộp nhựa đựng đồ chơi lắp ghép",
      "Chiếc mũ giấy gấp trong giờ thủ công",
      "Chiếc túi giấy nhỏ đựng đồ ăn sáng"
    ],
    "correctIndex": 0,
    "hint": "Vật nào có hai quai đeo mềm giúp em mang sách vở nhẹ nhàng tới trường?",
    "explanation": "Cặp sách bảo vệ toàn bộ sách vở, dụng cụ gọn gàng và phân đều trọng lượng trên vai."
  },
  {
    "id": "G1_TECH_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bọc sách vở và giữ trang giấy phẳng đẹp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Việc bọc bìa nhựa hoặc giấy bọc bên ngoài sách vở có tác dụng gì?",
    "options": [
      "Giúp quyển sách nặng hơn để khó mang đi",
      "Giúp em không cần mở sách ra để đọc bài",
      "Bảo vệ bìa sách vở không bị rách, quăn mép và bẩn",
      "Làm quyển sách biến thành quyển truyện tranh"
    ],
    "correctIndex": 2,
    "hint": "Chiếc áo khoác bảo vệ em thì tờ giấy bọc bảo vệ quyển sách đấy.",
    "explanation": "Bọc sách vở giữ cho bìa sách luôn mới, sạch đẹp suốt cả năm học."
  },
  {
    "id": "G1_TECH_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bọc sách vở và giữ trang giấy phẳng đẹp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chiếc nhãn vở dán ở góc ngoài quyển sách, quyển vở dùng để làm gì?",
    "options": [
      "Ghi rõ tên em, lớp học và tên môn để không nhầm lẫn",
      "Trang trí thay cho bìa truyện tranh",
      "Làm dấu chỗ để xé bỏ trang giấy",
      "Che kín hết tên của quyển sách giáo khoa"
    ],
    "correctIndex": 0,
    "hint": "Nếu cả lớp đều dùng cùng một bộ sách giống nhau, làm sao nhận ra sách của em?",
    "explanation": "Nhãn vở ghi thông tin rõ ràng giúp phân biệt nhanh môn học và dễ trả lại nếu thất lạc."
  },
  {
    "id": "G1_TECH_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bọc sách vở và giữ trang giấy phẳng đẹp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi mở lật từng trang sách giáo khoa, em nên lật thế nào cho đúng?",
    "options": [
      "Dùng tay sạch lật nhẹ ở góc trên hoặc mép ngoài trang sách",
      "Liếm nước bọt vào đầu ngón tay rồi bấu mạnh trang giấy",
      "Cầm cả chục trang giật mạnh sang bên trái",
      "Gấp ngược gáy sách cong hẳn ra phía sau"
    ],
    "correctIndex": 0,
    "hint": "Lật nhẹ nhàng như chạm vào cánh hoa sẽ giúp giấy không bao giờ rách.",
    "explanation": "Lật nhẹ bằng tay khô sạch giữ cho mép trang sách thẳng phẳng và gáy sách bền lâu."
  },
  {
    "id": "G1_TECH_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bọc sách vở và giữ trang giấy phẳng đẹp",
    "category": "application",
    "difficulty": "easy",
    "question": "Muốn đánh dấu trang sách đang đọc dở để hôm sau học tiếp, em nên làm gì?",
    "options": [
      "Kẹp một chiếc thẻ đánh dấu trang hoặc sợi ruy băng mảnh",
      "Gấp quăn góc trang giấy thật chặt nhiều lần",
      "Lấy bút sáp màu đỏ gạch chéo kín trang sách",
      "Xé rách một mẩu nhỏ ở mép trên trang sách"
    ],
    "correctIndex": 0,
    "hint": "Vật mỏng nhẹ kẹp vào giữa trang sách vừa đẹp vừa không làm hỏng giấy.",
    "explanation": "Dùng thẻ đánh dấu giữ trang sách luôn phẳng đẹp, không bị nhàu nát hay mất dấu."
  },
  {
    "id": "G1_TECH_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bọc sách vở và giữ trang giấy phẳng đẹp",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi học bài ở nhà, vì sao em không nên vừa ăn cơm hay uống sữa vừa mở sách vở?",
    "options": [
      "Vì thức ăn và nước dễ rơi đổ làm bẩn, mốc và hỏng trang sách",
      "Vì đồ ăn sẽ bị đổi màu theo màu chữ",
      "Vì bút chì sẽ không chịu viết lên giấy",
      "Vì quyển sách sẽ tự đóng chặt lại không mở được"
    ],
    "correctIndex": 0,
    "hint": "Một giọt canh hay sữa đổ lên trang giấy sẽ rất khó làm sạch đấy.",
    "explanation": "Giữ khu vực học tách rời đồ ăn uống giúp sách vở luôn sạch thơm và an toàn vệ sinh."
  },
  {
    "id": "G1_TECH_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bọc sách vở và giữ trang giấy phẳng đẹp",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu không may làm rách nhẹ một mép trang vở, em nên xử lý thế nào?",
    "options": [
      "Phết một lớp hồ nước thật dày rồi gấp đóng vở",
      "Mặc kệ để trang giấy càng ngày càng rách to",
      "Nhờ bố mẹ hoặc tự dán gọn bằng một mẩu băng dính trong",
      "Xé luôn cả tờ giấy đó ném vào sọt rác"
    ],
    "correctIndex": 2,
    "hint": "Sửa sớm ngay vết rách nhỏ sẽ cứu được cả trang vở đấy bé.",
    "explanation": "Dán nhẹ băng dính trong mặt sau giúp trang sách liền lại gọn gàng và đọc rõ chữ."
  },
  {
    "id": "G1_TECH_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bọc sách vở và giữ trang giấy phẳng đẹp",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Khi đóng vở lại để cất vào cặp, em cần kiểm tra điều gì ở các góc giấy?",
    "options": [
      "Kẹp thật nhiều bút sáp dày vào giữa trang vở",
      "Vuốt phẳng các mép giấy, không để góc vở bị gập cong",
      "Cất vở khi mặt giấy vẫn còn ướt hồ dán",
      "Bẻ ngược bốn góc vở lên cho dễ nắm lấy"
    ],
    "correctIndex": 1,
    "hint": "Nếu cứ kẹp đồ dày cứng vào giữa, gáy vở sẽ bị bung nhanh lắm.",
    "explanation": "Vuốt phẳng mép giấy trước khi cất giữ cho sách vở luôn ngay ngắn, không quăn góc."
  },
  {
    "id": "G1_TECH_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bọc sách vở và giữ trang giấy phẳng đẹp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao em không nên vẽ nguệch ngoạc hay tô màu lên các trang chữ của sách giáo khoa?",
    "options": [
      "Vì bút sáp sẽ tự rách khi chạm vào chữ in",
      "Vì trang sách sẽ tự bong rơi ra khỏi gáy",
      "Vì vẽ lên sách sẽ làm mất điện cả lớp học",
      "Vì làm bẩn sách, che mất chữ khó đọc và không dùng lại được cho em khóa sau"
    ],
    "correctIndex": 3,
    "hint": "Nhiều bộ sách đẹp có thể tặng lại cho các em lớp dưới học tiếp đấy.",
    "explanation": "Giữ sách giáo khoa sạch sẽ giúp em dễ học bài và có thể chia sẻ lại cho người khác."
  },
  {
    "id": "G1_TECH_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bọc sách vở và giữ trang giấy phẳng đẹp",
    "category": "exam",
    "difficulty": "easy",
    "question": "Thói quen nào sau đây giúp quyển vở tập viết của em luôn phẳng đẹp như mới?",
    "options": [
      "Vò nhàu các trang sau cùng để làm máy bay giấy",
      "Lót tay sạch khi viết, không tì đè và không gấp ngược vở",
      "Chống khuỷu tay ướt lên giữa trang vở đang mở",
      "Bẻ gập ngược bìa vở ra sau rồi kê bút lên viết"
    ],
    "correctIndex": 1,
    "hint": "Hãy giữ gìn quyển vở như một người bạn thân thiết của em.",
    "explanation": "Thói quen giữ sạch, mở phẳng và không gấp ngược giúp vở bền và chữ viết ngay ngắn."
  },
  {
    "id": "G1_TECH_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bọc sách vở và giữ trang giấy phẳng đẹp",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nên bảo quản sách vở ở nơi nào trong nhà khi chưa dùng đến?",
    "options": [
      "Để lung tung dưới sàn nhà ngay lối mọi người đi",
      "Xếp chồng sát cạnh bếp gas đang nấu ăn",
      "Để ngay sát vòi nước trong nhà tắm ẩm ướt",
      "Xếp gọn gàng trên giá sách hoặc góc bàn học khô ráo"
    ],
    "correctIndex": 3,
    "hint": "Giấy rất sợ ẩm ướt, bụi bẩn và sức nóng đấy bé.",
    "explanation": "Nơi khô ráo, thoáng mát trên giá sách giúp sách vở không bị ẩm mốc hay nhàu rách."
  },
  {
    "id": "G1_TECH_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Sử dụng và giữ gìn bút chì đúng cách",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi dùng bút chì để tập viết, em nên cầm bút bằng mấy ngón tay?",
    "options": [
      "Dùng hai bàn tay cùng nắm chặt một thân bút",
      "Hai ngón tay đặt ở tít cuối đuôi bút",
      "Ba ngón tay của tay thuận: ngón cái, ngón trỏ và ngón giữa",
      "Cả năm ngón tay nắm chặt như cầm gậy"
    ],
    "correctIndex": 2,
    "hint": "Hai ngón giữ nhẹ phía trên và ngón giữa đỡ ở phía dưới thân bút nhé.",
    "explanation": "Cầm bút bằng ba ngón giúp em viết nhẹ nhàng, chữ đẹp và không bị mỏi tay."
  },
  {
    "id": "G1_TECH_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Sử dụng và giữ gìn bút chì đúng cách",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điều gì dễ xảy ra nhất khi em làm rơi cây bút chì xuống nền gạch cứng nhiều lần?",
    "options": [
      "Thân gỗ bút chì biến thành nhựa mềm",
      "Đầu bút chì tự động chuyển thành bút mực",
      "Ruột chì bên trong bị gãy vụn, gọt rất hay gãy ngòi",
      "Cây bút chì tự động dài thêm ra"
    ],
    "correctIndex": 2,
    "hint": "Ruột bút chì bên trong rất giòn dù được bao quanh bằng gỗ.",
    "explanation": "Va đập mạnh làm gãy đoạn ruột chì bên trong nên khi viết hoặc gọt ngòi sẽ liên tục rơi ra."
  },
  {
    "id": "G1_TECH_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Sử dụng và giữ gìn bút chì đúng cách",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi đầu bút chì viết đã bị cùn to và mờ nét, em cần làm gì?",
    "options": [
      "Ấn thật mạnh tay xuống vở để chữ đậm hơn",
      "Gọt lại đầu bút cho nhọn vừa phải rồi tiếp tục viết",
      "Dùng răng cắn lớp gỗ xung quanh đầu bút",
      "Ném ngay cây bút đó đi để lấy cây mới"
    ],
    "correctIndex": 1,
    "hint": "Dụng cụ nhỏ nào luôn đi kèm với bút chì trong hộp bút?",
    "explanation": "Gọt bút chì vừa phải giúp nét chữ thanh gọn, rõ ràng và không làm rách trang vở."
  },
  {
    "id": "G1_TECH_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Sử dụng và giữ gìn bút chì đúng cách",
    "category": "application",
    "difficulty": "easy",
    "question": "Vì sao em không nên gọt ngòi bút chì quá nhọn và quá dài?",
    "options": [
      "Vì không thể đặt bút vừa trong hộp bút",
      "Vì đầu ngòi rất dễ gãy khi viết và có thể gây xước tay",
      "Vì bút chì sẽ không thể tẩy sạch được",
      "Vì chữ viết sẽ tự động biến thành màu xanh"
    ],
    "correctIndex": 1,
    "hint": "Mũi chì mảnh dài như cây kim thì vừa đặt xuống vở đã gãy 'tách' ngay đấy.",
    "explanation": "Độ dài ngòi vừa phải vừa bền chắc khi viết vừa an toàn cho tay em và bạn bè."
  },
  {
    "id": "G1_TECH_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Sử dụng và giữ gìn bút chì đúng cách",
    "category": "application",
    "difficulty": "medium",
    "question": "Thói quen nào sau đây giúp giữ vệ sinh và bảo vệ sức khỏe khi dùng bút chì?",
    "options": [
      "Cầm bút chì vẽ đầy lên cánh tay và bàn tay",
      "Bỏ bút chì chung vào túi đựng bánh ăn sáng",
      "Không ngậm hay cắn phần đuôi bút chì vào miệng",
      "Thỉnh thoảng ngậm đầu bút chì khi đang suy nghĩ"
    ],
    "correctIndex": 2,
    "hint": "Đuôi bút chì dính rất nhiều bụi bẩn từ bàn học và tay cầm đấy.",
    "explanation": "Không cho bút chì vào miệng giúp tránh bụi bẩn, vi khuẩn và mảnh sơn gỗ đi vào cơ thể."
  },
  {
    "id": "G1_TECH_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Sử dụng và giữ gìn bút chì đúng cách",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi em viết xong bài và đứng dậy ra chơi, em nên đặt cây bút chì ở đâu?",
    "options": [
      "Kẹp dọc giữa khe ghế ngồi của mình",
      "Cất vào hộp bút hoặc đặt gọn vào rãnh bút trên bàn học",
      "Đặt xuống sàn nhà gần chân ghế bạn",
      "Đặt chênh vênh sát mép bàn dễ bị rơi xuống đất"
    ],
    "correctIndex": 1,
    "hint": "Để sát mép bàn, chỉ một cái va nhẹ là bút rơi gãy ruột ngay.",
    "explanation": "Cất bút vào hộp hoặc rãnh bàn tránh rơi gãy ngòi và không bị thất lạc."
  },
  {
    "id": "G1_TECH_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Sử dụng và giữ gìn bút chì đúng cách",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Nếu em có một cây bút chì đã gọt khá ngắn nhưng vẫn còn viết tốt, em nên làm gì?",
    "options": [
      "Giữ lại dùng tiếp đến khi không còn cầm vừa tay hoặc làm bút phụ",
      "Đem bẻ gãy làm đôi rồi ném ra sân",
      "Lấy kéo cắt bỏ hết phần ruột chì còn lại",
      "Vứt ngay vào thùng rác vì trông không đẹp bằng bút mới"
    ],
    "correctIndex": 0,
    "hint": "Bút chì ngắn vẫn viết được nhiều trang vở lắm đấy bé.",
    "explanation": "Dùng hết cây bút chì trước khi đổi mới là cách tiết kiệm và bảo vệ cây xanh vì gỗ làm thân bút."
  },
  {
    "id": "G1_TECH_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Sử dụng và giữ gìn bút chì đúng cách",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đang viết mà phát hiện bạn ngồi cạnh quên bút chì, em nên làm gì?",
    "options": [
      "Bảo bạn lấy bút sáp đỏ viết thay bài tập viết",
      "Cười chê bạn rồi giấu kín hết bút của mình",
      "Bẻ đôi cây bút duy nhất đang dùng cho bạn một nửa",
      "Vui vẻ cho bạn mượn cây bút chì dự phòng trong hộp bút của em"
    ],
    "correctIndex": 3,
    "hint": "Vì thế mà trong hộp bút mình nên chuẩn bị sẵn hai cây bút chì đã gọt nhé.",
    "explanation": "Chuẩn bị thêm bút dự phòng vừa giúp bản thân không bị gián đoạn vừa sẵn sàng chia sẻ với bạn."
  },
  {
    "id": "G1_TECH_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Sử dụng và giữ gìn bút chì đúng cách",
    "category": "exam",
    "difficulty": "easy",
    "question": "Câu nào dưới đây nói đúng cách giữ gìn bút chì bền đẹp?",
    "options": [
      "Cứ dùng được vài ngày lại gọt ngắn đi một nửa",
      "Gõ mạnh đầu bút chì xuống mặt bàn theo nhịp nhạc",
      "Gọt nhọn vừa phải, tránh làm rơi và cất gọn vào hộp bút",
      "Dùng bút chì khoét lỗ trên cục tẩy và mặt bàn"
    ],
    "correctIndex": 2,
    "hint": "Nâng niu cây bút nhỏ giúp em có nét chữ đều đẹp mỗi ngày.",
    "explanation": "Thao tác nhẹ nhàng, gọt vừa phải và cất đúng chỗ giúp bút chì sử dụng được lâu bền."
  },
  {
    "id": "G1_TECH_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Sử dụng và giữ gìn bút chì đúng cách",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong giờ học, bút chì của em vô tình lăn xuống gầm bàn. Em nên làm gì?",
    "options": [
      "Cúi nhặt ngay đặt lại vào hộp, cẩn thận không chạm đầu vào cạnh bàn",
      "Vội cúi thật mạnh làm đầu đập vào gầm bàn",
      "Mặc kệ cho bạn ngồi sau đá lăn đi nơi khác",
      "Rút ngay một cây bút mới và bỏ quên cây cũ luôn"
    ],
    "correctIndex": 0,
    "hint": "Ngẩng lên chậm rãi và giữ an toàn khi cúi nhặt đồ nhé.",
    "explanation": "Nhặt ngay bút bị rơi tránh mất đồ và hạn chế việc bị dẫm gãy ruột chì trên sàn."
  },
  {
    "id": "G1_TECH_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng cục tẩy sạch sẽ và tiết kiệm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cục tẩy (gôm) có công dụng gì trong bộ đồ dùng học tập?",
    "options": [
      "Cắt rời các mảnh giấy thủ công màu",
      "Xóa sạch các nét bút chì viết sai hoặc vẽ thừa trên giấy",
      "Gọt nhọn đầu chiếc bút chì gỗ",
      "Dán chặt hai tờ giấy lại với nhau"
    ],
    "correctIndex": 1,
    "hint": "Khi em viết nhầm một chữ bằng bút chì, em sẽ tìm ngay đến món đồ nhỏ mềm nào?",
    "explanation": "Cục tẩy mềm giúp hút và xóa sạch nét bút chì mà không làm hư hại trang vở."
  },
  {
    "id": "G1_TECH_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng cục tẩy sạch sẽ và tiết kiệm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi tẩy một chữ viết sai trong vở, em nên di chuyển cục tẩy như thế nào?",
    "options": [
      "Chà mạnh qua lại thật nhanh bằng cả sức cánh tay",
      "Một tay giữ phẳng trang giấy, tay kia tẩy nhẹ nhàng theo một chiều",
      "Ấn thật mạnh góc nhọn tẩy xoay tròn tại một chỗ",
      "Dùng nước nhỏ lên giấy rồi mới lấy tẩy chà"
    ],
    "correctIndex": 1,
    "hint": "Nếu không giữ chặt trang giấy, trang vở dễ bị nhăn rách lắm đấy.",
    "explanation": "Giữ giấy phẳng và tẩy nhẹ tay giúp xóa sạch nét chì mà mặt giấy vẫn nguyên vẹn."
  },
  {
    "id": "G1_TECH_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng cục tẩy sạch sẽ và tiết kiệm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sau khi tẩy xong, trên trang vở thường xuất hiện những gì?",
    "options": [
      "Những mẩu vụn tẩy nhỏ li ti",
      "Những vạch chia số giống thước kẻ",
      "Những mảnh gỗ vụn của bút chì",
      "Những giọt nước màu xanh dương"
    ],
    "correctIndex": 0,
    "hint": "Đừng thổi vụn tẩy tung tóe sang mặt bạn ngồi cạnh nhé.",
    "explanation": "Vụn tẩy cần được gom gọn bỏ đúng nơi quy định để trang vở và bàn học luôn sạch đẹp."
  },
  {
    "id": "G1_TECH_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng cục tẩy sạch sẽ và tiết kiệm",
    "category": "application",
    "difficulty": "easy",
    "question": "Cách dọn vụn tẩy nào trên trang vở là lịch sự và sạch sẽ nhất?",
    "options": [
      "Dùng tay dính vụn tẩy chùi vào áo đồng phục",
      "Gom nhẹ vụn tẩy vào góc bàn hoặc tờ giấy nháp rồi bỏ vào thùng rác",
      "Gạt hết vụn tẩy rơi xuống mặt ghế của bạn bên cạnh",
      "Hít hơi thật sâu rồi thổi mạnh vụn tẩy bay khắp lớp"
    ],
    "correctIndex": 1,
    "hint": "Gom lại một chỗ rồi đem bỏ rác luôn là cách gọn gàng nhất.",
    "explanation": "Gom vụn tẩy đúng cách giữ vở không bị lem bẩn và không làm phiền các bạn xung quanh."
  },
  {
    "id": "G1_TECH_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng cục tẩy sạch sẽ và tiết kiệm",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao em không nên dùng ngòi bút chì đâm lỗ hoặc lấy thước cắt vụn cục tẩy?",
    "options": [
      "Vì cục tẩy sẽ tự nhảy ra khỏi mặt bàn học",
      "Vì thước kẻ sẽ biến mất các vạch chia số",
      "Vì nét bút chì không còn tẩy được bằng nước",
      "Vì làm hỏng cục tẩy, mất vệ sinh và gây lãng phí đồ dùng"
    ],
    "correctIndex": 3,
    "hint": "Cục tẩy mềm mịn giúp em sửa lỗi sạch đẹp nên cần giữ nguyên vẹn nhé.",
    "explanation": "Chơi nghịch cắt xé tẩy làm giảm nhanh tuổi thọ đồ dùng và rải rác vụn bẩn khắp bàn."
  },
  {
    "id": "G1_TECH_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng cục tẩy sạch sẽ và tiết kiệm",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi chiếc tẩy bị bám một lớp màu chì đen xám ở đầu tẩy, em nên làm gì?",
    "options": [
      "Cắt bỏ cả một nửa cục tẩy ném vào sọt rác",
      "Tiếp tục dùng đầu đen đó chà thật mạnh lên trang vở mới",
      "Quẹt nhẹ đầu tẩy lên tờ giấy nháp sạch để bay bớt vết chì đen",
      "Đem ngâm cục tẩy vào chậu xà phòng nóng cả đêm"
    ],
    "correctIndex": 2,
    "hint": "Làm sạch đầu tẩy bằng một tờ giấy nháp là nhanh nhất đấy.",
    "explanation": "Chà nhẹ lên giấy nháp loại bỏ vết chì bám trên tẩy, tránh làm lem đen sang trang vở trắng."
  },
  {
    "id": "G1_TECH_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng cục tẩy sạch sẽ và tiết kiệm",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Em có nên giữ lại lớp giấy bọc nhỏ ở bên ngoài cục tẩy không?",
    "options": [
      "Không, nên xé nát ngay từ lúc mới mua về",
      "Có, vì giúp tay cầm sạch sẽ và giữ cục tẩy đỡ bám bụi bẩn",
      "Không, nên bóc ra vứt xuống dưới gầm bàn",
      "Không, nên thay bằng một lớp hồ dán ẩm"
    ],
    "correctIndex": 1,
    "hint": "Lớp áo giấy nhỏ ôm quanh cục tẩy trông rất gọn phải không nào?",
    "explanation": "Vỏ bọc giấy giúp cách ly tay và bụi bẩn trong hộp bút, giữ tẩy luôn sạch đẹp."
  },
  {
    "id": "G1_TECH_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng cục tẩy sạch sẽ và tiết kiệm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu em lỡ tẩy quá mạnh làm mặt giấy bị sờn mỏng dần, em nên làm gì?",
    "options": [
      "Tiếp tục tẩy thêm thật mạnh cho rách thủng hẳn lỗ",
      "Phết một lớp hồ nước dày kín chỗ vừa tẩy",
      "Xé rách cả tờ giấy đó ra khỏi giữa quyển vở",
      "Dừng lại ngay, đổi sang viết lại nhẹ tay bằng bút chì và lần sau tẩy thật nhẹ"
    ],
    "correctIndex": 3,
    "hint": "Nhẹ nhàng với trang giấy sẽ giúp giấy giữ được độ bền đẹp.",
    "explanation": "Dừng kịp lúc tránh làm rách lỗ giấy, đồng thời rút kinh nghiệm viết và tẩy đều tay hơn."
  },
  {
    "id": "G1_TECH_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng cục tẩy sạch sẽ và tiết kiệm",
    "category": "exam",
    "difficulty": "easy",
    "question": "Hành động nào sau đây là không đúng khi sử dụng cục tẩy?",
    "options": [
      "Gom vụn tẩy bỏ vào sọt rác sau khi dùng",
      "Cắn hoặc nhai vụn tẩy vào trong miệng",
      "Tẩy nhẹ tay để giữ trang vở không rách",
      "Cất tẩy gọn vào ngăn nhỏ trong hộp bút"
    ],
    "correctIndex": 1,
    "hint": "Cục tẩy làm từ cao su hoặc nhựa mềm, tuyệt đối không cho vào miệng.",
    "explanation": "Cục tẩy chứa chất không ăn được và bám bụi chì, rất có hại nếu đưa lên miệng."
  },
  {
    "id": "G1_TECH_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng cục tẩy sạch sẽ và tiết kiệm",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một cục tẩy mới bị bạn bẻ đôi thành hai phần nhỏ vẫn dùng được không?",
    "options": [
      "Chỉ dùng được để vẽ đường thẳng thay thước",
      "Sẽ tự làm rách mọi trang vở khi chạm vào",
      "Vẫn dùng tẩy sạch bình thường, nhưng không nên cố tình bẻ vụn",
      "Hoàn toàn không thể tẩy được nữa"
    ],
    "correctIndex": 2,
    "hint": "Mỗi mẩu tẩy nhỏ còn sạch đều rất hữu ích để xóa nét chì.",
    "explanation": "Mảnh tẩy vẫn dùng tốt để tiết kiệm, song em cần giữ tẩy nguyên vẹn để cầm dễ dàng hơn."
  },
  {
    "id": "G1_TECH_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng gọt bút chì an toàn và giữ vệ sinh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bên trong chiếc gọt bút chì có bộ phận nào cần đặc biệt cẩn thận?",
    "options": [
      "Chiếc lưỡi dao kim loại nhỏ và sắc để gọt gỗ",
      "Lớp bìa nhựa dẻo in các con số",
      "Miếng cao su mềm dùng để xóa nét chì",
      "Một cục bông mềm thấm nước lau bảng"
    ],
    "correctIndex": 0,
    "hint": "Nhờ có bộ phận nào mà chiếc gọt cắt được lớp gỗ cứng quanh ruột chì nhỉ?",
    "explanation": "Lưỡi dao nhỏ trong gọt rất sắc để bào gỗ, vì vậy em tuyệt đối không thò tay vào."
  },
  {
    "id": "G1_TECH_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng gọt bút chì an toàn và giữ vệ sinh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chiếc gọt bút chì có hộp đựng vỏ vụn đi kèm mang lại tiện ích gì?",
    "options": [
      "Dùng làm cốc uống nước mát khi giờ ra chơi",
      "Làm hộp đựng keo dán và khăn lau tay",
      "Giúp bút chì tự động viết nhanh hơn gấp đôi",
      "Hứng gọn vụn gỗ và bụi chì để không rơi bừa ra bàn hay sàn"
    ],
    "correctIndex": 3,
    "hint": "Thay vì gọt rơi thẳng xuống đất, vỏ bút chì được giữ gọn ở đâu?",
    "explanation": "Hộp chứa vụn giúp em gọt bút ngay tại bàn sạch sẽ và dễ đổ rác đúng nơi."
  },
  {
    "id": "G1_TECH_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng gọt bút chì an toàn và giữ vệ sinh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thao tác nào đúng khi gọt bút chì bằng chiếc gọt nhỏ?",
    "options": [
      "Đưa đầu bút vào lỗ gọt và xoay đều nhẹ tay đến khi vừa nhọn",
      "Dùng sức đẩy thật mạnh khiến ruột chì gãy liên tục",
      "Cầm ngón tay út thò vào lỗ gọt để xoay thử",
      "Vừa đi chạy trong lớp vừa xoay gọt bút chì"
    ],
    "correctIndex": 0,
    "hint": "Nhẹ nhàng xoay theo một chiều để vỏ bút cuộn thành dải đều đẹp nhé.",
    "explanation": "Xoay nhẹ đều tay giúp đầu chì nhọn đẹp, không gãy ngòi và an toàn cho tay."
  },
  {
    "id": "G1_TECH_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng gọt bút chì an toàn và giữ vệ sinh",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi hộp đựng vụn của gọt bút chì đã đầy, em cần làm gì?",
    "options": [
      "Lấy tay móc hết vụn rồi rải lên hành lang",
      "Gõ thật mạnh hộp gọt lên mặt bàn của bạn",
      "Mở nắp đổ thẳng xuống gầm bàn cho nhanh",
      "Cầm ra thùng rác mở nắp đổ sạch vụn rồi đóng kín nắp lại"
    ],
    "correctIndex": 3,
    "hint": "Thùng rác lớp luôn là chỗ dành cho vụn gỗ và bụi chì nhé.",
    "explanation": "Đổ rác đúng chỗ giúp giữ hộp gọt hoạt động tốt và lớp học luôn sạch bong."
  },
  {
    "id": "G1_TECH_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng gọt bút chì an toàn và giữ vệ sinh",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu em chỉ có chiếc gọt bút chì loại nhỏ không có hộp hứng vụn, em nên gọt ở đâu?",
    "options": [
      "Đứng gọt ngay phía trên miệng thùng rác hoặc lót tờ giấy nháp dưới",
      "Gọt thẳng xuống ghế ngồi của bạn bàn bên",
      "Gọt ở giữa lối đi khi mọi người đang bước qua",
      "Gọt ngay trên mặt quyển vở tập viết đang mở"
    ],
    "correctIndex": 0,
    "hint": "Làm thế nào để không một mẩu vụn gỗ nào bay ra mặt bàn hay sàn?",
    "explanation": "Gọt trên thùng rác hoặc giấy nháp giúp dễ thu gom, tránh vương bụi chì lên sách vở."
  },
  {
    "id": "G1_TECH_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng gọt bút chì an toàn và giữ vệ sinh",
    "category": "application",
    "difficulty": "medium",
    "question": "Hành động nào sau đây tuyệt đối nguy hiểm với chiếc gọt bút chì?",
    "options": [
      "Nhờ bố mẹ hoặc cô giáo kiểm tra nếu gọt bị kẹt ngòi",
      "Tháo ốc lấy lưỡi dao nhỏ bên trong ra để chơi đùa",
      "Đóng nắp hộp chứa vụn thật chặt trước khi bỏ vào cặp",
      "Đổ vụn gỗ và bụi chì đúng vào thùng rác"
    ],
    "correctIndex": 1,
    "hint": "Lưỡi dao gọt rất nhỏ nhưng lại vô cùng sắc bén đấy.",
    "explanation": "Tháo rời lưỡi dao dễ làm đứt tay; khi có trục trặc em hãy nhờ người lớn hỗ trợ."
  },
  {
    "id": "G1_TECH_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng gọt bút chì an toàn và giữ vệ sinh",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Khi gọt bút chì xong mà thấy một mẩu ngòi chì gãy mắc kẹt trong lỗ gọt, em nên làm gì?",
    "options": [
      "Dùng lưỡi liếm vào lỗ gọt cho mẩu chì trôi ra",
      "Thò đầu ngón tay trỏ sâu vào lỗ gọt để móc ra",
      "Đập thật mạnh chiếc gọt xuống mặt đất cứng",
      "Lắc nhẹ hoặc nhờ người lớn dùng tăm gỗ đẩy nhẹ mẩu chì ra"
    ],
    "correctIndex": 3,
    "hint": "Ngón tay nhỏ của bé không nên chạm vào bên trong lỗ gọt có dao nhé.",
    "explanation": "Nhờ người lớn xử lý mẩu chì kẹt giúp em an toàn tuyệt đối và không làm hỏng gọt."
  },
  {
    "id": "G1_TECH_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng gọt bút chì an toàn và giữ vệ sinh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao em không nên dùng bút sáp màu để nhét vào gọt bút chì?",
    "options": [
      "Vì giấy màu thủ công sẽ không ăn hồ dán",
      "Vì sáp mềm bết dính sẽ làm nghẹt cứng lưỡi dao gọt bút chì",
      "Vì chiếc gọt sẽ đổi màu giống hệt bút sáp",
      "Vì bút sáp sẽ biến thành bút chì gỗ ngay"
    ],
    "correctIndex": 1,
    "hint": "Gọt bút chì chỉ phù hợp với thân gỗ cứng của bút chì thôi đấy.",
    "explanation": "Chất sáp bám chặt vào khe lưỡi dao làm gọt bị cùn, bẩn và không gọt sạch được bút chì nữa."
  },
  {
    "id": "G1_TECH_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng gọt bút chì an toàn và giữ vệ sinh",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khi mở hộp gọt bút chì không dùng nữa, em nên cất gọt ở đâu?",
    "options": [
      "Đóng kín nắp và đặt gọn trong hộp bút",
      "Bỏ chung với kẹo bánh trong túi ăn sáng",
      "Để lăn lóc ngay mép bàn học",
      "Để mở nắp nằm giữa sàn nhà trơn"
    ],
    "correctIndex": 0,
    "hint": "Đóng kín nắp giúp vụn chì còn sót không rơi bẩn ra cả hộp bút.",
    "explanation": "Bảo quản đúng trong hộp bút giữ gọt sạch sẽ, không lạc mất và an toàn khi lấy đồ."
  },
  {
    "id": "G1_TECH_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Dùng gọt bút chì an toàn và giữ vệ sinh",
    "category": "exam",
    "difficulty": "medium",
    "question": "Dấu hiệu nào cho thấy em nên nhờ bố mẹ thay cho một chiếc gọt bút chì mới?",
    "options": [
      "Màu sắc chiếc gọt giống màu hộp bút của bạn",
      "Trên vỏ gọt có dính một hạt vụn gỗ nhỏ",
      "Lưỡi gọt bị cùn, gỉ sét hoặc vỏ nhựa bị vỡ để lộ lưỡi dao",
      "Chiếc gọt đã dùng được đúng hai ngày học"
    ],
    "correctIndex": 2,
    "hint": "Chiếc gọt bị vỡ vỏ không còn che chắn an toàn cho bàn tay em nữa.",
    "explanation": "Vỏ nứt vỡ hoặc lưỡi gỉ sét đều không an toàn và làm gọt bút liên tục gãy ngòi."
  },
  {
    "id": "G1_TECH_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Giữ gìn thước kẻ, bảng con và khăn lau",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sau mỗi tiết học có sử dụng bảng con, em cần làm gì với mặt bảng?",
    "options": [
      "Rửa cả chiếc bảng gỗ vào chậu nước đầy",
      "Dùng bút chì gạch mạnh lên các dòng chữ phấn",
      "Dùng khăn lau hoặc mút xốp lau sạch chữ phấn trên bảng",
      "Để nguyên chữ phấn rồi cất thẳng vào giữa sách vở"
    ],
    "correctIndex": 2,
    "hint": "Nếu không lau bảng trước khi cất, bụi phấn sẽ dính đầy vào cặp sách đấy.",
    "explanation": "Lau sạch bảng con giúp bảng sẵn sàng cho tiết sau và giữ cặp sách không dính bụi phấn."
  },
  {
    "id": "G1_TECH_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Giữ gìn thước kẻ, bảng con và khăn lau",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồ vật nào dùng để lau sạch bảng con an toàn và gọn gàng nhất?",
    "options": [
      "Chiếc thước kẻ nhựa cứng có vạch số",
      "Tay áo đồng phục đang mặc trên người",
      "Trang giấy trắng xé từ quyển vở mới",
      "Khăn lau mềm hoặc miếng mút lau bảng hơi ẩm"
    ],
    "correctIndex": 3,
    "hint": "Em luôn mang theo miếng xốp nhỏ hoặc khăn nhỏ đi kèm bảng con đúng không?",
    "explanation": "Khăn lau bảng chuyên dụng lấy sạch bụi phấn nhanh chóng mà không làm bẩn quần áo."
  },
  {
    "id": "G1_TECH_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Giữ gìn thước kẻ, bảng con và khăn lau",
    "category": "theory",
    "difficulty": "easy",
    "question": "Viên phấn viết bảng sau khi dùng xong nên cất vào đâu?",
    "options": [
      "Cất gọn vào hộp đựng phấn nhỏ riêng biệt",
      "Ném qua lại với bạn như viên sỏi nhỏ",
      "Đặt lên trên ghế ngồi của mình để tiết sau lấy",
      "Thả rời trực tiếp vào đáy cặp lẫn với sách vở"
    ],
    "correctIndex": 0,
    "hint": "Phấn rất mềm và dễ vỡ vụn nếu va chạm mạnh đấy.",
    "explanation": "Hộp đựng phấn riêng giúp phấn không gãy vụn và không làm bụi trắng bám đầy sách vở."
  },
  {
    "id": "G1_TECH_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Giữ gìn thước kẻ, bảng con và khăn lau",
    "category": "application",
    "difficulty": "easy",
    "question": "Hành động nào sau đây dễ làm hỏng và xước mặt bảng con?",
    "options": [
      "Cất bảng gọn vào ngăn riêng trong cặp",
      "Dùng mút mềm lau dọc theo mặt bảng",
      "Dùng đầu nhọn kéo, thước hoặc vật cứng cào lên mặt bảng",
      "Viết phấn nhẹ nhàng theo đúng ô ly kẻ sẵn"
    ],
    "correctIndex": 2,
    "hint": "Mặt bảng phẳng mịn giúp nét phấn rõ đẹp khi cô giáo nhìn từ xa.",
    "explanation": "Cào vật cứng làm xước vĩnh viễn mặt bảng và xóa mờ các đường kẻ ô ly."
  },
  {
    "id": "G1_TECH_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Giữ gìn thước kẻ, bảng con và khăn lau",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi lỡ làm dính bụi phấn lên đầu ngón tay sau khi học bảng con, em nên làm gì?",
    "options": [
      "Dụi ngay bàn tay dính phấn lên mắt mình",
      "Dùng khăn ẩm lau sạch hoặc rửa tay bằng nước sạch",
      "Phủi tay thật mạnh ngay trước mặt bạn ngồi cạnh",
      "Chùi mạnh tay lên trang sách giáo khoa"
    ],
    "correctIndex": 1,
    "hint": "Bụi phấn bay vào mắt hay hít vào mũi đều rất khó chịu đấy bé.",
    "explanation": "Lau hoặc rửa tay sạch giúp giữ mắt, mũi an toàn và giữ trang sách vở không bị lem."
  },
  {
    "id": "G1_TECH_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Giữ gìn thước kẻ, bảng con và khăn lau",
    "category": "application",
    "difficulty": "medium",
    "question": "Đối với chiếc thước kẻ học sinh, việc làm nào giúp giữ thước luôn thẳng và rõ số?",
    "options": [
      "Không bẻ cong, không gõ mạnh và cất gọn trong túi hoặc hộp bút",
      "Quấn thước quanh chai nước lạnh khi trời nóng",
      "Dùng thước đập thật mạnh xuống bàn thi xem ai kêu to",
      "Dùng mũi kéo cào xước hết các con số trên thước"
    ],
    "correctIndex": 0,
    "hint": "Nếu vạch số bị mờ hết, em sẽ không đo được độ dài nữa đâu.",
    "explanation": "Sử dụng nhẹ nhàng giúp cạnh thước luôn thẳng đều và vạch chia số rõ ràng suốt năm học."
  },
  {
    "id": "G1_TECH_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Giữ gìn thước kẻ, bảng con và khăn lau",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Khi em giơ bảng con cho cô giáo xem bài, em nên cầm bảng bằng cách nào?",
    "options": [
      "Úp ngược mặt chữ phấn vào ngực mình",
      "Cầm chênh vênh một góc nhỏ lắc thật mạnh qua lại",
      "Cầm chắc hai bên mép bảng bằng cả hai tay, hướng mặt chữ về phía cô",
      "Đứng hẳn lên ghế và giơ bảng sát trần nhà"
    ],
    "correctIndex": 2,
    "hint": "Cầm hai tay ngang tầm ngực giúp cô nhìn thấy rõ chữ của em nhất.",
    "explanation": "Giữ bảng vững vàng hai bên tránh rơi vỡ, đồng thời không che tầm nhìn của bạn ngồi sau."
  },
  {
    "id": "G1_TECH_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Giữ gìn thước kẻ, bảng con và khăn lau",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi chiếc khăn lau bảng bị bám quá nhiều bụi phấn khô, em nên làm gì để lau bảng sạch trở lại?",
    "options": [
      "Nhờ bố mẹ giặt sạch khăn với nước rồi phơi khô cho buổi học sau",
      "Vứt ngay chiếc khăn đi sau một lần lau duy nhất",
      "Dùng khăn bẩn đó lau mạnh vào mặt bàn của bạn",
      "Lấy ngay chiếc khăn ăn của mình ra lau bảng"
    ],
    "correctIndex": 0,
    "hint": "Một chiếc khăn sạch sẽ giúp bảng con đen bóng và không loang bụi trắng.",
    "explanation": "Giặt sạch và phơi khô khăn lau định kỳ giúp giữ vệ sinh, giảm bụi phấn trong lớp."
  },
  {
    "id": "G1_TECH_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Giữ gìn thước kẻ, bảng con và khăn lau",
    "category": "exam",
    "difficulty": "easy",
    "question": "Câu nào đúng về cách bảo quản chiếc bảng con trong cặp sách?",
    "options": [
      "Bẻ cong bảng cho vừa túi áo khoác ngoài",
      "Đặt bảng ngay ngắn ở ngăn phẳng, tránh đè vật nặng cong lệch",
      "Nhét bảng còn đầy chữ phấn sát vào vở tập viết",
      "Kẹp kéo mở lưỡi ở giữa hai mặt bảng"
    ],
    "correctIndex": 1,
    "hint": "Xếp thẳng theo thành cặp sách giúp bảng không bị cong hay gãy góc.",
    "explanation": "Cất bảng sạch ở ngăn phẳng tránh bám phấn bẩn vào vở và giữ bảng luôn bền phẳng."
  },
  {
    "id": "G1_TECH_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Giữ gìn thước kẻ, bảng con và khăn lau",
    "category": "exam",
    "difficulty": "medium",
    "question": "Học sinh lớp một không nên dùng thước kẻ và bảng con làm việc gì?",
    "options": [
      "Làm công cụ kẻ đường thẳng và luyện viết chữ",
      "Lau sạch và cất gọn sau mỗi tiết học",
      "Đem đủ khi có tiết Toán và Tiếng Việt",
      "Làm đồ chơi đấu kiếm hay quạt mạnh đập vào nhau"
    ],
    "correctIndex": 3,
    "hint": "Đồ dùng học tập sinh ra để giúp em học, không phải đồ chơi đánh nhau.",
    "explanation": "Đùa nghịch bằng thước và bảng dễ gây va đập đau người và làm gãy hỏng dụng cụ."
  },
  {
    "id": "G1_TECH_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Sắp xếp hộp bút ngăn nắp mỗi ngày",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chiếc hộp bút có công dụng chính là gì?",
    "options": [
      "Chứa quần áo mưa và đôi giày đi học",
      "Chứa toàn bộ sách giáo khoa của cả tuần học",
      "Chứa hộp sữa tươi và cơm trưa mang theo",
      "Chứa gọn các đồ dùng nhỏ như bút chì, tẩy, gọt, thước ngắn"
    ],
    "correctIndex": 3,
    "hint": "Không có hộp bút, những món đồ bé xíu dễ chạy trốn khắp đáy cặp lắm.",
    "explanation": "Hộp bút gom gọn đồ dùng nhỏ giúp em tìm thấy ngay khi cần và tránh bị mất mát."
  },
  {
    "id": "G1_TECH_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Sắp xếp hộp bút ngăn nắp mỗi ngày",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồ vật nào sau đây không phù hợp để cho vào trong hộp bút?",
    "options": [
      "Hai cây bút chì đã gọt sẵn",
      "Một chiếc gọt bút chì đóng kín nắp",
      "Quyển sách giáo khoa to hoặc chai nước uống",
      "Một cục tẩy nhỏ có vỏ bọc"
    ],
    "correctIndex": 2,
    "hint": "Hãy nghĩ đến kích thước và sự khô ráo của chiếc hộp bút nhé.",
    "explanation": "Hộp bút chỉ hợp đựng đồ nhỏ khô ráo; sách to và chai nước có ngăn riêng trong cặp."
  },
  {
    "id": "G1_TECH_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Sắp xếp hộp bút ngăn nắp mỗi ngày",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao nên sắp xếp bút chì, bút sáp màu và tẩy gọn theo từng nhóm trong hộp bút?",
    "options": [
      "Để không bao giờ cần mang tẩy đi học",
      "Để hộp bút tự phồng to thêm ra",
      "Để mở ra thấy ngay món cần dùng, không phải lục tung bừa bộn",
      "Để các cây bút tự động viết đẹp hơn"
    ],
    "correctIndex": 2,
    "hint": "Càng ngăn nắp thì lúc cô giáo gọi lấy đồ em càng nhanh nhất lớp đấy.",
    "explanation": "Phân loại gọn gàng giúp tiết kiệm thời gian lấy đồ và kiểm đếm xem có bị thiếu món nào không."
  },
  {
    "id": "G1_TECH_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Sắp xếp hộp bút ngăn nắp mỗi ngày",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi lấy bút chì từ hộp bút ra để học, em nên làm gì với chiếc hộp bút?",
    "options": [
      "Quẳng hộp bút xuống gầm ghế của bạn ngồi sau",
      "Kéo khóa nhẹ nhàng, đặt gọn ở góc trên mặt bàn",
      "Dốc ngược cả hộp bút đổ tung ra mặt bàn",
      "Vừa học vừa bẻ mở khóa hộp liên tục"
    ],
    "correctIndex": 1,
    "hint": "Đổ tung đồ ra bàn rất dễ làm bút lăn xuống đất rơi gãy ngòi đấy.",
    "explanation": "Lấy đúng món mình cần và để hộp bút gọn trên góc bàn giúp không gian học thoáng sạch."
  },
  {
    "id": "G1_TECH_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Sắp xếp hộp bút ngăn nắp mỗi ngày",
    "category": "application",
    "difficulty": "medium",
    "question": "Cuối mỗi buổi học tối ở nhà, em nên kiểm tra hộp bút của mình để làm gì?",
    "options": [
      "Bỏ thêm nhiều đồ chơi xếp hình vào thay thế tẩy",
      "Vứt hết bút cũ để đòi bố mẹ mua hộp mới",
      "Đem đổ hết bút chì ra ngoài cửa sổ",
      "Xem bút chì còn nhọn không, đủ đồ dùng chưa để sáng mai không thiếu"
    ],
    "correctIndex": 3,
    "hint": "Chuẩn bị từ tối hôm trước thì buổi sáng đi học sẽ thật thoải mái.",
    "explanation": "Kiểm tra hộp bút hằng ngày rèn tính tự lập và đảm bảo em luôn đủ dụng cụ trong lớp."
  },
  {
    "id": "G1_TECH_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Sắp xếp hộp bút ngăn nắp mỗi ngày",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu thấy đáy hộp bút bám nhiều bụi chì đen và vụn tẩy, em nên làm gì?",
    "options": [
      "Cứ mặc kệ cho bụi bám đen hết mọi cây bút",
      "Đóng chặt khóa lại để không ai nhìn thấy bẩn",
      "Lấy đồ dùng ra, dốc sạch vụn vào thùng rác và lau khô bên trong",
      "Đổ thêm nước xà phòng vào hộp khi bút vẫn ở trong"
    ],
    "correctIndex": 2,
    "hint": "Hộp bút sạch sẽ thì tay em và đồ dùng cũng sạch theo.",
    "explanation": "Vệ sinh hộp bút thường xuyên giúp tẩy, bút luôn sạch đẹp, tránh bám bẩn lên vở."
  },
  {
    "id": "G1_TECH_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Sắp xếp hộp bút ngăn nắp mỗi ngày",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Hộp bút vải của em có hai ngăn riêng. Em nên phân chia đồ dùng thế nào cho hợp lý nhất?",
    "options": [
      "Nhét tất cả vào một ngăn, ngăn kia để đầy giấy vụn",
      "Để trống hoàn toàn cả hai ngăn rồi cầm đồ rời trên tay",
      "Ngăn nào cũng nhồi lẫn bánh kẹo với đồ dùng học tập",
      "Một ngăn đựng bút chì, bút màu; ngăn kia đựng tẩy, gọt, thước ngắn"
    ],
    "correctIndex": 3,
    "hint": "Ngăn dài dành cho vật dài, ngăn nhỏ dành cho vật nhỏ nhé.",
    "explanation": "Phân chia theo hình dáng và kích thước giúp mở đúng ngăn, giữ đồ bền và gọn gàng."
  },
  {
    "id": "G1_TECH_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Sắp xếp hộp bút ngăn nắp mỗi ngày",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đang dùng hộp bút kéo khóa, nếu kéo khóa bị kẹt nhẹ vào mép vải, em xử lý thế nào?",
    "options": [
      "Bình tĩnh kéo lùi nhẹ lại, vuốt phẳng mép vải rồi mới kéo tiếp",
      "Dùng hết sức giật mạnh làm đứt hẳn khóa kéo",
      "Dùng kéo đầu tròn cắt rách luôn hộp bút",
      "Vứt hộp bút đi vì khóa không mở ra ngay"
    ],
    "correctIndex": 0,
    "hint": "Giật mạnh lúc bị kẹt sẽ làm hỏng dây kéo rất nhanh đấy.",
    "explanation": "Thao tác nhẹ nhàng gỡ chỗ kẹt giúp bảo vệ khóa kéo dùng bền suốt cả năm học."
  },
  {
    "id": "G1_TECH_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Sắp xếp hộp bút ngăn nắp mỗi ngày",
    "category": "exam",
    "difficulty": "easy",
    "question": "Một chiếc hộp bút ngăn nắp giúp ích gì cho em khi ở trên lớp?",
    "options": [
      "Nhanh chóng lấy đúng đồ dùng, không làm rơi vãi hay thất lạc",
      "Giúp sách vở tự bay thẳng vào ngăn bàn",
      "Giúp không cần viết chữ vẫn có bài đúng",
      "Giúp em được phép chơi đồ chơi giữa giờ học"
    ],
    "correctIndex": 0,
    "hint": "Em sẽ luôn tự tin bắt đầu bài học ngay khi cô giáo nhắc mở vở.",
    "explanation": "Ngăn nắp giúp hình thành thói quen học tập khoa học và giữ gìn tài sản cá nhân."
  },
  {
    "id": "G1_TECH_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Sắp xếp hộp bút ngăn nắp mỗi ngày",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nếu không có hộp bút thì những món đồ nào trong cặp rất dễ bị thất lạc nhất?",
    "options": [
      "Cục tẩy nhỏ, gọt bút chì và những cây bút chì ngắn",
      "Chiếc cặp sách đeo sau lưng",
      "Quyển sách giáo khoa khổ lớn",
      "Chiếc áo khoác đồng phục"
    ],
    "correctIndex": 0,
    "hint": "Những vật bé xíu dễ chui xuống khe đáy cặp nhất đấy.",
    "explanation": "Hộp bút được sinh ra chính là để bảo quản an toàn những vật nhỏ bé dễ thất lạc."
  },
  {
    "id": "G1_TECH_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Xếp sách vở vào cặp theo thời khóa biểu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để biết ngày mai cần mang những sách vở nào tới lớp, em cần xem vào đâu?",
    "options": [
      "Xem dự báo thời tiết trên màn hình ti vi",
      "Đoán ngẫu nhiên bằng cách nhắm mắt bốc sách",
      "Xem thời khóa biểu học tập của lớp mình",
      "Xem quyển truyện tranh có tranh đẹp nhất"
    ],
    "correctIndex": 2,
    "hint": "Bảng ghi rõ từng tiết học các ngày từ thứ Hai đến thứ Sáu gọi là gì?",
    "explanation": "Thời khóa biểu giúp em chuẩn bị đúng và đủ sách vở cho từng buổi học."
  },
  {
    "id": "G1_TECH_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Xếp sách vở vào cặp theo thời khóa biểu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao em chỉ nên xếp đúng sách vở cần học trong ngày vào cặp?",
    "options": [
      "Để cặp sách trông càng trống rỗng càng tốt",
      "Để sách vở còn lại có thể bỏ luôn",
      "Để người khác không biết em học môn gì",
      "Để chiếc cặp nhẹ nhàng, không làm đau vai và dễ tìm sách"
    ],
    "correctIndex": 3,
    "hint": "Nếu mang tất cả sách cả tuần thì chiếc cặp sẽ nặng lắm đấy bé.",
    "explanation": "Cặp nhẹ vừa bảo vệ cột sống, đôi vai đang lớn của em vừa dễ mở tìm đúng môn học."
  },
  {
    "id": "G1_TECH_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Xếp sách vở vào cặp theo thời khóa biểu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi xếp sách vở vào cặp hai ngăn, em nên đặt những quyển sách to, nặng ở đâu?",
    "options": [
      "Đặt ở túi lưới ngoài cùng phía trước cặp",
      "Đặt ở ngăn sát lưng em nhất",
      "Xếp nghiêng chéo đè lên bình nước uống",
      "Đặt chèn lên phía trên hộp bút sáp màu"
    ],
    "correctIndex": 1,
    "hint": "Đặt đồ nặng sát lưng giúp em bước đi vững vàng và đỡ mỏi hơn.",
    "explanation": "Sách nặng sát lưng và đồ nhẹ phía ngoài giúp cân bằng trọng lượng, bảo vệ tư thế đi đứng."
  },
  {
    "id": "G1_TECH_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Xếp sách vở vào cặp theo thời khóa biểu",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi xếp vở bài tập và giấy thủ công vào cặp, em nên xếp thế nào để không quăn mép?",
    "options": [
      "Gấp đôi tất cả các quyển vở cho dễ nhét",
      "Nhét mạnh từng quyển cong vẹo xuống đáy cặp",
      "Xếp phẳng ngay ngắn, gáy sách thẳng và đóng khóa kéo nhẹ nhàng",
      "Đổ tung bút chì xen giữa các trang vở"
    ],
    "correctIndex": 2,
    "hint": "Gấp đôi vở sẽ tạo vết nhăn xấu khó viết lắm đấy.",
    "explanation": "Xếp phẳng theo thứ tự từ lớn đến nhỏ giúp sách vở luôn thẳng đẹp và không rách bìa."
  },
  {
    "id": "G1_TECH_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Xếp sách vở vào cặp theo thời khóa biểu",
    "category": "application",
    "difficulty": "medium",
    "question": "Chai nước uống mang đi học nên đặt ở vị trí nào của chiếc cặp sách?",
    "options": [
      "Kẹp giữa quyển vở tập viết và tập giấy màu",
      "Nhét chung vào bên trong hộp bút vải",
      "Đặt nằm ngang mở hé nắp đè lên sách giáo khoa",
      "Đặt ở túi lưới bên hông ngoài và vặn chặt nắp chai"
    ],
    "correctIndex": 3,
    "hint": "Nếu lỡ rò nước thì ngăn riêng bên ngoài giúp bảo vệ toàn bộ sách bên trong.",
    "explanation": "Vặn kín nắp và để túi hông giúp giữ sách vở luôn khô ráo và dễ lấy nước uống."
  },
  {
    "id": "G1_TECH_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Xếp sách vở vào cặp theo thời khóa biểu",
    "category": "application",
    "difficulty": "medium",
    "question": "Thời điểm nào là tốt nhất để em tự xếp cặp sách cho ngày đi học hôm sau?",
    "options": [
      "Ngay giữa giờ ăn sáng trong bếp",
      "Buổi tối trước khi đi ngủ sau khi học bài xong",
      "Đợi đến lúc ngồi vào bàn học ở trường mới nhớ",
      "Buổi sáng sát giờ vào lớp khi đang vội chạy"
    ],
    "correctIndex": 1,
    "hint": "Chuẩn bị từ tối hôm trước giúp sáng ra em đi học thật thảnh thơi.",
    "explanation": "Tự soạn cặp buổi tối giúp em không quên sách vở, hình thành thói quen tự giác rất tốt."
  },
  {
    "id": "G1_TECH_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Xếp sách vở vào cặp theo thời khóa biểu",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Nếu em soạn cặp thấy có giấy rác cũ hoặc vỏ bánh ngọt nằm quên ở đáy cặp, em cần làm gì?",
    "options": [
      "Cứ để nguyên đó vì nằm dưới đáy không ai thấy",
      "Đẩy rác vào sâu hơn trong góc cặp",
      "Cất thêm đồ ăn sáng vào cùng chỗ rác cũ",
      "Lấy ra vứt ngay vào thùng rác để cặp luôn sạch sẽ, không có kiến"
    ],
    "correctIndex": 3,
    "hint": "Vụn bánh dễ thu hút kiến và gây mùi khó chịu trong cặp đấy.",
    "explanation": "Dọn sạch vụn rác giữ cặp sách thơm tho, sạch đẹp và bảo vệ sách vở khỏi côn trùng."
  },
  {
    "id": "G1_TECH_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Xếp sách vở vào cặp theo thời khóa biểu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đeo cặp sách đến trường, em nên đeo thế nào để tốt cho hai vai và lưng?",
    "options": [
      "Vác cặp lên trên đỉnh đầu khi đi bộ trên vỉa hè",
      "Nới thật dài hai quai để cặp trễ hẳn xuống tận đầu gối",
      "Chỉ đeo lệch một quai duy nhất bên vai phải suốt ngày",
      "Đeo đều cả hai quai cặp lên hai vai, chỉnh quai vừa ôm sát lưng"
    ],
    "correctIndex": 3,
    "hint": "Đeo cân hai bên giúp lưng thẳng và không bị lệch vai đấy bé.",
    "explanation": "Đeo hai quai cân đối và ôm vừa lưng giúp phân tán trọng lượng, bảo vệ cột sống."
  },
  {
    "id": "G1_TECH_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Xếp sách vở vào cặp theo thời khóa biểu",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhận xét nào sau đây đúng khi nói về một chiếc cặp sách gọn gàng?",
    "options": [
      "Chứa càng nhiều đồ chơi và sách cũ càng tốt",
      "Đủ sách vở theo thời khóa biểu, xếp phẳng và kéo kín khóa",
      "Mở toang khóa cặp khi chạy nhảy trên sân",
      "Sách vở nhét ngược đầu, giấy màu quăn mép"
    ],
    "correctIndex": 1,
    "hint": "Em sẽ cảm thấy rất tự tin khi mở chiếc cặp gọn gàng trên lớp.",
    "explanation": "Sắp xếp khoa học giúp cặp nhẹ, bảo quản sách vở bền và lấy đồ cực nhanh."
  },
  {
    "id": "G1_TECH_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Xếp sách vở vào cặp theo thời khóa biểu",
    "category": "exam",
    "difficulty": "medium",
    "question": "Học sinh lớp một nên tự làm việc gì vào mỗi buổi tối để rèn tính tự lập?",
    "options": [
      "Để mặc sách vở tung tóe rồi sáng hôm sau nhờ mẹ tìm",
      "Để cặp mở ngoài hiên nhà suốt đêm",
      "Tự nhìn thời khóa biểu soạn cặp sách và kiểm tra hộp bút",
      "Nhồi tất cả đồ dùng trên bàn vào cặp không cần kiểm tra"
    ],
    "correctIndex": 2,
    "hint": "Em đã lớn rồi, hoàn toàn tự soạn cặp giúp bố mẹ thật tự hào nhé.",
    "explanation": "Tự soạn cặp mỗi tối rèn tính trách nhiệm, ngăn nắp và chủ động trong học tập."
  },
  {
    "id": "G1_TECH_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn học gọn gàng và ôn tập giữ đồ dùng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Góc học tập gọn gàng tại nhà giúp ích gì cho em khi làm bài?",
    "options": [
      "Giúp bàn học tự sáng mà không cần đèn",
      "Giúp em tập trung học tốt, ngồi thoải mái và tìm đồ nhanh",
      "Giúp đồ chơi tự động cất vào trong tủ",
      "Giúp em không cần làm bài tập cô giáo giao"
    ],
    "correctIndex": 1,
    "hint": "Ngồi trước chiếc bàn thoáng sạch em sẽ thấy vui và dễ nhớ bài hơn.",
    "explanation": "Góc học tập ngăn nắp tạo hứng thú học tập và tránh phân tâm bởi đồ đạc bừa bộn."
  },
  {
    "id": "G1_TECH_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn học gọn gàng và ôn tập giữ đồ dùng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi lau bụi trên mặt bàn học bằng gỗ, em nên dùng đồ vật nào?",
    "options": [
      "Chiếc khăn mềm sạch hơi ẩm, lau nhẹ rồi để khô",
      "Lấy giấy nhám hoặc kéo sắt chà lên mặt bàn",
      "Đổ cả chậu nước đầy lên mặt bàn và sách vở",
      "Dùng bút sáp màu vẽ đè kín lên lớp bụi"
    ],
    "correctIndex": 0,
    "hint": "Nhớ cất hết sách vở đi trước khi lau mặt bàn nhé.",
    "explanation": "Khăn mềm ẩm lấy sạch bụi mà không làm phồng rộp mặt gỗ hay ướt hỏng sách vở."
  },
  {
    "id": "G1_TECH_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn học gọn gàng và ôn tập giữ đồ dùng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trên giá sách nhỏ ở nhà, em nên xếp sách giáo khoa và truyện tranh như thế nào?",
    "options": [
      "Nhét chung với đồ chơi bằng nhựa ướt nước",
      "Xếp đứng ngay ngắn theo từng nhóm, gáy sách quay ra ngoài",
      "Xếp ngược đầu sách quay mặt giấy trơn ra ngoài",
      "Vứt nằm chồng chéo lộn xộn thành một đống cao"
    ],
    "correctIndex": 1,
    "hint": "Gáy sách quay ra ngoài thì em đọc tên sách dễ ơi là dễ.",
    "explanation": "Xếp đứng theo nhóm giúp dễ lấy đúng quyển cần đọc và giữ sách không bị cong gãy."
  },
  {
    "id": "G1_TECH_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn học gọn gàng và ôn tập giữ đồ dùng",
    "category": "application",
    "difficulty": "easy",
    "question": "Trước khi đứng lên khỏi bàn học để đi ngủ, em nên làm gì?",
    "options": [
      "Lấy chân đẩy ghế ra chắn giữa lối đi trong phòng",
      "Quẳng hộp bút xuống dưới chân giường ngủ",
      "Đóng nắp bút, cất sách vào giá, xếp ghế ngay ngắn sát gầm bàn",
      "Để nguyên sách vở mở tung và đèn học sáng suốt đêm"
    ],
    "correctIndex": 2,
    "hint": "Cả góc học tập cũng cần 'nghỉ ngơi' gọn gàng vào buổi tối đấy.",
    "explanation": "Dọn bàn, tắt đèn và đẩy ghế gọn giúp phòng ngủ an toàn, tiết kiệm điện và sáng hôm sau sạch sẽ."
  },
  {
    "id": "G1_TECH_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn học gọn gàng và ôn tập giữ đồ dùng",
    "category": "application",
    "difficulty": "medium",
    "question": "Ánh sáng trên bàn học như thế nào giúp bảo vệ đôi mắt của em?",
    "options": [
      "Ánh sáng dịu rõ, chiếu từ phía trên hoặc phía đối diện tay viết",
      "Úp sát mặt xuống quyển vở để nhìn rõ hơn",
      "Chiếu thẳng bóng đèn mạnh vào sát đôi mắt mình",
      "Ngồi học trong phòng tối om không bật đèn bàn"
    ],
    "correctIndex": 0,
    "hint": "Bàn tay thuận viết sẽ không che bóng mờ lên trang vở nếu đèn đặt đúng bên.",
    "explanation": "Ánh sáng hợp lý và khoảng cách ngồi chuẩn giúp phòng tránh cận thị và mỏi mắt."
  },
  {
    "id": "G1_TECH_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn học gọn gàng và ôn tập giữ đồ dùng",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi ôn lại cách bảo quản đồ dùng học tập, thói quen nào đáng khen nhất?",
    "options": [
      "Mượn đồ của bạn rồi quên không trả lại",
      "Chỉ giữ gìn đồ mới, bỏ rơi đồ dùng hơi cũ",
      "Lấy đâu cất đó, giữ sạch sẽ và dùng cẩn thận mọi đồ dùng",
      "Vẽ trang trí lên mặt bàn và tường nhà"
    ],
    "correctIndex": 2,
    "hint": "Mỗi món đồ đều giúp em học giỏi hơn mỗi ngày.",
    "explanation": "Trân trọng và bảo quản đồ dùng giúp tiết kiệm và hình thành đức tính tốt lâu dài."
  },
  {
    "id": "G1_TECH_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn học gọn gàng và ôn tập giữ đồ dùng",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Giữa bàn học em có cả hộp bút, bình nước, lọ hoa nhỏ và sách vở đang mở. Nên đặt bình nước ở đâu an toàn nhất?",
    "options": [
      "Đặt riêng ở góc bàn thấp ngoài cùng, cách xa sách vở và đèn điện",
      "Đặt lên chồng sách giáo khoa cao chênh vênh",
      "Đặt sát ngay bên cạnh ổ cắm đèn bàn học",
      "Đặt ngay chính giữa phía trên trang vở đang viết"
    ],
    "correctIndex": 0,
    "hint": "Hãy để nước tránh thật xa cả giấy lẫn đồ điện nhé.",
    "explanation": "Để nước xa sách và đèn điện giúp phòng tránh ướt hỏng sách và tai nạn chập điện."
  },
  {
    "id": "G1_TECH_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn học gọn gàng và ôn tập giữ đồ dùng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu một quyển sách trên giá bị rơi nghiêng sang một bên, em có thể giữ hàng sách đứng thẳng bằng cách nào?",
    "options": [
      "Lấy hồ nước dán chặt bìa sách xuống mặt gỗ kệ",
      "Đổ chồng thêm nhiều đồ chơi nặng lên trên sách",
      "Dùng một giá chặn sách nhỏ hoặc xếp tựa gọn vào thành bên của kệ",
      "Gấp đôi quyển sách lại nhét vào gầm ghế"
    ],
    "correctIndex": 2,
    "hint": "Một vật chặn vững nhẹ ở đầu hàng sách rất tiện lợi.",
    "explanation": "Chặn sách hoặc dựa thành kệ giữ hàng sách thẳng đều, không cong vênh bìa và dễ lấy."
  },
  {
    "id": "G1_TECH_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn học gọn gàng và ôn tập giữ đồ dùng",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhận xét nào đúng khi nói về việc giữ gìn sách vở, đồ dùng học tập?",
    "options": [
      "Chỉ giữ gìn vào đầu năm, cuối năm thì bỏ mặc",
      "Đợi bố mẹ nhắc nhiều lần mới chịu cất đồ",
      "Chỉ cần dọn dẹp một lần khi cô giáo đi kiểm tra",
      "Cần rèn luyện thành thói quen hằng ngày ở cả lớp và ở nhà"
    ],
    "correctIndex": 3,
    "hint": "Thói quen tốt được lặp lại mỗi ngày sẽ trở nên rất dễ dàng.",
    "explanation": "Tự giác giữ đồ dùng hằng ngày giúp em trở thành học sinh lớp một chăm ngoan, tự lập."
  },
  {
    "id": "G1_TECH_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn học gọn gàng và ôn tập giữ đồ dùng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong các đồ dùng dưới đây, cặp đôi nào có thể cùng nhau giúp em học tốt môn Thủ công và Toán?",
    "options": [
      "Chiếc gối bông và đôi tất đi ngủ",
      "Thước kẻ và bút chì",
      "Chiếc lược chải tóc và bàn chải răng",
      "Chiếc thìa ăn súp và cái bát sứ"
    ],
    "correctIndex": 1,
    "hint": "Món đồ nào vừa giúp kẻ thẳng đường hình học vừa giúp đo độ dài nhỉ?",
    "explanation": "Thước kẻ và bút chì là trợ thủ đắc lực trong cả vẽ hình thủ công lẫn học Toán lớp một."
  },
  {
    "id": "G1_TECH_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đồ dùng quen thuộc và an toàn trong gia đình",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồ dùng nào dưới đây trong nhà là an toàn và các em lớp một có thể tự sử dụng?",
    "options": [
      "Bàn là đang cắm điện nóng và ấm siêu tốc sôi",
      "Dao gọt hoa quả sắc bén và kim khâu nhỏ",
      "Khăn mặt, lược chải tóc, gối nằm và cốc nhựa uống nước",
      "Ổ cắm điện trên tường và chai nước tẩy rửa"
    ],
    "correctIndex": 2,
    "hint": "Những món đồ mềm nhẹ, không sắc, không nóng, không điện đều rất thân thiện.",
    "explanation": "Khăn, lược, gối và cốc nhựa an toàn cho bé tự lập trong sinh hoạt hằng ngày."
  },
  {
    "id": "G1_TECH_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đồ dùng quen thuộc và an toàn trong gia đình",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao bát và cốc dành cho trẻ nhỏ thường được làm bằng nhựa an toàn hoặc inox nhẹ?",
    "options": [
      "Vì làm bằng chất liệu mềm ăn được như bánh",
      "Vì có thể đặt trực tiếp lên ngọn lửa bếp gas",
      "Vì có thể nối thẳng vào ổ cắm điện trong phòng",
      "Vì bền chắc, khó vỡ vụn thành mảnh sắc gây đứt tay nếu lỡ rơi"
    ],
    "correctIndex": 3,
    "hint": "Chẳng may tuột tay làm rơi thì cốc nhựa có vỡ tan như thủy tinh không?",
    "explanation": "Đồ dùng khó vỡ giúp giảm nguy cơ bị mảnh thủy tinh hay sành sứ cứa vào tay chân."
  },
  {
    "id": "G1_TECH_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đồ dùng quen thuộc và an toàn trong gia đình",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chiếc khăn mặt và bàn chải đánh răng của mỗi người trong gia đình nên dùng thế nào?",
    "options": [
      "Cả nhà dùng chung một bàn chải để tiết kiệm",
      "Để bàn chải rơi xuống sàn nhà tắm ẩm ướt",
      "Dùng khăn mặt lau bụi sàn nhà rồi lau lên mặt",
      "Mỗi người dùng riêng đồ của mình và phơi nơi sạch sẽ, khô thoáng"
    ],
    "correctIndex": 3,
    "hint": "Đồ vệ sinh cá nhân luôn cần riêng biệt để giữ gìn sức khỏe nhé.",
    "explanation": "Dùng riêng khăn mặt, bàn chải giúp phòng tránh lây truyền vi khuẩn và giữ vệ sinh."
  },
  {
    "id": "G1_TECH_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đồ dùng quen thuộc và an toàn trong gia đình",
    "category": "application",
    "difficulty": "easy",
    "question": "Buổi sáng ngủ dậy, em có thể tự làm việc gì an toàn với đồ dùng trong phòng ngủ?",
    "options": [
      "Tự gấp chăn mỏng, vuốt phẳng gối và xếp dép gọn cạnh giường",
      "Tự lấy kéo lớn của mẹ để cắt chỉ thừa trên chăn",
      "Tự trèo lên ghế cao để lau bóng đèn trần",
      "Tự rút phích cắm quạt điện khi tay đang ướt"
    ],
    "correctIndex": 0,
    "hint": "Chọn việc nhẹ nhàng vừa sức và không liên quan đến điện, nóng hay vật sắc nhé.",
    "explanation": "Gấp chăn, xếp dép là những việc vừa sức, an toàn giúp em phụ giúp bố mẹ mỗi ngày."
  },
  {
    "id": "G1_TECH_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đồ dùng quen thuộc và an toàn trong gia đình",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu em muốn uống nước mát khi ở nhà, cách làm nào an toàn nhất?",
    "options": [
      "Lấy cốc thủy tinh thật cao đứng sát mép bếp nóng",
      "Tự xách phích nước nóng sôi để rót vào cốc",
      "Tự rót nước nguội từ bình lọc bằng cốc nhựa đặt vững trên bàn",
      "Dùng tay không vục thẳng vào xô nước rửa sàn"
    ],
    "correctIndex": 2,
    "hint": "Em chỉ tự rót nước nguội hoặc ấm nhẹ thôi nhé, tuyệt đối tránh nước sôi.",
    "explanation": "Dùng cốc nhựa với nước nguội an toàn và giúp rèn tính tự phục vụ đúng cách."
  },
  {
    "id": "G1_TECH_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đồ dùng quen thuộc và an toàn trong gia đình",
    "category": "application",
    "difficulty": "medium",
    "question": "Sau khi ăn cơm xong, đồ dùng an toàn nào em có thể giúp bố mẹ dọn ra bồn rửa?",
    "options": [
      "Con dao thái thịt đặt trên mặt thớt gỗ",
      "Bát nhựa, thìa nhỏ và cốc uống nước không nóng",
      "Chiếc chảo dầu vừa rán cá còn đang xèo xèo",
      "Nồi canh đang sôi bốc khói trên bếp gas"
    ],
    "correctIndex": 1,
    "hint": "Hãy chọn những vật đã nguội, nhẹ và không có cạnh sắc nhé.",
    "explanation": "Dọn bát thìa nhựa nguội vừa sức giúp em chia sẻ việc nhà mà vẫn tuyệt đối an toàn."
  },
  {
    "id": "G1_TECH_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đồ dùng quen thuộc và an toàn trong gia đình",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Một món đồ dùng gia đình được gọi là an toàn cho bé lớp một khi có đặc điểm gì?",
    "options": [
      "Có màu sắc rực rỡ bất kể là chai nước tẩy hay thuốc",
      "Chỉ cần đặt ở trên cao là bé có thể tự leo lên lấy",
      "Không sắc nhọn, không nóng bỏng, không dẫn điện và không chứa chất độc",
      "Có kích thước thật lớn và rất nặng khó nhấc"
    ],
    "correctIndex": 2,
    "hint": "Bé hãy kiểm tra bốn yếu tố: không sắc, không nóng, không điện, không độc nhé.",
    "explanation": "Nhận diện bốn nhóm nguy hiểm giúp bé phân biệt nhanh đồ chơi, đồ dùng an toàn và nguy hiểm."
  },
  {
    "id": "G1_TECH_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đồ dùng quen thuộc và an toàn trong gia đình",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chai nước suối uống sạch và chiếc cốc sứ nóng vừa rót nước sôi giống và khác nhau thế nào về độ an toàn?",
    "options": [
      "Cốc sứ nóng an toàn hơn vì giữ tay luôn ấm",
      "Cả hai đều nguy hiểm như ổ cắm điện",
      "Cốc sứ nóng không bao giờ bị vỡ nếu rơi xuống đất",
      "Cả hai đều đựng nước nhưng nước suối nguội an toàn, còn cốc nóng dễ gây bỏng và vỡ"
    ],
    "correctIndex": 3,
    "hint": "Nhiệt độ nóng và chất liệu dễ vỡ làm chiếc cốc trở nên cần cẩn thận hơn nhiều.",
    "explanation": "Không chỉ tên đồ vật mà nhiệt độ và trạng thái bên trong cũng quyết định độ an toàn."
  },
  {
    "id": "G1_TECH_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đồ dùng quen thuộc và an toàn trong gia đình",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong các đồ dùng nhà tắm, món nào là an toàn khi bé tự dùng?",
    "options": [
      "Chai nước tẩy rửa bồn cầu có nắp khóa",
      "Lưỡi dao cạo đặt ở kệ gần gương soi",
      "Bàn chải nhỏ, cốc súc miệng và khăn bông lau người",
      "Bình nóng lạnh đang cắm điện trong phòng tắm"
    ],
    "correctIndex": 2,
    "hint": "Đánh răng, rửa mặt mỗi ngày dùng những món mềm mại nào nhỉ?",
    "explanation": "Khăn, cốc và bàn chải nhỏ an toàn; còn đồ điện, dao cạo và nước tẩy cần tránh xa."
  },
  {
    "id": "G1_TECH_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Đồ dùng quen thuộc và an toàn trong gia đình",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sau khi sử dụng xong chiếc lược chải tóc hoặc đôi dép đi trong nhà, em nên làm gì?",
    "options": [
      "Bỏ lược chải tóc lên mặt chảo đang đặt trên bếp",
      "Để mặc đôi dép ngay giữa bậc cầu thang đi lại",
      "Vứt đồ dùng rải rác trước cửa ra vào phòng",
      "Đặt lại đúng vị trí gọn gàng để không làm vấp ngã người khác"
    ],
    "correctIndex": 3,
    "hint": "Sàn nhà không có đồ nằm chắn lối sẽ giúp cả nhà đi lại an toàn.",
    "explanation": "Cất gọn đúng chỗ giữ nhà cửa sạch sẽ và ngăn nguy cơ vấp ngã cho cả gia đình."
  },
  {
    "id": "G1_TECH_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tránh xa ổ điện và phích cắm điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao em tuyệt đối không được thò ngón tay hoặc chọc que sắt, bút chì vào lỗ ổ điện?",
    "options": [
      "Vì chiếc ổ điện sẽ tự bật ra khỏi tường",
      "Vì bút chì sẽ tự động phát sáng màu đỏ",
      "Vì dòng điện giật qua rất nguy hiểm, có thể đe dọa tính mạng",
      "Vì sẽ làm mất màu sơn trên tường nhà"
    ],
    "correctIndex": 2,
    "hint": "Dòng điện vô hình trong ổ cắm cực kỳ nguy hiểm với cơ thể người.",
    "explanation": "Tuyệt đối không chạm tay hay bất kỳ vật dẫn nào vào ổ điện để phòng tránh điện giật."
  },
  {
    "id": "G1_TECH_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tránh xa ổ điện và phích cắm điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi bàn tay vừa rửa nước xong còn đang ướt, em có nên chạm vào công tắc đèn không?",
    "options": [
      "Có, vì tay ướt sẽ làm bóng đèn sáng hơn",
      "Có, vì công tắc nhựa không bao giờ có điện",
      "Có, để giúp công tắc đèn được lau sạch bụi",
      "Không, vì nước dẫn điện nên rất dễ bị điện giật"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhớ lau thật khô bàn tay trước khi bật tắt đèn nhé.",
    "explanation": "Nước là chất dẫn điện, chạm tay ướt vào công tắc hoặc thiết bị điện cực kỳ nguy hiểm."
  },
  {
    "id": "G1_TECH_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tránh xa ổ điện và phích cắm điện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi em thấy một sợi dây điện bị sứt vỏ nhựa lộ lõi đồng bên trong, em nên làm gì?",
    "options": [
      "Dùng tay sờ thử xem dây có nóng hay không",
      "Lấy kéo đầu tròn cắt bỏ đoạn dây bị sứt",
      "Đứng tránh xa, không chạm vào và gọi báo ngay cho bố mẹ",
      "Tự lấy giấy thủ công và hồ dán quấn vào chỗ hở"
    ],
    "correctIndex": 2,
    "hint": "Chỗ bị rách lớp vỏ bảo vệ chính là nơi dòng điện dễ thoát ra nhất đấy.",
    "explanation": "Không chạm vào dây điện hở và báo người lớn ngay là cách ứng xử thông minh và an toàn."
  },
  {
    "id": "G1_TECH_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tránh xa ổ điện và phích cắm điện",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi muốn cắm sạc điện thoại hoặc cắm phích điện quạt máy, em nên làm gì?",
    "options": [
      "Lấy nước chấm nhẹ vào phích cắm cho trơn",
      "Tự cầm thẳng vào hai thanh kim loại rồi đẩy vào ổ",
      "Nhờ bố mẹ hoặc người lớn cắm giúp",
      "Cầm dây điện kéo giật thật mạnh ra khỏi tường"
    ],
    "correctIndex": 2,
    "hint": "Bàn tay nhỏ của em chưa nên tự thao tác với phích cắm và ổ điện đâu.",
    "explanation": "Nhờ người lớn cắm và rút điện đảm bảo an toàn tuyệt đối cho các bạn học sinh lớp một."
  },
  {
    "id": "G1_TECH_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tránh xa ổ điện và phích cắm điện",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu em thấy chiếc quạt điện đang quay có mùi khét lạ hoặc tóe tia lửa nhỏ, em cần làm gì?",
    "options": [
      "Rời xa chiếc quạt ngay lập tức và hô lớn gọi bố mẹ",
      "Tự thò ngón tay qua lồng quạt xem cánh có nóng không",
      "Hắt ngay một cốc nước lạnh vào thân quạt",
      "Tiếp tục ngồi sát gần quạt để quan sát xem sao"
    ],
    "correctIndex": 0,
    "hint": "Đừng bao giờ hắt nước vào thiết bị đang cắm điện nhé bé.",
    "explanation": "Tránh xa và gọi người lớn giúp bố mẹ kịp thời ngắt cầu dao điện an toàn."
  },
  {
    "id": "G1_TECH_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tránh xa ổ điện và phích cắm điện",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi chơi trốn tìm trong nhà, em có nên giật mạnh dây điện đang nối ti vi hay kéo đồ điện xuống không?",
    "options": [
      "Có, vì dây điện rất chắc chắn để bám vào",
      "Có, nếu em muốn trốn thật nhanh khỏi bạn",
      "Không, vì dễ làm rơi đồ nặng đè trúng người và gây hở điện",
      "Có, nếu ti vi lúc đó đang tắt màn hình"
    ],
    "correctIndex": 2,
    "hint": "Kể cả khi không sáng đèn, phích cắm điện vẫn luôn mang dòng điện.",
    "explanation": "Không kéo giật dây điện hay trèo nghịch thiết bị điện để phòng ngừa đổ vỡ và điện giật."
  },
  {
    "id": "G1_TECH_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tránh xa ổ điện và phích cắm điện",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Vì sao trên một số ổ cắm điện gần sàn nhà, bố mẹ thường lắp thêm miếng nắp bịt nhựa?",
    "options": [
      "Để che kín lỗ ổ điện, ngăn trẻ nhỏ vô tình chạm tay vào",
      "Để ngăn gió lạnh thổi vào từ ổ cắm",
      "Để trang trí cho bức tường có thêm nhiều màu sắc",
      "Để giúp phích cắm điện không bao giờ rút ra được"
    ],
    "correctIndex": 0,
    "hint": "Trẻ em nhỏ rất hay tò mò thò ngón tay vào những lỗ nhỏ trên tường.",
    "explanation": "Nắp bịt an toàn là lớp bảo vệ thêm giúp ngăn tai nạn điện giật đáng tiếc ở gia đình."
  },
  {
    "id": "G1_TECH_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tránh xa ổ điện và phích cắm điện",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đang xem ti vi mà ngoài trời nổ sấm sét dữ dội, bố mẹ nhắc em làm gì với đồ điện?",
    "options": [
      "Cầm điện thoại đang cắm sạc đứng ngoài ban công",
      "Rời xa cửa sổ, không chạm vào ổ điện và để bố mẹ rút phích cắm thiết bị",
      "Đứng thật sát ổ điện cầm phích cắm giữ chặt",
      "Tự ý cắm thêm thật nhiều quạt và đèn cùng lúc"
    ],
    "correctIndex": 1,
    "hint": "Sấm sét có thể truyền qua đường dây điện nên càng tránh xa ổ điện càng tốt.",
    "explanation": "Hạn chế dùng thiết bị điện khi có giông sét giúp bảo vệ cả người và đồ dùng gia đình."
  },
  {
    "id": "G1_TECH_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tránh xa ổ điện và phích cắm điện",
    "category": "exam",
    "difficulty": "easy",
    "question": "Khẩu hiệu nào sau đây giúp bé nhớ quy tắc an toàn điện trong nhà?",
    "options": [
      "Đặt bình nước uống đầy ngay lên nóc ti vi",
      "Rút phích cắm bằng cách giật mạnh đoạn dây điện",
      "Thò thử que nhựa xem trong ổ điện có gì vui",
      "Không nghịch ổ điện, không chạm tay ướt vào công tắc"
    ],
    "correctIndex": 3,
    "hint": "Một câu nhắc ngắn gọn, dễ nhớ mỗi khi nhìn thấy ổ cắm điện.",
    "explanation": "Luôn tránh xa ổ điện và giữ tay khô ráo là quy tắc số một phòng tránh điện giật."
  },
  {
    "id": "G1_TECH_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Tránh xa ổ điện và phích cắm điện",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đồ vật nào dưới đây em tuyệt đối không được cầm để chọc thử vào ổ điện?",
    "options": [
      "Chỉ không được dùng chiếc thìa inox dài",
      "Bất kỳ vật gì kể cả bút chì, kéo, thìa hay ngón tay",
      "Chỉ không được dùng mỗi chiếc kéo kim loại",
      "Chỉ không được dùng bàn tay đang dính nước"
    ],
    "correctIndex": 1,
    "hint": "Ngay cả vật không phải kim loại cũng có thể làm gãy kẹt hoặc gây cháy ổ điện.",
    "explanation": "Tuyệt đối không chọc bất kỳ vật nào vào lỗ ổ điện để bảo đảm an toàn cao nhất."
  },
  {
    "id": "G1_TECH_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với nước nóng, ấm đun và phích nước",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dấu hiệu nào trên ấm nước hoặc nồi canh giúp em nhận biết bên trong đang rất nóng?",
    "options": [
      "Có hơi nước trắng bốc lên nghi ngút và phát tiếng sôi",
      "Mặt ngoài phủ đầy lớp sương lạnh buốt như đá",
      "Bên cạnh có đặt chiếc cốc nhựa rỗng",
      "Màu sắc của chiếc ấm trở nên sáng bóng hơn"
    ],
    "correctIndex": 0,
    "hint": "Hãy quan sát làn khói mỏng bốc lên từ miệng vòi ấm nhé.",
    "explanation": "Hơi nóng và tiếng nước sôi là dấu hiệu cảnh báo nhiệt độ cao có thể gây bỏng da."
  },
  {
    "id": "G1_TECH_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với nước nóng, ấm đun và phích nước",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phích nước nóng (bình thủy) trong nhà có tác dụng gì?",
    "options": [
      "Đựng đồ dùng học tập như bút chì và tẩy",
      "Làm lạnh nước thành những viên đá nhỏ",
      "Làm món đồ chơi để đẩy trượt trên sàn nhà",
      "Giữ nước sôi nóng rất lâu nên cực kỳ nguy hiểm nếu làm đổ"
    ],
    "correctIndex": 3,
    "hint": "Nước bên trong phích có thể nóng suốt cả ngày dài dù bên ngoài không bốc khói.",
    "explanation": "Phích nước nặng chứa nước sôi nóng, nếu đổ vỡ sẽ gây bỏng nặng và mảnh thủy tinh sắc."
  },
  {
    "id": "G1_TECH_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với nước nóng, ấm đun và phích nước",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi ấm siêu tốc đang cắm điện và đèn báo đang sáng, em nên làm gì?",
    "options": [
      "Mở bật nắp ấm ra ghé mặt nhìn vào trong",
      "Dùng bút chì chọc thử vào công tắc ấm",
      "Đặt lòng bàn tay áp sát lên thân ấm để sưởi ấm",
      "Đứng tránh xa và không chạm tay vào thân ấm"
    ],
    "correctIndex": 3,
    "hint": "Thân ấm đun nóng rất nhanh, chỉ chạm khẽ thôi cũng bị bỏng đấy.",
    "explanation": "Đứng cách xa ấm đang đun bảo vệ da tay và tránh bị hơi nóng bốc thẳng vào mặt."
  },
  {
    "id": "G1_TECH_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với nước nóng, ấm đun và phích nước",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi em muốn uống một cốc sữa ấm pha bằng nước nóng, em nên làm gì?",
    "options": [
      "Cầm ngay cốc vừa rót nước sôi bê chạy quanh phòng",
      "Ghé miệng trực tiếp vào vòi ấm đun để thử",
      "Nhờ bố mẹ rót nước nóng và pha cho đủ nguội ấm mới uống",
      "Tự xách cả phích nước đầy rót vào chiếc cốc nhỏ"
    ],
    "correctIndex": 2,
    "hint": "Học sinh lớp một không nên tự tay rót nước sôi nhé.",
    "explanation": "Nhờ người lớn giúp đỡ giúp tránh làm đổ nước sôi lên chân tay và không bị bỏng miệng."
  },
  {
    "id": "G1_TECH_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với nước nóng, ấm đun và phích nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu em đi ngang qua chiếc cốc nước sôi mẹ vừa đặt trên bàn, em cần làm gì?",
    "options": [
      "Cố tình chạy thật nhanh sát mép bàn cho vui",
      "Cầm lên lắc mạnh xem nước còn nóng hay không",
      "Bỏ ngón tay út vào khuấy thử cho nhanh nguội",
      "Đi chậm cẩn thận, không chạy nhảy hay đùa nghịch va vào bàn"
    ],
    "correctIndex": 3,
    "hint": "Chỉ một cái va chạm nhẹ vào bàn cũng có thể làm đổ cốc nước nóng đấy.",
    "explanation": "Giữ khoảng cách và không nô đùa gần nơi có nước nóng là cách phòng tránh bỏng hiệu quả."
  },
  {
    "id": "G1_TECH_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với nước nóng, ấm đun và phích nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao em không nên ghé sát mặt nhìn xuống miệng bát canh hoặc phích nước đang mở nắp?",
    "options": [
      "Vì hơi nước nóng bốc lên đột ngột dễ làm bỏng mặt và mắt",
      "Vì bát canh sẽ tự nhiên nguội ngay lập tức",
      "Vì hơi nước sẽ làm đổi màu tóc trên đầu em",
      "Vì mắt em sẽ không còn nhìn thấy chữ nhỏ"
    ],
    "correctIndex": 0,
    "hint": "Hơi nóng từ nước sôi có thể làm rát đỏ vùng da mỏng trên mặt đấy.",
    "explanation": "Luôn giữ khoảng cách an toàn với nguồn hơi nóng để bảo vệ da mặt và đôi mắt."
  },
  {
    "id": "G1_TECH_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với nước nóng, ấm đun và phích nước",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Khi em thấy một chiếc phích nước nóng được đặt quá thấp sát mép bàn gần chỗ em chơi, em nên làm gì?",
    "options": [
      "Tự hai tay ôm phích bê đi chỗ khác cho khuất",
      "Đứng dựa sát lưng vào chiếc phích để ngồi chơi",
      "Không tự nhấc phích mà nhắc bố mẹ cất lên vị trí cao hơn, an toàn hơn",
      "Đá nhẹ chân dưới gầm bàn xem phích có đổ không"
    ],
    "correctIndex": 2,
    "hint": "Người lớn sẽ giúp chuyển những vật nặng và nguy hiểm đến nơi chắc chắn.",
    "explanation": "Báo bố mẹ đặt phích nước xa tầm với trẻ nhỏ giúp cả nhà phòng tránh tai nạn bỏng."
  },
  {
    "id": "G1_TECH_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với nước nóng, ấm đun và phích nước",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu lỡ tay chạm nhẹ vào thành cốc nóng làm ngón tay hơi đỏ rát, việc đầu tiên em nên làm là gì?",
    "options": [
      "Gọi ngay người lớn và xả nhẹ ngón tay dưới vòi nước mát sạch",
      "Chà mạnh đá lạnh hoặc kem đánh răng kín lên chỗ đỏ",
      "Lấy băng dính giấy dán chặt ngay vào vùng rát",
      "Im lặng giấu tay sau lưng không nói với bố mẹ"
    ],
    "correctIndex": 0,
    "hint": "Nước mát chảy nhẹ giúp làm dịu da rất tốt, nhớ gọi bố mẹ xem ngay nhé.",
    "explanation": "Báo người lớn và làm mát bằng nước sạch dịu giúp giảm bỏng nhanh và tránh nhiễm trùng."
  },
  {
    "id": "G1_TECH_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với nước nóng, ấm đun và phích nước",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhận xét nào đúng về bình nóng lạnh và cây nước nóng uống trong nhà?",
    "options": [
      "Nước nóng ở cây nước luôn tự nguội khi chạm vào da",
      "Vòi nước đỏ thường ra nước rất nóng, em không được tự bấm lấy",
      "Chạm vào vòi nước nóng giúp bàn tay sạch xà phòng hơn",
      "Em có thể tự vặn thử cả hai vòi để chơi đùa"
    ],
    "correctIndex": 1,
    "hint": "Hãy nhớ ký hiệu màu đỏ thường báo hiệu nhiệt độ nóng nguy hiểm.",
    "explanation": "Nhận biết vòi nóng màu đỏ và không tự bấm lấy nước giúp tránh bị bỏng tay bất ngờ."
  },
  {
    "id": "G1_TECH_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với nước nóng, ấm đun và phích nước",
    "category": "exam",
    "difficulty": "medium",
    "question": "Phòng tránh bỏng nước nóng trong nhà cần nhất quy tắc nào dưới đây?",
    "options": [
      "Vừa bê cốc nước nóng vừa chạy nhanh vào phòng ngủ",
      "Uống ngay canh vừa múc khỏi nồi cho khỏi nguội",
      "Chỉ cần không chạm tay vào nước đang sôi trong nồi",
      "Không tự rót nước sôi, đứng xa ấm đun và không chạy đùa quanh bàn ăn nóng"
    ],
    "correctIndex": 3,
    "hint": "Phòng tránh từ trước bao giờ cũng tốt hơn là chờ xảy ra bỏng nhé.",
    "explanation": "Tuân thủ đầy đủ các quy tắc an toàn giữ cho da bé và mọi người luôn khỏe mạnh."
  },
  {
    "id": "G1_TECH_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phòng tránh bỏng từ bếp gas và bàn là",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở khu vực bếp đang nấu ăn, đồ vật nào em tuyệt đối không được chạm tay vào?",
    "options": [
      "Cuộn khăn giấy lau tay đặt trên bàn ăn",
      "Ngọn lửa bếp gas, xoong nồi đang nóng và chảo dầu sôi",
      "Chiếc ghế nhựa nhỏ ở góc phòng khách",
      "Đôi đũa nhựa sạch để trên kệ cao xa bếp"
    ],
    "correctIndex": 1,
    "hint": "Khu vực gần bếp luôn tỏa ra hơi nóng rất cao khi đang đun nấu.",
    "explanation": "Lửa bếp và nồi nóng có thể gây bỏng nặng chỉ trong tích tắc nên em cần tránh xa."
  },
  {
    "id": "G1_TECH_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phòng tránh bỏng từ bếp gas và bàn là",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi bố mẹ vừa tắt bàn là (bàn ủi) và rút phích cắm ra khỏi ổ, mặt bàn là lúc đó thế nào?",
    "options": [
      "Có thể đặt ngay quyển vở giấy lên trên mặt là",
      "Đã lập tức mát lạnh ngay như viên đá tủ lạnh",
      "Có thể cầm áp lên tay để chơi trò đóng vai",
      "Vẫn còn rất nóng trong một lúc lâu nên tuyệt đối không chạm vào"
    ],
    "correctIndex": 3,
    "hint": "Kim loại giữ nhiệt rất lâu kể cả khi không còn đèn sáng hay cắm điện.",
    "explanation": "Bàn là vẫn nóng sau khi tắt điện và có thể làm bỏng da hoặc cháy giấy nếu chạm vào."
  },
  {
    "id": "G1_TECH_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phòng tránh bỏng từ bếp gas và bàn là",
    "category": "theory",
    "difficulty": "easy",
    "question": "Các nút vặn trên bếp gas hoặc bảng bấm trên bếp từ dùng để làm gì mà bé không được tự nghịch?",
    "options": [
      "Dùng để điều chỉnh độ sáng đèn trong phòng ngủ",
      "Dùng để mở khóa cửa sổ thông gió ngoài bếp",
      "Dùng làm nút bấm phát nhạc thiếu nhi vui tai",
      "Dùng để bật tắt lửa và nhiệt, rất dễ gây cháy nổ hoặc bỏng"
    ],
    "correctIndex": 3,
    "hint": "Nghịch nút bếp gas có thể làm khí gas rò rỉ ra ngoài cực kỳ nguy hiểm đấy.",
    "explanation": "Chỉ người lớn mới được sử dụng bếp; trẻ nhỏ tuyệt đối không vặn bấm nút bếp."
  },
  {
    "id": "G1_TECH_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phòng tránh bỏng từ bếp gas và bàn là",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi mẹ đang chiên cá hoặc nấu canh nóng trong bếp, em nên làm gì?",
    "options": [
      "Chạy sát vào ôm chân mẹ hoặc kéo áo mẹ đang cầm chảo",
      "Đứng chơi ở phòng khách hoặc cách xa khu vực bếp nấu",
      "Đứng ngay dưới tay cầm chảo nghịch đồ chơi",
      "Nghiêng người nhòm thẳng vào trong nồi đang sôi"
    ],
    "correctIndex": 1,
    "hint": "Một cái va chạm nhẹ làm mẹ giật mình cũng có thể gây văng dầu nóng.",
    "explanation": "Tránh chơi đùa trong bếp khi có người nấu giúp cả em và bố mẹ đều an toàn."
  },
  {
    "id": "G1_TECH_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phòng tránh bỏng từ bếp gas và bàn là",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu em đi vào bếp ngửi thấy có mùi khí gas lạ nồng nặc, em nên làm gì ngay?",
    "options": [
      "Không bật công tắc đèn, chạy ra chỗ thoáng và gọi ngay người lớn",
      "Đứng sát bếp hít sâu vào xem có phải mùi thức ăn",
      "Tự lấy bật lửa quẹt thử xem khí gas ở đâu",
      "Bật tất cả đèn quạt trong bếp lên cho tan mùi"
    ],
    "correctIndex": 0,
    "hint": "Tia lửa nhỏ từ bật lửa hay công tắc điện đều có thể gây cháy nổ khi có gas.",
    "explanation": "Rời khỏi nơi có mùi gas, không tạo tia lửa điện và báo ngay người lớn là cách xử lý chuẩn."
  },
  {
    "id": "G1_TECH_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phòng tránh bỏng từ bếp gas và bàn là",
    "category": "application",
    "difficulty": "medium",
    "question": "Tại sao em không bao giờ được nghịch diêm, bật lửa hoặc nến đang cháy?",
    "options": [
      "Vì ngọn lửa dễ bén sang quần áo, giấy vở gây bỏng và hỏa hoạn",
      "Vì diêm chỉ dùng được ở ngoài đường phố",
      "Vì ánh sáng của lửa làm mất màu giấy thủ công",
      "Vì nghịch lửa sẽ làm cửa kính bị ướt nước"
    ],
    "correctIndex": 0,
    "hint": "Chỉ một que diêm nhỏ cũng có thể làm bùng lên đám cháy lớn đấy.",
    "explanation": "Diêm và bật lửa là vật gây cháy nguy hiểm, học sinh lớp một tuyệt đối không chạm vào."
  },
  {
    "id": "G1_TECH_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phòng tránh bỏng từ bếp gas và bàn là",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Khi em nhìn thấy bố mẹ đang là quần áo bằng bàn là hơi nóng, em nên chú ý điều gì?",
    "options": [
      "Không chạy lại gần, không kéo dây điện và tránh chạm vào mặt đế bàn là",
      "Đặt chiếc máy bay giấy sát vào đầu bàn là",
      "Nhanh tay vớ lấy mặt bàn là kéo giúp bố mẹ",
      "Ngồi chơi ngay dưới chân bàn nơi dây điện vắt qua"
    ],
    "correctIndex": 0,
    "hint": "Chạy vấp vào dây điện đang cắm bàn là rất dễ làm bàn là rơi trúng người.",
    "explanation": "Giữ khoảng cách khi bố mẹ là quần áo bảo vệ em khỏi bỏng và giật điện."
  },
  {
    "id": "G1_TECH_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phòng tránh bỏng từ bếp gas và bàn là",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi cần nhờ mẹ đang nấu ăn giúp một việc nhỏ không gấp, em nên gọi mẹ như thế nào cho an toàn?",
    "options": [
      "Lao nhanh tới giật mạnh vạt áo mẹ từ phía sau",
      "Ném một quả bóng mềm vào bếp báo hiệu cho mẹ",
      "Leo lên ghế cạnh bếp gas rồi vỗ vai mẹ",
      "Đứng cách xa cửa bếp gọi nhỏ rõ tiếng để mẹ nghe, không kéo tay mẹ bất ngờ"
    ],
    "correctIndex": 3,
    "hint": "Đừng làm người đang cầm nồi nóng bị giật mình đột ngột nhé.",
    "explanation": "Gọi rõ tiếng từ xa giữ an toàn cho cả hai khi bố mẹ đang nấu ăn."
  },
  {
    "id": "G1_TECH_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phòng tránh bỏng từ bếp gas và bàn là",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhóm đồ vật nào dưới đây đều có nguy cơ gây bỏng cao trong gia đình?",
    "options": [
      "Quyển sách toán, hộp bút sáp và đôi dép nhựa",
      "Cốc nhựa nguội, thước kẻ gỗ và chiếc cặp sách",
      "Chiếc gối mềm, chiếc chăn bông và lược chải tóc",
      "Bếp gas đang nấu, bàn là nóng và nồi cơm điện đang thoát hơi"
    ],
    "correctIndex": 3,
    "hint": "Hãy chọn nhóm các đồ vật tỏa ra nhiệt độ rất cao.",
    "explanation": "Bếp, bàn là và lỗ thoát hơi nồi cơm điện đều rất nóng, cần tuyệt đối tránh xa."
  },
  {
    "id": "G1_TECH_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Phòng tránh bỏng từ bếp gas và bàn là",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi vô tình thấy ngọn lửa nhỏ hoặc khói bốc lên từ ổ bếp, em cần làm gì đầu tiên?",
    "options": [
      "Lấy giấy màu quạt thật mạnh vào đám khói",
      "Chui vào trốn kín dưới gầm giường ngủ",
      "Hô to báo động cho người lớn trong nhà và rời ra nơi an toàn",
      "Cầm ngay tấm khăn khô nhỏ ném thử vào lửa"
    ],
    "correctIndex": 2,
    "hint": "Không tự xử lý lửa và không trốn kín nơi người lớn khó tìm thấy nhé.",
    "explanation": "Báo ngay cho người lớn và thoát ra nơi thoáng giúp đảm bảo an toàn tính mạng."
  },
  {
    "id": "G1_TECH_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Nhận biết vật sắc nhọn nguy hiểm trong nhà",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong gia đình, những đồ vật nào là vật sắc nhọn nguy hiểm em cần tránh xa?",
    "options": [
      "Quyển truyện tranh, cục tẩy và thước kẻ nhựa",
      "Cái bát nhựa, thìa ăn súp và cốc nước mát",
      "Chiếc khăn tắm mềm, gối ôm và gấu bông",
      "Dao gọt hoa quả, kéo lớn cắt vải, kim khâu và mảnh thủy tinh vỡ"
    ],
    "correctIndex": 3,
    "hint": "Những vật nào dễ làm rách, đứt da nếu em vô tình quẹt vào?",
    "explanation": "Dao, kéo lớn, kim và kính vỡ có cạnh sắc nhọn rất dễ gây thương tích chảy máu."
  },
  {
    "id": "G1_TECH_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Nhận biết vật sắc nhọn nguy hiểm trong nhà",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao em không nên tự dùng con dao sắc trong bếp để gọt táo hay cắt bánh?",
    "options": [
      "Vì tay em còn nhỏ chưa vững, dễ bị trượt dao đứt tay chảy máu",
      "Vì con dao chỉ dùng được khi đặt trên bàn học",
      "Vì con dao sẽ tự gãy làm đôi khi chạm vào táo",
      "Vì quả táo sẽ không còn ngon khi dùng dao cắt"
    ],
    "correctIndex": 0,
    "hint": "Mỗi khi muốn ăn trái cây gọt sẵn, em nên nhờ ai giúp nhỉ?",
    "explanation": "Dao bếp sắc bén chỉ dành cho người lớn; em hãy nhờ bố mẹ cắt sẵn cho an toàn."
  },
  {
    "id": "G1_TECH_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Nhận biết vật sắc nhọn nguy hiểm trong nhà",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chiếc kim khâu nhỏ rơi trên sàn nhà nguy hiểm như thế nào?",
    "options": [
      "Chiếc kim rất nặng làm thủng cả nền gạch hoa",
      "Chiếc kim có thể tỏa nhiệt làm nóng sàn nhà",
      "Mũi kim rất nhọn và khó nhìn thấy nên dễ đâm sâu vào bàn chân, ngón tay",
      "Chiếc kim làm sách vở bị nhăn nhúm"
    ],
    "correctIndex": 2,
    "hint": "Bé xíu nhưng dẫm phải kim khâu sẽ đau buốt lắm đấy.",
    "explanation": "Nếu thấy kim khâu rơi, em không tự nhặt bằng tay vội mà báo bố mẹ thu cất cẩn thận."
  },
  {
    "id": "G1_TECH_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Nhận biết vật sắc nhọn nguy hiểm trong nhà",
    "category": "application",
    "difficulty": "easy",
    "question": "Nếu không may làm rơi vỡ một chiếc cốc thủy tinh xuống sàn nhà, em nên làm gì?",
    "options": [
      "Lấy chân đá các mảnh thủy tinh vào dưới gầm bàn",
      "Đứng yên tránh xa các mảnh vỡ và gọi ngay bố mẹ tới dọn",
      "Đi chân trần bước qua chỗ vỡ để vào lấy chổi",
      "Ngồi bệt xuống dùng tay không nhặt từng mảnh kính"
    ],
    "correctIndex": 1,
    "hint": "Các mảnh thủy tinh nhỏ trong suốt rất dễ cứa rách bàn tay và bàn chân.",
    "explanation": "Giữ nguyên vị trí an toàn và báo người lớn dùng chổi, hốt rác dọn sạch là cách đúng nhất."
  },
  {
    "id": "G1_TECH_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Nhận biết vật sắc nhọn nguy hiểm trong nhà",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi em muốn cắt một sợi chỉ thừa hoặc mở một gói bánh dai khó xé, em nên làm gì?",
    "options": [
      "Lấy chiếc kéo to cắt gà ra tự bấm thật mạnh",
      "Nhờ bố mẹ hoặc anh chị lớn dùng kéo cắt giúp",
      "Dùng răng cắn mạnh để giật đứt vật cứng",
      "Lấy ngay con dao thái thịt trong bếp tự cắt"
    ],
    "correctIndex": 1,
    "hint": "Người lớn luôn sẵn sàng giúp em mở những gói đồ khó an toàn.",
    "explanation": "Nhờ người lớn hỗ trợ thay vì tự cầm vật sắc lớn giúp phòng tránh tai nạn đứt tay."
  },
  {
    "id": "G1_TECH_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Nhận biết vật sắc nhọn nguy hiểm trong nhà",
    "category": "application",
    "difficulty": "medium",
    "question": "Hành động nào an toàn khi em cần nhặt giúp mẹ một chiếc kéo lớn để trên bàn?",
    "options": [
      "Cầm phần lưỡi kim loại sắc rồi vẫy đi qua phòng",
      "Đưa mũi nhọn kéo chĩa thẳng về phía bụng mẹ",
      "Chạy thật nhanh trên sàn nhà khi đang cầm kéo",
      "Hỏi mẹ trước và chỉ cầm phần tay cầm khi lưỡi kéo đã khép kín"
    ],
    "correctIndex": 3,
    "hint": "Đừng bao giờ cầm vào phần lưỡi sắc của dao hay kéo nhé.",
    "explanation": "Luôn cầm ở cán, khép lưỡi kéo và đi chậm là quy tắc an toàn với mọi loại kéo."
  },
  {
    "id": "G1_TECH_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Nhận biết vật sắc nhọn nguy hiểm trong nhà",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Vì sao bố mẹ thường cất kim khâu, ghim bấm và dao cạo trong hộp kín đặt ở kệ cao?",
    "options": [
      "Để giữ đồ gọn gàng và tránh xa tầm với của trẻ nhỏ",
      "Để các đồ vật đó không bị mất màu sắc đẹp",
      "Để dễ bị rơi xuống sàn nhà khi mở cửa",
      "Để dùng chung làm đồ chơi lắp ráp"
    ],
    "correctIndex": 0,
    "hint": "Mắt bé có thể không thấy, nhưng đặt nơi cao là để bảo vệ chính em đấy.",
    "explanation": "Cất vật sắc nhọn trong hộp kín trên cao giảm tối đa nguy cơ trẻ nhỏ vô tình chạm phải."
  },
  {
    "id": "G1_TECH_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Nhận biết vật sắc nhọn nguy hiểm trong nhà",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu em bị đứt tay nhẹ chảy máu vì vô tình quẹt phải cạnh nhọn của đồ vật, em nên làm gì?",
    "options": [
      "Lấy giấy màu thủ công dán hồ đè lên vết thương",
      "Gọi ngay bố mẹ để rửa sạch vết thương bằng nước sạch và băng lại",
      "Giấu tay đi vì sợ bị mắng không dám nói với ai",
      "Lấy tay còn bẩn bóp chặt vào vết đứt"
    ],
    "correctIndex": 1,
    "hint": "Báo ngay cho người lớn sẽ giúp vết thương mau lành và không bị sưng đau.",
    "explanation": "Sơ cứu sạch sẽ đúng cách giúp ngăn bụi bẩn nhiễm trùng vào vết đứt."
  },
  {
    "id": "G1_TECH_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Nhận biết vật sắc nhọn nguy hiểm trong nhà",
    "category": "exam",
    "difficulty": "easy",
    "question": "So với kéo thủ công đầu tròn của học sinh lớp một, kéo lớn làm bếp khác ở điểm nào?",
    "options": [
      "Kéo bếp không thể cắt đứt bất cứ thứ gì",
      "Kéo bếp mềm hơn và chỉ cắt được giấy thủ công",
      "Kéo bếp nhỏ hơn và hoàn toàn an toàn để chơi",
      "Kéo bếp có mũi nhọn, lưỡi rất sắc và lớn hơn nên nguy hiểm hơn nhiều"
    ],
    "correctIndex": 3,
    "hint": "Chỉ kéo đầu tròn nhỏ mới phù hợp với bàn tay học sinh lớp một thôi.",
    "explanation": "Kéo lớn làm bếp cực kỳ sắc bén, trẻ nhỏ không được tự ý lấy sử dụng."
  },
  {
    "id": "G1_TECH_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Nhận biết vật sắc nhọn nguy hiểm trong nhà",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nhận xét nào đúng về các cạnh sắc của nắp hộp thiếc vừa mở hoặc mảnh sành vỡ?",
    "options": [
      "Cạnh mềm nhẵn như nhựa đồ chơi an toàn",
      "Có thể lấy làm thước kẻ đường thẳng trên vở",
      "Cạnh rất bén có thể cứa đứt tay nên không được nghịch hay thò tay vào",
      "An toàn tuyệt đối nếu cầm thật nhanh"
    ],
    "correctIndex": 2,
    "hint": "Đừng bao giờ luồn ngón tay vào trong chiếc vỏ hộp kim loại đã mở nhé.",
    "explanation": "Tránh xa các mép kim loại và mảnh vỡ sắc bén giúp giữ đôi bàn tay em luôn an toàn."
  },
  {
    "id": "G1_TECH_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với chai lọ hóa chất và thuốc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao em tuyệt đối không được tự ý mở nắp uống hoặc nghịch các chai nước tẩy rửa trong nhà?",
    "options": [
      "Vì chúng có màu sắc rất đẹp giống nước cam ngọt",
      "Vì chúng chứa hóa chất độc hại gây nguy hiểm cho sức khỏe và tính mạng",
      "Vì nắp chai sẽ tự bay đi mất không đậy lại được",
      "Vì mở ra sẽ làm sạch hết quần áo đang mặc"
    ],
    "correctIndex": 1,
    "hint": "Nước rửa chén, nước lau sàn hay thuốc tẩy đều không phải đồ uống đâu bé.",
    "explanation": "Hóa chất tẩy rửa rất độc nếu uống nhầm hoặc bắn vào mắt, tuyệt đối không nghịch ngợm."
  },
  {
    "id": "G1_TECH_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với chai lọ hóa chất và thuốc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi em bị sốt hay ho, ai là người được phép lấy thuốc cho em uống?",
    "options": [
      "Bố mẹ hoặc bác sĩ, người lớn chăm sóc em",
      "Bạn cùng lớp đưa cho em bất cứ viên nào",
      "Em tự mở tủ thuốc chọn viên nào có màu đẹp nhất",
      "Em tự uống thêm thật nhiều cho nhanh khỏi"
    ],
    "correctIndex": 0,
    "hint": "Thuốc chỉ chữa khỏi bệnh khi uống đúng loại và đúng liều lượng do người lớn cho.",
    "explanation": "Tuyệt đối không tự ý uống thuốc hay ăn những viên trông giống kẹo khi chưa hỏi bố mẹ."
  },
  {
    "id": "G1_TECH_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với chai lọ hóa chất và thuốc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhiều viên thuốc có màu đỏ, hồng, trắng tròn xoe rất giống đồ vật gì mà bé dễ nhầm?",
    "options": [
      "Cục tẩy hình vuông",
      "Chiếc bút sáp màu",
      "Hòn đá cuội to",
      "Viên kẹo ngọt"
    ],
    "correctIndex": 3,
    "hint": "Nhìn đẹp mắt như kẹo nhưng nếu ăn nhầm sẽ gây ngộ độc đấy.",
    "explanation": "Cảnh giác phân biệt thuốc và kẹo giúp phòng ngừa nguy cơ ngộ độc thuốc ở trẻ nhỏ."
  },
  {
    "id": "G1_TECH_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với chai lọ hóa chất và thuốc",
    "category": "application",
    "difficulty": "easy",
    "question": "Nếu em thấy một chai nước ngọt đặt gần khu vệ sinh chứa dung dịch màu lạ không có nhãn, em nên làm gì?",
    "options": [
      "Đổ ra tay rửa mặt cho mát và thơm",
      "Mở nắp uống thử một ngụm nhỏ xem có ngọt không",
      "Tuyệt đối không mở ra uống hay ngửi thử và báo hỏi người lớn",
      "Rủ bạn bè cùng nếm thử đoán xem là nước gì"
    ],
    "correctIndex": 2,
    "hint": "Đừng bao giờ uống thứ nước lạ không rõ nguồn gốc dù đựng trong chai nước ngọt.",
    "explanation": "Nhiều nhà hay sang chiết hóa chất vào chai cũ nên không được tự ý uống khi chưa hỏi."
  },
  {
    "id": "G1_TECH_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với chai lọ hóa chất và thuốc",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu không may nước rửa chén hoặc xà phòng bắn vào mắt làm cay xè, em cần làm gì?",
    "options": [
      "Lấy khăn lau bàn nhiều bụi chùi thẳng vào mắt",
      "Nhắm tịt mắt ngồi im trong góc phòng không kêu ai",
      "Dùng hai bàn tay dính xà phòng dụi thật mạnh vào mắt",
      "Gọi ngay bố mẹ và nhắm hờ mắt đi rửa dưới nước sạch mát"
    ],
    "correctIndex": 3,
    "hint": "Dụi tay mạnh chỉ làm mắt càng cay đỏ và tổn thương thêm thôi.",
    "explanation": "Rửa nhanh bằng nước sạch dịu dưới sự hỗ trợ của bố mẹ giúp đẩy chất kích ứng ra ngoài."
  },
  {
    "id": "G1_TECH_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với chai lọ hóa chất và thuốc",
    "category": "application",
    "difficulty": "medium",
    "question": "Mùi của các chai thuốc xịt côn trùng, nước tẩy bồn cầu hay keo dán công nghiệp có an toàn không?",
    "options": [
      "Có, hoàn toàn vô hại với tất cả mọi người",
      "Có, mùi thơm giống nước hoa trẻ em an toàn",
      "Có, ngửi càng nhiều càng giúp đầu óc sảng khoái",
      "Không, hít nhiều mùi hóa chất rất hại cho mũi, phổi và sức khỏe"
    ],
    "correctIndex": 3,
    "hint": "Khi bố mẹ đang dọn nhà vệ sinh bằng nước tẩy, em nên đứng chơi ở đâu?",
    "explanation": "Tránh xa và mở thoáng cửa nơi có mùi hóa chất giúp bảo vệ đường hô hấp của bé."
  },
  {
    "id": "G1_TECH_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với chai lọ hóa chất và thuốc",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Ký hiệu nào in trên chai lọ gia đình nhắc nhở chúng ta rằng bên trong rất nguy hiểm?",
    "options": [
      "Hình ông mặt trời cười tươi trên đám mây xanh",
      "Hình những bông hoa hồng nhiều màu sắc",
      "Hình chiếc cặp sách học sinh đeo vai",
      "Hình cảnh báo như đầu lâu, dấu chấm than hoặc ngọn lửa đỏ"
    ],
    "correctIndex": 3,
    "hint": "Bố mẹ luôn nhắc chú ý các nhãn dán màu đỏ hoặc cam cảnh báo trên vỏ chai.",
    "explanation": "Nhận biết sớm các biểu tượng cảnh báo giúp bé biết ngay đồ vật nào phải tránh xa."
  },
  {
    "id": "G1_TECH_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với chai lọ hóa chất và thuốc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi thấy em nhỏ hơn định cầm vào chai nước giặt quần áo mở nắp trên sàn, em nên làm gì?",
    "options": [
      "Nhẹ nhàng ngăn em lại và gọi bố mẹ cất ngay chai nước giặt lên cao",
      "Lấy đi chỗ khác tự mình mở ra ngửi thử xem sao",
      "Cổ vũ em mở nắp đổ nước giặt ra sàn cho có nhiều bọt",
      "Mặc kệ vì đó là chai nước của người lớn"
    ],
    "correctIndex": 0,
    "hint": "Vừa bảo vệ em nhỏ vừa nhờ bố mẹ cất đúng chỗ là hành động rất đáng khen.",
    "explanation": "Trẻ nhỏ rất tò mò nên anh chị lớn cần biết nhắc nhở, gọi người lớn xử lý an toàn kịp thời."
  },
  {
    "id": "G1_TECH_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với chai lọ hóa chất và thuốc",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nơi nào trong nhà phù hợp nhất để cất giữ tủ thuốc gia đình và các chai tẩy rửa?",
    "options": [
      "Đặt chung với chai nước uống ngọt trên bàn ăn",
      "Trên kệ cao có nắp đậy kín hoặc tủ có khóa ngoài tầm với của trẻ",
      "Trộn lẫn vào bên trong giỏ đựng đồ chơi của bé",
      "Ngay dưới gầm bàn học của học sinh lớp một"
    ],
    "correctIndex": 1,
    "hint": "Tách biệt hoàn toàn khỏi đồ ăn và đồ chơi giúp không ai bị lấy nhầm.",
    "explanation": "Bảo quản thuốc và hóa chất ở nơi cao kín là quy tắc vàng bảo vệ an toàn gia đình."
  },
  {
    "id": "G1_TECH_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Cẩn thận với chai lọ hóa chất và thuốc",
    "category": "exam",
    "difficulty": "medium",
    "question": "Quy tắc an toàn nào đúng nhất về thuốc và hóa chất đối với bé lớp một?",
    "options": [
      "Không tự ý cầm, ngửi, mở nắp hay nếm uống bất kỳ loại thuốc và hóa chất nào",
      "Có thể mở chai nước tẩy để ngửi thử mùi thơm",
      "Được nghịch nước rửa bát trong chậu miễn là không uống",
      "Được tự uống thuốc bổ nếu thấy hộp đẹp mắt"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ câu ngắn gọn: Hỏi bố mẹ trước khi chạm vào chai lọ lạ.",
    "explanation": "Luôn hỏi ý kiến người lớn giúp phòng tránh mọi tai nạn ngộ độc và kích ứng đáng tiếc."
  },
  {
    "id": "G1_TECH_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Cách ứng xử an toàn khi gặp sự cố nhỏ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi xảy ra sự cố nhỏ trong nhà như làm vỡ cốc hay bị xước tay, việc đầu tiên em cần làm là gì?",
    "options": [
      "Bình tĩnh và gọi ngay bố mẹ hoặc người lớn giúp đỡ",
      "Ngồi khóc lớn nhưng không chịu nói chuyện gì xảy ra",
      "Tự ý giấu đồ hỏng đi để không ai biết",
      "Sợ hãi chui vào gầm giường trốn kín"
    ],
    "correctIndex": 0,
    "hint": "Người lớn luôn muốn bảo vệ em hơn là mắng khi em biết báo tin kịp thời.",
    "explanation": "Gọi người lớn ngay giúp xử lý sự cố an toàn, ngăn vết thương nặng hơn hoặc tai nạn lan rộng."
  },
  {
    "id": "G1_TECH_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Cách ứng xử an toàn khi gặp sự cố nhỏ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi thấy bạn cùng lớp bị ngã đau hoặc bị kéo xước tay trong giờ thủ công, em nên làm gì?",
    "options": [
      "Cười đùa trêu bạn vì vụng về",
      "Tự ý lấy nước ngọt đổ lên chỗ xước của bạn",
      "Bỏ mặc bạn ngồi đó rồi tiếp tục chạy đi chơi",
      "Đỡ bạn ngồi yên hoặc chạy ngay đi báo cô giáo"
    ],
    "correctIndex": 3,
    "hint": "Cô giáo có hộp y tế sạch sẽ để chăm sóc vết thương cho bạn ngay đấy.",
    "explanation": "Giúp đỡ bạn và báo cô giáo thể hiện tình bạn tốt và kỹ năng ứng xử an toàn."
  },
  {
    "id": "G1_TECH_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Cách ứng xử an toàn khi gặp sự cố nhỏ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu không may làm đổ nước ra sàn gạch khiến sàn rất trơn, em nên xử lý thế nào?",
    "options": [
      "Chạy nhanh qua vũng nước để trượt cho vui",
      "Đặt một tờ giấy thủ công mỏng che lên trên vũng nước",
      "Báo người lớn hoặc lấy khăn khô lau sạch ngay để tránh trượt ngã",
      "Để nguyên đó không báo ai biết cả"
    ],
    "correctIndex": 2,
    "hint": "Nếu bố mẹ hay ông bà đi qua không nhìn thấy nước sẽ rất dễ ngã đau đấy.",
    "explanation": "Lau khô nước đổ ngay giữ lối đi an toàn, đặc biệt với người lớn tuổi và trẻ nhỏ."
  },
  {
    "id": "G1_TECH_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Cách ứng xử an toàn khi gặp sự cố nhỏ",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi em lỡ làm rơi một giọt nước nóng hoặc thấy chiếc quạt điện rung lắc kêu to lạ thường, em làm gì?",
    "options": [
      "Thử lấy khăn ướt quấn kín lên phích cắm điện",
      "Lùi ra xa an toàn và chạy đi gọi bố mẹ kiểm tra",
      "Ngậm ngón tay nhìn xem quạt có tự hỏng không",
      "Ngồi sát lại dùng tay đập mạnh vào quạt"
    ],
    "correctIndex": 1,
    "hint": "Đứng xa nguồn nguy hiểm rồi báo ngay là cách hành xử khôn ngoan nhất.",
    "explanation": "Tránh xa sự cố điện hay nhiệt và nhờ người lớn ngắt nguồn, xử lý đúng kỹ thuật."
  },
  {
    "id": "G1_TECH_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Cách ứng xử an toàn khi gặp sự cố nhỏ",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu em bị kẹp tay nhẹ vào khe cửa phòng, em cần nhớ bài học an toàn gì?",
    "options": [
      "Đứng chơi bám tay vào sát khe bản lề cửa",
      "Luôn sập thật mạnh cửa lại khi đang chạy qua",
      "Không đặt tay vào bản lề hay khe cửa và luôn đóng mở cửa nhẹ nhàng",
      "Thò ngón tay vào xem cánh cửa khép chặt ra sao"
    ],
    "correctIndex": 2,
    "hint": "Khe cửa khép lại tạo lực kẹp rất mạnh và đau đấy bé.",
    "explanation": "Cầm ở tay nắm cửa, tránh xa khe bản lề giúp em không bao giờ bị kẹp ngón tay."
  },
  {
    "id": "G1_TECH_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Cách ứng xử an toàn khi gặp sự cố nhỏ",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi ở nhà với ông bà mà em nhớ số điện thoại bố mẹ, điều đó có ích gì?",
    "options": [
      "Không có ích gì vì ở nhà lúc nào cũng an toàn",
      "Dùng để nghịch bấm gọi ngẫu nhiên trêu người lạ",
      "Dùng để chơi trò chơi đố số cả buổi tối",
      "Có thể nhờ ông bà gọi ngay hoặc liên lạc khi có việc cần gấp"
    ],
    "correctIndex": 3,
    "hint": "Nhớ tên bố mẹ, địa chỉ nhà và số điện thoại là kỹ năng sống rất quan trọng.",
    "explanation": "Ghi nhớ thông tin liên lạc khẩn cấp giúp em nhận được hỗ trợ nhanh chóng khi có sự cố."
  },
  {
    "id": "G1_TECH_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Cách ứng xử an toàn khi gặp sự cố nhỏ",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Trong nhà bị mất điện đột ngột vào buổi tối, em nên hành xử thế nào cho an toàn?",
    "options": [
      "Tự đi tìm que diêm hoặc bật lửa để soi đường",
      "Chạy nhanh khắp nhà trong bóng tối để tìm đồ chơi",
      "Ngồi yên tại chỗ hoặc bám nhẹ đi chậm tới chỗ bố mẹ, tránh chạy vấp đồ",
      "Đứng sát cửa sổ nhìn xuống và nghịch ổ cắm điện"
    ],
    "correctIndex": 2,
    "hint": "Chạy vội trong bóng tối rất dễ va vào cạnh bàn hay ngã cầu thang.",
    "explanation": "Giữ bình tĩnh và chờ người lớn bật đèn pin hoặc chiếu sáng đảm bảo an toàn."
  },
  {
    "id": "G1_TECH_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Cách ứng xử an toàn khi gặp sự cố nhỏ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu phát hiện có mùi khét như dây điện cháy ở phòng khách, nhưng chưa thấy lửa bùng lên, em cần làm gì?",
    "options": [
      "Không tự mở xem đồ điện, chạy ngay báo cho người lớn trong nhà biết",
      "Đi lấy một cốc nước đầy hắt lên ổ cắm điện",
      "Lấy chăn bông phủ lên kín chiếc ổ điện nóng",
      "Đóng chặt cửa phòng lại rồi đi ngủ tiếp"
    ],
    "correctIndex": 0,
    "hint": "Không bao giờ dùng nước cho sự cố nghi ngờ liên quan đến điện nhé.",
    "explanation": "Báo người lớn ngay giúp ngắt nguồn điện kịp thời, ngăn nguy cơ chập cháy lớn."
  },
  {
    "id": "G1_TECH_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Cách ứng xử an toàn khi gặp sự cố nhỏ",
    "category": "exam",
    "difficulty": "easy",
    "question": "Thái độ nào giúp em xử lý tốt hơn khi gặp một sự cố bất ngờ?",
    "options": [
      "Tự mình thử sửa lại ổ điện và đồ vỡ bằng tay",
      "Giữ bình tĩnh, tránh xa chỗ nguy hiểm và báo ngay người lớn",
      "Giấu nhẹm mọi chuyện không dám kể với bố mẹ",
      "Hoảng sợ la hét chạy thẳng vào chỗ có nguy hiểm"
    ],
    "correctIndex": 1,
    "hint": "Bình tĩnh luôn giúp em nghĩ ra hành động đúng nhất.",
    "explanation": "Ba bước bình tĩnh - tránh xa - gọi người lớn là chìa khóa xử lý an toàn mọi tình huống."
  },
  {
    "id": "G1_TECH_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Cách ứng xử an toàn khi gặp sự cố nhỏ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Việc nói thật ngay khi lỡ làm vỡ đồ hoặc gây sự cố nhỏ có lợi ích gì?",
    "options": [
      "Làm cho chiếc cốc vỡ tự lành lại như cũ",
      "Chắc chắn khiến em không bao giờ cần đi học nữa",
      "Giúp đồ vật tự động di chuyển vào sọt rác",
      "Giúp người lớn dọn dẹp an toàn kịp thời và không ai bị thương vì đồ vỡ"
    ],
    "correctIndex": 3,
    "hint": "Trung thực giúp bảo vệ chính em và mọi người xung quanh.",
    "explanation": "Nói thật kịp thời thể hiện sự dũng cảm, giúp xử lý nguy hiểm nhanh chóng nhất."
  },
  {
    "id": "G1_TECH_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết kỹ năng thủ công và an toàn lớp 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhìn lại cả năm học lớp một, những nhóm dụng cụ thủ công nào em đã làm quen?",
    "options": [
      "Chai nước rửa chén, nước tẩy và thuốc uống",
      "Giấy màu, bút sáp, thước kẻ, hồ dán và kéo đầu tròn an toàn",
      "Ổ điện tường, bật lửa, diêm và bình gas",
      "Dao lớn làm bếp, kim khâu, phích nước và bàn là"
    ],
    "correctIndex": 1,
    "hint": "Những người bạn nhỏ giúp em cắt, xé, dán, tô màu và gấp đồ chơi đấy.",
    "explanation": "Em đã làm chủ các dụng cụ thủ công an toàn để tự tạo nên nhiều sản phẩm xinh xắn."
  },
  {
    "id": "G1_TECH_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết kỹ năng thủ công và an toàn lớp 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kỹ năng thủ công nào giúp em ghép mái tam giác, tường vuông, cửa chữ nhật thành bức tranh?",
    "options": [
      "Kỹ năng sắp xếp sách vở theo thời khóa biểu",
      "Kỹ năng xé dán các hình cơ bản",
      "Kỹ năng lau khô tay trước khi bấm công tắc",
      "Kỹ năng rửa sạch bảng con sau giờ học"
    ],
    "correctIndex": 1,
    "hint": "Mái nhà, bức tường và cái cây xanh được tạo từ các mảnh giấy màu dán lên nền.",
    "explanation": "Xé dán giúp em nhận biết hình học cơ bản, phối màu đẹp và rèn đôi tay khéo léo."
  },
  {
    "id": "G1_TECH_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết kỹ năng thủ công và an toàn lớp 1",
    "category": "theory",
    "difficulty": "easy",
    "question": "Những đồ chơi giấy đơn giản nào em đã học cách gấp từ tờ giấy thủ công?",
    "options": [
      "Chiếc ghế gỗ cao, bảng đen và cặp sách vải",
      "Bút chì gỗ, cục tẩy và gọt bút chì",
      "Chiếc quạt giấy, chiếc mũ giấy, con thuyền và máy bay giấy",
      "Chiếc cốc thủy tinh, con dao gọt và bàn là điện"
    ],
    "correctIndex": 2,
    "hint": "Hãy nhớ lại các bài gấp nếp đều tay và đặt trùng mép giấy nhé.",
    "explanation": "Gấp giấy giúp rèn tính cẩn thận, khéo léo và mang lại niềm vui sáng tạo từ tờ giấy nhỏ."
  },
  {
    "id": "G1_TECH_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết kỹ năng thủ công và an toàn lớp 1",
    "category": "application",
    "difficulty": "easy",
    "question": "Sau mỗi giờ học thủ công trên lớp, ba việc tốt em cần luôn nhớ thực hiện là gì?",
    "options": [
      "Cất gọn đồ dùng, gom giấy vụn bỏ thùng rác và rửa tay sạch sẽ",
      "Nhét hết đồ ướt vào cặp và chạy ngay ra sân",
      "Để rác tại bàn, mở lưỡi kéo và quên đậy nắp hồ",
      "Đổ hồ ra bàn, thổi giấy sang bạn và ăn bánh ngay"
    ],
    "correctIndex": 0,
    "hint": "Ba bước gọn - sạch - khỏe này giúp góc học tập luôn xinh đẹp.",
    "explanation": "Thói quen ngăn nắp và giữ vệ sinh sau khi làm bài theo em suốt những năm học tới."
  },
  {
    "id": "G1_TECH_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết kỹ năng thủ công và an toàn lớp 1",
    "category": "application",
    "difficulty": "medium",
    "question": "Để sách vở, bút chì, tẩy và bảng con luôn bền đẹp, em nên làm gì hằng ngày?",
    "options": [
      "Mang tất cả sách vở cả tuần làm nặng trĩu vai",
      "Vẽ nguệch ngoạc lên sách và bẻ vụn cục tẩy mới",
      "Bọc sách, cất đồ gọn trong hộp bút, xếp cặp theo thời khóa biểu",
      "Cất bảng đầy bụi phấn xen vào vở tập viết"
    ],
    "correctIndex": 2,
    "hint": "Em đã học rất kỹ ở chặng giữ gìn đồ dùng học tập rồi đúng không?",
    "explanation": "Chăm chút đồ dùng mỗi ngày giúp em học tập tốt hơn và tiết kiệm cho gia đình."
  },
  {
    "id": "G1_TECH_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết kỹ năng thủ công và an toàn lớp 1",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong các nhóm vật dụng trong nhà sau đây, nhóm nào an toàn cho bé lớp một?",
    "options": [
      "Chai nước tẩy, nước rửa chén và lọ thuốc uống",
      "Bàn là nóng, ấm nước sôi và ổ điện hở dây",
      "Dao gọt hoa quả, kéo cắt vải lớn và kim khâu",
      "Khăn mặt, lược chải tóc, cốc nhựa nguội và gối bông"
    ],
    "correctIndex": 3,
    "hint": "Hãy chọn nhóm không sắc, không nóng, không điện và không độc hại.",
    "explanation": "Phân biệt rõ đồ an toàn và đồ nguy hiểm giúp em tự bảo vệ mình mỗi ngày ở nhà."
  },
  {
    "id": "G1_TECH_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết kỹ năng thủ công và an toàn lớp 1",
    "category": "advanced",
    "difficulty": "medium",
    "question": "Khi làm một sản phẩm thủ công sáng tạo tặng người thân, điều nào giúp sản phẩm đẹp và ý nghĩa nhất?",
    "options": [
      "Dùng nhiều hồ dán làm ướt nhăn toàn bộ tấm thiệp",
      "Nhờ người khác làm hết rồi chỉ ký tên mình vào",
      "Làm vội vàng thật nhanh không cần đặt trùng mép giấy",
      "Làm cẩn thận từ khâu chọn màu, xé gấp cân đối đến dán phẳng sạch sẽ"
    ],
    "correctIndex": 3,
    "hint": "Tình cảm của em thể hiện ngay trong sự cẩn thận ở từng nếp gấp, nét tô.",
    "explanation": "Tự tay chăm chút sản phẩm sạch đẹp là món quà ý nghĩa nhất tặng bố mẹ, thầy cô."
  },
  {
    "id": "G1_TECH_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết kỹ năng thủ công và an toàn lớp 1",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu thấy trong phòng khách có một ổ điện bị vỡ nắp nhựa và bên cạnh đặt phích nước nóng, em nên làm gì?",
    "options": [
      "Không đến gần, nhắc em nhỏ tránh xa và gọi ngay bố mẹ tới xử lý",
      "Đứng sát ổ điện quan sát xem nước nóng có bốc khói không",
      "Lấy kéo đầu tròn thử vặn lại nắp ổ điện bị vỡ",
      "Tự tay bê phích nước sang chỗ khác rồi bịt ổ điện bằng giấy màu"
    ],
    "correctIndex": 0,
    "hint": "Cả điện lẫn nước nóng đều là hai nguy cơ lớn nên phải báo người lớn ngay.",
    "explanation": "Nhận diện nguy hiểm kép, giữ khoảng cách và gọi người lớn giúp phòng ngừa tai nạn nghiêm trọng."
  },
  {
    "id": "G1_TECH_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết kỹ năng thủ công và an toàn lớp 1",
    "category": "exam",
    "difficulty": "easy",
    "question": "Quy tắc nào luôn đúng khi dùng kéo thủ công, gọt bút chì và đồ dùng học tập?",
    "options": [
      "Sử dụng đúng công dụng, cẩn thận khi cầm và cất gọn sau khi dùng",
      "Tháo rời lưỡi dao gọt để làm đồ chơi nhỏ",
      "Cầm chạy nhảy khắp lớp khi mở rộng lưỡi kéo",
      "Quẹt thử đầu bút chì vào tay bạn ngồi cạnh"
    ],
    "correctIndex": 0,
    "hint": "Dùng đúng cách vừa giúp đồ bền lâu vừa giữ an toàn cho mọi người.",
    "explanation": "Tính cẩn thận và tôn trọng quy tắc an toàn là hành trang tuyệt vời khi chuẩn bị lên lớp hai."
  },
  {
    "id": "G1_TECH_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Tổng kết kỹ năng thủ công và an toàn lớp 1",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chuẩn bị bước sang lớp hai, em cảm thấy tự hào nhất vì đã rèn được những thói quen nào?",
    "options": [
      "Biết quên sách vở để bố mẹ sáng nào cũng soạn hộ",
      "Biết vứt giấy vụn bừa bãi và vẽ bậy lên sách mới",
      "Biết sáng tạo thủ công, giữ đồ dùng ngăn nắp và tự bảo vệ an toàn ở nhà",
      "Biết nghịch ổ điện, dao kéo và phích nước mà không sợ"
    ],
    "correctIndex": 2,
    "hint": "Hãy chọn câu nói về những kỹ năng tốt đẹp em đã học cả năm qua.",
    "explanation": "Kỹ năng thủ công khéo léo, ngăn nắp và tự giác giữ an toàn sẽ đồng hành cùng em lên lớp hai."
  }
];

export const getQuestionsByWeekTech1 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_TECH1.filter(q => q.week === num);
};

export const getFilteredQuestionsTech1 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_TECH1];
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
