// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH TỰ NHIÊN & XÃ HỘI LỚP 1
// CHUẨN CHƯƠNG TRÌNH GIÁO DỤC PHỔ THÔNG GDPT 2018
// 35 TUẦN HỌC - 350 CÂU HỎI TRỰC QUAN, CHÍNH XÁC & LỜI GIẢI CHI TIẾT

export const STAGES_SCI1 = [
  {
    "id": 1,
    "title": "Chặng 1: Gia Đình & Ngôi Nhà An Toàn",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Tìm hiểu về gia đình, ngôi nhà, đồ dùng trong nhà và cách giữ an toàn khi ở nhà",
    "icon": "BookOpen",
    "color": "from-amber-400 to-orange-500"
  },
  {
    "id": 2,
    "title": "Chặng 2: Trường Học & Cộng Đồng",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Khám phá lớp học, trường học, cuộc sống xung quanh và an toàn trên đường đi học",
    "icon": "Compass",
    "color": "from-emerald-400 to-teal-500"
  },
  {
    "id": 3,
    "title": "Chặng 3: Thực Vật & Động Vật Quanh Em",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Nhận biết cây xanh, con vật, cách chăm sóc và giữ an toàn khi tiếp xúc",
    "icon": "Award",
    "color": "from-blue-400 to-indigo-500"
  },
  {
    "id": 4,
    "title": "Chặng 4: Cơ Thể, Giác Quan & Bầu Trời",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Chăm sóc cơ thể, bảo vệ giác quan, quan sát bầu trời và thời tiết",
    "icon": "GraduationCap",
    "color": "from-pink-400 to-rose-500"
  }
];

export const TOPIC_CATEGORIES_SCI1 = [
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

export const WEEKS_METADATA_SCI1 = {
  "1": {
    "title": "Gia đình em",
    "desc": "Các thành viên trong gia đình và sự yêu thương, gắn bó giữa mọi người."
  },
  "2": {
    "title": "Chia sẻ việc nhà",
    "desc": "Những việc vừa sức giúp ông bà, bố mẹ và giữ nếp sống gọn gàng."
  },
  "3": {
    "title": "Ngôi nhà của em",
    "desc": "Các loại nhà ở phổ biến và các phòng sinh hoạt chính trong gia đình."
  },
  "4": {
    "title": "Vệ sinh nhà ở sạch sẽ",
    "desc": "Giữ gìn nhà cửa thoáng mát, sạch bụi bẩn và bỏ rác đúng nơi quy định."
  },
  "5": {
    "title": "Đồ dùng trong gia đình",
    "desc": "Nhận biết tên gọi, công dụng của đồ dùng quen thuộc trong từng phòng."
  },
  "6": {
    "title": "Sử dụng và bảo quản đồ dùng",
    "desc": "Dùng đồ vật cẩn thận, tiết kiệm điện nước và giữ đồ bền đẹp."
  },
  "7": {
    "title": "Phòng tránh bỏng và điện giật",
    "desc": "Nhận biết vật nóng, ổ điện nguy hiểm và cách giữ an toàn ở nhà."
  },
  "8": {
    "title": "Phòng tránh ngã và đứt tay",
    "desc": "Cẩn thận với dao kéo, vật sắc nhọn, sàn ướt và cầu thang cao."
  },
  "9": {
    "title": "Ôn tập Gia đình và Ngôi nhà",
    "desc": "Củng cố kiến thức về gia đình yêu thương và kỹ năng sống an toàn tại nhà."
  },
  "10": {
    "title": "Lớp học thân yêu",
    "desc": "Làm quen với cô giáo, bạn bè và các đồ dùng trong lớp học."
  },
  "11": {
    "title": "Giữ gìn lớp học sạch đẹp",
    "desc": "Cùng bạn trực nhật, giữ bàn ghế sạch sẽ và không vứt rác bừa bãi."
  },
  "12": {
    "title": "Trường học của em",
    "desc": "Khám phá các phòng chức năng, sân trường và người làm việc ở trường."
  },
  "13": {
    "title": "Hoạt động ở trường",
    "desc": "Tham gia học tập, vui chơi giờ ra chơi và lễ nghi chào hỏi thầy cô."
  },
  "14": {
    "title": "An toàn khi vui chơi ở trường",
    "desc": "Tránh xô đẩy, leo trèo nguy hiểm và biết báo cô khi có bạn bị đau."
  },
  "15": {
    "title": "Cuộc sống xung quanh em",
    "desc": "Quan sát làng xóm, phố phường, chợ, công viên và nghề nghiệp quanh em."
  },
  "16": {
    "title": "Cùng nhau bảo vệ môi trường sống",
    "desc": "Giữ gìn đường làng ngõ xóm xanh sạch đẹp và tôn trọng mọi người."
  },
  "17": {
    "title": "An toàn trên đường đi học",
    "desc": "Nhận biết vỉa hè, vạch qua đường, đèn giao thông và đi đường an toàn."
  },
  "18": {
    "title": "Ôn tập Trường học và Cộng đồng",
    "desc": "Tổng hợp kiến thức về trường lớp, cộng đồng xung quanh và an toàn giao thông."
  },
  "19": {
    "title": "Cây xanh quanh em",
    "desc": "Nhận biết các loài cây quen thuộc ở sân trường, vườn nhà và công viên."
  },
  "20": {
    "title": "Các bộ phận bên ngoài của cây",
    "desc": "Phân biệt rễ, thân, lá, hoa, quả và đặc điểm nổi bật của từng bộ phận."
  },
  "21": {
    "title": "Ích lợi của cây xanh",
    "desc": "Hiểu vai trò của cây cho bóng mát, không khí trong lành, hoa quả và gỗ."
  },
  "22": {
    "title": "Chăm sóc và bảo vệ cây",
    "desc": "Tưới nước, bắt sâu, không bẻ cành hái hoa và biết trồng thêm cây mới."
  },
  "23": {
    "title": "Con vật quanh em",
    "desc": "Quan sát tên gọi, nơi sống của các loài vật nuôi và vật sống tự nhiên."
  },
  "24": {
    "title": "Các bộ phận bên ngoài của con vật",
    "desc": "Nhận biết đầu, mình, chân, cánh, vây và đuôi của những loài vật gần gũi."
  },
  "25": {
    "title": "Ích lợi của động vật",
    "desc": "Biết vai trò của con vật trong đời sống như giữ nhà, cho trứng, sữa và làm đẹp."
  },
  "26": {
    "title": "Chăm sóc và giữ an toàn với con vật",
    "desc": "Yêu thương vật nuôi và phòng tránh bị cắn, đốt, đá hay cào cấu."
  },
  "27": {
    "title": "Ôn tập Thực vật và Động vật",
    "desc": "Tổng hợp kiến thức về đặc điểm, lợi ích và cách bảo vệ cây cối, con vật."
  },
  "28": {
    "title": "Cơ thể của em",
    "desc": "Nhận biết các bộ phận bên ngoài cơ thể và đặc điểm riêng của mỗi người."
  },
  "29": {
    "title": "Năm giác quan kỳ diệu",
    "desc": "Khám phá chức năng của mắt, tai, mũi, lưỡi và da trong cuộc sống."
  },
  "30": {
    "title": "Bảo vệ giác quan khỏe mạnh",
    "desc": "Giữ gìn đôi mắt, đôi tai, mũi, miệng và làn da trước tác động có hại."
  },
  "31": {
    "title": "Ăn uống đủ chất và hợp vệ sinh",
    "desc": "Ăn đa dạng thực phẩm sạch, uống đủ nước và rửa tay trước khi ăn."
  },
  "32": {
    "title": "Giữ vệ sinh thân thể và vận động",
    "desc": "Đánh răng, tắm rửa hằng ngày, ngủ đúng giờ và tập thể dục thường xuyên."
  },
  "33": {
    "title": "Bầu trời ban ngày và ban đêm",
    "desc": "Quan sát Mặt Trời, mây, ánh sáng ban ngày cùng Mặt Trăng, ngôi sao ban đêm."
  },
  "34": {
    "title": "Thời tiết và cách chọn trang phục",
    "desc": "Phân biệt trời nắng, mưa, gió, nóng, lạnh và mặc quần áo phù hợp."
  },
  "35": {
    "title": "Ôn tập Cơ thể, Giác quan và Bầu trời",
    "desc": "Tổng hợp kiến thức chăm sóc bản thân, quan sát bầu trời và thích ứng thời tiết."
  }
};

export const QUESTION_BANK_SCI1 = [
  {
    "id": "G1_SCI_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gia đình em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Gia đình nào dưới đây gồm có ông bà, bố mẹ và các con cùng chung sống?",
    "options": [
      "Gia đình nhiều thế hệ",
      "Nhóm bạn cùng lớp",
      "Đội bóng đá nhi đồng",
      "Gia đình chỉ có bố mẹ"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ lại tên gọi gia đình có từ ba thế hệ trở lên sống chung một mái nhà.",
    "explanation": "Gia đình có ông bà, bố mẹ và các con cùng chung sống được gọi là gia đình nhiều thế hệ."
  },
  {
    "id": "G1_SCI_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gia đình em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi bố mẹ bế và chăm sóc em bé mới sinh, em thấy mọi người trong gia đình nên có thái độ thế nào?",
    "options": [
      "Yêu thương và quan tâm lẫn nhau",
      "Bỏ đi chơi không giúp đỡ gì",
      "Tranh giành đồ chơi của em bé",
      "Cáu gắt và không nói chuyện"
    ],
    "correctIndex": 0,
    "hint": "Tình cảm giữa các thành viên giúp ngôi nhà luôn vui vẻ và ấm áp.",
    "explanation": "Các thành viên trong gia đình cần yêu thương, quan tâm và chia sẻ niềm vui cùng nhau."
  },
  {
    "id": "G1_SCI_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gia đình em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ai là người sinh ra bố hoặc mẹ của em?",
    "options": [
      "Bác hàng xóm",
      "Anh chị họ",
      "Cô giáo",
      "Ông bà"
    ],
    "correctIndex": 3,
    "hint": "Người lớn tuổi hơn bố mẹ và được em gọi bằng hai tiếng thân thương mỗi dịp về quê hoặc ở cùng nhà.",
    "explanation": "Ông bà là người sinh ra bố hoặc mẹ của em, luôn yêu thương và dạy bảo con cháu."
  },
  {
    "id": "G1_SCI_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gia đình em",
    "category": "application",
    "difficulty": "medium",
    "question": "Sáng chủ nhật, gia đình Lan cùng nhau đi thăm ông bà. Lan nên chào ông bà thế nào cho ngoan?",
    "options": [
      "Gọi trống không tên ông bà",
      "Đứng im không nói lời nào",
      "Chạy thẳng vào phòng bật tivi",
      "Khoanh tay lễ phép chào ông bà"
    ],
    "correctIndex": 3,
    "hint": "Lời chào lễ phép thể hiện sự kính trọng đối với người lớn tuổi trong nhà.",
    "explanation": "Con cháu cần khoanh tay, nhìn mặt và chào ông bà thật lễ phép khi đến thăm."
  },
  {
    "id": "G1_SCI_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gia đình em",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao chúng ta nên thường xuyên kể chuyện học tập ở lớp cho bố mẹ nghe?",
    "options": [
      "Để bố mẹ hiểu, chia sẻ và động viên em",
      "Để em được nghỉ học ở nhà",
      "Để không phải đi ngủ đúng giờ",
      "Để bố mẹ làm hết bài tập hộ em"
    ],
    "correctIndex": 0,
    "hint": "Chia sẻ hằng ngày giúp tình cảm gia đình thêm gắn bó.",
    "explanation": "Kể chuyện ở lớp giúp bố mẹ nắm được việc học của con, cùng chia sẻ niềm vui và động viên con tiến bộ."
  },
  {
    "id": "G1_SCI_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gia đình em",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu em nhỏ vô tình làm rơi cốc nhựa của anh, người anh nên ứng xử ra sao?",
    "options": [
      "Giấu hết đồ chơi của em đi",
      "Nhắc em cẩn thận và cùng em nhặt lên",
      "Đẩy em ngã xuống nền nhà",
      "Quát mắng thật to khiến em khóc"
    ],
    "correctIndex": 1,
    "hint": "Anh chị lớn cần biết nhường nhịn và hướng dẫn em nhỏ nhẹ nhàng.",
    "explanation": "Khi em vô tình làm rơi đồ, anh chị nên nói nhẹ nhàng, nhắc em cẩn thận và cùng nhặt lại đồ dùng."
  },
  {
    "id": "G1_SCI_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gia đình em",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bức ảnh chụp cả ông bà, bố mẹ, anh chị và em cười tươi bên nhau cho thấy điều gì?",
    "options": [
      "Chỉ có một người sống trong nhà",
      "Các bạn đang thi chạy ở sân trường",
      "Sự gắn bó, hạnh phúc của các thành viên gia đình",
      "Mọi người đang tranh cãi với nhau"
    ],
    "correctIndex": 2,
    "hint": "Hãy chú ý đến nét mặt và sự quây quần của mọi người trong bức ảnh.",
    "explanation": "Ảnh chụp gia đình sum họp thể hiện sự gắn bó, yêu thương và hạnh phúc của mọi người trong nhà."
  },
  {
    "id": "G1_SCI_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gia đình em",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi mẹ bị ốm phải nằm nghỉ, hành động nào của em thể hiện tình yêu thương mẹ nhất?",
    "options": [
      "Bày đồ chơi lộn xộn quanh giường",
      "Kéo chăn rủ mẹ đi đá bóng",
      "Lấy nước ấm cho mẹ và giữ yên lặng",
      "Mở nhạc thật to để mẹ nghe"
    ],
    "correctIndex": 2,
    "hint": "Người ốm cần được nghỉ ngơi yên tĩnh và uống nước đầy đủ.",
    "explanation": "Khi mẹ bị ốm, em nên đi nhẹ, nói khẽ, giữ yên lặng và giúp những việc nhỏ như lấy nước ấm cho mẹ."
  },
  {
    "id": "G1_SCI_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gia đình em",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ngày sinh nhật của bố, món quà nào tuy đơn giản nhưng làm bố rất vui?",
    "options": [
      "Một món đồ em lén lấy của bạn",
      "Tấm thiệp do em tự vẽ và lời chúc tốt đẹp",
      "Lời hứa sẽ xem tivi suốt cả đêm",
      "Một đống giấy vụn em xé từ vở"
    ],
    "correctIndex": 1,
    "hint": "Món quà ý nghĩa nhất với bố mẹ là tấm lòng yêu thương của con cái.",
    "explanation": "Tấm thiệp tự tay làm kèm lời chúc chân thành thể hiện tình cảm của em dành cho bố."
  },
  {
    "id": "G1_SCI_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Gia đình em",
    "category": "exam",
    "difficulty": "hard",
    "question": "Mỗi gia đình có thể khác nhau về số người nhưng đều có điểm chung tốt đẹp nào?",
    "options": [
      "Ai cũng làm cùng một nghề giống nhau",
      "Mọi người đều có cùng một ngày sinh",
      "Nhà nào cũng có đúng hai tầng giống nhau",
      "Các thành viên luôn yêu thương và chăm sóc nhau"
    ],
    "correctIndex": 3,
    "hint": "Điều quan trọng nhất tạo nên tổ ấm không nằm ở số lượng người hay kiểu nhà.",
    "explanation": "Dù ít hay nhiều thành viên, gia đình nào cũng gắn kết nhờ tình yêu thương và sự chăm sóc lẫn nhau."
  },
  {
    "id": "G1_SCI_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chia sẻ việc nhà",
    "category": "theory",
    "difficulty": "easy",
    "question": "Việc làm nào sau đây phù hợp với sức của học sinh lớp 1 khi ở nhà?",
    "options": [
      "Đứng lên ghế cao lau cửa kính ngoài ban công",
      "Tự gấp chăn màn và xếp gọn đồ chơi",
      "Sửa chữa dây điện trên trần nhà",
      "Bê bình ga nặng ra ngoài sân"
    ],
    "correctIndex": 1,
    "hint": "Hãy chọn việc nhẹ nhàng, an toàn và em có thể tự làm hằng ngày.",
    "explanation": "Học sinh lớp 1 có thể tự làm những việc vừa sức như gấp chăn màn, xếp gọn đồ chơi và sách vở."
  },
  {
    "id": "G1_SCI_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chia sẻ việc nhà",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sau khi học bài xong trên bàn học, em nên làm gì?",
    "options": [
      "Xếp gọn sách vở, bút thước vào đúng chỗ",
      "Vứt bút chì xuống gầm giường",
      "Để nguyên sách vở bừa bãi trên mặt bàn",
      "Chờ bố mẹ dọn hộ mỗi tối"
    ],
    "correctIndex": 0,
    "hint": "Thói quen tự giác giúp góc học tập luôn ngăn nắp.",
    "explanation": "Xếp gọn đồ dùng học tập sau khi dùng xong giúp bàn học gọn gàng và dễ tìm khi cần."
  },
  {
    "id": "G1_SCI_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chia sẻ việc nhà",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mẹ đang dọn mâm cơm tối, em có thể giúp mẹ việc nào sau đây?",
    "options": [
      "Châm lửa bật bếp ga",
      "Xếp bát đũa nhựa hoặc khăn ăn lên bàn",
      "Bưng nồi canh đang sôi nóng",
      "Dùng dao sắc thái thịt hộ mẹ"
    ],
    "correctIndex": 1,
    "hint": "Chọn việc không liên quan đến lửa, vật sắc nhọn hay đồ quá nóng.",
    "explanation": "Em có thể giúp mẹ xếp đũa, khăn ăn hoặc những đồ nhẹ không nóng trước bữa cơm."
  },
  {
    "id": "G1_SCI_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chia sẻ việc nhà",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi thấy ông đang tưới cây ngoài hiên, em nên làm gì để chia sẻ cùng ông?",
    "options": [
      "Bẻ lá cây vứt xuống sân cho vui",
      "Ngồi trong nhà kêu nóng không ra",
      "Xịt nước mạnh làm gãy thân hoa",
      "Cầm bình tưới nhỏ phụ ông tưới chậu hoa thấp"
    ],
    "correctIndex": 3,
    "hint": "Giúp ông bằng dụng cụ nhỏ vừa tay sẽ rất vui và an toàn.",
    "explanation": "Phụ ông tưới những chậu cây thấp bằng bình nhỏ là việc vừa sức giúp em rèn tính chăm chỉ."
  },
  {
    "id": "G1_SCI_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chia sẻ việc nhà",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao mỗi thành viên trong gia đình đều nên cùng chia sẻ việc nhà?",
    "options": [
      "Để không ai có thời gian nghỉ ngơi",
      "Để nhà cửa gọn gàng và bố mẹ đỡ vất vả",
      "Để em được bỏ bê việc học ở lớp",
      "Để đồ đạc trong nhà dễ bị hỏng hơn"
    ],
    "correctIndex": 1,
    "hint": "Nhiều người cùng làm sẽ nhanh xong và ai cũng cảm thấy vui vẻ hơn.",
    "explanation": "Chia sẻ việc nhà giúp công việc nhẹ nhàng hơn, nhà cửa sạch đẹp và tăng sự gắn kết gia đình."
  },
  {
    "id": "G1_SCI_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chia sẻ việc nhà",
    "category": "application",
    "difficulty": "medium",
    "question": "Sau khi chơi xong ở phòng khách, Nam để ô tô đồ chơi rải đầy lối đi. Điều gì có thể xảy ra?",
    "options": [
      "Đồ chơi sẽ tự bay về hộp đựng",
      "Mọi người đi qua dễ vấp phải và bị ngã",
      "Phòng khách tự nhiên trở nên rộng hơn",
      "Cả nhà đi lại nhanh chóng hơn"
    ],
    "correctIndex": 1,
    "hint": "Đồ vật nằm chắn ngang lối đi luôn tiềm ẩn nguy hiểm.",
    "explanation": "Đồ chơi để bừa bãi trên sàn nhà rất dễ khiến người nhà vấp phải, trượt ngã hoặc dẫm hỏng đồ."
  },
  {
    "id": "G1_SCI_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chia sẻ việc nhà",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu bố mẹ nhờ em mang quần áo khô từ trong rổ ra ghế để gấp, em nên làm thế nào?",
    "options": [
      "Vui vẻ làm ngay và gấp những chiếc khăn nhỏ",
      "Chờ đến sáng hôm sau mới làm",
      "Nói mệt rồi chạy ra ngoài chơi",
      "Đổ tung quần áo ra khắp sàn nhà"
    ],
    "correctIndex": 0,
    "hint": "Thái độ sẵn sàng giúp đỡ giúp không khí gia đình luôn đầm ấm.",
    "explanation": "Khi được nhờ việc vừa sức, em nên vui vẻ thực hiện ngay để chia sẻ công việc với bố mẹ."
  },
  {
    "id": "G1_SCI_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chia sẻ việc nhà",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi cả nhà cùng dọn dẹp vào cuối tuần, việc phân công theo sức khỏe mỗi người có lợi ích gì?",
    "options": [
      "Trẻ nhỏ sẽ bị làm những việc quá nguy hiểm",
      "Chỉ một mình mẹ phải làm hết mọi việc",
      "Không ai hoàn thành được phần việc của mình",
      "Ai cũng làm việc an toàn và hoàn thành nhanh"
    ],
    "correctIndex": 3,
    "hint": "Người lớn làm việc nặng, trẻ em làm việc nhẹ sẽ hợp lý nhất.",
    "explanation": "Phân công công việc phù hợp lứa tuổi giúp mọi người đều được góp sức mà vẫn đảm bảo an toàn."
  },
  {
    "id": "G1_SCI_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chia sẻ việc nhà",
    "category": "exam",
    "difficulty": "medium",
    "question": "Bạn Hà tự mang giày dép xếp ngay ngắn lên kệ sau khi đi học về. Thói quen này giúp gì cho Hà?",
    "options": [
      "Làm mất thời gian nghỉ ngơi của cả nhà",
      "Rèn tính tự lập và giữ lối vào gọn gàng",
      "Làm kệ giày nhanh bị gãy hỏng",
      "Khiến bạn bị muộn học vào sáng hôm sau"
    ],
    "correctIndex": 1,
    "hint": "Hãy nghĩ đến lợi ích lâu dài khi tự giữ gìn đồ dùng cá nhân.",
    "explanation": "Xếp giày dép gọn gàng giúp cửa ra vào sạch đẹp, dễ tìm giày và rèn luyện tính tự lập cho em."
  },
  {
    "id": "G1_SCI_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chia sẻ việc nhà",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cuối ngày, bố khen em vì đã tự giác dọn bàn học và bỏ quần áo bẩn vào sọt. Điều đó có ý nghĩa gì?",
    "options": [
      "Bố muốn em nghỉ học để làm việc nhà cả ngày",
      "Từ ngày mai em không cần dọn nữa",
      "Em phải làm thay toàn bộ việc của người lớn",
      "Bố ghi nhận sự cố gắng và khuyến khích em duy trì thói quen tốt"
    ],
    "correctIndex": 3,
    "hint": "Lời khen là sự động viên giúp em tiếp tục sống ngăn nắp, có trách nhiệm.",
    "explanation": "Lời khen của bố giúp em vui hơn và biết rằng mình đang xây dựng những thói quen tốt, có ích."
  },
  {
    "id": "G1_SCI_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Ngôi nhà của em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngôi nhà mang lại ích lợi gì lớn nhất cho gia đình em?",
    "options": [
      "Chỉ dùng để cất xe đạp ngoài trời",
      "Là nơi luôn ồn ào như ngoài chợ",
      "Là nơi ở, che nắng che mưa và nghỉ ngơi an toàn",
      "Chỉ để trồng hoa trên mái nhà"
    ],
    "correctIndex": 2,
    "hint": "Hãy nghĩ vì sao mọi người đều trở về nhà sau giờ học và giờ làm.",
    "explanation": "Ngôi nhà giúp gia đình che nắng, che mưa, sinh hoạt chung và nghỉ ngơi an toàn mỗi ngày."
  },
  {
    "id": "G1_SCI_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Ngôi nhà của em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Kiểu nhà nào có nhiều tầng, mỗi gia đình sống trong một căn hộ riêng và thường có thang máy?",
    "options": [
      "Nhà sàn",
      "Nhà chung cư",
      "Nhà lều tạm",
      "Nhà tranh mái lá"
    ],
    "correctIndex": 1,
    "hint": "Kiểu nhà này rất phổ biến ở các thành phố lớn đông dân cư.",
    "explanation": "Nhà chung cư gồm nhiều căn hộ xếp thành nhiều tầng, thường có thang máy giúp cư dân đi lại thuận tiện."
  },
  {
    "id": "G1_SCI_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Ngôi nhà của em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Loại nhà nào thường dựng cao trên các cột gỗ, phổ biến ở vùng núi và giúp tránh ẩm ướt, thú dữ?",
    "options": [
      "Nhà ống phố cổ",
      "Nhà sàn",
      "Nhà cao tầng kính",
      "Nhà biệt thự kính"
    ],
    "correctIndex": 1,
    "hint": "Phần sàn ở cách mặt đất nhờ hệ thống cột chống chắc chắn.",
    "explanation": "Nhà sàn thường làm bằng gỗ hoặc tre, dựng cao trên cột giúp thoáng mát, tránh ẩm và thú rừng."
  },
  {
    "id": "G1_SCI_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Ngôi nhà của em",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở gia đình, căn phòng nào thường dùng để tiếp khách và cả nhà ngồi trò chuyện cùng nhau?",
    "options": [
      "Phòng tắm",
      "Phòng khách",
      "Nhà kho",
      "Nhà vệ sinh"
    ],
    "correctIndex": 1,
    "hint": "Căn phòng này thường đặt bộ bàn ghế sofa và nằm ở vị trí dễ nhìn nhất khi vào nhà.",
    "explanation": "Phòng khách là nơi đón tiếp khách đến chơi và là không gian sinh hoạt chung của gia đình."
  },
  {
    "id": "G1_SCI_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Ngôi nhà của em",
    "category": "application",
    "difficulty": "medium",
    "question": "Mẹ đang nấu canh và xào rau trong căn phòng có bếp nấu, bồn rửa bát và tủ lạnh. Đó là phòng nào?",
    "options": [
      "Phòng bếp",
      "Phòng ngủ",
      "Phòng khách",
      "Phòng học"
    ],
    "correctIndex": 0,
    "hint": "Nơi chế biến các bữa ăn ngon cho cả gia đình.",
    "explanation": "Phòng bếp là nơi nấu nướng, rửa bát và bảo quản thực phẩm phục vụ bữa ăn hằng ngày."
  },
  {
    "id": "G1_SCI_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Ngôi nhà của em",
    "category": "application",
    "difficulty": "medium",
    "question": "Vào buổi tối, em đặt lưng nghỉ ngơi và ngủ ngon trong không gian nào?",
    "options": [
      "Hành lang đi lại",
      "Nhà để xe",
      "Phòng ngủ",
      "Phòng giặt phơi"
    ],
    "correctIndex": 2,
    "hint": "Căn phòng có giường, chăn, gối và cần yên tĩnh, thoáng mát.",
    "explanation": "Phòng ngủ là không gian yên tĩnh giúp các thành viên nghỉ ngơi, lấy lại sức khỏe sau ngày dài."
  },
  {
    "id": "G1_SCI_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Ngôi nhà của em",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cửa sổ trong ngôi nhà có vai trò quan trọng nào?",
    "options": [
      "Chỉ để trang trí bên ngoài cho đẹp",
      "Dùng thay cho cửa ra vào chính",
      "Giúp đón ánh sáng tự nhiên và không khí thoáng mát",
      "Giúp giữ kín hoàn toàn không cho gió vào"
    ],
    "correctIndex": 2,
    "hint": "Mỗi sáng mở cửa sổ ra, em sẽ cảm nhận được nắng nhẹ và làn gió dịu.",
    "explanation": "Cửa sổ giúp ánh sáng mặt trời và không khí trong lành lưu thông, làm ngôi nhà sáng sủa và thoáng khí."
  },
  {
    "id": "G1_SCI_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Ngôi nhà của em",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mái nhà có tác dụng chính là gì đối với cả ngôi nhà?",
    "options": [
      "Dùng làm nơi chạy nhảy vui chơi",
      "Giữ cho nước mưa chảy thẳng vào phòng ngủ",
      "Thay thế cho bức tường bao quanh",
      "Che chắn nắng, mưa và bảo vệ các phòng bên trong"
    ],
    "correctIndex": 3,
    "hint": "Phần nằm trên cùng bao phủ toàn bộ ngôi nhà.",
    "explanation": "Mái nhà giúp che mưa, che nắng và bảo vệ con người cùng đồ đạc bên trong khỏi thời tiết."
  },
  {
    "id": "G1_SCI_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Ngôi nhà của em",
    "category": "exam",
    "difficulty": "medium",
    "question": "Bạn An kể nhà bạn ở ven sông có thể nổi trên mặt nước và di chuyển được. Đó là kiểu nhà nào?",
    "options": [
      "Nhà chung cư",
      "Nhà đất mái ngói",
      "Nhà nổi",
      "Nhà ống ba tầng"
    ],
    "correctIndex": 2,
    "hint": "Tên gọi gắn liền với đặc điểm nổi được trên mặt nước.",
    "explanation": "Nhà nổi được dựng trên phao hoặc bè nổi, phù hợp với đời sống sinh hoạt trên sông nước."
  },
  {
    "id": "G1_SCI_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Ngôi nhà của em",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi giới thiệu địa chỉ nhà mình cho cô giáo biết trong trường hợp cần liên hệ, em nên nhớ điều gì?",
    "options": [
      "Chỉ cần nhớ màu sơn của cổng nhà",
      "Số nhà, tên đường hoặc thôn xóm nơi em đang ở",
      "Tên của chú chó hàng xóm bên cạnh",
      "Màu sắc chiếc cặp sách em đang đeo"
    ],
    "correctIndex": 1,
    "hint": "Thông tin nào giúp người lớn tìm đúng vị trí ngôi nhà của em?",
    "explanation": "Ghi nhớ số nhà, tên đường hoặc thôn xóm giúp em báo đúng địa chỉ khi cần sự hỗ trợ của người lớn."
  },
  {
    "id": "G1_SCI_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Vệ sinh nhà ở sạch sẽ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sống trong một ngôi nhà sạch sẽ, gọn gàng mang lại lợi ích gì cho em?",
    "options": [
      "Khiến đồ đạc nhanh bị mốc hỏng",
      "Gây khó thở vì có nhiều bụi bẩn",
      "Dễ sinh nhiều muỗi và gián hơn",
      "Giúp cơ thể khỏe mạnh, tinh thần thoải mái"
    ],
    "correctIndex": 3,
    "hint": "Môi trường sạch sẽ luôn có lợi cho sức khỏe con người.",
    "explanation": "Nhà cửa sạch sẽ giúp hạn chế bụi bẩn, vi khuẩn và côn trùng gây bệnh, bảo vệ sức khỏe gia đình."
  },
  {
    "id": "G1_SCI_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Vệ sinh nhà ở sạch sẽ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sau khi ăn xong vỏ bánh kẹo, em nên bỏ vỏ vào đâu?",
    "options": [
      "Vứt ra ngoài cửa sổ nhà mình",
      "Để quên trong ngăn bàn học",
      "Bỏ vào thùng rác có nắp đậy",
      "Ném xuống gầm ghế phòng khách"
    ],
    "correctIndex": 2,
    "hint": "Nơi quy định để chứa rác và ngăn mùi khó chịu bay ra.",
    "explanation": "Bỏ rác vào thùng có nắp đậy giúp nhà cửa luôn sạch đẹp và không thu hút ruồi, kiến."
  },
  {
    "id": "G1_SCI_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Vệ sinh nhà ở sạch sẽ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dụng cụ nào thường dùng để quét sạch bụi và rác vụn trên nền nhà?",
    "options": [
      "Chiếc thìa ăn cơm",
      "Khăn lau mặt hằng ngày",
      "Chổi quét nhà và hót rác",
      "Cái gối ngủ trên giường"
    ],
    "correctIndex": 2,
    "hint": "Đồ dùng quen thuộc trong góc dọn vệ sinh gia đình.",
    "explanation": "Chổi và hót rác dùng để gom bụi bẩn, rác vụn trên sàn nhà rồi đổ vào thùng rác."
  },
  {
    "id": "G1_SCI_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Vệ sinh nhà ở sạch sẽ",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao chúng ta nên mở cửa sổ vào buổi sáng khi trời khô ráo?",
    "options": [
      "Để ruồi muỗi vào trú ngụ ban ngày",
      "Để gió lùa vào giúp nhà thông thoáng, giảm ẩm mốc",
      "Để đèn điện trong nhà sáng hơn",
      "Để bụi từ ngoài đường bay hết vào nhà"
    ],
    "correctIndex": 1,
    "hint": "Không khí lưu thông giúp xua đi mùi ẩm thấp trong phòng kín.",
    "explanation": "Mở cửa sổ đón gió và ánh sáng tự nhiên giúp phòng khô ráo, thoáng mát và hạn chế nấm mốc."
  },
  {
    "id": "G1_SCI_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Vệ sinh nhà ở sạch sẽ",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu để nước đọng lâu ngày trong các chậu cũ, xô hỏng ngoài sân thì điều gì dễ xảy ra?",
    "options": [
      "Muỗi sẽ đẻ trứng và sinh sôi nhiều hơn",
      "Cây cỏ quanh sân không cần tưới nữa",
      "Sân nhà trở nên mát lạnh hơn",
      "Nước sẽ biến thành nước uống sạch"
    ],
    "correctIndex": 0,
    "hint": "Loại côn trùng nhỏ biết bay thường đẻ trứng ở nơi có nước đọng.",
    "explanation": "Nước đọng là nơi lý tưởng để muỗi đẻ trứng, dễ lây truyền các bệnh nguy hiểm như sốt xuất huyết."
  },
  {
    "id": "G1_SCI_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Vệ sinh nhà ở sạch sẽ",
    "category": "application",
    "difficulty": "medium",
    "question": "Sau khi đi vệ sinh xong, việc đầu tiên em cần làm để giữ sạch sẽ là gì?",
    "options": [
      "Quên đóng cửa và bỏ đi chơi",
      "Dùng khăn mặt lau khô bàn tay chưa rửa",
      "Xả nước sạch bồn cầu và rửa tay bằng xà phòng",
      "Chạy ngay ra bàn ăn cơm"
    ],
    "correctIndex": 2,
    "hint": "Bước nào vừa làm sạch nhà vệ sinh vừa bảo vệ đôi tay của em?",
    "explanation": "Xả nước sạch giúp nhà vệ sinh không có mùi hôi và rửa tay bằng xà phòng giúp diệt vi khuẩn."
  },
  {
    "id": "G1_SCI_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Vệ sinh nhà ở sạch sẽ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi thấy sàn nhà tắm bị ướt và trơn sau khi tắm, em nên xử lý thế nào?",
    "options": [
      "Để mặc cho em nhỏ bước vào chơi",
      "Dùng cây lau gạt khô nước hoặc báo người lớn lau",
      "Đổ thêm xà phòng cho bóng hơn",
      "Chạy thật nhanh qua sàn để trượt vui"
    ],
    "correctIndex": 1,
    "hint": "Phòng tắm ướt rất dễ khiến người nhà bị trượt chân.",
    "explanation": "Lau khô nước hoặc nhờ người lớn gạt nước giúp sàn nhà tắm khô ráo và phòng tránh tai nạn trượt ngã."
  },
  {
    "id": "G1_SCI_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Vệ sinh nhà ở sạch sẽ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tại sao rác hữu cơ như thức ăn thừa nên được đổ bỏ hằng ngày thay vì để lâu trong bếp?",
    "options": [
      "Để giúp tủ lạnh hoạt động êm hơn",
      "Để tránh bốc mùi hôi thối và thu hút gián, chuột",
      "Để thùng rác luôn đầy ắp cho đẹp",
      "Để thức ăn thừa trở nên thơm ngon hơn"
    ],
    "correctIndex": 1,
    "hint": "Thức ăn để lâu bên ngoài sẽ bị ôi thiu rất nhanh.",
    "explanation": "Thức ăn thừa nhanh bị phân hủy, gây mùi hôi và thu hút ruồi, gián, chuột mang mầm bệnh vào nhà."
  },
  {
    "id": "G1_SCI_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Vệ sinh nhà ở sạch sẽ",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chân tường và gầm tủ lâu ngày không dọn dẹp sẽ dễ gặp tình trạng gì?",
    "options": [
      "Bám nhiều bụi bẩn, mạng nhện và có thể có côn trùng",
      "Giúp ngôi nhà vững chắc hơn",
      "Có thêm nhiều không khí trong lành hơn",
      "Tự động sáng bóng như mới sơn"
    ],
    "correctIndex": 0,
    "hint": "Những góc khuất ít đụng tới thường tích tụ thứ gì?",
    "explanation": "Bụi bẩn, mạng nhện và côn trùng thường trú ẩn ở các góc khuất nếu gia đình không quét dọn định kỳ."
  },
  {
    "id": "G1_SCI_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Vệ sinh nhà ở sạch sẽ",
    "category": "exam",
    "difficulty": "hard",
    "question": "Giữa một ngôi nhà đầy đồ đạc đắt tiền nhưng bừa bộn và một ngôi nhà đơn giản nhưng sạch sẽ, nơi nào tốt hơn cho sức khỏe?",
    "options": [
      "Hai ngôi nhà hoàn toàn giống hệt nhau",
      "Nơi nào có nhiều rác thải hơn sẽ tốt hơn",
      "Ngôi nhà đơn giản nhưng sạch sẽ, thoáng mát",
      "Ngôi nhà nhiều đồ đạc bừa bộn bụi bặm"
    ],
    "correctIndex": 2,
    "hint": "Sức khỏe phụ thuộc vào môi trường sống trong lành chứ không phải đồ đắt tiền.",
    "explanation": "Ngôi nhà sạch sẽ, gọn gàng và thoáng khí luôn mang lại môi trường sống khỏe mạnh hơn."
  },
  {
    "id": "G1_SCI_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đồ dùng trong gia đình",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồ dùng nào sau đây giúp bảo quản thức ăn, rau củ tươi lâu hơn?",
    "options": [
      "Tủ lạnh",
      "Chiếc bàn gỗ",
      "Quạt điện",
      "Đèn học"
    ],
    "correctIndex": 0,
    "hint": "Thiết bị này luôn giữ nhiệt độ lạnh bên trong phòng bếp.",
    "explanation": "Tủ lạnh làm lạnh thực phẩm, giúp rau quả và thức ăn giữ được độ tươi lâu hơn."
  },
  {
    "id": "G1_SCI_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đồ dùng trong gia đình",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để làm mát không khí trong phòng vào ngày trời nóng, gia đình em thường dùng đồ dùng nào?",
    "options": [
      "Quạt điện",
      "Lò nướng",
      "Ấm đun nước",
      "Bếp từ"
    ],
    "correctIndex": 0,
    "hint": "Đồ dùng có cánh quay tạo ra gió mát.",
    "explanation": "Quạt điện tạo luồng gió mát giúp giảm bớt cảm giác nóng bức trong phòng."
  },
  {
    "id": "G1_SCI_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đồ dùng trong gia đình",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồ dùng nào giúp chiếu sáng cho em ngồi học bài vào buổi tối?",
    "options": [
      "Bát ăn cơm",
      "Đèn bàn học",
      "Gương soi",
      "Lược chải tóc"
    ],
    "correctIndex": 1,
    "hint": "Em thường bật vật này trên bàn học khi trời tối.",
    "explanation": "Đèn bàn cung cấp ánh sáng rõ ràng tập trung vào trang sách, giúp bảo vệ mắt khi học tối."
  },
  {
    "id": "G1_SCI_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đồ dùng trong gia đình",
    "category": "application",
    "difficulty": "medium",
    "question": "Chiếc nồi cơm điện được đặt ở phòng bếp để làm gì?",
    "options": [
      "Nấu chín gạo thành cơm",
      "Làm mát nước uống mùa hè",
      "Giặt sạch quần áo bẩn",
      "Đựng sách giáo khoa lớp 1"
    ],
    "correctIndex": 0,
    "hint": "Mỗi bữa cơm đều cần đến thiết bị nấu nướng quen thuộc này.",
    "explanation": "Nồi cơm điện giúp nấu gạo thành cơm nhanh chóng, chín đều và giữ ấm tốt."
  },
  {
    "id": "G1_SCI_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đồ dùng trong gia đình",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong nhà tắm, vật dụng cá nhân nào em dùng riêng để không lây bệnh cho người khác?",
    "options": [
      "Bàn chải đánh răng và khăn mặt",
      "Chậu giặt quần áo lớn",
      "Vòi hoa sen gắn trên tường",
      "Cây gạt nước sàn"
    ],
    "correctIndex": 0,
    "hint": "Mỗi thành viên trong nhà đều có một bộ riêng có màu khác nhau.",
    "explanation": "Bàn chải đánh răng và khăn mặt là đồ dùng cá nhân cần dùng riêng để đảm bảo vệ sinh và phòng bệnh."
  },
  {
    "id": "G1_SCI_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đồ dùng trong gia đình",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhóm đồ dùng nào sau đây thường có trong phòng khách của gia đình?",
    "options": [
      "Xô nước, bàn chải cọ sàn và nước lau nhà",
      "Giường ngủ, chăn bông và màn chống muỗi",
      "Bàn trà, ghế sofa và ấm chén uống nước",
      "Chảo rán, thớt gỗ và dao bếp"
    ],
    "correctIndex": 2,
    "hint": "Hãy nhớ đến những đồ vật dùng khi gia đình tiếp khách.",
    "explanation": "Phòng khách thường bố trí bàn ghế tiếp khách cùng bộ ấm chén để trò chuyện, mời nước."
  },
  {
    "id": "G1_SCI_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đồ dùng trong gia đình",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đồng hồ treo tường trong nhà giúp mọi người làm tốt việc gì?",
    "options": [
      "Sấy khô quần áo khi trời mưa",
      "Làm lạnh hoa quả trong bữa tiệc",
      "Quét sạch mạng nhện trên trần",
      "Xem giờ để học tập, ăn uống và nghỉ ngơi đúng lúc"
    ],
    "correctIndex": 3,
    "hint": "Vật dụng có các con số từ 1 đến 12 và những chiếc kim quay.",
    "explanation": "Đồng hồ giúp gia đình biết chính xác thời gian để sắp xếp giờ giấc sinh hoạt khoa học."
  },
  {
    "id": "G1_SCI_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đồ dùng trong gia đình",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chiếc phích nước (bình giữ nhiệt) thường chứa nước rất nóng bên trong. Đồ dùng này có công dụng gì?",
    "options": [
      "Dùng để gội đầu trực tiếp",
      "Giữ nước nóng lâu để pha trà, pha sữa",
      "Giúp làm đá lạnh nhanh hơn",
      "Đựng nước tưới cây ngoài vườn"
    ],
    "correctIndex": 1,
    "hint": "Em tuyệt đối không tự ý mở nắp hay rót nước từ đồ vật này.",
    "explanation": "Phích nước giúp giữ nhiệt cho nước nóng trong nhiều giờ nhưng trẻ em không nên tự ý sử dụng để tránh bỏng."
  },
  {
    "id": "G1_SCI_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đồ dùng trong gia đình",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi ghép đồ dùng với đúng công dụng, cặp nào dưới đây là sai?",
    "options": [
      "Cốc thủy tinh dùng để uống nước",
      "Chổi quét nhà dùng để nấu canh",
      "Bàn chải dùng để đánh răng",
      "Chăn ấm dùng để đắp khi trời lạnh"
    ],
    "correctIndex": 1,
    "hint": "Hãy đọc kỹ từng cặp xem cặp nào vô lý nhất.",
    "explanation": "Chổi quét nhà dùng để làm sạch sàn nhà chứ không dùng trong việc nấu nướng ăn uống."
  },
  {
    "id": "G1_SCI_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Đồ dùng trong gia đình",
    "category": "exam",
    "difficulty": "hard",
    "question": "Vì sao trong nhà lại cần nhiều loại đồ dùng khác nhau thay vì chỉ một món duy nhất?",
    "options": [
      "Vì mỗi đồ dùng có công dụng riêng phục vụ từng hoạt động sinh hoạt",
      "Vì càng mua nhiều đồ càng không cần dùng đến",
      "Vì nhà rộng nên cần chất thật nhiều đồ cho chật",
      "Vì mọi đồ dùng đều làm cùng một việc giống nhau"
    ],
    "correctIndex": 0,
    "hint": "Ngủ cần giường, ăn cần bát đũa, học cần bàn ghế và đèn.",
    "explanation": "Mỗi đồ dùng được thiết kế với hình dáng, chất liệu và chức năng riêng để đáp ứng các nhu cầu khác nhau."
  },
  {
    "id": "G1_SCI_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng và bảo quản đồ dùng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi không còn ở trong phòng khách nữa, em nên làm gì với bóng đèn và quạt điện đang chạy?",
    "options": [
      "Để chạy suốt ngày cho vui nhà",
      "Bật thêm điều hòa cho thật mát",
      "Kéo mạnh dây cắm điện ra",
      "Tắt công tắc đèn và quạt để tiết kiệm điện"
    ],
    "correctIndex": 3,
    "hint": "Thói quen tốt giúp giảm lãng phí năng lượng điện trong gia đình.",
    "explanation": "Tắt các thiết bị điện khi không sử dụng giúp tiết kiệm điện, bảo vệ thiết bị và phòng cháy nổ."
  },
  {
    "id": "G1_SCI_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng và bảo quản đồ dùng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sau khi rửa tay xong ở bồn rửa mặt, em cần kiểm tra điều gì?",
    "options": [
      "Để nước chảy nhỏ giọt cả ngày",
      "Mở vòi mạnh hơn cho sàn ướt",
      "Khóa chặt vòi nước để không bị rò rỉ",
      "Bịt kín ống thoát nước lại"
    ],
    "correctIndex": 2,
    "hint": "Nước sạch là tài nguyên quý cần được tiết kiệm mỗi ngày.",
    "explanation": "Khóa chặt vòi nước sau khi dùng giúp tiết kiệm nước sạch và tránh làm ướt sàn nhà."
  },
  {
    "id": "G1_SCI_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng và bảo quản đồ dùng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cách nào sau đây giúp giữ gìn chiếc cốc thủy tinh luôn bền và không bị vỡ?",
    "options": [
      "Cầm chắc tay và đặt nhẹ nhàng lên bàn",
      "Ném qua ném lại với bạn để chơi",
      "Dùng thìa gõ thật mạnh vào thành cốc",
      "Đặt sát mép bàn nơi người hay đi qua"
    ],
    "correctIndex": 0,
    "hint": "Đồ thủy tinh rất dễ vỡ khi bị va chạm mạnh hoặc rơi.",
    "explanation": "Cần cầm chắc, đặt nhẹ đồ thủy tinh ở nơi bằng phẳng để tránh rơi vỡ gây nguy hiểm."
  },
  {
    "id": "G1_SCI_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng và bảo quản đồ dùng",
    "category": "application",
    "difficulty": "medium",
    "question": "Chiếc cặp sách và sách giáo khoa của em sẽ luôn sạch đẹp nếu em biết làm gì?",
    "options": [
      "Giữ sạch bìa sách, không vẽ bậy và cất ngay ngắn",
      "Gấp mép trang sách làm máy bay giấy",
      "Ngồi đè lên sách vở khi chơi đùa",
      "Để cặp ướt dưới trời mưa ngoài sân"
    ],
    "correctIndex": 0,
    "hint": "Bảo quản đồ dùng học tập thể hiện sự trân trọng công sức của bố mẹ.",
    "explanation": "Không viết vẽ bậy, không làm ướt và xếp gọn gàng giúp sách vở luôn bền đẹp suốt năm học."
  },
  {
    "id": "G1_SCI_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng và bảo quản đồ dùng",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đóng mở cửa sổ gỗ hoặc cánh tủ quần áo, em nên thao tác thế nào?",
    "options": [
      "Đập thật mạnh cho phát ra tiếng to",
      "Đu bám lên cánh tủ để đung đưa",
      "Dùng chân đá vào cửa cho đóng lại",
      "Đóng mở nhẹ nhàng bằng tay nắm cửa"
    ],
    "correctIndex": 3,
    "hint": "Thao tác mạnh sẽ làm bản lề hỏng hoặc kẹp tay.",
    "explanation": "Đóng mở nhẹ nhàng giúp cánh cửa bền lâu, không gây tiếng ồn và tránh kẹp ngón tay."
  },
  {
    "id": "G1_SCI_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng và bảo quản đồ dùng",
    "category": "application",
    "difficulty": "medium",
    "question": "Đồ chơi bằng nhựa của em bị bám đầy bụi sau thời gian dài không chơi. Em nên làm gì?",
    "options": [
      "Vứt hết đi mua đồ chơi mới ngay",
      "Dùng giấy nhám chà xước bề mặt",
      "Dùng khăn ẩm lau sạch và phơi khô ở nơi râm mát",
      "Ngâm trong nước sôi nóng già"
    ],
    "correctIndex": 2,
    "hint": "Làm sạch nhẹ nhàng giúp đồ chơi dùng lại được an toàn và bền màu.",
    "explanation": "Lau sạch bụi bằng khăn ẩm rồi để khô giúp đồ chơi sạch sẽ, an toàn cho tay và dùng được lâu."
  },
  {
    "id": "G1_SCI_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng và bảo quản đồ dùng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mở cửa tủ lạnh quá lâu để đứng suy nghĩ nên ăn gì sẽ gây ra tác hại gì?",
    "options": [
      "Giúp thức ăn trong tủ lạnh đóng đá nhanh hơn",
      "Làm hơi lạnh thoát ra ngoài và tốn nhiều điện năng",
      "Làm không khí trong bếp thơm hơn",
      "Giúp cửa tủ bền chắc hơn"
    ],
    "correctIndex": 1,
    "hint": "Hơi lạnh bay ra ngoài thì tủ lạnh sẽ phải hoạt động vất vả hơn.",
    "explanation": "Mở cửa tủ lạnh quá lâu làm thất thoát khí lạnh, gây tốn điện và làm thực phẩm kém tươi."
  },
  {
    "id": "G1_SCI_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng và bảo quản đồ dùng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao chúng ta nên thường xuyên dùng khăn khô lau màn hình tivi hoặc mặt bàn gỗ thay vì khăn ướt sũng nước?",
    "options": [
      "Để vết bẩn bám chặt hơn vào mặt đồ vật",
      "Để mặt bàn có thêm nhiều vũng nước",
      "Để tránh nước làm hỏng đồ điện và mục gỗ",
      "Để làm tốn nhiều khăn lau hơn"
    ],
    "correctIndex": 2,
    "hint": "Nước rất có hại cho các thiết bị điện và vật liệu gỗ.",
    "explanation": "Khăn quá ướt có thể làm nước chảy vào mạch điện gây chập hỏng hoặc làm gỗ bị ẩm, cong vênh."
  },
  {
    "id": "G1_SCI_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng và bảo quản đồ dùng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi phát hiện một đồ dùng trong nhà bị lỏng ốc vít hoặc rách nhỏ, em nên làm gì?",
    "options": [
      "Tự ý tháo tung toàn bộ đồ vật ra",
      "Cố tình bẻ cho hỏng hẳn đi",
      "Giấu vào góc tối không cho ai thấy",
      "Báo cho bố mẹ biết để sửa chữa kịp thời"
    ],
    "correctIndex": 3,
    "hint": "Sửa kịp thời khi mới hỏng nhẹ sẽ giúp đồ dùng bền lâu.",
    "explanation": "Báo ngay cho người lớn giúp đồ dùng được sửa chữa an toàn và không bị hư hỏng nặng hơn."
  },
  {
    "id": "G1_SCI_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Sử dụng và bảo quản đồ dùng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thói quen giữ gìn đồ dùng và tiết kiệm điện nước hằng ngày mang lại lợi ích lớn nào?",
    "options": [
      "Giúp đồ dùng bền đẹp, gia đình tiết kiệm chi phí và bảo vệ môi trường",
      "Chỉ có ích cho cửa hàng bán đồ gia dụng",
      "Không mang lại bất kỳ lợi ích nào cho gia đình",
      "Làm mọi người không được sử dụng đồ dùng nữa"
    ],
    "correctIndex": 0,
    "hint": "Nghĩ đến cả lợi ích cho gia đình và môi trường xung quanh em.",
    "explanation": "Bảo quản đồ dùng và tiết kiệm điện nước giúp giảm lãng phí, tiết kiệm tiền cho gia đình và bảo vệ thiên nhiên."
  },
  {
    "id": "G1_SCI_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh bỏng và điện giật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồ vật nào dưới đây có thể gây bỏng nếu em chạm tay trực tiếp vào khi đang hoạt động?",
    "options": [
      "Chiếc thước kẻ nhựa",
      "Quyển truyện tranh thiếu nhi",
      "Gối bông trên giường ngủ",
      "Ấm nước sôi, bàn là nóng và nồi canh đang nấu"
    ],
    "correctIndex": 3,
    "hint": "Những đồ vật tỏa ra nhiệt độ rất cao khi cắm điện hoặc đun nấu.",
    "explanation": "Ấm nước sôi, bàn là và nồi đang nấu trên bếp rất nóng, chạm vào sẽ gây bỏng da nghiêm trọng."
  },
  {
    "id": "G1_SCI_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh bỏng và điện giật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hành động nào sau đây dễ gây tai nạn điện giật nguy hiểm?",
    "options": [
      "Nhờ bố bật quạt điện khi trời nóng",
      "Thò ngón tay hoặc que sắt vào ổ cắm điện",
      "Xem tivi từ khoảng cách an toàn",
      "Ngồi học bài dưới ánh đèn bàn"
    ],
    "correctIndex": 1,
    "hint": "Tuyệt đối không để tay hay vật dẫn điện tiếp xúc với lỗ ổ điện.",
    "explanation": "Thò tay hay vật kim loại vào ổ điện cực kỳ nguy hiểm vì có thể bị điện giật gây nguy hiểm tính mạng."
  },
  {
    "id": "G1_SCI_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh bỏng và điện giật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi bàn tay đang còn ướt sau khi rửa, em tuyệt đối không nên làm gì?",
    "options": [
      "Uống một cốc nước đun sôi để nguội",
      "Ngồi vào bàn ăn cơm cùng gia đình",
      "Dùng khăn sạch lau khô hai bàn tay",
      "Chạm tay trực tiếp vào công tắc hoặc phích cắm điện"
    ],
    "correctIndex": 3,
    "hint": "Nước làm tăng nguy cơ bị truyền điện qua tay.",
    "explanation": "Tay ướt rất dễ dẫn điện nên cần lau thật khô trước khi chạm vào thiết bị điện hoặc tốt nhất nhờ người lớn."
  },
  {
    "id": "G1_SCI_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh bỏng và điện giật",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi nhìn thấy hơi nước nóng bốc lên nghi ngút từ miệng phích hoặc nồi cơm điện, em nên làm gì?",
    "options": [
      "Tự ý nhấc nồi đang cắm điện lên",
      "Thò tay vào lỗ thoát hơi để thử nóng",
      "Cúi sát mặt vào để ngửi hơi nước nóng",
      "Tránh xa và nhờ người lớn rót nước, mở nắp nồi"
    ],
    "correctIndex": 3,
    "hint": "Hơi nước sôi có thể làm bỏng da mặt và bàn tay rất nhanh.",
    "explanation": "Hơi nước sôi rất nóng nên trẻ em cần tránh xa và để người lớn thao tác với phích nước, nồi cơm điện."
  },
  {
    "id": "G1_SCI_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh bỏng và điện giật",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao em không nên lại gần bếp ga hay bếp từ khi bố mẹ đang nấu ăn?",
    "options": [
      "Vì bố mẹ sợ em ăn hết rau trước bữa cơm",
      "Vì có thể bị bỏng do lửa, dầu mỡ bắn hoặc nồi nóng",
      "Vì ánh đèn trong bếp sẽ bị tắt ngay",
      "Vì thức ăn nấu chín sẽ bị mất mùi thơm"
    ],
    "correctIndex": 1,
    "hint": "Khu vực nấu ăn có nhiều nguồn nhiệt và chất lỏng nóng.",
    "explanation": "Khu vực bếp đang đun nấu tiềm ẩn nguy cơ bỏng lửa, bỏng nước sôi và dầu ăn bắn ra ngoài."
  },
  {
    "id": "G1_SCI_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh bỏng và điện giật",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi thấy dây điện của quạt bị hở lớp nhựa bên ngoài, lòi sợi đồng ra, em cần làm gì?",
    "options": [
      "Dùng kéo cắt đứt dây điện đó",
      "Lấy băng dính đồ chơi dán đè lên khi đang cắm điện",
      "Tránh xa ngay và báo cho bố mẹ biết",
      "Dùng tay không xoắn chặt phần dây hở lại"
    ],
    "correctIndex": 2,
    "hint": "Dây điện hở có thể truyền điện ra ngoài bất cứ lúc nào.",
    "explanation": "Không chạm vào dây điện bị hở mà phải đứng xa và báo ngay cho người lớn để sửa chữa an toàn."
  },
  {
    "id": "G1_SCI_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh bỏng và điện giật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu không may bị nước nóng bắn nhẹ vào tay gây rát đỏ, bước sơ cứu đúng đầu tiên là gì?",
    "options": [
      "Dùng nước đá chà xát thật mạnh",
      "Rửa nhẹ vùng bị bỏng dưới vòi nước mát sạch và gọi người lớn",
      "Băng thật kín bằng túi ni lông",
      "Bôi kem đánh răng hoặc nước mắm lên ngay"
    ],
    "correctIndex": 1,
    "hint": "Nước mát sạch giúp hạ nhiệt vùng da bị bỏng nhanh và an toàn nhất.",
    "explanation": "Xối nhẹ nước mát sạch lên vết bỏng giúp dịu da, sau đó cần báo ngay cho người lớn kiểm tra."
  },
  {
    "id": "G1_SCI_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh bỏng và điện giật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi ngửi thấy mùi khét như dây điện cháy hoặc mùi gas lạ trong nhà, em nên làm gì?",
    "options": [
      "Cắm thêm nhiều thiết bị điện vào ổ cắm",
      "Đóng kín mọi cửa lại rồi đi ngủ tiếp",
      "Bật bật lửa lên soi xem mùi phát ra từ đâu",
      "Không bật công tắc điện và chạy báo ngay cho người lớn"
    ],
    "correctIndex": 3,
    "hint": "Tránh tạo ra tia lửa điện và nhanh chóng tìm sự trợ giúp của người lớn.",
    "explanation": "Khi nghi rò rỉ gas hoặc cháy điện, tuyệt đối không bật công tắc hay tạo lửa mà phải báo người lớn ngay."
  },
  {
    "id": "G1_SCI_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh bỏng và điện giật",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chiếc bàn là (bàn ủi) vừa mới rút điện xong vẫn còn rất nóng. Em nên ứng xử thế nào?",
    "options": [
      "Đặt ngay đồ chơi nhựa lên mặt bàn là",
      "Cất ngay vào trong tủ quần áo",
      "Áp thử lòng bàn tay xem còn nóng không",
      "Không chạm vào mặt bàn là và đợi nguội hẳn"
    ],
    "correctIndex": 3,
    "hint": "Đồ dùng tỏa nhiệt vẫn giữ nhiệt rất lâu sau khi tắt điện.",
    "explanation": "Bàn là sau khi rút điện vẫn đủ nóng để gây bỏng da hoặc làm chảy nhựa, nên phải tránh xa."
  },
  {
    "id": "G1_SCI_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh bỏng và điện giật",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cách nào giúp ngôi nhà an toàn hơn với trẻ nhỏ về điện?",
    "options": [
      "Lắp nắp che ổ cắm an toàn và dạy trẻ không tự ý cắm rút điện",
      "Cắm thật nhiều phích điện chung vào một ổ lỏng",
      "Đặt ấm siêu tốc ngay sát mép bàn thấp",
      "Để dây điện nằm rối rắm giữa lối đi lại"
    ],
    "correctIndex": 0,
    "hint": "Phòng ngừa từ đầu giúp ngăn chặn tai nạn đáng tiếc.",
    "explanation": "Dùng nắp bịt ổ cắm và luôn tuân thủ quy tắc an toàn điện giúp bảo vệ trẻ nhỏ khỏi nguy cơ điện giật."
  },
  {
    "id": "G1_SCI_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh ngã và đứt tay",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhóm đồ vật nào dưới đây dễ gây đứt tay hoặc trầy xước nếu em nghịch vào?",
    "options": [
      "Cái thìa gỗ tròn và đĩa nhựa",
      "Dao, kéo sắc, kim khâu và mảnh thủy tinh vỡ",
      "Gấu bông, gối mềm và khăn mặt",
      "Bóng xốp nhẹ và quyển truyện giấy"
    ],
    "correctIndex": 1,
    "hint": "Hãy chọn các vật có cạnh sắc hoặc đầu nhọn.",
    "explanation": "Dao, kéo, kim khâu và thủy tinh vỡ đều sắc nhọn, dễ làm chảy máu nếu cầm sai cách."
  },
  {
    "id": "G1_SCI_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh ngã và đứt tay",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi đi lên xuống cầu thang trong nhà, em nên đi như thế nào để không bị ngã?",
    "options": [
      "Vừa đi vừa bịt mắt chơi trốn tìm",
      "Chạy nhảy thật nhanh và nhảy bỏ qua hai bậc",
      "Trượt ngồi trên tay vịn cầu thang",
      "Đi chậm rãi, từng bậc và bám tay vào lan can"
    ],
    "correctIndex": 3,
    "hint": "Cầu thang là nơi cao, cần di chuyển chậm và có điểm tựa.",
    "explanation": "Đi chậm từng bậc và bám chắc vào lan can giúp giữ thăng bằng và phòng tránh té ngã cầu thang."
  },
  {
    "id": "G1_SCI_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh ngã và đứt tay",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hành động nào sau đây rất nguy hiểm khi đứng gần ban công hoặc cửa sổ tầng cao?",
    "options": [
      "Luôn có người lớn bên cạnh khi ra ban công",
      "Đứng cách xa lan can khi ngắm cảnh",
      "Bắc ghế trèo lên lan can để nhìn xuống đường",
      "Không thò đầu qua khe song sắt"
    ],
    "correctIndex": 2,
    "hint": "Trèo cao rất dễ mất thăng bằng và rơi xuống dưới.",
    "explanation": "Tuyệt đối không kê ghế trèo lên lan can hoặc cửa sổ tầng cao để tránh tai nạn ngã từ trên cao."
  },
  {
    "id": "G1_SCI_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh ngã và đứt tay",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi muốn cắt giấy thủ công bằng kéo, em cần chọn loại kéo và cách cầm ra sao?",
    "options": [
      "Cầm mũi kéo chĩa về phía bạn bên cạnh",
      "Dùng dao bếp sắc để rạch giấy trên đùi",
      "Vừa chạy vòng quanh nhà vừa cắt giấy",
      "Dùng kéo học sinh đầu tròn và cầm cẩn thận phần tay cầm"
    ],
    "correctIndex": 3,
    "hint": "Kéo an toàn cho học sinh lớp 1 có thiết kế đặc biệt ở đầu kéo.",
    "explanation": "Trẻ em nên dùng kéo đầu tròn khi làm thủ công và ngồi yên một chỗ, không chĩa kéo vào người khác."
  },
  {
    "id": "G1_SCI_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh ngã và đứt tay",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu em vô tình làm rơi vỡ một chiếc cốc thủy tinh xuống sàn nhà, việc đúng cần làm là gì?",
    "options": [
      "Đứng tránh ra xa và gọi người lớn tới quét dọn",
      "Đá mảnh vỡ chui vào dưới gầm bàn",
      "Dùng tay không nhặt từng mảnh thủy tinh nhỏ",
      "Đi chân trần chạy qua chỗ có mảnh vỡ"
    ],
    "correctIndex": 0,
    "hint": "Mảnh thủy tinh nhỏ rất sắc và có thể nằm lẫn trên sàn khó nhìn thấy.",
    "explanation": "Không chạm tay hay đi chân trần vào chỗ thủy tinh vỡ; hãy đứng yên tránh xa và gọi người lớn thu dọn."
  },
  {
    "id": "G1_SCI_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh ngã và đứt tay",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đưa một chiếc kéo cho bạn hoặc người lớn, em nên cầm thế nào cho an toàn?",
    "options": [
      "Ném chiếc kéo qua bàn cho người kia bắt",
      "Cầm gọn phần lưỡi kéo đã khép kín và hướng tay cầm về phía người nhận",
      "Cầm tay cầm và chĩa hai đầu nhọn về phía người nhận",
      "Mở rộng hai lưỡi kéo ra rồi đưa"
    ],
    "correctIndex": 1,
    "hint": "Hãy nghĩ để người nhận dễ cầm vào phần an toàn nhất.",
    "explanation": "Khi đưa kéo, cần khép lưỡi kéo lại và hướng phần tay cầm về phía người nhận để tránh bị thương."
  },
  {
    "id": "G1_SCI_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh ngã và đứt tay",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chạy nhảy đùa nghịch trên sàn nhà vừa mới lau xong còn ướt sẽ dễ gây ra điều gì?",
    "options": [
      "Làm không khí trong nhà bớt lạnh",
      "Trượt chân té ngã, có thể đập đầu hoặc đau tay chân",
      "Giúp sàn nhà khô nhanh trong tích tắc",
      "Giúp đôi chân khỏe mạnh dẻo dai hơn"
    ],
    "correctIndex": 1,
    "hint": "Sàn ướt làm giảm ma sát khiến bước chân dễ bị trượt.",
    "explanation": "Sàn vừa lau rất trơn, chạy nhảy dễ bị trượt ngã chấn thương nên cần đi chậm hoặc chờ khô."
  },
  {
    "id": "G1_SCI_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh ngã và đứt tay",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao chúng ta không nên để cây bút chì đã gọt nhọn chĩa thẳng lên trên trong hộp bút hoặc cầm chạy?",
    "options": [
      "Vì có thể vô tình chọc vào tay, mặt hoặc mắt gây thương tích",
      "Vì sẽ làm mất màu chì đen của bút",
      "Vì ngòi bút chì sẽ tự động gãy làm đôi",
      "Vì bút chì sẽ không viết ra chữ nữa"
    ],
    "correctIndex": 0,
    "hint": "Ngay cả đồ dùng học tập cũng có đầu nhọn cần giữ an toàn.",
    "explanation": "Đầu nhọn bút chì có thể gây trầy xước hoặc chấn thương mắt nếu cầm chạy đùa hoặc đặt thiếu cẩn thận."
  },
  {
    "id": "G1_SCI_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh ngã và đứt tay",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi em bị ngã trầy xước nhẹ ngoài da hoặc đứt tay nhỏ, em cần làm gì?",
    "options": [
      "Dùng tay bẩn sờ liên tục vào vết xước",
      "Dùng đất cát đắp lên cho ngừng chảy máu",
      "Báo ngay cho bố mẹ để rửa sạch vết thương và băng lại",
      "Giấu kín không nói cho ai biết vì sợ mắng"
    ],
    "correctIndex": 2,
    "hint": "Vết thương cần được làm sạch đúng cách để không bị nhiễm trùng.",
    "explanation": "Hãy báo ngay cho người lớn để rửa vết thương sạch sẽ, sát khuẩn và băng bó kịp thời."
  },
  {
    "id": "G1_SCI_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Phòng tránh ngã và đứt tay",
    "category": "exam",
    "difficulty": "hard",
    "question": "Đồ dùng sắc nhọn như dao, kéo, kim khâu trong gia đình nên được cất giữ ở đâu?",
    "options": [
      "Trộn lẫn vào giỏ đồ chơi của em bé",
      "Để gọn trong hộp kín hoặc ngăn tủ cao ngoài tầm tay trẻ nhỏ",
      "Đặt rải rác trên giường ngủ và ghế sofa",
      "Cắm trực tiếp lên bàn ăn thấp"
    ],
    "correctIndex": 1,
    "hint": "Vị trí cất giữ phải bảo đảm an toàn cho cả nhà, nhất là em nhỏ.",
    "explanation": "Dao kéo và vật sắc nhọn cần đặt ở nơi cố định, ngoài tầm với của trẻ nhỏ để phòng tránh tai nạn."
  },
  {
    "id": "G1_SCI_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Gia đình và Ngôi nhà",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong một ngôi nhà, điều gì giúp mọi người luôn cảm thấy vui vẻ, bình an mỗi khi trở về?",
    "options": [
      "Có thật nhiều đồ chơi đắt tiền nằm bừa bãi",
      "Tình yêu thương, sự chia sẻ và không gian sạch sẽ an toàn",
      "Mọi người không bao giờ trò chuyện cùng nhau",
      "Cửa sổ luôn đóng kín không mở ra bao giờ"
    ],
    "correctIndex": 1,
    "hint": "Hãy tổng hợp những điều em đã học về tình cảm gia đình và môi trường sống.",
    "explanation": "Một tổ ấm hạnh phúc cần sự yêu thương, chia sẻ việc nhà và môi trường sống sạch sẽ, an toàn."
  },
  {
    "id": "G1_SCI_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Gia đình và Ngôi nhà",
    "category": "theory",
    "difficulty": "easy",
    "question": "Việc nào sau đây kết hợp cả thói quen ngăn nắp lẫn phòng tránh ngã trong nhà?",
    "options": [
      "Vứt rác ra ngoài ban công cho nhanh",
      "Chạy thật nhanh trên sàn nhà ướt",
      "Để ghế sát lan can tầng hai để leo nhìn",
      "Thu dọn gọn đồ chơi và giày dép khỏi lối đi"
    ],
    "correctIndex": 3,
    "hint": "Hãy tìm hành động vừa giúp nhà gọn gàng vừa ngăn vấp ngã.",
    "explanation": "Dọn gọn đồ chơi và giày dép giúp nhà cửa ngăn nắp và không ai bị vấp ngã khi đi lại."
  },
  {
    "id": "G1_SCI_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Gia đình và Ngôi nhà",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu em ở nhà với ông bà và thấy nước trong ấm siêu tốc đang sôi bùng lên, em nên làm gì?",
    "options": [
      "Tự rút phích điện bằng bàn tay ướt",
      "Đổ thêm nước lạnh vào ấm đang cắm điện",
      "Mở nắp ấm xem nước còn nhiều không",
      "Đứng xa và gọi ông bà ra xử lý an toàn"
    ],
    "correctIndex": 3,
    "hint": "Gọi người lớn là cách xử lý thông minh nhất với thiết bị điện nóng.",
    "explanation": "Nước sôi và điện rất nguy hiểm, em nên tránh xa và báo ngay cho ông bà hoặc bố mẹ."
  },
  {
    "id": "G1_SCI_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Gia đình và Ngôi nhà",
    "category": "application",
    "difficulty": "medium",
    "question": "Bộ đồ dùng nào thuộc đúng khu vực phòng bếp của gia đình?",
    "options": [
      "Giường, gối, chăn ấm và đèn ngủ",
      "Nồi cơm điện, chảo, bát đĩa và tủ lạnh",
      "Ghế sofa, bàn trà và đồng hồ treo tường",
      "Bồn tắm, vòi sen và bàn chải đánh răng"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại những đồ vật phục vụ nấu nướng và ăn uống.",
    "explanation": "Phòng bếp là nơi đặt các dụng cụ nấu ăn và bảo quản thực phẩm như nồi, chảo, bát đĩa và tủ lạnh."
  },
  {
    "id": "G1_SCI_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Gia đình và Ngôi nhà",
    "category": "application",
    "difficulty": "medium",
    "question": "Thói quen nào vừa giúp bảo quản đồ dùng gia đình vừa tiết kiệm cho bố mẹ?",
    "options": [
      "Mở tủ lạnh thật lâu mỗi lần lấy sữa",
      "Để cặp sách vứt dưới đất sau khi đi học về",
      "Đóng mở cửa sổ thật mạnh khi có gió",
      "Tắt đèn quạt khi ra khỏi phòng và khóa vòi nước sau khi dùng"
    ],
    "correctIndex": 3,
    "hint": "Tìm hành động giảm lãng phí điện và nước mỗi ngày.",
    "explanation": "Tắt điện khi không dùng và khóa chặt vòi nước giúp tiết kiệm năng lượng và bảo vệ đồ dùng."
  },
  {
    "id": "G1_SCI_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Gia đình và Ngôi nhà",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong nhà có em nhỏ mới tập đi, người anh lớp 1 nên chú ý điều gì để bảo vệ em?",
    "options": [
      "Rủ em chơi gần ổ cắm điện ở góc phòng",
      "Đặt cốc nước nóng sát mép bàn thấp",
      "Không để đồ nhỏ sắc nhọn hay dây điện thấp gần chỗ em chơi",
      "Để mặc em tự bò lên xuống cầu thang"
    ],
    "correctIndex": 2,
    "hint": "Hãy nhìn ngôi nhà qua góc nhìn bảo vệ một em bé nhỏ hơn mình.",
    "explanation": "Người lớn và anh chị cần loại bỏ vật sắc nhọn, vật nóng và che chắn nơi nguy hiểm để bảo vệ em nhỏ."
  },
  {
    "id": "G1_SCI_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Gia đình và Ngôi nhà",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So với nhà chỉ có bố mẹ và các con, gia đình nhiều thế hệ có đặc điểm gì khác?",
    "options": [
      "Có thêm ông bà sống cùng dưới một mái nhà",
      "Không có phòng khách và phòng bếp",
      "Không cần dọn dẹp vệ sinh nhà cửa",
      "Mọi người không yêu thương nhau bằng"
    ],
    "correctIndex": 0,
    "hint": "Điểm khác biệt nằm ở số thế hệ cùng sinh sống.",
    "explanation": "Gia đình nhiều thế hệ có từ ba thế hệ trở lên như ông bà, bố mẹ và con cháu sống cùng nhau."
  },
  {
    "id": "G1_SCI_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Gia đình và Ngôi nhà",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi quét nhà giúp mẹ, nếu thấy dưới gầm ghế có mảnh kính vỡ nhỏ, em nên hành xử thế nào?",
    "options": [
      "Dùng tay không nhặt nhanh cho xong việc",
      "Lấy chổi hất mảnh vỡ sang bên cạnh",
      "Dừng lại ngay, không dùng tay nhặt và gọi mẹ xử lý",
      "Dẫm chân giữ mảnh vỡ khỏi trượt đi"
    ],
    "correctIndex": 2,
    "hint": "An toàn của bản thân luôn phải đặt lên hàng đầu khi làm việc nhà.",
    "explanation": "Phải dừng lại và báo ngay cho người lớn khi gặp vật sắc nhọn nguy hiểm như mảnh kính vỡ."
  },
  {
    "id": "G1_SCI_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Gia đình và Ngôi nhà",
    "category": "exam",
    "difficulty": "medium",
    "question": "Để ngôi nhà luôn thông thoáng và giảm bụi bẩn, việc làm nào cần thực hiện thường xuyên?",
    "options": [
      "Giữ nguyên cửa sổ đóng kín suốt cả tháng",
      "Để nước mưa đọng lại lâu trong chậu cũ ngoài sân",
      "Quét dọn sàn nhà, đổ rác hằng ngày và mở cửa sổ đón gió",
      "Chất đầy thùng giấy cũ không dùng quanh giường"
    ],
    "correctIndex": 2,
    "hint": "Phòng sạch cần kết hợp làm sạch rác và thông thoáng không khí.",
    "explanation": "Quét dọn, đổ rác đúng quy định và mở cửa sổ giúp nhà sạch bụi, khô ráo và nhiều không khí trong lành."
  },
  {
    "id": "G1_SCI_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Gia đình và Ngôi nhà",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi biết tự xếp gọn sách vở, giúp bố mẹ việc nhẹ và giữ an toàn ở nhà, em là một bạn nhỏ như thế nào?",
    "options": [
      "Lười biếng và chỉ biết ỷ lại người lớn",
      "Không thích giữ gìn sức khỏe của bản thân",
      "Ngoan ngoãn, tự lập và biết quan tâm đến gia đình",
      "Chưa biết cách sinh hoạt trong ngôi nhà"
    ],
    "correctIndex": 2,
    "hint": "Hãy chọn nhận xét đúng nhất về một học sinh lớp 1 chăm ngoan.",
    "explanation": "Biết làm việc vừa sức và tự bảo vệ bản thân thể hiện sự ngoan ngoãn, tự lập và yêu thương gia đình."
  },
  {
    "id": "G1_SCI_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Lớp học thân yêu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ai là người hằng ngày dạy dỗ, hướng dẫn em học đọc, học viết và làm toán ở lớp?",
    "options": [
      "Nhân viên bán vé xe buýt",
      "Cô giáo hoặc thầy giáo",
      "Chú bán hàng ngoài phố",
      "Bác bảo vệ cổng trường"
    ],
    "correctIndex": 1,
    "hint": "Người luôn đứng trên bục giảng và tận tình chỉ bảo em.",
    "explanation": "Thầy cô giáo là người trực tiếp giảng dạy, chăm sóc và rèn luyện học sinh trong lớp học."
  },
  {
    "id": "G1_SCI_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Lớp học thân yêu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đồ dùng nào gắn liền với việc viết bảng của thầy cô trong lớp học?",
    "options": [
      "Phấn viết bảng và khăn lau bảng",
      "Chiếc gối ngủ và chăn ấm",
      "Cây chổi chà sàn nhà tắm",
      "Cái bát và đôi đũa ăn cơm"
    ],
    "correctIndex": 0,
    "hint": "Cô giáo thường cầm vật này để viết bài trên chiếc bảng lớn.",
    "explanation": "Phấn (hoặc bút dạ với bảng trắng) và khăn lau bảng là đồ dùng dạy học quen thuộc của thầy cô."
  },
  {
    "id": "G1_SCI_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Lớp học thân yêu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi muốn phát biểu ý kiến trong giờ học, em nên làm gì?",
    "options": [
      "Chạy lên bục giảng kéo áo cô giáo",
      "Ngồi ngay ngắn và giơ tay xin phép cô giáo",
      "Cắt ngang lời khi cô giáo đang giảng bài",
      "Đứng lên hét thật to át giọng bạn khác"
    ],
    "correctIndex": 1,
    "hint": "Hành động lịch sự giúp cả lớp nghe rõ và giữ trật tự.",
    "explanation": "Giơ tay chờ cô giáo gọi giúp tiết học trật tự và thể hiện sự tôn trọng thầy cô, bạn bè."
  },
  {
    "id": "G1_SCI_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Lớp học thân yêu",
    "category": "application",
    "difficulty": "medium",
    "question": "Đồ dùng học tập nào giúp em đựng gọn sách vở, hộp bút khi đi học mỗi ngày?",
    "options": [
      "Cặp sách hoặc ba lô học sinh",
      "Chậu trồng cây cảnh",
      "Cái khay đựng cốc uống nước",
      "Thùng rác góc lớp học"
    ],
    "correctIndex": 0,
    "hint": "Em thường đeo vật này sau lưng mỗi sáng đến lớp.",
    "explanation": "Cặp sách giúp học sinh mang theo và bảo quản sách vở, đồ dùng học tập gọn gàng, an toàn."
  },
  {
    "id": "G1_SCI_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Lớp học thân yêu",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở trong lớp học, khi ngồi cạnh bạn mới quen chưa biết đường ra khu vệ sinh, em nên làm gì?",
    "options": [
      "Bảo bạn không được đi ra ngoài",
      "Nhiệt tình chỉ đường hoặc dẫn bạn đi cùng",
      "Chỉ sai hướng để trêu bạn cười",
      "Mặc kệ bạn tự tìm một mình"
    ],
    "correctIndex": 1,
    "hint": "Tình bạn đẹp bắt đầu từ sự giúp đỡ chân thành.",
    "explanation": "Giúp đỡ bạn mới giúp bạn nhanh hòa nhập và xây dựng tình bạn thân thiết trong lớp."
  },
  {
    "id": "G1_SCI_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Lớp học thân yêu",
    "category": "application",
    "difficulty": "medium",
    "question": "Bàn ghế trong lớp học được sắp xếp ngay ngắn nhằm mục đích gì?",
    "options": [
      "Giúp lớp học thoáng, dễ đi lại và ngồi học thoải mái",
      "Để che khuất tầm nhìn lên bảng đen",
      "Để chất nhiều rác dưới gầm bàn",
      "Để học sinh chạy nhảy trèo qua lại"
    ],
    "correctIndex": 0,
    "hint": "Hãy tưởng tượng cảm giác khi ngồi trong lớp học gọn gàng.",
    "explanation": "Bàn ghế ngay ngắn tạo lối đi thông thoáng, giúp học sinh tập trung nghe giảng và an toàn khi di chuyển."
  },
  {
    "id": "G1_SCI_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Lớp học thân yêu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Góc thư viện nhỏ hoặc tủ sách trong lớp học dùng để làm gì?",
    "options": [
      "Trưng bày truyện tranh, sách tham khảo cho học sinh đọc giờ ra chơi",
      "Để đựng thức ăn thừa sau bữa trưa",
      "Đựng chổi và giẻ lau bảng bẩn",
      "Cất giày dép đi mưa của cả lớp"
    ],
    "correctIndex": 0,
    "hint": "Nơi em có thể tìm đọc những quyển truyện hay cùng bạn bè.",
    "explanation": "Tủ sách lớp học khuyến khích thói quen đọc sách, mở rộng hiểu biết cho học sinh."
  },
  {
    "id": "G1_SCI_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Lớp học thân yêu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tại sao chúng ta không nên vẽ bậy hoặc khắc chữ lên mặt bàn học của lớp?",
    "options": [
      "Vì mặt bàn vẽ càng nhiều càng sạch đẹp",
      "Vì làm xấu lớp học, nhanh hỏng bàn ghế và ảnh hưởng người ngồi sau",
      "Vì cô giáo sẽ thưởng cho nhiều bút mới",
      "Vì bút chì sẽ tự động phát sáng"
    ],
    "correctIndex": 1,
    "hint": "Bàn ghế trong lớp là tài sản chung của nhiều thế hệ học sinh.",
    "explanation": "Giữ gìn mặt bàn sạch đẹp thể hiện ý thức bảo vệ tài sản chung của lớp và nhà trường."
  },
  {
    "id": "G1_SCI_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Lớp học thân yêu",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong giờ học nhóm, một bạn chưa hiểu cách làm bài. Em nên ứng xử thế nào?",
    "options": [
      "Bỏ sang nhóm khác ngồi chơi",
      "Làm nhanh một mình rồi giấu kết quả",
      "Nói nhẹ nhàng, giải thích lại cho bạn cùng hiểu",
      "Cười chê bạn học chậm trước cả lớp"
    ],
    "correctIndex": 2,
    "hint": "Hợp tác và chia sẻ giúp cả nhóm cùng tiến bộ.",
    "explanation": "Hỗ trợ bạn khi học nhóm giúp cả hai hiểu bài sâu hơn và gắn kết tình bạn."
  },
  {
    "id": "G1_SCI_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Lớp học thân yêu",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tư thế ngồi học đúng trên bàn ghế lớp học mang lại lợi ích gì cho em?",
    "options": [
      "Khiến mắt phải cúi sát vào trang vở",
      "Giúp bảo vệ cột sống, mắt sáng và viết chữ đẹp hơn",
      "Làm cả lớp không thể nghe rõ cô giảng",
      "Làm lưng nhanh bị gù và mỏi cổ"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lời cô dặn: lưng thẳng, đầu hơi cúi, mắt cách vở khoảng 25–30 cm.",
    "explanation": "Ngồi học đúng tư thế giúp phòng tránh cong vẹo cột sống, cận thị và giúp viết chữ rõ ràng hơn."
  },
  {
    "id": "G1_SCI_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giữ gìn lớp học sạch đẹp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sau khi gọt bút chì xong ở lớp, em nên bỏ vỏ bút chì vào đâu?",
    "options": [
      "Nhét sâu vào ngăn bàn của bạn",
      "Thổi xuống dưới nền lớp học",
      "Vứt ra ngoài cửa sổ hành lang",
      "Đổ vào thùng rác ở góc lớp"
    ],
    "correctIndex": 3,
    "hint": "Nơi duy nhất để chứa rác thải trong lớp học.",
    "explanation": "Bỏ vỏ bút chì vào thùng rác giúp bàn học và sàn lớp luôn sạch sẽ, không bụi bẩn."
  },
  {
    "id": "G1_SCI_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giữ gìn lớp học sạch đẹp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhiệm vụ trực nhật nào phù hợp với học sinh lớp 1?",
    "options": [
      "Xếp ngay ngắn bàn ghế, nhặt rác và tưới chậu cây nhỏ",
      "Xách xô nước thật nặng từ dưới sân lên lầu",
      "Đứng trên bàn cao lau quạt trần đang quay",
      "Trèo ra ngoài bệ cửa sổ lau kính tầng hai"
    ],
    "correctIndex": 0,
    "hint": "Chọn công việc vừa sức và hoàn toàn an toàn trong lớp.",
    "explanation": "Học sinh lớp 1 có thể cùng nhau xếp bàn ghế, nhặt rác vụn, lau bảng và chăm sóc cây nhỏ ở lớp."
  },
  {
    "id": "G1_SCI_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giữ gìn lớp học sạch đẹp",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để bảng học luôn sạch, rõ chữ cho tiết học tiếp theo, chúng ta cần làm gì?",
    "options": [
      "Dùng nước ngọt đổ lên mặt bảng cho bóng",
      "Lấy tay không xoa khắp mặt bảng",
      "Dùng thước nhựa cào xước mặt bảng",
      "Dùng khăn lau bảng sạch lau nhẹ từ trên xuống dưới"
    ],
    "correctIndex": 3,
    "hint": "Dụng cụ chuyên dụng đi kèm với bảng lớp học.",
    "explanation": "Dùng khăn lau bảng chuyên dụng giúp xóa sạch bụi phấn, giữ rõ nét chữ cho bài học mới."
  },
  {
    "id": "G1_SCI_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giữ gìn lớp học sạch đẹp",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi thấy một mẩu giấy vụn nằm ngay cạnh chân bàn dù không phải em làm rơi, em nên làm gì?",
    "options": [
      "Tự giác nhặt bỏ vào thùng rác",
      "Xé thêm nhiều mẩu giấy khác rải cạnh",
      "Đá mẩu giấy sang chỗ bạn khác ngồi",
      "Mặc kệ vì đó không phải rác của mình"
    ],
    "correctIndex": 0,
    "hint": "Ý thức giữ vệ sinh chung không phân biệt rác của ai.",
    "explanation": "Tự giác nhặt rác giúp lớp học sạch đẹp ngay lập tức và lan tỏa thói quen tốt đến các bạn."
  },
  {
    "id": "G1_SCI_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giữ gìn lớp học sạch đẹp",
    "category": "application",
    "difficulty": "medium",
    "question": "Các chậu cây xanh đặt ở cửa sổ lớp học cần được cả lớp chăm sóc như thế nào?",
    "options": [
      "Đổ nước ngọt và trà sữa vào chậu cây",
      "Bỏ mặc không tưới suốt cả tháng",
      "Tưới nước vừa đủ, lau bụi lá và không bứt lá bẻ cành",
      "Vặt hết lá cây để làm đồ chơi"
    ],
    "correctIndex": 2,
    "hint": "Cây xanh cần nước sạch và sự nâng niu để tươi tốt.",
    "explanation": "Tưới nước đều đặn và không bẻ lá giúp cây xanh tốt, làm không khí lớp học thêm dễ chịu."
  },
  {
    "id": "G1_SCI_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giữ gìn lớp học sạch đẹp",
    "category": "application",
    "difficulty": "medium",
    "question": "Giữ ngăn bàn luôn gọn gàng và không để thức ăn thừa bên trong có lợi ích gì?",
    "options": [
      "Giúp chuột có chỗ trú ẩn an toàn",
      "Để cất thêm nhiều đồ chơi bí mật",
      "Làm ngăn bàn có mùi khó chịu hơn",
      "Tránh kiến, gián kéo đến và dễ tìm sách vở khi cần"
    ],
    "correctIndex": 3,
    "hint": "Thức ăn thừa trong ngăn bàn dễ thu hút côn trùng.",
    "explanation": "Ngăn bàn sạch sẽ giúp không có kiến, gián hay mùi hôi và giúp em lấy đồ dùng học tập nhanh chóng."
  },
  {
    "id": "G1_SCI_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giữ gìn lớp học sạch đẹp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao tổ trực nhật nên làm việc cùng nhau vui vẻ thay vì đùn đẩy cho một bạn?",
    "options": [
      "Vì cãi nhau giúp lau bàn nhanh sạch hơn",
      "Vì lớp nhanh sạch hơn, ai cũng bớt mệt và gắn kết hơn",
      "Vì chỉ cần một bạn làm là đủ vui rồi",
      "Vì không cần dọn hết phòng học nữa"
    ],
    "correctIndex": 1,
    "hint": "Sức mạnh của sự hợp tác trong tập thể lớp.",
    "explanation": "Cùng hợp tác khi trực nhật giúp công việc hoàn thành nhanh, đều và xây dựng tinh thần đoàn kết."
  },
  {
    "id": "G1_SCI_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giữ gìn lớp học sạch đẹp",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi bạn làm đổ nước từ bình uống ra sàn lớp, cả em và bạn nên làm gì ngay?",
    "options": [
      "Đổ thêm nước cho ướt đều cả sàn",
      "Chạy nhanh sang góc khác không nhận lỗi",
      "Dùng khăn khô lau sạch ngay để tránh có người trượt ngã",
      "Rủ bạn lấy chân dẫm lên vũng nước chơi"
    ],
    "correctIndex": 2,
    "hint": "Vũng nước trên sàn lớp rất dễ khiến học sinh ngã khi đi lại.",
    "explanation": "Lau khô nước ngay khi bị đổ giúp giữ vệ sinh và ngăn ngừa tai nạn trượt ngã trong lớp."
  },
  {
    "id": "G1_SCI_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giữ gìn lớp học sạch đẹp",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tập thể lớp nào xứng đáng được nhà trường khen thưởng về nề nếp vệ sinh?",
    "options": [
      "Lớp có sàn sạch, bàn ghế thẳng hàng, rác đúng nơi và bảng sạch sẽ",
      "Lớp vẽ đầy hình lên tường và mặt bàn",
      "Lớp có thật nhiều giấy vụn dưới gầm bàn",
      "Lớp có thùng rác luôn tràn đầy không đổ"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ lại các tiêu chí đánh giá lớp học xanh – sạch – đẹp.",
    "explanation": "Một lớp học xanh – sạch – đẹp luôn giữ vệ sinh, bàn ghế ngay ngắn và bỏ rác đúng quy định."
  },
  {
    "id": "G1_SCI_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Giữ gìn lớp học sạch đẹp",
    "category": "exam",
    "difficulty": "hard",
    "question": "Giữ gìn lớp học sạch đẹp mang lại điều tốt đẹp nào cho bản thân em và các bạn?",
    "options": [
      "Tốn hết thời gian vui chơi của cả trường",
      "Khiến mọi người lười đến trường hơn",
      "Làm không khí lớp học ngột ngạt khó chịu",
      "Giúp bảo vệ sức khỏe và tạo hứng thú khi học tập mỗi ngày"
    ],
    "correctIndex": 3,
    "hint": "Môi trường học tập ảnh hưởng trực tiếp tới sức khỏe và tâm trạng của học sinh.",
    "explanation": "Lớp học sạch sẽ, thoáng mát giúp các em ít ốm vặt và luôn vui vẻ, hào hứng khi học tập."
  },
  {
    "id": "G1_SCI_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Trường học của em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ở trường tiểu học, ai là người đứng đầu quản lý và điều hành các hoạt động của nhà trường?",
    "options": [
      "Thầy hoặc cô Hiệu trưởng",
      "Lớp trưởng lớp em",
      "Bạn trực nhật hôm nay",
      "Chú bán sách gần trường"
    ],
    "correctIndex": 0,
    "hint": "Người quản lý chung toàn bộ giáo viên và học sinh trong trường.",
    "explanation": "Hiệu trưởng là người phụ trách quản lý, chỉ đạo các hoạt động dạy học và chăm sóc học sinh toàn trường."
  },
  {
    "id": "G1_SCI_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Trường học của em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi em bị đau bụng hoặc trầy xước nhẹ ở trường, em nên đến phòng nào để được chăm sóc?",
    "options": [
      "Nhà để xe học sinh",
      "Thư viện truyện tranh",
      "Phòng y tế học đường",
      "Kho đựng bàn ghế cũ"
    ],
    "correctIndex": 2,
    "hint": "Nơi có cô nhân viên y tế cùng tủ thuốc và giường nghỉ.",
    "explanation": "Phòng y tế là nơi sơ cứu, chăm sóc sức khỏe ban đầu cho học sinh khi bị ốm hoặc bị thương ở trường."
  },
  {
    "id": "G1_SCI_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Trường học của em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nơi nào trong trường lưu giữ nhiều sách báo, truyện thiếu nhi để em đến mượn và đọc?",
    "options": [
      "Nhà ăn bán trú",
      "Thư viện trường",
      "Sân thể dục",
      "Cổng trường"
    ],
    "correctIndex": 1,
    "hint": "Không gian yên tĩnh có nhiều giá sách ngay ngắn.",
    "explanation": "Thư viện trường là nơi lưu giữ sách, báo và truyện để thầy cô cùng học sinh đọc, học tập."
  },
  {
    "id": "G1_SCI_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Trường học của em",
    "category": "application",
    "difficulty": "medium",
    "question": "Ai là người hằng ngày trông coi cổng trường, giữ gìn an ninh và mở cổng đón học sinh?",
    "options": [
      "Cô y tế",
      "Thầy dạy âm nhạc",
      "Bác bảo vệ",
      "Bác cấp dưỡng"
    ],
    "correctIndex": 2,
    "hint": "Bác thường làm việc ở phòng nhỏ ngay cạnh cổng ra vào.",
    "explanation": "Bác bảo vệ có nhiệm vụ đảm bảo an toàn, trật tự và trông coi tài sản ở khu vực cổng trường."
  },
  {
    "id": "G1_SCI_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Trường học của em",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu trường em có tổ chức ăn trưa bán trú, ai là người nấu những bữa ăn ngon và đảm bảo vệ sinh?",
    "options": [
      "Bác bảo vệ cổng trường",
      "Các bạn học sinh lớp 1",
      "Các cô bác nhân viên nhà bếp (cấp dưỡng)",
      "Cô thủ thư thư viện"
    ],
    "correctIndex": 2,
    "hint": "Những người làm việc ở khu vực nhà bếp của trường.",
    "explanation": "Nhân viên nhà bếp chuẩn bị các bữa ăn trưa đầy đủ dinh dưỡng và hợp vệ sinh cho học sinh."
  },
  {
    "id": "G1_SCI_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Trường học của em",
    "category": "application",
    "difficulty": "medium",
    "question": "Cô bác lao công trong trường làm công việc đáng quý nào mỗi ngày?",
    "options": [
      "Chấm điểm bài kiểm tra toán cho lớp",
      "Quét dọn sân trường, hành lang và nhà vệ sinh sạch sẽ",
      "Cho học sinh mượn truyện ở thư viện",
      "Mở nhạc trong giờ chào cờ đầu tuần"
    ],
    "correctIndex": 1,
    "hint": "Nhờ có cô bác này mà sân trường luôn sạch sẽ mỗi sáng.",
    "explanation": "Nhân viên lao công giữ vệ sinh sân trường, hành lang và các khu vực chung, rất đáng được tôn trọng."
  },
  {
    "id": "G1_SCI_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Trường học của em",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi gặp bác bảo vệ hoặc cô lao công trong sân trường, em nên có thái độ thế nào?",
    "options": [
      "Mỉm cười, cúi đầu chào lễ phép và cảm ơn khi được giúp đỡ",
      "Đi lướt qua không thèm nhìn",
      "Vứt rác ngay trước mặt cô để cô quét",
      "Trêu chọc và gọi tên trống không"
    ],
    "correctIndex": 0,
    "hint": "Mọi người làm việc trong trường đều đáng được kính trọng như nhau.",
    "explanation": "Lễ phép chào hỏi thể hiện lòng biết ơn đối với những người góp phần tạo nên ngôi trường sạch đẹp, an toàn."
  },
  {
    "id": "G1_SCI_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Trường học của em",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khu vực nào trong trường dùng để tổ chức lễ chào cờ đầu tuần, tập thể dục và vui chơi giờ ra chơi?",
    "options": [
      "Phòng y tế",
      "Nhà bếp",
      "Sân trường",
      "Phòng hiệu trưởng"
    ],
    "correctIndex": 2,
    "hint": "Không gian rộng rãi ngoài trời, thường có cột cờ và hàng cây xanh.",
    "explanation": "Sân trường là nơi diễn ra lễ chào cờ, tập thể dục giữa giờ và các hoạt động vui chơi tập thể."
  },
  {
    "id": "G1_SCI_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Trường học của em",
    "category": "exam",
    "difficulty": "medium",
    "question": "Vì sao một trường học cần có nhiều phòng chức năng khác nhau như thư viện, phòng y tế, phòng âm nhạc?",
    "options": [
      "Để học sinh dễ bị lạc đường khi đi học",
      "Để giáo viên không phải đứng trong lớp học",
      "Để làm tốn thêm diện tích không dùng tới",
      "Để đáp ứng tốt các nhu cầu học tập, vui chơi và chăm sóc học sinh"
    ],
    "correctIndex": 3,
    "hint": "Mỗi phòng đều phục vụ một hoạt động riêng giúp em phát triển toàn diện.",
    "explanation": "Các phòng chức năng giúp nhà trường tổ chức đa dạng hoạt động giáo dục, rèn luyện và chăm sóc sức khỏe."
  },
  {
    "id": "G1_SCI_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Trường học của em",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi cần nhờ bạn chỉ giúp vị trí nhà vệ sinh hoặc phòng y tế mà em chưa biết rõ, em nên làm gì?",
    "options": [
      "Tự đi lung tung vào các phòng đang khóa cửa",
      "Đứng khóc thật to ở giữa sân trường",
      "Chạy ra ngoài cổng trường hỏi người lạ",
      "Hỏi nhẹ nhàng bạn lớn hơn hoặc thầy cô gần đó"
    ],
    "correctIndex": 3,
    "hint": "Tìm đúng người đáng tin cậy trong trường khi cần chỉ dẫn.",
    "explanation": "Hỏi thầy cô hoặc anh chị học sinh trong trường là cách nhanh chóng và an toàn nhất để tìm đường."
  },
  {
    "id": "G1_SCI_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Hoạt động ở trường",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vào sáng thứ Hai hằng tuần, toàn trường thường tập trung dưới sân để tham gia hoạt động gì?",
    "options": [
      "Ngủ trưa tập thể",
      "Thi nấu cơm ngoài sân",
      "Đi dã ngoại ngoài bãi biển",
      "Lễ chào cờ đầu tuần"
    ],
    "correctIndex": 3,
    "hint": "Hoạt động trang nghiêm có hát Quốc ca dưới lá cờ Tổ quốc.",
    "explanation": "Lễ chào cờ đầu tuần giúp học sinh rèn tính nghiêm túc, tình yêu quê hương và nghe kế hoạch tuần mới."
  },
  {
    "id": "G1_SCI_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Hoạt động ở trường",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi hát Quốc ca trong buổi chào cờ, em cần đứng như thế nào?",
    "options": [
      "Chạy vòng quanh sân trường",
      "Ngồi xổm buộc lại dây giày",
      "Nói chuyện riêng và cười đùa với bạn",
      "Đứng nghiêm trang, mắt hướng về lá cờ Tổ quốc"
    ],
    "correctIndex": 3,
    "hint": "Thái độ thể hiện lòng kính yêu Tổ quốc.",
    "explanation": "Khi chào cờ và hát Quốc ca, học sinh phải đứng thẳng nghiêm trang và hướng mắt về cờ Tổ quốc."
  },
  {
    "id": "G1_SCI_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Hoạt động ở trường",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong giờ học trên lớp, hoạt động nào giúp em học tốt nhất?",
    "options": [
      "Lén lấy đồ chơi ra chơi dưới ngăn bàn",
      "Chú ý lắng nghe cô giảng và tích cực tham gia phát biểu",
      "Quay xuống nói chuyện với bạn bàn sau",
      "Nằm dài ra mặt bàn ngủ gật"
    ],
    "correctIndex": 1,
    "hint": "Tập trung giúp em hiểu bài ngay trên lớp.",
    "explanation": "Lắng nghe giảng bài, ghi nhớ và tích cực phát biểu giúp học sinh tiếp thu kiến thức hiệu quả."
  },
  {
    "id": "G1_SCI_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Hoạt động ở trường",
    "category": "application",
    "difficulty": "medium",
    "question": "Trò chơi nào lành mạnh và phù hợp cho giờ ra chơi trên sân trường?",
    "options": [
      "Trèo lên cây cao bẻ cành hái lá",
      "Ném đá nhỏ lên mái nhà lớp học",
      "Chơi xô đẩy nhau sát lan can cầu thang",
      "Nhảy dây, đá cầu hoặc đọc sách ở thư viện"
    ],
    "correctIndex": 3,
    "hint": "Chọn hoạt động vừa vui vừa đảm bảo an toàn cho em và bạn.",
    "explanation": "Nhảy dây, đá cầu, đọc sách giúp thư giãn đầu óc, rèn sức khỏe và an toàn trong giờ ra chơi."
  },
  {
    "id": "G1_SCI_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Hoạt động ở trường",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi nghe tiếng trống hoặc tiếng chuông báo hết giờ ra chơi, em cần làm gì?",
    "options": [
      "Chạy vào nhà vệ sinh trốn giờ học",
      "Lấy đồ chơi mang thẳng vào lớp chơi tiếp",
      "Ngừng chơi ngay và nhanh chóng vào lớp ổn định chỗ ngồi",
      "Chơi thêm cho đến khi cô giáo ra tìm"
    ],
    "correctIndex": 2,
    "hint": "Tuân thủ giờ giấc giúp cả lớp bắt đầu tiết học đúng lúc.",
    "explanation": "Vào lớp ngay khi có hiệu lệnh trống giúp rèn tính kỷ luật và không làm lỡ bài học."
  },
  {
    "id": "G1_SCI_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Hoạt động ở trường",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi nhìn thấy thầy cô giáo đi qua hành lang, em nên chào hỏi ra sao?",
    "options": [
      "Cứ chạy vút qua va cả vào thầy cô",
      "Dừng lại, khoanh tay và chào thầy cô rõ ràng, lễ phép",
      "Vẫy tay từ xa rồi hét thật to",
      "Quay mặt đi giả vờ không nhìn thấy"
    ],
    "correctIndex": 1,
    "hint": "Câu tục ngữ nói: Tiên học lễ, hậu học văn.",
    "explanation": "Chào hỏi lễ phép khi gặp thầy cô thể hiện sự kính trọng và nề nếp đẹp của học sinh."
  },
  {
    "id": "G1_SCI_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Hoạt động ở trường",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hoạt động tập thể dục giữa giờ trên sân trường mang lại lợi ích gì?",
    "options": [
      "Giúp mọi người tranh cãi nhau nhiều hơn",
      "Giúp cơ thể khỏe khoắn, bớt mỏi và tỉnh táo cho tiết học sau",
      "Khiến sân trường nhanh bị bẩn hơn",
      "Chỉ làm học sinh mệt mỏi không học được"
    ],
    "correctIndex": 1,
    "hint": "Vận động nhẹ nhàng sau vài tiết ngồi học.",
    "explanation": "Tập thể dục giữa giờ giúp máu lưu thông tốt hơn, giảm mệt mỏi và tăng sự tập trung."
  },
  {
    "id": "G1_SCI_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Hoạt động ở trường",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu lớp em tham gia buổi biểu diễn văn nghệ hoặc trồng cây ở sân trường, em nên có thái độ gì?",
    "options": [
      "Làm qua loa rồi bỏ đi chơi trước",
      "Đứng ngoài cười chê các bạn đang làm",
      "Từ chối tham gia vì ngại cố gắng",
      "Hăng hái tham gia và phối hợp tốt cùng các bạn"
    ],
    "correctIndex": 3,
    "hint": "Hoạt động tập thể giúp lớp gắn bó và em thêm tự tin.",
    "explanation": "Tham gia nhiệt tình các phong trào trường lớp giúp em rèn sự tự tin, kỹ năng hợp tác và thêm yêu trường."
  },
  {
    "id": "G1_SCI_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Hoạt động ở trường",
    "category": "exam",
    "difficulty": "medium",
    "question": "Em nhận thấy hai bạn trong lớp đang giận nhau vì một hiểu lầm nhỏ khi chơi trò chơi. Em có thể làm gì?",
    "options": [
      "Khuyên hai bạn bình tĩnh nói chuyện để làm hòa cùng nhau",
      "Kể xấu cả hai bạn cho cả trường nghe",
      "Chọn đứng ngoài reo hò cổ vũ hai bạn cãi nhau",
      "Xúi hai bạn đánh nhau cho vui"
    ],
    "correctIndex": 0,
    "hint": "Người bạn tốt luôn giúp tập thể vui vẻ và đoàn kết.",
    "explanation": "Khuyên bạn bình tĩnh giải hòa hoặc nhờ cô giáo giúp đỡ sẽ giữ gìn tình bạn đẹp trong lớp."
  },
  {
    "id": "G1_SCI_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Hoạt động ở trường",
    "category": "exam",
    "difficulty": "hard",
    "question": "Cuối buổi học trước khi ra về, việc làm nào cho thấy em là học sinh có nề nếp tốt?",
    "options": [
      "Cất gọn đồ dùng, xếp ghế ngay ngắn và chào thầy cô trước khi về",
      "Xô đẩy các bạn đi trước trên lối ra cửa",
      "Để quên sách vở rải rác trên mặt bàn",
      "Bỏ chạy ra cổng ngay khi trống vừa điểm"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ lại các bước kết thúc một ngày học vui vẻ và an toàn.",
    "explanation": "Xếp ghế gọn, mang đủ đồ dùng và chào tạm biệt thầy cô, bạn bè giúp kết thúc buổi học ngăn nắp, lễ phép."
  },
  {
    "id": "G1_SCI_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn khi vui chơi ở trường",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao học sinh không được chạy đuổi nhau ở hành lang và cầu thang trường học?",
    "options": [
      "Vì sẽ không kịp giờ ra chơi",
      "Vì hành lang chỉ dành cho xe ô tô đi",
      "Vì chạy sẽ làm sàn gạch biến màu",
      "Vì rất dễ va chạm, trượt ngã và làm cả bạn khác bị đau"
    ],
    "correctIndex": 3,
    "hint": "Hành lang và cầu thang thường hẹp và có nhiều bạn đi lại.",
    "explanation": "Chạy đuổi ở nơi hẹp và bậc thang dễ gây va chạm, ngã đau cho bản thân và người xung quanh."
  },
  {
    "id": "G1_SCI_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn khi vui chơi ở trường",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hành động nào dưới đây không an toàn trong giờ ra chơi ở sân trường?",
    "options": [
      "Chơi nhảy dây theo nhóm cùng bạn",
      "Chơi ô ăn quan ở dưới bóng mát",
      "Trò chuyện vui vẻ trên ghế đá",
      "Leo trèo lên lan can tầng hai hoặc cành cây cao"
    ],
    "correctIndex": 3,
    "hint": "Trò chơi nào có nguy cơ ngã từ trên cao?",
    "explanation": "Leo trèo lên lan can, tường rào hoặc cây cao rất nguy hiểm vì dễ trượt tay ngã nặng."
  },
  {
    "id": "G1_SCI_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn khi vui chơi ở trường",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi đang chơi trên sân mà thấy một bạn bị ngã chảy máu đầu gối, em nên làm gì ngay?",
    "options": [
      "Chạy đi báo ngay cho thầy cô giáo gần nhất hoặc phòng y tế",
      "Lấy lá cây ngoài sân đắp lên vết thương",
      "Kéo bạn đứng dậy thật nhanh rồi bỏ đi chơi",
      "Xúm lại cười trêu bạn vì đi không cẩn thận"
    ],
    "correctIndex": 0,
    "hint": "Người lớn có kiến thức sơ cứu sẽ giúp bạn an toàn nhất.",
    "explanation": "Khi bạn bị thương, cần báo ngay cho thầy cô hoặc nhân viên y tế đến kiểm tra và sơ cứu đúng cách."
  },
  {
    "id": "G1_SCI_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn khi vui chơi ở trường",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở khu vực có cột bóng rổ hay xích đu đang có bạn chơi, em nên đi qua thế nào?",
    "options": [
      "Đi vòng ra ngoài xa tầm vung của xích đu và quả bóng",
      "Đứng sát sau lưng xích đu để nhìn",
      "Chạy cắt ngang ngay trước mặt bạn đang đu",
      "Giật mạnh dây xích đu khi bạn đang ngồi cao"
    ],
    "correctIndex": 0,
    "hint": "Cần giữ khoảng cách an toàn với đồ chơi chuyển động mạnh.",
    "explanation": "Đi vòng tránh xa xích đu đang đung đưa giúp phòng tránh bị va đập mạnh vào người."
  },
  {
    "id": "G1_SCI_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn khi vui chơi ở trường",
    "category": "application",
    "difficulty": "medium",
    "question": "Trò chơi ném đá, ném sỏi hay chĩa que nhọn vào bạn bè có tác hại gì?",
    "options": [
      "Có thể gây chấn thương mắt, mặt hoặc chảy máu nghiêm trọng",
      "Chỉ vui chứ không bao giờ gây đau",
      "Giúp các bạn chạy nhanh hơn",
      "Là trò chơi rất được thầy cô khuyến khích"
    ],
    "correctIndex": 0,
    "hint": "Những vật cứng và nhọn có thể gây hại rất nhanh.",
    "explanation": "Tuyệt đối không ném vật cứng hay chĩa que nhọn vào người khác để tránh tai nạn đáng tiếc."
  },
  {
    "id": "G1_SCI_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn khi vui chơi ở trường",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi xếp hàng ra vào lớp hoặc xuống sân chào cờ, em cần tuân thủ điều gì?",
    "options": [
      "Kéo cặp sách của bạn bên cạnh cho bạn ngã",
      "Đẩy mạnh bạn trước để được đi nhanh hơn",
      "Giữ khoảng cách vừa phải, không chen lấn xô đẩy bạn phía trước",
      "Chạy chen ngang vào giữa hàng người khác"
    ],
    "correctIndex": 2,
    "hint": "Xếp hàng ngay ngắn giúp mọi người di chuyển nhanh và an toàn.",
    "explanation": "Không xô đẩy khi xếp hàng giúp tránh té ngã tập thể và giữ nề nếp văn minh ở trường."
  },
  {
    "id": "G1_SCI_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn khi vui chơi ở trường",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu có người lạ mặt đứng ngoài hàng rào gọi em ra cho kẹo hoặc rủ đi theo, em phải làm gì?",
    "options": [
      "Từ chối, không lại gần và chạy ngay vào báo thầy cô hoặc bác bảo vệ",
      "Giấu bạn bè đi theo người lạ về nhà",
      "Đi ra nhận kẹo vì ngại từ chối",
      "Trèo rào ra chơi cùng người lạ"
    ],
    "correctIndex": 0,
    "hint": "Quy tắc an toàn quan trọng để phòng tránh bị kẻ xấu dụ dỗ.",
    "explanation": "Tuyệt đối không nhận quà hay đi theo người lạ; cần báo ngay cho thầy cô hoặc bác bảo vệ biết."
  },
  {
    "id": "G1_SCI_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn khi vui chơi ở trường",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vào những ngày trời mưa khiến sân trường ẩm ướt, em nên chọn hoạt động nào giờ ra chơi?",
    "options": [
      "Nhảy vào vũng nước bùn bắn lên bạn",
      "Đọc truyện, chơi cờ hoặc trò chuyện nhẹ nhàng trong lớp",
      "Chạy thi xem ai trượt nhanh hơn trên sân ướt",
      "Treo lên bệ cửa sổ để hứng nước mưa"
    ],
    "correctIndex": 1,
    "hint": "Tránh ra ngoài chỗ trơn ướt khi thời tiết không thuận lợi.",
    "explanation": "Vui chơi nhẹ nhàng trong lớp khi trời mưa giúp giữ khô ráo, sạch sẽ và tránh ngã hoặc cảm lạnh."
  },
  {
    "id": "G1_SCI_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn khi vui chơi ở trường",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi lỡ tay làm ngã bạn trong lúc vui chơi vô ý, em nên nói và làm gì?",
    "options": [
      "Quay lưng bỏ đi chơi trò khác ngay",
      "Nhanh chóng chạy trốn để khỏi bị nhắc nhở",
      "Đổ lỗi ngược lại cho bạn không chịu tránh",
      "Xin lỗi bạn chân thành, hỏi bạn có đau không và giúp đỡ"
    ],
    "correctIndex": 3,
    "hint": "Biết xin lỗi và quan tâm giúp tình bạn không bị sứt mẻ.",
    "explanation": "Chân thành xin lỗi và đỡ bạn dậy hoặc gọi cô giúp thể hiện tinh thần trách nhiệm và lòng tốt."
  },
  {
    "id": "G1_SCI_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn khi vui chơi ở trường",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điều quan trọng nhất giúp giờ ra chơi ở trường luôn thực sự vui vẻ là gì?",
    "options": [
      "Mọi học sinh cùng chọn trò chơi lành mạnh và giữ an toàn cho nhau",
      "Không cần quan tâm bạn khác có bị đau hay không",
      "Chỉ cần ai chạy khỏe nhất thì thắng mọi trò",
      "Nói chuyện thật to và trêu chọc các bạn nhỏ hơn"
    ],
    "correctIndex": 0,
    "hint": "An toàn luôn là nền tảng của mọi niềm vui.",
    "explanation": "Khi mọi người đều tôn trọng quy tắc an toàn và yêu thương bạn bè, giờ ra chơi sẽ luôn vui và bổ ích."
  },
  {
    "id": "G1_SCI_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Cuộc sống xung quanh em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nơi nào tập trung đông người mua bán rau quả, thịt cá và đồ dùng hằng ngày?",
    "options": [
      "Bệnh viện",
      "Chợ hoặc siêu thị",
      "Đồn công an",
      "Thư viện"
    ],
    "correctIndex": 1,
    "hint": "Bố mẹ thường ghé nơi này để mua thực phẩm nấu bữa ăn mỗi ngày.",
    "explanation": "Chợ và siêu thị là nơi diễn ra hoạt động mua bán thực phẩm, nhu yếu phẩm phục vụ đời sống."
  },
  {
    "id": "G1_SCI_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Cuộc sống xung quanh em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi có người bị ốm nặng hoặc cần khám chữa bệnh, gia đình sẽ đưa đến đâu?",
    "options": [
      "Công viên cây xanh",
      "Bệnh viện hoặc trạm y tế",
      "Cửa hàng bán đồ chơi",
      "Sân vận động"
    ],
    "correctIndex": 1,
    "hint": "Nơi có các bác sĩ và y tá làm việc.",
    "explanation": "Bệnh viện và trạm y tế là nơi khám, điều trị và chăm sóc sức khỏe cho mọi người."
  },
  {
    "id": "G1_SCI_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Cuộc sống xung quanh em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ai là người hằng ngày quét dọn đường phố, thu gom rác giúp phố phường sạch đẹp?",
    "options": [
      "Bác thợ làm bánh mì",
      "Cô hướng dẫn viên du lịch",
      "Chú phi công lái máy bay",
      "Cô chú công nhân vệ sinh môi trường"
    ],
    "correctIndex": 3,
    "hint": "Họ thường đẩy xe rác và mặc áo phản quang khi làm việc.",
    "explanation": "Công nhân vệ sinh môi trường góp phần quan trọng giữ gìn đường phố, làng xóm sạch sẽ."
  },
  {
    "id": "G1_SCI_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Cuộc sống xung quanh em",
    "category": "application",
    "difficulty": "medium",
    "question": "Công viên có nhiều cây xanh, ghế đá và lối đi bộ mang lại lợi ích gì cho mọi người xung quanh?",
    "options": [
      "Là nơi vứt rác thải sinh hoạt chung",
      "Là nơi xe tải chạy nhanh qua lại",
      "Là nơi thư giãn, tập thể dục và hít thở không khí trong lành",
      "Là nơi chỉ dành để xây nhà máy khói bụi"
    ],
    "correctIndex": 2,
    "hint": "Cuối tuần gia đình thường ra công viên để đi dạo và tập luyện.",
    "explanation": "Công viên giúp cộng đồng có không gian xanh mát để vui chơi, tập thể dục và thư giãn."
  },
  {
    "id": "G1_SCI_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Cuộc sống xung quanh em",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở vùng nông thôn, cánh đồng lúa xanh mướt và con đường làng rợp bóng tre là nơi làm việc chủ yếu của ai?",
    "options": [
      "Thủy thủ lái tàu biển",
      "Các cô bác nông dân",
      "Người bán vé trong rạp chiếu phim",
      "Thợ sửa chữa máy bay"
    ],
    "correctIndex": 1,
    "hint": "Nghề nghiệp gắn liền với trồng trọt lúa gạo, hoa màu.",
    "explanation": "Nông dân ở vùng quê chăm chỉ trồng trọt, chăn nuôi để tạo ra lương thực, thực phẩm cho mọi người."
  },
  {
    "id": "G1_SCI_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Cuộc sống xung quanh em",
    "category": "application",
    "difficulty": "medium",
    "question": "So với vùng nông thôn, cảnh quan ở thành phố thường có điểm nổi bật nào?",
    "options": [
      "Chỉ có đồng ruộng bát ngát không có đường nhựa",
      "Không có siêu thị, trường học hay bệnh viện",
      "Nhiều nhà cao tầng, đường rộng và đông xe cộ qua lại",
      "Ít người sinh sống và không có đèn đường"
    ],
    "correctIndex": 2,
    "hint": "Hãy nhớ sự khác biệt giữa nhà phố và làng quê.",
    "explanation": "Thành phố thường đông dân, nhiều nhà cao tầng, đường xá nhộn nhịp, cửa hàng và phương tiện giao thông."
  },
  {
    "id": "G1_SCI_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Cuộc sống xung quanh em",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nghề nào sau đây giúp bảo vệ an ninh trật tự và điều tiết giao thông trên đường phố?",
    "options": [
      "Chú công an và cảnh sát giao thông",
      "Bác nông dân cấy lúa",
      "Chú thợ mộc đóng bàn",
      "Cô bán hoa tươi ngoài chợ"
    ],
    "correctIndex": 0,
    "hint": "Những người mặc đồng phục đứng ở ngã tư giữ an toàn cho xe đi lại.",
    "explanation": "Lực lượng công an, cảnh sát giao thông giữ gìn an ninh trật tự và đảm bảo an toàn trên đường phố."
  },
  {
    "id": "G1_SCI_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Cuộc sống xung quanh em",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tại sao chúng ta nên kính trọng mọi nghề nghiệp lương thiện trong xã hội?",
    "options": [
      "Vì chỉ có một nghề là quan trọng nhất",
      "Vì mọi người đều làm giống hệt một công việc",
      "Vì nghề nào cũng ngồi yên một chỗ",
      "Vì nghề nào cũng tạo ra giá trị có ích phục vụ cuộc sống mọi người"
    ],
    "correctIndex": 3,
    "hint": "Tưởng tượng một ngày không có bác nông dân, bác sĩ hay cô lao công.",
    "explanation": "Mọi nghề lương thiện đều đóng góp phần thiết yếu giúp cộng đồng hoạt động tốt đẹp hơn."
  },
  {
    "id": "G1_SCI_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Cuộc sống xung quanh em",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi đi cùng bố mẹ vào siêu thị hoặc công viên đông người, em nên nhớ điều gì để không bị lạc?",
    "options": [
      "Chạy thật nhanh ra phía trước một mình",
      "Bám theo một gia đình lạ khác",
      "Chui vào sau kệ hàng chơi trốn tìm",
      "Luôn đi sát nắm tay bố mẹ và không tự ý chạy theo đồ chơi"
    ],
    "correctIndex": 3,
    "hint": "Nơi đông người rất dễ mất dấu nếu mải ngắm đồ vật.",
    "explanation": "Đi sát bố mẹ nơi đông người giúp giữ an toàn và tránh bị đi lạc đáng tiếc."
  },
  {
    "id": "G1_SCI_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Cuộc sống xung quanh em",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nếu lỡ gặp bác hàng xóm lớn tuổi đang xách túi đồ nặng trước cổng, em nên làm gì?",
    "options": [
      "Chạy thật nhanh đóng chặt cổng lại",
      "Chào bác và hỏi xem em có thể giúp việc nhẹ hoặc mở cổng hộ bác",
      "Cười trêu bác đi chậm quá",
      "Bỏ đi giả vờ không nhìn thấy bác"
    ],
    "correctIndex": 1,
    "hint": "Tình làng nghĩa xóm ấm áp bắt đầu từ những cử chỉ nhỏ.",
    "explanation": "Chào hỏi và sẵn sàng giúp đỡ hàng xóm thể hiện nếp sống văn minh, thân thiện trong cộng đồng."
  },
  {
    "id": "G1_SCI_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cùng nhau bảo vệ môi trường sống",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi đi dạo ngoài công viên mà ăn hết hộp sữa, em nên làm gì với vỏ hộp?",
    "options": [
      "Nhét vào kẽ hàng rào hoa",
      "Ném thẳng xuống mặt hồ nước",
      "Cầm theo và bỏ vào thùng rác công cộng gần nhất",
      "Đặt luôn dưới gốc cây bên ghế đá"
    ],
    "correctIndex": 2,
    "hint": "Giữ nơi công cộng sạch cũng quan trọng như giữ sạch nhà mình.",
    "explanation": "Bỏ rác vào thùng rác công cộng giúp công viên xanh sạch đẹp và không gây ô nhiễm nguồn nước."
  },
  {
    "id": "G1_SCI_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cùng nhau bảo vệ môi trường sống",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hành động nào sau đây góp phần làm đẹp đường phố, ngõ xóm?",
    "options": [
      "Trồng và chăm sóc hoa cây xanh trước cửa nhà",
      "Dán giấy quảng cáo kín cột điện",
      "Xả rác bừa bãi ra giữa đường đi",
      "Vẽ bậy lên tường nhà hàng xóm"
    ],
    "correctIndex": 0,
    "hint": "Cây hoa xanh tươi giúp cảnh quan thêm sinh động và trong lành.",
    "explanation": "Trồng cây xanh và giữ sạch ngõ xóm làm môi trường sống quanh em thêm đẹp và mát mẻ."
  },
  {
    "id": "G1_SCI_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cùng nhau bảo vệ môi trường sống",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tại sao chúng ta không nên bẻ cành, hái hoa ở công viên hay dọc đường đi?",
    "options": [
      "Vì cây hoa cần được sống để làm đẹp chung và lọc không khí",
      "Vì bẻ cành làm cây cao nhanh hơn",
      "Vì chỉ có em mới thích ngắm hoa",
      "Vì hoa sẽ đổi màu ngay khi rời cành"
    ],
    "correctIndex": 0,
    "hint": "Hãy để mọi người đi sau đều được ngắm vẻ đẹp của hoa lá.",
    "explanation": "Hoa và cây ở nơi công cộng là của chung, không bẻ hái giúp giữ cảnh quan và bảo vệ thiên nhiên."
  },
  {
    "id": "G1_SCI_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cùng nhau bảo vệ môi trường sống",
    "category": "application",
    "difficulty": "medium",
    "question": "Việc phân loại rác đơn giản như tách riêng chai nhựa, giấy vụn với rác thức ăn giúp ích gì?",
    "options": [
      "Chỉ làm mất thời gian không có tác dụng",
      "Để không bao giờ cần thu gom rác nữa",
      "Làm thùng rác bốc mùi nhanh hơn",
      "Dễ tái chế rác hữu ích và giảm lượng rác gây ô nhiễm"
    ],
    "correctIndex": 3,
    "hint": "Một số loại rác như giấy, chai nhựa sạch có thể dùng lại được.",
    "explanation": "Phân loại rác giúp tái chế tài nguyên, bảo vệ môi trường và giảm áp lực xử lý rác thải."
  },
  {
    "id": "G1_SCI_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cùng nhau bảo vệ môi trường sống",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở khu dân cư, nếu buổi tối em bật nhạc hoặc la hét quá to thì sẽ ảnh hưởng thế nào?",
    "options": [
      "Giúp cây cối phát triển nhanh hơn",
      "Làm đường phố sạch bụi hơn",
      "Giúp cả xóm ngủ ngon giấc hơn",
      "Làm phiền hàng xóm nghỉ ngơi và học bài"
    ],
    "correctIndex": 3,
    "hint": "Giữ yên tĩnh chung cũng là một biểu hiện tôn trọng cộng đồng.",
    "explanation": "Gây ồn ào vào giờ nghỉ gây ảnh hưởng đến người lớn tuổi, trẻ nhỏ và những người xung quanh."
  },
  {
    "id": "G1_SCI_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cùng nhau bảo vệ môi trường sống",
    "category": "application",
    "difficulty": "medium",
    "question": "Hành động nào dưới đây giúp tiết kiệm túi ni lông và giảm rác thải nhựa?",
    "options": [
      "Dùng túi vải hoặc giỏ đi chợ nhiều lần khi mua sắm",
      "Vứt túi ni lông xuống kênh mương sau khi dùng",
      "Đốt túi ni lông ngay trước cổng nhà",
      "Xin thêm thật nhiều túi ni lông cho một món đồ nhỏ"
    ],
    "correctIndex": 0,
    "hint": "Túi ni lông rất lâu phân hủy trong môi trường đất và nước.",
    "explanation": "Dùng túi vải nhiều lần giúp hạn chế rác thải nhựa, góp phần bảo vệ môi trường xanh sạch."
  },
  {
    "id": "G1_SCI_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cùng nhau bảo vệ môi trường sống",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu thấy một bạn nhỏ đang định vứt vỏ bánh xuống hồ nước trong công viên, em nên nói gì?",
    "options": [
      "Im lặng bỏ đi rồi vứt rác chỗ khác",
      "Đứng quát mắng thật lớn giữa công viên",
      "Cũng ném thêm một chiếc vỏ kẹo xuống hồ",
      "Nhẹ nhàng nhắc bạn mang vỏ bánh bỏ vào thùng rác gần đó"
    ],
    "correctIndex": 3,
    "hint": "Lời nhắc lịch sự giúp bạn nhận ra và làm đúng hơn.",
    "explanation": "Nhắc nhở nhẹ nhàng giúp bạn biết giữ sạch nguồn nước và cảnh quan chung của công viên."
  },
  {
    "id": "G1_SCI_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cùng nhau bảo vệ môi trường sống",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nước thải sinh hoạt hoặc rác bẩn đổ trực tiếp xuống ao hồ, sông suối sẽ gây hậu quả gì?",
    "options": [
      "Giúp các loài cá bơi nhanh và khỏe hơn",
      "Tạo ra nhiều hoa thơm hơn trên bờ",
      "Giúp nước sông trong vắt như nước lọc",
      "Làm ô nhiễm nguồn nước, có mùi hôi và hại cá sống dưới nước"
    ],
    "correctIndex": 3,
    "hint": "Nước bẩn ảnh hưởng trực tiếp tới động vật thủy sinh và con người.",
    "explanation": "Xả rác và nước bẩn ra sông hồ gây ô nhiễm môi trường nước, đe dọa sự sống của sinh vật và sức khỏe con người."
  },
  {
    "id": "G1_SCI_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cùng nhau bảo vệ môi trường sống",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong ngày chủ nhật xanh của khu phố, người dân cùng nhau quét lá, nhổ cỏ dại và trồng thêm hoa. Hoạt động này mang lại lợi ích kép nào?",
    "options": [
      "Vừa giúp môi trường sạch đẹp vừa tăng tình đoàn kết làng xóm",
      "Khiến côn trùng bay vào nhà nhiều hơn",
      "Làm mọi người mệt và không nói chuyện nữa",
      "Chỉ giúp tốn thêm nhiều chổi quét"
    ],
    "correctIndex": 0,
    "hint": "Hãy nghĩ cả về môi trường lẫn tình cảm giữa những người hàng xóm.",
    "explanation": "Cùng dọn vệ sinh chung giúp khu phố khang trang và gắn kết mọi người yêu thương, tôn trọng nhau."
  },
  {
    "id": "G1_SCI_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Cùng nhau bảo vệ môi trường sống",
    "category": "exam",
    "difficulty": "hard",
    "question": "Với vai trò một học sinh lớp 1, em có thể đóng góp cho môi trường sống quanh em bằng cách nào?",
    "options": [
      "Chỉ dọn dẹp ở nhà còn ngoài đường cứ xả rác",
      "Không xả rác, biết tiết kiệm điện nước và bảo vệ cây xanh quanh nhà",
      "Chặt bỏ hết cây nhỏ để làm sân rộng hơn",
      "Đợi khi nào lớn thành người lớn mới cần giữ vệ sinh"
    ],
    "correctIndex": 1,
    "hint": "Những hành động nhỏ hằng ngày của em đều rất có ý nghĩa.",
    "explanation": "Dù còn nhỏ, em vẫn góp phần lớn bảo vệ môi trường bằng việc không xả rác, tiết kiệm và yêu cây xanh."
  },
  {
    "id": "G1_SCI_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn trên đường đi học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi đi bộ trên đường phố có vỉa hè, em phải đi ở phần đường nào?",
    "options": [
      "Đi sát bên cạnh xe tải đang chạy",
      "Đi ra giữa lòng đường đông xe cộ",
      "Chạy qua chạy lại giữa hai bên đường",
      "Đi gọn gàng trên vỉa hè bên phải"
    ],
    "correctIndex": 3,
    "hint": "Phần đường cao hơn lòng đường được dành riêng cho người đi bộ.",
    "explanation": "Người đi bộ phải đi trên vỉa hè để tránh va chạm với các phương tiện giao thông."
  },
  {
    "id": "G1_SCI_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn trên đường đi học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tại ngã tư, đèn tín hiệu giao thông có màu nào báo hiệu mọi người phải dừng lại?",
    "options": [
      "Màu hồng",
      "Màu xanh lá",
      "Màu đỏ",
      "Màu trắng"
    ],
    "correctIndex": 2,
    "hint": "Cột đèn ba màu quen thuộc: dừng lại, đi chậm, được phép đi.",
    "explanation": "Đèn đỏ báo hiệu dừng lại trước vạch kẻ để đảm bảo an toàn giao thông."
  },
  {
    "id": "G1_SCI_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn trên đường đi học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi ngồi sau xe máy của bố mẹ chở đi học, việc bắt buộc em phải làm là gì?",
    "options": [
      "Buông hai tay vung vẩy sang hai bên",
      "Đứng lên yên xe để ngắm đường phố",
      "Không cần đội mũ vì đường gần nhà",
      "Đội mũ bảo hiểm cài quai chắc chắn và ngồi ngay ngắn"
    ],
    "correctIndex": 3,
    "hint": "Vật dụng quan trọng nhất bảo vệ phần đầu khi đi xe máy.",
    "explanation": "Đội mũ bảo hiểm đúng cách và ngồi vững sau bố mẹ giúp bảo vệ đầu và giảm nguy cơ tai nạn."
  },
  {
    "id": "G1_SCI_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn trên đường đi học",
    "category": "application",
    "difficulty": "medium",
    "question": "Nơi an toàn nhất để người đi bộ băng qua đường phố là vị trí nào?",
    "options": [
      "Chui qua dải phân cách giữa đường",
      "Chỗ nào có nhiều xe đang chạy nhanh nhất",
      "Chỗ góc cua khuất tầm nhìn xe cộ",
      "Tại vạch kẻ trắng dành cho người đi bộ khi có đèn xanh"
    ],
    "correctIndex": 3,
    "hint": "Các vạch sơn trắng song song kẻ ngang lòng đường.",
    "explanation": "Qua đường đúng vạch kẻ trắng và tuân thủ đèn tín hiệu giúp người lái xe dễ quan sát và nhường đường."
  },
  {
    "id": "G1_SCI_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn trên đường đi học",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi muốn sang đường mà không có vỉa hè hay đèn tín hiệu, học sinh lớp 1 nên làm thế nào?",
    "options": [
      "Đi cùng người lớn, dừng lại quan sát hai bên an toàn mới sang",
      "Nhắm mắt bước đi để các xe tự tránh",
      "Cắm đầu chạy thật nhanh qua đường một mình",
      "Đứng giữa đường giơ tay vẫy đùa"
    ],
    "correctIndex": 0,
    "hint": "Sự đồng hành của người lớn và quan sát kỹ giúp em sang đường an toàn.",
    "explanation": "Trẻ nhỏ khi sang đường nên nắm tay người lớn, dừng quan sát kỹ hai bên đường không có xe tới mới đi."
  },
  {
    "id": "G1_SCI_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn trên đường đi học",
    "category": "application",
    "difficulty": "medium",
    "question": "Màu đèn tín hiệu giao thông nào cho phép người đi bộ qua đường an toàn trên vạch kẻ?",
    "options": [
      "Khi đèn giao thông bị tắt hẳn",
      "Màu đỏ có hình người đứng yên",
      "Màu xanh lá dành cho người đi bộ",
      "Màu vàng đang nhấp nháy nhanh"
    ],
    "correctIndex": 2,
    "hint": "Hình người đang bước đi sáng lên màu xanh.",
    "explanation": "Đèn xanh hình người đi bộ báo hiệu an toàn để qua đường trên vạch kẻ trắng."
  },
  {
    "id": "G1_SCI_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn trên đường đi học",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao chúng ta tuyệt đối không được đá bóng hay nô đùa dưới lòng đường xe chạy?",
    "options": [
      "Vì làm mặt đường nhanh mòn hơn",
      "Vì rất dễ bị xe tông gây tai nạn nguy hiểm",
      "Vì quả bóng sẽ nhanh bị bẩn bụi",
      "Vì hàng xóm không thích xem đá bóng"
    ],
    "correctIndex": 1,
    "hint": "Lòng đường chỉ dành cho phương tiện giao thông di chuyển.",
    "explanation": "Chơi đùa dưới lòng đường cực kỳ nguy hiểm vì người lái xe không kịp xử lý khi bóng lăn hay trẻ chạy ra."
  },
  {
    "id": "G1_SCI_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn trên đường đi học",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đèn tín hiệu màu vàng sáng lên trước khi chuyển sang đỏ có ý nghĩa gì?",
    "options": [
      "Báo hiệu chuẩn bị dừng lại, đi chậm lại và không cố vượt",
      "Báo hiệu đường phố không còn xe đi nữa",
      "Báo hiệu phải phóng xe thật nhanh qua ngã tư",
      "Báo hiệu mọi người xuống xe đứng chơi"
    ],
    "correctIndex": 0,
    "hint": "Khoảng chuyển tiếp ngắn giúp các xe chuẩn bị dừng an toàn.",
    "explanation": "Đèn vàng nhắc người tham gia giao thông giảm tốc độ và chuẩn bị dừng lại trước vạch dừng."
  },
  {
    "id": "G1_SCI_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn trên đường đi học",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi ngồi trong ô tô đi học, thói quen an toàn nào em cần luôn nhớ?",
    "options": [
      "Thắt dây an toàn và không thò đầu, tay ra ngoài cửa sổ",
      "Nhảy qua lại giữa các ghế trong lúc xe chạy",
      "Mở cửa xe khi xe vẫn đang lăn bánh",
      "Che mắt người lái xe để chơi trò ú òa"
    ],
    "correctIndex": 0,
    "hint": "Hành động giúp giữ em vững vàng trên ghế khi xe phanh gấp.",
    "explanation": "Thắt dây an toàn và giữ tay, đầu bên trong xe giúp phòng tránh chấn thương khi ô tô đang di chuyển."
  },
  {
    "id": "G1_SCI_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "An toàn trên đường đi học",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi dừng chờ xe buýt hoặc sang đường cạnh một chiếc xe tải lớn đang đỗ, điều gì cần lưu ý?",
    "options": [
      "Không chơi hay đứng sát mũi xe, đuôi xe vì tài xế khó nhìn thấy em",
      "Chạy cắt sát ngay đầu xe khi xe nổ máy",
      "Ngồi tựa lưng sát vào bánh xe tải cho mát",
      "Chui xuống gầm xe để tránh nắng"
    ],
    "correctIndex": 0,
    "hint": "Những chiếc xe lớn có nhiều vùng tài xế không thể quan sát qua gương.",
    "explanation": "Tránh xa đầu, đuôi và bánh xe lớn vì học sinh nhỏ người rất dễ rơi vào điểm mù của tài xế."
  },
  {
    "id": "G1_SCI_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Trường học và Cộng đồng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sự giống nhau đẹp đẽ giữa giữ gìn lớp học sạch và bảo vệ công viên sạch là gì?",
    "options": [
      "Đều chỉ do một mình cô lao công chịu trách nhiệm",
      "Đều cho phép vẽ bậy lên tường và bàn ghế",
      "Đều không cần sự tham gia của trẻ nhỏ",
      "Đều cần bỏ rác đúng nơi quy định và bảo vệ cây xanh chung"
    ],
    "correctIndex": 3,
    "hint": "Ý thức giữ vệ sinh ở trường cũng giống ở nơi công cộng.",
    "explanation": "Dù ở trường học hay ngoài cộng đồng, bỏ rác đúng thùng và bảo vệ cây xanh đều là thói quen văn minh."
  },
  {
    "id": "G1_SCI_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Trường học và Cộng đồng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nếu gặp một bạn bị trầy xước khi chạy ở sân trường, em tìm đến địa chỉ nào trong trường để giúp bạn?",
    "options": [
      "Báo thầy cô và đưa bạn tới phòng y tế học đường",
      "Chờ đến giờ tan học mới nói cho bố mẹ",
      "Đưa bạn ra ngoài cổng trường mua kẹo",
      "Đưa bạn vào thư viện nằm nghỉ tự nhiên"
    ],
    "correctIndex": 0,
    "hint": "Phòng chức năng chuyên chăm sóc sức khỏe tại trường.",
    "explanation": "Thầy cô và phòng y tế học đường sẽ kiểm tra và sơ cứu kịp thời, an toàn cho bạn."
  },
  {
    "id": "G1_SCI_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Trường học và Cộng đồng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Lộ trình an toàn từ nhà đến trường của em sẽ gồm những quy tắc nào sau đây?",
    "options": [
      "Đi trên vỉa hè, đội mũ bảo hiểm khi ngồi xe máy và qua đường đúng vạch",
      "Vừa đi vừa chạy đuổi nhau dưới lòng đường",
      "Không cần nhìn đèn giao thông khi sang đường",
      "Đi theo người lạ hứa chở đi tắt cho nhanh"
    ],
    "correctIndex": 0,
    "hint": "Kết hợp các quy tắc giao thông đã học cho người đi bộ và đi xe.",
    "explanation": "Tuân thủ vỉa hè, mũ bảo hiểm, đèn tín hiệu và vạch kẻ đường giúp hành trình đi học luôn an toàn."
  },
  {
    "id": "G1_SCI_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Trường học và Cộng đồng",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi nhắc đến những người có đóng góp trong trường học, nhóm nào dưới đây kể đúng nhất?",
    "options": [
      "Phi công, thủy thủ tàu biển và nông dân cấy lúa",
      "Hiệu trưởng, thầy cô giáo, bác bảo vệ, cô lao công và nhân viên y tế",
      "Bác thợ mộc, chú thợ cắt tóc và người bán hoa",
      "Chỉ có duy nhất cô giáo chủ nhiệm mới làm việc"
    ],
    "correctIndex": 1,
    "hint": "Tập trung vào những người làm việc trực tiếp trong khuôn viên trường.",
    "explanation": "Nhiều bộ phận cùng phối hợp ở trường học để dạy dỗ, bảo vệ và chăm sóc học sinh mỗi ngày."
  },
  {
    "id": "G1_SCI_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Trường học và Cộng đồng",
    "category": "application",
    "difficulty": "medium",
    "question": "Biển báo và đèn tín hiệu giao thông trên đường phố giúp ích gì cho cộng đồng?",
    "options": [
      "Chỉ để làm đường phố có nhiều màu sắc hơn",
      "Giúp mọi người chạy xe nhanh tùy thích",
      "Chỉ dành cho người đi bộ ban đêm",
      "Giúp điều tiết xe cộ trật tự và phòng tránh tai nạn giao thông"
    ],
    "correctIndex": 3,
    "hint": "Thử nghĩ ngã tư đông xe sẽ hỗn loạn thế nào nếu không có đèn giao thông.",
    "explanation": "Đèn tín hiệu và biển báo hướng dẫn mọi người đi đúng luật, giảm ùn tắc và bảo vệ tính mạng."
  },
  {
    "id": "G1_SCI_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Trường học và Cộng đồng",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đến thư viện của trường hoặc thư viện thiếu nhi khu phố, hành động nào là đúng mực?",
    "options": [
      "Xé tranh ảnh đẹp trong sách mang về nhà",
      "Chạy đuổi nhau giữa các dãy giá sách",
      "Đi nhẹ, nói khẽ, giữ sách sạch và xếp lại đúng chỗ",
      "Mang đồ ăn nước uống làm ướt trang sách"
    ],
    "correctIndex": 2,
    "hint": "Không gian đọc sách chung cần sự yên tĩnh và giữ gìn sách báo.",
    "explanation": "Giữ yên lặng và nâng niu sách giúp mọi người đọc thoải mái và sách dùng được lâu dài."
  },
  {
    "id": "G1_SCI_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Trường học và Cộng đồng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhóm hành động nào đều thể hiện sự tôn trọng người xung quanh?",
    "options": [
      "Vứt rác xuống sân, xô đẩy bạn và nói chuyện trong giờ học",
      "Lờ đi khi gặp bác bảo vệ và chê bạn học chậm",
      "Chào hỏi lễ phép, xếp hàng trật tự và không gây ồn ào giờ nghỉ",
      "Vẽ bậy lên tường trường và trèo rào nhà hàng xóm"
    ],
    "correctIndex": 2,
    "hint": "Tìm các cách cư xử lịch sự ở cả trường học lẫn cộng đồng.",
    "explanation": "Lễ phép, biết xếp hàng và giữ yên tĩnh chung thể hiện sự tôn trọng đối với thầy cô, bạn bè và hàng xóm."
  },
  {
    "id": "G1_SCI_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Trường học và Cộng đồng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong công viên gần nhà có vạch kẻ đường đi bộ, thùng rác và bồn hoa tươi. Cách chơi nào là văn minh nhất?",
    "options": [
      "Bứt hoa cài lên tóc rồi chạy giữa lối đi xe đạp",
      "Leo lên tượng đá trong công viên chụp ảnh",
      "Vui chơi đúng khu vực, bỏ vỏ rác vào thùng và không dẫm lên hoa",
      "Để quên chai nhựa trên ghế đá cho cô lao công nhặt"
    ],
    "correctIndex": 2,
    "hint": "Vui chơi đẹp là không làm hỏng cảnh quan và giữ an toàn.",
    "explanation": "Vui chơi đúng chỗ, bỏ rác đúng thùng và bảo vệ hoa cỏ giúp công viên luôn sạch đẹp cho mọi người."
  },
  {
    "id": "G1_SCI_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Trường học và Cộng đồng",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi bị lạc bố mẹ trong siêu thị hoặc lễ hội khu phố, em nên tìm sự giúp đỡ từ ai là an toàn nhất?",
    "options": [
      "Một người lạ đang rủ em ra bãi đỗ xe vắng",
      "Chú bảo vệ, nhân viên mặc đồng phục hoặc công an",
      "Một bạn nhỏ tuổi hơn em đứng cạnh",
      "Tự đi bộ ra đường lớn để bắt xe về"
    ],
    "correctIndex": 1,
    "hint": "Ai là người có nhiệm vụ giữ trật tự và dễ liên hệ loa thông báo nhất?",
    "explanation": "Bảo vệ, nhân viên mặc đồng phục và công an là những người đáng tin cậy giúp em liên hệ lại với bố mẹ."
  },
  {
    "id": "G1_SCI_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập Trường học và Cộng đồng",
    "category": "exam",
    "difficulty": "hard",
    "question": "Qua nửa đầu năm học lớp 1, bài học lớn nhất nối liền gia đình, trường học và cộng đồng là gì?",
    "options": [
      "Chỉ cần học giỏi ở nhà và không cần quan tâm người khác",
      "Chỉ giữ sạch sẽ khi có thầy cô kiểm tra",
      "Biết yêu thương mọi người, giữ vệ sinh chung và luôn đảm bảo an toàn",
      "Luôn giữ thái độ cáu gắt khi gặp việc khó"
    ],
    "correctIndex": 2,
    "hint": "Chọn thông điệp bao quát nhất của cả chặng đầu và chặng hai.",
    "explanation": "Yêu thương, giữ gìn môi trường xanh sạch và rèn kỹ năng an toàn là nền tảng sống tốt ở mọi nơi."
  },
  {
    "id": "G1_SCI_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cây xanh quanh em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Loài cây nào thường có tán rộng, thân gỗ lớn và được trồng lấy bóng mát ở sân trường?",
    "options": [
      "Cây bàng hoặc cây phượng vĩ",
      "Cây mồng tơi",
      "Cây hành lá",
      "Cây rau muống"
    ],
    "correctIndex": 0,
    "hint": "Cây cao lớn đứng vững giữa sân trường che nắng cho học sinh giờ ra chơi.",
    "explanation": "Cây bàng, cây phượng là cây thân gỗ tán rộng, rất phổ biến ở sân trường để tạo bóng mát."
  },
  {
    "id": "G1_SCI_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cây xanh quanh em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cây hoa nào thường nở hoa đỏ rực vào mùa hè gắn liền với tuổi học trò?",
    "options": [
      "Cây su hào",
      "Cây phượng vĩ",
      "Cây khoai lang",
      "Cây bắp cải"
    ],
    "correctIndex": 1,
    "hint": "Cứ đến dịp tổng kết năm học là khắp sân trường rực sắc hoa đỏ.",
    "explanation": "Hoa phượng vĩ nở rộ vào mùa hè với màu đỏ đặc trưng ở nhiều sân trường Việt Nam."
  },
  {
    "id": "G1_SCI_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cây xanh quanh em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhóm cây nào sau đây là các loại cây ăn quả quen thuộc ở vườn nhà?",
    "options": [
      "Cây bàng, cây đa và cây xà cừ",
      "Cây xoài, cây cam và cây ổi",
      "Cây cải xanh, cây xà lách và cây rau dền",
      "Cây hoa hồng, cây cúc và cây mai"
    ],
    "correctIndex": 1,
    "hint": "Hãy chọn nhóm cây cho trái ngọt để ăn hằng ngày.",
    "explanation": "Xoài, cam và ổi là những cây ăn quả phổ biến, cung cấp vitamin tốt cho sức khỏe."
  },
  {
    "id": "G1_SCI_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cây xanh quanh em",
    "category": "application",
    "difficulty": "medium",
    "question": "Cây rau muống và cây rau cải có đặc điểm thân cây như thế nào so với cây bàng?",
    "options": [
      "Chỉ mọc rễ mà không có lá",
      "Cao vượt lên mái nhà trường học",
      "Thân gỗ rất to và cứng chắc",
      "Thân mềm, nhỏ và thấp hơn rất nhiều"
    ],
    "correctIndex": 3,
    "hint": "Cây rau thường nhỏ bé và dễ ngắt bằng tay.",
    "explanation": "Cây rau là cây thân thảo nhỏ, mềm và thấp, khác với cây bàng thân gỗ cao lớn."
  },
  {
    "id": "G1_SCI_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cây xanh quanh em",
    "category": "application",
    "difficulty": "medium",
    "question": "Cây hoa sen và cây hoa súng có nơi sống đặc biệt nào khác với cây hoa hồng?",
    "options": [
      "Mọc bám trên mái ngói nhà",
      "Sống nổi trên mặt nước ao, hồ",
      "Trồng trong chậu cát không có nước",
      "Sống trên vách đá khô nóng"
    ],
    "correctIndex": 1,
    "hint": "Cả hai loài hoa này đều khoe sắc trên mặt nước phẳng lặng.",
    "explanation": "Hoa sen và hoa súng là thực vật sống ở môi trường nước như ao, hồ, đầm."
  },
  {
    "id": "G1_SCI_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cây xanh quanh em",
    "category": "application",
    "difficulty": "medium",
    "question": "Cây hoa giấy hoặc cây mướp có đặc điểm chung nào khi phát triển?",
    "options": [
      "Không bao giờ mọc lá hay ra hoa",
      "Cần có giàn hoặc hàng rào để leo bám lên",
      "Chỉ sống chìm hoàn toàn dưới đáy ao",
      "Thân cây đứng thẳng không cần điểm tựa"
    ],
    "correctIndex": 1,
    "hint": "Loài cây này vươn dài những dây mềm bám vào giàn cao.",
    "explanation": "Cây hoa giấy và cây mướp thuộc nhóm dây leo, thường bám vào giàn hoặc tường rào để đón nắng."
  },
  {
    "id": "G1_SCI_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cây xanh quanh em",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao trong công viên người ta thường trồng xen kẽ cả cây bóng mát, cây hoa và thảm cỏ?",
    "options": [
      "Để côn trùng phá hại hết cây xanh",
      "Để vừa có bóng râm mát mẻ vừa có màu sắc tươi đẹp, giữ đất sạch",
      "Vì các loại cây đó giống hệt nhau về kích thước",
      "Để không còn chỗ cho mọi người đi dạo"
    ],
    "correctIndex": 1,
    "hint": "Mỗi tầng cây có một vẻ đẹp và tác dụng riêng.",
    "explanation": "Kết hợp cây cao lấy bóng mát với hoa và cỏ giúp công viên thoáng mát, sinh động và giữ độ ẩm cho đất."
  },
  {
    "id": "G1_SCI_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cây xanh quanh em",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cây xương rồng có thể sống tốt ở nơi khô nắng vì đặc điểm nổi bật nào?",
    "options": [
      "Chỉ mọc được vào ban đêm khi trời lạnh",
      "Có tán lá khổng lồ rộng bằng sân bóng",
      "Cần ngập sâu trong nước suốt cả ngày",
      "Thân mọng nước và lá biến thành gai giúp giữ nước tốt"
    ],
    "correctIndex": 3,
    "hint": "Quan sát hình dáng thân xanh dày và những chiếc gai nhỏ của cây xương rồng.",
    "explanation": "Thân xương rồng dự trữ nước, còn lá tiêu giảm thành gai giúp hạn chế bay hơi nước ở nơi khô nóng."
  },
  {
    "id": "G1_SCI_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cây xanh quanh em",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cây nào thường được trồng để lấy rau ăn lá trong bữa cơm gia đình?",
    "options": [
      "Cây phượng vĩ",
      "Cây cau cảnh",
      "Cây rau cải xanh",
      "Cây bằng lăng"
    ],
    "correctIndex": 2,
    "hint": "Loại cây thân nhỏ, lá xanh mướt trồng theo từng luống ở vườn rau.",
    "explanation": "Cải xanh là cây rau ăn lá quen thuộc, giàu chất xơ và vitamin cho bữa ăn gia đình."
  },
  {
    "id": "G1_SCI_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Cây xanh quanh em",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi đi dạo ngắm cây xanh ở sân trường hoặc vườn nhà, em nhận thấy thế giới thực vật có đặc điểm gì?",
    "options": [
      "Cây nào cũng có thân gỗ thật to và cứng",
      "Mọi loài cây đều chỉ sống được dưới nước",
      "Rất đa dạng về hình dáng, kích thước và nơi sống",
      "Tất cả mọi loài cây đều có cùng một màu hoa"
    ],
    "correctIndex": 2,
    "hint": "So sánh cây rau, cây hoa, cây bàng và cây sen em vừa nhớ lại.",
    "explanation": "Thế giới cây xanh quanh ta vô cùng phong phú, khác nhau về thân, lá, hoa, quả và môi trường sống."
  },
  {
    "id": "G1_SCI_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của cây",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một cây xanh hoàn chỉnh có hoa thường gồm những bộ phận bên ngoài chính nào?",
    "options": [
      "Rễ, thân, lá, hoa và quả",
      "Vây, mang, đuôi và vảy",
      "Đầu, mình, chân và cánh",
      "Tai, mắt, mũi và miệng"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ lại từ dưới mặt đất lên đến đỉnh ngọn của một cây cam hoặc cây ổi.",
    "explanation": "Các bộ phận bên ngoài thường thấy của cây có hoa gồm rễ, thân, lá, hoa và quả."
  },
  {
    "id": "G1_SCI_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của cây",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bộ phận nào của cây thường nằm sâu dưới mặt đất để hút nước và giữ cây đứng vững?",
    "options": [
      "Cánh hoa",
      "Lá cây",
      "Quả chín",
      "Rễ cây"
    ],
    "correctIndex": 3,
    "hint": "Bộ phận này tỏa rộng bám chặt vào đất.",
    "explanation": "Rễ giúp neo giữ cây chắc chắn vào đất và hút nước cùng chất dinh dưỡng nuôi cây."
  },
  {
    "id": "G1_SCI_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của cây",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bộ phận nào nâng đỡ tán lá, hoa quả và dẫn nước từ rễ lên các phần khác của cây?",
    "options": [
      "Lớp đất mặt",
      "Thân cây",
      "Vỏ quả",
      "Nhị hoa"
    ],
    "correctIndex": 1,
    "hint": "Trục chính nối liền phần rễ phía dưới với cành lá phía trên.",
    "explanation": "Thân cây nâng đỡ toàn bộ tán cây và vận chuyển nước, chất dinh dưỡng đi nuôi cây."
  },
  {
    "id": "G1_SCI_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của cây",
    "category": "application",
    "difficulty": "medium",
    "question": "Lá của phần lớn các loài cây xanh thường có màu gì?",
    "options": [
      "Màu xám bạc",
      "Màu xanh lục",
      "Màu đen tuyền",
      "Màu tím đậm toàn bộ"
    ],
    "correctIndex": 1,
    "hint": "Hãy nhớ đến sắc màu chung của những tán cây ngoài sân trường.",
    "explanation": "Hầu hết lá cây có màu xanh lục nhờ chất diệp lục giúp cây tạo ra chất dinh dưỡng dưới ánh sáng mặt trời."
  },
  {
    "id": "G1_SCI_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của cây",
    "category": "application",
    "difficulty": "medium",
    "question": "Bộ phận nào của cây thường có nhiều màu sắc rực rỡ và hương thơm để thu hút ong bướm?",
    "options": [
      "Hoa",
      "Vỏ gỗ",
      "Rễ",
      "Gốc thân"
    ],
    "correctIndex": 0,
    "hint": "Bộ phận giúp cây tạo thành quả sau này.",
    "explanation": "Hoa thường có màu sắc tươi sáng, mùi thơm dễ chịu để thu hút côn trùng đến thụ phấn."
  },
  {
    "id": "G1_SCI_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của cây",
    "category": "application",
    "difficulty": "medium",
    "question": "Bên trong quả cam, quả táo hoặc quả ổi thường chứa bộ phận nào giúp tạo ra cây con mới?",
    "options": [
      "Lá xanh rậm",
      "Nhánh gỗ lớn",
      "Rễ cọc dài",
      "Hạt"
    ],
    "correctIndex": 3,
    "hint": "Khi ăn quả, em thường thấy những mẩu nhỏ nằm ở giữa ruột quả.",
    "explanation": "Hạt nằm trong quả có khả năng nảy mầm thành cây non khi gặp đất ẩm và điều kiện thích hợp."
  },
  {
    "id": "G1_SCI_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của cây",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu một chậu cây bị cắt mất toàn bộ phần rễ hoặc bị nhổ khỏi đất lâu ngày, điều gì sẽ xảy ra?",
    "options": [
      "Thân cây đứng vững hơn khi có gió to",
      "Cây không hút được nước nên sẽ héo rũ và chết",
      "Cây tự mọc thêm nhiều hoa quả hơn",
      "Lá cây trở nên xanh bóng hơn trước"
    ],
    "correctIndex": 1,
    "hint": "Nghĩ đến nhiệm vụ chính của bộ rễ đối với sự sống của cây.",
    "explanation": "Không có rễ bám đất và hút nước, cây sẽ thiếu nước và dinh dưỡng dẫn đến héo và chết."
  },
  {
    "id": "G1_SCI_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của cây",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cây hoa hồng và cây bàng đều có lá, nhưng lá của chúng có thể khác nhau về điểm nào?",
    "options": [
      "Lá bàng mọc bên trong ruột quả",
      "Lá hoa hồng nằm sâu dưới lòng đất",
      "Hình dạng, kích thước và độ dày của lá",
      "Cả hai loài cây đều không có gân lá"
    ],
    "correctIndex": 2,
    "hint": "So sánh chiếc lá bàng to rộng với lá hoa hồng nhỏ có răng cưa.",
    "explanation": "Lá cây rất đa dạng: lá bàng to, hình bầu dục; lá hoa hồng nhỏ hơn và có mép răng cưa."
  },
  {
    "id": "G1_SCI_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của cây",
    "category": "exam",
    "difficulty": "medium",
    "question": "Một bạn chỉ vào phần củ khoai lang dưới đất và nói đó chỉ là quả rụng xuống. Điều đó có đúng không?",
    "options": [
      "Không đúng, củ khoai lang là rễ củ phình to dưới đất",
      "Không đúng, khoai lang là cánh hoa",
      "Đúng, vì ăn có vị ngọt như quả chín",
      "Đúng, vì mọi thứ ăn được đều gọi là quả"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại phần nào của cây nằm trong đất để dự trữ chất dinh dưỡng.",
    "explanation": "Khoai lang là rễ củ phình to để chứa chất dinh dưỡng, không phải quả của cây."
  },
  {
    "id": "G1_SCI_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của cây",
    "category": "exam",
    "difficulty": "hard",
    "question": "Vì sao cây cao lớn đứng ngoài sân trường ít bị đổ khi có gió thổi nhẹ?",
    "options": [
      "Nhờ các lá cây dính chặt vào mây",
      "Nhờ trên cành có thật nhiều quả nặng",
      "Nhờ bộ rễ bám chặt vào đất và thân cây cứng cáp",
      "Nhờ mặt đất tự giữ tán hoa"
    ],
    "correctIndex": 2,
    "hint": "Liên hệ hai bộ phận nâng đỡ và neo giữ của cây xanh.",
    "explanation": "Rễ bám sâu vững chắc cùng thân gỗ khỏe giúp cây đứng vững trước gió."
  },
  {
    "id": "G1_SCI_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của cây xanh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vào trưa hè nắng nóng, đứng dưới gốc cây lớn em sẽ cảm thấy như thế nào?",
    "options": [
      "Nóng hơn so với đứng giữa nắng gắt",
      "Khó thở hơn vì thiếu gió",
      "Mát mẻ và dễ chịu hơn nhờ bóng râm của tán lá",
      "Bị ướt sũng như trời đang mưa"
    ],
    "correctIndex": 2,
    "hint": "Tán lá dày che bớt ánh nắng mặt trời gay gắt.",
    "explanation": "Cây xanh che nắng tạo bóng mát và giúp nhiệt độ xung quanh trở nên dịu nhẹ hơn."
  },
  {
    "id": "G1_SCI_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của cây xanh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cây xanh có vai trò quan trọng nào đối với bầu không khí xung quanh chúng ta?",
    "options": [
      "Thải ra khói đen giống xe tải cũ",
      "Làm không khí nóng bức và ngột ngạt hơn",
      "Làm hết sạch gió ngoài trời",
      "Giúp lọc bụi và làm không khí trong lành, dễ thở hơn"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhớ cảm giác sảng khoái khi bước vào công viên nhiều cây.",
    "explanation": "Cây xanh giúp giữ bụi, tạo bóng mát và cung cấp khí ô-xi giúp không khí trong lành hơn."
  },
  {
    "id": "G1_SCI_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của cây xanh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhóm đồ dùng nào sau đây thường được làm từ gỗ của cây thân gỗ lớn?",
    "options": [
      "Bàn ghế, tủ quần áo và cánh cửa gỗ",
      "Cốc thủy tinh và gương soi",
      "Quạt điện và bóng đèn",
      "Xoong nhôm và chảo gang"
    ],
    "correctIndex": 0,
    "hint": "Các món đồ nội thất chắc chắn trong lớp học và gia đình.",
    "explanation": "Gỗ từ thân cây lớn dùng để đóng bàn ghế, giường tủ, cửa và làm giấy viết."
  },
  {
    "id": "G1_SCI_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của cây xanh",
    "category": "application",
    "difficulty": "medium",
    "question": "Ngoài gỗ và bóng mát, cây xanh còn cung cấp nguồn thực phẩm nào hằng ngày cho con người?",
    "options": [
      "Đá sỏi và cát mịn",
      "Thủy tinh và nhựa dẻo",
      "Rau xanh, củ, quả và lương thực như lúa gạo, ngô khoai",
      "Kim loại sắt và đồng"
    ],
    "correctIndex": 2,
    "hint": "Hãy nhớ đến mâm cơm gia đình có bát cơm, đĩa rau và hoa quả.",
    "explanation": "Cây lương thực, rau củ và cây ăn quả là nguồn thực phẩm thiết yếu nuôi sống con người."
  },
  {
    "id": "G1_SCI_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của cây xanh",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao ở các sân trường và vỉa hè phố lớn người ta thường trồng nhiều hàng cây xanh?",
    "options": [
      "Để che hết đèn tín hiệu giao thông",
      "Để làm đường phố chật chội khó nhìn",
      "Để cản trở người đi bộ trên vỉa hè",
      "Để tạo bóng mát, giảm khói bụi và làm đẹp cảnh quan"
    ],
    "correctIndex": 3,
    "hint": "Hãy nghĩ về môi trường đô thị nắng nóng và nhiều xe cộ.",
    "explanation": "Hàng cây xanh đô thị giúp chắn nắng, lọc bụi bẩn từ xe cộ và tạo không gian xanh đẹp."
  },
  {
    "id": "G1_SCI_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của cây xanh",
    "category": "application",
    "difficulty": "medium",
    "question": "Trang giấy trắng trong quyển vở học tập của em có nguồn gốc chính từ nguyên liệu nào?",
    "options": [
      "Từ bột gỗ của cây xanh",
      "Từ nhựa cây cao su đen",
      "Từ cát biển nung chảy",
      "Từ lá cỏ khô rải sân"
    ],
    "correctIndex": 0,
    "hint": "Chính vì vậy tiết kiệm giấy cũng là bảo vệ cây rừng!",
    "explanation": "Giấy viết được sản xuất từ bột gỗ thực vật, nên tiết kiệm giấy giúp giảm chặt phá cây xanh."
  },
  {
    "id": "G1_SCI_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của cây xanh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một số loài cây như gừng, sả, tía tô hoặc húng chanh còn mang lại lợi ích đặc biệt nào?",
    "options": [
      "Chỉ dùng để đóng bàn học nặng",
      "Dùng làm gia vị thơm và thuốc chữa cảm thông thường",
      "Không thể dùng trong nhà bếp",
      "Chỉ mọc ở vùng không có người ở"
    ],
    "correctIndex": 1,
    "hint": "Những cây nhỏ quen thuộc hay trồng trong chậu ở góc bếp.",
    "explanation": "Nhiều loài thảo mộc vừa là gia vị giúp món ăn ngon hơn vừa có công dụng chăm sóc sức khỏe."
  },
  {
    "id": "G1_SCI_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của cây xanh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở vùng đồi núi, rừng cây xanh rậm rạp giúp ích gì cho đất đai khi mùa mưa bão đến?",
    "options": [
      "Rễ cây giữ đất chặt, hạn chế sạt lở và lũ lụt",
      "Làm đất nhanh bị nước cuốn trôi hết",
      "Làm nước mưa chảy xiết mạnh hơn",
      "Không có tác dụng gì với đất"
    ],
    "correctIndex": 0,
    "hint": "Liên hệ công dụng bám chặt vào đất của hệ rễ cây.",
    "explanation": "Hệ rễ cây rừng giữ đất, thấm giữ nước mưa, góp phần giảm xói mòn, sạt lở và lũ lụt."
  },
  {
    "id": "G1_SCI_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của cây xanh",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chậu hoa nhỏ đặt trên ban công hoặc phòng khách giúp ích gì cho ngôi nhà?",
    "options": [
      "Làm ngôi nhà tối tăm và ẩm thấp hơn",
      "Thay thế hoàn toàn quạt điện và điều hòa",
      "Làm đẹp không gian sống và giúp tinh thần thư thái, vui vẻ",
      "Gây tốn diện tích mà không đẹp gì"
    ],
    "correctIndex": 2,
    "hint": "Cảm xúc của em mỗi khi nhìn thấy bông hoa tươi đang nở.",
    "explanation": "Cây hoa trang trí mang lại sắc màu tươi mới, hương thơm dịu nhẹ giúp không gian thêm dễ chịu."
  },
  {
    "id": "G1_SCI_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của cây xanh",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nếu nơi chúng ta sống không còn cây xanh nào nữa, cuộc sống sẽ gặp khó khăn lớn nào?",
    "options": [
      "Nắng nóng gay gắt, nhiều khói bụi và thiếu thực phẩm từ thực vật",
      "Mát mẻ hơn và nhiều bóng râm hơn",
      "Không khí trở nên thơm ngát và trong lành hơn",
      "Con người sẽ có nhiều hoa quả ngọt hơn"
    ],
    "correctIndex": 0,
    "hint": "Đảo ngược lại những lợi ích của cây xanh em đã học.",
    "explanation": "Thiếu cây xanh khiến môi trường nóng bức, ô nhiễm bụi tăng, mất bóng mát và thiếu nguồn lương thực."
  },
  {
    "id": "G1_SCI_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và bảo vệ cây",
    "category": "theory",
    "difficulty": "easy",
    "question": "Việc làm hằng ngày đơn giản nhất giúp chậu cây nhỏ ở ban công luôn tươi tốt là gì?",
    "options": [
      "Bọc kín lá cây bằng túi ni lông",
      "Tưới nước sạch vừa đủ vào gốc cây",
      "Cất chậu cây vào trong tủ quần áo tối",
      "Đổ nước sôi vào lá cây mỗi sáng"
    ],
    "correctIndex": 1,
    "hint": "Cây cần nước và ánh sáng dịu để sống khỏe.",
    "explanation": "Tưới nước sạch đều đặn giúp rễ cây hút đủ ẩm để nuôi thân, lá và hoa."
  },
  {
    "id": "G1_SCI_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và bảo vệ cây",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi thấy một vài lá cây bị sâu ăn thủng lỗ nhỏ, em nên giúp bố mẹ làm gì?",
    "options": [
      "Đổ xà phòng giặt đặc lên mặt lá",
      "Đập gãy thân cây để sâu không ăn nữa",
      "Báo bố mẹ và cùng nhặt bỏ lá sâu hoặc bắt sâu nhẹ nhàng",
      "Ngắt trụi toàn bộ lá xanh khỏe của cây"
    ],
    "correctIndex": 2,
    "hint": "Cần loại bỏ sâu hại nhưng vẫn giữ an toàn cho cây và cho tay em.",
    "explanation": "Loại bỏ sâu hại kịp thời giúp lá cây khỏe mạnh, tiếp tục quang hợp tốt."
  },
  {
    "id": "G1_SCI_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và bảo vệ cây",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hành động nào sau đây là hành động xấu cần tránh khi đi qua vườn hoa?",
    "options": [
      "Nhắc bạn giữ sạch khu vực bồn hoa",
      "Chụp ảnh nhẹ nhàng không chạm vào hoa",
      "Bẻ cành, ngắt hoa và dẫm nát luống cỏ",
      "Đứng trên lối đi để ngắm hoa"
    ],
    "correctIndex": 2,
    "hint": "Tìm việc làm gây tổn thương trực tiếp tới cây cối.",
    "explanation": "Bẻ cành, hái hoa và dẫm lên thảm cỏ làm cây bị thương, héo chết và mất vẻ đẹp chung."
  },
  {
    "id": "G1_SCI_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và bảo vệ cây",
    "category": "application",
    "difficulty": "medium",
    "question": "Nên tưới nước cho cây trồng ngoài sân vào khoảng thời gian nào trong ngày là tốt nhất?",
    "options": [
      "Khi trời đang mưa rào rất to",
      "Sáng sớm hoặc chiều mát",
      "Chỉ tưới một lần trong cả năm",
      "Giữa trưa nắng gắt nhất"
    ],
    "correctIndex": 1,
    "hint": "Chọn lúc thời tiết dịu nhẹ để nước không bốc hơi quá nhanh và không làm sốc lá.",
    "explanation": "Tưới vào sáng sớm hoặc chiều mát giúp cây hấp thụ nước tốt nhất mà không bị cháy lá."
  },
  {
    "id": "G1_SCI_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và bảo vệ cây",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao chúng ta không nên tưới quá nhiều nước khiến đất trong chậu luôn ngập úng?",
    "options": [
      "Vì chậu cây sẽ tự biết hút bớt nước",
      "Vì rễ cây có thể bị thối và cây dễ chết",
      "Vì lá cây sẽ đổi sang màu xanh đậm đẹp hơn",
      "Vì cây sẽ lớn cao bằng ngôi nhà ngay"
    ],
    "correctIndex": 1,
    "hint": "Tưới vừa đủ tốt hơn nhiều so với tưới quá ít hoặc quá nhiều.",
    "explanation": "Đất ngập úng lâu ngày làm rễ thiếu ô-xi, dễ bị thối rễ dẫn đến hỏng cây."
  },
  {
    "id": "G1_SCI_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và bảo vệ cây",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đặt chậu cây cảnh trong nhà, vị trí nào thích hợp nhất cho sự phát triển của cây?",
    "options": [
      "Sát cạnh bếp lửa đang cháy nóng",
      "Gần cửa sổ hoặc ban công có ánh sáng nhẹ và gió thoáng",
      "Ngay sau tủ lạnh kín gió",
      "Trong góc kho tối hoàn toàn không có sáng"
    ],
    "correctIndex": 1,
    "hint": "Đa số cây xanh cần ánh sáng mặt trời để tạo chất dinh dưỡng.",
    "explanation": "Đặt cây nơi sáng sủa, thoáng khí giúp lá xanh khỏe và cây phát triển đều."
  },
  {
    "id": "G1_SCI_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và bảo vệ cây",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu lớp mặt đất trên chậu cây bị khô cứng và có nhiều cỏ dại mọc xen, em nên làm gì?",
    "options": [
      "Rắc nhiều muối trắng vào quanh gốc",
      "Cắt bỏ hết phần thân trên của cây",
      "Nhổ cỏ dại và xới nhẹ đất quanh gốc rồi tưới ẩm",
      "Đổ đầy sỏi nặng kín mặt đất trong chậu"
    ],
    "correctIndex": 2,
    "hint": "Cỏ dại sẽ tranh giành nước và chất dinh dưỡng với cây hoa.",
    "explanation": "Nhổ cỏ dại và xới nhẹ đất giúp đất tơi xốp, thoáng khí và giúp rễ cây hút nước dễ dàng."
  },
  {
    "id": "G1_SCI_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và bảo vệ cây",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Việc tiết kiệm giấy viết và không xé vở bừa bãi góp phần bảo vệ cây xanh như thế nào?",
    "options": [
      "Làm lá cây ngoài sân trở nên to hơn",
      "Không liên quan gì đến việc bảo vệ cây",
      "Giúp cây không cần tưới nước mỗi ngày",
      "Giảm số lượng cây gỗ phải chặt để sản xuất giấy"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại nguồn gốc của trang giấy vở em đang dùng.",
    "explanation": "Tiết kiệm giấy giúp giảm nhu cầu khai thác gỗ rừng, góp phần bảo vệ những cánh rừng xanh."
  },
  {
    "id": "G1_SCI_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và bảo vệ cây",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nếu muốn tự gieo một hạt đậu xanh thành cây con, em cần chuẩn bị những điều kiện cơ bản nào?",
    "options": [
      "Đất ẩm tơi xốp, nước tưới nhẹ và nơi có ánh sáng phù hợp",
      "Hộp giấy kín tối đặt ngoài nắng gắt",
      "Miếng đá lạnh trong ngăn đông tủ lạnh",
      "Cốc nước nóng đậy nắp kín"
    ],
    "correctIndex": 0,
    "hint": "Điều kiện giúp hạt nảy mầm và vươn lên thành mầm xanh.",
    "explanation": "Hạt cần đủ độ ẩm, không khí và đất thích hợp để nảy mầm, sau đó cần ánh sáng để phát triển."
  },
  {
    "id": "G1_SCI_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và bảo vệ cây",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhờ việc trồng thêm nhiều cây xanh và chăm sóc cẩn thận, trường học của em sẽ trở nên thế nào?",
    "options": [
      "Chật chội không còn chỗ ngồi học",
      "Thiếu ánh sáng ở mọi phòng học",
      "Bụi bặm và nóng nực hơn trước",
      "Xanh mát, sạch đẹp và mang lại niềm vui cho mọi học sinh"
    ],
    "correctIndex": 3,
    "hint": "Hình dung ngôi trường ngập tràn sắc xanh và bóng mát.",
    "explanation": "Trồng và bảo vệ cây giúp môi trường trường học trong lành, râm mát và đẹp mắt hơn."
  },
  {
    "id": "G1_SCI_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Con vật quanh em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhóm con vật nào dưới đây thường được nuôi trong gia đình?",
    "options": [
      "Chó, mèo, gà và vịt",
      "Cá mập, cá voi và bạch tuộc",
      "Sư tử, voi rừng và hổ",
      "Khỉ rừng, báo gấm và gấu trúc"
    ],
    "correctIndex": 0,
    "hint": "Những con vật gần gũi sống ngay trong sân nhà hoặc chuồng nuôi.",
    "explanation": "Chó, mèo, gà, vịt là vật nuôi quen thuộc gắn bó với đời sống gia đình."
  },
  {
    "id": "G1_SCI_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Con vật quanh em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Môi trường sống chính của loài cá vàng và cá chép là ở đâu?",
    "options": [
      "Ở hang sâu trên đỉnh núi đá",
      "Ở dưới nước như ao, hồ, sông hoặc bể cá",
      "Ở trên cành cây cao trong rừng",
      "Ở trong tổ rơm trên mái nhà"
    ],
    "correctIndex": 1,
    "hint": "Cá bơi bằng vây và thở bằng mang trong môi trường này.",
    "explanation": "Cá là động vật sống hoàn toàn dưới nước, thích nghi với việc bơi lội và thở dưới nước."
  },
  {
    "id": "G1_SCI_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Con vật quanh em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chim sẻ, chim bồ câu thường di chuyển nhanh giữa các cây cao bằng cách nào?",
    "options": [
      "Bò sát mặt đất như con giun",
      "Bơi nhanh dưới đáy sông sâu",
      "Bay lượn trên bầu trời nhờ đôi cánh",
      "Nhảy lò cò dưới mặt nước"
    ],
    "correctIndex": 2,
    "hint": "Bộ phận có lông vũ rộng ở hai bên thân giúp chim bay được.",
    "explanation": "Đa số loài chim có đôi cánh lông vũ giúp bay lượn trên không trung và tìm thức ăn."
  },
  {
    "id": "G1_SCI_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Con vật quanh em",
    "category": "application",
    "difficulty": "medium",
    "question": "Con vật nào dưới đây có thể sống được cả ở trên cạn lẫn dưới nước?",
    "options": [
      "Con bướm vàng",
      "Con vịt hoặc con ếch",
      "Con cá vàng",
      "Con mèo mướp"
    ],
    "correctIndex": 1,
    "hint": "Hãy nhớ loài vật có màng ở chân để bơi và vẫn bước đi được trên bờ.",
    "explanation": "Vịt và ếch có thể bơi giỏi dưới nước đồng thời di chuyển trên mặt đất."
  },
  {
    "id": "G1_SCI_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Con vật quanh em",
    "category": "application",
    "difficulty": "medium",
    "question": "Những con vật nhỏ như kiến, giun đất thường làm tổ sinh sống ở đâu?",
    "options": [
      "Ở dưới đáy biển sâu lạnh giá",
      "Trên đám mây cao giữa bầu trời",
      "Trên cánh quạt điện đang quay",
      "Ở trong đất hoặc các khe nhỏ dưới mặt đất"
    ],
    "correctIndex": 3,
    "hint": "Em thường thấy chúng bò ra từ mặt đất ẩm ở vườn cây.",
    "explanation": "Kiến và giun đất thường sống trong lòng đất, nhiều loài còn giúp làm tơi xốp đất vườn."
  },
  {
    "id": "G1_SCI_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Con vật quanh em",
    "category": "application",
    "difficulty": "medium",
    "question": "Khác với con chó nuôi ở nhà, con hổ và con voi rừng thuộc nhóm động vật nào?",
    "options": [
      "Động vật sống hoang dã trong tự nhiên",
      "Côn trùng bé xíu bay trong vườn",
      "Vật nuôi nhỏ trong phòng ngủ",
      "Loài vật sống dưới đáy bể kính"
    ],
    "correctIndex": 0,
    "hint": "Chúng không sống chung trong sân nhà với con người.",
    "explanation": "Hổ, voi rừng sống tự nhiên trong rừng sâu, là động vật hoang dã cần được bảo vệ môi trường sống."
  },
  {
    "id": "G1_SCI_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Con vật quanh em",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bò, trâu và dê thường ăn loại thức ăn chính nào để lớn lên?",
    "options": [
      "Ăn sỏi đá và đất cát",
      "Cỏ xanh, lá cây và rơm khô",
      "Chỉ ăn thịt cá sống hằng ngày",
      "Uống nước ngọt có ga"
    ],
    "correctIndex": 1,
    "hint": "Các bác nông dân thường dắt trâu bò ra bãi cỏ xanh.",
    "explanation": "Trâu, bò, dê là động vật ăn cỏ, chúng thích ăn cỏ tươi, lá cây và rơm rạ."
  },
  {
    "id": "G1_SCI_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Con vật quanh em",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao mỗi loài vật lại sống ở một môi trường khác nhau như nước, đất, không trung?",
    "options": [
      "Vì con người bắt mọi con vật sống dưới ao",
      "Vì chúng thích trốn tránh ánh nắng mặt trời",
      "Vì tất cả loài vật đều sống giống hệt nhau",
      "Vì cơ thể mỗi loài thích nghi phù hợp với từng nơi sống riêng"
    ],
    "correctIndex": 3,
    "hint": "So sánh cá có vây, chim có cánh và chó có bốn chân.",
    "explanation": "Cấu tạo cơ thể như vây, cánh hay chân giúp từng loài vật thích nghi tốt nhất với môi trường sống của mình."
  },
  {
    "id": "G1_SCI_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Con vật quanh em",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nếu đưa một con cá cảnh ra khỏi nước đặt lên mặt bàn khô quá lâu thì điều gì xảy ra?",
    "options": [
      "Cá sẽ bay lên cao như chim sẻ",
      "Cá sẽ mọc thêm chân để chạy đi",
      "Cá bơi nhanh hơn trên mặt bàn",
      "Cá không thở được và sẽ chết"
    ],
    "correctIndex": 3,
    "hint": "Hãy nhớ môi trường sống duy nhất phù hợp với loài cá.",
    "explanation": "Cá chỉ thở được trong nước nhờ mang nên sẽ chết nếu phải rời khỏi môi trường nước quá lâu."
  },
  {
    "id": "G1_SCI_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Con vật quanh em",
    "category": "exam",
    "difficulty": "hard",
    "question": "Con mèo thường kêu tiếng \"meo meo\" và thích nằm sưởi nắng gần nhà. Mèo có thói quen sạch sẽ đặc biệt nào?",
    "options": [
      "Thường tự liếm lông để giữ bộ lông sạch mượt",
      "Luôn ngâm mình dưới ao sâu giống cá",
      "Thích tắm bùn lầy suốt cả ngày",
      "Không bao giờ liếm lông hay rửa mặt"
    ],
    "correctIndex": 0,
    "hint": "Em đã bao giờ thấy chú mèo đưa chân trước lên vuốt mặt chưa?",
    "explanation": "Mèo thường tự làm sạch cơ thể bằng cách liếm lông và hay nằm sưởi nắng ấm."
  },
  {
    "id": "G1_SCI_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của con vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phần lớn các loài vật nuôi quen thuộc như chó, mèo, gà đều có ba phần chính nào?",
    "options": [
      "Đầu, mình và cơ quan di chuyển (chân hoặc cánh)",
      "Rễ, thân và lá xanh",
      "Quả chín, hạt giống và hoa thơm",
      "Bánh xe, cửa kính và vô lăng"
    ],
    "correctIndex": 0,
    "hint": "Nhìn từ đầu tới thân rồi xuống bộ phận giúp chúng đi, chạy hoặc bay.",
    "explanation": "Cơ thể con vật thường gồm các phần chính: đầu, mình và các bộ phận di chuyển như chân, cánh hoặc vây."
  },
  {
    "id": "G1_SCI_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của con vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Con cá dùng bộ phận nào trên cơ thể để bơi lội và giữ thăng bằng dưới nước?",
    "options": [
      "Đôi chân dài",
      "Bốn móng vuốt",
      "Vây và đuôi cá",
      "Đôi cánh lông vũ"
    ],
    "correctIndex": 2,
    "hint": "Các mảnh mỏng hai bên thân và phía sau cùng giúp cá lướt đi êm ái.",
    "explanation": "Cá sử dụng vây và đuôi để đẩy nước, đổi hướng và giữ thăng bằng khi bơi."
  },
  {
    "id": "G1_SCI_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của con vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Con gà mái và con chim bồ câu có bộ phận nào giúp bao phủ cơ thể và giữ ấm?",
    "options": [
      "Lớp vảy cứng của cá",
      "Lông vũ",
      "Mai đá cứng như rùa",
      "Lớp vỏ cây dày"
    ],
    "correctIndex": 1,
    "hint": "Lớp lông nhẹ, mềm xếp chồng lên nhau rất gọn gàng.",
    "explanation": "Chim và gà có lớp lông vũ phủ kín mình giúp giữ ấm cơ thể và hỗ trợ việc bay."
  },
  {
    "id": "G1_SCI_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của con vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Đôi chân có màng nối giữa các ngón của con vịt giúp ích gì khi vịt xuống ao?",
    "options": [
      "Giúp vịt bay cao tận đám mây",
      "Giúp vịt đào hang sâu trong lòng đá",
      "Giúp vịt leo trèo trên thân cây thẳng đứng",
      "Giúp vịt quạt nước và bơi nhanh hơn"
    ],
    "correctIndex": 3,
    "hint": "Màng chân hoạt động giống như chiếc mái chèo nhỏ.",
    "explanation": "Bàn chân có màng giúp vịt đẩy nước hiệu quả khi bơi trong ao hồ."
  },
  {
    "id": "G1_SCI_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của con vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Cơ thể con mèo có mấy chân để đi lại và chạy nhảy nhẹ nhàng?",
    "options": [
      "Hai chân",
      "Sáu chân",
      "Tám chân",
      "Bốn chân"
    ],
    "correctIndex": 3,
    "hint": "Đếm số chân của chó, mèo, trâu và bò.",
    "explanation": "Mèo là loài thú có bốn chân có đệm thịt êm giúp bước đi nhẹ nhàng, ít gây tiếng động."
  },
  {
    "id": "G1_SCI_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của con vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Con ong, con bướm và con chuồn chuồn có điểm chung nào ở bộ phận bên ngoài?",
    "options": [
      "Đều có vảy cứng và bơi dưới biển",
      "Đều có bốn chân to như con voi",
      "Đều có bộ lông dày như con chó",
      "Đều có cánh để bay và thuộc nhóm côn trùng"
    ],
    "correctIndex": 3,
    "hint": "Quan sát các loài vật bé xíu hay bay lượn quanh vườn hoa.",
    "explanation": "Ong, bướm và chuồn chuồn là côn trùng có sáu chân và cánh giúp bay tìm thức ăn."
  },
  {
    "id": "G1_SCI_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của con vật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trên đầu con chó và con mèo, hai chiếc tai có khả năng đặc biệt gì?",
    "options": [
      "Nhìn thấy màu sắc thay cho đôi mắt",
      "Nghe rất thính giúp phát hiện tiếng động từ xa",
      "Nếm vị ngọt của thức ăn",
      "Thở thay cho chiếc mũi"
    ],
    "correctIndex": 1,
    "hint": "Vì sao chó hay vểnh tai lên ngay khi có bước chân ngoài cổng?",
    "explanation": "Tai chó và mèo rất nhạy bén, giúp chúng phát hiện âm thanh nhỏ từ xa để cảnh giác."
  },
  {
    "id": "G1_SCI_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của con vật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chiếc vòi dài của con voi có tác dụng kỳ diệu nào trong cuộc sống?",
    "options": [
      "Dùng để bay lượn trên bầu trời",
      "Dùng để bơi lội sâu dưới đáy biển",
      "Dùng để ngửi, hút nước uống, hái lá cây và bẻ thức ăn",
      "Chỉ để trang trí không có tác dụng gì"
    ],
    "correctIndex": 2,
    "hint": "Phần kéo dài rất linh hoạt từ mũi và môi trên của voi.",
    "explanation": "Vòi voi rất khỏe và khéo léo, giúp voi thở, ngửi, hút nước và lấy thức ăn đưa vào miệng."
  },
  {
    "id": "G1_SCI_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của con vật",
    "category": "exam",
    "difficulty": "medium",
    "question": "So sánh con cá chép với con chim sẻ, điểm khác biệt rõ nhất về cơ quan di chuyển là gì?",
    "options": [
      "Cá có lông vũ dày, còn chim có vảy bóng",
      "Cả hai đều có bốn chân dài giống con ngựa",
      "Cá có vây để bơi dưới nước, còn chim có cánh và chân để bay, đậu",
      "Cả hai đều bò sát mặt đất không có chân"
    ],
    "correctIndex": 2,
    "hint": "Liên hệ nơi sống dưới nước và trên không trung của hai loài.",
    "explanation": "Cá có vây phù hợp môi trường nước, trong khi chim có đôi cánh giúp bay và đôi chân để đậu trên cành."
  },
  {
    "id": "G1_SCI_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Các bộ phận bên ngoài của con vật",
    "category": "exam",
    "difficulty": "hard",
    "question": "Chiếc mai cứng trên lưng con rùa có tác dụng bảo vệ như thế nào?",
    "options": [
      "Giúp rùa bay nhanh qua các tán cây",
      "Che chở phần thân mềm bên trong khỏi kẻ thù và va đập",
      "Làm rùa đổi màu như bông hoa",
      "Giúp rùa hót hay mỗi buổi sáng"
    ],
    "correctIndex": 1,
    "hint": "Khi gặp nguy hiểm, con rùa thường rụt đầu và chân vào đâu?",
    "explanation": "Chiếc mai cứng như lớp áo giáp vững chắc giúp bảo vệ cơ thể rùa khi gặp nguy hiểm."
  },
  {
    "id": "G1_SCI_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của động vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Con vật nào được xem là người bạn thân thiết thường giúp gia đình trông giữ nhà cửa?",
    "options": [
      "Con bướm",
      "Con ốc sên",
      "Con cá vàng",
      "Con chó"
    ],
    "correctIndex": 3,
    "hint": "Mỗi khi có người lạ tới cổng, con vật này sẽ sủa vang báo hiệu.",
    "explanation": "Chó rất trung thành và thính tai, giúp trông giữ nhà và bầu bạn với gia đình."
  },
  {
    "id": "G1_SCI_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của động vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Những loài vật nuôi nào thường cung cấp nguồn trứng bổ dưỡng cho bữa ăn của em?",
    "options": [
      "Gà, vịt và chim cút",
      "Cá vàng và rùa cảnh",
      "Trâu và ngựa",
      "Chó và mèo"
    ],
    "correctIndex": 0,
    "hint": "Em thường ăn món trứng rán hoặc trứng luộc vào bữa sáng.",
    "explanation": "Gà, vịt và chim cút đẻ trứng giàu chất dinh dưỡng phục vụ bữa ăn hằng ngày."
  },
  {
    "id": "G1_SCI_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của động vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sữa tươi thơm ngon giúp xương chắc khỏe mà em hay uống thường lấy từ loài vật nuôi nào?",
    "options": [
      "Con mèo mướp",
      "Con vịt bầu",
      "Con gà trống",
      "Bò sữa (hoặc dê sữa)"
    ],
    "correctIndex": 3,
    "hint": "Những trang trại xanh rộng lớn nuôi đàn vật ăn cỏ trắng đen.",
    "explanation": "Bò sữa và dê là những vật nuôi cung cấp nguồn sữa tươi giàu can-xi cho con người."
  },
  {
    "id": "G1_SCI_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của động vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Nuôi một chú mèo trong nhà thường giúp ích gì cho gia đình?",
    "options": [
      "Gáy báo thức đúng giờ lúc bình minh",
      "Cho sữa tươi để pha uống",
      "Đẻ trứng cho bữa sáng mỗi ngày",
      "Bắt chuột bảo vệ đồ đạc và làm vui cho mọi người"
    ],
    "correctIndex": 3,
    "hint": "Loài vật nào rất sợ tiếng kêu của mèo?",
    "explanation": "Mèo giỏi rình bắt chuột phá hoại trong nhà và là vật nuôi gần gũi, dễ thương."
  },
  {
    "id": "G1_SCI_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của động vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Mỗi buổi sáng sớm ở vùng quê, con vật nào thường cất tiếng gáy báo hiệu trời sáng?",
    "options": [
      "Con bò",
      "Con thỏ",
      "Cá chép",
      "Gà trống"
    ],
    "correctIndex": 3,
    "hint": "Tiếng gáy vang lên: ò ó o!",
    "explanation": "Gà trống thường gáy vào rạng sáng như chiếc đồng hồ báo thức quen thuộc ở làng quê."
  },
  {
    "id": "G1_SCI_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của động vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Con ong bay từ bông hoa này sang bông hoa khác mang lại lợi ích nào cho thiên nhiên và con người?",
    "options": [
      "Gây bụi bẩn cho không khí quanh vườn",
      "Giúp thụ phấn cho cây kết quả và tạo ra mật ong ngọt",
      "Phá hủy toàn bộ lá xanh trong vườn",
      "Làm rụng hết hoa trước khi kịp nở"
    ],
    "correctIndex": 1,
    "hint": "Nhờ ong mà vườn cây có thêm nhiều trái ngon và thứ mật vàng óng.",
    "explanation": "Ong giúp thụ phấn cho nhiều loài hoa kết trái và cung cấp mật ong giàu dinh dưỡng."
  },
  {
    "id": "G1_SCI_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của động vật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao người ta hay nuôi cá cảnh trong bể kính ở phòng khách hoặc công viên?",
    "options": [
      "Để làm đẹp không gian sống và giúp tinh thần thư giãn",
      "Để giữ nhà thay cho chú chó",
      "Để ăn hết rác bẩn trên mặt đất",
      "Để cá nhảy ra ngoài chơi cùng trẻ nhỏ"
    ],
    "correctIndex": 0,
    "hint": "Ngắm những chú cá bơi lội uyển chuyển mang lại cảm giác bình yên.",
    "explanation": "Cá cảnh nhiều màu sắc giúp trang trí nhà cửa, mang lại sự thư thái và gần gũi thiên nhiên."
  },
  {
    "id": "G1_SCI_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của động vật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở nhiều vùng quê, con trâu và con bò giúp ích gì cho các bác nông dân?",
    "options": [
      "Bay trên trời bảo vệ lúa chín",
      "Bắt chuột trong kho thóc",
      "Cày kéo đất ruộng và cung cấp phân bón tự nhiên cho cây trồng",
      "Gáy gọi mọi người thức dậy sớm"
    ],
    "correctIndex": 2,
    "hint": "Người bạn lâu đời trên cánh đồng lúa Việt Nam.",
    "explanation": "Trâu, bò khỏe mạnh hỗ trợ sức kéo trong sản xuất nông nghiệp và cung cấp nguồn phân bón hữu cơ."
  },
  {
    "id": "G1_SCI_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của động vật",
    "category": "exam",
    "difficulty": "medium",
    "question": "Những loài chim sâu sống trong vườn cây mang lại ích lợi gì cho nhà nông?",
    "options": [
      "Ăn hết rễ cây dưới lòng đất",
      "Làm bẩn nguồn nước ao hồ",
      "Bắt sâu bọ có hại giúp bảo vệ vườn cây xanh tươi",
      "Mổ hỏng tất cả hoa vừa nở"
    ],
    "correctIndex": 2,
    "hint": "Hãy chú ý ngay trong tên gọi của loài chim này.",
    "explanation": "Chim sâu bắt nhiều sâu bọ gây hại, góp phần bảo vệ cây cối và cân bằng tự nhiên."
  },
  {
    "id": "G1_SCI_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Ích lợi của động vật",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một số loài côn trùng như ruồi và muỗi khác với ong và bướm ở điểm nào?",
    "options": [
      "Tất cả côn trùng đều hoàn toàn có hại",
      "Ruồi và muỗi truyền mầm bệnh gây hại cho sức khỏe con người",
      "Ong và bướm luôn cắn người chảy máu khi ngủ",
      "Ruồi và muỗi tạo ra mật ong rất ngọt"
    ],
    "correctIndex": 1,
    "hint": "Không phải con vật nào cũng có ích như nhau.",
    "explanation": "Ruồi, muỗi là côn trùng truyền bệnh nguy hiểm nên cần giữ vệ sinh nhà ở để phòng tránh chúng."
  },
  {
    "id": "G1_SCI_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và giữ an toàn với con vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cách chăm sóc đúng đắn đối với chó, mèo nuôi trong gia đình là gì?",
    "options": [
      "Cho uống nước bẩn từ cống rãnh",
      "Để chúng đói khát suốt cả tuần",
      "Cho ăn uống sạch sẽ đúng giờ, tắm rửa và tiêm phòng đầy đủ",
      "Đánh đập và nhốt vào chỗ tối kín mít"
    ],
    "correctIndex": 2,
    "hint": "Vật nuôi cũng cần được yêu thương và giữ vệ sinh khỏe mạnh.",
    "explanation": "Cho ăn sạch, giữ nơi ở gọn gàng và tiêm phòng giúp vật nuôi khỏe mạnh, an toàn cho cả nhà."
  },
  {
    "id": "G1_SCI_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và giữ an toàn với con vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi gặp một chú chó lạ trên đường đi học, em nên làm gì để giữ an toàn?",
    "options": [
      "Giữ khoảng cách, đi bình tĩnh và không trêu chọc chó",
      "Lấy gậy hoặc đá ném vào người chó",
      "Chạy lại ôm cổ chú chó lạ ngay",
      "La hét to sát mặt chú chó"
    ],
    "correctIndex": 0,
    "hint": "Con vật lạ có thể hoảng sợ và tự vệ bằng cách cắn người.",
    "explanation": "Không lại gần, không trêu chọc hay ném đá vào chó mèo lạ để tránh nguy cơ bị cắn."
  },
  {
    "id": "G1_SCI_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và giữ an toàn với con vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sau khi vuốt ve chó mèo hoặc chơi gần chuồng vật nuôi xong, việc cần làm ngay là gì?",
    "options": [
      "Dùng tay chưa rửa cầm hoa quả ăn",
      "Đưa tay lên dụi mắt và ăn bánh ngay",
      "Rửa sạch tay bằng xà phòng và nước sạch",
      "Lau tay vào quần áo rồi đi ngủ"
    ],
    "correctIndex": 2,
    "hint": "Trên lông thú nuôi có thể bám bụi bẩn hoặc vi khuẩn nhỏ.",
    "explanation": "Rửa tay bằng xà phòng sau khi tiếp xúc với vật nuôi giúp phòng ngừa vi khuẩn và bệnh đường ruột."
  },
  {
    "id": "G1_SCI_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và giữ an toàn với con vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi nhìn thấy một tổ ong lớn trên cành cây ở công viên, em tuyệt đối không nên làm gì?",
    "options": [
      "Đi vòng lối khác an toàn hơn",
      "Đứng tránh xa và báo người lớn nếu tổ ở thấp",
      "Ném đá, chọc gậy vào tổ ong",
      "Giữ trật tự không làm ong hoảng sợ"
    ],
    "correctIndex": 2,
    "hint": "Ong sẽ lao ra đốt khi cảm thấy tổ của mình bị tấn công.",
    "explanation": "Tuyệt đối không chọc phá tổ ong vì ong đốt rất đau và có thể gây nguy hiểm sức khỏe."
  },
  {
    "id": "G1_SCI_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và giữ an toàn với con vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Hành động nào sau đây thể hiện tình yêu thương đúng cách với vật nuôi?",
    "options": [
      "Rượt đuổi đàn gà chạy tán loạn quanh sân",
      "Kéo đuôi mèo hoặc giẫm lên chân chó cho vui",
      "Vặt lông chim cảnh đang nuôi trong lồng",
      "Vuốt ve nhẹ nhàng, cho ăn sạch và tôn trọng khi con vật đang ngủ"
    ],
    "correctIndex": 3,
    "hint": "Đối xử dịu dàng giúp vật nuôi không bị đau hay hoảng sợ.",
    "explanation": "Yêu thương vật nuôi là chăm sóc chu đáo và không làm đau, không trêu phá khi chúng đang ăn hay ngủ."
  },
  {
    "id": "G1_SCI_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và giữ an toàn với con vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao em không nên lại gần hay đùa nghịch ngay phía sau chân con ngựa, con bò hoặc con trâu?",
    "options": [
      "Vì em sẽ làm rụng hết lông của chúng",
      "Vì chúng có thể giật mình đá hậu gây thương tích nặng",
      "Vì chúng sẽ bay lên làm rơi bụi xuống đầu em",
      "Vì chúng rất thích chạy trốn khi có người đứng sau"
    ],
    "correctIndex": 1,
    "hint": "Những loài vật lớn thường tự vệ bằng đôi chân sau rất mạnh.",
    "explanation": "Đứng sát phía sau vật nuôi lớn dễ khiến chúng giật mình và đá hậu gây chấn thương nguy hiểm."
  },
  {
    "id": "G1_SCI_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và giữ an toàn với con vật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu không may bị chó, mèo cào hoặc cắn trầy da, việc đầu tiên em cần làm là gì?",
    "options": [
      "Báo ngay cho người lớn để rửa kỹ vết thương bằng xà phòng và đi khám",
      "Lấy tay bẩn gãi mạnh vào vết thương",
      "Tự lấy lá cây nhai đắp kín lên vết cắn",
      "Giấu bố mẹ không dám kể vì sợ bị mắng"
    ],
    "correctIndex": 0,
    "hint": "Vết cắn của chó mèo có thể gây nhiễm trùng và cần bác sĩ tư vấn.",
    "explanation": "Báo ngay cho bố mẹ để rửa sạch vết thương dưới vòi nước với xà phòng và đến cơ sở y tế kịp thời."
  },
  {
    "id": "G1_SCI_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và giữ an toàn với con vật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi nhìn thấy con rết, con nhện lạ hoặc con rắn trong bụi rậm, em nên ứng xử ra sao?",
    "options": [
      "Lấy chân trần giẫm lên xem chúng có chạy không",
      "Lấy tay không bắt về nuôi trong hộp bút",
      "Tránh xa ngay lập tức và gọi người lớn tới xử lý",
      "Cúi sát mặt nhìn thật kỹ vào miệng con vật"
    ],
    "correctIndex": 2,
    "hint": "Một số loài vật hoang dã nhỏ có thể có nọc độc.",
    "explanation": "Không tự chạm tay vào côn trùng hay bò sát lạ; hãy đứng xa và báo ngay cho người lớn."
  },
  {
    "id": "G1_SCI_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và giữ an toàn với con vật",
    "category": "exam",
    "difficulty": "medium",
    "question": "Để bảo vệ chú chó và cả gia đình khi đi ra ngoài cùng vật nuôi, bố mẹ nên làm gì?",
    "options": [
      "Không cần quan tâm đến những người xung quanh",
      "Thả rông cho chó chạy tự do giữa đường xe",
      "Để chó tự chạy vào sân trường đông học sinh",
      "Dắt dây xích an toàn và đeo rọ mõm phù hợp cho chó"
    ],
    "correctIndex": 3,
    "hint": "Biện pháp văn minh giúp bảo vệ an toàn cộng đồng.",
    "explanation": "Dắt dây và đeo rọ mõm cho chó khi ra nơi công cộng giúp giữ an toàn cho mọi người và cả vật nuôi."
  },
  {
    "id": "G1_SCI_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Chăm sóc và giữ an toàn với con vật",
    "category": "exam",
    "difficulty": "hard",
    "question": "Để phòng tránh muỗi đốt vào ban đêm trong gia đình, em nên duy trì thói quen nào?",
    "options": [
      "Tích trữ nước mưa trong các xô cũ quanh giường",
      "Ngủ trong màn (mùng) và giữ nhà cửa thoáng sạch, không nước đọng",
      "Mở tung cửa không màn khi trời tối ẩm",
      "Tắt hết quạt và mặc quần áo ướt khi ngủ"
    ],
    "correctIndex": 1,
    "hint": "Chặn đường tiếp cận của muỗi khi ngủ và loại bỏ nơi muỗi đẻ trứng.",
    "explanation": "Ngủ màn và loại bỏ nước đọng quanh nhà giúp phòng tránh muỗi đốt và các bệnh do muỗi truyền."
  },
  {
    "id": "G1_SCI_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Thực vật và Động vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điểm giống nhau quan trọng giữa cây xanh và con vật là gì?",
    "options": [
      "Đều là sinh vật sống cần nước, không khí và cần được bảo vệ",
      "Đều có bộ rễ mọc sâu xuống dưới đất",
      "Đều biết bay lượn trên bầu trời cao",
      "Đều biết chạy nhảy bằng bốn chân nhanh nhẹn"
    ],
    "correctIndex": 0,
    "hint": "Điều kiện cơ bản để duy trì sự sống của cả thực vật và động vật.",
    "explanation": "Cả cây cối và con vật đều là sinh vật sống, cần nước, không khí, dinh dưỡng và sự bảo vệ từ con người."
  },
  {
    "id": "G1_SCI_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Thực vật và Động vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cặp ghép nào dưới đây đúng giữa tên con vật và lợi ích nổi bật?",
    "options": [
      "Muỗi giúp lọc sạch không khí trong phòng ngủ",
      "Ong mật giúp thụ phấn hoa và cho mật ngọt",
      "Chó giúp đẻ trứng ăn sáng mỗi ngày",
      "Cá vàng giúp cày đất trên đồng ruộng"
    ],
    "correctIndex": 1,
    "hint": "Đọc kỹ từng cặp xem ích lợi nào hoàn toàn chính xác.",
    "explanation": "Ong giúp thụ phấn cho cây và tạo mật ong, còn các cặp ghép khác đều sai sự thật."
  },
  {
    "id": "G1_SCI_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Thực vật và Động vật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi thấy cây hoa trong sân trường bị héo đất khô trắng, em nên làm việc nào?",
    "options": [
      "Bẻ hết các cành héo mang làm đồ chơi",
      "Nhổ bỏ cây ném vào thùng rác ngay",
      "Lấy bình tưới nhỏ tưới nước sạch dịu nhẹ cho cây",
      "Dùng nước nóng đổ vào chậu cây"
    ],
    "correctIndex": 2,
    "hint": "Cung cấp ngay thứ cây đang thiếu nhất khi đất khô.",
    "explanation": "Cây héo do thiếu nước cần được tưới nước sạch vừa đủ vào gốc để tươi tỉnh trở lại."
  },
  {
    "id": "G1_SCI_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Thực vật và Động vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong tự nhiên, điểm khác nhau rõ nhất giữa bộ phận di chuyển của chim sẻ và cá chép là gì?",
    "options": [
      "Chim dùng vây để bay, còn cá dùng cánh để chạy",
      "Cả hai đều có bốn chân ngắn để bò",
      "Cả hai đều đứng yên một chỗ như cây xanh",
      "Chim dùng đôi cánh để bay, còn cá dùng vây và đuôi để bơi"
    ],
    "correctIndex": 3,
    "hint": "Gắn cơ quan di chuyển với môi trường không khí và môi trường nước.",
    "explanation": "Cấu tạo đôi cánh phù hợp với bầu trời, còn vây và đuôi phù hợp với cuộc sống dưới nước."
  },
  {
    "id": "G1_SCI_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Thực vật và Động vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Thói quen nào sau đây đồng thời bảo vệ cả cây xanh lẫn các loài chim trong công viên?",
    "options": [
      "Chọc gậy lên ngọn cây để xem chim bay ra",
      "Đốt lá khô ngay sát thân cây non",
      "Không bẻ cành hái hoa, không phá tổ chim và giữ vệ sinh chung",
      "Xả rác ni lông quanh gốc cây và bãi cỏ"
    ],
    "correctIndex": 2,
    "hint": "Cây xanh chính là ngôi nhà tự nhiên của nhiều loài chim.",
    "explanation": "Giữ gìn cây xanh và không phá tổ chim giúp bảo vệ nơi cư trú tự nhiên và làm công viên luôn xanh đẹp."
  },
  {
    "id": "G1_SCI_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Thực vật và Động vật",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhóm vật nuôi nào cùng cung cấp thực phẩm trực tiếp cho bữa ăn gia đình?",
    "options": [
      "Mèo, chó cảnh và cá vàng",
      "Sư tử, voi và khỉ rừng",
      "Bướm, chuồn chuồn và bọ rùa",
      "Gà, vịt, lợn và bò sữa"
    ],
    "correctIndex": 3,
    "hint": "Chọn nhóm vật cho thịt, trứng hoặc sữa.",
    "explanation": "Gà, vịt, lợn và bò sữa là những vật nuôi cung cấp nguồn thực phẩm giàu dinh dưỡng."
  },
  {
    "id": "G1_SCI_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Thực vật và Động vật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao cây xanh được ví như lá phổi xanh giúp con người sống khỏe mạnh hơn?",
    "options": [
      "Vì lá cây có hình dạng giống đôi tay người",
      "Vì cây xanh giúp giảm lượng nước mưa trên đất",
      "Vì cây xanh chỉ mọc ở trong nhà tắm",
      "Vì cây xanh lọc bụi và cung cấp khí trong lành cho bầu không khí"
    ],
    "correctIndex": 3,
    "hint": "Vai trò làm sạch không khí rất quan trọng của cây cối.",
    "explanation": "Cây xanh hấp thụ bụi bẩn và cung cấp ô-xi, giúp môi trường sống trong lành hơn cho con người."
  },
  {
    "id": "G1_SCI_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Thực vật và Động vật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sau khi cho chó ăn hoặc nhổ cỏ cho chậu hoa ở vườn, em nên thực hiện bước vệ sinh chung nào?",
    "options": [
      "Lau nhẹ bàn tay vào vạt áo đồng phục",
      "Chạm tay ngay lên mặt và miệng",
      "Rửa tay thật sạch bằng xà phòng và nước sạch",
      "Cầm ngay bánh mì ăn mà không rửa tay"
    ],
    "correctIndex": 2,
    "hint": "Chăm sóc cây hay con vật đều cần rửa tay sạch sau đó.",
    "explanation": "Đất vườn và lông vật nuôi có thể mang vi khuẩn, vì vậy rửa tay bằng xà phòng là bước bắt buộc để phòng bệnh."
  },
  {
    "id": "G1_SCI_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Thực vật và Động vật",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cách ứng xử đúng khi đứng trước một tổ ong hay chú chó lạ đang gầm gừ là gì?",
    "options": [
      "Lại gần thật sát để quay phim chụp ảnh",
      "Hét thật lớn cho con vật giật mình",
      "Ném sỏi vào để xua đuổi nhanh",
      "Bình tĩnh lùi ra xa an toàn và báo người lớn nếu cần"
    ],
    "correctIndex": 3,
    "hint": "Nguyên tắc chung khi gặp động vật có thể gây nguy hiểm.",
    "explanation": "Giữ khoảng cách, không chọc phá và bình tĩnh tránh xa là cách phòng tránh bị đốt hay cắn hiệu quả nhất."
  },
  {
    "id": "G1_SCI_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập Thực vật và Động vật",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi biết chăm sóc cây xanh và yêu thương con vật an toàn, thế giới quanh em sẽ ra sao?",
    "options": [
      "Trở nên khô cằn và không còn bóng mát",
      "Có nhiều rác bẩn và ô nhiễm hơn",
      "Mất hết các loài chim và hoa đẹp",
      "Luôn tươi đẹp, xanh mát và tràn đầy sự sống chan hòa"
    ],
    "correctIndex": 3,
    "hint": "Hãy chọn kết quả tốt đẹp của lòng yêu thiên nhiên.",
    "explanation": "Yêu thương, bảo vệ thực vật và động vật giúp giữ cân bằng thiên nhiên và tạo môi trường sống tươi đẹp."
  },
  {
    "id": "G1_SCI_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Cơ thể của em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhìn từ bên ngoài, cơ thể con người gồm ba phần lớn chính là gì?",
    "options": [
      "Đầu, mình và tay chân",
      "Bàn, ghế và mái nhà",
      "Đầu, cánh và chiếc đuôi",
      "Rễ, thân và cành lá"
    ],
    "correctIndex": 0,
    "hint": "Hãy tự đứng trước gương và chỉ từ đỉnh đầu xuống tới bàn chân.",
    "explanation": "Cơ thể người gồm ba phần bên ngoài chính là đầu, mình và tay chân."
  },
  {
    "id": "G1_SCI_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Cơ thể của em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bộ phận nào giúp em cầm nắm bút chì, lật trang sách và vẫy tay chào cô giáo?",
    "options": [
      "Cái mũi",
      "Đôi bàn tay",
      "Đôi tai",
      "Đôi bàn chân"
    ],
    "correctIndex": 1,
    "hint": "Mỗi bàn tay đều có năm ngón linh hoạt.",
    "explanation": "Đôi tay với các ngón tay khéo léo giúp em cầm nắm, viết vẽ và làm nhiều việc hằng ngày."
  },
  {
    "id": "G1_SCI_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Cơ thể của em",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đôi chân giúp cơ thể chúng ta thực hiện những hoạt động chính nào?",
    "options": [
      "Nếm vị ngọt của quả chín",
      "Nghe tiếng nhạc vang lên từ loa",
      "Nhìn rõ màu sắc trên bảng lớp",
      "Đi lại, chạy nhảy, đá bóng và giữ cơ thể đứng vững"
    ],
    "correctIndex": 3,
    "hint": "Hoạt động di chuyển hằng ngày trên sân trường.",
    "explanation": "Đôi chân nâng đỡ toàn bộ cơ thể và giúp em đi, đứng, chạy, nhảy linh hoạt."
  },
  {
    "id": "G1_SCI_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Cơ thể của em",
    "category": "application",
    "difficulty": "medium",
    "question": "Trên khuôn mặt của mỗi bạn học sinh thường có những bộ phận nào?",
    "options": [
      "Lưng, bụng và vai rộng",
      "Mười ngón tay và móng tay",
      "Khuỷu tay, đầu gối và gót chân",
      "Mắt, mũi, miệng, tai, lông mày và hai má"
    ],
    "correctIndex": 3,
    "hint": "Những bộ phận em nhìn thấy mỗi sáng khi rửa mặt soi gương.",
    "explanation": "Trên khuôn mặt có các bộ phận quen thuộc như mắt, mũi, miệng, tai, lông mày và má."
  },
  {
    "id": "G1_SCI_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Cơ thể của em",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhìn vào các bạn trong lớp học, em nhận thấy đặc điểm nào đúng về ngoại hình mỗi người?",
    "options": [
      "Mỗi người đều có nét riêng về dáng người, mái tóc và khuôn mặt",
      "Chỉ có đúng một bạn có mũi và miệng",
      "Ai cũng có cùng một chiều cao không bao giờ thay đổi",
      "Tất cả mọi bạn đều giống hệt nhau từng chi tiết"
    ],
    "correctIndex": 0,
    "hint": "So sánh chiều cao, kiểu tóc, giọng nói của em và bạn ngồi cạnh.",
    "explanation": "Mỗi con người đều có đặc điểm riêng biệt tạo nên vẻ đẹp và nét đáng quý của bản thân."
  },
  {
    "id": "G1_SCI_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Cơ thể của em",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu một bạn trong lớp thấp hơn hoặc đeo kính cận, em nên đối xử với bạn như thế nào?",
    "options": [
      "Không cho bạn tham gia trò chơi tập thể",
      "Tôn trọng, vui vẻ chơi cùng và không trêu chọc ngoại hình của bạn",
      "Kéo kính của bạn xuống để trêu đùa",
      "Cười nhạo và đặt biệt danh xấu cho bạn"
    ],
    "correctIndex": 1,
    "hint": "Mỗi người đều xứng đáng được yêu thương và tôn trọng.",
    "explanation": "Không trêu chọc ngoại hình giúp xây dựng tình bạn đẹp và môi trường lớp học thân thiện."
  },
  {
    "id": "G1_SCI_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Cơ thể của em",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để thể hiện sự tự bảo vệ vùng riêng tư trên cơ thể, em cần ghi nhớ điều gì?",
    "options": [
      "Giấu kín nếu có ai chạm làm em sợ hãi",
      "Không được kể cho bố mẹ khi có người làm em khó chịu",
      "Không ai được tùy tiện chạm vào vùng đồ bơi của em khi chưa được phép và vì lý do an toàn",
      "Ai rủ vào chỗ vắng cũng phải đi theo ngay"
    ],
    "correctIndex": 2,
    "hint": "Quy tắc an toàn cơ thể mà bố mẹ và thầy cô luôn nhắc nhở.",
    "explanation": "Vùng cơ thể được đồ bơi che lại là vùng riêng tư; nếu ai làm em khó chịu, hãy từ chối và báo ngay cho bố mẹ hoặc thầy cô."
  },
  {
    "id": "G1_SCI_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Cơ thể của em",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bộ phận nào nối liền giữa phần đầu và phần mình giúp đầu em quay sang trái, phải dễ dàng?",
    "options": [
      "Khuỷu tay",
      "Lòng bàn tay",
      "Cổ",
      "Gót chân"
    ],
    "correctIndex": 2,
    "hint": "Em thường quàng khăn len giữ ấm bộ phận này khi trời lạnh.",
    "explanation": "Phần cổ nối đầu với thân mình và giúp đầu xoay nhìn các hướng xung quanh."
  },
  {
    "id": "G1_SCI_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Cơ thể của em",
    "category": "exam",
    "difficulty": "medium",
    "question": "Vì sao cơ thể em năm nay cao hơn và nặng hơn so với lúc còn học mẫu giáo?",
    "options": [
      "Vì em đang lớn lên mỗi ngày nhờ ăn uống đủ chất, ngủ ngon và vận động",
      "Vì mặt trời làm mọi đồ vật to lên",
      "Vì quần áo cũ tự động ngắn lại",
      "Vì em mang cặp sách nặng hơn nên dài người ra"
    ],
    "correctIndex": 0,
    "hint": "Quá trình phát triển tự nhiên của trẻ em.",
    "explanation": "Cơ thể trẻ em không ngừng phát triển lớn lên nhờ dinh dưỡng hợp lý, nghỉ ngơi và luyện tập."
  },
  {
    "id": "G1_SCI_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Cơ thể của em",
    "category": "exam",
    "difficulty": "hard",
    "question": "Em nên có thái độ nào đối với cơ thể của chính mình?",
    "options": [
      "Thức khuya bỏ bữa không chăm sóc sức khỏe",
      "Yêu quý, chăm sóc giữ gìn sạch sẽ và tự tin vào bản thân",
      "Mặc kệ cơ thể bẩn không cần tắm rửa",
      "Chê bai cơ thể mình trước mặt bạn bè"
    ],
    "correctIndex": 1,
    "hint": "Cơ thể khỏe mạnh là món quà quý giá nhất của mỗi người.",
    "explanation": "Yêu quý, giữ vệ sinh và bảo vệ cơ thể giúp em luôn khỏe mạnh, tự tin học tập và vui chơi."
  },
  {
    "id": "G1_SCI_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năm giác quan kỳ diệu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Con người dùng giác quan nào để nhìn thấy màu sắc bông hoa và đọc chữ trong sách?",
    "options": [
      "Cái mũi (khứu giác)",
      "Đôi mắt (thị giác)",
      "Đôi tai (thính giác)",
      "Cái lưỡi (vị giác)"
    ],
    "correctIndex": 1,
    "hint": "Bộ phận nhắm lại khi em đi ngủ.",
    "explanation": "Mắt giúp chúng ta nhìn thấy hình dáng, màu sắc, kích thước của mọi vật xung quanh."
  },
  {
    "id": "G1_SCI_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năm giác quan kỳ diệu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi nghe tiếng cô giáo giảng bài hoặc tiếng chim hót buổi sáng, em đang dùng bộ phận nào?",
    "options": [
      "Cái lưỡi (vị giác)",
      "Đôi mắt (thị giác)",
      "Đôi bàn tay",
      "Đôi tai (thính giác)"
    ],
    "correctIndex": 3,
    "hint": "Bộ phận nằm ở hai bên đầu giúp nhận biết âm thanh.",
    "explanation": "Tai là cơ quan thính giác giúp nghe âm thanh, lời nói và tiếng động trong cuộc sống."
  },
  {
    "id": "G1_SCI_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năm giác quan kỳ diệu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cái mũi giúp em nhận biết điều gì về bông hoa hồng hoặc bát canh mẹ mới nấu?",
    "options": [
      "Tiếng gió thổi xào xạc qua cửa",
      "Màu đỏ hay màu xanh của cánh hoa",
      "Mùi thơm hoặc mùi hôi (khứu giác)",
      "Vị mặn hay vị chua của món ăn"
    ],
    "correctIndex": 2,
    "hint": "Mỗi khi đi ngang quán bánh thơm em lại nhận ra ngay.",
    "explanation": "Mũi là cơ quan khứu giác giúp chúng ta phân biệt các mùi thơm, mùi hôi khác nhau."
  },
  {
    "id": "G1_SCI_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năm giác quan kỳ diệu",
    "category": "application",
    "difficulty": "medium",
    "question": "Bộ phận nào giúp em nếm biết quả chanh chua, viên kẹo ngọt hay bát canh vừa mặn?",
    "options": [
      "Làn da (xúc giác)",
      "Đôi mắt (thị giác)",
      "Đôi tai (thính giác)",
      "Cái lưỡi (vị giác)"
    ],
    "correctIndex": 3,
    "hint": "Bộ phận nằm bên trong miệng của em.",
    "explanation": "Lưỡi là cơ quan vị giác giúp nhận biết các vị ngọt, chua, mặn, đắng của thức ăn."
  },
  {
    "id": "G1_SCI_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năm giác quan kỳ diệu",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi chạm tay vào cốc nước ấm, viên đá lạnh hoặc chú gấu bông mềm, em nhận biết nhờ giác quan nào?",
    "options": [
      "Tai (thính giác)",
      "Da (xúc giác)",
      "Mắt (thị giác)",
      "Mũi (khứu giác)"
    ],
    "correctIndex": 1,
    "hint": "Cơ quan bao phủ toàn bộ bên ngoài cơ thể.",
    "explanation": "Làn da giúp cảm nhận nóng, lạnh, mềm, cứng, nhẵn, ráp và cảm giác đau."
  },
  {
    "id": "G1_SCI_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năm giác quan kỳ diệu",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi ăn một bát phở nóng thơm ngon, em thường cùng lúc sử dụng những giác quan nào?",
    "options": [
      "Không cần dùng giác quan nào khi ăn",
      "Mắt nhìn màu đẹp, mũi ngửi mùi thơm, lưỡi nếm vị ngon và da cảm nhận độ nóng",
      "Chỉ dùng mỗi đôi tai để nghe tiếng gió",
      "Chỉ dùng mỗi bàn chân chạm vào sàn nhà"
    ],
    "correctIndex": 1,
    "hint": "Nghĩ lại trải nghiệm thực tế khi bát phở vừa bưng ra bàn.",
    "explanation": "Các giác quan phối hợp với nhau giúp chúng ta cảm nhận trọn vẹn món ăn về màu sắc, hương thơm, mùi vị và nhiệt độ."
  },
  {
    "id": "G1_SCI_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năm giác quan kỳ diệu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao đôi tai lại có ích cho em trong việc giữ an toàn khi đi trên đường phố?",
    "options": [
      "Giúp em ngửi mùi xăng xe trên đường",
      "Giúp em nhìn thấy đèn giao thông từ xa",
      "Giúp em nghe thấy tiếng còi xe đang tới gần để chú ý tránh đường",
      "Giúp em chạy nhanh hơn xe đạp"
    ],
    "correctIndex": 2,
    "hint": "Đôi lúc xe cộ tiến lại từ phía sau nên mắt chưa nhìn thấy ngay.",
    "explanation": "Thính giác giúp nhận biết tiếng còi, tiếng động cơ xe để kịp thời quan sát và giữ an toàn."
  },
  {
    "id": "G1_SCI_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năm giác quan kỳ diệu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu nhắm chặt mắt lại và đưa tay sờ vào quả bóng tròn và chiếc thước thẳng, em vẫn phân biệt được nhờ đâu?",
    "options": [
      "Nhờ đôi tai nghe thấy tiếng bóng",
      "Nhờ chiếc mũi ngửi thấy mùi nhựa",
      "Nhờ cảm giác xúc giác ở da bàn tay",
      "Nhờ cái lưỡi nếm thử đồ vật"
    ],
    "correctIndex": 2,
    "hint": "Không nhìn thấy nhưng tay vẫn cảm nhận được hình dáng nhẵn, tròn hay góc cạnh.",
    "explanation": "Xúc giác trên da giúp chúng ta cảm nhận hình dáng, độ cứng, độ trơn nhám của vật khi chạm vào."
  },
  {
    "id": "G1_SCI_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năm giác quan kỳ diệu",
    "category": "exam",
    "difficulty": "medium",
    "question": "Mùi khét lạ phát ra từ góc bếp được mũi nhận ra đầu tiên giúp ích gì cho cả nhà?",
    "options": [
      "Làm ngôi nhà mát lạnh hơn trước",
      "Giúp cả nhà ngủ ngon giấc hơn",
      "Giúp món ăn tự nhiên ngon hơn",
      "Báo hiệu sớm nguy cơ cháy hoặc thức ăn bị khê để xử lý kịp thời"
    ],
    "correctIndex": 3,
    "hint": "Khứu giác cũng đóng vai trò như chiếc chuông cảnh báo nguy hiểm.",
    "explanation": "Mũi nhận ra mùi khói, mùi khét hoặc thức ăn ôi thiu giúp phòng tránh cháy nổ và ngộ độc."
  },
  {
    "id": "G1_SCI_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Năm giác quan kỳ diệu",
    "category": "exam",
    "difficulty": "hard",
    "question": "Năm giác quan kỳ diệu của con người giúp ích lớn nhất là điều gì?",
    "options": [
      "Giúp em nhận biết, học hỏi và giữ an toàn trước thế giới xung quanh",
      "Giúp em không cần ăn uống hay ngủ nghỉ",
      "Chỉ dùng khi làm bài kiểm tra trên lớp",
      "Không có tác dụng gì khi ở trong nhà"
    ],
    "correctIndex": 0,
    "hint": "Chọn câu tóm tắt đầy đủ vai trò của mắt, tai, mũi, lưỡi và da.",
    "explanation": "Mắt, tai, mũi, lưỡi và da phối hợp giúp chúng ta cảm nhận cuộc sống, học tập và phòng tránh nguy hiểm."
  },
  {
    "id": "G1_SCI_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo vệ giác quan khỏe mạnh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thói quen nào sau đây giúp bảo vệ đôi mắt của em luôn sáng khỏe?",
    "options": [
      "Học bài ở nơi đủ ánh sáng, ngồi đúng tư thế và hạn chế nhìn màn hình quá lâu",
      "Đọc truyện tranh trong phòng tối om",
      "Nằm sấp sát mặt xuống trang vở khi viết",
      "Dùng tay bẩn dụi mạnh vào mắt khi ngứa"
    ],
    "correctIndex": 0,
    "hint": "Đôi mắt dễ mỏi và cận thị nếu thiếu sáng hoặc nhìn quá gần.",
    "explanation": "Đủ ánh sáng, giữ khoảng cách đúng và nghỉ mắt hợp lý giúp phòng tránh cận thị và mỏi mắt."
  },
  {
    "id": "G1_SCI_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo vệ giác quan khỏe mạnh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để bảo vệ đôi tai không bị đau hay giảm thính lực, em cần tránh điều gì?",
    "options": [
      "Giữ tai khô ráo sau khi tắm xong",
      "Nhờ người lớn giúp khi thấy đau tai",
      "Nghe âm lượng vừa phải khi học trực tuyến",
      "Nghe nhạc quá to bằng tai nghe và tự ý chọc vật cứng vào tai"
    ],
    "correctIndex": 3,
    "hint": "Âm thanh quá lớn và vật nhọn rất dễ làm tổn thương màng nhĩ.",
    "explanation": "Không nghe âm thanh quá to và tuyệt đối không đưa vật sắc nhọn vào tai để bảo vệ thính giác."
  },
  {
    "id": "G1_SCI_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo vệ giác quan khỏe mạnh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao chúng ta nên đeo khẩu trang sạch khi đi ra đường nhiều khói bụi?",
    "options": [
      "Để không cần nghe thấy tiếng còi xe nữa",
      "Để che khuất tầm nhìn của đôi mắt",
      "Để bảo vệ mũi và đường thở khỏi bụi bẩn, vi khuẩn",
      "Để không phải rửa tay khi về nhà"
    ],
    "correctIndex": 2,
    "hint": "Mũi là cửa ngõ hít không khí đi vào cơ thể.",
    "explanation": "Khẩu trang sạch giúp lọc bụi bẩn, giữ sạch mũi và phòng tránh các bệnh đường hô hấp."
  },
  {
    "id": "G1_SCI_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo vệ giác quan khỏe mạnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Việc làm nào dễ gây tổn thương đến cái lưỡi và khoang miệng của em?",
    "options": [
      "Uống nước ấm vừa phải mỗi ngày",
      "Ăn nhiều rau xanh và hoa quả chín",
      "Đánh răng nhẹ nhàng và súc miệng sạch",
      "Ăn uống thức ăn quá nóng hoặc ngậm vật sắc nhọn vào miệng"
    ],
    "correctIndex": 3,
    "hint": "Nhiệt độ quá cao dễ làm bỏng rát niêm mạc lưỡi.",
    "explanation": "Tránh ăn đồ quá nóng, quá cay và không ngậm vật lạ sắc nhọn để bảo vệ lưỡi và răng miệng."
  },
  {
    "id": "G1_SCI_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo vệ giác quan khỏe mạnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Để làn da luôn sạch sẽ và khỏe mạnh, em nên thực hiện thói quen nào?",
    "options": [
      "Không tắm nhiều ngày liền khi trời nóng",
      "Tắm rửa hằng ngày bằng nước sạch, mặc áo thoáng và che nắng khi ra ngoài",
      "Dùng vật sắc cào xước da tay",
      "Phơi nắng gắt suốt trưa không đội mũ"
    ],
    "correctIndex": 1,
    "hint": "Da là lớp áo bảo vệ bên ngoài cùng của cơ thể.",
    "explanation": "Giữ da sạch sẽ, không gãi trầy xước và bảo vệ da khỏi nắng gắt giúp tránh bệnh ngoài da."
  },
  {
    "id": "G1_SCI_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo vệ giác quan khỏe mạnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi có bụi bay vào mắt gây cộm, em nên xử lý thế nào cho an toàn?",
    "options": [
      "Dùng hai bàn tay bẩn dụi thật mạnh",
      "Cố tình mở mắt nhìn thẳng lên Mặt Trời",
      "Chớp nhẹ mắt hoặc báo người lớn giúp rửa bằng nước muối sinh lý sạch",
      "Nhờ bạn thổi mạnh cát bụi vào thêm"
    ],
    "correctIndex": 2,
    "hint": "Dụi tay mạnh dễ làm xước giác mạc và đưa thêm vi khuẩn vào mắt.",
    "explanation": "Không dụi mắt mà nên chớp nhẹ hoặc dùng nước sạch, nước muối sinh lý rửa dịu nhẹ với sự trợ giúp của người lớn."
  },
  {
    "id": "G1_SCI_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo vệ giác quan khỏe mạnh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao tuyệt đối không được nhìn thẳng trực tiếp vào ánh Mặt Trời chói chang?",
    "options": [
      "Vì Mặt Trời sẽ ngừng tỏa sáng ngay",
      "Vì sẽ làm mắt chuyển thành màu vàng",
      "Vì ánh nắng quá gắt có thể làm chói và tổn thương mắt nghiêm trọng",
      "Vì đôi tai sẽ không nghe thấy âm thanh"
    ],
    "correctIndex": 2,
    "hint": "Ánh sáng cực mạnh của Mặt Trời rất có hại cho mắt.",
    "explanation": "Nhìn trực tiếp Mặt Trời có thể gây hại nặng cho mắt; cần đội mũ rộng vành hoặc đeo kính râm khi nắng gắt."
  },
  {
    "id": "G1_SCI_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo vệ giác quan khỏe mạnh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi bị chảy nước mũi do cảm lạnh, em nên dùng vật gì để lau nhẹ mũi?",
    "options": [
      "Cạnh tay áo đồng phục đang mặc",
      "Quyển vở học bài trên bàn",
      "Khăn giấy mềm sạch rồi bỏ vào thùng rác",
      "Bàn tay không rồi quệt lên mặt bàn"
    ],
    "correctIndex": 2,
    "hint": "Giữ mũi sạch và tránh lây vi khuẩn ra đồ dùng xung quanh.",
    "explanation": "Dùng khăn giấy sạch lau nhẹ rồi bỏ vào thùng rác giúp bảo vệ mũi và giữ vệ sinh chung."
  },
  {
    "id": "G1_SCI_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo vệ giác quan khỏe mạnh",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nếu không may bị ngứa tai hoặc có con côn trùng nhỏ chui vào tai, em cần làm gì?",
    "options": [
      "Dùng que tăm nhọn ngoáy mạnh thật sâu",
      "Đổ nước bẩn vào trong tai để đuổi côn trùng",
      "Báo ngay cho bố mẹ hoặc thầy cô đưa đến bác sĩ kiểm tra",
      "Giấu kín không cho ai biết cả"
    ],
    "correctIndex": 2,
    "hint": "Bên trong tai rất nhạy cảm và dễ bị thương nếu tự xử lý sai cách.",
    "explanation": "Cần nhờ người lớn và bác sĩ xử lý đúng kỹ thuật để đảm bảo an toàn tuyệt đối cho tai."
  },
  {
    "id": "G1_SCI_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Bảo vệ giác quan khỏe mạnh",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điều gì xảy ra nếu em chỉ lo bảo vệ mắt mà quên giữ gìn tai, mũi, lưỡi và da?",
    "options": [
      "Các giác quan khác dễ bị bệnh và ảnh hưởng tới sức khỏe chung",
      "Đôi mắt sẽ khỏe mạnh gấp đôi bình thường",
      "Em sẽ tự học giỏi mọi môn nhanh hơn",
      "Cơ thể không cần tới tai mũi hay da nữa"
    ],
    "correctIndex": 0,
    "hint": "Mọi giác quan đều quan trọng như nhau đối với cuộc sống hằng ngày.",
    "explanation": "Cần chăm sóc đồng đều cả năm giác quan vì mỗi giác quan đều giúp cơ thể cảm nhận và bảo vệ an toàn."
  },
  {
    "id": "G1_SCI_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Ăn uống đủ chất và hợp vệ sinh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trước khi ngồi vào bàn ăn cơm hoặc cầm đồ ăn, việc bắt buộc em phải làm là gì?",
    "options": [
      "Rửa tay thật sạch bằng xà phòng và nước sạch",
      "Chạm tay xuống đất rồi ăn ngay",
      "Chỉ cần rửa mỗi đầu ngón tay trỏ",
      "Lau tay sơ qua vào ghế ngồi"
    ],
    "correctIndex": 0,
    "hint": "Giúp loại bỏ bụi bẩn và vi khuẩn bám trên tay trước khi đưa thức ăn vào miệng.",
    "explanation": "Rửa tay bằng xà phòng trước khi ăn giúp phòng tránh giun sán và bệnh đau bụng, tiêu chảy."
  },
  {
    "id": "G1_SCI_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Ăn uống đủ chất và hợp vệ sinh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một bữa ăn tốt cho sức khỏe của học sinh lớp 1 nên có đặc điểm nào?",
    "options": [
      "Bỏ hoàn toàn các loại rau xanh",
      "Chỉ uống nước ngọt thay cho nước lọc và cơm",
      "Ăn đủ cơm, thịt cá trứng, rau xanh và hoa quả chín",
      "Chỉ ăn toàn bánh kẹo ngọt cả ngày"
    ],
    "correctIndex": 2,
    "hint": "Đa dạng thực phẩm giúp cơ thể đủ năng lượng và lớn nhanh.",
    "explanation": "Ăn đa dạng nhóm thực phẩm cung cấp đủ năng lượng, chất đạm, vitamin và chất xơ cho trẻ phát triển."
  },
  {
    "id": "G1_SCI_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Ăn uống đủ chất và hợp vệ sinh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Loại đồ uống nào sạch sẽ và cần thiết nhất cho cơ thể mỗi ngày?",
    "options": [
      "Nước đun sôi để nguội hoặc nước lọc sạch",
      "Nước ngọt có ga thay toàn bộ nước uống",
      "Nước máy lấy trực tiếp khi chưa đảm bảo sạch",
      "Nước mưa đọng dưới sân chưa lọc"
    ],
    "correctIndex": 0,
    "hint": "Cơ thể cần bổ sung khoảng 6–8 cốc nước sạch mỗi ngày (tính cả canh, sữa).",
    "explanation": "Nước đun sôi để nguội hoặc nước lọc đạt chuẩn giúp cơ thể thanh lọc, khỏe mạnh và không gây sâu răng."
  },
  {
    "id": "G1_SCI_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Ăn uống đủ chất và hợp vệ sinh",
    "category": "application",
    "difficulty": "medium",
    "question": "Quả táo, quả ổi vừa mua ngoài chợ về cần làm gì trước khi ăn trực tiếp?",
    "options": [
      "Ăn ngay khi vỏ còn bám đầy cát bẩn",
      "Rửa thật sạch dưới vòi nước sạch (và gọt vỏ nếu cần)",
      "Đặt xuống nền nhà để bớt bụi",
      "Lau qua vào vạt áo rồi cắn ăn ngay"
    ],
    "correctIndex": 1,
    "hint": "Bề mặt trái cây có thể bám bụi bẩn hoặc vi khuẩn trong quá trình vận chuyển.",
    "explanation": "Rửa sạch hoa quả dưới vòi nước sạch giúp loại bỏ bụi bẩn và bảo vệ đường tiêu hóa."
  },
  {
    "id": "G1_SCI_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Ăn uống đủ chất và hợp vệ sinh",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao chúng ta tuyệt đối không nên ăn thức ăn đã bị ôi thiu, có mùi chua lạ hoặc mốc xanh?",
    "options": [
      "Vì sẽ giúp cơ thể cao nhanh hơn",
      "Vì chỉ hơi xấu màu chứ không có hại",
      "Vì dễ gây đau bụng, nôn mửa và ngộ độc thực phẩm",
      "Vì thức ăn mốc sẽ có thêm nhiều chất bổ"
    ],
    "correctIndex": 2,
    "hint": "Thức ăn hỏng chứa rất nhiều vi khuẩn và chất độc hại.",
    "explanation": "Thức ăn ôi thiu, ẩm mốc có thể gây ngộ độc thực phẩm nguy hiểm nên cần bỏ đi ngay."
  },
  {
    "id": "G1_SCI_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Ăn uống đủ chất và hợp vệ sinh",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong giờ ăn cơm, em nên ăn uống như thế nào để tốt cho dạ dày và lịch sự?",
    "options": [
      "Uống hết nước ngọt trước rồi bỏ dở bát cơm",
      "Vừa ăn vừa hét lớn trêu đùa bạn",
      "Ngồi ngay ngắn, ăn chậm nhai kỹ và không cười đùa khi miệng đầy cơm",
      "Vừa chạy vòng quanh nhà vừa nuốt vội"
    ],
    "correctIndex": 2,
    "hint": "Nhai kỹ giúp dạ dày tiêu hóa nhẹ nhàng và tránh bị sặc nghẹn.",
    "explanation": "Ngồi ăn nghiêm túc, nhai kỹ giúp tiêu hóa tốt, hấp thu dinh dưỡng hiệu quả và tránh bị hóc nghẹn."
  },
  {
    "id": "G1_SCI_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Ăn uống đủ chất và hợp vệ sinh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao không nên mua quà vặt bày bán không che đậy ở cổng trường nơi nhiều bụi và ruồi?",
    "options": [
      "Vì thức ăn dễ nhiễm bụi bẩn, vi khuẩn gây bệnh đường ruột",
      "Vì sẽ làm em không thích chơi với bạn",
      "Vì ăn vào sẽ giúp răng trắng sáng hơn",
      "Vì quà vặt ở đó luôn quá tươi sạch"
    ],
    "correctIndex": 0,
    "hint": "Ruồi đậu và khói xe dễ làm bẩn thức ăn hở ngoài đường.",
    "explanation": "Thức ăn không che đậy ngoài lề đường dễ bị ô nhiễm bụi và ruồi, dễ gây đau bụng, ngộ độc."
  },
  {
    "id": "G1_SCI_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Ăn uống đủ chất và hợp vệ sinh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Uống sữa và ăn rau xanh hằng ngày hỗ trợ đặc biệt điều gì cho học sinh lớp 1?",
    "options": [
      "Uống sữa giúp thay thế hoàn toàn việc ngủ đêm",
      "Rau xanh gây sâu răng nhanh hơn kẹo",
      "Sữa giúp xương răng chắc khỏe, rau xanh giúp tiêu hóa tốt",
      "Sữa và rau làm em luôn buồn ngủ cả ngày"
    ],
    "correctIndex": 2,
    "hint": "Nhớ lại lợi ích của can-xi trong sữa và chất xơ trong rau.",
    "explanation": "Sữa giàu can-xi giúp phát triển chiều cao, xương răng chắc khỏe; rau xanh cung cấp vitamin và chất xơ ngừa táo bón."
  },
  {
    "id": "G1_SCI_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Ăn uống đủ chất và hợp vệ sinh",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ăn quá nhiều bánh kẹo ngọt trước bữa cơm chính và trước giờ đi ngủ dễ dẫn đến hậu quả gì?",
    "options": [
      "Dễ gây sâu răng, biếng ăn bữa chính và ảnh hưởng sức khỏe",
      "Làm hàm răng tự động sạch bóng không cần đánh răng",
      "Giúp em chạy nhanh hơn trong giờ thể dục",
      "Giúp em ăn cơm tối ngon miệng hơn nhiều"
    ],
    "correctIndex": 0,
    "hint": "Đường bám trên răng và làm em ngang dạ trước bữa cơm.",
    "explanation": "Ăn nhiều đồ ngọt làm hỏng men răng, gây sâu răng và khiến cơ thể thiếu chất từ bữa ăn chính."
  },
  {
    "id": "G1_SCI_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Ăn uống đủ chất và hợp vệ sinh",
    "category": "exam",
    "difficulty": "hard",
    "question": "Sau khi ăn xong, việc đặt thức ăn còn lại vào hộp kín cất tủ lạnh giúp ích gì?",
    "options": [
      "Để đồ chơi vào cùng cho chật tủ",
      "Ngăn ruồi kiến đậu vào và giữ thức ăn khỏi nhanh bị ôi thiu",
      "Giúp phòng bếp có mùi hôi khó chịu",
      "Làm thức ăn mốc nhanh hơn"
    ],
    "correctIndex": 1,
    "hint": "Cách bảo quản thức ăn sạch sẽ, an toàn trong gia đình.",
    "explanation": "Đậy kín và bảo quản lạnh đúng cách giúp ngăn vi khuẩn, ruồi kiến và giữ an toàn thực phẩm."
  },
  {
    "id": "G1_SCI_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Giữ vệ sinh thân thể và vận động",
    "category": "theory",
    "difficulty": "easy",
    "question": "Em cần đánh răng ít nhất mấy lần mỗi ngày để giữ hàm răng sạch khỏe?",
    "options": [
      "Ít nhất hai lần: buổi sáng khi ngủ dậy và buổi tối trước khi đi ngủ",
      "Không cần đánh răng nếu uống nước lọc",
      "Chỉ cần đánh răng một lần mỗi tuần",
      "Chỉ đánh khi nào thấy răng bị đau"
    ],
    "correctIndex": 0,
    "hint": "Sạch răng trước khi ngủ và khi bắt đầu ngày mới.",
    "explanation": "Đánh răng ngày hai lần giúp loại bỏ mảng bám thức ăn, ngừa sâu răng và giữ hơi thở thơm tho."
  },
  {
    "id": "G1_SCI_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Giữ vệ sinh thân thể và vận động",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi chải răng, thao tác nào đúng cách giúp sạch răng và bảo vệ lợi?",
    "options": [
      "Chỉ chải mỗi hai chiếc răng cửa bên ngoài",
      "Chải nhẹ nhàng theo chiều dọc hoặc xoay tròn khắp mặt răng",
      "Chà ngang thật mạnh làm chảy máu lợi",
      "Dùng nước ngọt để súc miệng sau khi chải"
    ],
    "correctIndex": 1,
    "hint": "Mặt ngoài, mặt trong và mặt nhai đều cần được chải nhẹ nhàng.",
    "explanation": "Chải răng nhẹ nhàng đúng kỹ thuật trong khoảng hai phút giúp làm sạch hiệu quả mà không hại nướu."
  },
  {
    "id": "G1_SCI_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Giữ vệ sinh thân thể và vận động",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thói quen tắm rửa hằng ngày và thay quần áo sạch mang lại lợi ích gì?",
    "options": [
      "Loại bỏ mồ hôi bụi bẩn, giữ cơ thể thơm tho và phòng bệnh ngoài da",
      "Không có tác dụng gì cho sức khỏe",
      "Làm da bị ngứa và nổi mụn nhiều hơn",
      "Khiến cơ thể nhanh bị mệt khi đi học"
    ],
    "correctIndex": 0,
    "hint": "Mỗi ngày vui chơi vận động, cơ thể tiết ra mồ hôi và bám bụi.",
    "explanation": "Tắm rửa sạch sẽ và mặc quần áo khô thoáng giúp ngăn ngừa vi khuẩn, nấm da và mang lại cảm giác dễ chịu."
  },
  {
    "id": "G1_SCI_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Giữ vệ sinh thân thể và vận động",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao học sinh lớp 1 cần ngủ sớm và ngủ đủ giấc vào ban đêm?",
    "options": [
      "Để sáng hôm sau không muốn dậy đi học",
      "Để cả đêm xem phim hoạt hình cho vui",
      "Vì ngủ sớm giúp không cần ăn sáng",
      "Để cơ thể nghỉ ngơi, phát triển khỏe mạnh và sáng hôm sau tỉnh táo học bài"
    ],
    "correctIndex": 3,
    "hint": "Học sinh tiểu học thường cần ngủ khoảng 9–11 tiếng mỗi đêm.",
    "explanation": "Ngủ đủ giấc giúp não bộ ghi nhớ tốt, tăng chiều cao và giữ tinh thần vui vẻ suốt ngày học."
  },
  {
    "id": "G1_SCI_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Giữ vệ sinh thân thể và vận động",
    "category": "application",
    "difficulty": "medium",
    "question": "Hoạt động vận động nào phù hợp để em rèn luyện sức khỏe mỗi ngày?",
    "options": [
      "Tập thể dục buổi sáng, chạy bộ nhẹ, bơi lội hoặc nhảy dây",
      "Thức khuya chơi game đến nửa đêm",
      "Ngồi xem điện thoại liền nhiều giờ trên giường",
      "Nằm yên suốt cả ngày chủ nhật trong nhà"
    ],
    "correctIndex": 0,
    "hint": "Cơ thể khỏe mạnh cần được vận động thường xuyên.",
    "explanation": "Tập thể dục và vui chơi vận động giúp xương chắc khỏe, tim mạch dẻo dai và ăn ngủ ngon hơn."
  },
  {
    "id": "G1_SCI_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Giữ vệ sinh thân thể và vận động",
    "category": "application",
    "difficulty": "medium",
    "question": "Em cần cắt ngắn móng tay, móng chân thường xuyên với sự giúp đỡ của bố mẹ vì lý do gì?",
    "options": [
      "Vì móng tay dài tự động đổi thành màu đỏ",
      "Để bụi bẩn, vi khuẩn không trú ẩn dưới móng và tránh làm xước da",
      "Để cầm bút khó hơn khi viết bài",
      "Để không cần rửa tay bằng xà phòng nữa"
    ],
    "correctIndex": 1,
    "hint": "Dưới kẽ móng tay dài rất dễ đọng đất cát và vi khuẩn.",
    "explanation": "Móng tay gọn gàng giúp giữ vệ sinh tay sạch sẽ và tránh cào xước bản thân hay bạn bè khi vui chơi."
  },
  {
    "id": "G1_SCI_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Giữ vệ sinh thân thể và vận động",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi vừa chạy nhảy ra nhiều mồ hôi xong, em nên làm gì trước khi đi tắm hoặc ngồi ngay trước quạt mạnh?",
    "options": [
      "Lau khô mồ hôi và nghỉ một lát cho cơ thể bớt nóng rồi mới tắm",
      "Dội ngay nước lạnh lên đầu khi đang thở dốc",
      "Đứng sát mặt vào điều hòa lạnh buốt ngay",
      "Uống ngay một cốc nước đá thật lớn"
    ],
    "correctIndex": 0,
    "hint": "Tránh thay đổi nhiệt độ đột ngột dễ khiến cơ thể bị cảm lạnh.",
    "explanation": "Lau mồ hôi và nghỉ cho nhịp thở ổn định giúp cơ thể không bị sốc nhiệt hay nhiễm lạnh."
  },
  {
    "id": "G1_SCI_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Giữ vệ sinh thân thể và vận động",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thời gian nào em nên gội đầu sạch sẽ để mái tóc luôn thơm mát, không ngứa?",
    "options": [
      "Đi ngủ khi tóc còn ướt sũng nước",
      "Để tóc bẩn bết suốt cả tháng không gội",
      "Gội đầu định kỳ bằng nước sạch và lau khô tóc ngay sau khi gội",
      "Dùng nước ngọt có ga để gội đầu"
    ],
    "correctIndex": 2,
    "hint": "Giữ tóc khô ráo trước khi ngủ cũng rất quan trọng.",
    "explanation": "Gội đầu đều đặn và lau khô tóc giúp sạch gàu, sạch mồ hôi và phòng tránh cảm lạnh, đau đầu."
  },
  {
    "id": "G1_SCI_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Giữ vệ sinh thân thể và vận động",
    "category": "exam",
    "difficulty": "medium",
    "question": "Tác hại của việc ngồi quá lâu một chỗ dán mắt vào điện thoại hoặc tivi là gì?",
    "options": [
      "Giúp em ngủ sâu hơn vào buổi tối",
      "Giúp đôi chân chạy nhanh hơn rõ rệt",
      "Gây mỏi mắt, dễ cận thị, gù lưng và cơ thể kém nhanh nhẹn",
      "Giúp cột sống thẳng đẹp hơn mỗi ngày"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ đến ảnh hưởng lên cả đôi mắt, lưng và sức khỏe tổng thể.",
    "explanation": "Dùng thiết bị điện tử quá lâu ít vận động gây hại mắt, ảnh hưởng tư thế và giảm thể lực."
  },
  {
    "id": "G1_SCI_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Giữ vệ sinh thân thể và vận động",
    "category": "exam",
    "difficulty": "hard",
    "question": "Ba thói quen vàng kết hợp giúp học sinh lớp 1 luôn khỏe mạnh và tràn đầy năng lượng là gì?",
    "options": [
      "Giữ vệ sinh thân thể, ăn uống đủ chất và chăm vận động ngủ đủ giấc",
      "Ngồi yên xem tivi, bỏ bữa sáng và ít uống nước",
      "Ăn nhiều kẹo, ngủ thật muộn và ít tắm rửa",
      "Chỉ tắm khi trời nắng nóng và bỏ tập thể dục"
    ],
    "correctIndex": 0,
    "hint": "Tổng hợp toàn bộ bí quyết sống khỏe em đã học.",
    "explanation": "Vệ sinh sạch sẽ, dinh dưỡng hợp lý, ngủ đủ giấc và vận động đều đặn là chìa khóa cho sức khỏe tốt."
  },
  {
    "id": "G1_SCI_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bầu trời ban ngày và ban đêm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vào ban ngày khi trời quang mây, em thường nhìn thấy vật sáng rực nào trên bầu trời?",
    "options": [
      "Mặt Trăng tròn vành vạnh",
      "Mặt Trời",
      "Bóng đèn học bàn",
      "Hàng nghìn ngôi sao lấp lánh"
    ],
    "correctIndex": 1,
    "hint": "Nguồn ánh sáng và nhiệt tự nhiên chiếu sáng cả Trái Đất mỗi ngày.",
    "explanation": "Mặt Trời xuất hiện vào ban ngày, chiếu sáng và sưởi ấm cho mọi vật trên Trái Đất."
  },
  {
    "id": "G1_SCI_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bầu trời ban ngày và ban đêm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vào ban đêm khi trời trong, em có thể quan sát thấy những gì trên bầu trời?",
    "options": [
      "Mặt Trăng và các ngôi sao lấp lánh",
      "Mặt Trời rực rỡ chiếu nắng gắt",
      "Cầu vồng đỏ vàng xuất hiện giữa trưa",
      "Ánh sáng chói chang giống buổi sáng"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ lại khung cảnh bầu trời tối êm dịu trước giờ đi ngủ.",
    "explanation": "Bầu trời ban đêm thường có Mặt Trăng và rất nhiều ngôi sao nhỏ tỏa sáng lấp lánh."
  },
  {
    "id": "G1_SCI_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bầu trời ban ngày và ban đêm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Những đám mây trắng hoặc xám bồng bềnh thường có màu xám đen dày đặc khi nào?",
    "options": [
      "Khi trời sắp có mưa hoặc giông",
      "Khi trời đang nắng khô ráo giữa trưa",
      "Khi Mặt Trời vừa ló rạng rực rỡ",
      "Khi không có chút hơi nước nào"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ dấu hiệu trên bầu trời mỗi lần sắp có cơn mưa rào.",
    "explanation": "Mây đen dày đặc tích tụ nhiều hơi nước báo hiệu trời sắp đổ mưa."
  },
  {
    "id": "G1_SCI_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bầu trời ban ngày và ban đêm",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao vào ban ngày chúng ta vẫn thấy sáng rõ để đi học, vui chơi mà không cần bật đèn ngoài trời?",
    "options": [
      "Nhờ ánh sáng từ các ngôi sao nhỏ ban đêm",
      "Nhờ ánh đèn pin của mỗi gia đình",
      "Nhờ có ánh sáng tự nhiên từ Mặt Trời chiếu xuống",
      "Nhờ bầu trời có nhiều mây đen che phủ"
    ],
    "correctIndex": 2,
    "hint": "Đâu là nguồn sáng khổng lồ xuất hiện vào mỗi buổi sáng?",
    "explanation": "Ánh sáng Mặt Trời chiếu sáng toàn bộ bầu trời ban ngày giúp con người nhìn rõ cảnh vật."
  },
  {
    "id": "G1_SCI_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bầu trời ban ngày và ban đêm",
    "category": "application",
    "difficulty": "medium",
    "question": "Ánh sáng và nhiệt từ Mặt Trời mang lại lợi ích gì cho cuộc sống trên Trái Đất?",
    "options": [
      "Giúp cây xanh phát triển, làm khô quần áo và sưởi ấm mọi vật",
      "Làm bầu trời tối om suốt cả ngày",
      "Làm cây cối héo úa ngay khi trời sáng",
      "Gây lạnh giá như băng đá khắp nơi"
    ],
    "correctIndex": 0,
    "hint": "Không có Mặt Trời, mọi vật sẽ tối đen và lạnh giá.",
    "explanation": "Mặt Trời cung cấp ánh sáng và hơi ấm thiết yếu cho cây xanh quang hợp và đời sống con người."
  },
  {
    "id": "G1_SCI_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bầu trời ban ngày và ban đêm",
    "category": "application",
    "difficulty": "medium",
    "question": "Mỗi khi quan sát Mặt Trăng vào các đêm khác nhau trong tháng, em thấy điều gì thú vị?",
    "options": [
      "Hình dạng Mặt Trăng nhìn thấy thay đổi: khi tròn, khi khuyết",
      "Mặt Trăng luôn biến mất hoàn toàn vào mọi đêm",
      "Mặt Trăng luôn vuông như quyển sách",
      "Mặt Trăng sáng nóng chói như Mặt Trời"
    ],
    "correctIndex": 0,
    "hint": "Có đêm trăng tròn sáng rực, có đêm trăng cong như lưỡi liềm.",
    "explanation": "Tùy theo ngày trong tháng, ta thấy Mặt Trăng có lúc tròn đầy, lúc khuyết nửa hay mảnh như lưỡi liềm."
  },
  {
    "id": "G1_SCI_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bầu trời ban ngày và ban đêm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hiện tượng cầu vồng nhiều màu sắc rực rỡ trên bầu trời thường xuất hiện vào lúc nào?",
    "options": [
      "Vào nửa đêm trời tối đen không mây",
      "Khi trời đang mưa tuyết giữa đêm khuya",
      "Trong phòng học khi tắt hết đèn",
      "Vào ban ngày sau cơn mưa khi có ánh nắng Mặt Trời chiếu qua hạt nước"
    ],
    "correctIndex": 3,
    "hint": "Cần có đồng thời ánh nắng và những giọt nước mưa li ti trong không khí.",
    "explanation": "Cầu vồng thường xuất hiện khi ánh sáng Mặt Trời chiếu xuyên qua các giọt nước mưa còn lơ lửng trên trời."
  },
  {
    "id": "G1_SCI_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bầu trời ban ngày và ban đêm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So với Mặt Trời, vì sao khi nhìn lên trời ban đêm ta thấy các ngôi sao trông rất nhỏ bé?",
    "options": [
      "Vì các ngôi sao chỉ nhỏ bằng hạt cát thật",
      "Vì các ngôi sao chỉ phát sáng bằng đèn pin",
      "Vì bầu trời đêm làm mọi vật thu nhỏ lại",
      "Vì các ngôi sao nằm ở rất xa chúng ta"
    ],
    "correctIndex": 3,
    "hint": "Vật càng ở xa mắt thì em nhìn càng thấy nhỏ bé.",
    "explanation": "Nhiều ngôi sao thực ra rất lớn, nhưng vì ở cách Trái Đất rất xa nên nhìn bằng mắt thường chỉ thấy như đốm sáng nhỏ."
  },
  {
    "id": "G1_SCI_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bầu trời ban ngày và ban đêm",
    "category": "exam",
    "difficulty": "medium",
    "question": "Vào buổi tối đi ra ngoài đường phố, vì sao chúng ta cần bật đèn đường và đèn xe?",
    "options": [
      "Vì ban đêm trời nóng hơn ban ngày rất nhiều",
      "Vì Mặt Trăng tỏa nắng chói quá mức",
      "Vì ban đêm không có ánh sáng Mặt Trời chiếu trực tiếp nên trời tối",
      "Vì để thu hút thêm mây đen tới"
    ],
    "correctIndex": 2,
    "hint": "Sự khác biệt lớn nhất về ánh sáng giữa ngày và đêm.",
    "explanation": "Ban đêm thiếu ánh sáng Mặt Trời nên cần đèn điện, đèn xe để chiếu sáng giúp sinh hoạt và đi lại an toàn."
  },
  {
    "id": "G1_SCI_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Bầu trời ban ngày và ban đêm",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi muốn ngắm Mặt Trời mọc buổi sáng hoặc bầu trời ban ngày, em cần ghi nhớ quy tắc an toàn nào cho mắt?",
    "options": [
      "Nhìn thật lâu không chớp mắt vào giữa Mặt Trời",
      "Dùng kính lúp soi thẳng vào Mặt Trời xem cho rõ",
      "Cởi bỏ mũ nón khi đứng giữa trưa nắng gắt",
      "Không nhìn chằm chằm trực tiếp vào Mặt Trời đang sáng chói"
    ],
    "correctIndex": 3,
    "hint": "Liên hệ bài học bảo vệ đôi mắt em vừa ôn.",
    "explanation": "Ánh nắng Mặt Trời rất mạnh có thể gây tổn thương mắt nên tuyệt đối không nhìn trực tiếp khi nắng chói."
  },
  {
    "id": "G1_SCI_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thời tiết và cách chọn trang phục",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi ra ngoài vào ngày trời mưa, em nên mang theo vật dụng nào để không bị ướt?",
    "options": [
      "Áo mưa hoặc ô (dù) và ủng hoặc dép không trơn",
      "Chỉ cần đeo kính râm là đủ",
      "Khăn len dày mà không mặc áo mưa",
      "Áo ba lỗ mỏng và mũ lưỡi trai vải"
    ],
    "correctIndex": 0,
    "hint": "Vật dụng giúp chắn nước mưa thấm vào quần áo.",
    "explanation": "Áo mưa và ô che giúp giữ cơ thể khô ráo, tránh bị ướt lạnh dẫn đến cảm cúm."
  },
  {
    "id": "G1_SCI_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thời tiết và cách chọn trang phục",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vào mùa đông trời gió lạnh rét buốt, cách ăn mặc nào giúp em giữ ấm cơ thể?",
    "options": [
      "Đi chân trần trên sàn đá lạnh",
      "Mở phanh hết cúc áo đứng ngoài gió",
      "Mặc quần đùi và áo phông thật mỏng",
      "Mặc áo khoác ấm, quàng khăn cổ, đội mũ len và đi tất ấm"
    ],
    "correctIndex": 3,
    "hint": "Che chắn kỹ vùng cổ, ngực, đầu và bàn chân khi trời lạnh.",
    "explanation": "Mặc đủ ấm, quàng khăn và đi tất giúp cơ thể giữ nhiệt, phòng tránh cảm lạnh và ho viêm họng."
  },
  {
    "id": "G1_SCI_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thời tiết và cách chọn trang phục",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngày hè nắng nóng oi bức, loại trang phục nào giúp em cảm thấy mát mẻ và dễ chịu nhất?",
    "options": [
      "Quần áo rộng rãi, mỏng nhẹ, thấm hút mồ hôi và màu sáng",
      "Đội mũ len dày và đi găng tay khi ngồi chơi",
      "Bộ quần áo bằng ni lông kín mít",
      "Áo khoác lông dày cộm nhiều lớp"
    ],
    "correctIndex": 0,
    "hint": "Chất liệu nhẹ thấm mồ hôi như cotton rất hợp mùa hè.",
    "explanation": "Quần áo cotton thoáng mát, màu sáng giúp thoát mồ hôi dễ dàng và ít hấp thụ nhiệt nắng nóng."
  },
  {
    "id": "G1_SCI_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thời tiết và cách chọn trang phục",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đi học giữa trưa trời nắng gắt, ngoài mặc áo chống nắng nhẹ, em nên dùng thêm gì?",
    "options": [
      "Mặc thêm hai chiếc áo len dày",
      "Đội mũ rộng vành hoặc che ô để bảo vệ đầu và mắt",
      "Chạy thật nhanh không uống nước",
      "Không đội gì để phơi nắng cho quen"
    ],
    "correctIndex": 1,
    "hint": "Đầu và mặt cần được che mát khi nắng gay gắt.",
    "explanation": "Đội mũ, che ô giúp phòng tránh say nắng, đau đầu và bảo vệ làn da, đôi mắt."
  },
  {
    "id": "G1_SCI_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thời tiết và cách chọn trang phục",
    "category": "application",
    "difficulty": "medium",
    "question": "Dấu hiệu nào giúp em nhận ra bên ngoài trời đang có gió thổi mạnh?",
    "options": [
      "Nước trên sân tự đóng băng ngay",
      "Cây cối nghiêng ngả, lá khô bay và cờ trên cột tung bay mạnh",
      "Không khí yên lặng không có chuyển động nào",
      "Tất cả ngọn cây đứng im phăng phắc"
    ],
    "correctIndex": 1,
    "hint": "Hãy nhìn qua cửa sổ vào hàng cây xanh ngoài sân trường.",
    "explanation": "Cành lá rung lắc, cờ bay phần phật và bụi lá cuốn theo cho thấy gió đang thổi mạnh."
  },
  {
    "id": "G1_SCI_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thời tiết và cách chọn trang phục",
    "category": "application",
    "difficulty": "medium",
    "question": "Nếu gặp trời mưa rào kèm theo sấm chớp dữ dội, nơi trú tránh nào an toàn nhất?",
    "options": [
      "Chạy ra giữa cánh đồng rộng chơi",
      "Cầm ô kim loại giơ thật cao trên mái nhà",
      "Ở bên trong nhà kiên cố, tránh xa cửa sổ kính và không trú dưới gốc cây cao",
      "Đứng ngay dưới gốc cây cổ thụ giữa sân trống"
    ],
    "correctIndex": 2,
    "hint": "Cây cao giữa khoảng trống rất dễ bị sét đánh trúng khi mưa giông.",
    "explanation": "Khi có sấm sét, cần vào trong nhà an toàn và tuyệt đối không trú dưới gốc cây cao hay đứng nơi trống trải."
  },
  {
    "id": "G1_SCI_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thời tiết và cách chọn trang phục",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao vào những ngày thời tiết thay đổi thất thường từ nóng sang lạnh, nhiều bạn dễ bị ho, sổ mũi?",
    "options": [
      "Vì lớp học có cửa sổ thông thoáng",
      "Vì mặc chưa phù hợp thời tiết nên cơ thể chưa kịp thích nghi, dễ nhiễm lạnh",
      "Vì các bạn ngủ sớm đủ giấc mỗi đêm",
      "Vì các bạn uống quá nhiều nước lọc sạch"
    ],
    "correctIndex": 1,
    "hint": "Cần chú ý chọn áo phù hợp theo dự báo thời tiết mỗi sáng.",
    "explanation": "Thời tiết chuyển lạnh đột ngột dễ khiến cơ thể nhiễm lạnh nếu không mặc thêm áo khoác giữ ấm kịp thời."
  },
  {
    "id": "G1_SCI_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thời tiết và cách chọn trang phục",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sau khi đi học về bị nước mưa làm ướt quần áo, em cần làm gì ngay để giữ sức khỏe?",
    "options": [
      "Đi ngủ ngay khi quần áo còn ẩm lạnh",
      "Đứng trước quạt máy thổi cho tự khô",
      "Thay ngay quần áo khô sạch và lau khô tóc, bàn chân",
      "Cứ mặc nguyên bộ đồ ướt ngồi học bài"
    ],
    "correctIndex": 2,
    "hint": "Quần áo ướt làm mất nhiệt cơ thể rất nhanh.",
    "explanation": "Lau khô người và thay đồ khô ngay khi bị ướt mưa giúp phòng tránh cảm lạnh hiệu quả."
  },
  {
    "id": "G1_SCI_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thời tiết và cách chọn trang phục",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sáng sớm bố mẹ xem dự báo thời tiết báo chiều nay có mưa giông. Em nên chuẩn bị sẵn gì trong cặp?",
    "options": [
      "Một chiếc quạt giấy nhỏ",
      "Hai quyển truyện tranh thật dày",
      "Một chiếc áo mưa gọn nhẹ để dùng khi tan học",
      "Một đôi kính râm đi biển"
    ],
    "correctIndex": 2,
    "hint": "Chủ động chuẩn bị giúp em không bị ướt lúc tan trường.",
    "explanation": "Theo dõi dự báo thời tiết và mang sẵn áo mưa giúp em ứng phó chủ động, an toàn khi trời đổ mưa."
  },
  {
    "id": "G1_SCI_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thời tiết và cách chọn trang phục",
    "category": "exam",
    "difficulty": "hard",
    "question": "Vào những ngày nắng đẹp khô ráo, gia đình thường tranh thủ làm việc nhà nào rất thuận lợi?",
    "options": [
      "Đóng kín cửa suốt cả ngày không mở",
      "Ngồi quàng khăn len giữa phòng nắng",
      "Mặc áo mưa đi lại trong phòng khách",
      "Phơi quần áo, chăn màn cho nhanh khô và thơm mùi nắng"
    ],
    "correctIndex": 3,
    "hint": "Ánh nắng và gió nhẹ làm bay hơi nước rất nhanh.",
    "explanation": "Trời nắng khô ráo giúp phơi quần áo, chăn chiếu khô nhanh, thơm tho và hạn chế nấm mốc."
  },
  {
    "id": "G1_SCI_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập Cơ thể, Giác quan và Bầu trời",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong một buổi sáng trời nắng mát đẹp, em nhìn thấy Mặt Trời sáng, nghe chim hót và cảm thấy gió dịu nhẹ. Em đã dùng những giác quan nào?",
    "options": [
      "Chỉ dùng mỗi cái mũi để nghe tiếng chim",
      "Chỉ dùng mỗi cái lưỡi để nếm nắng",
      "Không dùng bất kỳ giác quan nào",
      "Mắt (thị giác), tai (thính giác) và da (xúc giác)"
    ],
    "correctIndex": 3,
    "hint": "Gắn từng hiện tượng: nhìn, nghe và cảm nhận gió với đúng bộ phận.",
    "explanation": "Mắt nhìn Mặt Trời, tai nghe tiếng chim và làn da cảm nhận làn gió dịu mát."
  },
  {
    "id": "G1_SCI_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập Cơ thể, Giác quan và Bầu trời",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi trời chuyển lạnh đột ngột có gió mạnh, cách bảo vệ cơ thể đúng nhất là gì?",
    "options": [
      "Uống nước đá lạnh ngay sau khi ở ngoài gió",
      "Mặc thêm áo khoác ấm, quàng khăn cổ và giữ ấm bàn chân",
      "Mặc áo mỏng ra sân chạy để đỡ lạnh",
      "Tắm nước lạnh thật lâu trước khi đi ngủ"
    ],
    "correctIndex": 1,
    "hint": "Giữ ấm cơ thể luôn là ưu tiên hàng đầu trong ngày gió rét.",
    "explanation": "Mặc quần áo ấm phù hợp thời tiết giúp cơ thể giữ nhiệt và phòng tránh bệnh đường hô hấp."
  },
  {
    "id": "G1_SCI_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập Cơ thể, Giác quan và Bầu trời",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tình huống nào thể hiện em vừa biết quan sát bầu trời vừa giữ an toàn khi đi học?",
    "options": [
      "Thấy mưa giông liền chạy ra dưới gốc cây to đứng chờ",
      "Thấy nắng gắt giữa trưa liền nhìn chằm chằm lên Mặt Trời",
      "Thấy mây đen kéo đến kèm gió mạnh nên mang sẵn áo mưa và tránh xa cây cao khi giông",
      "Thấy trời rét buốt vẫn mặc áo cộc tay đi bộ"
    ],
    "correctIndex": 2,
    "hint": "Kết hợp quan sát dấu hiệu thời tiết với hành động bảo vệ sức khỏe.",
    "explanation": "Nhận biết mây đen báo mưa giông giúp chuẩn bị áo mưa và phòng tránh nguy hiểm sấm sét."
  },
  {
    "id": "G1_SCI_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập Cơ thể, Giác quan và Bầu trời",
    "category": "application",
    "difficulty": "medium",
    "question": "Cặp ghép nào dưới đây nối đúng tên giác quan và việc bảo vệ tương ứng?",
    "options": [
      "Tai đổ nước bẩn vào trong; lưỡi bỏ đánh răng buổi tối",
      "Mũi chọc vật nhọn vào trong; lưỡi ăn đồ đang sôi",
      "Mắt học ở nơi đủ sáng; tai tránh nghe âm thanh quá to",
      "Da phơi nắng gắt không che chắn; mắt dụi tay bẩn"
    ],
    "correctIndex": 2,
    "hint": "Chọn cách chăm sóc khoa học cho cả hai giác quan.",
    "explanation": "Đủ ánh sáng bảo vệ mắt và âm lượng vừa phải bảo vệ tai là những thói quen rất tốt."
  },
  {
    "id": "G1_SCI_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập Cơ thể, Giác quan và Bầu trời",
    "category": "application",
    "difficulty": "medium",
    "question": "Thói quen hằng ngày nào góp phần giúp em tự tin bước lên lớp 2 với cơ thể khỏe mạnh?",
    "options": [
      "Ăn uống đủ chất, giữ vệ sinh thân thể, ngủ sớm và tập thể dục đều đặn",
      "Ngại tắm rửa và lười đánh răng trước khi ngủ",
      "Thức khuya chơi điện thoại và bỏ bữa ăn sáng",
      "Chỉ ăn đồ ngọt chiên rán thay cho cơm rau"
    ],
    "correctIndex": 0,
    "hint": "Sức khỏe dẻo dai đến từ nếp sinh hoạt đều đặn mỗi ngày.",
    "explanation": "Sinh hoạt khoa học gồm ăn đủ chất, sạch sẽ, ngủ đủ giấc và vận động giúp em lớn nhanh, học tốt."
  },
  {
    "id": "G1_SCI_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập Cơ thể, Giác quan và Bầu trời",
    "category": "application",
    "difficulty": "medium",
    "question": "Vào buổi tối khi nhìn lên trời thấy Mặt Trăng sáng và sao lấp lánh, em nên nhắc bản thân điều gì?",
    "options": [
      "Quên cất sách vở vì nghĩ sáng mai chưa cần học",
      "Mở cửa ra sân chơi đá bóng đến nửa đêm",
      "Ngồi xem tivi sát màn hình trong bóng tối",
      "Sắp xếp cặp sách, đánh răng sạch sẽ và đi ngủ đúng giờ"
    ],
    "correctIndex": 3,
    "hint": "Liên hệ khung cảnh bầu trời đêm với giờ giấc sinh hoạt tốt.",
    "explanation": "Trời tối là lúc chuẩn bị nghỉ ngơi; soạn cặp, vệ sinh răng miệng và ngủ sớm giúp hôm sau tỉnh táo."
  },
  {
    "id": "G1_SCI_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập Cơ thể, Giác quan và Bầu trời",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đi dưới trời nắng gắt, bộ phận nào trên cơ thể cần được che mát và bảo vệ đặc biệt?",
    "options": [
      "Chỉ cần che kín mỗi bàn tay trái",
      "Chỉ cần giữ ấm gót chân",
      "Đầu, đôi mắt và làn da",
      "Không cần che bất kỳ bộ phận nào"
    ],
    "correctIndex": 2,
    "hint": "Vì sao em cần đội mũ rộng vành, đeo kính râm và mặc áo khoác nhẹ?",
    "explanation": "Che chắn đầu, mắt và da khi ra nắng giúp phòng tránh say nắng, tổn thương mắt và bỏng nắng."
  },
  {
    "id": "G1_SCI_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập Cơ thể, Giác quan và Bầu trời",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu vừa đi chơi ở công viên về giữa trời nắng bụi, ba việc vệ sinh em nên làm lần lượt là gì?",
    "options": [
      "Chui vào góc phòng nóng không uống nước",
      "Nằm ngay lên giường ngủ với áo đầy mồ hôi",
      "Rửa tay mặt sạch, thay quần áo thấm mồ hôi và uống nước sạch",
      "Cầm hoa quả ăn ngay chưa cần rửa tay"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ đến làn da, đôi tay và nhu cầu nước sau khi vận động.",
    "explanation": "Rửa sạch bụi mồ hôi, thay đồ khô thoáng và bù nước sạch giúp cơ thể khỏe khoắn ngay."
  },
  {
    "id": "G1_SCI_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập Cơ thể, Giác quan và Bầu trời",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điểm khác biệt rõ nhất về ánh sáng và nhiệt độ giữa trưa hè nắng đẹp với đêm mùa đông lạnh là gì?",
    "options": [
      "Trưa hè sáng rực, nóng ấm nhờ Mặt Trời; đêm đông tối và lạnh giá",
      "Hai thời điểm có ánh sáng và nhiệt độ giống hệt nhau",
      "Trưa hè tối om lạnh buốt; đêm đông sáng chói nóng nực",
      "Đêm đông luôn nóng hơn buổi trưa mùa hè"
    ],
    "correctIndex": 0,
    "hint": "So sánh trực tiếp ngày/đêm và hè/đông.",
    "explanation": "Ban ngày mùa hè nhận nhiều ánh nắng nên sáng và nóng; ban đêm mùa đông thiếu nắng và khí trời lạnh."
  },
  {
    "id": "G1_SCI_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập Cơ thể, Giác quan và Bầu trời",
    "category": "exam",
    "difficulty": "hard",
    "question": "Sau một năm học môn Tự nhiên và Xã hội lớp 1, em đã có thể tự làm tốt điều gì?",
    "options": [
      "Không cần học hỏi gì thêm về thế giới xung quanh",
      "Biết yêu thương gia đình, trường lớp, bảo vệ thiên nhiên và chăm sóc an toàn cho bản thân",
      "Quên hết các quy tắc giữ vệ sinh và an toàn giao thông",
      "Chỉ quan tâm tới đồ chơi mà không chăm sóc cơ thể"
    ],
    "correctIndex": 1,
    "hint": "Hãy chọn thông điệp tổng kết đẹp nhất cho hành trình lớp 1.",
    "explanation": "Kiến thức về gia đình, trường học, thiên nhiên và cơ thể giúp em sống vui khỏe, tự lập và sẵn sàng lên lớp 2."
  }
];

export const getQuestionsByWeekSci1 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_SCI1.filter(q => q.week === num);
};

export const getFilteredQuestionsSci1 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_SCI1];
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
