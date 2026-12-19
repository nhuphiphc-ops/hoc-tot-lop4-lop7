// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH NGỮ VĂN 10 LỚP 10
// CHUẨN CHƯƠNG TRÌNH GDPT 2026 (KẾT NỐI TRI THỨC / CÁNH DIỀU / CHÂN TRỜI SÁNG TẠO)
// 35 TUẦN HỌC - 350 BÀI TẬP CỤ THỂ, BÀI TOÁN TÍNH TOÁN, CÔNG THỨC & LỜI GIẢI CHI TIẾT

export const STAGES_LIT10 = [
  {
    "id": 1,
    "title": "Chặng 1: Thần Thoại, Sử Thi & Văn Học Dân Gian",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Đăm Săn, Héc-to từ biệt Ăng-đrô-mác, thần thoại Hy Lạp và Việt Nam",
    "icon": "BookOpen",
    "color": "from-rose-600 to-purple-700"
  },
  {
    "id": 2,
    "title": "Chặng 2: Thơ Trữ Tình & Nghệ Thuật Sân Khấu Truyền Thống",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Cảm xúc mùa thu, Chùm thơ hai-cư, chèo cổ và tuồng truyền thống",
    "icon": "Feather",
    "color": "from-purple-600 to-pink-600"
  },
  {
    "id": 3,
    "title": "Chặng 3: Văn Bản Nghị Luận & Văn Học Trung Đại",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Bình Ngô đại cáo, Phú sông Bạch Đằng, văn bản thông tin hiện đại",
    "icon": "Award",
    "color": "from-amber-600 to-orange-600"
  },
  {
    "id": 4,
    "title": "Chặng 4: Kỹ Năng Đọc Hiểu & Ôn Tập Tổng Hợp 10",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Phương pháp viết bài văn nghị luận phân tích đánh giá một tác phẩm văn học",
    "icon": "GraduationCap",
    "color": "from-emerald-600 to-teal-700"
  }
];

export const TOPIC_CATEGORIES_LIT10 = [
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

export const WEEKS_METADATA_LIT10 = {
  "1": {
    "title": "Thần thoại Việt Nam: Khái quát & Thần Trụ Trời",
    "stageId": 1,
    "category": "theory",
    "desc": "Đặc trưng thể loại thần thoại suy nguyên, không gian – thời gian thần thoại và hình tượng Thần Trụ Trời kiến tạo trời đất"
  },
  "2": {
    "title": "Thần thoại Hy Lạp: Prô-mê-tê và loài người & Hê-ra-clét",
    "stageId": 1,
    "category": "application",
    "desc": "Khám phá tư duy thần thoại phương Tây, hình tượng vị thần sáng tạo Prô-mê-tê và người anh hùng Hê-ra-clét qua các kỳ công"
  },
  "3": {
    "title": "Sử thi Việt Nam: Đăm Săn (Chiến thắng Mtao Mxây)",
    "stageId": 1,
    "category": "theory",
    "desc": "Đặc trưng sử thi anh hùng Tây Nguyên (Khan), vẻ đẹp anh hùng cộng đồng Đăm Săn và nghệ thuật so sánh, phóng đại"
  },
  "4": {
    "title": "Sử thi Hy Lạp: Ô-đi-xê & I-li-át (Héc-to từ biệt Ăng-đrô-mác)",
    "stageId": 1,
    "category": "application",
    "desc": "Hình tượng người anh hùng trí tuệ Ô-đi-xê, vẻ đẹp trách nhiệm và tình yêu gia đình của Héc-to trong sử thi Hô-me-rơ"
  },
  "5": {
    "title": "Sử thi Ấn Độ: Ra-ma-ya-na & So sánh sử thi thế giới",
    "stageId": 1,
    "category": "application",
    "desc": "Đoạn trích Ra-ma buộc tội, lý tưởng bổn phận (Dharma) của người anh hùng và vẻ đẹp chung thủy của nàng Xi-ta"
  },
  "6": {
    "title": "Ca dao yêu thương tình nghĩa & Ca dao hài hước",
    "stageId": 1,
    "category": "theory",
    "desc": "Tiếng hát tình cảm của nhân dân lao động, nghệ thuật ẩn dụ, biểu tượng truyền thống và tiếng cười trào lộng trong ca dao"
  },
  "7": {
    "title": "Truyền thuyết & Truyện cổ tích Việt Nam",
    "stageId": 1,
    "category": "application",
    "desc": "Bài học giữ nước từ An Dương Vương – Mị Châu – Trọng Thủy và ước mơ công bằng trong truyện cổ tích Tấm Cám"
  },
  "8": {
    "title": "Truyện ngụ ngôn, tục ngữ & Nghệ thuật tự sự dân gian",
    "stageId": 1,
    "category": "advanced",
    "desc": "Triết lí nhân sinh sâu sắc qua truyện ngụ ngôn, cấu trúc cô đọng của tục ngữ và thủ pháp nghệ thuật tự sự dân gian"
  },
  "9": {
    "title": "Ôn tập & Tổng hợp Chặng 1: Thần thoại, Sử thi & Văn học dân gian",
    "stageId": 1,
    "category": "exam",
    "desc": "Hệ thống hóa kiến thức, so sánh đặc trưng thể loại và rèn luyện kỹ năng giải đề tổng hợp Chặng 1"
  },
  "10": {
    "title": "Thơ Đường luật: Cảm xúc mùa thu (Thu hứng) & Hoàng Hạc lâu",
    "stageId": 2,
    "category": "theory",
    "desc": "Thi luật Đường luật thất ngôn bát cú, bút pháp tả cảnh ngụ tình trong Thu hứng (Đỗ Phủ) và nỗi hoài hương trong Hoàng Hạc lâu"
  },
  "11": {
    "title": "Chùm thơ Hai-cư Nhật Bản & Nghệ thuật cô đọng",
    "stageId": 2,
    "category": "application",
    "desc": "Cấu trúc 5-7-5, quý ngữ, cảm thức u huyền – tĩnh lặng trong thơ Hai-cư của Ba-sô, Bu-sơn và Ít-sa"
  },
  "12": {
    "title": "Thơ trung đại Việt Nam: Cảnh ngày hè & Nhàn",
    "stageId": 2,
    "category": "theory",
    "desc": "Tâm hồn yêu thiên nhiên, lòng ưu ái dân nước của Nguyễn Trãi và triết lí sống thuận tự nhiên của Nguyễn Bỉnh Khiêm"
  },
  "13": {
    "title": "Thơ Việt Nam hiện đại: Mùa xuân chín, Thơ duyên & Chiều xuân",
    "stageId": 2,
    "category": "application",
    "desc": "Vẻ đẹp tươi mới, tinh tế của ngôn từ Thơ Mới qua Hàn Mặc Tử, Xuân Diệu và Anh Thơ"
  },
  "14": {
    "title": "Thơ trữ tình hiện đại: Nắng mới, Gặp lá cơm nếp & Con đường mùa đông",
    "stageId": 2,
    "category": "application",
    "desc": "Ký ức mẫu tử, tình quê hương và nỗi buồn man mác lãng mạn trong thơ Việt Nam và thơ thế giới hiện đại"
  },
  "15": {
    "title": "Nghệ thuật sân khấu Chèo truyền thống: Quan Âm Thị Kính",
    "stageId": 2,
    "category": "theory",
    "desc": "Đặc trưng sân khấu Chèo cổ Bắc Bộ, kịch bản tích trò và hình tượng Thị Mầu trong đoạn trích Thị Mầu lên chùa"
  },
  "16": {
    "title": "Chèo cổ: Nỗi oan Thị Kính & Xúy Vân giả dại (Kim Nham)",
    "stageId": 2,
    "category": "application",
    "desc": "Giá trị nhân đạo sâu sắc, nỗi oan khuất và khát vọng hạnh phúc của người phụ nữ trong sân khấu Chèo cổ"
  },
  "17": {
    "title": "Nghệ thuật Tuồng truyền thống: Nghêu, Sò, Ốc, Hến & Sơn Hậu",
    "stageId": 2,
    "category": "advanced",
    "desc": "Tiếng cười đả kích quan lại phong kiến trong tuồng đồ và vẻ đẹp trung nghĩa, bi tráng trong tuồng pho"
  },
  "18": {
    "title": "Ôn tập & Tổng hợp Chặng 2 (HK1): Thơ trữ tình & Sân khấu truyền thống",
    "stageId": 2,
    "category": "exam",
    "desc": "Củng cố thi pháp thơ Đường, thơ Hai-cư, thơ hiện đại cùng đặc trưng Chèo, Tuồng và kiểm tra cuối học kì 1"
  },
  "19": {
    "title": "Tác gia Nguyễn Trãi: Cuộc đời, nhân cách & Sự nghiệp văn học",
    "stageId": 3,
    "category": "theory",
    "desc": "Tầm vóc anh hùng dân tộc, danh nhân văn hóa thế giới và hai mạch cảm hứng yêu nước – nhân nghĩa trong thơ văn Nguyễn Trãi"
  },
  "20": {
    "title": "Bình Ngô đại cáo: Luận đề chính nghĩa & Bản cáo trạng tội ác",
    "stageId": 3,
    "category": "application",
    "desc": "Khẳng định chân lí độc lập dân tộc, tư tưởng nhân nghĩa yên dân và tố cáo tội ác tàn bạo của giặc Minh"
  },
  "21": {
    "title": "Bình Ngô đại cáo: Nghệ thuật hùng biện & Khúc khải hoàn",
    "stageId": 3,
    "category": "advanced",
    "desc": "Hình tượng chủ tướng Lê Lợi, diễn biến cuộc khởi nghĩa Lam Sơn và bút pháp văn biền ngẫu mẫu mực của áng thiên cổ hùng văn"
  },
  "22": {
    "title": "Văn nghị luận trung đại: Hiền tài là nguyên khí của quốc gia",
    "stageId": 3,
    "category": "theory",
    "desc": "Quan điểm trọng dụng nhân tài của Thân Nhân Trung và nghệ thuật lập luận chặt chẽ, trang trọng của văn bia cổ"
  },
  "23": {
    "title": "Phú sông Bạch Đằng (Trương Hán Siêu) & Hào khí Đông A",
    "stageId": 3,
    "category": "application",
    "desc": "Đặc trưng thể phú, hình tượng dòng sông lịch sử, đối thoại giữa khách và các bô lão cùng triết lí về vai trò con người"
  },
  "24": {
    "title": "Văn nghị luận hiện đại: Yêu và đồng cảm & Chữ bầu lên nhà thơ",
    "stageId": 3,
    "category": "theory",
    "desc": "Cấu trúc luận điểm – lí lẽ – bằng chứng trong nghị luận nghệ thuật, vai trò của sự đồng cảm và lao động ngôn từ"
  },
  "25": {
    "title": "Văn bản thông tin hiện đại & Phương tiện phi ngôn ngữ",
    "stageId": 3,
    "category": "application",
    "desc": "Đặc điểm bản tin, báo cáo, văn bản đa phương thức và vai trò của sa-pô, sơ đồ, hình ảnh, số liệu trong truyền đạt thông tin"
  },
  "26": {
    "title": "Truyện ngắn hiện đại: Người ở bến sông Châu & Dưới bóng hoàng lan",
    "stageId": 3,
    "category": "advanced",
    "desc": "Phân tích tâm lí nhân vật, nghệ thuật kể chuyện giàu chất thơ và ý nghĩa biểu tượng trong truyện ngắn hiện đại"
  },
  "27": {
    "title": "Ôn tập & Tổng hợp Chặng 3: Nghị luận, Văn học trung đại & Văn bản thông tin",
    "stageId": 3,
    "category": "exam",
    "desc": "Tổng hợp hệ thống luận điểm, giá trị nội dung và nghệ thuật của Nguyễn Trãi, Trương Hán Siêu, Thân Nhân Trung và văn bản hiện đại"
  },
  "28": {
    "title": "Thực hành Tiếng Việt: Lỗi dùng từ, lỗi trật tự từ & Lỗi câu",
    "stageId": 4,
    "category": "theory",
    "desc": "Nhận diện và khắc phục lỗi lặp từ, dùng từ sai nghĩa, sai phong cách, lỗi trật tự từ và câu thiếu thành phần nòng cốt"
  },
  "29": {
    "title": "Thực hành Tiếng Việt: Biện pháp tu từ & Liên kết văn bản",
    "stageId": 4,
    "category": "application",
    "desc": "Phân tích hiệu quả của biện pháp chêm xen, liệt kê, ẩn dụ, hoán dụ, phép đối và các phép liên kết câu, đoạn văn"
  },
  "30": {
    "title": "Thực hành Tiếng Việt: Từ Hán Việt, trích dẫn & Cước chú",
    "stageId": 4,
    "category": "application",
    "desc": "Sử dụng hiệu quả từ Hán Việt, nắm vững quy tắc trích dẫn, ghi cước chú và dấu hiệu đánh dấu phần bị tỉnh lược"
  },
  "31": {
    "title": "Kỹ năng đọc hiểu văn bản: Thể loại, ngôi kể & Điểm nhìn",
    "stageId": 4,
    "category": "theory",
    "desc": "Phương pháp xác định phương thức biểu đạt, phong cách ngôn ngữ, ngôi kể, điểm nhìn và thông điệp của ngữ liệu đọc hiểu"
  },
  "32": {
    "title": "Kỹ năng viết nghị luận phân tích, đánh giá tác phẩm văn học",
    "stageId": 4,
    "category": "application",
    "desc": "Quy trình lập dàn ý, triển khai luận điểm theo đặc trưng thể loại thơ – truyện và đánh giá giá trị nội dung, nghệ thuật"
  },
  "33": {
    "title": "Kỹ năng viết nghị luận xã hội & Báo cáo nghiên cứu",
    "stageId": 4,
    "category": "advanced",
    "desc": "Xây dựng bài luận thuyết phục một vấn đề xã hội, viết báo cáo nghiên cứu có hệ thống trích dẫn và tài liệu tham khảo chuẩn"
  },
  "34": {
    "title": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 1 (Đọc hiểu & Tiếng Việt)",
    "stageId": 4,
    "category": "exam",
    "desc": "Luyện tập đề tổng hợp tập trung vào kỹ năng đọc hiểu ngữ liệu mới và thực hành tiếng Việt nâng cao"
  },
  "35": {
    "title": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 2 (Tổng hợp cả năm)",
    "stageId": 4,
    "category": "exam",
    "desc": "Kiểm tra toàn diện kiến thức cả năm: thần thoại, sử thi, thơ trữ tình, chèo – tuồng, văn nghị luận và kỹ năng tạo lập văn bản"
  }
};

export const QUESTION_BANK_LIT10 = [
  {
    "id": "L10_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Việt Nam: Khái quát & Thần Trụ Trời",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thần thoại là thể loại văn học dân gian ra đời nhằm mục đích chính nào sau đây?",
    "options": [
      "Phản ánh hiện thực xã hội phong kiến thông qua tiếng cười châm biếm",
      "Bày tỏ tâm trạng sầu muộn cá nhân của tầng lớp trí thức nho sĩ",
      "Ghi chép chính xác biên niên sử các triều đại và nhân vật lịch sử",
      "Lý giải nguồn gốc vũ trụ, hiện tượng tự nhiên và đời sống con người theo tư duy nguyên thủy"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại chức năng nhận thức và lý giải thế giới của người xưa.",
    "explanation": "Thần thoại hình thành trong xã hội nguyên thủy, phản ánh cách con người giải thích sự hình thành trời đất, muôn loài và các hiện tượng tự nhiên bằng trí tưởng tượng kỳ vĩ."
  },
  {
    "id": "L10_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Việt Nam: Khái quát & Thần Trụ Trời",
    "category": "theory",
    "difficulty": "easy",
    "question": "Truyện 'Thần Trụ Trời' thuộc nhóm thần thoại nào?",
    "options": [
      "Thần thoại anh hùng chiến đấu chống ngoại xâm",
      "Thần thoại sáng tạo văn hóa và nghề thủ công",
      "Thần thoại thế sự phản ánh mâu thuẫn gia đình",
      "Thần thoại suy nguyên (giải thích nguồn gốc vũ trụ và vạn vật)"
    ],
    "correctIndex": 3,
    "hint": "Tác phẩm kể về việc phân chia trời và đất thuở hồng hoang.",
    "explanation": "'Thần Trụ Trời' là thần thoại suy nguyên tiêu biểu của người Việt, lý giải quá trình tách rời trời và đất cũng như sự hình thành núi non, biển cả."
  },
  {
    "id": "L10_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Việt Nam: Khái quát & Thần Trụ Trời",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc điểm nổi bật về không gian trong thần thoại 'Thần Trụ Trời' là gì?",
    "options": [
      "Không gian vũ trụ bao la, sơ khai, chưa có sự phân định rõ rệt giữa trời và đất",
      "Không gian làng quê Bắc Bộ thanh bình, chật hẹp quanh lũy tre",
      "Không gian đô thị hiện đại với nhiều sinh hoạt công nghiệp",
      "Không gian cung đình nguy nga, tráng lệ với nhiều lễ nghi"
    ],
    "correctIndex": 0,
    "hint": "Liên tưởng đến khung cảnh hỗn mang trước khi có cột đá chống trời.",
    "explanation": "Không gian thần thoại mang tầm vóc vũ trụ, hoang sơ và kỳ vĩ, nơi trời đất còn lẫn lộn trong một đám hỗn độn tối tăm."
  },
  {
    "id": "L10_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Việt Nam: Khái quát & Thần Trụ Trời",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong 'Thần Trụ Trời', hành động đắp cột đá chống trời rồi phá cột ném đi có ý nghĩa lý giải điều gì?",
    "options": [
      "Sự hình thành các hòn đảo, gò đống, núi non và vùng trũng tạo nên địa hình Trái Đất",
      "Nguyên nhân xuất hiện nạn lụt hàng năm ở đồng bằng sông Hồng",
      "Nguồn gốc của hiện tượng nhật thực và nguyệt thực trên bầu trời",
      "Quy luật thay đổi bốn mùa xuân, hạ, thu, đông trong năm"
    ],
    "correctIndex": 0,
    "hint": "Theo dõi xem các mảnh đá văng ra đã biến thành gì.",
    "explanation": "Khi thần phá cột đá, những mảnh đất đá văng khắp nơi tạo thành hòn núi, gò đống, hòn đảo; chỗ thần đào đất đắp cột trở thành biển rộng."
  },
  {
    "id": "L10_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Việt Nam: Khái quát & Thần Trụ Trời",
    "category": "application",
    "difficulty": "medium",
    "question": "Thời gian trong thần thoại thường mang tính chất nào?",
    "options": [
      "Thời gian tuyến tính có ghi rõ ngày, tháng, năm theo lịch sử",
      "Thời gian ngắn ngủi diễn ra trong một đêm trăng tròn",
      "Thời gian tuần hoàn lặp lại theo từng mùa vụ nông nghiệp",
      "Thời gian phiếm chỉ, cổ sơ, không xác định được mốc năm tháng cụ thể"
    ],
    "correctIndex": 3,
    "hint": "Truyện thường mở đầu bằng những cụm từ như 'thuở ấy', 'trước khi có trời đất'.",
    "explanation": "Thời gian thần thoại mang tính quá khứ tuyệt đối, phiếm chỉ và vĩnh hằng, gắn với buổi bình minh của vũ trụ."
  },
  {
    "id": "L10_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Việt Nam: Khái quát & Thần Trụ Trời",
    "category": "application",
    "difficulty": "medium",
    "question": "Dấu hiệu nghệ thuật nào thể hiện rõ tư duy phóng đại kỳ vĩ khi miêu tả Thần Trụ Trời?",
    "options": [
      "Thần cao lớn khôn lường, bước một bước từ vùng này sang vùng nọ, đội trời lên bằng đầu",
      "Thần mặc áo gấm thêu rồng, đi kiệu tám người khiêng qua cổng thành",
      "Thần sử dụng máy móc cơ khí để đo đạc độ cao của bầu trời",
      "Thần có giọng nói trầm buồn và thường làm thơ về cảnh hoàng hôn"
    ],
    "correctIndex": 0,
    "hint": "Chú ý tầm vóc và sức mạnh phi thường của vị thần.",
    "explanation": "Biện pháp phóng đại giúp người xưa khắc họa vẻ đẹp siêu nhiên, sức lao động vĩ đại của nhân vật kiến tạo vũ trụ."
  },
  {
    "id": "L10_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Việt Nam: Khái quát & Thần Trụ Trời",
    "category": "application",
    "difficulty": "medium",
    "question": "Cốt truyện của thần thoại 'Thần Trụ Trời' thường có kết cấu như thế nào?",
    "options": [
      "Phức tạp, đa tuyến với hàng chục nhân vật và nhiều biến cố đan xen",
      "Xây dựng theo trình tự hồi tưởng từ hiện tại quay ngược về quá khứ",
      "Tuân theo cấu trúc năm màn kịch cổ điển có mở nút và thắt nút",
      "Đơn giản, đơn tuyến, xoay quanh một hành động kiến tạo trung tâm của một vị thần"
    ],
    "correctIndex": 3,
    "hint": "So sánh dung lượng và số lượng nhân vật với tiểu thuyết hay sử thi.",
    "explanation": "Thần thoại suy nguyên thường có cốt truyện ngắn gọn, đơn tuyến, tập trung làm nổi bật công trạng sáng tạo thế giới."
  },
  {
    "id": "L10_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Việt Nam: Khái quát & Thần Trụ Trời",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Từ chi tiết Ngọc Hoàng sai các thần khác (Thần Sét, Thần Gió, Thần Mưa...) tiếp nối công việc của Thần Trụ Trời, có thể thấy nhận thức gì của người Việt cổ?",
    "options": [
      "Con người cổ đại đã nắm vững các định luật vật lý về khí tượng thủy văn",
      "Các hiện tượng thiên nhiên hoàn toàn phụ thuộc vào ý chí của nhà vua dưới trần gian",
      "Thế giới tự nhiên vận hành có trật tự nhờ sự phân công hợp tác của nhiều lực lượng siêu nhiên",
      "Mỗi loài cây cỏ trên mặt đất đều do một anh hùng dân tộc trực tiếp gieo trồng"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ đến cách người xưa hệ thống hóa các hiện tượng tự nhiên sau khi tách trời đất.",
    "explanation": "Hệ thống các vị thần tự nhiên nối tiếp nhau cho thấy tư duy vạn vật hữu linh và ý thức sắp xếp thế giới thành một trật tự hài hòa."
  },
  {
    "id": "L10_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Việt Nam: Khái quát & Thần Trụ Trời",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Yếu tố 'tính nguyên hợp' trong thần thoại Việt Nam được hiểu chính xác là gì?",
    "options": [
      "Thần thoại chỉ được phép diễn xướng duy nhất bởi một nghệ nhân trong cung đình",
      "Thần thoại gắn bó chặt chẽ với tín ngưỡng, nghi lễ, lịch sử sơ khai và tri thức cộng đồng",
      "Thần thoại loại bỏ hoàn toàn các yếu tố tưởng tượng để giữ tính khoa học",
      "Thần thoại luôn là sự pha trộn giữa thơ lục bát và tiểu thuyết chương hồi"
    ],
    "correctIndex": 1,
    "hint": "Từ 'nguyên hợp' chỉ sự chưa tách bạch giữa văn học và các hình thái ý thức xã hội khác.",
    "explanation": "Ở buổi đầu lịch sử, văn học, tôn giáo, tín ngưỡng và tri thức thực tiễn còn hòa quyện chung trong thần thoại."
  },
  {
    "id": "L10_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Việt Nam: Khái quát & Thần Trụ Trời",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhân vật Thần Trụ Trời khác với nhân vật người anh hùng trong truyền thuyết lịch sử ở điểm cốt lõi nào?",
    "options": [
      "Thần Trụ Trời luôn thất bại trước các thế lực thiên nhiên hung bạo",
      "Thần Trụ Trời được khắc họa bằng tâm lý nội tâm phức tạp và nhiều mâu thuẫn",
      "Thần Trụ Trời chỉ xuất hiện trong các văn bản chữ Nôm thời trung đại",
      "Thần Trụ Trời mang chức năng sáng tạo vũ trụ nguyên sơ, không gắn với triều đại hay công cuộc giữ nước cụ thể"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt giữa thần thoại (giải thích vũ trụ) và truyền thuyết (lý giải lịch sử).",
    "explanation": "Thần thoại hướng đến việc tạo lập thế giới thuở ban đầu, trong khi truyền thuyết gắn với các nhân vật và sự kiện lịch sử cụ thể của dân tộc."
  },
  {
    "id": "L10_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Hy Lạp: Prô-mê-tê và loài người & Hê-ra-clét",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong thần thoại Hy Lạp 'Prô-mê-tê và loài người', hai anh em Prô-mê-tê và Ê-pi-mê-tê được giao nhiệm vụ gì?",
    "options": [
      "Tạo ra các loài vật và con người cùng việc phân phát 'vũ khí' bảo vệ sự sống cho chúng",
      "Đắp cột đá ngăn cách bầu trời Ô-lim-pơ và mặt đất",
      "Chế tạo chiến thuyền để đưa quân Hy Lạp sang tấn công thành Tơ-roa",
      "Lập ra hội đồng xét xử linh hồn con người dưới địa ngục"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ đến sự phân chia lông vũ, móng vuốt, sừng nhọn cho muôn loài.",
    "explanation": "Ê-pi-mê-tê nặn loài vật và ban hết đặc ân; Prô-mê-tê sau đó tạo ra con người và tìm cách giúp loài người sinh tồn, tiến bộ."
  },
  {
    "id": "L10_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Hy Lạp: Prô-mê-tê và loài người & Hê-ra-clét",
    "category": "theory",
    "difficulty": "easy",
    "question": "Prô-mê-tê đã lấy món quà quý giá nào từ cõi thần để trao tặng cho loài người?",
    "options": [
      "Ngọn lửa thiêng trên cỗ xe Mặt Trời",
      "Chiếc nhẫn tàng hình của thần Ha-đét",
      "Cành ô-liu bất tử từ đỉnh Ô-lim-pơ",
      "Chùm chìa khóa vàng mở cửa kho báu dưới biển"
    ],
    "correctIndex": 0,
    "hint": "Món quà này giúp con người thoát khỏi bóng tối, giá lạnh và phát triển văn minh.",
    "explanation": "Prô-mê-tê đánh cắp lửa trao cho loài người, mở ra kỷ nguyên văn minh, giúp con người nấu chín thức ăn, sưởi ấm và chế tác công cụ."
  },
  {
    "id": "L10_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Hy Lạp: Prô-mê-tê và loài người & Hê-ra-clét",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân vật Ê-pi-mê-tê trong truyện 'Prô-mê-tê và loài người' nổi bật với nét tính cách nào?",
    "options": [
      "Nhút nhát, không dám hoàn thành công việc do thần Dớt giao",
      "Hành động vội vàng, thiếu suy tính trước sau nên quên chừa 'đặc ân' cho con người",
      "Thâm hiểm, ích kỷ, luôn tìm cách hãm hại anh trai mình",
      "Sáng suốt, lo xa, nhìn thấu mọi biến cố của tương lai"
    ],
    "correctIndex": 1,
    "hint": "Tên Ê-pi-mê-tê trong tiếng Hy Lạp có nghĩa là 'người suy nghĩ sau'.",
    "explanation": "Trái với Prô-mê-tê ('người tiên liệu'), Ê-pi-mê-tê làm trước nghĩ sau, ban hết lông ấm, nanh vuốt cho thú vật khiến con người yếu ớt, trần trụi."
  },
  {
    "id": "L10_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Hy Lạp: Prô-mê-tê và loài người & Hê-ra-clét",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình tượng con người do Prô-mê-tê nặn ra có điểm gì đặc biệt so với muôn loài khác?",
    "options": [
      "Được nặn theo dáng vóc thanh tao của các vị thần, có dáng đứng thẳng để ngước nhìn bầu trời",
      "Sở hữu sức mạnh cơ bắp vượt trội hơn sư tử và voi dữ",
      "Được phủ lớp vảy cứng như loài cá và có đôi cánh lớn như đại bàng",
      "Có thể sống bất tử mà không cần ăn uống hay hít thở"
    ],
    "correctIndex": 0,
    "hint": "Liên tưởng đến tư thế khác biệt và khát vọng vươn tới tri thức của con người.",
    "explanation": "Tư thế đứng thẳng giống các vị thần biểu thị trí tuệ, phẩm giá cao quý và khát vọng vươn lên làm chủ thiên nhiên của loài người."
  },
  {
    "id": "L10_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Hy Lạp: Prô-mê-tê và loài người & Hê-ra-clét",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao thần thoại Hy Lạp lại xây dựng hình tượng Prô-mê-tê chịu hình phạt bị xích trên núi Cô-ca-dơ?",
    "options": [
      "Ca ngợi tinh thần hy sinh cao cả vì hạnh phúc và sự tiến bộ của loài người bất chấp uy quyền tối thượng",
      "Chế giễu thói tò mò thiếu cẩn trọng của nhân vật Ê-pi-mê-tê",
      "Khuyên con người nên cam chịu số phận và không bao giờ dùng lửa",
      "Khẳng định rằng trí tuệ của thần linh luôn nhỏ bé hơn sức mạnh của loài thú"
    ],
    "correctIndex": 0,
    "hint": "Xem xét thái độ ngợi ca của người Hy Lạp cổ đại đối với ân nhân của nhân loại.",
    "explanation": "Hình phạt dã man của thần Dớt càng làm ngời sáng lòng yêu thương nhân loại và khí phách bất khuất của Prô-mê-tê."
  },
  {
    "id": "L10_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Hy Lạp: Prô-mê-tê và loài người & Hê-ra-clét",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong kỳ công Hê-ra-clét đi tìm táo vàng của các nàng Héc-xpê-rít, chi tiết nhân vật phải nâng đỡ bầu trời thay thần Át-lát nhằm thể hiện điều gì?",
    "options": [
      "Quy định bắt buộc mọi công dân Hy Lạp đều phải trải qua hình phạt lao động",
      "Sự kém cỏi của Hê-ra-clét khi không biết đường tìm vườn táo",
      "Âm mưu lật đổ đỉnh Ô-lim-pơ của các vị thần bảo hộ biển cả",
      "Sức mạnh phi thường và sự bền bỉ vĩ đại của người anh hùng trần gian"
    ],
    "correctIndex": 3,
    "hint": "Hành động gánh cả vòm trời đặt ra thử thách cực đại về thể lực.",
    "explanation": "Nâng đỡ bầu trời thay Át-lát là đỉnh cao của sức mạnh thể chất và nghị lực kiên cường mà Hê-ra-clét sở hữu."
  },
  {
    "id": "L10_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Hy Lạp: Prô-mê-tê và loài người & Hê-ra-clét",
    "category": "application",
    "difficulty": "medium",
    "question": "Hê-ra-clét đã thắng được thần khổng lồ Ăng-tê nhờ phát hiện ra bí mật nào?",
    "options": [
      "Ăng-tê sợ ánh sáng mặt trời nên Hê-ra-clét kéo hắn vào hang tối",
      "Ăng-tê chỉ bất khả chiến bại khi chạm chân vào đất mẹ Gai-a nên Hê-ra-clét nhấc bổng hắn lên không trung",
      "Ăng-tê không thể bơi qua dòng sông chảy xiết ở châu Phi",
      "Ăng-tê bị mất hết sức mạnh khi nghe tiếng đàn lia của A-pô-lông"
    ],
    "correctIndex": 1,
    "hint": "Nhớ đến nguồn sức mạnh kỳ diệu từ nữ thần Đất Gai-a.",
    "explanation": "Bằng trí óc nhạy bén, Hê-ra-clét nhận ra sức mạnh của Ăng-tê bắt nguồn từ đất mẹ nên đã nhấc bổng hắn khỏi mặt đất để chiến thắng."
  },
  {
    "id": "L10_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Hy Lạp: Prô-mê-tê và loài người & Hê-ra-clét",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Qua cách Hê-ra-clét vượt qua Ăng-tê và đánh lừa thần Át-lát nhận lại bầu trời, người Hy Lạp cổ đại muốn đề cao lý tưởng con người như thế nào?",
    "options": [
      "Người anh hùng chỉ nên ẩn dật tránh xa mọi thử thách của cuộc đời",
      "Con người hoàn hảo phải kết hợp hài hòa giữa sức mạnh thể chất phi thường với trí tuệ mưu lược",
      "Lòng tham lam và sự gian dối là chìa khóa thành công của các vị anh hùng",
      "Chỉ cần có cơ bắp dũng mãnh thì mọi mưu kế thông minh đều trở nên thừa thãi"
    ],
    "correctIndex": 1,
    "hint": "Nhận xét hai phẩm chất luôn song hành ở Hê-ra-clét.",
    "explanation": "Thần thoại Hy Lạp đề cao vẻ đẹp toàn diện: vừa cường tráng, dũng cảm, vừa nhanh trí và khôn ngoan trước các thế lực khổng lồ."
  },
  {
    "id": "L10_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Hy Lạp: Prô-mê-tê và loài người & Hê-ra-clét",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So với thần thoại Việt Nam như 'Thần Trụ Trời', hệ thống thần linh trong thần thoại Hy Lạp có nét khác biệt nổi bật nào?",
    "options": [
      "Thần thoại Hy Lạp chỉ có duy nhất một vị thần sáng tạo và không nhắc đến anh hùng",
      "Các vị thần Hy Lạp hoàn toàn vô hình, không có hình dáng hay câu chuyện riêng",
      "Thần thoại Hy Lạp không bao giờ sử dụng yếu tố tưởng tượng kỳ ảo",
      "Các vị thần Hy Lạp được nhân cách hóa sâu sắc, mang cả tính cách, cảm xúc, yêu ghét và mâu thuẫn như con người"
    ],
    "correctIndex": 3,
    "hint": "Nghĩ đến sự ganh ghét, tức giận của Dớt, lòng thương người của Prô-mê-tê.",
    "explanation": "Thần linh Hy Lạp rất gần gũi với đời sống nhân loại về tâm lý và tính cách, phản ánh tinh thần nhân bản rực rỡ của văn hóa Hy Lạp cổ đại."
  },
  {
    "id": "L10_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Thần thoại Hy Lạp: Prô-mê-tê và loài người & Hê-ra-clét",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hành động dùng mưu đòi lại bầu trời sau khi Át-lát hái táo vàng về (xin kê lại đệm vai) cho thấy bài học nhân sinh gì trong câu chuyện?",
    "options": [
      "Chỉ có sức mạnh của vàng bạc mới giải quyết được mọi tranh chấp",
      "Nên luôn tránh xa những người có thân hình cao lớn hơn mình",
      "Lời khuyên của người già không bao giờ mang lại giá trị thực tiễn",
      "Sự bình tĩnh, linh hoạt ứng biến giúp thoát khỏi tình thế hiểm nghèo khi đối diện với lời hứa tráo trở"
    ],
    "correctIndex": 3,
    "hint": "Chú ý thái độ bình tĩnh của Hê-ra-clét khi Át-lát muốn quỵt lời hứa.",
    "explanation": "Hê-ra-clét giữ được sự tỉnh táo và ứng biến khéo léo, buộc Át-lát tự gánh lại bầu trời để hoàn thành sứ mệnh."
  },
  {
    "id": "L10_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Việt Nam: Đăm Săn (Chiến thắng Mtao Mxây)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoạn trích 'Chiến thắng Mtao Mxây' thuộc pho sử thi nào và của dân tộc nào?",
    "options": [
      "Sử thi Đẻ đất đẻ nước của dân tộc Mường ở Hòa Bình",
      "Sử thi I-li-át của nhân dân Hy Lạp cổ đại",
      "Sử thi anh hùng Đăm Săn (Khan) của dân tộc Ê-đê ở Tây Nguyên",
      "Sử thi Giông cứu nàng Rang Hu của dân tộc Ba-na"
    ],
    "correctIndex": 2,
    "hint": "Nhớ tên gọi truyền thống 'Khan' và vùng đất Tây Nguyên.",
    "explanation": "'Đăm Săn' là bộ sử thi anh hùng (Khan) đặc sắc nhất của đồng bào Ê-đê, được diễn xướng theo lối hát – kể dân gian."
  },
  {
    "id": "L10_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Việt Nam: Đăm Săn (Chiến thắng Mtao Mxây)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mục đích trực tiếp khiến Đăm Săn dẫn dân làng đến khiêu chiến với tù trưởng Mtao Mxây là gì?",
    "options": [
      "Tìm lại chiếc trống đồng bị thất lạc của tổ tiên để lại",
      "Tranh giành một khu rừng săn bắn giàu muông thú ở phía Đông",
      "Mở rộng đất đai để buôn bán với các thương nhân miền biển",
      "Đòi lại người vợ Hơ Nhị đã bị Mtao Mxây lén bắt cóc về làm vợ"
    ],
    "correctIndex": 3,
    "hint": "Nguyên nhân cá nhân gắn liền với danh dự của buôn làng.",
    "explanation": "Mtao Mxây cướp Hơ Nhị khi Đăm Săn vắng nhà; hành động đòi vợ cũng chính là bảo vệ danh dự và sự toàn vẹn của cộng đồng."
  },
  {
    "id": "L10_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Việt Nam: Đăm Săn (Chiến thắng Mtao Mxây)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong cuộc giao đấu ở hiệp đầu, tư thế múa khiên của Mtao Mxây được miêu tả như thế nào?",
    "options": [
      "Khiên vung lên như cơn bão lớn khiến cây cối bật gốc đổ rạp",
      "Khiên kêu lạch xạch như quả mướp khô, bước cao bước thấp, chạy quanh chuồng lợn và chuồng trâu",
      "Đứng uy nghiêm giữa sân làng không hề nao núng trước đòn đánh",
      "Nhảy vọt lên cao ngang ngọn cây cổ thụ rồi chém xuống"
    ],
    "correctIndex": 1,
    "hint": "Hình ảnh so sánh hài hước làm nổi bật sự hèn nhát, khoác lác của kẻ thù.",
    "explanation": "Mtao Mxây huênh hoang nhưng thực chất múa khiên yếu ớt, lúng túng ('như quả mướp khô'), tương phản hoàn toàn với vẻ dũng mãnh của Đăm Săn."
  },
  {
    "id": "L10_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Việt Nam: Đăm Săn (Chiến thắng Mtao Mxây)",
    "category": "application",
    "difficulty": "medium",
    "question": "Tư thế và uy lực múa khiên của Đăm Săn được nghệ thuật dân gian phóng đại qua hình ảnh nào?",
    "options": [
      "Chàng rút thanh kiếm thần dài bằng ba sải tay chém đôi ngọn núi đá",
      "Chàng điềm tĩnh ngồi uống rượu cần bên bếp lửa chờ Mtao Mxây thấm mệt",
      "Chàng đứng sau bức tường đá vững chắc để đỡ từng mũi tên của đối thủ",
      "Một lần xốc tới chàng vượt một đồi tranh, một lần xốc tới nữa vượt một đồi lồ ô, chạy vun vút qua phía Đông phía Tây"
    ],
    "correctIndex": 3,
    "hint": "Chú ý nhịp điệu dồn dập và tầm vóc không gian đồi tranh, đồi lồ ô.",
    "explanation": "Các động từ mạnh và hình ảnh phóng đại nhấn mạnh tốc độ, sức mạnh siêu phàm mang tầm vóc vũ trụ của người anh hùng cộng đồng."
  },
  {
    "id": "L10_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Việt Nam: Đăm Săn (Chiến thắng Mtao Mxây)",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao khi Đăm Săn chém trúng người Mtao Mxây nhưng không thủng, chàng phải nhờ đến sự trợ giúp từ giấc mơ (Ông Trời)?",
    "options": [
      "Chứng minh Mtao Mxây vốn là một vị thần bất tử của vùng Tây Nguyên",
      "Cho thấy Đăm Săn không có kỹ năng chiến đấu nên phải dựa hoàn toàn vào may mắn",
      "Nhấn mạnh rằng vũ khí của người Ê-đê không thể dùng để chiến đấu",
      "Thể hiện niềm tin thần linh luôn che chở cho chính nghĩa và người anh hùng đại diện cho cộng đồng"
    ],
    "correctIndex": 3,
    "hint": "Chi tiết ném chiếc chày mòn vào vành tai kẻ thù do Ông Trời mách bảo.",
    "explanation": "Trong tư duy sử thi, lực lượng siêu nhiên đứng về phía chính nghĩa, tiếp sức cho Đăm Săn trừng trị kẻ phản bội, cướp bóc."
  },
  {
    "id": "L10_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Việt Nam: Đăm Săn (Chiến thắng Mtao Mxây)",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn văn miêu tả Đăm Săn đâm trâu mở tiệc ăn mừng chiến thắng kéo dài ròng rã mang ý nghĩa chủ đạo gì?",
    "options": [
      "Phê phán thói quen ăn uống xa hoa, lãng phí lương thực của tù trưởng",
      "Bộc lộ nỗi lo sợ của dân làng trước nguy cơ chiến tranh tái diễn",
      "Ghi lại chi tiết công thức chế biến các món ăn truyền thống người Ê-đê",
      "Khẳng định sự giàu có, phồn vinh, uy danh và tình đoàn kết gắn bó bền chặt của cộng đồng buôn làng"
    ],
    "correctIndex": 3,
    "hint": "Cả buôn làng giàu sang, tôi tớ kéo về nườm nượp theo người anh hùng chiến thắng.",
    "explanation": "Lễ ăn mừng hoành tráng là biểu tượng của sự thịnh vượng, sức mạnh tập thể và lý tưởng cộng đồng trong sử thi Tây Nguyên."
  },
  {
    "id": "L10_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Việt Nam: Đăm Săn (Chiến thắng Mtao Mxây)",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi Đăm Săn ba lần vỗ vào thành nhà kêu gọi dân làng Mtao Mxây đi theo mình, phản ứng của họ như thế nào?",
    "options": [
      "Hưởng ứng nhiệt thành, tự nguyện thu dọn của cải đi theo vị tù trưởng anh hùng và chính nghĩa",
      "Bỏ trốn vào rừng sâu vì sợ hãi sự trả thù tàn bạo",
      "Kiên quyết đóng chặt cửa nhà và chuẩn bị vũ khí phản công",
      "Yêu cầu Đăm Săn phải trả một số tiền lớn mới chịu rời bỏ buôn cũ"
    ],
    "correctIndex": 0,
    "hint": "Lời đối thoại điệp lại nhấn mạnh sự đồng lòng của dân làng.",
    "explanation": "Sự tự nguyện quy phục của dân làng kẻ thù chứng minh Đăm Săn chiến thắng bằng chính nghĩa, lòng khoan dung và uy tín lớn lao."
  },
  {
    "id": "L10_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Việt Nam: Đăm Săn (Chiến thắng Mtao Mxây)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hành động Đăm Săn không đánh lén khi Mtao Mxây còn run sợ ở trên nhà sàn thể hiện phẩm chất nào của người anh hùng sử thi?",
    "options": [
      "Ý định muốn kết bạn làm ăn với tù trưởng Mtao Mxây",
      "Thái độ khinh thường hoàn toàn không coi trọng tính mạng của vợ mình",
      "Tinh thần thượng võ, quang minh chính đại và coi trọng danh dự cá nhân lẫn cộng đồng",
      "Sự thiếu quyết đoán và lúng túng khi lần đầu ra trận"
    ],
    "correctIndex": 2,
    "hint": "Nhớ lời chàng khẳng định: 'Ta không đâm ngươi khi ngươi đang đi xuống đâu'.",
    "explanation": "Người anh hùng sử thi chiến đấu đường hoàng, sòng phẳng để chiến thắng hoàn toàn thuyết phục về cả sức mạnh lẫn đạo đức."
  },
  {
    "id": "L10_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Việt Nam: Đăm Săn (Chiến thắng Mtao Mxây)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Thủ pháp nghệ thuật đặc trưng nhất làm nên vẻ đẹp lộng lẫy, hào hùng của đoạn trích 'Chiến thắng Mtao Mxây' là gì?",
    "options": [
      "Nghệ thuật phân tích tâm lý độc thoại nội tâm thầm kín, chậm rãi",
      "Lối viết châm biếm chua cay kết hợp khẩu ngữ đường phố hiện đại",
      "So sánh phóng đại gắn với hình ảnh thiên nhiên Tây Nguyên, kết hợp điệp cấu trúc và ngôn ngữ giàu nhịp điệu",
      "Cách ngắt dòng thơ theo thể ngũ ngôn đường luật nghiêm ngặt"
    ],
    "correctIndex": 2,
    "hint": "Liên tưởng đến phong cách 'hát kể' (Khan) với âm hưởng rộn rã, dồn dập.",
    "explanation": "Sử thi Tây Nguyên giàu nhạc tính, lặp cấu trúc tạo âm vang cộng hưởng và dùng phép so sánh – phóng đại tầm vóc núi rừng."
  },
  {
    "id": "L10_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Việt Nam: Đăm Săn (Chiến thắng Mtao Mxây)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điều gì làm cho vẻ đẹp ngoại hình của Đăm Săn trong buổi tiệc ăn mừng khác biệt hoàn toàn so với nhân vật của tiểu thuyết hiện thực?",
    "options": [
      "Ngoại hình thay đổi liên tục theo trạng thái tâm lý buồn vui thất thường",
      "Ngoại hình được miêu tả chi tiết các khuyết điểm bình thường để tạo sự gần gũi",
      "Ngoại hình được lý tưởng hóa tuyệt đối, rực rỡ như một vị thần mang vẻ đẹp chung của cả dân tộc",
      "Ngoại hình hoàn toàn không được nhắc đến mà chỉ thể hiện qua lời kể người khác"
    ],
    "correctIndex": 2,
    "hint": "Chú ý chi tiết tóc dài, bắp chân to bằng cây xà ngang, tiếng vang như sấm.",
    "explanation": "Sử thi áp dụng bút pháp lý tưởng hóa tuyệt đối để tạc nên bức tượng đài hoàn mỹ về thể lực và khí phách cho anh hùng bộ tộc."
  },
  {
    "id": "L10_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Hy Lạp: Ô-đi-xê & I-li-át (Héc-to từ biệt Ăng-đrô-mác)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai bộ sử thi đồ sộ 'I-li-át' và 'Ô-đi-xê' của Hy Lạp cổ đại gắn liền với tên tuổi của thi hào nào?",
    "options": [
      "Xô-phô-clơ",
      "Ê-dốp",
      "Sếch-xpia",
      "Hô-me-rơ"
    ],
    "correctIndex": 3,
    "hint": "Ông là nhà thơ mù nổi tiếng nhất của thời cổ đại Hy Lạp.",
    "explanation": "Hô-me-rơ được coi là tác giả vĩ đại đã tập hợp và hoàn thiện hai pho sử thi bất hủ 'I-li-át' và 'Ô-đi-xê'."
  },
  {
    "id": "L10_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Hy Lạp: Ô-đi-xê & I-li-át (Héc-to từ biệt Ăng-đrô-mác)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoạn trích 'Héc-to từ biệt Ăng-đrô-mác' nằm trong tác phẩm nào?",
    "options": [
      "Sử thi Ra-ma-ya-na",
      "Sử thi Ô-đi-xê",
      "Sử thi I-li-át",
      "Sử thi Đăm Săn"
    ],
    "correctIndex": 2,
    "hint": "Câu chuyện diễn ra trong cuộc chiến tranh thành Tơ-roa.",
    "explanation": "Héc-to là hoàng tử dũng mãnh nhất của thành Tơ-roa; cuộc chia tay xúc động với vợ con trước trận đánh nằm ở quyển VI của 'I-li-át'."
  },
  {
    "id": "L10_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Hy Lạp: Ô-đi-xê & I-li-át (Héc-to từ biệt Ăng-đrô-mác)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân vật Ô-đi-xê trong sử thi cùng tên nổi tiếng nhất với phẩm chất tiêu biểu nào?",
    "options": [
      "Sức mạnh phép thuật biến hóa khôn lường để bay lên trời",
      "Tính cách rụt rè, luôn dựa dẫm vào quyết định của thủy thủ đoàn",
      "Trí tuệ sắc bén, mưu lược, kiên cường và lòng chung thủy hướng về quê hương I-ta-ca",
      "Tính cách nóng nảy, thích gây chiến và dễ bỏ cuộc trước khó khăn"
    ],
    "correctIndex": 2,
    "hint": "Chính chàng là người nghĩ ra kế 'con ngựa gỗ thành Tơ-roa'.",
    "explanation": "Ô-đi-xê là mẫu hình người anh hùng trí tuệ, bền chí vượt qua 10 năm lưu lạc hiểm nguy để đoàn tụ với vợ Pê-nê-lốp và con trai."
  },
  {
    "id": "L10_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Hy Lạp: Ô-đi-xê & I-li-át (Héc-to từ biệt Ăng-đrô-mác)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong 'Héc-to từ biệt Ăng-đrô-mác', nỗi lo lớn nhất khiến Ăng-đrô-mác tha thiết van xin chồng ở lại trong thành là gì?",
    "options": [
      "Sợ nàng không còn được gặp lại cha mẹ ruột nơi quê nhà",
      "Sợ quân Hy Lạp sẽ lấy hết kho báu vàng bạc trong hoàng cung",
      "Sợ Héc-to sẽ đánh mất vị trí người thừa kế ngai vàng thành Tơ-roa",
      "Sợ chồng tử trận sẽ khiến nàng thành góa phụ và con trai thơ trở thành nô lệ, mồ côi"
    ],
    "correctIndex": 3,
    "hint": "Lời khẩn cầu của người vợ tràn đầy tình yêu gia đình và nỗi bất an sâu sắc.",
    "explanation": "Ăng-đrô-mác mất hết cha anh trước đó nên Héc-to là chỗ dựa duy nhất của hai mẹ con; nỗi đau của nàng rất nhân bản và chân thật."
  },
  {
    "id": "L10_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Hy Lạp: Ô-đi-xê & I-li-át (Héc-to từ biệt Ăng-đrô-mác)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trước lời khuyên ở lại bảo toàn tính mạng của vợ, Héc-to quyết định ra trận vì động cơ sâu xa nào?",
    "options": [
      "Thái độ lạnh lùng không còn yêu thương vợ con như xưa",
      "Ý thức trách nhiệm với thành bang, danh dự của người chiến binh và bảo vệ gia đình khỏi cảnh nô lệ",
      "Sợ bị nhà vua cha tước bỏ toàn bộ quyền lực quân sự",
      "Mong muốn được thần linh phong cho cuộc sống bất tử trên đỉnh Ô-lim-pơ"
    ],
    "correctIndex": 1,
    "hint": "Chú ý sự giằng xé giữa tình yêu gia đình và nghĩa vụ công dân của chàng.",
    "explanation": "Héc-to yêu vợ con sâu sắc nhưng đặt danh dự, bổn phận công dân và trách nhiệm bảo vệ thành Tơ-roa lên hàng đầu."
  },
  {
    "id": "L10_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Hy Lạp: Ô-đi-xê & I-li-át (Héc-to từ biệt Ăng-đrô-mác)",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết đứa con trai A-xti-a-nắc khóc thét sợ hãi khi nhìn thấy chiếc mũ trụ có chòm lông ngựa của Héc-to mang lại hiệu quả nghệ thuật gì?",
    "options": [
      "Chứng minh đứa bé có tính cách nhút nhát không thể trở thành anh hùng",
      "Tạo nên khoảnh khắc ấm áp, đời thường và cảm động, làm mềm đi không khí khốc liệt của chiến tranh",
      "Báo trước rằng Héc-to sẽ ngay lập tức từ bỏ việc ra chiến trường",
      "Thể hiện sự khinh ghét của người dân đối với vũ khí bằng đồng"
    ],
    "correctIndex": 1,
    "hint": "Xem phản ứng tháo mũ đặt xuống đất và mỉm cười của người cha Héc-to.",
    "explanation": "Chi tiết tinh tế này làm bừng sáng vẻ đẹp nhân tính: người anh hùng oai phong trên chiến trường cũng là một người cha vô cùng dịu dàng."
  },
  {
    "id": "L10_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Hy Lạp: Ô-đi-xê & I-li-át (Héc-to từ biệt Ăng-đrô-mác)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong 'Ô-đi-xê trở về', để thử lòng trung thành của Ô-đi-xê cũng như xác minh chàng thực sự là chồng mình, Pê-nê-lốp đã đưa ra thử thách gì?",
    "options": [
      "Hỏi chàng tên tất cả những hòn đảo đã đi qua trong mười năm lưu lạc",
      "Yêu cầu Ô-đi-xê đấu kiếm tay đôi với đám cầu hôn gian ác",
      "Bảo nhũ mẫu dời chiếc giường gỗ ô-liu mà chỉ hai vợ chồng biết bí mật chân giường gắn chặt vào gốc cây",
      "Bắt chàng dệt lại tấm vải liệm còn dang dở trong một đêm"
    ],
    "correctIndex": 2,
    "hint": "Bí mật thầm kín gắn với phòng ngủ riêng của hai vợ chồng.",
    "explanation": "Phép thử chiếc giường gốc cây ô-liu khẳng định trí tuệ thông minh, sự thận trọng và tình nghĩa thủy chung son sắt của Pê-nê-lốp."
  },
  {
    "id": "L10_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Hy Lạp: Ô-đi-xê & I-li-át (Héc-to từ biệt Ăng-đrô-mác)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao sử thi Hy Lạp thường dùng nhiều tính ngữ cố định (định ngữ sử thi) như 'Héc-to mũ trụ sáng ngời', 'Ăng-đrô-mác cánh tay trắng ngần', 'Ô-đi-xê nhiều mưu trí'?",
    "options": [
      "Nhằm che giấu sự lặp ý do người dịch không đủ từ vựng để diễn đạt",
      "Để phân biệt rạch ròi tầng lớp giàu nghèo trong xã hội Hy Lạp cổ đại",
      "Vì thi luật thơ Hy Lạp cấm viết tên nhân vật đứng một mình ở đầu câu",
      "Ghi dấu phẩm chất cốt lõi bất biến của nhân vật, tạo âm hưởng trang trọng và hỗ trợ trí nhớ người kể chuyện truyền miệng"
    ],
    "correctIndex": 3,
    "hint": "Liên tưởng đến đặc điểm diễn xướng truyền miệng của thể loại sử thi.",
    "explanation": "Tính ngữ cố định vừa khắc họa vẻ đẹp lý tưởng tiêu biểu vừa giúp nghệ nhân dễ ghi nhớ và duy trì nhịp điệu thơ sáu chân."
  },
  {
    "id": "L10_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Hy Lạp: Ô-đi-xê & I-li-át (Héc-to từ biệt Ăng-đrô-mác)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tâm trạng của Ô-đi-xê khi khóc nức nở nhớ quê hương bên bờ biển dù được nữ thần Ka-líp-xô hứa ban sự bất tử thể hiện giá trị nhân văn nào?",
    "options": [
      "Đề cao tình yêu quê hương, mái ấm gia đình trần thế cao hơn cả vinh quang và sự bất tử nơi cõi thần",
      "Phản ánh sự thờ ơ của các nữ thần đối với số phận người anh hùng",
      "Khuyên con người nên từ bỏ mọi tình cảm riêng tư để tìm sự cô độc",
      "Cho thấy Ô-đi-xê sợ hãi thần biển Pô-xê-i-đôn nên không dám ở lại đảo"
    ],
    "correctIndex": 0,
    "hint": "Chàng chấp nhận làm người phàm trở về với vợ già còn hơn bất tử xa quê.",
    "explanation": "Khát vọng đoàn tụ và lòng gắn bó máu thịt với I-ta-ca làm nên chiều sâu nhân bản bất hủ của hình tượng Ô-đi-xê."
  },
  {
    "id": "L10_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Hy Lạp: Ô-đi-xê & I-li-át (Héc-to từ biệt Ăng-đrô-mác)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh với Đăm Săn của Tây Nguyên, điểm tương đồng lớn nhất giữa Héc-to (I-li-át) và Đăm Săn là gì?",
    "options": [
      "Đều có kết thúc viên mãn khi làm chủ toàn bộ lục địa rộng lớn",
      "Đều chiến đấu chủ yếu bằng mưu mẹo đánh lừa đối thủ mà không dùng vũ khí",
      "Đều phản đối chiến tranh và khuyên dân làng sống ẩn dật trên núi cao",
      "Đều sẵn sàng hy sinh lợi ích cá nhân để bảo vệ danh dự, sự an toàn và lý tưởng sống của cộng đồng"
    ],
    "correctIndex": 3,
    "hint": "Liên hệ đến đặc trưng trung tâm của nhân vật anh hùng sử thi.",
    "explanation": "Dù ở hai nền văn hóa xa cách, cả Héc-to và Đăm Săn đều là hiện thân của sức mạnh, danh dự và trách nhiệm cao cả trước cộng đồng."
  },
  {
    "id": "L10_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Ấn Độ: Ra-ma-ya-na & So sánh sử thi thế giới",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sử thi Ấn Độ 'Ra-ma-ya-na' được tương truyền là sáng tác vĩ đại của nhà thơ cổ đại nào?",
    "options": [
      "Van-mi-ki",
      "Hô-me-rơ",
      "Prô-mê-tê",
      "Đỗ Phủ"
    ],
    "correctIndex": 0,
    "hint": "Ông được tôn vinh là 'nhà thơ đầu tiên' của nền văn học Phạn ngữ Ấn Độ.",
    "explanation": "Thi sĩ Van-mi-ki là người hệ thống hóa và trau chuốt 'Ra-ma-ya-na' thành kiệt tác sử thi gồm khoảng 24.000 câu thơ đôi."
  },
  {
    "id": "L10_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Ấn Độ: Ra-ma-ya-na & So sánh sử thi thế giới",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong văn hóa và sử thi Ấn Độ cổ đại, khái niệm 'Dharma' (Đác-ma) mà hoàng tử Ra-ma luôn theo đuổi có nghĩa gần nhất với điều gì?",
    "options": [
      "Nghệ thuật âm nhạc và vũ điệu truyền thống trong cung đình",
      "Bổn phận, đạo lý, lẽ phải và trách nhiệm mẫu mực đối với gia đình, xã hội",
      "Khát vọng tích lũy vàng bạc và chinh phục các vùng đất giàu có",
      "Quy tắc xây dựng đền đài bằng đá cẩm thạch trắng"
    ],
    "correctIndex": 1,
    "hint": "Ra-ma luôn hành động để giữ gìn uy tín hoàng tộc và chuẩn mực đạo đức.",
    "explanation": "Dharma là nguyên tắc đạo đức tối cao quy định nghĩa vụ của mỗi người trong xã hội Ấn Độ cổ đại; Ra-ma là hiện thân tiêu biểu của Dharma."
  },
  {
    "id": "L10_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Ấn Độ: Ra-ma-ya-na & So sánh sử thi thế giới",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong đoạn trích 'Ra-ma buộc tội', hai nhân vật chính đối thoại trực tiếp trong hoàn cảnh nào?",
    "options": [
      "Trong buổi lễ kén rể linh đình tại vương cung của cha nàng Xi-ta",
      "Ngay sau khi Ra-ma đánh bại quỷ vương Ra-va-na để giải cứu nàng Xi-ta trở về",
      "Trong chuyến hành hương lên đỉnh núi tuyết phương Bắc",
      "Khi cả hai vừa đặt chân vào khu rừng già để bắt đầu 14 năm lưu đày"
    ],
    "correctIndex": 1,
    "hint": "Nỗi nghi ngờ nảy sinh sau một thời gian dài Xi-ta bị giam cầm ở vương quốc quỷ.",
    "explanation": "Dù vừa giải cứu vợ thành công, Ra-ma vẫn lạnh lùng thử thách phẩm tiết của Xi-ta vì áp lực dư luận và danh dự hoàng gia."
  },
  {
    "id": "L10_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Ấn Độ: Ra-ma-ya-na & So sánh sử thi thế giới",
    "category": "application",
    "difficulty": "medium",
    "question": "Lời tuyên bố của Ra-ma rằng chàng chiến đấu diệt Ra-va-na trước hết là để rửa sạch nỗi nhục cho dòng họ mang sắc thái tâm lý nào?",
    "options": [
      "Thái độ hèn nhát khi sợ đối diện với lời bàn tán của tướng lĩnh",
      "Sự ghét bỏ hoàn toàn tình cảm vợ chồng và mong muốn cưới người khác",
      "Sự khoe khoang quyền lực tuyệt đối trước các vị thần trên trời",
      "Sự giằng xé cay đắng giữa tình yêu cá nhân sâu nặng với bổn phận quân vương khắc nghiệt"
    ],
    "correctIndex": 3,
    "hint": "Xem xét nỗi đau ẩn giấu sau những lời lẽ cứng rắn, lạnh lùng của chàng.",
    "explanation": "Ra-ma yêu Xi-ta tha thiết nhưng bị giam cầm trong vai trò vị vua lý tưởng phải đặt danh dự dòng họ và chuẩn mực cộng đồng lên trên tình riêng."
  },
  {
    "id": "L10_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Ấn Độ: Ra-ma-ya-na & So sánh sử thi thế giới",
    "category": "application",
    "difficulty": "medium",
    "question": "Trước lời buộc tội oan nghiệt của Ra-ma, nàng Xi-ta đã chứng minh lòng chung thủy và phẩm giá cao đẹp bằng hành động nào?",
    "options": [
      "Đáp trả đường hoàng rồi nhờ Lắc-xma-na chất giàn hỏa thiêu để bước vào lửa thần A-gni tự minh oan",
      "Khóc lóc van xin các vị tướng lĩnh đứng ra bảo lãnh cho mình",
      "Viết bức thư tố cáo sự vô tình của Ra-ma gửi cho nhà vua cha",
      "Lặng lẽ rời bỏ hoàng cung trở về rừng sống ẩn dật suốt đời"
    ],
    "correctIndex": 0,
    "hint": "Biểu tượng thanh lọc thiêng liêng nhất trong tín ngưỡng Ấn Độ cổ đại.",
    "explanation": "Việc bước vào giàn lửa để thần Lửa chứng giám là minh chứng tuyệt đối cho phẩm hạnh trong trắng và lòng tự trọng kiêu hãnh của Xi-ta."
  },
  {
    "id": "L10_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Ấn Độ: Ra-ma-ya-na & So sánh sử thi thế giới",
    "category": "application",
    "difficulty": "medium",
    "question": "Cái nhìn của người kể chuyện đối với nỗi đau của nàng Xi-ta trong đoạn trích 'Ra-ma buộc tội' là thái độ như thế nào?",
    "options": [
      "Hoàn toàn ủng hộ những lời lẽ nghi kỵ khắc nghiệt của Ra-ma",
      "Trung lập lạnh lùng không bày tỏ bất cứ cảm xúc nào",
      "Mỉa mai những giọt nước mắt yếu đuối trước đám đông tướng lĩnh",
      "Trân trọng, xót xa và ngợi ca vẻ đẹp dịu dàng mà bản lĩnh, kiêu hãnh của người phụ nữ"
    ],
    "correctIndex": 3,
    "hint": "Chú ý những hình ảnh so sánh như 'như một bông hoa bị vùi dập' hoặc dáng vẻ bình tĩnh uy nghiêm.",
    "explanation": "Tác giả dân gian dành trọn sự cảm thông sâu sắc cho số phận bi kịch và tôn vinh đức hạnh sáng ngời của nàng Xi-ta."
  },
  {
    "id": "L10_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Ấn Độ: Ra-ma-ya-na & So sánh sử thi thế giới",
    "category": "application",
    "difficulty": "medium",
    "question": "Lời biện bạch của Xi-ta phân biệt rõ phần thân xác bị cưỡng ép giam giữ và phần 'tâm hồn luôn thuộc về chàng' thể hiện tư tưởng tiến bộ gì?",
    "options": [
      "Thừa nhận mình đã yếu lòng trước sự giàu có của quỷ vương Ra-va-na",
      "Khẳng định phẩm giá và lòng thủy chung của con người nằm ở ý chí tự chủ và tâm hồn chứ không chỉ hoàn cảnh bên ngoài",
      "Khuyên phụ nữ nên cam chịu mọi lời vu oan của xã hội gia trưởng",
      "Phủ nhận hoàn toàn vai trò của tình yêu trong đời sống hôn nhân"
    ],
    "correctIndex": 1,
    "hint": "Chú ý lập luận sắc bén, giàu tự trọng của nàng khi bảo vệ danh dự.",
    "explanation": "Lý lẽ sắc sảo của Xi-ta thể hiện tư duy nhân bản sâu sắc về giá trị nội tâm và quyền được thấu hiểu của người phụ nữ."
  },
  {
    "id": "L10_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Ấn Độ: Ra-ma-ya-na & So sánh sử thi thế giới",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đặc điểm chung nổi bật nhất khi so sánh bối cảnh của cả ba sử thi 'Đăm Săn', 'I-li-át' và 'Ra-ma-ya-na' là gì?",
    "options": [
      "Đều lấy bối cảnh cuộc cách mạng công nghiệp châu Âu thế kỷ XIX",
      "Đều là sáng tác cá nhân thuộc trào lưu văn học lãng mạn hiện đại",
      "Đều phản ánh những xung đột lớn mang tính cộng đồng gắn với lý tưởng anh hùng bảo vệ danh dự và trật tự xã hội",
      "Đều chủ yếu kể về những chuyến du hành thám hiểm không gian vũ trụ"
    ],
    "correctIndex": 2,
    "hint": "Nhìn vào chủ đề trung tâm xuyên suốt văn học sử thi thế giới.",
    "explanation": "Dù mang bản sắc văn hóa riêng biệt, cả ba kiệt tác sử thi đều khắc họa những biến cố trọng đại và lý tưởng đạo đức của cộng đồng."
  },
  {
    "id": "L10_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Ấn Độ: Ra-ma-ya-na & So sánh sử thi thế giới",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh Héc-to trong 'I-li-át' với Ra-ma trong 'Ra-ma-ya-na', điểm khác biệt tinh tế về cách xử lý mâu thuẫn giữa tình cảm gia đình và bổn phận là gì?",
    "options": [
      "Cả hai nhân vật đều hoàn toàn vô cảm không hề có tình yêu gia đình",
      "Héc-to dịu dàng chia sẻ nỗi đau cùng vợ con, còn Ra-ma phải kìm nén tình cảm riêng dưới áp lực khắc nghiệt của lễ giáo hoàng tộc",
      "Héc-to bỏ trốn khỏi chiến trường còn Ra-ma bỏ mặc đất nước",
      "Ra-ma luôn nghe theo lời khuyên của vợ mà không quan tâm đến dư luận"
    ],
    "correctIndex": 1,
    "hint": "Nhớ khung cảnh Héc-to mỉm cười ôm con và cảnh Ra-ma giữ khoảng cách lạnh lùng với Xi-ta.",
    "explanation": "Hoàn cảnh văn hóa khác nhau tạo nên hai biểu hiện tâm lý anh hùng khác nhau: Héc-to ấm áp bi tráng, Ra-ma nghiêm nghị chuẩn mực."
  },
  {
    "id": "L10_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Sử thi Ấn Độ: Ra-ma-ya-na & So sánh sử thi thế giới",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao sử thi thường kết hợp giữa 'người kể chuyện ngôi thứ ba' với lời thoại trực tiếp dài của các nhân vật?",
    "options": [
      "Nhằm giảm bớt dung lượng tác phẩm xuống càng ngắn càng tốt",
      "Vì thời cổ đại chưa xuất hiện dấu ngoặc kép để đánh dấu lời nói",
      "Vừa bảo đảm tính khách quan trang trọng của sự kiện cộng đồng vừa khắc họa trực tiếp khí phách, tâm thế và tài hùng biện của nhân vật",
      "Để che giấu quan điểm của tác giả về hai phe thiện và ác"
    ],
    "correctIndex": 2,
    "hint": "Cân nhắc sự bổ trợ giữa lời dẫn trang trọng và lời đối đáp kịch tính.",
    "explanation": "Lối kể ngôi thứ ba giữ âm hưởng sử thi khách quan, còn lời thoại giàu nhạc tính làm sống động kịch tính và chiều sâu tư tưởng nhân vật."
  },
  {
    "id": "L10_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ca dao yêu thương tình nghĩa & Ca dao hài hước",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thể thơ truyền thống được sử dụng phổ biến nhất trong ca dao Việt Nam là thể thơ nào?",
    "options": [
      "Thơ tự do không vần không nhịp",
      "Thơ lục bát và biến thể của lục bát",
      "Thơ thất ngôn bát cú Đường luật",
      "Thơ hai-cư ba dòng (5-7-5)"
    ],
    "correctIndex": 1,
    "hint": "Nhớ âm điệu 'sáu chữ trên, tám chữ dưới' quen thuộc của lời ru và điệu hò.",
    "explanation": "Thể thơ lục bát với âm điệu êm ái, dễ nhớ, dễ hát là hình thức chủ đạo của kho tàng ca dao dân tộc."
  },
  {
    "id": "L10_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ca dao yêu thương tình nghĩa & Ca dao hài hước",
    "category": "theory",
    "difficulty": "easy",
    "question": "Các cụm từ mở đầu quen thuộc như 'Thân em như...', 'Chiều chiều...', 'Gió đưa...' trong ca dao được gọi là gì?",
    "options": [
      "Câu khẩu hiệu tuyên truyền thương mại thời cổ",
      "Công thức nghệ thuật truyền thống (mô-típ mở đầu) của thơ ca dân gian",
      "Lỗi lặp từ cần phải loại bỏ khi biên soạn sách",
      "Quy định bắt buộc của luật thơ Đường luật"
    ],
    "correctIndex": 1,
    "hint": "Những mô-típ lặp đi lặp lại giúp gợi ngay không khí và tâm trạng bài ca dao.",
    "explanation": "Mô-típ truyền thống giúp người dân dễ ứng tác, ghi nhớ và gợi mở ngay hoàn cảnh thân phận hoặc cảm xúc trữ tình."
  },
  {
    "id": "L10_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ca dao yêu thương tình nghĩa & Ca dao hài hước",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hình ảnh 'tấm lụa đào', 'hạt mưa sa', 'trái bần trôi' trong ca dao than thân thường tượng trưng cho ai?",
    "options": [
      "Những thương nhân đi buôn bán đường dài trên sông nước",
      "Giới quý tộc phong kiến giàu sang sống nơi lầu son gác tía",
      "Các sĩ tử đang chuẩn bị hành trang lên kinh đô ứng thí",
      "Người phụ nữ lao động bình dân với vẻ đẹp đáng quý nhưng thân phận bấp bênh, phụ thuộc"
    ],
    "correctIndex": 3,
    "hint": "Đọc lại bài 'Thân em như tấm lụa đào / Phất phơ giữa chợ biết vào tay ai'.",
    "explanation": "Các ẩn dụ này vừa ngợi ca vẻ đẹp, phẩm chất cao quý vừa xót xa cho số phận 'chìm nổi', không được tự quyết định hạnh phúc của người phụ nữ xưa."
  },
  {
    "id": "L10_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ca dao yêu thương tình nghĩa & Ca dao hài hước",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu ca dao 'Khăn thương nhớ ai / Khăn rơi xuống đất...' thể hiện nỗi nhớ tình yêu thông qua biện pháp nghệ thuật chủ đạo nào?",
    "options": [
      "Thủ pháp phóng đại tầm vóc anh hùng như trong sử thi Tây Nguyên",
      "Lối kể chuyện ngôi thứ nhất theo trật tự thời gian tuyến tính",
      "Phép nói mỉa mai châm biếm kết hợp với điển cố Trung Hoa",
      "Điệp từ, điệp cấu trúc, nhân hóa và hệ thống câu hỏi tu từ nối tiếp nhau"
    ],
    "correctIndex": 3,
    "hint": "Chú ý sự lặp lại của từ 'khăn', 'đèn', 'mắt' và các câu hỏi 'thương nhớ ai'.",
    "explanation": "Chuỗi câu hỏi tu từ và hình ảnh hoán dụ – nhân hóa ('khăn', 'đèn', 'mắt') diễn tả nỗi nhớ da diết, bồn chồn, không yên trong lòng cô gái."
  },
  {
    "id": "L10_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ca dao yêu thương tình nghĩa & Ca dao hài hước",
    "category": "application",
    "difficulty": "medium",
    "question": "Cặp biểu tượng 'trầu – cau', 'cây đa – bến nước', 'gừng cay – muối mặn' trong ca dao yêu thương tình nghĩa có ý nghĩa gì?",
    "options": [
      "Gợi nhắc tình yêu gắn bó keo sơn, thủy chung son sắt và nghĩa tình sâu nặng lâu bền",
      "Biểu thị sự chia ly vĩnh viễn và lòng oán hận không thể hàn gắn",
      "Nhấn mạnh tầm quan trọng của gia vị trong ẩm thực cung đình",
      "Miêu tả quy trình trồng trọt và buôn bán nông sản ở nông thôn"
    ],
    "correctIndex": 0,
    "hint": "Liên tưởng câu 'Tay nâng chén muối đĩa gừng / Gừng cay muối mặn xin đừng quên nhau'.",
    "explanation": "Những hình ảnh gần gũi của đời sống Việt Nam được nâng lên thành biểu tượng bền vững cho lòng thủy chung và đạo lý ân nghĩa."
  },
  {
    "id": "L10_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ca dao yêu thương tình nghĩa & Ca dao hài hước",
    "category": "application",
    "difficulty": "medium",
    "question": "Tiếng cười trong ca dao hài hước như bài 'Cưới nàng anh toan dẫn voi...' chủ yếu nhằm mục đích gì?",
    "options": [
      "Phê phán gay gắt hôn nhân môn đăng hộ đối bằng giọng điệu cay độc",
      "Liệt kê đầy đủ nghi thức sính lễ bắt buộc của triều đình phong kiến",
      "Tạo niềm vui hóm hỉnh, trêu đùa nhẹ nhàng và phản ánh khát vọng hạnh phúc bình dị bất chấp nghèo khó",
      "Chế giễu trí tuệ kém cỏi của tầng lớp nông dân lao động"
    ],
    "correctIndex": 2,
    "hint": "Xem sự tương phản hài hước giữa 'dẫn voi', 'dẫn trâu' rồi cuối cùng chỉ còn 'đồng bạc' hay 'cây mía'.",
    "explanation": "Lối nói phóng đại rồi 'giảm dần' bất ngờ tạo nên tiếng cười duyên dáng, lạc quan, tôn vinh tình cảm chân thành hơn vật chất."
  },
  {
    "id": "L10_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ca dao yêu thương tình nghĩa & Ca dao hài hước",
    "category": "application",
    "difficulty": "medium",
    "question": "Biện pháp 'nói ngược' trong bài ca dao 'Bao giờ cho đến tháng ba / Ếch cắn cổ rắn tha ra ngoài đồng' có tác dụng gì?",
    "options": [
      "Ghi nhận hiện tượng biến đổi sinh học có thật ở đồng bằng Bắc Bộ",
      "Thể hiện nỗi bi quan tuyệt vọng không còn tin vào công lý xã hội",
      "Tạo sự hài hước phi lý thú vị, bày tỏ thái độ trào lộng đối với nghịch cảnh hoặc trêu ghẹo nhẹ nhàng",
      "Minh họa cho quy luật chuỗi thức ăn trong sách giáo khoa sinh học"
    ],
    "correctIndex": 2,
    "hint": "Trong tự nhiên, rắn luôn bắt ếch chứ không có chuyện ếch cắn cổ rắn tha đi.",
    "explanation": "Thủ pháp nói ngược đảo lộn trật tự quen thuộc gây tiếng cười sảng khoái và làm nổi bật sự dí dỏm của tư duy dân gian."
  },
  {
    "id": "L10_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ca dao yêu thương tình nghĩa & Ca dao hài hước",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong bài ca dao 'Chiều chiều ra đứng ngõ sau / Trông về quê mẹ ruột đau chín chiều', giá trị nghệ thuật của từ láy 'chiều chiều' và hình ảnh 'chín chiều' là gì?",
    "options": [
      "Xác định chính xác thời điểm người mẹ đi chợ về vào buổi xế chiều",
      "Phóng đại khoảng cách địa lý từ nhà chồng đến quê mẹ dài chín cây số",
      "Báo hiệu sự thay đổi đột ngột của thời tiết khi sắp có cơn dông lớn",
      "Gợi thời gian lặp lại triền miên và diễn tả nỗi nhớ thương sâu thẳm, day dứt, nặng trĩu tâm can"
    ],
    "correctIndex": 3,
    "hint": "Cảm nhận nhịp điệu trầm lắng của câu thơ gắn với thời điểm hoàng hôn.",
    "explanation": "Hoàng hôn lặp lại ('chiều chiều') là thời khắc dễ khơi gợi nỗi cô đơn, kết hợp thành ngữ 'ruột đau chín chiều' nhấn mạnh nỗi thương nhớ quê mẹ khôn nguôi."
  },
  {
    "id": "L10_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ca dao yêu thương tình nghĩa & Ca dao hài hước",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao ca dao lại có tính 'dị bản' (cùng một bài nhưng ở các vùng miền khác nhau có một vài từ ngữ thay đổi)?",
    "options": [
      "Do luật xuất bản bắt buộc mỗi tỉnh phải in một phiên bản khác biệt",
      "Do ca dao lưu truyền chủ yếu bằng miệng qua nhiều thế hệ và được nhân dân các địa phương sáng tạo thêm cho phù hợp hoàn cảnh",
      "Vì các bản chép tay trong cung đình luôn bị cố tình sửa sai ý nghĩa",
      "Vì tác giả bài ca dao quên mất câu thơ ban đầu do mình sáng tác"
    ],
    "correctIndex": 1,
    "hint": "Nhớ đặc trưng cơ bản nhất của văn học dân gian là tính tập thể và tính truyền miệng.",
    "explanation": "Tính truyền miệng và sáng tạo tập thể khiến ca dao không ngừng biến đổi linh hoạt, tạo nên sự phong phú của các dị bản vùng miền."
  },
  {
    "id": "L10_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Ca dao yêu thương tình nghĩa & Ca dao hài hước",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận xét nào đánh giá chính xác nhất sự khác biệt giữa 'ca dao hài hước tự trào' và 'ca dao châm biếm xã hội'?",
    "options": [
      "Ca dao tự trào cười vào cái nghèo, cái vụng của chính mình để giải tỏa nhọc nhằn; ca dao châm biếm đả kích thói hư tật xấu của tầng lớp bóc lột, giả dối",
      "Ca dao tự trào chỉ dùng thể lục bát còn ca dao châm biếm chỉ dùng văn xuôi",
      "Ca dao tự trào chứa đầy sự oán hận còn ca dao châm biếm chỉ để ru ngủ trẻ nhỏ",
      "Hai loại ca dao này hoàn toàn giống hệt nhau về đối tượng và mục đích"
    ],
    "correctIndex": 0,
    "hint": "So sánh bài 'Cưới nàng anh toan dẫn voi' với các bài chế giễu thầy bói, lý trưởng, cậu ấm.",
    "explanation": "Cái cười tự trào mang tính bao dung, lạc quan của người lao động; cái cười châm biếm sắc bén hơn nhằm phê phán những bất công và thói xấu xã hội."
  },
  {
    "id": "L10_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Truyền thuyết & Truyện cổ tích Việt Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Truyền thuyết 'An Dương Vương và Mị Châu - Trọng Thủy' giải thích lịch sử thuộc thời kỳ nào của dân tộc?",
    "options": [
      "Thời kỳ nước Âu Lạc dựng thành Cổ Loa và bài học mất nước vào tay Triệu Đà",
      "Khởi nghĩa Lam Sơn chống giặc Minh thế kỷ XV",
      "Cuộc kháng chiến chống quân Nguyên – Mông thế kỷ XIII",
      "Chiến thắng Ngọc Hồi – Đống Đa cuối thế kỷ XVIII"
    ],
    "correctIndex": 0,
    "hint": "Nhớ đến vị thần Kim Quy, nỏ thần Liên Châu và thành Cổ Loa.",
    "explanation": "Truyện phản ánh biến cố lịch sử có thật thời Âu Lạc (thế kỷ II TCN) dưới lăng kính hư cấu kỳ ảo và cái nhìn thấm đẫm bài học giữ nước."
  },
  {
    "id": "L10_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Truyền thuyết & Truyện cổ tích Việt Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cốt lõi bi kịch khiến An Dương Vương mất thành Cổ Loa là gì?",
    "options": [
      "Nhân dân Âu Lạc thiếu đoàn kết và từ chối tham gia xây thành",
      "Quân Triệu Đà sở hữu số lượng tàu chiến vượt trội trên sông Hồng",
      "Thành Cổ Loa được xây trên vùng đất trũng dễ bị nước biển nhấn chìm",
      "Thái độ chủ quan, mất cảnh giác trước âm mưu giặc ngoại xâm và đánh mất vũ khí bí mật là lẫy nỏ thần"
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu nói bất hủ của Rùa Vàng: 'Kẻ thù ở ngay sau lưng nhà vua đó!'.",
    "explanation": "Sự lơ là cảnh giác của nhà vua cùng sự ngây thơ thiếu ý thức đề phòng của Mị Châu đã tạo cơ hội cho giặc thực hiện âm mưu phá hoại."
  },
  {
    "id": "L10_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Truyền thuyết & Truyện cổ tích Việt Nam",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc trưng cơ bản nhất phân biệt 'truyện cổ tích thần kỳ' (như Tấm Cám) với 'truyền thuyết' (như An Dương Vương) là gì?",
    "options": [
      "Cổ tích luôn có kết thúc bi thảm còn truyền thuyết luôn kết thúc bằng đám cưới",
      "Cổ tích không hề có yếu tố kỳ ảo còn truyền thuyết chứa đầy phép thuật",
      "Cổ tích hướng về xung đột gia đình – xã hội của con người bình thường với ước mơ công bằng; truyền thuyết gắn với sự kiện, nhân vật lịch sử dân tộc",
      "Cổ tích là sáng tác cá nhân có tên tác giả rõ ràng"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt đề tài lịch sử giữ nước với đề tài đời sống thường nhật, thiện – ác.",
    "explanation": "Truyền thuyết tôn vinh công lao và bài học lịch sử cộng đồng, còn cổ tích thần kỳ giải quyết xung đột thiện – ác theo ước mơ 'ở hiền gặp lành'."
  },
  {
    "id": "L10_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Truyền thuyết & Truyện cổ tích Việt Nam",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh 'ngọc trai – giếng nước' ở cuối truyện 'An Dương Vương và Mị Châu - Trọng Thủy' mang ý nghĩa biểu tượng kép nào?",
    "options": [
      "Vừa giải oan cho tấm lòng ngây thơ của Mị Châu vừa thể hiện sự cảm thông với nỗi ăn năn muộn màng của Trọng Thủy",
      "Chứng minh ngọc trai ở Cổ Loa có giá trị kinh tế rất cao thời cổ đại",
      "Ca ngợi tài năng xây dựng giếng nước ngọt của thợ thủ công Âu Lạc",
      "Khẳng định tình yêu cá nhân luôn chiến thắng hoàn toàn lịch sử"
    ],
    "correctIndex": 0,
    "hint": "Máu Mị Châu hóa ngọc trai, rửa trong nước giếng Trọng Thủy tự vẫn càng sáng hơn.",
    "explanation": "Chi tiết kỳ ảo giàu chất thơ thể hiện thái độ đánh giá nhân văn, sâu sắc của nhân dân: vừa nghiêm khắc với lỗi lầm lịch sử vừa bao dung trước tình cảm con người."
  },
  {
    "id": "L10_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Truyền thuyết & Truyện cổ tích Việt Nam",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đánh giá cái chết của Mị Châu dưới lưỡi gươm An Dương Vương, nhân dân thể hiện thái độ như thế nào?",
    "options": [
      "Khẳng định Mị Châu hoàn toàn có chủ ý phản bội tổ quốc để làm hoàng hậu",
      "Phê phán An Dương Vương quá tàn nhẫn khi không bỏ trốn cùng con gái",
      "Nghiêm khắc đặt lợi ích quốc gia dân tộc lên trên tình thân nhưng đồng thời vẫn xót thương trước bi kịch ngây thơ của nàng",
      "Vui mừng trước cái chết của cả hai vợ chồng Mị Châu – Trọng Thủy"
    ],
    "correctIndex": 2,
    "hint": "Cân bằng giữa bài học cảnh giác giữ nước và lòng cảm thông với người thiếu hiểu biết.",
    "explanation": "Cái chết của Mị Châu khẳng định nguyên tắc 'giữ nước trên tình nhà', song hình tượng ngọc trai sáng lại cho thấy tấm lòng độ lượng của nhân dân."
  },
  {
    "id": "L10_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Truyền thuyết & Truyện cổ tích Việt Nam",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong truyện cổ tích 'Tấm Cám', chuỗi hóa thân liên tiếp của Tấm (chim vàng anh → cây xoan đào → khung cửi → quả thị) thể hiện ý nghĩa gì?",
    "options": [
      "Sức sống mãnh liệt, bất diệt của cái thiện và tinh thần kiên quyết đấu tranh giành lại hạnh phúc chính đáng",
      "Sự bất lực của nhân vật Bụt khi không thể bảo vệ Tấm ngay từ đầu",
      "Nỗi tuyệt vọng muốn trốn tránh hoàn toàn cuộc sống trần gian",
      "Khả năng biến hóa ma thuật để trả thù tất cả người dân trong làng"
    ],
    "correctIndex": 0,
    "hint": "Tấm không còn thụ động khóc chờ Bụt giúp như ở phần đầu truyện.",
    "explanation": "Chuỗi hóa thân đánh dấu sự chuyển biến từ nhẫn nhịn sang chủ động phản kháng quyết liệt, khẳng định cái thiện không bao giờ bị tiêu diệt."
  },
  {
    "id": "L10_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Truyền thuyết & Truyện cổ tích Việt Nam",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự thay đổi vai trò của Bụt trong nửa sau truyện 'Tấm Cám' (chỉ xuất hiện ở phần đầu, sau đó biến mất) nói lên điều gì về quan niệm của người xưa?",
    "options": [
      "Muốn chiến thắng cái ác triệt để, con người phải tự mình đứng lên đấu tranh bằng nghị lực bản thân",
      "Người nghèo chỉ có thể thoát khổ khi may mắn được nhà vua để ý",
      "Mâu thuẫn xã hội sẽ tự động biến mất nếu biết chờ đợi đủ lâu",
      "Thần linh đã mất hết phép thuật sau khi Tấm tiến cung làm hoàng hậu"
    ],
    "correctIndex": 0,
    "hint": "Nhìn vào thời điểm Bụt xuất hiện cuối cùng trước khi Tấm lấy được vua.",
    "explanation": "Tư duy cổ tích dần vượt khỏi sự trông chờ vào lực lượng siêu nhiên, nhấn mạnh sức mạnh nội sinh và ý chí tự giải phóng của con người."
  },
  {
    "id": "L10_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Truyền thuyết & Truyện cổ tích Việt Nam",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong truyền thuyết 'An Dương Vương và Mị Châu - Trọng Thủy', chi tiết Rùa Vàng xuất hiện hai lần (xây thành/trao vuốt và chỉ mặt kẻ thù) có chức năng kết cấu gì?",
    "options": [
      "Chứng minh An Dương Vương không hề có năng lực trị vì đất nước",
      "Biểu thị sự thiên vị của thiên nhiên đối với quân đội Triệu Đà",
      "Chỉ để kéo dài thời gian diễn ra cuộc chiến đấu giữa hai vương quốc",
      "Vừa giải thích nguyên nhân thành công – thất bại vừa thể hiện chân lý: thần linh chỉ phù hộ người tỉnh táo, xứng đáng"
    ],
    "correctIndex": 3,
    "hint": "Chú ý sự khác biệt giữa lúc vua chăm lo xây thành với lúc vua chủ quan kiêu ngạo.",
    "explanation": "Rùa Vàng vừa là người trợ giúp vừa là tiếng nói lương tri lịch sử nhắc nhở bài học cảnh giác thường trực trong công cuộc giữ nước."
  },
  {
    "id": "L10_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Truyền thuyết & Truyện cổ tích Việt Nam",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cách giải quyết cái kết trong cổ tích 'Tấm Cám' phản ánh đặc điểm tâm lý nào của nhân dân lao động xưa?",
    "options": [
      "Quan niệm thỏa hiệp dễ dãi giữa người bị áp bức và kẻ bóc lột",
      "Ý định ca ngợi lối sống xa hoa trong chốn hoàng cung phong kiến",
      "Khát vọng công bằng tuyệt đối, quyết liệt tiêu diệt tận gốc cái ác để cái thiện được đền đáp xứng đáng",
      "Thái độ thờ ơ trước những bất công diễn ra trong gia đình"
    ],
    "correctIndex": 2,
    "hint": "Nhớ quy luật 'ở hiền gặp lành, ở ác gặp ác' trong thế giới cổ tích.",
    "explanation": "Đứng trong bối cảnh xã hội cũ đầy áp bức, người kể dân gian muốn trừng trị dứt khoát kẻ ác để khẳng định niềm tin công lý."
  },
  {
    "id": "L10_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Truyền thuyết & Truyện cổ tích Việt Nam",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh yếu tố kỳ ảo ở 'Thần thoại' và 'Cổ tích thần kỳ', nhận định nào sau đây là chuẩn xác nhất?",
    "options": [
      "Chỉ có thần thoại mới chứa nhân vật siêu nhiên còn cổ tích thì không",
      "Cả thần thoại lẫn cổ tích đều là ghi chép khoa học không hề có yếu tố kỳ ảo",
      "Yếu tố kỳ ảo trong cổ tích dùng để giải thích sự ra đời của mặt trời và biển cả",
      "Người xưa từng tin yếu tố kỳ ảo thần thoại là sự thật vũ trụ; ở cổ tích, yếu tố kỳ ảo chủ yếu là phương tiện nghệ thuật gửi gắm ước mơ"
    ],
    "correctIndex": 3,
    "hint": "Nghĩ về mức độ 'tin vào tính xác thực' của người tiếp nhận nguyên thủy và người nghe cổ tích.",
    "explanation": "Thần thoại gắn với niềm tin thiêng liêng về thế giới sơ khai, còn cổ tích thần kỳ mang tính hư cấu thẩm mỹ rõ nét để thỏa mãn ước mơ công lý."
  },
  {
    "id": "L10_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngụ ngôn, tục ngữ & Nghệ thuật tự sự dân gian",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc trưng cơ bản nhất về nội dung và hình thức của 'truyện ngụ ngôn' là gì?",
    "options": [
      "Miêu tả tỉ mỉ lịch sử hình thành các triều đại phong kiến qua nhiều thế kỷ",
      "Thể hiện cảm xúc nhớ nhung mùa thu bằng thể thơ thất ngôn bát cú",
      "Dùng lối kể ngắn gọn, thường mượn chuyện loài vật hoặc đồ vật để bóng gió khuyên răn, gửi gắm bài học nhân sinh cho con người",
      "Xây dựng những bức tượng đài anh hùng cộng đồng với quy mô vũ trụ"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ đến các truyện như 'Ếch ngồi đáy giếng', 'Thầy bói xem voi', 'Đẽo cày giữa đường'.",
    "explanation": "Truyện ngụ ngôn ngắn gọn, giàu tính ẩn dụ và hài hước, nhằm rút ra những kinh nghiệm ứng xử và bài học triết lý sâu sắc."
  },
  {
    "id": "L10_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngụ ngôn, tục ngữ & Nghệ thuật tự sự dân gian",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điểm khác nhau dễ nhận biết nhất giữa 'tục ngữ' và 'ca dao' là gì?",
    "options": [
      "Tục ngữ không bao giờ dùng vần điệu hay phép so sánh đối lập",
      "Tục ngữ là câu nói ngắn gọn đúc kết kinh nghiệm thiên nhiên, lao động, ứng xử thiên về lý trí; ca dao là thơ trữ tình thiên về bộc lộ tình cảm",
      "Tục ngữ chỉ có duy nhất sáu chữ còn ca dao dài hàng nghìn dòng",
      "Tục ngữ luôn được hát cùng dàn nhạc còn ca dao chỉ dùng để đọc thầm"
    ],
    "correctIndex": 1,
    "hint": "So sánh 'Đi một ngày đàng, học một sàng khôn' với 'Thân em như hạt mưa sa'.",
    "explanation": "Tục ngữ kết tinh trí tuệ và kinh nghiệm thực tiễn trong hình thức câu nói súc tích, còn ca dao biểu đạt thế giới cảm xúc phong phú bằng lời thơ."
  },
  {
    "id": "L10_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngụ ngôn, tục ngữ & Nghệ thuật tự sự dân gian",
    "category": "theory",
    "difficulty": "easy",
    "question": "Truyện ngụ ngôn 'Ếch ngồi đáy giếng' gửi gắm bài học sâu sắc nào về nhận thức và thái độ sống?",
    "options": [
      "Ca ngợi khả năng ca hát vang vọng của loài ếch dưới đáy giếng sâu",
      "Phê phán thói hiểu biết hạn hẹp, chủ quan, kiêu ngạo và nhắc nhở con người không ngừng mở rộng tầm nhìn",
      "Cảnh báo người nông dân không nên thả gia súc đi lại gần giếng nước",
      "Khuyên mọi loài vật nên tìm nơi ẩm thấp để sinh sống suốt đời"
    ],
    "correctIndex": 1,
    "hint": "Con ếch tưởng bầu trời chỉ bé bằng chiếc vung và mình là chúa tể.",
    "explanation": "Cái kết bị trâu giẫm bẹp nhắc nhở rằng sự tự phụ dựa trên môi trường chật hẹp sẽ dẫn tới sai lầm nghiêm trọng."
  },
  {
    "id": "L10_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngụ ngôn, tục ngữ & Nghệ thuật tự sự dân gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong truyện ngụ ngôn 'Thầy bói xem voi', vì sao năm ông thầy bói lại cãi nhau ầm ĩ không ai chịu ai?",
    "options": [
      "Mỗi người chỉ sờ một bộ phận nhỏ rồi vội vàng lấy cái bộ phận ấy quy chụp thành toàn bộ sự vật",
      "Con voi liên tục di chuyển khiến họ không thể đứng yên quan sát",
      "Các ông cố tình nói dối để khoe khoang sự hiểu biết của mình",
      "Chủ con voi ra lệnh cho họ đưa ra những câu trả lời khác nhau"
    ],
    "correctIndex": 0,
    "hint": "Một ông sờ vòi, một ông sờ ngà, một ông sờ tai, chân, đuôi...",
    "explanation": "Truyện phê phán lối nhìn nhận phiến diện, chủ quan; muốn hiểu đúng bản chất sự vật phải quan sát toàn diện từ nhiều góc độ."
  },
  {
    "id": "L10_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngụ ngôn, tục ngữ & Nghệ thuật tự sự dân gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu tục ngữ 'Tấc đất tấc vàng' sử dụng biện pháp nghệ thuật gì để cô đọng kinh nghiệm?",
    "options": [
      "Lối nói ngược phi lý để tạo tiếng cười sảng khoái",
      "Liệt kê dài dòng nhiều dẫn chứng lịch sử có thật",
      "Ẩn dụ tương đương kết hợp phép đối xứng ngắn gọn, giàu sức nhấn mạnh",
      "Phép nhân hóa diễn tả nỗi buồn thương của người nông dân"
    ],
    "correctIndex": 2,
    "hint": "So sánh trực tiếp một đơn vị đất đai rất nhỏ với kim loại quý giá.",
    "explanation": "Phép ẩn dụ ngắn gọn, cân đối giúp câu tục ngữ khẳng định giá trị vô cùng quý báu của đất đai trong nền văn minh nông nghiệp."
  },
  {
    "id": "L10_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngụ ngôn, tục ngữ & Nghệ thuật tự sự dân gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Bài học thực tiễn mà truyện ngụ ngôn 'Đẽo cày giữa đường' muốn nhấn mạnh là gì?",
    "options": [
      "Cần có chủ kiến vững vàng, biết chọn lọc ý kiến góp ý chứ không nên nghe theo dư luận một cách mù quáng",
      "Không bao giờ nên lắng nghe lời khuyên của những người xung quanh",
      "Làm nghề thợ mộc cần chuyển xưởng vào nơi hẻo lánh ít người qua lại",
      "Mọi vật dụng nông nghiệp đều phải làm thật nhỏ để dễ mang theo"
    ],
    "correctIndex": 0,
    "hint": "Chàng thợ mộc cứ ai bảo sao lại đẽo nhỏ hơn, cuối cùng chẳng còn chiếc cày nào.",
    "explanation": "Tiếp thu thiếu chọn lọc sẽ khiến công sức đổ sông đổ biển; cần tỉnh táo kiên định với mục tiêu và nguyên tắc phù hợp."
  },
  {
    "id": "L10_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngụ ngôn, tục ngữ & Nghệ thuật tự sự dân gian",
    "category": "application",
    "difficulty": "medium",
    "question": "Về mặt nghệ thuật, các câu tục ngữ như 'Cơn đằng đông vừa trông vừa chạy / Cơn đằng nam vừa làm vừa chơi' có ưu thế gì giúp người xưa dễ nhớ?",
    "options": [
      "Sử dụng dày đặc từ ngữ Hán Việt trang trọng học thuật",
      "Mượn điển tích từ văn học nước ngoài để minh họa",
      "Dung lượng rất dài và có cốt truyện ly kỳ hấp dẫn",
      "Cấu trúc hai vế song song đối xứng chặt chẽ, có vần lưng và nhịp điệu cân đối"
    ],
    "correctIndex": 3,
    "hint": "Chú ý tiếng 'đông – trông', 'nam – làm' và cách chia nhịp hai vế.",
    "explanation": "Nhịp điệu đối xứng và vần vè hài hòa là đặc sản thi pháp giúp tục ngữ truyền khẩu dễ dàng qua nhiều thế hệ."
  },
  {
    "id": "L10_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngụ ngôn, tục ngữ & Nghệ thuật tự sự dân gian",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cái hay đặc sắc của tiếng cười trong truyện ngụ ngôn 'Treo biển' là gì?",
    "options": [
      "Gây xúc động rơi nước mắt trước hoàn cảnh khó khăn của người bán cá",
      "Tạo kịch tính tăng dần qua việc lần lượt lược bỏ từng từ đến mức tấm biển mất sạch ý nghĩa thông tin",
      "Khuyên người buôn bán không cần treo bất cứ biển hiệu nào trước cửa hàng",
      "Ca ngợi tài năng biên tập ngôn ngữ ngắn gọn của những vị khách qua đường"
    ],
    "correctIndex": 1,
    "hint": "Tấm biển 'Ở đây có bán cá tươi' bị cắt dần rồi cuối cùng gỡ hẳn xuống.",
    "explanation": "Từ 'biết lắng nghe' sang 'thiếu chính kiến' tạo nên chuỗi tình huống vừa phi lý vừa rất đời, nhấn mạnh vai trò của tư duy phản biện độc lập."
  },
  {
    "id": "L10_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngụ ngôn, tục ngữ & Nghệ thuật tự sự dân gian",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đánh giá cặp tục ngữ 'Không thầy đố mày làm nên' và 'Học thầy không tày học bạn', thái độ tiếp nhận khoa học nhất là gì?",
    "options": [
      "Khẳng định chỉ cần học bạn là đủ và hoàn toàn phủ nhận vai trò của người thầy",
      "Nhìn nhận cả hai trong mối quan hệ bổ sung biện chứng: vừa trân trọng công ơn dạy dỗ của thầy vừa đề cao tinh thần tự học, hợp tác cùng bạn bè",
      "Cho rằng tục ngữ dân gian luôn mâu thuẫn vô nghĩa nên không thể áp dụng",
      "Chỉ tin vào một câu duy nhất tùy theo tâm trạng của từng ngày"
    ],
    "correctIndex": 1,
    "hint": "Tục ngữ phản ánh nhiều khía cạnh đa dạng của chân lý trong những hoàn cảnh khác nhau.",
    "explanation": "Mỗi câu tục ngữ đúng trong một góc nhìn cụ thể; kết hợp cả hai mang lại triết lý học tập toàn diện và sâu sắc."
  },
  {
    "id": "L10_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngụ ngôn, tục ngữ & Nghệ thuật tự sự dân gian",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đóng góp chung quan trọng nhất của nghệ thuật tự sự dân gian (thần thoại, truyền thuyết, cổ tích, ngụ ngôn) đối với văn học viết sau này là gì?",
    "options": [
      "Chỉ giữ vai trò tài liệu khảo cổ học chứ không có giá trị thẩm mỹ",
      "Áp đặt các quy định cứng nhắc khiến văn học viết không thể sáng tạo thêm",
      "Loại bỏ hoàn toàn nhu cầu miêu tả tâm lý nhân vật trong tiểu thuyết hiện đại",
      "Cung cấp kho tàng cốt truyện, mô-típ, biểu tượng, ngôn ngữ giàu hình ảnh và cảm hứng nhân đạo sâu sắc"
    ],
    "correctIndex": 3,
    "hint": "Nhiều nhà thơ, nhà văn lớn sau này vẫn khai thác chất liệu cổ tích, truyền thuyết, ca dao.",
    "explanation": "Văn học dân gian là mạch nguồn nuôi dưỡng tâm hồn dân tộc và đặt nền móng nghệ thuật vững chắc cho văn học viết Việt Nam."
  },
  {
    "id": "L10_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập & Tổng hợp Chặng 1: Thần thoại, Sử thi & Văn học dân gian",
    "category": "exam",
    "difficulty": "easy",
    "question": "Thể loại văn học dân gian nào tập trung lý giải nguồn gốc vũ trụ, trời đất và các hiện tượng tự nhiên qua hình tượng các vị thần?",
    "options": [
      "Thần thoại",
      "Truyện ngụ ngôn",
      "Tục ngữ lao động",
      "Ca dao hài hước"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại 'Thần Trụ Trời' và 'Prô-mê-tê và loài người'.",
    "explanation": "Thần thoại suy nguyên giải thích cách thế giới được tạo lập từ góc nhìn nguyên thủy đầy trí tưởng tượng kỳ vĩ."
  },
  {
    "id": "L10_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập & Tổng hợp Chặng 1: Thần thoại, Sử thi & Văn học dân gian",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhân vật anh hùng nào dưới đây đại diện tiêu biểu cho tinh thần thượng võ và lý tưởng phồn vinh cộng đồng của sử thi Tây Nguyên?",
    "options": [
      "Đăm Săn",
      "Ra-ma",
      "Prô-mê-tê",
      "Héc-to"
    ],
    "correctIndex": 0,
    "hint": "Chàng giao chiến với Mtao Mxây và mở tiệc mừng suốt mùa.",
    "explanation": "Đăm Săn là hình tượng anh hùng cộng đồng rực rỡ của pho sử thi Ê-đê."
  },
  {
    "id": "L10_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập & Tổng hợp Chặng 1: Thần thoại, Sử thi & Văn học dân gian",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong sử thi Hy Lạp 'Ô-đi-xê', phẩm chất giúp nhân vật chính vượt qua hàng loạt cạm bẫy trên hành trình 10 năm về quê là gì?",
    "options": [
      "Phép thuật hô mưa gọi gió của các vị thần địa ngục",
      "Trí tuệ mưu lược, sự bình tĩnh và lòng chung thủy hướng về gia đình, quê hương",
      "Số lượng quân đội khổng lồ luôn bảo vệ xung quanh chàng",
      "Khả năng bay nhanh qua biển cả nhờ đôi cánh bằng sáp ong"
    ],
    "correctIndex": 1,
    "hint": "Nhớ phép thử chiếc giường gỗ ô-liu và mưu kế đánh lừa kẻ thù.",
    "explanation": "Ô-đi-xê là kiểu mẫu người anh hùng trí tuệ, bền chí vượt thử thách để bảo vệ mái ấm I-ta-ca."
  },
  {
    "id": "L10_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập & Tổng hợp Chặng 1: Thần thoại, Sử thi & Văn học dân gian",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cặp đôi tác phẩm nào sau đây đều khai thác chủ đề người phụ nữ khẳng định phẩm giá, tình yêu hoặc khát vọng công bằng?",
    "options": [
      "Đẽo cày giữa đường và Treo biển",
      "Ra-ma-ya-na (nàng Xi-ta) và Tấm Cám (nàng Tấm)",
      "Ếch ngồi đáy giếng và Hê-ra-clét",
      "Thần Trụ Trời và Thầy bói xem voi"
    ],
    "correctIndex": 1,
    "hint": "Chọn cặp tác phẩm có nhân vật nữ kiên cường bảo vệ danh dự và hạnh phúc.",
    "explanation": "Cả Xi-ta (giữ vững phẩm hạnh trong ngọn lửa thần) lẫn Tấm (kiên cường tái sinh để chiến thắng cái ác) đều ngợi ca vẻ đẹp và sức sống của người phụ nữ."
  },
  {
    "id": "L10_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập & Tổng hợp Chặng 1: Thần thoại, Sử thi & Văn học dân gian",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điểm khác biệt cốt lõi về thái độ đối với biến cố lịch sử giữa 'thần thoại' và 'truyền thuyết' là:",
    "options": [
      "Thần thoại không có yếu tố kỳ ảo; truyền thuyết hoàn toàn do người kể bịa đặt",
      "Thần thoại dùng thể thơ lục bát; truyền thuyết dùng toàn bộ thể văn biền ngẫu",
      "Thần thoại giải thích trật tự tự nhiên thời hồng hoang; truyền thuyết tái hiện và lý giải nhân vật, sự kiện lịch sử của dân tộc",
      "Thần thoại chỉ kể chuyện loài vật; truyền thuyết chỉ kể chuyện cung đình"
    ],
    "correctIndex": 2,
    "hint": "So sánh 'Thần Trụ Trời' với 'An Dương Vương và Mị Châu - Trọng Thủy'.",
    "explanation": "Truyền thuyết luôn có 'cốt lõi lịch sử' và gửi gắm bài học dựng nước, giữ nước sâu sắc cho cộng đồng."
  },
  {
    "id": "L10_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập & Tổng hợp Chặng 1: Thần thoại, Sử thi & Văn học dân gian",
    "category": "exam",
    "difficulty": "medium",
    "question": "Câu tục ngữ nào sau đây đúc kết kinh nghiệm về tinh thần đoàn kết và sức mạnh tập thể?",
    "options": [
      "Chuồn chuồn bay thấp thì mưa, bay cao thì nắng",
      "Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao",
      "Đêm tháng năm chưa nằm đã sáng, ngày tháng mười chưa cười đã tối",
      "Tốt gỗ hơn tốt nước sơn"
    ],
    "correctIndex": 1,
    "hint": "Chọn câu đề cao sức mạnh khi nhiều người hợp lực lại.",
    "explanation": "Hình ảnh ẩn dụ giản dị 'một cây' đối lập 'ba cây' khẳng định sức mạnh vô địch của sự đồng lòng đoàn kết."
  },
  {
    "id": "L10_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập & Tổng hợp Chặng 1: Thần thoại, Sử thi & Văn học dân gian",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi đọc hiểu một đoạn trích sử thi, tiêu chí nào quan trọng nhất giúp nhận diện chính xác đặc trưng thể loại?",
    "options": [
      "Người kể chuyện toàn tri trang trọng, không gian – thời gian sử thi rộng lớn, nhân vật anh hùng lý tưởng hóa và thủ pháp so sánh, phóng đại",
      "Sử dụng chủ yếu ngôn ngữ đối thoại hàng ngày kết hợp hài kịch đường phố",
      "Tập trung giải thích quy tắc dấu câu và chính tả tiếng Việt",
      "Nhấn mạnh cảm xúc cô đơn nhỏ bé của cái tôi cá nhân trước cuộc đời"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại bốn yếu tố thi pháp lớn của sử thi anh hùng.",
    "explanation": "Tầm vóc lịch sử – cộng đồng, người anh hùng chuẩn mực và ngôn ngữ hào sảng, giàu nhịp điệu là dấu hiệu nhận diện rõ nhất của sử thi."
  },
  {
    "id": "L10_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập & Tổng hợp Chặng 1: Thần thoại, Sử thi & Văn học dân gian",
    "category": "exam",
    "difficulty": "hard",
    "question": "Hình tượng 'ngọn lửa' của Prô-mê-tê và hình ảnh 'bước qua ngọn lửa thần' của Xi-ta có điểm tương đồng và khác biệt về ý nghĩa biểu tượng ra sao?",
    "options": [
      "Đều là hình ảnh miêu tả hiện tượng cháy rừng tự nhiên thời cổ đại",
      "Không hề mang bất cứ tầng nghĩa ẩn dụ nào ngoài nghĩa đen vật lý",
      "Cùng mang sức mạnh thiêng liêng biến đổi số phận, nhưng lửa Prô-mê-tê tượng trưng tri thức văn minh nhân loại còn lửa Xi-ta tượng trưng sự thanh lọc, minh chứng phẩm tiết",
      "Đều biểu thị sự trừng phạt tàn nhẫn của các thế lực bóng tối dưới trần gian"
    ],
    "correctIndex": 2,
    "hint": "Xét vai trò của lửa trong hai nền văn hóa Hy Lạp và Ấn Độ cổ đại.",
    "explanation": "Cùng dùng biểu tượng nguyên tố lửa đầy tính linh thiêng, song mỗi sử thi – thần thoại thổi vào đó một thông điệp nhân văn đặc sắc."
  },
  {
    "id": "L10_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập & Tổng hợp Chặng 1: Thần thoại, Sử thi & Văn học dân gian",
    "category": "exam",
    "difficulty": "hard",
    "question": "Qua các văn bản đã học ở Chặng 1, điểm gặp gỡ lớn nhất giữa văn học dân gian Việt Nam và văn học cổ đại thế giới là gì?",
    "options": [
      "Đều chỉ lưu truyền bằng văn bản in ấn hàng loạt trong các thư viện lớn",
      "Đều né tránh mọi mâu thuẫn giữa con người với thiên nhiên và cái ác",
      "Đều đề cao trí tuệ, lòng dũng cảm, khát vọng công bằng, tình yêu quê hương và niềm tin vào những giá trị nhân văn bền vững",
      "Đều tuyệt đối phủ nhận vai trò của tình cảm gia đình trong đời sống xã hội"
    ],
    "correctIndex": 2,
    "hint": "Khái quát sợi chỉ đỏ nhân văn nối liền Đông – Tây thời cổ.",
    "explanation": "Bất chấp khoảng cách địa lý và thời gian, sáng tạo dân gian nhân loại đều hướng đến vẻ đẹp chân – thiện – mỹ và sức sống con người."
  },
  {
    "id": "L10_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập & Tổng hợp Chặng 1: Thần thoại, Sử thi & Văn học dân gian",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhận định nào sau đây đánh giá sai về giá trị của tiếng cười trong văn học dân gian (ca dao hài hước và truyện ngụ ngôn)?",
    "options": [
      "Các thủ pháp như phóng đại, nói ngược, tương phản tạo nên sức hấp dẫn độc đáo cho tiếng cười dân gian",
      "Tiếng cười vừa giúp giải tỏa mệt nhọc lao động vừa rèn luyện tư duy phản biện, phê phán thói xấu",
      "Tiếng cười dân gian chỉ nhằm mục đích giải trí vô thưởng vô phạt và hoàn toàn không chứa đựng bài học nhận thức nào",
      "Qua tiếng cười hóm hỉnh, người dân bộc lộ thái độ sống lạc quan và trí tuệ sắc sảo"
    ],
    "correctIndex": 2,
    "hint": "Đọc kỹ yêu cầu tìm nhận định SAI (chú ý các từ phủ định cực đoan).",
    "explanation": "Tiếng cười dân gian luôn gắn liền với chiều sâu trí tuệ, giá trị giáo dục nhẹ nhàng và thái độ phản ánh xã hội sắc bén chứ không chỉ giải trí thuần túy."
  },
  {
    "id": "L10_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật: Cảm xúc mùa thu (Thu hứng) & Hoàng Hạc lâu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ 'Cảm xúc mùa thu' (Thu hứng - bài 1) của Đỗ Phủ được sáng tác theo thể thơ nào?",
    "options": [
      "Thất ngôn bát cú Đường luật (8 câu, mỗi câu 7 chữ)",
      "Thơ lục bát truyền thống của Việt Nam",
      "Thơ hai-cư ba dòng của Nhật Bản",
      "Ngũ ngôn tứ tuyệt (4 câu, mỗi câu 5 chữ)"
    ],
    "correctIndex": 0,
    "hint": "Đỗ Phủ là bậc thầy của thơ luật Đường đời Đường.",
    "explanation": "'Thu hứng' gồm tám câu thất ngôn tuân thủ chặt chẽ quy định về niêm, luật, đối và vần của thể thất ngôn bát cú Đường luật."
  },
  {
    "id": "L10_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật: Cảm xúc mùa thu (Thu hứng) & Hoàng Hạc lâu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai cặp câu bắt buộc phải tuân thủ phép 'đối' nghiêm ngặt trong một bài thơ thất ngôn bát cú Đường luật là:",
    "options": [
      "Hai câu đề (câu 1–2) và hai câu thực (câu 3–4)",
      "Hai câu đề (câu 1–2) và hai câu kết (câu 7–8)",
      "Hai câu luận (câu 5–6) và hai câu kết (câu 7–8)",
      "Hai câu thực (câu 3–4) và hai câu luận (câu 5–6)"
    ],
    "correctIndex": 3,
    "hint": "Nhớ cấu trúc 'Đề – Thực – Luận – Kết' và vị trí trung tâm tạo cân đối của bài thơ.",
    "explanation": "Cặp câu thực (3–4) và cặp câu luận (5–6) phải đối xứng chặt chẽ về từ loại, thanh điệu và ý nghĩa."
  },
  {
    "id": "L10_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật: Cảm xúc mùa thu (Thu hứng) & Hoàng Hạc lâu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hoàn cảnh sáng tác của chùm thơ 'Thu hứng' (trong đó có 'Cảm xúc mùa thu') của Đỗ Phủ là gì?",
    "options": [
      "Khi Đỗ Phủ vừa đỗ đầu kỳ thi tiến sĩ và được phong chức tể tướng",
      "Khi nhà thơ đang đi du ngoạn cùng Lý Bạch trên đỉnh Hoàng Sơn thanh bình",
      "Khi Đỗ Phủ lần đầu tiên rời quê nhà lên kinh đô Tràng An lúc còn trẻ",
      "Khi nhà thơ già yếu, sống phiêu dạt nơi đất khách ở Quỳ Châu trong cảnh loạn lạc An – Sử vừa qua"
    ],
    "correctIndex": 3,
    "hint": "Chú ý nỗi nhớ quê hương Trường An và nỗi ưu thời mẫn thế trong từng câu thơ.",
    "explanation": "Bài thơ viết năm 766 tại Quỳ Châu, khi đất nước vừa trải qua biến loạn, tâm trạng nhà thơ chất chứa nỗi buồn xa xứ và lo cho vận nước."
  },
  {
    "id": "L10_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật: Cảm xúc mùa thu (Thu hứng) & Hoàng Hạc lâu",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu thơ mở đầu 'Ngọc lộ điêu thương phong thụ lâm' (Lác đác rừng phong hạt móc sa), không gian mùa thu hiện lên mang sắc thái gì?",
    "options": [
      "Sôi động, nhộn nhịp với tiếng chim hót gọi mùa xuân về",
      "Tiêu điều, lạnh lẽo, tàn úa và thấm đượm không khí ảm đạm buồn bã",
      "Rực rỡ, ấm áp, tràn ngập hương thơm hoa trái chín rộ",
      "Tươi vui, phấn khởi của buổi sáng mùa gặt trên đồng bằng"
    ],
    "correctIndex": 1,
    "hint": "Chú ý động từ 'điêu thương' nghĩa là làm tiêu điều, xơ xác.",
    "explanation": "Hạt sương móc trắng làm xơ xác rừng phong gợi lên bức tranh thu nhuốm màu tang thương, đồng điệu với nỗi lòng tan nát của thi nhân."
  },
  {
    "id": "L10_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật: Cảm xúc mùa thu (Thu hứng) & Hoàng Hạc lâu",
    "category": "application",
    "difficulty": "medium",
    "question": "Bút pháp 'tả cảnh ngụ tình' trong bốn câu đầu bài 'Thu hứng' của Đỗ Phủ được thể hiện rõ nhất qua cặp câu thực nào?",
    "options": [
      "Mặt trời vừa mọc / Hoa cúc nở đầy vườn",
      "Sóng vọt lưng trời / Mây sa mặt đất (Giang gian ba lãng kiêm thiên dũng / Tái thượng phong vân tiếp địa âm)",
      "Trăng treo đỉnh núi / Suối chảy róc rách quanh nhà",
      "Mười năm gió bụi / Một cánh chim bằng"
    ],
    "correctIndex": 1,
    "hint": "Nghĩ đến sự chao đảo dữ dội giữa trời đất và tâm trạng bất an của thời cuộc.",
    "explanation": "Cảnh sóng tung lên trời và mây sà xuống đất tạo nên không khí chao đảo, dữ dội, hàm ẩn nỗi biến động khôn lường của thời thế và lòng người."
  },
  {
    "id": "L10_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật: Cảm xúc mùa thu (Thu hứng) & Hoàng Hạc lâu",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh 'cúc nở hai mùa' và 'lệ cũ tuôn đầy' cùng 'con thuyền lẻ loi buộc chặt lòng nhớ cố viên' ở cặp câu luận diễn tả điều gì?",
    "options": [
      "Quyết tâm đi buôn bán trên sông Trường Giang bằng con thuyền nhỏ",
      "Sự vui mừng khi được ở lại Quỳ Châu sinh sống mãi mãi",
      "Niềm say mê thú vui trồng hoa cúc và chèo thuyền du ngoạn của tuổi già",
      "Nỗi sầu xa quê kéo dài triền miên qua năm tháng và khát vọng trở về quê cũ nhưng bất lực"
    ],
    "correctIndex": 3,
    "hint": "Nhớ bản dịch: 'Khóm cúc tuôn thêm dòng lệ cũ / Con thuyền buộc chặt mối tình nhà'.",
    "explanation": "Chữ 'hai mùa' (lưỡng khai) đo đếm thời gian lưu lạc; 'lệ cũ' và 'con thuyền buộc chặt' kết tinh nỗi nhớ quê hương tha thiết, day dứt."
  },
  {
    "id": "L10_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật: Cảm xúc mùa thu (Thu hứng) & Hoàng Hạc lâu",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết âm thanh 'tiếng dao thước may áo rét' và 'tiếng chày đập vải' ở hai câu kết bài 'Thu hứng' có giá trị gợi cảm gì?",
    "options": [
      "Miêu tả sự phát triển sầm uất của nghề dệt may thủ công tại Quỳ Châu",
      "Khẳng định cuộc sống vật chất dư dả, thanh bình của binh lính ngoài biên ải",
      "Gợi nỗi lo toan của người dân mùa lạnh và làm bật lên nỗi khắc khoải hướng về kinh thành Trường An xa xôi",
      "Tạo không khí vui nhộn chuẩn bị đón lễ hội mùa thu"
    ],
    "correctIndex": 2,
    "hint": "Âm thanh sinh hoạt buổi hoàng hôn thường khơi sâu nỗi buồn của kẻ lữ thứ.",
    "explanation": "Âm thanh rộn ràng may áo mùa rét cho người đi xa càng khoét sâu nỗi cô đơn, nỗi nhớ cố hương và tình thương người dân thời loạn của Đỗ Phủ."
  },
  {
    "id": "L10_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật: Cảm xúc mùa thu (Thu hứng) & Hoàng Hạc lâu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong bài 'Hoàng Hạc lâu' của Thôi Hiệu, câu hỏi cuối bài 'Nhật mộ hương quan hà xứ thị? / Yên ba giang thượng sử nhân sầu' mang đậm màu sắc cảm xúc nào?",
    "options": [
      "Niềm tự hào kiêu hãnh vì đã chinh phục được đỉnh núi cao nhất phương Nam",
      "Nỗi hoài hương mênh mông, bâng khuâng giữa cảnh chiều tà khói sóng mịt mù trên sông",
      "Tâm trạng hào hứng mong chờ chuyến đi xa mới đến vùng đất lạ",
      "Sự tức giận khi người tiên cưỡi hạc vàng không quay trở lại"
    ],
    "correctIndex": 1,
    "hint": "Dịch nghĩa: 'Trời chiều, quê hương ở đâu nhỉ? / Trên sông khói sóng khiến lòng người buồn bã'.",
    "explanation": "Không gian rộng lớn đối lập với câu hỏi bỏ lửng gợi nỗi nhớ quê nhà dâng trào vô tận khi hoàng hôn buông xuống."
  },
  {
    "id": "L10_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật: Cảm xúc mùa thu (Thu hứng) & Hoàng Hạc lâu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nét đặc sắc nhất trong nghệ thuật đối chiếu không gian và thời gian của bài 'Thu hứng' (bài 1) là gì?",
    "options": [
      "Dịch chuyển nhịp nhàng từ khung cảnh thiên nhiên rộng lớn bốn bề sang thế giới nội tâm sâu kín của con người",
      "Ghi chép lại hành trình đi bộ qua từng con phố ở kinh thành Trường An",
      "Dùng toàn bộ câu cảm thán mà không hề có một hình ảnh thiên nhiên nào",
      "Chỉ tập trung miêu tả chi tiết một bông hoa cúc từ đầu đến cuối bài"
    ],
    "correctIndex": 0,
    "hint": "Quan sát sự thu hẹp tiêu điểm từ rừng phong, núi Vu, sóng trời đến con thuyền, khóm cúc và lòng người.",
    "explanation": "Bố cục đi từ viễn cảnh (rừng núi, trời đất) vào cận cảnh (hoa cúc, thuyền côi) và chiều sâu tâm cảnh tạo sức ám ảnh mãnh liệt."
  },
  {
    "id": "L10_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật: Cảm xúc mùa thu (Thu hứng) & Hoàng Hạc lâu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao chữ 'nhãn tự' (từ then chốt sáng giá nhất) luôn được coi trọng đặc biệt trong thi pháp thơ Đường luật?",
    "options": [
      "Vì triều đình bắt buộc các nhà thơ phải gạch chân chữ đó khi nộp bài",
      "Nhằm đánh đố người đọc khiến không ai hiểu được ý nghĩa câu thơ",
      "Do dung lượng bài thơ rất cô đọng nên một chữ đắt giá có khả năng gợi mở toàn bộ thần thái cảnh vật và chiều sâu cảm xúc",
      "Vì mỗi bài thơ Đường chỉ cho phép sử dụng một động từ duy nhất"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ đến tác dụng của chữ 'khai', 'hệ', 'điêu thương' trong bài 'Thu hứng'.",
    "explanation": "Trong thể thơ hàm súc ý tại ngôn ngoại, từng từ được chắt lọc tối đa; một 'nhãn tự' tinh tế đủ thắp sáng cả câu thơ."
  },
  {
    "id": "L10_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chùm thơ Hai-cư Nhật Bản & Nghệ thuật cô đọng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hình thức cổ điển chuẩn mực của một bài thơ Hai-cư (Haiku) truyền thống Nhật Bản gồm bao nhiêu âm tiết (nhịp) qua 3 dòng?",
    "options": [
      "28 âm tiết phân bố theo 4 dòng: 7 – 7 – 7 – 7",
      "56 âm tiết phân bố theo 8 dòng: thất ngôn bát cú",
      "14 âm tiết phân bố theo 2 dòng: 6 – 8",
      "17 âm tiết phân bố theo 3 dòng: 5 – 7 – 5"
    ],
    "correctIndex": 3,
    "hint": "Đây là một trong những thể thơ ngắn nhất trên thế giới.",
    "explanation": "Thơ Hai-cư cổ điển gồm đúng 3 dòng với số lượng âm tiết lần lượt là 5 – 7 – 5, đề cao tính cô đọng tối đa."
  },
  {
    "id": "L10_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chùm thơ Hai-cư Nhật Bản & Nghệ thuật cô đọng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong thơ Hai-cư, 'quý ngữ' (kigo) là khái niệm dùng để chỉ yếu tố gì?",
    "options": [
      "Số tiền nhuận bút trả cho nhà thơ nổi tiếng",
      "Một câu hỏi tu từ đặt ở cuối bài thơ để kết thúc ý",
      "Từ ngữ gợi báo mùa trong năm (như hoa anh đào, tuyết, ve kêu, sương mùa thu)",
      "Tên đầy đủ của vị hoàng đế đang trị vì vào thời điểm sáng tác"
    ],
    "correctIndex": 2,
    "hint": "Mỗi bài thơ Hai-cư thường gắn với một mùa nhất định của thiên nhiên.",
    "explanation": "Quý ngữ gắn kết khoảnh khắc hiện tại trong bài thơ với nhịp tuần hoàn vĩnh cửu của bốn mùa thiên nhiên Nhật Bản."
  },
  {
    "id": "L10_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chùm thơ Hai-cư Nhật Bản & Nghệ thuật cô đọng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thi sĩ nào được tôn vinh là bậc thầy vĩ đại nhất, đưa thơ Hai-cư Nhật Bản lên đỉnh cao nghệ thuật?",
    "options": [
      "Hàn Mặc Tử",
      "Mát-su-ô Ba-sô",
      "A. X. Pu-skin",
      "Thôi Hiệu"
    ],
    "correctIndex": 1,
    "hint": "Ông là tác giả bài thơ nổi tiếng về con quạ đậu trên cành khô buổi chiều thu.",
    "explanation": "Ba-sô (1644–1694) đã nâng Hai-cư từ trò chơi ngôn từ thành nghệ thuật thiền vị sâu sắc về thiên nhiên và đời người."
  },
  {
    "id": "L10_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chùm thơ Hai-cư Nhật Bản & Nghệ thuật cô đọng",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài Hai-cư nổi tiếng của Ba-sô: 'Trên cành khô / Cánh quạ đậu / Chiều thu', sự tương phản giữa hình ảnh nào tạo nên chiều sâu thẩm mỹ?",
    "options": [
      "Âm thanh ầm ĩ của sấm chớp đối lập với tiếng sóng biển dạt dào",
      "Vật thể nhỏ bé, đen sẫm (cánh quạ) đặt giữa không gian chiều thu mênh mông, tĩnh lặng, gầy guộc (cành khô)",
      "Đám đông nhộn nhịp trong thành phố đối lập với sự cô đơn trong phòng kín",
      "Màu sắc sặc sỡ của hoa đào đối lập với tuyết trắng mùa đông"
    ],
    "correctIndex": 1,
    "hint": "Cảm nhận tinh thần tối giản như một bức tranh thủy mặc chỉ vài nét chấm phá.",
    "explanation": "Vài nét phác họa cô đọng gợi cảm thức cô tịch, thanh tao và nỗi lắng sâu của buổi chiều thu."
  },
  {
    "id": "L10_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chùm thơ Hai-cư Nhật Bản & Nghệ thuật cô đọng",
    "category": "application",
    "difficulty": "medium",
    "question": "Quý ngữ xác định mùa trong bài thơ 'Trên cành khô / Cánh quạ đậu / Chiều thu' là cụm từ nào?",
    "options": [
      "Chiều thu (aki no kure)",
      "Cánh quạ",
      "Đậu",
      "Trên cành khô"
    ],
    "correctIndex": 0,
    "hint": "Tìm từ chỉ trực tiếp thời điểm của bốn mùa trong năm.",
    "explanation": "'Chiều thu' là quý ngữ mùa thu, vừa định vị thời gian vừa lan tỏa sắc thái trầm lắng, u huyền cho toàn bài thơ."
  },
  {
    "id": "L10_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chùm thơ Hai-cư Nhật Bản & Nghệ thuật cô đọng",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài Hai-cư của Chiyo-ni (Chi-yô): 'Ôi hoa triêu nhan / Dây gầu vương hoa bên giếng / Đành xin nước nhà bên', chi tiết 'xin nước nhà bên' thể hiện thái độ sống nào?",
    "options": [
      "Nỗi sợ hãi loài hoa có độc tố bám vào sợi dây kéo nước",
      "Ý định sang nhà hàng xóm để khoe khoang về giếng nước đầy hoa của mình",
      "Lòng nâng niu, trân trọng vẻ đẹp mong manh của sự sống tự nhiên đến mức không nỡ làm tổn thương dây hoa",
      "Sự lười biếng không muốn tự mình kéo gầu nước giếng mỗi sáng"
    ],
    "correctIndex": 2,
    "hint": "Phản ứng tinh tế khi phát hiện dây hoa triêu nhan quấn chặt quanh dây gầu.",
    "explanation": "Hành động giản dị mà cao đẹp biểu lộ tình yêu thiên nhiên sâu sắc và sự hòa hợp tuyệt đối với vạn vật trong văn hóa Nhật Bản."
  },
  {
    "id": "L10_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chùm thơ Hai-cư Nhật Bản & Nghệ thuật cô đọng",
    "category": "application",
    "difficulty": "medium",
    "question": "Bài Hai-cư của Ít-sa: 'Chậm rì, chậm rì / Kìa con ốc nhỏ / Trèo núi Phú Sĩ' gửi gắm triết lý nhân sinh gì?",
    "options": [
      "Khuyên con người nên bỏ cuộc ngay khi gặp thử thách quá lớn",
      "Miêu tả độ cao hiểm trở của ngọn núi lửa Phú Sĩ mùa đông",
      "Sự kiên trì bền bỉ, nỗ lực vượt qua giới hạn nhỏ bé của bản thân để chinh phục đỉnh cao lớn lao",
      "Chế giễu tốc độ di chuyển chậm chạp đáng buồn cười của loài ốc sên"
    ],
    "correctIndex": 2,
    "hint": "Đặt sự nhỏ bé của con ốc cạnh sự hùng vĩ của ngọn núi thiêng cao nhất nước Nhật.",
    "explanation": "Tương phản cực đại tạo nên vừa chất thơ ngộ nghĩnh vừa bài học sâu xa về nghị lực kiên nhẫn từng bước tiến lên."
  },
  {
    "id": "L10_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chùm thơ Hai-cư Nhật Bản & Nghệ thuật cô đọng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tính 'hàm súc' và 'khoảng trống' (dư ba) trong thơ Hai-cư đòi hỏi người đọc phải tham gia vào quá trình tiếp nhận như thế nào?",
    "options": [
      "Tự động viết thêm ba mươi câu nữa để biến bài thơ thành truyện ngắn",
      "Chỉ tập trung đếm chính xác số lượng từ láy và vần chân ở cuối câu",
      "Chủ động liên tưởng, tưởng tượng và đồng sáng tạo để lấp đầy những khoảng lặng giữa các hình ảnh cực giản",
      "Đọc lướt thật nhanh rồi tra từ điển tìm nghĩa đen khoa học của từng danh từ"
    ],
    "correctIndex": 2,
    "hint": "Trong Hai-cư, tác giả chỉ gợi ra một khoảnh khắc nhỏ rồi ngừng lại để cảm xúc ngân vang.",
    "explanation": "Thơ Hai-cư mời gọi người đọc tự bước vào thế giới tĩnh lặng của bài thơ và cảm nhận vẻ đẹp vô hạn ẩn sau vài nét chấm phá."
  },
  {
    "id": "L10_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chùm thơ Hai-cư Nhật Bản & Nghệ thuật cô đọng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm gặp gỡ thẩm mỹ giữa thơ Hai-cư Nhật Bản và thơ Đường luật Trung Hoa là gì?",
    "options": [
      "Đều sử dụng cấu trúc cố định tám câu bảy chữ có phép đối song song",
      "Đều ưa thích bút pháp chấm phá, cô đọng, lấy tĩnh tả động và gửi gắm tâm hồn hòa hợp với thiên nhiên vũ trụ",
      "Đều chủ yếu kể lại các trận đánh lịch sử kéo dài nhiều thập kỷ",
      "Đều chuộng ngôn từ khoa trương ồn ào và nhiều tính từ mạnh"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại tinh thần 'ý tại ngôn ngoại' và 'tả cảnh ngụ tình' phương Đông.",
    "explanation": "Cả hai nền thi ca phương Đông đều tôn vinh vẻ đẹp kiệm lời, giàu sức gợi và sự tương giao tinh tế giữa người với trời đất."
  },
  {
    "id": "L10_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Chùm thơ Hai-cư Nhật Bản & Nghệ thuật cô đọng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong bài Hai-cư của Ba-sô về 'ao cũ – ếch nhảy – tiếng nước xao', hiệu quả nghệ thuật của âm thanh 'tõm' ngắn ngủi giữa không gian ao cũ là gì?",
    "options": [
      "Lấy một tiếng động thoáng qua để càng làm nổi bật chiều sâu tĩnh mịch, cổ xưa và khoảnh khắc giao hòa hiện tại – vĩnh cửu",
      "Tạo cảm giác náo nhiệt, ồn ào như phiên chợ quê buổi sớm",
      "Cảnh báo nhà thơ không nên đứng quá gần bờ ao cũ vào ban đêm",
      "Cho thấy ao nước bị ô nhiễm nặng vì quá nhiều động vật nhảy xuống"
    ],
    "correctIndex": 0,
    "hint": "Liên tưởng thủ pháp nghệ thuật 'lấy động tả tĩnh' kinh điển.",
    "explanation": "Khoảnh khắc ếch nhảy tạo ra tiếng nước xao rất khẽ càng mở rộng sự im lặng sâu thẳm của mặt ao và đánh thức cảm nhận thiền định."
  },
  {
    "id": "L10_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trung đại Việt Nam: Cảnh ngày hè & Nhàn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ 'Cảnh ngày hè' (Bảo kính cảnh giới - bài 43) của Nguyễn Trãi được sáng tác bằng chữ gì và nằm trong tập thơ nào?",
    "options": [
      "Chữ Hán, nằm trong tập 'Ức Trai thi tập'",
      "Chữ Nôm, nằm trong tập 'Quốc âm thi tập'",
      "Chữ Nôm, nằm trong tập 'Bạch Vân quốc ngữ thi'",
      "Chữ Quốc ngữ, nằm trong tập 'Thơ thơ'"
    ],
    "correctIndex": 1,
    "hint": "'Quốc âm thi tập' là tập thơ Nôm cổ nhất còn lại khá đầy đủ của văn học Việt Nam.",
    "explanation": "'Cảnh ngày hè' thuộc 'Quốc âm thi tập', khẳng định bước đột phá của Nguyễn Trãi trong việc xây dựng thi ca bằng tiếng Việt."
  },
  {
    "id": "L10_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trung đại Việt Nam: Cảnh ngày hè & Nhàn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Điểm phá cách độc đáo về mặt hình thức trong bài thơ thất ngôn xen lục ngôn 'Cảnh ngày hè' là gì?",
    "options": [
      "Bài thơ có đến mười bốn dòng theo cấu trúc thơ son-nê châu Âu",
      "Tất cả tám câu đều được viết bằng 6 tiếng nối tiếp nhau",
      "Mỗi câu chỉ gồm đúng 5 tiếng và không gieo vần",
      "Câu mở đầu và câu kết chỉ có 6 tiếng (câu lục ngôn) xen giữa các câu 7 tiếng theo luật Đường"
    ],
    "correctIndex": 3,
    "hint": "Đếm số chữ ở câu đầu 'Rồi hóng mát thuở ngày trường' và câu cuối 'Dân giàu đủ khắp đòi phương'.",
    "explanation": "Việc đưa câu lục ngôn vào thơ Đường luật thể hiện sự sáng tạo dân tộc hóa tài tình, giúp nhịp thơ linh hoạt, tự nhiên và dồn nén cảm xúc."
  },
  {
    "id": "L10_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trung đại Việt Nam: Cảnh ngày hè & Nhàn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai câu mở đầu bài 'Nhàn' của Nguyễn Bỉnh Khiêm: 'Một mai, một cuốc, một cần câu / Thơ thẩn dầu ai vui thú nào' cho thấy nhân vật trữ tình đang sống trong cảnh ngộ nào?",
    "options": [
      "Đang chờ đợi nhà vua gọi về kinh đô phong chức đại thần",
      "Bị giam cầm trong ngục tối nên phải tự tưởng tượng ra cảnh đồng quê",
      "Đang đi buôn bán nông cụ để tích lũy tài sản cho gia đình",
      "Rời xa chốn quan trường, trở về quê nhà sống thanh bần, ung dung gắn bó với công việc đồng áng"
    ],
    "correctIndex": 3,
    "hint": "Từ 'nhàn' ở đây là nhàn thân, ung dung tự tại giữa thiên nhiên.",
    "explanation": "Số từ 'một' lặp lại ba lần phác họa cuộc sống giản dị mà trọn vẹn, tâm thế thư thái tránh xa vòng danh lợi chật chội."
  },
  {
    "id": "L10_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trung đại Việt Nam: Cảnh ngày hè & Nhàn",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bức tranh mùa hè của Nguyễn Trãi ('Hòe lục đùn đùn tán rợp giương / Thạch lựu hiên còn phun thức đỏ / Hồng liên trì đã tiễn mùi hương'), các động từ 'đùn đùn', 'giương', 'phun', 'tiễn' gợi lên vẻ đẹp gì?",
    "options": [
      "Không khí oi bức, ngột ngạt khiến cây cỏ héo rũ thiếu nước",
      "Cảnh tượng khô cứng như được vẽ lại từ một bức tranh gỗ cũ",
      "Sức sống mãnh liệt, căng tràn, dạt dào từ bên trong đang vươn lên rực rỡ và sống động của thiên nhiên",
      "Sự tĩnh lặng, úa tàn, buồn bã khi mùa hè sắp trôi qua"
    ],
    "correctIndex": 2,
    "hint": "Cảm nhận lực đẩy mạnh mẽ của nhựa sống qua những động từ giàu tạo hình.",
    "explanation": "Cảnh vật hiện ra không hề tĩnh mà bừng bừng nhựa sống, hòa quyện cả màu sắc, hương thơm và sức bật đầy phóng khoáng."
  },
  {
    "id": "L10_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trung đại Việt Nam: Cảnh ngày hè & Nhàn",
    "category": "application",
    "difficulty": "medium",
    "question": "Ý nghĩa sâu sắc nhất của hai câu kết bài 'Cảnh ngày hè' ('Dẽ có Ngu cầm đàn một tiếng / Dân giàu đủ khắp đòi phương') là gì?",
    "options": [
      "Thể hiện sự chán ghét trần gian và chỉ muốn lên núi tu hành",
      "Mong muốn được trở thành nghệ sĩ đàn tranh nổi tiếng nhất triều đình",
      "Thể hiện tấm lòng ưu ái dân nước sâu nặng, khát khao cuộc sống ấm no, thanh bình cho muôn dân",
      "Khoe khoang tài sản cá nhân giàu có hơn tất cả mọi người xung quanh"
    ],
    "correctIndex": 2,
    "hint": "Tích 'đàn Ngu cầm' của vua Thuấn hát khúc Nam phong cầu cho dân giàu nước mạnh.",
    "explanation": "Tâm hồn yêu thiên nhiên ở Nguyễn Trãi luôn gắn bó chặt chẽ với trách nhiệm 'lo trước thiên hạ, vui sau thiên hạ' vì hạnh phúc nhân dân."
  },
  {
    "id": "L10_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trung đại Việt Nam: Cảnh ngày hè & Nhàn",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài 'Nhàn', cách Nguyễn Bỉnh Khiêm sử dụng điển tích 'Say giấc ngủ dưới gốc hòe' (công danh phú quý tựa giấc chiêm bao) thể hiện triết lý sống nào?",
    "options": [
      "Tiếc nuối vì bản thân chưa kịp gom góp đủ tiền bạc trước khi về hưu",
      "Phủ nhận hoàn toàn giá trị của lao động chân tay và học vấn",
      "Coi nhẹ danh lợi phù du, trân trọng vẻ đẹp bền vững của thiên nhiên, đạo đức và sự thanh thản tâm hồn",
      "Khuyên mọi người nên ngủ trưa thật nhiều dưới bóng cây cho mát"
    ],
    "correctIndex": 2,
    "hint": "Chú ý hai câu cuối: 'Rượu đến cội cây ta sẽ uống / Nhìn xem phú quý tựa chiêm bao'.",
    "explanation": "Trạng Trình dùng cái nhìn tỉnh táo, trí tuệ để vượt thoát khỏi cám dỗ quyền lực, giữ gìn nhân cách trong sạch."
  },
  {
    "id": "L10_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trung đại Việt Nam: Cảnh ngày hè & Nhàn",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu thơ 'Ta dại, ta tìm nơi vắng vẻ / Người khôn, người đến chốn lao xao' trong bài 'Nhàn' sử dụng biện pháp tu từ nào để tạo giọng điệu thâm thúy?",
    "options": [
      "Phép nhân hóa làm cho cây cối có thể nói chuyện cùng thi nhân",
      "Phép phóng đại cường điệu hóa tầm vóc của người anh hùng trận mạc",
      "Phép đối lập kết hợp nghệ thuật nói ngược hóm hỉnh, hàm chứa sự tự trào mà kiêu hãnh, sâu sắc",
      "Câu hỏi tu từ nối tiếp nhau để bộc lộ nỗi hoang mang lo lắng"
    ],
    "correctIndex": 2,
    "hint": "Ở đây thực chất ai mới là người tỉnh táo, 'khôn' đích thực?",
    "explanation": "Tự nhận mình 'dại' để nhường chữ 'khôn' cho người đua chen danh lợi tạo ra tiếng cười trí tuệ nhẹ nhàng mà sắc sảo."
  },
  {
    "id": "L10_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trung đại Việt Nam: Cảnh ngày hè & Nhàn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm tương đồng và khác biệt tinh tế giữa quan niệm sống gần gũi thiên nhiên của Nguyễn Trãi ('Cảnh ngày hè') và Nguyễn Bỉnh Khiêm ('Nhàn') là gì?",
    "options": [
      "Cùng yêu thiên nhiên trong sạch thanh cao; nhưng Nguyễn Trãi nặng lòng nhập thế vì dân giàu đủ, còn Nguyễn Bỉnh Khiêm thiên về giữ tâm tĩnh tại, thoát ly vòng danh lợi",
      "Cả hai bài thơ đều do học trò thời hiện đại sáng tác bằng thơ tự do",
      "Nguyễn Trãi ghét thiên nhiên còn Nguyễn Bỉnh Khiêm yêu thích chiến tranh",
      "Cả hai đều chỉ viết thơ ca ngợi cảnh ăn chơi xa hoa chốn cung đình"
    ],
    "correctIndex": 0,
    "hint": "So sánh tâm trạng ở hai câu kết của mỗi bài thơ.",
    "explanation": "Hai tâm hồn lớn cùng gắn bó với cỏ cây nhưng mang hai sắc thái nhân sinh phù hợp với hoàn cảnh lịch sử riêng của mình."
  },
  {
    "id": "L10_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trung đại Việt Nam: Cảnh ngày hè & Nhàn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hình ảnh 'chợ cá' và âm thanh 'lao xao' ở làng chài trong 'Cảnh ngày hè' đem đến nét mới mẻ nào so với thơ ước lệ cổ điển?",
    "options": [
      "Chứng minh tác giả chưa bao giờ đặt chân tới vùng nông thôn",
      "Tạo cảm giác ồn ào khó chịu khiến nhà thơ phải đóng kín cửa sổ",
      "Phê phán thói quen buôn bán sớm của người dân ven sông",
      "Đưa hơi thở đời sống bình dị, tươi vui của nhân dân lao động vào trung tâm bức tranh thiên nhiên"
    ],
    "correctIndex": 3,
    "hint": "Thơ cổ điển thường thích chốn tĩnh mịch ẩn dật, còn Nguyễn Trãi lại yêu 'tiếng lao xao chợ cá'.",
    "explanation": "Âm thanh sinh hoạt dân dã minh chứng cho sức sống ấm no của cuộc đời thường, thể hiện trái tim luôn hướng về nhân dân của Nguyễn Trãi."
  },
  {
    "id": "L10_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trung đại Việt Nam: Cảnh ngày hè & Nhàn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bốn mùa dân dã trong câu 'Thu ăn măng trúc, đông ăn giá / Xuân tắm hồ sen, hạ tắm ao' (Nhàn) khẳng định vẻ đẹp gì trong lối sống của Nguyễn Bỉnh Khiêm?",
    "options": [
      "Chế độ ăn uống khắt khe bắt buộc của các võ sĩ thời xưa",
      "Nỗi khổ cực túng thiếu vì bị triều đình tịch thu hết tài sản",
      "Sự cầu kỳ xa xỉ đòi hỏi nhiều đầu bếp phục vụ quanh năm",
      "Sự hòa hợp tự nhiên tuyệt đối, đạm bạc, tự cung tự cấp và thanh cao theo quy luật bốn mùa"
    ],
    "correctIndex": 3,
    "hint": "Những món ăn và thú vui đều mộc mạc, sẵn có ở làng quê Việt Nam.",
    "explanation": "Phép đối thanh thoát cùng sản vật quê hương khẳng định niềm vui tự tại, không lệ thuộc vào tiền tài hay quyền thế."
  },
  {
    "id": "L10_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Việt Nam hiện đại: Mùa xuân chín, Thơ duyên & Chiều xuân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Các bài thơ 'Mùa xuân chín' (Hàn Mặc Tử), 'Thơ duyên' (Xuân Diệu) và 'Chiều xuân' (Anh Thơ) cùng thuộc giai đoạn/phong trào thơ ca nào?",
    "options": [
      "Văn học trung đại chữ Hán thế kỷ XV",
      "Phong trào Thơ Mới (1932 – 1945)",
      "Thơ ca dân gian truyền miệng thời cổ",
      "Thơ ca kháng chiến chống Pháp (1945 – 1954)"
    ],
    "correctIndex": 1,
    "hint": "Đây là cuộc cách mạng thi ca đề cao 'cái tôi' cá nhân và cảm xúc tinh tế.",
    "explanation": "Cả ba nhà thơ đều là những gương mặt tiêu biểu làm nên vẻ đẹp rực rỡ, mới mẻ của phong trào Thơ Mới."
  },
  {
    "id": "L10_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Việt Nam hiện đại: Mùa xuân chín, Thơ duyên & Chiều xuân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong bài 'Mùa xuân chín', Hàn Mặc Tử đã sáng tạo ra những hình ảnh nào diễn tả khoảnh khắc xuân tươi tắn, tràn đầy sức sống?",
    "options": [
      "Làn nắng ửng, khói mơ tan, đôi mái nhà tranh lấm tấm vàng và sóng cỏ xanh tươi gợn tới trời",
      "Tuyết rơi dày đặc, đêm đông giá buốt và tiếng chó sói tru xa",
      "Khói lửa chiến trường, trống trận dồn dập và cờ bay rợp bóng",
      "Rừng phong xơ xác, sương móc trắng xóa và con thuyền cô độc giữa sông"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại khổ thơ mở đầu rực rỡ ánh sáng vàng và sắc xanh mướt.",
    "explanation": "Hàn Mặc Tử vẽ nên bức tranh xuân mộng mơ, ấm áp, ngập tràn nắng mới và sức sống thanh xuân tinh khôi."
  },
  {
    "id": "L10_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Việt Nam hiện đại: Mùa xuân chín, Thơ duyên & Chiều xuân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cảm nhận tinh tế đặc trưng của nhà thơ Anh Thơ trong bài 'Chiều xuân' là gì?",
    "options": [
      "Tập trung ca ngợi vẻ đẹp hùng vĩ của đỉnh núi tuyết châu Âu",
      "Miêu tả bức tranh chiều xuân làng quê Bắc Bộ chậm rãi, tĩnh lặng với những chi tiết đời thường giàu chất tạo hình",
      "Kể lại diễn biến một cuộc thi đấu thể thao sôi nổi giữa cánh đồng",
      "Bày tỏ cơn giận dữ dữ dội trước cảnh bất công nơi đô thị"
    ],
    "correctIndex": 1,
    "hint": "Nhớ hình ảnh mưa bụi, quán tranh, con đò biếng lười, đàn sáo đen.",
    "explanation": "Anh Thơ nổi tiếng với khả năng quan sát tinh tế, ghi lại cái hồn bình dị, êm ả của đồng quê miền Bắc."
  },
  {
    "id": "L10_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Việt Nam hiện đại: Mùa xuân chín, Thơ duyên & Chiều xuân",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách dùng từ độc đáo trong cụm từ 'sóng cỏ xanh tươi' và 'lấm tấm vàng' (Mùa xuân chín) tạo ra hiệu quả thẩm mỹ gì?",
    "options": [
      "Gây cảm giác khô cứng và xa lạ đối với cảnh sắc thiên nhiên Việt Nam",
      "Biến không gian phẳng lặng thành bức tranh có chiều sâu, có chuyển động dịu dàng và ánh sáng lung linh sinh động",
      "Khẳng định mùa xuân đã kết thúc và chuyển hẳn sang mùa đông",
      "Diễn tả cảnh đồng cỏ bị bão lớn quật ngã nghiêng ngả"
    ],
    "correctIndex": 1,
    "hint": "Động từ 'gợn tới trời' khiến thảm cỏ như mặt biển xanh đang rung rinh.",
    "explanation": "Sự phối hợp thị giác mới lạ giúp mùa xuân hiện ra như đang ở độ viên mãn, căng tràn sức sống nhất."
  },
  {
    "id": "L10_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Việt Nam hiện đại: Mùa xuân chín, Thơ duyên & Chiều xuân",
    "category": "application",
    "difficulty": "medium",
    "question": "Tại sao ở khổ thơ cuối bài 'Mùa xuân chín', giữa khung cảnh xuân rộn ràng lại thoáng lên nỗi bâng khuâng 'Chị ấy năm nay còn gánh thóc / Dọc bờ sông trắng nắng chang chang'?",
    "options": [
      "Gợi nỗi xót xa trước quy luật thời gian trôi chảy, tuổi xuân qua mau và sự chia ly giữa thực tại với ký ức",
      "Thông báo chính xác mùa thu hoạch thóc ở quê nhà tác giả đã bắt đầu",
      "Chê bai người phụ nữ không chịu ở nhà nghỉ ngơi vào ngày đầu năm",
      "Nhấn mạnh việc vận chuyển nông sản bằng đường sông rất thuận tiện"
    ],
    "correctIndex": 0,
    "hint": "Cảm nhận sự chuyển đổi đột ngột từ tiếng hát mùa xuân tươi trẻ sang nắng trắng mênh mang.",
    "explanation": "Nỗi nhớ bất chợt gắn với hình bóng người xưa làm lắng sâu chiều sâu triết lý về sự mong manh của tuổi trẻ và vẻ đẹp trần gian."
  },
  {
    "id": "L10_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Việt Nam hiện đại: Mùa xuân chín, Thơ duyên & Chiều xuân",
    "category": "application",
    "difficulty": "medium",
    "question": "Chủ đề 'duyên' trong bài 'Thơ duyên' của Xuân Diệu được thể hiện đặc sắc qua thủ pháp nghệ thuật nào?",
    "options": [
      "Kể lại đầy đủ thủ tục cưới hỏi truyền thống của các làng quê xưa",
      "Chỉ miêu tả một loài cây duy nhất đứng cô đơn giữa sa mạc",
      "Dùng phép nói mỉa mai châm biếm những đôi lứa yêu nhau",
      "Cảm nhận mọi sự vật thiên nhiên (mây, chim, cành, gió) đều có đôi có cặp, quấn quýt giao hòa đồng điệu với cảm xúc con người"
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu thơ 'Cây me ríu rít cặp chim chuyền / Đổ trời xanh ngọc qua muôn lá'.",
    "explanation": "Với Xuân Diệu, thế giới luôn rộn rã nhịp đập tình yêu và sự giao cảm kỳ diệu giữa vũ trụ với lòng người ('anh' và 'em')."
  },
  {
    "id": "L10_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Việt Nam hiện đại: Mùa xuân chín, Thơ duyên & Chiều xuân",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài 'Chiều xuân' của Anh Thơ, các từ láy như 'êm êm', 'lặng lẽ', 'biếng lười', 'tơi bời' kết hợp với âm hưởng câu thơ 8 chữ tạo nên không khí gì?",
    "options": [
      "Âm hưởng hài hước, nhí nhảnh như bài đồng dao của trẻ nhỏ",
      "Nhịp điệu thong thả, mơ màng, gợi cảm giác êm đềm man mác đặc trưng của buổi chiều quê mưa bụi",
      "Nhịp điệu dồn dập, hối hả như tiếng trống giục quân ra chiến trường",
      "Không khí rùng rợn, đáng sợ của câu chuyện ma quái lúc nửa đêm"
    ],
    "correctIndex": 1,
    "hint": "Cảm nhận tốc độ thời gian như chậm lại quanh quán tranh và bến đò vắng.",
    "explanation": "Hệ thống từ láy gợi hình, gợi cảm giàu sức biểu đạt làm sống dậy vẻ đẹp bình yên mà man mác buồn của chiều xuân làng quê."
  },
  {
    "id": "L10_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Việt Nam hiện đại: Mùa xuân chín, Thơ duyên & Chiều xuân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận xét về cách sử dụng nhan đề 'Mùa xuân chín' của Hàn Mặc Tử, vì sao tính từ 'chín' lại được coi là sáng tạo ngôn từ đặc sắc?",
    "options": [
      "Chỉ nhằm diễn tả nhiệt độ nắng mùa xuân nóng bức làm cháy đồng cỏ",
      "Nhằm khẳng định hoa quả mùa xuân đã chín đều để thu hoạch",
      "Ẩn dụ chuyển đổi cảm giác khiến mùa xuân trừu tượng trở nên hữu hình, tròn đầy, đạt độ viên mãn rực rỡ nhất nhưng cũng báo hiệu sự tàn phai sắp tới",
      "Mượn nguyên xi từ một công thức nấu ăn truyền thống miền Trung"
    ],
    "correctIndex": 2,
    "hint": "Tư duy 'cái gì chín quá thì cũng sắp rụng rơi, trôi qua'.",
    "explanation": "Chữ 'chín' vừa ca ngợi đỉnh cao rực rỡ của đất trời – tuổi trẻ, vừa ẩn chứa niềm nuối tiếc trước dòng chảy vô tình của thời gian."
  },
  {
    "id": "L10_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Việt Nam hiện đại: Mùa xuân chín, Thơ duyên & Chiều xuân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm mới căn bản của 'cái tôi' trong Thơ Mới (như Xuân Diệu, Hàn Mặc Tử, Anh Thơ) so với 'cái ta' trong thơ trung đại là gì?",
    "options": [
      "Cái tôi hoàn toàn giống hệt lối diễn đạt ước lệ phi cá thể của văn học cổ",
      "Cái tôi bắt buộc phải tuân theo luật bằng trắc nghiêm ngặt của thể bát cú",
      "Cái tôi cá nhân được giải phóng, dám bộc lộ trực tiếp những cảm xúc riêng tư, khát vọng yêu đời và giác quan nhạy bén tinh vi",
      "Cái tôi hoàn toàn từ bỏ thiên nhiên và chỉ viết về lý tưởng chính trị"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ về bước ngoặt 'từ chữ Ta sang chữ Tôi' trong văn học Việt Nam đầu thế kỷ XX.",
    "explanation": "Thơ Mới mở ra chân trời cảm xúc cá nhân đa dạng, ngôn từ giàu nhạc tính và cách cảm thụ thế giới tươi mới, sâu sắc."
  },
  {
    "id": "L10_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Việt Nam hiện đại: Mùa xuân chín, Thơ duyên & Chiều xuân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh sắc thái mùa xuân trong 'Mùa xuân chín' (Hàn Mặc Tử) và 'Chiều xuân' (Anh Thơ), nhận định nào chuẩn xác nhất?",
    "options": [
      "Hàn Mặc Tử chỉ viết về cảnh tuyết rơi còn Anh Thơ chỉ viết về cảnh biển cả",
      "Cả hai bài thơ đều mang âm hưởng hào sảng, bi tráng của sử thi anh hùng",
      "Cả hai bài thơ đều không có bất cứ yếu tố thiên nhiên nào",
      "Hàn Mặc Tử vẽ mùa xuân bằng ánh sáng rực rỡ, nhạc điệu ngân vang bay bổng; Anh Thơ vẽ bằng nét màu trầm dịu, tĩnh lặng và giàu chất đời thường"
    ],
    "correctIndex": 3,
    "hint": "Đặt 'nắng ửng, sóng cỏ, tiếng ca vắt vẻo' cạnh 'mưa bụi, đò biếng lười, đồng lúa chiêm'.",
    "explanation": "Cùng viết về mùa xuân nhưng mỗi phong cách cá nhân lại kiến tạo một thế giới thẩm mỹ riêng không thể trộn lẫn."
  },
  {
    "id": "L10_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại: Nắng mới, Gặp lá cơm nếp & Con đường mùa đông",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ 'Nắng mới' của nhà thơ Lưu Trọng Lư viết về nguồn cảm xúc thiêng liêng nào?",
    "options": [
      "Nỗi lo âu về biến đổi khí hậu làm thay đổi thời tiết bốn mùa",
      "Sự háo hức chờ đón một trận bóng đá lớn tại sân vận động",
      "Ký ức ấm áp, xúc động và nỗi nhớ khôn nguôi về người mẹ hiền đã khuất",
      "Niềm vui phấn khởi khi lần đầu tiên đi du lịch biển vào mùa hè"
    ],
    "correctIndex": 2,
    "hint": "Nhớ hình ảnh chiếc áo đỏ phơi trước giậu sau những ngày mưa dầm.",
    "explanation": "Tiếng gà trưa và màu nắng mới đã đánh thức miền ký ức tuổi thơ tươi đẹp và bóng dáng tần tảo, dịu hiền của người mẹ."
  },
  {
    "id": "L10_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại: Nắng mới, Gặp lá cơm nếp & Con đường mùa đông",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong bài thơ 'Gặp lá cơm nếp' (Thanh Thảo), người lính gặp mùi hương lá cơm nếp trong hoàn cảnh nào?",
    "options": [
      "Khi đang ngồi dự tiệc cưới sang trọng tại thủ đô",
      "Khi đang đọc sách báo ở thư viện thành phố",
      "Trong chuyến thăm nhà bảo tàng nông nghiệp thời hiện đại",
      "Trên đường hành quân xa nhà qua rừng núi, bất chợt bắt gặp mùi xôi nếp gợi nhớ quê hương và mẹ"
    ],
    "correctIndex": 3,
    "hint": "Chú ý sự gắn kết giữa tình yêu mẹ, quê hương và lý tưởng bảo vệ đất nước của người lính.",
    "explanation": "Mùi lá cơm nếp bình dị khơi dậy tình mẫu tử sâu nặng và bồi đắp sức mạnh tinh thần cho người chiến sĩ trên đường ra trận."
  },
  {
    "id": "L10_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại: Nắng mới, Gặp lá cơm nếp & Con đường mùa đông",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác giả của bài thơ nổi tiếng 'Con đường mùa đông' trong văn học Nga thế kỷ XIX là ai?",
    "options": [
      "Hô-me-rơ",
      "Mát-su-ô Ba-sô",
      "A. X. Pu-skin",
      "Đỗ Phủ"
    ],
    "correctIndex": 2,
    "hint": "Ông được mệnh danh là 'Mặt trời của thi ca Nga'.",
    "explanation": "Pu-skin sáng tác 'Con đường mùa đông' bằng bút pháp lãng mạn tinh tế, kết hợp nỗi buồn cô quạnh của mùa đông Nga với niềm hy vọng đoàn tụ."
  },
  {
    "id": "L10_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại: Nắng mới, Gặp lá cơm nếp & Con đường mùa đông",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong 'Nắng mới', chi tiết 'màu áo đỏ' của người mẹ nổi bật trên nền 'nắng mới' và 'hàng giậu' có giá trị biểu cảm gì?",
    "options": [
      "Gây cảm giác chói mắt, khó chịu khi nhớ về quá khứ",
      "Thể hiện xu hướng thời trang hiện đại của phụ nữ vùng đô thị",
      "Trở thành điểm sáng ấm áp, thân thương và sống động nhất khắc sâu mãi mãi trong ký ức của người con",
      "Báo hiệu sắp diễn ra một nghi lễ cung đình trang trọng"
    ],
    "correctIndex": 2,
    "hint": "Nét chấm phá màu sắc ấm nóng giữa khung cảnh dĩ vãng xa xăm.",
    "explanation": "Nét áo đỏ đối lập với thời gian mờ xa khẳng định hình bóng mẹ vẫn luôn tươi nguyên, sưởi ấm trái tim người con."
  },
  {
    "id": "L10_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại: Nắng mới, Gặp lá cơm nếp & Con đường mùa đông",
    "category": "application",
    "difficulty": "medium",
    "question": "Âm thanh 'tiếng gà gáy trưa' ở đầu bài 'Nắng mới' thực hiện vai trò nghệ thuật nào đối với mạch cảm xúc bài thơ?",
    "options": [
      "Nhắc nhở tác giả đã đến giờ đi ngủ trưa",
      "Là tín hiệu đánh thức miền hồi ức sâu thẳm, nối liền khoảnh khắc hiện tại với bóng dáng mẹ nơi quá khứ",
      "Miêu tả sự đông đúc của phiên chợ gia cầm trong làng",
      "Tạo không khí vui nhộn, trào phúng cho câu chuyện gia đình"
    ],
    "correctIndex": 1,
    "hint": "'Mỗi lần nắng mới hắt bên song / Xao xác gà trưa gáy não nùng'.",
    "explanation": "Từ láy 'xao xác' và 'não nùng' khiến tiếng gà trưa trở thành nhịp cầu cảm xúc đưa nhà thơ trở về với tuổi thơ bên mẹ."
  },
  {
    "id": "L10_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại: Nắng mới, Gặp lá cơm nếp & Con đường mùa đông",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu thơ 'Mùi vị quê hương / Mẹ già và đất nước / Chia đều nỗi nhớ thương' trong 'Gặp lá cơm nếp' cho thấy nhận thức sâu sắc gì của người lính?",
    "options": [
      "Tình cảm gia đình hoàn toàn đối lập và tách rời với lý tưởng đất nước",
      "Người lính muốn rời bỏ đơn vị ngay lập tức để về nhà ăn xôi nếp",
      "Món xôi nếp chỉ có thể nấu được vào đúng ngày Tết cổ truyền",
      "Tình yêu mẹ, nỗi nhớ quê nhà và tình yêu Tổ quốc hòa quyện làm một, nâng đỡ tâm hồn người chiến sĩ"
    ],
    "correctIndex": 3,
    "hint": "Xem cách tác giả đặt 'mẹ già' song song bên cạnh 'đất nước'.",
    "explanation": "Cái bình dị của hương xôi nếp được nâng lên thành chiều sâu thiêng liêng của tình đất nước và lòng biết ơn mẹ."
  },
  {
    "id": "L10_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại: Nắng mới, Gặp lá cơm nếp & Con đường mùa đông",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong 'Con đường mùa đông', hình ảnh chiếc xe tam mã chạy nhanh trên con đường tuyết phủ, tiếng lục lạc 'đều đều mệt mỏi' và tiếng hát xà ích gợi nên tâm trạng gì?",
    "options": [
      "Sự hốt hoảng tột độ khi xe ngựa bị rơi xuống vực sâu",
      "Nỗi cô đơn man mác, buồn bã nhưng vẫn êm dịu và lắng sâu trên hành trình dài giữa đêm đông tuyết trắng",
      "Thái độ thờ ơ hoàn toàn không có bất cứ rung cảm nào trước thiên nhiên",
      "Niềm hân hoan náo nhiệt của một lễ hội đua ngựa mùa xuân"
    ],
    "correctIndex": 1,
    "hint": "Đọc lại sự đối lập giữa ánh trăng buồn bã, sương mù và nỗi nhớ người yêu Nhina.",
    "explanation": "Bằng nhạc điệu êm ái, đều đặn, Pu-skin hòa trộn nỗi sầu đặc trưng của tâm hồn Nga với khát khao ấm áp bên mái lò sưởi và người thân."
  },
  {
    "id": "L10_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại: Nắng mới, Gặp lá cơm nếp & Con đường mùa đông",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cấu trúc lặp lại điệp khúc 'Ngày mai, Nhina...' và hình ảnh 'cây kim đồng hồ chỉ nửa đêm' trong 'Con đường mùa đông' đem lại ý nghĩa tinh thần nào?",
    "options": [
      "Nhấn mạnh việc chiếc đồng hồ trong phòng khách bị hỏng không chạy đúng giờ",
      "Tỏa ra ánh sáng hy vọng, niềm tin ấm áp về cuộc hội ngộ phía trước để xua tan cái lạnh giá của đêm đông cô tịch",
      "Khẳng định nhân vật trữ tình tuyệt vọng và không bao giờ muốn gặp lại Nhina nữa",
      "Phê phán thói quen thức khuya không tốt cho sức khỏe con người"
    ],
    "correctIndex": 1,
    "hint": "Nhớ quy luật cảm xúc từ buồn mênh mang chuyển sang ấm áp, tin tưởng.",
    "explanation": "Chất thơ nhân văn của Pu-skin luôn để cho nỗi buồn thanh lọc tâm hồn và hướng về tình yêu, niềm tin vào ngày mai."
  },
  {
    "id": "L10_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại: Nắng mới, Gặp lá cơm nếp & Con đường mùa đông",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm gặp gỡ sâu sắc nhất về cách khơi gợi cảm xúc trong 'Nắng mới' (Lưu Trọng Lư) và 'Gặp lá cơm nếp' (Thanh Thảo) là gì?",
    "options": [
      "Đều sử dụng thể thơ thất ngôn bát cú viết bằng chữ Hán cổ",
      "Đều mang giọng điệu châm biếm trào phúng các thói hư tật xấu",
      "Đều miêu tả trực tiếp những trận chiến khốc liệt kéo dài nhiều trang",
      "Đều mượn một tín hiệu giác quan rất nhỏ bé, đời thường (ánh nắng/tiếng gà, hương lá cơm nếp) để đánh thức cả một vùng ký ức thiêng liêng về mẹ"
    ],
    "correctIndex": 3,
    "hint": "Nghĩ về vai trò của 'tín hiệu gợi nhớ' trong sáng tạo thơ trữ tình.",
    "explanation": "Cả hai nhà thơ đều thành công nhờ sức gợi kỳ diệu của chi tiết nhỏ bé, kết nối hiện tại với tình mẫu tử sâu nặng."
  },
  {
    "id": "L10_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại: Nắng mới, Gặp lá cơm nếp & Con đường mùa đông",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cách dùng các giác quan của nhân vật trữ tình trong 'Nắng mới' thay đổi như thế nào khi nhớ về mẹ ('tôi nhớ mẹ tôi... nét cười đen nhánh sau tay áo')?",
    "options": [
      "Loại bỏ hoàn toàn mọi miêu tả cảm giác để đưa ra số liệu thống kê",
      "Liệt kê theo thứ tự từ già đến trẻ các thành viên trong gia đình",
      "Đi từ thính giác (tiếng gà), thị giác (nắng mới, áo đỏ) đến ấn tượng nội tâm dịu dàng, e ấp và đầy kín đáo của người mẹ xưa",
      "Chỉ dùng duy nhất vị giác để miêu tả bữa cơm gia đình hàng ngày"
    ],
    "correctIndex": 2,
    "hint": "Cảm nhận chi tiết 'nét cười đen nhánh sau tay áo' rất Việt Nam.",
    "explanation": "Sự phối hợp đa giác quan tinh tế giúp chân dung người mẹ hiện ra vừa cụ thể vừa lung linh trong hào quang của lòng hiếu thảo."
  },
  {
    "id": "L10_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật sân khấu Chèo truyền thống: Quan Âm Thị Kính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Chèo là loại hình nghệ thuật sân khấu dân gian truyền thống phát triển rực rỡ nhất ở vùng nào của Việt Nam?",
    "options": [
      "Đồng bằng sông Cửu Long",
      "Đồng bằng Bắc Bộ",
      "Cao nguyên Tây Nguyên",
      "Quần đảo Trường Sa"
    ],
    "correctIndex": 1,
    "hint": "Gắn liền với không gian sân đình, lũy tre làng miền Bắc.",
    "explanation": "Chèo là sân khấu ca kịch dân gian đặc sắc của cư dân nông nghiệp vùng đồng bằng Bắc Bộ."
  },
  {
    "id": "L10_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật sân khấu Chèo truyền thống: Quan Âm Thị Kính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoạn trích 'Thị Mầu lên chùa' thuộc vở chèo cổ nổi tiếng nào?",
    "options": [
      "Nghêu, Sò, Ốc, Hến",
      "Quan Âm Thị Kính",
      "Sơn Hậu",
      "Lưu Bình – Dương Lễ"
    ],
    "correctIndex": 1,
    "hint": "Nhân vật Thị Mầu lên chùa và đem lòng say mê chú tiểu Kính Tâm (do Thị Kính cải trang).",
    "explanation": "'Quan Âm Thị Kính' là kiệt tác chèo cổ Việt Nam giàu giá trị nhân đạo và tính sân khấu độc đáo."
  },
  {
    "id": "L10_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật sân khấu Chèo truyền thống: Quan Âm Thị Kính",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bốn yếu tố nghệ thuật tổng hợp tạo nên sức sống của sân khấu Chèo truyền thống là gì?",
    "options": [
      "Đọc báo cáo khoa học, trình chiếu biểu đồ, thảo luận nhóm và trắc nghiệm",
      "Phim trường kỹ xảo, âm thanh điện tử, đèn la-de và màn hình LED",
      "Tích trò (kịch bản), hát (âm nhạc dân gian), múa cách điệu và diễn xuất ước lệ",
      "Tạc tượng đá, vẽ tranh sơn dầu, làm gốm và dệt lụa"
    ],
    "correctIndex": 2,
    "hint": "Sân khấu Chèo luôn là sự hòa quyện chặt chẽ giữa lời hát, vũ đạo và cử chỉ ước lệ.",
    "explanation": "Chèo kết hợp tổng hợp nhiều loại hình nghệ thuật: văn học tích trò, âm nhạc (nhiều làn điệu), vũ đạo và nghệ thuật trình diễn cách điệu."
  },
  {
    "id": "L10_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật sân khấu Chèo truyền thống: Quan Âm Thị Kính",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong đoạn trích 'Thị Mầu lên chùa', vì sao nhân vật Thị Mầu được xếp vào loại vai 'đào lẳng' (nhân vật nữ táo bạo, phá cách)?",
    "options": [
      "Vì nàng là người giữ kho báu lớn nhất trong triều đình phong kiến",
      "Vì nàng giả điên để chạy trốn khỏi cuộc hôn nhân không hạnh phúc",
      "Vì nàng dám bộc lộ trực tiếp khát vọng yêu đương, chủ động trêu ghẹo chú tiểu ngay chốn cửa Phật tôn nghiêm",
      "Vì nàng luôn âm thầm cam chịu mọi lễ giáo phong kiến khắt khe"
    ],
    "correctIndex": 2,
    "hint": "Chú ý cử chỉ liếc mắt, đong đưa quạt và lời thoại táo bạo 'Tôi lên chùa thấy tiểu mười ba...'.",
    "explanation": "Vai đào lẳng mang nét tính cách tinh nghịch, phóng khoáng, táo bạo vượt khỏi khuôn phép đạo đức cũ 'cha mẹ đặt đâu con ngồi đấy'."
  },
  {
    "id": "L10_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật sân khấu Chèo truyền thống: Quan Âm Thị Kính",
    "category": "application",
    "difficulty": "medium",
    "question": "Phản ứng tương phản giữa Thị Mầu và chú tiểu Kính Tâm trong đoạn trích tạo nên hiệu quả sân khấu nào?",
    "options": [
      "Khiến khán giả quên hẳn sự tồn tại của ngôi chùa trong tích trò",
      "Làm câu chuyện trở nên nhạt nhòa vì hai nhân vật không có điểm gì thú vị",
      "Chứng minh chú tiểu Kính Tâm thực chất cũng thích tiệc tùng ồn ào",
      "Đẩy kịch tính và tiếng cười dí dỏm lên cao trào, đồng thời làm nổi bật hai vẻ đẹp đối lập: sự táo bạo bản năng và sự nhẫn nhịn thanh cao"
    ],
    "correctIndex": 3,
    "hint": "Một người tiến tới dồn dập, một người khép nép niệm 'A di đà Phật!'.",
    "explanation": "Sự đối lập hành động, lời nói và tính cách giữa hai nhân vật tạo nên nhịp điệu đối thoại vô cùng hấp dẫn trên sân khấu chèo."
  },
  {
    "id": "L10_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật sân khấu Chèo truyền thống: Quan Âm Thị Kính",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong sân khấu chèo, 'tiếng đế' (lời đối đáp bất ngờ của người ngồi ngoài sân khấu hoặc dàn nhạc phụ họa) có vai trò gì?",
    "options": [
      "Thể hiện thái độ bình phẩm hóm hỉnh của cộng đồng khán giả, tạo sự giao lưu sôi nổi và kết nối chặt chẽ giữa người diễn với người xem",
      "Thay thế hoàn toàn cho vai diễn chính của nhân vật Thị Mầu",
      "Cảnh báo diễn viên khi họ đứng sai vị trí đèn chiếu sáng",
      "Đếm thời gian kết thúc màn biểu diễn theo đồng hồ cát"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ câu đế nổi tiếng khi Thị Mầu xưng tên: 'Gớm, ai lại xưng thế bao giờ!' hay 'Phải đấy!'.",
    "explanation": "Tiếng đế là nét độc đáo hiếm có của sân khấu chèo, phá vỡ bức tường vô hình giữa sân khấu và khán giả dân gian."
  },
  {
    "id": "L10_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật sân khấu Chèo truyền thống: Quan Âm Thị Kính",
    "category": "application",
    "difficulty": "medium",
    "question": "Dưới góc nhìn nhân văn hiện đại, hình tượng Thị Mầu trong 'Thị Mầu lên chùa' còn có thể được cảm thông ở điểm nào?",
    "options": [
      "Khát vọng yêu đương tự do, dám sống thật với cảm xúc bản năng con người bất chấp sự kìm kẹp của lễ giáo phong kiến",
      "Sự tôn sùng tuyệt đối các quy định hà khắc của xã hội gia trưởng",
      "Hành vi vu oan cho người vô tội là hoàn toàn đúng đắn đáng khen ngợi",
      "Thái độ coi thường lao động của tầng lớp nông dân nghèo"
    ],
    "correctIndex": 0,
    "hint": "Tách biệt giữa nét táo bạo đáng yêu khi khao khát tình yêu và lỗi lầm gây oan khuất ở phần sau.",
    "explanation": "Cái nhìn nhân văn nhìn thấy ở Thị Mầu sức sống trẻ trung và tiếng nói phản kháng tự nhiên trước những định kiến kìm hãm người phụ nữ."
  },
  {
    "id": "L10_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật sân khấu Chèo truyền thống: Quan Âm Thị Kính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tính 'ước lệ, cách điệu' trong nghệ thuật biểu diễn chèo được thể hiện rõ nhất qua cách dàn dựng không gian như thế nào?",
    "options": [
      "Không dùng cảnh trí cồng kềnh mà dùng lời hát, cử chỉ múa (mở cửa, bước qua bậc thềm, bơi thuyền) để gợi ra không gian tưởng tượng",
      "Bắt buộc khán giả phải nhắm mắt nghe toàn bộ vở kịch",
      "Sử dụng máy quay flycam để chiếu lại toàn cảnh đồng bằng Bắc Bộ",
      "Xây dựng nguyên một ngôi chùa thật bằng gạch ngói trên giữa sân đình"
    ],
    "correctIndex": 0,
    "hint": "Chú ý câu hát của Thị Mầu: 'Cái gì như cái bóng trăng / Bước qua ngõ chùa...'.",
    "explanation": "Không gian sân khấu chèo tồn tại trong sự đồng sáng tạo ước lệ giữa diễn xuất điêu luyện của nghệ nhân và trí tưởng tượng khán giả."
  },
  {
    "id": "L10_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật sân khấu Chèo truyền thống: Quan Âm Thị Kính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lời văn trong 'Thị Mầu lên chùa' vận dụng nguồn chất liệu ngôn ngữ dân gian nào khiến lời thoại cực kỳ duyên dáng, giàu nhạc tính?",
    "options": [
      "Thành ngữ, tục ngữ, ca dao và lối ví von dí dỏm quen thuộc của đời sống nông thôn Bắc Bộ",
      "Từ vựng khoa học kỹ thuật chuyên ngành vật lý hạt nhân",
      "Ngôn ngữ hành chính trang trọng trong các sắc phong triều đình",
      "Các đoạn trích triết học Hy Lạp cổ đại dịch nguyên văn"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lời Thị Mầu ví mình như 'táo rụng sân đình', 'cái duyên'.",
    "explanation": "Sự hòa quyện nhuần nhuyễn ca dao, tục ngữ và khẩu ngữ đời thường tạo nên vẻ đẹp mộc mạc, sinh động và đầy quyến rũ cho chèo cổ."
  },
  {
    "id": "L10_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật sân khấu Chèo truyền thống: Quan Âm Thị Kính",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vai trò của 'chú hề chèo' trong hệ thống nhân vật sân khấu chèo truyền thống là gì?",
    "options": [
      "Tạo tiếng cười hóm hỉnh, châm biếm thói hư tật xấu của tầng lớp thống trị và đóng vai trò dẫn dắt không khí vui tươi",
      "Luôn là người nắm giữ ngôi báu và ra lệnh xử tử các nhân vật khác",
      "Đại diện cho hình mẫu anh hùng bi tráng chiến đấu ngoài biên cương",
      "Chỉ xuất hiện im lặng ở góc sân khấu mà không được phép nói hay hát"
    ],
    "correctIndex": 0,
    "hint": "Dân gian có câu 'Không hề không phải chèo'.",
    "explanation": "Chú hề là linh hồn hài hước – phản biện xã hội đặc sắc của chèo cổ, mang lại trí tuệ sắc bén và sự gần gũi với nhân dân."
  },
  {
    "id": "L10_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chèo cổ: Nỗi oan Thị Kính & Xúy Vân giả dại (Kim Nham)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoạn trích 'Xúy Vân giả dại' thuộc vở chèo cổ nào của nghệ thuật sân khấu Việt Nam?",
    "options": [
      "Tuồng Sơn Hậu",
      "Chèo Quan Âm Thị Kính",
      "Tuồng Nghêu, Sò, Ốc, Hến",
      "Chèo Kim Nham"
    ],
    "correctIndex": 3,
    "hint": "Nàng là vợ của chàng học trò nghèo Kim Nham mải mê đèn sách ở Tràng An.",
    "explanation": "'Xúy Vân giả dại' là một trong những lớp chèo đỉnh cao nhất trích từ vở chèo cổ 'Kim Nham'."
  },
  {
    "id": "L10_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chèo cổ: Nỗi oan Thị Kính & Xúy Vân giả dại (Kim Nham)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong vở 'Quan Âm Thị Kính', vì sao Thị Kính bị đuổi khỏi nhà chồng lần thứ nhất?",
    "options": [
      "Nàng trộm hết tiền vàng trong nhà chồng đem đi buôn bán xa",
      "Nàng cầm dao định xén chiếc râu mọc ngược trên cằm chồng đang ngủ khiến chồng giật mình tỉnh dậy vu cho nàng âm mưu sát hại",
      "Nàng công khai hẹn hò với người đàn ông khác giữa chợ làng",
      "Nàng từ chối làm công việc bếp núc và cãi lại mẹ chồng"
    ],
    "correctIndex": 1,
    "hint": "Cử chỉ yêu thương vô tình trở thành đầu mối của bi kịch oan khuất.",
    "explanation": "Chi tiết con dao xén râu phơi bày sự độc đoán, vô cảm của gia đình nhà giàu và mở đầu chuỗi oan trái chất chồng của Thị Kính."
  },
  {
    "id": "L10_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chèo cổ: Nỗi oan Thị Kính & Xúy Vân giả dại (Kim Nham)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyên nhân trực tiếp khiến Xúy Vân phải chấp nhận 'giả dại' để thoát khỏi cuộc hôn nhân với Kim Nham là gì?",
    "options": [
      "Muốn trở thành nghệ sĩ hát chèo chuyên nghiệp đi lưu diễn khắp nơi",
      "Bị triều đình truy nã vì tội phạm chính trị nghiêm trọng",
      "Bị Trần Phương xúi giục, đồng thời nàng chán cảnh cô đơn lạnh lẽo vì chồng chỉ mải đèn sách xa nhà",
      "Muốn chiếm đoạt toàn bộ gia sản đất đai rộng lớn của dòng họ Kim Nham"
    ],
    "correctIndex": 2,
    "hint": "Đọc kỹ nỗi cô đơn của nàng qua câu 'Chờ cho bông lúa chín vàng / Để anh đi gặt, để nàng mang cơm'.",
    "explanation": "Mặc dù sai lầm khi nhẹ dạ nghe theo Trần Phương, động cơ sâu xa của Xúy Vân xuất phát từ khao khát hạnh phúc gia đình bình dị, ấm áp."
  },
  {
    "id": "L10_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chèo cổ: Nỗi oan Thị Kính & Xúy Vân giả dại (Kim Nham)",
    "category": "application",
    "difficulty": "medium",
    "question": "Tâm trạng của Xúy Vân trong lớp 'Xúy Vân giả dại' là sự giằng xé phức tạp như thế nào?",
    "options": [
      "Hoàn toàn vui vẻ, sung sướng vì đã lừa được mọi người trong làng",
      "Hoàn toàn vô cảm không còn nhận thức được bất cứ điều gì quanh mình",
      "Chỉ tập trung oán trách thời tiết mưa gió làm hỏng mùa màng",
      "Vừa khát khao tự do, mong được sum họp ấm êm vừa dằn vặt, tủi hổ, đau đớn và ân hận vì phải đóng vai điên dại"
    ],
    "correctIndex": 3,
    "hint": "Chú ý câu hát đầy u uất: 'Tôi không trăng gió lại gặp người gió trăng' và điệu hát ngược.",
    "explanation": "Bi kịch tâm lý của Xúy Vân vừa nửa tỉnh nửa mê vừa vô cùng chân thật, khiến người xem vừa trách vừa thương sâu sắc."
  },
  {
    "id": "L10_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chèo cổ: Nỗi oan Thị Kính & Xúy Vân giả dại (Kim Nham)",
    "category": "application",
    "difficulty": "medium",
    "question": "Chuỗi câu hát ngược vô lý của Xúy Vân ('Con gà rừng ăn lẫn với công', 'Chuột đậu cành rào', 'Đắp chăn bông... lạnh') có ý nghĩa nghệ thuật gì?",
    "options": [
      "Chứng minh Xúy Vân có kiến thức sinh học đặc biệt về các loài chim rừng",
      "Thể hiện mong muốn đi săn bắn thú rừng cùng Trần Phương",
      "Vừa giả bộ mất trí để qua mặt gia đình chồng vừa ám chỉ thực tại trớ trêu, lạc điệu và nỗi cô đơn bế tắc trong lòng nàng",
      "Giúp khán giả cười vui sảng khoái mà không hề cảm thấy thương cảm"
    ],
    "correctIndex": 2,
    "hint": "Những nghịch lý bên ngoài chính là tiếng vọng của tâm trạng đảo lộn bên trong.",
    "explanation": "Lối nói ngược biểu đạt tài tình trạng thái 'nửa điên nửa tỉnh' và nỗi đau vỡ vụn của một trái tim khao khát yêu thương."
  },
  {
    "id": "L10_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chèo cổ: Nỗi oan Thị Kính & Xúy Vân giả dại (Kim Nham)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong đoạn kết bi thảm của 'Quan Âm Thị Kính', Thị Kính chọn cách nhẫn nhục nuôi con của Thị Mầu suốt ba năm thay vì minh oan vì phẩm chất nào?",
    "options": [
      "Lòng từ bi vô lượng, đức hy sinh cao cả và sự trong sạch vượt lên trên thị phi trần thế",
      "Sự thiếu thông minh nên không biết cách giải thích sự thật",
      "Nỗi sợ hãi trước uy quyền của gia đình Thị Mầu nên không dám lên tiếng",
      "Ý định giữ lại đứa trẻ để sau này đòi tiền chuộc từ phú ông"
    ],
    "correctIndex": 0,
    "hint": "Vì sao nàng lại được nhân dân tôn vinh hóa thân thành Phật Quan Âm?",
    "explanation": "Sự nhẫn nhục bao dung đến tuyệt đối đưa Thị Kính trở thành biểu tượng thiêng liêng của đức hạnh, lòng nhân ái trong văn hóa Việt Nam."
  },
  {
    "id": "L10_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chèo cổ: Nỗi oan Thị Kính & Xúy Vân giả dại (Kim Nham)",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu hát 'Bông bông dắt, bông bông díu / Xa xa lắc, xa xa líu...' trong điệu hát con gà rừng gợi lên đặc sắc gì về âm nhạc sân khấu chèo?",
    "options": [
      "Tiết tấu dồn dập, trúc trắc, kết hợp động tác múa rối loạn đầy biểu cảm khắc họa nỗi hoảng loạn, day dứt của nhân vật",
      "Âm điệu chậm rãi, êm đềm như bài hát ru trẻ ngủ trưa",
      "Hoàn toàn không có nhạc điệu mà chỉ đọc khô khan như văn bản pháp luật",
      "Tiết tấu hành khúc đều đặn dùng trong lễ diễu hành quân sự"
    ],
    "correctIndex": 0,
    "hint": "Lắng nghe sắc thái chao đảo, mất cân bằng qua các từ láy lặp âm.",
    "explanation": "Âm nhạc và vũ đạo trong chèo cổ trực tiếp tham gia miêu tả thế giới nội tâm phức tạp mà lời kể thông thường khó diễn đạt hết."
  },
  {
    "id": "L10_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chèo cổ: Nỗi oan Thị Kính & Xúy Vân giả dại (Kim Nham)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh hai nhân vật nữ trong chèo cổ là Thị Kính và Xúy Vân, nhận định nào phản ánh sâu sắc nhất chiều sâu nhân đạo của nghệ thuật dân gian?",
    "options": [
      "Thị Kính tiêu biểu cho vẻ đẹp nhẫn nhục từ bi chịu oan khiên; Xúy Vân tiêu biểu cho bi kịch khao khát hạnh phúc bản năng; cả hai đều đáng được trân trọng, cảm thông trước sự chà đạp của lễ giáo cũ",
      "Thị Kính được ngợi ca còn Xúy Vân bị tác giả dân gian nguyền rủa không chút thương xót",
      "Cả hai đều có cuộc sống giàu sang, tự do tuyệt đối từ đầu đến cuối vở diễn",
      "Cả hai nhân vật đều chỉ là những vai phản diện độc ác cần bị trừng trị"
    ],
    "correctIndex": 0,
    "hint": "Nhớ thái độ bao dung của dân gian với những nỗi đau và khát vọng con người.",
    "explanation": "Chèo cổ không phán xét khô cứng mà thấu hiểu tận cùng những góc khuất thân phận người phụ nữ trong xã hội phong kiến."
  },
  {
    "id": "L10_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chèo cổ: Nỗi oan Thị Kính & Xúy Vân giả dại (Kim Nham)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nghệ thuật tương phản trong câu hát về giấc mơ gia đình 'Chờ cho bông lúa chín vàng...' đối lập với hiện thực 'Đò ngang lỡ chuyến' của Xúy Vân nhấn mạnh điều gì?",
    "options": [
      "Kinh nghiệm gặt lúa đúng mùa vụ để tránh bị ngập lụt đồng bằng",
      "Quyết tâm đi thi đỗ trạng nguyên để thay đổi thân phận",
      "Khoảng cách nghiệt ngã giữa ước mơ mái ấm bình dị và cảnh cô đơn hụt hẫng khiến người phụ nữ đánh mất phương hướng",
      "Sự thay đổi nhanh chóng của phương tiện giao thông đường thủy thời xưa"
    ],
    "correctIndex": 2,
    "hint": "Liên tưởng giữa hình ảnh đồng quê ấm áp và sự cô quạnh của người vợ trẻ.",
    "explanation": "Ước mơ càng giản dị chân thành bao nhiêu thì nỗi đau tan vỡ và sự lạc lối của Xúy Vân càng gây day dứt bấy nhiêu."
  },
  {
    "id": "L10_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Chèo cổ: Nỗi oan Thị Kính & Xúy Vân giả dại (Kim Nham)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điều gì làm cho bi kịch trong vở chèo cổ vẫn giữ nguyên sức lay động đối với khán giả hiện đại?",
    "options": [
      "Trình bày nguyên văn bộ luật hình sự thời nhà Lê",
      "Đặt ra những vấn đề nhân sinh vĩnh cửu: khát vọng hạnh phúc chính đáng, sự thấu hiểu trong hôn nhân, nỗi đau bị định kiến phán xét và lòng từ bi cứu rỗi",
      "Tập trung quảng bá các lễ hội ẩm thực nổi tiếng tại miền Bắc",
      "Sử dụng toàn bộ tình tiết khoa học viễn tưởng về tương lai xa"
    ],
    "correctIndex": 1,
    "hint": "Những giá trị cốt lõi của con người luôn vượt qua ranh giới thời gian.",
    "explanation": "Tính nhân bản sâu sắc về tình yêu, lòng bao dung và sự cảm thông với thân phận con người tạo nên sức sống bất tử cho chèo cổ."
  },
  {
    "id": "L10_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật Tuồng truyền thống: Nghêu, Sò, Ốc, Hến & Sơn Hậu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nghệ thuật sân khấu Tuồng (hát bội) truyền thống Việt Nam thường được chia thành hai dòng chính nào?",
    "options": [
      "Tuồng cổ tích trẻ em và tuồng quảng cáo thương mại",
      "Tuồng pho (tuồng cung đình/truyền thống nghiêm trang, bi tráng) và tuồng đồ (tuồng hài dân gian châm biếm)",
      "Tuồng viễn tưởng và tuồng trinh thám hình sự",
      "Tuồng lục bát và tuồng thơ hai-cư"
    ],
    "correctIndex": 1,
    "hint": "Phân biệt vở 'Sơn Hậu' (đề cao trung nghĩa) với vở 'Nghêu, Sò, Ốc, Hến' (đả kích quan lại).",
    "explanation": "Tuồng pho hướng tới lý tưởng trung quân ái quốc, khí phách anh hùng; tuồng đồ mang hơi thở dân gian, cười nhạo thói hư tật xấu xã hội."
  },
  {
    "id": "L10_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật Tuồng truyền thống: Nghêu, Sò, Ốc, Hến & Sơn Hậu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vở tuồng hài dân gian nổi tiếng 'Nghêu, Sò, Ốc, Hến' thuộc dòng tuồng nào?",
    "options": [
      "Chèo cổ Bắc Bộ",
      "Tuồng pho cung đình",
      "Tuồng đồ",
      "Cải lương hiện đại"
    ],
    "correctIndex": 2,
    "hint": "Đây là vở tuồng châm biếm cay sâu bọn cường hào, quan lại tham lam, mê gái.",
    "explanation": "'Nghêu, Sò, Ốc, Hến' là kiệt tác tuồng đồ đả kích sắc bén những bộ mặt xấu xa của xã hội phong kiến cấp cơ sở."
  },
  {
    "id": "L10_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật Tuồng truyền thống: Nghêu, Sò, Ốc, Hến & Sơn Hậu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong tuồng cổ 'Sơn Hậu', hai nhân vật trung nghĩa nổi tiếng xông pha bảo vệ hoàng tử trước sự truy đuổi của gian thần là ai?",
    "options": [
      "Kim Nham và Trần Phương",
      "Huyện Trìa và Đề Hầu",
      "Đăm Săn và Mtao Mxây",
      "Đổng Kim Lân và Khương Linh Tá"
    ],
    "correctIndex": 3,
    "hint": "Gắn với điển tích bi tráng 'Khương Linh Tá dù mất đầu vẫn cầm đuốc dẫn đường'.",
    "explanation": "Đổng Kim Lân và Khương Linh Tá là biểu tượng sáng ngời của lòng trung nghĩa, tình huynh đệ và khí phách anh hùng trong tuồng pho."
  },
  {
    "id": "L10_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật Tuồng truyền thống: Nghêu, Sò, Ốc, Hến & Sơn Hậu",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong lớp tuồng 'Huyện Trìa xử án' (Nghêu, Sò, Ốc, Hến), bản chất thối nát của bộ máy quan lại cấp huyện được phơi bày qua chi tiết nào?",
    "options": [
      "Quan huyện từ chối nhận mọi quà biếu và tự bỏ tiền túi giúp Trùm Sò",
      "Phiên tòa diễn ra công minh, nghiêm túc khiến ai nấy đều tâm phục khẩu phục",
      "Các vị quan làm việc chí công vô tư, ngày đêm nghiên cứu luật pháp để bảo vệ dân nghèo",
      "Quan Huyện Trìa và Đề Hầu tham lam, dốt nát, xử án theo cảm tính và sẵn sàng bênh vực người đẹp Thị Hến thay vì lẽ phải"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lời tự thú hài hước của Huyện Trìa về quyền lực 'xử bừa' và thói mê gái.",
    "explanation": "Phiên tòa lố bịch biến công lý thành trò hề, vạch trần sự giả dối, tham nhũng và háo sắc của tầng lớp thống trị làng xã."
  },
  {
    "id": "L10_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật Tuồng truyền thống: Nghêu, Sò, Ốc, Hến & Sơn Hậu",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhân vật Thị Hến trong lớp 'Huyện Trìa xử án' thể hiện nét tính cách sắc sảo nào khi đối diện với cả Trùm Sò, Ốc và quan Huyện?",
    "options": [
      "Thụ động ngồi khóc lóc chờ Bụt hiện lên giải cứu khỏi phiên tòa",
      "Sẵn sàng nhận hết tội lỗi dù bản thân hoàn toàn bị vu khống",
      "Thông minh, lanh lợi, biết lợi dụng điểm yếu háo sắc và tham lam của các gã đàn ông để tự bảo vệ mình và trừng trị chúng",
      "Ngây thơ, nhút nhát, không dám nói nửa lời trước công đường"
    ],
    "correctIndex": 2,
    "hint": "Chính nàng là người làm cho cả Nghêu, Trùm Sò lẫn Huyện Trìa phải bẽ mặt.",
    "explanation": "Thị Hến là nhân vật dân gian khéo léo, tinh quái, góp phần lột trần bộ mặt đạo đức giả của giới chức quyền."
  },
  {
    "id": "L10_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật Tuồng truyền thống: Nghêu, Sò, Ốc, Hến & Sơn Hậu",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong nghệ thuật hóa trang mặt nạ (vẽ mặt) đặc trưng của Tuồng truyền thống, màu sơn đỏ thường tượng trưng cho kiểu nhân vật nào?",
    "options": [
      "Kẻ gian thần nịnh hót, xảo quyệt, hiểm ác",
      "Người trung nghĩa, ngay thẳng, dũng mãnh và giàu khí phách",
      "Người nước ngoài hoàn toàn không biết nói tiếng Việt",
      "Nhân vật nông dân nhút nhát sợ hãi bóng tối"
    ],
    "correctIndex": 1,
    "hint": "Màu mặt quy ước rõ rệt để khán giả nhận ngay chính diện – phản diện.",
    "explanation": "Hệ thống màu sắc ước lệ trong Tuồng giúp nhận diện nhanh bản chất: mặt đỏ trung liệt, mặt trắng bạc gian nịnh, mặt rằn nóng nảy cương trực."
  },
  {
    "id": "L10_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật Tuồng truyền thống: Nghêu, Sò, Ốc, Hến & Sơn Hậu",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao âm nhạc và động tác biểu diễn trong tuồng pho (như 'Sơn Hậu') thường mạnh mẽ, dứt khoát và mang tính 'hùng tráng' hơn so với chèo?",
    "options": [
      "Vì diễn viên tuồng không được phép hát những làn điệu buồn bã",
      "Vì tuồng pho thường khắc họa các xung đột chính trị lớn lao, người anh hùng, trung thần võ tướng trên chiến trường và cung đình",
      "Vì tuồng là kịch câm hoàn toàn không có lời thoại hay trống chầu",
      "Vì sân khấu tuồng chỉ biểu diễn duy nhất vào buổi sáng sớm"
    ],
    "correctIndex": 1,
    "hint": "So sánh đề tài 'sinh hoạt làng quê' của chèo với 'trung nghĩa triều chính' của tuồng pho.",
    "explanation": "Thẩm mỹ bi tráng, cường điệu và sắc nét của tuồng phù hợp với việc tạc nên hình tượng nhân vật phi thường, giàu khí phách."
  },
  {
    "id": "L10_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật Tuồng truyền thống: Nghêu, Sò, Ốc, Hến & Sơn Hậu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm sắc bén nhất của tiếng cười phê phán trong lớp 'Huyện Trìa xử án' là việc để các nhân vật xấu xa tự bộc lộ bản chất bằng cách nào?",
    "options": [
      "Mượn các số liệu thống kê kinh tế từ năm trước đó",
      "Chờ một người kể chuyện hiện đại bước ra đọc bản án phê phán dài dòng",
      "Chỉ sử dụng ánh sáng chớp tắt mà không có bất kỳ lời thoại nào",
      "Lối tự xưng, tự thoại và bộc bạch thẳng thừng thói tham lam, háo sắc, vô lại mà không hề biết xấu hổ"
    ],
    "correctIndex": 3,
    "hint": "Chính miệng Huyện Trìa và Đề Hầu tự nói ra những điều mà kẻ đạo đức giả ngoài đời thường giấu giếm.",
    "explanation": "Thủ pháp 'tự vạch trần' (tự trào ngược) đẩy tính chất lố bịch của tầng lớp thống trị lên đỉnh điểm, tạo sức công phá châm biếm mạnh mẽ."
  },
  {
    "id": "L10_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật Tuồng truyền thống: Nghêu, Sò, Ốc, Hến & Sơn Hậu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh điểm khác biệt cơ bản giữa nghệ thuật 'Chèo' và 'Tuồng' về giọng điệu và không gian thẩm mỹ:",
    "options": [
      "Chèo thiên về trữ tình, dí dỏm, mộc mạc gần gũi làng quê Bắc Bộ; Tuồng thiên về ước lệ cường điệu, oai phong bi tráng (tuồng pho) hoặc trào lộng sắc sảo (tuồng đồ)",
      "Chèo chỉ diễn ở miền Nam; Tuồng chỉ diễn ở các quốc gia châu Âu",
      "Chèo không sử dụng âm nhạc truyền thống; Tuồng chỉ sử dụng nhạc giao hưởng hiện đại",
      "Chèo hoàn toàn không có nhân vật nữ; Tuồng hoàn toàn không có nhân vật nam"
    ],
    "correctIndex": 0,
    "hint": "Nhớ không gian sân đình Bắc Bộ của chèo và tiếng trống chầu hào sảng của tuồng miền Trung.",
    "explanation": "Mỗi loại hình sân khấu cổ truyền đều mang bản sắc vùng miền và phong cách thẩm mỹ riêng, làm phong phú di sản văn hóa dân tộc."
  },
  {
    "id": "L10_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Nghệ thuật Tuồng truyền thống: Nghêu, Sò, Ốc, Hến & Sơn Hậu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Việc học và bảo tồn các giá trị của Chèo, Tuồng trong đời sống hiện đại có ý nghĩa gì?",
    "options": [
      "Thay thế hoàn toàn điện ảnh và âm nhạc đương đại trong mọi rạp chiếu phim",
      "Bắt buộc mọi người dân phải giao tiếp hàng ngày bằng điệu hát chèo cổ",
      "Giữ gìn bản sắc văn hóa dân tộc, nuôi dưỡng năng lực cảm thụ nghệ thuật truyền thống và thấu hiểu lịch sử tâm hồn người Việt",
      "Chỉ để phục vụ việc bán vé cho khách du lịch nước ngoài xem ảnh"
    ],
    "correctIndex": 2,
    "hint": "Liên tưởng vai trò của di sản nghệ thuật cổ truyền đối với bản sắc văn hóa bền vững.",
    "explanation": "Bảo tồn di sản sân khấu dân gian giúp thế hệ trẻ trân trọng cội nguồn thẩm mỹ, ngôn ngữ và chiều sâu nhân văn Việt Nam."
  },
  {
    "id": "L10_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Tổng hợp Chặng 2 (HK1): Thơ trữ tình & Sân khấu truyền thống",
    "category": "exam",
    "difficulty": "easy",
    "question": "Yếu tố 'quý ngữ' (từ chỉ mùa) là dấu hiệu thi pháp đặc trưng không thể thiếu trong thể thơ nào sau đây?",
    "options": [
      "Thơ tự do phương Tây",
      "Thơ Hai-cư Nhật Bản",
      "Văn biền ngẫu chữ Hán",
      "Thơ lục bát kể chuyện"
    ],
    "correctIndex": 1,
    "hint": "Nhớ quy định 5-7-5 âm tiết của thi sĩ Ba-sô.",
    "explanation": "Quý ngữ neo giữ khoảnh khắc ngắn ngủi của bài Hai-cư vào dòng chảy bốn mùa của tự nhiên."
  },
  {
    "id": "L10_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Tổng hợp Chặng 2 (HK1): Thơ trữ tình & Sân khấu truyền thống",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhân vật nào dưới đây KHÔNG thuộc nghệ thuật sân khấu Chèo cổ?",
    "options": [
      "Thị Kính",
      "Thị Mầu",
      "Quan Huyện Trìa",
      "Xúy Vân"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt nhân vật của 'Nghêu, Sò, Ốc, Hến' (Tuồng đồ) với 'Quan Âm Thị Kính', 'Kim Nham' (Chèo).",
    "explanation": "Huyện Trìa là nhân vật điển hình trong vở tuồng đồ 'Nghêu, Sò, Ốc, Hến', không thuộc sân khấu chèo."
  },
  {
    "id": "L10_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Tổng hợp Chặng 2 (HK1): Thơ trữ tình & Sân khấu truyền thống",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tác giả bài thơ 'Cảm xúc mùa thu' (Thu hứng) thuộc thời đại văn học nào?",
    "options": [
      "Văn học Nga thế kỷ XIX (Pu-skin)",
      "Thơ Mới Việt Nam (Hàn Mặc Tử)",
      "Thơ Đường Trung Hoa (Đỗ Phủ)",
      "Thơ Hai-cư Nhật Bản (Ít-sa)"
    ],
    "correctIndex": 2,
    "hint": "Ông được mệnh danh là 'Thi thánh' đời Đường.",
    "explanation": "Đỗ Phủ là một trong những nhà thơ vĩ đại nhất đời Đường với phong cách trầm uất, sâu nặng nỗi đời."
  },
  {
    "id": "L10_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Tổng hợp Chặng 2 (HK1): Thơ trữ tình & Sân khấu truyền thống",
    "category": "exam",
    "difficulty": "medium",
    "question": "Hai bài thơ trung đại Việt Nam 'Cảnh ngày hè' (Nguyễn Trãi) và 'Nhàn' (Nguyễn Bỉnh Khiêm) có điểm chung nổi bật nào về hình thức?",
    "options": [
      "Đều thuộc loại hình kịch bản sân khấu có đối thoại giữa nhiều vai",
      "Đều được viết theo thể thơ ba dòng 5–7–5 âm tiết của Nhật Bản",
      "Đều tuân thủ hoàn toàn thể thơ tự do không vần hiện đại",
      "Đều sáng tác bằng chữ Nôm, sử dụng sáng tạo thể thơ Đường luật thất ngôn bát cú (hoặc xen câu lục ngôn)"
    ],
    "correctIndex": 3,
    "hint": "Cả hai đều có đóng góp lớn trong việc Việt hóa thơ Đường luật bằng chữ Nôm.",
    "explanation": "Nguyễn Trãi và Nguyễn Bỉnh Khiêm đã đưa ngôn ngữ dân tộc và cảm xúc chân thực vào khuôn mẫu thơ Đường."
  },
  {
    "id": "L10_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Tổng hợp Chặng 2 (HK1): Thơ trữ tình & Sân khấu truyền thống",
    "category": "exam",
    "difficulty": "medium",
    "question": "So sánh cảm hứng thiên nhiên trong 'Mùa xuân chín' (Hàn Mặc Tử) và 'Cảnh ngày hè' (Nguyễn Trãi), ta thấy điểm gặp gỡ thú vị nào?",
    "options": [
      "Đều thể hiện nỗi tuyệt vọng bi quan muốn rời xa hoàn toàn trần thế",
      "Đều phát hiện và ca ngợi vẻ đẹp thiên nhiên tràn đầy nhựa sống, ánh sáng và thanh âm sinh động của quê hương Việt Nam",
      "Đều lấy bối cảnh đêm đông tuyết phủ ở phương Bắc xa xôi",
      "Đều sử dụng bút pháp châm biếm sâu cay đối với quan lại"
    ],
    "correctIndex": 1,
    "hint": "Đặt 'rừng hòe đùn đùn, lựu phun thức đỏ' bên cạnh 'nắng ửng, sóng cỏ xanh tươi'.",
    "explanation": "Dù cách nhau nhiều thế kỷ, cả hai tác giả đều sở hữu tâm hồn nhạy bén và tình yêu tha thiết với sức sống thiên nhiên."
  },
  {
    "id": "L10_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Tổng hợp Chặng 2 (HK1): Thơ trữ tình & Sân khấu truyền thống",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong bài thơ 'Nắng mới' (Lưu Trọng Lư), 'Gặp lá cơm nếp' (Thanh Thảo) và 'Con đường mùa đông' (Pu-skin), sợi chỉ đỏ nối kết giá trị nhân văn của cả ba tác phẩm là gì?",
    "options": [
      "Tinh thần trào phúng đả kích thói quen ăn mặc cầu kỳ",
      "Tình cảm gắn bó sâu nặng, ấm áp đối với mẹ, quê hương, đất nước và những người thân yêu",
      "Khát vọng chinh phục quyền lực tối cao trong triều đình",
      "Nỗi sợ hãi trước sức mạnh của công nghệ hiện đại"
    ],
    "correctIndex": 1,
    "hint": "Tìm mạch cảm xúc gia đình – quê hương xuyên suốt ba bài thơ.",
    "explanation": "Văn học trữ tình đích thực luôn sưởi ấm lòng người bằng tình mẫu tử, tình yêu quê hương và nỗi nhớ thủy chung."
  },
  {
    "id": "L10_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Tổng hợp Chặng 2 (HK1): Thơ trữ tình & Sân khấu truyền thống",
    "category": "exam",
    "difficulty": "medium",
    "question": "Kỹ năng quan trọng nhất khi đọc hiểu một văn bản kịch bản sân khấu cổ truyền (chèo, tuồng) so với đọc thơ trữ tình là gì?",
    "options": [
      "Chú ý mâu thuẫn kịch, hành động, lời thoại đối đáp, chỉ dẫn sân khấu và hình dung bối cảnh ước lệ trên sàn diễn",
      "Phải tra cứu toàn bộ năm sinh năm mất của tất cả diễn viên hiện đại",
      "Bỏ qua lời thoại nhân vật và chỉ đọc phần chú thích cuối trang",
      "Chỉ cần đếm số lượng dấu chấm than xuất hiện trong từng khổ thơ"
    ],
    "correctIndex": 0,
    "hint": "Kịch bản sinh ra để biểu diễn trước khán giả chứ không chỉ để đọc thầm.",
    "explanation": "Đọc kịch bản sân khấu đòi hỏi người đọc biết 'tái dựng' không gian diễn xuất, cử chỉ, làn điệu và xung đột nhân vật trong tâm trí."
  },
  {
    "id": "L10_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Tổng hợp Chặng 2 (HK1): Thơ trữ tình & Sân khấu truyền thống",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nghệ thuật 'lấy điểm tả diện' (chỉ phác một vài nét tinh túy nhưng gợi lên cả bức tranh rộng lớn) xuất hiện tiêu biểu nhất ở nhóm văn bản nào đã học trong Học kỳ 1?",
    "options": [
      "Thơ Đường luật ('Thu hứng') và thơ Hai-cư Nhật Bản",
      "Sử thi dài hàng nghìn câu như 'I-li-át' và 'Ra-ma-ya-na'",
      "Bản báo cáo thống kê số liệu khoa học hiện đại",
      "Tiểu thuyết chương hồi hiện thực nhiều tập"
    ],
    "correctIndex": 0,
    "hint": "Liên tưởng đến phong cách 'chấm phá, ý tại ngôn ngoại' của thơ cổ phương Đông.",
    "explanation": "Cả thơ Đường luật và thơ Hai-cư đều chắt lọc chi tiết đắt giá để mở ra không gian cảm xúc mênh mông vượt ngoài câu chữ."
  },
  {
    "id": "L10_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Tổng hợp Chặng 2 (HK1): Thơ trữ tình & Sân khấu truyền thống",
    "category": "exam",
    "difficulty": "hard",
    "question": "Điểm giống nhau trong cách sử dụng biện pháp 'cách điệu – ước lệ' giữa thơ trung đại và sân khấu truyền thống (chèo, tuồng) là:",
    "options": [
      "Loại bỏ hoàn toàn vai trò của cảm xúc con người để hướng đến tả thực tuyệt đối",
      "Không mô phỏng y hệt hiện thực đời thường mà cô đọng, biểu trưng hóa bản chất sự vật, cảm xúc để khơi gợi liên tưởng thẩm mỹ",
      "Bắt buộc mọi tác phẩm phải viết bằng văn xuôi đời thường không nhịp điệu",
      "Sử dụng công nghệ chụp ảnh độ phân giải cao làm chuẩn mực sáng tác"
    ],
    "correctIndex": 1,
    "hint": "Nhớ hình ảnh 'sóng gợn lưng trời' trong thơ và động tác 'bơi thuyền không cần nước' trên sân khấu.",
    "explanation": "Tư duy nghệ thuật ước lệ phương Đông đề cao cái đẹp khái quát, tinh lọc và sự đồng sáng tạo của người thưởng thức."
  },
  {
    "id": "L10_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập & Tổng hợp Chặng 2 (HK1): Thơ trữ tình & Sân khấu truyền thống",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tổng kết kiến thức Chặng 1 và Chặng 2 (Học kỳ 1 Ngữ Văn 10), nhận định nào sau đây là SAI?",
    "options": [
      "Hình tượng người phụ nữ chịu nhiều thiệt thòi nhưng giàu phẩm chất xuất hiện xuyên suốt từ ca dao, cổ tích, sử thi đến chèo cổ",
      "Ngôn ngữ nghệ thuật trong từng thể loại đều có đặc trưng thi pháp riêng (tính phóng đại sử thi, tính hàm súc Hai-cư, tính đối thoại kịch)",
      "Qua mọi thể loại, văn học đều hướng tới bồi đắp lòng nhân ái, niềm tự hào văn hóa và năng lực đồng cảm cho con người",
      "Văn học dân gian, thơ trữ tình và sân khấu truyền thống hoàn toàn tách rời, không có bất kỳ mối liên hệ nào về đề tài hay ngôn ngữ"
    ],
    "correctIndex": 3,
    "hint": "Chú ý từ 'hoàn toàn tách rời' mang tính phủ định tuyệt đối.",
    "explanation": "Các thể loại văn học luôn kế thừa và tương tác mật thiết với nhau: chèo cổ hấp thụ ca dao, thơ hiện đại tiếp nối cảm hứng thiên nhiên truyền thống."
  },
  {
    "id": "L10_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Trãi: Cuộc đời, nhân cách & Sự nghiệp văn học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nguyễn Trãi (1380 – 1442) hiệu là gì và được UNESCO vinh danh vào năm nào?",
    "options": [
      "Hiệu Ức Trai; được UNESCO vinh danh là Danh nhân văn hóa thế giới năm 1980",
      "Hiệu Bạch Vân cư sĩ; được vinh danh năm 1990",
      "Hiệu Tố Như; được vinh danh năm 2015",
      "Hiệu Tam Nguyên Yên Đổ; được vinh danh năm 2000"
    ],
    "correctIndex": 0,
    "hint": "Năm 1980 là kỷ niệm 600 năm ngày sinh của ông.",
    "explanation": "Nguyễn Trãi hiệu Ức Trai là anh hùng dân tộc và danh nhân văn hóa thế giới được UNESCO vinh danh dịp 600 năm ngày sinh (1980)."
  },
  {
    "id": "L10_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Trãi: Cuộc đời, nhân cách & Sự nghiệp văn học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai nội dung tư tưởng lớn xuyên suốt toàn bộ sự nghiệp sáng tác của Nguyễn Trãi là gì?",
    "options": [
      "Tư tưởng yêu nước gắn liền với tư tưởng nhân nghĩa (vì dân, yên dân) và cảm hứng thiên nhiên, thế sự nhân văn",
      "Tư tưởng ca ngợi cuộc sống hưởng lạc xa hoa và tránh xa chính trị",
      "Tư tưởng bi quan tuyệt vọng phủ nhận mọi giá trị truyền thống",
      "Tư tưởng sùng bái chiến tranh xâm lược để mở rộng lãnh thổ"
    ],
    "correctIndex": 0,
    "hint": "Nhớ câu 'Việc nhân nghĩa cốt ở yên dân' và tâm hồn yêu thiên nhiên Côn Sơn.",
    "explanation": "Lòng yêu nước thương dân sâu sắc và nhân cách thanh cao, yêu thiên nhiên tạo nên tầm vóc vĩ đại của sự nghiệp văn học Nguyễn Trãi."
  },
  {
    "id": "L10_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Trãi: Cuộc đời, nhân cách & Sự nghiệp văn học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác phẩm nào của Nguyễn Trãi được xem là tập thơ chữ Nôm cổ nhất còn lưu giữ khá đầy đủ của văn học Việt Nam?",
    "options": [
      "Quốc âm thi tập",
      "Ức Trai thi tập",
      "Quân trung từ mệnh tập",
      "Dư địa chí"
    ],
    "correctIndex": 0,
    "hint": "'Quốc âm' chỉ tiếng nói của dân tộc Việt Nam (chữ Nôm).",
    "explanation": "'Quốc âm thi tập' gồm 254 bài thơ Nôm đặt nền móng vững chắc cho nền thi ca bằng ngôn ngữ dân tộc."
  },
  {
    "id": "L10_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Trãi: Cuộc đời, nhân cách & Sự nghiệp văn học",
    "category": "application",
    "difficulty": "medium",
    "question": "Tác phẩm 'Quân trung từ mệnh tập' của Nguyễn Trãi mang giá trị lịch sử và nghệ thuật nổi bật nào?",
    "options": [
      "Là bộ từ điển giải thích nguồn gốc tất cả các từ Hán Việt",
      "Gồm các thư từ, biểu, hịch gửi quân tướng nhà Minh góp phần quan trọng thực hiện kế sách 'tâm công' (đánh vào lòng người)",
      "Là cuốn tiểu thuyết dài kể về những cuộc phiêu lưu trên biển",
      "Là tập thơ viết về cảnh đẹp bốn mùa ở vùng núi Côn Sơn"
    ],
    "correctIndex": 1,
    "hint": "Bức thư của Nguyễn Trãi nổi tiếng có 'sức mạnh của mười vạn quân'.",
    "explanation": "'Quân trung từ mệnh tập' thể hiện tài năng ngoại giao, lập luận sắc bén và tư tưởng nhân nghĩa để dụ hàng kẻ địch, hạn chế đổ máu."
  },
  {
    "id": "L10_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Trãi: Cuộc đời, nhân cách & Sự nghiệp văn học",
    "category": "application",
    "difficulty": "medium",
    "question": "Bi kịch lịch sử đau xót nhất ở cuối đời Nguyễn Trãi gắn liền với vụ án oan khuất nào dưới triều Lê Sơ?",
    "options": [
      "Vụ án đốt cháy kinh thành Đông Quan",
      "Vụ án Lệ Chi Viên (năm 1442)",
      "Vụ án đúc tiền giả ở Thăng Long",
      "Vụ án Hầu tước Cổ Loa"
    ],
    "correctIndex": 1,
    "hint": "Sau hơn 20 năm, vua Lê Thánh Tông đã chính thức minh oan cho ông.",
    "explanation": "Oan án Lệ Chi Viên khiến gia tộc Nguyễn Trãi bị tru di tam tộc, là bi kịch lớn của người trí thức trung liệt thời phong kiến."
  },
  {
    "id": "L10_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Trãi: Cuộc đời, nhân cách & Sự nghiệp văn học",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao khi nói đến văn chính luận của Nguyễn Trãi, các nhà nghiên cứu luôn đánh giá cao tính 'kết hợp giữa lý lẽ thép và cảm xúc hào hùng'?",
    "options": [
      "Vì ông dùng toàn bộ từ ngữ hài hước dân gian để châm biếm quân thù",
      "Vì ông chỉ viết những đoạn văn ngắn không có luận điểm rõ ràng",
      "Vì ông vừa xây dựng hệ thống luận cứ chặt chẽ sắc bén vừa chan chứa lòng căm thù giặc và niềm tự hào dân tộc mãnh liệt",
      "Vì ông chép nguyên văn các sắc lệnh từ lịch sử nước ngoài"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ đến giọng điệu đanh thép của 'Bình Ngô đại cáo' và thư dụ hàng Vương Thông.",
    "explanation": "Sự kết hợp hoàn hảo giữa tư duy chiến lược sắc sảo và nhiệt huyết yêu nước đã nâng văn chính luận Nguyễn Trãi lên tầm kiệt tác."
  },
  {
    "id": "L10_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Trãi: Cuộc đời, nhân cách & Sự nghiệp văn học",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài thơ chữ Hán 'Dục Thúy sơn' (Núi Dục Thúy), vẻ đẹp cảnh núi được Nguyễn Trãi miêu tả qua những hình ảnh giàu chất tạo hình nào?",
    "options": [
      "Bãi chiến trường khói lửa mịt mù với hàng vạn chiến mã",
      "Những dòng sông băng lạnh giá quanh năm phủ đầy tuyết trắng",
      "Khu chợ cá sầm uất đầy tiếng cười nói vào sáng sớm",
      "Ngọn núi như đóa sen xanh nổi trên mặt nước (Liên hoa phù thủy thượng) và bóng tháp chùa in đáy sóng trong"
    ],
    "correctIndex": 3,
    "hint": "Dục Thúy sơn ở Ninh Bình mang vẻ đẹp thanh tao, thơ mộng như tiên cảnh.",
    "explanation": "Bút pháp giàu chất họa kết hợp nỗi hoài niệm cố nhân (Trương Hán Siêu) thể hiện tâm hồn thanh cao, tinh tế của Nguyễn Trãi."
  },
  {
    "id": "L10_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Trãi: Cuộc đời, nhân cách & Sự nghiệp văn học",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So với tư tưởng 'nhân nghĩa' truyền thống của Nho giáo, điểm sáng tạo vượt thời đại trong quan niệm nhân nghĩa của Nguyễn Trãi là gì?",
    "options": [
      "Loại bỏ hoàn toàn lòng yêu nước ra khỏi chuẩn mực đạo đức",
      "Chỉ coi trọng đạo đức giữa vua với quan mà không nhắc tới người dân",
      "Khuyên con người cam chịu áp bức để giữ gìn trật tự yên lặng",
      "Đặt 'yên dân' và 'trừ bạo' (chống ngoại xâm, bảo vệ cuộc sống bình yên của nhân dân lao động) làm cốt lõi thực tiễn hàng đầu"
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu mở đầu 'Bình Ngô đại cáo': 'Việc nhân nghĩa cốt ở yên dân / Quân điếu phạt trước lo trừ bạo'.",
    "explanation": "Nguyễn Trãi chắt lọc tinh hoa Nho giáo và gắn chặt vào thực tiễn lịch sử dân tộc: nhân nghĩa là vì nước, vì dân."
  },
  {
    "id": "L10_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Trãi: Cuộc đời, nhân cách & Sự nghiệp văn học",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vẻ đẹp 'dân tộc hóa' trong thơ chữ Nôm ('Quốc âm thi tập') của Nguyễn Trãi biểu hiện rõ nhất qua yếu tố nào?",
    "options": [
      "Viết toàn bộ bài thơ bằng chữ Latinh kết hợp ngữ pháp tiếng Pháp",
      "Chỉ dịch nguyên văn các bài thơ của Đỗ Phủ mà không sáng tác mới",
      "Xóa bỏ hoàn toàn mọi quy định vần nhịp trong sáng tác thi ca",
      "Đưa khẩu ngữ đời thường, tục ngữ, thành ngữ, cảnh vật gần gũi Việt Nam và câu thơ lục ngôn vào cấu trúc thơ Đường luật"
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu 'Hòe lục đùn đùn', 'Lao xao chợ cá', 'Bếp lạnh khói mờ'.",
    "explanation": "Nguyễn Trãi vừa nắm vững thi pháp cổ điển vừa mạnh dạn phá cách để tiếng Việt cất lên giọng điệu riêng tự nhiên, khỏe khoắn."
  },
  {
    "id": "L10_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Tác gia Nguyễn Trãi: Cuộc đời, nhân cách & Sự nghiệp văn học",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Tác phẩm nào dưới đây của Nguyễn Trãi được xem là công trình địa lý học cổ nhất còn lại của Việt Nam?",
    "options": [
      "Dư địa chí",
      "Bạch Vân am thi tập",
      "Hồng Đức quốc âm thi tập",
      "Lam Sơn thực lục"
    ],
    "correctIndex": 0,
    "hint": "Nhan đề có chữ 'địa chí' nghĩa là ghi chép về đất đai, sông núi, sản vật.",
    "explanation": "'Dư địa chí' khẳng định tầm vóc uyên bác toàn diện của Nguyễn Trãi cả về văn học, quân sự, ngoại giao lẫn địa lý lịch sử."
  },
  {
    "id": "L10_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Luận đề chính nghĩa & Bản cáo trạng tội ác",
    "category": "theory",
    "difficulty": "easy",
    "question": "'Bình Ngô đại cáo' do Nguyễn Trãi thừa lệnh vua Lê Lợi soạn thảo vào thời điểm lịch sử nào?",
    "options": [
      "Năm 1288, sau đại thắng Bạch Đằng trước quân Nguyên",
      "Đầu năm 1428, ngay sau khi cuộc khởi nghĩa Lam Sơn đại thắng quân Minh",
      "Năm 1077, sau chiến thắng trên phòng tuyến sông Như Nguyệt",
      "Năm 1789, sau chiến thắng Ngọc Hồi – Đống Đa"
    ],
    "correctIndex": 1,
    "hint": "'Đại cáo' công bố chiến thắng dẹp yên giặc Ngô (giặc Minh) và khai sinh triều Hậu Lê.",
    "explanation": "Được công bố năm 1428, tác phẩm được mệnh danh là bản Tuyên ngôn độc lập thứ hai và là 'thiên cổ hùng văn' của dân tộc."
  },
  {
    "id": "L10_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Luận đề chính nghĩa & Bản cáo trạng tội ác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thể loại 'cáo' trong văn học trung đại có chức năng chính là gì?",
    "options": [
      "Bài thơ trữ tình ngắn gọn viết để tâm tình giữa hai người bạn",
      "Văn bản nghị luận trang trọng do vua chúa hoặc thủ lĩnh ban bố để trình bày một sự nghiệp, chủ trương lớn cho toàn dân biết",
      "Bức thư cá nhân gửi cho người thân kể về cảnh đẹp quê hương",
      "Kịch bản hài hước biểu diễn ngoài sân đình dịp lễ hội"
    ],
    "correctIndex": 1,
    "hint": "Cáo thường viết bằng văn biền ngẫu có tính hùng biện, trang nghiêm.",
    "explanation": "Thể cáo đòi hỏi kết cấu chặt chẽ, lí lẽ đanh thép, âm hưởng hùng hồn phù hợp với việc tổng kết một biến cố lịch sử trọng đại."
  },
  {
    "id": "L10_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Luận đề chính nghĩa & Bản cáo trạng tội ác",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bố cục chính của kiệt tác 'Bình Ngô đại cáo' thường được chia thành mấy phần lớn?",
    "options": [
      "Ba phần: Tả cảnh mùa thu, kể chuyện tình yêu và miêu tả lễ hội",
      "Hai phần: Mở bài ngắn và kết bài bằng một bài thơ lục bát",
      "Năm hồi kịch tương ứng với năm lần giao chiến trên biển",
      "Bốn phần: Luận đề chính nghĩa; Cáo trạng tội ác giặc Minh; Quá trình khởi nghĩa Lam Sơn thắng lợi; Lời tuyên bố độc lập, thái bình"
    ],
    "correctIndex": 3,
    "hint": "Từ nguyên lý chính nghĩa → tội ác địch → kháng chiến thắng lợi → khẳng định kỷ nguyên mới.",
    "explanation": "Bố cục bốn phần mạch lạc tạo nên sức thuyết phục tuyệt đối cả về mặt pháp lý lịch sử lẫn cảm xúc hào hùng."
  },
  {
    "id": "L10_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Luận đề chính nghĩa & Bản cáo trạng tội ác",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong phần mở đầu 'Bình Ngô đại cáo', chân lý độc lập chủ quyền của nước Đại Việt được Nguyễn Trãi khẳng định dựa trên những yếu tố toàn diện nào?",
    "options": [
      "Chỉ dựa vào diện tích vùng đồng bằng ven biển lớn hơn các nước láng giềng",
      "Dựa vào sự cho phép tạm thời bằng văn bản của hoàng đế phương Bắc",
      "Nền văn hiến lâu đời, cương vực lãnh thổ riêng, phong tục tập quán khác biệt, lịch sử triều đại nối tiếp và hào kiệt đời nào cũng có",
      "Chỉ dựa duy nhất vào số lượng vàng bạc trong kho dự trữ của triều đình"
    ],
    "correctIndex": 2,
    "hint": "Nhớ đoạn 'Như nước Đại Việt ta từ trước / Vốn xưng nền văn hiến đã lâu...'.",
    "explanation": "Khẳng định 5 yếu tố cấu thành một quốc gia độc lập (văn hiến, cương vực, phong tục, lịch sử, nhân tài) là bước phát triển vượt bậc của ý thức dân tộc."
  },
  {
    "id": "L10_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Luận đề chính nghĩa & Bản cáo trạng tội ác",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách xưng danh 'vương – đế' trong câu 'Từ Triệu, Đinh, Lý, Trần bao đời gây nền độc lập / Cùng Hán, Đường, Tống, Nguyên mỗi bên xưng đế một phương' thể hiện tư thế nào của Đại Việt?",
    "options": [
      "Tự hào khẳng định vị thế độc lập, ngang hàng bình đẳng giữa Đại Việt với các triều đại phong kiến Trung Hoa",
      "Nhằm phê phán cách cai trị của các triều đại Đinh, Lý, Trần trước đó",
      "Mong muốn sáp nhập toàn bộ lãnh thổ hai nước thành một vương quốc chung",
      "Tỏ thái độ khiêm nhường tự nhận nước mình là chư hầu nhỏ bé"
    ],
    "correctIndex": 0,
    "hint": "Chú ý cụm từ 'mỗi bên xưng đế một phương'.",
    "explanation": "Hai chữ 'cùng' và 'xưng đế' xác lập tư thế chủ quyền hoàn toàn bình đẳng về chính trị, lịch sử và văn hóa."
  },
  {
    "id": "L10_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Luận đề chính nghĩa & Bản cáo trạng tội ác",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi tố cáo tội ác giặc Minh trong phần 2, Nguyễn Trãi tập trung vạch trần hai khía cạnh lớn nào?",
    "options": [
      "Sự chậm trễ trong việc xây dựng trường học và bệnh viện mới",
      "Mâu thuẫn nội bộ gia đình giữa các tướng lĩnh chỉ huy nhà Minh",
      "Thói quen ăn mặc thiếu lịch sự và nói tiếng nước ngoài của quân lính",
      "Âm mưu xâm lược giả dối núp bóng 'phù Trần diệt Hồ' và hàng loạt tội ác tàn bạo đối với dân lành, thiên nhiên, sản vật Đại Việt"
    ],
    "correctIndex": 3,
    "hint": "Nhớ 'Nướng dân đen trên ngọn lửa hung tàn / Vùi con đỏ xuống dưới hầm tai vạ'.",
    "explanation": "Bản cáo trạng vừa đánh mạnh vào sự phi nghĩa chính trị vừa khắc sâu nỗi đau tột cùng của nhân dân dưới ách thống trị dã man."
  },
  {
    "id": "L10_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Luận đề chính nghĩa & Bản cáo trạng tội ác",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu văn phóng đại 'Độc ác thay, trúc Nam Sơn không ghi hết tội / Dơ bẩn thay, nước Đông Hải không rửa sạch mùi' mang ý nghĩa biểu cảm gì?",
    "options": [
      "Cung cấp số lượng chính xác cây trúc mọc trên vùng núi Nam Sơn",
      "Khuyên người dân nên sử dụng giấy làm từ tre trúc để viết sử",
      "Diễn tả tội ác chồng chất vô hạn của giặc Minh và nỗi căm phẫn tột độ của nhân dân Đại Việt",
      "Cảnh báo hiện tượng ô nhiễm nguồn nước ngọt ở khu vực biển Đông"
    ],
    "correctIndex": 2,
    "hint": "Dùng hai hình ảnh vũ trụ kỳ vĩ (núi Nam Sơn, biển Đông) để đo lường tội ác.",
    "explanation": "Phép phóng đại lấy cái vô cùng của thiên nhiên so sánh với tội ác quân xâm lược tạo nên sức tố cáo mãnh liệt, bất hủ."
  },
  {
    "id": "L10_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Luận đề chính nghĩa & Bản cáo trạng tội ác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự gắn kết chặt chẽ giữa phần 1 ('Việc nhân nghĩa cốt ở yên dân') với phần 2 (cáo trạng tội ác giặc Minh) tạo nên sức mạnh logic nào cho bài cáo?",
    "options": [
      "Chứng minh rằng dù không có giặc Minh thì đất nước cũng không cần độc lập",
      "Khuyên nhân dân nên nhẫn nhịn chờ đợi giặc Minh tự rút quân",
      "Cho thấy tác giả viết hai phần hoàn toàn độc lập không liên quan đến nhau",
      "Dùng chính nguyên lý nhân nghĩa làm thước đo tối cao để chứng minh hành động xâm lược, tàn sát dân lành của giặc Minh là hoàn toàn phi nghĩa và tất yếu thất bại"
    ],
    "correctIndex": 3,
    "hint": "Lấy chân lý chính nghĩa soi chiếu trực tiếp lên tội ác kẻ thù.",
    "explanation": "Lập luận sắc bén 'nhân nghĩa' đối lập 'bạo tàn' tước bỏ hoàn toàn lý lẽ ngụy biện của nhà Minh, khẳng định tính chính đáng của cuộc khởi nghĩa."
  },
  {
    "id": "L10_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Luận đề chính nghĩa & Bản cáo trạng tội ác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nghệ thuật tương phản trong cách Nguyễn Trãi sử dụng đại từ xưng hô 'ta' và 'chúng' / 'họ' ở phần đầu 'Bình Ngô đại cáo' giúp khẳng định điều gì?",
    "options": [
      "Giúp giấu kín tên thật của những người lãnh đạo nghĩa quân Lam Sơn",
      "Vừa thể hiện ý thức cộng đồng bền chặt ('dân ta', 'nước Đại Việt ta') vừa tạo ranh giới rạch ròi giữa phe chính nghĩa và kẻ xâm lược phi nghĩa",
      "Cho thấy Nguyễn Trãi không biết sử dụng các danh từ riêng lịch sử",
      "Chỉ để đảm bảo số lượng tiếng chẵn lẻ trong từng câu văn xuôi"
    ],
    "correctIndex": 1,
    "hint": "Chú ý sự ấm áp thiêng liêng của tiếng 'ta' trong lịch sử đấu tranh dân tộc.",
    "explanation": "Hệ thống đại từ phân tuyến rõ rệt làm tăng tính chiến đấu, tính thuyết phục và âm vang đoàn kết toàn dân."
  },
  {
    "id": "L10_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Luận đề chính nghĩa & Bản cáo trạng tội ác",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu 'Từng nghe: Việc nhân nghĩa cốt ở yên dân / Quân điếu phạt trước lo trừ bạo' có điểm gì đáng chú ý về giọng điệu khi mở đầu văn bản?",
    "options": [
      "Bộc lộ sự rụt rè, lúng túng của tác giả khi chưa biết bắt đầu từ đâu",
      "Mang âm hưởng hài hước, bông đùa như lời mở đầu một truyện cười dân gian",
      "Bắt đầu bằng việc liệt kê hàng chục con số thống kê thương vong",
      "Khẳng định chân lý phổ quát như một tiên đề hiển nhiên của lịch sử và lòng người, tạo tư thế đĩnh đạc, đường hoàng ngay từ câu đầu"
    ],
    "correctIndex": 3,
    "hint": "Hai chữ 'Từng nghe' (Phù văn) là công thức trang trọng đặt nền móng lý luận vững chắc.",
    "explanation": "Cách mở đầu trang nghiêm biến tư tưởng nhân nghĩa thành quy luật đạo đức chung của toàn nhân loại, làm điểm tựa thép cho cả bài cáo."
  },
  {
    "id": "L10_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Nghệ thuật hùng biện & Khúc khải hoàn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hình tượng người lãnh tụ Lê Lợi được Nguyễn Trãi khắc họa trong buổi đầu cuộc khởi nghĩa Lam Sơn với những nét nổi bật nào?",
    "options": [
      "Xuất thân từ hoàng tộc giàu có với lực lượng quân đội đông đảo sẵn có",
      "Có tấm lòng yêu nước, căm thù giặc sâu sắc, tuy gặp nhiều gian khổ thiếu thốn nhưng luôn kiên cường, trọng dụng nhân tài",
      "Luôn nhờ đến phép thuật siêu nhiên để tiêu diệt toàn bộ quân địch",
      "Lạnh lùng, ích kỷ, không bao giờ lắng nghe ý kiến của tướng sĩ"
    ],
    "correctIndex": 1,
    "hint": "Nhớ hình ảnh 'Ngẫm thù lớn há đội trời chung / Căm giặc nước thề không cùng sống' và 'Tấm lòng cứu nước, vẫn đăm đăm muốn tiến về Đông'.",
    "explanation": "Lê Lợi hiện lên mang vẻ đẹp vừa gần gũi, đời thường (khi nếm mật nằm gai) vừa phi thường, vĩ đại ở tầm nhìn chiến lược và ý chí cứu nước."
  },
  {
    "id": "L10_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Nghệ thuật hùng biện & Khúc khải hoàn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phương châm chiến lược nhân đạo xuyên suốt cuộc phản công và kết thúc chiến tranh trong 'Bình Ngô đại cáo' là gì?",
    "options": [
      "'Tránh đối thoại hòa bình bằng mọi giá'",
      "'Đem đại nghĩa để thắng hung tàn / Lấy chí nhân để thay cường bạo'",
      "'Đốt phá mọi thành trì cổ kính của kinh thành Thăng Long'",
      "'Diệt sạch toàn bộ tù binh để thị uy với các nước lân bang'"
    ],
    "correctIndex": 1,
    "hint": "Đây là hai câu văn đúc kết tinh thần nhân văn cao cả bậc nhất của dân tộc ta.",
    "explanation": "Nghĩa quân cấp ngựa, cấp thuyền cho tù binh giặc Minh trở về nước để chấm dứt chiến tranh lâu dài, mở nền thái bình muôn thuở."
  },
  {
    "id": "L10_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Nghệ thuật hùng biện & Khúc khải hoàn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc trưng nổi bật nhất của 'văn biền ngẫu' được Nguyễn Trãi vận dụng bậc thầy trong 'Bình Ngô đại cáo' là gì?",
    "options": [
      "Các câu văn đi thành từng cặp sóng đôi, đối xứng chặt chẽ về cấu trúc ngữ pháp, thanh điệu và hình ảnh tạo âm hưởng hùng hồn",
      "Chỉ dùng các ký hiệu toán học để chứng minh luận điểm",
      "Không sử dụng bất kỳ hình ảnh so sánh hay ẩn dụ nào",
      "Viết toàn bộ bằng những câu đơn ngắn dưới năm từ không có liên kết"
    ],
    "correctIndex": 0,
    "hint": "Cảm nhận nhịp điệu đăng đối 'Sấm vang chớp giật / Trúc chẻ tro bay'.",
    "explanation": "Văn biền ngẫu tạo nên sự hài hòa, cân đối và tiết tấu dồn dập biến hóa khôn lường cho 'thiên cổ hùng văn'."
  },
  {
    "id": "L10_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Nghệ thuật hùng biện & Khúc khải hoàn",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết diễn tả sự khốn khó của nghĩa quân Lam Sơn buổi đầu: 'Khi Linh Sơn lương hết mấy tuần / Khi Khôi Huyện quân không một đội' nhằm mục đích nghệ thuật gì?",
    "options": [
      "Cung cấp thông tin du lịch về vùng núi Linh Sơn ngày nay",
      "Tôn vinh ý chí kiên cường, sức mạnh nội sinh phi thường của nghĩa quân khi vượt lên nghịch cảnh để giành thắng lợi huy hoàng",
      "Phê phán tướng lĩnh Lam Sơn không biết cách dự trữ lương thực",
      "Khẳng định cuộc khởi nghĩa chắc chắn sẽ thất bại sớm"
    ],
    "correctIndex": 1,
    "hint": "Tương phản giữa khởi đầu gian khổ và khí thế áp đảo ở giai đoạn phản công.",
    "explanation": "Khắc họa khó khăn chân thực giúp chiến thắng cuối cùng hiện ra càng rực rỡ, thuyết phục và giàu cảm xúc bi tráng."
  },
  {
    "id": "L10_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Nghệ thuật hùng biện & Khúc khải hoàn",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong đoạn miêu tả các trận đại thắng Chi Lăng, Xương Giang, nhịp điệu câu văn dồn dập cùng chuỗi động từ mạnh ('sấm vang chớp giật', 'trúc chẻ tro bay', 'đánh một trận sạch không kình ngạc') tạo hiệu quả gì?",
    "options": [
      "Tạo không khí trầm buồn, yên ả như buổi chiều thu bên bờ sông",
      "Tái hiện khí thế tiến công như vũ bão không thể cản phá của nghĩa quân và sự tan rã thảm hại của quân xâm lược",
      "Giúp người đọc cảm thấy thương hại sâu sắc cho các tướng lĩnh giặc Minh",
      "Chỉ tập trung giới thiệu bản đồ địa lý các con sông phía Bắc"
    ],
    "correctIndex": 1,
    "hint": "Lắng nghe âm vang dồn dập như sóng trào của đoạn văn tổng phản công.",
    "explanation": "Nhịp câu ngắn, dồn dập và hình ảnh kỳ vĩ biến trận chiến lịch sử thành bản anh hùng ca tràn đầy khí phách chiến thắng."
  },
  {
    "id": "L10_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Nghệ thuật hùng biện & Khúc khải hoàn",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự thất bại thảm hại của các danh tướng nhà Minh như Liễu Thăng, Mộc Thạnh, Hoàng Phúc được khắc họa bằng giọng điệu nào?",
    "options": [
      "Giọng điệu ca ngợi tài thao lược tuyệt đỉnh của quân đội nhà Minh",
      "Giọng điệu xót xa, thương tiếc như viết văn tế cho anh hùng dân tộc",
      "Giọng điệu mỉa mai, khinh bỉ, hả hê trước sự kiêu ngạo, hoảng loạn và nhục nhã của kẻ xâm lược",
      "Giọng điệu khách quan khô khan giống bản tin dự báo thời tiết"
    ],
    "correctIndex": 2,
    "hint": "Nhớ hình ảnh 'Đô đốc Thôi Tụ lê gối dâng tờ tạ tội / Thượng thư Hoàng Phúc trói tay để tự xin hàng'.",
    "explanation": "Đối lập giữa oai phong kiêu hãnh của quân ta và bộ dạng thảm hại của địch tô đậm chiến thắng vang dội của chính nghĩa."
  },
  {
    "id": "L10_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Nghệ thuật hùng biện & Khúc khải hoàn",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao ở cuối bài cáo, Nguyễn Trãi lại nhấn mạnh 'Xã tắc từ đây vững bền / Giang sơn từ đây đổi mới' cùng công lao của tổ tiên thần linh?",
    "options": [
      "Khẳng định sự nghiệp độc lập là kết tinh sức mạnh đoàn kết dân tộc, đạo lý uống nước nhớ nguồn và mở ra kỷ nguyên hòa bình lâu dài",
      "Nhằm phủ nhận hoàn toàn sự đóng góp xương máu của nhân dân và nghĩa quân",
      "Thể hiện mong muốn của tác giả được rời bỏ đất nước đi du ngoạn",
      "Kêu gọi toàn dân chuẩn bị tiến hành một cuộc chiến tranh mới ngay lập tức"
    ],
    "correctIndex": 0,
    "hint": "Cảm nhận sự lắng sâu trang nghiêm, thanh thản ở phần kết bản tuyên ngôn.",
    "explanation": "Từ bão táp chiến trận chuyển sang âm điệu khoan thai, trịnh trọng khẳng định tương lai tươi sáng của đất nước độc lập."
  },
  {
    "id": "L10_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Nghệ thuật hùng biện & Khúc khải hoàn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự thay đổi linh hoạt của đại từ 'ta' từ phần đầu đến phần cuối 'Bình Ngô đại cáo' phản ánh điều gì?",
    "options": [
      "Tách rời hoàn toàn vai trò của nhân dân ra khỏi chiến thắng của nhà vua",
      "Chỉ dùng để chỉ riêng bản thân tác giả Nguyễn Trãi",
      "Cho thấy tác giả viết nhầm nhân vật xưng hô do soạn thảo quá vội vàng",
      "Đại từ 'ta' bao quát hài hòa cả dân tộc Đại Việt, nghĩa quân chính nghĩa và vị thủ lĩnh Lê Lợi trong khối thống nhất ý chí – sức mạnh"
    ],
    "correctIndex": 3,
    "hint": "Chú ý 'nước Đại Việt ta', 'ta đây núi Lam Sơn dấy nghĩa', 'quân ta'.",
    "explanation": "Sự thống nhất giữa lãnh tụ, nghĩa quân và cộng đồng dân tộc làm bật lên sức mạnh nhân dân vĩ đại trong cuộc kháng chiến."
  },
  {
    "id": "L10_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Nghệ thuật hùng biện & Khúc khải hoàn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao quyết định tha chết và cấp phương tiện cho bại binh nhà Minh về nước được coi là đỉnh cao của trí tuệ chính trị và lòng nhân đạo?",
    "options": [
      "Vừa dập tắt nguy cơ trả thù dai dẳng giữa hai quốc gia vừa nêu cao phẩm giá văn hiến, yêu chuộng hòa bình của Đại Việt",
      "Nhằm mục đích mua chuộc tù binh ở lại định cư lâu dài tại Đại Việt",
      "Do nghĩa quân Lam Sơn đã cạn kiệt hoàn toàn vũ khí nên buộc phải giảng hòa",
      "Vì nhà vua sợ hãi trước sức mạnh phép thuật của tướng Vương Thông"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lời khẳng định 'Lẽ nào lại để tiếng xấu muôn đời' và khát vọng 'muôn thuở nền thái bình'.",
    "explanation": "Đó là tầm nhìn ngoại giao hòa hiếu bền vững và chiều sâu văn hóa nhân văn tỏa sáng rực rỡ của dân tộc Việt Nam."
  },
  {
    "id": "L10_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Bình Ngô đại cáo: Nghệ thuật hùng biện & Khúc khải hoàn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận xét nào đánh giá trọn vẹn nhất sự kết hợp giữa 'tính chất hùng ca' và 'tính chất chính luận' trong 'Bình Ngô đại cáo'?",
    "options": [
      "Bài cáo chỉ có hình ảnh tưởng tượng bay bổng mà thiếu cơ sở lịch sử",
      "Lý lẽ sắc bén đanh thép như một bản án lịch sử song hành cùng cảm xúc trào dâng, hình ảnh kỳ vĩ và nhịp điệu hào sảng của một bản anh hùng ca",
      "Bài cáo chủ yếu viết bằng ngôn ngữ trào phúng giễu nhại",
      "Bài cáo chỉ có lý lẽ khô khan nên thiếu sức truyền cảm nghệ thuật"
    ],
    "correctIndex": 1,
    "hint": "Đó là lý do tác phẩm được tôn vinh là 'thiên cổ hùng văn'.",
    "explanation": "Chính sự hòa quyện hoàn mỹ giữa trí tuệ chính luận và mỹ cảm sử thi đã đưa 'Bình Ngô đại cáo' lên đỉnh cao văn học dân tộc."
  },
  {
    "id": "L10_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại: Hiền tài là nguyên khí của quốc gia",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài văn bia 'Hiền tài là nguyên khí của quốc gia' được danh thần nào biên soạn vào năm 1484 dưới triều vua Lê Thánh Tông?",
    "options": [
      "Nguyễn Bỉnh Khiêm",
      "Thân Nhân Trung",
      "Trương Hán Siêu",
      "Nguyễn Trãi"
    ],
    "correctIndex": 1,
    "hint": "Ông là Phó đô nguyên soái tao đàn Nhị thập bát tú dưới thời Lê Thánh Tông.",
    "explanation": "Thân Nhân Trung soạn bài ký đề tên tiến sĩ khoa Nhâm Tuất (1442) đặt tại Văn Miếu – Quốc Tử Giám."
  },
  {
    "id": "L10_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại: Hiền tài là nguyên khí của quốc gia",
    "category": "theory",
    "difficulty": "easy",
    "question": "Cụm từ 'nguyên khí' trong luận đề nổi tiếng của Thân Nhân Trung được hiểu là gì?",
    "options": [
      "Vũ khí chiến đấu hiện đại nhất của quân đội triều đình",
      "Lượng khí hậu mát mẻ trong lành ở vùng đồng bằng Bắc Bộ",
      "Nguồn tài nguyên khoáng sản quý giá nằm sâu dưới lòng đất",
      "Khí chất ban đầu, nền tảng sức sống cốt lõi quyết định sự thịnh vượng hay suy vong của một quốc gia"
    ],
    "correctIndex": 3,
    "hint": "'Nguyên khí thịnh thì thế nước mạnh, rồi lên cao; nguyên khí suy thì thế nước yếu, rồi xuống thấp'.",
    "explanation": "Dùng phép ẩn dụ nâng tầm vai trò nhân tài lên ngang với sinh khí tồn vong của đất nước, thể hiện tầm nhìn chiến lược sâu sắc."
  },
  {
    "id": "L10_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại: Hiền tài là nguyên khí của quốc gia",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mục đích trực tiếp của việc triều đình dựng bia khắc tên các vị tiến sĩ tại Văn Miếu – Quốc Tử Giám là gì?",
    "options": [
      "Trang trí khu vườn Văn Miếu cho thêm phần sang trọng vào dịp lễ Tết",
      "Thống kê danh sách nộp thuế hàng năm của các sĩ tử khắp cả nước",
      "Tôn vinh, lưu danh muôn đời những người đỗ đạt để khuyến khích hiền tài ra sức cống hiến và ngăn ngừa kẻ xấu",
      "Ghi lại lịch sử xây dựng các cây cầu đá quanh kinh thành Thăng Long"
    ],
    "correctIndex": 2,
    "hint": "Tác giả khẳng định: không chỉ để 'người ta xem cho biết tên' mà nhằm mục tiêu giáo dục lâu dài.",
    "explanation": "Việc dựng bia vừa ghi nhận công lao nhân tài vừa nhắc nhở kẻ sĩ rèn luyện phẩm hạnh, giữ gìn danh tiết cho bản thân và quốc gia."
  },
  {
    "id": "L10_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại: Hiền tài là nguyên khí của quốc gia",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách lập luận chặt chẽ của Thân Nhân Trung khi mở đầu bài ký đi theo trình tự logic nào?",
    "options": [
      "Đưa ra luận đề khái quát ('Hiền tài là nguyên khí của quốc gia') → chỉ ra mối quan hệ giữa nguyên khí và vận nước → khẳng định trách nhiệm trọng dụng nhân tài của các bậc đế vương thánh minh",
      "Liệt kê ngay ngày sinh tháng đẻ của tất cả các vị tiến sĩ",
      "Bắt đầu bằng việc kể một câu chuyện ngụ ngôn hài hước rồi bỏ lửng",
      "Phê phán gay gắt toàn bộ hệ thống khoa cử phong kiến là vô ích"
    ],
    "correctIndex": 0,
    "hint": "Chú ý nghệ thuật lập luận diễn dịch mạch lạc, thuyết phục.",
    "explanation": "Từng câu văn liên kết nhân quả chặt chẽ, đặt nền tảng lý thuyết không thể bác bỏ cho chủ trương dựng bia tiến sĩ."
  },
  {
    "id": "L10_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại: Hiền tài là nguyên khí của quốc gia",
    "category": "application",
    "difficulty": "medium",
    "question": "Tác giả nhấn mạnh việc khắc tên lên bia đá còn giúp 'kẻ ác lấy đó làm răn' là muốn nhắc nhở điều gì đối với người có tài năng?",
    "options": [
      "Triều đình chỉ chú trọng điểm thi mà không quan tâm đến nhân cách",
      "Kẻ ác hoàn toàn không bao giờ được phép đọc chữ khắc trên bia đá",
      "Tài năng phải đi đôi với đạo đức, trách nhiệm xã hội; nếu kẻ đỗ đạt làm điều xấu thì danh thơm sẽ hóa thành bia miệng muôn đời",
      "Chỉ cần thi đỗ tiến sĩ thì muốn làm gì sai trái cũng đều được tha thứ"
    ],
    "correctIndex": 2,
    "hint": "Hiểu đúng tư tưởng 'vừa vinh danh vừa răn đe' đầy nghiêm khắc của văn bia.",
    "explanation": "Tư tưởng 'chữ Tài liền với chữ Đức' được thể hiện sâu sắc: tên tuổi khắc vào đá là lời cam kết danh dự suốt đời với đất nước."
  },
  {
    "id": "L10_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại: Hiền tài là nguyên khí của quốc gia",
    "category": "application",
    "difficulty": "medium",
    "question": "Giọng điệu chủ đạo xuyên suốt bài văn bia 'Hiền tài là nguyên khí của quốc gia' là gì?",
    "options": [
      "Sôi nổi, bông đùa như lời trò chuyện thường ngày nơi quán nước",
      "Mỉa mai, trào phúng, cười cợt những người đi thi khoa cử",
      "Ủ rũ, bi lụy, tuyệt vọng trước sự suy tàn của văn hóa",
      "Trang trọng, đĩnh đạc, sâu sắc và mang tầm vóc triết lý giáo dục quốc gia"
    ],
    "correctIndex": 3,
    "hint": "Phù hợp với vị thế một văn bản khắc trên bia đá trường tồn tại Quốc Tử Giám.",
    "explanation": "Ngôn từ chuẩn mực, khúc chiết, trang nghiêm tạo uy tín vững bền cho tư tưởng trọng hiền của dân tộc."
  },
  {
    "id": "L10_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại: Hiền tài là nguyên khí của quốc gia",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao Thân Nhân Trung khẳng định nếu chỉ dựng bia để 'hưởng vinh hoa trước mắt' hay 'mua danh chuộc lợi' thì chưa đủ tầm của bậc thánh minh?",
    "options": [
      "Vì triều đình không muốn cho phép các tiến sĩ được làm quan lớn",
      "Vì người xưa không thích lưu giữ bất cứ ghi chép nào về quá khứ",
      "Vì mục tiêu cao nhất của việc tôn vinh nhân tài là bồi đắp động lực tinh thần lâu dài cho sự phát triển bền vững của cả đất nước",
      "Vì bia đá rất đắt tiền nên chỉ nên dùng để chép các bản đồ quân sự"
    ],
    "correctIndex": 2,
    "hint": "Nhớ lời tự vấn mở rộng ý nghĩa thiêng liêng của việc dựng bia.",
    "explanation": "Tầm nhìn của Thân Nhân Trung vượt ra ngoài lợi ích nhất thời để hướng tới bồi dưỡng văn hiến và nguyên khí cho hậu thế."
  },
  {
    "id": "L10_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại: Hiền tài là nguyên khí của quốc gia",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Bài học thời sự sâu sắc nhất từ tư tưởng 'Hiền tài là nguyên khí của quốc gia' đối với Việt Nam trong kỷ nguyên tri thức hôm nay là gì?",
    "options": [
      "Nên xây dựng lại hàng nghìn tấm bia đá tại mọi ngã tư đường phố",
      "Muốn đất nước hùng cường, phát triển bền vững phải coi trọng giáo dục, phát hiện, đào tạo, trọng dụng và đãi ngộ xứng đáng người tài có đức",
      "Chỉ cần tuyển dụng nhân tài trong một ngành nghề duy nhất là đủ",
      "Tài năng cá nhân chỉ phát triển tốt nhất khi không gắn với lợi ích cộng đồng"
    ],
    "correctIndex": 1,
    "hint": "Liên hệ quan điểm 'Giáo dục là quốc sách hàng đầu' hiện đại.",
    "explanation": "Hơn 5 thế kỷ trôi qua, chân lý 'hiền tài là nguyên khí' vẫn nguyên giá trị định hướng cho sự nghiệp xây dựng và phát triển đất nước."
  },
  {
    "id": "L10_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại: Hiền tài là nguyên khí của quốc gia",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong bài văn bia, phép đối và cấu trúc lặp cú pháp ('nguyên khí thịnh thì..., nguyên khí suy thì...') có tác dụng nghệ thuật gì?",
    "options": [
      "Gây cảm giác khó hiểu, rối rắm cho người đọc hiện đại",
      "Che giấu sự thiếu hụt dẫn chứng lịch sử trong văn bản",
      "Tạo thế lập luận cân xứng, dễ nhớ, khắc sâu quy luật nhân quả tất yếu giữa việc quý trọng nhân tài với sự thịnh suy đất nước",
      "Làm kéo dài số lượng chữ để kín mặt tấm bia đá"
    ],
    "correctIndex": 2,
    "hint": "Đặc trưng thi pháp văn nghị luận cổ điển phương Đông.",
    "explanation": "Nhịp điệu đối xứng dứt khoát làm tăng sức nặng chân lý và âm hưởng hùng biện trang trọng."
  },
  {
    "id": "L10_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại: Hiền tài là nguyên khí của quốc gia",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm gặp gỡ tư tưởng giữa Nguyễn Trãi ('Bình Ngô đại cáo') và Thân Nhân Trung ('Hiền tài là nguyên khí của quốc gia') là gì?",
    "options": [
      "Đều bác bỏ hoàn toàn tầm quan trọng của lịch sử và giáo dục truyền thống",
      "Đều khẳng định vai trò quyết định của nhân tài và hào kiệt đối với vận mệnh, nền văn hiến trường tồn của quốc gia dân tộc",
      "Đều phản đối việc mở rộng các kỳ thi tuyển chọn nhân tài cho đất nước",
      "Đều chỉ tập trung miêu tả cảnh sắc thiên nhiên bốn mùa vùng núi phía Bắc"
    ],
    "correctIndex": 1,
    "hint": "Nhớ câu 'Tuy mạnh yếu từng lúc khác nhau / Song hào kiệt đời nào cũng có' của Nguyễn Trãi.",
    "explanation": "Cả hai bậc đại danh thần đều mang ý thức tự hào sâu sắc về nguồn lực trí tuệ và truyền thống văn hiến Đại Việt."
  },
  {
    "id": "L10_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phú sông Bạch Đằng (Trương Hán Siêu) & Hào khí Đông A",
    "category": "theory",
    "difficulty": "easy",
    "question": "'Phú sông Bạch Đằng' (Bạch Đằng giang phú) là sáng tác đỉnh cao của danh sĩ nào thời nhà Trần?",
    "options": [
      "Thân Nhân Trung",
      "Trương Hán Siêu",
      "Nguyễn Bỉnh Khiêm",
      "Nguyễn Trãi"
    ],
    "correctIndex": 1,
    "hint": "Ông sống dưới bốn đời vua Trần và từng được Nguyễn Trãi nhắc tới trong 'Dục Thúy sơn'.",
    "explanation": "Trương Hán Siêu sáng tác bài phú bất hủ này khoảng 50 năm sau chiến thắng Bạch Đằng năm 1288."
  },
  {
    "id": "L10_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phú sông Bạch Đằng (Trương Hán Siêu) & Hào khí Đông A",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc điểm nổi bật về hình thức của thể 'phú cổ thể' (như 'Phú sông Bạch Đằng') là gì?",
    "options": [
      "Kết hợp linh hoạt giữa vần, nhịp, văn biền ngẫu xen câu văn xuôi và thường có hình thức đối đáp giữa 'chủ' và 'khách'",
      "Bắt buộc chỉ gồm đúng tám câu bảy chữ có luật bằng trắc nghiêm ngặt",
      "Là truyện cười ngắn không hề có bất kỳ yếu tố trữ tình hay nhịp điệu nào",
      "Chỉ có duy nhất ba dòng với tổng cộng 17 âm tiết"
    ],
    "correctIndex": 0,
    "hint": "Chú ý sự đối thoại giữa nhân vật 'khách' (hóa thân tác giả) và 'các bô lão'.",
    "explanation": "Thể phú rất giàu khả năng miêu tả phóng khoáng, hùng tráng và bày tỏ cảm xúc – triết lý sâu sắc trước lịch sử."
  },
  {
    "id": "L10_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phú sông Bạch Đằng (Trương Hán Siêu) & Hào khí Đông A",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân vật 'khách' trong đoạn đầu 'Phú sông Bạch Đằng' đi vãn cảnh sông Bạch Đằng với tâm thế như thế nào?",
    "options": [
      "Tâm hồn phóng khoáng, yêu thiên nhiên, thích du ngoạn đó đây nhưng lắng sâu nỗi hoài niệm lịch sử anh hùng",
      "Tâm trạng sợ hãi tột độ khi lạc đường giữa dòng sông dữ",
      "Ý định trốn chạy khỏi kinh đô vì phạm lỗi với triều đình",
      "Mục đích đi buôn bán tơ lụa giữa các cảng biển phương Nam"
    ],
    "correctIndex": 0,
    "hint": "Nhớ hình ảnh 'Giương buồm giong gió chơi vơi / Lướt bể chơi trăng mải miết'.",
    "explanation": "Nhân vật 'khách' đại diện cho cái tôi hào hoa, yêu nước và nặng lòng với quá khứ hào hùng của nhà văn thời Trần."
  },
  {
    "id": "L10_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phú sông Bạch Đằng (Trương Hán Siêu) & Hào khí Đông A",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đứng trước dòng sông Bạch Đằng hiện tại (khi chiến tranh đã qua nửa thế kỷ), cảnh sắc thiên nhiên gợi lên trong lòng 'khách' cảm xúc kép nào?",
    "options": [
      "Hoàn toàn vui vẻ phấn khởi vì thấy nhiều tàu buôn qua lại nhộn nhịp",
      "Vừa tự hào trước vẻ đẹp tráng lệ, hùng vĩ của sông núi vừa bâng khuâng buồn thương khi dấu vết oai hùng xưa dần phai mờ",
      "Thờ ơ lạnh nhạt không có bất kỳ liên tưởng nào đến lịch sử",
      "Cảm thấy chán nản trước sự nhỏ bé, tù túng của con sông quê hương"
    ],
    "correctIndex": 1,
    "hint": "Nhớ câu 'Thương nỗi anh hùng đâu vắng tá / Tiếc thay dấu vết luống còn lưu'.",
    "explanation": "Sự giao hòa giữa vẻ đẹp hùng tráng của non sông và nỗi tiếc nhớ thế hệ anh hùng tạo nên âm hưởng sâu lắng, da diết."
  },
  {
    "id": "L10_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phú sông Bạch Đằng (Trương Hán Siêu) & Hào khí Đông A",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong lời kể của các bô lão, trận đại thắng Bạch Đằng năm 1288 trước quân Nguyên được tái hiện mang tầm vóc và sắc thái như thế nào?",
    "options": [
      "Thể hiện sự thương xót quá mức dành cho đội thủy quân xâm lược",
      "Kỳ vĩ, hoành tráng mang tầm vóc vũ trụ ('Ánh nhật nguyệt chừ phải mờ / Bầu trời đất chừ sắp đổi'), ngợi ca trí tuệ mưu lược và khí thế áp đảo của quân dân nhà Trần",
      "Miêu tả nhẹ nhàng, chậm rãi như một buổi tập chèo thuyền thể thao",
      "Nhấn mạnh rằng quân ta chỉ thắng nhờ một cơn bão bất ngờ mà không cần chiến thuật"
    ],
    "correctIndex": 1,
    "hint": "Chú ý nghệ thuật phóng đại và nhịp điệu dồn dập khi miêu tả giây phút giao tranh.",
    "explanation": "Bút pháp sử thi hào sảng đã dựng lại trọn vẹn hào khí Đông A lừng lẫy và sức mạnh chiến thắng kẻ thù hung bạo nhất thế giới."
  },
  {
    "id": "L10_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phú sông Bạch Đằng (Trương Hán Siêu) & Hào khí Đông A",
    "category": "application",
    "difficulty": "medium",
    "question": "Ý nghĩa triết lý sâu sắc nhất được các bô lão đúc kết ở phần lời bình về nguyên nhân chiến thắng là gì?",
    "options": [
      "Số phận mỗi quốc gia do các vì sao trên trời định đoạt sẵn từ trước",
      "Chỉ cần dựa hoàn toàn vào sông sâu, bãi cọc mà không cần người chỉ huy",
      "Địa thế sông núi hiểm yếu chỉ là một phần; yếu tố quyết định thắng lợi chính là đức lớn, trí tuệ và sức mạnh đoàn kết của con người (nhân tài)",
      "Chiến thắng đến từ việc sở hữu nhiều vàng bạc mua chuộc quân địch"
    ],
    "correctIndex": 2,
    "hint": "Nhớ câu bất hủ: 'Bởi đâu đất hiểm / Cốt mình đức cao'.",
    "explanation": "Lời khẳng định 'cốt mình đức cao' nâng cao tư tưởng nhân văn: con người chính nghĩa mới là chủ nhân thực sự của lịch sử."
  },
  {
    "id": "L10_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phú sông Bạch Đằng (Trương Hán Siêu) & Hào khí Đông A",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình tượng 'các bô lão' trong bài phú có vai trò nghệ thuật gì?",
    "options": [
      "Là kẻ thù cải trang nhằm lừa nhân vật 'khách' đi vào chỗ hiểm",
      "Là những vị quan triều đình xuống sông kiểm tra số lượng tàu thuyền",
      "Là nhân vật hài hước dùng để pha trò làm dịu bớt không khí nghiêm trang",
      "Là người dân bản địa vừa đại diện cho chứng nhân lịch sử sống động vừa cất lên tiếng nói trí tuệ, niềm tự hào của cả cộng đồng nhân dân"
    ],
    "correctIndex": 3,
    "hint": "Gợi nhớ hội nghị Diên Hồng, nơi các bô lão biểu thị ý chí đồng lòng của toàn dân.",
    "explanation": "Việc trao lời kể và lời bình lịch sử cho các bô lão thể hiện tư tưởng trọng dân và tính khách quan, uy nghiêm của ký ức dân tộc."
  },
  {
    "id": "L10_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phú sông Bạch Đằng (Trương Hán Siêu) & Hào khí Đông A",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự tương phản giữa 'cái bất biến của thiên nhiên' (sông chảy nghìn thu) và 'cái hữu hạn của đời người' trong 'Phú sông Bạch Đằng' dẫn đến kết luận tích cực nào?",
    "options": [
      "Dù năm tháng trôi qua, công nghiệp và nhân cách sáng ngời của bậc anh hùng chân chính vẫn bất tử cùng non sông đất nước",
      "Con người quá nhỏ bé nên mọi nỗ lực chiến đấu giữ nước đều trở nên vô nghĩa",
      "Quá khứ chiến thắng không cần phải nhắc lại cho thế hệ sau",
      "Chỉ có những vị vua giàu có mới được lịch sử ghi chép lại tên tuổi"
    ],
    "correctIndex": 0,
    "hint": "Đọc lại lời ca của các bô lão và 'khách': 'Giặc tan muôn thuở thanh bình / Bởi đâu đất hiểm cốt mình đức cao'.",
    "explanation": "Trương Hán Siêu vượt thoát khỏi nỗi buồn hư vô thường thấy của thơ hoài cổ để khẳng định sự trường tồn của chính nghĩa và danh dự dân tộc."
  },
  {
    "id": "L10_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phú sông Bạch Đằng (Trương Hán Siêu) & Hào khí Đông A",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao hai bài ca đối đáp cuối 'Phú sông Bạch Đằng' lại chuyển từ nhịp văn xuôi – biền ngẫu sang nhịp thơ ngắn gọn, lắng đọng?",
    "options": [
      "Để cảm xúc tự hào và triết lý nhân sinh kết tinh thành giai điệu trầm hùng, ngân vang sâu lắng trong lòng người đọc",
      "Vì tác giả không còn đủ giấy mực để viết thêm câu văn dài",
      "Do quy định của nhà in yêu cầu bắt buộc mọi văn bản phải có thơ lục bát ở cuối",
      "Để biến tác phẩm thành một bài đồng dao thiếu nhi vui nhộn"
    ],
    "correctIndex": 0,
    "hint": "Cảm nhận dư âm vang vọng của khúc hát tiễn biệt trên mặt sông Bạch Đằng.",
    "explanation": "Sự chuyển đổi hình thức âm điệu ở đoạn kết giúp cảm xúc thăng hoa và đọng lại bền lâu sau khi khép lại bức tranh lịch sử."
  },
  {
    "id": "L10_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Phú sông Bạch Đằng (Trương Hán Siêu) & Hào khí Đông A",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm gặp gỡ về tư tưởng giữ nước giữa 'Phú sông Bạch Đằng' (Trương Hán Siêu) và 'Bình Ngô đại cáo' (Nguyễn Trãi) là gì?",
    "options": [
      "Đều ca ngợi lòng yêu nước, trí tuệ chiến lược, sức mạnh đoàn kết nhân dân và khẳng định chân lý: kẻ xâm lược bạo tàn tất yếu sụp đổ trước chính nghĩa",
      "Đều viết bằng chữ Quốc ngữ theo thể thơ tự do hiện đại",
      "Đều chỉ đề cao vai trò phép thuật siêu nhiên trong chiến tranh",
      "Đều chủ trương đầu hàng khi đối mặt với đội quân có quân số đông hơn"
    ],
    "correctIndex": 0,
    "hint": "Hai kiệt tác nối tiếp mạch truyền thống hào khí dân tộc từ thời Trần đến thời Lê.",
    "explanation": "Sự kế thừa tư tưởng 'lấy nhân nghĩa, người hiền làm gốc' tạo nên dòng chảy bất tận của văn học yêu nước Việt Nam."
  },
  {
    "id": "L10_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận hiện đại: Yêu và đồng cảm & Chữ bầu lên nhà thơ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong văn bản nghị luận, ba yếu tố cốt lõi cấu thành sức thuyết phục chặt chẽ của một bài viết là gì?",
    "options": [
      "Lời thoại đối đáp, chỉ dẫn sân khấu, tiếng đế",
      "Màu sắc hình ảnh, vần chân, nhịp thơ",
      "Luận điểm (quan điểm chính), lí lẽ (phân tích giải thích) và bằng chứng (dẫn chứng xác thực)",
      "Cốt truyện hư cấu, yếu tố kỳ ảo, kết thúc có hậu"
    ],
    "correctIndex": 2,
    "hint": "Luận điểm trả lời 'tôi khẳng định điều gì', lí lẽ trả lời 'vì sao', bằng chứng trả lời 'dẫn ra cái gì'.",
    "explanation": "Ba trụ cột luận điểm – lí lẽ – bằng chứng liên kết chặt chẽ làm nên tính thuyết phục khoa học của văn bản nghị luận."
  },
  {
    "id": "L10_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận hiện đại: Yêu và đồng cảm & Chữ bầu lên nhà thơ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong bài viết 'Yêu và đồng cảm', tác giả Phong Tử Khải cho rằng phẩm chất quý giá nhất của người nghệ sĩ (và cũng là điều làm nên sự đồng cảm sâu sắc) là gì?",
    "options": [
      "Tấm lòng rộng mở, chân thành, biết yêu thương và cảm thông với mọi sự vật, kể cả những điều nhỏ bé như tâm hồn trẻ thơ",
      "Khả năng tính toán chính xác giá bán của từng bức tranh nghệ thuật",
      "Kỹ thuật sao chép máy móc mọi đồ vật giống hệt ảnh chụp",
      "Thái độ lạnh lùng, kiêu ngạo, đứng tách biệt hoàn toàn khỏi thế giới"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lời ông ca ngợi 'tâm hồn trẻ thơ' và sự giao cảm giữa họa sĩ với vạn vật.",
    "explanation": "Phong Tử Khải đề cao khả năng 'đồng cảm' — vượt khỏi cách nhìn vụ lợi thông thường để rung động trước vẻ đẹp và số phận muôn loài."
  },
  {
    "id": "L10_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận hiện đại: Yêu và đồng cảm & Chữ bầu lên nhà thơ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhan đề độc đáo 'Chữ bầu lên nhà thơ' của nhà thơ Lê Đạt hàm chứa tư tưởng nghệ thuật cốt lõi nào?",
    "options": [
      "Tài năng và vị thế thực sự của nhà thơ được khẳng định qua sự lao động ngôn từ nghiêm túc, sáng tạo và sức sống của từng câu chữ",
      "Ý nghĩa câu chữ không hề quan trọng bằng vẻ ngoài của người cầm bút",
      "Nhà thơ chỉ trở nên nổi tiếng nhờ tham gia bầu cử các chức vụ hành chính",
      "Bất kỳ ai gõ thật nhiều chữ trên máy tính đều tự động trở thành thi sĩ lớn"
    ],
    "correctIndex": 0,
    "hint": "Lê Đạt tự nhận mình là 'phu chữ' (người lao động nhọc nhằn nhưng kiêu hãnh với ngôn từ).",
    "explanation": "Nhan đề ẩn dụ sâu sắc nhấn mạnh chính chất lượng thẩm mỹ, độ chín sáng tạo của ngôn từ mới làm nên chân giá trị người nghệ sĩ."
  },
  {
    "id": "L10_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận hiện đại: Yêu và đồng cảm & Chữ bầu lên nhà thơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi Phong Tử Khải dẫn chứng cách trẻ em đối xử với cây cỏ, thú bông, đồ chơi như những sinh linh có cảm xúc, bằng chứng ấy có tác dụng gì cho luận điểm?",
    "options": [
      "Minh họa sinh động cho lối nhìn đầy đồng cảm, vô tư, không vụ lợi – cội nguồn nuôi dưỡng sáng tạo nghệ thuật đích thực",
      "Phê phán các nghệ sĩ lớn tuổi vì họ thường hay quên tuổi thơ",
      "Chứng minh trẻ em chưa có kiến thức khoa học phân biệt vật vô tri và sinh vật sống",
      "Khuyên phụ huynh không nên mua đồ chơi cho con cái"
    ],
    "correctIndex": 0,
    "hint": "Trẻ em khác người lớn thực dụng ở chỗ chúng biết yêu bằng trái tim rộng mở.",
    "explanation": "Bằng chứng gần gũi, thú vị giúp khái niệm triết học nghệ thuật trừu tượng trở nên ấm áp, dễ hiểu và giàu sức thuyết phục."
  },
  {
    "id": "L10_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận hiện đại: Yêu và đồng cảm & Chữ bầu lên nhà thơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong 'Yêu và đồng cảm', sự khác biệt giữa cách nhìn thế giới của 'người vụ lợi thực dụng' và 'người nghệ sĩ giàu đồng cảm' là:",
    "options": [
      "Người vụ lợi luôn vẽ tranh đẹp hơn người nghệ sĩ chân chính",
      "Người vụ lợi chỉ quan tâm giá trị sử dụng, lợi ích vật chất; người nghệ sĩ rung động trước vẻ đẹp bản thể, đời sống tinh thần và số phận sự vật",
      "Người nghệ sĩ không bao giờ cần ăn uống hay làm việc kiếm sống",
      "Cả hai cách nhìn đều hoàn toàn giống nhau trước một bông hoa"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ cùng nhìn một cây cổ thụ: người thợ mộc nghĩ đến khối gỗ đóng bàn, họa sĩ nghĩ đến sức sống và bóng mát.",
    "explanation": "Góc nhìn thẩm mỹ vượt lên trên toan tính lợi ích nhỏ hẹp giúp con người sống nhân ái và phong phú tâm hồn hơn."
  },
  {
    "id": "L10_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận hiện đại: Yêu và đồng cảm & Chữ bầu lên nhà thơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao Lê Đạt phản đối quan niệm cho rằng làm thơ chỉ cần chờ 'cảm hứng ngẫu nhiên' mà không cần rèn luyện chữ nghĩa?",
    "options": [
      "Vì cảm hứng luôn làm cho bài thơ trở nên khó đọc hơn",
      "Vì nhà thơ hiện đại không bao giờ có cảm xúc khi sáng tác",
      "Vì thơ ca là kết quả của cả tài năng thiên bẩm lẫn lao động nghệ thuật công phu, biết gọt giũa, chọn lọc 'một chữ đắt giá'",
      "Vì viết thơ là một công việc cơ khí hoàn toàn theo khuôn mẫu sẵn"
    ],
    "correctIndex": 2,
    "hint": "Câu nói nổi tiếng của Lê Đạt: 'Mỗi công dân đều có một dạng vân tay / Mỗi nhà thơ thứ thiệt đều có một dạng vân chữ'.",
    "explanation": "Phong cách độc đáo ('vân chữ') đòi hỏi sự nghiền ngẫm, tôn trọng tiếng Việt và ý thức đổi mới không ngừng."
  },
  {
    "id": "L10_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận hiện đại: Yêu và đồng cảm & Chữ bầu lên nhà thơ",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đánh giá tính thuyết phục của một văn bản nghị luận xã hội hoặc nghị luận văn học, tiêu chí nào quan trọng nhất đối với hệ thống bằng chứng?",
    "options": [
      "Bằng chứng phải chính xác, tiêu biểu, đa dạng và gắn bó trực tiếp với luận điểm cần chứng minh",
      "Chỉ cần lấy các tin đồn trên mạng xã hội chưa được kiểm chứng",
      "Lặp lại duy nhất một câu ca dao giống nhau trong mọi đoạn văn",
      "Bằng chứng càng dài dòng, lan man, xa rời chủ đề càng tốt"
    ],
    "correctIndex": 0,
    "hint": "Bằng chứng sai hoặc không liên quan sẽ làm sụp đổ toàn bộ lập luận.",
    "explanation": "Lí lẽ sắc bén phải đứng trên nền tảng bằng chứng chuẩn xác, thuyết phục và được phân tích sâu."
  },
  {
    "id": "L10_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận hiện đại: Yêu và đồng cảm & Chữ bầu lên nhà thơ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu nói ẩn dụ của Lê Đạt về 'vân chữ' ('Mỗi nhà thơ thứ thiệt đều có một dạng vân chữ không trộn lẫn') khẳng định quy luật sáng tạo nào của văn học?",
    "options": [
      "Chỉ cần đổi kiểu chữ in trên máy tính là tạo ra phong cách nghệ thuật",
      "Nghệ thuật chân chính đòi hỏi bản sắc cá nhân độc đáo, sáng tạo ngôn từ riêng biệt chứ không lặp lại người khác",
      "Các nhà thơ bắt buộc phải in dấu tay lên trang bìa sách trước khi xuất bản",
      "Ngôn ngữ thơ ca không được phép sử dụng bất kỳ từ tiếng Việt thông thường nào"
    ],
    "correctIndex": 1,
    "hint": "Vân tay là dấu hiệu nhận diện riêng của từng cá nhân; 'vân chữ' cũng vậy.",
    "explanation": "Nhà thơ thực thụ là người khai phá những khả năng biểu đạt mới mẻ, mang dấu ấn tư duy và tâm hồn không thể thay thế."
  },
  {
    "id": "L10_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận hiện đại: Yêu và đồng cảm & Chữ bầu lên nhà thơ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm gặp gỡ sâu sắc giữa hai bài nghị luận nghệ thuật 'Yêu và đồng cảm' (Phong Tử Khải) và 'Chữ bầu lên nhà thơ' (Lê Đạt) là gì?",
    "options": [
      "Đều tôn vinh phẩm chất lao động tinh thần nghiêm túc, chân thành: một bên nhấn mạnh chiều sâu trái tim đồng cảm, một bên nhấn mạnh chiều sâu sáng tạo ngôn từ",
      "Đều cho rằng nghệ thuật chỉ là trò tiêu khiển dễ dãi không cần nỗ lực",
      "Đều khuyến khích người nghệ sĩ bắt chước y hệt các tác phẩm nước ngoài",
      "Đều sử dụng thể loại kịch bản sân khấu chèo để trình bày quan điểm"
    ],
    "correctIndex": 0,
    "hint": "Kết hợp 'cái tình chân thành' và 'tài năng gọt giũa chữ nghĩa' tạo nên tác phẩm lớn.",
    "explanation": "Hai góc nhìn bổ trợ hoàn hảo cho nhau: trái tim rộng mở là gốc cảm xúc, lao động ngôn từ là sức sống nghệ thuật."
  },
  {
    "id": "L10_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận hiện đại: Yêu và đồng cảm & Chữ bầu lên nhà thơ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một bài nghị luận giàu sức thuyết phục thường kết hợp 'yếu tố biểu cảm' (thái độ, cảm xúc chân thành) vào lập luận lý trí nhằm mục đích gì?",
    "options": [
      "Thay thế hoàn toàn nhu cầu đưa ra lí lẽ và bằng chứng khách quan",
      "Tạo sự đồng điệu, chạm tới trái tim người đọc, khiến luận điểm vừa sáng rõ về lý trí vừa lay động về tình cảm",
      "Làm người đọc phân tâm quên mất luận đề chính của bài viết",
      "Biến bài văn nghị luận thành một bài thơ thất ngôn bát cú"
    ],
    "correctIndex": 1,
    "hint": "Nghị luận hay không chỉ thuyết phục bộ óc mà còn rung động tâm hồn.",
    "explanation": "Sự hài hòa giữa tư duy logic sắc bén và nhiệt huyết chân thành tạo nên sức sống lâu bền cho các áng văn nghị luận xuất sắc."
  },
  {
    "id": "L10_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin hiện đại & Phương tiện phi ngôn ngữ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mục đích cốt lõi của 'văn bản thông tin' (bản tin, bài viết khoa học phổ thông, báo cáo, tờ rơi văn hóa...) là gì?",
    "options": [
      "Gây tiếng cười châm biếm bằng lối nói ngược hài hước",
      "Bộc lộ tâm trạng buồn nhớ thầm kín thông qua vần điệu thơ ca",
      "Cung cấp thông tin khách quan, chính xác, hữu ích về sự kiện, hiện tượng, tri thức đời sống và văn hóa",
      "Xây dựng cốt truyện hư cấu với nhân vật siêu nhiên kỳ ảo"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt rõ chức năng thông tin – tri thức với chức năng biểu cảm nghệ thuật.",
    "explanation": "Văn bản thông tin đặt tính xác thực, khách quan và khả năng tiếp nhận rõ ràng làm tiêu chuẩn hàng đầu."
  },
  {
    "id": "L10_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin hiện đại & Phương tiện phi ngôn ngữ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phần văn bản ngắn gọn, thường in đậm nằm ngay dưới nhan đề bài báo/bài thông tin (gọi là sa-pô / sapo) có chức năng gì?",
    "options": [
      "Ghi địa chỉ in ấn và giá bán của tờ báo đó",
      "Tóm lược thông tin trọng tâm nhất, gây sự chú ý và dẫn dắt người đọc bước vào nội dung chi tiết",
      "Tự giới thiệu tiểu sử gia đình của người phóng viên",
      "Thay thế hoàn toàn danh mục tài liệu tham khảo cuối bài"
    ],
    "correctIndex": 1,
    "hint": "Người đọc bận rộn thường đọc nhan đề và sa-pô trước khi quyết định đọc tiếp.",
    "explanation": "Sa-pô định hướng nhanh chủ đề, góc nhìn và điểm mới nổi bật của toàn bài thông tin."
  },
  {
    "id": "L10_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin hiện đại & Phương tiện phi ngôn ngữ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Văn bản 'đa phương thức' là loại văn bản kết hợp linh hoạt giữa ngôn ngữ viết với yếu tố nào?",
    "options": [
      "Những câu thơ lục bát truyền miệng không được phép viết ra giấy",
      "Chỉ duy nhất những dòng chữ in hoa xếp liên tiếp không dấu câu",
      "Các ký hiệu bí mật chỉ riêng tác giả mới có thể giải mã",
      "Các phương tiện phi ngôn ngữ như hình ảnh minh họa, sơ đồ, bảng biểu, biểu đồ, bản đồ, infographic"
    ],
    "correctIndex": 3,
    "hint": "'Đa phương thức' nghĩa là truyền tải thông tin qua nhiều kênh (chữ viết, hình ảnh, số liệu...).",
    "explanation": "Phương tiện phi ngôn ngữ giúp trực quan hóa dữ liệu phức tạp, tăng tốc độ nắm bắt và độ sinh động của thông tin."
  },
  {
    "id": "L10_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin hiện đại & Phương tiện phi ngôn ngữ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong một văn bản thông tin về môi trường như 'Phục hồi tầng ozone: Thành công hiếm hoi của nỗ lực toàn cầu', việc trình bày số liệu khoa học và mốc năm tháng cụ thể nhằm mục đích gì?",
    "options": [
      "Thể hiện cảm xúc chủ quan không có căn cứ của người viết",
      "Kéo dài độ dài bài viết để đủ số trang quy định",
      "Tăng cường tính chính xác, khách quan và sức thuyết phục không thể chối cãi cho những nhận định về kết quả bảo vệ môi trường",
      "Làm cho văn bản trở nên khó đọc và gây hoang mang cho học sinh"
    ],
    "correctIndex": 2,
    "hint": "Khác với văn nghệ thuật, số liệu thực chứng là xương sống của văn bản khoa học – thông tin.",
    "explanation": "Dữ liệu kiểm chứng được giúp người đọc phân biệt rõ giữa sự kiện khoa học khách quan và lời phỏng đoán cảm tính."
  },
  {
    "id": "L10_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin hiện đại & Phương tiện phi ngôn ngữ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài viết giới thiệu di sản văn hóa (như Tranh Đông Hồ, Lễ hội truyền thống, Nghệ thuật gốm...), cách triển khai theo trình tự 'không gian' hoặc 'thời gian' giúp ích gì cho người đọc?",
    "options": [
      "Loại bỏ hoàn toàn nhu cầu sử dụng tiêu đề phụ (đề mục nhỏ)",
      "Khiến người đọc không thể phân biệt đâu là phần mở đầu hay kết thúc",
      "Tạo sự hồi hộp kịch tính giống một bộ phim trinh thám hình sự",
      "Giúp thông tin được hệ thống mạch lạc, logic, dễ theo dõi lịch sử hình thành hoặc quy trình thực hiện"
    ],
    "correctIndex": 3,
    "hint": "Trình tự thời gian (từ xưa đến nay) và trình tự quy trình (bước 1 → bước 2) rất phổ biến.",
    "explanation": "Tổ chức thông tin khoa học theo đề mục và trật tự rõ ràng giúp tối ưu hóa khả năng tiếp thu và ghi nhớ."
  },
  {
    "id": "L10_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin hiện đại & Phương tiện phi ngôn ngữ",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đánh giá độ tin cậy của một văn bản thông tin tìm được trên Internet, thao tác kiểm tra quan trọng nhất là gì?",
    "options": [
      "Tin ngay lập tức nếu bài viết có nhiều màu sắc rực rỡ và giật tít gây sốc",
      "Chỉ cần dựa vào số lượng lượt thích và bình luận cảm tính bên dưới",
      "Chỉ đọc duy nhất một dòng tiêu đề rồi chia sẻ cho tất cả bạn bè",
      "Kiểm chứng nguồn phát hành (cơ quan uy tín, tác giả chuyên môn), ngày đăng, tài liệu trích dẫn và đối chiếu chéo với nguồn đáng tin cậy khác"
    ],
    "correctIndex": 3,
    "hint": "Cảnh giác với tin giả (fake news) và tiêu đề câu tương tác.",
    "explanation": "Kỹ năng đọc hiểu thông tin số đòi hỏi tư duy phản biện tỉnh táo, luôn truy nguyên xuất xứ dữ liệu."
  },
  {
    "id": "L10_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin hiện đại & Phương tiện phi ngôn ngữ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong một văn bản giới thiệu di tích lịch sử, phần 'chú thích ảnh' đặt ngay dưới mỗi bức hình có chức năng gì?",
    "options": [
      "Giải thích ngắn gọn nội dung bức ảnh, địa điểm/thời điểm chụp và gắn kết kênh hình với mạch thông tin kênh chữ",
      "Trang trí cho trang báo bớt khoảng trắng mà không mang ý nghĩa nào",
      "Lặp lại nguyên văn cả một đoạn văn dài từ đầu bài viết",
      "Cảnh báo người đọc không nên nhìn quá lâu vào hình ảnh"
    ],
    "correctIndex": 0,
    "hint": "Chú thích ảnh làm cho hình ảnh thực sự 'biết nói' và mang giá trị tư liệu.",
    "explanation": "Chú thích chuẩn xác bảo đảm tính minh bạch và hỗ trợ người đọc đối chiếu trực quan ngay khi đọc."
  },
  {
    "id": "L10_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin hiện đại & Phương tiện phi ngôn ngữ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm khác biệt cốt lõi giữa việc 'đọc biểu đồ/sơ đồ' với việc chỉ đọc lời văn xuôi thuần túy trong văn bản thông tin là gì?",
    "options": [
      "Biểu đồ/sơ đồ giúp nhận diện tức thì xu hướng tăng giảm, tỷ lệ tương quan và cấu trúc tổng thể của dữ liệu phức tạp",
      "Biểu đồ khiến văn bản mất đi tính khoa học và khách quan",
      "Biểu đồ chỉ mang tính trang trí mỹ thuật chứ không chứa dữ kiện thực",
      "Biểu đồ luôn thay thế hoàn toàn nhu cầu phân tích nguyên nhân sâu xa bằng lời"
    ],
    "correctIndex": 0,
    "hint": "Hãy nhớ câu 'Một bức tranh/biểu đồ đáng giá hơn nghìn từ thống kê rời rạc'.",
    "explanation": "Kênh chữ và kênh đồ họa bổ trợ cho nhau: biểu đồ cho cái nhìn toàn cảnh nhanh, lời văn phân tích nguyên nhân và ý nghĩa sâu xa."
  },
  {
    "id": "L10_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin hiện đại & Phương tiện phi ngôn ngữ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi một văn bản thông tin lồng ghép một số yếu tố miêu tả hoặc kể chuyện nhẹ nhàng ở đoạn mở đầu, mục đích nghệ thuật của người viết là gì?",
    "options": [
      "Giấu kín mục đích thật sự khiến người đọc không hiểu bài viết nói gì",
      "Biến văn bản thông tin thành một tác phẩm thần thoại suy nguyên",
      "Thu hút hứng thú, khơi gợi cảm xúc gần gũi để dẫn dắt người đọc tự nhiên vào vấn đề khoa học – xã hội vốn khô khan",
      "Làm mất đi tính chính xác khoa học của các số liệu ở phần sau"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ về cách báo chí hiện đại viết bài phổ biến khoa học sinh động, hấp dẫn.",
    "explanation": "Lồng ghép yếu tố tự sự – miêu tả có kiểm soát làm mềm văn bản thông tin mà vẫn giữ vững chuẩn mực xác thực."
  },
  {
    "id": "L10_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Văn bản thông tin hiện đại & Phương tiện phi ngôn ngữ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận định nào sau đây phân biệt ĐÚNG giữa 'văn bản thông tin' và 'văn bản nghị luận'?",
    "options": [
      "Văn bản thông tin thiên về cung cấp dữ kiện, giải thích khách quan 'nó là gì, diễn ra ra sao'; văn bản nghị luận thiên về bày tỏ quan điểm, thuyết phục 'vì sao đúng/sai, nên làm gì'",
      "Hai loại văn bản này hoàn toàn giống hệt nhau về mục đích giao tiếp",
      "Văn bản thông tin cấm hoàn toàn việc sử dụng chữ số; văn bản nghị luận chỉ chứa biểu đồ",
      "Văn bản thông tin luôn dùng ngôi thứ nhất bộc lộ cảm xúc; văn bản nghị luận không có luận điểm"
    ],
    "correctIndex": 0,
    "hint": "So sánh bài báo giới thiệu một di sản văn hóa với bài viết tranh luận cách bảo tồn di sản đó.",
    "explanation": "Nhận diện đúng mục đích giao tiếp giúp người đọc áp dụng chiến lược đọc hiểu và đánh giá phù hợp."
  },
  {
    "id": "L10_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Truyện ngắn hiện đại: Người ở bến sông Châu & Dưới bóng hoàng lan",
    "category": "theory",
    "difficulty": "easy",
    "question": "Truyện ngắn 'Dưới bóng hoàng lan' nổi tiếng giàu chất thơ và cảm xúc êm dịu là sáng tác của nhà văn nào?",
    "options": [
      "Sương Nguyệt Minh",
      "Nguyễn Công Hoan",
      "Thạch Lam",
      "Nam Cao"
    ],
    "correctIndex": 2,
    "hint": "Ông nổi tiếng với lối viết truyện 'không có chuyện', tinh tế đi sâu vào rung động tâm hồn.",
    "explanation": "Thạch Lam tạo nên không khí bình yên, thanh khiết của tình bà cháu và tình yêu chớm nở qua hương hoàng lan dịu dàng."
  },
  {
    "id": "L10_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Truyện ngắn hiện đại: Người ở bến sông Châu & Dưới bóng hoàng lan",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong truyện ngắn 'Người ở bến sông Châu' của Sương Nguyệt Minh, nhân vật trung tâm là ai và chị phải gánh chịu bi kịch hậu chiến nào?",
    "options": [
      "Ông chủ hiệu sách phá sản vì chạy theo lối sống xa hoa",
      "Cô bé Nga – học sinh thành phố về quê nghỉ hè cùng bà nội",
      "Người thợ mộc rời quê lên kinh thành học nghề thủ công",
      "Dì Mây – nữ quân y trở về sau chiến tranh với vết thương cơ thể và nỗi đau khi người yêu cũ (chú San) đã đi lấy vợ"
    ],
    "correctIndex": 3,
    "hint": "Dì Mây lặng lẽ ở lại bến sông làm công việc của một người lái đò nhân hậu.",
    "explanation": "Dì Mây tiêu biểu cho vẻ đẹp kiên cường, bao dung và đức hy sinh cao cả của người phụ nữ Việt Nam sau chiến tranh."
  },
  {
    "id": "L10_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Truyện ngắn hiện đại: Người ở bến sông Châu & Dưới bóng hoàng lan",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong tác phẩm tự sự hiện đại, khái niệm 'điểm nhìn trần thuật' dùng để chỉ điều gì?",
    "options": [
      "Cỡ chữ in đậm được dùng cho nhan đề truyện ngắn",
      "Vị trí, góc độ quan sát và cảm nhận sự kiện, nhân vật của người kể chuyện (hoặc qua lăng kính một nhân vật trong truyện)",
      "Khoảng cách địa lý từ nhà văn đến nhà xuất bản in cuốn sách",
      "Số lượng dấu chấm câu xuất hiện trên một trang giấy"
    ],
    "correctIndex": 1,
    "hint": "Cùng một sự việc nhưng kể theo điểm nhìn của nhân vật này sẽ khác khi nhìn qua nhân vật khác.",
    "explanation": "Điểm nhìn trần thuật quyết định cách tổ chức thông tin, sắc thái cảm xúc và chiều sâu tâm lý của câu chuyện."
  },
  {
    "id": "L10_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Truyện ngắn hiện đại: Người ở bến sông Châu & Dưới bóng hoàng lan",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong 'Dưới bóng hoàng lan', không gian ngôi nhà cũ có bức tường rêu, giàn cây hoàng lan tỏa hương và dáng bà lưng còng tạo nên hiệu ứng thẩm mỹ gì?",
    "options": [
      "Gợi cảm giác an yên, bền vững, ấm áp tình thân như chốn neo đậu thanh sạch cho tâm hồn Thanh giữa cuộc đời xô bồ",
      "Tạo cảm giác u ám, rùng rợn báo hiệu một vụ án bí ẩn sắp xảy ra",
      "Phê phán thói quen sống khép kín không giao tiếp với hàng xóm",
      "Nhấn mạnh sự nghèo đói cùng cực khiến Thanh muốn bỏ đi thật xa"
    ],
    "correctIndex": 0,
    "hint": "Chú ý câu: 'Thanh cảm thấy tâm hồn nhẹ nhõm, tươi mát như vừa tắm xong'.",
    "explanation": "Không gian nghệ thuật yên ả nâng đỡ thế giới cảm xúc tinh tế, giúp tình yêu thương lan tỏa tự nhiên mà sâu lắng."
  },
  {
    "id": "L10_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Truyện ngắn hiện đại: Người ở bến sông Châu & Dưới bóng hoàng lan",
    "category": "application",
    "difficulty": "medium",
    "question": "Biểu tượng 'hương hoa hoàng lan' lặp đi lặp lại trong truyện Thạch Lam mang ý nghĩa nghệ thuật gì?",
    "options": [
      "Chỉ nhằm quảng bá loài cây cảnh đang được trồng phổ biến tại Hà Nội",
      "Gợi nhớ hương vị cay nồng của những trận chiến ngoài biên giới",
      "Kết nối ký ức tuổi thơ êm đềm, tình bà cháu thiêng liêng với rung động tình yêu trong trẻo, thuần khiết giữa Thanh và Nga",
      "Biểu thị sự chia ly vĩnh viễn và lòng căm thù sâu sắc giữa hai gia đình"
    ],
    "correctIndex": 2,
    "hint": "Cuối truyện, mùi hoa hoàng lan thoang thoảng quấn quýt trên tóc Nga và trong lòng Thanh.",
    "explanation": "Hương hoàng lan là sợi dây vô hình nối kết thời gian, làm bừng sáng vẻ đẹp dịu dàng mà bền lâu của tình người."
  },
  {
    "id": "L10_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Truyện ngắn hiện đại: Người ở bến sông Châu & Dưới bóng hoàng lan",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong 'Người ở bến sông Châu', hành động dì Mây chạy sang đỡ đẻ, cứu sống vợ chú San (cô Thanh) giữa đêm mưa bão làm nổi bật phẩm chất gì?",
    "options": [
      "Mong muốn làm quen với gia đình chú San để xin tiền trợ cấp",
      "Lòng vị tha bao dung, đức hy sinh quên mình và lương tâm cao đẹp của người thầy thuốc vượt lên trên nỗi đau cá nhân",
      "Thái độ thờ ơ miễn cưỡng vì bị dân làng ép buộc phải đi",
      "Âm mưu chia rẽ hạnh phúc gia đình mới của người yêu cũ"
    ],
    "correctIndex": 1,
    "hint": "Cô Thanh chính là người vợ mới của chú San – mối tình sâu nặng năm xưa của dì Mây.",
    "explanation": "Chi tiết cao trào ấy làm ngời sáng nhân cách phi thường: dì Mây nén nỗi đau riêng để cứu sống hai mẹ con người phụ nữ khác."
  },
  {
    "id": "L10_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Truyện ngắn hiện đại: Người ở bến sông Châu & Dưới bóng hoàng lan",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết dì Mây lặng lẽ nuôi dạy bé Cún (con người phụ nữ bất hạnh trên chuyến đò qua sông) và mái tóc dài xõa trên bến sông Châu gửi gắm thông điệp gì?",
    "options": [
      "Chứng minh chiến tranh không hề gây ra bất kỳ nỗi đau tinh thần nào",
      "Khuyên phụ nữ không bao giờ nên rời bỏ bến đò quê hương mình",
      "Ca ngợi bản năng làm mẹ ấm áp, lòng nhân ái vô bờ và vẻ đẹp bất diệt của tình người vượt qua đổ nát chiến tranh",
      "Chỉ tập trung mô tả nghề chèo đò kiếm sống vất vả của người dân quê"
    ],
    "correctIndex": 2,
    "hint": "Vết thương mất mát được xoa dịu bằng tình yêu thương và sự sẻ chia.",
    "explanation": "Dì Mây biến nỗi đau riêng thành tình yêu rộng lớn, sưởi ấm những phận đời xung quanh bên dòng sông Châu."
  },
  {
    "id": "L10_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Truyện ngắn hiện đại: Người ở bến sông Châu & Dưới bóng hoàng lan",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh cách xây dựng cốt truyện của 'Dưới bóng hoàng lan' (Thạch Lam) và 'Người ở bến sông Châu' (Sương Nguyệt Minh), nhận định nào chuẩn xác nhất?",
    "options": [
      "Cả hai tác phẩm đều hoàn toàn không miêu tả bất kỳ cảm xúc nội tâm nào",
      "'Dưới bóng hoàng lan' gần như không có biến cố kịch tính, dòng chảy nhẹ nhàng tinh tế; 'Người ở bến sông Châu' giàu tình huống éo le, xung đột nội tâm sâu sắc thời hậu chiến",
      "Cả hai truyện đều đầy rẫy cảnh rượt đuổi bắn súng theo phong cách hành động",
      "'Dưới bóng hoàng lan' viết theo thể thơ lục bát còn 'Người ở bến sông Châu' là vở tuồng cổ"
    ],
    "correctIndex": 1,
    "hint": "Đặt phong cách lãng mạn nhẹ nhàng của Thạch Lam cạnh bi kịch nhân hậu sâu lắng của Sương Nguyệt Minh.",
    "explanation": "Mỗi nhà văn chọn một cấu trúc cốt truyện phù hợp nhất với đề tài và cảm hứng nghệ thuật riêng để lay động người đọc."
  },
  {
    "id": "L10_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Truyện ngắn hiện đại: Người ở bến sông Châu & Dưới bóng hoàng lan",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong 'Người ở bến sông Châu', việc kể câu chuyện qua điểm nhìn gắn với nhân vật cháu Mai (cô bé chứng kiến, cảm nhận về dì Mây) mang lại ưu thế nghệ thuật gì?",
    "options": [
      "Làm mất đi toàn bộ chiều sâu bi kịch thời hậu chiến của tác phẩm",
      "Khiến người đọc không thể hiểu được bất cứ tình tiết nào xảy ra với dì Mây",
      "Tạo cái nhìn vừa hồn nhiên, trân trọng, gần gũi vừa giàu sự xót xa cảm phục, giúp vẻ đẹp dì Mây hiện lên khách quan và xúc động hơn",
      "Biến câu chuyện thành một bài phóng sự kinh tế khô khan"
    ],
    "correctIndex": 2,
    "hint": "Ánh mắt tuổi trẻ trong sáng quan sát nỗi đau và sự cao thượng của thế hệ cha anh.",
    "explanation": "Điểm nhìn người cháu tạo cầu nối cảm xúc tự nhiên giữa quá khứ chiến tranh với hiện tại, nhân lên sự tri ân thế hệ đi trước."
  },
  {
    "id": "L10_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Truyện ngắn hiện đại: Người ở bến sông Châu & Dưới bóng hoàng lan",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm chung nhân văn lớn nhất tỏa sáng từ cả 'Dưới bóng hoàng lan' và 'Người ở bến sông Châu' là gì?",
    "options": [
      "Đề cao vẻ đẹp bình dị, trong trẻo, giàu lòng vị tha và sức mạnh chữa lành tâm hồn của tình người giữa cuộc sống đời thường",
      "Ca ngợi lối sống thực dụng chạy theo danh vọng và tiền tài",
      "Bộc lộ sự bi quan tuyệt vọng không còn tin vào lòng tốt của con người",
      "Phê phán gay gắt toàn bộ truyền thống gia đình Việt Nam xưa"
    ],
    "correctIndex": 0,
    "hint": "Đều lấy tình thương, sự bao dung làm ánh sáng sưởi ấm câu chuyện.",
    "explanation": "Văn học hiện đại đích thực luôn khơi gợi trắc ẩn và niềm tin vào những giá trị tốt đẹp bền vững nơi con người."
  },
  {
    "id": "L10_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập & Tổng hợp Chặng 3: Nghị luận, Văn học trung đại & Văn bản thông tin",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tác phẩm nào sau đây được mệnh danh là 'thiên cổ hùng văn' và là bản Tuyên ngôn độc lập lần thứ hai của dân tộc Việt Nam?",
    "options": [
      "Hiền tài là nguyên khí của quốc gia (Thân Nhân Trung)",
      "Yêu và đồng cảm (Phong Tử Khải)",
      "Dưới bóng hoàng lan (Thạch Lam)",
      "Bình Ngô đại cáo (Nguyễn Trãi)"
    ],
    "correctIndex": 3,
    "hint": "Văn bản ra đời đầu năm 1428 sau thắng lợi của cuộc khởi nghĩa Lam Sơn.",
    "explanation": "'Bình Ngô đại cáo' kết tinh tầm vóc tư tưởng độc lập, nhân nghĩa và nghệ thuật văn biền ngẫu đỉnh cao."
  },
  {
    "id": "L10_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập & Tổng hợp Chặng 3: Nghị luận, Văn học trung đại & Văn bản thông tin",
    "category": "exam",
    "difficulty": "easy",
    "question": "Quan điểm nổi tiếng 'Hiền tài là nguyên khí của quốc gia' được khắc trên bia tiến sĩ ở đâu?",
    "options": [
      "Đền Cổ Loa (Đông Anh)",
      "Khu di tích Côn Sơn (Hải Dương)",
      "Chùa Thiên Mụ (Huế)",
      "Văn Miếu – Quốc Tử Giám (Hà Nội)"
    ],
    "correctIndex": 3,
    "hint": "Trường đại học đầu tiên của Việt Nam lưu giữ 82 bia tiến sĩ.",
    "explanation": "Bài ký của Thân Nhân Trung khắc trên tấm bia đầu tiên năm 1484 tại Văn Miếu – Quốc Tử Giám."
  },
  {
    "id": "L10_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập & Tổng hợp Chặng 3: Nghị luận, Văn học trung đại & Văn bản thông tin",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong 'Phú sông Bạch Đằng', lời đúc kết 'Giặc tan muôn thuở thanh bình / Bởi đâu đất hiểm cốt mình đức cao' do ai cất lên?",
    "options": [
      "Các bô lão và nhân vật 'khách'",
      "Chàng học trò Kim Nham",
      "Quân tướng nhà Minh",
      "Nàng Xi-ta"
    ],
    "correctIndex": 0,
    "hint": "Đó là bài ca đối đáp khẳng định vai trò quyết định của con người ở phần cuối bài phú.",
    "explanation": "Khúc hát kết bài đúc kết chân lý nhân văn sâu sắc: tài đức con người mới quyết định vận mệnh non sông."
  },
  {
    "id": "L10_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập & Tổng hợp Chặng 3: Nghị luận, Văn học trung đại & Văn bản thông tin",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nhóm tác phẩm nào sau đây đều thuộc thể loại 'văn bản nghị luận' (trung đại hoặc hiện đại)?",
    "options": [
      "Thần Trụ Trời, Tấm Cám, Đăm Săn, Ra-ma-ya-na",
      "Bình Ngô đại cáo, Hiền tài là nguyên khí của quốc gia, Yêu và đồng cảm, Chữ bầu lên nhà thơ",
      "Thu hứng, Mùa xuân chín, Chiều xuân, Nắng mới",
      "Dưới bóng hoàng lan, Người ở bến sông Châu, Quan Âm Thị Kính"
    ],
    "correctIndex": 1,
    "hint": "Văn bản nghị luận dùng hệ thống luận điểm, lí lẽ và bằng chứng để thuyết phục.",
    "explanation": "Cả bốn tác phẩm trên đều nhằm trình bày, bảo vệ một chân lý chính trị, giáo dục hoặc nghệ thuật sâu sắc."
  },
  {
    "id": "L10_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập & Tổng hợp Chặng 3: Nghị luận, Văn học trung đại & Văn bản thông tin",
    "category": "exam",
    "difficulty": "medium",
    "question": "Vai trò của 'phương tiện phi ngôn ngữ' (biểu đồ, sơ đồ, hình ảnh, bảng số liệu) trong văn bản thông tin hiện đại là gì?",
    "options": [
      "Thay thế hoàn toàn vai trò của luận điểm trong văn học dân gian",
      "Làm rối mắt người đọc và giảm độ tin cậy của bài viết",
      "Trực quan hóa dữ liệu, tăng tính xác thực và giúp người đọc nắm bắt thông tin trọng tâm nhanh chóng, chính xác",
      "Biến báo cáo khoa học thành một truyện ngắn lãng mạn"
    ],
    "correctIndex": 2,
    "hint": "Nhớ đặc trưng của 'văn bản đa phương thức'.",
    "explanation": "Phối hợp hài hòa giữa kênh chữ và kênh hình là chuẩn mực truyền thông hiệu quả của văn bản thông tin hiện đại."
  },
  {
    "id": "L10_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập & Tổng hợp Chặng 3: Nghị luận, Văn học trung đại & Văn bản thông tin",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong hai văn bản 'Yêu và đồng cảm' và 'Chữ bầu lên nhà thơ', phẩm chất cốt lõi của người sáng tạo nghệ thuật được nhấn mạnh là:",
    "options": [
      "Sự sao chép máy móc theo phong cách người đi trước",
      "Tâm lý lạnh lùng, tính toán vụ lợi trước mọi sự vật",
      "Việc tách rời hoàn toàn tác phẩm khỏi đời sống con người",
      "Trái tim rộng mở biết yêu thương, đồng cảm cùng tinh thần lao động chữ nghĩa nghiêm túc, sáng tạo không ngừng"
    ],
    "correctIndex": 3,
    "hint": "Kết hợp ý nghĩa của Phong Tử Khải và Lê Đạt.",
    "explanation": "Cảm xúc nhân văn sâu sắc và tài năng gọt giũa ngôn từ là hai cánh nâng tác phẩm nghệ thuật bay cao."
  },
  {
    "id": "L10_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập & Tổng hợp Chặng 3: Nghị luận, Văn học trung đại & Văn bản thông tin",
    "category": "exam",
    "difficulty": "medium",
    "question": "Chi tiết nghệ thuật nào thể hiện rõ vẻ đẹp bao dung, nhân đạo sâu sắc của nhân vật dì Mây trong 'Người ở bến sông Châu'?",
    "options": [
      "Vượt qua nỗi đau bị phụ tình để lao sang cứu vợ chú San khi vượt cạn và cưu mang, chăm sóc đứa trẻ mồ côi trên chuyến đò",
      "Giấu kín toàn bộ kiến thức y học không chịu chữa bệnh cho ai",
      "Đòi hỏi gia đình chú San phải trả tiền bồi thường danh dự suốt đời",
      "Rời bỏ làng quê không bao giờ quay lại bến sông Châu nữa"
    ],
    "correctIndex": 0,
    "hint": "Nhớ cao trào đêm mưa bão ở bến sông Châu.",
    "explanation": "Đức hy sinh thầm lặng của dì Mây khẳng định sức mạnh cứu rỗi của lòng nhân ái sau chiến tranh."
  },
  {
    "id": "L10_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập & Tổng hợp Chặng 3: Nghị luận, Văn học trung đại & Văn bản thông tin",
    "category": "exam",
    "difficulty": "hard",
    "question": "So sánh tư tưởng 'người hiền/nhân nghĩa' trong cả ba kiệt tác trung đại: 'Phú sông Bạch Đằng', 'Bình Ngô đại cáo' và 'Hiền tài là nguyên khí của quốc gia', kết luận nào đúng nhất?",
    "options": [
      "Cả ba đều phủ nhận vai trò của lịch sử chống ngoại xâm trong việc bảo vệ quốc gia",
      "Cả ba tác phẩm đều coi yếu tố địa hình tự nhiên quan trọng hơn phẩm chất con người",
      "Tất cả đều khẳng định con người (đức độ, trí tuệ, tài năng và ý chí vì dân vì nước) là nhân tố gốc rễ làm nên sức mạnh, độc lập và sự phồn vinh lâu dài của dân tộc",
      "Cả ba chỉ phản ánh nỗi buồn ẩn dật cá nhân của tầng lớp nho sĩ"
    ],
    "correctIndex": 2,
    "hint": "Tìm mẫu số chung sâu xa nhất về vai trò con người trong văn học yêu nước trung đại.",
    "explanation": "Từ hào khí Đông A thời Trần đến bản lĩnh văn hiến thời Lê Sơ, tư tưởng lấy dân và nhân tài làm gốc luôn tỏa sáng."
  },
  {
    "id": "L10_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập & Tổng hợp Chặng 3: Nghị luận, Văn học trung đại & Văn bản thông tin",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi trích dẫn ý kiến từ một văn bản nghị luận hoặc thông tin của tác giả khác vào bài viết của mình, nguyên tắc đạo đức học thuật bắt buộc là gì?",
    "options": [
      "Không bao giờ cần ghi nguồn để bài viết trông gọn gàng hơn",
      "Trích dẫn chính xác nguyên văn (đặt trong ngoặc kép nếu trích trực tiếp) và ghi rõ tên tác giả, tác phẩm, nguồn xuất xứ",
      "Tự ý đổi lời văn rồi ghi tên mình làm tác giả của ý kiến đó",
      "Chỉ trích dẫn những ý kiến mình thích rồi sửa lại ý nghĩa cho hợp luận điểm"
    ],
    "correctIndex": 1,
    "hint": "Liên tưởng vấn đề trung thực học thuật và chống đạo văn.",
    "explanation": "Tôn trọng bản quyền và minh bạch nguồn trích dẫn vừa nâng cao độ tin cậy vừa thể hiện văn hóa khoa học."
  },
  {
    "id": "L10_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập & Tổng hợp Chặng 3: Nghị luận, Văn học trung đại & Văn bản thông tin",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nhận định nào sau đây là SAI khi khái quát kiến thức Chặng 3?",
    "options": [
      "Truyện ngắn hiện đại ('Dưới bóng hoàng lan', 'Người ở bến sông Châu') đều giàu chiều sâu tâm lý và giá trị nhân văn",
      "Nguyễn Trãi, Trương Hán Siêu và Thân Nhân Trung đều có đóng góp xuất sắc cả về tư tưởng lẫn nghệ thuật chính luận – biểu đạt",
      "Văn học trung đại Việt Nam hoàn toàn chỉ là những lời văn khô khan, không mang lại bất kỳ rung động cảm xúc hay giá trị nghệ thuật nào",
      "Văn bản thông tin hiện đại sử dụng đa dạng phương tiện phi ngôn ngữ để phục vụ nhu cầu tiếp nhận nhanh, chuẩn xác"
    ],
    "correctIndex": 2,
    "hint": "Tìm câu phủ nhận cực đoan giá trị nghệ thuật của văn học trung đại.",
    "explanation": "Văn học trung đại như 'Bình Ngô đại cáo' hay 'Phú sông Bạch Đằng' đạt tới đỉnh cao chói lọi cả về lý trí chính luận lẫn mỹ cảm hào hùng."
  },
  {
    "id": "L10_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Lỗi dùng từ, lỗi trật tự từ & Lỗi câu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Câu 'Em rất thích đọc truyện cổ tích vì nó mang lại nhiều bài học bổ ích, lý thú và có ích' mắc lỗi dùng từ nào?",
    "options": [
      "Lỗi thiếu dấu chấm hỏi ở cuối câu",
      "Lỗi dùng sai phong cách văn bản hành chính",
      "Lỗi lặp từ, thừa từ đồng nghĩa ('bổ ích' và 'có ích')",
      "Lỗi sử dụng sai tên riêng nhân vật lịch sử"
    ],
    "correctIndex": 2,
    "hint": "So sánh nghĩa của 'bổ ích' và 'có ích' trong cùng một chuỗi liệt kê.",
    "explanation": "Lặp lại hai từ gần như trùng nghĩa gây rườm rà; chỉ cần giữ 'bổ ích và lý thú'."
  },
  {
    "id": "L10_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Lỗi dùng từ, lỗi trật tự từ & Lỗi câu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Câu 'Qua tác phẩm Bình Ngô đại cáo của Nguyễn Trãi đã khẳng định chủ quyền độc lập của dân tộc ta' mắc lỗi ngữ pháp phổ biến nào?",
    "options": [
      "Lỗi thiếu vị ngữ hoàn toàn",
      "Lỗi sai chính tả ở tên tác giả",
      "Lỗi sử dụng từ mượn tiếng nước ngoài",
      "Lỗi thiếu chủ ngữ do dùng thừa quan hệ từ 'Qua' ở đầu câu"
    ],
    "correctIndex": 3,
    "hint": "Khi đặt 'Qua...' ở đầu câu, cả cụm 'Qua tác phẩm... của Nguyễn Trãi' trở thành trạng ngữ.",
    "explanation": "Cách sửa: bỏ từ 'Qua' (để 'Tác phẩm Bình Ngô đại cáo của Nguyễn Trãi' làm chủ ngữ) hoặc thêm chủ ngữ 'Nguyễn Trãi đã khẳng định...'."
  },
  {
    "id": "L10_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Lỗi dùng từ, lỗi trật tự từ & Lỗi câu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Câu 'Chúng ta cần đề cao tinh thần yếu điểm của học sinh trong học tập' mắc lỗi dùng từ nào?",
    "options": [
      "Lỗi lặp lại đại từ nhân xưng",
      "Lỗi câu ghép không có liên từ",
      "Lỗi trật tự từ ngược trong cụm động từ",
      "Lỗi dùng từ sai nghĩa (nhầm lẫn 'yếu điểm' nghĩa là điểm quan trọng với 'điểm yếu' nghĩa là hạn chế)"
    ],
    "correctIndex": 3,
    "hint": "Chú ý sự khác nhau giữa 'yếu điểm' (điểm trọng yếu) và 'điểm yếu' (khuyết điểm).",
    "explanation": "'Yếu điểm' vốn nghĩa là điểm cốt yếu, then chốt; nếu muốn nói ưu thế nên dùng 'ưu điểm', nếu muốn nói hạn chế nên dùng 'điểm yếu'."
  },
  {
    "id": "L10_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Lỗi dùng từ, lỗi trật tự từ & Lỗi câu",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu 'Cô ấy ăn mặc rất giản dị, áo sơ mi trắng, tóc buộc gọn gàng và đầy quyến rũ bốc lửa', lỗi chính thuộc loại nào?",
    "options": [
      "Lỗi dùng dấu ngoặc kép sai vị trí",
      "Lỗi viết hoa không đúng tên địa danh",
      "Lỗi thiếu chủ ngữ và vị ngữ",
      "Lỗi dùng từ không phù hợp phong cách và mâu thuẫn sắc thái nghĩa trong cùng ngữ cảnh miêu tả"
    ],
    "correctIndex": 3,
    "hint": "Cụm từ 'quyến rũ bốc lửa' có hợp với sắc thái 'giản dị, áo sơ mi trắng, tóc buộc gọn gàng'?",
    "explanation": "Từ ngữ cần thống nhất sắc thái biểu cảm và phong cách ngữ cảnh để diễn đạt tự nhiên, chính xác."
  },
  {
    "id": "L10_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Lỗi dùng từ, lỗi trật tự từ & Lỗi câu",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu nào sau đây mắc lỗi sắp xếp SAI trật tự từ làm thay đổi hoặc mơ hồ nghĩa?",
    "options": [
      "Họ mới mua một chiếc xe đạp cho con gái cũ",
      "Chiếc xe đạp cũ ấy được họ mua cho con gái",
      "Họ mới mua một chiếc xe đạp cũ cho con gái",
      "Con gái họ rất thích chiếc xe đạp cũ mới mua"
    ],
    "correctIndex": 0,
    "hint": "Đọc kỹ xem tính từ 'cũ' đang bổ nghĩa cho 'xe đạp' hay 'con gái'!",
    "explanation": "Đặt 'cũ' ngay sau 'con gái' gây hiểu lầm tai hại về nghĩa; cần đưa 'cũ' về sau danh từ 'xe đạp'."
  },
  {
    "id": "L10_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Lỗi dùng từ, lỗi trật tự từ & Lỗi câu",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu 'Đăm Săn – người anh hùng kiệt xuất của đồng bào Ê-đê đại diện cho khát vọng cộng đồng.' mắc lỗi cấu tạo câu nào?",
    "options": [
      "Lỗi lặp từ nối liên tiếp ba lần",
      "Lỗi nhầm lẫn giữa từ thuần Việt và từ Hán Việt",
      "Lỗi thiếu vị ngữ (mới chỉ có cụm danh từ làm chủ ngữ và thành phần chêm xen)",
      "Lỗi sai trật tự thời gian quá khứ – tương lai"
    ],
    "correctIndex": 2,
    "hint": "Phần 'người anh hùng... khát vọng cộng đồng' chỉ là thành phần giải thích cho 'Đăm Săn'.",
    "explanation": "Cần bổ sung vị ngữ hoặc bỏ dấu gạch ngang để 'là người anh hùng kiệt xuất...' làm vị ngữ hoàn chỉnh."
  },
  {
    "id": "L10_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Lỗi dùng từ, lỗi trật tự từ & Lỗi câu",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách sửa nào hợp lý nhất cho câu mắc lỗi logic: 'Các bạn học sinh mang theo bút, vở, thước kẻ và những bài học ý nghĩa khi đi dã ngoại'?",
    "options": [
      "Thay từ 'bút' bằng từ 'máy tính xách tay'",
      "Giữ nguyên vì không hề có lỗi logic nào",
      "Thêm nhiều dấu phẩy nữa giữa các đồ dùng",
      "Tách ý rõ ràng: các bạn mang theo đồ dùng học tập và thu hoạch được nhiều bài học ý nghĩa sau chuyến dã ngoại"
    ],
    "correctIndex": 3,
    "hint": "Không thể đặt khái niệm trừu tượng ('bài học') ngang hàng với vật hữu hình ('bút, vở') sau động từ 'mang theo'.",
    "explanation": "Phép liệt kê phải đồng loại về phạm trù ngữ nghĩa; tách thành hai vế giúp câu chính xác về tư duy logic."
  },
  {
    "id": "L10_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Lỗi dùng từ, lỗi trật tự từ & Lỗi câu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phân tích hiệu quả tu từ của việc thay đổi trật tự từ trong câu thơ 'Đã tan tác những bóng thù hắc ám / Đã sáng lại trời thu tháng Tám' (Tố Hữu):",
    "options": [
      "Nhằm giấu kín chủ ngữ vì không muốn nhắc đến bầu trời mùa thu",
      "Đó là lỗi ngữ pháp nghiêm trọng do nhà thơ không nắm vững quy tắc tiếng Việt",
      "Đảo vị ngữ ('Đã tan tác', 'Đã sáng lại') lên trước chủ ngữ để nhấn mạnh khí thế chiến thắng nhanh chóng và cảm xúc phấn khởi trào dâng",
      "Chỉ để làm cho câu thơ trở nên dài hơn câu văn xuôi thông thường"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt 'lỗi trật tự từ' trong văn hành chính với 'đảo ngữ có chủ đích nghệ thuật' trong thơ ca.",
    "explanation": "Trong nghệ thuật, thay đổi trật tự từ có dụng ý tạo điểm nhấn cảm xúc và nhạc điệu giàu sức gợi."
  },
  {
    "id": "L10_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Lỗi dùng từ, lỗi trật tự từ & Lỗi câu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu 'Đọc xong bài thơ Thu hứng, nỗi nhớ quê hương của Đỗ Phủ làm tôi vô cùng xúc động' mắc lỗi câu nào và sửa ra sao?",
    "options": [
      "Lỗi thiếu sự thống nhất chủ thể giữa trạng ngữ và chủ ngữ; sửa thành: 'Đọc xong bài thơ Thu hứng, tôi vô cùng xúc động trước nỗi nhớ quê hương của Đỗ Phủ'",
      "Lỗi lặp từ 'Đỗ Phủ' quá nhiều lần",
      "Không có lỗi vì người đọc và tác giả có thể tùy ý đổi vị trí",
      "Lỗi dùng sai dấu phẩy; chỉ cần bỏ dấu phẩy ở giữa câu"
    ],
    "correctIndex": 0,
    "hint": "Ai là người thực hiện hành động 'Đọc xong bài thơ Thu hứng'?",
    "explanation": "Chủ thể của mệnh đề trạng ngữ 'Đọc xong...' phải là 'tôi' chứ không phải 'nỗi nhớ quê hương của Đỗ Phủ'."
  },
  {
    "id": "L10_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Lỗi dùng từ, lỗi trật tự từ & Lỗi câu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong các cặp từ Hán Việt sau, cặp nào thường xuyên bị nhầm lẫn nghĩa nhất khi dùng trong bài văn nghị luận?",
    "options": [
      "'Mùa xuân' với 'mùa thu'",
      "'Yếu điểm' (điểm quan trọng) với 'điểm yếu' (hạn chế); 'tri thức' (kiến thức) với 'trí thức' (tầng lớp lao động trí óc)",
      "'Học sinh' với 'bàn ghế'",
      "'Bầu trời' với 'đám mây'"
    ],
    "correctIndex": 1,
    "hint": "Tìm các cặp từ gần âm, đảo vị trí tiếng nhưng khác nghĩa hoàn toàn.",
    "explanation": "Hiểu chính xác nghĩa từng yếu tố Hán Việt giúp tránh sai sót nghiêm trọng và nâng cao tính chuẩn xác học thuật."
  },
  {
    "id": "L10_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & Liên kết văn bản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Biện pháp 'chêm xen' trong câu tiếng Việt thường được đánh dấu bằng những dấu câu nào?",
    "options": [
      "Dấu chấm hỏi và dấu chấm than ở đầu câu",
      "Hai dấu gạch ngang, hai dấu phẩy hoặc dấu ngoặc đơn",
      "Dấu chấm lửng đặt ở cuối mỗi đoạn văn",
      "Dấu hai chấm đặt ngay sau chủ ngữ"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ: 'Nguyễn Trãi – người anh hùng dân tộc vĩ đại – đã soạn Bình Ngô đại cáo'.",
    "explanation": "Thành phần chêm xen bổ sung thông tin giải thích, đánh giá hoặc sắc thái tình cảm của người viết, được tách nhẹ khỏi nòng cốt câu."
  },
  {
    "id": "L10_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & Liên kết văn bản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong câu 'Cô bé nhà bên (có ai ngờ) cũng vào du kích', phần nằm trong dấu ngoặc đơn là biện pháp tu từ nào?",
    "options": [
      "Biện pháp liệt kê",
      "Biện pháp hoán dụ",
      "Biện pháp nói quá",
      "Biện pháp chêm xen"
    ],
    "correctIndex": 3,
    "hint": "Nó chèn thêm tiếng thốt ngạc nhiên đầy trìu mến của nhân vật trữ tình.",
    "explanation": "Thành phần chêm xen '(có ai ngờ)' bộc lộ trực tiếp cảm xúc bất ngờ, khâm phục và trìu mến của nhà thơ."
  },
  {
    "id": "L10_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & Liên kết văn bản",
    "category": "theory",
    "difficulty": "easy",
    "question": "Biện pháp 'liệt kê' có tác dụng nghệ thuật chủ yếu gì trong câu văn miêu tả hoặc nghị luận?",
    "options": [
      "Tạo câu hỏi tu từ kết thúc đoạn văn",
      "Diễn tả cụ thể, đầy đủ, toàn diện các khía cạnh sự vật, sự việc và tăng sức gợi hình, gợi cảm, sức thuyết phục",
      "Giảm độ dài câu văn xuống còn duy nhất hai từ",
      "Làm giấu đi thông tin chính để người đọc phải tự đoán"
    ],
    "correctIndex": 1,
    "hint": "Nhớ đoạn liệt kê tội ác giặc Minh hoặc cảnh sắc mùa hè trong 'Cảnh ngày hè'.",
    "explanation": "Liệt kê tạo hiệu ứng dồn nén ấn tượng mạnh mẽ về số lượng, mức độ hoặc sự phong phú của đối tượng."
  },
  {
    "id": "L10_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & Liên kết văn bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu thơ 'Áo chàm đưa buổi phân ly / Cầm tay nhau biết nói gì hôm nay' (Tố Hữu), cụm từ 'Áo chàm' sử dụng biện pháp tu từ gì?",
    "options": [
      "So sánh ngang bằng giữa hai đối tượng khác loại",
      "Nhân hóa làm chiếc áo biết nói chuyện",
      "Hoán dụ (lấy trang phục đặc trưng chỉ con người – đồng bào Việt Bắc)",
      "Nói quá phóng đại kích thước chiếc áo"
    ],
    "correctIndex": 2,
    "hint": "Mối quan hệ giữa 'áo chàm' và 'người dân Việt Bắc' là quan hệ gần gũi, đi liền với nhau.",
    "explanation": "Hoán dụ giúp hình ảnh trở nên cụ thể, giàu sắc thái địa phương và đong đầy tình nghĩa gắn bó."
  },
  {
    "id": "L10_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & Liên kết văn bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong văn bản nghị luận, hai câu văn: 'Văn học giúp con người hiểu mình hơn. Nhờ đó, ta biết yêu thương và đồng cảm với người khác.' liên kết với nhau bằng phép liên kết nào?",
    "options": [
      "Phép chêm xen đặt trong ngoặc đơn",
      "Phép lặp nguyên văn cả câu trước",
      "Phép nối (sử dụng cụm từ nối 'Nhờ đó')",
      "Phép tương phản hoàn toàn về nghĩa"
    ],
    "correctIndex": 2,
    "hint": "Chú ý cụm từ đầu câu thứ hai chỉ mối quan hệ kết quả.",
    "explanation": "Phép nối dùng quan hệ từ hoặc tổ hợp từ chuyển tiếp giúp mạch lập luận giữa các câu trở nên trôi chảy, chặt chẽ."
  },
  {
    "id": "L10_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & Liên kết văn bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Biện pháp 'ẩn dụ chuyển đổi cảm giác' thể hiện rõ nhất trong cụm từ nào sau đây?",
    "options": [
      "'Người anh hùng bước lên đỉnh núi cao'",
      "'Mùa xuân chín' (Hàn Mặc Tử) hoặc 'giọt âm thanh rơi loang loáng'",
      "'Con sông dài rộng chảy qua cánh đồng'",
      "'Chiếc bàn gỗ đặt cạnh cửa sổ'"
    ],
    "correctIndex": 1,
    "hint": "Tìm cụm từ lấy cảm nhận của giác quan này (thị giác, vị giác) để diễn tả giác quan/khái niệm khác.",
    "explanation": "Ẩn dụ chuyển đổi cảm giác tạo sự mới lạ, tinh vi và chiều sâu liên tưởng nghệ thuật đặc sắc."
  },
  {
    "id": "L10_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & Liên kết văn bản",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài 'Bình Ngô đại cáo', cặp câu 'Việc nhân nghĩa cốt ở yên dân / Quân điếu phạt trước lo trừ bạo' vận dụng biện pháp tu từ nào để tạo sự cân xứng, đanh thép?",
    "options": [
      "Biện pháp chêm xen bằng ngoặc đơn",
      "Phép đối (đối xứng về cấu trúc, từ loại và ý nghĩa)",
      "Phép nói giảm nói tránh",
      "Phép chơi chữ đồng âm"
    ],
    "correctIndex": 1,
    "hint": "'Việc nhân nghĩa' đối với 'Quân điếu phạt'; 'yên dân' đối với 'trừ bạo'.",
    "explanation": "Phép đối làm câu văn đăng đối, dễ khắc sâu và nâng cao uy lực hùng biện của văn chính luận cổ."
  },
  {
    "id": "L10_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & Liên kết văn bản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao khi phân tích một biện pháp tu từ trong bài đọc hiểu, việc chỉ gọi đúng tên biện pháp là CHƯA ĐỦ?",
    "options": [
      "Vì tên các biện pháp tu từ luôn thay đổi sau mỗi năm học",
      "Vì giám khảo chỉ chấm điểm dựa trên số lượng trang giấy viết được",
      "Vì phân tích văn học không cần dẫn chứng từ ngữ liệu",
      "Cần chỉ rõ từ ngữ chứa biện pháp đó và phân tích tác dụng cụ thể đối với cả hình thức biểu đạt lẫn chiều sâu nội dung, cảm xúc"
    ],
    "correctIndex": 3,
    "hint": "Quy trình chuẩn: Gọi tên → Chỉ dấu hiệu từ ngữ → Phân tích hiệu quả nghệ thuật + nội dung/tình cảm.",
    "explanation": "Chỉ rõ tác dụng thẩm mỹ gắn liền với ngữ cảnh cụ thể mới chứng minh được năng lực cảm thụ thực chất."
  },
  {
    "id": "L10_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & Liên kết văn bản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự khác nhau cốt lõi giữa 'phép liên kết hình thức' (lặp, thế, nối, đồng nghĩa/trái nghĩa) và 'mạch lạc' (liên kết nội dung) trong một đoạn văn là gì?",
    "options": [
      "Mạch lạc chỉ cần có thật nhiều dấu chấm phẩy ở giữa câu",
      "Liên kết hình thức chỉ dùng trong thơ còn mạch lạc chỉ dùng trong văn xuôi",
      "Hai khái niệm này hoàn toàn giống hệt nhau về chức năng",
      "Liên kết hình thức tạo mối nối bề mặt giữa các câu; mạch lạc bảo đảm sự thống nhất logic về chủ đề và trình tự ý nghĩa toàn văn bản"
    ],
    "correctIndex": 3,
    "hint": "Một đoạn văn có nhiều từ nối nhưng ý lộn xộn vẫn không thể coi là mạch lạc.",
    "explanation": "Văn bản hay đòi hỏi cả mạch lạc sâu về tư duy nội dung lẫn liên kết chặt chẽ, tự nhiên về hình thức ngôn từ."
  },
  {
    "id": "L10_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Biện pháp tu từ & Liên kết văn bản",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong câu văn 'Mưa bụi giăng mắc khắp nẻo đường, mái ngói, hiên nhà và đọng lại từng giọt trên những cánh hoa đào mỏng manh', phép liệt kê tăng dần sắc thái gì?",
    "options": [
      "Tạo cảm giác khô khan, máy móc như bản kê khai vật liệu xây dựng",
      "Nhấn mạnh sự tàn phá dữ dội của cơn bão nhiệt đới mùa hè",
      "Thể hiện thái độ chán ghét thời tiết ẩm ướt của tác giả",
      "Mở rộng dần từ không gian rộng (nẻo đường) thu hẹp tinh tế vào cận cảnh (cánh hoa đào), gợi vẻ đẹp dịu dàng, sống động của mùa xuân"
    ],
    "correctIndex": 3,
    "hint": "Theo dõi hướng di chuyển của ống kính quan sát trong câu văn.",
    "explanation": "Trình tự liệt kê hợp lý giúp người đọc hình dung bức tranh vừa bao quát vừa chi tiết, giàu chất thơ."
  },
  {
    "id": "L10_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Từ Hán Việt, trích dẫn & Cước chú",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong tiếng Việt, sử dụng hợp lý từ Hán Việt thường mang lại sắc thái biểu đạt đặc trưng nào?",
    "options": [
      "Làm câu văn trở nên sai ngữ pháp tiếng Việt",
      "Tạo sắc thái trang trọng, cổ kính, khái quát, học thuật hoặc tế nhị (giảm nhẹ cảm giác nặng nề)",
      "Chỉ dùng riêng để miêu tả món ăn hiện đại phương Tây",
      "Luôn tạo sắc thái bông đùa, hài hước như khẩu ngữ đường phố"
    ],
    "correctIndex": 1,
    "hint": "So sánh sắc thái của 'phu nhân' với 'vợ', 'hy sinh' với 'chết', 'quốc gia' với 'nước nhà'.",
    "explanation": "Từ Hán Việt là nguồn lực phong phú giúp mở rộng sắc thái phong cách từ trang nghiêm, lịch sử đến khoa học chính luận."
  },
  {
    "id": "L10_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Từ Hán Việt, trích dẫn & Cước chú",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong văn bản nghị luận và nghiên cứu khoa học, dấu câu nào dùng để đánh dấu lời trích dẫn TRỰC TIẾP nguyên văn của người khác?",
    "options": [
      "Dấu chấm hỏi (?)",
      "Dấu gạch chéo (/)",
      "Dấu ngoặc kép (\"...\")",
      "Dấu chấm than (!)"
    ],
    "correctIndex": 2,
    "hint": "Trích dẫn nguyên xi lời văn tác giả phải giữ chính xác từng chữ và đặt trong dấu câu đánh dấu riêng.",
    "explanation": "Dấu ngoặc kép tách bạch rạch ròi lời trích dẫn nguyên văn với lời văn phân tích của người viết."
  },
  {
    "id": "L10_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Từ Hán Việt, trích dẫn & Cước chú",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi trích dẫn trực tiếp nhưng muốn 'lược bỏ' một đoạn từ ngữ không thật cần thiết ở giữa câu gốc, người viết cần sử dụng ký hiệu chuẩn nào?",
    "options": [
      "Viết chữ 'bỏ qua' thật lớn bằng mực đỏ",
      "Dấu chấm lửng đặt trong ngoặc vuông [...] hoặc ngoặc đơn (...)",
      "Dấu cộng đặt giữa hai từ (+)",
      "Xóa hẳn không cần bất kỳ dấu hiệu nào báo trước"
    ],
    "correctIndex": 1,
    "hint": "Ký hiệu này báo cho người đọc biết có một phần câu gốc đã được tỉnh lược nhưng không làm sai lệch ý.",
    "explanation": "Đánh dấu phần bị tỉnh lược đúng quy chuẩn bảo đảm tính trung thực tuyệt đối của văn bản khoa học và nghị luận."
  },
  {
    "id": "L10_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Từ Hán Việt, trích dẫn & Cước chú",
    "category": "application",
    "difficulty": "medium",
    "question": "'Cước chú' (chú thích cuối trang) trong sách giáo khoa, bài nghiên cứu hay tác phẩm văn học cổ điển có chức năng chính là gì?",
    "options": [
      "Liệt kê toàn bộ lỗi chính tả của nhà in",
      "Thay thế hoàn toàn cho phần mở đầu và kết luận của bài viết",
      "Giải thích từ khó, điển cố, nguồn trích dẫn hoặc cung cấp thêm thông tin bổ trợ mà không làm đứt gãy mạch đọc của văn bản chính",
      "Ghi giá bán lẻ của cuốn sách ở các hiệu sách"
    ],
    "correctIndex": 2,
    "hint": "Ký hiệu số nhỏ (1, 2, 3...) trên đầu từ khó thường dẫn xuống dòng giải thích cuối trang.",
    "explanation": "Cước chú giúp người đọc hiểu sâu văn bản một cách thuận tiện, đồng thời giữ tính gọn gàng, mạch lạc cho phần nội dung chính."
  },
  {
    "id": "L10_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Từ Hán Việt, trích dẫn & Cước chú",
    "category": "application",
    "difficulty": "medium",
    "question": "Từ Hán Việt 'giang sơn', 'xã tắc', 'văn hiến', 'đế vương' trong 'Bình Ngô đại cáo' tạo nên hiệu quả thẩm mỹ nào?",
    "options": [
      "Giúp người đọc dễ cười vui nhờ sắc thái dí dỏm, châm biếm",
      "Kiến tạo âm hưởng trang trọng, uy nghi, thiêng liêng tương xứng với tầm vóc một bản tuyên ngôn độc lập quốc gia",
      "Tạo không khí thân mật suồng sã như lời nói chuyện giữa bạn bè thân thiết",
      "Làm giảm đi giá trị lịch sử và ý nghĩa chính trị của văn bản"
    ],
    "correctIndex": 1,
    "hint": "Gắn kết lựa chọn từ vựng với mục đích giao tiếp trang trọng của thể cáo.",
    "explanation": "Lớp từ Hán Việt giàu tính biểu tượng lịch sử giúp nâng tầm khí phách hùng tráng và uy nghiêm cho tác phẩm."
  },
  {
    "id": "L10_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Từ Hán Việt, trích dẫn & Cước chú",
    "category": "application",
    "difficulty": "medium",
    "question": "Trường hợp nào sau đây là ví dụ của việc 'lạm dụng từ Hán Việt' làm giảm tính tự nhiên trong giao tiếp đời thường?",
    "options": [
      "Viết thư thăm bạn thân: 'Tại hạ vô cùng phấn khởi khi được chiêm ngưỡng dung nhan bằng hữu trong tiết trời thu'",
      "Dùng từ 'hiền tài là nguyên khí của quốc gia' trong bài văn nghị luận về giáo dục",
      "Dùng từ 'độc lập, chủ quyền, toàn vẹn lãnh thổ' trong văn bản pháp lý",
      "Dùng từ 'tử trận, hy sinh' khi tưởng niệm các anh hùng liệt sĩ"
    ],
    "correctIndex": 0,
    "hint": "Tìm câu văn đặt từ ngữ quá cổ kính, trang trọng vào hoàn cảnh giao tiếp thân mật.",
    "explanation": "Sử dụng từ Hán Việt hiệu quả đòi hỏi phải đúng phong cách, đúng đối tượng giao tiếp và đúng ngữ cảnh."
  },
  {
    "id": "L10_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Từ Hán Việt, trích dẫn & Cước chú",
    "category": "application",
    "difficulty": "medium",
    "question": "Sự khác nhau giữa 'trích dẫn trực tiếp' và 'trích dẫn gián tiếp' là gì?",
    "options": [
      "Trích dẫn trực tiếp chép nguyên văn và đặt trong ngoặc kép; trích dẫn gián tiếp diễn đạt lại ý kiến bằng lời văn của mình nhưng vẫn phải ghi rõ nguồn tác giả",
      "Trích dẫn gián tiếp cho phép tự ý bịa thêm số liệu khác bản gốc",
      "Chỉ có văn học dân gian mới dùng được hai loại trích dẫn này",
      "Trích dẫn trực tiếp không cần ghi nguồn; trích dẫn gián tiếp bắt buộc bỏ dấu chấm câu"
    ],
    "correctIndex": 0,
    "hint": "Dù trực tiếp hay gián tiếp, nguyên tắc cốt lõi đều là trung thực với ý gốc và ghi nguồn.",
    "explanation": "Phối hợp linh hoạt hai cách trích dẫn giúp bài viết vừa chính xác học thuật vừa mạch lạc, tự nhiên."
  },
  {
    "id": "L10_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Từ Hán Việt, trích dẫn & Cước chú",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi viết một báo cáo nghiên cứu văn học lớp 10, danh mục 'Tài liệu tham khảo' ở cuối báo cáo thường được sắp xếp theo nguyên tắc nào để dễ tra cứu?",
    "options": [
      "Sắp xếp ngẫu nhiên theo cảm tính của người viết",
      "Chỉ ghi tên các cuốn sách có bìa màu đẹp nhất",
      "Sắp xếp theo thứ tự bảng chữ cái (A–Z) tên tác giả (hoặc tên tài liệu) kèm đầy đủ thông tin năm xuất bản, nhan đề, nhà xuất bản",
      "Đặt toàn bộ tên sách viết liền thành một câu dài không dấu phẩy"
    ],
    "correctIndex": 2,
    "hint": "Quy chuẩn khoa học giúp bất kỳ người đọc nào cũng tìm lại được nguồn tư liệu gốc.",
    "explanation": "Chuẩn hóa danh mục tài liệu tham khảo rèn luyện tư duy học thuật nghiêm túc và tính minh bạch trong nghiên cứu."
  },
  {
    "id": "L10_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Từ Hán Việt, trích dẫn & Cước chú",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đánh dấu câu nào thể hiện đúng ý nghĩa của yếu tố Hán Việt 'nhân' trong cặp từ 'nhân dân' và 'nhân quả'?",
    "options": [
      "Là hai yếu tố đồng âm khác nghĩa: 'nhân' trong 'nhân dân' nghĩa là người, 'nhân' trong 'nhân quả' nghĩa là nguyên nhân, gốc rễ",
      "Đều mang nghĩa là phép tính nhân trong toán học",
      "Đều chỉ loài cây trồng lâu năm ở phương Bắc",
      "Đều mang cùng một nghĩa duy nhất là lòng yêu thương"
    ],
    "correctIndex": 0,
    "hint": "Tiếng Việt có rất nhiều yếu tố Hán Việt đồng âm nhưng nghĩa gốc khác xa nhau.",
    "explanation": "Phân biệt chuẩn xác các yếu tố Hán Việt đồng âm giúp tránh suy diễn sai lệch nghĩa của từ ghép."
  },
  {
    "id": "L10_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành Tiếng Việt: Từ Hán Việt, trích dẫn & Cước chú",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong văn bản 'Hiền tài là nguyên khí của quốc gia', tác giả sử dụng từ 'vun trồng', 'bồi đắp' kết hợp từ Hán Việt 'nguyên khí', 'thịnh suy' mang lại hiệu quả gì?",
    "options": [
      "Tạo sự mâu thuẫn không thể hiểu nổi giữa tiếng Việt và chữ Hán",
      "Làm cho khái niệm chính trị trừu tượng trở nên sinh động, gần gũi như sự chăm sóc mầm sống nhưng vẫn giữ trọn vẻ uy nghiêm",
      "Chứng minh tác phẩm thực chất là một bản hướng dẫn trồng cây nông nghiệp",
      "Khẳng định người viết không phân biệt được nghĩa của hai loại từ"
    ],
    "correctIndex": 1,
    "hint": "Chú ý sự hòa quyện tinh tế giữa từ thuần Việt giàu hình ảnh và từ Hán Việt giàu khái quát.",
    "explanation": "Sự đan xen nhuần nhuyễn hai lớp từ giúp văn bản vừa giàu sức biểu cảm vừa sâu sắc triết lý."
  },
  {
    "id": "L10_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng đọc hiểu văn bản: Thể loại, ngôi kể & Điểm nhìn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong kỹ năng đọc hiểu, phương thức biểu đạt chính của một văn bản dùng lí lẽ, bằng chứng để thuyết phục người đọc về một vấn đề đúng/sai là gì?",
    "options": [
      "Nghị luận",
      "Biểu cảm",
      "Miêu tả",
      "Tự sự"
    ],
    "correctIndex": 0,
    "hint": "Nhớ phân biệt 6 phương thức biểu đạt: tự sự, miêu tả, biểu cảm, nghị luận, thuyết minh, hành chính – công vụ.",
    "explanation": "Văn bản nghị luận tập trung làm sáng tỏ quan điểm, thái độ đánh giá thông qua lập luận logic."
  },
  {
    "id": "L10_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng đọc hiểu văn bản: Thể loại, ngôi kể & Điểm nhìn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Người kể chuyện xưng 'tôi' trực tiếp tham gia hoặc chứng kiến các sự việc trong truyện thuộc ngôi kể nào?",
    "options": [
      "Ngôi thứ nhất",
      "Ngôi thứ ba toàn tri",
      "Ngôi thứ ba hạn tri",
      "Ngôi thứ hai gián tiếp"
    ],
    "correctIndex": 0,
    "hint": "Dấu hiệu nhận biết rõ nhất là sự xuất hiện của đại từ xưng hô 'tôi', 'chúng tôi'.",
    "explanation": "Ngôi thứ nhất tạo độ chân thực, gần gũi và giúp bộc lộ trực tiếp suy nghĩ, cảm xúc riêng của người kể."
  },
  {
    "id": "L10_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng đọc hiểu văn bản: Thể loại, ngôi kể & Điểm nhìn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Câu hỏi đọc hiểu yêu cầu 'Xác định thông điệp có ý nghĩa nhất đối với anh/chị từ văn bản trên' thuộc mức độ tư duy nào?",
    "options": [
      "Mức độ vận dụng / liên hệ thực tiễn đòi hỏi rút ra bài học sâu sắc và giải thích lý do hợp lý",
      "Mức độ sao chép nguyên văn câu đầu tiên của đoạn trích",
      "Mức độ liệt kê tiểu sử của người biên tập sách",
      "Mức độ đếm số lượng dòng thơ trong ngữ liệu"
    ],
    "correctIndex": 0,
    "hint": "Phải nêu rõ thông điệp gắn sát với văn bản VÀ lý giải ngắn gọn vì sao nó có ý nghĩa.",
    "explanation": "Câu hỏi vận dụng kiểm tra năng lực đối thoại giữa tác phẩm với đời sống và bản lĩnh tư duy độc lập của người đọc."
  },
  {
    "id": "L10_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng đọc hiểu văn bản: Thể loại, ngôi kể & Điểm nhìn",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm mạnh nổi bật nhất của 'người kể chuyện ngôi thứ ba toàn tri' trong văn bản tự sự là gì?",
    "options": [
      "Chỉ được phép kể lại những gì mắt nhìn thấy bên ngoài một nhân vật duy nhất",
      "Làm người đọc hoàn toàn không biết được tên của các nhân vật",
      "Chỉ có thể dùng cho truyện ngắn dài dưới một trang giấy",
      "Có thể quan sát bao quát mọi không gian, thời gian và thấu hiểu suy nghĩ thầm kín bên trong của tất cả các nhân vật"
    ],
    "correctIndex": 3,
    "hint": "Người kể toàn tri giống như người đứng cao nhìn bao quát toàn bộ bức tranh câu chuyện.",
    "explanation": "Lối kể ngôi thứ ba toàn tri mang lại góc nhìn rộng mở, khách quan và khả năng soi chiếu đa chiều tâm lý nhân vật."
  },
  {
    "id": "L10_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng đọc hiểu văn bản: Thể loại, ngôi kể & Điểm nhìn",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi gặp một ngữ liệu thơ MỚI trong đề thi đọc hiểu, thao tác đầu tiên giúp nhanh chóng nắm bắt 'nhân vật trữ tình' và 'mạch cảm xúc' là gì?",
    "options": [
      "Đọc trọn vẹn cả bài kết hợp chú ý nhan đề, đại từ xưng hô, các từ ngữ bộc lộ cảm xúc và hình ảnh trung tâm xuyên suốt",
      "Chỉ đọc duy nhất một chữ cuối cùng của mỗi dòng thơ",
      "Áp đặt ngay nội dung một bài thơ khác đã học thuộc lòng vào ngữ liệu mới",
      "Bỏ qua nội dung và chỉ đếm xem bài thơ có bao nhiêu dấu phẩy"
    ],
    "correctIndex": 0,
    "hint": "Luôn bám sát tín hiệu nghệ thuật trực tiếp có mặt trong văn bản ngữ liệu.",
    "explanation": "Đọc tổng thể giúp nhận diện đúng giọng điệu chủ đạo, sự chuyển biến cảm xúc và thông điệp ẩn sâu."
  },
  {
    "id": "L10_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng đọc hiểu văn bản: Thể loại, ngôi kể & Điểm nhìn",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu hỏi đọc hiểu 'Theo tác giả, yếu tố nào giúp con người vượt qua thất bại?', nguyên tắc trả lời đạt điểm tối đa là gì?",
    "options": [
      "Tự suy diễn ý riêng trái ngược hoàn toàn với quan điểm tác giả nêu",
      "Chép lại nguyên cả đoạn văn dài hai mươi dòng mà không chọn lọc",
      "Chỉ trả lời 'Không biết' vì chưa từng học bài này trên lớp",
      "Bám sát trực tiếp thông tin có trong văn bản ngữ liệu, trích dẫn hoặc diễn đạt lại chính xác, ngắn gọn đúng trọng tâm"
    ],
    "correctIndex": 3,
    "hint": "Cụm từ 'Theo tác giả' là tín hiệu yêu cầu khai thác thông tin hiển ngôn trong ngữ liệu.",
    "explanation": "Phân biệt rõ câu hỏi tìm ý 'theo tác giả' (lấy từ văn bản) và câu hỏi nêu 'ý kiến cá nhân' giúp tránh mất điểm đáng tiếc."
  },
  {
    "id": "L10_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng đọc hiểu văn bản: Thể loại, ngôi kể & Điểm nhìn",
    "category": "application",
    "difficulty": "medium",
    "question": "Mối quan hệ giữa 'chủ đề' và 'nhan đề' của một văn bản đọc hiểu thường như thế nào?",
    "options": [
      "Nhan đề luôn cố tình đánh lạc hướng và hoàn toàn không liên quan tới nội dung",
      "Chủ đề chỉ xuất hiện ở câu cuối cùng và không bao giờ gắn với nhan đề",
      "Nhan đề thường gợi mở, cô đọng, định hướng nội dung cốt lõi và cảm hứng chủ đạo bao trùm toàn văn bản",
      "Chỉ có văn bản thông tin mới cần đặt nhan đề còn thơ và truyện thì không"
    ],
    "correctIndex": 2,
    "hint": "Nhớ lại ý nghĩa các nhan đề giàu sức gợi như 'Mùa xuân chín', 'Dưới bóng hoàng lan', 'Bình Ngô đại cáo'.",
    "explanation": "Giải mã nhan đề là chiếc chìa khóa đầu tiên và hiệu quả nhất mở cánh cửa ý nghĩa văn bản."
  },
  {
    "id": "L10_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng đọc hiểu văn bản: Thể loại, ngôi kể & Điểm nhìn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi một tác phẩm truyện hiện đại có sự 'dịch chuyển điểm nhìn' giữa nhiều nhân vật khác nhau, tác dụng nghệ thuật lớn nhất là gì?",
    "options": [
      "Nhằm tiết kiệm thời gian không cần miêu tả bối cảnh không gian",
      "Làm câu chuyện mất hết mọi giá trị nhân văn sâu sắc",
      "Khiến người đọc rối loạn vì tác giả quên mất mình đang kể chuyện của ai",
      "Soi chiếu sự kiện và con người từ nhiều góc độ đa diện, phá vỡ cái nhìn một chiều và làm giàu chiều sâu tâm lý, khách quan"
    ],
    "correctIndex": 3,
    "hint": "Đa điểm nhìn tạo nên tính 'đối thoại' sinh động của văn học hiện đại.",
    "explanation": "Sự luân chuyển điểm nhìn phản ánh bản chất phức tạp, đa chiều của cuộc đời thực và tâm lý con người."
  },
  {
    "id": "L10_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng đọc hiểu văn bản: Thể loại, ngôi kể & Điểm nhìn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để nhận xét thuyết phục về 'thái độ/tình cảm của tác giả' trong một ngữ liệu nghị luận hoặc trữ tình, căn cứ vững chắc nhất là:",
    "options": [
      "Suy đoán ngẫu nhiên dựa vào năm sinh của tác giả",
      "Đếm xem trong văn bản có bao nhiêu tên riêng nước ngoài",
      "Hệ thống từ ngữ biểu cảm, giọng điệu, cách lựa chọn hình ảnh, biện pháp tu từ và cách đánh giá vấn đề xuyên suốt văn bản",
      "Chỉ dựa duy nhất vào bức ảnh chân dung tác giả in trên bìa sách"
    ],
    "correctIndex": 2,
    "hint": "Thái độ của tác giả luôn hiện hình trực tiếp qua lựa chọn ngôn từ.",
    "explanation": "Mọi nhận xét về tư tưởng, tình cảm đều phải có chứng cứ ngôn ngữ cụ thể từ văn bản làm chỗ dựa."
  },
  {
    "id": "L10_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng đọc hiểu văn bản: Thể loại, ngôi kể & Điểm nhìn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cách diễn đạt nào sau đây là chuẩn mực nhất khi trả lời câu hỏi 'Anh/chị có đồng tình với quan điểm của tác giả không? Vì sao?'?",
    "options": [
      "Nêu rõ lập trường (đồng tình / đồng tình một phần / không đồng tình) và đưa ra 2–3 lí lẽ logic, thuyết phục, phù hợp chuẩn mực đạo đức – thực tiễn",
      "Chỉ ghi duy nhất một chữ 'Có' hoặc 'Không' mà không giải thích gì thêm",
      "Phản bác gay gắt tác giả bằng ngôn ngữ xúc phạm cảm tính",
      "Chép lại nguyên xi câu hỏi của đề bài làm câu trả lời"
    ],
    "correctIndex": 0,
    "hint": "Ở câu hỏi mở, chất lượng lập luận 'Vì sao?' mới quyết định điểm số.",
    "explanation": "Tư duy phản biện văn minh đòi hỏi quan điểm rõ ràng đi kèm căn cứ thuyết phục và góc nhìn đa chiều."
  },
  {
    "id": "L10_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận phân tích, đánh giá tác phẩm văn học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bố cục ba phần chuẩn mực của một bài văn nghị luận phân tích, đánh giá một tác phẩm văn học (thơ hoặc truyện) gồm:",
    "options": [
      "Kể lại nguyên xi từ đầu đến cuối cốt truyện mà không cần nhận xét",
      "Mở bài chép thơ, Thân bài vẽ sơ đồ, Kết bài đặt câu hỏi trắc nghiệm",
      "Chỉ viết một đoạn văn duy nhất dài ba trang không xuống dòng",
      "Mở bài (giới thiệu tác giả, tác phẩm, nêu vấn đề/đánh giá chung), Thân bài (phân tích, đánh giá nội dung và nghệ thuật), Kết bài (khẳng định giá trị, sức sống và cảm nghĩ)"
    ],
    "correctIndex": 3,
    "hint": "Ba phần rõ ràng giúp người đọc theo dõi mạch phân tích logic.",
    "explanation": "Cấu trúc Mở – Thân – Kết bảo đảm tính hoàn chỉnh, chặt chẽ và dễ theo dõi cho bài nghị luận văn học."
  },
  {
    "id": "L10_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận phân tích, đánh giá tác phẩm văn học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Sai lầm lớn nhất học sinh thường mắc phải khi viết bài nghị luận phân tích một tác phẩm TRUYỆN là gì?",
    "options": [
      "Đánh giá giá trị nhân văn mà câu chuyện gửi gắm",
      "Sa đà vào việc kể lại cốt truyện (tóm tắt dài dòng) thay vì phân tích đặc sắc nghệ thuật, tình huống, nhân vật và chủ đề",
      "Nhận xét vai trò của ngôi kể và điểm nhìn trần thuật",
      "Trích dẫn chính xác lời thoại tiêu biểu của nhân vật để làm bằng chứng"
    ],
    "correctIndex": 1,
    "hint": "Phân tích ≠ tóm tắt kể lể diễn biến sự việc.",
    "explanation": "Kể chuyện chỉ dùng rất gọn làm điểm tựa; trọng tâm bài nghị luận phải là lý giải 'cái hay, cái đẹp và ý nghĩa'."
  },
  {
    "id": "L10_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận phân tích, đánh giá tác phẩm văn học",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi phân tích một bài THƠ trữ tình, nhóm yếu tố hình thức nghệ thuật nào cần được ưu tiên khai thác sát đặc trưng thể loại?",
    "options": [
      "Bảng thống kê số liệu kinh tế và tài liệu tham khảo khoa học",
      "Thể thơ, vần, nhịp, hệ thống hình ảnh, từ ngữ đắt giá, biện pháp tu từ và giọng điệu cảm xúc",
      "Các chỉ dẫn ánh sáng sân khấu và tiếng đế của khán giả",
      "Số lượng nhân vật phản diện, diễn biến trận đánh và điểm nhìn ngôi thứ ba"
    ],
    "correctIndex": 1,
    "hint": "Thơ lay động người đọc bằng nhạc tính, hình ảnh gợi cảm và sức nén ngôn từ.",
    "explanation": "Bám sát đặc trưng thi pháp thể loại giúp bài phân tích thơ chạm đúng 'hồn' nghệ thuật của tác phẩm."
  },
  {
    "id": "L10_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận phân tích, đánh giá tác phẩm văn học",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong phần Thân bài khi phân tích một tác phẩm văn học, trình tự lập luận chặt chẽ và giàu sức thuyết phục nhất là:",
    "options": [
      "Bỏ qua phần nghệ thuật vì cho rằng hình thức không liên quan đến nội dung",
      "Tách rời hoàn toàn hai đoạn: đoạn đầu chỉ nói ý nghĩa chung chung không dẫn chứng, đoạn cuối liệt kê tên biện pháp tu từ",
      "Chỉ sao chép cảm nhận chủ quan mà không cần dựa vào bất kỳ câu chữ nào của tác phẩm",
      "Triển khai thành từng luận điểm rõ ràng; ở mỗi luận điểm kết hợp hài hòa giữa phân tích nội dung ý nghĩa và bình giá hình thức nghệ thuật qua dẫn chứng cụ thể"
    ],
    "correctIndex": 3,
    "hint": "Nội dung và hình thức luôn là hai mặt thống nhất không thể tách rời của tác phẩm.",
    "explanation": "Phân tích cái hay của từ ngữ, nhịp điệu, điểm nhìn để làm sáng tỏ chủ đề tư tưởng là cách viết chuyên sâu nhất."
  },
  {
    "id": "L10_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận phân tích, đánh giá tác phẩm văn học",
    "category": "application",
    "difficulty": "medium",
    "question": "Chức năng của 'câu chủ đề' đặt ở đầu mỗi đoạn văn thân bài nghị luận văn học là gì?",
    "options": [
      "Nêu bật trực tiếp luận điểm trọng tâm của đoạn đó, định hướng rõ ràng cho toàn bộ lí lẽ và bằng chứng phía sau",
      "Thay thế hoàn toàn cho mọi dẫn chứng thơ hoặc văn xuôi",
      "Giới thiệu lại năm sinh năm mất của tác giả ở mọi đoạn văn",
      "Đưa ra một câu hỏi vui để làm giảm sự tập trung của người đọc"
    ],
    "correctIndex": 0,
    "hint": "Đọc lướt các câu chủ đề phải nắm được ngay bộ khung lập luận của cả bài viết.",
    "explanation": "Đoạn văn có câu chủ đề rõ ràng giúp bài viết sáng sủa, mạch lạc và nâng cao tính thuyết phục."
  },
  {
    "id": "L10_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận phân tích, đánh giá tác phẩm văn học",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm khác nhau cốt lõi giữa thao tác 'phân tích' và thao tác 'đánh giá' một tác phẩm văn học là gì?",
    "options": [
      "Phân tích chỉ dùng cho thơ còn đánh giá chỉ dùng cho truyện cười",
      "Đánh giá nghĩa là kể lại đầy đủ tiểu sử nhà xuất bản",
      "Phân tích là mổ xẻ các yếu tố nội dung – nghệ thuật để hiểu sâu cơ chế tạo nghĩa; đánh giá là khẳng định giá trị thẩm mỹ, đóng góp, sức sống và giới hạn (nếu có) của tác phẩm",
      "Hai thao tác này không hề liên quan gì với nhau"
    ],
    "correctIndex": 2,
    "hint": "Phân tích trả lời 'tác phẩm viết cái gì và viết như thế nào?'; đánh giá trả lời 'tác phẩm hay, mới, sâu sắc ở đâu?'.",
    "explanation": "Đề bài Ngữ Văn 10 nhấn mạnh kết hợp cả 'phân tích' (hiểu sâu) và 'đánh giá' (bình luận giá trị, vị thế)."
  },
  {
    "id": "L10_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận phân tích, đánh giá tác phẩm văn học",
    "category": "application",
    "difficulty": "medium",
    "question": "Thao tác 'so sánh liên hệ' (mở rộng sang một tác phẩm cùng đề tài hoặc cùng thời kỳ) trong bài nghị luận có tác dụng gì?",
    "options": [
      "Kéo dài số chữ bất chấp tác phẩm so sánh không có điểm tương đồng nào",
      "Làm loãng trọng tâm vì quên mất tác phẩm chính đang cần viết",
      "Chứng minh tất cả các nhà văn đều bắt chước nhau không ai sáng tạo",
      "Làm nổi bật nét độc đáo riêng, sáng tạo cá nhân của tác phẩm đang phân tích và tạo chiều sâu học thuật cho bài viết"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: khi phân tích mùa xuân trong 'Mùa xuân chín', liên hệ ngắn gọn với 'Chiều xuân' hoặc 'Cảnh ngày hè'.",
    "explanation": "Liên hệ so sánh hợp lý, tinh tế thể hiện vốn đọc phong phú và tư duy thẩm mỹ sâu sắc."
  },
  {
    "id": "L10_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận phân tích, đánh giá tác phẩm văn học",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cách mở bài nào dưới đây được đánh giá cao nhất cho bài nghị luận phân tích bài thơ 'Thu hứng' (Đỗ Phủ)?",
    "options": [
      "Bắt đầu bằng câu 'Hôm nay cô giáo cho em đề bài phân tích bài Thu hứng'",
      "Chép nguyên bài thơ 'Cảnh ngày hè' rồi mới nhắc tới Đỗ Phủ ở cuối trang",
      "Mở đầu bằng một câu ca dao hài hước không liên quan tới cảm xúc mùa thu",
      "Dẫn dắt từ chủ đề mùa thu trong thi ca phương Đông hoặc nỗi đau nhân thế thời loạn, sau đó giới thiệu tự nhiên tên tác giả, hoàn cảnh và vẻ đẹp trầm uất của bài thơ"
    ],
    "correctIndex": 3,
    "hint": "Mở bài hay cần tạo ấn tượng thẩm mỹ, đúng tinh thần bài thơ và đi thẳng vào vấn đề.",
    "explanation": "Dẫn dắt từ mạch đề tài hoặc cảm hứng thi ca giúp mở bài trang trọng, lôi cuốn và định hướng đúng trọng tâm."
  },
  {
    "id": "L10_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận phân tích, đánh giá tác phẩm văn học",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi trích dẫn bằng chứng thơ vào bài văn phân tích, quy tắc trình bày khoa học nhất là gì?",
    "options": [
      "Trích dẫn chính xác từng chữ, đúng dấu câu (nếu nhiều dòng có thể xuống dòng lùi vào hoặc dùng dấu gạch chéo) và ngay sau đó phân tích trực tiếp tín hiệu nghệ thuật của câu trích",
      "Không bao giờ dùng dấu ngoặc kép khi lồng ghép câu thơ vào giữa đoạn văn",
      "Chép cả bài thơ tám câu mà không bình giải bất kỳ câu nào",
      "Trích dẫn đại khái theo trí nhớ dù sai hẳn từ khóa quan trọng"
    ],
    "correctIndex": 0,
    "hint": "Chính xác đến từng nhãn tự mới tạo nên uy tín phân tích.",
    "explanation": "Phân tích sát vào từng 'điểm sáng ngôn từ' đã trích tạo sức thuyết phục trực tiếp và giàu cảm xúc."
  },
  {
    "id": "L10_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận phân tích, đánh giá tác phẩm văn học",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một kết bài xuất sắc cho bài nghị luận phân tích, đánh giá tác phẩm văn học cần đạt yêu cầu nào?",
    "options": [
      "Mở ra một luận điểm hoàn toàn mới chưa từng được nhắc tới ở thân bài",
      "Lặp lại nguyên văn không thiếu một chữ nào của đoạn mở bài",
      "Viết vội vàng một câu cụt lủn 'Bài thơ này hay lắm, em xin hết!'",
      "Khẳng định lại giá trị nội dung – nghệ thuật, sức sống bền lâu của tác phẩm và gợi mở dư âm suy ngẫm, bài học tâm hồn cho người đọc hôm nay"
    ],
    "correctIndex": 3,
    "hint": "Kết bài khép lại lập luận nhưng mở ra cảm xúc ngân vang trong lòng người đọc.",
    "explanation": "Sự cô đọng, sâu lắng và giàu tính nhân văn ở đoạn kết nâng tầm giá trị trọn vẹn cho cả bài viết."
  },
  {
    "id": "L10_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận xã hội & Báo cáo nghiên cứu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong bài luận thuyết phục người khác từ bỏ một thói quen hay quan niệm (nghị luận xã hội lớp 10), thái độ lập luận phù hợp nhất là gì?",
    "options": [
      "Kể chuyện cổ tích thần kỳ không liên quan tới vấn đề xã hội",
      "Chỉ trích gay gắt, dùng lời lẽ mỉa mai, áp đặt ý kiến cá nhân",
      "Tôn trọng, khách quan, chân thành, có lý có tình, kết hợp chỉ ra tác hại thực tế và đề xuất giải pháp khả thi",
      "Né tránh nêu rõ quan điểm của mình vì sợ người khác phản đối"
    ],
    "correctIndex": 2,
    "hint": "Muốn 'thuyết phục' người khác thay đổi, lý lẽ sắc bén phải đi kèm sự thiện chí tôn trọng.",
    "explanation": "Văn hóa tranh biện văn minh tạo thiện cảm để người đọc sẵn sàng lắng nghe và thay đổi nhận thức."
  },
  {
    "id": "L10_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận xã hội & Báo cáo nghiên cứu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Các phần cấu trúc cơ bản của một 'báo cáo kết quả nghiên cứu về một vấn đề' thường bao gồm:",
    "options": [
      "Mở bài tả cảnh, Thân bài kể chuyện, Kết bài viết thơ tự do",
      "Chỉ gồm hai dòng tiêu đề và chữ ký người viết",
      "Nhan đề, Tóm tắt/Đặt vấn đề (lí do, mục tiêu, phương pháp), Kết quả nghiên cứu (các luận điểm, số liệu, hình ảnh), Kết luận và Tài liệu tham khảo",
      "Danh sách câu hỏi trắc nghiệm và đáp án chấm điểm"
    ],
    "correctIndex": 2,
    "hint": "Đây là văn bản mang tính khoa học học đường, đòi hỏi quy chuẩn rõ ràng.",
    "explanation": "Bố cục chuẩn xác giúp người đọc theo dõi đầy đủ quá trình nghiên cứu, nguồn dữ liệu và kết luận rút ra."
  },
  {
    "id": "L10_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận xã hội & Báo cáo nghiên cứu",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong một bài nghị luận xã hội, bước 'Bàn luận mở rộng / Phản đề' có vai trò gì?",
    "options": [
      "Giúp cái nhìn trở nên toàn diện, sâu sắc hơn bằng cách chỉ ra ngoại lệ, bác bỏ quan điểm lệch lạc và phòng ngừa hiểu sai cực đoan",
      "Tự mâu thuẫn hoàn toàn làm sụp đổ luận điểm chính do mình vừa nêu",
      "Thay thế hoàn toàn cho phần giải thích khái niệm và dẫn chứng",
      "Kéo dài bài văn bằng những câu chuyện đùa hài hước"
    ],
    "correctIndex": 0,
    "hint": "Tư duy phản biện đòi hỏi biết nhìn nhận vấn đề từ nhiều chiều khác nhau.",
    "explanation": "Phản đề đúng chỗ chứng tỏ sự chín chắn, khách quan và chặt chẽ trong tư duy lập luận của người viết."
  },
  {
    "id": "L10_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận xã hội & Báo cáo nghiên cứu",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi viết bài luận thuyết phục bạn bè từ bỏ thói quen 'trì hoãn trong học tập', bằng chứng nào dưới đây có sức thuyết phục cao nhất?",
    "options": [
      "Một bài thơ nói về mùa thu buồn bã",
      "Số liệu nghiên cứu tâm lý về tác hại của trì hoãn, dẫn chứng thực tế dễ liên hệ của học sinh và hiệu quả tích cực của các phương pháp quản lý thời gian",
      "Lời than vãn cảm tính rằng học tập vốn rất mệt mỏi",
      "Một câu nói truyền miệng không rõ nguồn gốc trên diễn đàn ẩn danh"
    ],
    "correctIndex": 1,
    "hint": "Bằng chứng càng sát thực tiễn đời sống người đọc và đáng tin cậy thì sức thuyết phục càng lớn.",
    "explanation": "Phối hợp bằng chứng khoa học với trải nghiệm gần gũi giúp người đọc thấy rõ lợi ích thực tế của việc thay đổi."
  },
  {
    "id": "L10_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận xã hội & Báo cáo nghiên cứu",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đặt 'câu hỏi nghiên cứu' cho báo cáo học đường lớp 10 (ví dụ về nghệ thuật Chèo hoặc thơ Hai-cư), tiêu chí quan trọng nhất là gì?",
    "options": [
      "Câu hỏi càng mơ hồ, bao trùm cả lịch sử nhân loại càng tốt",
      "Câu hỏi phải cụ thể, vừa sức, rõ phạm vi khảo sát và có thể giải đáp bằng tư liệu, bằng chứng xác thực",
      "Câu hỏi không cần liên quan đến đề tài nghiên cứu đã chọn",
      "Câu hỏi chỉ trả lời đơn giản bằng một chữ 'Có' hoặc 'Không'"
    ],
    "correctIndex": 1,
    "hint": "Phạm vi quá rộng khiến báo cáo trở nên hời hợt, không thể đi sâu.",
    "explanation": "Câu hỏi nghiên cứu rõ nét đóng vai trò la bàn dẫn đường cho toàn bộ quá trình thu thập tư liệu và phân tích."
  },
  {
    "id": "L10_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận xã hội & Báo cáo nghiên cứu",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao trong bài nghị luận xã hội, phần 'Liên hệ bản thân và giải pháp hành động' cần cụ thể, thực tế thay vì khẩu hiệu sáo rỗng?",
    "options": [
      "Vì khẩu hiệu ngắn luôn làm bài văn bị trừ hết điểm ngữ pháp",
      "Vì giải pháp khả thi (bắt đầu từ hành động nhỏ hàng ngày) mới chứng minh người viết thực sự suy nghĩ nghiêm túc và có thể truyền cảm hứng hành động",
      "Vì giám khảo cấm không cho viết những lời khuyên tích cực",
      "Vì người trẻ không thể thực hiện bất kỳ thay đổi nào cho xã hội"
    ],
    "correctIndex": 1,
    "hint": "So sánh 'em sẽ cố gắng hết mình' với 'lập kế hoạch 25 phút học tập trung mỗi ngày'.",
    "explanation": "Hành động cụ thể, chân thành làm cho bài nghị luận chạm đất, sống động và giàu sức lan tỏa."
  },
  {
    "id": "L10_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận xã hội & Báo cáo nghiên cứu",
    "category": "application",
    "difficulty": "medium",
    "question": "Việc đưa bảng biểu hoặc hình ảnh minh họa vào 'báo cáo kết quả nghiên cứu' cần tuân thủ nguyên tắc nào?",
    "options": [
      "Mỗi bảng/hình phải có số thứ tự, tên gọi, chú thích nguồn rõ ràng và gắn liền trực tiếp với nội dung phân tích trong bài",
      "Chèn thật nhiều ảnh trang trí đẹp mắt dù không liên quan đến chủ đề",
      "Không cần ghi nguồn ảnh dù lấy từ sách hoặc trang web của người khác",
      "Xóa sạch chữ viết và chỉ nộp một tập ảnh rời rạc"
    ],
    "correctIndex": 0,
    "hint": "Kênh hình trong báo cáo khoa học luôn phải phục vụ luận điểm và minh bạch nguồn gốc.",
    "explanation": "Tuân thủ chuẩn mực trình bày giúp báo cáo chuyên nghiệp, trực quan và có độ tin cậy cao."
  },
  {
    "id": "L10_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận xã hội & Báo cáo nghiên cứu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nguyên tắc 'ngôn ngữ khách quan, trung tính' trong báo cáo nghiên cứu khác với phong cách nghị luận biểu cảm ở điểm nào?",
    "options": [
      "Báo cáo chỉ dùng toàn câu cảm thán kết thúc bằng dấu chấm than",
      "Báo cáo sử dụng dày đặc các biện pháp nói quá và ẩn dụ thơ ca",
      "Báo cáo tuyệt đối không được phép đưa ra bất kỳ kết luận logic nào",
      "Báo cáo hạn chế tối đa từ ngữ cảm thán chủ quan, ưu tiên thuật ngữ chuẩn xác, cấu trúc mạch lạc, số liệu kiểm chứng và trích dẫn minh bạch"
    ],
    "correctIndex": 3,
    "hint": "Trong khoa học, sự chính xác và kiểm chứng được đứng trên cảm xúc cá nhân.",
    "explanation": "Phong cách khoa học học đường giữ vững sự tỉnh táo, đáng tin cậy cho những phát hiện nghiên cứu."
  },
  {
    "id": "L10_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận xã hội & Báo cáo nghiên cứu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi dự đoán trước 'ý kiến phản bác' của người không đồng tình trong bài luận thuyết phục, người viết nên xử lý như thế nào cho hiệu quả nhất?",
    "options": [
      "Bóp méo ý kiến của đối phương thành vô lý để dễ dàng chế giễu",
      "Ngay lập tức từ bỏ hoàn toàn luận điểm ban đầu của mình",
      "Chủ động nêu lại ý kiến ấy một cách công tâm, sau đó dùng lí lẽ sắc bén và bằng chứng xác đáng để giải tỏa băn khoăn và củng cố lập trường chính",
      "Cố tình lờ đi hoàn toàn giả vờ không có bất kỳ ý kiến trái chiều nào"
    ],
    "correctIndex": 2,
    "hint": "Đây là kỹ thuật lập luận bậc cao tạo sự tin cậy tuyệt đối cho người đọc.",
    "explanation": "Lắng nghe công bằng và giải đáp thuyết phục góc nhìn trái chiều thể hiện tư duy chín chắn và bản lĩnh phản biện."
  },
  {
    "id": "L10_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Kỹ năng viết nghị luận xã hội & Báo cáo nghiên cứu",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hành vi 'đạo văn' (plagiarism) khi làm báo cáo nghiên cứu được hiểu chính xác là gì?",
    "options": [
      "Sử dụng nguyên văn ý tưởng, câu chữ, số liệu hoặc hình ảnh của người khác mà không trích dẫn, không ghi nguồn khiến người đọc nhầm là sản phẩm tự tạo",
      "Đọc tham khảo nhiều cuốn sách khác nhau rồi tự viết bằng lập luận của mình kèm ghi nguồn đầy đủ",
      "Thảo luận nhóm với bạn bè để thống nhất dàn ý chung",
      "Đặt lời trích dẫn trong ngoặc kép và chú thích tên tác giả cuối trang"
    ],
    "correctIndex": 0,
    "hint": "Phân biệt rõ 'tham khảo hợp lệ có trích dẫn' và 'sao chép giấu nguồn'.",
    "explanation": "Chống đạo văn là nguyên tắc đạo đức cốt lõi bảo vệ sự trung thực trí tuệ và năng lực sáng tạo của người học."
  },
  {
    "id": "L10_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 1 (Đọc hiểu & Tiếng Việt)",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong câu 'Những vần thơ mượt mà của Hàn Mặc Tử đã vẽ nên một bức tranh mùa xuân chín đẹp đến nao lòng', cụm từ 'bức tranh mùa xuân chín' mang biện pháp tu từ nào?",
    "options": [
      "Liệt kê theo thứ tự thời gian",
      "Nói giảm nói tránh",
      "Hoán dụ lấy bộ phận chỉ toàn thể",
      "Ẩn dụ (gợi liên tưởng bức tranh giàu tạo hình, đầy sức sống của mùa xuân viên mãn)"
    ],
    "correctIndex": 3,
    "hint": "Cả 'vẽ nên bức tranh' và 'mùa xuân chín' đều là những hình ảnh ẩn dụ giàu chất họa.",
    "explanation": "Ẩn dụ chuyển đổi cảm giác làm cho mùa xuân hiện ra sống động, sắc nét và tràn đầy sức sống thẩm mỹ."
  },
  {
    "id": "L10_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 1 (Đọc hiểu & Tiếng Việt)",
    "category": "exam",
    "difficulty": "easy",
    "question": "Câu nào sau đây viết ĐÚNG ngữ pháp, không mắc lỗi thiếu chủ ngữ hay thiếu vị ngữ?",
    "options": [
      "Bằng trí tuệ sắc bén và tấm lòng yêu nước sâu nặng của Nguyễn Trãi.",
      "Qua đoạn trích 'Chiến thắng Mtao Mxây', tác giả dân gian đã khắc họa rực rỡ vẻ đẹp của người anh hùng Đăm Săn.",
      "Qua đoạn trích 'Chiến thắng Mtao Mxây' đã khắc họa rực rỡ vẻ đẹp của người anh hùng Đăm Săn.",
      "Vì thời tiết mưa gió kéo dài suốt cả buổi sáng ngày hôm nay."
    ],
    "correctIndex": 1,
    "hint": "Kiểm tra đầy đủ cả ba thành phần: Trạng ngữ (nếu có) – Chủ ngữ – Vị ngữ.",
    "explanation": "Chỉ câu thứ nhất có đầy đủ trạng ngữ ('Qua đoạn trích...'), chủ ngữ ('tác giả dân gian') và vị ngữ ('đã khắc họa...')."
  },
  {
    "id": "L10_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 1 (Đọc hiểu & Tiếng Việt)",
    "category": "exam",
    "difficulty": "easy",
    "question": "Phương thức biểu đạt chính của một bài báo trình bày số liệu và giải pháp bảo vệ rạn san hô ở biển Việt Nam là gì?",
    "options": [
      "Miêu tả thuần túy",
      "Tự sự hư cấu",
      "Thuyết minh (văn bản thông tin)",
      "Biểu cảm"
    ],
    "correctIndex": 2,
    "hint": "Mục đích chính là cung cấp tri thức khách quan, chính xác cho người đọc.",
    "explanation": "Bài viết khoa học phổ thông cung cấp dữ kiện, nguyên nhân và giải pháp thuộc kiểu văn bản thông tin/thuyết minh."
  },
  {
    "id": "L10_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 1 (Đọc hiểu & Tiếng Việt)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho hai câu thơ: 'Dẫu có đi xa đến tận cuối trời / Lòng con vẫn mãi hướng về bóng mẹ'. Hai câu thơ trên sử dụng cặp quan hệ từ gì và bộc lộ cảm xúc nào?",
    "options": [
      "Cặp quan hệ từ 'Nếu... thì...' chỉ giả thiết",
      "Cặp quan hệ từ 'Không những... mà còn...' chỉ tăng tiến",
      "Cặp quan hệ từ 'Vì... nên...' chỉ nguyên nhân – kết quả",
      "Cặp quan hệ từ 'Dẫu... vẫn...' chỉ quan hệ tương phản – nhượng bộ, khẳng định tình mẫu tử bền vững, không phai mờ trước khoảng cách"
    ],
    "correctIndex": 3,
    "hint": "Chú ý hai từ in đậm ở đầu mỗi dòng thơ.",
    "explanation": "Quan hệ tương phản nhấn mạnh sự kiên định, sâu nặng tuyệt đối của tình yêu thương hướng về mẹ."
  },
  {
    "id": "L10_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 1 (Đọc hiểu & Tiếng Việt)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong câu: 'Thân Nhân Trung – một bậc đại danh thần uyên bác thời Lê Sơ – đã soạn bài ký đề tên tiến sĩ năm 1484', thành phần giữa hai dấu gạch ngang có tác dụng gì?",
    "options": [
      "Là thành phần chêm xen nhằm giải thích, bổ sung thông tin về vị thế và tầm vóc của nhân vật Thân Nhân Trung",
      "Là lỗi thừa dấu câu cần phải xóa bỏ",
      "Là dấu hiệu đánh dấu phần bị tỉnh lược trong câu trích dẫn",
      "Là lời nói trực tiếp của nhân vật trong kịch bản chèo"
    ],
    "correctIndex": 0,
    "hint": "Nếu bỏ phần giữa hai dấu gạch ngang thì câu còn lại vẫn trọn vẹn chủ – vị.",
    "explanation": "Thành phần chêm xen làm rõ thông tin bối cảnh lịch sử một cách cô đọng mà không làm rườm rà nòng cốt câu."
  },
  {
    "id": "L10_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 1 (Đọc hiểu & Tiếng Việt)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Câu 'Buổi chiều quê, đàn sáo đen sà xuống cánh đồng lúa chín, tiếng hót rộn ràng vang vọng khắp không gian' mắc lỗi nào về logic cảm nhận không gian?",
    "options": [
      "Không mắc lỗi; câu văn miêu tả sinh động kết hợp hài hòa thị giác và thính giác",
      "Lỗi thiếu chủ ngữ hoàn toàn",
      "Lỗi sử dụng sai dấu ngoặc kép",
      "Lỗi lặp từ Hán Việt dày đặc"
    ],
    "correctIndex": 0,
    "hint": "Kiểm tra cả cấu trúc ngữ pháp lẫn sự phù hợp nghĩa trong câu.",
    "explanation": "Câu có đầy đủ trạng ngữ và hai vế chủ – vị liên kết mạch lạc, gợi bức tranh đồng quê tươi đẹp, sống động."
  },
  {
    "id": "L10_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 1 (Đọc hiểu & Tiếng Việt)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Cho đoạn trích đọc hiểu: 'Đọc sách không chỉ để tích lũy tri thức mà còn giúp con người rèn luyện khả năng thấu cảm với những số phận khác nhau'. Ý chính của câu văn này là:",
    "options": [
      "Khuyên con người chỉ cần đọc sách tiểu thuyết chứ không cần học khoa học",
      "Cho rằng người đọc sách không thể thấu hiểu cuộc sống thực tế",
      "Khẳng định giá trị kép của việc đọc sách: bồi đắp cả tri thức trí tuệ lẫn chiều sâu lòng nhân ái, đồng cảm",
      "Phê phán thói quen đọc sách vì tốn nhiều thời gian"
    ],
    "correctIndex": 2,
    "hint": "Chú ý cấu trúc liên kết tăng tiến 'không chỉ... mà còn...'.",
    "explanation": "Đoạn văn mở rộng ý nghĩa việc đọc sách từ tầng nhận thức đến tầng giáo dục tâm hồn nhân bản."
  },
  {
    "id": "L10_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 1 (Đọc hiểu & Tiếng Việt)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi đánh giá độ chuẩn xác của cách dùng từ trong câu: 'Bộ phim đã lột tả vô cùng sống động những khía cạnh tiêu cực và mặt xấu của lối sống thực dụng', nhận xét nào đúng nhất?",
    "options": [
      "Câu văn hoàn toàn mẫu mực vì lặp nghĩa càng nhiều càng tốt",
      "Mắc lỗi dùng sai đại từ xưng hô ngôi thứ nhất",
      "Mắc lỗi lặp nghĩa thừa từ vì 'khía cạnh tiêu cực' và 'mặt xấu' gần như đồng nghĩa; nên tinh gọn giữ một cụm",
      "Mắc lỗi thiếu vị ngữ ở cuối câu"
    ],
    "correctIndex": 2,
    "hint": "Cân nhắc tính cô đọng, gãy gọn của diễn đạt tiếng Việt.",
    "explanation": "Tinh gọn từ ngữ thừa giúp câu văn súc tích, chính xác và chuyên nghiệp hơn."
  },
  {
    "id": "L10_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 1 (Đọc hiểu & Tiếng Việt)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Đọc câu thơ ngắn: 'Lá rơi không tiếng động / Trăng nghiêng qua thềm vắng / Gió khẽ ru hồn đêm'. Biện pháp nghệ thuật nào nổi bật tạo nên vẻ đẹp tĩnh lặng u huyền?",
    "options": [
      "Thủ pháp nói ngược châm biếm trào phúng thói đời",
      "Thủ pháp phóng đại dữ dội tầm vóc vũ trụ như trong sử thi chiến trận",
      "Chấm phá hình ảnh cực giản, lấy động thật nhẹ ('lá rơi', 'gió khẽ') để tôn vinh chiều sâu tĩnh mịch kết hợp nhân hóa ('ru hồn đêm')",
      "Hệ thống điển tích lịch sử phức tạp khó hiểu"
    ],
    "correctIndex": 2,
    "hint": "Liên tưởng đến thi pháp cô đọng của thơ Hai-cư và thơ Đường.",
    "explanation": "Những nét vẽ mong manh, khẽ khàng cùng phép nhân hóa gợi cảm thức thư thái, sâu lắng mang đậm mỹ cảm Á Đông."
  },
  {
    "id": "L10_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 1 (Đọc hiểu & Tiếng Việt)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong kỹ năng đọc hiểu văn bản nghị luận, nếu phát hiện tác giả đưa ra nhận định tuyệt đối hóa ('mọi người đều...', 'không ai có thể...') nhưng chỉ dựa vào duy nhất một ví dụ cá nhân, em cần đánh giá gì?",
    "options": [
      "Lập luận mắc lỗi khái quát vội vã (bằng chứng chưa đủ độ tin cậy và tính đại diện để chứng minh cho luận điểm quá rộng)",
      "Đó là bằng chứng khoa học tuyệt đối không thể nghi ngờ",
      "Tác giả sử dụng thành công phép nói giảm nói tránh",
      "Đoạn văn thuộc thể loại thần thoại suy nguyên"
    ],
    "correctIndex": 0,
    "hint": "Kỹ năng tư duy phản biện giúp phát hiện lỗ hổng trong lập luận của người khác.",
    "explanation": "Nhận diện lỗi khái quát vội vã là năng lực cốt lõi để đánh giá khách quan độ tin cậy của thông tin và nghị luận."
  },
  {
    "id": "L10_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 2 (Tổng hợp cả năm)",
    "category": "exam",
    "difficulty": "easy",
    "question": "Tác phẩm nào dưới đây là đại diện tiêu biểu cho thể loại THẦN THOẠI SUY NGUYÊN của Việt Nam?",
    "options": [
      "Thần Trụ Trời",
      "Đăm Săn",
      "Bình Ngô đại cáo",
      "Quan Âm Thị Kính"
    ],
    "correctIndex": 0,
    "hint": "Tác phẩm lý giải nguồn gốc tách rời giữa trời và đất thuở hồng hoang.",
    "explanation": "'Thần Trụ Trời' phản ánh nhận thức nguyên sơ kỳ vĩ của người Việt cổ về quá trình tạo lập vũ trụ."
  },
  {
    "id": "L10_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 2 (Tổng hợp cả năm)",
    "category": "exam",
    "difficulty": "easy",
    "question": "Nhân vật nào dưới đây KHÔNG thuộc kho tàng sử thi cổ đại thế giới hoặc Việt Nam đã học ở lớp 10?",
    "options": [
      "Ra-ma",
      "Thị Mầu",
      "Ô-đi-xê",
      "Héc-to"
    ],
    "correctIndex": 1,
    "hint": "Phân biệt nhân vật sân khấu Chèo cổ với nhân vật Sử thi.",
    "explanation": "Thị Mầu là vai đào lẳng đặc sắc trong vở chèo cổ 'Quan Âm Thị Kính'."
  },
  {
    "id": "L10_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 2 (Tổng hợp cả năm)",
    "category": "exam",
    "difficulty": "easy",
    "question": "Thể thơ truyền thống của Nhật Bản gồm 3 dòng theo mô hình âm tiết 5 – 7 – 5 và thường gắn với 'quý ngữ' là:",
    "options": [
      "Thơ tự do tám chữ",
      "Thơ lục bát",
      "Thơ thất ngôn bát cú Đường luật",
      "Thơ Hai-cư (Haiku)"
    ],
    "correctIndex": 3,
    "hint": "Gắn liền với thi sĩ Mát-su-ô Ba-sô.",
    "explanation": "Thơ Hai-cư nổi tiếng toàn thế giới nhờ vẻ đẹp cực giản, hàm súc và cảm thức giao hòa thiên nhiên."
  },
  {
    "id": "L10_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 2 (Tổng hợp cả năm)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Sợi chỉ đỏ xuyên suốt tư tưởng nhân văn của Nguyễn Trãi trong cả 'Bình Ngô đại cáo' và 'Cảnh ngày hè' là gì?",
    "options": [
      "Tư tưởng thoát ly cuộc đời, không quan tâm đến vận mệnh xã tắc",
      "Chủ trương hiếu chiến để xâm chiếm lãnh thổ các nước láng giềng",
      "Tấm lòng yêu nước, thương dân sâu nặng, luôn mong mỏi cuộc sống bình yên, ấm no và hạnh phúc cho nhân dân",
      "Tâm lý chán ghét thiên nhiên và vẻ đẹp của quê hương đất nước"
    ],
    "correctIndex": 2,
    "hint": "Nhớ hai câu: 'Việc nhân nghĩa cốt ở yên dân' và 'Dân giàu đủ khắp đòi phương'.",
    "explanation": "Dù ở vị thế anh hùng viết cáo hay thi sĩ ngắm cảnh hè, trái tim Nguyễn Trãi vẫn đập trọn vẹn vì dân vì nước."
  },
  {
    "id": "L10_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 2 (Tổng hợp cả năm)",
    "category": "exam",
    "difficulty": "medium",
    "question": "So sánh cặp nhân vật Thị Hến (Tuồng đồ 'Nghêu, Sò, Ốc, Hến') và Xúy Vân (Chèo cổ 'Kim Nham'), ta nhận thấy điểm khác biệt rõ rệt nào?",
    "options": [
      "Cả hai đều là nhân vật chính trong truyện cổ tích Tấm Cám",
      "Thị Hến lanh lợi, sắc sảo dùng trí khôn đối phó kẻ xấu tạo tiếng cười trào lộng; Xúy Vân mang bi kịch nội tâm giằng xé sâu sắc giữa khát vọng hạnh phúc và lỗi lầm",
      "Cả hai nhân vật đều là nữ tướng dũng mãnh trên chiến trường biên ải",
      "Thị Hến luôn khóc lóc bi thương còn Xúy Vân làm quan xử án"
    ],
    "correctIndex": 1,
    "hint": "Nhận diện đặc trưng hài kịch châm biếm của tuồng đồ và bi kịch nhân đạo của chèo cổ.",
    "explanation": "Sân khấu truyền thống Việt Nam khắc họa đa dạng hình tượng người phụ nữ: vừa thông minh phản kháng vừa sâu nặng nỗi đau thân phận."
  },
  {
    "id": "L10_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 2 (Tổng hợp cả năm)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điểm gặp gỡ về tư tưởng trọng dụng người tài giữa 'Hiền tài là nguyên khí của quốc gia' (Thân Nhân Trung) và 'Phú sông Bạch Đằng' (Trương Hán Siêu) thể hiện qua cặp nhận định nào?",
    "options": [
      "'Trên cành khô cánh quạ đậu' và 'Lác đác rừng phong hạt móc sa'",
      "'Mỗi lần nắng mới hắt bên song' và 'Thơ thẩn dầu ai vui thú nào'",
      "'Dân giàu đủ khắp đòi phương' và 'Khói sóng trên sông khiến lòng sầu'",
      "'Nguyên khí thịnh thì thế nước mạnh' và 'Bởi đâu đất hiểm cốt mình đức cao'"
    ],
    "correctIndex": 3,
    "hint": "Tìm đúng hai câu văn khái quát vai trò quyết định của 'người hiền' đối với quốc gia.",
    "explanation": "Cả hai tác gia trung đại đều đề cao tầm vóc trí tuệ, đạo đức con người như nhân tố gốc rễ làm nên hưng thịnh quốc gia."
  },
  {
    "id": "L10_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 2 (Tổng hợp cả năm)",
    "category": "exam",
    "difficulty": "medium",
    "question": "Biện pháp tu từ và hiệu quả của câu thơ 'Hòe lục đùn đùn tán rợp giương / Thạch lựu hiên còn phun thức đỏ' (Nguyễn Trãi) là gì?",
    "options": [
      "Từ láy và động từ mạnh giàu tạo hình ('đùn đùn', 'giương', 'phun') làm bừng sáng sức sống căng tràn, mãnh liệt của thiên nhiên mùa hè",
      "Lối miêu tả tĩnh lặng lạnh lẽo của mùa đông phương Bắc",
      "Biện pháp chêm xen bổ sung thông tin lịch sử triều đại",
      "Phép nói ngược nhằm gây tiếng cười hóm hỉnh dân gian"
    ],
    "correctIndex": 0,
    "hint": "Cảm nhận lực sống tuôn trào trong từng động từ chữ Nôm của Nguyễn Trãi.",
    "explanation": "Ngôn từ thuần Việt khỏe khoắn, giàu năng lượng biến bức tranh hè trở nên rực rỡ, đầy nhựa sống."
  },
  {
    "id": "L10_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 2 (Tổng hợp cả năm)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Tổng kết toàn bộ chương trình Ngữ Văn 10, tiêu chí quan trọng nhất phân biệt 'văn bản văn học' (sử thi, thơ, truyện, kịch) với 'văn bản thông tin' là gì?",
    "options": [
      "Văn bản văn học sáng tạo thế giới hình tượng thẩm mỹ giàu cảm xúc và tính đa nghĩa để lay động tâm hồn; văn bản thông tin hướng tới truyền đạt tri thức, sự kiện khách quan, xác thực",
      "Văn bản văn học chỉ dùng chữ Hán; văn bản thông tin chỉ dùng tiếng Anh",
      "Hai loại văn bản này không có bất kỳ khác biệt nào về chức năng giao tiếp",
      "Văn bản văn học không bao giờ có nhan đề; văn bản thông tin không bao giờ có chữ viết"
    ],
    "correctIndex": 0,
    "hint": "Phân biệt 'chức năng thẩm mỹ – nghệ thuật' với 'chức năng thông tin – khoa học'.",
    "explanation": "Nhận thức rõ chức năng từng kiểu văn bản giúp chúng ta lựa chọn chiến lược đọc hiểu và tạo lập chuẩn xác."
  },
  {
    "id": "L10_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 2 (Tổng hợp cả năm)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Nghệ thuật kể chuyện trong sử thi 'Đăm Săn' và truyện ngắn hiện đại 'Người ở bến sông Châu' có bước phát triển dài như thế nào về cách xây dựng nhân vật?",
    "options": [
      "Từ nhân vật anh hùng cộng đồng được lý tưởng hóa tuyệt đối với tầm vóc siêu phàm (sử thi) đến nhân vật đời thường có nội tâm phức tạp, vết thương hậu chiến và sự giằng xé tinh tế (truyện ngắn hiện đại)",
      "Từ nhân vật có nội tâm phức tạp quay về nhân vật hoàn toàn không có cảm xúc",
      "Cả hai tác phẩm đều chỉ sử dụng nhân vật là loài vật biết nói",
      "Truyện ngắn hiện đại loại bỏ hoàn toàn tình cảm nhân văn so với sử thi"
    ],
    "correctIndex": 0,
    "hint": "Quan sát sự vận động lịch sử của tư duy văn học từ cổ đại đến hiện đại.",
    "explanation": "Văn học hiện đại ngày càng đi sâu khám phá thế giới nội tâm cá nhân phong phú, mong manh và cao đẹp của con người đời thường."
  },
  {
    "id": "L10_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Đề thi tổng hợp Ngữ Văn 10 - Đề số 2 (Tổng hợp cả năm)",
    "category": "exam",
    "difficulty": "hard",
    "question": "Thông điệp cốt lõi mà việc học Ngữ Văn 10 (GDPT 2018) mang lại cho năng lực người học thời đại mới là gì?",
    "options": [
      "Chỉ học thuộc lòng nguyên văn các bài văn mẫu có sẵn để chép lại khi thi",
      "Loại bỏ hoàn toàn tư duy phản biện khi tiếp nhận thông tin từ báo chí và mạng xã hội",
      "Chỉ ghi nhớ tên năm sinh năm mất của tất cả các nhà thơ cổ đại",
      "Phát triển toàn diện năng lực đọc hiểu theo đặc trưng thể loại, viết sáng tạo – lập luận sắc bén, sử dụng tiếng Việt chuẩn xác và bồi đắp tâm hồn nhân văn, bản sắc văn hóa"
    ],
    "correctIndex": 3,
    "hint": "Hướng tới mục tiêu 'năng lực ngôn ngữ' và 'năng lực văn học' bền vững suốt đời.",
    "explanation": "Ngữ Văn 10 giúp học sinh làm chủ tiếng Việt, biết cảm thụ cái đẹp, tư duy độc lập và sống sâu sắc, trách nhiệm với cộng đồng."
  }
];

export const getQuestionsByWeekLit10 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_LIT10.filter(q => q.week === num);
};

export const getFilteredQuestionsLit10 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_LIT10];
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
