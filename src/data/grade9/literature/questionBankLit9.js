// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH NGỮ VĂN 9 LỚP 9
// CHUẨN CHƯƠNG TRÌNH GDPT 2018 (KẾT NỐI TRI THỨC / CÁNH DIỀU / CHÂN TRỜI SÁNG TẠO)
// 35 TUẦN HỌC - 350 CÂU HỎI CỤ THỂ, BÁM SÁT ĐỀ THI TUYỂN SINH VÀO LỚP 10 & LỜI GIẢI CHI TIẾT

export const STAGES_LIT9 = [
  {
    "id": 1,
    "title": "Chặng 1: Truyện Trung Đại & Thơ Hiện Đại Việt Nam",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Chuyện người con gái Nam Xương, Truyện Kiều, Đồng chí, Bài thơ về tiểu đội xe không kính",
    "icon": "BookOpen",
    "color": "from-rose-600 to-purple-700"
  },
  {
    "id": 2,
    "title": "Chặng 2: Thơ Trữ Tình & Truyện Ngắn Hiện Đại",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Bếp lửa, Ánh trăng, Làng, Lặng lẽ Sa Pa, Chiếc lược ngà",
    "icon": "Feather",
    "color": "from-purple-600 to-pink-600"
  },
  {
    "id": 3,
    "title": "Chặng 3: Thơ Ca Kháng Chiến & Văn Nghị Luận",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Mùa xuân nho nhỏ, Viếng lăng Bác, Sang thu, Nói với con, Bàn về đọc sách",
    "icon": "Award",
    "color": "from-amber-600 to-orange-600"
  },
  {
    "id": 4,
    "title": "Chặng 4: Kỹ Năng Viết & Luyện Đề Thi Tuyển Sinh Vào 10",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Rèn luyện đoạn văn NLXH 200 chữ và đề thi tuyển sinh chính thức",
    "icon": "GraduationCap",
    "color": "from-emerald-600 to-teal-700"
  }
];

export const TOPIC_CATEGORIES_LIT9 = [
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
    "name": "Đề Thi Tổng Hợp",
    "color": "bg-amber-100 text-amber-800"
  }
];

export const WEEKS_METADATA_LIT9 = {
  "1": {
    "title": "Chuyện người con gái Nam Xương - Cốt truyện & nhân vật Vũ Nương",
    "stageId": 1,
    "category": "theory",
    "desc": "Tác giả Nguyễn Dữ, xuất xứ Truyền kì mạn lục, cốt truyện và phẩm chất đẹp đẽ cùng bi kịch của nhân vật Vũ Nương."
  },
  "2": {
    "title": "Chuyện người con gái Nam Xương - Nghệ thuật kì ảo & giá trị nhân đạo",
    "stageId": 1,
    "category": "application",
    "desc": "Ý nghĩa chi tiết cái bóng, các yếu tố kì ảo ở cuối truyện, nguyên nhân bi kịch và giá trị hiện thực, nhân đạo."
  },
  "3": {
    "title": "Truyện Kiều - Tác giả Nguyễn Du, bố cục & ngôn ngữ nghệ thuật",
    "stageId": 1,
    "category": "theory",
    "desc": "Cuộc đời, sự nghiệp Nguyễn Du, giá trị nội dung và thành tựu nghệ thuật tả cảnh ngụ tình, ngôn ngữ lục bát của Truyện Kiều."
  },
  "4": {
    "title": "Truyện Kiều - Chị em Thúy Kiều & Kiều ở lầu Ngưng Bích",
    "stageId": 1,
    "category": "application",
    "desc": "Nghệ thuật ước lệ tượng trưng trong chân dung Thúy Vân, Thúy Kiều và nghệ thuật tả cảnh ngụ tình ở lầu Ngưng Bích."
  },
  "5": {
    "title": "Hoàng Lê nhất thống chí - Hồi thứ 14 (Ngô gia văn phái)",
    "stageId": 1,
    "category": "theory",
    "desc": "Thể loại tiểu thuyết chương hồi, hình tượng người anh hùng áo vải Quang Trung và sự thảm bại của quân Thanh."
  },
  "6": {
    "title": "Truyện Lục Vân Tiên - Lục Vân Tiên cứu Kiều Nguyệt Nga",
    "stageId": 1,
    "category": "application",
    "desc": "Tác giả Nguyễn Đình Chiểu, tính cách hào hiệp của Lục Vân Tiên, nét đẹp khuê các của Kiều Nguyệt Nga và lối kể dân gian Nam Bộ."
  },
  "7": {
    "title": "Thơ hiện đại Việt Nam - Đồng chí (Chính Hữu)",
    "stageId": 1,
    "category": "application",
    "desc": "Hoàn cảnh sáng tác, cơ sở hình thành tình đồng chí, biểu hiện sức mạnh và hình ảnh biểu tượng 'Đầu súng trăng treo'."
  },
  "8": {
    "title": "Bài thơ về tiểu đội xe không kính (Phạm Tiến Duật)",
    "stageId": 1,
    "category": "application",
    "desc": "Hình tượng những chiếc xe không kính và vẻ đẹp hiên ngang, lạc quan, bất khuất của người lính lái xe Trường Sơn."
  },
  "9": {
    "title": "Ôn tập Chặng 1: Truyện Trung Đại & Thơ Hiện Đại",
    "stageId": 1,
    "category": "exam",
    "desc": "Tổng hợp kiến thức đọc hiểu, nhân vật, chi tiết nghệ thuật và giá trị tư tưởng từ tuần 1 đến tuần 8."
  },
  "10": {
    "title": "Thơ song thất lục bát & thơ tám chữ (GDPT 2018)",
    "stageId": 2,
    "category": "theory",
    "desc": "Đặc điểm về số chữ, vần, nhịp, thanh điệu của thể thơ song thất lục bát và thơ tám chữ trong chương trình Ngữ văn 9."
  },
  "11": {
    "title": "Bếp lửa (Bằng Việt) - Tình bà cháu & mạch cảm xúc",
    "stageId": 2,
    "category": "application",
    "desc": "Hình ảnh bếp lửa gắn liền với người bà tần tảo, kết cấu hồi tưởng - hiện tại và ý nghĩa biểu tượng của ngọn lửa."
  },
  "12": {
    "title": "Ánh trăng (Nguyễn Duy) - Vẻ đẹp triết lí & đạo lí ân nghĩa",
    "stageId": 2,
    "category": "application",
    "desc": "Tình huống gặp lại vầng trăng, diễn biến cảm xúc của nhân vật trữ tình và lời nhắc nhở đạo lí 'uống nước nhớ nguồn'."
  },
  "13": {
    "title": "Mùa xuân nho nhỏ (Thanh Hải) - Khát vọng cống hiến",
    "stageId": 2,
    "category": "application",
    "desc": "Bức tranh mùa xuân thiên nhiên, mùa xuân đất nước và ước nguyện hóa thân thành 'mùa xuân nho nhỏ' dâng hiến cho đời."
  },
  "14": {
    "title": "Viếng lăng Bác (Viễn Phương) - Tấm lòng thành kính với Bác",
    "stageId": 2,
    "category": "application",
    "desc": "Trình tự không gian, thời gian của cuộc viếng lăng, hình ảnh ẩn dụ giàu sức gợi và nỗi xúc động sâu sắc của nhà thơ."
  },
  "15": {
    "title": "Truyện ngắn Làng (Kim Lân) - Tình yêu làng gắn với yêu nước",
    "stageId": 2,
    "category": "application",
    "desc": "Tình huống truyện éo le, diễn biến tâm lí ông Hai khi nghe tin làng Chợ Dầu theo giặc và khi tin ấy được cải chính."
  },
  "16": {
    "title": "Truyện ngắn Lặng lẽ Sa Pa (Nguyễn Thành Long)",
    "stageId": 2,
    "category": "application",
    "desc": "Vẻ đẹp tâm hồn, lối sống cống hiến thầm lặng của anh thanh niên trên đỉnh Yên Sơn và chất thơ trong truyện."
  },
  "17": {
    "title": "Chiếc lược ngà (Nguyễn Quang Sáng) & Bến quê (Nguyễn Minh Châu)",
    "stageId": 2,
    "category": "advanced",
    "desc": "Tình phụ tử sâu nặng thời chiến trong Chiếc lược ngà và chiêm nghiệm triết lí đời người qua nhân vật Nhĩ ở Bến quê."
  },
  "18": {
    "title": "Kiểm tra Học kì I: Thơ Trữ Tình & Truyện Ngắn Hiện Đại",
    "stageId": 2,
    "category": "exam",
    "desc": "Đề tổng hợp đọc hiểu, phân tích hình tượng nhân vật và thi pháp thơ trữ tình, truyện ngắn hiện đại học kì I."
  },
  "19": {
    "title": "Sang thu (Hữu Thỉnh) & Nói với con (Y Phương)",
    "stageId": 3,
    "category": "application",
    "desc": "Cảm nhận tinh tế bước chuyển mùa trong Sang thu và lời dặn dò mộc mạc, giàu tự hào cội nguồn trong Nói với con."
  },
  "20": {
    "title": "Khúc hát ru những em bé lớn trên lưng mẹ & Thơ kháng chiến chống Mỹ",
    "stageId": 3,
    "category": "application",
    "desc": "Hình tượng người mẹ Tà-ôi, tình yêu con hòa quyện tình yêu đất nước và âm hưởng hào sảng của thơ ca kháng chiến."
  },
  "21": {
    "title": "Kịch hiện đại Việt Nam - Đặc trưng thể loại & trích đoạn tiêu biểu",
    "stageId": 3,
    "category": "theory",
    "desc": "Xung đột kịch, hành động kịch, lời thoại, chỉ dẫn sân khấu và giá trị tư tưởng qua các vở kịch hiện đại."
  },
  "22": {
    "title": "Nghị luận xã hội - Tư tưởng đạo lí & hiện tượng đời sống",
    "stageId": 3,
    "category": "theory",
    "desc": "Đặc điểm, cách xác định luận đề, luận điểm, lí lẽ và bằng chứng trong văn bản nghị luận xã hội."
  },
  "23": {
    "title": "Nghị luận văn học - Phân tích thơ và truyện ngắn",
    "stageId": 3,
    "category": "application",
    "desc": "Quy trình phân tích chủ đề, hình tượng, chi tiết đặc sắc, ngôn ngữ và nghệ thuật của tác phẩm văn học."
  },
  "24": {
    "title": "Lập luận, dẫn chứng và liên kết trong văn nghị luận",
    "stageId": 3,
    "category": "advanced",
    "desc": "Các thao tác lập luận (giải thích, chứng minh, phân tích, bình luận, bác bỏ), phép liên kết câu và đoạn văn."
  },
  "25": {
    "title": "Bàn về đọc sách (Chu Quang Tiềm) & Tiếng nói của văn nghệ (Nguyễn Đình Thi)",
    "stageId": 3,
    "category": "application",
    "desc": "Phương pháp đọc sách hiệu quả, vai trò của văn nghệ đối với đời sống tinh thần và nghệ thuật lập luận thuyết phục."
  },
  "26": {
    "title": "Văn bản thông tin & văn bản đa phương thức (GDPT 2018)",
    "stageId": 3,
    "category": "theory",
    "desc": "Đặc trưng văn bản thông tin, vai trò sa-pô, đề mục, phương tiện phi ngôn ngữ và cách đọc hiểu thông tin khách quan."
  },
  "27": {
    "title": "Kiểm tra Giữa kì II: Thơ Kháng Chiến, Kịch & Văn Nghị Luận",
    "stageId": 3,
    "category": "exam",
    "desc": "Tổng hợp đọc hiểu thơ kháng chiến, yếu tố kịch, nghị luận xã hội - văn học và văn bản thông tin."
  },
  "28": {
    "title": "Thực hành Tiếng Việt: Biện pháp tu từ & cách dùng từ nghệ thuật",
    "stageId": 4,
    "category": "application",
    "desc": "Nhận diện và phân tích hiệu quả nghệ thuật của ẩn dụ, hoán dụ, so sánh, nhân hóa, điệp ngữ, liệt kê, nói giảm nói tránh, chơi chữ."
  },
  "29": {
    "title": "Thực hành Tiếng Việt: Điển tích, điển cố & từ Hán Việt",
    "stageId": 4,
    "category": "theory",
    "desc": "Khái niệm, tác dụng của điển tích, điển cố; phân biệt từ đồng âm, đồng nghĩa, trái nghĩa và yếu tố Hán Việt thường gặp."
  },
  "30": {
    "title": "Thực hành Tiếng Việt: Cách dẫn trực tiếp, gián tiếp & thành phần biệt lập",
    "stageId": 4,
    "category": "application",
    "desc": "Quy tắc trích dẫn lời nói, ý nghĩ; nhận diện thành phần tình thái, cảm thán, gọi - đáp và phụ chú trong câu."
  },
  "31": {
    "title": "Thực hành Tiếng Việt: Câu rút gọn, câu đặc biệt & biến đổi cấu trúc câu",
    "stageId": 4,
    "category": "application",
    "desc": "Phân biệt câu rút gọn và câu đặc biệt, câu đơn và câu ghép, nghĩa tường minh và hàm ý, phương châm hội thoại."
  },
  "32": {
    "title": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ",
    "stageId": 4,
    "category": "advanced",
    "desc": "Cấu trúc đoạn văn diễn dịch, quy nạp, phối hợp; dung lượng, luận điểm trọng tâm, dẫn chứng thực tế và bài học nhận thức."
  },
  "33": {
    "title": "Kỹ năng viết bài văn nghị luận văn học & phân tích tác phẩm",
    "stageId": 4,
    "category": "advanced",
    "desc": "Cách lập dàn ý, mở bài, phân tích nội dung - nghệ thuật, liên hệ mở rộng và kết bài ấn tượng cho bài văn NLVH."
  },
  "34": {
    "title": "Luyện đề tuyển sinh vào lớp 10: Đọc hiểu & Tiếng Việt",
    "stageId": 4,
    "category": "exam",
    "desc": "Rèn kỹ năng trả lời câu hỏi đọc hiểu theo mức độ nhận biết, thông hiểu, vận dụng và xử lí câu hỏi Tiếng Việt trong đề thi vào 10."
  },
  "35": {
    "title": "Đề thi tổng hợp tuyển sinh vào lớp 10 môn Ngữ văn",
    "stageId": 4,
    "category": "exam",
    "desc": "Tổng ôn toàn diện truyện trung đại, thơ hiện đại, truyện ngắn, nghị luận, văn bản thông tin và thực hành Tiếng Việt lớp 9."
  }
};

export const QUESTION_BANK_LIT9 = [
  {
    "id": "L9_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Cốt truyện & nhân vật Vũ Nương",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác phẩm \"Chuyện người con gái Nam Xương\" được sáng tác bởi tác giả nào và trích từ tập truyện nào?",
    "options": [
      "Ngô gia văn phái, trích từ \"Hoàng Lê nhất thống chí\"",
      "Nguyễn Du, trích từ \"Thanh Hiên thi tập\"",
      "Nguyễn Đình Chiểu, trích từ \"Lục Vân Tiên\"",
      "Nguyễn Dữ, trích từ \"Truyền kì mạn lục\""
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại tên \"áng thiên cổ kì bút\" thế kỉ XVI.",
    "explanation": "\"Chuyện người con gái Nam Xương\" (Nam Xương nữ tử truyện) là thiên truyện thứ 16 trong 20 truyện của tập \"Truyền kì mạn lục\" do Nguyễn Dữ viết bằng chữ Hán vào thế kỉ XVI."
  },
  {
    "id": "L9_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Cốt truyện & nhân vật Vũ Nương",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong \"Chuyện người con gái Nam Xương\", tên thật của nhân vật Vũ Nương là gì?",
    "options": [
      "Vũ Thị Minh Nguyệt",
      "Vũ Thị Kim Liên",
      "Vũ Thị Thiết",
      "Vũ Thị Phương Lan"
    ],
    "correctIndex": 2,
    "hint": "Nhớ ngay câu mở đầu giới thiệu quê quán và tên nàng.",
    "explanation": "Mở đầu tác phẩm, Nguyễn Dữ giới thiệu: \"Vũ Thị Thiết, người con gái quê ở Nam Xương, tính đã thùy mị, nết na, lại thêm tư dung tốt đẹp\"."
  },
  {
    "id": "L9_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Cốt truyện & nhân vật Vũ Nương",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao Trương Sinh có thể cưới được Vũ Nương làm vợ?",
    "options": [
      "Vì hai người từng hẹn ước từ thuở nhỏ ở làng Nam Xương",
      "Vì nhà Trương Sinh giàu có, xin với mẹ đem trăm lạng vàng cưới nàng",
      "Vì Trương Sinh đỗ đạt cao, được triều đình ban hôn",
      "Vì Trương Sinh cứu gia đình Vũ Nương khỏi cơn nguy khốn"
    ],
    "correctIndex": 1,
    "hint": "Gắn với hoàn cảnh xuất thân \"ít học nhưng nhà giàu\" của Trương Sinh.",
    "explanation": "Vì mến dung hạnh của Vũ Nương nên Trương Sinh xin với mẹ đem trăm lạng vàng cưới nàng làm vợ; chi tiết này dự báo cuộc hôn nhân có sự chênh lệch về phẩm chất và học thức."
  },
  {
    "id": "L9_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Cốt truyện & nhân vật Vũ Nương",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi tiễn Trương Sinh đi lính, lời dặn dò của Vũ Nương thể hiện rõ nhất nét đẹp nào trong tính cách của nàng?",
    "options": [
      "Sự lạnh lùng, dửng dưng trước cảnh biệt li vợ chồng",
      "Sự dịu dàng, biết điều, chỉ mong chồng bình an trở về mà không ham công danh phú quý",
      "Sự oán trách triều đình đẩy gia đình vào cảnh chia lìa",
      "Sự kiêu hãnh, mong chồng sớm lập công lớn để nở mày nở mặt"
    ],
    "correctIndex": 1,
    "hint": "Nhớ câu nói: \"Chàng đi chuyến này, thiếp chẳng dám mong đeo được ấn phong hầu...\".",
    "explanation": "Lời tiễn biệt chân thành (\"chỉ xin ngày về mang theo được hai chữ bình yên, thế là đủ rồi\") khắc họa vẻ đẹp của người vợ thủy chung, sâu sắc, xem trọng tình nghĩa gia đình hơn hư danh."
  },
  {
    "id": "L9_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Cốt truyện & nhân vật Vũ Nương",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính cách nổi bật nào của Trương Sinh được tác giả giới thiệu ngay từ đầu truyện và trở thành mầm mống gây ra bi kịch?",
    "options": [
      "Tính ham chơi, bỏ bê việc nhà và con cái",
      "Tính đa nghi, đối với vợ phòng ngừa quá sức",
      "Tính tham lam, chỉ coi trọng tiền tài địa vị",
      "Tính nhu nhược, dễ bị mẹ ruột xúi giục"
    ],
    "correctIndex": 1,
    "hint": "Đây là tính xấu trực tiếp khiến chàng tin ngay lời con trẻ.",
    "explanation": "Nguyễn Dữ viết Trương Sinh \"có tính đa nghi, đối với vợ phòng ngừa quá sức\". Chính thói đa nghi cùng sự gia trưởng, ít học khiến chàng mù quáng đẩy vợ vào chỗ chết."
  },
  {
    "id": "L9_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Cốt truyện & nhân vật Vũ Nương",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong ba năm Trương Sinh đi lính, Vũ Nương đã làm tròn những bổn phận nào ở nhà?",
    "options": [
      "Rời bỏ quê hương lên kinh thành buôn bán để tích cóp tiền chờ chồng",
      "Một mình nuôi con thơ, tận tâm chăm sóc và lo ma chay chu tất cho mẹ chồng khi bà mất",
      "Gửi con cho hàng xóm để đi tìm chồng ngoài chiến trận",
      "Tái giá để nương tựa vì tưởng chồng đã tử trận"
    ],
    "correctIndex": 1,
    "hint": "Xem lại lời mẹ chồng trăng trối trước khi mất.",
    "explanation": "Vũ Nương vừa là người mẹ hiền hết lòng nuôi bé Đản, vừa là người con dâu hiếu thảo thuốc thang lễ bái cho mẹ chồng và lo tang lễ \"như với cha mẹ đẻ\"."
  },
  {
    "id": "L9_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Cốt truyện & nhân vật Vũ Nương",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự kiện nào trực tiếp châm ngòi cho cơn ghen tuông và sự nghi oan của Trương Sinh đối với Vũ Nương?",
    "options": [
      "Lời nói ngây thơ của bé Đản: \"Ồ! Thế ra ông cũng là cha tôi ư?\" và câu chuyện về người cha hay đến ban đêm",
      "Tin đồn Vũ Nương thường lén gặp gỡ Phan Lang ngoài bến Hoàng Giang",
      "Một bức thư nặc danh của hàng xóm gửi cho Trương Sinh",
      "Chiếc khăn tay của một người đàn ông lạ rơi trong phòng Vũ Nương"
    ],
    "correctIndex": 0,
    "hint": "Nhớ cảnh Trương Sinh bế bé Đản ra thăm mộ mẹ.",
    "explanation": "Khi bế con ra mộ mẹ, bé Đản nói với Trương Sinh rằng trước đây có một người đàn ông \"đêm nào cũng đến, mẹ Đản đi cũng đi, mẹ Đản ngồi cũng ngồi, nhưng chẳng bao giờ bế Đản cả\". Do tính đa nghi, chàng lập tức nghi vợ thất tiết."
  },
  {
    "id": "L9_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Cốt truyện & nhân vật Vũ Nương",
    "category": "application",
    "difficulty": "medium",
    "question": "Thái độ của Vũ Nương khi bị chồng vu oan thất tiết diễn biến theo trình tự nào?",
    "options": [
      "Im lặng chịu đựng suốt đời không nói một lời thanh minh",
      "Lập tức nhờ quan huyện xét xử và trừng trị Trương Sinh",
      "Nổi giận mắng nhiếc Trương Sinh và bỏ về nhà cha mẹ đẻ",
      "Phân trần nhẹ nhàng mong chồng nghĩ lại, rồi đau đớn thất vọng, cuối cùng tuyệt vọng tìm đến cái chết để minh oan"
    ],
    "correctIndex": 3,
    "hint": "Theo dõi ba lần đối thoại và lời thề của nàng bên bến Hoàng Giang.",
    "explanation": "Vũ Nương trước hết hết lời phân trần để giữ gìn hạnh phúc (\"thiếp vốn con kẻ khó...\"), sau đó bất lực khi chồng cố chấp, cuối cùng nàng tắm gội sạch sẽ ra bến Hoàng Giang ngửa mặt than trời rồi gieo mình xuống sông giữ tròn tiết hạnh."
  },
  {
    "id": "L9_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Cốt truyện & nhân vật Vũ Nương",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trước khi trẫm mình xuống sông Hoàng Giang, lời khấn của Vũ Nương thể hiện khát vọng gì?",
    "options": [
      "Nguyền rủa gia đình Trương Sinh phải chịu cảnh tan cửa nát nhà",
      "Oán trách bé Đản đã vô tình nói ra sự thật về cái bóng",
      "Cầu mong được trở thành tiên nữ sống bất tử nơi cung nước",
      "Khẳng định tấm lòng trong sạch, thủy chung và gửi gắm nỗi oan cho thần linh chứng giám"
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu thề: \"Nếu giữ trọn tấm lòng tiết nghĩa, vào nước xin làm ngọc Mị Nương...\".",
    "explanation": "Lời thề của Vũ Nương không có sự thù hận chồng mà chỉ đau đáu mong minh oan: nếu đoan trang giữ tiết thì hóa ngọc Mị Nương, cỏ Ngu mĩ; nếu lòng chim dạ cá thì chịu làm mồi cho cá tôm, diều quạ."
  },
  {
    "id": "L9_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Cốt truyện & nhân vật Vũ Nương",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Xét về nguồn gốc cốt truyện, Nguyễn Dữ đã sáng tạo \"Chuyện người con gái Nam Xương\" từ tích truyện dân gian nào?",
    "options": [
      "Truyện cổ tích \"Tấm Cám\"",
      "Truyền thuyết \"Trọng Thủy - Mị Châu\"",
      "Truyện cổ tích \"Vợ chàng Trương\"",
      "Truyện cổ tích \"Sự tích trầu cau\""
    ],
    "correctIndex": 2,
    "hint": "Tên truyện dân gian gắn với người chồng họ Trương.",
    "explanation": "Nguyễn Dữ dựa vào truyện cổ dân gian \"Vợ chàng Trương\" nhưng sắp xếp lại tình tiết, gia tăng miêu tả tâm lí nhân vật và bổ sung phần kì ảo ở cuối truyện để nâng tầm tư tưởng nhân đạo."
  },
  {
    "id": "L9_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Nghệ thuật kì ảo & giá trị nhân đạo",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chi tiết nào vừa là nút thắt gây nên bi kịch nghi oan, vừa là chìa khóa mở nút giải oan cho Vũ Nương?",
    "options": [
      "Chi tiết ngôi mộ của mẹ Trương Sinh",
      "Chi tiết cái bóng trên tường",
      "Chi tiết trăm lạng vàng cưới vợ",
      "Chi tiết chiếc hoa vàng của Vũ Nương"
    ],
    "correctIndex": 1,
    "hint": "Đây là hình ảnh Vũ Nương chỉ vào để dỗ con thơ.",
    "explanation": "Chiếc bóng là chi tiết nghệ thuật đặc sắc nhất của truyện: nó đẩy mâu thuẫn lên đỉnh điểm khi bé Đản hiểu lầm đó là cha mình, đồng thời tháo gỡ toàn bộ oan khuất khi bé chỉ bóng Trương Sinh trên vách lúc đêm về."
  },
  {
    "id": "L9_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Nghệ thuật kì ảo & giá trị nhân đạo",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân vật nào là cầu nối giúp Vũ Nương gửi lời nhắn và chiếc hoa vàng cho Trương Sinh ở phần cuối truyện?",
    "options": [
      "Trương Sinh",
      "Mẹ Trương Sinh",
      "Thần sông Hoàng Giang",
      "Phan Lang"
    ],
    "correctIndex": 3,
    "hint": "Người cùng làng với Vũ Nương từng thả rùa xanh mai lục.",
    "explanation": "Phan Lang vốn người cùng làng, nhờ từng cứu Linh Phi (vợ vua biển Nam Hải) nên khi chết đuối được cứu sống, gặp Vũ Nương dưới thủy cung và mang chiếc hoa vàng cùng lời nhắn về cho Trương Sinh."
  },
  {
    "id": "L9_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Nghệ thuật kì ảo & giá trị nhân đạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Lí do sâu xa nào khiến Vũ Nương không thể trở về đoàn tụ vĩnh viễn cùng Trương Sinh và bé Đản sau khi đã được giải oan?",
    "options": [
      "Nàng đã thuộc về cõi khác và hạnh phúc trần gian bị rạn vỡ không thể hàn gắn nguyên vẹn như xưa",
      "Bé Đản từ chối nhận lại người mẹ đã mất tích nhiều năm",
      "Linh Phi không cho phép Vũ Nương gặp lại chồng cũ",
      "Trương Sinh đã cưới người vợ khác nên nàng xấu hổ không về"
    ],
    "correctIndex": 0,
    "hint": "Nhớ câu nói: \"Thiếp cảm ơn đức của Linh Phi, đã thề sống chết cũng không bỏ\".",
    "explanation": "Vũ Nương hiện về trên sông trong kiệu hoa rồi lại tan biến mang ý nghĩa kép: vừa trân trọng ân nghĩa với Linh Phi, vừa là lời cảnh tỉnh đau xót rằng niềm tin và hạnh phúc đã tan vỡ thì dù có giải oan vẫn để lại bi kịch vĩnh viễn."
  },
  {
    "id": "L9_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Nghệ thuật kì ảo & giá trị nhân đạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Việc sử dụng yếu tố kì ảo (thủy cung của Linh Phi, cảnh Vũ Nương hiện về trên sông Hoàng Giang) có tác dụng nghệ thuật gì?",
    "options": [
      "Chứng minh cuộc sống dưới thủy cung hoàn toàn có thật trong lịch sử phong kiến",
      "Tạo kết thúc vừa có hậu phần nào vừa giữ tính bi kịch, thể hiện ước mơ công lí của nhân dân và làm câu chuyện thêm lung linh hấp dẫn",
      "Biến câu chuyện thành một bài văn nghị luận về chế độ khoa cử",
      "Xóa bỏ hoàn toàn nỗi đau và lỗi lầm của Trương Sinh trong quá khứ"
    ],
    "correctIndex": 1,
    "hint": "Kết hợp giữa \"truyền kì\" và hiện thực đời sống.",
    "explanation": "Yếu tố kì ảo giúp Vũ Nương được minh oan, được đền đáp xứng đáng (\"ở hiền gặp lành\"), đồng thời giữ nguyên nỗi xót xa vì nàng mãi mãi không thể quay về đời thực, làm tăng sức tố cáo hiện thực."
  },
  {
    "id": "L9_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Nghệ thuật kì ảo & giá trị nhân đạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Nguyên nhân trực tiếp dẫn đến cái chết oan nghiệt của Vũ Nương là gì?",
    "options": [
      "Chế độ trọng nam khinh nữ của xã hội phong kiến",
      "Sự đa nghi, hồ đồ của Trương Sinh và lời nói ngây thơ của bé Đản",
      "Bệnh nặng của mẹ chồng khiến gia đình rơi vào khánh kiệt",
      "Chiến tranh phi nghĩa khiến Trương Sinh phải đi lính xa nhà"
    ],
    "correctIndex": 1,
    "hint": "Phân biệt giữa nguyên nhân trực tiếp và nguyên nhân sâu xa.",
    "explanation": "Nguyên nhân trực tiếp là sự ghen tuông mù quáng, độc đoán của Trương Sinh cộng thêm lời nói vô tình của bé Đản; còn lễ giáo phong kiến và chiến tranh là những nguyên nhân sâu xa."
  },
  {
    "id": "L9_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Nghệ thuật kì ảo & giá trị nhân đạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Nguyên nhân sâu xa mang tính xã hội dẫn đến bi kịch của người phụ nữ như Vũ Nương trong truyện là gì?",
    "options": [
      "Quy định cấm phụ nữ tái giá khi chồng đi lính",
      "Sự thiếu hiểu biết của dân làng Nam Xương về đạo lí vợ chồng",
      "Nền kinh tế nông nghiệp lạc hậu khiến đời sống thiếu thốn",
      "Chế độ phong kiến nam quyền bất công cùng cuộc chiến tranh phi nghĩa gây chia lìa gia đình"
    ],
    "correctIndex": 3,
    "hint": "Gắn với giá trị hiện thực và tố cáo xã hội của tác phẩm.",
    "explanation": "Xã hội phong kiến đặt người đàn ông ở vị thế độc tôn (chồng có quyền nghi ngờ, đuổi vợ mà không cần bằng chứng), kết hợp chiến tranh phi nghĩa đẩy gia đình ly tán, làm nên bi kịch mang tính thời đại."
  },
  {
    "id": "L9_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Nghệ thuật kì ảo & giá trị nhân đạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn văn miêu tả Vũ Nương hiện về trên sông với \"xe ngựa, cờ tán, võng lọng rực rỡ đầy sông\" gợi cảm xúc gì nơi người đọc?",
    "options": [
      "Hả hê vì Trương Sinh cuối cùng đã mất hết tài sản",
      "Tức giận vì Vũ Nương từ chối tha thứ cho bé Đản",
      "Bàng quan vì đó chỉ là giấc mộng hoang đường của Phan Lang",
      "Vừa vui mừng vì nàng được minh oan, vừa ngậm ngùi xót xa khi nàng vẫn mãi xa cách nhân gian"
    ],
    "correctIndex": 3,
    "hint": "Phân tích dư vị bi - hùng, thực - ảo ở phần kết.",
    "explanation": "Cảnh hiện về lộng lẫy nhưng chốc lát rồi biến mất cho thấy Nguyễn Dữ không tô hồng thực tại: người tốt được giải oan ở cõi tiên, nhưng trên cõi trần hạnh phúc vẫn mãi dở dang."
  },
  {
    "id": "L9_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Nghệ thuật kì ảo & giá trị nhân đạo",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi Nguyễn Dữ để Trương Sinh lập đàn giải oan bên bến Hoàng Giang suốt ba ngày đêm, chi tiết này phản ánh thái độ nào của tác giả?",
    "options": [
      "Cho thấy Trương Sinh hoàn toàn không hiểu vì sao vợ mình tự tử",
      "Tán dương quyền uy tuyệt đối của người chồng trong lễ giáo xưa",
      "Khẳng định rằng chỉ cần lập đàn cúng bái là xóa bỏ được mọi lỗi lầm đạo đức",
      "Nhận ra sự hối hận muộn màng của Trương Sinh và nhấn mạnh bài học về niềm tin trong gia đình"
    ],
    "correctIndex": 3,
    "hint": "Sự ân hận của Trương Sinh đến sau khi mọi chuyện đã không thể cứu vãn.",
    "explanation": "Việc lập đàn giải oan ba ngày đêm cho thấy sự tỉnh ngộ và sám hối chân thành của Trương Sinh, song cũng làm nổi bật bi kịch \"cái giá quá đắt\" của thói đa nghi thiếu lắng nghe."
  },
  {
    "id": "L9_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Nghệ thuật kì ảo & giá trị nhân đạo",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lời Vũ Nương dặn Phan Lang: \"Nhờ nói hộ với chàng Trương, nếu còn nhớ chút tình xưa nghĩa cũ, xin lập một đàn giải oan ở bến sông...\" cho thấy phẩm chất nào của nàng?",
    "options": [
      "Sự ham muốn nghi lễ linh đình sau khi đã qua đời",
      "Sự phụ thuộc hoàn toàn vào ý kiến phán xét của hàng xóm",
      "Sự cay nghiệt muốn Trương Sinh phải tốn kém tiền của",
      "Lòng vị tha và khát khao mãnh liệt được bảo vệ danh dự, tiết hạnh trong sạch"
    ],
    "correctIndex": 3,
    "hint": "Nàng vẫn gọi chồng bằng thái độ trân trọng \"nếu còn nhớ chút tình xưa nghĩa cũ\".",
    "explanation": "Dù đã chết oan, Vũ Nương không oán thù mà vẫn bao dung, chỉ thiết tha muốn được rửa sạch nỗi oan ức và giữ trọn phẩm giá của người phụ nữ."
  },
  {
    "id": "L9_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Chuyện người con gái Nam Xương - Nghệ thuật kì ảo & giá trị nhân đạo",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giá trị nhân đạo sâu sắc của \"Chuyện người con gái Nam Xương\" thể hiện tập trung nhất ở phương diện nào?",
    "options": [
      "Ca ngợi phép thuật thần tiên có thể thay đổi mọi quy luật của tự nhiên",
      "Ngợi ca vẻ đẹp phẩm hạnh của người phụ nữ, thương cảm sâu sắc trước bi kịch oan khuất và lên án chế độ nam quyền, chiến tranh phi nghĩa",
      "Phê phán những người lính trốn tránh nghĩa vụ ra trận bảo vệ triều đình",
      "Đề cao công danh khoa cử và lối sống ẩn dật nơi rừng núi của tầng lớp trí thức"
    ],
    "correctIndex": 1,
    "hint": "Tổng hợp ba khía cạnh của chủ nghĩa nhân đạo trong truyện trung đại.",
    "explanation": "Tác phẩm tỏa sáng giá trị nhân đạo qua việc trân trọng vẻ đẹp thủy chung, hiếu hạnh của Vũ Nương, xót thương số phận bọt bèo của người phụ nữ và khát vọng giải oan, bênh vực lẽ phải."
  },
  {
    "id": "L9_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Tác giả Nguyễn Du, bố cục & ngôn ngữ nghệ thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyễn Du (1765 - 1820) quê cha ở đâu và có tên chữ, tên hiệu là gì?",
    "options": [
      "Quê ở Nam Định; tên chữ Ức Trai, hiệu Bình Nguyên",
      "Quê ở Gia Định; tên chữ Mạnh Trọng, hiệu Đồ Chiểu",
      "Quê ở Hải Dương; tên chữ Dữ, hiệu Tùng Niên",
      "Quê ở Hà Tĩnh (làng Tiên Điền, huyện Nghi Xuân); tên chữ Tố Như, hiệu Thanh Hiên"
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu thơ Tố Hữu: \"Tiếng thơ ai động đất trời / Nghe như non nước vọng lời nghìn thu\".",
    "explanation": "Nguyễn Du (1765 - 1820), tên chữ Tố Như, hiệu Thanh Hiên, quê làng Tiên Điền, huyện Nghi Xuân, tỉnh Hà Tĩnh; ông được UNESCO vinh danh là Danh nhân văn hóa thế giới."
  },
  {
    "id": "L9_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Tác giả Nguyễn Du, bố cục & ngôn ngữ nghệ thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "\"Truyện Kiều\" của Nguyễn Du gồm bao nhiêu câu thơ lục bát và tên chữ Hán gốc là gì?",
    "options": [
      "3540 câu thơ song thất lục bát; tên là \"Chinh phụ ngâm\"",
      "1640 câu thơ lục bát; tên là \"Nhị độ mai\"",
      "2082 câu thơ lục bát; tên là \"Lục Vân Tiên\"",
      "3254 câu thơ lục bát; tên là \"Đoạn trường tân thanh\""
    ],
    "correctIndex": 3,
    "hint": "\"Đoạn trường tân thanh\" nghĩa là tiếng kêu mới đứt ruột.",
    "explanation": "Nguyễn Du sáng tác \"Truyện Kiều\" bằng chữ Nôm với 3254 câu thơ lục bát, nhan đề ban đầu là \"Đoạn trường tân thanh\", được xem là kiệt tác đỉnh cao của văn học trung đại Việt Nam."
  },
  {
    "id": "L9_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Tác giả Nguyễn Du, bố cục & ngôn ngữ nghệ thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyễn Du đã dựa vào cốt truyện của tác phẩm Trung Quốc nào để sáng tác nên \"Truyện Kiều\"?",
    "options": [
      "Tiểu thuyết \"Tây du kí\" của Ngô Thừa Ân",
      "Tiểu thuyết \"Hồng lâu mộng\" của Tào Tuyết Cần",
      "Tiểu thuyết \"Kim Vân Kiều truyện\" của Thanh Tâm Tài Nhân",
      "Tiểu thuyết \"Tam quốc diễn nghĩa\" của La Quán Trung"
    ],
    "correctIndex": 2,
    "hint": "Tác giả đời Thanh mang bút hiệu Thanh Tâm Tài Nhân.",
    "explanation": "Nguyễn Du mượn cốt truyện \"Kim Vân Kiều truyện\" của Thanh Tâm Tài Nhân nhưng đã sáng tạo lại hoàn toàn về ngôn ngữ lục bát dân tộc, nghệ thuật khắc họa tâm lí và chiều sâu nhân đạo."
  },
  {
    "id": "L9_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Tác giả Nguyễn Du, bố cục & ngôn ngữ nghệ thuật",
    "category": "theory",
    "difficulty": "medium",
    "question": "Bố cục ba phần của \"Truyện Kiều\" lần lượt là:",
    "options": [
      "Gặp gỡ và đính ước – Gia biến và lưu lạc – Đoàn tụ",
      "Tuổi thơ êm đềm – Chiến trận gian khổ – Khải hoàn",
      "Mở đầu – Kết thúc – Ngoại truyện",
      "Xuất gia – Hành đạo – Thành tiên"
    ],
    "correctIndex": 0,
    "hint": "Gồm 15 năm lưu lạc nằm ở phần giữa của tác phẩm.",
    "explanation": "Bố cục \"Truyện Kiều\" gồm 3 phần: (1) Gặp gỡ và đính ước (Kiều gặp Kim Trọng), (2) Gia biến và lưu lạc (mười lăm năm truân chuyên), (3) Đoàn tụ (gia đình trùng phùng)."
  },
  {
    "id": "L9_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Tác giả Nguyễn Du, bố cục & ngôn ngữ nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong \"Truyện Kiều\", giá trị hiện thực nổi bật nhất được thể hiện qua việc nhà thơ phơi bày điều gì?",
    "options": [
      "Sự phát triển của nền thương nghiệp đường biển Đại Việt",
      "Thành tựu khoa học kĩ thuật và kiến trúc kinh thành xưa",
      "Bộ mặt tàn bạo, bất công của xã hội phong kiến suy tàn và sức mạnh tha hóa của đồng tiền",
      "Vẻ đẹp huy hoàng của triều đình nhà Lê thời cực thịnh"
    ],
    "correctIndex": 2,
    "hint": "Nhớ câu thơ: \"Trong tay đã sẵn đồng tiền / Dầu lòng đổi trắng thay đen khó gì\".",
    "explanation": "Nguyễn Du tố cáo sâu sắc thế lực đồng tiền và bọn quan lại, tú bà, ma cô chà đạp lên nhân phẩm con người, đặc biệt là thân phận người phụ nữ tài sắc."
  },
  {
    "id": "L9_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Tác giả Nguyễn Du, bố cục & ngôn ngữ nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao nói \"Truyện Kiều\" đạt đến đỉnh cao của nghệ thuật \"tả cảnh ngụ tình\"?",
    "options": [
      "Mọi cảnh thiên nhiên đều được chép nguyên văn từ sử sách",
      "Cảnh vật thiên nhiên không chỉ được miêu tả khách quan mà còn thấm đẫm tâm trạng buồn vui của nhân vật",
      "Cảnh vật luôn giữ nguyên một màu sắc u ám ở mọi đoạn thơ",
      "Nhà thơ chỉ miêu tả thiên nhiên thuần túy mà không để nhân vật xuất hiện"
    ],
    "correctIndex": 1,
    "hint": "Gắn với câu: \"Người buồn cảnh có vui đâu bao giờ\".",
    "explanation": "Nguyễn Du hòa quyện cảnh và tình đến mức cảnh sắc bên ngoài biến thành tấm gương phản chiếu nỗi lòng bên trong nhân vật (ví dụ cảnh lầu Ngưng Bích, cảnh chia tay Kim Trọng)."
  },
  {
    "id": "L9_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Tác giả Nguyễn Du, bố cục & ngôn ngữ nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Những nhân vật nào sau đây trong \"Truyện Kiều\" đại diện cho thế lực phản diện, tàn ác, chà đạp lên cuộc đời Thúy Kiều?",
    "options": [
      "Mã Giám Sinh, Tú Bà, Sở Khanh, Bạc Bà, Hồ Tôn Hiến",
      "Kim Trọng, Từ Hải, Thúy Vân, Vương Quan",
      "Thúy Vân, Kim Trọng, Sư Giác Duyên, Vương Quan",
      "Vương Ông, Thúy Kiều, Đạm Tiên, Sư Giác Duyên"
    ],
    "correctIndex": 0,
    "hint": "Phân biệt tuyến nhân vật chính diện và phản diện.",
    "explanation": "Mã Giám Sinh buôn thịt bán người, Tú Bà chủ lầu xanh, Sở Khanh lừa gạt, Bạc Bà phản trắc và Hồ Tôn Hiến gian xảo là những gương mặt đại diện cho xã hội bất công chà đạp lên Kiều."
  },
  {
    "id": "L9_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Tác giả Nguyễn Du, bố cục & ngôn ngữ nghệ thuật",
    "category": "application",
    "difficulty": "hard",
    "question": "Nhân vật Từ Hải trong \"Truyện Kiều\" tượng trưng cho khát vọng nào của Nguyễn Du?",
    "options": [
      "Khát vọng tự do, công lí và hình mẫu người anh hùng \"đội trời đạp đất\" đứng lên trừng trị cái ác",
      "Khát vọng làm quan lớn trong triều đình phong kiến",
      "Khát vọng giàu sang phú quý bằng con đường buôn bán",
      "Khát vọng ẩn dật chốn thiền môn để tránh xa trần thế"
    ],
    "correctIndex": 0,
    "hint": "Nhớ câu thơ: \"Râu hùm hàm én mày ngài / Vai năm tấc rộng thân mười thước cao\".",
    "explanation": "Từ Hải là hiện thân của giấc mơ công lí: hiên ngang, trọng tài sắc, sẵn sàng mở phiên tòa \"ân đền oán trả\" để bảo vệ những số phận oan khiên như Thúy Kiều."
  },
  {
    "id": "L9_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Tác giả Nguyễn Du, bố cục & ngôn ngữ nghệ thuật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm khác biệt quan trọng nhất giữa nghệ thuật xây dựng nhân vật của Nguyễn Du so với truyện thơ Nôm dân gian là gì?",
    "options": [
      "Chia nhân vật thành hai kiểu đơn giản: tuyệt đối tốt và tuyệt đối xấu",
      "Chỉ kể lại hành động bên ngoài của nhân vật mà không quan tâm tâm trạng",
      "Đi sâu miêu tả diễn biến nội tâm tinh tế, phức tạp qua độc thoại nội tâm và ngôn ngữ nửa trực tiếp",
      "Hoàn toàn không sử dụng yếu tố miêu tả thiên nhiên"
    ],
    "correctIndex": 2,
    "hint": "Lưu ý cách Nguyễn Du khắc họa giằng xé tâm lí của Kiều lúc bán mình chuộc cha hay ở lầu Ngưng Bích.",
    "explanation": "Nguyễn Du vượt lên lối kể sự kiện đơn thuần để khám phá chiều sâu thế giới nội tâm nhân vật bằng độc thoại nội tâm, tả cảnh ngụ tình và cách chọn từ ngữ giàu sức biểu cảm."
  },
  {
    "id": "L9_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Tác giả Nguyễn Du, bố cục & ngôn ngữ nghệ thuật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai câu thơ đầu \"Truyện Kiều\": \"Trăm năm trong cõi người ta / Chữ tài chữ mệnh khéo là ghét nhau\" đặt ra quy luật nghiệt ngã nào?",
    "options": [
      "Quy luật sinh tử tuần hoàn của vũ trụ và bốn mùa",
      "Quy luật \"tài mệnh tương đố\" – người có tài sắc thường phải chịu nhiều truân chuyên trong xã hội cũ",
      "Quy luật \"ở hiền gặp lành\" – người tốt luôn sống bình an sung sướng",
      "Quy luật thịnh suy của các triều đại phong kiến phương Bắc"
    ],
    "correctIndex": 1,
    "hint": "Phân tích mối quan hệ đối lập giữa hai chữ \"tài\" và \"mệnh\".",
    "explanation": "Cảm hứng \"tài mệnh tương đố\" và \"hồng nhan bạc mệnh\" là sợi chỉ đỏ xuyên suốt \"Truyện Kiều\", thể hiện niềm xót thương sâu xa của Nguyễn Du trước những số phận tài hoa nhưng bất hạnh."
  },
  {
    "id": "L9_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Chị em Thúy Kiều & Kiều ở lầu Ngưng Bích",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong đoạn trích \"Chị em Thúy Kiều\", bút pháp nghệ thuật chủ đạo được Nguyễn Du sử dụng để khắc họa chân dung hai chị em là gì?",
    "options": [
      "Bút pháp kể chuyện trinh thám, tạo tình huống gay cấn",
      "Bút pháp ước lệ tượng trưng, lấy vẻ đẹp thiên nhiên để gợi tả vẻ đẹp con người",
      "Bút pháp hiện thực phê phán, miêu tả chi tiết ngoại hình có khuyết điểm",
      "Bút pháp châm biếm trào phúng, phóng đại đường nét gây cười"
    ],
    "correctIndex": 1,
    "hint": "Các hình ảnh \"thu thủy\", \"xuân sơn\", \"hoa cười ngọc thốt\" mang tính khuôn mẫu thẩm mĩ trung đại.",
    "explanation": "Nguyễn Du dùng bút pháp ước lệ tượng trưng: mượn vẻ đẹp của trăng, hoa, mây, tuyết, nước mùa thu, núi mùa xuân để gợi tả vẻ đẹp đoan trang của Thúy Vân và sắc sảo, tài tình của Thúy Kiều."
  },
  {
    "id": "L9_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Chị em Thúy Kiều & Kiều ở lầu Ngưng Bích",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai câu thơ: \"Vân xem trang trọng khác vời / Khuôn trăng đầy đặn nét ngài nở nang\" miêu tả vẻ đẹp của Thúy Vân mang dự báo số phận như thế nào?",
    "options": [
      "Vẻ đẹp phúc hậu, hài hòa, dự báo cuộc đời bình lặng, êm đềm, may mắn",
      "Vẻ đẹp yếu ớt, sầu muộn, dự báo số phận ngắn ngủi",
      "Vẻ đẹp sắc sảo khiến thiên nhiên ghen ghét, dự báo cuộc đời sóng gió",
      "Vẻ đẹp mạnh mẽ, oai phong của bậc tướng lĩnh"
    ],
    "correctIndex": 0,
    "hint": "Chú ý chi tiết \"mây thua nước tóc, tuyết nhường màu da\".",
    "explanation": "Thiên nhiên \"thua\", \"nhường\" trước vẻ đẹp phúc hậu của Thúy Vân, báo hiệu một cuộc đời suôn sẻ, yên bình, không gặp trắc trở lớn."
  },
  {
    "id": "L9_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Chị em Thúy Kiều & Kiều ở lầu Ngưng Bích",
    "category": "application",
    "difficulty": "medium",
    "question": "Bút pháp \"đòn bẩy\" trong đoạn trích \"Chị em Thúy Kiều\" được Nguyễn Du vận dụng như thế nào?",
    "options": [
      "Chỉ tập trung nói về tài cầm kì thi họa mà không tả ngoại hình",
      "Miêu tả Thúy Kiều trước rồi hạ thấp vẻ đẹp của Thúy Vân",
      "Miêu tả Thúy Vân trước làm nền nổi bật vẻ đẹp \"một phần\" của Vân để tôn lên vẻ đẹp \"càng sắc sảo mặn mà\" vượt trội của Kiều",
      "So sánh hai chị em với nhân vật Đạm Tiên ở cuối đoạn"
    ],
    "correctIndex": 2,
    "hint": "Xem số câu thơ dành cho Vân (4 câu) và dành cho Kiều (12 câu).",
    "explanation": "Nguyễn Du tả Vân trước (4 câu) như một chuẩn mực tuyệt mĩ, sau đó mở ra chân dung Kiều (12 câu) với cả tài lẫn sắc, qua đó tạo hiệu quả \"đòn bẩy\" tôn vinh tuyệt đối vẻ đẹp của Thúy Kiều."
  },
  {
    "id": "L9_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Chị em Thúy Kiều & Kiều ở lầu Ngưng Bích",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu thơ: \"Hoa ghen thua thắm liễu hờn kém xanh\" khi tả Thúy Kiều hàm chứa dự báo gì về cuộc đời nàng?",
    "options": [
      "Vẻ đẹp khiến tạo hóa ghen ghét, dự báo một cuộc đời nhiều truân chuyên, sóng gió",
      "Vẻ đẹp khiến hoa cỏ nở rộ quanh năm bên nhà Vương viên ngoại",
      "Khả năng ca hát khiến muôn loài đều cúi đầu thán phục",
      "Sự hài lòng trọn vẹn của số phận dành cho người tài sắc"
    ],
    "correctIndex": 0,
    "hint": "Chú ý hai động từ nhân hóa mạnh: \"ghen\" và \"hờn\".",
    "explanation": "Khác với \"thua, nhường\" dành cho Vân, hai từ \"ghen, hờn\" gợi sự xung đột với tạo hóa, báo hiệu quy luật nghiệt ngã \"hồng nhan bạc mệnh\" sẽ ập xuống cuộc đời Kiều."
  },
  {
    "id": "L9_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Chị em Thúy Kiều & Kiều ở lầu Ngưng Bích",
    "category": "application",
    "difficulty": "medium",
    "question": "Mở đầu đoạn trích \"Kiều ở lầu Ngưng Bích\", khung cảnh thiên nhiên được cảm nhận qua những chi tiết nào để tô đậm nỗi cô đơn của Kiều?",
    "options": [
      "Cảnh phố xá đông vui, tiếng cười nói nhộn nhịp quanh lầu",
      "\"Bốn bề bát ngát xa trông\", \"Cát vàng cồn nọ bụi hồng dặm kia\", không gian mênh mông vắng lặng",
      "Cảnh cung điện tráng lệ với đèn hoa rực rỡ suốt đêm",
      "Cảnh hoa đào nở rộ bên dòng sông êm đềm buổi thanh minh"
    ],
    "correctIndex": 1,
    "hint": "Nhớ sáu câu thơ đầu: \"Trước lầu Ngưng Bích khóa xuân / Vẻ non xa tấm trăng gần ở chung\".",
    "explanation": "Không gian rộng lớn, trống trải với núi xa, trăng gần, cồn cát vàng, bụi hồng mịt mù tương phản với thân phận nhỏ bé, bơ vơ, bị giam lỏng của Kiều nơi đất khách."
  },
  {
    "id": "L9_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Chị em Thúy Kiều & Kiều ở lầu Ngưng Bích",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong nỗi nhớ người thân ở lầu Ngưng Bích, vì sao Nguyễn Du lại để Thúy Kiều nhớ tới Kim Trọng trước rồi mới nhớ tới cha mẹ?",
    "options": [
      "Vì Kim Trọng đang ở ngay sát bên lầu Ngưng Bích",
      "Vì cha mẹ Kiều đã qua đời trước khi nàng đến lầu Ngưng Bích",
      "Vì Kiều cảm thấy mang nặng lời thề dang dở với Kim Trọng, còn với cha mẹ nàng đã phần nào hi sinh thân mình để báo hiếu",
      "Vì Kiều không còn yêu thương và kính trọng cha mẹ ruột nữa"
    ],
    "correctIndex": 2,
    "hint": "Suy ngẫm về chiều sâu tâm lí và lòng hiếu thảo, thủy chung của Kiều.",
    "explanation": "Việc nhớ Kim Trọng trước thể hiện sự tinh tế và nhân văn của Nguyễn Du: với cha mẹ Kiều đã bán mình báo hiếu, còn với Kim Trọng nàng luôn day dứt vì \"tấm son gột rửa bao giờ cho phai\"."
  },
  {
    "id": "L9_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Chị em Thúy Kiều & Kiều ở lầu Ngưng Bích",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong tám câu thơ cuối đoạn \"Kiều ở lầu Ngưng Bích\", điệp ngữ \"Buồn trông\" lặp lại bốn lần có tác dụng gì?",
    "options": [
      "Khẳng định Kiều đang mong chờ một chuyến thuyền đến cứu giúp",
      "Kể lại thời tiết thay đổi qua bốn mùa xuân, hạ, thu, đông",
      "Thể hiện niềm vui thích khi ngắm nhìn cảnh đẹp ven biển",
      "Tạo nhịp điệu da diết, diễn tả nỗi buồn lớp lớp dâng trào, biến cảnh vật bên ngoài thành tâm trạng hãi hùng, tuyệt vọng"
    ],
    "correctIndex": 3,
    "hint": "Mỗi lần \"Buồn trông\" lại mở ra một bức tranh thiên nhiên khác nhau.",
    "explanation": "Bốn lần lặp \"Buồn trông\" đóng vai trò như bốn đợt sóng tâm trạng dồn dập: từ nỗi buồn nhớ quê (cánh buồm), thân phận lênh đênh (hoa trôi), bế tắc úa tàn (nội cỏ) đến hãi hùng trước giông bão cuộc đời (sóng kêu)."
  },
  {
    "id": "L9_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Chị em Thúy Kiều & Kiều ở lầu Ngưng Bích",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai câu thơ: \"Buồn trông gió cuốn mặt duềnh / Ầm ầm tiếng sóng kêu quanh ghế ngồi\" diễn tả trạng thái tâm lí nào của Thúy Kiều?",
    "options": [
      "Niềm phấn khởi trước khung cảnh biển cả hùng vĩ lúc chiều tà",
      "Sự bình thản chấp nhận mọi biến cố không còn lo âu",
      "Nỗi hãi hùng, lo sợ tột độ trước những tai họa sắp ập xuống cuộc đời lưu lạc",
      "Nỗi nhớ tiếng đàn tranh quen thuộc của gia đình họ Vương"
    ],
    "correctIndex": 2,
    "hint": "Đây là tầng bậc cao nhất trong bốn cặp câu \"Buồn trông\".",
    "explanation": "Âm thanh dữ dội \"ầm ầm tiếng sóng\" như vây bủa quanh ghế ngồi, biểu đạt trực tiếp nỗi kinh hoàng, cảm giác bơ vơ không lối thoát của Kiều trước sóng gió số phận."
  },
  {
    "id": "L9_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Chị em Thúy Kiều & Kiều ở lầu Ngưng Bích",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi khắc họa tài năng của Thúy Kiều, vì sao Nguyễn Du nhấn mạnh \"Cung thương lầu bậc ngũ âm / Nghề riêng ăn đứt hồ cầm một trương\"?",
    "options": [
      "Cho thấy gia đình Kiều chuyên làm nghề dạy nhạc ở kinh đô",
      "Gợi ý rằng Kiều sẽ kiếm sống bằng nghề hát rong suốt đời",
      "Khẳng định tài năng nghệ thuật kiệt xuất của Kiều, đặc biệt là tiếng đàn mang nỗi sầu thương đa cảm (\"Bạc mệnh\")",
      "Chứng minh Kiều chỉ biết chơi đàn mà không biết làm thơ hay vẽ tranh"
    ],
    "correctIndex": 2,
    "hint": "Gắn với bản nhạc \"Bạc mệnh\" do chính Kiều sáng tác.",
    "explanation": "Tài đàn cùng khúc \"Bạc mệnh\" do Kiều tự phổ vừa khẳng định vẻ đẹp trí tuệ, tâm hồn nhạy cảm phi thường, vừa hé mở dự cảm bi kịch về kiếp người tài hoa bạc mệnh."
  },
  {
    "id": "L9_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Kiều - Chị em Thúy Kiều & Kiều ở lầu Ngưng Bích",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai chữ \"khóa xuân\" trong câu \"Trước lầu Ngưng Bích khóa xuân\" mang sắc thái ý nghĩa gì?",
    "options": [
      "Nói về việc bị giam lỏng tuổi xuân nơi lầu cao hẻo lánh, chứa đựng cả hàm ý mỉa mai thân phận mất tự do",
      "Ca ngợi cuộc sống an nhàn, kín đáo của tiểu thư khuê các",
      "Chỉ việc Kiều tự nguyện đóng cửa tu hành suốt đời",
      "Diễn tả khung cảnh mùa xuân bị đóng băng trong giá lạnh"
    ],
    "correctIndex": 0,
    "hint": "Lưu ý hoàn cảnh Kiều ở lầu Ngưng Bích sau khi bị Tú Bà lừa vào lầu xanh.",
    "explanation": "\"Khóa xuân\" vốn dùng để nói về người con gái nhà quyền quý cấm cung, nhưng đặt vào cảnh của Kiều lại mang sắc thái xót xa, tố cáo việc nàng bị giam lỏng để chờ bị đẩy vào con đường ô nhục."
  },
  {
    "id": "L9_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Hoàng Lê nhất thống chí - Hồi thứ 14 (Ngô gia văn phái)",
    "category": "theory",
    "difficulty": "easy",
    "question": "\"Hoàng Lê nhất thống chí\" thuộc thể loại nào và do nhóm tác giả nào sáng tác?",
    "options": [
      "Truyền kì bằng chữ Hán, do Nguyễn Dữ sáng tác",
      "Truyện thơ Nôm lục bát, do Nguyễn Du sáng tác",
      "Cáo viết bằng văn biền ngẫu, do Nguyễn Trãi sáng tác",
      "Tiểu thuyết lịch sử viết theo lối chương hồi, do Ngô gia văn phái sáng tác"
    ],
    "correctIndex": 3,
    "hint": "Nhớ nhóm tác giả dòng họ Ngô Thì ở làng Tả Thanh Oai.",
    "explanation": "\"Hoàng Lê nhất thống chí\" là cuốn tiểu thuyết lịch sử chương hồi bằng chữ Hán của Ngô gia văn phái (tiêu biểu là Ngô Thì Chí, Ngô Thì Du), ghi chép sự thống nhất vương triều nhà Lê và biến động lịch sử cuối thế kỉ XVIII."
  },
  {
    "id": "L9_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Hoàng Lê nhất thống chí - Hồi thứ 14 (Ngô gia văn phái)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hồi thứ 14 của \"Hoàng Lê nhất thống chí\" tái hiện sự kiện lịch sử trọng đại nào?",
    "options": [
      "Chiến thắng thần tốc đại phá quân Thanh của vua Quang Trung mùa xuân năm Kỷ Dậu (1789)",
      "Chiến dịch Điện Biên Phủ năm 1954",
      "Cuộc khởi nghĩa Lam Sơn đánh đuổi quân Minh",
      "Trận thủy chiến trên sông Bạch Đằng năm 938"
    ],
    "correctIndex": 0,
    "hint": "Gắn với mùa xuân năm 1789 tại kinh thành Thăng Long.",
    "explanation": "Hồi thứ 14 kể lại chi tiết từ lúc Nguyễn Huệ lên ngôi Hoàng đế Quang Trung, hành quân thần tốc ra Bắc, đánh tan 29 vạn quân Thanh vào mùng 5 Tết Kỷ Dậu đến cảnh chạy trốn thảm hại của Tôn Sĩ Nghị và vua tôi Lê Chiêu Thống."
  },
  {
    "id": "L9_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Hoàng Lê nhất thống chí - Hồi thứ 14 (Ngô gia văn phái)",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết nào cho thấy vua Quang Trung là người có trí tuệ sáng suốt, nhìn xa trông rộng trong việc nhận định tình hình?",
    "options": [
      "Sai sứ sang xin giảng hòa và cống nạp cho Tôn Sĩ Nghị",
      "Rút toàn bộ lực lượng về trấn giữ vùng núi Tây Sơn",
      "Lập tức định kế đánh giặc, hẹn đúng mùng 7 Tết ăn Tết ở Thăng Long và dự liệu trước cách đối phó ngoại giao sau chiến thắng",
      "Cho quân nghỉ ngơi chờ đến mùa thu mới tiến ra Bắc"
    ],
    "correctIndex": 2,
    "hint": "Nhớ lời tuyên bố đầy tự tin của ông trước ba quân tại Nghệ An và Tam Điệp.",
    "explanation": "Quang Trung phân tích rõ thế giặc, thế ta, vạch kế hoạch đánh thần tốc thắng gọn và thậm chí đã tính trước việc cử Ngô Thì Nhậm dùng lời lẽ khéo léo dẹp tắt nguy cơ chiến tranh kéo dài với nhà Thanh."
  },
  {
    "id": "L9_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Hoàng Lê nhất thống chí - Hồi thứ 14 (Ngô gia văn phái)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hành động Quang Trung khen ngợi Ngô Thì Nhậm và đối đãi khéo léo với các tướng Sở, Lân ở Tam Điệp nói lên phẩm chất nào của ông?",
    "options": [
      "Tính cách nóng nảy, thẳng tay trừng trị mọi sai lầm nhỏ",
      "Sự cả tin, dễ bị lời nịnh hót của thuộc hạ che mắt",
      "Sự phân biệt đối xử giữa tướng cũ và tướng mới",
      "Tài dùng người linh hoạt, thấu tình đạt lí, vừa nghiêm minh vừa biết khích lệ tướng sĩ"
    ],
    "correctIndex": 3,
    "hint": "Ông hiểu rõ dụng ý \"chịu nhịn để giữ lực lượng\" của Ngô Thì Nhậm.",
    "explanation": "Không chỉ trừng phạt máy móc việc rút lui, Quang Trung sáng suốt nhận ra chiến lược đúng đắn của Ngô Thì Nhậm, khen ngợi người có tài và răn dạy tướng sĩ biết phối hợp đoàn kết."
  },
  {
    "id": "L9_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Hoàng Lê nhất thống chí - Hồi thứ 14 (Ngô gia văn phái)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong lời phủ dụ tướng sĩ ở Nghệ An, vua Quang Trung đã khẳng định chân lí lịch sử thiêng liêng nào?",
    "options": [
      "Quyền lực tuyệt đối của nhà Lê phải được bảo vệ vĩnh viễn",
      "Quân đội Tây Sơn chỉ chiến đấu vì lợi ích riêng của dòng họ",
      "Nền độc lập chủ quyền của dân tộc: \"phương Nam, phương Bắc đều có chủ\", không ai được xâm phạm",
      "Mọi cuộc chiến tranh đều nên nhường nhịn kẻ mạnh hơn"
    ],
    "correctIndex": 2,
    "hint": "Nhớ câu nói: \"Đánh cho để dài tóc / Đánh cho để đen răng...\".",
    "explanation": "Lời phủ dụ hùng hồn khơi dậy lòng tự hào dân tộc, tinh thần quyết chiến đánh đuổi ngoại xâm để bảo vệ phong tục, văn hóa và chủ quyền non sông."
  },
  {
    "id": "L9_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Hoàng Lê nhất thống chí - Hồi thứ 14 (Ngô gia văn phái)",
    "category": "application",
    "difficulty": "medium",
    "question": "Tính chất \"thần tốc\" của cuộc hành quân ra Bắc do vua Quang Trung chỉ huy được thể hiện qua chi tiết nào?",
    "options": [
      "Dùng thuyền đi vòng qua biển Đông trong suốt mùa đông",
      "Phát lệnh tuyển quân xong rồi đợi qua rằm tháng Giêng mới xuất phát",
      "Từ Phú Xuân (25 tháng Chạp) đến Tam Điệp (30 tháng Chạp), ăn Tết trước rồi tiến đánh Thăng Long sớm hơn cả dự kiến vào mùng 5 Tết",
      "Hành quân liên tục suốt sáu tháng mới tới được Nghệ An"
    ],
    "correctIndex": 2,
    "hint": "So sánh mốc thời gian 25 tháng Chạp, 30 tháng Chạp và mùng 5 Tết.",
    "explanation": "Chỉ trong hơn 10 ngày ngắn ngủi vừa hành quân bộ hàng trăm dặm vừa tuyển thêm binh lính, rèn luyện đội ngũ, đạo quân Tây Sơn đã đập tan hoàn toàn đội quân xâm lược nhà Thanh."
  },
  {
    "id": "L9_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Hoàng Lê nhất thống chí - Hồi thứ 14 (Ngô gia văn phái)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh tướng giặc Tôn Sĩ Nghị trong trận đại bại ở Thăng Long được ngòi bút Ngô gia văn phái khắc họa như thế nào?",
    "options": [
      "Bình tĩnh chỉ huy hàng vạn quân rút lui có trật tự qua cầu phao",
      "Chiến đấu kiên cường đến hơi thở cuối cùng bên bờ sông Nhị Hà",
      "Cải trang thành dân thường để ở lại quan sát triều đình Tây Sơn",
      "Hốt hoảng, \"ngựa không kịp đóng yên, người không kịp mặc áo giáp\", bỏ mặc quân sĩ mà chạy về Bắc"
    ],
    "correctIndex": 3,
    "hint": "Tương phản hoàn toàn với vẻ kiêu căng chủ quan trước trận đánh.",
    "explanation": "Sự thảm bại nhục nhã của Tôn Sĩ Nghị cùng cảnh quân Thanh tranh nhau qua cầu phao bị đứt, rơi xuống sông \"làm tắc nghẽn dòng nước\" tô đậm thêm chiến thắng oanh liệt của Quang Trung."
  },
  {
    "id": "L9_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Hoàng Lê nhất thống chí - Hồi thứ 14 (Ngô gia văn phái)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cảnh vua tôi Lê Chiêu Thống vội vã bỏ chạy sang đất khách được miêu tả với giọng văn mang thái độ nào của tác giả?",
    "options": [
      "Tỏ lòng tiếc thương vô hạn cho sự suy tàn của triều đại Lê Chiêu Thống",
      "Mỉa mai, khinh bỉ sâu sắc trước cảnh nhục nhã của kẻ rước voi về dày mả tổ",
      "Ca ngợi lòng trung thành tuyệt đối của bề tôi nhà Lê",
      "Bình thản ghi chép như một sự kiện thời tiết tự nhiên"
    ],
    "correctIndex": 1,
    "hint": "Chú ý chi tiết \"mấy ngày không ăn\", nhìn nhau \"oán giận chảy nước mắt\".",
    "explanation": "Dù các tác giả Ngô gia văn phái vốn là cựu thần nhà Lê, họ vẫn tôn trọng sự thật lịch sử: miêu tả khách quan nhưng thấm đẫm nỗi xót xa pha mỉa mai dành cho vị vua hèn nhát bán nước."
  },
  {
    "id": "L9_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Hoàng Lê nhất thống chí - Hồi thứ 14 (Ngô gia văn phái)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nghệ thuật tương phản trong hồi thứ 14 \"Hoàng Lê nhất thống chí\" được thể hiện rõ nét nhất qua cặp hình ảnh nào?",
    "options": [
      "Cảnh chiến đấu trên biển đối lập với cảnh chiến đấu trên núi cao",
      "Cảnh mùa xuân ấm áp ở Phú Xuân đối lập với mùa đông tuyết rơi ở Nghệ An",
      "Cảnh sinh hoạt giàu có của nông dân đối lập với sự nghèo khó của quan lại",
      "Sự oai phong, thần tốc, bách chiến bách thắng của Quang Trung đối lập với sự kiêu căng, bạc nhược, thảm bại của Tôn Sĩ Nghị và Lê Chiêu Thống"
    ],
    "correctIndex": 3,
    "hint": "So sánh chân dung người anh hùng áo vải với hai kẻ thù.",
    "explanation": "Phép tương phản gay gắt làm nổi bật khí phách anh hùng của Quang Trung, đồng thời phơi bày bản chất hèn kém, phi nghĩa của tập đoàn xâm lược và bè lũ tay sai."
  },
  {
    "id": "L9_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Hoàng Lê nhất thống chí - Hồi thứ 14 (Ngô gia văn phái)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chi tiết Quang Trung \"mặt đen sạm vì khói súng\" khi cưỡi voi tiến vào thành Thăng Long có ý nghĩa gì?",
    "options": [
      "Khắc họa chân thực vẻ đẹp bình dị, gần gũi và tinh thần trực tiếp xông pha trận mạc của vị tướng áo vải",
      "Tạo sự đối lập xấu xí giữa vua Quang Trung và các quan văn",
      "Cho thấy quân Tây Sơn không có đủ nước sinh hoạt trên đường hành quân",
      "Ám chỉ cuộc chiến đã thất bại ở vùng ngoại ô kinh thành"
    ],
    "correctIndex": 0,
    "hint": "Người chỉ huy tối cao không ngồi sau màn trướng mà sát cánh cùng ba quân.",
    "explanation": "Hình ảnh \"chiến bào đỏ sạm đen mùi khói súng\" là chi tiết lịch sử đắt giá, khắc họa một vị Hoàng đế vừa có tầm nhìn chiến lược vừa dũng mãnh, lăn xả giữa tuyến đầu."
  },
  {
    "id": "L9_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Lục Vân Tiên - Lục Vân Tiên cứu Kiều Nguyệt Nga",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác giả của truyện thơ Nôm \"Lục Vân Tiên\" là ai?",
    "options": [
      "Hồ Xuân Hương",
      "Nguyễn Du",
      "Nguyễn Đình Chiểu",
      "Nguyễn Khuyến"
    ],
    "correctIndex": 2,
    "hint": "Nhà thơ mù yêu nước nổi tiếng ở Nam Bộ thế kỉ XIX.",
    "explanation": "Nguyễn Đình Chiểu (1822 - 1888), hiệu Đồ Chiểu, là nhà thơ lớn của vùng đất Nam Bộ với các tác phẩm tiêu biểu như \"Lục Vân Tiên\", \"Văn tế nghĩa sĩ Cần Giuộc\"."
  },
  {
    "id": "L9_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Lục Vân Tiên - Lục Vân Tiên cứu Kiều Nguyệt Nga",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thể thơ và quy mô số câu của truyện thơ Nôm \"Lục Vân Tiên\" là gì?",
    "options": [
      "2082 câu thơ lục bát",
      "100 bài thơ thất ngôn bát cú Đường luật",
      "408 câu thơ song thất lục bát",
      "3254 câu thơ lục bát"
    ],
    "correctIndex": 0,
    "hint": "Ít hơn \"Truyện Kiều\" khoảng gần 1200 câu.",
    "explanation": "\"Lục Vân Tiên\" gồm 2082 câu thơ lục bát, mang đậm màu sắc ngôn ngữ kể chuyện bình dị, gần gũi với lời ăn tiếng nói của nhân dân Nam Bộ."
  },
  {
    "id": "L9_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Lục Vân Tiên - Lục Vân Tiên cứu Kiều Nguyệt Nga",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong đoạn trích \"Lục Vân Tiên cứu Kiều Nguyệt Nga\", khi gặp bọn cướp Phong Lai, hành động nào cho thấy tinh thần trượng nghĩa của Lục Vân Tiên?",
    "options": [
      "Dùng tiền bạc trong hành lí để chuộc lại Kiều Nguyệt Nga",
      "Bẻ cây làm gậy xông thẳng vào đánh tan bọn cướp giữa đường mà không chút do dự",
      "Lập tức quay ngựa về kinh báo cho triều đình cử quân đến dẹp",
      "Đứng trên đồi cao quan sát chờ bọn cướp tự rút đi"
    ],
    "correctIndex": 1,
    "hint": "Nhớ câu thơ: \"Vân Tiên bèn ghé lại bên đàng / Bẻ cây làm gậy nhằm làng xông vô\".",
    "explanation": "Không vũ khí, không tính toán thiệt hơn, hành động quyết liệt ấy làm sáng bừng vẻ đẹp hào hiệp, \"thấy chuyện bất bằng chẳng tha\" của chàng trai trẻ."
  },
  {
    "id": "L9_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Lục Vân Tiên - Lục Vân Tiên cứu Kiều Nguyệt Nga",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu nói của Lục Vân Tiên với bọn cướp: \"Bớ đảng hung đồ / Chớ quen làm thói hồ đồ hại dân\" thể hiện thái độ gì?",
    "options": [
      "Căm ghét cái ác, hiên ngang đứng về phía nhân dân lương thiện",
      "E dè sợ hãi trước số lượng đông đảo của toán cướp Phong Lai",
      "Châm biếm sự thiếu hiểu biết của tướng cướp",
      "Khuyên nhủ bọn cướp cải tà quy chính bằng lí lẽ nhẹ nhàng"
    ],
    "correctIndex": 0,
    "hint": "Lời quát đanh thép mở đầu trận đánh.",
    "explanation": "Ngôn ngữ dứt khoát, mạnh mẽ khẳng định chính nghĩa luôn hiên ngang áp đảo phi nghĩa, mang đậm tinh thần nghĩa hiệp bình dân."
  },
  {
    "id": "L9_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Lục Vân Tiên - Lục Vân Tiên cứu Kiều Nguyệt Nga",
    "category": "application",
    "difficulty": "medium",
    "question": "Sau khi cứu Kiều Nguyệt Nga, chi tiết Lục Vân Tiên \"khoan khoan ngồi đó chớ ra / Nàng là phận gái, ta là phận trai\" thể hiện điều gì?",
    "options": [
      "Tâm hồn trong sáng, ngay thẳng, lịch sự và biết giữ gìn lễ giáo phong kiến (\"nam nữ thụ thụ bất thân\")",
      "Thái độ lạnh nhạt vì không hài lòng với dung mạo nàng",
      "Sự kiêu ngạo, coi thường địa vị của Kiều Nguyệt Nga",
      "Sự vội vã sợ quân lính của Phong Lai quay lại trả thù"
    ],
    "correctIndex": 0,
    "hint": "Kết hợp phẩm chất anh hùng với đạo đức của người quân tử.",
    "explanation": "Lục Vân Tiên vừa dũng mãnh trước kẻ ác lại vừa chuẩn mực, khiêm nhường, tôn trọng danh dự người con gái — đúng hình mẫu \"trai anh hùng\" thời bấy giờ."
  },
  {
    "id": "L9_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Lục Vân Tiên - Lục Vân Tiên cứu Kiều Nguyệt Nga",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao Lục Vân Tiên lại từ chối lời mời về quê để cha nàng đền ơn hậu hĩnh?",
    "options": [
      "Vì chàng sợ bị cha của Kiều Nguyệt Nga chê là kẻ nghèo khó",
      "Vì chàng coi việc cứu người là bổn phận tự nhiên, không cầu báo đáp: \"Nhớ câu kiến nghĩa bất vi / Làm người thế ấy cũng phi anh hùng\"",
      "Vì chàng muốn nhận vàng bạc ngay tại chỗ chứ không muốn đi theo",
      "Vì đường về quê Kiều Nguyệt Nga quá xa và hiểm trở"
    ],
    "correctIndex": 1,
    "hint": "Hai câu thơ nổi tiếng thể hiện triết lí sống của Nguyễn Đình Chiểu.",
    "explanation": "Câu \"Kiến nghĩa bất vi, vô dũng dã\" (thấy việc nghĩa không làm là không có dũng khí) bộc lộ quan niệm sống hào sảng, giúp người vô tư không tính toán vụ lợi của Lục Vân Tiên."
  },
  {
    "id": "L9_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Lục Vân Tiên - Lục Vân Tiên cứu Kiều Nguyệt Nga",
    "category": "application",
    "difficulty": "medium",
    "question": "Vẻ đẹp của nhân vật Kiều Nguyệt Nga qua đoạn trích hiện lên rõ nét nhất ở những phẩm chất nào?",
    "options": [
      "Sắc sảo, tinh quái, biết cách lợi dụng người anh hùng",
      "Lạnh lùng, khép kín, không chịu xưng danh tính quê quán",
      "Thùy mị, đoan trang, trọng lễ nghĩa, sống tình nghĩa và biết ơn sâu sắc",
      "Mạnh mẽ, giỏi võ nghệ, tự mình đánh đuổi bọn cướp"
    ],
    "correctIndex": 2,
    "hint": "Chú ý cách nàng xưng hô \"tiểu thư - quân tử\" và mong muốn \"đền ơn trả nghĩa\".",
    "explanation": "Kiều Nguyệt Nga mang nét đẹp truyền thống của người con gái khuê các: ăn nói khiêm tốn, mực thước và khao khát được báo đáp xứng đáng ân đức của người đã cứu mạng mình."
  },
  {
    "id": "L9_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Lục Vân Tiên - Lục Vân Tiên cứu Kiều Nguyệt Nga",
    "category": "application",
    "difficulty": "hard",
    "question": "Câu thơ miêu tả trận đánh của Lục Vân Tiên: \"Vân Tiên tả đột hữu xông / Khác nào Triệu Tử phá vòng Đương Đang\" sử dụng biện pháp nghệ thuật gì?",
    "options": [
      "Nói giảm nói tránh để che giấu sự khốc liệt của trận đánh",
      "Chơi chữ đồng âm để châm biếm tướng cướp Phong Lai",
      "Nhân hóa cảnh vật rừng núi để tạo không khí vui nhộn",
      "So sánh gắn với điển tích lịch sử nhằm ngợi ca khí phách anh hùng phi thường của Vân Tiên"
    ],
    "correctIndex": 3,
    "hint": "Liên hệ nhân vật Triệu Tử Long trong \"Tam quốc diễn nghĩa\".",
    "explanation": "Nguyễn Đình Chiểu so sánh Lục Vân Tiên với danh tướng Triệu Tử Long phá vòng vây quân Tào ở Đương Đang để nâng tầm sức mạnh và sự dũng mãnh của chàng trai nghĩa hiệp."
  },
  {
    "id": "L9_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Lục Vân Tiên - Lục Vân Tiên cứu Kiều Nguyệt Nga",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm khác biệt nổi bật về ngôn ngữ giữa \"Lục Vân Tiên\" (Nguyễn Đình Chiểu) và \"Truyện Kiều\" (Nguyễn Du) là gì?",
    "options": [
      "Ngôn ngữ \"Lục Vân Tiên\" chú trọng tả cảnh ngụ tình hơn cả \"Truyện Kiều\"",
      "Ngôn ngữ \"Lục Vân Tiên\" mộc mạc, bình dị, giàu khẩu ngữ Nam Bộ, trọng kể hành động hơn miêu tả nội tâm tinh vi",
      "Ngôn ngữ \"Lục Vân Tiên\" sử dụng thể thơ tự do không vần điệu",
      "Ngôn ngữ \"Lục Vân Tiên\" dùng hoàn toàn chữ Hán cổ điển và nhiều điển tích khó hiểu"
    ],
    "correctIndex": 1,
    "hint": "\"Lục Vân Tiên\" được sáng tác với mục đích \"kể\" cho quần chúng bình dân nghe và răn dạy đạo đức.",
    "explanation": "Do hướng tới đại chúng nhân dân Nam Bộ, truyện thơ Nguyễn Đình Chiểu giản dị, trực diện, giàu chất dân gian và đạo lí, khác với vẻ đẹp trau chuốt, bác học, đậm chất tâm lí của \"Truyện Kiều\"."
  },
  {
    "id": "L9_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện Lục Vân Tiên - Lục Vân Tiên cứu Kiều Nguyệt Nga",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chi tiết nào cho thấy Kiều Nguyệt Nga là người phụ nữ rất mực chân thành và xem trọng ân tình ngay cả khi Lục Vân Tiên đã từ chối nhận ơn?",
    "options": [
      "Nàng tha thiết muốn mời chàng về phủ Hà Khê: \"Hà Khê qua đó cũng gần / Xin theo cùng thiếp đền ơn cho chàng\"",
      "Nàng lập tức bỏ đi vì nghĩ chàng khinh mình",
      "Nàng thề sẽ không bao giờ nhắc lại chuyện gặp bọn cướp",
      "Nàng sai gia nhân đuổi theo ép chàng nhận túi vàng"
    ],
    "correctIndex": 0,
    "hint": "Thể hiện tâm niệm \"được ơn thì phải tìm cách báo đền\".",
    "explanation": "Lời nói tha thiết, trân trọng của Kiều Nguyệt Nga cho thấy sự hòa hợp đẹp đẽ về nhân cách giữa hai con người trọng nghĩa trọng tình — cơ sở cho mối tình son sắt về sau."
  },
  {
    "id": "L9_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thơ hiện đại Việt Nam - Đồng chí (Chính Hữu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ \"Đồng chí\" của Chính Hữu được sáng tác vào thời gian nào và gắn với hoàn cảnh nào?",
    "options": [
      "Năm 1969, trong cuộc kháng chiến chống Mỹ tại Trường Sơn",
      "Năm 1945, ngay sau khi Cách mạng tháng Tám thành công",
      "Đầu năm 1948, sau chiến dịch Việt Bắc thu - đông năm 1947",
      "Năm 1975, khi đất nước hoàn toàn thống nhất"
    ],
    "correctIndex": 2,
    "hint": "Gắn với những năm đầu kháng chiến chống thực dân Pháp gian khổ.",
    "explanation": "Chính Hữu viết \"Đồng chí\" đầu năm 1948, sau khi cùng đồng đội trải qua chiến dịch Việt Bắc thu - đông 1947 và được in trong tập thơ \"Đầu súng trăng treo\"."
  },
  {
    "id": "L9_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thơ hiện đại Việt Nam - Đồng chí (Chính Hữu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ \"Đồng chí\" được viết theo thể thơ nào?",
    "options": [
      "Thơ lục bát",
      "Thơ song thất lục bát",
      "Thơ thất ngôn bát cú Đường luật",
      "Thơ tự do"
    ],
    "correctIndex": 3,
    "hint": "Các câu thơ có số tiếng không đều nhau, linh hoạt theo mạch cảm xúc.",
    "explanation": "Thể thơ tự do với dòng thơ co giãn linh hoạt (có câu chỉ hai tiếng \"Đồng chí!\") giúp thể hiện chân thực cảm xúc mộc mạc, cô đọng mà sâu lắng của người lính."
  },
  {
    "id": "L9_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thơ hiện đại Việt Nam - Đồng chí (Chính Hữu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Sáu câu thơ đầu bài \"Đồng chí\" lí giải cơ sở hình thành tình đồng chí giữa những người lính từ những yếu tố nào?",
    "options": [
      "Đều xuất thân từ tầng lớp quý tộc, địa chủ giàu có",
      "Cùng chung hoàn cảnh xuất thân nghèo khó, chung lí tưởng chiến đấu và cùng sẻ chia gian lao",
      "Có quan hệ họ hàng thân thiết từ nhiều đời tại làng quê",
      "Cùng học chung một trường đại học trước ngày nhập ngũ"
    ],
    "correctIndex": 1,
    "hint": "Nhớ \"Quê hương anh nước mặn đồng chua / Làng tôi nghèo đất cày lên sỏi đá\".",
    "explanation": "Cơ sở tình đồng chí kết tinh từ sự tương đồng về cảnh ngộ (\"nước mặn đồng chua\" - \"đất cày lên sỏi đá\"), chung nhiệm vụ chiến đấu (\"súng bên súng, đầu sát bên đầu\") và tình tri kỉ qua từng đêm rét (\"thành đôi tri kỉ\")."
  },
  {
    "id": "L9_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thơ hiện đại Việt Nam - Đồng chí (Chính Hữu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Dòng thơ thứ bảy chỉ gồm hai tiếng \"Đồng chí!\" đứng riêng một dòng kết hợp dấu chấm than có tác dụng gì?",
    "options": [
      "Mô phỏng tiếng hô điểm danh buổi sáng trong doanh trại",
      "Như một điểm nhấn bản lề, kết tinh cảm xúc và mở ra những biểu hiện sâu sắc của tình đồng đội ở phần sau",
      "Thể hiện sự ngạc nhiên vì hai người lính chưa từng biết tên nhau",
      "Đánh dấu sự kết thúc hoàn toàn mạch cảm xúc của bài thơ"
    ],
    "correctIndex": 1,
    "hint": "Vị trí đặc biệt giữa hai khổ thơ lớn.",
    "explanation": "Hai tiếng \"Đồng chí!\" vang lên thiêng liêng, dồn nén sự gắn bó ruột thịt, khép lại lí giải nguồn gốc và mở sang các biểu hiện cụ thể của tình đồng chí keo sơn."
  },
  {
    "id": "L9_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thơ hiện đại Việt Nam - Đồng chí (Chính Hữu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu thơ \"Súng bên súng, đầu sát bên đầu\" diễn tả điều gì trong mối quan hệ giữa những người lính?",
    "options": [
      "Sự gắn kết chặt chẽ về lí tưởng, nhiệm vụ và ý chí sát cánh trong chiến đấu",
      "Cảnh hai người lính ngồi gác khi trời đã sáng rõ",
      "Sự chật chội của hầm trú ẩn ngoài chiến trường",
      "Nỗi buồn nhớ gia đình của mỗi người lính xa quê"
    ],
    "correctIndex": 0,
    "hint": "Gắn với phép điệp \"súng\", \"đầu\", \"bên\".",
    "explanation": "Hai vế sóng đôi gợi hình ảnh những người lính kề vai sát cánh: chung vũ khí chiến đấu (súng) và chung lí tưởng cách mạng cao đẹp (đầu)."
  },
  {
    "id": "L9_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thơ hiện đại Việt Nam - Đồng chí (Chính Hữu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Cụm từ \"mặc kệ\" trong câu thơ \"Ruộng nương anh gửi bạn thân cày / Gian nhà không mặc kệ gió lung lay\" thể hiện vẻ đẹp gì của người lính?",
    "options": [
      "Sự bất lực vì không có bạn bè giúp đỡ trông nom nhà cửa",
      "Niềm chán ghét cuộc sống lao động nông nghiệp nghèo khổ",
      "Thái độ vô trách nhiệm với tài sản gia đình để lại quê nhà",
      "Sự dứt khoát, sẵn sàng gác lại nỗi lo toan riêng tư để lên đường bảo vệ Tổ quốc"
    ],
    "correctIndex": 3,
    "hint": "Lưu ý cách đặt hình ảnh \"gian nhà không\" đi liền \"giếng nước gốc đa\".",
    "explanation": "Từ \"mặc kệ\" không phải là vô tâm mà là vẻ đẹp hi sinh cao thượng: người nông dân chấp nhận để lại phía sau những gì thân thiết nhất để hướng trọn về lí tưởng chung."
  },
  {
    "id": "L9_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thơ hiện đại Việt Nam - Đồng chí (Chính Hữu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Ba câu thơ: \"Áo anh rách vai / Quần tôi có vài mảnh vá / Miệng cười buốt giá / Chân không giày\" thể hiện điều gì về đời sống người lính buổi đầu kháng chiến?",
    "options": [
      "Sự chán nản, muốn rời bỏ chiến trường để trở về quê cũ",
      "Khẳng định điều kiện quân nhu đã được trang bị đầy đủ",
      "Thiếu thốn, gian khổ tột cùng nhưng vẫn ngời sáng tinh thần lạc quan và tình thương gắn bó",
      "Phản ánh sự chênh lệch giàu nghèo giữa hai người lính"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu chi tiết \"rách vai, mảnh vá, không giày\" với \"miệng cười buốt giá\".",
    "explanation": "Bằng bút pháp tả thực trần trụi kết hợp chi tiết lãng mạn \"miệng cười buốt giá\", Chính Hữu tôn vinh sức mạnh tinh thần vượt lên gian khổ của anh bộ đội Cụ Hồ."
  },
  {
    "id": "L9_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thơ hiện đại Việt Nam - Đồng chí (Chính Hữu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Cử chỉ \"Thương nhau tay nắm lấy bàn tay\" biểu hiện rõ nhất sức mạnh nào của tình đồng chí?",
    "options": [
      "Thỏa thuận bí mật về đường hành quân trong đêm tối",
      "Lời chào tạm biệt trước khi mỗi người được chuyển sang đơn vị khác",
      "Sự sẻ chia thầm lặng, truyền hơi ấm và sức mạnh tinh thần giúp nhau vượt qua rét buốt chiến trường",
      "Thể hiện sự lo lắng sợ không giữ nổi vị trí canh gác"
    ],
    "correctIndex": 2,
    "hint": "Sưởi ấm không chỉ bằng vật chất mà bằng tình người.",
    "explanation": "Trong cảnh \"chân không giày\", áo rách, cái nắm tay không lời chan chứa tình thương mộc mạc, sâu nặng, làm tan đi cái buốt giá của núi rừng Việt Bắc."
  },
  {
    "id": "L9_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thơ hiện đại Việt Nam - Đồng chí (Chính Hữu)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hình ảnh kết thúc bài thơ \"Đầu súng trăng treo\" mang vẻ đẹp đặc sắc nào?",
    "options": [
      "Chỉ miêu tả chính xác một hiện tượng quang học khi quan sát bầu trời đêm",
      "Gợi cảm giác cô độc, tuyệt vọng của người lính giữa rừng hoang",
      "Sự kết hợp hài hòa giữa chất hiện thực (khẩu súng chiến đấu) và chất lãng mạn (vầng trăng thanh bình), giữa chất chiến sĩ và thi sĩ",
      "Thể hiện sự mệt mỏi muốn buông bỏ vũ khí khi trời sáng"
    ],
    "correctIndex": 2,
    "hint": "Đây cũng là nhan đề tập thơ nổi tiếng nhất của Chính Hữu.",
    "explanation": "\"Đầu súng trăng treo\" là biểu tượng bất hủ: súng đại diện cho chiến tranh và ý chí thép, trăng đại diện cho hòa bình và vẻ đẹp tâm hồn; hai hình ảnh hòa quyện tạo nên bức tranh vừa thực vừa mộng."
  },
  {
    "id": "L9_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thơ hiện đại Việt Nam - Đồng chí (Chính Hữu)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điệp từ \"đôi\" trong câu \"Đêm rét chung chăn thành đôi tri kỉ\" cùng các hình ảnh sóng đôi trong bài thơ góp phần tạo nên hiệu quả nghệ thuật gì?",
    "options": [
      "Tạo nhịp điệu nhanh, gấp gáp giống tiếng bước chân hành quân",
      "Phóng đại số lượng quân đội đông đảo trên chiến trường",
      "Thể hiện sự đối lập gay gắt giữa hai tính cách trái ngược",
      "Nhấn mạnh sự hòa quyện, tương đồng bền chặt, không thể tách rời giữa những người đồng đội"
    ],
    "correctIndex": 3,
    "hint": "Cũng xem thêm cặp sóng đôi \"anh - tôi\", \"súng bên súng\", \"đầu sát bên đầu\".",
    "explanation": "Cấu trúc sóng đôi và chữ \"đôi tri kỉ\" khẳng định sự đồng cảm sâu xa như đôi bạn tâm giao gắn kết suốt đời qua khói lửa chiến tranh."
  },
  {
    "id": "L9_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bài thơ về tiểu đội xe không kính (Phạm Tiến Duật)",
    "category": "theory",
    "difficulty": "easy",
    "question": "\"Bài thơ về tiểu đội xe không kính\" của Phạm Tiến Duật được sáng tác vào năm nào và trong bối cảnh nào?",
    "options": [
      "Năm 1948, trong chiến dịch Việt Bắc thu - đông",
      "Năm 1969, trong cuộc kháng chiến chống Mỹ trên tuyến đường Trường Sơn",
      "Năm 1979, trong cuộc chiến đấu bảo vệ biên giới",
      "Năm 1954, sau chiến thắng Điện Biên Phủ"
    ],
    "correctIndex": 1,
    "hint": "Tác giả từng trực tiếp chiến đấu ở tuyến lửa Trường Sơn.",
    "explanation": "Bài thơ ra đời năm 1969, giành giải Nhất cuộc thi thơ báo Văn nghệ (1969 - 1970) và in trong tập \"Vầng trăng quầng lửa\" của Phạm Tiến Duật."
  },
  {
    "id": "L9_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bài thơ về tiểu đội xe không kính (Phạm Tiến Duật)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhan đề dài và có vẻ khác lạ \"Bài thơ về tiểu đội xe không kính\" gây ấn tượng gì cho người đọc?",
    "options": [
      "Báo hiệu đây là một bài báo khoa học về kĩ thuật sản xuất ô tô",
      "Tô đậm chất thơ mộc mạc, trẻ trung toát lên từ chính hiện thực khốc liệt của những chiếc xe mất kính trên đường Trường Sơn",
      "Làm giảm bớt tính trang trọng và ý nghĩa lịch sử của cuộc kháng chiến",
      "Khẳng định người lính thời ấy hoàn toàn không thích dùng kính chắn gió"
    ],
    "correctIndex": 1,
    "hint": "Chú ý cụm từ \"Bài thơ về...\" đi kèm chi tiết độc đáo \"xe không kính\".",
    "explanation": "Nhan đề dung dị như lời kể đời thường nhưng rất giàu chất thơ, làm nổi bật phát hiện độc đáo của Phạm Tiến Duật về vẻ đẹp của những chiếc xe biến dạng và những người lính lái xe hiên ngang."
  },
  {
    "id": "L9_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bài thơ về tiểu đội xe không kính (Phạm Tiến Duật)",
    "category": "application",
    "difficulty": "medium",
    "question": "Nguyên nhân trực tiếp khiến những chiếc xe trở thành \"xe không kính\" được giải thích ở hai câu thơ đầu như thế nào?",
    "options": [
      "Do đường rừng trơn trượt khiến xe va quẹt vào cành cây khô",
      "Do bom giật, bom rung của kẻ thù trên tuyến đường lửa Trường Sơn",
      "Do thời tiết nắng nóng nên người lính tự đập vỡ kính cho thoáng mát",
      "Do xe được nhà máy cố tình tháo bỏ kính để chở thêm hàng hóa"
    ],
    "correctIndex": 1,
    "hint": "Nhớ câu: \"Không có kính không phải vì xe không có kính / Bom giật bom rung kính vỡ đi rồi\".",
    "explanation": "Cách mở đầu tự nhiên như lời nói thường, lặp phủ định \"không có kính... không phải vì...\" nhấn mạnh ngay sự khốc liệt dữ dội của chiến tranh."
  },
  {
    "id": "L9_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bài thơ về tiểu đội xe không kính (Phạm Tiến Duật)",
    "category": "application",
    "difficulty": "medium",
    "question": "Cảm giác của người lính khi \"Ung dung buồng lái ta ngồi / Nhìn đất, nhìn trời, nhìn thẳng\" thể hiện tư thế nào?",
    "options": [
      "Sự thờ ơ, không quan sát chướng ngại vật phía trước đường đi",
      "Nỗi lo âu căng thẳng khi phải lái xe trong màn đêm dày đặc",
      "Tư thế hiên ngang, bình tĩnh, làm chủ hoàn cảnh và dũng cảm đối diện với gian nguy",
      "Sự kiêu ngạo coi thường các quy tắc an toàn giao thông"
    ],
    "correctIndex": 2,
    "hint": "Chú ý từ láy \"ung dung\" và nhịp điệu câu thơ dứt khoát.",
    "explanation": "Từ láy \"ung dung\" cùng điệp từ \"nhìn\" mở ra tầm mắt khoáng đạt, khắc họa tâm thế đường hoàng, tự tin, sẵn sàng đối mặt trực diện với bom đạn và gian khổ."
  },
  {
    "id": "L9_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bài thơ về tiểu đội xe không kính (Phạm Tiến Duật)",
    "category": "application",
    "difficulty": "medium",
    "question": "Biện pháp nghệ thuật nổi bật trong câu \"Thấy gió vào xoa mắt đắng / Thấy con đường chạy thẳng vào tim / Thấy sao trời và đột ngột cánh chim / Như sa như ùa vào buồng lái\" là gì?",
    "options": [
      "Phép đối nghiêm ngặt của thơ Đường luật cổ điển",
      "Điệp ngữ, nhân hóa, ẩn dụ và so sánh gợi cảm giác tốc độ mạnh mẽ, gần gũi với thiên nhiên",
      "Nói giảm nói tránh nhằm che đi nỗi đau mất mát của người lính",
      "Chơi chữ đồng âm để tạo không khí châm biếm kẻ thù"
    ],
    "correctIndex": 1,
    "hint": "Chú ý lặp từ \"Thấy\", gió \"xoa mắt\", con đường \"chạy thẳng vào tim\", \"như sa như ùa\".",
    "explanation": "Các hình ảnh động và cảm giác chân thực cho thấy buồng lái không kính biến ranh giới giữa người và thiên nhiên thành khoảng không mở, vừa gian khó vừa lãng mạn phơi phới."
  },
  {
    "id": "L9_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bài thơ về tiểu đội xe không kính (Phạm Tiến Duật)",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu nói đùa của người lính lái xe: \"Ừ thì có bụi / Bụi phun tóc trắng như người già / Chưa cần rửa, phì phèo châm điếu thuốc / Nhìn nhau mặt lấm cười ha ha\" làm nổi bật phẩm chất gì?",
    "options": [
      "Sự bất lực trước điều kiện sinh hoạt thiếu nước trên rừng núi",
      "Sự bực bội vì không có kính chắn bụi trên xe",
      "Thói quen sinh hoạt thiếu gọn gàng khi đang hành quân",
      "Tinh thần lạc quan, tếu táo, bất chấp bụi bặm và mưa gió gian nan"
    ],
    "correctIndex": 3,
    "hint": "Chú ý các cụm từ đậm chất lính: \"ừ thì\", \"chưa cần rửa\", \"cười ha ha\".",
    "explanation": "Bằng giọng thơ ngang tàng, vui tươi, Phạm Tiến Duật khắc họa chất trẻ trung, hồn nhiên, lấy tiếng cười giòn tan để át đi mọi khắc nghiệt của Trường Sơn."
  },
  {
    "id": "L9_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bài thơ về tiểu đội xe không kính (Phạm Tiến Duật)",
    "category": "application",
    "difficulty": "medium",
    "question": "Biểu tượng \"Bếp Hoàng Cầm ta dựng giữa trời / Chung bát đũa nghĩa là gia đình đấy\" thể hiện sâu sắc điều gì?",
    "options": [
      "Niềm vui khi được nghỉ phép về thăm gia đình ở hậu phương",
      "Kĩ thuật đào bếp tránh khói của bộ đội công binh",
      "Sự thiếu thốn dụng cụ nấu ăn phải đi mượn của dân làng",
      "Tình đồng đội gắn bó ruột thịt, ấm áp như anh em trong một mái nhà chung"
    ],
    "correctIndex": 3,
    "hint": "Một định nghĩa về \"gia đình\" cực kì giản dị mà thiêng liêng của lính Trường Sơn.",
    "explanation": "Giữa chiến trường ác liệt, một bữa cơm chung bát đũa bên bếp Hoàng Cầm đủ gắn kết những người lính từ khắp mọi miền thành một gia đình lớn bền chặt."
  },
  {
    "id": "L9_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bài thơ về tiểu đội xe không kính (Phạm Tiến Duật)",
    "category": "application",
    "difficulty": "medium",
    "question": "Cử chỉ \"Bắt tay qua cửa kính vỡ rồi\" khi gặp gỡ bạn bè dọc đường hành quân có ý nghĩa gì?",
    "options": [
      "Thể hiện sự vội vàng không muốn dừng xe nói chuyện lâu",
      "Kêu gọi bạn bè sửa chữa lại kính chắn gió trước khi đi tiếp",
      "Chứng tỏ những chiếc xe không hề bị hư hỏng nặng",
      "Biến mất mát, thiếu thốn của chiến tranh thành điều kiện thuận lợi để siết chặt tình đồng đội"
    ],
    "correctIndex": 3,
    "hint": "Một sáng tạo đầy chất thơ biến khó khăn thành niềm vui gặp gỡ.",
    "explanation": "Cái bắt tay qua ô kính vỡ trở thành khoảnh khắc giàu cảm xúc: bom đạn có thể làm vỡ kính xe nhưng lại càng kéo những người lính lại gần nhau hơn."
  },
  {
    "id": "L9_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bài thơ về tiểu đội xe không kính (Phạm Tiến Duật)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khổ cuối bài thơ: \"Không có kính, rồi xe không có đèn / Không có mui xe, thùng xe có xước / Xe vẫn chạy vì miền Nam phía trước / Chỉ cần trong xe có một trái tim\" sử dụng cặp nghệ thuật nào để làm sáng rõ chủ đề?",
    "options": [
      "Tả cảnh ngụ tình buồn bã giống thơ trung đại",
      "Nói quá và chơi chữ để gây ấn tượng hài hước ở đoạn kết",
      "Liệt kê tăng tiến sự thiếu thốn kết hợp hoán dụ (\"một trái tim\") để tôn vinh sức mạnh tinh thần quyết thắng",
      "Lặp lại nguyên văn khổ thơ mở đầu để khép lại vòng tròn thời gian"
    ],
    "correctIndex": 2,
    "hint": "Chú ý hình ảnh \"một trái tim\" ở dòng cuối cùng.",
    "explanation": "Hình ảnh \"một trái tim\" (hoán dụ cho người lính cầm lái, biểu tượng của lòng yêu nước nồng nàn và ý chí giải phóng miền Nam) trở thành động cơ bất diệt giúp những chiếc xe biến dạng vẫn băng băng lao về phía trước."
  },
  {
    "id": "L9_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Bài thơ về tiểu đội xe không kính (Phạm Tiến Duật)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm tương đồng giữa hình tượng người lính trong \"Đồng chí\" (Chính Hữu) và \"Bài thơ về tiểu đội xe không kính\" (Phạm Tiến Duật) là gì?",
    "options": [
      "Đều xuất thân từ vùng đất trung du đất cày lên sỏi đá",
      "Đều được khắc họa bằng thể thơ thất ngôn bát cú cổ điển",
      "Đều là những chiến sĩ lái xe trên tuyến đường Trường Sơn chống Mỹ",
      "Đều dũng cảm vượt qua gian khổ thiếu thốn, lạc quan, gắn bó keo sơn trong tình đồng chí đồng đội vì độc lập dân tộc"
    ],
    "correctIndex": 3,
    "hint": "Tìm nét chung về tinh thần vượt thời kì giữa hai cuộc kháng chiến.",
    "explanation": "Dù thuộc hai giai đoạn kháng chiến khác nhau (chống Pháp và chống Mỹ), người lính trong hai bài thơ đều tỏa sáng vẻ đẹp hi sinh, tình đồng đội bền chặt và ý chí lạc quan tất thắng."
  },
  {
    "id": "L9_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Truyện Trung Đại & Thơ Hiện Đại",
    "category": "exam",
    "difficulty": "easy",
    "question": "Điểm chung lớn nhất về tư tưởng giữa \"Chuyện người con gái Nam Xương\" (Nguyễn Dữ) và \"Truyện Kiều\" (Nguyễn Du) là gì?",
    "options": [
      "Phê phán thói lười biếng lao động trong các làng quê đồng bằng Bắc Bộ",
      "Ngợi ca tài thao lược quân sự của các vị tướng lĩnh thời phong kiến",
      "Cảm thương sâu sắc trước số phận bi kịch của người phụ nữ tài sắc, đức hạnh và lên án xã hội phong kiến bất công",
      "Miêu tả cuộc sống thanh bình, sung túc của tầng lớp quý tộc kinh thành"
    ],
    "correctIndex": 2,
    "hint": "Liên hệ số phận oan nghiệt của Vũ Nương và Thúy Kiều.",
    "explanation": "Cả hai kiệt tác đều kết tinh giá trị nhân đạo cao cả: trân trọng phẩm chất đẹp đẽ của người phụ nữ và cất lên tiếng nói bênh vực họ trước lễ giáo bất công, chiến tranh và đồng tiền."
  },
  {
    "id": "L9_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Truyện Trung Đại & Thơ Hiện Đại",
    "category": "exam",
    "difficulty": "easy",
    "question": "Xét về thể loại, cặp tác phẩm nào sau đây được ghép ĐÚNG?",
    "options": [
      "\"Chuyện người con gái Nam Xương\" – Thơ lục bát; \"Đồng chí\" – Truyện ngắn hiện đại",
      "\"Lục Vân Tiên\" – Cáo; \"Bài thơ về tiểu đội xe không kính\" – Tiểu thuyết chương hồi",
      "\"Truyện Kiều\" – Truyền kì chữ Hán; \"Chuyện người con gái Nam Xương\" – Kịch nói",
      "\"Hoàng Lê nhất thống chí\" – Tiểu thuyết lịch sử chương hồi; \"Truyện Kiều\" – Truyện thơ Nôm"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu thể loại đặc trưng của từng tác phẩm trong chặng 1.",
    "explanation": "\"Hoàng Lê nhất thống chí\" là tiểu thuyết chương hồi bằng chữ Hán, còn \"Truyện Kiều\" là truyện thơ Nôm viết bằng thể lục bát."
  },
  {
    "id": "L9_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Truyện Trung Đại & Thơ Hiện Đại",
    "category": "exam",
    "difficulty": "medium",
    "question": "Câu thơ nào trong đoạn trích \"Kiều ở lầu Ngưng Bích\" bộc lộ trực tiếp nỗi xót xa của Kiều khi nghĩ tới tuổi già yếu của cha mẹ?",
    "options": [
      "\"Buồn trông cửa bể chiều hôm / Thuyền ai thấp thoáng cánh buồm xa xa\"",
      "\"Xót người tựa cửa hôm mai / Quạt nồng ấp lạnh những ai đó giờ\"",
      "\"Làn thu thủy nét xuân sơn / Hoa ghen thua thắm liễu hờn kém xanh\"",
      "\"Tưởng người dưới nguyệt chén đồng / Tin sương luống những rày trông mai chờ\""
    ],
    "correctIndex": 1,
    "hint": "Chú ý điển cố \"quạt nồng ấp lạnh\" nói về đạo hiếu.",
    "explanation": "Hai câu \"Xót người tựa cửa hôm mai / Quạt nồng ấp lạnh những ai đó giờ\" khắc họa nỗi lo lắng da diết của người con hiếu thảo khi không được kề bên phụng dưỡng cha mẹ lúc già yếu."
  },
  {
    "id": "L9_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Truyện Trung Đại & Thơ Hiện Đại",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong các chi tiết sau, chi tiết nào KHÔNG thuộc đoạn trích \"Chị em Thúy Kiều\"?",
    "options": [
      "Chi tiết \"Mai cốt cách tuyết tinh thần\"",
      "Chi tiết \"Hoa cười ngọc thốt đoan trang\"",
      "Chi tiết \"Một thiên Bạc mệnh lại càng não nhân\"",
      "Chi tiết Thúy Kiều nghe tiếng sóng kêu ầm ầm quanh ghế ngồi"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt đoạn trích tả chân dung chị em với đoạn \"Kiều ở lầu Ngưng Bích\".",
    "explanation": "Tiếng sóng kêu ầm ầm quanh ghế ngồi nằm ở cuối đoạn trích \"Kiều ở lầu Ngưng Bích\", không phải trong \"Chị em Thúy Kiều\"."
  },
  {
    "id": "L9_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Truyện Trung Đại & Thơ Hiện Đại",
    "category": "exam",
    "difficulty": "medium",
    "question": "So sánh hình tượng người anh hùng trong \"Hoàng Lê nhất thống chí\" (Quang Trung) và \"Lục Vân Tiên\" (Lục Vân Tiên), điểm gặp gỡ đáng quý nào nổi bật?",
    "options": [
      "Đều được khắc họa bằng lối văn tự sự giàu yếu tố kì ảo thần tiên",
      "Đều chỉ chiến đấu sau khi đã chuẩn bị đầy đủ vàng bạc cho riêng mình",
      "Đều dũng mãnh, chính trực, hành động quyết liệt vì nghĩa lớn và bảo vệ người dân vô tội",
      "Đều là những vị vua trị vì kinh đô Thăng Long suốt nhiều thập kỉ"
    ],
    "correctIndex": 2,
    "hint": "Một người là anh hùng dân tộc trong lịch sử, một người là hiệp sĩ bình dân trong truyện thơ.",
    "explanation": "Quang Trung xả thân diệt giặc cứu nước, còn Lục Vân Tiên ra tay diệt cướp cứu dân; cả hai đều đại diện cho lí tưởng chính nghĩa và tinh thần hành động mạnh mẽ."
  },
  {
    "id": "L9_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Truyện Trung Đại & Thơ Hiện Đại",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong bài thơ \"Đồng chí\", chi tiết nào bộc lộ sâu sắc tình cảm quê hương nhớ về người lính?",
    "options": [
      "\"Đêm rét chung chăn thành đôi tri kỉ\"",
      "\"Súng bên súng, đầu sát bên đầu\"",
      "\"Giếng nước gốc đa nhớ người ra lính\"",
      "\"Miệng cười buốt giá / Chân không giày\""
    ],
    "correctIndex": 2,
    "hint": "Chú ý biện pháp nhân hóa gắn với hai hình ảnh quen thuộc của làng quê Việt Nam.",
    "explanation": "Hình ảnh \"giếng nước gốc đa\" (hoán dụ chỉ quê hương) được nhân hóa qua chữ \"nhớ\" cho thấy cả hậu phương cũng đau đáu hướng về người chiến sĩ nơi tiền tuyến."
  },
  {
    "id": "L9_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Truyện Trung Đại & Thơ Hiện Đại",
    "category": "exam",
    "difficulty": "medium",
    "question": "Ngôn ngữ trong \"Bài thơ về tiểu đội xe không kính\" khác biệt với ngôn ngữ \"Đồng chí\" chủ yếu ở sắc thái nào?",
    "options": [
      "Tuân thủ chặt chẽ luật bằng trắc và đối xứng của thơ Đường",
      "Mang giọng điệu trẻ trung, sôi nổi, ngang tàng, giàu chất khẩu ngữ hiện đại so với giọng mộc mạc, lắng sâu của \"Đồng chí\"",
      "Nặng về dùng nhiều điển tích, điển cố Hán Việt cổ kính",
      "Chỉ sử dụng những từ láy buồn bã để diễn tả nỗi nhớ nhà"
    ],
    "correctIndex": 1,
    "hint": "Gắn với lứa tuổi mười tám đôi mươi của lính lái xe Trường Sơn.",
    "explanation": "Phạm Tiến Duật đưa trực tiếp khẩu ngữ đời thường (\"ừ thì\", \"mặc kệ\", \"phì phèo\", \"cười ha ha\") vào thơ, tạo nên giọng điệu tinh nghịch, khỏe khoắn đặc trưng của thế hệ chống Mỹ."
  },
  {
    "id": "L9_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Truyện Trung Đại & Thơ Hiện Đại",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nếu xét vai trò của chi tiết \"cái bóng\" (Chuyện người con gái Nam Xương) và chi tiết \"một trái tim\" (Bài thơ về tiểu đội xe không kính), nhận định nào chính xác?",
    "options": [
      "Cả hai đều chỉ mang nghĩa tả thực, không chứa đựng ý nghĩa biểu tượng nào",
      "Cả hai đều xuất hiện ngay ở câu mở đầu nhằm giới thiệu quê quán nhân vật",
      "Cả hai đều là yếu tố kì ảo giúp nhân vật vượt thoát khỏi cái chết",
      "\"Cái bóng\" là chi tiết cốt truyện dẫn dắt bi kịch và giải oan; \"một trái tim\" là hình ảnh hoán dụ - biểu tượng kết tinh chủ đề bài thơ"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt chức năng của chi tiết tự sự và hình ảnh biểu tượng trữ tình.",
    "explanation": "Trong truyện tự sự của Nguyễn Dữ, cái bóng vận hành toàn bộ chuỗi thắt nút - mở nút; trong thơ trữ tình của Phạm Tiến Duật, trái tim là nhãn tự tụ hội sức mạnh yêu nước của người lính."
  },
  {
    "id": "L9_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Truyện Trung Đại & Thơ Hiện Đại",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điểm gặp gỡ về nghệ thuật miêu tả con người trong \"Truyện Kiều\" (Chị em Thúy Kiều) và \"Lục Vân Tiên\" (đoạn cứu Kiều Nguyệt Nga) là gì?",
    "options": [
      "Đều viết bằng chữ Hán và in trong cùng một tuyển tập thế kỉ XVIII",
      "Đều phản ánh chuẩn mực thẩm mĩ và lí tưởng đạo đức của xã hội phong kiến qua thể thơ lục bát",
      "Đều hoàn toàn phủ nhận mọi giá trị truyền thống về hiếu nghĩa và tiết hạnh",
      "Đều sử dụng bút pháp hiện thực trần trụi không có hình ảnh ước lệ"
    ],
    "correctIndex": 1,
    "hint": "Cả hai đều là truyện thơ Nôm lục bát xuất sắc.",
    "explanation": "Dù phong cách nghệ thuật khác nhau (bác học tinh tế so với bình dân mộc mạc), cả Nguyễn Du và Nguyễn Đình Chiểu đều viết lục bát điêu luyện để tôn vinh vẻ đẹp tài sắc, nhân nghĩa."
  },
  {
    "id": "L9_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập Chặng 1: Truyện Trung Đại & Thơ Hiện Đại",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhận định nào khái quát đúng nhất hành trình văn học trong Chặng 1 (từ truyện trung đại đến thơ hiện đại)?",
    "options": [
      "Chuyển từ việc phản ánh bi kịch cá nhân và khí phách anh hùng trong xã hội cũ sang ca ngợi vẻ đẹp tình đồng chí và chủ nghĩa anh hùng cách mạng",
      "Chỉ tập trung miêu tả thiên nhiên thuần túy mà không quan tâm tới con người",
      "Hoàn toàn rời bỏ truyền thống yêu nước và lòng nhân ái của dân tộc",
      "Chuyển từ thơ tự do hiện đại quay về dùng thơ Đường luật và truyền kì chữ Hán"
    ],
    "correctIndex": 0,
    "hint": "So sánh trung tâm hình tượng giữa nửa đầu (thế kỉ XVI - XIX) và nửa sau (thế kỉ XX).",
    "explanation": "Văn học trung đại cất tiếng thương xót thân phận phụ nữ và ngợi ca anh hùng nghĩa hiệp; thơ hiện đại thời kháng chiến tiếp nối truyền thống yêu nước, làm tỏa sáng hình tượng anh bộ đội Cụ Hồ."
  },
  {
    "id": "L9_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ song thất lục bát & thơ tám chữ (GDPT 2018)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một khổ thơ hoàn chỉnh của thể thơ song thất lục bát gồm mấy dòng và số tiếng từng dòng như thế nào?",
    "options": [
      "4 dòng: xen kẽ một dòng 6 tiếng và một dòng 8 tiếng (6 - 8 - 6 - 8)",
      "4 dòng: mỗi dòng đều có đúng 8 tiếng (8 - 8 - 8 - 8)",
      "4 dòng: hai dòng đầu 7 tiếng, dòng thứ ba 6 tiếng, dòng thứ tư 8 tiếng (7 - 7 - 6 - 8)",
      "8 dòng: mỗi dòng có đúng 7 tiếng theo luật Đường"
    ],
    "correctIndex": 2,
    "hint": "Đọc ngay tên gọi: \"song thất\" (hai câu bảy) + \"lục bát\" (câu sáu, câu tám).",
    "explanation": "Thể thơ song thất lục bát là thể thơ dân tộc độc đáo của Việt Nam, mỗi khổ 4 dòng gồm cặp song thất (7 - 7) kết hợp cặp lục bát (6 - 8)."
  },
  {
    "id": "L9_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ song thất lục bát & thơ tám chữ (GDPT 2018)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai câu thơ 7 tiếng (cặp song thất) trong thể thơ song thất lục bát thường ngắt nhịp phổ biến theo kiểu nào?",
    "options": [
      "Nhịp 3/4 (hoặc 3/2/2)",
      "Nhịp 2/2/2/2 đều đặn",
      "Không có nhịp điệu cố định, ngắt tùy ý từng từ",
      "Nhịp 4/3 cố định như thơ thất ngôn Đường luật"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ: \"Thuở trời đất / nổi cơn gió bụi, / Khách má hồng / nhiều nỗi truân chuyên\".",
    "explanation": "Nhịp lẻ 3/4 (hoặc 3/2/2) là nét đặc trưng tạo nên âm điệu trầm bổng, da diết, giàu sức biểu cảm của hai câu thất trong song thất lục bát."
  },
  {
    "id": "L9_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ song thất lục bát & thơ tám chữ (GDPT 2018)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong thể thơ song thất lục bát, tác phẩm kinh điển nào của văn học trung đại Việt Nam được xem là đỉnh cao tiêu biểu nhất?",
    "options": [
      "\"Bình Ngô đại cáo\" (Nguyễn Trãi) và \"Hịch tướng sĩ\" (Trần Quốc Tuấn)",
      "\"Chinh phụ ngâm\" (bản dịch Đoàn Thị Điểm) và \"Cung oán ngâm khúc\" (Nguyễn Gia Thiều)",
      "\"Qua Đèo Ngang\" (Bà Huyện Thanh Quan) và \"Bạn đến chơi nhà\" (Nguyễn Khuyến)",
      "\"Truyện Kiều\" (Nguyễn Du) và \"Lục Vân Tiên\" (Nguyễn Đình Chiểu)"
    ],
    "correctIndex": 1,
    "hint": "Hai khúc ngâm nổi tiếng thế kỉ XVIII viết bằng song thất lục bát.",
    "explanation": "Thể song thất lục bát đặc biệt phù hợp diễn tả nỗi niềm sầu thương, oán trách, hoài niệm nên đã làm nên thành công rực rỡ của thể loại ngâm khúc (\"Chinh phụ ngâm\", \"Cung oán ngâm khúc\")."
  },
  {
    "id": "L9_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ song thất lục bát & thơ tám chữ (GDPT 2018)",
    "category": "application",
    "difficulty": "medium",
    "question": "Quan sát khổ thơ sau: \"Thuở trời đất nổi cơn gió bụi / Khách má hồng nhiều nỗi truân chuyên / Xanh kia thăm thẳm từng trên / Vì ai gây dựng cho nên nỗi này\". Cách gieo vần trong khổ thơ này thể hiện quy luật nào?",
    "options": [
      "Chỉ gieo vần giữa dòng thứ nhất và dòng thứ tư",
      "Hoàn toàn không gieo vần giữa các dòng trong cùng một khổ",
      "Vừa có vần trắc ở cặp song thất (bụi - nỗi) vừa có vần bằng nối sang cặp lục bát (truyên/trên - nên), kết hợp vần lưng và vần chân",
      "Chỉ sử dụng duy nhất vần chân bằng ở cuối tất cả bốn dòng thơ"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu tiếng cuối câu 1 với tiếng 5 câu 2, tiếng cuối câu 2 với tiếng cuối câu 3, tiếng cuối câu 3 với tiếng 6 câu 4.",
    "explanation": "Song thất lục bát có hệ thống vần rất phong phú: \"bụi - nỗi\" (vần trắc), \"chuyên - trên\" (vần chân bằng), \"trên - nên\" (vần lưng bằng), tạo nhạc tính ngân nga, quấn quýt."
  },
  {
    "id": "L9_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ song thất lục bát & thơ tám chữ (GDPT 2018)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc điểm nổi bật về hình thức của thể thơ tám chữ hiện đại là gì?",
    "options": [
      "Mỗi dòng phải tuân theo luật đối thanh nghiêm ngặt giữa câu 3 - 4 và 5 - 6",
      "Chỉ cho phép gieo vần trắc ở tiếng cuối câu",
      "Toàn bài chỉ được phép có đúng 8 dòng thơ",
      "Mỗi dòng có 8 tiếng, ngắt nhịp linh hoạt, gieo vần đa dạng (vần liền, vần cách, vần ôm) và số dòng mỗi khổ không gò bó"
    ],
    "correctIndex": 3,
    "hint": "Xuất hiện rực rỡ từ phong trào Thơ mới và tiếp nối trong thơ hiện đại.",
    "explanation": "Thơ tám chữ phá vỡ tính gò bó của thơ cổ điển: giữ khung 8 tiếng đều đặn nhưng rất linh hoạt về nhịp (3/2/3, 3/5, 4/4...), vần và số câu, thích hợp bộc lộ cảm xúc phóng khoáng, lắng sâu."
  },
  {
    "id": "L9_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ song thất lục bát & thơ tám chữ (GDPT 2018)",
    "category": "application",
    "difficulty": "medium",
    "question": "Khổ thơ: \"Và tôi nhớ những mùa hoa phượng đỏ / Gọi tuổi thơ quay trở lại sân trường / Tiếng ve kêu nghe nao nức vấn vương / Dòng lưu bút thấm bao niềm thương nhớ\" được gieo vần theo kiểu nào?",
    "options": [
      "Vần lưng (tiếng cuối câu trên vần với tiếng giữa câu dưới)",
      "Vần liền (câu 1 vần câu 2, câu 3 vần câu 4)",
      "Vần ôm (tiếng cuối câu 1 vần với câu 4, câu 2 vần với câu 3)",
      "Vần chéo/cách (câu 1 vần câu 3, câu 2 vần câu 4)"
    ],
    "correctIndex": 2,
    "hint": "Chú ý các tiếng cuối: đỏ - trường - vương - nhớ.",
    "explanation": "Cặp vần \"đỏ - nhớ\" ôm lấy cặp vần \"trường - vương\" tạo thành kiểu vần ôm (a - b - b - a), rất thường gặp trong thơ tám chữ hiện đại."
  },
  {
    "id": "L9_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ song thất lục bát & thơ tám chữ (GDPT 2018)",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách ngắt nhịp nào sau đây phù hợp nhất với câu thơ tám chữ: \"Mùa xuân về / nghe rộn rã / quanh ta\"?",
    "options": [
      "Nhịp 3/3/2 giàu nhạc tính nhẹ nhàng, tươi vui",
      "Nhịp 1/7 gây cảm giác ngắt quãng đứt đoạn",
      "Nhịp 7/1 tạo âm hưởng dồn dập hoảng hốt",
      "Nhịp 6/2 khiến cụm động từ bị xé lẻ vô nghĩa"
    ],
    "correctIndex": 0,
    "hint": "Ngắt nhịp phải đảm bảo trọn vẹn cụm từ và mạch cảm xúc.",
    "explanation": "Nhịp 3/3/2 tôn lên từng lớp ý: thời điểm (Mùa xuân về) – âm thanh cảm nhận (nghe rộn rã) – không gian lan tỏa (quanh ta)."
  },
  {
    "id": "L9_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ song thất lục bát & thơ tám chữ (GDPT 2018)",
    "category": "application",
    "difficulty": "medium",
    "question": "So với thể thơ lục bát (6 - 8), vì sao thể thơ tám chữ thường gợi cảm giác hiện đại, rộng mở và giàu sức kể - tả hơn?",
    "options": [
      "Vì thơ tám chữ không cần có vần điệu hay thanh điệu",
      "Vì thơ tám chữ hoàn toàn không sử dụng biện pháp tu từ",
      "Vì dung lượng 8 tiếng mỗi dòng rộng rãi, cách ngắt nhịp đa dạng không bị đóng khung vào nhịp chẵn 2/2/2",
      "Vì thơ tám chữ chỉ được phép viết về các chủ đề khoa học công nghệ"
    ],
    "correctIndex": 2,
    "hint": "So sánh độ dài câu thơ và khả năng biến hóa tiết tấu.",
    "explanation": "Khung 8 tiếng cho phép nhà thơ triển khai hình ảnh dài hơi, phối hợp tự do nhịp chẵn - lẻ, rất phù hợp với hơi thở thơ mới và thơ hiện đại."
  },
  {
    "id": "L9_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ song thất lục bát & thơ tám chữ (GDPT 2018)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong hai dòng lục bát của một khổ song thất lục bát, quy luật thanh điệu của các tiếng thứ 2, 4, 6, 8 vẫn tuân theo nguyên tắc nào?",
    "options": [
      "Tiếng 2 (bằng), tiếng 4 (trắc), tiếng 6 (bằng), tiếng 8 (bằng) theo mô hình B - T - B - B",
      "Không có bất kì quy luật bằng - trắc nào",
      "Tất cả các tiếng chẵn đều phải mang thanh trắc",
      "Tiếng 2 (trắc), tiếng 4 (bằng), tiếng 6 (trắc), tiếng 8 (trắc)"
    ],
    "correctIndex": 0,
    "hint": "Nhớ quy tắc \"nhị tứ lục phân minh\" trong thơ lục bát.",
    "explanation": "Dù đứng trong khổ song thất lục bát, cặp 6 - 8 vẫn tuân thủ hòa thanh lục bát chuẩn (tiếng 2 bằng, tiếng 4 trắc, tiếng 6 bằng, tiếng 8 bằng) để giữ độ êm ái, mềm mại."
  },
  {
    "id": "L9_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ song thất lục bát & thơ tám chữ (GDPT 2018)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đọc hiểu một bài thơ tám chữ trong đề thi GDPT 2018, yếu tố nào cần được ưu tiên phân tích để hiểu rõ tâm trạng chủ thể trữ tình?",
    "options": [
      "Chỉ tóm tắt lại số lần xuất hiện của dấu phẩy",
      "Nhịp điệu, vần điệu, hình ảnh giàu tính biểu tượng, từ ngữ đặc sắc và giọng điệu xuyên suốt bài thơ",
      "Chỉ đếm tổng số chữ cái có trong nhan đề bài thơ",
      "Chỉ tìm năm sinh của các nhân vật xuất hiện ngoài đời thực"
    ],
    "correctIndex": 1,
    "hint": "Gắn với đặc trưng thẩm mĩ của văn bản thơ trữ tình.",
    "explanation": "Phân tích thơ đòi hỏi kết nối hài hòa giữa hình thức nghệ thuật (nhịp, vần, từ ngữ, biện pháp tu từ) và chiều sâu cảm xúc, tư tưởng của chủ thể trữ tình."
  },
  {
    "id": "L9_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bếp lửa (Bằng Việt) - Tình bà cháu & mạch cảm xúc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ \"Bếp lửa\" được Bằng Việt sáng tác năm nào và trong hoàn cảnh nào?",
    "options": [
      "Năm 1963, khi tác giả đang là sinh viên du học ngành luật ở Liên Xô",
      "Năm 1978, khi tác giả sống tại Thành phố Hồ Chí Minh",
      "Năm 1954, ngay sau chiến thắng Điện Biên Phủ",
      "Năm 1948, khi tác giả chiến đấu ở chiến khu Việt Bắc"
    ],
    "correctIndex": 0,
    "hint": "Nỗi nhớ quê hương và người bà của chàng du học sinh xa xứ.",
    "explanation": "Bằng Việt sáng tác \"Bếp lửa\" năm 1963 khi đang học đại học ở Liên Xô, giữa mùa đông tuyết lạnh xa nhà nên nỗi nhớ bếp lửa quê hương và người bà càng tha thiết."
  },
  {
    "id": "L9_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bếp lửa (Bằng Việt) - Tình bà cháu & mạch cảm xúc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thể thơ chủ đạo của bài thơ \"Bếp lửa\" là gì?",
    "options": [
      "Thơ lục bát truyền thống",
      "Thơ ngũ ngôn tứ tuyệt",
      "Thơ song thất lục bát",
      "Thơ tám chữ kết hợp linh hoạt một số câu bảy, chín, mười tiếng"
    ],
    "correctIndex": 3,
    "hint": "Quan sát độ dài câu thơ: \"Một bếp lửa chờn vờn sương sớm / Một bếp lửa ấp iu nồng đượm\".",
    "explanation": "Bằng Việt dùng thể thơ tám chữ biến thể (có câu 7, 9, 10 tiếng) để nhịp thơ tự nhiên theo dòng hồi tưởng dạt dào của người cháu."
  },
  {
    "id": "L9_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bếp lửa (Bằng Việt) - Tình bà cháu & mạch cảm xúc",
    "category": "application",
    "difficulty": "medium",
    "question": "Ba câu thơ mở đầu: \"Một bếp lửa chờn vờn sương sớm / Một bếp lửa ấp iu nồng đượm / Cháu thương bà biết mấy nắng mưa\" sử dụng điệp ngữ và từ láy nào để khơi nguồn hồi tưởng?",
    "options": [
      "Điệp từ \"cháu\" kết hợp các từ tượng thanh dữ dội",
      "Phép nói quá phóng đại kích thước căn bếp",
      "Điệp ngữ \"Một bếp lửa\" kết hợp các từ láy \"chờn vờn\", \"ấp iu\" giàu hình ảnh và hơi ấm tình thân",
      "Phép tương phản gay gắt giữa lửa đỏ và tuyết trắng"
    ],
    "correctIndex": 2,
    "hint": "Từ láy \"ấp iu\" vừa tả đôi tay khéo léo vừa gợi tấm lòng nâng niu của bà.",
    "explanation": "Điệp ngữ \"Một bếp lửa\" gợi hình ảnh thiêng liêng xuyên suốt bài thơ; \"chờn vờn\" gợi khói sương buổi sớm, còn \"ấp iu\" diễn tả đôi tay kiên nhẫn nhóm lửa và tình thương dịu dàng của bà."
  },
  {
    "id": "L9_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bếp lửa (Bằng Việt) - Tình bà cháu & mạch cảm xúc",
    "category": "application",
    "difficulty": "medium",
    "question": "Mạch cảm xúc xuyên suốt bài thơ \"Bếp lửa\" vận động theo trình tự nào?",
    "options": [
      "Chỉ dừng lại ở việc tả cảnh sinh hoạt một buổi sáng duy nhất",
      "Đi từ sự oán trách chiến tranh sang sự thờ ơ với quê hương",
      "Từ tương lai quay ngược về thời tiền sử của loài người",
      "Từ hiện tại nhớ về quá khứ (những kỉ niệm tuổi thơ sống bên bà), suy ngẫm về cuộc đời bà rồi quay về hiện tại với nỗi nhớ khôn nguôi"
    ],
    "correctIndex": 3,
    "hint": "Cấu trúc hồi tưởng đan xen hiện tại rất đặc trưng của thơ trữ tình.",
    "explanation": "Bài thơ mở đầu bằng hình ảnh bếp lửa gợi kỉ niệm ấu thơ gian khó (đói mòn đói mỏi, giặc đốt làng), lắng sâu suy ngẫm về \"bếp lửa lòng bà\" và khép lại bằng câu hỏi tu từ da diết ở hiện tại."
  },
  {
    "id": "L9_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bếp lửa (Bằng Việt) - Tình bà cháu & mạch cảm xúc",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh \"bếp lửa\" và câu nói \"Lên bốn tuổi cháu đã quen mùi khói / Năm ấy là năm đói mòn đói mỏi\" gợi nhắc kí ức lịch sử nào của dân tộc?",
    "options": [
      "Cuộc kháng chiến chống Mỹ tại đường Trường Sơn năm 1969",
      "Nạn đói khủng khiếp năm 1945 và những năm tháng kháng chiến chống Pháp gian khổ",
      "Cuộc khởi nghĩa Tây Sơn cuối thế kỉ XVIII",
      "Thời kì Đổi mới kinh tế sau năm 1986"
    ],
    "correctIndex": 1,
    "hint": "Nhớ câu: \"Bố đi đánh xe, khô rạc ngựa gầy\".",
    "explanation": "Tuổi thơ của người cháu gắn liền với những năm tháng đất nước chìm trong nạn đói 1945 và giặc đốt làng cháy tàn cháy rụi, càng làm nổi bật đức hi sinh kiên cường của người bà."
  },
  {
    "id": "L9_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bếp lửa (Bằng Việt) - Tình bà cháu & mạch cảm xúc",
    "category": "application",
    "difficulty": "medium",
    "question": "Lời dặn dò của bà khi giặc đốt làng: \"Bố ở chiến khu, bố còn việc bố / Mày có viết thư chớ kể này, kể nọ / Cứ bảo nhà vẫn được bình yên\" thể hiện phẩm chất gì của người bà?",
    "options": [
      "Tấm lòng giàu đức hi sinh, kiên cường, tần tảo gánh vác hậu phương để con yên tâm đánh giặc",
      "Sự sợ hãi không dám nhắc đến chiến trường xa",
      "Sự giấu giếm ích kỉ không muốn chia sẻ chuyện gia đình",
      "Tính cách thờ ơ trước sự mất mát của ngôi nhà bị cháy"
    ],
    "correctIndex": 0,
    "hint": "Tiêu biểu cho vẻ đẹp người phụ nữ Việt Nam nơi hậu phương.",
    "explanation": "Lời bà mộc mạc mà phi thường: bà chấp nhận chịu đựng mọi khó khăn, dựng lại túp lều tranh nơi quê nghèo để con trai yên lòng ngoài chiến khu."
  },
  {
    "id": "L9_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bếp lửa (Bằng Việt) - Tình bà cháu & mạch cảm xúc",
    "category": "application",
    "difficulty": "medium",
    "question": "Âm thanh \"tiếng tu hú\" lặp lại trong bài thơ \"Bếp lửa\" có tác dụng biểu cảm gì?",
    "options": [
      "Báo hiệu ngày hội mùa thu vui tươi sắp diễn ra ở làng quê",
      "Khẳng định gia đình tác giả nuôi nhiều chim rừng trong vườn",
      "Khơi dậy nỗi nhớ khắc khoải, làm sâu đậm hơn cảnh vắng vẻ, buồn thương của hai bà cháu trong mùa hè xa vắng",
      "Tạo âm thanh ồn ào gây khó chịu cho người cháu đang học bài"
    ],
    "correctIndex": 2,
    "hint": "Nhớ câu: \"Tu hú ơi! Chẳng đến ở cùng bà / Kêu chi hoài trên những cánh đồng xa?\".",
    "explanation": "Tiếng tu hú gọi hè đồng vọng khắp không gian như khắc sâu hơn sự trống trải, thiếu vắng người thân và càng tô đậm tình bà cháu nương tựa vào nhau."
  },
  {
    "id": "L9_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bếp lửa (Bằng Việt) - Tình bà cháu & mạch cảm xúc",
    "category": "application",
    "difficulty": "hard",
    "question": "Vì sao ở phần suy ngẫm cuối bài, tác giả lại chuyển từ hình ảnh \"bếp lửa\" sang \"ngọn lửa\": \"Rồi sớm rồi chiều lại bếp lửa bà nhen / Một ngọn lửa, lòng bà luôn ủ sẵn / Một ngọn lửa chứa niềm tin dai dẳng\"?",
    "options": [
      "Vì ngọn lửa ở quê bị gió thổi tắt nên bà phải đốt lại nhiều lần",
      "Vì \"ngọn lửa\" chỉ ánh sáng đèn điện hiện đại ở thành phố",
      "Vì từ ngọn lửa vật chất cụ thể đã nâng lên thành ngọn lửa tinh thần bất diệt: tình yêu thương, ý chí sống và niềm tin tương lai của bà",
      "Vì tác giả muốn tránh lặp từ mà không có thay đổi nào về ý nghĩa"
    ],
    "correctIndex": 2,
    "hint": "Chú ý sự chuyển nghĩa từ nghĩa thực sang nghĩa biểu tượng.",
    "explanation": "Đây là sự thăng hoa tư tưởng: bếp lửa nhóm nồi khoai, nồi sắn đã hóa thành \"ngọn lửa\" sưởi ấm tâm hồn, thắp lên niềm tin và nâng bước người cháu suốt cuộc đời."
  },
  {
    "id": "L9_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bếp lửa (Bằng Việt) - Tình bà cháu & mạch cảm xúc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khổ thơ kết: \"Giờ cháu đã đi xa. Có ngọn khói trăm tàu / Có lửa trăm nhà, niềm vui trăm ngả / Nhưng vẫn chẳng lúc nào quên nhắc nhở / — Sớm mai này, bà nhóm bếp lên chưa?\" thể hiện tình cảm gì?",
    "options": [
      "Người cháu cảm thấy buồn chán vì cuộc sống du học thiếu thốn vật chất",
      "Dù trưởng thành giữa thế giới rộng lớn tiện nghi, người cháu vẫn luôn hướng về cội nguồn và nhớ thương bà da diết",
      "Người cháu khẳng định bếp lửa quê nhà sáng hơn ánh đèn trăm tàu",
      "Người cháu muốn bỏ học về quê ngay lập tức để phụ bà nhóm bếp"
    ],
    "correctIndex": 1,
    "hint": "Chú ý tương phản giữa \"trăm tàu, trăm nhà, trăm ngả\" với \"một\" bếp lửa của bà.",
    "explanation": "Điệp từ \"trăm\" nhấn mạnh sự rộng lớn của cuộc đời mới, nhưng càng không gì thay thế được bếp lửa bình dị của bà — biểu tượng thiêng liêng của gia đình và quê hương."
  },
  {
    "id": "L9_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Bếp lửa (Bằng Việt) - Tình bà cháu & mạch cảm xúc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong câu thơ \"Ôi kì lạ và thiêng liêng – bếp lửa!\", vì sao bếp lửa lại được tác giả gọi là \"kì lạ và thiêng liêng\"?",
    "options": [
      "Vì chỉ có người cháu mới biết cách thắp sáng bếp lửa đó",
      "Vì bếp lửa tự cháy quanh năm mà không cần củi hay rơm",
      "Vì từ một vật dụng nấu ăn bình thường, bếp lửa kết tinh tình bà, kí ức tuổi thơ, sức sống bền bỉ và niềm tin không bao giờ tắt",
      "Vì bếp lửa được làm từ loại đá quý hiếm có phép màu truyền thuyết"
    ],
    "correctIndex": 2,
    "hint": "Phát hiện vẻ đẹp lớn lao ẩn sau những điều dung dị đời thường.",
    "explanation": "Bằng trái tim biết ơn, người cháu nhận ra sự kì diệu của tình yêu thương: ngọn lửa bình dị của bà nuôi dưỡng cả thể xác lẫn tâm hồn cháu trưởng thành."
  },
  {
    "id": "L9_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Ánh trăng (Nguyễn Duy) - Vẻ đẹp triết lí & đạo lí ân nghĩa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ \"Ánh trăng\" của Nguyễn Duy được sáng tác năm nào và ở đâu?",
    "options": [
      "Năm 1990, khi tác giả đang công tác tại Hà Nội",
      "Năm 1948, tại chiến khu Việt Bắc",
      "Năm 1978, tại Thành phố Hồ Chí Minh (sau ba năm đất nước thống nhất)",
      "Năm 1969, tại tuyến đường Trường Sơn"
    ],
    "correctIndex": 2,
    "hint": "Gắn với hoàn cảnh người lính rời rừng về sống giữa phố thị hiện đại.",
    "explanation": "Nguyễn Duy viết \"Ánh trăng\" năm 1978 tại TP.HCM — thời điểm hòa bình đã lập lại, đặt ra lời nhắc nhở thấm thía về quá khứ nghĩa tình."
  },
  {
    "id": "L9_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Ánh trăng (Nguyễn Duy) - Vẻ đẹp triết lí & đạo lí ân nghĩa",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ \"Ánh trăng\" được viết theo thể thơ nào?",
    "options": [
      "Thơ lục bát",
      "Thơ tự do không đều tiếng",
      "Thơ tám chữ",
      "Thơ năm chữ (ngũ ngôn hiện đại)"
    ],
    "correctIndex": 3,
    "hint": "Đếm số tiếng câu: \"Hồi nhỏ sống với đồng / với sông rồi với bể\".",
    "explanation": "Thể thơ năm chữ với nhịp điệu nhẹ nhàng, kết hợp yếu tố tự sự và trữ tình tạo nên giọng thơ tâm tình, lắng sâu, dễ đi vào lòng người."
  },
  {
    "id": "L9_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Ánh trăng (Nguyễn Duy) - Vẻ đẹp triết lí & đạo lí ân nghĩa",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong hai khổ thơ đầu bài \"Ánh trăng\", mối quan hệ giữa con người và vầng trăng trong tuổi thơ và những năm chiến tranh là mối quan hệ như thế nào?",
    "options": [
      "Coi trăng như đối tượng nghiên cứu thiên văn học",
      "Sợ hãi vì ánh trăng gợi nhắc những đêm rừng âm u",
      "Xa lạ, thờ ơ vì con người chỉ thích ánh sáng điện",
      "Gắn bó hồn nhiên, tri kỉ, bình dị như bạn thân: \"ngỡ không bao giờ quên / cái vầng trăng tình nghĩa\""
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu: \"Hồi chiến tranh ở rừng / vầng trăng thành tri kỉ\".",
    "explanation": "Trăng đi cùng tuổi thơ hồn nhiên (\"với đồng, với sông, với bể\") và chia sẻ mọi gian lao giữa núi rừng chiến tranh, trở thành biểu tượng của thiên nhiên và quá khứ nghĩa tình."
  },
  {
    "id": "L9_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Ánh trăng (Nguyễn Duy) - Vẻ đẹp triết lí & đạo lí ân nghĩa",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự thay đổi trong lối sống khiến con người vô tình quên đi vầng trăng được thể hiện qua chi tiết nào ở khổ thơ thứ ba?",
    "options": [
      "\"Đèn tắt tối om om / cả nhà chạy ra sân\"",
      "\"Mây đen kéo kín trời / không thấy trăng đâu nữa\"",
      "\"Từ hồi về thành phố / quen ánh điện cửa gương / vầng trăng đi qua ngõ / như người dưng qua đường\"",
      "\"Chợ đông vui tấp nập / không ai nhìn lên trời\""
    ],
    "correctIndex": 2,
    "hint": "Chú ý phép so sánh đầy xót xa: \"như người dưng qua đường\".",
    "explanation": "Cuộc sống đầy đủ tiện nghi (\"ánh điện cửa gương\") đã vô tình làm phai nhạt kí ức đẹp, biến vầng trăng \"tri kỉ\" ngày xưa thành xa lạ như \"người dưng\"."
  },
  {
    "id": "L9_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Ánh trăng (Nguyễn Duy) - Vẻ đẹp triết lí & đạo lí ân nghĩa",
    "category": "application",
    "difficulty": "medium",
    "question": "Tình huống bất ngờ nào đóng vai trò bước ngoặt tạo nên cao trào cảm xúc trong bài thơ \"Ánh trăng\"?",
    "options": [
      "Nhân vật trữ tình đi tàu điện qua cầu sông Hồng ban đêm",
      "Phòng bị mất điện bất ngờ (\"đèn điện tắt\"), con người vội vã mở cửa sổ thì \"đột ngột vầng trăng tròn\"",
      "Một trận mưa bão lớn làm vỡ hết cửa kính căn phòng",
      "Người lính nhận được bức thư từ một người bạn cũ ngoài chiến trường"
    ],
    "correctIndex": 1,
    "hint": "Khổ thơ thứ tư mở ra cuộc đối diện lặng lẽ giữa người và trăng.",
    "explanation": "Việc \"thình lình đèn điện tắt\" là tình huống nghệ thuật tự nhiên mà sâu sắc: khi ánh sáng nhân tạo biến mất, ánh sáng vĩnh hằng của vầng trăng quá khứ mới hiện ra nguyên vẹn."
  },
  {
    "id": "L9_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Ánh trăng (Nguyễn Duy) - Vẻ đẹp triết lí & đạo lí ân nghĩa",
    "category": "application",
    "difficulty": "medium",
    "question": "Tư thế \"Ngửa mặt lên nhìn mặt / có cái gì rưng rưng\" diễn tả trạng thái tâm lí gì của nhân vật trữ tình?",
    "options": [
      "Sự kiêu hãnh vì mình đã đạt được cuộc sống thành thị giàu sang",
      "Sự đối diện chân thành với chính mình, xúc động, nghẹn ngào và ân hận khi gặp lại quá khứ nghĩa tình",
      "Sự khó chịu vì ánh trăng chiếu thẳng vào mắt gây chói",
      "Sự bàng quan không còn nhận ra đó là vầng trăng năm xưa"
    ],
    "correctIndex": 1,
    "hint": "Hai từ \"mặt\" trong cùng một dòng thơ: mặt người đối diện mặt trăng.",
    "explanation": "Khoảnh khắc \"mặt đối mặt\" khiến lòng người \"rưng rưng\" xúc động, như gặp lại một người bạn tri kỉ bị lãng quên, khơi dậy cả suối nguồn kí ức đồng ruộng, sông bể, rừng núi."
  },
  {
    "id": "L9_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Ánh trăng (Nguyễn Duy) - Vẻ đẹp triết lí & đạo lí ân nghĩa",
    "category": "application",
    "difficulty": "medium",
    "question": "Ý nghĩa biểu tượng của cụm từ \"trăng cứ tròn vành vạnh\" ở khổ thơ cuối bài \"Ánh trăng\" là gì?",
    "options": [
      "Nhắc nhở con người nên xây cửa sổ hình tròn để đón gió",
      "Khẳng định mặt trăng ngoài vũ trụ luôn ở trạng thái rằm quanh năm",
      "Tượng trưng cho quá khứ đẹp đẽ, thủy chung, nguyên vẹn và độ lượng dù con người có lúc vô tình",
      "Ám chỉ cuộc đời con người không bao giờ có thay đổi"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu vẻ \"tròn vành vạnh\" với sự \"vô tình\" của con người.",
    "explanation": "Vầng trăng vẫn vẹn nguyên nhân hậu như thiên nhiên và quá khứ nghĩa tình, không một lời trách móc dù con người đã lãng quên trong phút chốc."
  },
  {
    "id": "L9_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Ánh trăng (Nguyễn Duy) - Vẻ đẹp triết lí & đạo lí ân nghĩa",
    "category": "application",
    "difficulty": "hard",
    "question": "Câu thơ cuối: \"Ánh trăng im phăng phắc / đủ cho ta giật mình\" có chiều sâu nghệ thuật và triết lí như thế nào?",
    "options": [
      "Ánh trăng không có âm thanh nên làm người đọc cảm thấy nhàm chán",
      "Con người giật mình vì sợ bóng tối khi điện vẫn chưa có lại",
      "Lời phê phán gay gắt dành riêng cho những người sống ở thành phố",
      "Sự im lặng nghiêm khắc mà bao dung của ánh trăng khiến lương tâm con người tự thức tỉnh, ăn năn về lẽ sống ân nghĩa"
    ],
    "correctIndex": 3,
    "hint": "Phân tích sức nặng của hai chữ \"giật mình\".",
    "explanation": "Cái \"giật mình\" là sự tự vấn lương tâm quý giá: nhắc nhở mỗi người dù sống trong hoàn cảnh hiện đại đủ đầy vẫn không được phép phản bội quá khứ, phải giữ trọn đạo lí \"uống nước nhớ nguồn\"."
  },
  {
    "id": "L9_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Ánh trăng (Nguyễn Duy) - Vẻ đẹp triết lí & đạo lí ân nghĩa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Việc Nguyễn Duy viết hoa chữ cái đầu bài thơ và hiếm khi dùng dấu chấm, phẩy trong suốt các khổ thơ có dụng ý gì?",
    "options": [
      "Do tác giả quên các quy tắc chính tả thông thường của tiếng Việt",
      "Để tăng tốc độ đọc khiến bài thơ giống một bài vè thiếu nhi",
      "Để ngăn cách rạch ròi từng câu chuyện khác nhau trong mỗi dòng",
      "Tạo dòng cảm xúc liền mạch, tự nhiên như lời tâm sự, suy tư chảy trôi liên tục từ kí ức đến hiện tại"
    ],
    "correctIndex": 3,
    "hint": "Chú ý chữ \"Hồi\", \"Từ\", \"Thình\", \"Ngửa\", \"Trăng\" viết hoa đầu khổ.",
    "explanation": "Cấu trúc giản lược dấu câu giúp mạch thơ trôi chảy như dòng hồi tưởng không bị đứt đoạn, chỉ tạo nhịp nghỉ sâu lắng ở chữ \"giật mình\" cuối bài."
  },
  {
    "id": "L9_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Ánh trăng (Nguyễn Duy) - Vẻ đẹp triết lí & đạo lí ân nghĩa",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh hình ảnh vầng trăng trong \"Đồng chí\" (Chính Hữu) và \"Ánh trăng\" (Nguyễn Duy), nhận định nào chính xác?",
    "options": [
      "Trong \"Ánh trăng\", trăng gắn với khẩu súng thép ngoài tiền tuyến",
      "Trong cả hai bài thơ, trăng đều chỉ được miêu tả như hiện tượng thời tiết mùa thu",
      "Trong \"Đồng chí\", trăng trách móc người lính đã quên quê hương",
      "Trong \"Đồng chí\", trăng là biểu tượng vẻ đẹp lãng mạn hòa cùng hiện thực chiến đấu; trong \"Ánh trăng\", trăng là biểu tượng quá khứ nghĩa tình và lời nhắc nhở lương tâm"
    ],
    "correctIndex": 3,
    "hint": "Đặt hình ảnh trăng vào đúng hoàn cảnh sáng tác của từng bài thơ.",
    "explanation": "Cùng viết về người lính, nhưng vầng trăng thời chiến (1948) nâng đỡ tâm hồn lãng mạn của chiến sĩ, còn vầng trăng thời bình (1978) mang chiều sâu triết lí tự vấn về đạo lí ân nghĩa."
  },
  {
    "id": "L9_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Mùa xuân nho nhỏ (Thanh Hải) - Khát vọng cống hiến",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ \"Mùa xuân nho nhỏ\" của Thanh Hải ra đời trong hoàn cảnh đặc biệt nào?",
    "options": [
      "Năm 1948, tại căn cứ địa Việt Bắc",
      "Mùa xuân năm 1963, khi nhà thơ đi du học nước ngoài",
      "Tháng 4 năm 1975, giữa niềm vui chiến thắng tại Sài Gòn",
      "Tháng 11 năm 1980, khi nhà thơ đang nằm trên giường bệnh và không lâu trước khi qua đời"
    ],
    "correctIndex": 3,
    "hint": "Chính hoàn cảnh ấy càng làm ước nguyện dâng hiến trở nên thiêng liêng.",
    "explanation": "Dù sức khỏe suy kiệt trên giường bệnh mùa đông năm 1980, Thanh Hải vẫn viết nên bản tình ca rộn ràng sức sống và khát vọng cống hiến cho cuộc đời."
  },
  {
    "id": "L9_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Mùa xuân nho nhỏ (Thanh Hải) - Khát vọng cống hiến",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ \"Mùa xuân nho nhỏ\" được viết theo thể thơ nào?",
    "options": [
      "Thơ tám chữ",
      "Thơ lục bát",
      "Thơ năm chữ (ngũ ngôn) với nhịp điệu trong sáng, mượt mà mang âm hưởng dân ca xứ Huế",
      "Thơ thất ngôn bát cú Đường luật"
    ],
    "correctIndex": 2,
    "hint": "Đếm tiếng câu mở đầu: \"Mọc giữa dòng sông xanh / Một bông hoa tím biếc\".",
    "explanation": "Thể thơ năm chữ gọn gàng, giàu nhạc tính gần với dân ca miền Trung giúp bộc lộ cảm xúc thiết tha, trẻ trung và chân thành."
  },
  {
    "id": "L9_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Mùa xuân nho nhỏ (Thanh Hải) - Khát vọng cống hiến",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu thơ đầu: \"Mọc giữa dòng sông xanh / Một bông hoa tím biếc\" sử dụng biện pháp nghệ thuật đặc sắc nào?",
    "options": [
      "Đảo ngữ (đưa động từ \"mọc\" lên đầu câu) làm nổi bật sức sống bất ngờ, tươi mới của bông hoa mùa xuân",
      "Nói giảm nói tránh để tả sự tàn úa cuối đông",
      "Chơi chữ đồng âm giữa \"xanh\" và \"biếc\"",
      "So sánh kép giữa dòng sông và bầu trời đêm"
    ],
    "correctIndex": 0,
    "hint": "Trật tự thông thường là \"Một bông hoa tím biếc mọc giữa dòng sông xanh\".",
    "explanation": "Đặt động từ \"mọc\" ở vị trí đầu tiên của bài thơ tạo ấn tượng về một sức sống bật lên kỳ diệu, hài hòa giữa màu xanh dịu của sông Hương và sắc tím biếc đặc trưng xứ Huế."
  },
  {
    "id": "L9_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Mùa xuân nho nhỏ (Thanh Hải) - Khát vọng cống hiến",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong khổ thơ đầu, hành động \"Từng giọt long lanh rơi / Tôi đưa tay tôi hứng\" thể hiện thái độ sống gì của nhà thơ?",
    "options": [
      "Thái độ lạnh nhạt trước tiếng chim hót giữa trời",
      "Sự nâng niu, trân trọng và khao khát thu nhận trọn vẹn vẻ đẹp, âm thanh tinh túy của mùa xuân",
      "Sự tò mò muốn đo lượng mưa đầu mùa rơi xuống sân vườn",
      "Nỗi buồn tiếc nuối vì những giọt nước mắt rơi trên má"
    ],
    "correctIndex": 1,
    "hint": "Chú ý nghệ thuật ẩn dụ chuyển đổi cảm giác (\"giọt\" âm thanh tiếng chim chiền chiện).",
    "explanation": "Từ \"giọt long lanh\" có thể hiểu là giọt sương xuân hay giọt âm thanh tiếng chim chiền chiện hóa hình; cử chỉ \"tôi hứng\" bộc lộ tâm hồn say mê, trân quý cuộc đời tha thiết."
  },
  {
    "id": "L9_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Mùa xuân nho nhỏ (Thanh Hải) - Khát vọng cống hiến",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai hình ảnh \"người cầm súng\" và \"người ra đồng\" trong khổ thơ thứ hai đại diện cho hai nhiệm vụ chiến lược nào của đất nước?",
    "options": [
      "Dạy học ở miền núi và giao thương đường biển",
      "Chiến đấu bảo vệ Tổ quốc và lao động sản xuất xây dựng đất nước",
      "Du lịch khám phá và nghiên cứu khoa học vũ trụ",
      "Sáng tác âm nhạc và biểu diễn nghệ thuật dân gian"
    ],
    "correctIndex": 1,
    "hint": "Chú ý hình ảnh \"lộc giắt đầy trên lưng\" và \"lộc trải dài nương mạ\".",
    "explanation": "\"Người cầm súng\" và \"người ra đồng\" là hai biểu tượng đẹp đẽ của mùa xuân đất nước: vừa bảo vệ biên cương vững chắc vừa cần mẫn vun trồng cuộc sống ấm no."
  },
  {
    "id": "L9_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Mùa xuân nho nhỏ (Thanh Hải) - Khát vọng cống hiến",
    "category": "application",
    "difficulty": "medium",
    "question": "Cụm từ \"mùa xuân nho nhỏ\" trong nhan đề và khổ thơ \"Ta làm con chim hót / Ta làm một cành hoa / Ta nhập vào hòa ca / Một nốt trầm xao xuyến\" mang ý nghĩa gì?",
    "options": [
      "Khẳng định mỗi người chỉ có thể làm những việc nhỏ bé vô ích",
      "Nói về một năm có mùa xuân ngắn hơn các mùa khác",
      "Ước nguyện khiêm nhường nhưng cao đẹp: đem phần tinh túy, tốt đẹp nhất của đời mình góp vào mùa xuân lớn của dân tộc",
      "Mong muốn được sống thu mình trong một khu vườn nhỏ tách biệt xã hội"
    ],
    "correctIndex": 2,
    "hint": "Chú ý sự đối sánh giữa \"mùa xuân nho nhỏ\" và \"mùa xuân lớn\", giữa \"một nốt trầm\" và bản \"hòa ca\".",
    "explanation": "Điệp từ \"ta làm\" kết hợp các hình ảnh bình dị (con chim, cành hoa, nốt trầm) thể hiện lẽ sống cống hiến tự nguyện, không phô trương, bền bỉ suốt cuộc đời."
  },
  {
    "id": "L9_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Mùa xuân nho nhỏ (Thanh Hải) - Khát vọng cống hiến",
    "category": "application",
    "difficulty": "medium",
    "question": "Việc chuyển đại từ xưng hô từ \"tôi\" (phần đầu) sang \"ta\" (phần sau) trong bài thơ \"Mùa xuân nho nhỏ\" có ý nghĩa gì?",
    "options": [
      "Tạo sự xa cách giữa tác giả và thiên nhiên xứ Huế",
      "Cho thấy nhà thơ muốn tỏ ra quyền uy với người đọc",
      "Do quy tắc bắt buộc của thể thơ năm chữ",
      "Khẳng định ước nguyện cống hiến không chỉ của riêng nhà thơ mà còn hòa chung vào khát vọng của cả cộng đồng, nhân dân"
    ],
    "correctIndex": 3,
    "hint": "Từ cảm nhận cá nhân (\"tôi đưa tay tôi hứng\") mở rộng thành lẽ sống chung (\"ta làm con chim hót\").",
    "explanation": "Chuyển từ \"tôi\" sang \"ta\" đánh dấu sự nâng tầm cảm xúc: cái tôi trữ tình nhỏ bé hòa vào cái ta lớn lao của đất nước, dân tộc."
  },
  {
    "id": "L9_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Mùa xuân nho nhỏ (Thanh Hải) - Khát vọng cống hiến",
    "category": "application",
    "difficulty": "hard",
    "question": "Hai câu thơ: \"Một mùa xuân nho nhỏ / Lặng lẽ dâng cho đời / Dù là tuổi hai mươi / Dù là khi tóc bạc\" khẳng định điều gì về tinh thần cống hiến?",
    "options": [
      "Sự cống hiến lặng thầm, không phân biệt tuổi tác, kéo dài bền bỉ suốt cả đời người",
      "Người lớn tuổi nên nghỉ ngơi hoàn toàn và không cần ước mơ",
      "Chỉ những người trẻ tuổi hai mươi mới có khả năng đóng góp cho đất nước",
      "Muốn cống hiến thành công thì phải được mọi người khen ngợi rầm rộ"
    ],
    "correctIndex": 0,
    "hint": "Chú ý hai chữ \"lặng lẽ\" và cặp câu điệp \"Dù là...\".",
    "explanation": "Điệp cấu trúc \"Dù là...\" đối chiếu hai mốc tuổi trẻ - già cho thấy lí tưởng cống hiến vượt qua giới hạn thời gian và tuổi tác."
  },
  {
    "id": "L9_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Mùa xuân nho nhỏ (Thanh Hải) - Khát vọng cống hiến",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đất nước được Thanh Hải cảm nhận qua hình ảnh so sánh nào ở khổ thơ thứ ba?",
    "options": [
      "Đất nước như cánh buồm lẻ loi giữa chiều hôm",
      "Đất nước như ngọn núi tuyết ngủ yên nghìn năm",
      "\"Đất nước bốn nghìn năm / Vất vả và gian lao / Đất nước như vì sao / Cứ đi lên phía trước\"",
      "Đất nước như dòng sông lặng lẽ trôi về biển lớn"
    ],
    "correctIndex": 2,
    "hint": "Hình ảnh biểu tượng của niềm tin bất diệt và tương lai rạng ngời.",
    "explanation": "So sánh \"Đất nước như vì sao\" mang vẻ đẹp vĩnh hằng, tỏa sáng, khẳng định niềm tự hào và tin tưởng mãnh liệt vào sức vươn lên của dân tộc sau bao gian lao."
  },
  {
    "id": "L9_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Mùa xuân nho nhỏ (Thanh Hải) - Khát vọng cống hiến",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khổ thơ kết bài nhắc tới \"nước non ngàn dặm mình\", \"nhịp phách tiền đất Huế\" qua điệu \"Nam ai, Nam bình\" có tác dụng gì?",
    "options": [
      "Khép lại bài thơ trong âm hưởng dân ca xứ Huế sâu lắng, thể hiện tình yêu quê hương đất nước thiết tha",
      "Chứng minh bài thơ vốn là lời hát chèo cổ của vùng đồng bằng Bắc Bộ",
      "Tạo kết thúc đột ngột mang sắc thái bi quan, tuyệt vọng",
      "Kể lại chuyến du lịch bằng thuyền của nhà thơ ở miền Nam"
    ],
    "correctIndex": 0,
    "hint": "Gắn liền với quê hương Thừa Thiên Huế của Thanh Hải.",
    "explanation": "Các làn điệu \"Nam ai, Nam bình\" cùng nhịp phách tiền đậm chất Huế làm bài ca mùa xuân ngân vang bền lâu, thấm đẫm niềm yêu đời và lòng tự hào dân tộc."
  },
  {
    "id": "L9_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Viếng lăng Bác (Viễn Phương) - Tấm lòng thành kính với Bác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ \"Viếng lăng Bác\" của Viễn Phương được sáng tác vào dịp nào?",
    "options": [
      "Tháng 5 năm 1954, sau chiến thắng Điện Biên Phủ",
      "Tháng 11 năm 1980, cùng thời điểm với \"Mùa xuân nho nhỏ\"",
      "Tháng 4 năm 1976, khi tác giả từ miền Nam ra thăm lăng Bác vừa mới khánh thành",
      "Tháng 9 năm 1969, ngay ngày Bác Hồ qua đời"
    ],
    "correctIndex": 2,
    "hint": "Gần một năm sau ngày đất nước thống nhất 30/4/1975.",
    "explanation": "Viễn Phương là nhà thơ miền Nam ra viếng lăng Bác lần đầu vào tháng 4/1976, thể hiện nỗi xúc động nghẹn ngào của người con phương Nam sau bao năm chiến tranh mong gặp Bác."
  },
  {
    "id": "L9_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Viếng lăng Bác (Viễn Phương) - Tấm lòng thành kính với Bác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhan đề \"Viếng lăng Bác\" sử dụng từ \"viếng\" chứ không dùng từ \"thăm\" nhằm biểu đạt điều gì?",
    "options": [
      "Nhấn mạnh đây là chuyến tham quan du lịch mùa xuân",
      "Thể hiện tâm thế vui tươi, hào hứng như thăm nhà bạn cũ",
      "Cho thấy tác giả chỉ đi ngang qua bên ngoài quảng trường Ba Đình",
      "Khẳng định sự thật Bác đã ra đi và thể hiện lòng thành kính, thương tiếc trang nghiêm khi đến lăng Người"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu với câu mở đầu: \"Con ở miền Nam ra thăm lăng Bác\".",
    "explanation": "Nhan đề dùng \"viếng\" (đúng nghĩa trang trọng với người đã khuất), trong khi câu thơ đầu dùng \"thăm\" (nói giảm nói tránh, gợi cảm giác Bác vẫn còn sống mãi trong lòng con cháu miền Nam)."
  },
  {
    "id": "L9_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Viếng lăng Bác (Viễn Phương) - Tấm lòng thành kính với Bác",
    "category": "application",
    "difficulty": "medium",
    "question": "Trình tự mạch cảm xúc của bài thơ \"Viếng lăng Bác\" được sắp xếp hợp lí theo trình tự nào?",
    "options": [
      "Theo trình tự không gian và thời gian của một cuộc vào lăng: ngoài lăng → trước lăng → trong lăng → lúc sắp rời lăng",
      "Từ trong lăng bước ngược ra sân bay Nội Bài rồi về miền Nam",
      "Kể lại toàn bộ tiểu sử cuộc đời hoạt động của Bác Hồ",
      "Chỉ tập trung miêu tả cảnh vật bốn mùa xung quanh quảng trường"
    ],
    "correctIndex": 0,
    "hint": "Theo dõi hành trình bước chân của nhân vật trữ tình qua 4 khổ thơ.",
    "explanation": "Bốn khổ thơ bám sát bước chân người vào viếng Bác: xúc động trước hàng tre (khổ 1), ngợi ca vầng mặt trời và dòng người (khổ 2), nghẹn ngào trong lăng (khổ 3) và ước nguyện trước lúc chia xa (khổ 4)."
  },
  {
    "id": "L9_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Viếng lăng Bác (Viễn Phương) - Tấm lòng thành kính với Bác",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh \"hàng tre bát ngát\" và \"bão táp mưa sa đứng thẳng hàng\" ở khổ thơ mở đầu gợi biểu tượng gì?",
    "options": [
      "Miêu tả hàng rào bảo vệ bằng tre được trồng tạm trước quảng trường",
      "Nhắc nhở người dân cần trồng nhiều cây xanh chống xói mòn",
      "Cho thấy thời tiết Hà Nội ngày tác giả ra thăm có mưa bão lớn",
      "Biểu tượng cho sức sống bền bỉ, tinh thần bất khuất, ngay thẳng của con người và dân tộc Việt Nam"
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu: \"Ôi! Hàng tre xanh xanh Việt Nam / Bão táp mưa sa đứng thẳng hàng\".",
    "explanation": "Hàng tre không chỉ là cảnh thực quanh lăng mà còn là ẩn dụ tượng trưng cho phẩm chất kiên cường, đoàn kết, vượt qua mọi phong ba lịch sử của dân tộc ta."
  },
  {
    "id": "L9_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Viếng lăng Bác (Viễn Phương) - Tấm lòng thành kính với Bác",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong hai câu thơ: \"Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ\", hình ảnh \"mặt trời trong lăng\" là biện pháp tu từ nào và biểu đạt ý nghĩa gì?",
    "options": [
      "Hoán dụ chỉ chiếc đèn điện chiếu sáng trong sảnh chính của lăng",
      "Nói quá gây ấn tượng hài hước về mùa hè Hà Nội",
      "Ẩn dụ tôn vinh công lao vĩ đại, ánh sáng tư tưởng và trái tim yêu nước nồng cháy của Bác Hồ",
      "So sánh kích thước của lăng Bác với ngôi sao trên bầu trời"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt \"mặt trời\" thứ nhất (tự nhiên) và \"mặt trời\" thứ hai (Bác Hồ).",
    "explanation": "Ẩn dụ \"mặt trời trong lăng\" sánh ngang Bác với vầng thái dương vĩnh hằng của tự nhiên, nhấn mạnh ánh sáng cách mạng và sắc \"rất đỏ\" của lòng nhiệt thành cách mạng."
  },
  {
    "id": "L9_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Viếng lăng Bác (Viễn Phương) - Tấm lòng thành kính với Bác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cụm từ \"Ngày ngày\" mở đầu khổ 2 kết hợp hình ảnh \"dòng người đi trong thương nhớ / Kết tràng hoa dâng bảy mươi chín mùa xuân\" gợi cảm xúc gì?",
    "options": [
      "Khẳng định dòng người tưởng nhớ Bác diễn ra triền miên bất tận; mỗi người dân là một bông hoa thành kính dâng lên cuộc đời 79 mùa xuân của Người",
      "Phản ánh tình trạng ùn tắc giao thông trước quảng trường mỗi buổi sáng",
      "Thể hiện sự tò mò của du khách khi đến xem kiến trúc mới",
      "Cho thấy lễ hội trồng hoa mùa xuân chỉ kéo dài đúng 79 ngày"
    ],
    "correctIndex": 0,
    "hint": "Chú ý ẩn dụ \"kết tràng hoa\" và hoán dụ \"bảy mươi chín mùa xuân\".",
    "explanation": "Điệp từ \"ngày ngày\" gợi thời gian bất tận; hình ảnh \"kết tràng hoa\" biến lòng thành kính của hàng triệu con người thành vòng hoa thiêng liêng dâng lên Bác."
  },
  {
    "id": "L9_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Viếng lăng Bác (Viễn Phương) - Tấm lòng thành kính với Bác",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong khổ thơ thứ ba: \"Bác nằm trong giấc ngủ bình yên / Giữa một vầng trăng sáng dịu hiền\", nhà thơ đã sử dụng biện pháp nghệ thuật nào để giảm bớt nỗi đau mất mát?",
    "options": [
      "Châm biếm trào phúng để che giấu cảm giác bỡ ngỡ",
      "Nhân hóa bóng đèn thành người lính canh giấc ngủ",
      "Phép liệt kê các đồ vật trong phòng Bác nghỉ",
      "Nói giảm nói tránh (\"giấc ngủ bình yên\") kết hợp ẩn dụ \"vầng trăng sáng dịu hiền\" tôn vinh tâm hồn thanh cao của Bác"
    ],
    "correctIndex": 3,
    "hint": "Nhắc đến mối giao cảm gắn bó của Bác với ánh trăng trong thơ Người.",
    "explanation": "Cách nói \"giấc ngủ bình yên\" vừa dịu nhẹ nỗi đau chia lìa vừa diễn tả vẻ thanh thản, vĩnh hằng của Bác trong lòng nhân dân."
  },
  {
    "id": "L9_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Viếng lăng Bác (Viễn Phương) - Tấm lòng thành kính với Bác",
    "category": "application",
    "difficulty": "hard",
    "question": "Cảm giác nghẹn ngào \"Vẫn biết trời xanh là mãi mãi / Mà sao nghe nhói ở trong tim!\" bộc lộ mâu thuẫn tâm lí nào của nhà thơ?",
    "options": [
      "Cảm giác đau tim do tác giả phải đứng chờ quá lâu ngoài nắng",
      "Lí trí biết Bác sống mãi cùng non sông (\"trời xanh là mãi mãi\") nhưng tình cảm vẫn đau xót không kìm được trước sự ra đi của Người",
      "Lí trí cho rằng trời xanh sắp đổi màu vì trời chuẩn bị mưa",
      "Sự hoài nghi liệu lịch sử có còn nhắc tên Bác hay không"
    ],
    "correctIndex": 1,
    "hint": "Đối chiếu vế lí trí (\"vẫn biết\") với vế cảm xúc (\"mà sao nghe nhói\").",
    "explanation": "Hai chữ \"nghe nhói\" diễn tả cực độ nỗi đau xé lòng dù nhà thơ cố tự trấn an bằng niềm tin rằng Bác hóa thân vĩnh cửu vào trời xanh đất nước."
  },
  {
    "id": "L9_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Viếng lăng Bác (Viễn Phương) - Tấm lòng thành kính với Bác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ở khổ kết bài: \"Muốn làm con chim hót quanh lăng Bác / Muốn làm đóa hoa tỏa hương đâu đây / Muốn làm cây tre trung hiếu chốn này\", điệp ngữ \"Muốn làm\" cùng ba hình ảnh hóa thân có điểm tương đồng nào với \"Mùa xuân nho nhỏ\"?",
    "options": [
      "Đều là lời tạm biệt quê hương để ra nước ngoài sinh sống",
      "Đều dùng thể thơ lục bát với nhiều điển tích cổ",
      "Đều bày tỏ khát vọng hóa thân khiêm nhường, tự nguyện thành những vẻ đẹp bình dị để dâng hiến, phụng sự (một bên cho đời, một bên bên Bác)",
      "Đều miêu tả ước mơ trở thành nhà điêu khắc nổi tiếng thế giới"
    ],
    "correctIndex": 2,
    "hint": "Đặt cạnh câu \"Ta làm con chim hót / Ta làm một cành hoa\" của Thanh Hải.",
    "explanation": "Hai nhà thơ gặp nhau ở tâm hồn cao đẹp: khao khát hóa thành tiếng chim, đóa hoa bình dị để bày tỏ lòng tri ân, thủy chung và dâng hiến trọn vẹn."
  },
  {
    "id": "L9_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Viếng lăng Bác (Viễn Phương) - Tấm lòng thành kính với Bác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cách xưng hô \"con\" xuyên suốt bài thơ \"Viếng lăng Bác\" gợi sắc thái tình cảm gì đặc biệt?",
    "options": [
      "Tạo giọng điệu dí dỏm, tinh nghịch của lứa tuổi học trò",
      "Thể hiện khoảng cách xã giao trang trọng giữa khách và chủ",
      "Chứng tỏ nhà thơ và Bác Hồ có quan hệ huyết thống trực tiếp",
      "Gần gũi, ruột thịt, kính yêu như tình cảm của người con miền Nam dành cho người cha già dân tộc"
    ],
    "correctIndex": 3,
    "hint": "Lời xưng hô quen thuộc đậm chất ân tình Nam Bộ.",
    "explanation": "Tiếng \"con\" giản dị mà thiêng liêng xóa nhòa khoảng cách lãnh tụ - công dân, làm nổi bật tình cảm ấm áp, thành kính của nhân dân miền Nam hướng về Bác."
  },
  {
    "id": "L9_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Làng (Kim Lân) - Tình yêu làng gắn với yêu nước",
    "category": "theory",
    "difficulty": "easy",
    "question": "Truyện ngắn \"Làng\" của nhà văn Kim Lân được sáng tác trong thời kì nào và đăng lần đầu ở đâu?",
    "options": [
      "Năm 1943, trước Cách mạng tháng Tám",
      "Năm 1948, thời kì đầu cuộc kháng chiến chống thực dân Pháp, đăng trên tạp chí Văn nghệ",
      "Năm 1983, trước thềm Đổi mới",
      "Năm 1966, giữa cuộc kháng chiến chống Mỹ"
    ],
    "correctIndex": 1,
    "hint": "Gắn liền với phong trào tản cư bảo vệ vùng tự do.",
    "explanation": "Kim Lân viết \"Làng\" năm 1948 trong không khí kháng chiến chống Pháp sục sôi, khắc họa chân thực chuyển biến nhận thức của người nông dân Việt Nam."
  },
  {
    "id": "L9_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Làng (Kim Lân) - Tình yêu làng gắn với yêu nước",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân vật chính ông Hai trong truyện ngắn \"Làng\" luôn tự hào, hay khoe về ngôi làng nào của mình?",
    "options": [
      "Làng Chợ Dầu",
      "Làng Nam Xương",
      "Làng Đông Hồ",
      "Làng Vũ Đại"
    ],
    "correctIndex": 0,
    "hint": "Ngôi làng kháng chiến kiểu mẫu có nhà ngói san sát, đường lát đá xanh.",
    "explanation": "Ông Hai yêu làng Chợ Dầu đến mức đi đâu cũng tự hào khoe về làng; chính tình yêu sâu đậm đó tạo nên sức nặng cho bi kịch khi ông nghe tin đồn xấu về làng."
  },
  {
    "id": "L9_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Làng (Kim Lân) - Tình yêu làng gắn với yêu nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Tình huống truyện éo le, đẩy diễn biến tâm lí ông Hai lên cao trào trong truyện ngắn \"Làng\" là gì?",
    "options": [
      "Ông Hai nghe tin đồn dữ từ nhóm người tản cư rằng cả làng Chợ Dầu theo Tây làm Việt gian",
      "Ông Hai không được hàng xóm cho mượn tiền mua gạo",
      "Nhà ông Hai bị ngập lụt nặng trong mùa mưa bão",
      "Ông Hai bị lạc mất con trai út giữa đường tản cư"
    ],
    "correctIndex": 0,
    "hint": "Tình huống thử thách gay gắt giữa tình yêu làng và lòng yêu nước.",
    "explanation": "Một người suốt đời tự hào về làng Chợ Dầu kháng chiến bỗng nghe tin cả làng theo giặc — tình huống ấy đặt ông Hai vào cơn đau đớn, giằng xé khốc liệt để bộc lộ bản chất yêu nước."
  },
  {
    "id": "L9_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Làng (Kim Lân) - Tình yêu làng gắn với yêu nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Phản ứng đầu tiên của ông Hai ngay khi vừa nghe tin làng Chợ Dầu theo giặc được Kim Lân miêu tả sinh động bằng chi tiết nào?",
    "options": [
      "Ông cầm gậy đuổi đánh ngay những người đàn bà vừa kể chuyện",
      "\"Cổ ông lão nghẹn ắng hẳn lại, da mặt tê rân rân. Ông lão lặng đi, tưởng như đến không thở được\"",
      "Ông bình thản uống hết chén nước chè rồi đi ngủ trưa",
      "Ông lập tức cười lớn vì cho rằng đó là câu chuyện hài hước"
    ],
    "correctIndex": 1,
    "hint": "Miêu tả tinh tế biểu hiện tâm lí qua phản ứng sinh học cơ thể.",
    "explanation": "Những chi tiết chân thực (\"nghẹn ắng\", \"tê rân rân\", \"lặng đi\") cho thấy cú sốc tinh thần dữ dội, khiến niềm tự hào bao năm của ông Hai bỗng chốc sụp đổ."
  },
  {
    "id": "L9_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Làng (Kim Lân) - Tình yêu làng gắn với yêu nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đã về nhà, tâm trạng tủi hổ và dằn vặt của ông Hai thể hiện rõ nhất qua thái độ đối với mọi người xung quanh như thế nào?",
    "options": [
      "Rủ bà chủ nhà ra quán nước nghe tiếp tin tức về làng Chợ Dầu",
      "Bỏ đi lang thang ngoài bến sông suốt ba ngày liền",
      "Tức giận mắng mỏ vợ con suốt cả đêm không ngủ",
      "Nhìn lũ con chảy nước mắt, xấu hổ không dám ra khỏi nhà, giật mình sợ bà chủ nhà nghe thấy và bàn chuyện đuổi đi"
    ],
    "correctIndex": 3,
    "hint": "Gắn với nỗi sợ \"chúng nó có biết đâu chúng nó cũng là trẻ con làng Việt gian đấy ư?\".",
    "explanation": "Kim Lân đi sâu vào nỗi nhục nhã, lo âu tột cùng của ông Hai: ông coi nỗi ô nhục của làng như nỗi nhục của chính gia đình mình, thậm chí co cụm lại trong chính căn nhà trọ."
  },
  {
    "id": "L9_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Làng (Kim Lân) - Tình yêu làng gắn với yêu nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Giữa lúc đau đớn tột cùng, quyết định dứt khoát nào của ông Hai khẳng định tình yêu nước đã rộng lớn hơn, đặt lên trên tình yêu làng?",
    "options": [
      "Chấp nhận tin đồn là sai để đi đánh nhau với người tung tin",
      "Quyết định quay về làng Chợ Dầu sống chung với giặc cho yên thân",
      "Thề sẽ không bao giờ nhắc lại tên đất nước nữa",
      "Khẳng định đầy đau xót mà kiên quyết: \"Làng thì yêu thật, nhưng làng theo Tây mất rồi thì phải thù\""
    ],
    "correctIndex": 3,
    "hint": "Câu độc thoại nội tâm đánh dấu bước trưởng thành lớn về tư tưởng.",
    "explanation": "Dù xót xa đến rơi nước mắt, ông Hai vẫn lựa chọn đứng về phía Cụ Hồ và kháng chiến; tình yêu làng quê thuở cũ đã hòa quyện và phục tùng lí tưởng yêu nước."
  },
  {
    "id": "L9_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Làng (Kim Lân) - Tình yêu làng gắn với yêu nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Cuộc trò chuyện đầy cảm động giữa ông Hai và đứa con trai út (thằng Húc) có vai trò gì trong việc bộc lộ tâm trạng nhân vật?",
    "options": [
      "Giúp ông Hai tự khẳng định lại lòng trung thành sắt son với kháng chiến, với Cụ Hồ (\"Anh em chúng nó vẫn ủng hộ Cụ Hồ\")",
      "Cho thấy ông Hai không muốn con cái tham gia việc làng",
      "Giúp ông Hai quên hẳn đường về nhà bà chủ",
      "Làm ông Hai phát hiện ra cậu con trai nói dối mình"
    ],
    "correctIndex": 0,
    "hint": "Nhớ câu ông hỏi con: \"Nhà ta ở đâu?\" – \"Nhà ta ở làng Chợ Dầu\" – \"Thế con ủng hộ ai?\" – \"Ủng hộ Cụ Hồ Chí Minh muôn năm!\".",
    "explanation": "Cuộc đối thoại ngây thơ mà xúc động như lời minh oan với chính lòng mình, trở thành điểm tựa tinh thần giúp ông Hai giữ vững niềm tin."
  },
  {
    "id": "L9_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Làng (Kim Lân) - Tình yêu làng gắn với yêu nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi nhận được tin cải chính rằng làng Chợ Dầu không hề theo Tây mà còn đốt sạch nhà cửa chống giặc, hành động nào của ông Hai tạo ấn tượng sâu sắc và hóm hỉnh?",
    "options": [
      "Lập tức đòi bà chủ nhà trả lại toàn bộ tiền thuê trọ",
      "Đóng kín cửa không muốn tiếp chuyện bất kì ai trong xóm",
      "Lặng lẽ khóc nức nở suốt đêm vì tiếc ngôi nhà bị cháy",
      "Mặt tươi vui rạng rỡ hẳn lên, mua quà bánh cho con, chạy khắp xóm khoe: \"Tây nó đốt nhà tôi rồi bác ạ! Đốt nhẵn!\""
    ],
    "correctIndex": 3,
    "hint": "Nghịch lí đáng yêu: mất nhà mà vui sướng như trúng giải lớn.",
    "explanation": "Chi tiết \"Tây nó đốt nhà tôi rồi... Đốt nhẵn!\" đạt đến đỉnh cao nghệ thuật: niềm vui được minh oan cho làng, cho lòng yêu nước lớn đến mức ông Hai quên cả nỗi mất mát tài sản cá nhân."
  },
  {
    "id": "L9_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Làng (Kim Lân) - Tình yêu làng gắn với yêu nước",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận xét nào đúng nhất về nghệ thuật xây dựng ngôn ngữ nhân vật của Kim Lân trong truyện ngắn \"Làng\"?",
    "options": [
      "Đậm chất khẩu ngữ nông dân Bắc Bộ chân thực, tự nhiên, sinh động qua độc thoại, độc thoại nội tâm và đối thoại",
      "Mang phong cách bác học, nhiều điển tích Hán Việt cổ kính",
      "Trang trọng, khô khan như văn bản hành chính của ủy ban xã",
      "Toàn bộ tác phẩm chỉ dùng lời người kể chuyện, không có lời thoại"
    ],
    "correctIndex": 0,
    "hint": "Chú ý các thán từ \"chao ôi\", \"ối giời ơi\", cách xưng hô \"bố nó\", \"bác ạ\".",
    "explanation": "Kim Lân am hiểu sâu sắc đời sống nông thôn nên tạo nên giọng văn mộc mạc, gần gũi, thể hiện trúng từng nhịp rung cảm tự nhiên trong tâm hồn người nông dân."
  },
  {
    "id": "L9_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Làng (Kim Lân) - Tình yêu làng gắn với yêu nước",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Qua nhân vật ông Hai, Kim Lân muốn khẳng định chuyển biến tinh thần tiêu biểu nào của người nông dân Việt Nam sau Cách mạng tháng Tám?",
    "options": [
      "Người nông dân đã hoàn toàn rời bỏ tình cảm với quê hương bản quán",
      "Tình yêu làng quê truyền thống đã mở rộng và thống nhất sâu sắc với lòng yêu nước, tinh thần kháng chiến toàn dân",
      "Người nông dân chỉ biết quan tâm đến miếng cơm manh áo riêng lẻ",
      "Mọi tin đồn nơi tản cư đều phản ánh đúng sự thật lịch sử"
    ],
    "correctIndex": 1,
    "hint": "Kết nối giữa \"tình làng\" và \"tình nước\".",
    "explanation": "Hình tượng ông Hai đánh dấu bước phát triển mới của đề tài người nông dân trong văn học hiện đại: họ sống có ý thức công dân, sẵn sàng hi sinh lợi ích riêng vì nền độc lập chung."
  },
  {
    "id": "L9_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Lặng lẽ Sa Pa (Nguyễn Thành Long)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Truyện ngắn \"Lặng lẽ Sa Pa\" của Nguyễn Thành Long được viết sau chuyến đi thực tế ở đâu và vào năm nào?",
    "options": [
      "Chuyến đi thực tế ở Lào Cai mùa hè năm 1970",
      "Chuyến đi thực tế ở Trường Sơn năm 1965",
      "Chuyến đi thực tế ở đồng bằng sông Cửu Long năm 1978",
      "Chuyến đi thực tế ở Việt Bắc năm 1948"
    ],
    "correctIndex": 0,
    "hint": "Gắn với vùng núi phía Bắc vào thời kì xây dựng chủ nghĩa xã hội.",
    "explanation": "Truyện ra đời mùa hè năm 1970, in trong tập \"Giữa trong xanh\", ngợi ca vẻ đẹp lao động thầm lặng của những con người bình dị vùng cao."
  },
  {
    "id": "L9_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Lặng lẽ Sa Pa (Nguyễn Thành Long)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân vật trung tâm của truyện ngắn \"Lặng lẽ Sa Pa\" là ai và anh làm công việc gì?",
    "options": [
      "Anh thanh niên 27 tuổi làm công tác khí tượng kiêm vật lí địa cầu trên đỉnh Yên Sơn cao 2600m",
      "Ông họa sĩ già chuyên vẽ tranh phong cảnh ven biển",
      "Bác lái xe chạy tuyến Hà Nội - Hải Phòng",
      "Cô kĩ sư nông nghiệp mới ra trường lên công tác ở đồng bằng"
    ],
    "correctIndex": 0,
    "hint": "Một nhân vật không có tên riêng, tiêu biểu cho thế hệ trẻ thời kì đó.",
    "explanation": "Anh thanh niên sống một mình trên đỉnh núi Yên Sơn làm nhiệm vụ \"đo gió, đo mưa, đo nắng, tính mây, đo chấn động mặt đất\" phục vụ sản xuất và chiến đấu."
  },
  {
    "id": "L9_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Lặng lẽ Sa Pa (Nguyễn Thành Long)",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao các nhân vật trong truyện (anh thanh niên, ông họa sĩ, cô kĩ sư, bác lái xe) đều không có tên riêng?",
    "options": [
      "Do tác giả quên đặt tên riêng khi viết bản thảo vội vàng",
      "Nhấn mạnh họ là những con người bình dị, tiêu biểu cho hàng nghìn người lao động âm thầm cống hiến khắp đất nước",
      "Để che giấu danh tính nhân vật khỏi sự truy tìm của cảnh sát",
      "Vì câu chuyện thuộc thể loại cổ tích dân gian ẩn danh"
    ],
    "correctIndex": 1,
    "hint": "Từ cá nhân không tên gợi lên tầm vóc khái quát đại diện.",
    "explanation": "Việc gọi theo nghề nghiệp, lứa tuổi (\"anh thanh niên\", \"bác lái xe\", \"ông họa sĩ\", \"cô kĩ sư\") mang tính khái quát cao: xung quanh ta luôn có vô số con người đẹp đẽ như thế."
  },
  {
    "id": "L9_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Lặng lẽ Sa Pa (Nguyễn Thành Long)",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu nói nổi tiếng của anh thanh niên về công việc: \"Khi ta làm việc, ta với công việc là đôi, sao gọi là một mình được?\" thể hiện vẻ đẹp nào trong tâm hồn anh?",
    "options": [
      "Sự tự huyễn hoặc mình do sống cô đơn quá lâu trên đỉnh núi",
      "Phản ánh sự thiếu hụt nhân lực tại trạm khí tượng Lào Cai",
      "Khẳng định anh hoàn toàn không cần giao tiếp với bạn bè hay đồng nghiệp",
      "Tình yêu nghề sâu sắc, tinh thần lạc quan và ý thức rõ công việc của mình gắn bó với bao người nơi xa"
    ],
    "correctIndex": 3,
    "hint": "Chú ý niềm hạnh phúc khi anh báo thời tiết giúp không quân bắn rơi máy bay địch.",
    "explanation": "Anh thanh niên thấy ý nghĩa lớn lao của công việc thầm lặng nên chưa bao giờ thấy cô độc; anh còn nuôi gà, trồng hoa, đọc sách để làm phong phú đời sống tinh thần."
  },
  {
    "id": "L9_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Lặng lẽ Sa Pa (Nguyễn Thành Long)",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết nào cho thấy anh thanh niên là người rất chu đáo, cởi mở, hiếu khách và \"thèm người\"?",
    "options": [
      "Gửi biếu bác lái xe củ tam thất cho vợ bác mới ốm dậy, cắt bó hoa rực rỡ tặng cô kĩ sư, pha trà và trò chuyện sôi nổi không muốn chia tay",
      "Chỉ nói về tiền lương hàng tháng của mình với ông họa sĩ",
      "Khóa chặt cửa trạm khí tượng và không cho khách bước vào nhà",
      "Nhờ bác lái xe chở ngay mình về dưới thị trấn để ở"
    ],
    "correctIndex": 0,
    "hint": "Bác lái xe kể anh từng lăn một khúc cây chặn đường xe chỉ để được nhìn thấy người.",
    "explanation": "Tấm lòng chân thành, ấm áp và hiếu khách (củ tam thất, bó hoa, làn trứng gà) khiến người đọc càng thêm mến phục nhân cách đẹp đẽ của anh thanh niên."
  },
  {
    "id": "L9_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Lặng lẽ Sa Pa (Nguyễn Thành Long)",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi ông họa sĩ định vẽ chân dung mình, anh thanh niên đã từ chối và giới thiệu những ai?",
    "options": [
      "Các nhà văn nổi tiếng đang nghỉ mát tại khách sạn trung tâm",
      "Những người bạn thời phổ thông của anh ở dưới xuôi",
      "Những thương lái giàu có dưới chợ thị trấn Lào Cai",
      "Ông kĩ sư ở vườn rau Sa Pa và anh cán bộ nghiên cứu bản đồ sét"
    ],
    "correctIndex": 3,
    "hint": "Thể hiện đức tính khiêm tốn chân thành của người lao động.",
    "explanation": "Anh tự thấy công việc của mình chưa là gì so với ông kĩ sư lặng lẽ thụ phấn su hào hay anh kĩ sư nghiên cứu sét 11 năm không rời cơ quan — càng tôn lên vẻ đẹp khiêm nhường của anh."
  },
  {
    "id": "L9_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Lặng lẽ Sa Pa (Nguyễn Thành Long)",
    "category": "application",
    "difficulty": "medium",
    "question": "Thiên nhiên Sa Pa trong truyện ngắn của Nguyễn Thành Long được miêu tả với vẻ đẹp như thế nào?",
    "options": [
      "U ám, hoang tàn, khô cằn không có bóng cây xanh",
      "Lạnh lẽo, ma mị gây cảm giác sợ hãi cho du khách",
      "Thơ mộng, tráng lệ, trong trẻo và giàu chất họa (nắng bạc, mây cuộn, thông rung tít, hoa tử kinh)",
      "Ồn ào, chật chội bởi khói bụi công nghiệp"
    ],
    "correctIndex": 2,
    "hint": "Góp phần tạo nên \"chất thơ\" nhẹ nhàng đặc trưng của truyện ngắn.",
    "explanation": "Bức tranh thiên nhiên Sa Pa tuyệt đẹp làm phông nền tôn lên vẻ đẹp tâm hồn trong sáng, nên thơ của những con người đang sống và làm việc tại đó."
  },
  {
    "id": "L9_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Lặng lẽ Sa Pa (Nguyễn Thành Long)",
    "category": "application",
    "difficulty": "medium",
    "question": "Nghệ thuật xây dựng cốt truyện của \"Lặng lẽ Sa Pa\" có điểm gì độc đáo?",
    "options": [
      "Cốt truyện toàn bộ dựa vào các yếu tố phép thuật thần tiên",
      "Cốt truyện trinh thám phức tạp với nhiều vụ án bí ẩn nối tiếp nhau",
      "Cốt truyện rất giản dị, hầu như không có xung đột gay gắt mà hấp dẫn bởi cuộc gặp gỡ ngắn ngủi, chất thơ nhẹ nhàng và suy ngẫm sâu sắc",
      "Cốt truyện chia thành ba hồi bi kịch đầy mâu thuẫn đẫm máu"
    ],
    "correctIndex": 2,
    "hint": "Đúng như tên gọi \"lặng lẽ\", truyện giàu chất trữ tình.",
    "explanation": "Chỉ xoay quanh 30 phút gặp gỡ trên đỉnh Yên Sơn, truyện vẫn lôi cuốn nhờ điểm nhìn tinh tế của ông họa sĩ, lời kể giàu nhạc điệu và sức lan tỏa của vẻ đẹp con người."
  },
  {
    "id": "L9_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Lặng lẽ Sa Pa (Nguyễn Thành Long)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Việc để ông họa sĩ nảy sinh cảm hứng sáng tạo và cô kĩ sư trẻ thêm vững tin vào lựa chọn công tác vùng cao sau cuộc trò chuyện với anh thanh niên có tác dụng gì đối với chủ đề truyện?",
    "options": [
      "Nhấn mạnh tình yêu lãng mạn là mục tiêu duy nhất của tác phẩm",
      "Bộc lộ sự thất vọng của ông họa sĩ khi không tìm được đề tài sáng tác",
      "Chứng tỏ vẻ đẹp sống cống hiến của anh thanh niên có sức truyền cảm hứng tích cực, giúp người trẻ thêm tin yêu con đường mình chọn",
      "Cho thấy cô kĩ sư muốn bỏ việc quay về Hà Nội sống cùng gia đình"
    ],
    "correctIndex": 2,
    "hint": "Chú ý cảm giác \"đáng yêu và đáng trọng\" của cô kĩ sư và ông họa sĩ sau cuộc trò chuyện.",
    "explanation": "Qua điểm nhìn ngưỡng mộ của ông họa sĩ và sự bừng tỉnh tự tin của cô kĩ sư, vẻ đẹp của người lao động thầm lặng được nhân lên, lan tỏa niềm tin vào cuộc đời."
  },
  {
    "id": "L9_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Truyện ngắn Lặng lẽ Sa Pa (Nguyễn Thành Long)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa nhan đề \"Lặng lẽ Sa Pa\" thể hiện rõ nhất mối quan hệ đối lập - hài hòa nào?",
    "options": [
      "Bên ngoài Sa Pa yên tĩnh, vắng vẻ (\"lặng lẽ\") nhưng bên trong lại sục sôi nhịp sống lao động hăng say, tràn đầy nhiệt huyết cống hiến",
      "Nhấn mạnh Sa Pa là vùng đất ngủ quên không ai lui tới làm việc",
      "Khuyên người đọc không nên đến Sa Pa vì nơi đây quá buồn chán",
      "Ám chỉ anh thanh niên bị cấm nói chuyện trong suốt giờ làm việc"
    ],
    "correctIndex": 0,
    "hint": "Chú ý cách đảo tính từ \"lặng lẽ\" lên trước danh từ riêng \"Sa Pa\".",
    "explanation": "Đảo từ \"lặng lẽ\" lên đầu tạo âm vang trữ tình, gợi sự tương phản sâu sắc giữa vẻ yên ả bề mặt và sức sống mãnh liệt, thầm lặng bên trong con người nơi đây."
  },
  {
    "id": "L9_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chiếc lược ngà (Nguyễn Quang Sáng) & Bến quê (Nguyễn Minh Châu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Truyện ngắn \"Chiếc lược ngà\" của Nguyễn Quang Sáng được sáng tác năm nào và đặt trong bối cảnh nào?",
    "options": [
      "Năm 1954, ngay sau hiệp định Giơ-ne-vơ",
      "Năm 1966, trong cuộc kháng chiến chống Mỹ tại chiến trường miền Nam",
      "Năm 1985, trong thời bình sau chiến tranh",
      "Năm 1948, thời kì đầu kháng chiến chống Pháp ở Việt Bắc"
    ],
    "correctIndex": 1,
    "hint": "Kể qua lời bác Ba — người bạn chiến đấu thân thiết của ông Sáu.",
    "explanation": "Nguyễn Quang Sáng viết \"Chiếc lược ngà\" năm 1966 tại chiến trường Nam Bộ, ngợi ca tình phụ tử thiêng liêng bất diệt giữa bom đạn khốc liệt."
  },
  {
    "id": "L9_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chiếc lược ngà (Nguyễn Quang Sáng) & Bến quê (Nguyễn Minh Châu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong truyện \"Chiếc lược ngà\", vì sao bé Thu nhất quyết không chịu nhận ông Sáu là ba trong suốt những ngày đầu ông về thăm nhà?",
    "options": [
      "Vì vết thẹo dài đỏ ửng trên má làm gương mặt ông Sáu khác hẳn tấm ảnh chụp chung cũ mà bé Thu từng biết",
      "Vì ông Sáu mang ít quà bánh nên bé Thu giận dỗi",
      "Vì mẹ bé Thu dặn không được lại gần người lạ mặt",
      "Vì bé Thu vốn không hề yêu thương người cha đi kháng chiến"
    ],
    "correctIndex": 0,
    "hint": "Chú ý vết thẹo do chiến tranh gây ra trên má ông Sáu.",
    "explanation": "Tình yêu của bé Thu dành cho \"người ba trong ảnh\" rất mãnh liệt và trong sáng; vết thẹo chiến tranh làm bé hoang mang, chứng tỏ sự bướng bỉnh đáng yêu bắt nguồn từ lòng chung thủy với ba."
  },
  {
    "id": "L9_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chiếc lược ngà (Nguyễn Quang Sáng) & Bến quê (Nguyễn Minh Châu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hành động hất cái trứng cá khỏi bát của bé Thu rồi bỏ sang nhà ngoại đã dẫn đến phản ứng nào từ ông Sáu khiến ông day dứt suốt về sau?",
    "options": [
      "Ông Sáu đòi mẹ bé Thu phải đưa con đi ở nơi khác",
      "Ông Sáu không kìm được giận đã đánh vào mông bé Thu một cái và hét lên \"Sao mày cứng đầu quá vậy, hả?\"",
      "Ông Sáu lặng lẽ bỏ ra ngoài sân khóc một mình suốt đêm",
      "Ông Sáu xé bỏ tấm ảnh chụp chung với vợ con trên tường"
    ],
    "correctIndex": 1,
    "hint": "Cái đánh xuất phát từ nỗi khao khát được con gọi \"ba\" bị dồn nén.",
    "explanation": "Ông Sáu mong ngóng suốt tám năm trời mới được về nhà nhưng con lại cự tuyệt; cú đánh nóng giận ấy trở thành nỗi ân hận khôn nguôi khi ông trở lại chiến khu."
  },
  {
    "id": "L9_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chiếc lược ngà (Nguyễn Quang Sáng) & Bến quê (Nguyễn Minh Châu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Khoảnh khắc bé Thu nhận ra ba lúc ông Sáu chuẩn bị lên đường đã diễn ra xúc động như thế nào?",
    "options": [
      "Bé đứng yên nhìn ông Sáu bước lên xuồng mà không nói một lời",
      "Bé bỗng kêu thét lên \"Ba... a... a... ba!\", lao tới ôm chặt cổ ba, hôn khắp mặt và hôn cả lên vết thẹo dài trên má",
      "Bé lặng lẽ vẫy tay chào từ trong cửa sổ rồi chạy đi chơi",
      "Bé nhờ bà ngoại mang trả lại chiếc lược sắt cho ông Sáu"
    ],
    "correctIndex": 1,
    "hint": "Tiếng gọi \"ba\" bị kìm nén suốt tám năm vỡ òa trong phút chia li.",
    "explanation": "Sau khi nghe bà ngoại giải thích nguyên nhân vết thẹo, tình yêu ba trong Thu bùng cháy mãnh liệt đến mức muốn níu giữ ba ở lại (\"Ba ở nhà với con!\")."
  },
  {
    "id": "L9_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chiếc lược ngà (Nguyễn Quang Sáng) & Bến quê (Nguyễn Minh Châu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết ông Sáu tỉ mỉ cưa, mài, khắc dòng chữ \"Yêu nhớ tặng Thu con của ba\" lên chiếc lược ngà ở chiến khu có ý nghĩa gì?",
    "options": [
      "Chiếc lược ngà là biểu tượng thiêng liêng của tình cha con bất diệt, sự nâng niu và nỗi nhớ thương sâu nặng không gì chia cắt nổi",
      "Giúp ông Sáu kiếm thêm thu nhập gửi về quê cho gia đình",
      "Chứng tỏ ông Sáu vốn làm nghề thợ kim hoàn trước khi nhập ngũ",
      "Nhấn mạnh rằng ở chiến khu người lính có rất nhiều thời gian rảnh rỗi"
    ],
    "correctIndex": 0,
    "hint": "Nhìn lại chi tiết cuối cùng trước khi ông Sáu hi sinh.",
    "explanation": "Mỗi nhát cưa, nét chữ ông Sáu khắc gửi gắm trọn tình yêu, sự ân hận và mong ước được chuộc lỗi với con; dù ông hi sinh trước khi kịp trao tay, chiếc lược vẫn đến được với Thu qua bác Ba."
  },
  {
    "id": "L9_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chiếc lược ngà (Nguyễn Quang Sáng) & Bến quê (Nguyễn Minh Châu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong truyện \"Chiếc lược ngà\", việc lựa chọn người kể chuyện là bác Ba (ngôi thứ nhất) mang lại hiệu quả nghệ thuật gì?",
    "options": [
      "Làm câu chuyện trở nên khó hiểu vì bác Ba không quen biết ông Sáu",
      "Tạo độ chân thực, khách quan, đồng thời dễ dàng bày tỏ suy ngẫm xúc động về tình cha con và nỗi đau chiến tranh",
      "Biến câu chuyện thành một bài văn nghị luận về kỹ năng làm đồ thủ công",
      "Giúp tác giả che giấu hoàn toàn số phận cuối cùng của ông Sáu"
    ],
    "correctIndex": 1,
    "hint": "Bác Ba là người trực tiếp chứng kiến từ đầu đến cuối bi kịch gia đình ông Sáu.",
    "explanation": "Ngôi kể của người đồng đội giúp câu chuyện thấm đẫm tính tự sự chân thật và nâng đỡ cảm xúc nhân đạo sâu sắc của cả tác phẩm."
  },
  {
    "id": "L9_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chiếc lược ngà (Nguyễn Quang Sáng) & Bến quê (Nguyễn Minh Châu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong truyện ngắn \"Bến quê\" của Nguyễn Minh Châu, nhân vật chính Nhĩ đang sống trong hoàn cảnh như thế nào?",
    "options": [
      "Đang là một bác sĩ nổi tiếng làm việc tại bệnh viện lớn",
      "Sống khỏe mạnh cùng cả gia đình trong căn biệt thự ven biển",
      "Vừa trở về từ chuyến du lịch dài ngày qua châu Âu",
      "Bị căn bệnh quái ác làm liệt gần hết cơ thể, chỉ nằm trên giường nhìn qua cửa sổ ra bãi bồi bên kia sông Hồng"
    ],
    "correctIndex": 3,
    "hint": "Tương phản với quãng đời xưa từng \"không sót một xó xỉnh nào trên trái đất\".",
    "explanation": "Bi kịch của Nhĩ là khi tuổi trẻ đã đi qua khắp phương xa thì cuối đời lại bị trói chặt trên giường bệnh, không thể tự bước chân tới bãi bồi gần ngay bên kia sông."
  },
  {
    "id": "L9_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chiếc lược ngà (Nguyễn Quang Sáng) & Bến quê (Nguyễn Minh Châu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh \"bãi bồi bên kia sông\" trong truyện ngắn \"Bến quê\" mang ý nghĩa biểu tượng sâu sắc nào?",
    "options": [
      "Ám chỉ nơi cất giấu kho báu bí mật thời chiến tranh",
      "Tượng trưng cho vẻ đẹp bình dị, bền vững, thân thuộc ngay gần quanh ta mà con người thường vô tình bỏ quên khi mải mê chạy theo những điều xa vời",
      "Chỉ là địa điểm nghỉ hè ưa thích của người dân thành phố",
      "Tượng trưng cho vùng đất hoang vắng không thể canh tác nông nghiệp"
    ],
    "correctIndex": 1,
    "hint": "Đặt cạnh nỗi day dứt của Nhĩ khi nhìn vợ mình (Liên) vất vả, tảo tần.",
    "explanation": "Khi sắp lìa đời, Nhĩ mới thấm thía giá trị vĩnh hằng của gia đình, người vợ tảo tần và vẻ đẹp mộc mạc của \"bến quê\" ngay sát bên mình."
  },
  {
    "id": "L9_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chiếc lược ngà (Nguyễn Quang Sáng) & Bến quê (Nguyễn Minh Châu)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chi tiết cậu con trai Tuấn của Nhĩ mải mê sà vào đám phá cờ thế ven đường khiến chuyến đò qua sông bị lỡ mang ý nghĩa triết lí gì?",
    "options": [
      "Khuyên giới trẻ nên luyện tập chơi cờ tướng mỗi ngày cho thông minh",
      "Chứng tỏ những chuyến đò ngang trên sông Hồng thường xuyên chạy sai giờ",
      "Con người trên đường đời thật khó tránh khỏi những điều \"vòng vèo hoặc chùng chình\" vô nghĩa, dễ bỏ lỡ cơ hội thực hiện những điều thiêng liêng",
      "Chỉ trích con cái ngày nay không chịu nghe lời cha mẹ"
    ],
    "correctIndex": 2,
    "hint": "Suy ngẫm phổ quát của Nguyễn Minh Châu về quy luật đời người.",
    "explanation": "Nguyễn Minh Châu không chỉ trách Tuấn mà khái quát thành chiêm nghiệm chung cho mọi thế hệ: người ta dễ bị cuốn theo ham muốn vặt vãnh trước mắt mà chậm chân trước những giá trị đích thực."
  },
  {
    "id": "L9_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Chiếc lược ngà (Nguyễn Quang Sáng) & Bến quê (Nguyễn Minh Châu)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm gặp gỡ về chiều sâu nhân văn giữa \"Chiếc lược ngà\" và \"Bến quê\" là gì?",
    "options": [
      "Đều lấy bối cảnh cuộc sống cung đình thời phong kiến",
      "Đều miêu tả trực tiếp những trận đánh ác liệt bằng vũ khí hạng nặng",
      "Đều đánh thức trong lòng người đọc sự trân trọng những tình cảm gia đình thiêng liêng, gần gũi và để lại dư vị suy ngẫm sâu xa",
      "Đều có kết thúc vui vẻ trọn vẹn không một chút mất mát"
    ],
    "correctIndex": 2,
    "hint": "Cả hai đều là kiệt tác truyện ngắn Việt Nam nửa sau thế kỉ XX.",
    "explanation": "Một tác phẩm khắc họa tình phụ tử bất tử thời chiến (\"Chiếc lược ngà\"), một tác phẩm chiêm nghiệm giá trị gia đình và quê hương thời bình (\"Bến quê\") — đều chạm sâu vào phần nhân bản nhất của con người."
  },
  {
    "id": "L9_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Kiểm tra Học kì I: Thơ Trữ Tình & Truyện Ngắn Hiện Đại",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tác giả nào sau đây được ghép ĐÚNG với tác phẩm và thể loại của Chặng 2?",
    "options": [
      "Bằng Việt – \"Bếp lửa\" (truyện ngắn); Thanh Hải – \"Mùa xuân nho nhỏ\" (thơ lục bát)",
      "Nguyễn Quang Sáng – \"Chiếc lược ngà\" (thơ song thất lục bát); Nguyễn Minh Châu – \"Bến quê\" (tùy bút)",
      "Nguyễn Duy – \"Ánh trăng\" (thơ năm chữ); Kim Lân – \"Làng\" (truyện ngắn)",
      "Viễn Phương – \"Viếng lăng Bác\" (kịch nói); Nguyễn Thành Long – \"Lặng lẽ Sa Pa\" (thơ tám chữ)"
    ],
    "correctIndex": 2,
    "hint": "Kiểm tra nhanh kiến thức tác giả - tác phẩm - thể loại học kì I.",
    "explanation": "\"Ánh trăng\" là bài thơ năm chữ của Nguyễn Duy, còn \"Làng\" là truyện ngắn xuất sắc của Kim Lân."
  },
  {
    "id": "L9_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Kiểm tra Học kì I: Thơ Trữ Tình & Truyện Ngắn Hiện Đại",
    "category": "exam",
    "difficulty": "easy",
    "question": "Điểm chung về mạch cảm xúc của hai bài thơ \"Bếp lửa\" (Bằng Việt) và \"Ánh trăng\" (Nguyễn Duy) là gì?",
    "options": [
      "Đều ca ngợi những chuyến thám hiểm đại dương của thanh niên",
      "Đều viết theo thể thơ lục bát miêu tả cảnh đẹp mùa xuân xứ Huế",
      "Đều sử dụng giọng điệu châm biếm trào phúng thói hư tật xấu",
      "Đều kết hợp yếu tố tự sự (kể kỉ niệm) với trữ tình sâu lắng, nhắc nhở con người luôn nhớ về cội nguồn ân nghĩa"
    ],
    "correctIndex": 3,
    "hint": "So sánh vai trò của \"bếp lửa\" và \"vầng trăng\" trong dòng hồi tưởng.",
    "explanation": "Cả hai bài thơ đều đi từ hiện tại ngược về quá khứ qua một biểu tượng thiêng liêng (bếp lửa, ánh trăng) để đánh thức lòng biết ơn và đạo lí thủy chung."
  },
  {
    "id": "L9_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Kiểm tra Học kì I: Thơ Trữ Tình & Truyện Ngắn Hiện Đại",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong đoạn thơ: \"Một mùa xuân nho nhỏ / Lặng lẽ dâng cho đời / Dù là tuổi hai mươi / Dù là khi tóc bạc\", biện pháp nghệ thuật nào tạo nên âm hưởng bền bỉ, thiết tha?",
    "options": [
      "Phép liệt kê tên các loài hoa mùa xuân",
      "Ẩn dụ (\"mùa xuân nho nhỏ\"), điệp cấu trúc \"Dù là...\" và hoán dụ (\"tuổi hai mươi\", \"tóc bạc\")",
      "Nói quá và chơi chữ đồng âm gây cười",
      "So sánh trực tiếp mùa xuân với cánh chim trời"
    ],
    "correctIndex": 1,
    "hint": "Phân tích tầng lớp tu từ trong 4 dòng thơ ngắn.",
    "explanation": "\"Mùa xuân nho nhỏ\" là ẩn dụ cho lẽ sống cống hiến; \"tuổi hai mươi / tóc bạc\" là hoán dụ chỉ tuổi trẻ và tuổi già; điệp cấu trúc \"Dù là\" khẳng định quyết tâm cống hiến trọn đời."
  },
  {
    "id": "L9_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Kiểm tra Học kì I: Thơ Trữ Tình & Truyện Ngắn Hiện Đại",
    "category": "exam",
    "difficulty": "medium",
    "question": "Câu thơ nào dưới đây sử dụng nghệ thuật ẩn dụ chuyển đổi cảm giác?",
    "options": [
      "\"Cháu thương bà biết mấy nắng mưa\" (Bếp lửa)",
      "\"Đất nước bốn nghìn năm / Vất vả và gian lao\" (Mùa xuân nho nhỏ)",
      "\"Thình lình đèn điện tắt / phòng buyn-đinh tối om\" (Ánh trăng)",
      "\"Từng giọt long lanh rơi / Tôi đưa tay tôi hứng\" (Mùa xuân nho nhỏ)"
    ],
    "correctIndex": 3,
    "hint": "Âm thanh tiếng chim (thính giác) được cảm nhận bằng thị giác và xúc giác.",
    "explanation": "Tiếng chim chiền chiện vang trên bầu trời vốn vô hình nhưng được Thanh Hải chuyển thành \"giọt long lanh\" có thể nhìn thấy và đưa tay hứng lấy."
  },
  {
    "id": "L9_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Kiểm tra Học kì I: Thơ Trữ Tình & Truyện Ngắn Hiện Đại",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đặt cạnh nhau hai chi tiết: \"Thương nhau tay nắm lấy bàn tay\" (Đồng chí) và \"Hôn lên cái vết thẹo dài trên má\" (Chiếc lược ngà), điểm giống nhau về ý nghĩa biểu cảm là gì?",
    "options": [
      "Đều là những cử chỉ giàu tính nhân văn, vượt lên ngôn từ để biểu lộ tình cảm sâu nặng, thiêng liêng (tình đồng đội, tình phụ tử)",
      "Đều là lời chào tạm biệt trước khi nhân vật đi du học nước ngoài",
      "Đều mang sắc thái hài hước giảm bớt không khí căng thẳng",
      "Đều nhằm che giấu sự sợ hãi khi kẻ thù bất ngờ xuất hiện"
    ],
    "correctIndex": 0,
    "hint": "Xem sức nặng biểu cảm của chi tiết hành động trong văn học.",
    "explanation": "Trong hoàn cảnh chiến tranh khốc liệt, những cử chỉ không lời chân thành ấy kết tinh trọn vẹn tình thương, xóa tan mọi giá lạnh và chia lìa."
  },
  {
    "id": "L9_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Kiểm tra Học kì I: Thơ Trữ Tình & Truyện Ngắn Hiện Đại",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sự khác biệt rõ rệt giữa tình huống truyện trong \"Làng\" (Kim Lân) và \"Lặng lẽ Sa Pa\" (Nguyễn Thành Long) là gì?",
    "options": [
      "\"Làng\" chỉ kể về một bữa tiệc vui vẻ; \"Lặng lẽ Sa Pa\" kể về trận đánh ác liệt",
      "Cả hai đều có tình huống đánh ghen gay gắt như truyện trung đại",
      "\"Làng\" xây dựng tình huống căng thẳng, éo le thử thách tâm lí (tin đồn làng theo giặc); \"Lặng lẽ Sa Pa\" là tình huống gặp gỡ bình dị, êm ả đầy chất thơ",
      "Cả hai đều đặt nhân vật vào hoàn cảnh bị giam giữ trên đảo hoang"
    ],
    "correctIndex": 2,
    "hint": "So sánh mức độ xung đột trong hai truyện ngắn.",
    "explanation": "Tình huống truyện khác nhau phục vụ chủ đề khác nhau: \"Làng\" làm bật dậy tình yêu nước trước cơn thử thách, còn \"Lặng lẽ Sa Pa\" làm bừng sáng vẻ đẹp lao động thầm lặng."
  },
  {
    "id": "L9_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Kiểm tra Học kì I: Thơ Trữ Tình & Truyện Ngắn Hiện Đại",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong bài thơ \"Viếng lăng Bác\", vì sao câu thơ \"Bác nằm trong giấc ngủ bình yên / Giữa một vầng trăng sáng dịu hiền\" không tạo cảm giác bi lụy, tuyệt vọng?",
    "options": [
      "Vì câu thơ viết theo thể tự do có nhịp rất nhanh",
      "Vì bài thơ miêu tả cảnh lễ hội đông đúc ngoài đường phố",
      "Nhờ cách nói giảm nói tránh kết hợp hình ảnh ánh trăng trong trẻo, thanh cao gợi sự bất tử thanh thản của Người",
      "Vì nhà thơ sử dụng nhiều từ ngữ đùa vui hài hước"
    ],
    "correctIndex": 2,
    "hint": "Cảm nhận sắc thái giọng điệu trang nghiêm mà ấm áp.",
    "explanation": "Nghệ thuật nói giảm nói tránh biến sự mất mát thành giấc ngủ êm đềm bên ánh trăng hiền hòa, phù hợp với vẻ đẹp tâm hồn thanh bạch của Bác."
  },
  {
    "id": "L9_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Kiểm tra Học kì I: Thơ Trữ Tình & Truyện Ngắn Hiện Đại",
    "category": "exam",
    "difficulty": "hard",
    "question": "Đặt cạnh nhau ba nhân vật ông Hai (\"Làng\"), anh thanh niên (\"Lặng lẽ Sa Pa\") và ông Sáu (\"Chiếc lược ngà\"), nhận định nào phản ánh đúng vẻ đẹp chung của con người Việt Nam qua các truyện ngắn hiện đại?",
    "options": [
      "Họ đều là những người thích sống cô độc, xa lánh cộng đồng xã hội",
      "Họ đều xuất thân từ tầng lớp trí thức thành thị giàu có",
      "Dù ở hoàn cảnh nào, họ đều sống sâu sắc, giàu tình nghĩa, trung thành với Tổ quốc và sẵn sàng hi sinh, cống hiến thầm lặng",
      "Họ đều tìm cách trốn tránh khó khăn khi chiến tranh lan rộng"
    ],
    "correctIndex": 2,
    "hint": "Tổng hợp chân dung con người Việt Nam trong hai cuộc kháng chiến và xây dựng đất nước.",
    "explanation": "Từ người nông dân yêu làng yêu nước, người kĩ sư trẻ bám núi Yên Sơn đến người cha chiến sĩ Nam Bộ, tất cả đều tỏa sáng phẩm chất nhân hậu, thủy chung và trách nhiệm."
  },
  {
    "id": "L9_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Kiểm tra Học kì I: Thơ Trữ Tình & Truyện Ngắn Hiện Đại",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong đoạn trích \"Bến quê\", vì sao Nhĩ lại cảm thấy \"chỉ còn có cách là nằm yên mà nhìn\" và bàng hoàng nhận ra sự tảo tần của vợ mình?",
    "options": [
      "Vì người vợ cố tình giấu Nhĩ về vẻ đẹp của bãi bồi bên kia sông",
      "Vì Nhĩ chưa từng đi xa khỏi ngôi nhà của mình suốt cả cuộc đời",
      "Vì bác sĩ cấm Nhĩ nói chuyện với gia đình trong suốt mùa thu",
      "Vì khi lâm trọng bệnh mất đi khả năng đi lại, Nhĩ mới có khoảng lặng đối diện chính mình và trân trọng những giá trị bình dị vốn bị bỏ qua"
    ],
    "correctIndex": 3,
    "hint": "Liên hệ quy luật thức tỉnh muộn màng trong đời sống con người.",
    "explanation": "Tác phẩm nhắc nhở người đọc đừng đợi đến lúc mất mát hay cận kề cuối đời mới biết quý trọng tình thân, gia đình và quê hương ngay bên cạnh."
  },
  {
    "id": "L9_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Kiểm tra Học kì I: Thơ Trữ Tình & Truyện Ngắn Hiện Đại",
    "category": "exam",
    "difficulty": "hard",
    "question": "Đọc khổ thơ: \"Cháu ở cùng bà, bà bảo cháu nghe / Bà dạy cháu làm, bà chăm cháu học / Nhóm bếp lửa nghĩ thương bà khó nhọc / Tu hú ơi! Chẳng đến ở cùng bà\" (Bếp lửa). Hiệu quả nghệ thuật của việc liệt kê liên tiếp các động từ \"bảo\", \"dạy\", \"chăm\" là gì?",
    "options": [
      "Khẳng định người bà rất nghiêm khắc và hay quát mắng cháu",
      "Tô đậm vai trò lớn lao, toàn diện của người bà: vừa là người cha, người mẹ, vừa là người thầy dìu dắt cháu khôn lớn",
      "Thể hiện sự nhàm chán khi phải sống ở quê suốt nhiều năm",
      "Kể lại thời khóa biểu học tập môn Toán và Văn của người cháu"
    ],
    "correctIndex": 1,
    "hint": "Chú ý nhịp điệu liệt kê song hành tôn lên công ơn trời biển của bà.",
    "explanation": "Các động từ \"bảo\", \"dạy\", \"chăm\" gắn liền với đại từ \"bà\" lặp lại thể hiện sự tần tảo bao bọc trọn vẹn cả đời sống tinh thần lẫn tri thức của người cháu."
  },
  {
    "id": "L9_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Sang thu (Hữu Thỉnh) & Nói với con (Y Phương)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ \"Sang thu\" của Hữu Thỉnh được sáng tác vào năm nào và viết theo thể thơ nào?",
    "options": [
      "Năm 1977, thể thơ năm chữ (ngũ ngôn)",
      "Năm 1948, thể thơ lục bát",
      "Năm 1969, thể thơ tự do",
      "Năm 1980, thể thơ tám chữ"
    ],
    "correctIndex": 0,
    "hint": "Khổ đầu: \"Bỗng nhận ra hương ổi / Phả vào trong gió se\".",
    "explanation": "Hữu Thỉnh viết \"Sang thu\" năm 1977 bằng thể thơ năm chữ ngắn gọn, hàm súc, giàu sức gợi cảm nhận khoảnh khắc giao mùa hạ - thu nơi đồng bằng Bắc Bộ."
  },
  {
    "id": "L9_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Sang thu (Hữu Thỉnh) & Nói với con (Y Phương)",
    "category": "application",
    "difficulty": "medium",
    "question": "Những tín hiệu thiên nhiên nào trong khổ thơ đầu bài \"Sang thu\" đánh thức cảm nhận bất ngờ của thi nhân về bước chuyển mùa?",
    "options": [
      "Hương ổi phả vào gió se và làn sương chùng chình qua ngõ",
      "Hoa phượng nở rộ đỏ rực và tiếng ve kêu inh ỏi",
      "Bão tuyết trắng xóa phủ kín đường làng",
      "Cánh đồng lúa chín vàng và tiếng gặt hái rộn ràng"
    ],
    "correctIndex": 0,
    "hint": "Chú ý chữ \"bỗng\" và trạng thái ngỡ ngàng \"Hình như thu đã về\".",
    "explanation": "Mùi hương ổi chín quyện trong gió se lạnh cùng làn sương nhẹ \"chùng chình\" là những tín hiệu tinh tế, mộc mạc báo hiệu mùa thu vừa chớm đến."
  },
  {
    "id": "L9_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Sang thu (Hữu Thỉnh) & Nói với con (Y Phương)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu thơ: \"Sông được lúc dềnh dàng / Chim bắt đầu vội vã / Có đám mây mùa hạ / Vắt nửa mình sang thu\" sử dụng biện pháp nghệ thuật nào?",
    "options": [
      "Nói giảm nói tránh để che đi nỗi buồn mùa đông",
      "Hoán dụ chỉ người dân chuẩn bị đi gặt lúa",
      "Nhân hóa kết hợp phép đối lập giữa trạng thái thư thả (\"dềnh dàng\") và hối hả (\"vội vã\"), tạo hình ảnh độc đáo \"vắt nửa mình sang thu\"",
      "Chơi chữ đồng âm giữa \"sông\" và \"mây\""
    ],
    "correctIndex": 2,
    "hint": "Đám mây như một dải lụa bắc ngang ranh giới hai mùa.",
    "explanation": "Hữu Thỉnh nhân hóa dòng sông thong thả, đàn chim chuẩn bị trú đông và đám mây mùa hạ duyên dáng chuyển giao sang thu, diễn tả rất thơ khoảnh khắc giao mùa."
  },
  {
    "id": "L9_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Sang thu (Hữu Thỉnh) & Nói với con (Y Phương)",
    "category": "application",
    "difficulty": "hard",
    "question": "Hai câu kết bài \"Sang thu\": \"Sấm cũng bớt bất ngờ / Trên hàng cây đứng tuổi\" chứa đựng chiều sâu triết lí gì?",
    "options": [
      "Mùa thu ở miền Bắc tuyệt đối không bao giờ có giông bão",
      "Khi con người đã đi qua nhiều trải nghiệm, từng trải (\"hàng cây đứng tuổi\"), ta sẽ bình tĩnh và vững vàng hơn trước những biến động đột ngột của cuộc đời (\"sấm\")",
      "Người lớn tuổi thường không còn nghe rõ tiếng sấm trên trời",
      "Cây cổ thụ cao lớn có khả năng thu hút toàn bộ sấm sét mùa hạ"
    ],
    "correctIndex": 1,
    "hint": "Phân tích tầng nghĩa ẩn dụ của \"sấm\" và \"hàng cây đứng tuổi\".",
    "explanation": "Ngoài nghĩa tả thực (cuối hạ đầu thu sấm ít dần), hai câu thơ là ẩn dụ triết lí sâu sắc về sự trưởng thành, bản lĩnh điềm tĩnh của con người sau những thử thách cuộc đời."
  },
  {
    "id": "L9_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Sang thu (Hữu Thỉnh) & Nói với con (Y Phương)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ \"Nói với con\" là sáng tác của nhà thơ dân tộc Tày nào và ra đời năm nào?",
    "options": [
      "Hữu Thỉnh, sáng tác năm 1977",
      "Thanh Hải, sáng tác năm 1980",
      "Y Phương, sáng tác năm 1980",
      "Bằng Việt, sáng tác năm 1963"
    ],
    "correctIndex": 2,
    "hint": "Giọng thơ mộc mạc, phóng khoáng mang đậm màu sắc văn hóa miền núi.",
    "explanation": "Y Phương (tên khai sinh Hứa Vĩnh Sước) là nhà thơ dân tộc Tày; bài \"Nói với con\" (1980) là lời dặn dò ân tình của người cha dành cho con về cội nguồn và lẽ sống."
  },
  {
    "id": "L9_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Sang thu (Hữu Thỉnh) & Nói với con (Y Phương)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong phần đầu bài thơ \"Nói với con\", con được lớn lên trong vòng tay yêu thương của gia đình và quê hương qua những hình ảnh giàu chất thơ nào?",
    "options": [
      "Chuyến tàu điện chạy nhanh qua ga hàng cỏ buổi sớm",
      "Ngôi nhà cao tầng rực ánh đèn điện giữa đại lộ thành thị",
      "Chiếc thuyền buồm vượt biển khơi giữa đêm trăng tròn",
      "\"Chân phải bước tới cha / Chân trái bước tới mẹ / Một bước chạm tiếng nói / Hai bước tới tiếng cười\" và \"đan lờ cài nan hoa\", \"vách nhà ken câu hát\""
    ],
    "correctIndex": 3,
    "hint": "Chú ý vẻ đẹp sinh hoạt lao động và văn hóa của \"người đồng mình\".",
    "explanation": "Gia đình tràn đầy yêu thương che chở, còn quê hương miền núi ấm áp nghĩa tình, nơi cả công việc lao động (\"đan lờ\", \"ken câu hát\") cũng thấm đẫm chất nghệ thuật."
  },
  {
    "id": "L9_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Sang thu (Hữu Thỉnh) & Nói với con (Y Phương)",
    "category": "application",
    "difficulty": "medium",
    "question": "Cụm từ \"Người đồng mình\" lặp đi lặp lại trong bài thơ \"Nói với con\" dùng để chỉ những ai?",
    "options": [
      "Chỉ những người thợ thủ công chuyên đan rổ rá ở chợ phiên",
      "Những người cùng sống trên mảnh đất quê hương, cùng chia sẻ phong tục, văn hóa và gian khó vùng cao",
      "Những người bạn thân học chung với người cha thời nhỏ",
      "Tất cả cư dân sống ở các nước trên thế giới"
    ],
    "correctIndex": 1,
    "hint": "Cách gọi mộc mạc, thân thương đậm ngôn ngữ dân tộc Tày.",
    "explanation": "\"Người đồng mình\" gợi sự gần gũi ruột thịt, niềm tự hào về cộng đồng bền bỉ, chịu thương chịu khó và giàu nghĩa khí."
  },
  {
    "id": "L9_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Sang thu (Hữu Thỉnh) & Nói với con (Y Phương)",
    "category": "application",
    "difficulty": "medium",
    "question": "Qua câu thơ: \"Sống trên đá không chê đá gập ghềnh / Sống trong thung không chê thung nghèo đói / Sống như sông như suối / Lên thác xuống ghềnh / Không lo cực nhọc\", người cha muốn dạy con phẩm chất gì của \"người đồng mình\"?",
    "options": [
      "Thái độ phàn nàn về địa hình núi non hiểm trở",
      "Khát vọng rời bỏ bản làng để đi tìm đất đai màu mỡ hơn",
      "Lòng thủy chung gắn bó với quê hương, nghị lực kiên cường không khuất phục trước gian khổ",
      "Sự cam chịu thụ động, không bao giờ muốn cải thiện cuộc sống"
    ],
    "correctIndex": 2,
    "hint": "Chú ý điệp ngữ phủ định \"không chê... không lo\" kết hợp so sánh \"như sông như suối\".",
    "explanation": "Người cha tự hào kể về ý chí sắt đá và sức sống khoáng đạt của quê hương để hun đúc bản lĩnh vượt khó cho con."
  },
  {
    "id": "L9_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Sang thu (Hữu Thỉnh) & Nói với con (Y Phương)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai câu thơ: \"Người đồng mình thô sơ da thịt / Chẳng mấy ai nhỏ bé đâu con\" sử dụng phép đối lập nhằm khẳng định chân lí nào?",
    "options": [
      "Trang phục truyền thống khiến con người trông khỏe mạnh hơn",
      "Những người sống ở thành thị đều có tầm vóc nhỏ bé hơn",
      "Bề ngoài có thể mộc mạc, giản dị, thiếu thốn vật chất nhưng tâm hồn, ý chí và nhân cách luôn lớn lao, cao đẹp",
      "Tất cả người miền núi đều có vóc dáng thể chất khổng lồ"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt giữa \"da thịt\" (hình thức bên ngoài) và tầm vóc tinh thần (\"không nhỏ bé\").",
    "explanation": "Tương phản giữa \"thô sơ da thịt\" và \"chẳng mấy ai nhỏ bé\" tôn vinh vẻ đẹp nội tâm kiêu hãnh, tự lực tự cường của người dân miền núi."
  },
  {
    "id": "L9_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Sang thu (Hữu Thỉnh) & Nói với con (Y Phương)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lời dặn kết thúc bài thơ \"Nói với con\": \"Con ơi tuy thô sơ da thịt / Lên đường / Không bao giờ nhỏ bé được / Nghe con\" gửi gắm thông điệp gì?",
    "options": [
      "Cấm con rời khỏi làng quê để đi học hay làm việc nơi xa",
      "Khuyên con chỉ nên chú trọng chăm sóc ngoại hình thật sang trọng",
      "Báo trước rằng con đường phía trước hoàn toàn dễ dàng bằng phẳng",
      "Nhắc con khi bước vào đời phải luôn tự tin, giữ vững bản sắc, khí phách và lòng tự trọng của quê hương"
    ],
    "correctIndex": 3,
    "hint": "Hai tiếng \"Nghe con\" khép lại đầy âu yếm và tha thiết.",
    "explanation": "Hành trang lớn nhất người cha trao cho con không phải vật chất mà là niềm tự hào cội nguồn và nhân cách vững vàng trên mọi nẻo đường đời."
  },
  {
    "id": "L9_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Khúc hát ru những em bé lớn trên lưng mẹ & Thơ kháng chiến chống Mỹ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác giả bài thơ \"Khúc hát ru những em bé lớn trên lưng mẹ\" là ai và sáng tác năm nào?",
    "options": [
      "Nguyễn Khoa Điềm, sáng tác năm 1971 tại chiến khu Trị - Thiên",
      "Chính Hữu, sáng tác năm 1948 tại Việt Bắc",
      "Y Phương, sáng tác năm 1980 tại Cao Bằng",
      "Phạm Tiến Duật, sáng tác năm 1969 tại Trường Sơn"
    ],
    "correctIndex": 0,
    "hint": "Tác giả thuộc thế hệ nhà thơ trẻ trưởng thành trong kháng chiến chống Mỹ.",
    "explanation": "Nguyễn Khoa Điềm viết bài thơ năm 1971 giữa những năm tháng chiến khu Trị - Thiên gian khổ, lấy cảm hứng từ hình ảnh những người mẹ Tà-ôi vừa địu con vừa lao động, đánh giặc."
  },
  {
    "id": "L9_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Khúc hát ru những em bé lớn trên lưng mẹ & Thơ kháng chiến chống Mỹ",
    "category": "application",
    "difficulty": "medium",
    "question": "Điệp khúc \"Em cu Tai ngủ trên lưng mẹ ơi / Em ngủ cho ngoan đừng rời lưng mẹ\" lặp lại nhiều lần trong bài thơ có tác dụng nghệ thuật gì?",
    "options": [
      "Cho thấy em bé rất hay khóc quấy khiến mẹ không làm việc được",
      "Mô phỏng tiếng bước chân rầm rập của đoàn quân hành tiến",
      "Báo hiệu bài thơ chia làm nhiều câu chuyện không liên quan nhau",
      "Tạo âm điệu ru êm ái, tha thiết như nhịp đưa nôi và khắc sâu sự gắn bó máu thịt giữa hai mẹ con"
    ],
    "correctIndex": 3,
    "hint": "Nhớ đến đặc trưng nhịp điệu của thể loại hát ru.",
    "explanation": "Điệp khúc đóng vai trò như giai điệu chủ đạo xuyên suốt, vừa gợi tình mẫu tử dịu dàng vừa làm nền nổi bật tầm vóc lớn lao của người mẹ."
  },
  {
    "id": "L9_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Khúc hát ru những em bé lớn trên lưng mẹ & Thơ kháng chiến chống Mỹ",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu thơ: \"Mặt trời của bắp thì nằm trên đồi / Mặt trời của mẹ, em nằm trên lưng\" sử dụng biện pháp tu từ nào để ngợi ca tình mẫu tử?",
    "options": [
      "Hoán dụ chỉ chiếc nón mẹ đội khi đi làm rẫy",
      "So sánh trực tiếp cây bắp với đỉnh đồi cao",
      "Nói quá phóng đại kích thước mặt trời mùa hè",
      "Ẩn dụ (\"Mặt trời của mẹ\" chỉ em cu Tai), khẳng định em bé là nguồn sáng, niềm hi vọng và lẽ sống lớn nhất của đời mẹ"
    ],
    "correctIndex": 3,
    "hint": "So sánh ý nghĩa giữa \"mặt trời của bắp\" (tự nhiên) và \"mặt trời của mẹ\" (em bé).",
    "explanation": "Cũng như mặt trời nuôi lớn nương bắp, đứa con chính là mặt trời sưởi ấm tâm hồn, tiếp thêm sức mạnh cho mẹ vượt qua mọi gian khổ trên chiến khu."
  },
  {
    "id": "L9_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Khúc hát ru những em bé lớn trên lưng mẹ & Thơ kháng chiến chống Mỹ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài thơ \"Khúc hát ru những em bé lớn trên lưng mẹ\", người mẹ Tà-ôi thực hiện những công việc nào để góp sức cho kháng chiến?",
    "options": [
      "Chỉ ở nhà may quần áo bán lấy tiền cho gia đình",
      "Giã gạo nuôi bộ đội, tỉa bắp trên núi Ka-lưi và chuyển lán, đạp rừng cùng đồng bào chống giặc",
      "Viết thư báo chí tuyên truyền ở kinh thành Hà Nội",
      "Đi buôn bán hàng hóa bằng thuyền dọc sông Hương"
    ],
    "correctIndex": 1,
    "hint": "Theo dõi ba khổ thơ gắn với ba không gian lao động và chiến đấu.",
    "explanation": "Từ giã gạo, tỉa bắp đến chuyển lán đạp rừng, đôi vai nhỏ bé của người mẹ gánh cả con thơ lẫn nhiệm vụ kháng chiến nặng nề."
  },
  {
    "id": "L9_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Khúc hát ru những em bé lớn trên lưng mẹ & Thơ kháng chiến chống Mỹ",
    "category": "application",
    "difficulty": "medium",
    "question": "Các điệp ý \"Mẹ thương a-kay, mẹ thương bộ đội...\" / \"...mẹ thương làng đói\" / \"...mẹ thương đất nước\" cho thấy vẻ đẹp đặc trưng nào của người mẹ thời chiến?",
    "options": [
      "Sự phân chia rạch ròi giữa tình cảm gia đình và nhiệm vụ cách mạng",
      "Nỗi buồn lo sợ chiến tranh làm ảnh hưởng riêng đến gia đình mình",
      "Tình yêu con cá nhân hòa quyện, thống nhất sâu sắc với tình yêu bộ đội, dân làng và Tổ quốc",
      "Thái độ phó mặc việc chăm sóc con cho hàng xóm"
    ],
    "correctIndex": 2,
    "hint": "Mỗi lần hát ru là một lần tình yêu được mở rộng dần.",
    "explanation": "Cấu trúc tăng tiến trong lời ru nâng tình mẫu tử lên tầm cao thời đại: mẹ nuôi con không chỉ cho riêng mẹ mà còn gửi gắm mong ước con lớn lên thành người công dân tự do của đất nước."
  },
  {
    "id": "L9_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Khúc hát ru những em bé lớn trên lưng mẹ & Thơ kháng chiến chống Mỹ",
    "category": "application",
    "difficulty": "hard",
    "question": "Câu thơ \"Mẹ giã gạo mẹ nuôi bộ đội / Nhịp chày nghiêng giấc ngủ em nghiêng\" mang lại hiệu quả gợi hình và gợi cảm như thế nào?",
    "options": [
      "Khẳng định người mẹ chỉ giã gạo vào buổi tối khi trời tối",
      "Nhấn mạnh rằng em bé bị chóng mặt vì tiếng chày quá lớn",
      "Gợi nhịp điệu lao động vất vả, đều đặn của mẹ và sự hòa nhịp êm ái giữa công việc kháng chiến với giấc ngủ bình yên của con",
      "Phản ánh việc chiếc cối giã gạo bị đặt lệch trên nền đất dốc"
    ],
    "correctIndex": 2,
    "hint": "Chú ý hai chữ \"nghiêng\" song hành trong một dòng thơ.",
    "explanation": "Điệp từ \"nghiêng\" giàu chất tạo hình: từng nhịp chày vất vả của người mẹ lại hóa thành nhịp nôi ru con say ngủ bình yên."
  },
  {
    "id": "L9_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Khúc hát ru những em bé lớn trên lưng mẹ & Thơ kháng chiến chống Mỹ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc điểm chung nổi bật nhất của thơ ca Việt Nam giai đoạn kháng chiến chống Mỹ (1965 - 1975) là gì?",
    "options": [
      "Đậm khuynh hướng sử thi và cảm hứng lãng mạn cách mạng, ca ngợi chủ nghĩa anh hùng và niềm tin tất thắng",
      "Hoàn toàn né tránh đề tài chiến tranh và người lính",
      "Chủ yếu quay về sử dụng chữ Hán và điển tích cổ",
      "Chỉ viết về nỗi cô đơn buồn bã cá nhân trong không gian khép kín"
    ],
    "correctIndex": 0,
    "hint": "Liên hệ \"Bài thơ về tiểu đội xe không kính\", \"Khúc hát ru những em bé lớn trên lưng mẹ\", \"Mảnh trăng cuối rừng\"...",
    "explanation": "Thơ chống Mỹ mang tiếng nói hào sảng của cả dân tộc \"xẻ dọc Trường Sơn đi cứu nước\", kết hợp chân thực gian khổ với tâm hồn trẻ trung, lãng mạn."
  },
  {
    "id": "L9_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Khúc hát ru những em bé lớn trên lưng mẹ & Thơ kháng chiến chống Mỹ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài thơ \"Khúc hát ru...\", ước mơ của người mẹ cho tương lai con (\"Mai sau con lớn vung chày lún sân\", \"phát mười Ka-lưi\", \"con làm người tự do\") thể hiện điều gì?",
    "options": [
      "Nỗi lo con sẽ rời bỏ quê hương núi rừng không quay về",
      "Mong muốn con sống một cuộc đời giàu sang xa hoa nơi phố thị",
      "Niềm tin mãnh liệt vào sức mạnh, tầm vóc thế hệ sau và khát vọng hòa bình, tự do cho dân tộc",
      "Sự hài lòng với cảnh đói nghèo triền miên trên nương rẫy"
    ],
    "correctIndex": 2,
    "hint": "Phân tích hình ảnh phóng đại mang sắc thái dân gian \"vung chày lún sân\".",
    "explanation": "Ước mơ bình dị mà lớn lao của người mẹ kết nối hiện tại gian lao với tương lai tươi sáng khi đất nước được giải phóng."
  },
  {
    "id": "L9_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Khúc hát ru những em bé lớn trên lưng mẹ & Thơ kháng chiến chống Mỹ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bút pháp phóng đại trong hai câu thơ: \"Lưng đưa nôi và tim hát thành lời\" và \"Ngủ ngoan a-kay ơi, ngủ ngoan a-kay hỡi\" gợi vẻ đẹp nào của tình mẹ?",
    "options": [
      "Phê phán việc thiếu thốn nôi gỗ trên chiến khu",
      "Chỉ miêu tả đúng tư thế ngồi nghỉ trưa của người mẹ trên rẫy",
      "Tạo sự cường điệu hài hước giống truyện cười dân gian",
      "Lấy trái tim nồng ấm làm lời ru, lấy đôi lưng tảo tần làm chiếc nôi, biến gian khổ đời thường thành bài ca thiêng liêng"
    ],
    "correctIndex": 3,
    "hint": "Lắng nghe nhịp đập tình yêu trong \"tim hát thành lời\".",
    "explanation": "Câu thơ giàu sức gợi: chiếc nôi không phải tre gỗ mà là tấm lưng mẹ ấm áp, lời ru không chỉ cất ra từ môi mà trào dâng từ trái tim yêu thương vô bờ."
  },
  {
    "id": "L9_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Khúc hát ru những em bé lớn trên lưng mẹ & Thơ kháng chiến chống Mỹ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh hình ảnh người bà (\"Bếp lửa\") và người mẹ Tà-ôi (\"Khúc hát ru những em bé lớn trên lưng mẹ\"), điểm tương đồng cao đẹp nhất là gì?",
    "options": [
      "Cả hai đều chỉ xuất hiện qua giấc mơ kì ảo ở cuối tác phẩm",
      "Cả hai đều là biểu tượng của người phụ nữ Việt Nam giàu đức hi sinh, tần tảo chở che con cháu và góp sức bền bỉ cho kháng chiến",
      "Cả hai đều làm công tác khí tượng trên đỉnh núi cao",
      "Cả hai đều sống tại một thành phố công nghiệp lớn ở nước ngoài"
    ],
    "correctIndex": 1,
    "hint": "Kết nối hậu phương đồng bằng Bắc Bộ và hậu phương chiến khu miền Trung.",
    "explanation": "Hai người phụ nữ ở hai thế hệ và vùng miền khác nhau nhưng gặp nhau ở sức chịu đựng phi thường và tình yêu thương vô điều kiện dành cho con cháu, đất nước."
  },
  {
    "id": "L9_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Kịch hiện đại Việt Nam - Đặc trưng thể loại & trích đoạn tiêu biểu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Yếu tố cốt lõi nhất thúc đẩy toàn bộ diễn biến của một tác phẩm kịch là gì?",
    "options": [
      "Xung đột kịch (mâu thuẫn gay gắt giữa các tính cách, lí tưởng, quyền lợi hoặc trong nội tâm nhân vật)",
      "Các câu thơ gieo vần lưng ngân nga",
      "Số lượng chương hồi thật dài như tiểu thuyết",
      "Phần chú thích năm xuất bản sách"
    ],
    "correctIndex": 0,
    "hint": "Không có yếu tố này thì không có kịch tính trên sân khấu.",
    "explanation": "Xung đột kịch là động lực trung tâm tạo nên kịch tính, buộc nhân vật phải bộc lộ tính cách và đưa ra lựa chọn quyết liệt qua hành động."
  },
  {
    "id": "L9_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Kịch hiện đại Việt Nam - Đặc trưng thể loại & trích đoạn tiêu biểu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong văn bản kịch, phần chữ in nghiêng đặt trong ngoặc đơn hướng dẫn về bối cảnh sân khấu, cử chỉ, nét mặt, giọng điệu nhân vật được gọi là gì?",
    "options": [
      "Lời người kể chuyện toàn tri",
      "Độc thoại nội tâm",
      "Chỉ dẫn sân khấu",
      "Nhan đề phụ của vở kịch"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ: \"(Ngồi xuống, thở dài)\", \"(Đứng phắt dậy, nhìn thẳng)\".",
    "explanation": "Chỉ dẫn sân khấu không phải lời thoại nhân vật nhưng cực kì quan trọng để hình dung không gian, tâm lí và hành động biểu diễn trên sân khấu."
  },
  {
    "id": "L9_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Kịch hiện đại Việt Nam - Đặc trưng thể loại & trích đoạn tiêu biểu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ba hình thức lời thoại cơ bản thường xuất hiện trong kịch bản sân khấu là:",
    "options": [
      "Luận điểm, lí lẽ và dẫn chứng",
      "Miêu tả, biểu cảm và thuyết minh",
      "Đối thoại, độc thoại và bàng thoại",
      "Lục bát, song thất lục bát và tự do"
    ],
    "correctIndex": 2,
    "hint": "Gắn với việc nói với người khác, nói một mình và nói riêng hướng tới khán giả.",
    "explanation": "Đối thoại tạo sự tương tác giữa các nhân vật; độc thoại bộc lộ thế giới nội tâm; bàng thoại (nói riêng) chia sẻ trực tiếp suy nghĩ thầm kín với khán giả."
  },
  {
    "id": "L9_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Kịch hiện đại Việt Nam - Đặc trưng thể loại & trích đoạn tiêu biểu",
    "category": "theory",
    "difficulty": "medium",
    "question": "Vở kịch nổi tiếng \"Bắc Sơn\" (viết về cuộc khởi nghĩa Bắc Sơn năm 1940) là tác phẩm của nhà viết kịch hiện đại nào?",
    "options": [
      "Lưu Quang Vũ",
      "Nguyễn Đình Thi",
      "Nguyễn Huy Tưởng",
      "Xuân Quỳnh"
    ],
    "correctIndex": 2,
    "hint": "Ông còn là tác giả vở kịch lịch sử \"Vũ Như Tô\".",
    "explanation": "Nguyễn Huy Tưởng là một trong những nhà viết kịch tiên phong của kịch hiện đại Việt Nam; đoạn trích \"Bắc Sơn\" khắc họa sắc nét sự thức tỉnh lí tưởng cách mạng của nhân vật Thơm."
  },
  {
    "id": "L9_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Kịch hiện đại Việt Nam - Đặc trưng thể loại & trích đoạn tiêu biểu",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong đoạn trích vở kịch \"Tôi và chúng ta\" của Lưu Quang Vũ, xung đột trung tâm diễn ra giữa những lực lượng nào?",
    "options": [
      "Lực lượng đổi mới, dám nghĩ dám làm vì lợi ích chung (giám đốc Hoàng Việt) với lực lượng bảo thủ, giáo điều, trì trệ (phó giám đốc Nguyễn Chính và phe cánh)",
      "Những người nông dân miền núi với đàn thú dữ trong rừng sâu",
      "Nhóm học sinh tranh cãi về điểm số cuối học kì",
      "Hai gia đình tranh giành mảnh đất thừa kế bên bờ sông"
    ],
    "correctIndex": 0,
    "hint": "Vở kịch ra đời giữa không khí trăn trở đổi mới đất nước thập niên 1980.",
    "explanation": "Lưu Quang Vũ đặt ra cuộc đấu tranh gay gắt giữa cơ chế cũ kìm hãm sản xuất và tinh thần cải tiến táo bạo, mang tính dự báo sâu sắc cho thời kì Đổi mới."
  },
  {
    "id": "L9_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Kịch hiện đại Việt Nam - Đặc trưng thể loại & trích đoạn tiêu biểu",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao lời thoại của nhân vật kịch phải có tính \"hành động\" và tính \"cá thể hóa\" cao?",
    "options": [
      "Vì tất cả nhân vật trong kịch đều phải nói giống hệt nhau",
      "Vì khán giả chỉ đọc văn bản in chứ không xem diễn xuất",
      "Vì kịch không có người kể chuyện dài dòng nên lời thoại phải trực tiếp bộc lộ tính cách, tâm trạng và thúc đẩy xung đột phát triển",
      "Vì diễn viên không được phép di chuyển trên sân khấu khi nói"
    ],
    "correctIndex": 2,
    "hint": "Mỗi câu thoại phải như một \"hành động\" đẩy kịch bản tiến về phía trước.",
    "explanation": "Qua cách xưng hô, từ ngữ, nhịp điệu lời thoại, khán giả nhận ra ngay địa vị, tuổi tác, bản chất và mục đích của từng nhân vật."
  },
  {
    "id": "L9_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Kịch hiện đại Việt Nam - Đặc trưng thể loại & trích đoạn tiêu biểu",
    "category": "application",
    "difficulty": "medium",
    "question": "Phân biệt giữa bi kịch và hài kịch dựa trên xung đột và cảm xúc mang lại cho người xem:",
    "options": [
      "Bi kịch chỉ có một hồi duy nhất; hài kịch phải có mười hồi",
      "Bi kịch luôn diễn ra vào ban đêm; hài kịch chỉ được diễn vào buổi trưa",
      "Bi kịch thường xoay quanh xung đột giữa cái cao cả, khát vọng đẹp với thực tại nghiệt ngã gây cảm giác đau xót, thanh lọc; hài kịch phơi bày thói hư tật xấu gây tiếng cười phê phán",
      "Bi kịch không có lời thoại; hài kịch không có nhân vật"
    ],
    "correctIndex": 2,
    "hint": "Gắn với ấn tượng thẩm mĩ đặc trưng: tiếng khóc bi tráng vs tiếng cười trào phúng.",
    "explanation": "Bi kịch khơi gợi nỗi cảm thương sâu sắc và ngưỡng mộ cái đẹp bị hủy diệt (như \"Vũ Như Tô\"); hài kịch dùng nghịch lí, hiểu lầm để châm biếm sự giả dối, lố bịch."
  },
  {
    "id": "L9_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Kịch hiện đại Việt Nam - Đặc trưng thể loại & trích đoạn tiêu biểu",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong vở kịch \"Hồn Trương Ba, da hàng thịt\" (Lưu Quang Vũ), xung đột giữa \"hồn\" Trương Ba thanh cao và \"thể xác\" anh hàng thịt thô lỗ đặt ra vấn đề triết lí nào?",
    "options": [
      "Phương pháp đánh cờ tướng hiệu quả nhất để thắng Đế Thích",
      "Bi kịch của con người khi không được sống là chính mình, phải sống chắp vá, giả tạo, đánh mất sự thống nhất giữa tâm hồn và thể xác",
      "Kĩ thuật phẫu thuật thay đổi ngoại hình trong y học cổ truyền",
      "Lợi ích kinh tế của nghề làm thịt lợn tại làng quê xưa"
    ],
    "correctIndex": 1,
    "hint": "Câu nói nổi tiếng: \"Không thể bên trong một đằng, bên ngoài một nẻo được\".",
    "explanation": "Lưu Quang Vũ khẳng định giá trị cao nhất của sự sống là được sống toàn vẹn, trung thực với bản chất nhân hậu và phẩm giá của chính mình."
  },
  {
    "id": "L9_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Kịch hiện đại Việt Nam - Đặc trưng thể loại & trích đoạn tiêu biểu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đọc một trích đoạn kịch (như \"Bắc Sơn\" hoặc \"Tôi và chúng ta\"), việc phân tích sự thay đổi trong chỉ dẫn sân khấu đi kèm lời thoại giúp ích gì?",
    "options": [
      "Bỏ qua hoàn toàn nội dung chính của các câu đối thoại",
      "Đếm được chính xác tổng số diễn viên có trong đoàn kịch",
      "Chứng minh tác giả không biết cách diễn đạt bằng lời thoại",
      "Nắm bắt chính xác diễn biến nội tâm ẩn sau lời nói (lời nói đối lập cử chỉ, ngập ngừng, đổi giọng...) và hiểu rõ ý đồ dàn dựng"
    ],
    "correctIndex": 3,
    "hint": "Đôi khi một cái im lặng hay tiếng thở dài nói nhiều hơn cả đoạn thoại dài.",
    "explanation": "Chỉ dẫn sân khấu là \"mã ngôn ngữ thị giác\" giúp người đọc hình dung trực quan không khí căng thẳng, phản ứng cơ thể và ẩn ý sâu xa của nhân vật."
  },
  {
    "id": "L9_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Kịch hiện đại Việt Nam - Đặc trưng thể loại & trích đoạn tiêu biểu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao một vở kịch thường được chia thành nhiều hồi và nhiều cảnh nối tiếp nhau?",
    "options": [
      "Để tạo cơ hội cho khán giả ra về giữa chừng khi chưa hết kịch",
      "Để tổ chức hợp lí thời gian, không gian diễn ra sự việc, từng bước thắt nút, đẩy xung đột lên đỉnh điểm rồi mở nút giải quyết",
      "Vì luật sân khấu cấm dùng quá một bối cảnh trong cả vở",
      "Để biến vở kịch thành một tuyển tập thơ rời rạc"
    ],
    "correctIndex": 1,
    "hint": "Gắn với cấu trúc cốt truyện kịch (mở đầu - phát triển - cao trào - kết thúc).",
    "explanation": "Phân chia hồi, cảnh giúp nghệ thuật sân khấu xử lí linh hoạt bước chuyển thời gian - không gian mà vẫn duy trì mạch kịch tính chặt chẽ."
  },
  {
    "id": "L9_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Tư tưởng đạo lí & hiện tượng đời sống",
    "category": "theory",
    "difficulty": "easy",
    "question": "Văn bản nghị luận xã hội là kiểu văn bản nhằm mục đích gì?",
    "options": [
      "Bàn luận, trình bày quan điểm, lí lẽ và bằng chứng về một vấn đề tư tưởng đạo lí hoặc hiện tượng đời sống nhằm thuyết phục người đọc",
      "Kể lại một câu chuyện cổ tích có yếu tố thần kì để giải trí",
      "Hướng dẫn từng bước cách lắp ráp một thiết bị điện tử",
      "Miêu tả vẻ đẹp phong cảnh thiên nhiên bốn mùa theo cảm xúc riêng"
    ],
    "correctIndex": 0,
    "hint": "Trọng tâm là tính thuyết phục bằng lập luận chặt chẽ.",
    "explanation": "Nghị luận xã hội giải quyết những vấn đề gần gũi với đời sống cộng đồng, nhân cách con người bằng hệ thống luận điểm, lí lẽ và dẫn chứng xác thực."
  },
  {
    "id": "L9_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Tư tưởng đạo lí & hiện tượng đời sống",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong cấu trúc văn bản nghị luận, mối quan hệ giữa \"luận đề\", \"luận điểm\", \"lí lẽ\" và \"bằng chứng\" là gì?",
    "options": [
      "Luận đề là vấn đề bao quát toàn bài; luận điểm triển khai các khía cạnh của luận đề; lí lẽ và bằng chứng làm sáng tỏ, chứng minh cho từng luận điểm",
      "Lí lẽ là những con số thống kê, còn bằng chứng là cảm xúc cá nhân",
      "Luận đề chỉ nằm trong một câu hỏi tu từ ở cuối đoạn kết",
      "Bằng chứng đứng độc lập, không cần liên quan đến luận điểm hay luận đề"
    ],
    "correctIndex": 0,
    "hint": "Hình dung sơ đồ hình cây từ lớn nhất (luận đề) xuống nhỏ dần (luận điểm → lí lẽ + bằng chứng).",
    "explanation": "Một bài nghị luận chặt chẽ luôn bảo đảm tính tầng bậc và logic: mọi lí lẽ, bằng chứng đều hướng về củng cố luận điểm, mọi luận điểm đều phục vụ làm sáng tỏ luận đề."
  },
  {
    "id": "L9_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Tư tưởng đạo lí & hiện tượng đời sống",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đề bài nào dưới đây thuộc dạng nghị luận xã hội về một \"tư tưởng, đạo lí\"?",
    "options": [
      "Suy nghĩ của em về câu tục ngữ \"Uống nước nhớ nguồn\" và lòng biết ơn trong cuộc sống hôm nay",
      "Suy nghĩ của em về tình trạng rác thải nhựa tại các bãi biển du lịch hiện nay",
      "Phân tích vẻ đẹp hình tượng anh thanh niên trong truyện ngắn \"Lặng lẽ Sa Pa\"",
      "Cảm nhận về nghệ thuật tả cảnh ngụ tình trong đoạn trích \"Kiều ở lầu Ngưng Bích\""
    ],
    "correctIndex": 0,
    "hint": "Phân biệt vấn đề phẩm chất/triết lí sống với vấn đề thực trạng đang diễn ra trong xã hội.",
    "explanation": "\"Uống nước nhớ nguồn\" và lòng biết ơn là một chuẩn mực đạo đức, tư tưởng bền vững; rác thải nhựa là hiện tượng đời sống; hai đề còn lại là nghị luận văn học."
  },
  {
    "id": "L9_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Tư tưởng đạo lí & hiện tượng đời sống",
    "category": "theory",
    "difficulty": "medium",
    "question": "Đề bài nào dưới đây thuộc dạng nghị luận xã hội về một \"hiện tượng đời sống\"?",
    "options": [
      "Suy nghĩ của em về hiện tượng học sinh dành quá nhiều thời gian cho mạng xã hội và trò chơi điện tử",
      "Suy nghĩ về ý nghĩa của câu nói \"Thất bại là mẹ thành công\"",
      "Phân tích khát vọng cống hiến trong bài thơ \"Mùa xuân nho nhỏ\"",
      "Bàn về giá trị của lòng trung thực trong nhân cách con người"
    ],
    "correctIndex": 0,
    "hint": "Hiện tượng đời sống là sự việc đang diễn ra tích cực hoặc tiêu cực trong xã hội hiện đại.",
    "explanation": "Thói quen lạm dụng mạng xã hội của học sinh là một hiện tượng thời sự cụ thể, cần phân tích thực trạng, nguyên nhân, hậu quả và giải pháp."
  },
  {
    "id": "L9_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Tư tưởng đạo lí & hiện tượng đời sống",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi triển khai bài nghị luận xã hội về một hiện tượng tiêu cực (như bạo lực học đường hay xả rác bừa bãi), trình tự các bước hợp lí nhất là:",
    "options": [
      "Chỉ kể một câu chuyện cá nhân dài suốt toàn bài",
      "Giải thích/nêu biểu hiện thực trạng → Phân tích nguyên nhân → Hậu quả → Đề xuất giải pháp và bài học nhận thức, hành động",
      "Chỉ nêu nguyên nhân khách quan mà không cần nhắc đến trách nhiệm cá nhân",
      "Đề xuất giải pháp trước → Phê phán tác giả → Kể chuyện cổ tích → Kết luận"
    ],
    "correctIndex": 1,
    "hint": "Logic phân tích vấn đề xã hội theo quy luật nhận thức - hành động.",
    "explanation": "Đi từ nhận diện đúng thực trạng, tìm gốc rễ nguyên nhân, thấy rõ tác hại rồi mới đề xuất giải pháp khả thi giúp bài viết thuyết phục và giàu tính xây dựng."
  },
  {
    "id": "L9_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Tư tưởng đạo lí & hiện tượng đời sống",
    "category": "application",
    "difficulty": "medium",
    "question": "Yếu tố nào giúp một bằng chứng (dẫn chứng) trong bài nghị luận xã hội thực sự có sức thuyết phục?",
    "options": [
      "Chính xác, tiêu biểu, được nhiều người biết đến, phù hợp với luận điểm và có phân tích ngắn gọn ý nghĩa dẫn chứng",
      "Chỉ nêu tên một người bạn cùng lớp không ai biết tới",
      "Dài dòng, lan man kể hết tiểu sử nhân vật từ nhỏ tới lớn",
      "Tự bịa đặt một câu chuyện không có thật để gây xúc động"
    ],
    "correctIndex": 0,
    "hint": "Tránh lối \"kể lể\" dẫn chứng thay cho phân tích.",
    "explanation": "Dẫn chứng tốt phải chuẩn xác, cập nhật, sát vấn đề và sau khi nêu ra cần khái quát nó chứng minh điều gì cho luận điểm."
  },
  {
    "id": "L9_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Tư tưởng đạo lí & hiện tượng đời sống",
    "category": "application",
    "difficulty": "medium",
    "question": "Vai trò của phần \"bàn luận mở rộng / phản đề\" trong bài văn nghị luận xã hội là gì?",
    "options": [
      "Kéo dài dung lượng bài viết bằng cách lặp lại các câu ở mở bài",
      "Chuyển hướng bài viết sang phân tích một tác phẩm thơ ca",
      "Giúp cái nhìn về vấn đề trở nên toàn diện, sâu sắc, tránh phiến diện cực đoan (ví dụ: bên cạnh người biết ơn vẫn có kẻ vô ơn; lòng tốt cần đi kèm sự tỉnh táo)",
      "Tự phủ nhận hoàn toàn quan điểm chính mà mình đã bảo vệ ở đầu bài"
    ],
    "correctIndex": 2,
    "hint": "Tư duy phản biện là điểm cộng lớn trong các bài nghị luận điểm cao.",
    "explanation": "Phản đề và mở rộng chứng tỏ người viết có tư duy linh hoạt, biết nhìn vấn đề từ nhiều góc độ thay vì khẳng định máy móc một chiều."
  },
  {
    "id": "L9_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Tư tưởng đạo lí & hiện tượng đời sống",
    "category": "application",
    "difficulty": "hard",
    "question": "Câu văn nào sau đây phù hợp nhất làm câu mở đầu (nêu luận đề) cho bài nghị luận về tinh thần tự học?",
    "options": [
      "Tác giả Nguyễn Du từng viết một kiệt tác rất dài về nàng Kiều",
      "Hôm qua em vừa ngồi học môn Toán suốt ba tiếng đồng hồ ở nhà rất mệt",
      "Trong kỉ nguyên tri thức biến đổi không ngừng, tự học không chỉ là phương pháp tiếp thu hiệu quả mà còn là chìa khóa mở ra cánh cửa thành công bền vững của mỗi người",
      "Ở trường em có một thư viện rất rộng và nhiều bàn ghế gỗ mới"
    ],
    "correctIndex": 2,
    "hint": "Cần khái quát, ngắn gọn, có sức gợi và chạm thẳng vào vấn đề nghị luận.",
    "explanation": "Câu văn đặt vấn đề sắc sảo, khẳng định vai trò then chốt của tinh thần tự học gắn với bối cảnh thời đại hiện nay."
  },
  {
    "id": "L9_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Tư tưởng đạo lí & hiện tượng đời sống",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm khác biệt cốt lõi giữa văn bản nghị luận xã hội với văn bản thông tin là gì?",
    "options": [
      "Văn bản thông tin không bao giờ có nhan đề rõ ràng",
      "Nghị luận xã hội cấm dùng số liệu thực tế; văn bản thông tin cấm dùng chữ viết",
      "Nghị luận xã hội chỉ được viết bằng thơ; văn bản thông tin chỉ viết bằng kịch",
      "Nghị luận xã hội thể hiện rõ thái độ, quan điểm đánh giá để thuyết phục người đọc; văn bản thông tin chủ yếu truyền đạt dữ liệu khách quan, trung lập"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt mục đích \"thuyết phục\" và mục đích \"cung cấp tri thức khách quan\".",
    "explanation": "Cả hai có thể cùng nói về một chủ đề xã hội (ví dụ biến đổi khí hậu), nhưng bài nghị luận nhằm kêu gọi, thuyết phục thay đổi nhận thức, còn văn bản thông tin trình bày số liệu, cơ chế khoa học."
  },
  {
    "id": "L9_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Tư tưởng đạo lí & hiện tượng đời sống",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đọc hiểu một văn bản nghị luận xã hội, câu hỏi yêu cầu \"em có đồng tình với ý kiến của tác giả không? Vì sao?\" đánh giá năng lực gì?",
    "options": [
      "Khả năng chép lại nguyên văn toàn bộ đoạn văn cuối của tác giả",
      "Năng lực tư duy phản biện, khả năng bày tỏ chính kiến cá nhân hợp lí và bảo vệ quan điểm bằng lí lẽ thuyết phục",
      "Khả năng ghi nhớ năm sinh và quê quán của người viết",
      "Khả năng đếm số lượng tính từ có trong câu hỏi"
    ],
    "correctIndex": 1,
    "hint": "Thường không chỉ có một đáp án duy nhất, miễn là lí giải thuyết phục và hợp chuẩn đạo đức.",
    "explanation": "Trong đề thi GDPT 2018, dạng câu hỏi vận dụng này khuyến khích học sinh suy nghĩ độc lập, lập luận rõ ràng, nhất quán và nhân văn."
  },
  {
    "id": "L9_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học - Phân tích thơ và truyện ngắn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đối tượng bàn luận trực tiếp của văn bản nghị luận văn học là gì?",
    "options": [
      "Các số liệu kinh tế - tài chính của doanh nghiệp trong năm",
      "Cấu tạo sinh học của các loài động thực vật vùng nhiệt đới",
      "Các tác phẩm, đoạn trích, hình tượng nhân vật, chi tiết nghệ thuật, chủ đề, tư tưởng hoặc phong cách của nhà văn, nhà thơ",
      "Nội quy an toàn giao thông đường bộ dành cho học sinh"
    ],
    "correctIndex": 2,
    "hint": "Khác với nghị luận xã hội bàn về đời sống trực tiếp.",
    "explanation": "Nghị luận văn học dùng lí lẽ và bằng chứng trích từ chính tác phẩm (câu thơ, chi tiết, lời thoại, biện pháp tu từ) để khám phá giá trị nội dung và nghệ thuật."
  },
  {
    "id": "L9_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học - Phân tích thơ và truyện ngắn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi viết bài nghị luận phân tích một bài thơ hoặc đoạn thơ, người viết KHÔNG nên sa vào lỗi nào sau đây?",
    "options": [
      "Sắp xếp các luận điểm theo bố cục hoặc mạch cảm xúc của bài thơ",
      "Diễn xuôi ý thơ một cách khô khan mà không phân tích từ ngữ, hình ảnh, nhịp điệu và biện pháp tu từ",
      "Kết hợp hài hòa giữa phân tích nội dung và chỉ ra đặc sắc nghệ thuật",
      "Trích dẫn chính xác những câu thơ tiêu biểu làm bằng chứng"
    ],
    "correctIndex": 1,
    "hint": "Phân biệt \"kể lại thơ\" với \"cảm thụ, phân tích nghệ thuật ngôn từ\".",
    "explanation": "Lỗi phổ biến nhất khi viết NLVH về thơ là diễn xuôi, lặp lại nghĩa đen câu thơ thay vì khai thác chiều sâu biểu cảm từ tín hiệu nghệ thuật (nhãn tự, tu từ, vần, nhịp)."
  },
  {
    "id": "L9_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học - Phân tích thơ và truyện ngắn",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi phân tích một tác phẩm truyện ngắn (như \"Làng\", \"Lặng lẽ Sa Pa\", \"Chiếc lược ngà\"), những phương diện nghệ thuật then chốt nào cần chú ý?",
    "options": [
      "Chỉ kiểm tra xem tác phẩm có bao nhiêu dấu ngoặc kép",
      "Tình huống truyện, cốt truyện, nghệ thuật xây dựng nhân vật (tâm lí, hành động, ngôn ngữ), ngôi kể và chi tiết nghệ thuật đặc sắc",
      "Chỉ phân tích số lượng vần bằng, vần trắc ở cuối mỗi dòng văn",
      "Chỉ liệt kê tên các nhà xuất bản đã từng in sách"
    ],
    "correctIndex": 1,
    "hint": "Bám sát đặc trưng thể loại tự sự.",
    "explanation": "Hiểu đúng công cụ nghệ thuật của truyện ngắn giúp bài phân tích đi sâu vào cách nhà văn kiến tạo ý nghĩa chứ không chỉ tóm tắt cốt truyện."
  },
  {
    "id": "L9_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học - Phân tích thơ và truyện ngắn",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách tốt nhất để phân tích một biện pháp tu từ (ví dụ ẩn dụ \"một trái tim\" trong bài thơ Phạm Tiến Duật) trong bài nghị luận văn học là:",
    "options": [
      "Gọi đúng tên biện pháp → Chỉ ra biểu hiện từ ngữ cụ thể → Phân tích hiệu quả gợi hình, gợi cảm và đóng góp của nó cho chủ đề, cảm xúc đoạn thơ",
      "Chỉ ghi tên \"biện pháp ẩn dụ\" rồi chuyển ngay sang câu thơ khác",
      "Khẳng định mọi bài thơ hay đều bắt buộc phải có đúng mười phép ẩn dụ",
      "Chép nguyên định nghĩa sách giáo khoa về ẩn dụ mà không nhắc đến bài thơ"
    ],
    "correctIndex": 0,
    "hint": "Gồm 3 bước chuẩn: Gọi tên – Chỉ biểu hiện – Nêu tác dụng (nội dung + nghệ thuật).",
    "explanation": "Công thức 3 bước đảm bảo phân tích tu từ luôn cụ thể, sâu sắc và thuyết phục, tránh nhận xét chung chung sáo rỗng."
  },
  {
    "id": "L9_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học - Phân tích thơ và truyện ngắn",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài văn phân tích nhân vật truyện ngắn, nếu người viết dành phần lớn dung lượng để kể lại chi tiết cốt truyện từ đầu đến cuối thì sẽ mắc lỗi gì?",
    "options": [
      "Lỗi đưa quá nhiều số liệu kinh tế thế giới",
      "Lỗi sa vào tóm tắt, kể lể tác phẩm thay vì phân tích, đánh giá vẻ đẹp nhân vật và nghệ thuật khắc họa",
      "Lỗi sử dụng quá nhiều thuật ngữ khoa học tự nhiên",
      "Lỗi thiếu mở bài giới thiệu thể loại kịch"
    ],
    "correctIndex": 1,
    "hint": "Tóm tắt chỉ nên gói gọn 2 - 3 câu để làm nền cho phần phân tích.",
    "explanation": "Một bài NLVH đạt điểm cao luôn đặt trọng tâm vào việc \"bình\" và \"phân tích\" tại sao chi tiết ấy đắt giá, thể hiện phẩm chất nào của nhân vật."
  },
  {
    "id": "L9_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học - Phân tích thơ và truyện ngắn",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách trích dẫn dẫn chứng văn học nào sau đây là chuẩn xác và tự nhiên nhất trong đoạn văn phân tích?",
    "options": [
      "Tự ý sửa lại lời thơ của tác giả cho dễ nhớ hơn",
      "Lồng ghép tự nhiên ý thơ, câu thơ trong dấu ngoặc kép gắn liền với lời bình sắc sảo của người viết",
      "Chỉ nói \"có một câu thơ rất hay\" mà không hề trích dẫn",
      "Chép liền toàn bộ cả bài thơ dài hàng chục câu vào giữa thân bài"
    ],
    "correctIndex": 1,
    "hint": "Trích đúng, trích gọn, trích trúng điểm sáng nghệ thuật.",
    "explanation": "Trích dẫn chính xác trong ngoặc kép rồi phân tích ngay các từ khóa nổi bật giúp lập luận chặt chẽ và giữ nhịp văn mượt mà."
  },
  {
    "id": "L9_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học - Phân tích thơ và truyện ngắn",
    "category": "application",
    "difficulty": "medium",
    "question": "Một nhận xét đúng về vai trò của \"so sánh, liên hệ mở rộng\" trong bài văn nghị luận văn học là:",
    "options": [
      "Làm loãng hoàn toàn trọng tâm bài viết vì dành phần lớn thời gian cho tác phẩm khác",
      "Bắt buộc phải liên hệ ít nhất mười tác phẩm nước ngoài trong một đoạn văn",
      "Thay thế hoàn toàn cho phần phân tích nội dung tác phẩm chính",
      "Giúp làm nổi bật nét độc đáo riêng của tác phẩm đang phân tích khi đặt cạnh các tác phẩm cùng đề tài hoặc cùng tác giả"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: liên hệ \"một nốt trầm xao xuyến\" (Thanh Hải) với ước nguyện của Viễn Phương trong \"Viếng lăng Bác\".",
    "explanation": "Liên hệ đúng mức và đúng hướng giúp nâng tầm chiều sâu cảm thụ, khẳng định bản lĩnh riêng của từng nhà văn, nhà thơ."
  },
  {
    "id": "L9_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học - Phân tích thơ và truyện ngắn",
    "category": "application",
    "difficulty": "hard",
    "question": "Khi nhận xét tổng thể phần nghệ thuật của một bài thơ trữ tình hiện đại (như \"Mùa xuân nho nhỏ\", \"Viếng lăng Bác\"), cần đánh giá đồng bộ những phương diện nào?",
    "options": [
      "Thể thơ, nhịp điệu, giọng điệu, hình ảnh giàu tính biểu tượng, từ ngữ chọn lọc và các biện pháp tu từ đặc sắc",
      "Chỉ đánh giá cỡ chữ và màu giấy trên đề thi",
      "Chỉ đếm số lần tác giả nhắc đến tên mình",
      "Chỉ đánh giá độ dày của quyển sách in bài thơ"
    ],
    "correctIndex": 0,
    "hint": "Tổng kết nghệ thuật ngắn gọn ở cuối thân bài trước khi chuyển sang kết bài.",
    "explanation": "Đánh giá nghệ thuật bao quát cả lớp âm thanh (nhịp, vần, giọng điệu) lẫn lớp hình ảnh - ngôn từ (biểu tượng, tu từ) giúp khép lại bài phân tích trọn vẹn."
  },
  {
    "id": "L9_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học - Phân tích thơ và truyện ngắn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm khác biệt quan trọng khi viết mở bài cho bài nghị luận phân tích tác phẩm so với đoạn văn ngắn cảm nhận một khổ thơ là gì?",
    "options": [
      "Bài văn không cần nêu tên tác phẩm hay tác giả",
      "Bài văn cần giới thiệu khái quát tác giả, tác phẩm, hoàn cảnh sáng tác (nếu quan trọng) và vấn đề nghị luận; còn đoạn văn có thể đi thẳng vào vấn đề ngay ở câu chủ đề",
      "Đoạn văn ngắn bắt buộc phải dài gấp ba lần bài văn hoàn chỉnh",
      "Cả hai đều cấm trích dẫn câu thơ gợi ý nào"
    ],
    "correctIndex": 1,
    "hint": "Phân biệt dung lượng và cấu trúc của \"bài văn\" (3 phần) với \"đoạn văn\" (1 đoạn).",
    "explanation": "Đảm bảo đúng yêu cầu hình thức (bài văn vs đoạn văn) và độ dài theo đề bài là tiêu chí tiên quyết khi chấm thi vào lớp 10."
  },
  {
    "id": "L9_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận văn học - Phân tích thơ và truyện ngắn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu văn nào thể hiện đúng chất \"văn nghị luận văn học\" giàu cảm xúc và sắc bén khi bàn về bài thơ \"Đồng chí\"?",
    "options": [
      "Chỉ bằng bút pháp tả thực mộc mạc mà tinh tế, Chính Hữu đã tạc nên tượng đài bất hủ về người lính chống Pháp – những con người bình dị mà tỏa sáng trong tình đồng chí keo sơn",
      "Em rất thích bài thơ này vì nó ngắn, dễ học thuộc lòng trước khi đi kiểm tra",
      "Nếu hai anh lính có áo mới thì có lẽ trời mùa đông sẽ ấm hơn nhiều",
      "Bài thơ Đồng chí do Chính Hữu viết năm 1948, có hai mươi dòng và nói về hai anh bộ đội rất nghèo"
    ],
    "correctIndex": 0,
    "hint": "Kết hợp nhận xét khái quát có hình ảnh với đánh giá đúng giá trị nghệ thuật và tư tưởng.",
    "explanation": "Câu văn chọn lọc từ ngữ giàu sức biểu cảm (\"tạc nên tượng đài bất hủ\", \"bút pháp tả thực mộc mạc mà tinh tế\"), nâng tầm cảm nhận văn chương vượt lên lối kể thông thường."
  },
  {
    "id": "L9_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Lập luận, dẫn chứng và liên kết trong văn nghị luận",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thao tác lập luận nào nhằm làm rõ bản chất, ý nghĩa của một khái niệm, vấn đề hoặc câu nói trước khi đi vào bàn luận sâu?",
    "options": [
      "So sánh",
      "Giải thích",
      "Chứng minh",
      "Bác bỏ"
    ],
    "correctIndex": 1,
    "hint": "Trả lời cho câu hỏi: \"Đó là gì?\", \"Hiểu như thế nào?\".",
    "explanation": "Giải thích là bước nền tảng giúp người viết và người đọc hiểu thống nhất nội hàm vấn đề (giải thích nghĩa đen, nghĩa bóng, ý nghĩa cả câu)."
  },
  {
    "id": "L9_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Lập luận, dẫn chứng và liên kết trong văn nghị luận",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thao tác lập luận dùng những sự thật, số liệu, tấm gương thực tế đáng tin cậy để khẳng định tính đúng đắn của luận điểm được gọi là:",
    "options": [
      "Chứng minh",
      "Giải thích",
      "Phân tích",
      "Bác bỏ"
    ],
    "correctIndex": 0,
    "hint": "Trả lời cho câu hỏi: \"Có thật như vậy không? Bằng chứng đâu?\".",
    "explanation": "Chứng minh là đưa ra bằng chứng xác thực (thực tế đời sống hoặc trích dẫn tác phẩm) làm chỗ dựa vững chắc cho lí lẽ."
  },
  {
    "id": "L9_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Lập luận, dẫn chứng và liên kết trong văn nghị luận",
    "category": "theory",
    "difficulty": "medium",
    "question": "Khi người viết dùng lí lẽ và bằng chứng để chỉ ra cái sai lệch, thiếu căn cứ của một quan điểm trái ngược, họ đang sử dụng thao tác lập luận nào?",
    "options": [
      "Miêu tả",
      "Bác bỏ",
      "Giải thích",
      "Chứng minh"
    ],
    "correctIndex": 1,
    "hint": "Thường đi kèm các cụm từ như \"Tuy nhiên, thật sai lầm khi cho rằng...\", \"Quan điểm ấy chưa đầy đủ vì...\".",
    "explanation": "Bác bỏ giúp tăng tính phản biện, bảo vệ vững chắc luận điểm đúng đắn trước những ngộ nhận phổ biến."
  },
  {
    "id": "L9_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Lập luận, dẫn chứng và liên kết trong văn nghị luận",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn văn sau liên kết với nhau bằng phép liên kết nào là chủ yếu? \"Con người muốn trưởng thành phải biết vượt qua thử thách. Những thử thách ấy giúp ta rèn luyện bản lĩnh và khám phá giới hạn của bản thân.\"",
    "options": [
      "Phép trái nghĩa giữa \"trưởng thành\" và \"bản lĩnh\"",
      "Phép lặp từ ngữ (\"thử thách\") kết hợp phép thế (\"Những thử thách ấy\")",
      "Phép đồng nghĩa giữa \"con người\" và \"giới hạn\"",
      "Phép nối bằng quan hệ từ \"mặc dù\""
    ],
    "correctIndex": 1,
    "hint": "Chú ý cụm từ \"Những thử thách ấy\" ở đầu câu 2.",
    "explanation": "Cụm \"Những thử thách ấy\" vừa lặp lại danh từ \"thử thách\" vừa dùng chỉ từ \"ấy\" để quy chiếu chặt chẽ về câu 1, bảo đảm mạch lạc."
  },
  {
    "id": "L9_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Lập luận, dẫn chứng và liên kết trong văn nghị luận",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong hai câu: \"Đọc sách mở rộng tri thức cho con người. Hơn nữa, nó còn bồi dưỡng tâm hồn ta trở nên sâu sắc và nhân hậu hơn.\", từ \"Hơn nữa\" thực hiện phép liên kết nào?",
    "options": [
      "Phép lặp từ ngữ",
      "Phép thế đại từ",
      "Phép trái nghĩa",
      "Phép nối (bổ sung, phát triển thêm ý mới cùng chiều)"
    ],
    "correctIndex": 3,
    "hint": "Chú ý vị trí đầu câu 2 nối tiếp với câu 1.",
    "explanation": "Từ \"Hơn nữa\" là từ nối biểu thị quan hệ bổ sung tăng tiến, kết hợp cùng phép thế (\"nó\" thay cho \"đọc sách\") tạo sự gắn kết tự nhiên."
  },
  {
    "id": "L9_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Lập luận, dẫn chứng và liên kết trong văn nghị luận",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự khác nhau cơ bản giữa phép liên kết \"liên kết nội dung\" và \"liên kết hình thức\" trong đoạn văn nghị luận là gì?",
    "options": [
      "Liên kết nội dung là viết chữ in đậm; liên kết hình thức là vẽ thêm khung viền",
      "Liên kết nội dung thể hiện ở sự thống nhất chủ đề và trình tự ý logic; liên kết hình thức thể hiện qua các phương tiện ngôn ngữ (lặp, thế, nối, đồng nghĩa/trái nghĩa/liên tưởng)",
      "Hai loại liên kết này hoàn toàn loại trừ nhau, không thể cùng tồn tại",
      "Liên kết hình thức không hề ảnh hưởng tới sự mạch lạc của đoạn văn"
    ],
    "correctIndex": 1,
    "hint": "Một đoạn văn chuẩn phải chặt chẽ cả về tư duy lẫn phương tiện nối kết.",
    "explanation": "Liên kết nội dung (chủ đề, logic) là \"linh hồn\", còn liên kết hình thức (từ ngữ lặp, thế, nối...) là \"sợi chỉ\" hiển hiện giúp các câu gắn bó."
  },
  {
    "id": "L9_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Lập luận, dẫn chứng và liên kết trong văn nghị luận",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn văn có câu chủ đề nằm ở ĐẦU đoạn, các câu sau lần lượt triển khai, làm rõ câu chủ đề được tổ chức theo mô hình nào?",
    "options": [
      "Đoạn văn quy nạp",
      "Đoạn văn song song (song hành)",
      "Đoạn văn móc xích",
      "Đoạn văn diễn dịch"
    ],
    "correctIndex": 3,
    "hint": "Đi từ cái khái quát đến cái cụ thể.",
    "explanation": "Mô hình diễn dịch (câu chủ đề ở đầu) giúp người đọc nắm ngay luận điểm chính ngay từ câu đầu tiên, rất phổ biến trong viết đoạn NLXH."
  },
  {
    "id": "L9_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Lập luận, dẫn chứng và liên kết trong văn nghị luận",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn văn nêu hàng loạt lí lẽ và dẫn chứng cụ thể trước, sau đó chốt lại bằng câu chủ đề khái quát ở CUỐI đoạn được tổ chức theo mô hình nào?",
    "options": [
      "Đoạn văn quy nạp",
      "Đoạn văn diễn dịch",
      "Đoạn văn song song",
      "Đoạn văn tổng - phân - hợp"
    ],
    "correctIndex": 0,
    "hint": "Đi từ các biểu hiện riêng lẻ quy tụ về kết luận chung.",
    "explanation": "Mô hình quy nạp tạo ấn tượng mạnh ở câu kết, thích hợp khi muốn thuyết phục dần người đọc trước khi đưa ra lời khẳng định."
  },
  {
    "id": "L9_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Lập luận, dẫn chứng và liên kết trong văn nghị luận",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mô hình đoạn văn \"tổng - phân - hợp\" (phối hợp) được cấu tạo như thế nào và có ưu điểm gì?",
    "options": [
      "Không chứa bất kì dẫn chứng nào trong toàn bộ đoạn văn",
      "Có câu mở đoạn nêu luận điểm khái quát, phần giữa phân tích lí lẽ - bằng chứng cụ thể, câu kết đoạn nâng cao và khẳng định lại vấn đề; rất chặt chẽ và thuyết phục",
      "Chỉ sử dụng toàn câu hỏi tu từ từ đầu đến cuối",
      "Gồm hai câu đầu và cuối giống hệt nhau từng chữ một"
    ],
    "correctIndex": 1,
    "hint": "Kết hợp ưu điểm của cả diễn dịch lẫn quy nạp.",
    "explanation": "Đoạn tổng - phân - hợp (còn gọi là phối hợp) giúp ý tứ trọn vẹn, đầu cuối hô ứng, đặc biệt được ưa chuộng trong bài thi đoạn văn nghị luận lớp 9 - 10."
  },
  {
    "id": "L9_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Lập luận, dẫn chứng và liên kết trong văn nghị luận",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đoạn văn nào sau đây mắc lỗi \"thiếu liên kết logic\" giữa các câu?",
    "options": [
      "Lòng kiên trì giúp con người vượt qua khó khăn. Nhờ bền bỉ rèn luyện, nhiều vận động viên đã phá kỉ lục thế giới. Vì thế, rèn tính kiên trì là điều rất cần thiết.",
      "Lòng kiên trì giúp con người vượt qua khó khăn. Nhiều loài chim di cư về phương Nam khi mùa đông tới. Vì vậy, chúng ta cần trồng thật nhiều hoa hồng.",
      "Tự học giúp học sinh chủ động chiếm lĩnh tri thức. Ngoài ra, thói quen ấy còn rèn luyện khả năng tư duy độc lập suốt đời.",
      "Ô nhiễm không khí đe dọa trực tiếp sức khỏe cộng đồng. Khói bụi từ xe cộ và nhà máy là nguyên nhân chủ yếu. Do đó, sử dụng phương tiện xanh là giải pháp cấp thiết."
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra xem các câu có cùng phục vụ một chủ đề và có quan hệ nhân quả hợp lí không.",
    "explanation": "Ở phương án sai, ba câu nhảy từ \"lòng kiên trì\" sang \"chim di cư\" rồi kết luận bằng \"trồng hoa hồng\" — hoàn toàn đứt gãy về cả chủ đề lẫn logic."
  },
  {
    "id": "L9_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn về đọc sách (Chu Quang Tiềm) & Tiếng nói của văn nghệ (Nguyễn Đình Thi)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác giả của văn bản nghị luận nổi tiếng \"Bàn về đọc sách\" là học giả nào?",
    "options": [
      "Đặng Thai Mai (nhà phê bình văn học Việt Nam)",
      "Nguyễn Đình Thi (nhà văn, nhà thơ Việt Nam)",
      "Chu Quang Tiềm (nhà mĩ học, lí luận văn học nổi tiếng của Trung Quốc)",
      "Lỗ Tấn (nhà văn hiện đại Trung Quốc)"
    ],
    "correctIndex": 2,
    "hint": "Bản dịch tiếng Việt do Trần Đình Sử thực hiện.",
    "explanation": "Chu Quang Tiềm viết \"Bàn về đọc sách\" với giọng văn tâm tình, giàu hình ảnh ví von sâu sắc về tầm quan trọng và phương pháp đọc sách."
  },
  {
    "id": "L9_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn về đọc sách (Chu Quang Tiềm) & Tiếng nói của văn nghệ (Nguyễn Đình Thi)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong \"Bàn về đọc sách\", Chu Quang Tiềm chỉ ra vì sao đọc sách lại cần thiết đối với sự tiến bộ của nhân loại?",
    "options": [
      "Vì đọc sách giúp con người không cần phải lao động sản xuất nữa",
      "Vì sách luôn thay thế hoàn toàn mọi trải nghiệm thực tế đời sống",
      "Vì sách là kho tàng quý báu cất giữ di sản tinh thần, kinh nghiệm và thành quả học vấn mà nhân loại đã tích lũy suốt hàng nghìn năm",
      "Vì sách chỉ là đồ vật trang trí cho phòng khách thêm sang trọng"
    ],
    "correctIndex": 2,
    "hint": "Muốn xuất phát từ đỉnh cao học vấn nhân loại thì phải dựa vào sách.",
    "explanation": "Sách là con đường ngắn nhất để mỗi thế hệ kế thừa tinh hoa của quá khứ làm điểm xuất phát cho những sáng tạo mới."
  },
  {
    "id": "L9_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn về đọc sách (Chu Quang Tiềm) & Tiếng nói của văn nghệ (Nguyễn Đình Thi)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai khó khăn, sai lầm phổ biến trong việc đọc sách mà Chu Quang Tiềm cảnh báo là gì?",
    "options": [
      "Sách quá ít nên không đủ giấy in; giá sách quá rẻ nên mọi người chê bai",
      "Người trẻ chỉ thích đọc sách khoa học; người già chỉ thích đọc truyện tranh",
      "Sách cổ điển viết bằng chữ quá lớn khó mang theo bên mình",
      "Sách nhiều khiến người đọc không chuyên sâu, dễ sa vào đọc lướt qua loa; sách nhiều cũng dễ khiến người đọc lạc hướng, mất thời gian vào sách vô bổ"
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu ví von: \"tham nhiều nhưng không thực chất\".",
    "explanation": "Chu Quang Tiềm phê phán lối đọc chạy theo số lượng (\"lướt qua như cưỡi ngựa xem hoa\") và khuyên phải biết chọn sách tinh túy để đọc kỹ, đọc sâu."
  },
  {
    "id": "L9_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn về đọc sách (Chu Quang Tiềm) & Tiếng nói của văn nghệ (Nguyễn Đình Thi)",
    "category": "application",
    "difficulty": "medium",
    "question": "Chu Quang Tiềm ví cách chọn sách không đúng giống như hình ảnh sinh động nào?",
    "options": [
      "Như người nông dân gặt lúa vào buổi sáng mùa thu",
      "Như chiếc thuyền thả neo ngủ yên giữa bến cảng vắng",
      "Như con chim bay trên trời tự do không cần phương hướng",
      "Như người làm bếp không biết chọn nguyên liệu hay người đánh trận không biết đánh vào điểm chốt, tốn công mà vô ích"
    ],
    "correctIndex": 3,
    "hint": "Nghệ thuật ví von, so sánh giàu sức thuyết phục của tác giả.",
    "explanation": "Các hình ảnh so sánh gần gũi giúp những lời bàn lí luận tưởng khô khan trở nên sinh động, dễ nhớ và đầy thuyết phục."
  },
  {
    "id": "L9_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn về đọc sách (Chu Quang Tiềm) & Tiếng nói của văn nghệ (Nguyễn Đình Thi)",
    "category": "application",
    "difficulty": "medium",
    "question": "Theo Chu Quang Tiềm, thế nào là phương pháp đọc sách hiệu quả nhất?",
    "options": [
      "Chọn sách có giá trị, đọc kỹ, đọc sâu, suy ngẫm nghiền ngẫm cho thấm nhuần và kết hợp hài hòa giữa đọc sâu chuyên môn với đọc rộng phổ thông",
      "Chỉ đọc phần tóm tắt bìa sau của mọi cuốn sách",
      "Cố gắng đọc thật nhanh thật nhiều cuốn mỗi ngày mà không cần nhớ nội dung",
      "Chỉ đọc duy nhất một cuốn sách suốt đời và không quan tâm lĩnh vực nào khác"
    ],
    "correctIndex": 0,
    "hint": "Phương châm \"quý hồ tinh, bất quý hồ đa\" (quý ở chất lượng, không quý ở số lượng).",
    "explanation": "Đọc ít mà chắc còn hơn đọc nhiều mà hời hợt; đồng thời cần kết hợp chiều sâu (chuyên môn) với chiều rộng (kiến thức nền tảng liên ngành)."
  },
  {
    "id": "L9_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn về đọc sách (Chu Quang Tiềm) & Tiếng nói của văn nghệ (Nguyễn Đình Thi)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Văn bản nghị luận \"Tiếng nói của văn nghệ\" (1948) do ai sáng tác?",
    "options": [
      "Hoài Thanh",
      "Xuân Diệu",
      "Nguyễn Đình Thi",
      "Chu Quang Tiềm"
    ],
    "correctIndex": 2,
    "hint": "Tác giả còn sáng tác bài thơ \"Đất nước\" và ca khúc \"Người Hà Nội\".",
    "explanation": "Nguyễn Đình Thi viết \"Tiếng nói của văn nghệ\" tại chiến khu Việt Bắc năm 1948, lí giải sâu sắc nội dung phản ánh và sức cảm hóa kỳ diệu của nghệ thuật."
  },
  {
    "id": "L9_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn về đọc sách (Chu Quang Tiềm) & Tiếng nói của văn nghệ (Nguyễn Đình Thi)",
    "category": "application",
    "difficulty": "medium",
    "question": "Theo Nguyễn Đình Thi trong \"Tiếng nói của văn nghệ\", nội dung phản ánh của tác phẩm nghệ thuật khác với khoa học ở điểm nào?",
    "options": [
      "Văn nghệ không chỉ chép lại sự thực khách quan mà chứa đựng tư tưởng, tình cảm, cách nhìn và rung động sâu xa của người nghệ sĩ gửi tới đời sống",
      "Văn nghệ chỉ ghi chép các công thức hóa học và định lí toán học",
      "Văn nghệ chỉ nhằm thống kê chính xác dân số các vùng miền",
      "Văn nghệ hoàn toàn tách rời khỏi đời sống thực tế của con người"
    ],
    "correctIndex": 0,
    "hint": "Tác phẩm nghệ thuật luôn in đậm dấu ấn \"lời gửi\" chủ quan của nghệ sĩ.",
    "explanation": "Một câu thơ hay một bức tranh không chỉ tả sự vật mà còn là \"tư tưởng\" và \"tình cảm\" sống động khiến trái tim người đọc cùng rung động."
  },
  {
    "id": "L9_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn về đọc sách (Chu Quang Tiềm) & Tiếng nói của văn nghệ (Nguyễn Đình Thi)",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu nhận định: \"Nghệ thuật không đứng ngoài trỏ vẽ cho ta đường đi, nghệ thuật vào đốt lửa trong lòng chúng ta\" khẳng định sức mạnh gì của văn nghệ?",
    "options": [
      "Văn nghệ hoàn toàn không có khả năng giáo dục hay định hướng con người",
      "Người đọc nghệ thuật chỉ nên tập trung vào kỹ thuật in ấn sách",
      "Tác phẩm nghệ thuật thường gây ra những cuộc tranh cãi nguy hiểm",
      "Văn nghệ không áp đặt lí lẽ khô khan mà tác động tự nhiên, sâu xa qua cảm xúc, khơi dậy sức sống, tình yêu và lí tưởng đẹp trong tâm hồn con người"
    ],
    "correctIndex": 3,
    "hint": "Chú ý hình ảnh ẩn dụ đầy sức gợi: \"đốt lửa trong lòng chúng ta\".",
    "explanation": "Bằng con đường thẩm mĩ và cảm xúc, văn nghệ tự thanh lọc tâm hồn, biến sự nhận thức thành khát vọng hành động tự giác."
  },
  {
    "id": "L9_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn về đọc sách (Chu Quang Tiềm) & Tiếng nói của văn nghệ (Nguyễn Đình Thi)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm chung về nghệ thuật lập luận giữa \"Bàn về đọc sách\" và \"Tiếng nói của văn nghệ\" là gì?",
    "options": [
      "Cả hai đều chỉ đưa ra câu hỏi mà không trả lời vấn đề nào",
      "Cả hai đều viết theo thể thơ lục bát gieo vần liên tiếp",
      "Cả hai đều sử dụng nhiều công thức vật lí để chứng minh",
      "Cả hai đều có bố cục chặt chẽ, lí lẽ sắc sảo, dẫn chứng tiêu biểu và giàu hình ảnh ví von sinh động khiến lí luận trở nên gần gũi, dễ thấm"
    ],
    "correctIndex": 3,
    "hint": "Đặc sắc văn nghị luận giàu chất văn chương.",
    "explanation": "Cả Chu Quang Tiềm và Nguyễn Đình Thi đều khéo léo dung hòa tính logic khoa học với ngôn ngữ giàu hình ảnh, tạo sức thuyết phục bền lâu."
  },
  {
    "id": "L9_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn về đọc sách (Chu Quang Tiềm) & Tiếng nói của văn nghệ (Nguyễn Đình Thi)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyễn Đình Thi dẫn chứng câu ca dao \"Hỡi cô tát nước bên đàng / Sao cô múc ánh trăng vàng đổ đi\" trong \"Tiếng nói của văn nghệ\" để chứng minh điều gì?",
    "options": [
      "Khuyên con người nên bỏ việc đồng áng để ngắm trăng",
      "Nghệ thuật làm cho hiện thực lao động vất vả đời thường bừng sáng vẻ đẹp thơ mộng, đánh thức tình yêu cuộc sống trong lòng người đọc",
      "Chứng minh người nông dân xưa thường làm ruộng vào ban đêm",
      "Chỉ ra sai sót kĩ thuật khi múc nước bằng gàu sòng"
    ],
    "correctIndex": 1,
    "hint": "Sự kì diệu của \"ánh sáng\" nghệ thuật chiếu vào hiện thực bình dị.",
    "explanation": "Chỉ một hình ảnh \"múc ánh trăng vàng đổ đi\" đã nâng công việc nặng nhọc lên tầm vẻ đẹp lãng mạn, cho thấy sức sáng tạo và cảm hóa diệu kỳ của văn nghệ."
  },
  {
    "id": "L9_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin & văn bản đa phương thức (GDPT 2018)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mục đích chính của văn bản thông tin trong đời sống và học tập là gì?",
    "options": [
      "Cung cấp thông tin chính xác, khách quan, đáng tin cậy về sự vật, hiện tượng, sự kiện hoặc quy trình tự nhiên - xã hội",
      "Thể hiện tâm trạng buồn vui chủ quan qua hình ảnh ước lệ tượng trưng",
      "Tạo tiếng cười châm biếm bằng phép nói quá và chơi chữ",
      "Xây dựng xung đột kịch tính giữa nhân vật chính diện và phản diện"
    ],
    "correctIndex": 0,
    "hint": "Đặc trưng cốt lõi của kiểu văn bản thông tin.",
    "explanation": "Văn bản thông tin hướng đến truyền đạt tri thức xác thực giúp người đọc hiểu đúng về thế giới xung quanh."
  },
  {
    "id": "L9_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin & văn bản đa phương thức (GDPT 2018)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thế nào là \"văn bản đa phương thức\" trong chương trình Ngữ văn 9 GDPT 2018?",
    "options": [
      "Văn bản chỉ gồm toàn số liệu toán học không có tiêu đề",
      "Văn bản chỉ viết bằng chữ Hán và chữ Nôm cổ",
      "Văn bản kết hợp phương tiện ngôn ngữ (chữ viết) với các phương tiện phi ngôn ngữ (hình ảnh, biểu đồ, bảng số liệu, sơ đồ, màu sắc, kiểu chữ)",
      "Văn bản bắt buộc phải đọc thành tiếng trên sân khấu kịch"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ: infographic, áp phích tuyên truyền, bài báo điện tử có ảnh và biểu đồ.",
    "explanation": "Sự phối hợp đa phương tiện giúp truyền tải thông tin nhanh gọn, trực quan, dễ ghi nhớ và hấp dẫn hơn."
  },
  {
    "id": "L9_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin & văn bản đa phương thức (GDPT 2018)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong một bài báo khoa học hoặc bản tin, phần \"sa-pô\" (sapo) đặt ngay dưới nhan đề có vai trò gì?",
    "options": [
      "Liệt kê toàn bộ danh sách tài liệu tham khảo của tác giả",
      "Thay thế hoàn toàn cho các đề mục ở phần thân bài",
      "Ghi chú ngày giờ người đọc tải trang web về máy",
      "Tóm lược ý cốt lõi nhất, thu hút sự chú ý và dẫn dắt người đọc đi vào nội dung chi tiết"
    ],
    "correctIndex": 3,
    "hint": "Thường là đoạn ngắn 2 - 4 dòng in đậm nằm dưới tiêu đề.",
    "explanation": "Sapo giúp người đọc nắm nhanh thông điệp trọng tâm chỉ trong vài giây trước khi đọc sâu từng phần."
  },
  {
    "id": "L9_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin & văn bản đa phương thức (GDPT 2018)",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao văn bản thông tin thường chia nội dung thành các đề mục rõ ràng (in đậm, đánh số)?",
    "options": [
      "Để gây bất ngờ hồi hộp giống kết thúc truyện trinh thám",
      "Vì người viết không biết cách liên kết các đoạn văn",
      "Để tăng số trang giấy giúp bài viết trông dài hơn",
      "Giúp bố cục mạch lạc, phân tách từng khía cạnh thông tin để người đọc dễ theo dõi, tìm kiếm nhanh nội dung cần thiết"
    ],
    "correctIndex": 3,
    "hint": "Hỗ trợ chiến lược đọc lướt và đọc quét thông tin hiệu quả.",
    "explanation": "Hệ thống đề mục phản ánh rõ cấu trúc logic của bài viết, giúp người đọc định vị ngay từng ý chính."
  },
  {
    "id": "L9_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin & văn bản đa phương thức (GDPT 2018)",
    "category": "application",
    "difficulty": "medium",
    "question": "Các cách triển khai thông tin phổ biến nhất trong văn bản thông tin là:",
    "options": [
      "Theo trật tự thời gian, quan hệ nhân quả, mức độ quan trọng hoặc phân loại đối tượng",
      "Theo diễn biến ghen tuông của nhân vật trong gia đình",
      "Theo vần bằng, vần trắc của cặp câu lục bát",
      "Theo nhịp điệu nhanh chậm của bài hát ru con"
    ],
    "correctIndex": 0,
    "hint": "Chọn cách trình bày tùy vào đặc điểm của đối tượng thông tin.",
    "explanation": "Ví dụ: giới thiệu di tích lịch sử thường đi theo trình tự thời gian hoặc không gian; giải thích biến đổi khí hậu thường dùng quan hệ nhân quả."
  },
  {
    "id": "L9_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin & văn bản đa phương thức (GDPT 2018)",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đọc một bài viết thông tin trên Internet, chi tiết nào giúp em kiểm chứng mức độ ĐÁNG TIN CẬY của văn bản?",
    "options": [
      "Nguồn trích dẫn số liệu rõ ràng, cơ quan/tác giả uy tín, ngày cập nhật cụ thể và số liệu có thể đối chiếu kiểm chứng",
      "Số lượng bình luận tranh cãi gay gắt bên dưới bài viết",
      "Tiêu đề giật gân dùng thật nhiều dấu chấm than và chữ in hoa",
      "Hình ảnh minh họa được chỉnh sửa màu sắc rực rỡ bất thường"
    ],
    "correctIndex": 0,
    "hint": "Kỹ năng đọc hiểu thông tin số thiết yếu cho học sinh hiện đại.",
    "explanation": "Thói quen kiểm tra nguồn gốc, tác giả và chứng cứ khoa học giúp tránh tin giả và tiếp nhận tri thức chuẩn xác."
  },
  {
    "id": "L9_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin & văn bản đa phương thức (GDPT 2018)",
    "category": "application",
    "difficulty": "medium",
    "question": "Chức năng chính của \"chú thích ảnh\" (caption) đi kèm hình ảnh hoặc biểu đồ trong văn bản đa phương thức là gì?",
    "options": [
      "Phủ nhận nội dung đã nêu ở phần chữ viết",
      "Lặp lại nguyên văn nhan đề bài báo ba lần liên tiếp",
      "Giải thích ngắn gọn nội dung hình ảnh, thời gian, địa điểm hoặc nguồn cung cấp giúp người đọc hiểu đúng mối liên hệ giữa hình ảnh và bài viết",
      "Kể lại toàn bộ tiểu sử người chụp ảnh từ thời thơ ấu"
    ],
    "correctIndex": 2,
    "hint": "Gắn kết chặt chẽ giữa kênh hình và kênh chữ.",
    "explanation": "Chú thích ảnh cung cấp ngữ cảnh chính xác để người đọc giải mã đúng thông điệp mà bức ảnh/biểu đồ truyền tải."
  },
  {
    "id": "L9_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin & văn bản đa phương thức (GDPT 2018)",
    "category": "application",
    "difficulty": "hard",
    "question": "Vì sao một biểu đồ cột hoặc biểu đồ đường lại thường được ưu tiên khi trình bày sự thay đổi lượng rác thải nhựa qua các năm?",
    "options": [
      "Vì biểu đồ giúp giấu đi các số liệu không đẹp mắt",
      "Vì biểu đồ không cần đơn vị đo lường vẫn hiểu chính xác",
      "Vì biểu đồ giúp người đọc trực quan hóa ngay xu hướng tăng - giảm và so sánh nhanh chênh lệch giữa các mốc thời gian",
      "Vì văn bản thông tin cấm hoàn toàn việc viết các con số trong đoạn văn"
    ],
    "correctIndex": 2,
    "hint": "Chú ý ưu điểm thị giác của dữ liệu định lượng.",
    "explanation": "Thay vì đọc một đoạn dài toàn số liệu rời rạc, biểu đồ cho phép não bộ nhận diện ngay quy luật biến động chỉ qua một cái nhìn."
  },
  {
    "id": "L9_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin & văn bản đa phương thức (GDPT 2018)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong phần đọc hiểu một văn bản thông tin (như văn bản về một danh lam thắng cảnh hoặc di sản thiên nhiên), việc kết hợp yếu tố miêu tả nhẹ nhàng mang lại hiệu quả gì?",
    "options": [
      "Khuyến khích người đọc không cần tin vào thông tin địa lí",
      "Làm mất hết giá trị khoa học của các số liệu đã nêu",
      "Giúp đối tượng hiện lên sinh động, hấp dẫn hơn với người đọc mà vẫn đảm bảo tính chính xác, khách quan của thông tin cốt lõi",
      "Biến văn bản thành một bài thơ trữ tình hoàn toàn hư cấu"
    ],
    "correctIndex": 2,
    "hint": "Yếu tố miêu tả đóng vai trò bổ trợ thẩm mĩ cho thông tin.",
    "explanation": "Các văn bản thuyết minh di tích, cảnh quan (như Vịnh Hạ Long, Phong Nha - Kẻ Bàng) thường phối hợp số liệu chuẩn xác với nét tả sinh động để tăng sức lôi cuốn."
  },
  {
    "id": "L9_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin & văn bản đa phương thức (GDPT 2018)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm khác biệt rõ rệt về ngôn ngữ của văn bản thông tin so với ngôn ngữ văn bản văn học (thơ, truyện) là gì?",
    "options": [
      "Thường xuyên đảo ngược trật tự câu để tạo nhạc điệu thơ ca",
      "Rõ ràng, chính xác, đơn nghĩa, giàu thuật ngữ chuyên môn khi cần; ít sử dụng ẩn dụ, đa nghĩa hay biểu cảm chủ quan",
      "Dùng dày đặc từ cảm thán \"ôi\", \"chao ôi\", \"thương thay\"",
      "Giàu tính đa nghĩa, hàm ẩn, mơ hồ để mỗi người hiểu một kiểu trái ngược"
    ],
    "correctIndex": 1,
    "hint": "Chú ý yêu cầu \"tính chính xác\" và \"trung lập\" trong truyền đạt thông tin.",
    "explanation": "Ngôn ngữ đơn nghĩa, tường minh ngăn chặn hiểu sai số liệu và sự kiện — khác với ngôn ngữ giàu tính gợi mở, đa nghĩa của văn học."
  },
  {
    "id": "L9_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Kiểm tra Giữa kì II: Thơ Kháng Chiến, Kịch & Văn Nghị Luận",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cặp tác giả – tác phẩm nào dưới đây được ghép ĐÚNG theo chương trình Chặng 3?",
    "options": [
      "Nguyễn Đình Thi – \"Sang thu\"; Lưu Quang Vũ – \"Ánh trăng\"",
      "Y Phương – \"Bàn về đọc sách\"; Chu Quang Tiềm – \"Nói với con\"",
      "Nguyễn Huy Tưởng – \"Mùa xuân nho nhỏ\"; Hữu Thỉnh – \"Hồn Trương Ba, da hàng thịt\"",
      "Hữu Thỉnh – \"Sang thu\"; Nguyễn Khoa Điềm – \"Khúc hát ru những em bé lớn trên lưng mẹ\""
    ],
    "correctIndex": 3,
    "hint": "Rà soát lại tên tác giả và tác phẩm tuần 19 đến tuần 25.",
    "explanation": "Hữu Thỉnh là tác giả \"Sang thu\" (1977), Nguyễn Khoa Điềm là tác giả \"Khúc hát ru những em bé lớn trên lưng mẹ\" (1971)."
  },
  {
    "id": "L9_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Kiểm tra Giữa kì II: Thơ Kháng Chiến, Kịch & Văn Nghị Luận",
    "category": "exam",
    "difficulty": "easy",
    "question": "Yếu tố nào sau đây KHÔNG phải là đặc trưng cơ bản của thể loại kịch?",
    "options": [
      "Lời thoại (đối thoại, độc thoại, bàng thoại)",
      "Chỉ dẫn sân khấu về bối cảnh, cử chỉ, giọng điệu",
      "Xung đột kịch thúc đẩy hành động nhân vật",
      "Người kể chuyện toàn tri tường thuật toàn bộ tâm trạng ẩn kín bằng nhiều trang miêu tả"
    ],
    "correctIndex": 3,
    "hint": "Kịch thể hiện câu chuyện chủ yếu trực tiếp trên sân khấu không qua người kể chuyện.",
    "explanation": "Trong kịch, mọi thông tin và tâm lí đều phải bộc lộ qua lời thoại, hành động và chỉ dẫn sân khấu."
  },
  {
    "id": "L9_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Kiểm tra Giữa kì II: Thơ Kháng Chiến, Kịch & Văn Nghị Luận",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điểm tương đồng giữa hình ảnh \"Sấm cũng bớt bất ngờ / Trên hàng cây đứng tuổi\" (Sang thu) và \"Con ơi tuy thô sơ da thịt / Lên đường / Không bao giờ nhỏ bé được\" (Nói với con) là gì?",
    "options": [
      "Cả hai đều chỉ miêu tả thời tiết mùa thu ở miền Bắc",
      "Cả hai đều là lời kể chuyện về chuyến du lịch vùng núi",
      "Cả hai đều mang chiều sâu triết lí về bản lĩnh vững vàng, trưởng thành của con người trước thử thách cuộc đời",
      "Cả hai đều thể hiện nỗi sợ hãi trước thiên nhiên dữ dội"
    ],
    "correctIndex": 2,
    "hint": "Khám phá lớp nghĩa ẩn dụ nhân sinh ở phần kết hai bài thơ.",
    "explanation": "Hai thi nhân ở hai phong cách khác nhau đều gửi gắm bài học sâu sắc về sức mạnh nội tâm và sự kiêu hãnh trưởng thành."
  },
  {
    "id": "L9_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Kiểm tra Giữa kì II: Thơ Kháng Chiến, Kịch & Văn Nghị Luận",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong bài \"Khúc hát ru những em bé lớn trên lưng mẹ\", câu \"Mặt trời của mẹ, em nằm trên lưng\" thể hiện nghệ thuật nào?",
    "options": [
      "Ẩn dụ đặc sắc nhằm tôn vinh vai trò thiêng liêng của đứa con đối với người mẹ",
      "Chơi chữ đồng âm giữa từ \"mẹ\" và từ \"em\"",
      "So sánh trực tiếp dùng từ \"như\" giữa em bé và bầu trời",
      "Nói giảm nói tránh nhằm che giấu nỗi vất vả"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu với câu trước: \"Mặt trời của bắp thì nằm trên đồi\".",
    "explanation": "Cũng như mặt trời nuôi dưỡng sự sống thiên nhiên, em bé là nguồn sáng nuôi dưỡng tình yêu và nghị lực của mẹ."
  },
  {
    "id": "L9_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Kiểm tra Giữa kì II: Thơ Kháng Chiến, Kịch & Văn Nghị Luận",
    "category": "exam",
    "difficulty": "medium",
    "question": "Xác định thao tác lập luận chủ đạo trong đoạn văn sau: \"Lòng khoan dung là sự rộng lượng, biết cảm thông và tha thứ cho lỗi lầm của người khác khi họ biết hối cải. Nó không đồng nghĩa với sự dung túng cái ác hay dễ dãi bỏ qua nguyên tắc.\"",
    "options": [
      "Thao tác miêu tả chân dung một nhân vật cụ thể",
      "Thao tác kể chuyện theo trình tự thời gian",
      "Thao tác giải thích (nêu rõ nội hàm đúng và phân biệt ranh giới khái niệm)",
      "Thao tác chứng minh bằng số liệu thống kê thực tế"
    ],
    "correctIndex": 2,
    "hint": "Đoạn văn trả lời câu hỏi: \"Lòng khoan dung là gì và không phải là gì?\".",
    "explanation": "Cách định nghĩa trực tiếp kết hợp phân biệt phản diện (\"không đồng nghĩa với...\") là kĩ thuật giải thích chuẩn xác, sắc bén."
  },
  {
    "id": "L9_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Kiểm tra Giữa kì II: Thơ Kháng Chiến, Kịch & Văn Nghị Luận",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đọc đoạn trích: \"Đọc sách vốn có ích riêng cho mình, đọc nhiều không thể coi là vinh dự, đọc ít cũng không phải là xấu hổ. Đọc ít mà đọc kỹ, thì sẽ tập thành nếp suy nghĩ sâu xa, trầm tĩnh tích lũy...\" (Chu Quang Tiềm). Phép liên kết nào nổi bật giữa hai câu văn?",
    "options": [
      "Phép thế bằng đại từ \"họ\"",
      "Không có bất kì liên kết nào giữa hai câu",
      "Phép nối bằng từ \"tuy nhiên\" ở đầu câu 2",
      "Phép lặp từ ngữ (\"đọc ít\") kết hợp phép đối lập ý (\"đọc nhiều - đọc ít\") tạo nhịp lập luận chặt chẽ"
    ],
    "correctIndex": 3,
    "hint": "Quan sát cụm từ được nhắc lại trực tiếp từ câu 1 sang câu 2.",
    "explanation": "Cụm từ \"đọc ít\" nối liền mạch hai câu văn, chuyển từ nhận định quan niệm sang khẳng định hiệu quả thực tiễn của cách đọc sâu."
  },
  {
    "id": "L9_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Kiểm tra Giữa kì II: Thơ Kháng Chiến, Kịch & Văn Nghị Luận",
    "category": "exam",
    "difficulty": "medium",
    "question": "Theo \"Tiếng nói của văn nghệ\", điều gì làm nên sức sống lâu bền của một tác phẩm văn học trong lòng nhiều thế hệ?",
    "options": [
      "Sự khen ngợi quảng cáo rầm rộ trong một tuần đầu ra mắt",
      "Khả năng chạm đến chiều sâu tư tưởng, tình cảm phổ quát và khơi dậy những rung động nhân bản đẹp đẽ trong mỗi con người",
      "Số lượng trang sách in ra càng dày càng tốt",
      "Việc tác giả chỉ sử dụng thuật ngữ khoa học khó hiểu"
    ],
    "correctIndex": 1,
    "hint": "Nghệ thuật đi vào lòng người bằng \"tư tưởng\" và \"cảm xúc\" chân thật.",
    "explanation": "Một tác phẩm sống mãi nhờ giá trị tư tưởng - thẩm mĩ sâu sắc và khả năng đối thoại với tâm hồn con người qua mọi thời đại."
  },
  {
    "id": "L9_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Kiểm tra Giữa kì II: Thơ Kháng Chiến, Kịch & Văn Nghị Luận",
    "category": "exam",
    "difficulty": "hard",
    "question": "So sánh phương thức thuyết phục chính giữa văn bản nghị luận xã hội (\"Bàn về đọc sách\") và văn bản thông tin đa phương thức (infographic về tỉ lệ đọc sách tại Việt Nam), nhận định nào ĐÚNG?",
    "options": [
      "Văn bản thông tin không được phép sử dụng số liệu thống kê",
      "Cả hai hoàn toàn giống nhau vì đều không có nhan đề và đề mục",
      "Văn bản nghị luận chỉ gồm toàn hình ảnh không có câu văn",
      "Nghị luận thuyết phục bằng hệ thống luận điểm, lí lẽ và hình ảnh ví von; văn bản thông tin thuyết phục bằng số liệu khách quan, biểu đồ trực quan"
    ],
    "correctIndex": 3,
    "hint": "Đối chiếu mục đích và công cụ biểu đạt của hai kiểu văn bản.",
    "explanation": "Nhận diện rõ khác biệt về cách tạo sức thuyết phục giúp học sinh đọc hiểu và viết đúng thể loại trong các đề thi tổng hợp."
  },
  {
    "id": "L9_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Kiểm tra Giữa kì II: Thơ Kháng Chiến, Kịch & Văn Nghị Luận",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong bài kiểm tra đọc hiểu kịch bản, khi nhân vật nói \"Tôi hoàn toàn ủng hộ!\" nhưng chỉ dẫn sân khấu ghi \"(quay đi, giọng lạnh nhạt, tay siết chặt)\", người đọc cần rút ra kết luận gì?",
    "options": [
      "Chỉ dẫn sân khấu viết nhầm, người đọc cần bỏ qua chi tiết này",
      "Nhân vật đang tập thể dục buổi sáng giữa cuộc họp",
      "Nhân vật đang miễn cưỡng, bất mãn hoặc nói dối khác với cảm xúc thật bên trong",
      "Nhân vật đang vô cùng phấn khởi và chân thành đồng tình"
    ],
    "correctIndex": 2,
    "hint": "Chú ý sự tương phản đầy kịch tính giữa \"lời thoại\" và \"ngôn ngữ cơ thể\".",
    "explanation": "Trong kịch, sự mâu thuẫn giữa lời nói và hành động thường là tín hiệu vàng phơi bày tâm lí thật và xung đột ngầm."
  },
  {
    "id": "L9_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Kiểm tra Giữa kì II: Thơ Kháng Chiến, Kịch & Văn Nghị Luận",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi triển khai một đoạn văn nghị luận xã hội theo mô hình tổng - phân - hợp, câu cuối cùng cần đảm nhận nhiệm vụ gì?",
    "options": [
      "Giới thiệu một chủ đề mới hoàn toàn không liên quan tới câu mở đầu",
      "Trích dẫn nguyên văn toàn bộ đoạn văn từ đầu đến cuối",
      "Khái quát, khẳng định lại luận điểm chính ở mức độ sâu sắc hơn và có thể liên hệ mở ra bài học nhận thức, hành động",
      "Bỏ lửng ý bằng dấu ba chấm để người đọc tự nghĩ ra kết luận"
    ],
    "correctIndex": 2,
    "hint": "Giữ sự hô ứng chặt chẽ giữa câu đầu (tổng) và câu cuối (hợp).",
    "explanation": "Câu \"hợp\" nâng tầm tư tưởng cho toàn đoạn văn, tạo dấu ấn thuyết phục bền vững cho người chấm bài."
  },
  {
    "id": "L9_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & cách dùng từ nghệ thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Câu thơ nào sau đây sử dụng biện pháp tu từ HOÁN DỤ?",
    "options": [
      "\"Thuyền về có nhớ bến chăng / Bến thì một dạ khăng khăng đợi thuyền\" (Ca dao)",
      "\"Đất nước như vì sao / Cứ đi lên phía trước\" (Thanh Hải)",
      "\"Áo chàm đưa buổi phân li / Cầm tay nhau biết nói gì hôm nay\" (Tố Hữu)",
      "\"Người Cha mái tóc bạc / Đốt lửa cho anh nằm\" (Minh Huệ)"
    ],
    "correctIndex": 2,
    "hint": "Hoán dụ dựa trên quan hệ gần gũi, tương cận (trang phục chỉ người mặc).",
    "explanation": "\"Áo chàm\" (đặc điểm trang phục) dùng để chỉ người dân Việt Bắc — đó là hoán dụ dựa trên quan hệ dấu hiệu - sự vật; còn \"Người Cha\" và \"thuyền - bến\" là ẩn dụ, \"như vì sao\" là so sánh."
  },
  {
    "id": "L9_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & cách dùng từ nghệ thuật",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong hai câu thơ \"Bàn tay ta làm nên tất cả / Có sức người sỏi đá cũng thành cơm\" (Hoàng Trung Thông), hình ảnh \"bàn tay\" là biện pháp tu từ nào?",
    "options": [
      "Hoán dụ (lấy bộ phận chỉ toàn thể con người lao động)",
      "So sánh không ngang bằng",
      "Chơi chữ đồng âm",
      "Ẩn dụ dựa trên nét tương đồng về màu sắc"
    ],
    "correctIndex": 0,
    "hint": "Bàn tay là bộ phận của cơ thể dùng để chỉ con người lao động.",
    "explanation": "\"Bàn tay\" gọi thay cho con người có sức lao động sáng tạo theo quan hệ bộ phận – toàn thể."
  },
  {
    "id": "L9_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & cách dùng từ nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Cặp câu \"Thương nhau chia củ sắn lùi / Bát cơm sẻ nửa, chăn sui đắp cùng\" (Tố Hữu) kết hợp biện pháp nào để tô đậm nghĩa tình đồng bào Việt Bắc?",
    "options": [
      "Nói giảm nói tránh về một trận bão lớn",
      "Liệt kê kết hợp từ ngữ giàu tính sẻ chia, gợi cảnh khó khăn gian khổ nhưng thắm đượm tình đoàn kết",
      "Chơi chữ trái nghĩa để tạo tiếng cười",
      "Nói quá nhằm phóng đại sự giàu có của núi rừng"
    ],
    "correctIndex": 1,
    "hint": "Quan sát các hành động nối tiếp nhau: chia củ sắn, sẻ bát cơm, đắp chung chăn.",
    "explanation": "Phép liệt kê các chi tiết đời thường mộc mạc cho thấy tình quân dân gắn bó khăng khít trong từng bữa ăn, giấc ngủ."
  },
  {
    "id": "L9_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & cách dùng từ nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu thơ \"Bác đã đi rồi sao Bác ơi! / Mùa thu đang đẹp, nắng xanh trời\" (Tố Hữu) sử dụng biện pháp tu từ nào ở cụm từ \"đã đi rồi\"?",
    "options": [
      "Nói quá nhằm nhấn mạnh tốc độ di chuyển nhanh",
      "Phép điệp cấu trúc câu hỏi",
      "So sánh ngầm giữa Bác và mùa thu",
      "Nói giảm nói tránh nhằm giảm bớt cảm giác đau buồn, xót xa trước sự ra đi của Bác"
    ],
    "correctIndex": 3,
    "hint": "Thay thế từ \"mất/chết\" bằng cách diễn đạt nhẹ nhàng, thành kính.",
    "explanation": "\"Đi rồi\" là lối nói giảm nói tránh thể hiện sự kính trọng và giúp người đọc đỡ bàng hoàng trước tin buồn lớn."
  },
  {
    "id": "L9_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & cách dùng từ nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu thơ \"Còn trời còn nước còn non / Còn cô bán rượu anh còn say sưa\", biện pháp tu từ nào tạo nên nét hóm hỉnh, duyên dáng?",
    "options": [
      "Nhân hóa dòng nước biết uống rượu",
      "Nói giảm nói tránh nhằm che đi sự mệt mỏi",
      "Chơi chữ (khai thác đa nghĩa của từ \"say sưa\" – say rượu và say mê tình cảm) kết hợp điệp từ \"còn\"",
      "Hoán dụ lấy vật chứa chỉ vật bị chứa"
    ],
    "correctIndex": 2,
    "hint": "Chú ý hai nghĩa cùng bật lên ở từ \"say sưa\".",
    "explanation": "Lời ca dao khéo léo dùng hiện tượng đa nghĩa của \"say sưa\" cùng điệp từ \"còn\" để bày tỏ tình cảm dí dỏm, bền lâu."
  },
  {
    "id": "L9_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & cách dùng từ nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Xác định biện pháp tu từ trong câu văn: \"Mùa xuân, cây gạo gọi đến bao nhiêu là chim. Từ xa nhìn lại, cây gạo sừng sững như một tháp đèn khổng lồ.\" (Vũ Tú Nam).",
    "options": [
      "Liệt kê tăng tiến và câu hỏi tu từ",
      "Nhân hóa (\"cây gạo gọi\") và so sánh (\"sừng sững như một tháp đèn khổng lồ\")",
      "Hoán dụ và nói giảm nói tránh",
      "Điệp ngữ vòng và chơi chữ"
    ],
    "correctIndex": 1,
    "hint": "Tách hai câu để nhận diện từng biện pháp riêng biệt.",
    "explanation": "Nhân hóa khiến cây gạo sống động có tình cảm, còn so sánh giàu tạo hình giúp người đọc hình dung rõ sắc đỏ rực rỡ nổi bật của hoa gạo."
  },
  {
    "id": "L9_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & cách dùng từ nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm khác nhau cốt lõi để phân biệt ẨN DỤ và HOÁN DỤ là gì?",
    "options": [
      "Ẩn dụ bắt buộc có từ \"như\"; hoán dụ bắt buộc có từ \"là\"",
      "Ẩn dụ dựa trên quan hệ tương đồng (giống nhau về hình dáng, tính chất, phẩm chất); hoán dụ dựa trên quan hệ tương cận (gần gũi, gắn bó thực tế)",
      "Ẩn dụ chỉ dùng trong văn xuôi; hoán dụ chỉ dùng trong thơ lục bát",
      "Hoán dụ là so sánh hai sự vật hoàn toàn giống nhau về mọi mặt"
    ],
    "correctIndex": 1,
    "hint": "Tự hỏi: hai sự vật đó \"giống nhau\" hay \"liên quan gần gũi với nhau\"?",
    "explanation": "Nắm vững cơ chế chuyển nghĩa (tương đồng vs tương cận) là chìa khóa vàng để không bao giờ nhầm lẫn giữa ẩn dụ và hoán dụ trong đề thi."
  },
  {
    "id": "L9_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & cách dùng từ nghệ thuật",
    "category": "application",
    "difficulty": "hard",
    "question": "Trong câu thơ \"Còn gặp nhau thì hãy cứ vui / Chuyện đời như nước chảy hoa trôi\" (Chùa Hương), vì sao việc dùng thành ngữ \"nước chảy hoa trôi\" mang hiệu quả nghệ thuật cao?",
    "options": [
      "Diễn tả cụ thể cách trồng hoa ven bờ suối mùa thu",
      "Thể hiện sự chán ghét vẻ đẹp của thiên nhiên sông nước",
      "Nhấn mạnh sức mạnh tàn phá của lũ lụt miền núi",
      "Ngắn gọn, giàu hình ảnh gợi sự trôi chảy vô thường, ngắn ngủi của đời người, từ đó tôn lên giá trị khoảnh khắc hiện tại"
    ],
    "correctIndex": 3,
    "hint": "Ý nghĩa biểu trưng của thành ngữ dân gian.",
    "explanation": "Thành ngữ \"nước chảy hoa trôi\" hàm súc, giàu nhạc điệu, giúp ý thơ trở nên triết lí sâu sắc mà không dài dòng."
  },
  {
    "id": "L9_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & cách dùng từ nghệ thuật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu thơ \"Tôi muốn tắt nắng đi / Cho màu đừng nhạt mất / Tôi muốn buộc gió lại / Cho hương đừng bay đi\" (Xuân Diệu) sử dụng phép nghệ thuật nào để bộc lộ cái tôi tha thiết yêu đời?",
    "options": [
      "Điệp cấu trúc (\"Tôi muốn... / Cho... đừng...\") kết hợp nói quá, tưởng tượng táo bạo (\"tắt nắng\", \"buộc gió\")",
      "Nói giảm nói tránh nhằm che giấu nỗi sợ bóng tối",
      "Hoán dụ chỉ thời tiết mùa hè oi bức",
      "Chơi chữ đồng âm giữa \"nắng\" và \"gió\""
    ],
    "correctIndex": 0,
    "hint": "Hành động \"tắt nắng\", \"buộc gió\" vượt ra ngoài giới hạn tự nhiên thực tế.",
    "explanation": "Chính ước muốn phi thường ấy làm bừng lên khát vọng mãnh liệt muốn níu giữ trọn vẹn vẻ đẹp tươi trẻ của cuộc sống."
  },
  {
    "id": "L9_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & cách dùng từ nghệ thuật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong văn bản nghị luận, việc sử dụng phép lặp cấu trúc (điệp cú pháp) giữa các câu liên tiếp có tác dụng gì?",
    "options": [
      "Tạo nhịp điệu mạnh mẽ, hùng hồn, khắc sâu trọng tâm lập luận và tăng sức thuyết phục đối với người đọc",
      "Thể hiện người viết bị bí từ vựng nên phải lặp lại",
      "Giảm đi tính logic khoa học của bài nghị luận",
      "Làm câu văn rối rắm khó xác định chủ ngữ"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ: \"Muốn đi nhanh hãy đi một mình. Muốn đi xa hãy đi cùng nhau.\"",
    "explanation": "Điệp cú pháp là vũ khí tu từ lợi hại giúp câu văn sắc sảo, cân xứng, dễ thuộc và giàu ấn tượng."
  },
  {
    "id": "L9_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Điển tích, điển cố & từ Hán Việt",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điển tích, điển cố trong văn học là gì?",
    "options": [
      "Các thuật ngữ tin học mới xuất hiện trong thế kỉ XXI",
      "Những từ địa phương chỉ dùng riêng ở một làng quê miền Trung",
      "Những câu chuyện lịch sử, truyền thuyết, sự việc hoặc câu thơ văn cổ nổi tiếng được tác giả dẫn lại ngắn gọn nhằm gợi liên tưởng sâu sắc",
      "Các từ láy mô phỏng âm thanh tự nhiên của mưa gió"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ: \"quạt nồng ấp lạnh\", \"Triệu Tử phá vòng Đương Đang\", \"ba thu\".",
    "explanation": "Điển tích, điển cố có tính hàm súc cao, chỉ bằng vài chữ đã gọi mở cả một câu chuyện văn hóa, đạo lí lớn lao đằng sau."
  },
  {
    "id": "L9_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Điển tích, điển cố & từ Hán Việt",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong hai câu \"Truyện Kiều\": \"Xót người tựa cửa hôm mai / Quạt nồng ấp lạnh những ai đó giờ\", điển cố \"quạt nồng ấp lạnh\" ca ngợi đức tính nào?",
    "options": [
      "Lòng hiếu thảo, sự tận tâm phụng dưỡng cha mẹ (mùa hè quạt cho mát, mùa đông nằm trước sưởi ấm chăn cho cha mẹ)",
      "Tài năng nấu nướng khéo léo của người con gái",
      "Tình yêu đôi lứa thủy chung vượt thời gian",
      "Sự dũng cảm ra trận bảo vệ biên cương"
    ],
    "correctIndex": 0,
    "hint": "Gắn với tấm gương Hoàng Hương thời Đông Hán.",
    "explanation": "Điển cố này giúp Nguyễn Du cô đọng nỗi lo âu hiếu hạnh của Thúy Kiều khi xa cha mẹ chỉ trong bốn chữ đầy xúc động."
  },
  {
    "id": "L9_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Điển tích, điển cố & từ Hán Việt",
    "category": "application",
    "difficulty": "medium",
    "question": "Điển cố \"sâm thương\" trong câu \"Sâm thương chẳng vẹn chữ tòng / Tại ai há dám phụ lòng cố nhân\" hay \"ba thu\" trong \"Sầu đong càng lắc càng đầy / Ba thu dọn lại một ngày dài ghê\" có tác dụng chung gì?",
    "options": [
      "Thay thế hoàn toàn cho tất cả dấu câu trong bài thơ",
      "Biến câu thơ thành một bài báo tường thuật hiện đại",
      "Làm tăng tính hàm súc, cổ kính, gợi sức liên tưởng giàu cảm xúc chỉ bằng ít từ ngữ",
      "Giúp câu thơ dễ đọc hơn đối với trẻ mẫu giáo"
    ],
    "correctIndex": 2,
    "hint": "Gợi nhớ tích \"Nhất nhật bất kiến như tam thu hề\" (một ngày không gặp dài như ba mùa thu).",
    "explanation": "Dùng điển cố giúp câu thơ trung đại sâu lắng, vang vọng truyền thống văn hóa nghìn năm."
  },
  {
    "id": "L9_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Điển tích, điển cố & từ Hán Việt",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đọc một tác phẩm văn học trung đại có nhiều điển tích, điển cố, người đọc cần làm gì để hiểu đúng văn bản?",
    "options": [
      "Chỉ đọc nghĩa đen từng chữ tiếng Việt hiện đại tách rời",
      "Tra cứu phần chú thích, cước chú để nắm gốc tích câu chuyện cổ, sau đó đặt trở lại vào ngữ cảnh câu thơ để cảm nhận ý nghĩa biểu cảm",
      "Thay thế tất cả điển tích bằng từ tiếng Anh tương đương",
      "Bỏ qua hoàn toàn mọi cụm từ khó hiểu rồi đoán đại ý"
    ],
    "correctIndex": 1,
    "hint": "Thói quen đọc kĩ chú thích là chìa khóa đọc hiểu văn bản trung đại.",
    "explanation": "Hiểu nguồn gốc điển cố kết hợp soi chiếu ngữ cảnh giúp giải mã trọn vẹn tâm tư và tầng nghĩa ẩn dụ của tác giả xưa."
  },
  {
    "id": "L9_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Điển tích, điển cố & từ Hán Việt",
    "category": "theory",
    "difficulty": "easy",
    "question": "Yếu tố Hán Việt \"hữu\" trong từ nào sau đây có nghĩa là \"có\" (trái nghĩa với \"vô\" – không)?",
    "options": [
      "Tả hữu (bên trái và bên phải)",
      "Chiến hữu (bạn chiến đấu)",
      "Hữu ích (có ích), hữu hiệu (có hiệu quả)",
      "Hữu nghị (tình bạn bè thân thiết)"
    ],
    "correctIndex": 2,
    "hint": "Chú ý hiện tượng đồng âm trong các yếu tố Hán Việt.",
    "explanation": "Yếu tố \"hữu\" có nhiều nghĩa đồng âm: hữu = có (hữu ích, hữu hạn), hữu = bạn (chiến hữu, hữu nghị), hữu = bên phải (tả hữu)."
  },
  {
    "id": "L9_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Điển tích, điển cố & từ Hán Việt",
    "category": "application",
    "difficulty": "medium",
    "question": "Yếu tố Hán Việt \"thủy\" trong cụm từ nào sau đây mang nghĩa là \"ban đầu, khởi đầu\" (không phải \"nước\")?",
    "options": [
      "Nguyên thủy, khởi thủy, thủy chung",
      "Làn thu thủy, sơn thủy hữu tình",
      "Thủy sản, thủy sinh, thủy triều",
      "Thủy điện, thủy lợi, thủy thủ"
    ],
    "correctIndex": 0,
    "hint": "Gắn với thành ngữ \"thủy chung như nhất\" (từ đầu đến cuối một lòng).",
    "explanation": "Nhận diện đúng nghĩa yếu tố Hán Việt giúp mở rộng vốn từ và tránh nhầm lẫn khi giải thích nghĩa từ trong đề thi."
  },
  {
    "id": "L9_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Điển tích, điển cố & từ Hán Việt",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong hai từ \"nhân đạo\" và \"nhân chứng\", yếu tố \"nhân\" có nghĩa chung là gì?",
    "options": [
      "Hạt giống bên trong quả",
      "Lòng thương người",
      "Người (con người)",
      "Nguyên nhân"
    ],
    "correctIndex": 2,
    "hint": "Phân tích cấu tạo từng từ: nhân đạo (đạo lí làm người/vì con người), nhân chứng (người làm chứng).",
    "explanation": "Cả hai đều bắt nguồn từ yếu tố Hán Việt \"nhân\" nghĩa là người, khác với \"nguyên nhân\" (gốc rễ, lí do) hay \"nhân quả\"."
  },
  {
    "id": "L9_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Điển tích, điển cố & từ Hán Việt",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao trong các văn bản hành chính, khoa học và nghệ thuật trang trọng (như \"Viếng lăng Bác\", \"Bình Ngô đại cáo\"), tác giả thường ưu tiên dùng từ Hán Việt?",
    "options": [
      "Vì từ Hán Việt tạo sắc thái trang trọng, tao nhã, khái quát cao và giúp diễn đạt tinh tế, tránh sự thô tục nặng nề",
      "Vì từ Hán Việt luôn ngắn hơn từ thuần Việt",
      "Vì từ Hán Việt không bao giờ có sắc thái biểu cảm",
      "Vì người Việt Nam không có từ thuần Việt nào để dùng"
    ],
    "correctIndex": 0,
    "hint": "So sánh cặp từ \"mẫu thân / mẹ\", \"giang sơn / sông núi\", \"tử vong / chết\".",
    "explanation": "Giá trị phong cách lớn nhất của từ Hán Việt là sắc thái trang nghiêm, cổ kính và khả năng khái quát trừu tượng cao."
  },
  {
    "id": "L9_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Điển tích, điển cố & từ Hán Việt",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cặp từ nào sau đây mắc lỗi dùng từ Hán Việt sai nghĩa hoặc thừa nghĩa (lỗi lặp nghĩa)?",
    "options": [
      "\"Độc lập dân tộc\" và \"chủ quyền quốc gia\"",
      "\"Tri thức nhân loại\" và \"di sản văn hóa\"",
      "\"Bản tính khiêm tốn\" và \"tinh thần trách nhiệm\"",
      "\"Yếu điểm quan trọng nhất\" và \"tái phạm lại lỗi cũ\""
    ],
    "correctIndex": 3,
    "hint": "Kiểm tra nghĩa của \"yếu điểm\" (điểm quan trọng) và \"tái\" (lặp lại).",
    "explanation": "\"Yếu điểm\" đã có nghĩa là điểm quan trọng, \"tái phạm\" đã có nghĩa là phạm lại lần nữa; thêm \"quan trọng\" hay \"lại\" đều gây thừa lặp nghĩa."
  },
  {
    "id": "L9_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Điển tích, điển cố & từ Hán Việt",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu thơ \"Vân Tiên tả đột hữu xông / Khác nào Triệu Tử phá vòng Đương Đang\" cho thấy cách vận dụng điển tích của Nguyễn Đình Chiểu có điểm gì phù hợp với công chúng bình dân?",
    "options": [
      "Dùng toàn bộ điển tích triết học trừu tượng khó tra cứu",
      "Giữ nguyên văn bản chữ Hán mà không chuyển sang lục bát",
      "Bịa ra một nhân vật không có trong bất kì sách sử nào",
      "Dùng điển tích quen thuộc từ tiểu thuyết \"Tam quốc diễn nghĩa\" phổ biến rộng rãi, kết hợp trực tiếp với lối so sánh dễ hiểu \"Khác nào...\""
    ],
    "correctIndex": 3,
    "hint": "Người bình dân Nam Bộ rất quen thuộc với các tích truyện Tam quốc.",
    "explanation": "Cách dùng điển tích gắn với so sánh trực diện giúp câu thơ vừa hào sảng trang trọng vừa dễ cảm nhận đối với đông đảo người nghe."
  },
  {
    "id": "L9_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Cách dẫn trực tiếp, gián tiếp & thành phần biệt lập",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dấu hiệu hình thức dễ nhận biết nhất của \"cách dẫn trực tiếp\" là gì?",
    "options": [
      "Bắt buộc không có bất kì dấu câu nào xung quanh phần trích dẫn",
      "Lời nói luôn được thay đổi đại từ xưng hô sang ngôi thứ ba",
      "Lời nói hoặc ý nghĩ được nhắc lại nguyên văn và đặt trong dấu ngoặc kép (hoặc sau dấu hai chấm, gạch đầu dòng)",
      "Chỉ dùng từ \"rằng\" hoặc \"là\" và không được trích nguyên văn"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ: Bác Hồ căn dặn: \"Không có gì quý hơn độc lập, tự do.\"",
    "explanation": "Cách dẫn trực tiếp giữ nguyên vẹn hình thức, từ ngữ của lời nói/ý nghĩ gốc để bảo đảm độ chính xác tuyệt đối."
  },
  {
    "id": "L9_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Cách dẫn trực tiếp, gián tiếp & thành phần biệt lập",
    "category": "application",
    "difficulty": "easy",
    "question": "Chuyển câu dẫn trực tiếp sau sang cách dẫn gián tiếp đúng chuẩn: Lan nói với tôi: \"Ngày mai tớ sẽ trả cậu cuốn sách này.\"",
    "options": [
      "Lan hỏi tôi ngày mai có trả cuốn sách này không.",
      "Lan nói với tôi rằng ngày hôm sau bạn ấy sẽ trả tôi cuốn sách đó.",
      "Lan nói với tôi rằng ngày mai tớ sẽ trả cậu cuốn sách này.",
      "Lan nói với tôi rằng: \"Ngày mai tớ sẽ trả cậu cuốn sách này.\""
    ],
    "correctIndex": 1,
    "hint": "Chú ý đổi đại từ (\"tớ → bạn ấy\", \"cậu → tôi\") và từ chỉ thời gian, không gian (\"ngày mai → ngày hôm sau\", \"này → đó\").",
    "explanation": "Khi chuyển sang dẫn gián tiếp, ta bỏ dấu ngoặc kép, thêm từ nối \"rằng/là\" và điều chỉnh đại từ, chỉ từ, trạng từ thời gian cho khớp với ngôi kể."
  },
  {
    "id": "L9_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Cách dẫn trực tiếp, gián tiếp & thành phần biệt lập",
    "category": "theory",
    "difficulty": "medium",
    "question": "Trong các câu sau, câu nào có chứa cách dẫn gián tiếp?",
    "options": [
      "Chao ôi, cảnh hoàng hôn trên biển hôm nay đẹp biết bao!",
      "\"Khi ta làm việc, ta với công việc là đôi.\" – anh thanh niên chia sẻ.",
      "Ông họa sĩ cảm thấy rằng vẻ đẹp của anh thanh niên thật giản dị mà đáng trân trọng.",
      "Ông Hai reo lên: \"Tây nó đốt nhà tôi rồi bác ạ! Đốt nhẵn!\""
    ],
    "correctIndex": 2,
    "hint": "Tìm câu thuật lại ý nghĩ không nguyên văn, không có dấu ngoặc kép.",
    "explanation": "Câu về ông họa sĩ thuật lại ý nghĩ qua từ \"rằng\" mà không trích nguyên văn nên đó là cách dẫn gián tiếp."
  },
  {
    "id": "L9_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Cách dẫn trực tiếp, gián tiếp & thành phần biệt lập",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bốn thành phần biệt lập trong câu tiếng Việt gồm những thành phần nào?",
    "options": [
      "Thành phần tình thái, thành phần cảm thán, thành phần gọi - đáp và thành phần phụ chú",
      "Danh từ, động từ, tính từ và đại từ",
      "Chủ ngữ, vị ngữ, trạng ngữ và bổ ngữ",
      "Khởi ngữ, định ngữ, trạng ngữ và phụ chú"
    ],
    "correctIndex": 0,
    "hint": "Thành phần biệt lập không tham gia diễn đạt nghĩa sự việc của câu.",
    "explanation": "Bốn thành phần biệt lập thể hiện thái độ, cách nhìn, tình cảm, sự tương tác giao tiếp hoặc giải thích bổ sung của người nói."
  },
  {
    "id": "L9_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Cách dẫn trực tiếp, gián tiếp & thành phần biệt lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ in đậm trong câu \"Có lẽ trời sắp chuyển mưa rồi.\" thuộc thành phần biệt lập nào?",
    "options": [
      "Thành phần cảm thán",
      "Thành phần gọi - đáp",
      "Thành phần phụ chú",
      "Thành phần tình thái (biểu thị mức độ tin cậy của người nói đối với sự việc)"
    ],
    "correctIndex": 3,
    "hint": "Các từ như \"chắc hẳn\", \"dường như\", \"có lẽ\", \"hình như\", \"chắc là\"...",
    "explanation": "\"Có lẽ\" thể hiện thái độ phỏng đoán, độ tin cậy chưa tuyệt đối của người nói về việc trời sắp mưa."
  },
  {
    "id": "L9_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Cách dẫn trực tiếp, gián tiếp & thành phần biệt lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Xác định thành phần biệt lập trong câu: \"Ôi, mùa xuân xứ Huế thật thơ mộng và dịu dàng biết bao!\"",
    "options": [
      "Thành phần phụ chú (\"xứ Huế\")",
      "Thành phần cảm thán (\"Ôi\")",
      "Thành phần gọi - đáp (\"Ôi\")",
      "Thành phần tình thái (\"thật\")"
    ],
    "correctIndex": 1,
    "hint": "Bộc lộ trực tiếp cảm xúc vui buồn, ngạc nhiên của người nói.",
    "explanation": "Từ \"Ôi\" đứng tách ở đầu câu bằng dấu phẩy nhằm bộc lộ trực tiếp niềm xúc động, ngỡ ngàng trước vẻ đẹp mùa xuân."
  },
  {
    "id": "L9_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Cách dẫn trực tiếp, gián tiếp & thành phần biệt lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Xác định thành phần biệt lập trong câu: \"Này, cậu có muốn đi thư viện cùng tớ chiều nay không?\"",
    "options": [
      "Thành phần cảm thán (\"Này\")",
      "Thành phần gọi - đáp (\"Này\")",
      "Thành phần tình thái (\"Này\")",
      "Thành phần phụ chú (\"cậu\")"
    ],
    "correctIndex": 1,
    "hint": "Dùng để tạo lập hoặc duy trì quan hệ giao tiếp.",
    "explanation": "\"Này\" dùng để gọi, thu hút sự chú ý của người nghe để bắt đầu cuộc trò chuyện — đây là thành phần gọi - đáp."
  },
  {
    "id": "L9_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Cách dẫn trực tiếp, gián tiếp & thành phần biệt lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Cụm từ đặt giữa hai dấu gạch ngang trong câu \"Nguyễn Du – đại thi hào dân tộc Việt Nam – đã sáng tác kiệt tác Truyện Kiều.\" là thành phần gì?",
    "options": [
      "Thành phần cảm thán",
      "Thành phần gọi - đáp",
      "Thành phần phụ chú (bổ sung thông tin giải thích rõ hơn cho danh từ \"Nguyễn Du\")",
      "Thành phần tình thái"
    ],
    "correctIndex": 2,
    "hint": "Thường nằm sau dấu gạch ngang, dấu phẩy hoặc trong ngoặc đơn.",
    "explanation": "Thành phần phụ chú làm rõ vai trò, vị thế của đối tượng đứng trước; dù lược bỏ đi câu vẫn đảm bảo cấu trúc chủ - vị."
  },
  {
    "id": "L9_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Cách dẫn trực tiếp, gián tiếp & thành phần biệt lập",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong câu thơ \"Hình như thu đã về\" (Hữu Thỉnh), từ \"hình như\" là thành phần biệt lập tình thái có hiệu quả biểu cảm gì?",
    "options": [
      "Đóng vai trò là động từ chính làm vị ngữ của câu",
      "Tạo sắc thái mỉa mai châm biếm thời tiết tháng Tám",
      "Diễn tả cảm giác mơ hồ, tinh tế, vừa ngỡ ngàng vừa nhẹ nhàng khi mùa thu mới chớm sang chưa hoàn toàn rõ rệt",
      "Khẳng định chắc chắn tuyệt đối mùa thu đã kéo dài nhiều tuần"
    ],
    "correctIndex": 2,
    "hint": "Đặt trong bối cảnh khoảnh khắc giao mùa hạ - thu mong manh.",
    "explanation": "Thành phần tình thái \"hình như\" làm mềm mại câu thơ, diễn tả trọn vẹn rung động nhạy cảm của thi nhân trước bước đi khẽ khàng của thời gian."
  },
  {
    "id": "L9_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Cách dẫn trực tiếp, gián tiếp & thành phần biệt lập",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu nào sau đây phân biệt ĐÚNG giữa thành phần khởi ngữ và thành phần phụ chú?",
    "options": [
      "Khởi ngữ luôn nằm trong ngoặc đơn ở cuối câu; phụ chú luôn đứng trước chủ ngữ",
      "Trong câu \"Còn bài tập này, tôi đã làm xong.\", cụm \"Còn bài tập này\" là khởi ngữ nêu đề tài; trong câu \"Lan – lớp trưởng 9A – học rất giỏi.\", cụm \"lớp trưởng 9A\" là thành phần phụ chú giải thích",
      "Khởi ngữ dùng để bộc lộ cảm xúc buồn vui; phụ chú dùng để hỏi đường",
      "Hai thành phần này hoàn toàn đồng nhất với chủ ngữ và vị ngữ"
    ],
    "correctIndex": 1,
    "hint": "Nhớ vị trí: khởi ngữ đứng trước chủ ngữ nêu đề tài (thường đi với \"về, đối với, còn\"); phụ chú bổ sung chi tiết kèm theo một yếu tố trước đó.",
    "explanation": "Nắm vững vai trò cú pháp giúp phân tích câu chính xác tuyệt đối trong phần Tiếng Việt đề thi tuyển sinh vào 10."
  },
  {
    "id": "L9_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Câu rút gọn, câu đặc biệt & biến đổi cấu trúc câu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điểm khác nhau cốt lõi để phân biệt \"câu rút gọn\" và \"câu đặc biệt\" là gì?",
    "options": [
      "Câu đặc biệt luôn có dấu chấm hỏi ở cuối câu; câu rút gọn luôn có dấu chấm than",
      "Câu rút gọn chỉ dùng trong thơ; câu đặc biệt chỉ dùng trong văn bản khoa học",
      "Hai loại câu này đều phải dài ít nhất hai mươi tiếng",
      "Câu rút gọn có thể khôi phục đầy đủ chủ ngữ - vị ngữ dựa vào ngữ cảnh; câu đặc biệt không có cấu tạo theo mô hình chủ - vị và không thể khôi phục"
    ],
    "correctIndex": 3,
    "hint": "Thử đặt câu hỏi: \"Có thể điền thêm chủ ngữ/vị ngữ bị lược bỏ không?\".",
    "explanation": "Ví dụ: \"Ăn quả nhớ kẻ trồng cây\" (rút gọn chủ ngữ: Chúng ta ăn quả...); \"Rầm!\" / \"Đêm mùa thu.\" (câu đặc biệt xác định thời gian, cảm xúc, không thể khôi phục C-V)."
  },
  {
    "id": "L9_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Câu rút gọn, câu đặc biệt & biến đổi cấu trúc câu",
    "category": "application",
    "difficulty": "easy",
    "question": "Dòng thơ chỉ gồm hai tiếng \"Đồng chí!\" trong bài thơ của Chính Hữu là kiểu câu gì xét theo cấu tạo ngữ pháp?",
    "options": [
      "Câu đặc biệt (dùng để gọi tên, nhấn mạnh và bộc lộ cảm xúc thiêng liêng)",
      "Câu ghép chính phụ",
      "Câu rút gọn bị lược bỏ trạng ngữ",
      "Câu nghi vấn dùng để hỏi thông tin"
    ],
    "correctIndex": 0,
    "hint": "Không thể khôi phục một mô hình chủ - vị chuẩn cho dòng thơ này.",
    "explanation": "\"Đồng chí!\" là câu đặc biệt kết tinh toàn bộ cảm xúc và sự gắn bó máu thịt giữa hai người lính."
  },
  {
    "id": "L9_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Câu rút gọn, câu đặc biệt & biến đổi cấu trúc câu",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong đoạn đối thoại sau: \"– Cậu đi đâu đấy? – Đi thư viện.\", câu trả lời \"Đi thư viện.\" thuộc loại câu nào và việc rút gọn có tác dụng gì?",
    "options": [
      "Câu đặc biệt; dùng để bộc lộ sự ngạc nhiên",
      "Câu ghép đẳng lập; dùng để so sánh hai nơi",
      "Câu rút gọn chủ ngữ; giúp câu gọn gàng, thông tin nhanh, tránh lặp lại từ ngữ đã rõ ở câu hỏi trước",
      "Câu sai ngữ pháp hoàn toàn không được phép dùng trong giao tiếp"
    ],
    "correctIndex": 2,
    "hint": "Có thể khôi phục: \"(Tớ) đi thư viện.\"",
    "explanation": "Trong đối thoại tự nhiên, câu rút gọn giúp tiết kiệm lời nói mà vẫn đảm bảo rõ nghĩa nhờ ngữ cảnh liền trước."
  },
  {
    "id": "L9_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Câu rút gọn, câu đặc biệt & biến đổi cấu trúc câu",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn văn: \"Sài Gòn. Mùa mưa. Những cơn gió lồng lộng thổi qua hàng cây.\" chứa những câu đặc biệt có tác dụng gì?",
    "options": [
      "Bộc lộ cảm xúc đau khổ trước một sự mất mát",
      "Dùng để gọi người nghe quay lại chú ý",
      "Liệt kê số lượng các loại cây xanh trong công viên",
      "Xác định ngắn gọn nơi chốn và thời gian xảy ra sự việc, gợi không khí nhanh và giàu sức tạo hình"
    ],
    "correctIndex": 3,
    "hint": "Hai câu ngắn mở đầu dựng ngay phông nền không gian - thời gian.",
    "explanation": "Câu đặc biệt mở đầu đoạn văn tạo nhịp cắt nhanh giàu chất điện ảnh, gợi ngay bối cảnh câu chuyện."
  },
  {
    "id": "L9_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Câu rút gọn, câu đặc biệt & biến đổi cấu trúc câu",
    "category": "application",
    "difficulty": "medium",
    "question": "Cặp câu sau thể hiện khái niệm nào trong Tiếng Việt? \"– Con xem đồng hồ mấy giờ rồi?\" (mẹ nói lúc con đang mải chơi điện tử).",
    "options": [
      "Từ đồng âm và từ trái nghĩa",
      "Nghĩa đen và phương châm lịch sự",
      "Nghĩa tường minh (hỏi giờ) và hàm ý (nhắc nhở con ngừng chơi để đi học hoặc đi ngủ)",
      "Câu rút gọn và thành phần gọi - đáp"
    ],
    "correctIndex": 2,
    "hint": "Người nghe phải suy luận ra điều người nói không nói thẳng ra bằng chữ.",
    "explanation": "Hàm ý là phần thông báo không được diễn đạt trực tiếp bằng từ ngữ trong câu nhưng người nghe có thể suy ra từ tình huống giao tiếp."
  },
  {
    "id": "L9_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Câu rút gọn, câu đặc biệt & biến đổi cấu trúc câu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phương châm hội thoại nào yêu cầu người nói \"đừng nói những điều mà mình không tin là đúng hoặc không có bằng chứng xác thực\"?",
    "options": [
      "Phương châm quan hệ",
      "Phương châm về lượng",
      "Phương châm về chất",
      "Phương châm cách thức"
    ],
    "correctIndex": 2,
    "hint": "Đảm bảo tính chân thật, trung thực của thông tin.",
    "explanation": "Phương châm về chất giúp giao tiếp đáng tin cậy; tránh nói dối, đồn thổi vô căn cứ."
  },
  {
    "id": "L9_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Câu rút gọn, câu đặc biệt & biến đổi cấu trúc câu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phương châm hội thoại nào yêu cầu khi giao tiếp cần \"nói cho có nội dung; nội dung của lời nói phải đáp ứng đúng yêu cầu của cuộc giao tiếp, không thiếu, không thừa\"?",
    "options": [
      "Phương châm về lượng",
      "Phương châm quan hệ",
      "Phương châm lịch sự",
      "Phương châm về chất"
    ],
    "correctIndex": 0,
    "hint": "Gắn với việc \"đủ lượng thông tin\" cần thiết.",
    "explanation": "Vi phạm phương châm về lượng khi nói quá thừa (lan man dài dòng hiển nhiên) hoặc quá thiếu (không đủ thông tin để người nghe hiểu)."
  },
  {
    "id": "L9_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Câu rút gọn, câu đặc biệt & biến đổi cấu trúc câu",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi chuyển đổi câu chủ động \"Cơn bão đã làm đổ hàng loạt cây xanh.\" sang câu bị động tương ứng, câu nào đúng và tự nhiên nhất?",
    "options": [
      "Cơn bão bị hàng loạt cây xanh làm đổ.",
      "Hàng loạt cây xanh đã bị cơn bão làm đổ.",
      "Hàng loạt cây xanh đã tự đổ trước cơn bão.",
      "Hàng loạt cây xanh đã được cơn bão làm đổ."
    ],
    "correctIndex": 1,
    "hint": "Phân biệt sắc thái tiêu cực (\"bị\") và tích cực (\"được\").",
    "explanation": "Do cây bị đổ là sự việc bất lợi, tiêu cực nên chọn từ \"bị\" thay vì \"được\" để diễn đạt đúng chuẩn tiếng Việt."
  },
  {
    "id": "L9_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Câu rút gọn, câu đặc biệt & biến đổi cấu trúc câu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao trong các bản tin truyền hình hoặc văn học, người ta đôi khi cố tình dùng câu bị động hoặc đảo trật tự từ (đưa vị ngữ, trạng ngữ lên đầu câu)?",
    "options": [
      "Vì người viết không biết vị trí thông thường của chủ ngữ và vị ngữ",
      "Vì ngữ pháp tiếng Việt cấm đặt chủ ngữ ở đầu câu",
      "Để kéo dài độ dài của bản tin lên gấp đôi",
      "Để nhấn mạnh đối tượng được nói tới, tạo liên kết mạch lạc giữa các câu văn liên tiếp hoặc làm nổi bật hình ảnh, nhịp điệu nghệ thuật"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: \"Mọc giữa dòng sông xanh / Một bông hoa tím biếc.\"",
    "explanation": "Biến đổi cấu trúc câu là nghệ thuật lựa chọn cú pháp giúp tối ưu hóa điểm nhấn thông tin và cảm xúc thẩm mĩ."
  },
  {
    "id": "L9_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Câu rút gọn, câu đặc biệt & biến đổi cấu trúc câu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một học sinh trả lời câu hỏi về tình hình làm bài thi như sau: \"Cái áo hôm nay bạn mặc màu đẹp lắm!\". Câu trả lời này đã vi phạm phương châm hội thoại nào?",
    "options": [
      "Phương châm về chất",
      "Phương châm quan hệ (lạc đề, không nói đúng vào nội dung đang hỏi)",
      "Phương châm về lượng",
      "Phương châm lịch sự"
    ],
    "correctIndex": 1,
    "hint": "Câu hỏi về bài thi nhưng câu trả lời lại chuyển sang màu áo.",
    "explanation": "Tránh né đề tài đang trao đổi là biểu hiện điển hình của việc vi phạm phương châm quan hệ (đôi khi có thể cố tình dùng để lảng tránh chuyện khó nói)."
  },
  {
    "id": "L9_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Yêu cầu quan trọng nhất về HÌNH THỨC của một đoạn văn nghị luận xã hội khoảng 200 chữ là gì?",
    "options": [
      "Gạch đầu dòng từng ý chính giống như bản dàn ý",
      "Trình bày liền mạch trong MỘT đoạn văn duy nhất (lùi đầu dòng ở chữ đầu, kết thúc bằng dấu chấm xuống dòng), tuyệt đối không xuống dòng tách đoạn giữa chừng",
      "Chia thành ba phần mở bài, thân bài, kết bài rõ ràng thành nhiều đoạn nhỏ",
      "Viết tối thiểu ba trang giấy thi mới được chấm điểm tối đa"
    ],
    "correctIndex": 1,
    "hint": "Đây là lỗi mất điểm hình thức đáng tiếc nhất trong đề thi vào 10.",
    "explanation": "Đoạn văn chỉ bắt đầu bằng một chữ viết hoa lùi đầu dòng và kết thúc bằng một dấu chấm hết đoạn; độ dài dao động hợp lí quanh 200 chữ (khoảng 2/3 trang giấy thi)."
  },
  {
    "id": "L9_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "application",
    "difficulty": "medium",
    "question": "Với dung lượng ngắn khoảng 200 chữ, cách giải quyết yêu cầu đề bài hiệu quả nhất là:",
    "options": [
      "Sao chép lại toàn bộ văn bản đọc hiểu phía trên để cho đủ chữ",
      "Kể chi tiết tới năm câu chuyện dẫn chứng khác nhau",
      "Bám sát trọng tâm câu hỏi của đề, chọn lọc 1 - 2 lí lẽ sắc sảo nhất và 1 dẫn chứng tiêu biểu phân tích ngắn gọn, tránh tham lam dàn trải",
      "Dành tới 120 chữ chỉ để giải thích từng từ trong đề bài"
    ],
    "correctIndex": 2,
    "hint": "Nguyên tắc vàng của đoạn văn 200 chữ: \"Đúng - Đủ - Sâu - Gọn\".",
    "explanation": "Tập trung vào đúng khía cạnh đề hỏi (ví dụ chỉ bàn về \"ý nghĩa\" hoặc chỉ bàn về \"giải pháp\") giúp đoạn văn cô đọng, giàu sức nặng."
  },
  {
    "id": "L9_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "application",
    "difficulty": "medium",
    "question": "Thứ tự triển khai ý hợp lí nhất cho một đoạn văn 200 chữ bàn về ý nghĩa của một phẩm chất tích cực (như lòng biết ơn, sự kiên trì, tự tin) là:",
    "options": [
      "Phản bác lại đề bài từ câu đầu đến câu cuối",
      "Nêu vấn đề (1 câu) → Giải thích ngắn gọn (1 - 2 câu) → Phân tích biểu hiện, ý nghĩa/vai trò → Dẫn chứng tiêu biểu → Phản đề ngắn (1 câu) → Bài học nhận thức & hành động",
      "Kể một câu chuyện dài → Nêu bài học → Không cần giải thích hay nêu luận điểm",
      "Chỉ liệt kê 10 câu tục ngữ liên quan rồi kết thúc đoạn văn"
    ],
    "correctIndex": 1,
    "hint": "Cân đối dung lượng từng bước để đoạn văn hài hòa khoảng 12 - 16 câu.",
    "explanation": "Lộ trình logic này bảo đảm đầy đủ thao tác nghị luận (giải thích, bàn luận, chứng minh, phản đề, liên hệ bản thân) trong dung lượng gọn ghẽ."
  },
  {
    "id": "L9_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "application",
    "difficulty": "medium",
    "question": "Dẫn chứng nào sau đây là phù hợp và giàu sức thuyết phục nhất cho đoạn văn nghị luận về nghị lực vượt khó vươn lên trong cuộc sống?",
    "options": [
      "Tấm gương Nick Vujicic (chàng trai không tay chân vẫn trở thành diễn giả truyền cảm hứng toàn cầu) hoặc thầy giáo Nguyễn Ngọc Ký (viết chữ bằng chân)",
      "Câu chuyện cổ tích Tấm Cám có bà Bụt hiện lên giúp đỡ",
      "Một nhân vật siêu anh hùng bay được trên bầu trời trong phim giả tưởng",
      "Một người hàng xóm mà người chấm bài chưa từng biết đến"
    ],
    "correctIndex": 0,
    "hint": "Ưu tiên dẫn chứng người thật, việc thật, tiêu biểu và được xã hội công nhận.",
    "explanation": "Bằng chứng thực tiễn có độ xác thực cao (Nguyễn Ngọc Ký, Nick Vujicic, Helen Keller, Stephen Hawking...) luôn tạo sức thuyết phục mạnh mẽ hơn nhân vật hư cấu."
  },
  {
    "id": "L9_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi viết câu phản đề trong đoạn văn 200 chữ về \"tinh thần tự lập\", câu văn nào sau đây đạt hiệu quả lập luận sắc bén nhất?",
    "options": [
      "Mặt khác, vẫn có rất nhiều người lười biếng và ích kỉ trên đời này.",
      "Tuy nhiên, tự lập không có nghĩa là cố chấp tách mình khỏi cộng đồng hay từ chối sự giúp đỡ đúng lúc của gia đình, bạn bè.",
      "Chính vì thế, tất cả mọi người đều phải sống một mình suốt đời.",
      "Nhưng tóm lại, tự lập không hề tốt một chút nào cả."
    ],
    "correctIndex": 1,
    "hint": "Phản đề mở rộng giúp làm rõ ranh giới đúng đắn của phẩm chất.",
    "explanation": "Câu văn chỉ rõ sự khác biệt giữa \"tự lập lành mạnh\" và \"cố chấp bảo thủ\", thể hiện tư duy chín chắn, không cực đoan."
  },
  {
    "id": "L9_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu kết bài học nhận thức và hành động nào sau đây vừa cụ thể, chân thành vừa tránh sáo rỗng?",
    "options": [
      "Tóm lại chúng ta ai cũng nên sống thật tốt đẹp và hạnh phúc mãi mãi.",
      "Mọi người trên toàn trái đất hãy lập tức thay đổi ngay hôm nay.",
      "Là học sinh cuối cấp, tôi tự nhắc mình rèn luyện tinh thần kỉ luật mỗi ngày bắt đầu từ việc lập kế hoạch tự học rõ ràng và chịu trách nhiệm với từng lựa chọn của bản thân.",
      "Em hứa sẽ học thật giỏi để sau này trở thành người giàu nhất thế giới."
    ],
    "correctIndex": 2,
    "hint": "Gắn bài học với hành động nhỏ, thiết thực, đúng lứa tuổi học sinh lớp 9.",
    "explanation": "Liên hệ bản thân chân thành, khả thi luôn ghi điểm cao hơn những khẩu hiệu hô hào chung chung sáo rỗng."
  },
  {
    "id": "L9_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "application",
    "difficulty": "medium",
    "question": "Để nâng cao chất lượng diễn đạt cho đoạn văn NLXH 200 chữ, học sinh nên tránh lỗi nào sau đây?",
    "options": [
      "Sử dụng linh hoạt các phép liên kết câu (nối, lặp, thế)",
      "Đan xen một vài câu văn giàu hình ảnh so sánh hoặc trích dẫn danh ngôn đắt giá",
      "Lặp từ đơn điệu, dùng khẩu ngữ suồng sã thiếu chuẩn mực, viết câu quá dài thiếu dấu phẩy gây lủng củng",
      "Rà soát lại lỗi chính tả và dấu câu sau khi viết xong"
    ],
    "correctIndex": 2,
    "hint": "Chú trọng tính chuẩn xác, mạch lạc và giọng văn nghị luận thuyết phục.",
    "explanation": "Diễn đạt trong sáng, súc tích, không mắc lỗi chính tả hay câu cụt là tiêu chí chấm điểm diễn đạt rất rõ ràng trong biểu điểm thi vào 10."
  },
  {
    "id": "L9_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "application",
    "difficulty": "hard",
    "question": "Khi đề bài hỏi: \"Từ ngữ liệu đọc hiểu, hãy viết đoạn văn 200 chữ trình bày suy nghĩ về vai trò của lòng thấu cảm trong xã hội hiện đại\", câu mở đoạn cần làm tốt điều gì?",
    "options": [
      "Chỉ viết về một kỉ niệm đi picnic cuối tuần với lớp",
      "Phân tích chi tiết lại toàn bộ nghệ thuật thơ của ngữ liệu đọc hiểu",
      "Kết nối nhẹ nhàng với ngữ liệu đọc hiểu (nếu có) và gọi tên chính xác vấn đề nghị luận là \"vai trò của lòng thấu cảm\"",
      "Tránh nhắc đến cụm từ \"lòng thấu cảm\" ở đầu đoạn"
    ],
    "correctIndex": 2,
    "hint": "Câu mở đoạn cần nêu trúng từ khóa của đề bài.",
    "explanation": "Đi thẳng vào vấn đề, vừa gắn mạch với ngữ liệu vừa giữ độc lập của một đoạn NLXH chuẩn xác là cách mở đầu thông minh nhất."
  },
  {
    "id": "L9_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao việc chèn một câu hỏi tu từ ngắn gọn hoặc phép so sánh giàu hình ảnh vào đoạn văn 200 chữ lại giúp bài viết giàu sức hút hơn?",
    "options": [
      "Giúp đoạn văn biến thành một bài thơ trữ tình hoàn chỉnh",
      "Tạo nhịp điệu biến hóa, khơi gợi sự đồng cảm và tự vấn ở người đọc, tránh lối hành văn khô cứng đều đều",
      "Thay thế hoàn toàn cho việc phải đưa dẫn chứng thực tế",
      "Giúp người viết không cần phải viết câu kết luận"
    ],
    "correctIndex": 1,
    "hint": "Chú ý yếu tố \"chất văn\" trong văn nghị luận.",
    "explanation": "Ví dụ: \"Cuộc đời sẽ lạnh lẽo biết bao nếu thiếu đi hơi ấm của sự sẻ chia?\" vừa tạo điểm nhấn nhịp điệu vừa kích thích suy ngẫm."
  },
  {
    "id": "L9_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết đoạn văn nghị luận xã hội 200 chữ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nếu đề bài yêu cầu viết đoạn văn 200 chữ bàn về \"hậu quả của thói trì hoãn ở giới trẻ\", nội dung nào KHÔNG nên chiếm dung lượng chính?",
    "options": [
      "Đề xuất 1 - 2 hành động nhỏ để vượt qua thói trì hoãn ở phần kết",
      "Ca ngợi dài dòng lợi ích của việc ngủ nướng và giải trí cuối tuần",
      "Chỉ ra một dẫn chứng thực tế ngắn gọn về sự trả giá khi chần chừ bỏ lỡ cơ hội",
      "Phân tích tác hại đối với kết quả học tập, cơ hội phát triển và tâm lí căng thẳng"
    ],
    "correctIndex": 1,
    "hint": "Luôn kiểm tra độ bám sát trọng tâm câu lệnh đề bài.",
    "explanation": "Tránh lạc đề sang bàn quá sâu về khía cạnh ngoài yêu cầu; mọi câu trong đoạn đều phải phục vụ trục chính \"thói trì hoãn\"."
  },
  {
    "id": "L9_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết bài văn nghị luận văn học & phân tích tác phẩm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bố cục chuẩn của một bài văn nghị luận văn học hoàn chỉnh gồm ba phần nào?",
    "options": [
      "Đặt câu hỏi – Đưa hai dẫn chứng đời sống – Chào tạm biệt",
      "Đề mục – Bảng số liệu – Chú thích ảnh",
      "Chỉ cần viết một đoạn văn duy nhất dài nửa trang",
      "Mở bài (giới thiệu tác giả, tác phẩm, vấn đề nghị luận) – Thân bài (lần lượt phân tích các luận điểm nội dung, nghệ thuật) – Kết bài (khẳng định giá trị tác phẩm và cảm xúc, bài học đọng lại)"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt rõ cấu trúc \"bài văn\" nhiều đoạn với \"đoạn văn\".",
    "explanation": "Bố cục ba phần rõ ràng giúp giám khảo dễ dàng theo dõi mạch tư duy và cho điểm từng phần theo barem chấm."
  },
  {
    "id": "L9_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết bài văn nghị luận văn học & phân tích tác phẩm",
    "category": "application",
    "difficulty": "medium",
    "question": "Một mở bài gián tiếp hay cho bài nghị luận phân tích bài thơ \"Mùa xuân nho nhỏ\" có thể bắt đầu từ hướng dẫn dắt nào?",
    "options": [
      "Từ câu chuyện hài hước không liên quan xảy ra ở bến xe buýt",
      "Từ việc than thở đề thi năm nay quá dài và khó",
      "Từ định nghĩa cấu tạo của bảng tuần hoàn hóa học",
      "Từ đề tài mùa xuân và khát vọng cống hiến trong thơ ca Việt Nam, dẫn tự nhiên tới hoàn cảnh đặc biệt và bài thơ của Thanh Hải"
    ],
    "correctIndex": 3,
    "hint": "Mở bài gián tiếp đi từ vấn đề gần gũi (đề tài, lí luận ngắn, nhận định) rồi thu hẹp về tác phẩm.",
    "explanation": "Dẫn dắt từ mạch đề tài chung giúp mở bài mềm mại, giàu chất văn mà vẫn bảo đảm đầy đủ thông tin cốt lõi (tác giả, tác phẩm, vấn đề)."
  },
  {
    "id": "L9_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết bài văn nghị luận văn học & phân tích tác phẩm",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong phần thân bài nghị luận phân tích một đoạn thơ (như đoạn \"Kiều ở lầu Ngưng Bích\" hay khổ cuối \"Bài thơ về tiểu đội xe không kính\"), trình tự phân tích sáng rõ nhất là:",
    "options": [
      "Khái quát vị trí, hoàn cảnh đoạn trích → Triển khai luận điểm theo bố cục/mạch cảm xúc đoạn thơ (kết hợp trích dẫn, phân tích nội dung - nghệ thuật) → Đánh giá khái quát nghệ thuật và giá trị tư tưởng",
      "Chỉ liệt kê năm sinh, quê quán tác giả suốt hai trang giấy",
      "Phân tích câu cuối trước rồi nhảy về câu đầu tiên, sau đó bỏ qua các câu ở giữa",
      "Chép nguyên đoạn thơ ra năm lần liên tiếp rồi kết luận"
    ],
    "correctIndex": 0,
    "hint": "Bám sát mạch thơ để không bỏ sót hình ảnh và tín hiệu nghệ thuật đắt giá.",
    "explanation": "Tách rõ luận điểm thành từng đoạn văn nhỏ có câu chủ đề rõ ràng giúp bài viết mạch lạc, dễ đọc và đạt điểm cao."
  },
  {
    "id": "L9_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết bài văn nghị luận văn học & phân tích tác phẩm",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi phân tích nhân vật trong truyện ngắn (như Vũ Nương, ông Hai, anh thanh niên, bé Thu), phần thân bài nên chia luận điểm như thế nào?",
    "options": [
      "Giới thiệu chung (hoàn cảnh, vị trí nhân vật) → Lần lượt phân tích các phẩm chất nổi bật gắn với chi tiết, tình huống và ngôn ngữ đặc sắc → Đánh giá nghệ thuật xây dựng nhân vật và ý nghĩa khái quát",
      "So sánh nhân vật với người bạn thân cùng bàn suốt cả bài",
      "Chia thành hai phần: ngày sinh của nhân vật và danh sách món ăn nhân vật thích",
      "Chỉ kể lại toàn bộ nội dung truyện từ câu đầu tới câu cuối mà không nêu phẩm chất"
    ],
    "correctIndex": 0,
    "hint": "Mỗi phẩm chất nhân vật là một luận điểm rõ ràng, kèm dẫn chứng đắt giá.",
    "explanation": "Cách tách luận điểm theo phẩm chất giúp làm nổi bật chiều sâu tính cách và nghệ thuật miêu tả tâm lí của nhà văn."
  },
  {
    "id": "L9_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết bài văn nghị luận văn học & phân tích tác phẩm",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi phân tích hai câu thơ trích dẫn trong bài văn, vì sao học sinh nên ưu tiên \"xoáy sâu vào các từ khóa nghệ thuật (nhãn tự)\"?",
    "options": [
      "Vì không cần phải hiểu nghĩa cả câu thơ chỉ cần đoán một chữ",
      "Vì chính những từ đắt giá ấy (như \"bỗng\", \"chùng chình\", \"nhói\", \"ung dung\", \"mọc\") kết tinh linh hồn cảm xúc và tài năng ngôn từ của nhà thơ",
      "Vì từ khóa đó thường được in đậm trên đề thi",
      "Vì giáo viên chỉ đếm số lượng từ in trong dấu ngoặc kép"
    ],
    "correctIndex": 1,
    "hint": "Thơ ca là nghệ thuật của những từ ngữ \"quả cân nặng ngàn cân\".",
    "explanation": "Bình sâu một động từ đảo ngữ hay một tính từ gợi cảm luôn có giá trị hơn việc diễn xuôi mờ nhạt cả đoạn dài."
  },
  {
    "id": "L9_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết bài văn nghị luận văn học & phân tích tác phẩm",
    "category": "application",
    "difficulty": "medium",
    "question": "Một đoạn đánh giá nghệ thuật ở cuối thân bài cần tránh nhận xét nào sau đây?",
    "options": [
      "Khẳng định sự hòa quyện giữa giá trị nội dung và hình thức nghệ thuật",
      "Nhận xét sáo rỗng, lắp ghép máy móc không gắn với đặc trưng tác phẩm (ví dụ: ca ngợi \"bài thơ giàu kịch tính sân khấu\" cho bài \"Sang thu\")",
      "Nêu ngắn gọn nét độc đáo riêng trong phong cách tác giả",
      "Chỉ rõ thể thơ, nhịp điệu, giọng điệu và biện pháp tu từ đặc sắc đã phân tích"
    ],
    "correctIndex": 1,
    "hint": "Đánh giá nghệ thuật phải xuất phát từ đúng thể loại của văn bản.",
    "explanation": "Không dùng một khuôn mẫu nghệ thuật cố định cho mọi bài; thơ trữ tình khác truyện ngắn, truyện trung đại khác truyện hiện đại."
  },
  {
    "id": "L9_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết bài văn nghị luận văn học & phân tích tác phẩm",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách kết bài nào tạo được dư vị lắng sâu và gây ấn tượng đẹp nhất cho người chấm?",
    "options": [
      "Viết đúng một câu cụt: \"Trên đây là bài làm của em, em xin hết.\"",
      "Khẳng định sức sống bền lâu của tác phẩm, khái quát giá trị tư tưởng - nghệ thuật và gửi gắm dư âm cảm xúc hoặc bài học nhân sinh nhẹ nhàng cho người đọc hôm nay",
      "Chép nguyên văn toàn bộ đoạn mở bài xuống cuối trang",
      "Mở ra một câu chuyện hoàn toàn mới không hề có trong thân bài"
    ],
    "correctIndex": 1,
    "hint": "Kết bài mở rộng tạo tiếng ngân lâu dài giống dư âm một bản nhạc hay.",
    "explanation": "Một kết bài hay khép lại trọn vẹn mạch lập luận đồng thời mở ra sự suy ngẫm đẹp đẽ vượt thời gian."
  },
  {
    "id": "L9_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết bài văn nghị luận văn học & phân tích tác phẩm",
    "category": "application",
    "difficulty": "hard",
    "question": "Trong bài thi tuyển sinh vào lớp 10 (120 phút), việc dành khoảng 5 - 7 phút để lập dàn ý nháp trước khi viết bài NLVH có lợi ích gì?",
    "options": [
      "Chỉ cần thiết khi học sinh không thuộc bài thơ nào",
      "Giúp nộp bài sớm hơn các bạn khác ba mươi phút",
      "Định hình rõ hệ thống luận điểm, chọn lọc dẫn chứng đắt giá, tránh lạc đề, bỏ sót ý hoặc mất cân đối thời gian giữa các phần",
      "Lãng phí thời gian vô ích làm không kịp chép đề bài"
    ],
    "correctIndex": 2,
    "hint": "Một bản dàn ý tốt quyết định hơn nửa chất lượng cấu trúc bài văn.",
    "explanation": "Phân bổ thời gian thông minh (lập dàn ý ngắn → viết trôi chảy → đọc soát lỗi) luôn hiệu quả hơn viết ngẫu hứng."
  },
  {
    "id": "L9_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết bài văn nghị luận văn học & phân tích tác phẩm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi gặp một đề thi nghị luận văn học với ngữ liệu MỚI ngoài sách giáo khoa (chuẩn GDPT 2018), học sinh cần dựa vào điểm tựa nào để phân tích tự tin?",
    "options": [
      "Cố gắng chép lại một bài văn mẫu thuộc lòng về tác phẩm cũ không liên quan",
      "Bỏ trống câu làm văn vì chưa từng học tác giả đó",
      "Vận dụng vững chắc tri thức thể loại (thơ/truyện/kịch), kĩ năng đọc tín hiệu nghệ thuật (hình ảnh, từ ngữ, tu từ, tình huống) và mạch cảm xúc trực tiếp của văn bản",
      "Chỉ kể lại tiểu sử của bản thân mình thay cho phân tích văn bản"
    ],
    "correctIndex": 2,
    "hint": "Chương trình GDPT 2018 kiểm tra năng lực đọc - viết thực chất, không kiểm tra học vẹt văn mẫu.",
    "explanation": "Trang bị phương pháp phân tích theo đặc trưng thể loại giúp học sinh tự tin xử lí mọi ngữ liệu văn học mới mẻ."
  },
  {
    "id": "L9_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết bài văn nghị luận văn học & phân tích tác phẩm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tiêu chí nào thường tạo nên sự khác biệt giữa một bài văn nghị luận văn học mức Khá và mức Xuất sắc trong kì thi vào lớp 10?",
    "options": [
      "Có góc nhìn cảm thụ tinh tế, sâu sắc, diễn đạt giàu hình ảnh chất văn, biết liên hệ mở rộng đắt giá và lập luận chặt chẽ không sáo rỗng",
      "Lặp đi lặp lại một ý duy nhất bằng nhiều từ đồng nghĩa",
      "Dùng thật nhiều từ lóng thời thượng trên mạng xã hội",
      "Viết chữ thật to để tốn nhiều tờ giấy thi hơn"
    ],
    "correctIndex": 0,
    "hint": "Điểm \"sáng tạo\" luôn dành cho những bài viết có giọng điệu riêng và cảm thụ sâu sắc.",
    "explanation": "Sâu sắc về tư tưởng, tinh tế về cảm thụ nghệ thuật và mượt mà về ngôn ngữ chính là ba trụ cột tạo nên một bài văn điểm cao."
  },
  {
    "id": "L9_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tuyển sinh vào lớp 10: Đọc hiểu & Tiếng Việt",
    "category": "exam",
    "difficulty": "easy",
    "question": "Đọc đoạn thơ: \"Quê hương anh nước mặn đồng chua / Làng tôi nghèo đất cày lên sỏi đá / Anh với tôi đôi người xa lạ / Tự phương trời chẳng hẹn quen nhau.\" (Đồng chí). Cách trả lời ĐÚNG và ĐỦ cho câu hỏi \"Xác định thể thơ và phương thức biểu đạt chính\" là:",
    "options": [
      "Thể thơ lục bát; phương thức biểu đạt chính là thuyết minh",
      "Thể thơ thất ngôn bát cú; phương thức biểu đạt chính là hành chính",
      "Thể thơ tám chữ; phương thức biểu đạt chính là nghị luận",
      "Thể thơ tự do; phương thức biểu đạt chính là biểu cảm"
    ],
    "correctIndex": 3,
    "hint": "Mỗi câu nhận biết trong đề đọc hiểu cần trả lời gọn, trúng, chính xác thuật ngữ.",
    "explanation": "Đoạn thơ có số tiếng không đều (7 - 7 - 6 - 7) thuộc thể tự do và bộc lộ tình cảm đồng chí nên PTBĐ chính là biểu cảm."
  },
  {
    "id": "L9_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tuyển sinh vào lớp 10: Đọc hiểu & Tiếng Việt",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong phần đọc hiểu, khi gặp câu hỏi \"Chỉ ra một phép liên kết hình thức được sử dụng trong đoạn văn sau: ‘Tuổi trẻ là mùa xuân của cuộc đời. Mùa xuân ấy tràn đầy nhựa sống và ước mơ.’\", câu trả lời chuẩn nhất là:",
    "options": [
      "Phép so sánh ngang bằng (\"là\")",
      "Phép lặp từ ngữ (\"mùa xuân\") kết hợp phép thế (\"mùa xuân ấy\")",
      "Phép nhân hóa (\"nhựa sống\")",
      "Phép nói giảm nói tránh (\"ước mơ\")"
    ],
    "correctIndex": 1,
    "hint": "Không nhầm lẫn giữa \"biện pháp tu từ\" và \"phép liên kết câu\".",
    "explanation": "Câu hỏi yêu cầu phép liên kết hình thức giữa hai câu nên đáp án chuẩn là phép lặp từ ngữ (\"mùa xuân\") và phép thế (\"mùa xuân ấy\"); chỉ rõ từ ngữ cụ thể mới đạt điểm tối đa."
  },
  {
    "id": "L9_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tuyển sinh vào lớp 10: Đọc hiểu & Tiếng Việt",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đọc câu văn: \"Sống trên đời, có lẽ ai cũng từng ít nhất một lần vấp ngã.\" Thành phần biệt lập trong câu và tác dụng của nó là gì?",
    "options": [
      "Thành phần phụ chú (\"Sống trên đời\"); giải thích địa điểm",
      "Thành phần gọi - đáp (\"ai\"); thu hút sự chú ý người nghe",
      "Thành phần tình thái (\"có lẽ\"); thể hiện sự phỏng đoán nhẹ nhàng, khách quan, tránh khẳng định áp đặt tuyệt đối",
      "Thành phần cảm thán (\"có lẽ\"); bộc lộ nỗi buồn sâu sắc"
    ],
    "correctIndex": 2,
    "hint": "Phân tích cả tên gọi lẫn sắc thái ý nghĩa.",
    "explanation": "Các đề thi vào 10 thường hỏi kép: gọi tên thành phần biệt lập + nêu ý nghĩa biểu đạt trong ngữ cảnh."
  },
  {
    "id": "L9_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tuyển sinh vào lớp 10: Đọc hiểu & Tiếng Việt",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đọc hai câu thơ: \"Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ\" (Viễn Phương). Khi trả lời câu hỏi thông hiểu về hiệu quả của phép ẩn dụ \"mặt trời trong lăng\", ý nào KHÔNG thể thiếu?",
    "options": [
      "Chỉ khẳng định trong lăng có gắn bóng đèn công suất lớn màu đỏ",
      "Nhận xét câu thơ sử dụng phép chơi chữ đồng âm hài hước",
      "Vừa tôn vinh công lao, ánh sáng tư tưởng vĩ đại của Bác như vầng thái dương, vừa bộc lộ lòng thành kính, biết ơn sâu sắc của tác giả và nhân dân",
      "Giải thích hiện tượng nhật thực xảy ra ở Hà Nội tháng tư"
    ],
    "correctIndex": 2,
    "hint": "Tác dụng tu từ luôn gồm hai vế: nội dung biểu đạt + thái độ tình cảm tác giả.",
    "explanation": "Nêu trọn vẹn giá trị hình tượng (Bác = mặt trời cách mạng) lẫn cảm xúc (ngưỡng mộ, tri ân) giúp giành trọn điểm thông hiểu."
  },
  {
    "id": "L9_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tuyển sinh vào lớp 10: Đọc hiểu & Tiếng Việt",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho đoạn văn đọc hiểu: \"Đừng bao giờ từ bỏ ước mơ chỉ vì mất nhiều thời gian để thực hiện nó. Thời gian rồi cũng sẽ trôi qua thôi.\" Thông điệp cốt lõi nhất đoạn văn gửi gắm là gì?",
    "options": [
      "Nên từ bỏ mọi ước mơ nếu chưa thành công sau một tuần",
      "Hãy kiên trì theo đuổi ước mơ dù chặng đường dài và nhiều thử thách, vì nếu bỏ cuộc thời gian vẫn trôi qua mà ta không đạt được điều mình mong muốn",
      "Chỉ nên đặt ra những ước mơ hoàn toàn không tốn công sức",
      "Thời gian là thứ hoàn toàn không có giá trị trong đời sống"
    ],
    "correctIndex": 1,
    "hint": "Khai thác nghịch lí nhận thức giữa hai câu văn.",
    "explanation": "Thông điệp nhấn mạnh sự chủ động, bền bỉ hành động: thay vì để thời gian trôi đi vô nghĩa, hãy dùng chính thời gian ấy để từng bước chạm tới ước mơ."
  },
  {
    "id": "L9_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tuyển sinh vào lớp 10: Đọc hiểu & Tiếng Việt",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong một đề đọc hiểu văn bản thông tin, câu hỏi \"Tác giả đưa ra các số liệu cụ thể về tỉ lệ tái chế rác thải nhựa nhằm mục đích gì?\" nên trả lời theo hướng nào?",
    "options": [
      "Giúp câu văn có vần điệu mượt mà hơn như thơ lục bát",
      "Tăng tính chính xác, khách quan, đáng tin cậy và tạo sức thuyết phục trực quan cho thực trạng vấn đề được nêu",
      "Che giấu quan điểm của tác giả về môi trường",
      "Làm bài viết có nhiều chữ số trông giống sách Toán học hơn"
    ],
    "correctIndex": 1,
    "hint": "Tác dụng đặc trưng của số liệu trong văn bản thông tin và nghị luận.",
    "explanation": "Số liệu kiểm chứng được luôn củng cố độ tin cậy của lập luận và giúp người đọc hình dung rõ quy mô sự việc."
  },
  {
    "id": "L9_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tuyển sinh vào lớp 10: Đọc hiểu & Tiếng Việt",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đọc đoạn thoại: \"– Tối nay mình ra công viên đi dạo nhé? – Tớ còn một chồng bài tập Ngữ văn chưa làm xong.\" Câu trả lời chứa hàm ý gì?",
    "options": [
      "Lời đồng ý vui vẻ sẽ đi dạo ngay lập tức",
      "Lời từ chối khéo léo vì phải ở nhà hoàn thành bài tập",
      "Lời khoe khoang mình học rất giỏi môn Ngữ văn",
      "Lời hỏi mượn vở bài tập Ngữ văn của bạn"
    ],
    "correctIndex": 1,
    "hint": "Suy luận dựa vào mục đích từ chối lịch sự (giữ thể diện cho người mời).",
    "explanation": "Câu trả lời tôn trọng phương châm lịch sự nhờ cách diễn đạt hàm ý thay vì nói thẳng \"Tớ không đi đâu\"."
  },
  {
    "id": "L9_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tuyển sinh vào lớp 10: Đọc hiểu & Tiếng Việt",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi trả lời câu hỏi vận dụng trong phần Đọc hiểu: \"Em có đồng ý với ý kiến ‘Thất bại là điều đáng sợ nhất của tuổi trẻ’ không? Lí giải khoảng 3 - 5 dòng\", cách trình bày đạt điểm tối đa là:",
    "options": [
      "Khẳng định rõ quan điểm (Đồng tình / Không đồng tình / Đồng tình một phần) → Đưa ra 2 - 3 lí lẽ thuyết phục, logic, nhân văn → Đúng dung lượng 3 - 5 dòng",
      "Chỉ ghi hai chữ \"Không đồng tình\" mà không hề giải thích gì thêm",
      "Viết mập mờ \"có thể đúng mà cũng có thể sai\" không dám nêu chính kiến",
      "Chép lại toàn bộ đoạn văn đọc hiểu mà không trả lời câu hỏi"
    ],
    "correctIndex": 0,
    "hint": "Luôn có bước 1 (chốt chính kiến) và bước 2 (lí giải thuyết phục).",
    "explanation": "Một câu trả lời ngắn gọn, rõ lập trường và có lí lẽ chặt chẽ chắc chắn chiếm trọn điểm câu hỏi phân hóa."
  },
  {
    "id": "L9_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tuyển sinh vào lớp 10: Đọc hiểu & Tiếng Việt",
    "category": "exam",
    "difficulty": "hard",
    "question": "Câu văn nào sau đây chuyển đổi từ câu trực tiếp sang câu gián tiếp bị SAI về quy tắc ngữ pháp hoặc ngữ nghĩa?",
    "options": [
      "Chủ tịch Hồ Chí Minh khẳng định rằng tôi sẽ không bao giờ chịu mất nước.",
      "Chủ tịch Hồ Chí Minh khẳng định rằng nhân dân ta sẽ không bao giờ chịu mất nước.",
      "Anh thanh niên vui vẻ chia sẻ rằng khi làm việc, anh thấy mình và công việc là đôi.",
      "Ông Hai tự nhủ rằng làng thì yêu thật, nhưng làng theo Tây mất rồi thì phải thù."
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra sự thay đổi đại từ xưng hô cho khớp với ngôi kể.",
    "explanation": "Câu sai vì giữ nhầm đại từ \"tôi\" (nói về người viết) thay vì đổi cho đúng chủ thể phát ngôn là Người / nhân dân ta."
  },
  {
    "id": "L9_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Luyện đề tuyển sinh vào lớp 10: Đọc hiểu & Tiếng Việt",
    "category": "exam",
    "difficulty": "hard",
    "question": "Chiến thuật phân bổ thời gian tối ưu nhất cho một đề thi tuyển sinh vào lớp 10 môn Ngữ văn (120 phút: Đọc hiểu 3đ – NLXH 2đ – NLVH 5đ) là:",
    "options": [
      "Đọc hiểu khoảng 20 - 25 phút → Đoạn NLXH khoảng 20 - 25 phút → Bài NLVH khoảng 60 - 65 phút → Đọc soát lỗi toàn bài 5 - 10 phút",
      "Làm bài NLVH trước suốt 115 phút rồi viết qua loa hai câu đầu",
      "Dành 90 phút cho câu Đọc hiểu rồi bỏ trống bài NLVH",
      "Nộp bài sớm sau 60 phút để không bị mỏi tay"
    ],
    "correctIndex": 0,
    "hint": "Phân bổ tỉ lệ thời gian tương ứng với trọng số điểm số.",
    "explanation": "Quản trị thời gian khoa học bảo đảm không bị hụt giờ ở phần chiếm điểm cao nhất (NLVH) và luôn có phút cuối kiểm tra chính tả, trích dẫn."
  },
  {
    "id": "L9_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp tuyển sinh vào lớp 10 môn Ngữ văn",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhận định nào sau đây ĐÚNG khi ghép tác giả – giai đoạn sáng tác – tác phẩm tiêu biểu trong chương trình Ngữ văn 9?",
    "options": [
      "Nguyễn Dữ (thế kỉ XVI) – \"Chuyện người con gái Nam Xương\"; Chính Hữu (kháng chiến chống Pháp) – \"Đồng chí\"; Thanh Hải (sau 1975) – \"Mùa xuân nho nhỏ\"",
      "Nguyễn Quang Sáng (thế kỉ XVII) – \"Chiếc lược ngà\"; Bằng Việt (thế kỉ XVIII) – \"Bếp lửa\"",
      "Nguyễn Du (thế kỉ XX) – \"Truyện Kiều\"; Kim Lân (thế kỉ XVI) – \"Làng\"",
      "Phạm Tiến Duật (thế kỉ XVIII) – \"Bài thơ về tiểu đội xe không kính\"; Hữu Thỉnh (thế kỉ XIX) – \"Sang thu\""
    ],
    "correctIndex": 0,
    "hint": "Rà soát mạch lịch sử văn học Việt Nam từ trung đại đến hiện đại.",
    "explanation": "Trình tự lịch sử chính xác giúp liên hệ bối cảnh sáng tác chuẩn xác tuyệt đối khi làm bài thi."
  },
  {
    "id": "L9_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp tuyển sinh vào lớp 10 môn Ngữ văn",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong các cặp thể thơ – tác phẩm sau, cặp nào ghép KHÔNG ĐÚNG?",
    "options": [
      "Thơ tự do – \"Đồng chí\" (Chính Hữu)",
      "Thơ lục bát – \"Viếng lăng Bác\" (Viễn Phương)",
      "Thơ năm chữ – \"Sang thu\" (Hữu Thỉnh)",
      "Thơ năm chữ – \"Ánh trăng\" (Nguyễn Duy)"
    ],
    "correctIndex": 1,
    "hint": "Nhớ câu mở đầu \"Viếng lăng Bác\": \"Con ở miền Nam ra thăm lăng Bác / Đã thấy trong sương hàng tre bát ngát\".",
    "explanation": "\"Viếng lăng Bác\" được viết theo thể thơ tám chữ biến thể (có câu 7, 9 tiếng), không phải thể thơ lục bát."
  },
  {
    "id": "L9_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp tuyển sinh vào lớp 10 môn Ngữ văn",
    "category": "exam",
    "difficulty": "medium",
    "question": "Từ biểu tượng \"Đầu súng trăng treo\" (Chính Hữu), \"một trái tim\" (Phạm Tiến Duật) đến \"mùa xuân nho nhỏ\" (Thanh Hải), sợi chỉ đỏ tư tưởng xuyên suốt nền thơ ca cách mạng Việt Nam là gì?",
    "options": [
      "Nỗi tuyệt vọng cô độc trước số phận con người nhỏ bé",
      "Sự châm biếm gay gắt lối sống lao động bình dị",
      "Khát vọng ẩn dật nơi rừng núi tránh xa thế sự",
      "Lòng yêu nước nồng nàn, tinh thần hi sinh lạc quan và khát vọng cống hiến trọn vẹn cho Tổ quốc, nhân dân"
    ],
    "correctIndex": 3,
    "hint": "Khái quát vẻ đẹp chung của con người Việt Nam qua các thời kì.",
    "explanation": "Dù trong chiến tranh khói lửa hay những năm xây dựng hòa bình, thơ ca Việt Nam luôn tỏa sáng chủ nghĩa anh hùng và lẽ sống dâng hiến."
  },
  {
    "id": "L9_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp tuyển sinh vào lớp 10 môn Ngữ văn",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đặt cạnh nhau hai nhân vật Vũ Nương (\"Chuyện người con gái Nam Xương\") và Thúy Kiều (\"Truyện Kiều\"), nhận định nào phản ánh đúng vẻ đẹp và bi kịch của họ?",
    "options": [
      "Cả hai đều được hưởng cuộc sống giàu sang bình yên suốt đời không chút sóng gió",
      "Cả hai đều tài sắc, hiếu hạnh, giàu lòng tự trọng và thủy chung nhưng đều trở thành nạn nhân đau xót của lễ giáo phong kiến và xã hội bất công",
      "Cả hai đều được khắc họa bằng thể thơ tự do hiện đại",
      "Cả hai đều dùng mưu kế gian xảo để hãm hại người thân trong gia đình"
    ],
    "correctIndex": 1,
    "hint": "Tổng kết giá trị nhân đạo của văn học trung đại lớp 9.",
    "explanation": "Tiếng nói thương xót và bênh vực quyền sống, quyền hạnh phúc của người phụ nữ là đỉnh cao nhân bản của cả Nguyễn Dữ lẫn Nguyễn Du."
  },
  {
    "id": "L9_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp tuyển sinh vào lớp 10 môn Ngữ văn",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong đoạn thơ: \"Mọc giữa dòng sông xanh / Một bông hoa tím biếc / Ơi con chim chiền chiện / Hót chi mà vang trời\" (Thanh Hải), những từ ngữ/cấu trúc nào tạo nên không khí rộn ràng tươi mới?",
    "options": [
      "Các hình ảnh tối tăm gợi không khí mùa đông lạnh lẽo",
      "Phép liệt kê tên các loại nhạc cụ dân tộc",
      "Đảo ngữ (\"Mọc\"), cặp màu tươi sáng (\"xanh\" – \"tím biếc\"), tiếng gọi thiết tha (\"Ơi con chim chiền chiện\") và câu hỏi tu từ âu yếm (\"Hót chi mà vang trời\")",
      "Chỉ toàn từ Hán Việt cổ kính khó hiểu"
    ],
    "correctIndex": 2,
    "hint": "Đọc to khổ thơ để cảm nhận màu sắc, âm thanh và nhạc điệu.",
    "explanation": "Sự phối hợp hoàn hảo giữa nghệ thuật tạo hình (màu sắc) và thính giác (tiếng chim hót vang trời) mở ra bức tranh xuân đầy sức sống."
  },
  {
    "id": "L9_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp tuyển sinh vào lớp 10 môn Ngữ văn",
    "category": "exam",
    "difficulty": "medium",
    "question": "Xác định chuỗi biện pháp tu từ đúng thứ tự trong hai câu thơ: \"Quê hương là chùm khế ngọt / Cho con trèo hái mỗi ngày / Quê hương là đường đi học / Con về rợp bướm vàng bay\" (Đỗ Trung Quân).",
    "options": [
      "Câu đặc biệt kết hợp thành phần phụ chú",
      "Điệp ngữ (\"Quê hương là\") kết hợp so sánh (\"là chùm khế ngọt\", \"là đường đi học\")",
      "Châm biếm trào phúng kết hợp liệt kê",
      "Nói giảm nói tránh kết hợp chơi chữ đồng âm"
    ],
    "correctIndex": 1,
    "hint": "Chú ý cấu trúc mở đầu lặp lại hai lần \"Quê hương là...\".",
    "explanation": "Điệp ngữ kết hợp so sánh biến khái niệm \"quê hương\" trừu tượng trở nên cụ thể, thân thuộc và ngọt ngào như kỉ niệm tuổi thơ."
  },
  {
    "id": "L9_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp tuyển sinh vào lớp 10 môn Ngữ văn",
    "category": "exam",
    "difficulty": "medium",
    "question": "Câu văn nào sau đây phù hợp nhất với yêu cầu của văn bản nghị luận về chủ đề \"trách nhiệm của thế hệ trẻ với môi trường xanh\"?",
    "options": [
      "Chiều qua em thấy một chú chó chạy ngang qua thùng rác rất nhanh.",
      "Bảo vệ môi trường không bắt đầu từ những khẩu hiệu xa vời mà từ chính thói quen phân loại rác, tiết kiệm điện nước và nói không với nhựa dùng một lần của mỗi người trẻ hôm nay.",
      "Môi trường xanh là có rất nhiều cây xanh trên đường phố và hoa cỏ trong công viên.",
      "Nước sạch có công thức hóa học gồm hai nguyên tử hiđrô và một nguyên tử ôxi."
    ],
    "correctIndex": 1,
    "hint": "Cần có giọng điệu lập luận, hướng tới thay đổi nhận thức và hành động cụ thể.",
    "explanation": "Câu văn kết hợp phản bác lối hô hào hình thức với lời kêu gọi hành động thực tiễn rõ ràng."
  },
  {
    "id": "L9_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp tuyển sinh vào lớp 10 môn Ngữ văn",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong truyện ngắn \"Chiếc lược ngà\", chi tiết bé Thu kiêu hãnh không nhận ba trước khi biết sự thật về vết thẹo, và chi tiết ông Sáu cặm cụi làm chiếc lược ngà trong rừng đều cùng hội tụ về ý nghĩa lớn nào?",
    "options": [
      "Chứng minh nghề thủ công làm lược ở miền Nam rất phát triển",
      "Nhấn mạnh rằng thời gian sẽ làm phai nhạt hoàn toàn tình cảm gia đình",
      "Cho thấy cả hai cha con đều có tính cách nóng nảy khó gần",
      "Vừa tố cáo sâu sắc chiến tranh tàn bạo gây chia lìa, biến dạng cả gương mặt con người, vừa tôn vinh tình phụ tử thiêng liêng không gì hủy diệt nổi"
    ],
    "correctIndex": 3,
    "hint": "Luôn soi chiếu tình huống cá nhân trong bối cảnh lớn của chiến tranh.",
    "explanation": "Sự nghiệt ngã của chiến tranh càng làm nổi bật sức sống bất diệt và vẻ đẹp cao cả của tình cha con."
  },
  {
    "id": "L9_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp tuyển sinh vào lớp 10 môn Ngữ văn",
    "category": "exam",
    "difficulty": "hard",
    "question": "Đọc câu thơ: \"Sấm cũng bớt bất ngờ / Trên hàng cây đứng tuổi\" (Sang thu). Nếu phải chọn một câu liên hệ nghị luận xã hội ngắn gọn phù hợp nhất với tầng nghĩa triết lí của hai câu thơ này, câu nào chuẩn xác?",
    "options": [
      "Mỗi va vấp và trải nghiệm trên đường đời đều là chất liệu quý giá giúp con người rèn luyện bản lĩnh vững vàng, bình tĩnh trước sóng gió.",
      "Thời tiết Việt Nam đang biến đổi nhanh chóng cần được dự báo chính xác.",
      "Chúng ta nên trồng thật nhiều cây xanh để tránh sấm sét vào mùa thu.",
      "Người lớn tuổi luôn sống an nhàn và không bao giờ gặp bất kì khó khăn nào."
    ],
    "correctIndex": 0,
    "hint": "Gắn tầng nghĩa ẩn dụ nhân sinh với thông điệp trưởng thành.",
    "explanation": "Kết nối tự nhiên từ triết lí văn chương sang bài học cuộc sống là kĩ năng nâng tầm cực kì đắt giá trong bài thi tuyển sinh vào 10."
  },
  {
    "id": "L9_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp tuyển sinh vào lớp 10 môn Ngữ văn",
    "category": "exam",
    "difficulty": "hard",
    "question": "Để đạt kết quả cao nhất trong kì thi tuyển sinh vào lớp 10 môn Ngữ văn theo định hướng GDPT 2018, ba trụ cột năng lực học sinh cần rèn luyện vững chắc nhất là gì?",
    "options": [
      "Học thuộc lòng nguyên văn mười quyển sách văn mẫu – Viết chữ thật nhanh không cần suy nghĩ – Bỏ qua phần Tiếng Việt",
      "Chỉ ôn duy nhất thơ trung đại – Không đọc văn bản thông tin – Bỏ qua luyện viết đoạn 200 chữ",
      "Đoán trước một đề duy nhất rồi chỉ học tủ đúng một bài thơ",
      "Năng lực đọc hiểu văn bản theo thể loại (kể cả ngữ liệu mới) – Năng lực thực hành Tiếng Việt chuẩn xác – Năng lực viết đoạn NLXH và bài văn NLVH mạch lạc, sâu sắc, giàu cảm xúc"
    ],
    "correctIndex": 3,
    "hint": "Hướng tới năng lực thực chất, không học tủ học vẹt.",
    "explanation": "Nắm chắc phương pháp đọc - hiểu - cảm thụ - lập luận - diễn đạt giúp học sinh tự tin chinh phục mọi đề thi tuyển sinh vào lớp 10."
  }
];

export const getQuestionsByWeekLit9 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_LIT9.filter(q => q.week === num);
};

export const getFilteredQuestionsLit9 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_LIT9];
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
