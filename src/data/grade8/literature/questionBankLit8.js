// NGÂN HÀNG BÀI TẬP VÀ CÂU HỎI THỰC HÀNH NGỮ VĂN 8 LỚP 8
// CHUẨN CHƯƠNG TRÌNH GDPT 2018 (KẾT NỐI TRI THỨC / CÁNH DIỀU / CHÂN TRỜI SÁNG TẠO)
// 35 TUẦN HỌC - 350 CÂU HỎI CỤ THỂ, BÁM SÁT CHƯƠNG TRÌNH & LỜI GIẢI CHI TIẾT

export const STAGES_LIT8 = [
  {
    "id": 1,
    "title": "Chặng 1: Truyện Ngắn Hiện Đại & Lòng Yêu Nước",
    "range": "Tuần 1 - Tuần 9",
    "desc": "Tôi đi học, Lão Hạc, Tức nước vỡ bờ và từ tượng hình, tượng thanh",
    "icon": "BookOpen",
    "color": "from-rose-500 to-purple-600"
  },
  {
    "id": 2,
    "title": "Chặng 2: Thơ Trữ Tình Hiện Đại & Hài Kịch",
    "range": "Tuần 10 - Tuần 18",
    "desc": "Nhớ rừng, Quê hương, Khi con tu hú và trích đoạn kịch",
    "icon": "Feather",
    "color": "from-purple-500 to-indigo-600"
  },
  {
    "id": 3,
    "title": "Chặng 3: Văn Nghị Luận Trung Đại & Xã Hội",
    "range": "Tuần 19 - Tuần 27",
    "desc": "Chiếu dời đô, Hịch tướng sĩ, Nước Đại Việt ta và nghị luận xã hội",
    "icon": "Award",
    "color": "from-amber-500 to-orange-600"
  },
  {
    "id": 4,
    "title": "Chặng 4: Văn Bản Thông Tin & Ôn Tập Tổng Hợp 8",
    "range": "Tuần 28 - Tuần 35",
    "desc": "Đọc hiểu văn bản thuyết minh và rèn kỹ năng viết bài văn hoàn chỉnh",
    "icon": "GraduationCap",
    "color": "from-emerald-500 to-teal-600"
  }
];

export const TOPIC_CATEGORIES_LIT8 = [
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

export const WEEKS_METADATA_LIT8 = {
  "1": {
    "title": "Tôi đi học (Thanh Tịnh) - Nội dung & nghệ thuật trữ tình",
    "stageId": 1,
    "category": "theory",
    "desc": "Tác giả Thanh Tịnh, hoàn cảnh sáng tác, dòng cảm xúc trong trẻo và nghệ thuật miêu tả tâm lí nhân vật 'tôi' ngày đầu tiên đi học."
  },
  "2": {
    "title": "Trong lòng mẹ (Nguyên Hồng) - Tình mẫu tử sâu nặng",
    "stageId": 1,
    "category": "application",
    "desc": "Trích đoạn hồi kí 'Những ngày thơ ấu', nỗi đau bị ghẻ lạnh và niềm khao khát, hạnh phúc vỡ òa của bé Hồng khi gặp lại mẹ."
  },
  "3": {
    "title": "Tức nước vỡ bờ (Ngô Tất Tố) - Phản kháng & nhân đạo",
    "stageId": 1,
    "category": "application",
    "desc": "Trích đoạn tiểu thuyết 'Tắt đèn', bộ mặt tàn bạo của chế độ thực dân phong kiến và vẻ đẹp tiềm tàng, sức phản kháng mạnh mẽ của chị Dậu."
  },
  "4": {
    "title": "Lão Hạc (Nam Cao) - Số phận người nông dân & phẩm giá",
    "stageId": 1,
    "category": "advanced",
    "desc": "Tình cảnh khốn cùng, lòng tự trọng cao quý và tình thương con sâu sắc của lão Hạc qua lời kể của nhân vật ông giáo."
  },
  "5": {
    "title": "Truyện lịch sử - Lá cờ thêu sáu chữ vàng (Nguyễn Huy Tưởng)",
    "stageId": 1,
    "category": "theory",
    "desc": "Đặc trưng cốt truyện, nhân vật, bối cảnh lịch sử thời Trần và hình tượng người thiếu niên anh hùng Trần Quốc Toản."
  },
  "6": {
    "title": "Truyện ngắn hiện đại - Ngôi kể, điểm nhìn & chi tiết nghệ thuật",
    "stageId": 1,
    "category": "application",
    "desc": "Phân tích nghệ thuật kể chuyện, ngôi kể, chi tiết tiêu biểu qua các truyện ngắn như Gió lạnh đầu mùa, Chiếc lá cuối cùng, Cô bé bán diêm."
  },
  "7": {
    "title": "Thực hành tiếng Việt - Từ tượng hình, tượng thanh & từ địa phương",
    "stageId": 1,
    "category": "theory",
    "desc": "Nhận diện và phân tích tác dụng gợi hình, gợi cảm của từ tượng hình, từ tượng thanh, từ ngữ địa phương và biệt ngữ xã hội."
  },
  "8": {
    "title": "Thực hành viết - Kể lại một chuyến đi hoặc hoạt động xã hội",
    "stageId": 1,
    "category": "advanced",
    "desc": "Kỹ năng lập dàn ý, chọn ngôi kể, kết hợp miêu tả và biểu cảm khi viết bài văn tự sự kể lại chuyến đi hay hoạt động cộng đồng."
  },
  "9": {
    "title": "Ôn tập tổng hợp chặng 1 - Truyện ngắn hiện đại & truyện lịch sử",
    "stageId": 1,
    "category": "exam",
    "desc": "Tổng hợp kiến thức đọc hiểu truyện ngắn, truyện lịch sử và thực hành tiếng Việt trọng tâm nửa đầu học kì I."
  },
  "10": {
    "title": "Thơ Đường luật - Luật bằng trắc, vần, nhịp & phép đối",
    "stageId": 2,
    "category": "theory",
    "desc": "Đặc điểm hình thức thể thơ thất ngôn bát cú và thất ngôn tứ tuyệt Đường luật: bố cục, niêm, luật, vần, nhịp và phép đối."
  },
  "11": {
    "title": "Qua Đèo Ngang (Bà Huyện Thanh Quan) & Thu điếu (Nguyễn Khuyến)",
    "stageId": 2,
    "category": "application",
    "desc": "Bút pháp tả cảnh ngụ tình, nghệ thuật đối, từ láy gợi cảm và nỗi niềm tâm sự trong hai bài thơ thất ngôn bát cú tiêu biểu."
  },
  "12": {
    "title": "Bạn đến chơi nhà (Nguyễn Khuyến) & Chạy giặc (Nguyễn Đình Chiểu)",
    "stageId": 2,
    "category": "application",
    "desc": "Tình bạn chân thành, hóm hỉnh trong Bạn đến chơi nhà và bức tranh hiện thực đau thương, lòng yêu nước trong Chạy giặc."
  },
  "13": {
    "title": "Thơ trào phúng - Lễ xướng danh khoa Đinh Dậu & Lai Tân",
    "stageId": 2,
    "category": "advanced",
    "desc": "Tiếng cười châm biếm, mỉa mai hiện thực xã hội thối nát qua nghệ thuật tương phản, chơi chữ và giọng điệu trào phúng sắc sảo."
  },
  "14": {
    "title": "Thơ trữ tình hiện đại - Nhớ rừng (Thế Lữ) & Ông đồ (Vũ Đình Liên)",
    "stageId": 2,
    "category": "theory",
    "desc": "Cảm hứng lãng mạn của phong trào Thơ mới: nỗi khao khát tự do của con hổ và niềm hoài cổ xót thương cho nền văn hóa cũ."
  },
  "15": {
    "title": "Thơ cách mạng - Quê hương (Tế Hanh) & Khi con tu hú (Tố Hữu)",
    "stageId": 2,
    "category": "application",
    "desc": "Vẻ đẹp khỏe khoắn của làng chài ven biển trong Quê hương và tiếng gọi mùa hè, khát vọng tự do cháy bỏng trong Khi con tu hú."
  },
  "16": {
    "title": "Hài kịch - Đặc trưng thể loại, xung đột & tiếng cười phê phán",
    "stageId": 2,
    "category": "theory",
    "desc": "Khái niệm hài kịch, nhân vật hài kịch, xung đột kịch, lời thoại, chỉ dẫn sân khấu và các thủ pháp tạo tiếng cười."
  },
  "17": {
    "title": "Trưởng giả học làm sang (Mô-li-e) - Ông Giuốc-đanh mặc lễ phục",
    "stageId": 2,
    "category": "advanced",
    "desc": "Phân tích lớp kịch hài hước phê phán thói học đòi quý tộc lố bịch của nhân vật ông Giuốc-đanh và tài năng trào phúng của Mô-li-e."
  },
  "18": {
    "title": "Ôn tập tổng hợp & kiểm tra học kì I",
    "stageId": 2,
    "category": "exam",
    "desc": "Đề tổng hợp kiến thức đọc hiểu truyện ngắn, thơ Đường luật, thơ hiện đại, hài kịch và tiếng Việt học kì I."
  },
  "19": {
    "title": "Chiếu dời đô (Lý Công Uẩn) - Thể chiếu & tầm nhìn dân tộc",
    "stageId": 3,
    "category": "theory",
    "desc": "Đặc trưng thể chiếu, lập luận giàu sức thuyết phục và khát vọng xây dựng kinh đô Đại La bền vững, hưng thịnh."
  },
  "20": {
    "title": "Hịch tướng sĩ (Trần Quốc Tuấn) - Thể hịch & lòng yêu nước",
    "stageId": 3,
    "category": "application",
    "desc": "Đặc điểm thể hịch, nghệ thuật lập luận đanh thép, cảm xúc bi tráng và ý chí quyết chiến chống giặc Nguyên - Mông."
  },
  "21": {
    "title": "Nước Đại Việt ta (Nguyễn Trãi) - Bản tuyên ngôn độc lập",
    "stageId": 3,
    "category": "application",
    "desc": "Trích Bình Ngô đại cáo: tư tưởng nhân nghĩa, các yếu tố khẳng định chủ quyền quốc gia và sức mạnh chính nghĩa."
  },
  "22": {
    "title": "Bàn luận về phép học (Nguyễn Thiếp) - Quan niệm học đúng đắn",
    "stageId": 3,
    "category": "advanced",
    "desc": "Quan điểm tiến bộ về mục đích và phương pháp học tập chân chính, gắn học với hành nhằm đào tạo nhân tài giúp nước."
  },
  "23": {
    "title": "Văn nghị luận trung đại - Lập luận, dẫn chứng & nghệ thuật hùng biện",
    "stageId": 3,
    "category": "theory",
    "desc": "So sánh đặc trưng chiếu, hịch, cáo, tấu; nghệ thuật biền ngẫu, tương phản, câu hỏi tu từ và giọng điệu hùng hồn."
  },
  "24": {
    "title": "Nghị luận xã hội - Lẽ sống, đạo lí & trách nhiệm công dân",
    "stageId": 3,
    "category": "application",
    "desc": "Nhận diện vấn đề nghị luận xã hội, cách triển khai giải thích, bàn luận, phản đề và liên hệ bài học nhận thức, hành động."
  },
  "25": {
    "title": "Viết bài văn nghị luận về một vấn đề đời sống",
    "stageId": 3,
    "category": "advanced",
    "desc": "Cấu trúc bài văn nghị luận xã hội ba phần, cách xây dựng hệ thống luận điểm chặt chẽ và lựa chọn bằng chứng thuyết phục."
  },
  "26": {
    "title": "Đọc hiểu nghị luận hiện đại - Luận đề, luận điểm & lí lẽ",
    "stageId": 3,
    "category": "application",
    "desc": "Rèn kỹ năng đọc hiểu đoạn trích nghị luận mới: xác định luận đề, luận điểm chính, lí lẽ, bằng chứng và quan điểm người viết."
  },
  "27": {
    "title": "Ôn tập tổng hợp chặng 3 - Văn nghị luận trung đại & xã hội",
    "stageId": 3,
    "category": "exam",
    "desc": "Hệ thống hóa và luyện đề tổng hợp các văn bản nghị luận trung đại và kỹ năng đọc, viết nghị luận xã hội."
  },
  "28": {
    "title": "Văn bản thông tin - Đặc điểm, cấu trúc & phương tiện phi ngôn ngữ",
    "stageId": 4,
    "category": "theory",
    "desc": "Nhận diện sa pô, đề mục, hình ảnh, biểu đồ, số liệu và các cách triển khai ý tưởng trong văn bản thông tin."
  },
  "29": {
    "title": "Thuyết minh giải thích hiện tượng tự nhiên & danh lam thắng cảnh",
    "stageId": 4,
    "category": "application",
    "desc": "Đọc hiểu và phân tích văn bản thuyết minh giải thích một hiện tượng tự nhiên hoặc giới thiệu di tích, danh lam thắng cảnh."
  },
  "30": {
    "title": "Thực hành tiếng Việt - Trợ từ, thán từ & câu hỏi tu từ",
    "stageId": 4,
    "category": "theory",
    "desc": "Nhận biết chức năng, ý nghĩa nhấn mạnh và sắc thái biểu cảm của trợ từ, thán từ và câu hỏi tu từ trong ngữ cảnh."
  },
  "31": {
    "title": "Thực hành tiếng Việt - Nghĩa tường minh & hàm ý",
    "stageId": 4,
    "category": "application",
    "desc": "Phân biệt nghĩa tường minh và hàm ý, điều kiện sử dụng hàm ý và cách suy luận ý ngầm trong giao tiếp, văn chương."
  },
  "32": {
    "title": "Thực hành tiếng Việt - Biện pháp tu từ (đảo ngữ, nói quá, nói giảm)",
    "stageId": 4,
    "category": "advanced",
    "desc": "Nhận diện và phân tích hiệu quả biểu đạt của đảo ngữ, nói quá, nói giảm nói tránh cùng các phép tu từ quen thuộc."
  },
  "33": {
    "title": "Thực hành tiếng Việt - Thành phần biệt lập & kiểu câu theo mục đích nói",
    "stageId": 4,
    "category": "application",
    "desc": "Nhận diện thành phần tình thái, cảm thán, gọi - đáp, phụ chú và bốn kiểu câu trần thuật, nghi vấn, cầu khiến, cảm thán."
  },
  "34": {
    "title": "Thực hành viết - Văn bản thuyết minh & giới thiệu tác phẩm",
    "stageId": 4,
    "category": "advanced",
    "desc": "Quy trình viết văn bản giải thích hiện tượng tự nhiên, giới thiệu một cuốn sách hoặc bộ phim mạch lạc, khách quan, hấp dẫn."
  },
  "35": {
    "title": "Ôn tập tổng hợp cuối năm & đề thi học kì II",
    "stageId": 4,
    "category": "exam",
    "desc": "Đề tổng hợp toàn diện kiến thức đọc hiểu, tiếng Việt và làm văn của cả năm học Ngữ văn 8."
  }
};

export const QUESTION_BANK_LIT8 = [
  {
    "id": "L8_01_01",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tôi đi học (Thanh Tịnh) - Nội dung & nghệ thuật trữ tình",
    "category": "theory",
    "difficulty": "easy",
    "question": "Truyện ngắn \"Tôi đi học\" của nhà văn Thanh Tịnh được in trong tập truyện nào?",
    "options": [
      "Tập \"Gió lạnh đầu mùa\" (1937)",
      "Tập \"Vang bóng một thời\" (1940)",
      "Tập \"Quê mẹ\" (1941)",
      "Tập \"Những ngày thơ ấu\" (1940)"
    ],
    "correctIndex": 2,
    "hint": "Nhớ lại tập truyện ngắn nổi tiếng nhất của Thanh Tịnh xuất bản năm 1941.",
    "explanation": "Truyện ngắn \"Tôi đi học\" in trong tập \"Quê mẹ\" (1941) của Thanh Tịnh — một tác phẩm tiêu biểu cho phong cách văn xuôi giàu chất thơ, đằm thắm, nhẹ nhàng."
  },
  {
    "id": "L8_01_02",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tôi đi học (Thanh Tịnh) - Nội dung & nghệ thuật trữ tình",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tên thật của nhà văn Thanh Tịnh là gì?",
    "options": [
      "Nguyễn Hồng Nguyên",
      "Trần Văn Ninh",
      "Trần Đăng Ninh",
      "Nguyễn Công Hoan"
    ],
    "correctIndex": 1,
    "hint": "Thanh Tịnh quê ở ven sông Hương, thành phố Huế.",
    "explanation": "Thanh Tịnh (1911–1988) tên khai sinh là Trần Văn Ninh, quê ở ngoại ô thành phố Huế. Sáng tác của ông nổi bật với vẻ đẹp dịu dàng, giàu chất trữ tình."
  },
  {
    "id": "L8_01_03",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tôi đi học (Thanh Tịnh) - Nội dung & nghệ thuật trữ tình",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thời điểm và dấu hiệu thiên nhiên nào khơi gợi dòng hồi tưởng buổi tựu trường của nhân vật \"tôi\" trong \"Tôi đi học\"?",
    "options": [
      "Cuối thu, khi lá ngoài đường rụng nhiều và trên không có những đám mây bàng bạc",
      "Cuối đông, khi gió bấc thổi mạnh và sương muối phủ kín mái nhà",
      "Giữa hạ, khi tiếng ve râm ran và hoa phượng đỏ rực sân trường",
      "Đầu xuân, khi hoa đào nở rộ và mưa phùn giăng kín ngõ nhỏ"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại câu văn mở đầu nổi tiếng: \"Hằng năm cứ vào cuối thu...\".",
    "explanation": "Mở đầu tác phẩm, khung cảnh cuối thu với lá rụng nhiều và đám mây bàng bạc đã đánh thức những kỉ niệm mơn man của buổi tựu trường trong lòng nhân vật \"tôi\"."
  },
  {
    "id": "L8_01_04",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tôi đi học (Thanh Tịnh) - Nội dung & nghệ thuật trữ tình",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong truyện \"Tôi đi học\", mạch cảm xúc của nhân vật \"tôi\" được triển khai theo trình tự nào?",
    "options": [
      "Theo lời kể đan xen giữa hai nhân vật bạn thân trên sân trường",
      "Từ hiện tại nhớ về quá khứ: trên đường đến trường, trước sân trường, trong lớp học",
      "Theo các mùa trong năm học từ khai giảng đến khi nghỉ hè",
      "Từ lúc vào lớp học quay ngược lại con đường đến trường rồi kết thúc ở nhà"
    ],
    "correctIndex": 1,
    "hint": "Quan sát ba không gian gắn liền với kỉ niệm ngày đầu đi học của chú bé.",
    "explanation": "Dòng hồi tưởng đi theo trình tự thời gian và không gian hợp lí: hiện tại gợi nhớ quá khứ, sau đó lần lượt là chặng đường tới trường, cảnh sân trường Mĩ Lí và phút giây ngồi trong lớp học."
  },
  {
    "id": "L8_01_05",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tôi đi học (Thanh Tịnh) - Nội dung & nghệ thuật trữ tình",
    "category": "application",
    "difficulty": "medium",
    "question": "Biện pháp so sánh \"Tôi quên thế nào được những cảm giác trong sáng ấy nảy nở trong lòng tôi như mấy cành hoa tươi mỉm cười giữa bầu trời quang đãng\" gợi lên điều gì?",
    "options": [
      "Niềm tự hào vì đã trở thành học sinh giỏi nhất trong lớp",
      "Sự lo sợ, rụt rè khi phải xa vòng tay mẹ lần đầu tiên",
      "Vẻ đẹp tinh khôi, tươi vui và sức sống bền bỉ của kỉ niệm ngày đầu đi học",
      "Nỗi buồn man mác, hối tiếc vì không còn được học dưới mái trường cũ"
    ],
    "correctIndex": 2,
    "hint": "Chú ý hình ảnh \"mấy cành hoa tươi mỉm cười giữa bầu trời quang đãng\".",
    "explanation": "Phép so sánh lãng mạn, giàu chất thơ đã cụ thể hóa những cảm xúc mơ hồ thành hình ảnh tươi sáng, rạng rỡ, cho thấy kỉ niệm buổi tựu trường luôn sống mãi trong tâm hồn nhân vật."
  },
  {
    "id": "L8_01_06",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tôi đi học (Thanh Tịnh) - Nội dung & nghệ thuật trữ tình",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao trên con đường quen thuộc hằng ngày, nhân vật \"tôi\" bỗng cảm thấy cảnh vật \"đều thay đổi\" và tự thấy mình \"trang trọng và đứng đắn\"?",
    "options": [
      "Vì con đường làng vừa được mở rộng và lát gạch mới trước ngày khai giảng",
      "Vì lần đầu tiên cậu được mặc quần áo mới, cầm sách vở đi học như một người lớn thực thụ",
      "Vì hôm đó trời đổ cơn mưa lớn làm thay đổi hẳn khung cảnh xung quanh",
      "Vì cậu phải đi bộ cùng một người bạn lạ mặt chưa từng gặp bao giờ"
    ],
    "correctIndex": 1,
    "hint": "Sự thay đổi thực chất diễn ra ở tâm lí nhân vật chứ không phải ở cảnh vật.",
    "explanation": "Cảnh vật vốn vẫn quen thuộc, nhưng tâm thế của nhân vật đã đổi khác: hôm nay cậu được đi học. Ý thức về bước ngoặt mới khiến cậu tự cảm thấy mình lớn hơn, trang trọng và đứng đắn hơn."
  },
  {
    "id": "L8_01_07",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tôi đi học (Thanh Tịnh) - Nội dung & nghệ thuật trữ tình",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết những học trò mới \"như con chim con đứng bên bờ tổ, nhìn quãng trời rộng muốn bay, nhưng còn ngập ngừng e sợ\" thể hiện tâm trạng nào?",
    "options": [
      "Hoàn toàn chán nản và muốn quay về nhà ngay lập tức",
      "Vừa háo hức khám phá thế giới học đường rộng mở, vừa bỡ ngỡ, rụt rè trước môi trường mới",
      "Giận dỗi vì không được xếp ngồi cạnh người thân quen",
      "Tự tin tuyệt đối, không hề có chút lo lắng nào khi xa gia đình"
    ],
    "correctIndex": 1,
    "hint": "Để ý cặp trạng thái đối lập \"muốn bay\" và \"ngập ngừng e sợ\".",
    "explanation": "Hình ảnh so sánh giàu sức gợi đã khắc họa tinh tế tâm lí phổ biến của trẻ thơ trong ngày đầu đến lớp: khát khao vươn tới chân trời tri thức nhưng vẫn còn bỡ ngỡ, e dè khi rời vòng tay người thân."
  },
  {
    "id": "L8_01_08",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tôi đi học (Thanh Tịnh) - Nội dung & nghệ thuật trữ tình",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Chi tiết nhân vật \"tôi\" hồi hộp chờ ông đốc gọi tên và òa khóc khi phải rời tay mẹ để vào lớp cho thấy đặc sắc nghệ thuật nào của Thanh Tịnh?",
    "options": [
      "Lối châm biếm nhẹ nhàng thói nhút nhát của học trò thời trước",
      "Bút pháp phóng đại cường điệu để tạo tiếng cười hài hước",
      "Sự am hiểu sâu sắc, tinh tế những rung động rất khẽ của tâm lí trẻ thơ",
      "Khả năng xây dựng xung đột kịch tính giữa gia đình và nhà trường"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ xem điều gì làm \"Tôi đi học\" giàu sức lay động suốt nhiều thế hệ.",
    "explanation": "Thanh Tịnh không cần cốt truyện li kì hay mâu thuẫn dữ dội; ông ghi lại chính xác từng nhịp đập hồi hộp, từng nỗi lo mơ hồ và cảm giác gắn bó mẫu tử rất đỗi chân thật của tuổi thơ."
  },
  {
    "id": "L8_01_09",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tôi đi học (Thanh Tịnh) - Nội dung & nghệ thuật trữ tình",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đã ngồi yên trong lớp, vì sao nhân vật \"tôi\" lại cảm thấy một mùi hương lạ xông lên và thấy mọi vật \"vừa xa lạ vừa gần gũi\"?",
    "options": [
      "Cậu nhận ra mình đã từng đến căn phòng này nhiều lần trong mùa hè trước",
      "Cảm giác bỡ ngỡ ban đầu đang dịu xuống, nhường chỗ cho niềm thích thú và sự gắn bó với lớp học",
      "Cậu muốn quên đi sự có mặt của người mẹ đang đứng bên ngoài cửa sổ",
      "Phòng học nằm sát một vườn hoa nên mùi hương bay vào làm cậu mất tập trung"
    ],
    "correctIndex": 1,
    "hint": "Chú ý bước chuyển tâm lí từ sân trường vào đến bàn học.",
    "explanation": "Khoảnh khắc ngồi vào ghế, nhìn bạn bên cạnh như người thân thiết, mùi hương lạ (phấn viết, giấy mới, mùi lớp học) trở thành dấu hiệu của một mái nhà thứ hai đang dần trở nên gần gũi với chú bé."
  },
  {
    "id": "L8_01_10",
    "week": 1,
    "semester": 1,
    "stage": 1,
    "topic": "Tôi đi học (Thanh Tịnh) - Nội dung & nghệ thuật trữ tình",
    "category": "theory",
    "difficulty": "hard",
    "question": "Nhận định nào khái quát đầy đủ nhất giá trị nghệ thuật làm nên chất trữ tình của truyện ngắn \"Tôi đi học\"?",
    "options": [
      "Hệ thống nhân vật đông đúc với nhiều biến cố gay cấn và lời đối thoại dồn dập",
      "Cốt truyện giản dị đi theo dòng hồi tưởng, kết hợp nhuần nhuyễn tự sự với miêu tả, biểu cảm và nhiều hình ảnh so sánh giàu chất thơ",
      "Ngôn ngữ đậm chất trào phúng, sử dụng nhiều tiếng lóng và từ ngữ cường điệu",
      "Kết cấu đảo ngược thời gian liên tục theo lối truyện trinh thám hiện đại"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại thể loại \"truyện ngắn mang chất trữ tình\" và các phương thức biểu đạt.",
    "explanation": "Chất thơ trong \"Tôi đi học\" được tạo nên bởi bố cục dòng hồi tưởng nhẹ nhàng, sự hòa quyện giữa kể – tả – biểu cảm, câu văn nhịp nhàng và các hình ảnh so sánh trong sáng, giàu sức gợi."
  },
  {
    "id": "L8_02_01",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Trong lòng mẹ (Nguyên Hồng) - Tình mẫu tử sâu nặng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoạn trích \"Trong lòng mẹ\" được rút từ chương mấy của tập hồi kí \"Những ngày thơ ấu\" của Nguyên Hồng?",
    "options": [
      "Chương I",
      "Chương IV",
      "Chương IX",
      "Chương VII"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại vị trí của đoạn trích nổi tiếng trong tập hồi kí gồm 9 chương.",
    "explanation": "\"Những ngày thơ ấu\" của Nguyên Hồng (đăng báo năm 1938, in sách năm 1940) gồm 9 chương; \"Trong lòng mẹ\" là chương IV, kể về nỗi khao khát tình mẫu tử của chú bé Hồng."
  },
  {
    "id": "L8_02_02",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Trong lòng mẹ (Nguyên Hồng) - Tình mẫu tử sâu nặng",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hoàn cảnh gia đình của bé Hồng trong đoạn trích \"Trong lòng mẹ\" như thế nào?",
    "options": [
      "Mẹ mất từ khi Hồng mới sinh, Hồng sống cùng cha và anh trai trên núi cao",
      "Cha mẹ đều là quan lớn nhưng bận công việc nên gửi Hồng sang nhà bác học chữ",
      "Cha mất sớm, mẹ phải đi tha hương cầu thực, Hồng sống nhờ nhà người cô cay nghiệt",
      "Gia đình giàu có nhưng Hồng bỏ nhà ra đi vì bất đồng với người cha nghiêm khắc"
    ],
    "correctIndex": 2,
    "hint": "Nhớ lại nguyên nhân khiến mẹ bé Hồng phải rời nhà đi Thanh Hóa.",
    "explanation": "Cha mất sớm, gia đình sa sút, người mẹ trẻ chịu nhiều định kiến hủ tục nên phải bỏ đi làm ăn xa. Bé Hồng sống trong sự ghẻ lạnh, thiếu thốn tình thương nơi gia đình người cô."
  },
  {
    "id": "L8_02_03",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Trong lòng mẹ (Nguyên Hồng) - Tình mẫu tử sâu nặng",
    "category": "application",
    "difficulty": "easy",
    "question": "Vì sao khi nghe bà cô nói với giọng \"rất kịch\" rằng mẹ Hồng có em bé, chú bé Hồng lại im lặng, cúi đầu và nước mắt ròng ròng?",
    "options": [
      "Vì Hồng sợ mình sẽ bị bà cô đánh mắng nếu dám cãi lại",
      "Vì Hồng tin ngay lời bà cô và quyết định sẽ không gặp lại mẹ nữa",
      "Vì Hồng giận mẹ đã không gửi thư về cho mình suốt cả năm trời",
      "Vì Hồng rất đau đớn, tủi thân trước sự xa cách mẹ và phẫn uất khi người cô cố tình gieo rắc nghi ngờ, nói xấu mẹ mình"
    ],
    "correctIndex": 3,
    "hint": "Nhận diện tình cảm thực sự bé Hồng dành cho mẹ đằng sau sự im lặng.",
    "explanation": "Hồng im lặng và khóc không phải vì oán trách mẹ mà vì thương mẹ vất vả, tủi cực cho số phận mình và căm ghét sự giả dối, thâm độc của bà cô."
  },
  {
    "id": "L8_02_04",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Trong lòng mẹ (Nguyên Hồng) - Tình mẫu tử sâu nặng",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu nói căm uất của bé Hồng: \"Giá những cổ tục đã đày đọa mẹ tôi là một vật như hòn đá hay cục thủy tinh, đầu mẩu gỗ, tôi quyết vồ ngay lấy mà cắn, mà nhai, mà nghiến cho kì nát vụn mới thôi\" sử dụng biện pháp tu từ nào?",
    "options": [
      "Nhân hóa kết hợp nói giảm nói tránh nhẹ nhàng",
      "Đảo ngữ kết hợp chơi chữ đồng âm khác nghĩa",
      "Hoán dụ kết hợp ẩn dụ chuyển đổi cảm giác",
      "So sánh kết hợp liệt kê và lặp từ ngữ với các động từ mạnh"
    ],
    "correctIndex": 3,
    "hint": "Chú ý cấu trúc \"như hòn đá...\" và chuỗi động từ \"vồ, cắn, nhai, nghiến\".",
    "explanation": "Nguyên Hồng so sánh \"cổ tục\" vô hình với những vật cụ thể, đồng thời liệt kê liên tiếp các động từ mạnh nhằm diễn tả nỗi căm phẫn tột độ của bé Hồng đối với những hủ tục phong kiến đày đọa mẹ."
  },
  {
    "id": "L8_02_05",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Trong lòng mẹ (Nguyên Hồng) - Tình mẫu tử sâu nặng",
    "category": "application",
    "difficulty": "medium",
    "question": "Bà cô trong \"Trong lòng mẹ\" là nhân vật đại diện cho điều gì trong xã hội cũ?",
    "options": [
      "Hình ảnh người phụ nữ hiện đại dám phá bỏ mọi lễ giáo cũ kĩ",
      "Sự tàn nhẫn, giả dối, khô héo tình người dưới tác động của những thành kiến phong kiến hủ lậu",
      "Tấm lòng bao dung nhưng vụng về trong cách thể hiện tình cảm gia đình",
      "Sự nghiêm khắc cần thiết để rèn luyện trẻ nhỏ sống tự lập từ bé"
    ],
    "correctIndex": 1,
    "hint": "Xem lại ánh mắt, khóe miệng cười và \"vẻ mặt rất kịch\" của bà cô khi hỏi cháu.",
    "explanation": "Dù cùng là phận đàn bà, bà cô lại mang tâm địa hẹp hòi, cay nghiệt, mượn danh nghĩa thương xót để châm chọc và chia rẽ tình mẫu tử thiêng liêng."
  },
  {
    "id": "L8_02_06",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Trong lòng mẹ (Nguyên Hồng) - Tình mẫu tử sâu nặng",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi thoáng thấy người ngồi trên xe kéo giống mẹ, bé Hồng đuổi theo gọi \"Mợ ơi! Mợ ơi!\" rồi thở hồng hộc, trán đẫm mồ hôi. Nếu người đó không phải mẹ thì cảm giác của Hồng sẽ giống như hình ảnh so sánh nào?",
    "options": [
      "Như cánh chim non rơi khỏi cành cây cao trong cơn bão",
      "Như con thuyền mất lái lạc giữa biển đêm mù mịt",
      "Như người bộ hành ngã gục giữa sa mạc nắng cháy",
      "Như chiếc lá vàng cuối thu lìa cành rơi xuống mặt đất"
    ],
    "correctIndex": 2,
    "hint": "Đọc lại đoạn văn bé Hồng cuống quýt đuổi theo chiếc xe kéo ở đầu ngõ.",
    "explanation": "Nguyên Hồng viết rằng nếu đó là sự lầm lẫn thì tiếng cười sẽ \"như ảo ảnh của một dòng nước trong suốt chảy dưới bóng râm\" làm cậu như người bộ hành ngã gục giữa sa mạc — diễn tả nỗi khao khát cháy bỏng gặp mẹ."
  },
  {
    "id": "L8_02_07",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Trong lòng mẹ (Nguyên Hồng) - Tình mẫu tử sâu nặng",
    "category": "application",
    "difficulty": "medium",
    "question": "Trái ngược với lời đồn ác ý của bà cô, diện mạo mẹ bé Hồng hiện lên như thế nào trong khoảnh khắc hai mẹ con gặp lại?",
    "options": [
      "Già nua khắc khổ đến mức bé Hồng phải mất một lúc lâu mới nhận ra",
      "Gầy gò, đen sạm, gương mặt nhăn nheo và ánh mắt đầy vẻ mệt mỏi, xa lạ",
      "Khuôn mặt vẫn tươi sáng với đôi mắt trong và nước da mịn, nổi bật màu hồng của hai gò má",
      "Ăn mặc sang trọng nhưng lạnh lùng, giữ khoảng cách với đứa con nhỏ"
    ],
    "correctIndex": 2,
    "hint": "Nhớ lại đoạn văn bé Hồng quan sát mẹ khi ngồi gọn trong lòng mẹ.",
    "explanation": "Dưới đôi mắt đầy thương yêu của đứa con khát khao hơi ấm, mẹ không hề \"ăn vận rách rưới, mặt mày xanh bủng\" như bà cô miêu tả mà vẫn tươi sáng, hiền hậu và rạng rỡ lạ thường."
  },
  {
    "id": "L8_02_08",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Trong lòng mẹ (Nguyên Hồng) - Tình mẫu tử sâu nặng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong khoảnh khắc nằm trong lòng mẹ, \"một cảm giác ấm áp đã bao lâu mất đi bỗng lại mơn man khắp da thịt\". Chi tiết này làm nổi bật điều gì?",
    "options": [
      "Niềm vui vì từ nay bé Hồng sẽ được mẹ mua cho nhiều quần áo đẹp",
      "Sự thích thú của đứa trẻ khi được ngồi trên một chiếc xe kéo êm ái",
      "Sức mạnh kì diệu của tình mẫu tử có thể xua tan mọi tủi hờn, tổn thương và sưởi ấm tâm hồn trẻ thơ",
      "Ý muốn của bé Hồng được chuyển hẳn sang sống tại Thanh Hóa cùng mẹ"
    ],
    "correctIndex": 2,
    "hint": "Gắn chi tiết này với những lời nói cay độc của bà cô ở phần đầu đoạn trích.",
    "explanation": "Hơi ấm dịu dàng của mẹ đối lập hoàn toàn với sự lạnh lẽo, nghiệt ngã của gia đình người cô. Khi ở trong lòng mẹ, mọi lời dèm pha cay độc đều tan biến, nhường chỗ cho hạnh phúc trọn vẹn."
  },
  {
    "id": "L8_02_09",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Trong lòng mẹ (Nguyên Hồng) - Tình mẫu tử sâu nặng",
    "category": "theory",
    "difficulty": "hard",
    "question": "Thể loại hồi kí của \"Những ngày thơ ấu\" mang lại ưu thế nghệ thuật nào cho đoạn trích \"Trong lòng mẹ\"?",
    "options": [
      "Đảm bảo tính khách quan tuyệt đối không pha lẫn cảm xúc cá nhân nào",
      "Giúp câu chuyện chân thực, giàu cảm xúc trực tiếp qua ngôi kể thứ nhất đầy xúc động",
      "Cho phép tác giả hư cấu hoàn toàn các sự kiện lịch sử lớn của đất nước",
      "Tạo nên không khí kì ảo, hoang đường như các truyện truyền kì trung đại"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại đặc trưng cơ bản của thể loại hồi kí.",
    "explanation": "Hồi kí kể lại những sự việc có thật trong đời người viết bằng ngôi thứ nhất \"tôi\", nhờ vậy từng dòng văn của Nguyên Hồng thấm đẫm nỗi đau và niềm hạnh phúc chân thành từ chính trải nghiệm tuổi thơ."
  },
  {
    "id": "L8_02_10",
    "week": 2,
    "semester": 1,
    "stage": 1,
    "topic": "Trong lòng mẹ (Nguyên Hồng) - Tình mẫu tử sâu nặng",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao Nguyên Hồng được mệnh danh là \"nhà văn của những người cùng khổ\"?",
    "options": [
      "Vì hầu hết tác phẩm của ông đều viết bằng thơ lục bát ca ngợi cảnh đẹp thiên nhiên",
      "Vì ông chỉ sáng tác các tác phẩm khảo cứu về đời sống nông dân vùng núi phía Bắc",
      "Vì ông thường miêu tả cuộc sống xa hoa của tầng lớp thượng lưu thành thị",
      "Vì ông luôn dành tình cảm xót thương, trân trọng sâu sắc cho phụ nữ và trẻ em nghèo khổ dưới chế độ cũ"
    ],
    "correctIndex": 3,
    "hint": "Liên hệ tấm lòng nhân đạo thấm đẫm trong \"Trong lòng mẹ\" và \"Bỉ vỏ\".",
    "explanation": "Từ tuổi thơ cơ cực và sự đồng cảm máu thịt, Nguyên Hồng luôn viết về người lao động nghèo, đặc biệt là phụ nữ và trẻ em, bằng tất cả niềm thương yêu, nâng niu và trân trọng."
  },
  {
    "id": "L8_03_01",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Tức nước vỡ bờ (Ngô Tất Tố) - Phản kháng & nhân đạo",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoạn trích \"Tức nước vỡ bờ\" nằm ở chương mấy của tiểu thuyết \"Tắt đèn\" (Ngô Tất Tố)?",
    "options": [
      "Chương I",
      "Chương X",
      "Chương XXIV",
      "Chương XVIII"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại bối cảnh sau khi chị Dậu phải bán con, bán chó để lo suất sưu cho chồng.",
    "explanation": "Đoạn trích \"Tức nước vỡ bờ\" thuộc chương XVIII của tiểu thuyết \"Tắt đèn\" (1939), miêu tả cuộc đối đầu gay gắt giữa chị Dậu với cai lệ và người nhà lí trưởng."
  },
  {
    "id": "L8_03_02",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Tức nước vỡ bờ (Ngô Tất Tố) - Phản kháng & nhân đạo",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vì sao bọn cai lệ và người nhà lí trưởng xông vào nhà chị Dậu khi anh Dậu đang ốm nặng?",
    "options": [
      "Để thúc thuế sưu của chú Hợi (em trai đã mất của anh Dậu) và bắt trói anh Dậu ra đình",
      "Để tịch thu toàn bộ ruộng vườn mà nhà chị Dậu mới mua năm trước",
      "Để khám xét nhà xem gia đình có cất giấu vũ khí hay không",
      "Để đòi tiền nợ mua gạo mà chị Dậu đã vay từ vụ mùa trước"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại sự vô lí, tàn bạo của chế độ sưu thuế thực dân phong kiến.",
    "explanation": "Người chết (chú Hợi) vẫn phải nộp thuế sưu. Dù chị Dậu đã bán cả cái Tí và đàn chó để lo suất sưu cho chồng, bọn tay sai vẫn hung hãn đòi tiếp suất sưu vô lí của người em đã mất."
  },
  {
    "id": "L8_03_03",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Tức nước vỡ bờ (Ngô Tất Tố) - Phản kháng & nhân đạo",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi cai lệ mới bước vào quát tháo, thái độ ban đầu của chị Dậu đối với hắn như thế nào?",
    "options": [
      "Cười nhạo mỉa mai rồi bỏ mặc chúng đứng ngoài sân nói một mình",
      "Nhẫn nhục, lễ phép, xưng \"cháu\" gọi \"ông\" và thiết tha van xin khất nợ",
      "Gọi bà con hàng xóm kéo đến bao vây không cho chúng vào nhà",
      "Lập tức cầm gậy đuổi đánh cả hai tên tay sai ra khỏi cổng"
    ],
    "correctIndex": 1,
    "hint": "Chú ý cách xưng hô của chị Dậu ở đầu đoạn trích trước khi hắn đánh anh Dậu.",
    "explanation": "Chị Dậu vốn là người phụ nữ hiền hậu, nhẫn nhịn; ban đầu chị run run xưng \"cháu\", gọi \"ông\" và hết lời van xin hắn tha cho chồng đang ốm."
  },
  {
    "id": "L8_03_04",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Tức nước vỡ bờ (Ngô Tất Tố) - Phản kháng & nhân đạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Dấu hiệu bước ngoặt nào trong cách xưng hô của chị Dậu thể hiện rõ sự chuyển biến tâm lí từ nhẫn nhục sang phản kháng?",
    "options": [
      "Từ \"mày - tao\" hạ giọng xuống thành \"em - ngài\" ở cuối đoạn trích",
      "Từ đầu đến cuối chị Dậu luôn giữ nguyên cách xưng hô \"con - ông\"",
      "Từ \"cháu - ông\" chuyển sang \"tôi - ông\", rồi dứt khoát thành \"bà - mày\"",
      "Từ \"tôi - anh\" chuyển sang \"cháu - bác\" để mong được thương xót"
    ],
    "correctIndex": 2,
    "hint": "Theo dõi lời thoại của chị Dậu ở ba thời điểm: van xin, cảnh cáo và đánh trả.",
    "explanation": "Sự thay đổi ngôi xưng phản ánh chính xác cơn giận bùng nổ: \"cháu - ông\" (nhẫn nhịn, cầu xin), \"tôi - ông\" (ngang hàng, phản đối), và \"bà - mày\" (đứng trên kẻ thù, phản kháng quyết liệt)."
  },
  {
    "id": "L8_03_05",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Tức nước vỡ bờ (Ngô Tất Tố) - Phản kháng & nhân đạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu nói đanh thép \"Chồng tôi đau ốm, ông không được phép hành hạ!\" cho thấy phẩm chất nào của chị Dậu?",
    "options": [
      "Tình thương chồng sâu sắc và ý thức về lẽ phải, không cam chịu sự bất công vô lí",
      "Sự liều lĩnh mù quáng không màng đến hậu quả pháp luật",
      "Tính cách nóng nảy, hay gây gổ với mọi người xung quanh",
      "Sự cậy thế có họ hàng làm quan lớn trong huyện nên không sợ ai"
    ],
    "correctIndex": 0,
    "hint": "Để ý cụm từ \"không được phép\" trong lời chị Dậu.",
    "explanation": "Dù là người nông dân thấp cổ bé họng, chị Dậu vẫn nhận thức rõ giới hạn của lẽ phải; tình yêu thương chồng đã tiếp thêm dũng khí để chị hiên ngang chống lại sự tàn bạo."
  },
  {
    "id": "L8_03_06",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Tức nước vỡ bờ (Ngô Tất Tố) - Phản kháng & nhân đạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh \"nhanh như cắt\" và chi tiết chị Dậu \"túm lấy cổ hắn, ấn dúi ra cửa\" khiến tên cai lệ \"ngã chỏng quèo trên mặt đất\" mang ý nghĩa gì?",
    "options": [
      "Chỉ ra rằng chị Dậu trước kia từng theo học võ nghệ chuyên nghiệp",
      "Cho thấy hàng xóm đã bí mật lao vào giúp chị Dậu trói hai tên tay sai",
      "Khẳng định sức mạnh tiềm tàng to lớn của người nông dân khi bị dồn vào bước đường cùng",
      "Chứng tỏ tên cai lệ vốn là người già yếu bệnh tật, không hề hung dữ"
    ],
    "correctIndex": 2,
    "hint": "Liên hệ nhan đề \"Tức nước vỡ bờ\" do nhà xuất bản đặt cho đoạn trích.",
    "explanation": "Quy luật \"có áp bức, có đấu tranh\" được thể hiện sinh động: sự hung hãn của bọn tay sai hoàn toàn thảm hại trước sức phản kháng chính đáng và bùng nổ của người phụ nữ nông dân."
  },
  {
    "id": "L8_03_07",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Tức nước vỡ bờ (Ngô Tất Tố) - Phản kháng & nhân đạo",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao lời khuyên \"Thôi, u nó không nên đánh nhau với chúng nó làm gì... thà ngồi tù\" của bà lão hàng xóm lại càng làm nổi bật ý nghĩa đoạn trích?",
    "options": [
      "Gợi ra rằng toàn bộ dân làng đều ghét bỏ gia đình chị Dậu",
      "Làm nổi bật tâm lí e sợ quyền lực quan lại phổ biến ở nông dân cũ, đối lập với hành động quật khởi táo bạo của chị Dậu",
      "Khẳng định việc chị Dậu đánh trả là sai lầm và đáng bị lên án",
      "Cho thấy bà lão hàng xóm muốn bênh vực tên cai lệ để lấy lòng lí trưởng"
    ],
    "correctIndex": 1,
    "hint": "Đặt lời bà lão bên cạnh hành động dứt khoát của chị Dậu.",
    "explanation": "Sự cam chịu của bà lão hàng xóm (cũng như nỗi lo của anh Dậu) là bức nền phản ánh hiện thực bế tắc thời bấy giờ, từ đó tô đậm thêm vẻ đẹp dũng cảm và sức sống mãnh liệt của chị Dậu."
  },
  {
    "id": "L8_03_08",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Tức nước vỡ bờ (Ngô Tất Tố) - Phản kháng & nhân đạo",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nghệ thuật khắc họa nhân vật cai lệ trong \"Tức nước vỡ bờ\" nổi bật ở điểm nào?",
    "options": [
      "Miêu tả nội tâm sâu sắc để lí giải nỗi khổ tâm của hắn khi đi thu thuế",
      "Ngôn ngữ đối thoại sống động, hành động tàn bạo kết hợp dáng vẻ lố bịch khi bị đánh trả",
      "Giọng văn trữ tình nhẹ nhàng nhằm cảm hóa người đọc thương xót cho hắn",
      "Sử dụng nhiều hình ảnh ước lệ tượng trưng mang đậm màu sắc cổ điển"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại cái roi song, tiếng quát \"Mày trói ngay chồng bà đi\" và kết cục \"ngã chỏng quèo\".",
    "explanation": "Ngô Tất Tố không bình luận dài dòng mà để nhân vật tự bộc lộ bản chất qua lời nói hống hách, hành động côn đồ và cú ngã hài hước, phơi bày trọn vẹn sự đê hèn của tay sai thực dân phong kiến."
  },
  {
    "id": "L8_03_09",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Tức nước vỡ bờ (Ngô Tất Tố) - Phản kháng & nhân đạo",
    "category": "theory",
    "difficulty": "hard",
    "question": "Nhan đề \"Tức nước vỡ bờ\" có nguồn gốc và ý nghĩa khái quát như thế nào?",
    "options": [
      "Dựa vào câu thành ngữ dân gian, khái quát quy luật: sự áp bức đến cực điểm tất yếu làm bùng lên phản kháng",
      "Lấy từ một câu thơ cổ của Nguyễn Trãi ca ngợi vẻ đẹp dòng sông quê hương",
      "Miêu tả một trận lũ lụt lịch sử làm vỡ đê ở vùng đồng bằng Bắc Bộ",
      "Là tên gốc chương XVIII do chính Ngô Tất Tố đặt khi viết bản thảo"
    ],
    "correctIndex": 0,
    "hint": "Liên hệ ý nghĩa ẩn dụ của hình ảnh \"nước đầy quá mức làm vỡ bờ đê\".",
    "explanation": "Nhan đề do người biên soạn đặt (dựa trên thành ngữ dân gian), vừa phản ánh trực tiếp tình huống truyện, vừa mang tầm khái quát xã hội sâu sắc về quy luật \"tức nước vỡ bờ\"."
  },
  {
    "id": "L8_03_10",
    "week": 3,
    "semester": 1,
    "stage": 1,
    "topic": "Tức nước vỡ bờ (Ngô Tất Tố) - Phản kháng & nhân đạo",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Giá trị nhân đạo sâu sắc của Ngô Tất Tố qua nhân vật chị Dậu thể hiện rõ nhất ở phương diện nào?",
    "options": [
      "Vừa xót thương nỗi thống khổ của người nông dân, vừa trân trọng và ngợi ca vẻ đẹp tâm hồn, sức mạnh phản kháng của họ",
      "Kêu gọi các quan lại phong kiến tự nguyện giảm nhẹ thuế sưu cho dân nghèo",
      "Phủ nhận hoàn toàn khả năng đứng lên tự bảo vệ mình của người phụ nữ",
      "Khuyên người lao động nên nhẫn nhục chịu đựng để giữ gìn bình yên gia đình"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại vẻ đẹp \"tắt đèn\" nhưng tâm hồn chị Dậu không hề tối tăm.",
    "explanation": "Ngô Tất Tố không chỉ phơi bày nỗi đau bị đè nén mà còn phát hiện, khẳng định phẩm chất cao đẹp, tình yêu thương sâu nặng và sức mạnh phản kháng tiềm tàng của người phụ nữ nông dân."
  },
  {
    "id": "L8_04_01",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Lão Hạc (Nam Cao) - Số phận người nông dân & phẩm giá",
    "category": "theory",
    "difficulty": "easy",
    "question": "Truyện ngắn \"Lão Hạc\" của nhà văn Nam Cao được đăng báo lần đầu vào năm nào?",
    "options": [
      "Năm 1939",
      "Năm 1945",
      "Năm 1943",
      "Năm 1936"
    ],
    "correctIndex": 2,
    "hint": "Đây là giai đoạn sáng tác đỉnh cao của văn học hiện thực phê phán trước Cách mạng tháng Tám.",
    "explanation": "\"Lão Hạc\" đăng lần đầu trên báo Tiểu thuyết thứ Bảy năm 1943, là một trong những truyện ngắn xuất sắc nhất của Nam Cao viết về người nông dân nghèo trước năm 1945."
  },
  {
    "id": "L8_04_02",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Lão Hạc (Nam Cao) - Số phận người nông dân & phẩm giá",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhân vật người kể chuyện \"tôi\" trong truyện ngắn \"Lão Hạc\" là ai?",
    "options": [
      "Ông lí trưởng — người giữ chức dịch cai quản trong làng của lão Hạc",
      "Cậu con trai của lão Hạc trở về quê sau nhiều năm đi đồn điền cao su",
      "Binh Tư — người hàng xóm chuyên sống bằng nghề trộm cắp trong làng",
      "Ông giáo — người hàng xóm trí thức nghèo, giàu lòng trắc ẩn và am hiểu lão Hạc"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại người được lão Hạc tin tưởng gửi gắm mảnh vườn và tiền làm ma.",
    "explanation": "Ông giáo đóng vai trò người kể chuyện theo ngôi thứ nhất, vừa chứng kiến bi kịch của lão Hạc, vừa gửi gắm những suy tư triết lí sâu sắc về nhân cách con người."
  },
  {
    "id": "L8_04_03",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Lão Hạc (Nam Cao) - Số phận người nông dân & phẩm giá",
    "category": "application",
    "difficulty": "easy",
    "question": "Vì sao lão Hạc nhất định không chịu bán mảnh vườn của con trai mà lại chọn bán cậu Vàng?",
    "options": [
      "Vì giá bán một con chó vàng ở chợ cao hơn nhiều so với cả mảnh vườn",
      "Vì mảnh vườn đang bị cắm nợ cho địa chủ nên lão không có quyền bán",
      "Vì mảnh vườn là kỉ niệm và tài sản để dành cho con trai khi về cưới vợ, còn cậu Vàng ngày càng tốn gạo nuôi",
      "Vì lão Hạc ghét cậu Vàng hay sủa ồn ào làm phiền hàng xóm"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ đến tình thương con sâu sắc và nỗi lo \"từng ấy tuổi đầu còn đi lừa một con chó\".",
    "explanation": "Lão Hạc thà nhịn đói, thậm chí bán đi kỉ vật gắn bó thân thiết nhất là cậu Vàng, chứ nhất quyết giữ nguyên vẹn mảnh vườn cho đứa con trai đi phu cao su."
  },
  {
    "id": "L8_04_04",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Lão Hạc (Nam Cao) - Số phận người nông dân & phẩm giá",
    "category": "application",
    "difficulty": "medium",
    "question": "Sau khi bán cậu Vàng, lão Hạc đã kể lại việc ấy với ông giáo bằng dáng vẻ và cảm xúc như thế nào?",
    "options": [
      "Cười như mếu, đôi mắt ầng ậc nước, mặt đột nhiên co rúm lại và khóc hu hu như trẻ con",
      "Tức giận mắng ông giáo vì trước đó không chịu mua giúp con chó vàng",
      "Bình thản lạnh lùng vì cho rằng nuôi chó chỉ tốn cơm gạo vô ích",
      "Vui vẻ khoe mình bán được món hời lớn nên định mua thêm gà vịt nuôi"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại câu nói xót xa: \"Mặt lão đột nhiên co rúm lại. Những vết nhăn xô lại với nhau...\".",
    "explanation": "Sự ân hận, đau đớn tột cùng của lão Hạc khi tự thấy mình đã \"lừa một con chó\" làm nổi bật trái tim nhân hậu, trong sạch và giàu lòng trắc ẩn của người nông dân già."
  },
  {
    "id": "L8_04_05",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Lão Hạc (Nam Cao) - Số phận người nông dân & phẩm giá",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai thứ lão Hạc gửi lại ông giáo trước khi qua đời là gì?",
    "options": [
      "Mảnh vườn của con trai và ba mươi đồng bạc (cùng tiền lo ma chay khi lão mất)",
      "Ngôi nhà ngói ba gian và chiếc rương gỗ đựng đầy đồ gốm",
      "Bộ quần áo lụa mới và cuốn sách cổ gia truyền của dòng họ",
      "Hai sào ruộng lúa và một con trâu kéo cày lớn nhất làng"
    ],
    "correctIndex": 0,
    "hint": "Lão Hạc lo trước cả phần sống cho con lẫn phần chết cho chính mình.",
    "explanation": "Lão Hạc gửi ông giáo trông hộ mảnh vườn cho con trai và gửi số tiền dành dụm để nhờ hàng xóm lo liệu ma chay, quyết không làm phiền lụy tới bất kì ai khi nhắm mắt."
  },
  {
    "id": "L8_04_06",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Lão Hạc (Nam Cao) - Số phận người nông dân & phẩm giá",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi nghe Binh Tư kể lão Hạc xin bả chó, ông giáo ban đầu đã suy nghĩ thế nào về lão?",
    "options": [
      "Dửng dưng không quan tâm vì cho rằng đó chỉ là chuyện thường ngày ở làng quê",
      "Buồn bã, thất vọng vì tưởng rằng cái đói nghèo đã làm tha hóa một con người lương thiện",
      "Lập tức chạy đi báo lí trưởng để bắt giữ lão Hạc vì tội trộm cắp",
      "Vui mừng vì nghĩ lão Hạc đã biết cách kiếm tiền để không phải chịu đói nữa"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại câu cảm thán của ông giáo: \"Cuộc đời quả thật cứ mỗi ngày một thêm đáng buồn...\".",
    "explanation": "Ông giáo tạm thời hiểu lầm lão Hạc định đánh bả chó hàng xóm. Sự hiểu lầm ấy tạo nên độ nén kịch tính, để rồi cái chết của lão Hạc phơi bày sự thật gây chấn động và day dứt khôn nguôi."
  },
  {
    "id": "L8_04_07",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Lão Hạc (Nam Cao) - Số phận người nông dân & phẩm giá",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cái chết dữ dội bằng bả chó của lão Hạc (\"vật vã ở trên giường, đầu tóc rũ rượi, quần áo xộc xệch, hai mắt long sòng sọc\") mang ý nghĩa sâu sắc gì?",
    "options": [
      "Là hình phạt tất yếu vì lão Hạc đã trót trộm đồ ăn của hàng xóm",
      "Thể hiện sự yếu đuối, thiếu nghị lực của những người nông dân lớn tuổi",
      "Minh họa cho thói mê tín dị đoan của người dân vùng nông thôn Bắc Bộ",
      "Tố cáo cảnh khốn cùng của nông dân trước 1945 và khẳng định phẩm giá trong sạch, lòng tự trọng cao quý của lão Hạc"
    ],
    "correctIndex": 3,
    "hint": "Liên hệ nguyên nhân thực sự khiến lão Hạc tự kết liễu đời mình.",
    "explanation": "Lão Hạc chọn cái chết đau đớn thay vì sa ngã hay ăn vào tiền của con trai. Cái chết ấy vừa lên án xã hội tàn bạo đẩy người lương thiện vào đường cùng, vừa rực sáng vẻ đẹp nhân cách bất diệt."
  },
  {
    "id": "L8_04_08",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Lão Hạc (Nam Cao) - Số phận người nông dân & phẩm giá",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu triết lí của ông giáo \"Chao ôi! Đối với những người ở quanh ta, nếu ta không cố tìm mà hiểu họ, thì ta chỉ thấy họ gàn dở, ngu ngốc, bần tiện, xấu xa, bỉ ổi...\" gửi gắm bài học gì?",
    "options": [
      "Không nên giao tiếp quá thân thiết với hàng xóm để tránh gặp rắc rối",
      "Phải nhìn con người bằng đôi mắt đồng cảm, yêu thương và chiều sâu thấu hiểu thay vì phán xét bề ngoài",
      "Người có học thức luôn đúng còn người lao động nghèo khó thì thiếu hiểu biết",
      "Muốn hiểu người khác chỉ cần nghe lời kể lại của những người xung quanh"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại việc cả vợ ông giáo và chính ông giáo từng có lúc hiểu lầm lão Hạc.",
    "explanation": "Nam Cao nhắc nhở một nguyên tắc nhân sinh và nghệ thuật sâu sắc: vẻ đẹp tâm hồn thường ẩn kín dưới vẻ ngoài lam lũ, khắc khổ; chỉ có lòng yêu thương mới giúp ta nhận ra và trân trọng họ."
  },
  {
    "id": "L8_04_09",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Lão Hạc (Nam Cao) - Số phận người nông dân & phẩm giá",
    "category": "theory",
    "difficulty": "hard",
    "question": "Điểm khác biệt nổi bật về nghệ thuật kể chuyện của Nam Cao trong \"Lão Hạc\" so với \"Tức nước vỡ bờ\" là gì?",
    "options": [
      "Xây dựng các cảnh đánh nhau gay cấn làm trục chính của toàn bộ cốt truyện",
      "Đặt câu chuyện trong khung cảnh thành thị hiện đại với nhiều yếu tố kì ảo",
      "Sử dụng hoàn toàn lời đối thoại kịch tính mà không có bất kì lời miêu tả nào",
      "Chú trọng khai thác diễn biến nội tâm tinh tế, đan xen tự sự với nghị luận triết lí qua điểm nhìn nhân vật \"tôi\""
    ],
    "correctIndex": 3,
    "hint": "So sánh vai trò của nhân vật ông giáo với người kể chuyện ngôi thứ ba trong \"Tắt đèn\".",
    "explanation": "Nếu Ngô Tất Tố mạnh về miêu tả cảnh huống, hành động và đối thoại kịch tính thì Nam Cao xuất sắc ở bút pháp phân tích tâm lí sâu sắc và giọng kể trữ tình, giàu chất suy tưởng."
  },
  {
    "id": "L8_04_10",
    "week": 4,
    "semester": 1,
    "stage": 1,
    "topic": "Lão Hạc (Nam Cao) - Số phận người nông dân & phẩm giá",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận xét nào đúng nhất về diễn biến thái độ của vợ ông giáo khi nghe câu chuyện của lão Hạc?",
    "options": [
      "Ban đầu thờ ơ, thậm chí khó chịu vì cảnh nghèo làm lòng trắc ẩn mòn mỏi, nhưng cuối cùng vẫn hiểu và thương lão",
      "Rất giàu có nhưng keo kiệt không bao giờ chịu giúp đỡ người khác",
      "Hoàn toàn là người ác độc giống như bà cô trong đoạn trích \"Trong lòng mẹ\"",
      "Từ đầu đến cuối luôn là người hăng hái cho lão Hạc vay tiền và gạo ăn"
    ],
    "correctIndex": 0,
    "hint": "Nhớ câu nói xót xa của ông giáo về người vợ: \"Vợ tôi không ác, nhưng thị khổ quá rồi\".",
    "explanation": "Nam Cao có cái nhìn rất nhân ái, thấu hiểu: sự lạnh lùng thoáng qua của vợ ông giáo xuất phát từ chính nỗi vất vả, thiếu thốn của gia đình mình; đến khi lão mất, thị cũng bùi ngùi thương cảm."
  },
  {
    "id": "L8_05_01",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện lịch sử - Lá cờ thêu sáu chữ vàng (Nguyễn Huy Tưởng)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc trưng cơ bản nhất của thể loại truyện lịch sử là gì?",
    "options": [
      "Tái hiện các sự kiện, nhân vật, bối cảnh gắn với một giai đoạn lịch sử có thật trong quá khứ",
      "Kể lại hoàn toàn các chuyện tưởng tượng ở một hành tinh khác trong tương lai",
      "Ghi chép thuần túy niên biểu và số liệu thống kê không có yếu tố nghệ thuật",
      "Thể hiện tâm trạng cá nhân bằng các câu thơ thất ngôn theo luật Đường"
    ],
    "correctIndex": 0,
    "hint": "Phân biệt giữa truyện lịch sử và tài liệu sử học thuần túy hoặc truyện viễn tưởng.",
    "explanation": "Truyện lịch sử dựa trên nền tảng sự kiện và nhân vật lịch sử có thật, đồng thời vận dụng trí tưởng tượng nghệ thuật để tái hiện sinh động bức tranh quá khứ và tâm hồn nhân vật."
  },
  {
    "id": "L8_05_02",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện lịch sử - Lá cờ thêu sáu chữ vàng (Nguyễn Huy Tưởng)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác giả của truyện lịch sử \"Lá cờ thêu sáu chữ vàng\" là nhà văn nào?",
    "options": [
      "Vũ Tú Nam",
      "Tô Hoài",
      "Nguyễn Huy Tưởng",
      "Đoàn Giỏi"
    ],
    "correctIndex": 2,
    "hint": "Ông cũng là tác giả của \"Đêm hội Long Trì\", \"An Tư\", \"Sống mãi với thủ đô\".",
    "explanation": "Nhà văn Nguyễn Huy Tưởng (1912–1960) là cây bút xuất sắc về đề tài lịch sử. \"Lá cờ thêu sáu chữ vàng\" (1960) là tác phẩm thiếu nhi kinh điển viết về người anh hùng nhỏ tuổi Trần Quốc Toản."
  },
  {
    "id": "L8_05_03",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện lịch sử - Lá cờ thêu sáu chữ vàng (Nguyễn Huy Tưởng)",
    "category": "application",
    "difficulty": "easy",
    "question": "Sáu chữ vàng mà Hoài Văn Hầu Trần Quốc Toản thêu trên lá cờ đỏ của mình là gì?",
    "options": [
      "Phá cường địch, báo hoàng ân",
      "Nam quốc sơn hà Nam đế cư",
      "Quyết chiến, quyết thắng giặc thù",
      "Bình Ngô phục quốc đại thành"
    ],
    "correctIndex": 0,
    "hint": "Bốn chữ đầu nói về tiêu diệt giặc mạnh, hai chữ sau nói về đền ơn vua.",
    "explanation": "Sáu chữ vàng \"Phá cường địch, báo hoàng ân\" (Phá giặc mạnh, đền ơn vua) biểu thị khí phách anh hùng, ý chí quật cường và lòng yêu nước nồng nàn của Trần Quốc Toản."
  },
  {
    "id": "L8_05_04",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện lịch sử - Lá cờ thêu sáu chữ vàng (Nguyễn Huy Tưởng)",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao trong hội nghị Bình Than, Trần Quốc Toản không được vào dự bàn việc nước cùng các vương hầu?",
    "options": [
      "Vì chàng bị vua nghi ngờ thông đồng với sứ giả giặc Nguyên",
      "Vì chàng quên mang theo lệnh bài khi đến bến Bình Than",
      "Vì chàng đến muộn khi cuộc họp đã kết thúc từ sáng sớm",
      "Vì chàng còn quá ít tuổi (mới 16 tuổi), theo lệ triều đình chưa được tham dự nghị sự"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại chi tiết lính canh ngăn chàng ngoài bến Bình Than và trái cam vua ban.",
    "explanation": "Dù rất nóng lòng muốn dâng kế đánh giặc, Quốc Toản vẫn bị lính canh chặn lại vì chưa đủ tuổi dự bàn việc quân cơ. Điều đó càng khiến chàng uất ức và quyết tâm tự lập đội quân chống giặc."
  },
  {
    "id": "L8_05_05",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện lịch sử - Lá cờ thêu sáu chữ vàng (Nguyễn Huy Tưởng)",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết Trần Quốc Toản \"bóp nát quả cam\" vua ban khi rời khỏi hội nghị Bình Than có ý nghĩa biểu tượng gì?",
    "options": [
      "Cho thấy chàng là người vụng về, thiếu kiềm chế khi cầm đồ vật trên tay",
      "Thể hiện nỗi buồn chán muốn từ bỏ việc quân để về nhà đọc sách",
      "Bày tỏ sự coi thường đối với món quà nhỏ bé của nhà vua",
      "Diễn tả nỗi căm phẫn giặc ngoại xâm và khát vọng được cống hiến, đánh giặc sục sôi không kìm nén nổi"
    ],
    "correctIndex": 3,
    "hint": "Nghĩ đến sự đối lập giữa tấm lòng biết ơn vua và nỗi hổ thẹn vì chưa được ra trận.",
    "explanation": "Chàng không hề tức giận nhà vua; trái lại, sự hờn tủi vì bị coi là trẻ con hòa cùng lòng căm thù quân Nguyên ngút trời đã dồn nén thành sức mạnh vô thức làm nát vụn quả cam trong tay."
  },
  {
    "id": "L8_05_06",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện lịch sử - Lá cờ thêu sáu chữ vàng (Nguyễn Huy Tưởng)",
    "category": "application",
    "difficulty": "medium",
    "question": "Ngôn ngữ trong truyện lịch sử thường mang đặc điểm nào để tạo nên \"không khí thời đại\" chân thực?",
    "options": [
      "Sử dụng dày đặc tiếng lóng hiện đại và từ mượn tiếng Anh của giới trẻ",
      "Sử dụng hợp lí các từ Hán Việt, cách xưng hô cổ và tên gọi chức tước, địa danh xưa",
      "Dùng toàn bộ câu văn ngắn một hoặc hai chữ như khẩu hiệu quảng cáo",
      "Tránh hoàn toàn việc nhắc đến tên triều đại, vũ khí hay phong tục cổ"
    ],
    "correctIndex": 1,
    "hint": "Nghĩ tới các từ như \"quan gia\", \"vương hầu\", \"Hưng Đạo Vương\", \"hào kiệt\", \"cường địch\".",
    "explanation": "Vốn từ ngữ cổ, danh xưng lễ nghi phong kiến và hình ảnh văn hóa thời Trần giúp người đọc như được sống lại giữa bầu không khí hào hùng của thế kỉ XIII."
  },
  {
    "id": "L8_05_07",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện lịch sử - Lá cờ thêu sáu chữ vàng (Nguyễn Huy Tưởng)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong \"Lá cờ thêu sáu chữ vàng\", nhân vật Chiêu Thành Vương và Hưng Đạo Vương hiện lên với vai trò gì đối với Trần Quốc Toản?",
    "options": [
      "Những bậc tiền bối yêu nước, hiểu lòng và tiếp thêm ý chí, niềm tin cho thế hệ trẻ",
      "Những nhân vật hài hước nhằm làm giảm bớt không khí nghiêm trang của trận đánh",
      "Những người chủ trương đầu hàng quân Nguyên để tránh cảnh chiến tranh",
      "Những kẻ đố kị, luôn tìm cách ngăn cản không cho Trần Quốc Toản lập công"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại thái độ khoan dung và trân trọng hào khí Đông A của các vị tướng thời Trần.",
    "explanation": "Sự thấu hiểu, khích lệ của vua Trần Nhân Tông, Hưng Đạo Vương và các vương hầu thể hiện truyền thống đoàn kết \"trên dưới đồng lòng\" — cội nguồn sức mạnh thời Trần."
  },
  {
    "id": "L8_05_08",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện lịch sử - Lá cờ thêu sáu chữ vàng (Nguyễn Huy Tưởng)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm khác biệt quan trọng giữa \"nhân vật lịch sử\" trong chính sử và \"nhân vật trong truyện lịch sử\" là gì?",
    "options": [
      "Trong truyện lịch sử, nhân vật có thể bị thay đổi hoàn toàn quốc tịch và thời đại sống",
      "Trong truyện lịch sử, nhân vật được nhà văn hư cấu thêm đối thoại, cử chỉ và diễn biến tâm lí dựa trên cốt lõi sự thật lịch sử",
      "Trong chính sử, nhân vật luôn được miêu tả chi tiết từng giấc mơ và suy nghĩ thầm kín",
      "Truyện lịch sử không cần tôn trọng bất kì sự kiện có thật nào trong quá khứ"
    ],
    "correctIndex": 1,
    "hint": "Nghĩ về ranh giới giữa \"tôn trọng sự thật lịch sử\" và \"hư cấu nghệ thuật\".",
    "explanation": "Nhà văn không bịa đặt sai lệch bản chất lịch sử, mà lấp đầy những khoảng trống của sử sách bằng tâm lí, lời thoại và chi tiết sinh động để nhân vật trở nên gần gũi, giàu sức truyền cảm."
  },
  {
    "id": "L8_05_09",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện lịch sử - Lá cờ thêu sáu chữ vàng (Nguyễn Huy Tưởng)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hình ảnh Trần Quốc Toản trong \"Lá cờ thêu sáu chữ vàng\" cho thấy điều gì về nghệ thuật xây dựng nhân vật của Nguyễn Huy Tưởng?",
    "options": [
      "Kết hợp hài hòa giữa tầm vóc anh hùng dân tộc và nét hồn nhiên, sôi nổi rất đáng yêu của tuổi thiếu niên",
      "Chỉ nhấn mạnh sự lạnh lùng, già dặn quá mức như một lão tướng từng trải",
      "Tập trung khai thác những khuyết điểm ích kỉ để phê phán tầng lớp quý tộc",
      "Tô vẽ nhân vật có phép thuật siêu nhiên để dễ dàng đánh bại quân giặc"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại cảnh chàng lo lắng mẹ mắng, rồi lại rưng rưng khi được mẹ hiểu và tự tay thêu cờ.",
    "explanation": "Chính sự giao hòa giữa khí phách \"bóp nát quả cam\" với tình thương mẹ và sự háo hức tuổi 16 đã khiến hình tượng Trần Quốc Toản vừa cao đẹp, vừa gần gũi sâu sắc với bạn đọc trẻ."
  },
  {
    "id": "L8_05_10",
    "week": 5,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện lịch sử - Lá cờ thêu sáu chữ vàng (Nguyễn Huy Tưởng)",
    "category": "theory",
    "difficulty": "hard",
    "question": "Mối quan hệ giữa \"bối cảnh lịch sử\" và \"tính cách nhân vật\" trong truyện lịch sử là gì?",
    "options": [
      "Bối cảnh chỉ là phần trang trí phụ, hoàn toàn không ảnh hưởng đến hành động nhân vật",
      "Nhân vật luôn tách rời và không quan tâm đến những biến cố của thời đại mình sống",
      "Bối cảnh đất nước nguy biến làm bộc lộ rõ nét lý tưởng, bản lĩnh và khí phách anh hùng của nhân vật",
      "Bối cảnh càng mờ nhạt thì câu chuyện càng mang đậm tính chất lịch sử"
    ],
    "correctIndex": 2,
    "hint": "Đặt Trần Quốc Toản vào thời điểm giặc Nguyên - Mông lăm le xâm lược Đại Việt.",
    "explanation": "Chính thời thế sục sôi \"sông núi nổi giận\" thời Trần đã hun đúc, thử thách và làm sáng ngời hào khí Đông A cùng tinh thần tự nguyện ra trận của người thiếu niên anh hùng."
  },
  {
    "id": "L8_06_01",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngắn hiện đại - Ngôi kể, điểm nhìn & chi tiết nghệ thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi người kể chuyện giấu mình, không trực tiếp tham gia câu chuyện nhưng biết hết mọi sự việc và tâm tư nhân vật, đó là ngôi kể nào?",
    "options": [
      "Ngôi kể thứ nhất (người kể xưng \"tôi\")",
      "Ngôi kể thứ hai (người kể gọi trực tiếp \"bạn\")",
      "Ngôi kể đối thoại không có người dẫn chuyện",
      "Ngôi kể thứ ba (người kể chuyện toàn tri)"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt giữa người kể xưng \"tôi\" và người kể đứng ngoài câu chuyện.",
    "explanation": "Ngôi kể thứ ba gọi tên các nhân vật bằng tên riêng hoặc đại từ (hắn, nó, cô, chị...), giúp linh hoạt bao quát không gian, thời gian và đi sâu vào nội tâm nhiều nhân vật."
  },
  {
    "id": "L8_06_02",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngắn hiện đại - Ngôi kể, điểm nhìn & chi tiết nghệ thuật",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong truyện ngắn \"Cô bé bán diêm\" của nhà văn An-đéc-xen, em bé đã quẹt tất cả mấy lần diêm?",
    "options": [
      "Hai lần (một lần thấy lò sưởi và một lần thấy bà nội)",
      "Năm lần (bốn lần quẹt từng que và lần thứ năm quẹt cả bao)",
      "Ba lần (mỗi lần chỉ quẹt một que diêm nhỏ)",
      "Bảy lần (tương ứng với bảy ngày trong tuần lễ)"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại lần lượt: lò sưởi, bàn ăn, cây thông Nô-en, bà nội, và cả bao diêm để giữ bà ở lại.",
    "explanation": "Cô bé quẹt diêm năm lần: bốn que đầu lần lượt mang lại ảo ảnh lò sưởi, bàn ăn, cây thông Nô-en, bà nội; lần thứ năm em quẹt cả bao diêm vì muốn níu giữ bà mãi mãi."
  },
  {
    "id": "L8_06_03",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngắn hiện đại - Ngôi kể, điểm nhìn & chi tiết nghệ thuật",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong truyện ngắn \"Gió lạnh đầu mùa\" của Thạch Lam, chị em Sơn và Lan đã làm gì khiến người đọc xúc động?",
    "options": [
      "Nhường toàn bộ phần cơm tối của cả gia đình cho bé Hiên mang về",
      "Bí mật lấy tiền mừng tuổi của mình mua một căn nhà mới cho mẹ con bé Hiên",
      "Rủ các bạn trong phố góp sách giáo khoa cũ tặng cho bé Hiên đi học",
      "Đem chiếc áo bông cũ của em Duyên đã mất tặng cho bé Hiên đang co ro trong gió lạnh"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại tấm lòng nhân hậu hồn nhiên của hai đứa trẻ con nhà khá giả dành cho bạn nghèo.",
    "explanation": "Chiếc áo bông cũ không chỉ là món quà vật chất nhỏ bé mà là biểu tượng đẹp đẽ của lòng trắc ẩn, sự sẻ chia ấm áp giữa mùa đông giá rét."
  },
  {
    "id": "L8_06_04",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngắn hiện đại - Ngôi kể, điểm nhìn & chi tiết nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Chi tiết chiếc áo bông cũ cuối cùng được mẹ bé Hiên mang trả lại, và mẹ Sơn không trách con mà còn cho mẹ Hiên vay năm hào may áo mới, thể hiện điều gì?",
    "options": [
      "Hai bà mẹ bất đồng quan điểm về cách dạy dỗ con cái trong khu phố",
      "Mẹ Sơn giận dữ vì nghĩ mẹ con bé Hiên cố tình lấy trộm chiếc áo kỉ niệm",
      "Sự tôn trọng lòng tự trọng của người nghèo và tinh thần tương thân tương ái ấm áp giữa con người với con người",
      "Mẹ bé Hiên muốn tỏ ra mình giàu có không thua kém gì gia đình Sơn"
    ],
    "correctIndex": 2,
    "hint": "Chú ý cả hai hành động đẹp: trả áo và cho vay tiền may áo mới.",
    "explanation": "Thạch Lam khéo léo tôn vinh vẻ đẹp của cả người cho lẫn người nhận: người nghèo vẫn giữ lòng tự trọng, còn người khá giả ứng xử tinh tế, nhân hậu đầy yêu thương."
  },
  {
    "id": "L8_06_05",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngắn hiện đại - Ngôi kể, điểm nhìn & chi tiết nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong \"Chiếc lá cuối cùng\" của O. Henry, vì sao chiếc lá thường xuân cuối cùng lại được coi là một \"kiệt tác\" của cụ Bơ-men?",
    "options": [
      "Vì nó được vẽ bằng loại sơn vàng quý hiếm đắt tiền nhất tại thành phố Niu Oóc",
      "Vì nó được vẽ bằng cả lòng thương yêu và sự hi sinh tính mạng, giúp thắp lại niềm hi vọng sống cho Giôn-xi",
      "Vì nó có kích thước khổng lồ bao phủ kín toàn bộ bức tường gạch nhà đối diện",
      "Vì nó đã giành được giải nhất trong cuộc triển lãm hội họa quốc gia"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại đêm mưa tuyết cụ Bơ-men trèo thang vẽ chiếc lá lên bức tường gạch.",
    "explanation": "Chiếc lá không chỉ giống thật đến mức đánh lừa được cả con mắt họa sĩ mà quan trọng hơn, nó cứu sống một con người — đúng nghĩa một kiệt tác nghệ thuật vị nhân sinh."
  },
  {
    "id": "L8_06_06",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngắn hiện đại - Ngôi kể, điểm nhìn & chi tiết nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Điểm đặc sắc nhất trong nghệ thuật đảo ngược tình huống (kết thúc bất ngờ) của O. Henry trong \"Chiếc lá cuối cùng\" là gì?",
    "options": [
      "Cả Giôn-xi và Xiu đều không hề hay biết cụ Bơ-men sống ở tầng dưới nhà mình",
      "Giôn-xi tưởng mình sẽ chết khi chiếc lá rụng nhưng lại được cứu sống, còn cụ Bơ-men khỏe mạnh lại hi sinh vì vẽ chiếc lá",
      "Giôn-xi phát hiện ra chiếc lá đó thực chất là một cánh bướm đậu trên tường",
      "Cơn bão đột ngột dừng lại và mùa xuân trở về chỉ sau một đêm"
    ],
    "correctIndex": 1,
    "hint": "Đặt sự hồi sinh của Giôn-xi bên cạnh tin dữ về cụ Bơ-men ở cuối truyện.",
    "explanation": "Hai lần đảo ngược tình huống liên tiếp vừa gây bất ngờ nghệ thuật, vừa dồn nén cảm xúc thương cảm và khâm phục tấm lòng cao cả của người họa sĩ già."
  },
  {
    "id": "L8_06_07",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngắn hiện đại - Ngôi kể, điểm nhìn & chi tiết nghệ thuật",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong truyện ngắn, thế nào là \"chi tiết nghệ thuật tiêu biểu\"?",
    "options": [
      "Chi tiết càng dài dòng, càng liệt kê nhiều số liệu thì càng giàu giá trị nghệ thuật",
      "Chi tiết lặp đi lặp lại nguyên văn ở đầu mỗi đoạn văn để dễ học thuộc lòng",
      "Chi tiết nhỏ nhưng giàu sức gợi, góp phần khắc họa tính cách nhân vật, thúc đẩy cốt truyện hoặc gửi gắm tư tưởng chủ đề",
      "Chi tiết chỉ dùng để miêu tả thời tiết mà không liên quan gì tới nhân vật"
    ],
    "correctIndex": 2,
    "hint": "Liên hệ vai trò của chiếc lá thường xuân cuối cùng hay que diêm cuối cùng.",
    "explanation": "Sức mạnh của truyện ngắn thường nằm ở những chi tiết đắt giá (như quả cam bị bóp nát, chiếc áo bông cũ, chiếc lá trên tường) — nhỏ bé nhưng tỏa sáng tư tưởng của cả tác phẩm."
  },
  {
    "id": "L8_06_08",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngắn hiện đại - Ngôi kể, điểm nhìn & chi tiết nghệ thuật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trình tự các mộng tưởng trong \"Cô bé bán diêm\" (lò sưởi -> bàn ăn -> cây thông Nô-en -> bà nội) vận động theo quy luật tâm lí nào?",
    "options": [
      "Từ những nhu cầu vật chất thiết yếu (ấm áp, no đủ) vươn lên nhu cầu tinh thần thiêng liêng (niềm vui, tình yêu thương)",
      "Từ giấc mơ tương lai xa xôi quay về những nỗi sợ hãi quá khứ",
      "Từ niềm vui trọn vẹn dần chuyển sang sự chán nản và tuyệt vọng",
      "Ngẫu nhiên không có bất kì mối liên hệ nào với hoàn cảnh đói rét của em bé"
    ],
    "correctIndex": 0,
    "hint": "Hỏi xem em bé đang thiếu những gì: cái ấm, thức ăn, niềm vui lễ hội và người thân yêu.",
    "explanation": "Trình tự tăng tiến rất hợp lí và xót xa: trước hết là cái ấm (lò sưởi), cái no (ngỗng quay), niềm vui tuổi thơ (cây thông), rồi cao nhất là hơi ấm tình thân (bà nội)."
  },
  {
    "id": "L8_06_09",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngắn hiện đại - Ngôi kể, điểm nhìn & chi tiết nghệ thuật",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mỗi khi một que diêm tắt đi, hiện thực lạnh lẽo lại ập về. Thủ pháp nghệ thuật chủ đạo nào được An-đéc-xen sử dụng xuyên suốt câu chuyện?",
    "options": [
      "Đồng nhất hoàn toàn giữa giấc mơ và đời sống thực tế xung quanh",
      "Đối lập tương phản giữa mộng tưởng rực rỡ, ấm áp và thực tại tối tăm, lạnh giá",
      "Trào phúng châm biếm sự ngây thơ của cô bé trong đêm giao thừa",
      "Phóng đại sức mạnh của ngọn lửa diêm như một phép màu có thật"
    ],
    "correctIndex": 1,
    "hint": "So sánh cảnh trước và sau khi từng que diêm vụt tắt.",
    "explanation": "Sự đan xen tương phản giữa ánh sáng – bóng tối, ấm áp – rét buốt, no đủ – đói khát đã khoét sâu bi kịch cô độc của cô bé bán diêm và lên án sự thờ ơ của xã hội."
  },
  {
    "id": "L8_06_10",
    "week": 6,
    "semester": 1,
    "stage": 1,
    "topic": "Truyện ngắn hiện đại - Ngôi kể, điểm nhìn & chi tiết nghệ thuật",
    "category": "theory",
    "difficulty": "hard",
    "question": "Khi chuyển đổi một truyện ngắn từ ngôi kể thứ nhất sang ngôi kể thứ ba, điều nào thường thay đổi rõ rệt nhất?",
    "options": [
      "Tác phẩm tự động chuyển từ thể loại tự sự sang thể loại thơ trữ tình",
      "Tên các nhân vật phụ trong truyện không còn được phép xuất hiện nữa",
      "Tính chủ quan trong giọng kể giảm bớt, nhưng khả năng quan sát đa chiều và bao quát nhiều nhân vật tăng lên",
      "Cốt truyện chính và ý nghĩa chủ đề bắt buộc phải đổi sang hướng ngược lại hoàn toàn"
    ],
    "correctIndex": 2,
    "hint": "So sánh ưu thế của ngôi \"tôi\" (trực tiếp, sâu lắng) và ngôi thứ ba (khách quan, bao quát).",
    "explanation": "Ngôi kể chi phối điểm nhìn và sắc thái biểu đạt: ngôi thứ nhất giàu cảm xúc trực tiếp, còn ngôi thứ ba mở rộng tầm nhìn để nhà văn tự do miêu tả nhiều nhân vật, sự kiện."
  },
  {
    "id": "L8_07_01",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành tiếng Việt - Từ tượng hình, tượng thanh & từ địa phương",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khái niệm nào sau đây định nghĩa chính xác về \"từ tượng hình\"?",
    "options": [
      "Từ dùng để biểu thị sắc thái tình cảm ngạc nhiên, vui sướng",
      "Từ mô phỏng âm thanh của tự nhiên hoặc con người",
      "Từ gợi tả hình ảnh, dáng vẻ, trạng thái của sự vật, con người",
      "Từ chỉ dùng trong một vùng địa phương nhất định của đất nước"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt giữa \"hình\" (hình ảnh, dáng vẻ) và \"thanh\" (âm thanh).",
    "explanation": "Từ tượng hình gợi tả dáng vẻ, trạng thái, hình ảnh cụ thể (lom khom, móm mém, xộc xệch...), giúp câu văn trở nên sinh động, giàu tính tạo hình."
  },
  {
    "id": "L8_07_02",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành tiếng Việt - Từ tượng hình, tượng thanh & từ địa phương",
    "category": "theory",
    "difficulty": "easy",
    "question": "Dãy từ nào sau đây gồm toàn \"từ tượng thanh\"?",
    "options": [
      "Xanh biếc, đỏ thắm, trắng muốt, vàng ươm",
      "Lộp độp, rì rào, khúc khích, ồm ồm",
      "Mênh mông, chênh vênh, ngoằn ngoèo, gập ghềnh",
      "Lom khom, lác đác, rũ rượi, chỏng quèo"
    ],
    "correctIndex": 1,
    "hint": "Đọc lên và lắng nghe nhóm từ mô phỏng âm thanh tiếng mưa, tiếng gió, tiếng cười, giọng nói.",
    "explanation": "\"Lộp độp\" (tiếng mưa/chân), \"rì rào\" (tiếng gió/sóng), \"khúc khích\" (tiếng cười), \"ồm ồm\" (tiếng nói trầm lớn) đều là các từ tượng thanh mô phỏng âm thanh."
  },
  {
    "id": "L8_07_03",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành tiếng Việt - Từ tượng hình, tượng thanh & từ địa phương",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong câu \"Chị Dậu rón rén bưng một bát lớn đến chỗ chồng nằm\", từ \"rón rén\" thuộc loại từ nào và có tác dụng gì?",
    "options": [
      "Biệt ngữ xã hội chỉ dùng trong giới thợ mộc thời xưa",
      "Từ ngữ địa phương chỉ được dùng riêng ở vùng đồng bằng Nam Bộ",
      "Từ tượng hình, gợi tả bước đi thật khẽ khàng, cẩn trọng của chị Dậu",
      "Từ tượng thanh, mô phỏng tiếng bước chân vang to trên nền đất"
    ],
    "correctIndex": 2,
    "hint": "Chú ý dáng đi nhẹ nhàng khi sợ làm đổ bát cháo và đánh thức chồng.",
    "explanation": "\"Rón rén\" là từ tượng hình, khắc họa sinh động cử chỉ nhẹ nhàng, nâng niu và tấm lòng thương chồng hết mực của chị Dậu."
  },
  {
    "id": "L8_07_04",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành tiếng Việt - Từ tượng hình, tượng thanh & từ địa phương",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhóm từ \"mô (đâu), tê (kia), răng (sao), rứa (thế)\" thuộc lớp từ nào của tiếng Việt?",
    "options": [
      "Từ tượng hình gợi tả trạng thái chuyển động",
      "Từ ngữ địa phương (phương ngữ miền Trung)",
      "Từ mượn nguyên dạng từ ngôn ngữ châu Âu",
      "Biệt ngữ xã hội của học sinh sinh viên"
    ],
    "correctIndex": 1,
    "hint": "Những từ này thường xuất hiện quen thuộc trong dân ca, câu hò xứ Nghệ, xứ Huế.",
    "explanation": "Đây là các từ ngữ địa phương (tiếng miền Trung), góp phần tạo nên màu sắc vùng miền chân thực khi giao tiếp tại địa phương hoặc khi xây dựng nhân vật trong văn học."
  },
  {
    "id": "L8_07_05",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành tiếng Việt - Từ tượng hình, tượng thanh & từ địa phương",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong các cặp từ sau, cặp nào thể hiện đúng sự tương ứng giữa \"từ địa phương Nam Bộ\" và \"từ toàn dân\"?",
    "options": [
      "Đen - mực; trắng - tuyết; đỏ - son",
      "Mẹ - bầm; bát - đọi; dứa - gai",
      "Chén - bát; thơm - dứa; heo - lợn",
      "Xe đạp - xế độ; tiền - xèng; bạn - cạ"
    ],
    "correctIndex": 2,
    "hint": "Nhớ cách gọi đồ dùng ăn uống và tên trái cây phổ biến ở miền Nam so với từ phổ thông.",
    "explanation": "Ở Nam Bộ, \"chén\" tương ứng với \"bát\", \"trái thơm\" tương ứng với \"quả dứa\", \"con heo\" tương ứng với \"con lợn\" trong ngôn ngữ toàn dân."
  },
  {
    "id": "L8_07_06",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành tiếng Việt - Từ tượng hình, tượng thanh & từ địa phương",
    "category": "theory",
    "difficulty": "medium",
    "question": "Thế nào là \"biệt ngữ xã hội\"?",
    "options": [
      "Từ ngữ có nghĩa trái ngược hoàn toàn nhau trong từ điển",
      "Từ ngữ chỉ dùng trong một tầng lớp xã hội hoặc nhóm người nhất định",
      "Từ ngữ miêu tả đặc trưng cảnh sắc bốn mùa trong năm",
      "Từ ngữ cổ từ thời phong kiến không ai còn hiểu được nữa"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ: từ \"phỗng\" của giới buôn cổ vật hay \"cháy giáo án\", \"tủ đè\" trong giới học đường.",
    "explanation": "Biệt ngữ xã hội chỉ lưu hành trong một nhóm, nghề nghiệp hoặc tầng lớp nhất định (ví dụ học sinh gọi điểm kém là \"ngỗng\", \"trứng\"). Khi dùng rộng rãi cần tránh lạm dụng."
  },
  {
    "id": "L8_07_07",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành tiếng Việt - Từ tượng hình, tượng thanh & từ địa phương",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu văn \"Tiếng nước xối xả chảy xuống khe đá, gió thổi vi vu qua những rặng thông già\", có những từ tượng thanh nào?",
    "options": [
      "Chảy xuống, thổi qua",
      "Xối xả, vi vu",
      "Khe đá, thông già",
      "Tiếng nước, rặng thông"
    ],
    "correctIndex": 1,
    "hint": "Tìm các từ trực tiếp mô phỏng âm thanh của nước chảy mạnh và gió thổi.",
    "explanation": "\"Xối xả\" gợi âm thanh và cường độ nước đổ ào ạt, \"vi vu\" mô phỏng tiếng gió lướt êm qua tán thông, làm bức tranh thiên nhiên giàu nhạc điệu."
  },
  {
    "id": "L8_07_08",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành tiếng Việt - Từ tượng hình, tượng thanh & từ địa phương",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao trong tác phẩm văn học, nhà văn vẫn sử dụng từ ngữ địa phương và biệt ngữ xã hội một cách có chọn lọc?",
    "options": [
      "Để đánh đố người đọc khiến tác phẩm khó hiểu và mang vẻ bí ẩn",
      "Vì quy định bắt buộc mọi truyện ngắn đều phải viết bằng phương ngữ",
      "Để tô đậm màu sắc địa phương, hoàn cảnh xã hội và làm nổi bật tính cách riêng của nhân vật",
      "Vì nhà văn chưa nắm vững vốn từ vựng toàn dân khi sáng tác"
    ],
    "correctIndex": 2,
    "hint": "Liên hệ cách dùng từ \"tía\", \"má\" trong văn Nam Bộ hay \"mợ\", \"u\" trong văn Bắc Bộ.",
    "explanation": "Việc sử dụng chừng mực từ địa phương và biệt ngữ xã hội giúp ngôn ngữ nhân vật chân thực, giàu bản sắc vùng miền và tầng lớp sống, tránh sự đơn điệu giả tạo."
  },
  {
    "id": "L8_07_09",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành tiếng Việt - Từ tượng hình, tượng thanh & từ địa phương",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong câu \"Gương mặt lão Hạc đột nhiên co rúm lại, những vết nhăn xô lại với nhau, ép cho nước mắt chảy ra\", việc sử dụng các từ \"co rúm, xô lại\" có giá trị biểu đạt gì?",
    "options": [
      "Châm biếm ngoại hình xấu xí của người nông dân lúc về già",
      "Gợi ra bầu không khí vui nhộn, hài hước trong cuộc trò chuyện với ông giáo",
      "Diễn tả chân thực, xúc động nỗi đau đớn tột cùng đang dồn nén trong tâm hồn lão Hạc",
      "Chứng tỏ lão Hạc đang gặp cơn gió lạnh ngoài sân thổi vào mặt"
    ],
    "correctIndex": 2,
    "hint": "Chú ý giá trị tạo hình và khả năng \"tả tâm lí qua ngoại hình\" của từ tượng hình.",
    "explanation": "Các từ gợi hình ảnh mạnh mẽ đã khắc họa nét mặt đau thương đến biến dạng, giúp người đọc cảm nhận trực tiếp nỗi ân hận xé lòng của lão Hạc khi bán cậu Vàng."
  },
  {
    "id": "L8_07_10",
    "week": 7,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành tiếng Việt - Từ tượng hình, tượng thanh & từ địa phương",
    "category": "application",
    "difficulty": "hard",
    "question": "Câu văn nào dưới đây cần tránh lạm dụng biệt ngữ xã hội để phù hợp với hoàn cảnh giao tiếp trang trọng (bài văn nghị luận, báo cáo)?",
    "options": [
      "Chúng ta cần rèn luyện phương pháp học tập chủ động để nâng cao hiệu quả tiếp thu kiến thức.",
      "Nhóm em hôm nay thuyết trình chưa đạt kết quả tốt vì chưa kịp hoàn thiện phần trình chiếu cuối.",
      "Việc giữ gìn sự trong sáng của tiếng Việt là trách nhiệm chung của mỗi học sinh.",
      "Nhóm em hôm nay thuyết trình hơi bị \"toang\" vì cả lũ chưa kịp \"cày\" phần slide cuối."
    ],
    "correctIndex": 3,
    "hint": "Tìm câu dùng tiếng lóng tuổi teen không thích hợp trong văn bản trang trọng.",
    "explanation": "Các biệt ngữ như \"toang\", \"cày\", \"cả lũ\" chỉ phù hợp với trò chuyện thân mật, bông đùa giữa bạn bè; đưa vào báo cáo hoặc văn nghị luận sẽ làm mất tính chuẩn mực, lịch sự."
  },
  {
    "id": "L8_08_01",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành viết - Kể lại một chuyến đi hoặc hoạt động xã hội",
    "category": "theory",
    "difficulty": "easy",
    "question": "Ngôi kể phù hợp nhất khi viết bài văn kể lại một chuyến đi hoặc một hoạt động xã hội mà bản thân em trực tiếp tham gia là gì?",
    "options": [
      "Ngôi thứ nhất (xưng \"tôi\" hoặc \"em\")",
      "Không cần xác định ngôi kể trong bài viết",
      "Sử dụng xen kẽ ngôi thứ hai suốt bài",
      "Ngôi thứ ba hoàn toàn ẩn mình"
    ],
    "correctIndex": 0,
    "hint": "Người kể là chính người đã trải nghiệm chuyến đi hoặc hoạt động đó.",
    "explanation": "Sử dụng ngôi thứ nhất giúp em chia sẻ tự nhiên, chân thực những quan sát trực tiếp, cảm xúc và suy nghĩ sâu sắc của bản thân sau chuyến đi hoặc hoạt động xã hội."
  },
  {
    "id": "L8_08_02",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành viết - Kể lại một chuyến đi hoặc hoạt động xã hội",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bố cục chuẩn của một bài văn kể lại một chuyến đi hoặc một hoạt động xã hội gồm mấy phần?",
    "options": [
      "Một đoạn văn dài duy nhất không xuống dòng",
      "Hai phần: Lý do và Kết thúc",
      "Bốn phần: Giải thích, Bàn luận, Phản đề, Liên hệ",
      "Ba phần: Mở bài, Thân bài, Kết bài"
    ],
    "correctIndex": 3,
    "hint": "Nhớ cấu trúc chung của bài văn tự sự trong chương trình Ngữ văn 8.",
    "explanation": "Bài văn gồm 3 phần rõ ràng: Mở bài (giới thiệu chuyến đi/hoạt động và ấn tượng chung), Thân bài (kể lại trình tự diễn biến kết hợp miêu tả, biểu cảm), Kết bài (nêu ý nghĩa và cảm xúc, bài học)."
  },
  {
    "id": "L8_08_03",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành viết - Kể lại một chuyến đi hoặc hoạt động xã hội",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong phần Mở bài của bài văn kể lại một hoạt động xã hội, người viết cần đáp ứng yêu cầu cơ bản nào?",
    "options": [
      "Kể chi tiết toàn bộ từng lời nói của các thành viên trong suốt cả buổi",
      "Giới thiệu được tên hoạt động, thời gian, địa điểm, lí do tham gia và cảm xúc chung ban đầu",
      "Đưa ra bài học đạo đức dài dòng trước khi nhắc tới tên hoạt động",
      "Liệt kê đầy đủ hóa đơn chi phí và danh sách điện thoại của ban tổ chức"
    ],
    "correctIndex": 1,
    "hint": "Mở bài chỉ dẫn dắt ngắn gọn, rõ thông tin trọng tâm để gợi sự tò mò.",
    "explanation": "Mở bài hiệu quả giúp người đọc nắm ngay hoạt động nào, diễn ra ở đâu, khi nào và vì sao em ấn tượng với nó, tạo mạch dẫn tự nhiên sang phần Thân bài."
  },
  {
    "id": "L8_08_04",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành viết - Kể lại một chuyến đi hoặc hoạt động xã hội",
    "category": "application",
    "difficulty": "medium",
    "question": "Để bài văn kể lại một chuyến đi không bị khô khan như bản tường thuật biên bản, người viết nên kết hợp phương thức tự sự với yếu tố nào?",
    "options": [
      "Nghị luận chứng minh công thức khoa học phức tạp",
      "Trích dẫn nguyên văn toàn bộ nội quy giao thông đường bộ",
      "Thống kê lặp đi lặp lại giờ giấc di chuyển từng phút một",
      "Miêu tả cảnh vật, con người và biểu cảm trực tiếp hoặc gián tiếp"
    ],
    "correctIndex": 3,
    "hint": "Nghĩ xem điều gì làm cảnh đẹp và kỉ niệm trở nên sống động trước mắt người đọc.",
    "explanation": "Sự đan xen tự sự với miêu tả (cảnh sắc, không khí, gương mặt con người) và biểu cảm (rung động, suy ngẫm) sẽ thổi hồn cho chuyến đi, tạo dấu ấn nghệ thuật riêng."
  },
  {
    "id": "L8_08_05",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành viết - Kể lại một chuyến đi hoặc hoạt động xã hội",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi kể lại một hoạt động xã hội (ví dụ: trồng cây xanh, thăm trại trẻ mồ côi, dọn vệ sinh bãi biển), trình tự sắp xếp ý trong Thân bài hợp lí nhất là gì?",
    "options": [
      "Kết thúc buổi hoạt động -> Lí do tổ chức -> Tên từng bạn trong lớp",
      "Liệt kê cảm nhận cuối ngày -> Giới thiệu lịch sử địa phương -> Trích dẫn ca dao",
      "Nói về một chuyến du lịch hoàn toàn khác -> Kể sơ qua buổi hoạt động",
      "Chuẩn bị trước hoạt động -> Diễn biến chính theo thời gian -> Kết thúc và khoảnh khắc ấn tượng nhất"
    ],
    "correctIndex": 3,
    "hint": "Theo dõi tiến trình tự nhiên từ lúc bắt đầu đến khi hoàn thành công việc.",
    "explanation": "Trình tự thời gian (trước – trong – sau hoạt động) giúp mạch văn mạch lạc, dễ theo dõi và tạo điểm nhấn rõ rệt ở những khoảnh khắc giàu cảm xúc nhất."
  },
  {
    "id": "L8_08_06",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành viết - Kể lại một chuyến đi hoặc hoạt động xã hội",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn văn nào dưới đây minh họa tốt nhất cách kết hợp kể – tả – biểu cảm khi kể về chuyến thăm bảo tàng?",
    "options": [
      "Chúng tôi đến bảo tàng lúc 8 giờ sáng. Lúc 8 giờ 15 mua vé. Lúc 8 giờ 30 vào phòng số 1 rồi đến 10 giờ ra về.",
      "Bước qua cánh cửa gỗ lớn, một không gian trầm mặc hiện ra trước mắt. Những hiện vật nhuốm màu thời gian nằm lặng lẽ dưới ánh đèn vàng dịu khiến lòng tôi trào dâng niềm biết ơn sâu sắc.",
      "Tôi rất thích đi tham quan vì rất vui và ý nghĩa. Chuyến đi này thật tuyệt vời và đáng nhớ đối với tôi.",
      "Bảo tàng có diện tích lớn và nhiều phòng trưng bày khác nhau. Học sinh phải giữ trật tự khi đi tham quan theo hàng."
    ],
    "correctIndex": 1,
    "hint": "Chọn đoạn có hình ảnh cụ thể, tính từ gợi cảm và cảm xúc chân thực.",
    "explanation": "Đoạn đầu vừa kể hành động (\"bước qua cánh cửa\"), vừa tả cảnh (\"trầm mặc\", \"ánh đèn vàng dịu\"), vừa bộc lộ cảm xúc (\"trào dâng niềm biết ơn\"), rất giàu sức gợi."
  },
  {
    "id": "L8_08_07",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành viết - Kể lại một chuyến đi hoặc hoạt động xã hội",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong một bài văn kể về chuyến đi thực tế, lỗi diễn đạt nào sau đây cần tránh nhất?",
    "options": [
      "Dành nhiều dung lượng miêu tả khoảnh khắc đáng nhớ nhất của chuyến đi",
      "Khép lại bài bằng một suy ngẫm chân thành về điều bản thân học được",
      "Liệt kê đều đều theo kiểu \"rồi sau đó... tiếp theo... tiếp nữa...\" mà thiếu điểm nhấn cảm xúc và chi tiết tiêu biểu",
      "Sử dụng một vài từ tượng hình, tượng thanh để gợi không khí thiên nhiên"
    ],
    "correctIndex": 2,
    "hint": "Đây là lỗi \"kể lể dàn trải\" rất hay gặp ở học sinh khi viết bài tự sự.",
    "explanation": "Kể dàn trải mọi sự việc ngang bằng nhau khiến bài viết nhạt nhòa. Cần chọn lọc các chi tiết đắt giá, tập trung đào sâu vào khoảnh khắc tạo ấn tượng mạnh nhất."
  },
  {
    "id": "L8_08_08",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành viết - Kể lại một chuyến đi hoặc hoạt động xã hội",
    "category": "application",
    "difficulty": "hard",
    "question": "Khi chỉnh sửa bài văn kể lại chuyến đi trước khi nộp, bước kiểm tra nào giúp nâng cao chất lượng liên kết mạch văn?",
    "options": [
      "Kiểm tra các từ ngữ chuyển ý thời gian, không gian và xóa bỏ những chi tiết lạc đề, lặp từ",
      "Thay toàn bộ dấu chấm câu bằng dấu chấm than để tăng cảm xúc",
      "Thêm càng nhiều từ ngữ nước ngoài càng khiến bài văn hiện đại hơn",
      "Đếm xem bài viết có đủ đúng 100 chữ rồi dừng lại ngay"
    ],
    "correctIndex": 0,
    "hint": "Nhớ bước \"Chỉnh sửa\" trong quy trình 4 bước viết bài văn.",
    "explanation": "Rà soát liên kết giữa các đoạn, kiểm tra chính tả, loại bỏ chi tiết thừa và tinh chỉnh câu văn giàu hình ảnh là khâu quan trọng để bài viết hoàn chỉnh, thuyết phục."
  },
  {
    "id": "L8_08_09",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành viết - Kể lại một chuyến đi hoặc hoạt động xã hội",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Một Kết bài sâu sắc cho bài văn kể lại hoạt động thiện nguyện cần đạt được điều gì?",
    "options": [
      "Bắt đầu giới thiệu lại từ đầu địa chỉ và ngày giờ tập trung của đoàn",
      "Chỉ viết ngắn gọn một câu \"Thế là hết chuyến đi, em đi ngủ\"",
      "Khẳng định giá trị nhân văn của hoạt động và nêu suy nghĩ, lời hứa hành động tích cực của bản thân trong tương lai",
      "Chê trách những bạn không thể tham gia buổi hoạt động hôm đó"
    ],
    "correctIndex": 2,
    "hint": "Kết bài cần tạo dư âm và mở ra ý nghĩa lâu dài của trải nghiệm.",
    "explanation": "Ngoài việc khép lại câu chuyện, Kết bài tốt còn đúc kết bài học trưởng thành, tinh thần trách nhiệm với cộng đồng và khát vọng tiếp tục lan tỏa những điều tốt đẹp."
  },
  {
    "id": "L8_08_10",
    "week": 8,
    "semester": 1,
    "stage": 1,
    "topic": "Thực hành viết - Kể lại một chuyến đi hoặc hoạt động xã hội",
    "category": "theory",
    "difficulty": "hard",
    "question": "Điểm khác biệt trọng tâm giữa \"kể lại một chuyến đi\" và \"kể lại một hoạt động xã hội\" là gì?",
    "options": [
      "Hai dạng bài này hoàn toàn không dùng đến bố cục Mở bài – Thân bài – Kết bài",
      "Chuyến đi bắt buộc viết bằng ngôi thứ ba còn hoạt động xã hội viết bằng ngôi thứ hai",
      "Chuyến đi thường nhấn mạnh trải nghiệm cảnh quan, văn hóa, còn hoạt động xã hội nhấn mạnh ý nghĩa đóng góp cộng đồng và tinh thần sẻ chia",
      "Hoạt động xã hội không được phép có yếu tố miêu tả con người hay cảm xúc cá nhân"
    ],
    "correctIndex": 2,
    "hint": "Xác định trọng tâm thông điệp của mỗi đề tài.",
    "explanation": "Cả hai đều là văn tự sự kết hợp miêu tả, biểu cảm; tuy nhiên trọng tâm của bài kể chuyến đi thiên về khám phá vẻ đẹp vùng đất mới, còn bài kể hoạt động xã hội làm nổi bật giá trị vì cộng đồng."
  },
  {
    "id": "L8_09_01",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp chặng 1 - Truyện ngắn hiện đại & truyện lịch sử",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cặp tác phẩm và tác giả nào sau đây được ghép ĐÚNG hoàn toàn?",
    "options": [
      "Lá cờ thêu sáu chữ vàng - Ngô Tất Tố; Gió lạnh đầu mùa - Thanh Tịnh; Tôi đi học - Nguyên Hồng",
      "Trong lòng mẹ - Nguyễn Huy Tưởng; Tức nước vỡ bờ - Nguyên Hồng; Lão Hạc - Thạch Lam",
      "Tôi đi học - Thanh Tịnh; Trong lòng mẹ - Nguyên Hồng; Lão Hạc - Nam Cao",
      "Tôi đi học - Nam Cao; Tức nước vỡ bờ - Thanh Tịnh; Lão Hạc - Ngô Tất Tố"
    ],
    "correctIndex": 2,
    "hint": "Rà soát cẩn thận tên từng nhà văn đã học ở Chặng 1.",
    "explanation": "Đáp án đúng nối chính xác ba kiệt tác: \"Tôi đi học\" (Thanh Tịnh), \"Trong lòng mẹ\" (Nguyên Hồng), \"Lão Hạc\" (Nam Cao)."
  },
  {
    "id": "L8_09_02",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp chặng 1 - Truyện ngắn hiện đại & truyện lịch sử",
    "category": "exam",
    "difficulty": "easy",
    "question": "Điểm chung lớn nhất về nội dung tư tưởng của ba văn bản \"Trong lòng mẹ\", \"Tức nước vỡ bờ\" và \"Lão Hạc\" là gì?",
    "options": [
      "Đều tập trung châm biếm thói học đòi quý tộc của giới tư sản thành thị",
      "Đều kể về những chiến công oanh liệt của quân dân Đại Việt trong kháng chiến chống ngoại xâm",
      "Đều phản ánh số phận cay đắng của con người trước cách mạng và ngợi ca vẻ đẹp nhân hậu, tình yêu thương sâu sắc",
      "Đều ca ngợi cuộc sống sung túc, nhàn hạ của tầng lớp địa chủ nông thôn xưa"
    ],
    "correctIndex": 2,
    "hint": "Nhớ lại giá trị hiện thực và giá trị nhân đạo của dòng văn học 1930–1945.",
    "explanation": "Cả ba tác phẩm đều thấm đượm giá trị hiện thực phê phán và nhân đạo sâu sắc: xót thương người nghèo khổ đồng thời nâng niu tình mẫu tử, tình vợ chồng, tình phụ tử và nhân phẩm cao quý."
  },
  {
    "id": "L8_09_03",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp chặng 1 - Truyện ngắn hiện đại & truyện lịch sử",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong các từ in đậm dưới đây, từ nào là TỪ TƯỢNG THANH?",
    "options": [
      "Con đường làng ngoằn ngoèo uốn quanh bờ đê.",
      "Cụ già ngồi im với đôi mắt móm mém hiền từ.",
      "Tiếng cười khanh khách vang lên từ phía sân trường.",
      "Dáng bà ngoại lom khom quét lá dưới gốc bưởi."
    ],
    "correctIndex": 2,
    "hint": "Tìm từ trực tiếp mô phỏng âm thanh phát ra.",
    "explanation": "\"Khanh khách\" mô phỏng tiếng cười trong và vang nên là từ tượng thanh; các từ \"lom khom\", \"ngoằn ngoèo\", \"móm mém\" đều là từ tượng hình."
  },
  {
    "id": "L8_09_04",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp chặng 1 - Truyện ngắn hiện đại & truyện lịch sử",
    "category": "exam",
    "difficulty": "medium",
    "question": "Phẩm chất chung nổi bật ở bé Hồng (\"Trong lòng mẹ\"), chị Dậu (\"Tức nước vỡ bờ\") và lão Hạc (\"Lão Hạc\") là gì?",
    "options": [
      "Tình yêu thương gia đình mãnh liệt, sẵn sàng chịu thiệt thòi hoặc đấu tranh hết mình để bảo vệ người thân",
      "Sự cam chịu tuyệt đối không bao giờ dám bày tỏ suy nghĩ riêng",
      "Tính cách ích kỉ, chỉ nghĩ đến lợi ích bản thân khi gặp khó khăn",
      "Thói kiêu ngạo, khinh thường những người hàng xóm nghèo khó"
    ],
    "correctIndex": 0,
    "hint": "Nghĩ đến tình cảm bé Hồng dành cho mẹ, chị Dậu cho chồng, lão Hạc cho con.",
    "explanation": "Tình thân ruột thịt chính là điểm sáng ngời nhất làm nên vẻ đẹp bất tử của ba nhân vật trước giông bão cuộc đời."
  },
  {
    "id": "L8_09_05",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp chặng 1 - Truyện ngắn hiện đại & truyện lịch sử",
    "category": "exam",
    "difficulty": "medium",
    "question": "Câu văn nào sau đây sử dụng hiệu quả TỪ TƯỢNG HÌNH để gợi tả khung cảnh làng quê?",
    "options": [
      "Mọi người cần chấp hành đúng quy định khi tham gia giao thông trên đường.",
      "Tôi rất vui vì được điểm cao trong bài kiểm tra Ngữ văn vừa rồi.",
      "Cánh đồng lúa chín vàng mênh mông, những con đê chạy ngoằn ngoèo giữa hàng tre rợp bóng.",
      "Hôm nay lớp chúng tôi có năm tiết học và một buổi sinh hoạt tập thể cuối tuần."
    ],
    "correctIndex": 2,
    "hint": "Tìm câu chứa từ gợi hình ảnh dáng vẻ, không gian rộng lớn và đường nét uốn lượn.",
    "explanation": "Hai từ tượng hình \"mênh mông\" và \"ngoằn ngoèo\" giúp tái hiện sinh động không gian rộng mở và đường nét mềm mại của bức tranh làng quê."
  },
  {
    "id": "L8_09_06",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp chặng 1 - Truyện ngắn hiện đại & truyện lịch sử",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong các chi tiết dưới đây, chi tiết nào thuộc truyện lịch sử \"Lá cờ thêu sáu chữ vàng\"?",
    "options": [
      "Trần Quốc Toản bóp nát quả cam vua ban trong nỗi hờn tủi vì chưa được dự bàn việc nước",
      "Người họa sĩ già âm thầm vẽ chiếc lá cuối cùng trong đêm mưa tuyết buốt giá",
      "Cậu bé đứng bên sân trường Mĩ Lí nghe ông đốc gọi tên vào lớp học mới",
      "Bà cô cố tình hỏi xoáy vào nỗi nhớ mẹ của đứa cháu nhỏ mồ côi cha"
    ],
    "correctIndex": 0,
    "hint": "Nhớ lại biểu tượng nổi tiếng gắn liền với người anh hùng thời Trần.",
    "explanation": "Chi tiết \"bóp nát quả cam\" là dấu ấn lịch sử và nghệ thuật đặc sắc khắc họa lòng yêu nước sục sôi của Hoài Văn Hầu Trần Quốc Toản."
  },
  {
    "id": "L8_09_07",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp chặng 1 - Truyện ngắn hiện đại & truyện lịch sử",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đặc điểm nghệ thuật nào phân biệt rõ nhất \"Tôi đi học\" (Thanh Tịnh) với \"Tức nước vỡ bờ\" (Ngô Tất Tố)?",
    "options": [
      "\"Tôi đi học\" thiên về dòng cảm xúc trữ tình nhẹ nhàng, còn \"Tức nước vỡ bờ\" giàu kịch tính và đối thoại gay gắt",
      "\"Tôi đi học\" là truyện lịch sử trung đại, còn \"Tức nước vỡ bờ\" là truyện viễn tưởng",
      "\"Tôi đi học\" dùng ngôi kể thứ ba, còn \"Tức nước vỡ bờ\" dùng ngôi kể thứ nhất",
      "\"Tôi đi học\" viết bằng thơ tự do, còn \"Tức nước vỡ bờ\" viết bằng văn biền ngẫu"
    ],
    "correctIndex": 0,
    "hint": "So sánh không khí và nhịp điệu kể chuyện của hai văn bản.",
    "explanation": "Thanh Tịnh mê hoặc người đọc bằng chất thơ êm dịu của hoài niệm; Ngô Tất Tố cuốn hút bằng xung đột xã hội dữ dội và sức mạnh đối thoại giàu kịch tính."
  },
  {
    "id": "L8_09_08",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp chặng 1 - Truyện ngắn hiện đại & truyện lịch sử",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong một đề kiểm tra đọc hiểu truyện ngắn, câu hỏi yêu cầu \"nêu tác dụng của một chi tiết nghệ thuật tiêu biểu\". Hướng trả lời đầy đủ nhất là gì?",
    "options": [
      "Kể lại toàn bộ tiểu sử cuộc đời tác giả từ lúc nhỏ đến khi mất",
      "Nêu số lần xuất hiện của dấu phẩy và dấu chấm trong câu chứa chi tiết",
      "Chỉ ra ý nghĩa của chi tiết trong việc khắc họa nhân vật, thúc đẩy cốt truyện và thể hiện tư tưởng, tình cảm của tác giả",
      "Chỉ cần chép lại nguyên văn chi tiết đó mà không cần giải thích gì thêm"
    ],
    "correctIndex": 2,
    "hint": "Nhớ đủ 3 tầng tác dụng: cốt truyện – nhân vật – chủ đề/tư tưởng.",
    "explanation": "Một câu trả lời chuẩn mực cần chỉ rõ vai trò của chi tiết về cả phương diện nghệ thuật (tạo tình huống, tô đậm tâm lí) lẫn nội dung (làm sáng chủ đề, cảm xúc tác giả)."
  },
  {
    "id": "L8_09_09",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp chặng 1 - Truyện ngắn hiện đại & truyện lịch sử",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi đọc đoạn trích \"Chiếc lá cuối cùng\", việc nhà văn giữ kín sự thật về đêm cụ Bơ-men vẽ chiếc lá cho đến tận cuối truyện có tác dụng gì?",
    "options": [
      "Tạo bất ngờ nghệ thuật sâu sắc, đẩy cảm xúc xót thương và lòng khâm phục của người đọc lên cao trào",
      "Làm giảm bớt vai trò của nhân vật Giôn-xi trong đoạn kết tác phẩm",
      "Giúp câu chuyện trở nên ngắn hơn và dễ in trên một trang báo",
      "Chứng tỏ người kể chuyện quên mất sự kiện đã xảy ra vào đêm hôm trước"
    ],
    "correctIndex": 0,
    "hint": "Nghĩ về hiệu ứng \"kết thúc bất ngờ\" đặc trưng của O. Henry.",
    "explanation": "Thủ pháp trì hoãn thông tin khiến sự hi sinh âm thầm của cụ Bơ-men khi được hé lộ càng trở nên chói sáng, gây chấn động và lay động mạnh mẽ trái tim độc giả."
  },
  {
    "id": "L8_09_10",
    "week": 9,
    "semester": 1,
    "stage": 1,
    "topic": "Ôn tập tổng hợp chặng 1 - Truyện ngắn hiện đại & truyện lịch sử",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong câu \"Thưa bà, tui vừa mới đi mần về tới nhà\", cách dùng các từ ngữ địa phương \"tui, mần\" đem lại hiệu quả nào nếu đặt trong lời thoại nhân vật truyện ngắn?",
    "options": [
      "Thay thế hoàn toàn chức năng của từ tượng thanh trong câu",
      "Chứng tỏ câu văn đang mắc lỗi chính tả nghiêm trọng cần gạch bỏ ngay",
      "Tạo giọng điệu chân chất, tự nhiên và gợi rõ bản sắc vùng miền của nhân vật",
      "Làm cho người đối diện không thể hiểu được bất kì nội dung chính nào"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt giữa việc dùng từ địa phương trong lời thoại nhân vật văn học và trong văn bản hành chính.",
    "explanation": "Trong sáng tác văn học, việc đưa một vài từ ngữ địa phương vừa phải (\"tui\", \"mần\") vào lời thoại giúp cá thể hóa nhân vật, mang hơi thở đời sống vùng miền rất sống động."
  },
  {
    "id": "L8_10_01",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật - Luật bằng trắc, vần, nhịp & phép đối",
    "category": "theory",
    "difficulty": "easy",
    "question": "Một bài thơ thất ngôn bát cú Đường luật có số câu và số chữ mỗi câu như thế nào?",
    "options": [
      "8 câu, mỗi câu 5 chữ",
      "4 câu, mỗi câu 7 chữ",
      "8 câu, mỗi câu 7 chữ",
      "Số câu tự do, xen kẽ câu 6 chữ và câu 8 chữ"
    ],
    "correctIndex": 2,
    "hint": "Giải nghĩa từng từ Hán Việt: \"thất ngôn\" = bảy chữ, \"bát cú\" = tám câu.",
    "explanation": "\"Thất ngôn bát cú\" gồm 8 dòng thơ, mỗi dòng 7 tiếng, tuân thủ nghiêm ngặt các quy định về bố cục, niêm, luật bằng – trắc, vần, nhịp và phép đối."
  },
  {
    "id": "L8_10_02",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật - Luật bằng trắc, vần, nhịp & phép đối",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bố cục truyền thống của một bài thơ thất ngôn bát cú Đường luật gồm bốn cặp câu theo thứ tự nào?",
    "options": [
      "Mở – Thắt – Đỉnh – Gỡ",
      "Khai – Thừa – Chuyển – Hợp",
      "Đề – Thực – Luận – Kết",
      "Hỏi – Đáp – Bình – Luận"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt bố cục 4 phần của bài 8 câu (Đề - Thực - Luận - Kết) với bài tứ tuyệt 4 câu (Khai - Thừa - Chuyển - Hợp).",
    "explanation": "Thất ngôn bát cú gồm 4 cặp câu: hai câu Đề (1–2), hai câu Thực (3–4), hai câu Luận (5–6) và hai câu Kết (7–8); còn Khai – Thừa – Chuyển – Hợp là bố cục của thơ tứ tuyệt."
  },
  {
    "id": "L8_10_03",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật - Luật bằng trắc, vần, nhịp & phép đối",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong quy định về \"vần\" của thơ thất ngôn bát cú Đường luật, vần thường được gieo ở vị trí nào?",
    "options": [
      "Chữ cuối của tất cả 8 câu, đổi vần liên tục qua từng cặp câu",
      "Chữ cuối của các câu 1, 2, 4, 6, 8 (thường là vần bằng, độc vận)",
      "Chữ thứ sáu của câu 2 và chữ thứ tư của câu 4",
      "Chữ đầu của các câu lẻ 1, 3, 5, 7"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại các chữ \"tà – hoa – nhà – gia – ta\" trong bài \"Qua Đèo Ngang\".",
    "explanation": "Thơ thất ngôn bát cú thường gieo một vần bằng duy nhất (độc vận) ở cuối các câu 1, 2, 4, 6, 8 (riêng câu 1 có thể gieo vần hoặc không)."
  },
  {
    "id": "L8_10_04",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật - Luật bằng trắc, vần, nhịp & phép đối",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong thơ Đường luật, \"phép đối\" bắt buộc phải được sử dụng ở những cặp câu nào của bài thất ngôn bát cú?",
    "options": [
      "Câu 1 đối với câu 8 và câu 2 đối với câu 7",
      "Hai câu Thực (3–4) và hai câu Luận (5–6)",
      "Hai câu Đề (1–2) và hai câu Kết (7–8)",
      "Chỉ duy nhất hai câu mở đầu (1–2)"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại cặp câu \"Lom khom dưới núi... / Lác đác bên sông...\" và \"Nhớ nước đau lòng... / Thương nhà mỏi miệng...\".",
    "explanation": "Phép đối (đối ý, đối từ loại, đối thanh điệu) là yêu cầu đặc trưng ở hai cặp câu giữa bài: cặp Thực (3–4) và cặp Luận (5–6)."
  },
  {
    "id": "L8_10_05",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật - Luật bằng trắc, vần, nhịp & phép đối",
    "category": "application",
    "difficulty": "medium",
    "question": "Quy tắc \"niêm\" trong thơ thất ngôn bát cú Đường luật đòi hỏi sự cùng thanh (B – B hoặc T – T) ở chữ thứ 2 giữa các cặp câu nào?",
    "options": [
      "Câu 1 với 2; câu 3 với 4; câu 5 với 6; câu 7 với 8",
      "Câu 1 với 3; câu 2 với 4; câu 5 với 7; câu 6 với 8",
      "Chữ thứ nhất của tất cả các câu đều phải cùng thanh bằng",
      "Câu 1 với 8; câu 2 với 3; câu 4 với 5; câu 6 với 7"
    ],
    "correctIndex": 3,
    "hint": "Niêm nghĩa là \"dính liền\" để kết nối các cặp câu với nhau thành một khối bền chặt.",
    "explanation": "Để bài thơ có sự liên kết âm thanh nhịp nhàng, chữ thứ 2 của câu 1 phải niêm với câu 8, câu 2 với 3, câu 4 với 5, và câu 6 với 7."
  },
  {
    "id": "L8_10_06",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật - Luật bằng trắc, vần, nhịp & phép đối",
    "category": "application",
    "difficulty": "medium",
    "question": "Nhịp ngắt phổ biến nhất của thơ thất ngôn Đường luật là gì?",
    "options": [
      "Nhịp 4/3 hoặc nhịp 2/2/3",
      "Không có nhịp cố định, ngắt ngẫu nhiên theo cảm hứng",
      "Nhịp 5/2 cố định cho mọi câu",
      "Nhịp 3/4 hoặc nhịp 1/6"
    ],
    "correctIndex": 0,
    "hint": "Thử đọc câu: \"Bước tới Đèo Ngang / bóng xế tà\".",
    "explanation": "Câu thơ 7 chữ Đường luật thường ngắt nhịp chẵn trước lẻ sau (4/3 hoặc 2/2/3), tạo âm điệu cân đối, trang trọng."
  },
  {
    "id": "L8_10_07",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật - Luật bằng trắc, vần, nhịp & phép đối",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài thơ thất ngôn tứ tuyệt Đường luật (\"tứ tuyệt\" = 4 câu), vai trò của hai câu 3 (Chuyển) và 4 (Hợp) là gì?",
    "options": [
      "Câu Chuyển chỉ lặp lại y hệt câu 1; câu Hợp liệt kê lại toàn bộ đề bài",
      "Câu Chuyển giới thiệu nhân vật mới; câu Hợp tóm tắt cốt truyện từ đầu",
      "Câu Chuyển mở ra hướng nhìn hoặc cảm xúc mới; câu Hợp chốt lại ý thơ và mở rộng dư âm",
      "Hai câu cuối bắt buộc phải sử dụng phép đối thanh gay gắt hơn câu 1–2"
    ],
    "correctIndex": 2,
    "hint": "Nhớ cấu trúc: Khai (mở ý) – Thừa (tiếp nối) – Chuyển (bước ngoặt) – Hợp (kết thúc lắng đọng).",
    "explanation": "Trong tứ tuyệt, câu 3 tạo sự chuyển ý bất ngờ hoặc nâng cảm xúc lên nấc mới, còn câu 4 khép lại bài thơ hàm súc, giàu sức gợi."
  },
  {
    "id": "L8_10_08",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật - Luật bằng trắc, vần, nhịp & phép đối",
    "category": "theory",
    "difficulty": "hard",
    "question": "Dựa vào câu thơ đầu tiên \"Bước tới Đèo Ngang, bóng xế tà\", bài thơ \"Qua Đèo Ngang\" thuộc luật gì?",
    "options": [
      "Luật bằng (vì chữ thứ bảy \"tà\" mang thanh bằng)",
      "Luật vần trắc gieo ở các câu lẻ",
      "Luật hỗn hợp không theo quy định bằng – trắc nào",
      "Luật trắc (vì chữ thứ hai \"tới\" mang thanh trắc)"
    ],
    "correctIndex": 3,
    "hint": "Quy tắc xác định luật thơ Đường: nhìn thanh điệu chữ thứ 2 của câu thứ nhất.",
    "explanation": "Trong \"Bước tới Đèo Ngang, bóng xế tà\", tiếng thứ 2 là \"tới\" (dấu sắc — thanh trắc), do đó toàn bài theo luật trắc."
  },
  {
    "id": "L8_10_09",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật - Luật bằng trắc, vần, nhịp & phép đối",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao quy tắc \"Nhất tam ngũ bất luận, nhị tứ lục phân minh\" lại quan trọng khi sáng tác hoặc đọc hiểu thơ Đường luật?",
    "options": [
      "Cho phép linh hoạt thanh điệu ở các chữ 1, 3, 5 nhưng bắt buộc chuẩn xác bằng – trắc ở các chữ 2, 4, 6",
      "Khuyên người làm thơ không cần quan tâm đến vần điệu của câu cuối",
      "Yêu cầu các chữ 1, 3, 5 phải giống hệt nhau còn chữ 2, 4, 6 viết tự do",
      "Áp dụng riêng cho văn xuôi biền ngẫu thời trung đại"
    ],
    "correctIndex": 0,
    "hint": "Giải nghĩa cụm từ \"bất luận\" (không bắt buộc khắt khe) và \"phân minh\" (rõ ràng, nghiêm ngặt).",
    "explanation": "Nhờ chữ 2, 4, 6 giữ đúng bằng – trắc xen kẽ (đúng niêm, đúng luật) mà câu thơ vẫn cân đối nhạc tính, trong khi chữ 1, 3, 5 được thoáng hơn để biểu đạt tự nhiên."
  },
  {
    "id": "L8_10_10",
    "week": 10,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ Đường luật - Luật bằng trắc, vần, nhịp & phép đối",
    "category": "application",
    "difficulty": "hard",
    "question": "Khi so sánh thơ thất ngôn bát cú và thất ngôn tứ tuyệt, điểm giống nhau cốt lõi nhất là gì?",
    "options": [
      "Đều gồm đúng 8 câu thơ với bố cục Đề – Thực – Luận – Kết",
      "Đều có 7 chữ mỗi câu, tuân thủ chặt chẽ quy luật niêm, luật bằng – trắc và thường gieo vần bằng",
      "Đều bắt buộc phải có đúng 2 cặp câu đối nhau ở giữa bài",
      "Đều là các thể thơ tự do du nhập từ phương Tây đầu thế kỉ XX"
    ],
    "correctIndex": 1,
    "hint": "Lọc ra những đặc trưng chung của dòng thơ Đường luật 7 chữ.",
    "explanation": "Dù khác nhau về dung lượng (8 câu so với 4 câu) và quy định phép đối (tứ tuyệt không bắt buộc đối), cả hai đều tuân theo chuẩn mực thơ Đường luật 7 chữ nghiêm ngặt."
  },
  {
    "id": "L8_11_01",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Qua Đèo Ngang (Bà Huyện Thanh Quan) & Thu điếu (Nguyễn Khuyến)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai bài thơ \"Qua Đèo Ngang\" và \"Thu điếu\" lần lượt do ai sáng tác?",
    "options": [
      "Bà Huyện Thanh Quan và Trần Tế Xương",
      "Bà Huyện Thanh Quan và Nguyễn Khuyến",
      "Hồ Xuân Hương và Nguyễn Đình Chiểu",
      "Nguyễn Khuyến và Tản Đà"
    ],
    "correctIndex": 1,
    "hint": "Nhớ biệt danh \"Tam nguyên Yên Đổ\" và nữ sĩ nổi tiếng với nỗi niềm hoài cổ.",
    "explanation": "\"Qua Đèo Ngang\" là kiệt tác của Bà Huyện Thanh Quan (Nguyễn Thị Hinh); \"Thu điếu\" (Câu cá mùa thu) nằm trong chùm thơ thu nổi tiếng của Nguyễn Khuyến."
  },
  {
    "id": "L8_11_02",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Qua Đèo Ngang (Bà Huyện Thanh Quan) & Thu điếu (Nguyễn Khuyến)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ \"Qua Đèo Ngang\" được sáng tác theo thể thơ nào?",
    "options": [
      "Thơ lục bát dân gian",
      "Thất ngôn bát cú Đường luật",
      "Thơ tự do tám chữ",
      "Thất ngôn tứ tuyệt Đường luật"
    ],
    "correctIndex": 1,
    "hint": "Đếm số câu (8 câu) và số chữ mỗi câu (7 chữ).",
    "explanation": "\"Qua Đèo Ngang\" gồm 8 câu, mỗi câu 7 chữ, tuân thủ chặt chẽ niêm, luật trắc, vần \"a\" và phép đối ở hai cặp câu Thực – Luận."
  },
  {
    "id": "L8_11_03",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Qua Đèo Ngang (Bà Huyện Thanh Quan) & Thu điếu (Nguyễn Khuyến)",
    "category": "application",
    "difficulty": "easy",
    "question": "Thời điểm và không gian được miêu tả trong hai câu đề của \"Qua Đèo Ngang\" gợi cảm giác gì?",
    "options": [
      "Đêm rằm trung thu lung linh ánh đèn lồng giữa kinh thành náo nhiệt",
      "Buổi trưa mùa hạ nóng bức, nhộn nhịp tiếng xe ngựa qua lại",
      "Buổi sáng mùa xuân rộn rã, đông vui với hoa nở ngập lối đi",
      "Buổi chiều tà hoang sơ, vắng lặng, đượm buồn nơi ranh giới núi non hùng vĩ"
    ],
    "correctIndex": 3,
    "hint": "Đọc kĩ hai câu: \"Bước tới Đèo Ngang, bóng xế tà / Cỏ cây chen đá, lá chen hoa\".",
    "explanation": "Bóng chiều tà sắp tắt kết hợp cảnh cỏ cây, đá, lá, hoa đan xen hoang vắng đã đặt nền cho nỗi buồn cô đơn và tâm trạng hoài cổ của nữ sĩ."
  },
  {
    "id": "L8_11_04",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Qua Đèo Ngang (Bà Huyện Thanh Quan) & Thu điếu (Nguyễn Khuyến)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong hai câu thực \"Lom khom dưới núi, tiều vài chú / Lác đác bên sông, chợ mấy nhà\", việc đảo ngữ \"Lom khom\", \"Lác đác\" lên đầu câu có tác dụng gì?",
    "options": [
      "Tạo nhịp điệu dồn dập, vui nhộn như cảnh ngày hội làng",
      "Nhấn mạnh sự nhỏ bé, thưa thớt, quạnh quẽ của cuộc sống con người giữa thiên nhiên bao la",
      "Khẳng định vùng Đèo Ngang là khu đô thị sầm uất và đông đúc nhất cả nước",
      "Gợi cảm giác sợ hãi trước những cơn thú dữ rình rập bên sông"
    ],
    "correctIndex": 1,
    "hint": "Chú ý vị trí đầu câu của hai từ láy tượng hình \"Lom khom\", \"Lác đác\".",
    "explanation": "Nghệ thuật đảo ngữ kết hợp phép đối chỉnh và từ láy gợi hình đã làm nổi bật cảnh tượng thưa thớt, heo hút, khiến nỗi cô đơn càng thấm thía."
  },
  {
    "id": "L8_11_05",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Qua Đèo Ngang (Bà Huyện Thanh Quan) & Thu điếu (Nguyễn Khuyến)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu luận \"Nhớ nước đau lòng, con quốc quốc / Thương nhà mỏi miệng, cái gia gia\" sử dụng thủ pháp nghệ thuật đặc sắc nào?",
    "options": [
      "Nói giảm nói tránh kết hợp câu hỏi tu từ",
      "Ẩn dụ chuyển đổi cảm giác kết hợp so sánh ngang bằng",
      "Chơi chữ đồng âm kết hợp nhân hóa và phép đối chỉnh",
      "Nói quá kết hợp liệt kê hàng loạt tên các loài chim rừng"
    ],
    "correctIndex": 2,
    "hint": "Chú ý tên hai loài chim \"quốc\" (cuốc) và \"gia gia\" (đa đa) trùng âm với từ \"quốc\" (nước) và \"gia\" (nhà).",
    "explanation": "Tác giả vừa mượn tiếng chim gợi nỗi \"nhớ nước, thương nhà\", vừa đối thanh – đối ý cực chỉnh, nâng tâm trạng hoài cổ lên đỉnh điểm da diết."
  },
  {
    "id": "L8_11_06",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Qua Đèo Ngang (Bà Huyện Thanh Quan) & Thu điếu (Nguyễn Khuyến)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài \"Thu điếu\" (Nguyễn Khuyến), cảnh sắc mùa thu đồng bằng Bắc Bộ được cảm nhận chủ yếu qua những điểm nhìn nào?",
    "options": [
      "Hoàn toàn là hồi tưởng trong mơ, không có điểm nhìn không gian thực tế",
      "Từ trong ngôi nhà gỗ tối tăm nhìn qua khe cửa hẹp ra đường phố",
      "Từ trên đỉnh núi cao nhìn thẳng xuống toàn bộ đại dương rộng lớn",
      "Từ gần (ao thu, thuyền câu) hướng lên cao và xa (tầng mây, trời xanh ngắt), rồi quay lại gần (bờ ao, chân bèo)"
    ],
    "correctIndex": 3,
    "hint": "Theo dõi hình ảnh: chiếc thuyền câu -> sóng biếc, lá vàng -> tầng mây, trời xanh ngắt -> cá dưới chân bèo.",
    "explanation": "Điểm nhìn linh hoạt từ gần đến cao rộng rồi trở về gần tạo nên chiều sâu không gian trong trẻo, thanh sơ mà vắng lặng đặc trưng của bức tranh thu làng cảnh Việt Nam."
  },
  {
    "id": "L8_11_07",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Qua Đèo Ngang (Bà Huyện Thanh Quan) & Thu điếu (Nguyễn Khuyến)",
    "category": "application",
    "difficulty": "medium",
    "question": "Các vần \"eo\" (trong veo, bé tẻo teo, đưa vèo, vắng teo, chân bèo) trong \"Thu điếu\" góp phần diễn tả cảm giác gì?",
    "options": [
      "Sự dữ dội, cuồn cuộn của thiên nhiên trong cơn bão mùa thu",
      "Giọng điệu châm biếm gay gắt thói đời giả dối chốn quan trường",
      "Bầu không khí náo nức, rộng mở tràn đầy sức sống tuổi trẻ",
      "Không gian mùa thu cứ thu nhỏ, lắng sâu lại, gợi nét yên ả và nỗi buồn man mác"
    ],
    "correctIndex": 3,
    "hint": "Vần \"eo\" là vần hẹp, đọc lên có độ khép nhẹ và chìm lắng.",
    "explanation": "Việc sử dụng tài tình tử vận \"eo\" (vần hẹp, khó gieo) cho thấy bậc thầy ngôn ngữ của Nguyễn Khuyến, diễn tả hoàn hảo cảnh thu nhỏ xinh, tĩnh lặng và tâm trạng cô quạnh."
  },
  {
    "id": "L8_11_08",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Qua Đèo Ngang (Bà Huyện Thanh Quan) & Thu điếu (Nguyễn Khuyến)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu kết \"Cá đâu đớp động dưới chân bèo\" trong \"Thu điếu\" sử dụng thủ pháp cổ điển quen thuộc nào?",
    "options": [
      "Đảo ngược thời gian từ cuối thu trở về đầu mùa xuân",
      "Lấy động tả tĩnh (tiếng cá khẽ động càng làm nổi bật sự tĩnh lặng tuyệt đối của ao thu)",
      "Phóng đại tiếng cá đớp mồi vang dội khắp cả làng quê",
      "Lấy tĩnh tả động (không gian yên ắng che khuất tiếng sấm rền ngoài xa)"
    ],
    "correctIndex": 1,
    "hint": "Hãy lắng nghe âm thanh thật khẽ trong một không gian cực kì yên tĩnh.",
    "explanation": "Chỉ khi mọi thứ lặng phắc đến tuyệt đối, người câu cá mới nghe rõ tiếng cá đớp động khẽ dưới chân bèo; âm thanh rất nhỏ càng tô đậm vẻ vắng lặng mênh mông."
  },
  {
    "id": "L8_11_09",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Qua Đèo Ngang (Bà Huyện Thanh Quan) & Thu điếu (Nguyễn Khuyến)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh cụm từ \"ta với ta\" trong câu kết \"Qua Đèo Ngang\" với câu kết \"Bạn đến chơi nhà\" (Nguyễn Khuyến), ta thấy điểm khác biệt lớn nhất là gì?",
    "options": [
      "Trong \"Qua Đèo Ngang\", \"ta với ta\" là nỗi cô đơn tột cùng; còn trong \"Bạn đến chơi nhà\", đó là niềm giao cảm gắn bó trọn vẹn giữa hai người bạn tri âm",
      "Trong \"Qua Đèo Ngang\" là sự vui mừng khi gặp bạn; còn trong \"Bạn đến chơi nhà\" là nỗi buồn bị bỏ rơi",
      "Cả hai bài đều dùng \"ta với ta\" để than thở về sự nghèo đói vật chất",
      "Cả hai bài đều dùng \"ta với ta\" để chỉ hai kẻ thù đối mặt nhau"
    ],
    "correctIndex": 0,
    "hint": "Đặt cụm \"ta với ta\" vào ngữ cảnh \"Một mảnh tình riêng\" vs \"Bác đến chơi đây\".",
    "explanation": "Cùng một cụm từ nhưng sắc thái trái ngược hoàn toàn: Bà Huyện Thanh Quan đối diện với chính mình giữa trời non nước mênh mông; còn Nguyễn Khuyến hòa làm một với tri kỉ trong tình bạn chân thành."
  },
  {
    "id": "L8_11_10",
    "week": 11,
    "semester": 1,
    "stage": 2,
    "topic": "Qua Đèo Ngang (Bà Huyện Thanh Quan) & Thu điếu (Nguyễn Khuyến)",
    "category": "theory",
    "difficulty": "hard",
    "question": "Cả \"Qua Đèo Ngang\" và \"Thu điếu\" đều tiêu biểu cho bút pháp nghệ thuật truyền thống nào của thơ trung đại?",
    "options": [
      "Bút pháp tả thực khô khan chỉ thống kê số lượng cây cối và vật thể",
      "Bút pháp tả cảnh ngụ tình: mượn đường nét, màu sắc, âm thanh thiên nhiên để gửi gắm tâm trạng con người",
      "Bút pháp hài kịch cường điệu để châm biếm các nhân vật lố bịch",
      "Bút pháp siêu thực phá vỡ hoàn toàn quy luật logic thông thường"
    ],
    "correctIndex": 1,
    "hint": "Đọc thiên nhiên không chỉ để thấy cảnh đẹp mà còn thấy tâm sự tác giả.",
    "explanation": "Mỗi cảnh thu vắng lặng ở Yên Đổ hay chiều tà Đèo Ngang đều in đậm tâm trạng riêng: nỗi buồn hoài cổ, nhớ nước thương nhà và tâm thế ẩn dật thanh cao."
  },
  {
    "id": "L8_12_01",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Bạn đến chơi nhà (Nguyễn Khuyến) & Chạy giặc (Nguyễn Đình Chiểu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ \"Bạn đến chơi nhà\" (Nguyễn Khuyến) thuộc thể thơ gì và bộc lộ chủ đề nào?",
    "options": [
      "Thơ lục bát; miêu tả cảnh lễ hội mùa xuân nơi thôn dã",
      "Thất ngôn bát cú Đường luật; ca ngợi tình bạn tri âm chân thành, vượt lên mọi thiếu thốn vật chất",
      "Thất ngôn tứ tuyệt Đường luật; bày tỏ nỗi đau trước cảnh đất nước mất tự do",
      "Thơ ngũ ngôn; khuyên răn con cháu chăm lo học hành thi cử"
    ],
    "correctIndex": 1,
    "hint": "Đếm số câu bài \"Đã bấy lâu nay bác tới nhà...\" và nghĩ về tiếng cười hóm hỉnh của tác giả.",
    "explanation": "\"Bạn đến chơi nhà\" gồm 8 câu 7 chữ (Đường luật), tạo tiếng cười duyên dáng qua cảnh \"có đủ thứ nhưng hóa ra chẳng có gì\" để tôn vinh tình bạn thanh cao, thuần khiết."
  },
  {
    "id": "L8_12_02",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Bạn đến chơi nhà (Nguyễn Khuyến) & Chạy giặc (Nguyễn Đình Chiểu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác giả của bài thơ \"Chạy giặc\" là nhà thơ yêu nước nào của Nam Bộ thế kỉ XIX?",
    "options": [
      "Cao Bá Quát",
      "Phan Bội Châu",
      "Nguyễn Đình Chiểu",
      "Nguyễn Khuyến"
    ],
    "correctIndex": 2,
    "hint": "Ông là tác giả \"Lục Vân Tiên\", \"Văn tế nghĩa sĩ Cần Giuộc\".",
    "explanation": "Nguyễn Đình Chiểu (1822–1888) viết \"Chạy giặc\" ngay sau khi thực dân Pháp nổ súng đánh thành Gia Định (1859), mở đầu dòng văn học yêu nước chống Pháp nửa cuối thế kỉ XIX."
  },
  {
    "id": "L8_12_03",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Bạn đến chơi nhà (Nguyễn Khuyến) & Chạy giặc (Nguyễn Đình Chiểu)",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong \"Bạn đến chơi nhà\", vì sao Nguyễn Khuyến lần lượt liệt kê nào ao sâu, vườn rộng, cải, cà, bầu, mướp nhưng đều bảo không tiếp đãi được bạn?",
    "options": [
      "Vì gia đình ông vừa trải qua trận bão lớn cuốn sạch toàn bộ vườn tược",
      "Vì nhà thơ thực sự rất keo kiệt, tiếc không muốn mang đồ ăn ra mời khách",
      "Để tạo tình huống hài hước, phóng đại cảnh \"chẳng có gì\" nhằm khẳng định thứ quý giá nhất khi đón bạn chính là tấm lòng",
      "Để trách móc người bạn đã không báo trước ngày giờ đến chơi nhà"
    ],
    "correctIndex": 2,
    "hint": "Đọc 6 câu giữa rồi nối tới câu chốt \"Bác đến chơi đây ta với ta\".",
    "explanation": "Cách tạo dựng tình huống tréo ngoe nhưng vô cùng hóm hỉnh là đòn bẩy nghệ thuật để câu kết tỏa sáng: bỏ qua mọi lễ nghi vật chất, tình bạn chân thành mới là điều trân quý nhất."
  },
  {
    "id": "L8_12_04",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Bạn đến chơi nhà (Nguyễn Khuyến) & Chạy giặc (Nguyễn Đình Chiểu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu thơ \"Đầu trò tiếp khách, trầu không có\" trong \"Bạn đến chơi nhà\" nhấn mạnh điều gì?",
    "options": [
      "Sự thiếu thốn đến mức cực điểm (đến miếng trầu tối thiểu cũng không còn), đẩy cái hài hước lên đỉnh điểm",
      "Ý muốn đuổi khéo người bạn ra về sớm vì trời đã tối",
      "Món ăn sang trọng nhất mà chủ nhà vừa chuẩn bị xong cho khách",
      "Thói quen mời rượu vang thay cho trầu cau của tầng lớp nho sĩ xưa"
    ],
    "correctIndex": 0,
    "hint": "Nhớ câu tục ngữ dân gian \"Miếng trầu là đầu câu chuyện\".",
    "explanation": "Theo phong tục Việt Nam, miếng trầu là lễ vật tiếp khách tối giản và cơ bản nhất; nói \"trầu không có\" là đẩy sự bông đùa đến tận cùng trước khi chốt hạ bằng tấm lòng \"ta với ta\"."
  },
  {
    "id": "L8_12_05",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Bạn đến chơi nhà (Nguyễn Khuyến) & Chạy giặc (Nguyễn Đình Chiểu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu đề của bài \"Chạy giặc\": \"Tan chợ vừa nghe tiếng súng Tây / Một bàn cờ thế phút sa tay\" phản ánh điều gì?",
    "options": [
      "Niềm hân hoan chiến thắng ngay khi quân dân ta vừa phản công giặc",
      "Một ván cờ giải trí giữa các ông đồ ngồi dưới gốc cây đa đầu làng",
      "Sự tấn công bất ngờ của giặc Pháp và tình thế nguy biến, thất thủ đột ngột của quê hương",
      "Không khí náo nhiệt của phiên chợ Tết miền Nam khi đốt pháo mừng xuân"
    ],
    "correctIndex": 2,
    "hint": "Chú ý hình ảnh ẩn dụ \"bàn cờ thế phút sa tay\".",
    "explanation": "Tiếng súng xâm lược vang lên đúng lúc đời sống yên bình (tan chợ) vừa diễn ra; ví thế nước như \"bàn cờ thế\" bị lật ngược cho thấy sự bàng hoàng, đau đớn trước thảm họa mất nước."
  },
  {
    "id": "L8_12_06",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Bạn đến chơi nhà (Nguyễn Khuyến) & Chạy giặc (Nguyễn Đình Chiểu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu thực \"Bỏ nhà lũ trẻ lơ xơ chạy / Mất ổ bầy chim dáo dác bay\" sử dụng những biện pháp tu từ nào để khắc họa cảnh chạy giặc?",
    "options": [
      "Nhân hóa và câu hỏi tu từ nối tiếp",
      "So sánh ngang bằng và chơi chữ hài hước",
      "Phép đối, đảo ngữ và các từ láy gợi hình, gợi cảm (\"lơ xơ\", \"dáo dác\")",
      "Nói giảm nói tránh và điệp ngữ vòng"
    ],
    "correctIndex": 2,
    "hint": "Chú ý vị trí \"Bỏ nhà / Mất ổ\" và cặp từ láy \"lơ xơ / dáo dác\".",
    "explanation": "Hai hình ảnh sóng đôi giữa con người (\"lũ trẻ\") và thiên nhiên (\"bầy chim\") kết hợp đảo động từ lên đầu câu làm nổi bật sự tan tác, hoảng loạn đến xót xa."
  },
  {
    "id": "L8_12_07",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Bạn đến chơi nhà (Nguyễn Khuyến) & Chạy giặc (Nguyễn Đình Chiểu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh \"Bến Nghé của tiền tan bọt nước / Đồng Nai tranh ngói nhuốm màu mây\" miêu tả hậu quả tàn khốc nào của chiến tranh?",
    "options": [
      "Khung cảnh thiên nhiên nên thơ của mây trời soi bóng xuống dòng sông xanh",
      "Người dân chuyển sang xây dựng những ngôi nhà mái ngói mới đẹp hơn",
      "Của cải tiêu tan sạch và nhà cửa, xóm làng trù phú bị thiêu rụi trong khói lửa giặc giã",
      "Mùa màng bội thu đến mức thuyền chở thóc gạo đầy kín bến sông"
    ],
    "correctIndex": 2,
    "hint": "Chú ý ý nghĩa bi thương của \"tan bọt nước\" và \"nhuốm màu mây\" (khói lửa).",
    "explanation": "Hai địa danh giàu đẹp bậc nhất Nam Bộ (Bến Nghé, Đồng Nai) chìm trong cảnh điêu tàn, phơi bày tội ác dã man của thực dân xâm lược và nỗi uất hận của nhà thơ."
  },
  {
    "id": "L8_12_08",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Bạn đến chơi nhà (Nguyễn Khuyến) & Chạy giặc (Nguyễn Đình Chiểu)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Hai câu kết \"Hỏi trang dẹp loạn rày đâu vắng / Nỡ để dân đen mắc nạn này?\" thể hiện thái độ gì của Nguyễn Đình Chiểu?",
    "options": [
      "Sự thờ ơ, an phận chấp nhận cuộc sống nô lệ dưới ách thực dân",
      "Nỗi đau xót thương dân cùng sự thất vọng, trách móc sâu sắc trước sự bất lực, thiếu trách nhiệm của triều đình",
      "Tiếng cười châm biếm vui vẻ về những người chạy giặc vụng về",
      "Lòng biết ơn tuyệt đối đối với các quan quân đã kịp thời bảo vệ dân lành"
    ],
    "correctIndex": 1,
    "hint": "Để ý sắc thái chất vấn đau đớn của từ \"nỡ để\" trong câu hỏi tu từ cuối bài.",
    "explanation": "Câu hỏi tu từ khép lại bài thơ không chỉ là lời kêu cứu thống thiết mà còn là tiếng nói lương tri yêu nước thương dân, mong ngóng những người anh hùng đứng lên cứu nước."
  },
  {
    "id": "L8_12_09",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Bạn đến chơi nhà (Nguyễn Khuyến) & Chạy giặc (Nguyễn Đình Chiểu)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đặt hai bài thơ Đường luật \"Bạn đến chơi nhà\" và \"Chạy giặc\" cạnh nhau, điểm khác biệt lớn nhất về giọng điệu nghệ thuật là gì?",
    "options": [
      "\"Bạn đến chơi nhà\" hóm hỉnh, thân mật, dí dỏm; \"Chạy giặc\" bi tráng, đau đớn, phẫn uất",
      "\"Bạn đến chơi nhà\" bi thương, u uất; \"Chạy giặc\" vui tươi, nhẹ nhàng",
      "Cả hai bài đều mang giọng điệu lạnh lùng, vô cảm như bản ghi chép lịch sử",
      "Cả hai bài đều viết bằng giọng trào phúng cay độc để chế giễu người dân"
    ],
    "correctIndex": 0,
    "hint": "So sánh hoàn cảnh sáng tác: đón bạn tri kỉ ở quê nhà so với chạy giặc khi Pháp nổ súng.",
    "explanation": "Cùng khuôn khổ chặt chẽ của thể thất ngôn bát cú, hai nhà thơ đã tạo nên hai thế giới cảm xúc hoàn toàn khác biệt, chứng minh sức biểu đạt phong phú của thơ Đường luật Việt Nam."
  },
  {
    "id": "L8_12_10",
    "week": 12,
    "semester": 1,
    "stage": 2,
    "topic": "Bạn đến chơi nhà (Nguyễn Khuyến) & Chạy giặc (Nguyễn Đình Chiểu)",
    "category": "theory",
    "difficulty": "hard",
    "question": "Trong bài \"Bạn đến chơi nhà\", nét đặc sắc của ngôn ngữ thơ Nguyễn Khuyến được thể hiện rõ nhất qua yếu tố nào?",
    "options": [
      "Sử dụng dày đặc điển tích, điển cố Hán học khó hiểu và từ ngữ cung đình",
      "Ngôn ngữ giản dị, mộc mạc, gần gũi với lời ăn tiếng nói dân dã nhưng cực kì tinh tế, sâu sắc",
      "Hoàn toàn sử dụng từ ngữ địa phương Nam Bộ kết hợp tiếng Pháp",
      "Lối diễn đạt triết lí trừu tượng xa rời đời sống làng quê"
    ],
    "correctIndex": 1,
    "hint": "Đọc lại các cụm từ \"Trẻ thời đi vắng\", \"Bầu vừa rụng rốn\", \"đầu trò tiếp khách\".",
    "explanation": "Nguyễn Khuyến đã \"Việt hóa\" thể thơ Đường luật bác học bằng giọng nói thân mật, chất phác của làng quê Bắc Bộ mà vẫn giữ nguyên sự mẫu mực, điêu luyện."
  },
  {
    "id": "L8_13_01",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trào phúng - Lễ xướng danh khoa Đinh Dậu & Lai Tân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ \"Lễ xướng danh khoa Đinh Dậu\" do nhà thơ trào phúng nổi tiếng nào sáng tác năm 1897?",
    "options": [
      "Trần Tế Xương (Tú Xương)",
      "Nguyễn Khuyến",
      "Hồ Xuân Hương",
      "Nguyễn Công Trứ"
    ],
    "correctIndex": 0,
    "hint": "Ông là nhà thơ nổi tiếng vùng Vị Xuyên (Nam Định), lận đận đường thi cử nhưng sắc sảo trong thơ trào phúng.",
    "explanation": "Tú Xương sáng tác bài thơ nhân dịp kì thi Hương khoa Đinh Dậu (1897) tại trường Nam Định, phơi bày cảnh nhố nhăng, ô hợp của khoa cử thời thực dân phong kiến."
  },
  {
    "id": "L8_13_02",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trào phúng - Lễ xướng danh khoa Đinh Dậu & Lai Tân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ \"Lai Tân\" của Hồ Chí Minh được trích từ tập thơ nào?",
    "options": [
      "\"Thơ Hồ Chí Minh\" giai đoạn Việt Bắc",
      "\"Ca dao kháng chiến\"",
      "\"Truyền kì mạn lục\"",
      "\"Nhật ký trong tù\" (Ngục trung nhật ký)"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại hoàn cảnh Bác Hồ bị chính quyền Tưởng Giới Thạch giam giữ và giải đi qua nhiều nhà lao ở Quảng Tây.",
    "explanation": "\"Lai Tân\" nằm trong tập thơ chữ Hán \"Nhật ký trong tù\" (1942–1943), châm biếm sâu cay bộ máy quan lại thối nát ở huyện Lai Tân thời Quốc dân đảng."
  },
  {
    "id": "L8_13_03",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trào phúng - Lễ xướng danh khoa Đinh Dậu & Lai Tân",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong \"Lễ xướng danh khoa Đinh Dậu\", cảnh tượng \"Lôi thôi sĩ tử vai đeo lọ / Ậm ọe quan trường miệng thét loa\" sử dụng biện pháp nghệ thuật nào?",
    "options": [
      "Đảo ngữ kết hợp từ láy tượng hình, tượng thanh mang sắc thái biếm họa và phép đối",
      "Nhân hóa cảnh vật thiên nhiên quanh cổng trường thi",
      "Nói giảm nói tránh nhằm che giấu khuyết điểm của các sĩ tử",
      "So sánh ví von nhằm ca ngợi vẻ đẹp uy nghiêm của trường thi"
    ],
    "correctIndex": 0,
    "hint": "Chú ý hai từ láy \"lôi thôi\" (tạo hình nhếch nhác) và \"ậm ọe\" (âm thanh lố bịch) đặt ở đầu câu.",
    "explanation": "Phép đảo ngữ làm bật lên sự đối lập nực cười và thảm hại: người đi thi nhếch nhác như kẻ đi chợ, quan coi thi ra oai rởm đời, biến chốn khoa trường thiêng liêng thành trò hề."
  },
  {
    "id": "L8_13_04",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trào phúng - Lễ xướng danh khoa Đinh Dậu & Lai Tân",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu luận \"Lọng cắm rợp trời quan sứ đến / Váy lê quét đất mụ đầm ra\" vạch trần sự thật nào?",
    "options": [
      "Sự lên ngôi lố bịch của bọn thực dân xâm lược và cảnh chủ quyền dân tộc, văn hóa truyền thống bị chà đạp",
      "Sự giàu có phồn thịnh của trường thi Nam Định dưới thời Pháp thuộc",
      "Vẻ đẹp sang trọng, thanh lịch của các lễ hội thời xưa",
      "Tinh thần hiếu khách rộng mở của triều đình đối với du khách nước ngoài"
    ],
    "correctIndex": 0,
    "hint": "Đặt sự đối lập \"Lọng cắm rợp trời\" (nghi trượng) với \"Váy lê quét đất\" (phô trương kệch cỡm).",
    "explanation": "Chính kẻ ngoại bang (quan sứ, mụ đầm) lại đứng trên đầu chốn khoa bảng Đại Việt — chi tiết gây cười chua chát nhưng ẩn chứa nỗi nhục mất nước sâu sắc."
  },
  {
    "id": "L8_13_05",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trào phúng - Lễ xướng danh khoa Đinh Dậu & Lai Tân",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài thơ \"Lai Tân\", ba nhân vật đứng đầu bộ máy nhà lao và chính quyền huyện đều có hành động gì?",
    "options": [
      "Ban trưởng chuyên đánh bạc, cảnh trưởng kiếm ăn bẩn thỉu, huyện trưởng chong đèn hút thuốc phiện",
      "Cả ba đều chăm chỉ ngày đêm xét xử công minh và chăm lo đời sống tù nhân",
      "Cả ba đều từ bỏ chức vụ để cùng nhau đi buôn bán đường xa",
      "Cả ba đều tích cực tham gia chống lại tham nhũng tại địa phương"
    ],
    "correctIndex": 0,
    "hint": "Đọc ba câu đầu bản dịch: \"Ban trưởng nhà lao chuyên đánh bạc / Giải người, cảnh trưởng kiếm ăn quanh / Chong đèn huyện trưởng làm công việc\".",
    "explanation": "Hồ Chí Minh chỉ bằng ba nét phác họa cực gọn đã lột trần sự mục ruỗng từ dưới lên trên: tất cả quan lại đều công khai phạm pháp, biến công sở thành nơi trục lợi."
  },
  {
    "id": "L8_13_06",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trào phúng - Lễ xướng danh khoa Đinh Dậu & Lai Tân",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu thơ thứ tư của \"Lai Tân\" — \"Trời đất Lai Tân vẫn thái bình\" — mang giọng điệu gì?",
    "options": [
      "Châm biếm, mỉa mai sâu cay (lời khen ngược tạo nghịch lí gay gắt)",
      "Bi thương, tuyệt vọng đến mức không thốt nên lời",
      "Hào hùng, phấn khởi trước chiến thắng vừa giành được",
      "Ca ngợi chân thành cuộc sống yên vui, hạnh phúc của người dân Lai Tân"
    ],
    "correctIndex": 0,
    "hint": "Thử đặt thực tế \"đánh bạc, ăn hối lộ, hút thuốc phiện\" cạnh cụm từ \"vẫn thái bình\".",
    "explanation": "Đằng sau vẻ bình thản \"vẫn thái bình\" là tiếng cười sắc như dao: cả bộ máy thối nát đến mức tội ác đã trở thành chuyện \"bình thường\" mỗi ngày."
  },
  {
    "id": "L8_13_07",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trào phúng - Lễ xướng danh khoa Đinh Dậu & Lai Tân",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu kết \"Nhân tài đất Bắc nào ai đó / Ngoảnh cổ mà trông cảnh nước nhà\" trong \"Lễ xướng danh khoa Đinh Dậu\" chuyển giọng điệu như thế nào?",
    "options": [
      "Từ sự giận dữ chuyển sang thái độ thờ ơ không quan tâm đến xã hội",
      "Từ tiếng cười trào phúng chua chát chuyển sang lời cảnh tỉnh, xót xa và đau đớn trước vận mệnh dân tộc",
      "Từ nỗi buồn sâu lắng chuyển sang tiếng cười vui vẻ mãn nguyện",
      "Từ sự châm biếm người khác chuyển sang tự khen bản thân đỗ đạt cao"
    ],
    "correctIndex": 1,
    "hint": "Chú ý câu hỏi hướng thẳng tới những \"nhân tài đất Bắc\".",
    "explanation": "Đằng sau nụ cười mỉa mai của Tú Xương bao giờ cũng là giọt nước mắt đau đời; ông gióng lên tiếng chuông đánh thức lương tâm trí thức trước cảnh nước mất nhà tan."
  },
  {
    "id": "L8_13_08",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trào phúng - Lễ xướng danh khoa Đinh Dậu & Lai Tân",
    "category": "theory",
    "difficulty": "hard",
    "question": "Thủ pháp gây cười cốt lõi tạo nên sức sắc sảo của thơ trào phúng là gì?",
    "options": [
      "Dùng toàn bộ câu cảm thán lặp đi lặp lại không có hình ảnh cụ thể",
      "Phơi bày sự mâu thuẫn, nghịch lí giữa vẻ ngoài nghiêm trang, đẹp đẽ với bản chất lố bịch, thối nát bên trong",
      "Tránh né hoàn toàn các vấn đề tiêu cực của xã hội để giữ sự lịch sự",
      "Kể lại những câu chuyện cổ tích có kết thúc có hậu và tràn ngập phép màu"
    ],
    "correctIndex": 1,
    "hint": "Nghĩ tới \"lọng cắm rợp trời\" nhưng bên dưới là \"mụ đầm váy lê quét đất\", hay quan phạm pháp mà huyện vẫn \"thái bình\".",
    "explanation": "Tiếng cười trào phúng nảy sinh mạnh mẽ nhất từ nghịch lí giữa \"cái vỏ\" và \"cái ruột\", khiến đối tượng bị phê phán tự phơi bày sự lố bịch mà không cần tác giả chửi mắng."
  },
  {
    "id": "L8_13_09",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trào phúng - Lễ xướng danh khoa Đinh Dậu & Lai Tân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong câu \"Chong đèn huyện trưởng làm công việc\" (bản dịch \"Lai Tân\"), cách nói \"làm công việc\" (nguyên tác chữ Hán nói \"chong đèn hút thuốc phiện\" / làm việc quan kiểu mỉa mai) mang sắc thái gì?",
    "options": [
      "Lỗi dịch thiếu từ làm câu thơ mất đi hoàn toàn giá trị nghệ thuật",
      "Phép so sánh ngang bằng giữa ánh đèn dầu và ánh mặt trời",
      "Nói lấp lửng, mỉa mai nhẹ nhàng nhưng thâm thúy, gợi để người đọc tự bật cười trước bản chất thật",
      "Khen ngợi sự chăm chỉ thức khuya dậy sớm của quan huyện"
    ],
    "correctIndex": 2,
    "hint": "Từ \"công việc\" đặt cạnh \"đánh bạc\" và \"kiếm ăn quanh\" khiến người đọc tự hiểu ngay nghĩa ngầm.",
    "explanation": "Trong bản dịch Nam Trân, chữ \"làm công việc\" vừa giữ vẻ trang trọng giả tạo của quan huyện, vừa tố cáo kín đáo thói hút thuốc phiện thâu đêm suốt sáng của hắn."
  },
  {
    "id": "L8_13_10",
    "week": 13,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trào phúng - Lễ xướng danh khoa Đinh Dậu & Lai Tân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Điểm gặp gỡ về tư tưởng giữa hai bài thơ trào phúng \"Lễ xướng danh khoa Đinh Dậu\" và \"Lai Tân\" là gì?",
    "options": [
      "Cùng ca ngợi nền khoa cử phong kiến công bằng, nghiêm minh và tuyển chọn nhiều hiền tài",
      "Cùng dùng tiếng cười phê phán sắc sảo để vạch trần sự mục nát của chế độ cai trị và thể hiện tấm lòng ưu thời mẫn thế",
      "Cùng được viết theo thể thơ thất ngôn tứ tuyệt với giọng điệu hóm hỉnh vô tư",
      "Cùng tập trung chế giễu thói quen ăn mặc của tầng lớp nông dân nghèo"
    ],
    "correctIndex": 1,
    "hint": "Phân tích đối tượng đả kích và mục đích sâu xa của Tú Xương và Hồ Chí Minh.",
    "explanation": "Dù khác thể thơ (bát cú vs tứ tuyệt) và hoàn cảnh lịch sử, cả hai nhà thơ đều dùng vũ khí trào phúng nhằm phơi bày cái xấu, bảo vệ phẩm giá con người và khát khao một xã hội công minh."
  },
  {
    "id": "L8_14_01",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại - Nhớ rừng (Thế Lữ) & Ông đồ (Vũ Đình Liên)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai bài thơ \"Nhớ rừng\" và \"Ông đồ\" tiêu biểu cho phong trào văn học nào đầu thế kỉ XX?",
    "options": [
      "Thơ ca kháng chiến chống Pháp (1945–1954)",
      "Văn học trung đại thời Lý – Trần",
      "Văn học dân gian truyền miệng cổ đại",
      "Phong trào Thơ mới (1932–1945)"
    ],
    "correctIndex": 3,
    "hint": "Đây là phong trào cách tân mạnh mẽ thơ ca Việt Nam theo hướng giải phóng cái \"tôi\" cá nhân.",
    "explanation": "\"Nhớ rừng\" của Thế Lữ và \"Ông đồ\" của Vũ Đình Liên đều là những kiệt tác mở đường và tiêu biểu bậc nhất cho phong trào Thơ mới lãng mạn."
  },
  {
    "id": "L8_14_02",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại - Nhớ rừng (Thế Lữ) & Ông đồ (Vũ Đình Liên)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong bài \"Nhớ rừng\" (Thế Lữ), hình tượng con hổ bị nhốt trong cũi sắt ở vườn bách thú tượng trưng cho tâm trạng của ai?",
    "options": [
      "Người dân mất nước, đặc biệt là thế hệ thanh niên trí thức chán ghét thực tại tù túng và khao khát tự do",
      "Một vị tướng lĩnh phong kiến bị đày ra đảo xa vì thua trận",
      "Những loài động vật quý hiếm cần được bảo tồn trong các khu vườn quốc gia",
      "Người nông dân muốn chuyển lên sinh sống ở các thành phố lớn"
    ],
    "correctIndex": 0,
    "hint": "Hiểu ý nghĩa ẩn dụ của \"cũi sắt\" và \"quá khứ oanh liệt nơi rừng sâu\".",
    "explanation": "Thế Lữ mượn lời chúa sơn lâm để bộc lộ nỗi u uất, chán ghét cảnh đời giả dối, nô lệ và niềm khao khát tự do, độc lập cháy bỏng của người Việt thời bấy giờ."
  },
  {
    "id": "L8_14_03",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại - Nhớ rừng (Thế Lữ) & Ông đồ (Vũ Đình Liên)",
    "category": "application",
    "difficulty": "easy",
    "question": "Bài thơ \"Nhớ rừng\" được viết theo thể thơ nào?",
    "options": [
      "Thơ bốn chữ ngắn gọn như vè dân gian",
      "Thơ lục bát truyền thống 6–8 xen kẽ",
      "Thơ tám chữ hiện đại, gieo vần liền (từng cặp câu), nhịp điệu biến hóa linh hoạt",
      "Thất ngôn bát cú Đường luật chặt chẽ niêm, luật"
    ],
    "correctIndex": 2,
    "hint": "Đếm số tiếng trong câu: \"Gậm một khối / uất căm / trong cũi sắt\".",
    "explanation": "Thể thơ tám chữ mới mẻ giúp Thế Lữ tự do bộc lộ những cung bậc cảm xúc mãnh liệt, khi gầm gào uất hận, khi mê say tráng lệ, khi trầm lắng nuối tiếc."
  },
  {
    "id": "L8_14_04",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại - Nhớ rừng (Thế Lữ) & Ông đồ (Vũ Đình Liên)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai khổ thơ đối lập giữa cảnh \"vườn bách thú\" tầm thường giả tạo và cảnh \"rừng sâu\" đại ngàn uy linh trong \"Nhớ rừng\" có tác dụng gì?",
    "options": [
      "Thể hiện mong muốn của con hổ được đi du lịch khắp các công viên lớn",
      "Khắc sâu nỗi đau tủi hổ khi mất tự do và tôn vinh vẻ đẹp hào hùng, phóng khoáng của thời quá khứ tự do",
      "Chứng tỏ cuộc sống trong vườn bách thú an toàn và đáng mơ ước hơn rừng sâu",
      "Chỉ nhằm miêu tả kiến thức địa lí về sự khác nhau giữa thành thị và miền núi"
    ],
    "correctIndex": 1,
    "hint": "So sánh \"hoa chăm, cỏ xén, lối phẳng, cây trồng\" với \"bóng cả, cây già, tiếng gió gào ngàn\".",
    "explanation": "Nghệ thuật tương phản gay gắt làm bật lên thái độ khinh bỉ thực tại tầm thường giả dối và nỗi nhớ khôn nguôi cuộc sống tự do hùng vĩ."
  },
  {
    "id": "L8_14_05",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại - Nhớ rừng (Thế Lữ) & Ông đồ (Vũ Đình Liên)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong đoạn \"tứ bình\" huy hoàng của \"Nhớ rừng\", cảnh sắc và con hổ hiện lên qua bốn khung cảnh nào?",
    "options": [
      "Đêm vàng bên bờ suối, ngày mưa chuyển bốn phương ngàn, bình minh cây xanh nắng gội, chiều lênh láng máu sau rừng",
      "Sáng mùa xuân ngắm hoa đào, trưa hè nghe ve kêu, chiều thu câu cá, tối đông sưởi lửa",
      "Cảnh chợ đông đúc, bến sông tấp nập, sân đình hội hè, trường thi sĩ tử",
      "Cảnh biển cả sóng gầm, sa mạc cát bay, đỉnh núi tuyết phủ, đồng bằng lúa chín"
    ],
    "correctIndex": 0,
    "hint": "Nhớ bốn câu hỏi tu từ: \"Nào đâu những đêm vàng... / Đâu những ngày mưa... / Đâu những bình minh... / Đâu những chiều lênh láng máu...\".",
    "explanation": "Bốn bức tranh nối tiếp tạo nên bản giao hưởng màu sắc, âm thanh và sức mạnh vương giả, làm nổi bật khát khao \"thời oanh liệt nay còn đâu\" của con hổ."
  },
  {
    "id": "L8_14_06",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại - Nhớ rừng (Thế Lữ) & Ông đồ (Vũ Đình Liên)",
    "category": "theory",
    "difficulty": "medium",
    "question": "Bài thơ \"Ông đồ\" (Vũ Đình Liên) viết theo thể thơ nào và gắn với không gian thời gian quen thuộc nào?",
    "options": [
      "Thơ tám chữ; khu vườn bách thú chiều muộn",
      "Thơ bảy chữ; bến sông mùa thu lá vàng rơi",
      "Thơ tự do; lớp học ngày khai trường đầu thu",
      "Thơ năm chữ (ngũ ngôn); phố đông mỗi dịp hoa đào nở (Tết đến xuân về)"
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu mở đầu: \"Mỗi năm hoa đào nở / Lại thấy ông đồ già\".",
    "explanation": "Thể thơ năm chữ giản dị, nhịp nhàng như lời tự sự hòa cùng sắc hoa đào mỗi độ xuân về đã lưu giữ hình ảnh ông đồ đầy thương cảm."
  },
  {
    "id": "L8_14_07",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại - Nhớ rừng (Thế Lữ) & Ông đồ (Vũ Đình Liên)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu thơ \"Hoa tay thảo những nét / Như phượng múa rồng bay\" gợi tả vẻ đẹp gì của ông đồ thời vàng son?",
    "options": [
      "Nghề vẽ biển quảng cáo hiện đại bằng sơn dầu trên phố lớn",
      "Tài năng viết chữ Nho điêu luyện, bay bổng và sự trân trọng của người đời dành cho nét đẹp văn hóa cũ",
      "Tốc độ viết nhanh nhưng cẩu thả khiến khách hàng không đọc được",
      "Thói quen khoe khoang sự giàu có bằng các bức tranh thêu rồng phượng"
    ],
    "correctIndex": 1,
    "hint": "Chú ý hình ảnh so sánh \"như phượng múa rồng bay\".",
    "explanation": "Đôi bàn tay tài hoa từng là niềm ngưỡng mộ của bao người thuê viết câu đối Tết, tạo nên sự tương phản xót xa với cảnh vắng vẻ tàn lụi ở các khổ sau."
  },
  {
    "id": "L8_14_08",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại - Nhớ rừng (Thế Lữ) & Ông đồ (Vũ Đình Liên)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nghệ thuật nhân hóa trong câu \"Giấy đỏ buồn không thắm / Mực đọng trong nghiên sầu\" có giá trị biểu đạt sâu sắc gì?",
    "options": [
      "Thông báo rằng mực tàu và giấy đỏ đã bị hỏng do thời tiết ẩm ướt",
      "Thổi hồn người vào đồ vật vô tri, diễn tả nỗi buồn héo hắt, lạc lõng của cả ông đồ lẫn một nền văn hóa đang tàn phai",
      "Tạo cảm giác sợ hãi, ma mị giữa con phố vắng người qua lại",
      "Phê phán chất lượng giấy mực thời xưa không bền màu bằng thời nay"
    ],
    "correctIndex": 1,
    "hint": "Đây là bút pháp \"người buồn cảnh có vui đâu bao giờ\".",
    "explanation": "Nỗi buồn từ tâm hồn ông đồ lan thấm sang cả giấy đỏ, nghiên mực — hai vật dụng tri kỉ của nghề viết chữ — làm nỗi xót xa trở nên hữu hình và ám ảnh."
  },
  {
    "id": "L8_14_09",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại - Nhớ rừng (Thế Lữ) & Ông đồ (Vũ Đình Liên)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh cấu trúc đầu – cuối của bài thơ \"Ông đồ\" (\"Mỗi năm hoa đào nở / Lại thấy ông đồ già\" với \"Năm nay đào lại nở / Không thấy ông đồ xưa\"), tác giả đã làm nổi bật điều gì?",
    "options": [
      "Mùa xuân ở Hà Nội không còn đẹp và ấm áp như những năm trước",
      "Hoa đào năm nay nở muộn hơn mọi năm nên ông đồ chưa kịp ra phố",
      "Quy luật thiên nhiên vẫn tuần hoàn bất biến, còn con người và giá trị văn hóa truyền thống đã lùi vào dĩ vãng",
      "Ông đồ đã chuyển sang một con phố khác đông vui hơn để bán câu đối"
    ],
    "correctIndex": 2,
    "hint": "Chú ý sự lặp lại có biến đổi ở hai chữ \"Lại thấy\" -> \"Không thấy\".",
    "explanation": "Kết cấu đầu cuối tương ứng càng khắc sâu nỗi mất mát không thể đảo ngược. Câu hỏi \"Hồn ở đâu bây giờ?\" khép lại bài thơ như tiếng thở dài nuối tiếc cho nét đẹp cổ truyền."
  },
  {
    "id": "L8_14_10",
    "week": 14,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ trữ tình hiện đại - Nhớ rừng (Thế Lữ) & Ông đồ (Vũ Đình Liên)",
    "category": "theory",
    "difficulty": "hard",
    "question": "Nhận xét nào khái quát đúng nhất cảm hứng nhân văn chung của hai bài thơ \"Nhớ rừng\" và \"Ông đồ\"?",
    "options": [
      "Cùng sử dụng ngôi kể thứ ba để miêu tả lịch sử chiến tranh cổ đại",
      "Cùng bày tỏ nỗi hoài niệm, xót thương trước những giá trị đẹp đẽ đang mai một hoặc bị giam cầm giữa thời cuộc đổi thay",
      "Cùng mang tiếng cười trào phúng để mỉa mai những con người yếu đuối",
      "Cùng ca ngợi nền văn minh công nghiệp phương Tây hoàn toàn thay thế quá khứ"
    ],
    "correctIndex": 1,
    "hint": "Đặt \"thời oanh liệt nay còn đâu\" cạnh \"Những người muôn năm cũ / Hồn ở đâu bây giờ?\".",
    "explanation": "Dù khác về giọng điệu (hào sảng dữ dội vs trầm lắng thiết tha), cả Thế Lữ và Vũ Đình Liên đều chạm tới nỗi nhớ khôn nguôi về những vẻ đẹp lớn lao đã qua."
  },
  {
    "id": "L8_15_01",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ cách mạng - Quê hương (Tế Hanh) & Khi con tu hú (Tố Hữu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bài thơ \"Quê hương\" của Tế Hanh (1939) ca ngợi vẻ đẹp của miền quê nào?",
    "options": [
      "Một khu phố cổ nhộn nhịp ở trung tâm Hà Nội",
      "Một miệt vườn cây ăn trái vùng đồng bằng sông Cửu Long",
      "Một bản làng người Mông giữa núi rừng Tây Bắc",
      "Một làng chài ven biển miền Trung (quê tác giả ở Quảng Ngãi)"
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu mở đầu: \"Làng tôi ở vốn làm nghề chài lưới / Nước bao vây cách biển nửa ngày sông\".",
    "explanation": "Tế Hanh viết \"Quê hương\" năm 18 tuổi khi đang học xa nhà tại Huế, gửi trọn tình yêu thiết tha với làng chài ven biển quê mình."
  },
  {
    "id": "L8_15_02",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ cách mạng - Quê hương (Tế Hanh) & Khi con tu hú (Tố Hữu)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tố Hữu sáng tác bài thơ \"Khi con tu hú\" vào tháng 7 năm 1939 trong hoàn cảnh đặc biệt nào?",
    "options": [
      "Khi chiến dịch Điện Biên Phủ vừa giành thắng lợi hoàn toàn",
      "Khi nhà thơ đang đi du lịch nghỉ mát cùng gia đình ở bãi biển",
      "Khi nhà thơ vừa tốt nghiệp đại học và chuẩn bị nhận việc mới",
      "Khi nhà thơ đang bị thực dân Pháp bắt giam tại nhà lao Thừa Phủ (Huế)"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại nỗi ngột ngạt trong \"căn phòng ngột làm sao / Chết uất thôi\" ở cuối bài thơ.",
    "explanation": "Vừa mới bị giam giữ ở tuổi 19 đầy nhiệt huyết, tiếng chim tu hú gọi hè vọng vào xà lim đã bùng cháy trong lòng Tố Hữu nỗi khát khao tự do mãnh liệt."
  },
  {
    "id": "L8_15_03",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ cách mạng - Quê hương (Tế Hanh) & Khi con tu hú (Tố Hữu)",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong hai câu thơ \"Chiếc thuyền nhẹ hăng như con tuấn mã / Phăng mái chèo mạnh mẽ vượt trường giang\", hình ảnh con thuyền được miêu tả bằng biện pháp tu từ nào?",
    "options": [
      "Nói giảm nói tránh kết hợp điệp ngữ vòng",
      "Phép đối thanh nghiêm ngặt theo luật Đường",
      "So sánh kết hợp nhân hóa và các động từ, tính từ mạnh",
      "Chơi chữ đồng âm kết hợp câu hỏi tu từ"
    ],
    "correctIndex": 2,
    "hint": "Chú ý từ \"như\" và các từ giàu năng lượng \"hăng\", \"phăng\", \"mạnh mẽ\", \"vượt\".",
    "explanation": "Tế Hanh ví chiếc thuyền như con ngựa chiến dũng mãnh lao ra khơi, thổi vào cảnh lao động sức sống khỏe khoắn, hào hùng và đầy khí thế."
  },
  {
    "id": "L8_15_04",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ cách mạng - Quê hương (Tế Hanh) & Khi con tu hú (Tố Hữu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hình ảnh lãng mạn bậc nhất trong \"Quê hương\" — \"Cánh buồm giương to như mảnh hồn làng / Rướn thân trắng bao la thâu góp gió\" — có ý nghĩa gì?",
    "options": [
      "Biến cánh buồm hữu hình thành biểu tượng thiêng liêng mang trọn linh hồn, ước mơ và sức sống của cả làng chài",
      "Cho biết dân làng chỉ dùng duy nhất vải lụa màu trắng để may cánh buồm",
      "Gợi cảm giác nhỏ bé, yếu ớt của con người trước biển khơi bão tố",
      "Phản ánh sự thiếu thốn nguyên liệu làm buồm của người dân chài xưa"
    ],
    "correctIndex": 0,
    "hint": "Để ý phép so sánh giữa vật cụ thể (cánh buồm) và khái niệm trừu tượng (mảnh hồn làng).",
    "explanation": "Bằng liên tưởng tài hoa, Tế Hanh gắn chặt cánh buồm với hồn quê — biểu tượng bất tử của niềm tin, hi vọng và vẻ đẹp khỏe khoắn người dân biển."
  },
  {
    "id": "L8_15_05",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ cách mạng - Quê hương (Tế Hanh) & Khi con tu hú (Tố Hữu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong cảnh đoàn thuyền trở về, câu thơ \"Dân chài lưới làn da ngăm rám nắng / Cả thân hình nồng thở vị xa xăm\" khắc họa vẻ đẹp gì?",
    "options": [
      "Vẻ đẹp yếu ớt, trắng trẻo của những người ít khi ra ngoài trời nắng",
      "Nỗi buồn rầu vì chuyến đánh bắt cá không thu được kết quả gì",
      "Vẻ đẹp rắn rỏi, đậm chất biển khơi và tâm hồn phóng khoáng của người lao động",
      "Sự mệt mỏi, ốm yếu của dân chài sau nhiều ngày nhịn đói ngoài biển"
    ],
    "correctIndex": 2,
    "hint": "Chú ý nghệ thuật ẩn dụ chuyển đổi cảm giác ở cụm \"nồng thở vị xa xăm\".",
    "explanation": "Vị mặn mòi của biển cả như thấm sâu vào da thịt, hơi thở của dân chài — biến họ thành những bức tượng đài sống động của lao động và đại dương."
  },
  {
    "id": "L8_15_06",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ cách mạng - Quê hương (Tế Hanh) & Khi con tu hú (Tố Hữu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu kết \"Quê hương\" (\"Tôi thấy nhớ cái mùi nồng mặn quá!\") cho thấy nỗi nhớ quê của Tế Hanh mang đặc điểm gì?",
    "options": [
      "Nhạt nhòa dần theo năm tháng khi tác giả đã sống quen ở thành phố",
      "Rất cụ thể, tha thiết, gắn liền với hương vị đặc trưng riêng có của vùng biển quê hương",
      "Lẫn lộn với nỗi oán trách vì quê hương không đủ điều kiện phát triển",
      "Mơ hồ, chung chung, giống với bất kì thành phố công nghiệp nào"
    ],
    "correctIndex": 1,
    "hint": "Chú ý các chi tiết trước đó: \"màu nước xanh, cá bạc, chiếc buồm vôi\" và \"mùi nồng mặn\".",
    "explanation": "Nỗi nhớ được kết tinh vào khứu giác chân thực nhất — cái \"mùi nồng mặn\" của biển, của cá, của mồ hôi lao động — giản dị mà thấm sâu tận tâm can."
  },
  {
    "id": "L8_15_07",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ cách mạng - Quê hương (Tế Hanh) & Khi con tu hú (Tố Hữu)",
    "category": "application",
    "difficulty": "medium",
    "question": "Âm thanh \"tiếng chim tu hú\" xuất hiện ở mở đầu và kết thúc bài thơ \"Khi con tu hú\" mang ý nghĩa gì?",
    "options": [
      "Chỉ là âm thanh ngẫu nhiên gây ồn ào làm nhà thơ mất ngủ trưa",
      "Gợi nhớ kỉ niệm ngày đầu tiên tác giả đi học ở trường làng",
      "Là tiếng gọi mùa hè rộn rã, đồng thời là tiếng gọi tự do đánh thức khát vọng phá tung xiềng xích của người tù trẻ",
      "Là tiếng báo hiệu cơn bão lớn sắp đổ bộ làm hỏng mùa lúa chiêm"
    ],
    "correctIndex": 2,
    "hint": "Chú ý sự lặp lại tiếng \"tu hú\" ở dòng 1 và dòng cuối \"Con tu hú ngoài trời cứ kêu\".",
    "explanation": "Tiếng chim tu hú đóng vai trò \"chìa khóa\" mở ra bức tranh mùa hè rực rỡ bên ngoài và khép lại bằng tiếng gọi tự do day dứt, thôi thúc hành động trong lòng người chiến sĩ."
  },
  {
    "id": "L8_15_08",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ cách mạng - Quê hương (Tế Hanh) & Khi con tu hú (Tố Hữu)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong đoạn đầu \"Khi con tu hú\", vì sao đang ở trong xà lim tối tăm mà Tố Hữu lại cảm nhận mùa hè rực rỡ đến thế?",
    "options": [
      "Vì tác giả đang đọc lại một cuốn sách địa lí về khí hậu miền Trung",
      "Vì tâm hồn trẻ trung yêu đời, sự nhạy cảm của nhà thơ và nỗi khao khát tự do cháy bỏng đã chắp cánh cho trí tưởng tượng",
      "Vì ông được cai ngục cho phép ra ngoài đi dạo quanh đồng mỗi buổi chiều",
      "Vì nhà lao nơi tác giả bị giam đặt ngay giữa một cánh đồng lúa chiêm rộng lớn"
    ],
    "correctIndex": 1,
    "hint": "Cảnh bên ngoài được miêu tả qua cảm nhận lắng nghe và hồi tưởng từ trong phòng giam.",
    "explanation": "Sáu dòng thơ đầu đầy ắp âm thanh, hương vị, màu sắc (tu hú, ve ngân, lúa chín, trái ngọt, bắp vàng, diều sáo) chứng minh xiềng xích không thể giam cầm được tâm hồn tự do."
  },
  {
    "id": "L8_15_09",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ cách mạng - Quê hương (Tế Hanh) & Khi con tu hú (Tố Hữu)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Sự thay đổi nhịp điệu từ đoạn đầu (6/2, 4/4, 2/2/2 êm ái) sang bốn dòng cuối (\"Ta nghe hè dậy bên lòng / Mà chân muốn đạp tan phòng, hè ôi! / Ngột làm sao, chết uất thôi / Con chim tu hú ngoài trời cứ kêu!\") có tác dụng gì?",
    "options": [
      "Làm cho bài thơ giống hệt nhịp điệu của một bài thơ Đường luật 8 câu",
      "Diễn tả bước ngoặt tâm trạng từ say sưa mơ mộng sang uất ức, ngột ngạt và thôi thúc hành động dữ dội",
      "Tạo nhịp điệu đều đều ru ngủ để thể hiện sự cam chịu cảnh tù đày",
      "Gợi ra tiếng cười hóm hỉnh nhằm chế giễu sự nóng nực của mùa hè"
    ],
    "correctIndex": 1,
    "hint": "Chú ý các động từ mạnh (\"đạp tan\"), từ cảm thán (\"ôi!\", \"làm sao\", \"thôi\") và cách ngắt nhịp 3/3 dồn dập.",
    "explanation": "Sự biến hóa đột ngột về giọng điệu và nhịp thơ lục bát truyền thống phản ánh chân thực cơn sóng cảm xúc bùng nổ — khát vọng tự do không thể kìm nén."
  },
  {
    "id": "L8_15_10",
    "week": 15,
    "semester": 1,
    "stage": 2,
    "topic": "Thơ cách mạng - Quê hương (Tế Hanh) & Khi con tu hú (Tố Hữu)",
    "category": "theory",
    "difficulty": "hard",
    "question": "Thể thơ tám chữ trong \"Quê hương\" và thể thơ lục bát trong \"Khi con tu hú\" có điểm chung nào trong việc truyền tải cảm xúc?",
    "options": [
      "Đều thuộc thể thơ tự do không gieo vần ở cuối dòng",
      "Đều chỉ phù hợp để viết văn nghị luận chính trị khô khan",
      "Đều giàu nhạc điệu tự nhiên, dễ ngấm vào lòng người và giúp biểu đạt mượt mà tình cảm sâu nặng của tác giả",
      "Đều bắt buộc phải có phép đối chỉnh ở cặp câu 3–4 và 5–6"
    ],
    "correctIndex": 2,
    "hint": "Chú ý vẻ đẹp nhạc tính của vần liền trong thơ 8 chữ và vần lưng trong lục bát.",
    "explanation": "Cả Tế Hanh lẫn Tố Hữu đều khai thác tối đa sức ngân vang của thể thơ để truyền đi tình yêu quê hương và khát vọng tự do nồng nàn."
  },
  {
    "id": "L8_16_01",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hài kịch - Đặc trưng thể loại, xung đột & tiếng cười phê phán",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mục đích chủ yếu của thể loại hài kịch là gì?",
    "options": [
      "Dùng tiếng cười để phê phán, châm biếm những thói hư tật xấu, sự lố bịch trong tính cách con người và xã hội",
      "Khắc họa những cái chết bi thảm để khơi gợi nỗi thương xót tuyệt đối",
      "Giải thích các hiện tượng tự nhiên bằng công thức vật lí và hóa học",
      "Ghi chép chính xác số liệu lịch sử và niên biểu các triều đại phong kiến"
    ],
    "correctIndex": 0,
    "hint": "Nghĩ đến tiếng cười trong \"Trưởng giả học làm sang\" của Mô-li-e.",
    "explanation": "Hài kịch sử dụng nghệ thuật gây cười (nhân vật lố bịch, tình huống tréo ngoe, ngôn ngữ sắc sảo) nhằm \"cười ra nước mắt\", hướng con người tới sự hoàn thiện tốt đẹp hơn."
  },
  {
    "id": "L8_16_02",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hài kịch - Đặc trưng thể loại, xung đột & tiếng cười phê phán",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong văn bản kịch (kể cả hài kịch), phần chữ in nghiêng đặt trong ngoặc đơn dùng để hướng dẫn hành động, cử chỉ, giọng điệu nhân vật được gọi là gì?",
    "options": [
      "Tiêu đề chương hồi",
      "Chỉ dẫn sân khấu",
      "Lời đối thoại",
      "Lời độc thoại nội tâm"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ: \"(Cúi rạp mình chào)\", \"(Nói với vẻ tự mãn)\", \"(Bóp trán suy nghĩ)\".",
    "explanation": "Chỉ dẫn sân khấu giúp người đọc và đạo diễn, diễn viên hình dung chính xác bối cảnh, động tác, sắc thái biểu cảm của nhân vật khi diễn xuất."
  },
  {
    "id": "L8_16_03",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hài kịch - Đặc trưng thể loại, xung đột & tiếng cười phê phán",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai hình thức ngôn ngữ trực tiếp của nhân vật trong kịch gồm lời đối thoại và điều gì?",
    "options": [
      "Đoạn văn sa pô in đậm ở đầu bài báo",
      "Lời độc thoại (hoặc bàng thoại — nói riêng với khán giả)",
      "Lời chú thích cuối trang của nhà xuất bản",
      "Biểu đồ tròn thống kê số lượng khán giả"
    ],
    "correctIndex": 1,
    "hint": "Phân biệt nói với nhân vật khác (đối thoại) và tự nói một mình (độc thoại).",
    "explanation": "Vì kịch không có người kể chuyện dài dòng nên lời đối thoại, độc thoại và bàng thoại chính là phương tiện chủ yếu để bộc lộ xung đột và tính cách nhân vật."
  },
  {
    "id": "L8_16_04",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hài kịch - Đặc trưng thể loại, xung đột & tiếng cười phê phán",
    "category": "application",
    "difficulty": "medium",
    "question": "Xung đột trong hài kịch thường nảy sinh giữa hai yếu tố nào?",
    "options": [
      "Giữa lực lượng siêu nhiên thần thánh với con người bất tử",
      "Giữa hai đạo quân lớn tranh giành lãnh thổ trên chiến trường cổ đại",
      "Giữa thói xấu, ảo tưởng rởm đời của nhân vật với chuẩn mực đạo đức, lẽ thường và sự thật đời sống",
      "Giữa hai phương pháp giải một bài toán hình học trong phòng thi"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ về sự lệch lạc giữa mong muốn \"làm sang\" và thực chất \"dốt nát\" của một số nhân vật hài.",
    "explanation": "Xung đột hài kịch bắt nguồn từ sự mâu thuẫn không tương xứng giữa tham vọng hoặc hình thức hào nhoáng với năng lực, bản chất thực tế của nhân vật."
  },
  {
    "id": "L8_16_05",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hài kịch - Đặc trưng thể loại, xung đột & tiếng cười phê phán",
    "category": "application",
    "difficulty": "medium",
    "question": "Thế nào là \"nhân vật hài kịch\"?",
    "options": [
      "Nhân vật luôn hoàn hảo tuyệt đối về trí tuệ, đạo đức và ngoại hình",
      "Nhân vật người kể chuyện xưng \"tôi\" hồi tưởng lại kỉ niệm tuổi thơ",
      "Nhân vật mang những thói xấu, tật lố (kệch cỡm, keo kiệt, hợm hĩnh, dốt nát...) bị phóng đại để gây cười",
      "Nhân vật chỉ đứng im không nói bất kì lời nào suốt vở diễn"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ về ông Giuốc-đanh (học làm sang), Ác-pa-gông (lão hà tiện) hay Lí trưởng, Nghị Hách.",
    "explanation": "Nhân vật hài kịch thường có một nét tính cách lố bịch nổi trội làm trục hành động, khiến họ liên tục rơi vào tình huống dở khóc dở cười."
  },
  {
    "id": "L8_16_06",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hài kịch - Đặc trưng thể loại, xung đột & tiếng cười phê phán",
    "category": "application",
    "difficulty": "medium",
    "question": "Thủ pháp \"nói hớ\", \"hiểu lầm\", hoặc \"tự mâu thuẫn với chính mình\" trong đối thoại hài kịch tạo ra hiệu quả gì?",
    "options": [
      "Gây tiếng cười bất ngờ và để nhân vật tự bộc lộ bản chất ngốc nghếch hoặc giả tạo",
      "Xóa bỏ hoàn toàn sự khác biệt giữa các nhân vật trong vở diễn",
      "Giúp che giấu toàn bộ khuyết điểm của nhân vật trước khán giả",
      "Làm cho vở kịch biến thành một bản báo cáo khoa học nghiêm túc"
    ],
    "correctIndex": 0,
    "hint": "Ví dụ khi nhân vật tự khen mình thông minh nhưng lại phạm lỗi ngớ ngẩn ngay câu sau.",
    "explanation": "Khi lời nói tự tố cáo chính người nói, khán giả bật cười thú vị và nhận ra ngay bài học phê phán sâu sắc đằng sau lớp kịch."
  },
  {
    "id": "L8_16_07",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hài kịch - Đặc trưng thể loại, xung đột & tiếng cười phê phán",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đọc một văn bản hài kịch, điều gì giúp ta nắm bắt rõ nhất sự phát triển của kịch tính?",
    "options": [
      "Đếm tổng số dấu chấm câu xuất hiện trong toàn bộ màn kịch",
      "Chỉ tìm xem có bao nhiêu hình ảnh minh họa in màu ở bên lề",
      "Theo dõi chuỗi hành động, lời đối thoại đối lập và các tình huống làm xung đột ngày càng đẩy lên cao trào",
      "Chỉ đọc riêng tên các nhân vật ở trang đầu tiên rồi bỏ qua lời thoại"
    ],
    "correctIndex": 2,
    "hint": "Kịch phát triển thông qua hành động và va chạm trực tiếp trong lời thoại.",
    "explanation": "Bằng cách lần theo lời thoại đối đáp và các chỉ dẫn hành động, người đọc sẽ thấy rõ mâu thuẫn được khơi mào, leo thang rồi bùng nổ thành tiếng cười."
  },
  {
    "id": "L8_16_08",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hài kịch - Đặc trưng thể loại, xung đột & tiếng cười phê phán",
    "category": "theory",
    "difficulty": "hard",
    "question": "Điểm khác biệt cơ bản giữa \"hài kịch\" và \"bi kịch\" nằm ở phương diện nào?",
    "options": [
      "Hài kịch chỉ dành cho trẻ em đọc; còn bi kịch chỉ viết bằng văn xuôi lịch sử",
      "Hài kịch lấy cái lố bịch, thấp kém làm đối tượng cười chê để giải tỏa; bi kịch khai thác sự đổ vỡ đau thương của cái cao cả trước thế lực tàn bạo",
      "Hài kịch không bao giờ có xung đột; còn bi kịch không bao giờ có nhân vật đối thoại",
      "Hài kịch luôn dài hàng trăm trang; còn bi kịch chỉ gồm một câu ngắn"
    ],
    "correctIndex": 1,
    "hint": "So sánh cảm xúc chủ đạo sau khi xem xong: \"cười phê phán\" đối lập với \"đau xót, thanh lọc\".",
    "explanation": "Dù đều là kịch sân khấu dựa trên xung đột gay gắt, hai thể loại đối lập nhau về bản chất xung đột, kiểu nhân vật và cảm xúc thẩm mĩ mang lại cho khán giả."
  },
  {
    "id": "L8_16_09",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hài kịch - Đặc trưng thể loại, xung đột & tiếng cười phê phán",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong hài kịch, thuật ngữ \"lời bàng thoại\" (nói riêng/nói sang một bên) có tác dụng gì?",
    "options": [
      "Cho phép nhân vật bộc lộ ý nghĩ thật với khán giả mà các nhân vật khác trên sân khấu giả vờ như không nghe thấy",
      "Là lời chào cảm ơn của đạo diễn gửi đến khán giả cuối buổi diễn",
      "Là chỉ dẫn vị trí đặt bàn ghế, ánh đèn trên sân khấu",
      "Là đoạn nhạc dạo đầu vang lên trước khi màn nhung sân khấu mở ra"
    ],
    "correctIndex": 0,
    "hint": "Kĩ thuật này rất hiệu quả khi nhân vật nịnh hót trước mặt nhưng nói xấu sau lưng.",
    "explanation": "Bàng thoại tạo nên sự tương phản thú vị giữa vẻ ngoài giả dối và suy nghĩ thật bên trong, khiến khán giả \"biết tỏng\" sự thật và bật cười thích thú."
  },
  {
    "id": "L8_16_10",
    "week": 16,
    "semester": 1,
    "stage": 2,
    "topic": "Hài kịch - Đặc trưng thể loại, xung đột & tiếng cười phê phán",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận định \"Mục đích cao nhất của tiếng cười hài kịch là sửa đổi thói đời và thanh lọc tâm hồn\" có nghĩa là gì?",
    "options": [
      "Cười để chế giễu những hoàn cảnh nghèo khổ đáng thương của người lao động",
      "Cười để nhìn thấy cái xấu, tránh xa thói lố bịch và tự điều chỉnh bản thân sống chân thật, văn minh hơn",
      "Cười để chứng tỏ mọi người xung quanh đều kém cỏi hơn mình",
      "Cười chỉ để giải trí vô bổ, không mang bất kì ý nghĩa giáo dục nào"
    ],
    "correctIndex": 1,
    "hint": "Liên hệ câu nói nổi tiếng gắn với hài kịch Mô-li-e: \"Dùng tiếng cười sửa chữa phong tục\".",
    "explanation": "Hài kịch chân chính không ác ý; nó nhắm vào tật xấu (thói hợm hĩnh, keo kiệt, giả dối) để thức tỉnh con người hướng tới cái đúng, cái đẹp."
  },
  {
    "id": "L8_17_01",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Trưởng giả học làm sang (Mô-li-e) - Ông Giuốc-đanh mặc lễ phục",
    "category": "theory",
    "difficulty": "easy",
    "question": "Vở hài kịch \"Trưởng giả học làm sang\" (có đoạn trích \"Ông Giuốc-đanh mặc lễ phục\") là kiệt tác của nhà viết kịch nổi tiếng nước nào?",
    "options": [
      "Việt Nam (tác giả Lưu Quang Vũ)",
      "Pháp (tác giả Mô-li-e)",
      "Nga (tác giả Gô-gôn)",
      "Anh (tác giả Sếch-xpia)"
    ],
    "correctIndex": 1,
    "hint": "Ông là bậc thầy hài kịch cổ điển Pháp thế kỉ XVII.",
    "explanation": "Mô-li-e (1622–1673) là nhà soạn kịch vĩ đại của nước Pháp. \"Trưởng giả học làm sang\" (1670) phê phán sắc sảo thói hợm hĩnh, học đòi quý tộc của giới tư sản mới giàu."
  },
  {
    "id": "L8_17_02",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Trưởng giả học làm sang (Mô-li-e) - Ông Giuốc-đanh mặc lễ phục",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tính cách nổi bật nhất gây cười của nhân vật ông Giuốc-đanh là gì?",
    "options": [
      "Kiêu ngạo về học vấn uyên bác của mình nên không chịu lắng nghe ai",
      "Giàu có nhưng dốt nát, thích học đòi làm nhà quý tộc sang trọng nên dễ bị nịnh bợ, lừa gạt",
      "Nghèo khó nhưng cực kì thông minh, chuyên đi giúp đỡ người dân trong thành phố",
      "Rất tiết kiệm, keo kiệt đến mức không bao giờ dám may một bộ quần áo mới"
    ],
    "correctIndex": 1,
    "hint": "Nhớ câu nói bất hủ của ông về chiếc áo hoa mặc ngược và việc háo hức được gọi là \"ông lớn\".",
    "explanation": "Ông Giuốc-đanh sẵn sàng chi tiền vô tội vạ chỉ để đổi lấy vẻ ngoài và danh xưng quý tộc hào nhoáng, trở thành trò cười cho cả thợ may lẫn khán giả."
  },
  {
    "id": "L8_17_03",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Trưởng giả học làm sang (Mô-li-e) - Ông Giuốc-đanh mặc lễ phục",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi phát hiện chiếc áo lễ phục mới có hoa văn bị may ngược, ông Giuốc-đanh đã phản ứng thế nào sau khi nghe bác phó may bịp bợm?",
    "options": [
      "Lập tức tin sái cổ và tấm tắc khen đẹp vì nghe nói \"những người quý phái đều mặc thế cả\"",
      "Tự tay cầm kim chỉ ngồi sửa lại toàn bộ hoa văn cho đúng chiều",
      "Hỏi ý kiến vợ xem có nên mặc ngược như vậy ra đường hay không",
      "Nổi trận lôi đình xé nát chiếc áo và đuổi thẳng bác phó may ra khỏi nhà"
    ],
    "correctIndex": 0,
    "hint": "Chú ý chi tiết bác phó may chỉ cần nói hai chữ \"người quý phái\".",
    "explanation": "Sự ngu dốt kết hợp thói sính danh quý tộc khiến ông Giuốc-đanh đánh mất hoàn toàn khả năng phân biệt đúng – sai, biến sự lố bịch thành niềm tự hào!"
  },
  {
    "id": "L8_17_04",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Trưởng giả học làm sang (Mô-li-e) - Ông Giuốc-đanh mặc lễ phục",
    "category": "application",
    "difficulty": "medium",
    "question": "Trò bịp của bác phó may về \"đôi bít tất lụa\" và việc ăn bớt vải bộ lễ phục cho thấy bản chất gì trong mối quan hệ giữa hai nhân vật?",
    "options": [
      "Tình bạn tri kỉ chân thành giữa người thợ thủ công và khách hàng",
      "Kẻ láu cá trục lợi trên thói dốt nát và háo danh của kẻ giàu có rởm đời",
      "Nỗi sợ hãi của bác phó may vì ông Giuốc-đanh quá thông minh và tinh ý",
      "Sự tận tụy, trung thực tuyệt đối của bác phó may đối với nghề nghiệp"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại cảnh ông Giuốc-đanh phát hiện bác phó may mặc chính mảnh vải hoa của mình.",
    "explanation": "Mô-li-e phơi bày cả hai mặt của xã hội: kẻ học đòi ngu muội lẫn đám ăn theo lừa lọc, nịnh hót — tất cả cùng tạo nên bức tranh biếm họa chua cay."
  },
  {
    "id": "L8_17_05",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Trưởng giả học làm sang (Mô-li-e) - Ông Giuốc-đanh mặc lễ phục",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong cảnh bốn chú thợ phụ mặc lễ phục cho ông Giuốc-đanh, điều gì đã khiến ông liên tục móc túi thưởng tiền không tiếc tay?",
    "options": [
      "Vì ông muốn giúp đỡ gia đình các chú thợ phụ đang gặp cảnh khó khăn",
      "Vì các chú thợ phụ đã may tặng thêm cho ông một chiếc mũ đội đầu rất đẹp",
      "Vì ông lo sợ các chú thợ phụ sẽ làm rách chiếc áo lễ phục mới",
      "Vì các chú thợ phụ cứ nâng dần danh xưng gọi ông: \"ông lớn\", rồi \"cụ lớn\", rồi \"Đức ông\""
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại chi tiết \"chỉ cần gọi Đức ông là ông ta cho hết tiền\".",
    "explanation": "Tiếng cười đạt cao trào cực điểm: càng được tâng bốc hão huyền bằng những tước vị quý tộc rỗng tuếch, ông Giuốc-đanh càng mê muội và tự nguyện bị móc túi sạch sành sanh."
  },
  {
    "id": "L8_17_06",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Trưởng giả học làm sang (Mô-li-e) - Ông Giuốc-đanh mặc lễ phục",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu nói độc thoại (bàng thoại) của ông Giuốc-đanh: \"Gọi bằng 'Đức ông' thì thật đáng giá quá...\" sau khi cho tiền bộc lộ sâu sắc điều gì?",
    "options": [
      "Lòng thương xót chân thành dành cho những người lao động nghèo khổ",
      "Ý định sẽ trở thành nhà văn nổi tiếng trong tương lai gần",
      "Sự tỉnh táo khi ông nhận ra mình vừa bị đám thợ phụ lừa gạt mất tiền",
      "Sự mê muội tột cùng và lối suy nghĩ hài hước: sẵn sàng mua danh hão bằng tiền thật một cách tự mãn"
    ],
    "correctIndex": 3,
    "hint": "Nghe giọng điệu khoái chí, tự đắc của nhân vật khi nhìn số tiền đã mất đi.",
    "explanation": "Độc thoại/bàng thoại bộc lộ trọn vẹn cái hài hước đáng thương của một kẻ tự hào vì bị người khác lợi dụng, tự tưởng mình đã bước vào hàng quý tộc."
  },
  {
    "id": "L8_17_07",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Trưởng giả học làm sang (Mô-li-e) - Ông Giuốc-đanh mặc lễ phục",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong lớp kịch \"Ông Giuốc-đanh mặc lễ phục\", cảnh bốn chú thợ phụ nhảy múa theo điệu nhạc khi mặc áo cho ông có tác dụng nghệ thuật gì?",
    "options": [
      "Chứng tỏ bác phó may rất giỏi âm nhạc cổ điển châu Âu",
      "Minh họa cho nghi thức thật trang nghiêm của hoàng gia Pháp thời bấy giờ",
      "Giúp ông Giuốc-đanh rèn luyện sức khỏe và học khiêu vũ chuyên nghiệp",
      "Tạo nên không khí lễ hội rởm đời, ồn ào, đẩy tính chất biếm họa và sự lố bịch của nhân vật lên cao trào sân khấu"
    ],
    "correctIndex": 3,
    "hint": "Hình dung một ông trung niên béo tốt bị vây quanh mặc áo hoa ngược giữa tiếng nhạc tưng bừng.",
    "explanation": "Mô-li-e kết hợp hoàn hảo nghệ thuật kịch với múa hài (comédie-ballet) để tạo hình ảnh thị giác sinh động, biến màn mặc áo thành một lễ đăng quang lố bịch."
  },
  {
    "id": "L8_17_08",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Trưởng giả học làm sang (Mô-li-e) - Ông Giuốc-đanh mặc lễ phục",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Biện pháp nghệ thuật nào được Mô-li-e sử dụng xuất sắc nhất trong màn tăng dần tước vị (\"ông lớn\" -> \"cụ lớn\" -> \"Đức ông\")?",
    "options": [
      "Nói giảm nói tránh nhằm giữ thể diện cho ông Giuốc-đanh",
      "Tăng tiến kết hợp lặp cấu trúc hành động (\"cho tiền\" liên tiếp), đẩy tiếng cười lên cao trào",
      "Kết cấu hồi tưởng đan xen giữa hiện tại và tuổi thơ của nhân vật",
      "Nhân hóa đồ vật để thể hiện nỗi buồn cô đơn của người thợ may"
    ],
    "correctIndex": 1,
    "hint": "Theo dõi cấp độ tâng bốc tăng dần đi kèm số tiền thưởng càng lúc càng lớn.",
    "explanation": "Thủ pháp tăng tiến nhịp nhàng như một trò chơi tâm lí khiến khán giả hồi hộp chờ xem ông Giuốc-đanh sẽ còn bị \"dắt mũi\" đến mức nào nữa."
  },
  {
    "id": "L8_17_09",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Trưởng giả học làm sang (Mô-li-e) - Ông Giuốc-đanh mặc lễ phục",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao tính cách ông Giuốc-đanh dù mang nhiều nét cường điệu vẫn khiến người đọc thấy vừa buồn cười vừa quen thuộc trong đời sống?",
    "options": [
      "Vì thói thích phô trương, sính danh hào nhoáng và thiếu thực chất là khuyết điểm phổ biến của con người ở nhiều thời đại",
      "Vì nhân vật này đại diện cho tầng lớp nông dân nghèo khó bị áp bức",
      "Vì ai trong đời sống hiện đại cũng đều thuê thợ may nhảy múa khi thử đồ mới",
      "Vì ở bất kì quốc gia nào cũng có luật bắt buộc người giàu phải mặc áo hoa ngược"
    ],
    "correctIndex": 0,
    "hint": "Nghĩ về tính phổ quát, vượt thời gian của những giá trị phê phán trong hài kịch cổ điển.",
    "explanation": "Mô-li-e phóng đại một tật xấu có thật (bệnh hình thức, ham hư danh, chạy theo vỏ bọc bên ngoài) nên dù trải qua hàng trăm năm, vở kịch vẫn giữ nguyên tính thời sự."
  },
  {
    "id": "L8_17_10",
    "week": 17,
    "semester": 1,
    "stage": 2,
    "topic": "Trưởng giả học làm sang (Mô-li-e) - Ông Giuốc-đanh mặc lễ phục",
    "category": "theory",
    "difficulty": "hard",
    "question": "Xung đột cốt lõi nhất làm nên sức hấp dẫn của lớp kịch \"Ông Giuốc-đanh mặc lễ phục\" là gì?",
    "options": [
      "Sự đối lập nực cười giữa tham vọng \"quý tộc hóa\" sang trọng của ông Giuốc-đanh với bản chất ngu dốt, quê kệch thực sự của ông ta",
      "Mâu thuẫn tình cảm tay ba giữa các nhân vật quý tộc trẻ tuổi trong triều đình",
      "Nỗi đau buồn của bác phó may khi không được nhận tiền công xứng đáng",
      "Cuộc tranh cãi nảy lửa giữa ông Giuốc-đanh và nhà vua về thuế suất thương mại"
    ],
    "correctIndex": 0,
    "hint": "Nhớ công thức xung đột hài kịch: cái bên trong trái ngược hoàn toàn với cái vỏ bên ngoài.",
    "explanation": "Chính khoảng cách quá lớn giữa ảo tưởng và sự thật đã đẻ ra mọi trò cười tự nhiên, sâu cay trong kiệt tác của Mô-li-e."
  },
  {
    "id": "L8_18_01",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & kiểm tra học kì I",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong các tác phẩm sau, tác phẩm nào KHÔNG thuộc thể thơ thất ngôn bát cú Đường luật?",
    "options": [
      "Bạn đến chơi nhà (Nguyễn Khuyến)",
      "Qua Đèo Ngang (Bà Huyện Thanh Quan)",
      "Nhớ rừng (Thế Lữ)",
      "Chạy giặc (Nguyễn Đình Chiểu)"
    ],
    "correctIndex": 2,
    "hint": "Kiểm tra lại số chữ mỗi câu của từng bài thơ đã học.",
    "explanation": "\"Nhớ rừng\" là bài thơ tám chữ hiện đại thuộc phong trào Thơ mới; ba bài còn lại đều là thơ thất ngôn bát cú Đường luật (8 câu, 7 chữ)."
  },
  {
    "id": "L8_18_02",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & kiểm tra học kì I",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cặp tác giả – tác phẩm nào dưới đây ghép CHÍNH XÁC nhất?",
    "options": [
      "Vũ Đình Liên - Khi con tu hú; Hồ Chí Minh - Nhớ rừng; Nam Cao - Trong lòng mẹ",
      "Ngô Tất Tố - Lá cờ thêu sáu chữ vàng; Thanh Tịnh - Lão Hạc; Nguyên Hồng - Tức nước vỡ bờ",
      "Nguyễn Khuyến - Thu điếu; Tú Xương - Lễ xướng danh khoa Đinh Dậu; Mô-li-e - Trưởng giả học làm sang",
      "Bà Huyện Thanh Quan - Quê hương; Tế Hanh - Chạy giặc; Tố Hữu - Ông đồ"
    ],
    "correctIndex": 2,
    "hint": "Kiểm tra kĩ từng cặp trong phương án trước khi chọn.",
    "explanation": "Đáp án đúng nối chính xác cả ba cặp tác giả – tác phẩm tiêu biểu của Chặng 2 học kì I."
  },
  {
    "id": "L8_18_03",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & kiểm tra học kì I",
    "category": "exam",
    "difficulty": "easy",
    "question": "Yếu tố hình thức nào giúp phân biệt văn bản Hài kịch với văn bản Truyện ngắn?",
    "options": [
      "Văn bản kịch bắt buộc phải có số liệu thống kê và biểu đồ minh họa",
      "Văn bản kịch chủ yếu gồm lời thoại nhân vật và chỉ dẫn sân khấu, không có lời kể dẫn dắt dài dòng của người kể chuyện",
      "Văn bản kịch luôn viết theo thể thơ lục bát có vần chân ở cuối mỗi dòng",
      "Truyện ngắn không bao giờ có lời đối thoại trực tiếp giữa các nhân vật"
    ],
    "correctIndex": 1,
    "hint": "Quan sát cách trình bày một trang sách trích đoạn kịch so với một trang truyện ngắn.",
    "explanation": "Cấu trúc kịch bản sân khấu dựa trên xung đột hành động trực tiếp, trình bày theo tên nhân vật kèm lời thoại và chỉ dẫn sân khấu trong ngoặc đơn."
  },
  {
    "id": "L8_18_04",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & kiểm tra học kì I",
    "category": "exam",
    "difficulty": "medium",
    "question": "Nhận định nào so sánh ĐÚNG về hai bài thơ \"Bạn đến chơi nhà\" và \"Thu điếu\" của Nguyễn Khuyến?",
    "options": [
      "Cả hai đều miêu tả cảnh tượng chiến tranh tàn khốc của nhân dân Nam Bộ",
      "Cả hai đều dùng giọng điệu trào phúng cay độc để châm biếm quan lại thực dân",
      "Cả hai đều viết bằng thể thất ngôn bát cú với ngôn ngữ giản dị tinh tế; một bài đậm tình bạn hóm hỉnh, một bài đậm tình thu vắng lặng",
      "Một bài viết bằng thơ tự do hiện đại, một bài viết bằng thơ tứ tuyệt Đường luật"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu chủ đề và cảm xúc chủ đạo của hai bài thơ nổi tiếng của cụ Tam nguyên Yên Đổ.",
    "explanation": "Nguyễn Khuyến đều gửi gắm vẻ đẹp tâm hồn thanh cao qua thơ Nôm Đường luật điêu luyện: ấm áp, dí dỏm với bạn và tĩnh lặng, sâu lắng trước thiên nhiên thu."
  },
  {
    "id": "L8_18_05",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & kiểm tra học kì I",
    "category": "exam",
    "difficulty": "medium",
    "question": "Biện pháp tu từ nào xuất hiện trong cả hai câu: \"Lom khom dưới núi, tiều vài chú\" (\"Qua Đèo Ngang\") và \"Lôi thôi sĩ tử vai đeo lọ\" (\"Lễ xướng danh khoa Đinh Dậu\")?",
    "options": [
      "Chơi chữ đồng âm khác nghĩa với tên các loài chim",
      "Đảo ngữ kết hợp sử dụng từ láy tượng hình ở đầu câu",
      "Nói giảm nói tránh nhằm giảm nhẹ nỗi đau mất mát",
      "So sánh ngang bằng giữa thiên nhiên và con người"
    ],
    "correctIndex": 1,
    "hint": "Quan sát vị trí đứng đầu câu của \"Lom khom\" và \"Lôi thôi\".",
    "explanation": "Cùng sử dụng phép đảo ngữ đưa từ láy gợi hình lên đầu câu, nhưng Bà Huyện Thanh Quan tạo vẻ thưa vắng heo hút, còn Tú Xương tạo tiếng cười biếm họa nhếch nhác."
  },
  {
    "id": "L8_18_06",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & kiểm tra học kì I",
    "category": "exam",
    "difficulty": "medium",
    "question": "Đặc điểm chung nào kết nối \"Nhớ rừng\" (Thế Lữ) và \"Khi con tu hú\" (Tố Hữu)?",
    "options": [
      "Đều dùng thể thơ thất ngôn tứ tuyệt chữ Hán viết trong ngục tù",
      "Đều tập trung phê phán thói học đòi quý tộc của tầng lớp tư sản",
      "Đều xuất phát từ cảnh bị giam cầm và bộc lộ khát vọng tự do cháy bỏng",
      "Đều kể về kỉ niệm tuổi thơ trong sáng ngày đầu tiên đi học"
    ],
    "correctIndex": 2,
    "hint": "Nhớ hình ảnh \"cũi sắt\" của con hổ và \"phòng giam\" của người chiến sĩ trẻ.",
    "explanation": "Dù khác khuynh hướng sáng tác (lãng mạn vs cách mạng), cả hai bài thơ đều gặp nhau ở tiếng nói khao khát tự do mãnh liệt phá tan không gian tù túng."
  },
  {
    "id": "L8_18_07",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & kiểm tra học kì I",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong các câu văn sau, câu nào chứa đồng thời cả TỪ TƯỢNG HÌNH và TỪ TƯỢNG THANH?",
    "options": [
      "Chúng tôi cùng nhau ôn tập lại những kiến thức trọng tâm của học kì một.",
      "Dòng sông quê hương hiền hòa uốn lượn qua những cánh đồng lúa xanh mướt.",
      "Tiếng chuông trường vang lên báo hiệu giờ ra chơi đã bắt đầu.",
      "Dưới mái hiên, ông cụ dáng vẻ lom khom ngồi lắng nghe tiếng mưa rơi lộp độp."
    ],
    "correctIndex": 3,
    "hint": "Tìm câu có một từ tả dáng vẻ và một từ mô phỏng âm thanh tiếng mưa.",
    "explanation": "\"Lom khom\" là từ tượng hình (tả dáng cúi xuống), \"lộp độp\" là từ tượng thanh (tả tiếng mưa rơi). Hai từ phối hợp làm câu văn giàu hình ảnh và âm thanh."
  },
  {
    "id": "L8_18_08",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & kiểm tra học kì I",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong thơ trào phúng (như \"Lễ xướng danh khoa Đinh Dậu\", \"Lai Tân\") và hài kịch (\"Ông Giuốc-đanh mặc lễ phục\"), điểm tương đồng sâu xa về nghệ thuật gây cười là gì?",
    "options": [
      "Đều tuyệt đối không sử dụng lời nói mỉa mai hay phép cường điệu, phóng đại",
      "Đều phơi bày mâu thuẫn giữa vẻ ngoài giả tạo, tự mãn với bản chất lố bịch, thối nát để tạo tiếng cười phê phán",
      "Đều chỉ kể về những sai sót nhỏ nhặt mang tính giải trí thuần túy không có ý nghĩa xã hội",
      "Đều dùng kết thúc bi thảm cái chết để khiến khán giả rơi nước mắt thương cảm"
    ],
    "correctIndex": 1,
    "hint": "Rút ra nguyên lí chung tạo tiếng cười nghệ thuật trong cả thơ trào phúng lẫn hài kịch.",
    "explanation": "Tiếng cười châm biếm đạt hiệu quả cao nhất khi để cái xấu tự phơi bày qua nghịch lí giữa danh xưng – hình thức với bản chất thực tế."
  },
  {
    "id": "L8_18_09",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & kiểm tra học kì I",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi đọc hiểu một bài thơ thất ngôn bát cú Đường luật mới ngoài sách giáo khoa, trình tự phân tích hợp lí nhất để không bỏ sót ý là gì?",
    "options": [
      "Chuyển ngay bài thơ sang dạng văn bản thông tin liệt kê số liệu",
      "Chỉ đọc câu cuối cùng rồi suy đoán toàn bộ nội dung bảy câu đầu",
      "Xác định thể thơ, niêm/luật/vần -> Phân tích theo bố cục Đề – Thực – Luận – Kết và phép đối -> Khái quát nội dung, cảm xúc chủ đạo",
      "Chỉ chú ý năm sinh năm mất của tác giả mà bỏ qua hình ảnh thơ"
    ],
    "correctIndex": 2,
    "hint": "Kết hợp bước nhận diện hình thức thể loại với phân tích nội dung theo cấu trúc 4 phần.",
    "explanation": "Hiểu rõ đặc trưng bố cục Đề – Thực – Luận – Kết, phép đối và bút pháp tả cảnh ngụ tình sẽ giúp học sinh giải mã chắc chắn bất kì bài thơ Đường luật nào."
  },
  {
    "id": "L8_18_10",
    "week": 18,
    "semester": 1,
    "stage": 2,
    "topic": "Ôn tập tổng hợp & kiểm tra học kì I",
    "category": "exam",
    "difficulty": "hard",
    "question": "Câu thơ \"Tôi thấy nhớ cái mùi nồng mặn quá!\" (\"Quê hương\") và \"Hồn ở đâu bây giờ?\" (\"Ông đồ\") có điểm chung gì về chức năng kết thúc văn bản?",
    "options": [
      "Đều sử dụng từ tượng thanh để mô phỏng tiếng sóng biển dạt dào",
      "Đều là lời bộc lộ trực tiếp cảm xúc lắng đọng, khép lại bài thơ nhưng mở ra dư âm sâu sắc mãi trong lòng người đọc",
      "Đều chuyển hướng sang giọng điệu trào phúng mỉa mai người đời",
      "Đều nhằm tóm tắt khách quan các sự kiện chính đã kể trong toàn bài"
    ],
    "correctIndex": 1,
    "hint": "Chú ý cách kết thúc bằng câu cảm thán và câu hỏi tu từ giàu sức ám ảnh.",
    "explanation": "Hai câu kết ngắn gọn mà chan chứa tâm tình: một nỗi nhớ quê da diết, một niềm hoài cổ day dứt — để lại dư vang sâu bền sau khi bài thơ khép lại."
  },
  {
    "id": "L8_19_01",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu dời đô (Lý Công Uẩn) - Thể chiếu & tầm nhìn dân tộc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Văn bản \"Chiếu dời đô\" (Thiên đô chiếu) do Lý Công Uẩn ban bố vào năm nào?",
    "options": [
      "Năm 1285",
      "Năm 1428",
      "Năm 1010",
      "Năm 1789"
    ],
    "correctIndex": 2,
    "hint": "Nhớ mốc sự kiện lịch sử tròn 1000 năm Thăng Long – Hà Nội (năm 2010).",
    "explanation": "Năm 1010 (niên hiệu Thuận Thiên năm thứ nhất), vua Lý Công Uẩn viết \"Chiếu dời đô\" quyết định chuyển kinh đô từ Hoa Lư ra thành Đại La và đổi tên thành Thăng Long."
  },
  {
    "id": "L8_19_02",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu dời đô (Lý Công Uẩn) - Thể chiếu & tầm nhìn dân tộc",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thể loại \"Chiếu\" trong văn học trung đại có chức năng chủ yếu là gì?",
    "options": [
      "Văn bản do vua dùng để ban bố mệnh lệnh, chủ trương lớn tới thần dân thiên hạ",
      "Văn bản dùng để kể lại các câu chuyện truyền thuyết thần kì dân gian",
      "Văn bản do tướng lĩnh viết để kêu gọi binh sĩ trước khi ra trận",
      "Văn bản do quan lại dưới quyền viết để tâu trình nguyện vọng lên nhà vua"
    ],
    "correctIndex": 0,
    "hint": "Phân biệt bốn thể nghị luận trung đại: Chiếu (vua ban), Hịch (tướng kêu gọi), Cáo (tuyên bố sự kiện lớn), Tấu (bề tôi dâng vua).",
    "explanation": "\"Chiếu\" là thể văn chính luận do nhà vua ban bố xuống dưới, mang tính mệnh lệnh nhưng đồng thời rất cần lí lẽ thuyết phục để lòng dân đồng thuận."
  },
  {
    "id": "L8_19_03",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu dời đô (Lý Công Uẩn) - Thể chiếu & tầm nhìn dân tộc",
    "category": "application",
    "difficulty": "easy",
    "question": "Để mở đầu lập luận chứng minh việc dời đô là thuận theo quy luật lịch sử, Lý Công Uẩn đã dẫn ra bằng chứng từ hai triều đại nào của Trung Quốc xưa?",
    "options": [
      "Nhà Tần và nhà Hán với chính sách xây dựng Vạn Lí Trường Thành",
      "Nhà Thương (năm lần dời đô) và nhà Chu (ba lần dời đô)",
      "Nhà Đường và nhà Tống với những kì thi khoa bảng lớn",
      "Nhà Minh và nhà Thanh với chiến dịch bành trướng phương Nam"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lại câu mở đầu: \"Xưa nhà Thương đến vua Bàn Canh năm lần dời đô...\".",
    "explanation": "Vua dẫn chuyện nhà Thương 5 lần, nhà Chu 3 lần dời đô vì muốn \"đóng đô ở nơi trung tâm, mưu toan nghiệp lớn, tính kế muôn đời cho con cháu\", từ đó tạo tiền đề thuyết phục."
  },
  {
    "id": "L8_19_04",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu dời đô (Lý Công Uẩn) - Thể chiếu & tầm nhìn dân tộc",
    "category": "application",
    "difficulty": "medium",
    "question": "Lý Công Uẩn đã chỉ ra những hạn chế nào của việc hai triều Đinh, Lê đóng đô ở Hoa Lư?",
    "options": [
      "Nơi đó quá gần biển khơi nên thường xuyên bị sóng thần cuốn trôi cung điện",
      "Địa thế chật hẹp, không thuận tiện phát triển lâu dài khiến triều đại ngắn ngủi, trăm họ phải hao tốn",
      "Dân cư quá đông đúc làm thiếu đất xây dựng chợ búa và đồn bốt",
      "Núi non quá thấp nên không thể đặt đài quan sát giặc ngoại xâm"
    ],
    "correctIndex": 1,
    "hint": "Nhớ lời nhận xét về việc hai nhà Đinh – Lê \"cứ đóng yên đô thành ở nơi đây\".",
    "explanation": "Hoa Lư vốn phù hợp cho thế phòng thủ ban đầu lúc đất nước còn yếu, nhưng khi Đại Cồ Việt đã vươn mình hưng thịnh, vùng đất hẹp ấy không còn là nơi \"định đô lâu dài\" được nữa."
  },
  {
    "id": "L8_19_05",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu dời đô (Lý Công Uẩn) - Thể chiếu & tầm nhìn dân tộc",
    "category": "application",
    "difficulty": "medium",
    "question": "Thành Đại La được Lý Công Uẩn ca ngợi có những ưu thế vượt trội nào về mặt địa lí và phong thủy?",
    "options": [
      "Nằm trên đỉnh núi cao quanh năm băng giá phủ kín cung thành",
      "Nằm tận cùng phía Nam, bốn bề toàn núi đá hiểm trở khó đi lại",
      "Cách xa mọi con sông lớn nên tránh hoàn toàn việc giao thương buôn bán",
      "Ở trung tâm trời đất, thế \"rồng cuộn hổ ngồi\", đất rộng mà bằng, dân cư không khổ vì ngập lụt, muôn vật phong phú tốt tươi"
    ],
    "correctIndex": 3,
    "hint": "Nhớ lại hình ảnh \"rồng cuộn hổ ngồi\" và câu \"muôn vật cũng rất mực phong phú tốt tươi\".",
    "explanation": "Đại La hội tụ đủ thiên thời – địa lợi – nhân hòa: trung tâm đất nước, địa thế cân bằng thuận bốn phương, đất cao rộng khô ráo và giàu tiềm năng kinh tế, văn hóa."
  },
  {
    "id": "L8_19_06",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu dời đô (Lý Công Uẩn) - Thể chiếu & tầm nhìn dân tộc",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu hỏi kết thúc bài chiếu: \"Các khanh nghĩ thế nào?\" thể hiện phong cách lãnh đạo đặc biệt gì của vua Lý Công Uẩn?",
    "options": [
      "Cho thấy nhà vua hoàn toàn chưa từng khảo sát thực tế vùng đất Đại La",
      "Bày tỏ thái độ ép buộc, đe dọa trừng phạt những ai dám phản đối lệnh vua",
      "Vừa giữ uy quyền người đứng đầu, vừa tôn trọng, lắng nghe và tìm kiếm sự đồng thuận của quần thần",
      "Thể hiện sự thiếu quyết đoán, không dám tự mình đưa ra quyết định cuối cùng"
    ],
    "correctIndex": 2,
    "hint": "So sánh câu hỏi này với giọng mệnh lệnh áp đặt thường thấy ở vua chúa chuyên chế.",
    "explanation": "Kết thúc chiếu mệnh bằng một câu hỏi mở giàu tính đối thoại đã làm tăng gấp bội sức thuyết phục, thể hiện tầm vóc minh quân biết lấy \"lòng dân\" làm gốc."
  },
  {
    "id": "L8_19_07",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu dời đô (Lý Công Uẩn) - Thể chiếu & tầm nhìn dân tộc",
    "category": "application",
    "difficulty": "medium",
    "question": "Cảm xúc đau xót trong câu \"Trẫm rất đau xót về việc đó, không thể không dời đổi\" cho thấy phẩm chất nào của Lý Công Uẩn?",
    "options": [
      "Nỗi lo sợ bị các nước láng giềng chê cười vì kinh đô nhỏ bé",
      "Sự nóng nảy muốn phá bỏ ngay toàn bộ công trình cũ của triều trước",
      "Tấm lòng thương dân sâu sắc và tinh thần trách nhiệm lớn lao trước vận mệnh dân tộc",
      "Ý muốn xây dựng cung điện xa hoa để hưởng lạc suốt đời"
    ],
    "correctIndex": 2,
    "hint": "Chú ý lí do vua cảm thấy \"rất đau xót\": \"trăm họ phải hao tốn\", \"vận nước không lâu bền\".",
    "explanation": "Quyết định dời đô không xuất phát từ lợi ích cá nhân mà từ khát vọng xây dựng một đất nước trường tồn, thịnh vượng cho muôn đời con cháu."
  },
  {
    "id": "L8_19_08",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu dời đô (Lý Công Uẩn) - Thể chiếu & tầm nhìn dân tộc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trình tự lập luận của \"Chiếu dời đô\" được sắp xếp theo mạch logic chặt chẽ nào?",
    "options": [
      "Hỏi ý kiến quần thần trước -> Phê phán nhà Thương, nhà Chu -> Khuyên nên ở lại Hoa Lư",
      "Liệt kê số liệu thu thuế -> Miêu tả thời tiết bốn mùa -> Nhắc lại tên các vị tướng",
      "Ca ngợi vẻ đẹp Đại La -> Kể chuyện cá nhân nhà vua -> Trích thơ Đường luật -> Ra lệnh xử phạt",
      "Nêu cơ sở lịch sử (nhà Thương, nhà Chu) -> Soi chiếu thực tế đất nước (triều Đinh, Lê) -> Đề xuất và chứng minh ưu thế của Đại La -> Hỏi ý kiến quần thần"
    ],
    "correctIndex": 3,
    "hint": "Nhớ bốn chặng lập luận từ quá khứ -> hiện tại -> tương lai -> đối thoại.",
    "explanation": "Bố cục \"Chiếu dời đô\" là mẫu mực của nghệ thuật chính luận trung đại: dẫn sử thuyết phục, phê phán xác đáng, đề xuất sáng suốt và kết thúc dân chủ, ấm áp."
  },
  {
    "id": "L8_19_09",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu dời đô (Lý Công Uẩn) - Thể chiếu & tầm nhìn dân tộc",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Ý nghĩa lịch sử to lớn nhất của việc ban bố \"Chiếu dời đô\" từ Hoa Lư ra Đại La (Thăng Long) là gì?",
    "options": [
      "Khiến kinh đô Đại Việt bị cô lập hoàn toàn khỏi các tuyến giao thông đường thủy",
      "Khẳng định ý chí độc lập, tự cường và tầm nhìn mở ra kỉ nguyên phát triển rực rỡ, lâu dài cho quốc gia Đại Việt",
      "Chấm dứt truyền thống trồng lúa nước lâu đời của nhân dân đồng bằng Bắc Bộ",
      "Mở đầu cho thời kì lệ thuộc hoàn toàn vào các triều đại phương Bắc"
    ],
    "correctIndex": 1,
    "hint": "Nghĩ về sự vươn mình từ thế \"phòng thủ dựa núi\" sang thế \"chủ động hội tụ phát triển ở đồng bằng\".",
    "explanation": "Việc chọn Thăng Long (nơi rồng bay lên) chứng tỏ đất nước đã đủ sức sánh ngang với thiên hạ, đặt nền móng cho nền văn hiến nghìn năm của thủ đô Việt Nam."
  },
  {
    "id": "L8_19_10",
    "week": 19,
    "semester": 2,
    "stage": 3,
    "topic": "Chiếu dời đô (Lý Công Uẩn) - Thể chiếu & tầm nhìn dân tộc",
    "category": "theory",
    "difficulty": "hard",
    "question": "Đặc trưng ngôn ngữ nào góp phần tạo nên vẻ đẹp trang trọng, hùng hồn của \"Chiếu dời đô\"?",
    "options": [
      "Toàn bộ sử dụng từ láy tượng thanh mô phỏng tiếng sông chảy và tiếng chim kêu",
      "Dùng giọng điệu trào phúng mỉa mai xuyên suốt từ đầu đến cuối văn bản",
      "Lời văn biền ngẫu cân xứng, từ Hán Việt giàu sắc thái uy nghiêm kết hợp lí lẽ đanh thép và tình cảm tha thiết",
      "Viết theo thể thơ thất ngôn bát cú có gieo vần bằng độc vận ở cuối câu"
    ],
    "correctIndex": 2,
    "hint": "Đọc lại cặp câu song hành: \"Vận nước không lâu dài, số trời đã định...\".",
    "explanation": "Sự hòa quyện giữa lí (chặt chẽ, xác đáng) và tình (ân cần, đau đáu vì dân) cùng nhạc điệu biền ngẫu cân đối khiến \"Chiếu dời đô\" sống mãi với thời gian."
  },
  {
    "id": "L8_20_01",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Hịch tướng sĩ (Trần Quốc Tuấn) - Thể hịch & lòng yêu nước",
    "category": "theory",
    "difficulty": "easy",
    "question": "\"Hịch tướng sĩ\" (Dụ chư tì tướng hịch văn) do Trần Quốc Tuấn viết trong hoàn cảnh nào?",
    "options": [
      "Trước cuộc kháng chiến chống quân Mông – Nguyên lần thứ hai (khoảng 1284–1285)",
      "Ngay khi vua Lý Công Uẩn vừa ban bố \"Chiếu dời đô\" ra Thăng Long",
      "Sau khi nhà Trần đã đánh thắng hoàn toàn cả ba lần xâm lược của quân Nguyên",
      "Trước cuộc khởi nghĩa Lam Sơn chống quân Minh xâm lược thế kỉ XV"
    ],
    "correctIndex": 0,
    "hint": "Mục đích của bài hịch là khích lệ tinh thần chiến đấu chuẩn bị đánh giặc Nguyên lần thứ hai.",
    "explanation": "Trước nguy cơ đạo quân Mông – Nguyên khổng lồ sắp tràn sang lần thứ hai, Hưng Đạo Vương Trần Quốc Tuấn viết \"Hịch tướng sĩ\" nhằm đánh thức lòng yêu nước và ý chí quyết chiến của các tì tướng."
  },
  {
    "id": "L8_20_02",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Hịch tướng sĩ (Trần Quốc Tuấn) - Thể hịch & lòng yêu nước",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đặc trưng cơ bản của thể \"Hịch\" là gì?",
    "options": [
      "Thể văn hành chính dùng để báo cáo số lượng lúa gạo thu hoạch mỗi vụ",
      "Thể thơ dân gian ngắn gọn chuyên miêu tả kinh nghiệm sản xuất nông nghiệp",
      "Thể văn dùng để kể lại tiểu sử cuộc đời một vị thiền sư nơi núi cao",
      "Thể văn nghị luận cổ do vua chúa, tướng lĩnh dùng để cổ vũ, kêu gọi binh sĩ hoặc nhân dân đứng lên đánh giặc"
    ],
    "correctIndex": 3,
    "hint": "Nhớ câu nói gắn liền với thể Hịch: \"Cổ động, thuyết phục, khích lệ tinh thần\".",
    "explanation": "\"Hịch\" mang kết cấu chặt chẽ, lí lẽ sắc bén, giàu cảm xúc bi tráng nhằm thổi bùng lòng căm thù giặc và tinh thần xả thân vì nghĩa lớn."
  },
  {
    "id": "L8_20_03",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Hịch tướng sĩ (Trần Quốc Tuấn) - Thể hịch & lòng yêu nước",
    "category": "application",
    "difficulty": "easy",
    "question": "Mở đầu \"Hịch tướng sĩ\", Trần Quốc Tuấn nêu tên các tấm gương trung thần nghĩa sĩ như Kỉ Tín, Do Vu, Dự Nhượng, Thân Khoái, Kính Đức nhằm mục đích gì?",
    "options": [
      "Khẳng định đạo lí trung nghĩa bất diệt, khơi dậy lòng tự trọng và ý chí sẵn sàng hi sinh vì chủ tướng, vì đất nước",
      "Kể lại những chuyện cổ tích giúp binh sĩ giải trí trước khi đi ngủ",
      "Chứng minh rằng tướng sĩ thời xưa chỉ biết lo giữ gìn tài sản cá nhân",
      "Khuyên các tướng sĩ Đại Việt nên bỏ trốn sang nước khác lánh nạn"
    ],
    "correctIndex": 0,
    "hint": "Chú ý mối quan hệ giữa việc nêu gương người xưa và trách nhiệm của tướng sĩ nhà Trần.",
    "explanation": "Những tấm gương sẵn sàng chết thay chủ, nuốt than báo thù, chặt tay cứu nước đã đặt ra chuẩn mực danh dự cao đẹp để các tì tướng soi vào mà phấn đấu."
  },
  {
    "id": "L8_20_04",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Hịch tướng sĩ (Trần Quốc Tuấn) - Thể hịch & lòng yêu nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi vạch trần tội ác ngạo mạn của sứ giặc Nguyên, Trần Quốc Tuấn đã miêu tả chúng như thế nào?",
    "options": [
      "Yếu ớt rụt rè, luôn lo sợ trước sức mạnh của quân đội nhà Trần",
      "Đi lại nghênh ngang, uốn lưỡi cú diều sỉ mắng triều đình, đem thân dê chó bắt nạt tể phụ, đòi ngọc lụa vô độ",
      "Lễ phép khiêm tốn, chỉ xin mượn đường đi ngang qua biên giới Đại Việt",
      "Hòa nhã thân thiện, mang nhiều lễ vật quý sang biếu tặng nhân dân"
    ],
    "correctIndex": 1,
    "hint": "Nhớ các hình ảnh ẩn dụ đầy khinh bỉ: \"lưỡi cú diều\", \"thân dê chó\", \"hổ đói\".",
    "explanation": "Các hình ảnh ẩn dụ giàu tính biểu cảm đã lột tả trọn vẹn bản chất tham lam, xấc xược của giặc ngoại xâm, thổi bùng ngọn lửa căm thù trong lòng tướng sĩ."
  },
  {
    "id": "L8_20_05",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Hịch tướng sĩ (Trần Quốc Tuấn) - Thể hịch & lòng yêu nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Nỗi lòng yêu nước đau đáu của Trần Quốc Tuấn được bộc lộ trực tiếp qua câu văn bất hủ nào?",
    "options": [
      "\"Ta thường tới bữa quên ăn, nửa đêm vỗ gối; ruột đau như cắt, nước mắt đầm đìa; chỉ căm tức chưa xả thịt lột da, nuốt gan uống máu quân thù\"",
      "\"Nay ta đã già yếu, chỉ muốn lui về ở ẩn bên bờ sông thu câu cá\"",
      "\"Đất nước ta giàu đẹp, rừng vàng biển bạc, bốn mùa hoa trái nở rộ\"",
      "\"Nếu các ngươi thấy khó khăn thì hãy tạm thời cúi đầu xin hàng giặc\""
    ],
    "correctIndex": 0,
    "hint": "Tìm câu thể hiện cực độ cả nỗi đau xót lẫn lòng căm thù giặc sục sôi.",
    "explanation": "Lời văn bi tráng, nhịp điệu dồn dập với hàng loạt động từ và hình ảnh mạnh mẽ đã khắc sâu chân dung vị chủ tướng quên ăn mất ngủ vì vận mệnh giang sơn."
  },
  {
    "id": "L8_20_06",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Hịch tướng sĩ (Trần Quốc Tuấn) - Thể hịch & lòng yêu nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Những thói quen sai lầm nào của các tì tướng bị Trần Quốc Tuấn nghiêm khắc phê phán trong bài hịch?",
    "options": [
      "Thường xuyên tập luyện cung tên và đóng chiến thuyền trên sông Bạch Đằng",
      "Chủ động hiến hết gia tài để rèn thêm vũ khí cho quân đội",
      "Thờ ơ trước nguy cơ mất nước, mải mê chọi gà, cờ bạc, săn bắn, rượu ngon, vui thú gia thất và tham lam tiền tài",
      "Quá chăm chỉ đọc sách binh pháp đến mức quên cả việc ăn uống ngủ nghỉ"
    ],
    "correctIndex": 2,
    "hint": "Chú ý đoạn văn liệt kê các thú vui ích kỉ theo cấu trúc đối lập \"Nếu có giặc Mông Thát tràn sang thì...\".",
    "explanation": "Hưng Đạo Vương vừa ân tình nhắc lại công ơn gắn bó, vừa thẳng thắn vạch rõ sự ham vui thiển cận sẽ dẫn đến cảnh mất nước, mất nhà, mất danh dự cho chính các tướng sĩ."
  },
  {
    "id": "L8_20_07",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Hịch tướng sĩ (Trần Quốc Tuấn) - Thể hịch & lòng yêu nước",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao Trần Quốc Tuấn dùng cách nói hài hước mà chua chát: \"Cựa gà trống không thể đâm thủng áo giáp của giặc; mẹo cờ bạc không thể dùng làm mưu lược nhà binh\"?",
    "options": [
      "Để khen ngợi tài năng giải trí xuất sắc của các binh lính dưới quyền",
      "Để vạch trần sự vô dụng, lố bịch của những thú vui hưởng lạc khi đối mặt với thảm họa xâm lược",
      "Để khuyên tướng sĩ chuyển sang chơi các trò tiêu khiển khác hiện đại hơn",
      "Để chứng minh rằng gà trống và bàn cờ là những vũ khí bí mật của nhà Trần"
    ],
    "correctIndex": 1,
    "hint": "Đặt thú vui cá nhân đối chiếu trực diện với sức mạnh thực tế của quân giặc.",
    "explanation": "Sự đối lập sắc lẹm giữa thú vui nhỏ nhen và chiến tranh sống còn khiến tướng sĩ phải giật mình bừng tỉnh, thấy rõ hậu quả nhục nhã nếu còn mê muội."
  },
  {
    "id": "L8_20_08",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Hịch tướng sĩ (Trần Quốc Tuấn) - Thể hịch & lòng yêu nước",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Cuốn sách nào được Trần Quốc Tuấn tự tay soạn và khuyên các tì tướng phải chuyên tâm học tập ở cuối \"Hịch tướng sĩ\"?",
    "options": [
      "Đại Việt sử kí toàn thư",
      "Binh thư yếu lược",
      "Nam quốc sơn hà",
      "Bình Ngô đại cáo"
    ],
    "correctIndex": 1,
    "hint": "Đây là bộ sách tóm tắt những điều cốt yếu về nghệ thuật quân sự.",
    "explanation": "Cuối bài hịch, Trần Quốc Tuấn chỉ rõ con đường đúng đắn duy nhất: học theo \"Binh thư yếu lược\" thì mới là đạo thần chủ chân chính, tránh được nỗi nhục mất nước."
  },
  {
    "id": "L8_20_09",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Hịch tướng sĩ (Trần Quốc Tuấn) - Thể hịch & lòng yêu nước",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lời phân định dứt khoát ở cuối bài hịch (kẻ nào nghe lời dạy là đạo thần chủ; kẻ nào khinh bỏ là nghịch thù) mang tác dụng nghệ thuật và tâm lí gì?",
    "options": [
      "Khẳng định lập trường kiên quyết, buộc tướng sĩ phải tự lựa chọn giữa vinh quang yêu nước và sự ô nhục phản bội",
      "Thể hiện sự mềm yếu, năn nỉ binh sĩ hãy thương xót hoàn cảnh của chủ tướng",
      "Tạo điều kiện cho những tướng sĩ không thích đánh giặc được nghỉ ngơi ở nhà",
      "Chuyển hướng bài hịch sang giọng điệu hài hước nhẹ nhàng để giảm căng thẳng"
    ],
    "correctIndex": 0,
    "hint": "Nhận diện cặp lựa chọn đối cực \"nhân nghĩa – bất nghĩa\", \"vinh – nhục\".",
    "explanation": "Trần Quốc Tuấn nắm rất chắc tâm lí quân sĩ: vừa dùng ân tình thuyết phục, vừa dùng ranh giới danh dự nghiêm khắc để thống nhất ý chí toàn quân trước giờ xung trận."
  },
  {
    "id": "L8_20_10",
    "week": 20,
    "semester": 2,
    "stage": 3,
    "topic": "Hịch tướng sĩ (Trần Quốc Tuấn) - Thể hịch & lòng yêu nước",
    "category": "theory",
    "difficulty": "hard",
    "question": "Sức lay động bất hủ của \"Hịch tướng sĩ\" bắt nguồn từ sự kết hợp tài tình giữa hai yếu tố nào?",
    "options": [
      "Lập luận chặt chẽ, sắc bén (lí trí thép) hòa quyện cùng cảm xúc yêu nước, căm thù giặc dạt dào (tình cảm cháy bỏng)",
      "Số liệu kinh tế chính xác kết hợp biểu đồ so sánh quân số hai bên",
      "Yếu tố hoang đường kì ảo kết hợp lời thoại hài kịch trên sân khấu",
      "Ngôn ngữ bình dân bông đùa kết hợp thể thơ thất ngôn tứ tuyệt"
    ],
    "correctIndex": 0,
    "hint": "Nhớ câu nhận định kinh điển về sức mạnh của văn chính luận: \"thấu tình đạt lí\".",
    "explanation": "Khi lí lẽ chặt chẽ kết hợp cùng nỗi đau xót chân thành và hào khí Đông A cuồn cuộn, bài hịch không chỉ thuyết phục khối óc mà còn đốt cháy trái tim người đọc."
  },
  {
    "id": "L8_21_01",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Nước Đại Việt ta (Nguyễn Trãi) - Bản tuyên ngôn độc lập",
    "category": "theory",
    "difficulty": "easy",
    "question": "Đoạn trích \"Nước Đại Việt ta\" nằm ở phần nào của kiệt tác \"Bình Ngô đại cáo\" (Nguyễn Trãi)?",
    "options": [
      "Phần thứ ba (kể quá trình khởi nghĩa Lam Sơn)",
      "Phần mở đầu (nêu luận đề chính nghĩa)",
      "Phần kết thúc (tuyên bố thái bình muôn thuở)",
      "Phần thứ hai (kể tội ác của giặc Minh)"
    ],
    "correctIndex": 1,
    "hint": "Đây là phần đặt nền móng tư tưởng nhân nghĩa và chân lí độc lập của cả bài cáo.",
    "explanation": "Mở đầu \"Bình Ngô đại cáo\" (1428), Nguyễn Trãi nêu vững chắc chân lí nhân nghĩa và khẳng định chủ quyền độc lập thiêng liêng của nước Đại Việt."
  },
  {
    "id": "L8_21_02",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Nước Đại Việt ta (Nguyễn Trãi) - Bản tuyên ngôn độc lập",
    "category": "theory",
    "difficulty": "easy",
    "question": "Theo hai câu đầu \"Việc nhân nghĩa cốt ở yên dân / Quân điếu phạt trước lo trừ bạo\", cốt lõi tư tưởng nhân nghĩa của Nguyễn Trãi là gì?",
    "options": [
      "Tìm cách mở rộng lãnh thổ bằng việc xâm chiếm các nước láng giềng",
      "Yên dân (làm cho nhân dân được sống bình yên, ấm no) và trừ bạo (dẹp bỏ thế lực bạo tàn xâm lược)",
      "Chỉ đề cao quan hệ lễ nghi giữa vua với quan trong cung đình",
      "Kêu gọi mọi người bỏ hết việc đời để lên núi tu hành tìm thanh tịnh"
    ],
    "correctIndex": 1,
    "hint": "Chú ý hai cụm từ then chốt \"yên dân\" và \"trừ bạo\".",
    "explanation": "Nguyễn Trãi kế thừa tư tưởng Nho giáo nhưng nâng tầm gắn liền với lợi ích nhân dân và sự nghiệp chống giặc ngoại xâm: đánh giặc chính là để bảo vệ dân lành."
  },
  {
    "id": "L8_21_03",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Nước Đại Việt ta (Nguyễn Trãi) - Bản tuyên ngôn độc lập",
    "category": "application",
    "difficulty": "easy",
    "question": "So với bài thơ \"Nam quốc sơn hà\" (Lý Thường Kiệt), \"Nước Đại Việt ta\" đã bổ sung và mở rộng thêm những yếu tố nào để khẳng định chủ quyền dân tộc?",
    "options": [
      "Diện tích biển đảo cụ thể theo đơn vị hải lí quốc tế hiện đại",
      "Nền văn hiến lâu đời, phong tục tập quán riêng và lịch sử dựng nước, giữ nước hào hùng riêng",
      "Sự giống nhau hoàn toàn về ngôn ngữ và phong tục với phương Bắc",
      "Danh sách các cảng hàng không và tuyến đường sắt xuyên quốc gia"
    ],
    "correctIndex": 1,
    "hint": "\"Nam quốc sơn hà\" nêu lãnh thổ và chủ quyền (sông núi, vua Nam); Nguyễn Trãi bổ sung văn hiến, phong tục, lịch sử, hào kiệt.",
    "explanation": "Với ý thức dân tộc trưởng thành vượt bậc ở thế kỉ XV, Nguyễn Trãi đưa ra một định nghĩa hoàn chỉnh, toàn diện bậc nhất về quốc gia độc lập trong lịch sử trung đại."
  },
  {
    "id": "L8_21_04",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Nước Đại Việt ta (Nguyễn Trãi) - Bản tuyên ngôn độc lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Hai câu \"Từ Triệu, Đinh, Lý, Trần bao đời gây nền độc lập / Cùng Hán, Đường, Tống, Nguyên mỗi bên xưng đế một phương\" nhấn mạnh điều gì?",
    "options": [
      "Các triều đại phương Bắc có nền văn hóa cao quý hơn hẳn Đại Việt",
      "Đại Việt luôn phải xin phép các triều đại phương Bắc trước khi lập vua mới",
      "Lịch sử lâu dài và vị thế ngang hàng, bình đẳng của nước Đại Việt với các triều đại phong kiến phương Bắc",
      "Nước Đại Việt mới được thành lập cách năm 1428 đúng một thập kỉ"
    ],
    "correctIndex": 2,
    "hint": "Chú ý cách dùng từ \"xưng đế\" (chứ không phải \"xưng vương\" thần phục) và cấu trúc song hành \"Cùng... mỗi bên... một phương\".",
    "explanation": "Phép đối biền ngẫu ngang bằng khẳng định đanh thép: Đại Việt là một đế quốc độc lập có truyền thống lịch sử sánh ngang với phương Bắc."
  },
  {
    "id": "L8_21_05",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Nước Đại Việt ta (Nguyễn Trãi) - Bản tuyên ngôn độc lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Việc Nguyễn Trãi sử dụng các từ ngữ mang tính khẳng định hiển nhiên như \"từng nghe\", \"như... vốn xưng\", \"đã lâu\", \"đã chia\", \"cũng khác\" có tác dụng lập luận gì?",
    "options": [
      "Biến văn bản chính luận thành một bài thơ trữ tình buồn man mác",
      "Tỏ ra nghi ngờ, chưa chắc chắn về ranh giới thực tế của đất nước",
      "Tạo giọng điệu tự nhiên, đĩnh đạc, khẳng định độc lập của Đại Việt là chân lí khách quan, lâu đời không ai có thể chối cãi",
      "Khiến câu văn trở nên vòng vo, khó hiểu đối với người đọc"
    ],
    "correctIndex": 2,
    "hint": "Chú ý sắc thái chắc nịch của \"đã lâu\", \"đã chia\", \"vốn xưng\".",
    "explanation": "Những từ ngữ mang tính sự thật hiển nhiên biến chủ quyền Đại Việt thành quy luật tự nhiên – lịch sử vững bền, khiến mọi mưu đồ xâm lược đều thành phi nghĩa."
  },
  {
    "id": "L8_21_06",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Nước Đại Việt ta (Nguyễn Trãi) - Bản tuyên ngôn độc lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Thể \"Cáo\" (trong \"Bình Ngô đại cáo\") khác thể \"Chiếu\" và \"Hịch\" ở đặc điểm chính nào?",
    "options": [
      "Cáo là thể thơ ngắn chỉ gồm 4 câu 5 chữ dùng để ngâm vịnh cảnh thu",
      "Cáo là văn bản mật tuyệt đối không bao giờ được công bố cho nhân dân biết",
      "Cáo thường dùng để trình bày một chủ trương lớn hoặc tuyên bố long trọng kết quả một sự nghiệp vĩ đại (như chiến thắng giặc Minh)",
      "Cáo chỉ được viết bằng văn xuôi đời thường để gửi thư thăm hỏi bạn bè"
    ],
    "correctIndex": 2,
    "hint": "Nhớ \"Bình Ngô đại cáo\" = tuyên bố trọng đại về việc dẹp yên giặc Ngô (giặc Minh).",
    "explanation": "Thể cáo mang tầm vóc sử thi trang nghiêm, hào hùng, tổng kết chiến công lớn trước toàn thể dân tộc và thiên hạ."
  },
  {
    "id": "L8_21_07",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Nước Đại Việt ta (Nguyễn Trãi) - Bản tuyên ngôn độc lập",
    "category": "application",
    "difficulty": "medium",
    "question": "Ở bốn câu cuối đoạn trích, Nguyễn Trãi dẫn ra thất bại của Lưu Cung, Triệu Tiết, Toa Đô, Ô Mã nhằm chứng minh chân lí gì?",
    "options": [
      "Quân đội nhà Trần và nhà Lý từng phải nhờ đến viện binh của nước khác",
      "Mọi kẻ xâm lược tham lam, đi ngược lại nhân nghĩa và chủ quyền Đại Việt đều tất yếu phải chuốc lấy thất bại thảm hại",
      "Lịch sử chiến tranh luôn phụ thuộc hoàn toàn vào sự may rủi của thời tiết",
      "Các tướng giặc phương Bắc đều là những người yêu chuộng hòa bình"
    ],
    "correctIndex": 1,
    "hint": "Chú ý cụm từ \"Lưu Cung tham công nên thất bại / Triệu Tiết thích lớn phải tiêu vong\".",
    "explanation": "Bằng chứng lịch sử không thể chối cãi khẳng định quy luật chính nghĩa thắng phi nghĩa — vừa nâng cao niềm tự hào dân tộc, vừa răn đe mọi kẻ thù xâm lược."
  },
  {
    "id": "L8_21_08",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Nước Đại Việt ta (Nguyễn Trãi) - Bản tuyên ngôn độc lập",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận xét nào đúng nhất về sự kết nối giữa \"nhân nghĩa\" ở hai câu đầu và \"chân lí chủ quyền\" ở tám câu giữa của \"Nước Đại Việt ta\"?",
    "options": [
      "Từ nguyên lí phổ quát (nhân nghĩa = yên dân, trừ bạo) soi chiếu xuống thực tế đất nước (Đại Việt có chủ quyền rõ ràng) để khẳng định giặc Minh là phi nghĩa",
      "Hai phần hoàn toàn tách rời, không có bất kì mối liên hệ logic nào với nhau",
      "Phần nhân nghĩa chỉ nói về tình bạn cá nhân giữa Nguyễn Trãi và Lê Lợi",
      "Phần chủ quyền nhằm phủ nhận hoàn toàn vai trò của tư tưởng nhân nghĩa ở đầu bài"
    ],
    "correctIndex": 0,
    "hint": "Theo dõi sợi dây logic: Nhân nghĩa -> Độc lập dân tộc -> Kẻ xâm phạm độc lập là bạo ngược, tất bại.",
    "explanation": "Lập luận đi theo quy nạp – diễn dịch chặt chẽ đến mức hoàn hảo: nhân nghĩa là gốc, độc lập dân tộc là chân lí hiển nhiên, do đó chiến tranh chống Minh là hoàn toàn chính nghĩa."
  },
  {
    "id": "L8_21_09",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Nước Đại Việt ta (Nguyễn Trãi) - Bản tuyên ngôn độc lập",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao \"Nước Đại Việt ta\" được đánh giá là \"bản tuyên ngôn độc lập thứ hai\" đầy sức nặng của dân tộc Việt Nam?",
    "options": [
      "Vì đây là tác phẩm đầu tiên trong lịch sử Việt Nam nhắc tới tên dòng sông Bạch Đằng",
      "Vì tác phẩm được in thành sách giáo khoa cho học sinh tiểu học ngay năm 1428",
      "Vì nó khẳng định toàn diện chủ quyền trên mọi phương diện (lãnh thổ, văn hiến, phong tục, lịch sử, nhân tài) với tầm vóc tư tưởng sâu sắc",
      "Vì văn bản này được viết bằng tiếng Anh để gửi đến các nước châu Âu"
    ],
    "correctIndex": 2,
    "hint": "Đặt nối tiếp mạch tuyên ngôn độc lập: \"Nam quốc sơn hà\" (TK XI) -> \"Nước Đại Việt ta\" (TK XV) -> \"Tuyên ngôn Độc lập\" (1945).",
    "explanation": "Văn bản kết tinh ý thức dân tộc sâu sắc nhất thời trung đại, khẳng định sức mạnh của chính nghĩa và phẩm giá trường tồn của nước Đại Việt."
  },
  {
    "id": "L8_21_10",
    "week": 21,
    "semester": 2,
    "stage": 3,
    "topic": "Nước Đại Việt ta (Nguyễn Trãi) - Bản tuyên ngôn độc lập",
    "category": "theory",
    "difficulty": "hard",
    "question": "Vì sao câu văn \"Tuy mạnh yếu từng lúc khác nhau / Song hào kiệt đời nào cũng có\" lại mang âm hưởng tự hào sâu sắc?",
    "options": [
      "Vì nó khẳng định sức sống nội sinh bất diệt của dân tộc: dù hoàn cảnh thăng trầm, đất Việt luôn sinh ra những anh hùng cứu nước",
      "Vì nó khuyên thế hệ sau không cần rèn luyện tài năng nữa",
      "Vì nó thừa nhận nước ta mãi mãi yếu thế hơn các quốc gia khác trên thế giới",
      "Vì nó cho rằng sức mạnh của đất nước chỉ dựa vào duy nhất một vị vua giàu có"
    ],
    "correctIndex": 0,
    "hint": "Chú ý quan hệ nhượng bộ – tăng tiến \"Tuy... Song...\".",
    "explanation": "Đất nước có thể trải qua lúc thịnh lúc suy, nhưng lòng yêu nước và tài trí anh hùng dân tộc là mạch nguồn không bao giờ cạn."
  },
  {
    "id": "L8_22_01",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn luận về phép học (Nguyễn Thiếp) - Quan niệm học đúng đắn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Văn bản \"Bàn luận về phép học\" (Luận học pháp) do La Sơn phu tử Nguyễn Thiếp viết dâng lên vị vua nào năm 1791?",
    "options": [
      "Vua Quang Trung (Nguyễn Huệ)",
      "Vua Lý Công Uẩn",
      "Vua Trần Nhân Tông",
      "Vua Lê Lợi"
    ],
    "correctIndex": 0,
    "hint": "Nhớ vị hoàng đế áo vải anh hùng rất trọng hiền tài, năm lần bảy lượt mời Nguyễn Thiếp ra giúp nước.",
    "explanation": "Năm 1791, Nguyễn Thiếp dâng bài tấu lên vua Quang Trung để bàn về việc chấn hưng giáo dục, xây dựng nền học vấn thực chất cho đất nước."
  },
  {
    "id": "L8_22_02",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn luận về phép học (Nguyễn Thiếp) - Quan niệm học đúng đắn",
    "category": "theory",
    "difficulty": "easy",
    "question": "Thể loại của văn bản \"Bàn luận về phép học\" là gì?",
    "options": [
      "Thể Chiếu (nhà vua ban lệnh xuống cho thần dân)",
      "Thể Hịch (tướng lĩnh kêu gọi binh sĩ ra trận)",
      "Thể Cáo (tuyên bố chiến thắng trước thiên hạ)",
      "Thể Tấu (bề tôi dâng ý kiến, kiến nghị lên nhà vua)"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt chiều giao tiếp: vua -> dân (Chiếu), tướng -> lính (Hịch), bề tôi -> vua (Tấu).",
    "explanation": "Bài tấu là văn bản chính luận gửi lên hoàng đế nhằm trình bày suy nghĩ, kế sách thiết thực vì lợi ích chung của quốc gia."
  },
  {
    "id": "L8_22_03",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn luận về phép học (Nguyễn Thiếp) - Quan niệm học đúng đắn",
    "category": "application",
    "difficulty": "easy",
    "question": "Câu châm ngôn mở đầu \"Ngọc không mài không thành đồ vật; người không học không biết rõ đạo\" sử dụng phép tu từ nào để khẳng định mục đích việc học?",
    "options": [
      "Nói quá cường điệu để gây sự sợ hãi",
      "So sánh tương đồng kết hợp phép đối cân xứng",
      "Nhân hóa đồ vật để thể hiện nỗi buồn cô đơn",
      "Chơi chữ đồng âm kết hợp tiếng cười châm biếm"
    ],
    "correctIndex": 1,
    "hint": "Đặt vế \"Ngọc không mài\" sóng đôi với vế \"người không học\".",
    "explanation": "Hình ảnh ngọc quý cần mài giũa mới sáng bóng giúp khẳng định một cách dễ hiểu, thuyết phục rằng học tập là con đường rèn luyện nhân cách không thể thiếu."
  },
  {
    "id": "L8_22_04",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn luận về phép học (Nguyễn Thiếp) - Quan niệm học đúng đắn",
    "category": "application",
    "difficulty": "medium",
    "question": "Theo Nguyễn Thiếp, \"đạo\" mà người đi học cần tìm hiểu thực chất là gì?",
    "options": [
      "Thuật luyện đan trường sinh bất lão ở chốn rừng sâu",
      "Mẹo học thuộc lòng nhanh nhất để thắng cuộc thi đố chữ",
      "Bí quyết làm giàu nhanh chóng bằng việc buôn bán vàng bạc",
      "Lẽ đối xử hằng ngày giữa mọi người (tam cương, ngũ thường — cách làm người đúng đắn)"
    ],
    "correctIndex": 3,
    "hint": "Chú ý lời giải thích rất giản dị, thiết thực của ông: \"Đạo là lẽ đối xử hằng ngày giữa mọi người\".",
    "explanation": "Nguyễn Thiếp không nói đến triết lí xa vời; mục đích chân chính của việc học theo ông là học để làm người tử tế, biết sống có đạo lí và hữu ích cho đời."
  },
  {
    "id": "L8_22_05",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn luận về phép học (Nguyễn Thiếp) - Quan niệm học đúng đắn",
    "category": "application",
    "difficulty": "medium",
    "question": "Lối học lệch lạc nào bị Nguyễn Thiếp thẳng thắn phê phán vì gây hại cho nước nhà?",
    "options": [
      "Lối học tuần tự từ thấp đến cao, nắm vững kiến thức cơ bản trước",
      "Lối học mở rộng các trường lớp ở khắp các huyện xã vùng sâu",
      "Lối học kết hợp chặt chẽ giữa lí thuyết với thực hành ngoài đời sống",
      "Lối học chuộng hình thức, cầu danh lợi (chỉ lo học tủ, nói sáo rỗng để thi đỗ làm quan mà không biết làm việc thật)"
    ],
    "correctIndex": 3,
    "hint": "Nhớ cụm từ phê phán \"chuộng hình thức, hòng cầu danh lợi\" và hậu quả \"chúa tầm thường, thần nịnh hót\".",
    "explanation": "Học chỉ để lấy bằng cấp hay địa vị mà thiếu thực chất sẽ tạo ra tầng lớp quan lại bất tài, làm suy yếu triều chính và khổ dân."
  },
  {
    "id": "L8_22_06",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn luận về phép học (Nguyễn Thiếp) - Quan niệm học đúng đắn",
    "category": "application",
    "difficulty": "medium",
    "question": "Theo \"Bàn luận về phép học\", phương pháp học tập chân chính cần tuân theo nguyên tắc nào?",
    "options": [
      "Tuần tự từ thấp đến cao, học rộng rồi tóm tắt cốt yếu, biết suy nghĩ sâu và học đi đôi với hành",
      "Học càng nhiều càng tốt một cách lan man không cần hệ thống hóa trọng tâm",
      "Chỉ cần nghe chép lời thầy giảng chứ không bao giờ cần suy ngẫm hay thực hành",
      "Bỏ qua kiến thức cơ bản để đọc ngay các sách cao siêu nhất"
    ],
    "correctIndex": 0,
    "hint": "Nhớ ba ý cốt lõi: \"tuần tự tiến lên\", \"học rộng rồi tóm lược cho gọn\", \"theo điều học mà làm\".",
    "explanation": "Quan điểm giáo dục của Nguyễn Thiếp mang giá trị hiện đại vượt thời đại: học sâu, hiểu bản chất và gắn liền kiến thức với hành động thực tiễn."
  },
  {
    "id": "L8_22_07",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn luận về phép học (Nguyễn Thiếp) - Quan niệm học đúng đắn",
    "category": "application",
    "difficulty": "medium",
    "question": "Về mặt tổ chức giáo dục quốc gia, Nguyễn Thiếp đã đề xuất chính sách gì với vua Quang Trung?",
    "options": [
      "Xóa bỏ hoàn toàn các kì thi tuyển nhân tài để ai thích làm quan thì tự nhận chức",
      "Chỉ cho phép con cái dòng dõi quý tộc được phép đi học đọc chữ",
      "Đóng cửa tất cả các trường học ở nông thôn, chỉ giữ lại duy nhất một trường ở kinh thành",
      "Mở rộng việc dạy học rộng khắp tới phủ, huyện, xã, đồng thời khuyến khích mở trường tư và quy định phép thi tuyển chọn nghiêm minh"
    ],
    "correctIndex": 3,
    "hint": "Nghĩ đến tinh thần \"mở rộng giáo dục cho nhân dân khắp nơi\" của thời Tây Sơn.",
    "explanation": "Chính sách mở mang trường lớp gắn liền với siết chặt chất lượng thi cử giúp phát hiện, bồi dưỡng nhân tài thực thụ trên toàn quốc."
  },
  {
    "id": "L8_22_08",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn luận về phép học (Nguyễn Thiếp) - Quan niệm học đúng đắn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Mối quan hệ chặt chẽ giữa \"dựng nước\" và \"chấn hưng việc học\" được Nguyễn Thiếp khẳng định qua câu kết luận nào?",
    "options": [
      "Nếu ai cũng đi học thì sẽ không còn người lo cày cấy trồng lúa",
      "Chỉ cần quân đội đông mạnh là đất nước tự nhiên giàu có mà không cần giáo dục",
      "Việc học chỉ là thú vui nhàn rỗi không liên quan gì tới sự tồn vong của đất nước",
      "Đạo học thành thì người tốt nhiều; người tốt nhiều thì triều đình ngay ngắn mà thiên hạ thịnh trị"
    ],
    "correctIndex": 3,
    "hint": "Theo dõi chuỗi nhân quả cuối bài: Đạo học thành -> Người tốt nhiều -> Triều đình ngay ngắn -> Thiên hạ thịnh trị.",
    "explanation": "Lập luận nhân – quả logic, mạch lạc khẳng định giáo dục chân chính chính là nền móng bền vững nhất để quốc gia phồn vinh."
  },
  {
    "id": "L8_22_09",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn luận về phép học (Nguyễn Thiếp) - Quan niệm học đúng đắn",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Quan niệm \"theo điều học mà làm\" (học đi đôi với hành) của Nguyễn Thiếp gợi liên hệ trực tiếp đến bài học nào cho học sinh ngày nay?",
    "options": [
      "Sao chép sẵn bài mẫu trên mạng để hoàn thành nhanh bài tập về nhà",
      "Chỉ cần làm việc chân tay chứ không cần đọc sách hay học lí thuyết ở trường",
      "Không học vẹt đối phó lấy điểm số, mà phải hiểu sâu kiến thức và vận dụng sáng tạo vào giải quyết vấn đề thực tiễn",
      "Chỉ tập trung học duy nhất một môn mình thích rồi bỏ hết các môn còn lại"
    ],
    "correctIndex": 2,
    "hint": "Gắn bài học thế kỉ XVIII với tinh thần đổi mới giáo dục thế kỉ XXI.",
    "explanation": "Tư tưởng tiến bộ của Nguyễn Thiếp vẫn nguyên giá trị thời sự: học để biết, học để làm, học để chung sống và khẳng định bản thân."
  },
  {
    "id": "L8_22_10",
    "week": 22,
    "semester": 2,
    "stage": 3,
    "topic": "Bàn luận về phép học (Nguyễn Thiếp) - Quan niệm học đúng đắn",
    "category": "theory",
    "difficulty": "hard",
    "question": "Phong cách nghị luận của Nguyễn Thiếp trong \"Bàn luận về phép học\" có nét nổi bật nào khác với giọng điệu bi tráng của \"Hịch tướng sĩ\"?",
    "options": [
      "Mỉa mai, trào phúng sâu cay để châm biếm thói lố bịch của nhà vua",
      "Trữ tình sướt mướt, xen lẫn nhiều câu hỏi than thở buồn bã",
      "Khiêm tốn, chân thành, điềm đạm, lí lẽ sáng rõ, khúc chiết theo mạch phân tích – đề xuất thuyết phục",
      "Hùng hổ, đanh thép, dùng nhiều hình ảnh căm thù sôi sục để thúc giục đánh giặc"
    ],
    "correctIndex": 2,
    "hint": "Nghĩ đến vị thế người viết (kẻ sĩ hiền tài dâng kế sách giáo dục cho bậc minh quân).",
    "explanation": "Lời văn điềm tĩnh, mạch lạc và chân tình của Nguyễn Thiếp thể hiện đúng cốt cách nhà giáo, nhà tư tưởng sâu sắc."
  },
  {
    "id": "L8_23_01",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại - Lập luận, dẫn chứng & nghệ thuật hùng biện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bốn thể văn nghị luận trung đại tiêu biểu đã học ở Chặng 3 gồm những thể loại nào?",
    "options": [
      "Chiếu, Hịch, Cáo, Tấu",
      "Truyền thuyết, Cổ tích, Ngụ ngôn, Truyện cười",
      "Lục bát, Song thất lục bát, Đường luật, Tự do",
      "Truyện ngắn, Tiểu thuyết, Hồi kí, Hài kịch"
    ],
    "correctIndex": 0,
    "hint": "Liên hệ 4 văn bản: Chiếu dời đô, Hịch tướng sĩ, Bình Ngô đại cáo, Bàn luận về phép học.",
    "explanation": "Chiếu – Hịch – Cáo – Tấu là bốn trụ cột của văn chính luận trung đại Việt Nam, đều nhằm bàn bạc và giải quyết những trọng sự của quốc gia dân tộc."
  },
  {
    "id": "L8_23_02",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại - Lập luận, dẫn chứng & nghệ thuật hùng biện",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mục đích chung của cả bốn tác phẩm \"Chiếu dời đô\", \"Hịch tướng sĩ\", \"Nước Đại Việt ta\" và \"Bàn luận về phép học\" là gì?",
    "options": [
      "Phê phán thói học đòi quý tộc của tầng lớp thương nhân giàu có mới nổi",
      "Kể lại chuyện tình yêu lãng mạn cá nhân giữa các bậc quý tộc phong kiến",
      "Ghi chép mẹo chữa bệnh dân gian lưu truyền ở làng quê Bắc Bộ",
      "Bàn về những vấn đề trọng đại của đất nước (dời đô, chống giặc, khẳng định độc lập, chấn hưng giáo dục) vì lợi ích dân tộc"
    ],
    "correctIndex": 3,
    "hint": "Tìm mẫu số chung về tầm vóc đề tài của bốn kiệt tác trung đại.",
    "explanation": "Tất cả đều thấm nhuần tinh thần yêu nước, lấy dân làm gốc và khát vọng xây dựng một đất nước độc lập, cường thịnh, văn hiến."
  },
  {
    "id": "L8_23_03",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại - Lập luận, dẫn chứng & nghệ thuật hùng biện",
    "category": "application",
    "difficulty": "easy",
    "question": "Cặp tác giả – thể loại nào sau đây được ghép ĐÚNG?",
    "options": [
      "Nguyễn Trãi - Hịch; Trần Quốc Tuấn - Tấu; Nguyễn Thiếp - Cáo; Lý Công Uẩn - Thơ",
      "Lý Công Uẩn - Hịch; Trần Quốc Tuấn - Cáo; Nguyễn Trãi - Chiếu; Nguyễn Thiếp - Truyện",
      "Nguyễn Thiếp - Chiếu; Lý Công Uẩn - Tấu; Trần Quốc Tuấn - Cáo; Nguyễn Trãi - Hịch",
      "Lý Công Uẩn - Chiếu; Trần Quốc Tuấn - Hịch; Nguyễn Trãi - Cáo; Nguyễn Thiếp - Tấu"
    ],
    "correctIndex": 3,
    "hint": "Soát kĩ tên tác phẩm gắn liền với từng nhân vật lịch sử.",
    "explanation": "Bốn danh nhân lịch sử gắn chặt với bốn thể văn bất hủ của dân tộc Đại Việt qua các thế kỉ XI, XIII, XV và XVIII."
  },
  {
    "id": "L8_23_04",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại - Lập luận, dẫn chứng & nghệ thuật hùng biện",
    "category": "application",
    "difficulty": "medium",
    "question": "Đặc điểm nghệ thuật \"văn biền ngẫu\" phổ biến trong Chiếu, Hịch, Cáo là gì?",
    "options": [
      "Chèn thêm nhiều lời chỉ dẫn sân khấu in nghiêng trong ngoặc đơn",
      "Sử dụng từng cặp câu sóng đôi cân xứng về số chữ, ý nghĩa, từ loại và thanh điệu tạo âm hưởng nhịp nhàng, trang trọng",
      "Hoàn toàn sử dụng vần chân liên tiếp giống hệt như bài vè bốn chữ",
      "Viết câu văn càng ngắn cụt càng tốt, tuyệt đối không dùng dấu phẩy"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ: \"Việc nhân nghĩa cốt ở yên dân / Quân điếu phạt trước lo trừ bạo\" hay \"Đất rộng mà bằng / Thế rồng cuộn hổ ngồi\".",
    "explanation": "Văn biền ngẫu tạo độ ngân vang hùng hồn, giúp các luận điểm trở nên đanh thép, dễ nhớ và in sâu vào tâm trí người nghe."
  },
  {
    "id": "L8_23_05",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại - Lập luận, dẫn chứng & nghệ thuật hùng biện",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao các văn bản nghị luận trung đại thường trích dẫn rất nhiều điển tích và tấm gương lịch sử cổ xưa?",
    "options": [
      "Để tăng tính thuyết phục khách quan, mượn bài học tiền nhân soi sáng vấn đề hiện tại của đất nước",
      "Vì tác giả không có ý tưởng mới nên đành phải chép lại sách cũ",
      "Để làm rối trí đối phương không hiểu nổi mục đích chính của bài viết",
      "Vì luật triều đình cấm không cho nhắc tới sự việc đang xảy ra"
    ],
    "correctIndex": 0,
    "hint": "Nhớ cách Lý Công Uẩn dẫn nhà Thương/Chu, Trần Quốc Tuấn dẫn Kỉ Tín/Do Vu, Nguyễn Trãi dẫn Lưu Cung/Ô Mã.",
    "explanation": "Trong tư duy trung đại, lịch sử là tấm gương chuẩn mực; dùng dẫn chứng sử sách giúp lập luận mang sức nặng truyền thống và quy luật tất yếu."
  },
  {
    "id": "L8_23_06",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại - Lập luận, dẫn chứng & nghệ thuật hùng biện",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong các câu văn sau, câu nào là câu hỏi tu từ nhằm khơi gợi sự đồng thuận hoặc thúc giục hành động?",
    "options": [
      "\"Thế mà các ngươi nhìn chủ nhục mà không biết lo, thấy nước nhục mà không biết thẹn... có thể nào không đau xót hay sao?\"",
      "\"Việc học phải bắt đầu từ những điều cơ bản nhất rồi mới tiến dần lên cao.\"",
      "\"Năm 1010, vua Lý Công Uẩn quyết định dời đô từ Hoa Lư ra thành Đại La.\"",
      "\"Thành Đại La ở nơi trung tâm trời đất, có địa thế rồng cuộn hổ ngồi.\""
    ],
    "correctIndex": 0,
    "hint": "Tìm câu mang hình thức nghi vấn nhưng không nhằm hỏi thông tin mà nhấn mạnh cảm xúc mạnh mẽ.",
    "explanation": "Câu hỏi tu từ trong văn chính luận trung đại là mũi nhọn hùng biện đánh thẳng vào lương tri, lòng tự trọng và tinh thần trách nhiệm của người nghe."
  },
  {
    "id": "L8_23_07",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại - Lập luận, dẫn chứng & nghệ thuật hùng biện",
    "category": "application",
    "difficulty": "medium",
    "question": "Vai trò của \"chủ thể phát ngôn\" ảnh hưởng thế nào đến giọng điệu của Chiếu, Hịch, Cáo, Tấu?",
    "options": [
      "Tấu của bề tôi luôn ra lệnh áp đặt cho nhà vua phải tuân theo ngay lập tức",
      "Vua ban Chiếu thì uy nghiêm mà ân cần; tướng viết Hịch thì sục sôi khích lệ; bề tôi dâng Tấu thì khiêm nhường mà thẳng thắn",
      "Hịch của tướng lĩnh luôn viết với giọng sợ sệt, van xin kẻ địch tha thứ",
      "Cả bốn thể văn đều có cùng một giọng điệu bông đùa giống hệt nhau"
    ],
    "correctIndex": 1,
    "hint": "Chú ý mối quan hệ giao tiếp xã hội giữa người viết và người tiếp nhận.",
    "explanation": "Ngôn ngữ văn bản luôn tuân theo lễ nghi và vị thế xã hội thời trung đại, làm nên sắc thái giọng điệu độc đáo của từng thể văn."
  },
  {
    "id": "L8_23_08",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại - Lập luận, dẫn chứng & nghệ thuật hùng biện",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Phẩm chất chung nổi bật nhất của nghệ thuật hùng biện trong \"Chiếu dời đô\", \"Hịch tướng sĩ\" và \"Nước Đại Việt ta\" là gì?",
    "options": [
      "Chỉ viết ngắn gọn khoảng hai dòng để đọc xong trong vài giây",
      "Kết hợp hài hòa giữa tính logic chặt chẽ của lí trí với sức lay động mãnh liệt của tình cảm yêu nước",
      "Tránh né hoàn toàn việc bộc lộ thái độ cá nhân trước các vấn đề lớn",
      "Chỉ sử dụng lời chửi mắng nặng nề mà thiếu đi hệ thống luận điểm rõ ràng"
    ],
    "correctIndex": 1,
    "hint": "Nghĩ về sự song hành giữa \"lí\" (luận điểm, dẫn chứng) và \"tình\" (cảm xúc chân thành).",
    "explanation": "Chính sự hòa quyện giữa lí sắc và tình sâu khiến các áng thiên cổ hùng văn ấy vượt qua thời gian, vẫn làm rưng rưng trái tim người Việt sau bao thế kỉ."
  },
  {
    "id": "L8_23_09",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại - Lập luận, dẫn chứng & nghệ thuật hùng biện",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi chuyển sang đọc hiểu một văn bản nghị luận trung đại, kĩ năng nào giúp em KHÔNG bị nhầm lẫn bởi lớp từ Hán Việt cổ?",
    "options": [
      "Dịch từng chữ theo âm tiếng Việt hiện đại một cách máy móc bất kể ngữ cảnh",
      "Đọc kĩ phần chú thích, đoán nghĩa từ qua yếu tố gốc Hán quen thuộc và đặt từ vào mạch lập luận toàn đoạn",
      "Bỏ qua hoàn toàn mọi câu có chứa từ Hán Việt khi làm bài",
      "Chỉ đọc duy nhất nhan đề văn bản rồi tự suy diễn toàn bộ luận điểm"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ: \"thiên đô\" = dời đô, \"bình Ngô\" = dẹp yên giặc Ngô, \"cường địch\" = giặc mạnh.",
    "explanation": "Tích lũy các yếu tố Hán Việt cơ bản kết hợp đọc chú giải và phân tích ngữ cảnh là chìa khóa giải mã chính xác văn học cổ."
  },
  {
    "id": "L8_23_10",
    "week": 23,
    "semester": 2,
    "stage": 3,
    "topic": "Văn nghị luận trung đại - Lập luận, dẫn chứng & nghệ thuật hùng biện",
    "category": "theory",
    "difficulty": "hard",
    "question": "Trong các biện pháp tu từ sau, biện pháp nào ít đặc trưng nhất đối với văn nghị luận trung đại (Chiếu, Hịch, Cáo)?",
    "options": [
      "Dẫn chứng lịch sử và phép liệt kê tăng tiến",
      "Chơi chữ bông đùa nhằm tạo tiếng cười giải trí nhẹ nhàng",
      "Phép đối biền ngẫu cân xứng giữa các vế câu",
      "Câu hỏi tu từ mang sắc thái khẳng định và lay động"
    ],
    "correctIndex": 1,
    "hint": "Chú ý sự tương thích giữa tính trang nghiêm hùng hồn của văn chính luận với từng thủ pháp.",
    "explanation": "Văn nghị luận trung đại hướng tới sự uy nghiêm, hùng hồn và sức thuyết phục chính nghĩa nên ưu tiên biền ngẫu, tương phản, liệt kê và câu hỏi tu từ chứ không dùng lối bông đùa giải trí."
  },
  {
    "id": "L8_24_01",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Lẽ sống, đạo lí & trách nhiệm công dân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong một văn bản nghị luận xã hội, \"luận đề\" là gì?",
    "options": [
      "Vấn đề chính, bao quát nhất mà toàn bộ bài viết tập trung bàn luận và làm sáng tỏ",
      "Danh sách tên các nhà xuất bản sách tham khảo ở trang cuối",
      "Một ví dụ nhỏ kể về chuyến đi du lịch cuối tuần của người viết",
      "Số lượng đoạn văn có mặt trong bài kiểm tra học kì"
    ],
    "correctIndex": 0,
    "hint": "Phân biệt luận đề (vấn đề trung tâm cả bài) với luận điểm (từng ý lớn triển khai luận đề).",
    "explanation": "Luận đề giống như \"trục xương sống\" định hướng toàn bộ nội dung nghị luận (ví dụ: vai trò của lòng trung thực, ý nghĩa của tinh thần tự học...)."
  },
  {
    "id": "L8_24_02",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Lẽ sống, đạo lí & trách nhiệm công dân",
    "category": "theory",
    "difficulty": "easy",
    "question": "Hai yếu tố không thể thiếu đi liền với nhau để chứng minh cho mỗi luận điểm trong bài nghị luận xã hội là gì?",
    "options": [
      "Vần bằng – vần trắc và phép đối chỉnh theo luật thơ Đường",
      "Những câu chuyện hoàn toàn bịa đặt hoang đường không có thật",
      "Hình ảnh minh họa màu sắc và lời chỉ dẫn sân khấu in nghiêng",
      "Lí lẽ (lập luận giải thích \"tại sao\") và bằng chứng (dẫn chứng thực tế cụ thể)"
    ],
    "correctIndex": 3,
    "hint": "Muốn người đọc tin một ý kiến, ta cần giải thích hợp lí và đưa ví dụ xác thực.",
    "explanation": "Lí lẽ giúp làm rõ bản chất vấn đề, còn bằng chứng xác thực từ đời sống, lịch sử giúp lời bàn có sức nặng và độ tin cậy cao."
  },
  {
    "id": "L8_24_03",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Lẽ sống, đạo lí & trách nhiệm công dân",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi bàn về đạo lí \"Lòng biết ơn\", dẫn chứng nào sau đây phù hợp và thuyết phục nhất?",
    "options": [
      "Giá bán một chiếc điện thoại thông minh mới ra mắt trên thị trường",
      "Cách gấp một chiếc máy bay giấy bằng tờ giấy ô li học sinh",
      "Truyền thống ngày Nhà giáo Việt Nam 20/11, ngày Thương binh – Liệt sĩ 27/7 và những hành động tri ân ông bà, cha mẹ hằng ngày",
      "Tốc độ bay của một loài chim di cư vào mùa đông giá lạnh"
    ],
    "correctIndex": 2,
    "hint": "Chọn bằng chứng gắn trực tiếp, tiêu biểu với chủ đề lòng biết ơn.",
    "explanation": "Bằng chứng tốt phải xác thực, phổ biến, giàu ý nghĩa nhân văn và liên kết trực tiếp với luận điểm đang chứng minh."
  },
  {
    "id": "L8_24_04",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Lẽ sống, đạo lí & trách nhiệm công dân",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong bài nghị luận xã hội, bước \"phản đề\" (bàn luận mở rộng, phê phán mặt trái) có tác dụng gì?",
    "options": [
      "Thay thế hoàn toàn cho phần Kết bài của toàn bộ bài văn",
      "Giúp kéo dài bài viết cho đủ số trang bằng cách kể chuyện ngoài lề",
      "Phủ nhận sạch trơn tất cả những điều đúng đắn mình vừa viết ở đoạn trên",
      "Làm cho góc nhìn của người viết toàn diện, sâu sắc, khách quan và bác bỏ những quan niệm, hành vi lệch lạc"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: ca ngợi đức tính khiêm tốn đồng thời phê phán thói kiêu ngạo, tự ti quá mức.",
    "explanation": "Phản đề giúp lập luận chặt chẽ, tránh cái nhìn phiến diện một chiều và nâng cao sức thuyết phục của quan điểm chính."
  },
  {
    "id": "L8_24_05",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Lẽ sống, đạo lí & trách nhiệm công dân",
    "category": "application",
    "difficulty": "medium",
    "question": "Đề bài: \"Trách nhiệm của học sinh trong việc giữ gìn môi trường xanh – sạch – đẹp\". Ý nào dưới đây là một LUẬN ĐIỂM đúng trọng tâm?",
    "options": [
      "Môi trường trong lành bảo vệ trực tiếp sức khỏe con người và là nền tảng cho sự phát triển bền vững của cộng đồng",
      "Mùa thu ở Hà Nội có tiết trời se lạnh rất phù hợp để đi dạo phố",
      "Trò chơi điện tử đang ngày càng phổ biến đối với học sinh trung học",
      "Bài thơ \"Thu điếu\" của Nguyễn Khuyến sử dụng rất khéo léo vần \"eo\""
    ],
    "correctIndex": 0,
    "hint": "Luận điểm phải nêu rõ ý kiến, nhận định hướng trực tiếp tới vấn đề đề bài.",
    "explanation": "Luận điểm nêu rõ vai trò cốt lõi của việc bảo vệ môi trường, từ đó làm bàn đạp cho các lí lẽ và dẫn chứng hành động thiết thực."
  },
  {
    "id": "L8_24_06",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Lẽ sống, đạo lí & trách nhiệm công dân",
    "category": "application",
    "difficulty": "medium",
    "question": "Đối với vấn đề \"Ứng xử văn minh trên không gian mạng\", hành động nào thể hiện tinh thần trách nhiệm của một công dân trẻ?",
    "options": [
      "Dùng tài khoản ẩn danh để công kích những người có ý kiến khác mình",
      "Chia sẻ ngay lập tức mọi tin giật gân chưa rõ nguồn gốc để tăng lượt thích",
      "Mặc kệ bạn bè bị tung tin giả vì cho rằng đó không phải việc của mình",
      "Kiểm chứng thông tin trước khi chia sẻ, tôn trọng người khác và không bình luận xúc phạm, bắt nạt qua mạng"
    ],
    "correctIndex": 3,
    "hint": "Xác định thái độ văn minh, tôn trọng sự thật và an toàn cộng đồng.",
    "explanation": "Không gian mạng cũng là một môi trường xã hội thật; mỗi lời nói, nút chia sẻ đều cần gắn với ý thức đạo đức và trách nhiệm công dân."
  },
  {
    "id": "L8_24_07",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Lẽ sống, đạo lí & trách nhiệm công dân",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi bàn luận về \"Ý chí vượt khó\", nếu người viết chỉ đưa dẫn chứng về các nhân vật quá xa lạ không rõ có thật hay không thì sẽ mắc hạn chế gì?",
    "options": [
      "Tạo nên tiếng cười hài hước đúng chuẩn thể loại hài kịch",
      "Giúp bài văn tự động đạt điểm tối đa phần sáng tạo",
      "Giảm độ tin cậy và sức thuyết phục của bài nghị luận",
      "Làm cho bài viết trở nên mang tính khoa học tuyệt đối"
    ],
    "correctIndex": 2,
    "hint": "Nhớ tiêu chí của bằng chứng nghị luận: xác thực, tiêu biểu, gần gũi.",
    "explanation": "Những tấm gương có thật và tiêu biểu (như Nick Vujicic, thầy Nguyễn Ngọc Ký, hay các tấm gương học sinh vượt khó trong đời thực) luôn lay động lòng người mạnh mẽ nhất."
  },
  {
    "id": "L8_24_08",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Lẽ sống, đạo lí & trách nhiệm công dân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Nhận định nào sau đây phân biệt ĐÚNG giữa \"nghị luận về một vấn đề tư tưởng, đạo lí\" và \"nghị luận về một hiện tượng đời sống\"?",
    "options": [
      "Tư tưởng, đạo lí chỉ viết bằng thơ lục bát; hiện tượng đời sống chỉ viết bằng văn xuôi",
      "Tư tưởng, đạo lí bàn về các giá trị tinh thần bền vững (lòng trung thực, tự học); hiện tượng đời sống bàn về các sự việc, thực trạng đang diễn ra (rác thải nhựa, bạo lực học đường)",
      "Tư tưởng, đạo lí không cần dẫn chứng; hiện tượng đời sống không cần lí lẽ",
      "Cả hai dạng bài hoàn toàn cấm người viết rút ra bài học nhận thức cho bản thân"
    ],
    "correctIndex": 1,
    "hint": "So sánh hai ví dụ cụ thể: \"Tinh thần đoàn kết\" và \"Thực trạng lạm dụng điện thoại ở giới trẻ\".",
    "explanation": "Nhận diện đúng dạng đề giúp ta triển khai đúng trọng tâm (hiện tượng đời sống cần làm rõ thực trạng – nguyên nhân – hậu quả – giải pháp; đạo lí cần giải thích – biểu hiện – ý nghĩa – phản đề)."
  },
  {
    "id": "L8_24_09",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Lẽ sống, đạo lí & trách nhiệm công dân",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu văn nào thể hiện cách \"liên hệ bài học nhận thức và hành động\" sâu sắc, chân thành nhất ở cuối đoạn nghị luận về tinh thần tự học?",
    "options": [
      "Tóm lại tự học là một đức tính rất tốt mà ai cũng biết từ lâu rồi.",
      "Là học sinh lớp 8, em nhận thức rằng tự học là chìa khóa mở cánh cửa tương lai; từ hôm nay em sẽ chủ động lập kế hoạch học tập và tìm hiểu thêm kiến thức ngoài sách giáo khoa.",
      "Bài học của chúng ta đến đây là kết thúc, xin cảm ơn thầy cô đã đọc.",
      "Em xin hứa từ nay sẽ luôn nghe lời người khác nhắc nhở thì mới chịu mở sách ra học."
    ],
    "correctIndex": 1,
    "hint": "Bài học tốt cần cụ thể, xuất phát từ chính vai trò học sinh và hướng tới hành động khả thi.",
    "explanation": "Liên hệ gắn với nhận thức rõ ràng và kế hoạch hành động cụ thể tạo nên dư âm chân thực, có trách nhiệm thay vì khẩu hiệu sáo rỗng."
  },
  {
    "id": "L8_24_10",
    "week": 24,
    "semester": 2,
    "stage": 3,
    "topic": "Nghị luận xã hội - Lẽ sống, đạo lí & trách nhiệm công dân",
    "category": "theory",
    "difficulty": "hard",
    "question": "Khi đọc một ý kiến trái chiều trong xã hội, thái độ lập luận chuẩn mực nhất của người viết nghị luận là gì?",
    "options": [
      "Cố tình bóp méo sự thật để chứng minh mình lúc nào cũng đúng tuyệt đối",
      "Dùng lời lẽ gay gắt, xúc phạm cá nhân người có quan điểm ngược lại",
      "Lập tức đồng ý theo số đông mà không cần tự suy nghĩ kiểm chứng",
      "Bình tĩnh lắng nghe, phân tích có lí có tình, tôn trọng sự khác biệt nhưng kiên định bảo vệ lẽ phải bằng bằng chứng thuyết phục"
    ],
    "correctIndex": 3,
    "hint": "Nhớ phẩm chất \"khách quan, nhân văn, thuyết phục bằng lí lẽ\" của văn nghị luận.",
    "explanation": "Sức mạnh của nghị luận văn minh nằm ở chiều sâu tư duy và sự tôn trọng đối thoại, chứ không phải ở giọng điệu áp đặt hay công kích."
  },
  {
    "id": "L8_25_01",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Viết bài văn nghị luận về một vấn đề đời sống",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bố cục chuẩn mực của một bài văn nghị luận về một vấn đề đời sống gồm mấy phần?",
    "options": [
      "Hai phần: Chép lại đề bài và Liệt kê năm câu tục ngữ bất kì",
      "Ba phần: Mở bài (nêu vấn đề), Thân bài (giải thích, bàn luận, bằng chứng, phản đề, giải pháp), Kết bài (khẳng định lại vấn đề và liên hệ)",
      "Một đoạn văn duy nhất không phân chia bố cục",
      "Bốn phần: Dẫn nhập – Kể chuyện ma – Miêu tả cảnh – Chào tạm biệt"
    ],
    "correctIndex": 1,
    "hint": "Nhớ cấu trúc ba phần kinh điển của bài làm văn nghị luận.",
    "explanation": "Bố cục ba phần rõ ràng giúp người đọc dễ dàng theo dõi mạch tư duy từ khâu nêu vấn đề, triển khai phân tích đến chốt lại thông điệp."
  },
  {
    "id": "L8_25_02",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Viết bài văn nghị luận về một vấn đề đời sống",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhiệm vụ chính của phần Mở bài trong bài văn nghị luận về một vấn đề đời sống là gì?",
    "options": [
      "Dẫn dắt tự nhiên, giới thiệu rõ vấn đề cần bàn luận và bước đầu nêu quan điểm của người viết",
      "Trình bày toàn bộ giải pháp khắc phục và lời kêu gọi hành động cuối cùng",
      "Kể thật chi tiết tiểu sử của tất cả các nhân vật lịch sử sẽ dẫn chứng trong bài",
      "Đặt mười câu hỏi liên tiếp mà không nói rõ bài viết bàn về chuyện gì"
    ],
    "correctIndex": 0,
    "hint": "Mở bài cần ngắn gọn, trúng đề và gợi hứng thú đọc tiếp.",
    "explanation": "Dù mở bài trực tiếp hay gián tiếp, điều bắt buộc là phải gọi tên chính xác vấn đề đời sống mà đề bài yêu cầu nghị luận."
  },
  {
    "id": "L8_25_03",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Viết bài văn nghị luận về một vấn đề đời sống",
    "category": "application",
    "difficulty": "easy",
    "question": "Khi lập dàn ý cho đề bài \"Bàn về thói quen đọc sách của giới trẻ hiện nay\", thứ tự sắp xếp các ý trong Thân bài nào là logic nhất?",
    "options": [
      "Liệt kê tên 20 cuốn tiểu thuyết mà không giải thích lí do tại sao cần đọc sách",
      "Phê phán gay gắt tất cả mọi người không đọc sách -> Chuyển sang bàn về bóng đá",
      "Giải thích ý nghĩa việc đọc sách -> Nêu thực trạng hiện nay -> Phân tích nguyên nhân, lợi ích/tác hại -> Đề xuất giải pháp khơi dậy văn hóa đọc",
      "Đề xuất giải pháp trước -> Kể một kỉ niệm đi nhà sách -> Định nghĩa từ \"sách\" ở cuối bài"
    ],
    "correctIndex": 2,
    "hint": "Theo trình tự tư duy mạch lạc: Khái niệm -> Thực trạng -> Lí giải -> Giải pháp.",
    "explanation": "Sắp xếp các luận điểm theo quan hệ nhân – quả và giải pháp giúp bài viết thuyết phục, chặt chẽ và không bị lặp ý."
  },
  {
    "id": "L8_25_04",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Viết bài văn nghị luận về một vấn đề đời sống",
    "category": "application",
    "difficulty": "medium",
    "question": "Những từ ngữ liên kết nào thường được dùng để đánh dấu trình tự các luận điểm trong Thân bài nghị luận?",
    "options": [
      "Ôi chao, trời đất ơi, chao ôi, ha ha",
      "Vì thế nên thôi, đại khái là, kiểu như là, chắc chắn vậy",
      "Trước hết, bên cạnh đó, hơn nữa, tuy nhiên, tóm lại",
      "Ngày xửa ngày xưa, bỗng nhiên, thoáng chốc, rầm rầm"
    ],
    "correctIndex": 2,
    "hint": "Chọn nhóm từ nối mang tính logic học thuật, mạch lạc.",
    "explanation": "Các phương tiện liên kết (\"trước hết\", \"thứ hai là\", \"tuy nhiên\", \"vì vậy\") giống như chiếc cầu nối giúp từng đoạn văn liên kết liền mạch thành một chỉnh thể thống nhất."
  },
  {
    "id": "L8_25_05",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Viết bài văn nghị luận về một vấn đề đời sống",
    "category": "application",
    "difficulty": "medium",
    "question": "Để tránh lỗi \"nói suông\" (thiếu thuyết phục) khi trình bày một luận điểm, người viết cần làm gì ngay sau khi nêu lí lẽ?",
    "options": [
      "Xin lỗi người đọc vì chưa có đủ thời gian suy nghĩ kĩ hơn",
      "Chèn thêm thật nhiều dấu chấm than vào cuối mỗi câu văn",
      "Lặp lại nguyên văn câu luận điểm đó thêm ba lần bằng cỡ chữ to hơn",
      "Đưa ra bằng chứng thực tế tiêu biểu và phân tích ngắn gọn mối liên hệ giữa bằng chứng với luận điểm"
    ],
    "correctIndex": 3,
    "hint": "Nhớ quy tắc \"Nêu bằng chứng xong phải biết phân tích bằng chứng\".",
    "explanation": "Một dẫn chứng tốt không nên chỉ \"liệt kê tên\" mà cần vài câu phân tích chỉ rõ nó chứng minh điều gì cho luận điểm."
  },
  {
    "id": "L8_25_06",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Viết bài văn nghị luận về một vấn đề đời sống",
    "category": "application",
    "difficulty": "medium",
    "question": "Mở bài nào dưới đây hấp dẫn và đúng yêu cầu nhất cho đề bài về \"Tình bạn đẹp trong học đường\"?",
    "options": [
      "Tình bạn là khi hai người chơi chung với nhau và cùng đi học trên một con đường.",
      "Hôm nay cô giáo ra đề bài về tình bạn nên em ngồi viết bài văn này.",
      "Trong hành trình trưởng thành của mỗi người, ngoài mái ấm gia đình, tình bạn dưới mái trường chính là món quà tinh thần ấm áp giúp ta vững vàng hơn trước mọi thử thách.",
      "Ở trường em có rất nhiều bạn, bạn Nam ngồi bàn đầu còn bạn Lan ngồi bàn cuối."
    ],
    "correctIndex": 2,
    "hint": "Tìm đoạn mở bài gián tiếp tinh tế, giàu hình ảnh và nêu rõ vấn đề nghị luận.",
    "explanation": "Mở bài hay tạo được không khí cảm xúc chân thành, nâng tầm ý nghĩa vấn đề ngay từ câu đầu tiên mà vẫn ngắn gọn, đúng trọng tâm."
  },
  {
    "id": "L8_25_07",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Viết bài văn nghị luận về một vấn đề đời sống",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi bàn về giải pháp khắc phục một hiện tượng tiêu cực (ví dụ: vứt rác bừa bãi), giải pháp hiệu quả cần đáp ứng tiêu chí nào?",
    "options": [
      "Chỉ nhắc chung chung \"mọi người hãy cố gắng hơn nữa nhé\"",
      "Cụ thể, khả thi và gắn với nhiều cấp độ (tự giác cá nhân, nhà trường, gia đình, xã hội)",
      "Chỉ đổ hết trách nhiệm cho một nhóm người duy nhất rồi bỏ mặc",
      "Viển vông, không thể thực hiện nổi trong điều kiện thực tế hiện nay"
    ],
    "correctIndex": 1,
    "hint": "Một bài viết thuyết phục cần đề xuất những hành động thực hiện được ngay từ đời sống.",
    "explanation": "Giải pháp gắn chặt với từng chủ thể (bản thân học sinh, bạn bè, nhà trường, cộng đồng) thể hiện tư duy trách nhiệm và trưởng thành của người viết."
  },
  {
    "id": "L8_25_08",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Viết bài văn nghị luận về một vấn đề đời sống",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Lỗi nào sau đây làm GIẢM mạnh tính thuyết phục của một bài văn nghị luận đời sống?",
    "options": [
      "Phân tích hai chiều lợi – hại để nhìn vấn đề thấu đáo hơn",
      "Biết dùng câu văn giàu cảm xúc kết hợp lập luận chặt chẽ",
      "Lẫn lộn giữa văn nghị luận và tự sự (sa đà kể dài một câu chuyện cá nhân thay vì phân tích luận điểm)",
      "Trích dẫn chính xác một câu danh ngôn phù hợp làm điểm nhấn"
    ],
    "correctIndex": 2,
    "hint": "Cảnh giác với lỗi \"kể lể thay vì bàn luận\" trong bài nghị luận.",
    "explanation": "Trong bài nghị luận, câu chuyện chỉ đóng vai trò bằng chứng ngắn gọn để làm sáng tỏ lí lẽ; không được biến cả thân bài thành bài văn kể chuyện."
  },
  {
    "id": "L8_25_09",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Viết bài văn nghị luận về một vấn đề đời sống",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vai trò chính của câu chủ đề đặt ở đầu mỗi đoạn văn trong Thân bài là gì?",
    "options": [
      "Thay thế hoàn toàn cho các dẫn chứng và phân tích phía sau",
      "Tạo sự bí ẩn khiến người đọc phải đọc hết bài mới đoán được ý chính",
      "Nêu khái quát nội dung trọng tâm của đoạn, giúp mạch lập luận sáng rõ ngay từ cái nhìn đầu tiên",
      "Ghi rõ thời gian bắt đầu viết từng đoạn văn trong phòng thi"
    ],
    "correctIndex": 2,
    "hint": "Nhớ mô hình đoạn văn diễn dịch rất hiệu quả cho bài thi nghị luận.",
    "explanation": "Khi mỗi đoạn thân bài mở đầu bằng một câu chủ đề sắc nét, toàn bài trở nên mạch lạc, rõ cấu trúc và cực kì dễ nắm bắt."
  },
  {
    "id": "L8_25_10",
    "week": 25,
    "semester": 2,
    "stage": 3,
    "topic": "Viết bài văn nghị luận về một vấn đề đời sống",
    "category": "theory",
    "difficulty": "hard",
    "question": "Trong quy trình viết bài văn nghị luận, bước \"Tìm ý và lập dàn ý\" trước khi viết có lợi ích lớn nhất là gì?",
    "options": [
      "Thay thế hoàn toàn cho khâu đọc lại và sửa lỗi chính tả sau khi viết",
      "Giúp chép nguyên văn dàn ý vào giấy thi mà không cần viết thành đoạn văn",
      "Làm tiêu tốn thời gian vô ích khiến bài làm luôn bị thiếu phần kết bài",
      "Đảm bảo bài viết đi đúng trọng tâm, không bị sót luận điểm, tránh lặp ý và sắp xếp lập luận logic nhất"
    ],
    "correctIndex": 3,
    "hint": "Lập dàn ý chính là dựng \"khung sườn vững chắc\" trước khi xây ngôi nhà bài văn.",
    "explanation": "Chỉ cần dành 5–10 phút phác thảo hệ thống luận điểm và bằng chứng sẽ giúp bài viết sắc sảo, cân đối dung lượng và mạch lạc hơn hẳn."
  },
  {
    "id": "L8_26_01",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đọc hiểu nghị luận hiện đại - Luận đề, luận điểm & lí lẽ",
    "category": "application",
    "difficulty": "easy",
    "question": "Đọc đoạn trích: \"Thói quen trì hoãn giống như một kẻ trộm thầm lặng. Mỗi lần ta tặc lưỡi 'để mai làm', ta không chỉ đánh mất thời gian quý giá mà còn bào mòn dần niềm tin vào năng lực của chính mình.\" — Luận đề chính của đoạn văn là gì?",
    "options": [
      "Vai trò của giấc ngủ trưa đối với trí nhớ con người",
      "Tác hại của thói quen trì hoãn đối với thời gian và niềm tin bản thân",
      "Lợi ích của việc nghỉ ngơi đầy đủ sau một ngày học tập vất vả",
      "Phương pháp lập thời khóa biểu hiệu quả cho học sinh cuối cấp"
    ],
    "correctIndex": 1,
    "hint": "Đọc cụm từ trung tâm ngay đầu câu mở đoạn.",
    "explanation": "Toàn bộ hai câu đều tập trung làm rõ hậu quả tiêu cực của thói quen trì hoãn (mất thời gian và giảm sự tự tin)."
  },
  {
    "id": "L8_26_02",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đọc hiểu nghị luận hiện đại - Luận đề, luận điểm & lí lẽ",
    "category": "application",
    "difficulty": "easy",
    "question": "Đọc đoạn trích: \"Thất bại không phải là dấu chấm hết của hành trình, mà là người thầy nghiêm khắc dạy ta cách trưởng thành. Thomas Edison đã trải qua hàng nghìn lần thử nghiệm chưa thành công trước khi phát minh ra bóng đèn điện thắp sáng thế giới.\" — Chi tiết \"Thomas Edison...\" đóng vai trò gì?",
    "options": [
      "Câu hỏi tu từ mở rộng cảm xúc ở cuối đoạn văn",
      "Lời phản đề bác bỏ hoàn toàn ý kiến ở câu thứ nhất",
      "Bằng chứng thực tế tiêu biểu làm sáng tỏ luận điểm về giá trị của thất bại",
      "Chỉ dẫn sân khấu miêu tả hành động của nhân vật"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt giữa nhận định lí lẽ (câu 1) và sự việc/nhân vật cụ thể (câu 2).",
    "explanation": "Dẫn chứng nổi tiếng về nhà phát minh Edison minh họa sinh động cho chân lí: kiên trì học hỏi từ thất bại chính là bước đệm dẫn tới thành công."
  },
  {
    "id": "L8_26_03",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đọc hiểu nghị luận hiện đại - Luận đề, luận điểm & lí lẽ",
    "category": "application",
    "difficulty": "easy",
    "question": "Đọc đoạn trích: \"Mỗi người chỉ có một tuổi trẻ. Nếu ta không dám ước mơ lớn và dấn thân học hỏi ngay hôm nay, ta sẽ mãi hối tiếc khi ngoảnh lại.\" — Mục đích chủ yếu của người viết là gì?",
    "options": [
      "Cung cấp số liệu thống kê dân số trẻ ở khu vực Đông Nam Á",
      "Kể lại kỉ niệm tuổi thơ buồn bã của chính tác giả ở quê nhà",
      "Khuyên nhủ, thúc giục thế hệ trẻ biết trân trọng thời gian, nuôi dưỡng ước mơ và chủ động hành động",
      "Phê phán những người lớn tuổi không còn khả năng đi học"
    ],
    "correctIndex": 2,
    "hint": "Chú ý cấu trúc điều kiện \"Nếu ta không dám... ta sẽ mãi hối tiếc...\".",
    "explanation": "Câu văn mang tính thức tỉnh và cổ vũ tinh thần sống tích cực, chủ động cống hiến ngay từ khi còn trẻ."
  },
  {
    "id": "L8_26_04",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đọc hiểu nghị luận hiện đại - Luận đề, luận điểm & lí lẽ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong đoạn văn nghị luận \"Thói quen trì hoãn giống như một kẻ trộm thầm lặng...\", tác giả đã dùng biện pháp tu từ nào để tăng sức thuyết phục?",
    "options": [
      "Nói giảm nói tránh nhằm che đi sự nguy hiểm của việc trì hoãn",
      "Đảo ngữ đưa toàn bộ dấu câu lên đầu đoạn văn",
      "So sánh (\"giống như một kẻ trộm thầm lặng\") giúp cụ thể hóa khái niệm trừu tượng thành hình ảnh dễ cảm nhận",
      "Chơi chữ đồng âm gây tiếng cười hài hước nhẹ nhàng"
    ],
    "correctIndex": 2,
    "hint": "Nhìn ngay cụm từ so sánh có chứa từ \"giống như\" ở câu mở đầu.",
    "explanation": "Ví trì hoãn như \"kẻ trộm thầm lặng\" giúp người đọc lập tức hình dung được sự đánh cắp âm thầm nhưng cực kì tai hại của thói quen này."
  },
  {
    "id": "L8_26_05",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đọc hiểu nghị luận hiện đại - Luận đề, luận điểm & lí lẽ",
    "category": "application",
    "difficulty": "medium",
    "question": "Đọc đoạn trích: \"Internet mang đến kho tri thức khổng lồ chỉ sau một cú nhấp chuột. Tuy nhiên, nếu thiếu khả năng chọn lọc và tư duy phản biện, con người rất dễ lạc lối giữa biển thông tin hỗn tạp.\" — Từ \"Tuy nhiên\" có chức năng lập luận gì?",
    "options": [
      "Dùng để liệt kê thêm một lợi ích nữa của mạng Internet",
      "Báo hiệu câu sau chỉ là lời lặp lại nguyên văn ý của câu trước",
      "Kết thúc hoàn toàn bài viết bằng một lời chào trang trọng",
      "Báo hiệu sự chuyển hướng đối lập để nhìn nhận vấn đề một cách hai chiều, khách quan"
    ],
    "correctIndex": 3,
    "hint": "So sánh sắc thái tích cực ở câu 1 với lời cảnh báo ở câu 2.",
    "explanation": "\"Tuy nhiên\" đánh dấu bước mở rộng phản biện sắc sảo, giúp người đọc thấy rõ cả cơ hội lẫn thách thức khi tiếp cận công nghệ số."
  },
  {
    "id": "L8_26_06",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đọc hiểu nghị luận hiện đại - Luận đề, luận điểm & lí lẽ",
    "category": "application",
    "difficulty": "medium",
    "question": "Đọc đoạn trích: \"Lòng bao dung giúp ta gỡ bỏ gánh nặng oán giận. Nhưng bao dung không có nghĩa là dung túng mù quáng cho cái ác lặp đi lặp lại.\" — Tác giả muốn nhấn mạnh điều gì ở câu thứ hai?",
    "options": [
      "Phủ nhận hoàn toàn giá trị tốt đẹp của lòng bao dung đã nêu ở câu đầu",
      "Đồng nhất lòng bao dung với sự thờ ơ trước nỗi đau của người khác",
      "Khuyên con người tuyệt đối không bao giờ được tha thứ cho bất kì ai",
      "Xác định rõ ranh giới đúng đắn của lòng bao dung, tránh hiểu sai dẫn đến hậu quả tiêu cực"
    ],
    "correctIndex": 3,
    "hint": "Chú ý cấu trúc bác bỏ nhẹ nhàng \"không có nghĩa là...\".",
    "explanation": "Bằng cách vạch rõ sự khác biệt giữa \"bao dung\" và \"dung túng\", lập luận trở nên chặt chẽ, sâu sắc và thấu đáo hơn hẳn."
  },
  {
    "id": "L8_26_07",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đọc hiểu nghị luận hiện đại - Luận đề, luận điểm & lí lẽ",
    "category": "application",
    "difficulty": "medium",
    "question": "Đọc đoạn trích: \"Bạn đừng nghĩ một lời cảm ơn nhỏ bé là vô nghĩa. Đôi khi chính sự tử tế giản dị ấy lại đủ sức xua tan cả một ngày mệt mỏi của người đối diện.\" — Giọng điệu chủ đạo của tác giả là gì?",
    "options": [
      "Bi thương, tuyệt vọng trước cuộc sống hiện đại bận rộn",
      "Gay gắt, châm biếm và đầy thái độ mỉa mai cay độc",
      "Chân thành, ấm áp, gần gũi và giàu tính khích lệ",
      "Lạnh lùng, khô khan như bản hướng dẫn sử dụng máy móc"
    ],
    "correctIndex": 2,
    "hint": "Chú ý cách xưng hô \"bạn\" và những từ ngữ tích cực \"tử tế giản dị\", \"xua tan mệt mỏi\".",
    "explanation": "Giọng điệu thủ thỉ, tâm tình giúp thông điệp về lối sống đẹp dễ chạm tới cảm xúc và được người đọc đón nhận tự nhiên."
  },
  {
    "id": "L8_26_08",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đọc hiểu nghị luận hiện đại - Luận đề, luận điểm & lí lẽ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đọc đoạn trích: \"Khi cả xã hội mải chạy theo tốc độ, biết dừng lại để lắng nghe chính mình lại trở thành một bản lĩnh đáng quý. Chậm lại một nhịp không phải là tụt hậu, mà là chuẩn bị đà vững chắc hơn cho chặng đường dài.\" — Đoạn văn được triển khai theo cách nào?",
    "options": [
      "Chỉ liệt kê ba từ khóa mà không tạo thành câu văn hoàn chỉnh",
      "Kể một câu chuyện có cốt truyện mở đầu – cao trào – kết thúc",
      "Miêu tả chi tiết cảnh dòng xe cộ tấp nập trên đường phố giờ cao điểm",
      "Nêu nhận định sâu sắc ở câu chủ đề rồi giải thích, khẳng định lại giá trị bằng tư duy tương phản (\"không phải... mà là...\")"
    ],
    "correctIndex": 3,
    "hint": "Quan sát cấu trúc câu 1 (nêu quan điểm) và câu 2 (làm rõ bản chất bằng đối lập).",
    "explanation": "Hai câu ngắn gọn nhưng giàu chiều sâu triết lí, đập tan định kiến \"chậm = yếu kém\" bằng cách diễn đạt đối lập sắc nét."
  },
  {
    "id": "L8_26_09",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đọc hiểu nghị luận hiện đại - Luận đề, luận điểm & lí lẽ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong các câu sau, câu nào có chứa LÍ LẼ mang tính thuyết phục cao nhất khi tranh luận về \"Bảo vệ ngôn ngữ tiếng Việt\"?",
    "options": [
      "Trên thế giới có rất nhiều quốc gia và mỗi nơi lại nói một thứ tiếng khác nhau.",
      "Ở lớp tôi, các bạn thường trò chuyện rất vui vẻ trong giờ ra chơi.",
      "Tôi rất thích nói tiếng Việt vì nghe rất hay và quen tai từ nhỏ.",
      "Ngôn ngữ không chỉ là công cụ giao tiếp hằng ngày mà còn là linh hồn lưu giữ lịch sử, bản sắc văn hóa của cả dân tộc qua bao thế hệ."
    ],
    "correctIndex": 3,
    "hint": "Tìm câu nêu lên bản chất sâu xa và lí do có giá trị phổ quát thuyết phục.",
    "explanation": "Lí lẽ sắc bén nâng tầm vấn đề từ sở thích cá nhân lên giá trị văn hóa – lịch sử thiêng liêng của cộng đồng."
  },
  {
    "id": "L8_26_10",
    "week": 26,
    "semester": 2,
    "stage": 3,
    "topic": "Đọc hiểu nghị luận hiện đại - Luận đề, luận điểm & lí lẽ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Khi đọc một văn bản nghị luận hiện đại mới, làm thế nào để nhận diện chính xác \"thái độ, quan điểm của người viết\"?",
    "options": [
      "Tự suy đoán ngược lại hoàn toàn với những gì tác giả viết ra",
      "Phân tích hệ thống từ ngữ biểu cảm, cách lựa chọn bằng chứng, giọng điệu và câu khẳng định ở mở đầu – kết thúc văn bản",
      "Chỉ đếm xem có bao nhiêu danh từ riêng được viết hoa trong bài",
      "Bỏ qua phần lập luận và chỉ đọc phông chữ in nghiêng của chú thích"
    ],
    "correctIndex": 1,
    "hint": "Quan điểm tác giả luôn in dấu trong cách chọn từ (khen/chê, trân trọng/phê phán) và cách chốt ý.",
    "explanation": "Đọc sâu sắc thái từ vựng và cấu trúc lập luận giúp người đọc nắm đúng tư tưởng chủ đạo mà không suy diễn chủ quan."
  },
  {
    "id": "L8_27_01",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp chặng 3 - Văn nghị luận trung đại & xã hội",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trình tự thời gian ra đời ĐÚNG của bốn kiệt tác nghị luận trung đại là gì?",
    "options": [
      "Chiếu dời đô (1010) -> Hịch tướng sĩ (~1284) -> Nước Đại Việt ta (1428) -> Bàn luận về phép học (1791)",
      "Bàn luận về phép học -> Nước Đại Việt ta -> Chiếu dời đô -> Hịch tướng sĩ",
      "Hịch tướng sĩ -> Chiếu dời đô -> Bàn luận về phép học -> Nước Đại Việt ta",
      "Nước Đại Việt ta -> Chiếu dời đô -> Hịch tướng sĩ -> Bàn luận về phép học"
    ],
    "correctIndex": 0,
    "hint": "Nhớ bốn triều đại lần lượt: Lý (TK XI) -> Trần (TK XIII) -> Hậu Lê (TK XV) -> Tây Sơn (TK XVIII).",
    "explanation": "Trình tự lịch sử hoàn toàn khớp với tiến trình dựng nước và giữ nước của dân tộc Việt Nam qua bốn thời kì vàng son."
  },
  {
    "id": "L8_27_02",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp chặng 3 - Văn nghị luận trung đại & xã hội",
    "category": "exam",
    "difficulty": "easy",
    "question": "Câu văn \"Việc nhân nghĩa cốt ở yên dân / Quân điếu phạt trước lo trừ bạo\" nằm trong tác phẩm nào?",
    "options": [
      "Hịch tướng sĩ (Trần Quốc Tuấn)",
      "Nước Đại Việt ta (trích Bình Ngô đại cáo - Nguyễn Trãi)",
      "Bàn luận về phép học (Nguyễn Thiếp)",
      "Chiếu dời đô (Lý Công Uẩn)"
    ],
    "correctIndex": 1,
    "hint": "Nhớ tư tưởng nhân nghĩa lấy dân làm gốc mở đầu bản cáo năm 1428.",
    "explanation": "Nguyễn Trãi khẳng định nền tảng nhân nghĩa chính là cứu dân khỏi cảnh bạo tàn — cội nguồn sức mạnh giúp nghĩa quân Lam Sơn chiến thắng."
  },
  {
    "id": "L8_27_03",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp chặng 3 - Văn nghị luận trung đại & xã hội",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong các tác phẩm sau, tác phẩm nào phê phán lối học chuộng hình thức, cầu danh lợi và đề cao phương pháp \"theo điều học mà làm\"?",
    "options": [
      "Hịch tướng sĩ (Trần Quốc Tuấn)",
      "Bàn luận về phép học (Nguyễn Thiếp)",
      "Chiếu dời đô (Lý Công Uẩn)",
      "Nước Đại Việt ta (Nguyễn Trãi)"
    ],
    "correctIndex": 1,
    "hint": "Tìm văn bản bàn trực tiếp về giáo dục và phương pháp học tập.",
    "explanation": "Nguyễn Thiếp dâng bài tấu lên vua Quang Trung nhằm chấn chỉnh nền học vấn thực chất, gắn tri thức với đạo làm người và hành động thực tiễn."
  },
  {
    "id": "L8_27_04",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp chặng 3 - Văn nghị luận trung đại & xã hội",
    "category": "exam",
    "difficulty": "medium",
    "question": "Hình ảnh \"rồng cuộn hổ ngồi\" trong \"Chiếu dời đô\" nhấn mạnh đặc điểm gì của thành Đại La?",
    "options": [
      "Khu vực hay xảy ra động đất và núi lửa phun trào vào mùa mưa",
      "Tên một lễ hội truyền thống diễn ra vào tháng giêng hằng năm",
      "Cảnh tượng hoang vu chỉ toàn thú dữ sinh sống chưa từng có người ở",
      "Địa thế hiểm yếu, linh thiêng, vững chãi và giàu vượng khí bậc nhất để đóng đô lâu dài"
    ],
    "correctIndex": 3,
    "hint": "Liên hệ nghĩa biểu tượng của rồng và hổ trong quan niệm phong thủy cổ.",
    "explanation": "Cụm từ giàu hình ảnh tạo nên vẻ uy nghi, khẳng định Đại La là vùng đất \"địa linh nhân kiệt\" xứng đáng làm kinh đô muôn đời."
  },
  {
    "id": "L8_27_05",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp chặng 3 - Văn nghị luận trung đại & xã hội",
    "category": "exam",
    "difficulty": "medium",
    "question": "Điểm gặp gỡ về tư tưởng nhân dân (\"dân bản\") giữa \"Chiếu dời đô\" và \"Nước Đại Việt ta\" là gì?",
    "options": [
      "Đều đặt cuộc sống ấm no, bình yên của nhân dân làm mục tiêu cao nhất của mọi quyết sách lớn",
      "Đều chỉ quan tâm tới việc làm giàu cho riêng hoàng tộc và quan lại",
      "Đều khuyên nhân dân nên rời bỏ quê hương sang sinh sống ở nước khác",
      "Đều cho rằng nhân dân không có bất kì vai trò nào trong lịch sử"
    ],
    "correctIndex": 0,
    "hint": "Đặt nỗi \"đau xót trăm họ hao tốn\" cạnh tư tưởng \"cốt ở yên dân\".",
    "explanation": "Dù cách nhau hơn bốn thế kỉ, cả Lý Công Uẩn và Nguyễn Trãi đều gặp nhau ở chân lí sáng ngời: vì dân mới bền vững giang sơn."
  },
  {
    "id": "L8_27_06",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp chặng 3 - Văn nghị luận trung đại & xã hội",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong bài nghị luận xã hội, yếu tố nào giúp phân biệt một đoạn văn GIÀU SỨC THUYẾT PHỤC với một đoạn văn cảm tính, sáo rỗng?",
    "options": [
      "Việc chỉ kể chuyện cá nhân gia đình mà không đề cập tới luận đề chung",
      "Việc cố tình viết câu thật dài mà không dùng dấu phẩy để ngắt ý",
      "Số lượng dấu chấm than và những tính từ khen ngợi chung chung được lặp lại thật nhiều",
      "Hệ thống luận điểm rõ ràng, lí lẽ chặt chẽ kết hợp bằng chứng xác thực và góc nhìn hai chiều khách quan"
    ],
    "correctIndex": 3,
    "hint": "Nghĩ về bộ ba trụ cột của nghị luận: luận điểm – lí lẽ – bằng chứng.",
    "explanation": "Văn nghị luận thuyết phục người đọc bằng sức mạnh tư duy mạch lạc và minh chứng cụ thể, không phải bằng lời kêu gọi rỗng tuếch."
  },
  {
    "id": "L8_27_07",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp chặng 3 - Văn nghị luận trung đại & xã hội",
    "category": "exam",
    "difficulty": "medium",
    "question": "Câu văn \"Ta thường tới bữa quên ăn, nửa đêm vỗ gối...\" trong \"Hịch tướng sĩ\" sử dụng biện pháp nghệ thuật nào để bộc lộ nỗi lòng Trần Quốc Tuấn?",
    "options": [
      "Lời văn biền ngẫu cân xứng, phóng đại mang sức gợi lớn kết hợp các động từ, hình ảnh biểu cảm mãnh liệt",
      "Nói giảm nói tránh nhằm giấu bớt nỗi lo lắng trước các tướng sĩ",
      "Chơi chữ đồng âm để tạo không khí vui nhộn trước giờ ra trận",
      "So sánh nhẹ nhàng giữa cảnh ăn tối và cảnh ngắm trăng bên sông"
    ],
    "correctIndex": 0,
    "hint": "Chú ý nhịp đối \"tới bữa quên ăn / nửa đêm vỗ gối\", \"ruột đau như cắt / nước mắt đầm đìa\".",
    "explanation": "Nhịp điệu dồn dập và hình ảnh chân thực đến xé lòng đã khắc tạc tượng đài vị anh hùng dân tộc mang trái tim rực lửa yêu nước."
  },
  {
    "id": "L8_27_08",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp chặng 3 - Văn nghị luận trung đại & xã hội",
    "category": "exam",
    "difficulty": "hard",
    "question": "Khi so sánh \"Hịch tướng sĩ\" và \"Nước Đại Việt ta\", điểm khác biệt rõ nhất về MỤC ĐÍCH của hai văn bản là gì?",
    "options": [
      "\"Hịch tướng sĩ\" nhằm kêu gọi, khích lệ tinh thần chiến đấu trước trận đánh; \"Nước Đại Việt ta\" nhằm khẳng định chính nghĩa, chủ quyền độc lập và tổng kết chiến thắng",
      "Cả hai đều có mục đích duy nhất là miêu tả vẻ đẹp mùa thu vùng đồng bằng Bắc Bộ",
      "\"Hịch tướng sĩ\" bàn về việc dời kinh đô; \"Nước Đại Việt ta\" bàn về phương pháp dạy chữ",
      "\"Hịch tướng sĩ\" viết bằng thơ tự do; \"Nước Đại Việt ta\" viết theo thể hài kịch sân khấu"
    ],
    "correctIndex": 0,
    "hint": "Nhìn vào thời điểm ra đời: trước chiến tranh (1284) so với sau chiến thắng (1428).",
    "explanation": "Hoàn cảnh và mục đích quy định giọng điệu: bài hịch sục sôi mệnh lệnh cổ động trước giờ lâm trận; bài cáo đĩnh đạc, hào sảng khẳng định chân lí bất diệt sau ngày toàn thắng."
  },
  {
    "id": "L8_27_09",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp chặng 3 - Văn nghị luận trung đại & xã hội",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong đoạn trích nghị luận: \"Sáng tạo không phải là chờ đợi phép màu rơi xuống, mà là kiên trì kết nối những ý tưởng nhỏ bé mỗi ngày\", cách lập luận chính là gì?",
    "options": [
      "Sử dụng lời đối thoại của hai nhân vật trong một vở kịch cổ",
      "Phê phán gay gắt những học sinh không biết cách vẽ tranh phong cảnh",
      "Liệt kê số liệu thống kê về các viện nghiên cứu khoa học thế giới",
      "Giải thích khẳng định bản chất vấn đề bằng cặp cấu trúc đối lập (\"không phải là... mà là...\")"
    ],
    "correctIndex": 3,
    "hint": "Chú ý công thức bác bỏ định kiến sai -> khẳng định định nghĩa đúng.",
    "explanation": "Lối lập luận tương phản sắc nét giúp phá bỏ hiểu lầm \"sáng tạo chỉ dành cho thiên tài\", truyền cảm hứng hành động bền bỉ cho mọi người."
  },
  {
    "id": "L8_27_10",
    "week": 27,
    "semester": 2,
    "stage": 3,
    "topic": "Ôn tập tổng hợp chặng 3 - Văn nghị luận trung đại & xã hội",
    "category": "exam",
    "difficulty": "hard",
    "question": "Bài học chung sâu sắc nhất rút ra từ các văn bản nghị luận Chặng 3 (từ trung đại tới hiện đại) đối với học sinh hôm nay là gì?",
    "options": [
      "Chạy theo hình thức hào nhoáng, bằng cấp mà bỏ qua giá trị tri thức thật",
      "Tự tách mình khỏi các vấn đề xã hội để chỉ lo hưởng thụ cá nhân",
      "Chỉ cần thuộc lòng các điển tích cổ mà không cần hiểu ý nghĩa trong đời sống hiện tại",
      "Biết yêu nước gắn với học tập thực chất, sống có trách nhiệm, bản lĩnh tư duy độc lập và hành động vì cộng đồng"
    ],
    "correctIndex": 3,
    "hint": "Kết nối tầm nhìn của Lý Công Uẩn, hào khí Trần Quốc Tuấn, nhân nghĩa Nguyễn Trãi và phép học Nguyễn Thiếp.",
    "explanation": "Giá trị lớn lao của văn nghị luận là nuôi dưỡng lí tưởng sống cao đẹp, trí tuệ sáng suốt và ý thức công dân tích cực cho mỗi thế hệ."
  },
  {
    "id": "L8_28_01",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Văn bản thông tin - Đặc điểm, cấu trúc & phương tiện phi ngôn ngữ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Mục đích chính của văn bản thông tin là gì?",
    "options": [
      "Kể lại câu chuyện hư cấu đầy yếu tố kì ảo nhằm giải trí cho người đọc",
      "Bộc lộ trực tiếp cảm xúc buồn vui, nhớ nhung bằng các dòng thơ có vần điệu",
      "Tạo tiếng cười phê phán thói hư tật xấu qua lời đối thoại kịch trên sân khấu",
      "Cung cấp tri thức khách quan, chính xác về các sự kiện, hiện tượng tự nhiên, xã hội hoặc quy trình hoạt động"
    ],
    "correctIndex": 3,
    "hint": "Nghĩ tới bài báo khoa học, bài giới thiệu danh lam thắng cảnh hay tờ rơi hướng dẫn an toàn.",
    "explanation": "Văn bản thông tin đặt tính xác thực, khách quan và rõ ràng lên hàng đầu để giúp người đọc hiểu đúng về một sự vật, hiện tượng hay vấn đề thực tế."
  },
  {
    "id": "L8_28_02",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Văn bản thông tin - Đặc điểm, cấu trúc & phương tiện phi ngôn ngữ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong văn bản thông tin (báo chí, khoa học phổ thông), đoạn văn ngắn in đậm nằm ngay dưới nhan đề nhằm tóm tắt ý chính và thu hút người đọc gọi là gì?",
    "options": [
      "Sa pô (đoạn tóm lược mở đầu)",
      "Phụ lục tài liệu tham khảo",
      "Chú thích cuối trang",
      "Chỉ dẫn sân khấu"
    ],
    "correctIndex": 0,
    "hint": "Thuật ngữ mượn tiếng Pháp \"chapeau\" thường thấy trên các bài báo điện tử và sách giáo khoa mới.",
    "explanation": "Sa pô giới thiệu súc tích nội dung cốt lõi của văn bản, giúp người đọc nhanh chóng nắm được trọng tâm và khơi gợi hứng thú đọc tiếp."
  },
  {
    "id": "L8_28_03",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Văn bản thông tin - Đặc điểm, cấu trúc & phương tiện phi ngôn ngữ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Các yếu tố nào sau đây được gọi là \"phương tiện phi ngôn ngữ\" thường xuất hiện trong văn bản thông tin?",
    "options": [
      "Hình ảnh minh họa, sơ đồ, bảng biểu, biểu đồ và số liệu trực quan",
      "Từ tượng hình, từ tượng thanh và biện pháp nói quá",
      "Các cặp câu đối biền ngẫu theo thể văn chính luận cổ",
      "Lời đối thoại trực tiếp giữa các nhân vật trong truyện"
    ],
    "correctIndex": 0,
    "hint": "Phân biệt \"ngôn ngữ\" (chữ viết) với \"phi ngôn ngữ\" (hình vẽ, biểu đồ, bảng số...).",
    "explanation": "Phương tiện phi ngôn ngữ giúp cụ thể hóa thông tin phức tạp thành hình ảnh trực quan, dễ so sánh, dễ ghi nhớ và tăng độ tin cậy cho văn bản."
  },
  {
    "id": "L8_28_04",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Văn bản thông tin - Đặc điểm, cấu trúc & phương tiện phi ngôn ngữ",
    "category": "application",
    "difficulty": "medium",
    "question": "Vai trò của hệ thống \"đề mục\" (tiểu mục in đậm, đánh số) trong một văn bản thông tin dài là gì?",
    "options": [
      "Trang trí cho trang giấy kín chữ hơn mà không mang ý nghĩa phân tách nội dung",
      "Che giấu thông tin quan trọng để đánh đố người đọc phải tự tìm",
      "Thay thế hoàn toàn cho các đoạn văn giải thích chi tiết phía dưới",
      "Phân chia mạch nội dung rõ ràng, làm nổi bật các thông tin chính và giúp người đọc dễ tra cứu"
    ],
    "correctIndex": 3,
    "hint": "Hãy tưởng tượng một bài báo khoa học dài 3 trang mà không có bất kì tiểu mục nào.",
    "explanation": "Đề mục tạo cấu trúc mạch lạc, dẫn dắt người đọc nắm bắt ngay bố cục tổng thể và định vị nhanh thông tin cần quan tâm."
  },
  {
    "id": "L8_28_05",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Văn bản thông tin - Đặc điểm, cấu trúc & phương tiện phi ngôn ngữ",
    "category": "application",
    "difficulty": "medium",
    "question": "Cách triển khai thông tin theo trình tự \"nguyên nhân – kết quả\" đặc biệt phù hợp với chủ đề nào sau đây?",
    "options": [
      "Kể lại kỉ niệm ngày đầu tiên đi học của một chú bé vùng quê",
      "Hướng dẫn trình tự 5 bước gấp một chiếc thuyền giấy đơn giản",
      "Liệt kê ba món ăn đặc sản nổi tiếng của miền Trung Việt Nam",
      "Lí giải vì sao xảy ra hiện tượng hiệu ứng nhà kính và những hệ lụy đối với biến đổi khí hậu"
    ],
    "correctIndex": 3,
    "hint": "Tìm chủ đề xoay quanh câu hỏi \"Vì sao xảy ra?\" và \"Dẫn đến điều gì?\".",
    "explanation": "Các văn bản giải thích hiện tượng tự nhiên hoặc vấn đề môi trường thường dùng mô hình nguyên nhân – kết quả để làm rõ logic khoa học của sự việc."
  },
  {
    "id": "L8_28_06",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Văn bản thông tin - Đặc điểm, cấu trúc & phương tiện phi ngôn ngữ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong các câu trích sau, câu nào có dấu hiệu đặc trưng nhất của ngôn ngữ KHOA HỌC – THÔNG TIN khách quan?",
    "options": [
      "Nước biển bốc hơi ở nhiệt độ thường, bay lên cao gặp lạnh sẽ ngưng tụ thành các hạt mây nhỏ tạo ra mưa.",
      "Ôi, cơn mưa rào mùa hạ đẹp làm sao, cứ như bầu trời đang bật khóc những giọt nước mắt mát lành!",
      "Đôi mắt cô bé long lanh như hai giọt sương mai đọng trên cánh hồng buổi sớm.",
      "Hắn nghiến răng ken két, lao vút ra cửa như một cơn lốc dữ dội."
    ],
    "correctIndex": 0,
    "hint": "Chọn câu không dùng từ cảm thán hay hình ảnh ẩn dụ hoa mĩ, chỉ nêu quy luật thực tế.",
    "explanation": "Ngôn ngữ văn bản thông tin chú trọng sự chính xác, trung tính, dễ kiểm chứng, hạn chế cảm xúc cá nhân và cách nói mơ hồ."
  },
  {
    "id": "L8_28_07",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Văn bản thông tin - Đặc điểm, cấu trúc & phương tiện phi ngôn ngữ",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi đọc một biểu đồ cột hoặc bảng số liệu trong văn bản thông tin, điều gì giúp ta khai thác chính xác thông tin?",
    "options": [
      "Bỏ qua hoàn toàn hàng đơn vị (%, người, tấn...) vì không cần thiết",
      "Chỉ nhìn màu sắc đẹp mắt nhất trên biểu đồ rồi tự đoán kết quả",
      "Đọc kĩ tên biểu đồ, đơn vị tính, các mốc thời gian/chú giải rồi mới so sánh xu hướng tăng giảm",
      "Chỉ đọc số liệu ở cột đầu tiên và bỏ qua tất cả các cột còn lại"
    ],
    "correctIndex": 2,
    "hint": "Tránh hiểu sai số liệu do bỏ sót đơn vị đo hoặc chú thích trục biểu đồ.",
    "explanation": "Đọc đúng ngữ cảnh biểu đồ (tiêu đề, trục ngang/dọc, đơn vị, nguồn dẫn) giúp đảm bảo phân tích khách quan và chính xác."
  },
  {
    "id": "L8_28_08",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Văn bản thông tin - Đặc điểm, cấu trúc & phương tiện phi ngôn ngữ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Văn bản \"chú thích nguồn\" (ví dụ: Theo Tổng cục Thống kê, năm 2025) ở dưới bảng số liệu có ý nghĩa quan trọng gì?",
    "options": [
      "Cho phép người viết tự ý thay đổi con số sao cho phù hợp ý thích riêng",
      "Biến văn bản thông tin thành một bài thơ trữ tình hiện đại",
      "Chỉ dùng để lấp đầy khoảng trống ở góc dưới cùng của trang sách",
      "Tăng độ tin cậy, tính minh bạch khoa học và tôn trọng bản quyền dữ liệu"
    ],
    "correctIndex": 3,
    "hint": "Nghĩ về sự khác biệt giữa tin đồn trôi nổi trên mạng và thông tin khoa học chuẩn mực.",
    "explanation": "Dẫn nguồn uy tín giúp người đọc kiểm chứng được độ xác thực của thông tin — phẩm chất sống còn của văn bản thông tin trong thời đại số."
  },
  {
    "id": "L8_28_09",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Văn bản thông tin - Đặc điểm, cấu trúc & phương tiện phi ngôn ngữ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong một văn bản thông tin trình bày \"theo cấu trúc phân loại đối tượng\", người viết thường sắp xếp nội dung như thế nào?",
    "options": [
      "Sắp xếp hoàn toàn lộn xộn theo cảm xúc ngẫu hứng của người viết",
      "Chia đối tượng lớn thành các nhóm nhỏ có chung đặc điểm rõ rệt để lần lượt giới thiệu cụ thể từng nhóm",
      "Chỉ kể lại lịch sử hình thành từ xa xưa đến nay mà không nhắc tới đặc điểm từng loại",
      "Phê phán gay gắt tất cả các đối tượng đang được nhắc đến trong bài"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ: Phân loại các dạng mây (mây ti, mây tích, mây tầng) hoặc các nhóm nguồn năng lượng tái tạo.",
    "explanation": "Cấu trúc phân loại giúp hệ thống hóa một lượng lớn tri thức phức tạp thành các mục rành mạch, logic, cực kì dễ tiếp thu."
  },
  {
    "id": "L8_28_10",
    "week": 28,
    "semester": 2,
    "stage": 4,
    "topic": "Văn bản thông tin - Đặc điểm, cấu trúc & phương tiện phi ngôn ngữ",
    "category": "theory",
    "difficulty": "hard",
    "question": "Mối quan hệ lí tưởng giữa \"văn bản chữ viết\" và \"phương tiện phi ngôn ngữ\" trong một infographic (đồ họa thông tin) là gì?",
    "options": [
      "Bổ trợ lẫn nhau chặt chẽ: chữ cô đọng chính xác, hình ảnh/biểu đồ trực quan giúp tiếp thu nhanh và sâu hơn",
      "Chỉ dùng một hình vẽ trừu tượng duy nhất mà không có bất kì chú thích nào",
      "Hình ảnh hoàn toàn tách rời, không liên quan gì đến nội dung chữ viết bên cạnh",
      "Chữ viết dài hàng nghìn từ dày đặc che kín toàn bộ các hình minh họa"
    ],
    "correctIndex": 0,
    "hint": "Nghĩ tới hiệu quả truyền thông của các áp phích khoa học, bản tin thời tiết.",
    "explanation": "Sự phối hợp hài hòa giữa kênh chữ và kênh hình tạo ra sức mạnh giao tiếp đa phương thức đặc trưng của văn bản thông tin hiện đại."
  },
  {
    "id": "L8_29_01",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thuyết minh giải thích hiện tượng tự nhiên & danh lam thắng cảnh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Văn bản thuyết minh giải thích một hiện tượng tự nhiên nhằm đáp ứng nhu cầu nhận thức cơ bản nào của người đọc?",
    "options": [
      "Thưởng thức nghệ thuật gieo vần và phép đối của thơ ca trung đại",
      "Tìm hiểu tiếng cười châm biếm đối với các nhân vật lố bịch trong hài kịch",
      "Hiểu rõ bản chất, nguyên nhân hình thành, diễn biến và tác động thực tế của hiện tượng đó",
      "Tưởng tượng ra các vị thần đứng sau làm mưa, làm sấm như trong truyện thần thoại"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt cách giải thích mưa/sấm trong khoa học hiện đại với trong thần thoại dân gian.",
    "explanation": "Thuyết minh hiện tượng tự nhiên sử dụng tri thức khoa học xác thực, trình bày rõ ràng cơ chế xảy ra và ảnh hưởng của hiện tượng đối với đời sống."
  },
  {
    "id": "L8_29_02",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thuyết minh giải thích hiện tượng tự nhiên & danh lam thắng cảnh",
    "category": "theory",
    "difficulty": "easy",
    "question": "Bố cục phổ biến của một văn bản giải thích một hiện tượng tự nhiên (như sao băng, núi lửa, lũ lụt, cực quang) gồm những phần nào?",
    "options": [
      "Chỉ gồm duy nhất một câu hỏi ngắn đặt ở giữa trang giấy",
      "Mở đầu (giới thiệu hiện tượng) -> Nội dung chính (giải thích nguyên nhân, cách thức diễn ra, tác động) -> Kết thúc (tóm lược/lời khuyên ứng phó)",
      "Mở bài (kể giấc mơ) -> Thân bài (lời thoại nhân vật) -> Kết bài (bài thơ 4 câu)",
      "Bắt đầu từ lời khuyên ứng phó rồi mới kể tên các món ăn địa phương"
    ],
    "correctIndex": 1,
    "hint": "Sắp xếp từ khái quát (là gì?) -> cơ chế (vì sao, diễn ra thế nào?) -> ý nghĩa/tác động.",
    "explanation": "Trình tự ba phần khoa học giúp người đọc từng bước đi từ nhận diện hiện tượng đến hiểu sâu bản chất và biết cách thích ứng an toàn."
  },
  {
    "id": "L8_29_03",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thuyết minh giải thích hiện tượng tự nhiên & danh lam thắng cảnh",
    "category": "application",
    "difficulty": "easy",
    "question": "Đoạn văn sau giải thích hiện tượng tự nhiên nào? \"Khi ánh sáng Mặt Trời đi xuyên qua hàng triệu giọt nước mưa lơ lửng trong không khí, nó bị khúc xạ, phản xạ và tán sắc thành dải bảy màu rực rỡ trên bầu trời.\"",
    "options": [
      "Hiện tượng cầu vồng sau cơn mưa",
      "Hiện tượng nhật thực toàn phần",
      "Hiện tượng thủy triều lên xuống",
      "Hiện tượng động đất kiến tạo"
    ],
    "correctIndex": 0,
    "hint": "Chú ý các từ khóa: \"giọt nước mưa\", \"tán sắc\", \"dải bảy màu rực rỡ\".",
    "explanation": "Cầu vồng là kết quả quang học tuyệt đẹp do ánh sáng Mặt Trời bị khúc xạ, phản xạ và phân tách thành các màu sắc khác nhau trong giọt nước."
  },
  {
    "id": "L8_29_04",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thuyết minh giải thích hiện tượng tự nhiên & danh lam thắng cảnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi thuyết minh giới thiệu một danh lam thắng cảnh hoặc di tích lịch sử (như vịnh Hạ Long, cố đô Huế, hang Sơn Đoòng), thông tin nào cần có để bài viết giàu sức thuyết phục?",
    "options": [
      "Chỉ kể lại một bộ phim hoạt hình không hề liên quan tới địa danh đó",
      "Đánh giá chê bai chủ quan rằng nơi đó không có gì đáng để tham quan",
      "Vị trí địa lí, nguồn gốc hình thành/lịch sử, đặc điểm cảnh quan nổi bật và giá trị văn hóa – du lịch cần bảo tồn",
      "Chỉ lặp đi lặp lại duy nhất câu \"Nơi đây rất đẹp và nổi tiếng\""
    ],
    "correctIndex": 2,
    "hint": "Hãy liệt kê những điều một du khách thực sự muốn biết trước khi đến thăm di tích.",
    "explanation": "Sự kết hợp chính xác giữa thông tin địa lí, lịch sử, vẻ đẹp độc đáo và thông điệp bảo tồn tạo nên bài giới thiệu danh lam thắng cảnh hấp dẫn, hữu ích."
  },
  {
    "id": "L8_29_05",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thuyết minh giải thích hiện tượng tự nhiên & danh lam thắng cảnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Phương pháp thuyết minh nào thường giúp người đọc dễ hình dung quy mô khổng lồ của một hiện tượng tự nhiên hay một thắng cảnh?",
    "options": [
      "Dùng câu cảm thán lặp lại nhiều lần ở cuối đoạn văn",
      "Dùng số liệu chính xác kết hợp so sánh cụ thể với các vật quen thuộc",
      "Chỉ dùng những tính từ mơ hồ như \"rất to\", \"siêu lớn\", \"khủng khiếp\"",
      "Tránh né hoàn toàn việc nhắc tới chiều cao, diện tích hay nhiệt độ"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ: nói \"dài gần 9 km, đủ sức chứa cả một tòa nhà 40 tầng\" dễ hiểu hơn \"rất rộng lớn\".",
    "explanation": "Số liệu chuẩn xác gắn với phép so sánh trực quan biến những con số trừu tượng thành hình dung sống động ngay trong tâm trí người đọc."
  },
  {
    "id": "L8_29_06",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thuyết minh giải thích hiện tượng tự nhiên & danh lam thắng cảnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu văn nào sau đây cung cấp thông tin chính xác về nguyên nhân chủ yếu gây ra hiện tượng thủy triều trên Trái Đất?",
    "options": [
      "Thủy triều hình thành chủ yếu do lực hấp dẫn của Mặt Trăng và Mặt Trời tác động lên khối nước đại dương trên Trái Đất.",
      "Thủy triều xảy ra khi các đám mây đen rơi thẳng xuống mặt nước biển.",
      "Thủy triều dâng lên là do hàng triệu con cá lớn dưới đáy biển đồng loạt vẫy đuôi.",
      "Thủy triều chỉ xuất hiện duy nhất vào ngày mùng Một Tết nguyên đán hằng năm."
    ],
    "correctIndex": 0,
    "hint": "Nhớ kiến thức Địa lí – Khoa học tự nhiên về tương tác giữa Trái Đất và Mặt Trăng.",
    "explanation": "Lực hấp dẫn giữa Mặt Trăng (vai trò chính), Mặt Trời và chuyển động tự quay của Trái Đất tạo nên chu kì nước lớn – nước ròng đều đặn."
  },
  {
    "id": "L8_29_07",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thuyết minh giải thích hiện tượng tự nhiên & danh lam thắng cảnh",
    "category": "application",
    "difficulty": "medium",
    "question": "Ngoài thuật ngữ khoa học, vì sao nhiều văn bản thông tin giới thiệu di tích lịch sử lại lồng ghép thêm một câu chuyện truyền thuyết dân gian?",
    "options": [
      "Để biến văn bản thuyết minh thành một bài nghị luận phê phán thói xấu xã hội",
      "Để tăng sức hấp dẫn văn hóa và cho thấy tình cảm, trí tưởng tượng của người xưa gửi gắm vào cảnh đẹp quê hương (vẫn phân biệt rõ với sự thật khoa học)",
      "Vì các nhà khoa học không thể xác định được vị trí thật của danh lam thắng cảnh",
      "Để thay thế hoàn toàn các số liệu địa chất và lịch sử đã được kiểm chứng"
    ],
    "correctIndex": 1,
    "hint": "Nghĩ tới truyền thuyết Rồng mẹ – Rồng con khi giới thiệu vịnh Hạ Long hay truyền thuyết trả gươm ở Hồ Gươm.",
    "explanation": "Truyền thuyết tạo chiều sâu hồn cốt văn hóa cho di tích, nhưng người viết luôn tách bạch rõ giữa \"lịch sử/khoa học xác thực\" và \"chuyện kể dân gian\"."
  },
  {
    "id": "L8_29_08",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thuyết minh giải thích hiện tượng tự nhiên & danh lam thắng cảnh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong các biện pháp bảo vệ danh lam thắng cảnh, thông điệp nào thể hiện đúng nhất trách nhiệm của thế hệ trẻ trong phần kết bài văn bản thuyết minh?",
    "options": [
      "Không xả rác, không viết vẽ bậy lên di tích, tuân thủ quy định bảo tồn và lan tỏa niềm tự hào văn hóa quê hương",
      "Tự ý leo trèo lên các khu vực nguy hiểm bị cấm để chụp ảnh đăng mạng",
      "Phó mặc hoàn toàn việc giữ gìn vệ sinh cảnh quan cho nhân viên ban quản lí",
      "Hái hoa, bẻ cành hoặc nhặt đá cổ mang về nhà làm kỉ niệm cá nhân"
    ],
    "correctIndex": 0,
    "hint": "Gắn nhận thức về giá trị di sản với hành động du lịch văn minh.",
    "explanation": "Văn bản thuyết minh di tích không chỉ cung cấp tri thức mà còn khơi dậy ý thức gìn giữ di sản quý giá cho muôn đời sau."
  },
  {
    "id": "L8_29_09",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thuyết minh giải thích hiện tượng tự nhiên & danh lam thắng cảnh",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong văn bản giải thích hiện tượng \"nước biển dâng\" hoặc \"sạt lở đất\", cách đặt những câu hỏi làm đề mục như \"Sạt lở đất xảy ra khi nào?\", \"Làm thế nào để phòng tránh?\" mang lại hiệu quả gì?",
    "options": [
      "Làm giảm tính chính xác của toàn bộ các số liệu nêu trong văn bản",
      "Biến văn bản khoa học thành một cuộc phỏng vấn hài kịch vui nhộn",
      "Chứng tỏ tác giả chưa biết câu trả lời nên phải hỏi ngược lại độc giả",
      "Khơi gợi sự tò mò tự nhiên, dẫn dắt theo đúng thắc mắc thực tế của người đọc và làm thông tin dễ tiếp cận hơn"
    ],
    "correctIndex": 3,
    "hint": "Đặt mình vào vị trí người đọc phổ thông muốn tìm câu trả lời nhanh.",
    "explanation": "Các đề mục dạng câu hỏi là thủ pháp rất hiện đại trong báo chí khoa học, tạo nhịp tương tác thân thiện và mạch thông tin rõ ràng."
  },
  {
    "id": "L8_29_10",
    "week": 29,
    "semester": 2,
    "stage": 4,
    "topic": "Thuyết minh giải thích hiện tượng tự nhiên & danh lam thắng cảnh",
    "category": "theory",
    "difficulty": "hard",
    "question": "Điểm khác nhau cốt lõi nhất giữa việc miêu tả một danh lam thắng cảnh trong VĂN BIỂU CẢM/TỰ SỰ và giới thiệu nó trong VĂN BẢN THÔNG TIN là gì?",
    "options": [
      "Hai loại văn bản này giống hệt nhau hoàn toàn về mục đích và ngôn ngữ",
      "Văn biểu cảm đặt cảm xúc cá nhân, hình ảnh nghệ thuật lên hàng đầu; văn bản thông tin đặt tri thức khách quan, chính xác và hệ thống dữ liệu lên hàng đầu",
      "Văn bản thông tin không được phép gọi đúng tên địa danh của danh lam thắng cảnh",
      "Văn biểu cảm bắt buộc có biểu đồ tròn; văn bản thông tin bắt buộc dùng thơ thất ngôn"
    ],
    "correctIndex": 1,
    "hint": "So sánh câu thơ \"Qua Đèo Ngang\" với một bài giới thiệu du lịch về Đèo Ngang.",
    "explanation": "Hiểu đúng mục đích giao tiếp giúp em dùng ngôn từ chuẩn xác: khách quan, sáng rõ khi thuyết minh; giàu cảm xúc, bay bổng khi biểu cảm."
  },
  {
    "id": "L8_30_01",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Trợ từ, thán từ & câu hỏi tu từ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Nhóm từ chuyên đi kèm một từ ngữ trong câu để nhấn mạnh hoặc biểu thị thái độ đánh giá sự vật, sự việc được nói đến ở từ ngữ đó gọi là gì?",
    "options": [
      "Từ tượng thanh (ví dụ: lộp độp, rì rào, khúc khích...)",
      "Thán từ (ví dụ: ôi, chao ôi, a, vâng, dạ...)",
      "Trợ từ (ví dụ: những, có, chính, đích, ngay, cả, chỉ...)",
      "Từ tượng hình (ví dụ: lom khom, ngoằn ngoèo...)"
    ],
    "correctIndex": 2,
    "hint": "Ví dụ: \"Nó ăn **những** hai bát cơm\" hoặc \"**Chính** bạn ấy đã giúp em\".",
    "explanation": "Trợ từ không có nghĩa từ vựng độc lập mà chuyên đi kèm để nhấn mạnh số lượng, mức độ hay khẳng định đặc biệt sự vật, sự việc trong câu."
  },
  {
    "id": "L8_30_02",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Trợ từ, thán từ & câu hỏi tu từ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong các câu sau, câu nào có chứa TRỢ TỪ?",
    "options": [
      "Buổi sáng mùa thu ở quê tôi mát mẻ và dễ chịu.",
      "Chính cô giáo chủ nhiệm đã tặng cuốn sách quý này cho tôi.",
      "Cô giáo chủ nhiệm là người rất tận tâm với học sinh.",
      "Các bạn học sinh đang quét dọn sân trường rất sạch sẽ."
    ],
    "correctIndex": 1,
    "hint": "Tìm từ nhấn mạnh đứng trước \"cô giáo chủ nhiệm\" để xác định đích danh người đó.",
    "explanation": "Từ \"Chính\" là trợ từ nhấn mạnh, làm nổi bật rằng không phải ai khác mà đích thực là cô giáo chủ nhiệm đã tặng sách."
  },
  {
    "id": "L8_30_03",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Trợ từ, thán từ & câu hỏi tu từ",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khái niệm nào sau đây định nghĩa ĐÚNG về \"thán từ\"?",
    "options": [
      "Từ dùng để bộc lộ tình cảm, cảm xúc của người nói hoặc dùng để gọi – đáp",
      "Từ dùng để chỉ số lượng chính xác của sự vật được nhắc đến",
      "Từ dùng để thay thế cho danh từ riêng tránh lặp từ trong đoạn văn",
      "Từ dùng để nối hai vế câu ghép có quan hệ nguyên nhân – kết quả"
    ],
    "correctIndex": 0,
    "hint": "Chia thành hai nhóm nhỏ: thán từ bộc lộ tình cảm (ôi, chao ôi, ái...) và thán từ gọi đáp (này, ơi, dạ, vâng...).",
    "explanation": "Thán từ thường đứng ở đầu câu, có thể tách thành một câu đặc biệt riêng, giúp lời nói giàu cảm xúc tự nhiên."
  },
  {
    "id": "L8_30_04",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Trợ từ, thán từ & câu hỏi tu từ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong hai câu: (1) \"Nó mua **những** ba quyển truyện.\" và (2) \"**Những** quyển truyện trên bàn đều rất hay.\" — Từ \"những\" ở câu nào là TRỢ TỪ?",
    "options": [
      "Cả hai câu đều dùng từ \"những\" với chức năng là thán từ",
      "Câu (1) là trợ từ (nhấn mạnh số lượng nhiều hơn mức bình thường); câu (2) là lượng từ",
      "Cả hai câu đều dùng từ \"những\" làm động từ chính trong câu",
      "Câu (2) là trợ từ; câu (1) là lượng từ chỉ số nhiều"
    ],
    "correctIndex": 1,
    "hint": "Thử bỏ từ \"những\" ở câu (1): câu vẫn đúng ngữ pháp (\"Nó mua ba quyển truyện\"), chỉ mất sắc thái nhấn mạnh.",
    "explanation": "Một từ có thể đổi từ loại tùy ngữ cảnh: ở câu (1) đi kèm số từ \"ba\" để nhấn mạnh mức độ nhiều -> trợ từ; ở câu (2) đứng trước danh từ chỉ số nhiều -> lượng từ."
  },
  {
    "id": "L8_30_05",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Trợ từ, thán từ & câu hỏi tu từ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu \"Vâng, em hiểu bài rồi ạ!\" và \"Chao ôi, cảnh đẹp quá!\", các từ \"Vâng\" và \"Chao ôi\" lần lượt thuộc nhóm thán từ nào?",
    "options": [
      "Cả hai đều là trợ từ dùng để so sánh mức độ sự việc",
      "Cả hai đều là động từ chỉ hành động nói chuyện",
      "\"Vâng\" là thán từ gọi – đáp; \"Chao ôi\" là thán từ bộc lộ cảm xúc",
      "\"Vâng\" là thán từ bộc lộ cảm xúc; \"Chao ôi\" là trợ từ nhấn mạnh"
    ],
    "correctIndex": 2,
    "hint": "Phân biệt chức năng đáp lời lễ phép (\"Vâng\") với bộc lộ sự ngỡ ngàng thán phục (\"Chao ôi\").",
    "explanation": "Nhận diện đúng hai tiểu loại của thán từ giúp phân tích tinh tế sắc thái giao tiếp (thái độ lễ phép và cảm xúc trầm trồ)."
  },
  {
    "id": "L8_30_06",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Trợ từ, thán từ & câu hỏi tu từ",
    "category": "application",
    "difficulty": "medium",
    "question": "Câu hỏi tu từ được hiểu chính xác là gì?",
    "options": [
      "Câu kết thúc bằng dấu chấm than và bắt đầu bằng thán từ cảm xúc",
      "Câu bắt buộc người nghe phải viết một đoạn văn dài để trả lời đúng",
      "Câu dùng để hỏi đường đi hoặc hỏi giờ giấc người đối diện trong đời sống",
      "Câu có hình thức nghi vấn nhưng không nhằm tìm câu trả lời mà để nhấn mạnh ý khẳng định/phủ định hoặc bộc lộ cảm xúc"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: \"Hỏi trang dẹp loạn rày đâu vắng / Nỡ để dân đen mắc nạn này?\" (Nguyễn Đình Chiểu).",
    "explanation": "Câu hỏi tu từ là biện pháp tu từ giàu sức biểu cảm, vừa tạo giọng điệu nhấn mạnh, vừa lôi cuốn người đọc cùng suy ngẫm."
  },
  {
    "id": "L8_30_07",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Trợ từ, thán từ & câu hỏi tu từ",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong các câu sau, câu nào là CÂU HỎI TU TỪ?",
    "options": [
      "Thời gian trôi nhanh như bóng câu qua cửa sổ, có bao giờ quay trở lại được đâu?",
      "Bác ơi, cho cháu hỏi đường ra bến xe buýt gần nhất ạ?",
      "Buổi lễ khai giảng năm học mới sẽ bắt đầu lúc mấy giờ?",
      "Bạn đã làm xong bài tập Toán cô giáo giao hôm qua chưa?"
    ],
    "correctIndex": 0,
    "hint": "Tìm câu mà chính người nói đã ngầm khẳng định câu trả lời (\"không bao giờ quay trở lại\").",
    "explanation": "Ba câu còn lại đều nhằm tìm thông tin thật từ người nghe; chỉ câu đầu mang hình thức hỏi nhưng thực chất để khẳng định sự quý giá của thời gian."
  },
  {
    "id": "L8_30_08",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Trợ từ, thán từ & câu hỏi tu từ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong câu thơ \"Còn ai nữa đâu mà nhớ với thương?\", câu hỏi tu từ này diễn tả ý nghĩa khẳng định/phủ định và sắc thái gì?",
    "options": [
      "Hỏi thông tin để người nghe điểm danh xem còn bạn nào trong lớp không",
      "Khẳng định rằng vẫn còn rất nhiều bạn bè xung quanh sẵn sàng chia sẻ",
      "Biểu lộ sự tức giận gay gắt muốn tranh cãi với người đối diện",
      "Phủ định tuyệt đối (\"không còn ai nữa\") kết hợp bộc lộ nỗi cô đơn, trống trải và nuối tiếc sâu xa"
    ],
    "correctIndex": 3,
    "hint": "Chú ý chuyển nghĩa từ câu hỏi sang câu phủ định đầy cảm xúc.",
    "explanation": "So với câu trần thuật khô khan \"Không còn ai nữa\", câu hỏi tu từ khắc sâu gấp bội nỗi buồn bâng khuâng và sự trống vắng trong lòng."
  },
  {
    "id": "L8_30_09",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Trợ từ, thán từ & câu hỏi tu từ",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong câu \"Chỉ có bạn Lan là giải được bài toán khó ấy\", trợ từ \"Chỉ\" biểu thị thái độ đánh giá nào của người nói?",
    "options": [
      "Đánh giá rằng bạn Lan đã mắc rất nhiều sai sót trong khi làm bài",
      "Nhấn mạnh phạm vi hạn hẹp, duy nhất — làm nổi bật sự xuất sắc nổi trội của bạn Lan",
      "Nhấn mạnh số lượng học sinh giải được bài toán là vô cùng đông đảo",
      "Bày tỏ sự nghi ngờ không biết có ai giải được bài hay không"
    ],
    "correctIndex": 1,
    "hint": "So sánh câu có từ \"Chỉ\" với câu bỏ từ \"Chỉ\".",
    "explanation": "Trợ từ \"chỉ\" giới hạn chặt chẽ ở một đối tượng duy nhất, qua đó gián tiếp khen ngợi năng lực nổi bật của nhân vật được nhắc tới."
  },
  {
    "id": "L8_30_10",
    "week": 30,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Trợ từ, thán từ & câu hỏi tu từ",
    "category": "application",
    "difficulty": "hard",
    "question": "Khi so sánh hai câu: \"Con làm bài kiểm tra đạt **có** 5 điểm\" và \"Con làm bài kiểm tra đạt **những** 5 điểm\", trợ từ \"có\" và \"những\" khác nhau ở sắc thái đánh giá như thế nào?",
    "options": [
      "\"Có\" đánh giá số điểm là rất cao; \"những\" đánh giá số điểm là cực kì thấp",
      "\"Có\" đánh giá số điểm là ít, dưới mức mong đợi; \"những\" đánh giá số điểm là nhiều, vượt mức mong đợi",
      "Cả hai từ đều là động từ chỉ hành động làm bài kiểm tra",
      "Cả hai câu đều mang sắc thái trung tính hoàn toàn giống nhau"
    ],
    "correctIndex": 1,
    "hint": "Thử tưởng tượng ngữ cảnh: học sinh giỏi (mong 9 điểm) so với bạn đang yếu môn đó (chỉ mong qua điểm 3).",
    "explanation": "Đây là minh chứng tuyệt đẹp cho sức mạnh tinh tế của trợ từ tiếng Việt: cùng một con số 5, thay đổi trợ từ là đảo ngược hoàn toàn thái độ đánh giá!"
  },
  {
    "id": "L8_31_01",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Nghĩa tường minh & hàm ý",
    "category": "theory",
    "difficulty": "easy",
    "question": "Định nghĩa nào sau đây phân biệt CHÍNH XÁC giữa \"nghĩa tường minh\" và \"hàm ý\"?",
    "options": [
      "Nghĩa tường minh là phần thông báo diễn đạt trực tiếp bằng từ ngữ; hàm ý là phần thông báo suy ra từ từ ngữ và ngữ cảnh",
      "Hàm ý là phần nghĩa sai chính tả cần sửa lại; nghĩa tường minh là phần nghĩa đúng",
      "Nghĩa tường minh chỉ dùng trong thơ ca; hàm ý chỉ dùng trong văn bản thông tin",
      "Hai khái niệm này hoàn toàn đồng nghĩa và có thể thay thế cho nhau trong mọi trường hợp"
    ],
    "correctIndex": 0,
    "hint": "Chú ý gốc từ: \"tường minh\" = rõ ràng, lộ ra mặt chữ; \"hàm ý\" = ý ẩn chứa bên trong.",
    "explanation": "Giao tiếp hằng ngày và văn chương đều giàu sức gợi nhờ biết kết hợp giữa những điều nói thẳng (tường minh) và những điều gửi gắm kín đáo (hàm ý)."
  },
  {
    "id": "L8_31_02",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Nghĩa tường minh & hàm ý",
    "category": "theory",
    "difficulty": "easy",
    "question": "Để việc sử dụng hàm ý đạt hiệu quả trong giao tiếp, cần đảm bảo hai điều kiện cơ bản nào?",
    "options": [
      "Người nói phải thì thầm thật nhỏ, và người nghe phải ghi chép lại bằng mực đỏ",
      "Cả người nói lẫn người nghe đều phải sử dụng hoàn toàn bằng tiếng nước ngoài",
      "Người nói có ý thức đưa hàm ý vào câu nói, và người nghe có năng lực giải đoán được hàm ý đó",
      "Câu nói bắt buộc phải dài trên 50 từ và có ít nhất ba dấu chấm hỏi"
    ],
    "correctIndex": 2,
    "hint": "Hàm ý chỉ thành công khi cả người phát (gửi ý ngầm) và người nhận (hiểu ý ngầm) gặp nhau.",
    "explanation": "Nếu người nghe không nắm được ngữ cảnh hoặc không đủ tinh tế để suy ra ý ngầm thì hàm ý sẽ bị hiểu sai hoặc không được tiếp nhận."
  },
  {
    "id": "L8_31_03",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Nghĩa tường minh & hàm ý",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong đoạn đối thoại: A hỏi \"Chiều nay cậu có đi đá bóng không?\", B đáp \"Tớ còn cả đống bài tập chưa làm xong.\" — Hàm ý trong câu trả lời của B là gì?",
    "options": [
      "B rất thích đá bóng và chắc chắn sẽ ra sân đúng giờ",
      "B đã hoàn thành xong toàn bộ bài tập từ sáng sớm",
      "Chiều nay B không thể đi đá bóng được",
      "B muốn rủ A cùng nhau đi mua thêm sách bài tập mới"
    ],
    "correctIndex": 2,
    "hint": "Đọc câu trả lời của B gắn với câu hỏi của A để suy ra câu trả lời thật.",
    "explanation": "Nghĩa tường minh là B còn nhiều bài tập; hàm ý kín đáo và lịch sự là B từ chối đi đá bóng chiều nay."
  },
  {
    "id": "L8_31_04",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Nghĩa tường minh & hàm ý",
    "category": "application",
    "difficulty": "medium",
    "question": "Mẹ nói với con đang ngồi xem tivi: \"Đã 11 giờ đêm rồi đấy!\" — Nghĩa tường minh và hàm ý của câu nói lần lượt là gì?",
    "options": [
      "Cả hai đều chỉ là câu hỏi xem đồng hồ nhà có chạy đúng giờ không",
      "Tường minh: thông báo thời điểm 11 giờ đêm; Hàm ý: nhắc con tắt tivi đi ngủ ngay",
      "Tường minh: khen con xem tivi chăm chú; Hàm ý: bảo con mở to âm lượng lên",
      "Tường minh: nhắc con đi ngủ; Hàm ý: mẹ vừa mới mua một chiếc đồng hồ mới"
    ],
    "correctIndex": 1,
    "hint": "Đặt câu nói vào bối cảnh đêm khuya giữa mẹ và con.",
    "explanation": "Lời nhắc nhẹ nhàng bằng hàm ý giúp câu nói mềm mại, tránh nặng nề mệnh lệnh trực tiếp mà con vẫn hiểu ngay điều mẹ muốn."
  },
  {
    "id": "L8_31_05",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Nghĩa tường minh & hàm ý",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong cuộc trò chuyện trên lớp, thầy giáo nhìn xuống bàn có nhiều giấy vụn và nói: \"Lớp mình hôm nay sạch quá nhỉ!\" — Hàm ý của lời khen ngược này là gì?",
    "options": [
      "Thông báo nhà trường sắp tổ chức buổi lao động vệ sinh vào tuần sau",
      "Hỏi xem bạn nào đã đánh rơi quyển vở dưới gầm bàn",
      "Phê bình lớp học bẩn, có nhiều rác và nhắc học sinh dọn dẹp ngay",
      "Khen ngợi thực lòng các bạn tổ trực nhật đã làm việc rất xuất sắc"
    ],
    "correctIndex": 2,
    "hint": "Đối chiếu lời nói (\"sạch quá\") với thực tế (\"nhiều giấy vụn\").",
    "explanation": "Trong giao tiếp, hàm ý mỉa mai/nói ngược làm người nghe tự giật mình nhận ra khuyết điểm một cách sâu sắc."
  },
  {
    "id": "L8_31_06",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Nghĩa tường minh & hàm ý",
    "category": "application",
    "difficulty": "medium",
    "question": "Vì sao trong đoạn trích \"Trong lòng mẹ\", người cô hỏi bé Hồng: \"Hồng! Mày có muốn vào Thanh Hóa chơi với mẹ mày không?\" lại mang sắc thái giả dối đầy hàm ý độc ác?",
    "options": [
      "Mặt ngoài tỏ vẻ quan tâm hỏi han, nhưng ngầm ý muốn khơi gợi nỗi tủi thân và gieo rắc nghi ngờ để chia rẽ hai mẹ con",
      "Thực sự muốn bỏ tiền mua vé tàu đưa bé Hồng vào gặp mẹ ngay ngày hôm đó",
      "Muốn rủ bé Hồng cùng đi du lịch nghỉ mát suốt kì nghỉ hè",
      "Chỉ muốn kiểm tra xem bé Hồng có nhớ tên tỉnh Thanh Hóa hay không"
    ],
    "correctIndex": 0,
    "hint": "Chú ý chi tiết \"cười hỏi\", \"rất kịch\" và lời nói tiếp theo của bà cô.",
    "explanation": "Ngôn ngữ văn học giàu chiều sâu chính ở lớp hàm ý: đằng sau một câu hỏi nghe rất bình thường lại ẩn chứa tâm địa cay nghiệt."
  },
  {
    "id": "L8_31_07",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Nghĩa tường minh & hàm ý",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong tình huống nào sau đây con người thường ưu tiên dùng HÀM Ý thay vì nói thẳng nghĩa tường minh?",
    "options": [
      "Khi viết nội quy phòng cháy chữa cháy khẩn cấp trong tòa nhà cao tầng",
      "Khi ghi công thức hóa học và liều lượng uống thuốc trên đơn của bác sĩ",
      "Khi đọc biển báo giao thông cấm rẽ trái ở ngã tư đường phố",
      "Khi muốn góp ý tế nhị, giữ lịch sự, tránh làm tổn thương người nghe hoặc tăng sức gợi trong văn chương"
    ],
    "correctIndex": 3,
    "hint": "So sánh hoàn cảnh cần sự tế nhị cảm xúc với hoàn cảnh bắt buộc phải rõ ràng tuyệt đối 100%.",
    "explanation": "Các văn bản pháp luật, y tế, cảnh báo khẩn cấp bắt buộc dùng nghĩa tường minh tuyệt đối; còn giao tiếp xã giao và văn nghệ rất chuộng hàm ý tinh tế."
  },
  {
    "id": "L8_31_08",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Nghĩa tường minh & hàm ý",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Đọc đoạn thoại: Chị bán hàng: \"Trời sắp đổ mưa to rồi đấy ạ.\" — Khách hàng vội vã: \"Thế à, bác gói nhanh giúp em hai cân cam nhé.\" Điều gì cho thấy người khách đã hiểu đúng hàm ý?",
    "options": [
      "Người khách suy ra lời nhắc khéo \"nên mua nhanh kẻo mưa ướt\" và hành động phù hợp ngay",
      "Người khách vẫn đứng trò chuyện rất lâu về dự báo thời tiết ngày mai",
      "Người khách tưởng chị bán hàng đang khoe trời mát mẻ",
      "Người khách hỏi ngược lại giá tiền của chiếc ô che mưa"
    ],
    "correctIndex": 0,
    "hint": "Chú ý phản ứng hành động \"vội vã... gói nhanh giúp em\".",
    "explanation": "Người khách đã đáp ứng trọn vẹn điều kiện thứ hai của hàm ý: giải đoán chính xác ý ngầm từ ngữ cảnh thời tiết."
  },
  {
    "id": "L8_31_09",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Nghĩa tường minh & hàm ý",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong văn thơ, câu \"Trời đất Lai Tân vẫn thái bình\" (Hồ Chí Minh) là ví dụ xuất sắc về hàm ý vì sao?",
    "options": [
      "Câu thơ chỉ là lời ghi chép nhiệt độ thời tiết trung thực tại huyện Lai Tân",
      "Nghĩa tường minh tưởng là lời khen yên ổn, nhưng đặt sau ba câu kể tội quan lại đã tạo ra hàm ý tố cáo xã hội mục ruỗng đến mức vô phương cứu chữa",
      "Không có bất kì mối liên hệ nào giữa ba câu đầu và câu thứ tư",
      "Người đọc phải đọc ngược từ chữ cuối lên chữ đầu mới thấy nghĩa của câu"
    ],
    "correctIndex": 1,
    "hint": "Chú ý tương quan giữa phần thông tin trực tiếp và thái độ châm biếm ngầm ẩn.",
    "explanation": "Hàm ý nghệ thuật trong thơ trào phúng khiến người đọc tự phát hiện ra sự thật chua cay, nhờ đó dư vị phê phán thấm sâu gấp nhiều lần lời nói thẳng."
  },
  {
    "id": "L8_31_10",
    "week": 31,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Nghĩa tường minh & hàm ý",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu nói nào dưới đây bộc lộ rõ việc người nghe CHƯA giải đoán được hàm ý của người nói?",
    "options": [
      "A: \"Trong phòng này hơi bí quá!\" — B: \"Ừ, công nhận hôm nay không khí bí thật.\" (rồi ngồi yên không mở cửa sổ)",
      "A: \"Trong phòng này hơi bí quá!\" — B: \"Để tớ ra mở cửa sổ ngay nhé.\"",
      "A: \"Cậu có thấy cái bút mực nào trên bàn không?\" — B: \"À, tớ mượn lúc nãy quên trả, cậu cầm này.\"",
      "A: \"Cuốn sách này hay lắm nhưng tớ sắp hết giờ đọc ở thư viện.\" — B: \"Cậu mượn thẻ của tớ mà gia hạn thêm tuần nữa.\""
    ],
    "correctIndex": 0,
    "hint": "Tìm đáp án mà nhân vật B chỉ hiểu theo nghĩa đen bề mặt mà không đáp lại ý định thực sự của A.",
    "explanation": "Ý ngầm của A là nhờ mở cửa sổ cho thoáng khí; việc B chỉ đồng tình câu chữ rồi ngồi im cho thấy B chưa nhận ra (hoặc phớt lờ) hàm ý."
  },
  {
    "id": "L8_32_01",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Biện pháp tu từ (đảo ngữ, nói quá, nói giảm)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Biện pháp tu từ thay đổi vị trí thông thường của từ ngữ, cụm từ trong câu để nhấn mạnh đặc điểm, cảm xúc hoặc tạo nhịp điệu được gọi là gì?",
    "options": [
      "Nói quá",
      "So sánh",
      "Nói giảm nói tránh",
      "Đảo ngữ"
    ],
    "correctIndex": 3,
    "hint": "Ví dụ: \"Lom khom dưới núi, tiều vài chú\" thay vì \"Vài chú tiều lom khom dưới núi\".",
    "explanation": "Đảo ngữ phá vỡ trật tự cú pháp quen thuộc để đẩy yếu tố cần nhấn mạnh lên đầu câu, tạo ấn tượng thị giác và nhạc điệu nổi bật."
  },
  {
    "id": "L8_32_02",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Biện pháp tu từ (đảo ngữ, nói quá, nói giảm)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Câu thơ nào dưới đây sử dụng biện pháp tu từ ĐẢO NGỮ?",
    "options": [
      "\"Mọc giữa dòng sông xanh / Một bông hoa tím biếc\" (Thanh Hải)",
      "\"Bầu trời mùa thu hôm nay trong xanh và cao vợi.\"",
      "\"Mỗi năm hoa đào nở / Lại thấy ông đồ già.\"",
      "\"Quê hương là chùm khế ngọt / Cho con trèo hái mỗi ngày.\""
    ],
    "correctIndex": 0,
    "hint": "Tìm câu đưa động từ vị ngữ (\"Mọc\") lên đầu trước chủ ngữ (\"Một bông hoa tím biếc\").",
    "explanation": "Đưa động từ \"Mọc\" lên trước làm nổi bật sức sống bất ngờ, tươi mới và vươn dậy rạng rỡ của bông hoa giữa dòng sông xanh."
  },
  {
    "id": "L8_32_03",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Biện pháp tu từ (đảo ngữ, nói quá, nói giảm)",
    "category": "theory",
    "difficulty": "easy",
    "question": "Tác dụng chính của biện pháp tu từ NÓI QUÁ (thậm xưng, cường điệu) là gì?",
    "options": [
      "Ghi chép chính xác số liệu đo đạc khoa học trong phòng thí nghiệm",
      "Phóng đại mức độ, quy mô, tính chất của sự vật nhằm nhấn mạnh, gây ấn tượng mạnh và tăng sức biểu cảm",
      "Giảm nhẹ nỗi đau buồn hoặc sự ghê sợ khi nhắc đến cái chết, tai họa",
      "Hoán đổi trật tự chủ ngữ và vị ngữ để tạo nhịp điệu cho câu thơ"
    ],
    "correctIndex": 1,
    "hint": "Ví dụ: \"Cày đồng đang buổi ban trưa / Mồ hôi thánh thót như mưa ruộng cày\", \"Vắt cổ chày ra nước\".",
    "explanation": "Nói quá không phải nói dối mà là cách diễn đạt giàu hình ảnh nhằm tô đậm ấn tượng cảm xúc mạnh mẽ."
  },
  {
    "id": "L8_32_04",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Biện pháp tu từ (đảo ngữ, nói quá, nói giảm)",
    "category": "application",
    "difficulty": "medium",
    "question": "Biện pháp tu từ NÓI QUÁ được sử dụng trong câu ca dao hoặc thành ngữ nào dưới đây?",
    "options": [
      "Bác ấy đã đi xa sau nhiều tháng chống chọi với bệnh nặng",
      "Uống nước nhớ nguồn, ăn quả nhớ kẻ trồng cây",
      "Đêm tháng năm chưa nằm đã sáng / Ngày tháng mười chưa cười đã tối",
      "Lá lành đùm lá rách, một con ngựa đau cả tàu bỏ cỏ"
    ],
    "correctIndex": 2,
    "hint": "Tìm câu phóng đại thời gian cực ngắn của đêm mùa hè và ngày mùa đông.",
    "explanation": "Câu tục ngữ phóng đại mức độ ngắn của đêm tháng năm và ngày tháng mười để giúp người nông dân dễ nhớ quy luật thời tiết mà sắp xếp công việc."
  },
  {
    "id": "L8_32_05",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Biện pháp tu từ (đảo ngữ, nói quá, nói giảm)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong các câu sau, câu nào sử dụng biện pháp tu từ NÓI GIẢM NÓI TRÁNH?",
    "options": [
      "Con kiến bò ngang qua chiếc lá vàng vừa rơi xuống sân gạch.",
      "Lác đác bên sông mấy ngôi nhà tranh nhỏ bé ẩn sau lũy tre.",
      "Bác ấy đã an nghỉ giấc ngàn thu sau một đời cống hiến tận tụy cho quê hương.",
      "Tiếng cười của lũ trẻ vang vọng đến tận chín tầng mây xanh."
    ],
    "correctIndex": 2,
    "hint": "Tìm cách nói tế nhị, uyển chuyển để tránh dùng trực tiếp từ \"chết\".",
    "explanation": "Cụm \"an nghỉ giấc ngàn thu\" giảm bớt cảm giác đau thương, nặng nề và thể hiện sự kính trọng sâu sắc đối với người đã khuất."
  },
  {
    "id": "L8_32_06",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Biện pháp tu từ (đảo ngữ, nói quá, nói giảm)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong lời nhận xét của thầy giáo: \"Bài làm của em chưa được thật cẩn thận, em cần rà soát kĩ hơn nhé!\", việc dùng cụm từ \"chưa được thật cẩn thận\" (thay vì \"rất cẩu thả\") thể hiện điều gì?",
    "options": [
      "Nói giảm nói tránh nhằm giữ sự lịch sự, tế nhị, khích lệ học sinh tiến bộ mà không làm em tự ti",
      "Nói quá để nhấn mạnh rằng bài làm của học sinh quá tệ không thể cứu chữa",
      "Chơi chữ đồng âm để tạo tiếng cười hài hước trước cả lớp",
      "Đảo ngữ nhằm nhấn mạnh số lượng câu sai trong bài kiểm tra"
    ],
    "correctIndex": 0,
    "hint": "So sánh sắc thái nhẹ nhàng của \"chưa được thật cẩn thận\" với \"quá ẩu, rất dốt\".",
    "explanation": "Nói giảm nói tránh trong sư phạm và giao tiếp hằng ngày giúp giữ thể diện, tôn trọng người nghe và mở ra động lực sửa sai tích cực."
  },
  {
    "id": "L8_32_07",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Biện pháp tu từ (đảo ngữ, nói quá, nói giảm)",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu thơ \"Bàn tay ta làm nên tất cả / Có sức người sỏi đá cũng thành cơm\" (Hoàng Trung Thông), biện pháp tu từ nổi bật nhất là gì và nhằm khẳng định điều gì?",
    "options": [
      "Nói quá (\"sỏi đá cũng thành cơm\") nhằm tôn vinh sức mạnh lao động và ý chí chinh phục tự nhiên phi thường của con người",
      "Câu hỏi tu từ bộc lộ sự nghi ngờ về hiệu quả của việc lao động",
      "Nói giảm nói tránh nhằm hạ thấp công lao của người nông dân",
      "Nhân hóa sỏi đá có khả năng tự biết nấu cơm cho con người ăn"
    ],
    "correctIndex": 0,
    "hint": "Sỏi đá vốn không thể biến thành cơm thật, nhưng câu thơ muốn nói lên điều gì?",
    "explanation": "Phép nói quá đầy chất anh hùng ca đã nâng tầm ý chí sáng tạo và lao động kiên trì: vùng đất khô cằn mấy rồi cũng trổ hoa kết trái dưới bàn tay con người."
  },
  {
    "id": "L8_32_08",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Biện pháp tu từ (đảo ngữ, nói quá, nói giảm)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong câu \"Gậm một khối uất căm trong cũi sắt\", hai biện pháp tu từ nào đã phối hợp ăn ý để tô đậm tâm trạng con hổ?",
    "options": [
      "So sánh ngang bằng kết hợp thán từ gọi đáp",
      "Hoán dụ lấy bộ phận chỉ toàn thể kết hợp đảo ngữ",
      "Nói giảm nói tránh kết hợp chơi chữ hài hước",
      "Ẩn dụ cụ thể hóa (\"khối uất căm\") kết hợp nói quá (diễn tả nỗi căm phẫn đè nặng như vật hữu hình không thể nuốt trôi)"
    ],
    "correctIndex": 3,
    "hint": "Chú ý nỗi \"uất căm\" trừu tượng bỗng biến thành một \"khối\" để \"gậm\".",
    "explanation": "Biến cảm xúc vô hình thành khối nặng hữu hình giúp người đọc như chạm được vào nỗi uất nghẹn day dứt kéo dài của chúa sơn lâm bị giam cầm."
  },
  {
    "id": "L8_32_09",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Biện pháp tu từ (đảo ngữ, nói quá, nói giảm)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong trường hợp nào sau đây KHÔNG NÊN dùng biện pháp nói quá hoặc nói giảm nói tránh?",
    "options": [
      "Khi chia buồn với gia đình người có tang lễ để xoa dịu nỗi đau",
      "Khi sáng tác ca dao, tục ngữ và thơ ca giàu cảm xúc",
      "Khi góp ý tế nhị một khuyết điểm nhỏ cho người bạn thân",
      "Khi viết biên bản báo cáo thiệt hại thực tế hoặc hướng dẫn y tế cần số liệu và thông tin chính xác tuyệt đối"
    ],
    "correctIndex": 3,
    "hint": "Cân nhắc yêu cầu \"khách quan, trung thực tuyệt đối\" của văn bản hành chính – khoa học.",
    "explanation": "Mỗi biện pháp tu từ chỉ phát huy giá trị khi đặt đúng phong cách và hoàn cảnh giao tiếp; đưa nói quá vào báo cáo số liệu sẽ gây sai lệch nghiêm trọng."
  },
  {
    "id": "L8_32_10",
    "week": 32,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Biện pháp tu từ (đảo ngữ, nói quá, nói giảm)",
    "category": "advanced",
    "difficulty": "hard",
    "question": "So sánh câu thường \"Vài ngôi chợ lác đác bên sông\" với câu đảo ngữ \"Lác đác bên sông, chợ mấy nhà\" (Bà Huyện Thanh Quan), hiệu quả nghệ thuật khác biệt rõ nhất là gì?",
    "options": [
      "Câu thường giàu chất thơ Đường luật và đúng phép đối hơn câu đảo ngữ",
      "Câu đảo ngữ nhấn mạnh ngay từ đầu ấn tượng thưa thớt, quạnh quẽ và tạo nhịp đối cân xứng với câu thơ phía trên",
      "Câu đảo ngữ làm thay đổi nghĩa khiến khu chợ trở nên đông đúc tấp nập hơn",
      "Câu đảo ngữ sai ngữ pháp tiếng Việt nên không có tác dụng biểu đạt nào"
    ],
    "correctIndex": 1,
    "hint": "Để ý yếu tố đầu tiên đập vào mắt và tai người đọc khi câu thơ cất lên.",
    "explanation": "Trật tự đảo ngữ không chỉ đáp ứng phép đối trong thơ Đường luật mà còn khắc sâu cảm giác hoang sơ, lẻ loi ngay ở tiếng mở đầu."
  },
  {
    "id": "L8_33_01",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Thành phần biệt lập & kiểu câu theo mục đích nói",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong câu tiếng Việt, \"thành phần biệt lập\" là thành phần như thế nào?",
    "options": [
      "Thành phần chính bắt buộc luôn phải có mặt là chủ ngữ và vị ngữ",
      "Chỉ bao gồm các danh từ riêng chỉ tên người và tên địa danh",
      "Không tham gia trực tiếp vào việc diễn đạt nghĩa sự việc của câu, dùng để thể hiện thái độ, cảm xúc, cách nhìn hay giải thích thêm",
      "Từ đứng đầu câu dùng để biến câu trần thuật thành câu hỏi tu từ"
    ],
    "correctIndex": 2,
    "hint": "Nhớ bốn loại thành phần biệt lập: tình thái, cảm thán, gọi – đáp, phụ chú.",
    "explanation": "Dù không tạo nên nghĩa sự việc cơ bản của câu, thành phần biệt lập góp phần quan trọng biểu lộ thái độ, tình cảm và mạch giao tiếp sinh động."
  },
  {
    "id": "L8_33_02",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Thành phần biệt lập & kiểu câu theo mục đích nói",
    "category": "theory",
    "difficulty": "easy",
    "question": "Trong câu \"Chắc chắn hôm nay trời sẽ không mưa đâu\", từ \"Chắc chắn\" là thành phần biệt lập nào?",
    "options": [
      "Thành phần cảm thán (bộc lộ cảm xúc vui buồn bất ngờ)",
      "Thành phần gọi – đáp (tạo lập hoặc duy trì quan hệ giao tiếp)",
      "Thành phần tình thái (thể hiện mức độ tin cậy của người nói đối với sự việc)",
      "Thành phần phụ chú (giải thích nghĩa cho danh từ riêng đứng trước)"
    ],
    "correctIndex": 2,
    "hint": "Chú ý các từ: chắc, chắc chắn, hình như, dường như, có lẽ, hẳn...",
    "explanation": "Thành phần tình thái thể hiện cách nhìn nhận của người nói về độ tin cậy (cao hay thấp) của sự việc được nói đến trong câu."
  },
  {
    "id": "L8_33_03",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Thành phần biệt lập & kiểu câu theo mục đích nói",
    "category": "theory",
    "difficulty": "easy",
    "question": "Phân loại theo mục đích nói, tiếng Việt gồm bốn kiểu câu cơ bản nào?",
    "options": [
      "Câu khẳng định, câu phủ định, câu chủ động, câu bị động",
      "Câu đơn, câu ghép, câu rút gọn, câu đặc biệt",
      "Câu dài, câu ngắn, câu đảo ngữ, câu so sánh",
      "Câu nghi vấn, câu cầu khiến, câu cảm thán, câu trần thuật"
    ],
    "correctIndex": 3,
    "hint": "Phân biệt phân loại theo \"mục đích nói\" với phân loại theo \"cấu tạo ngữ pháp\" (đơn/ghép).",
    "explanation": "Bốn kiểu câu gắn với bốn mục đích giao tiếp lớn: hỏi (nghi vấn), yêu cầu/đề nghị (cầu khiến), bộc lộ cảm xúc (cảm thán), kể/tả/nhận định (trần thuật)."
  },
  {
    "id": "L8_33_04",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Thành phần biệt lập & kiểu câu theo mục đích nói",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu \"Nguyễn Trãi (1380–1442) là tác giả của áng thiên cổ hùng văn Bình Ngô đại cáo\", cụm \"(1380–1442)\" đặt trong dấu ngoặc đơn thuộc thành phần biệt lập nào?",
    "options": [
      "Thành phần gọi – đáp",
      "Thành phần cảm thán",
      "Thành phần tình thái",
      "Thành phần phụ chú"
    ],
    "correctIndex": 3,
    "hint": "Thường tách biệt bằng dấu ngoặc đơn, dấu gạch ngang hoặc dấu phẩy để bổ sung chi tiết giải thích.",
    "explanation": "Thành phần phụ chú bổ sung thông tin (năm sinh – năm mất, chức danh, nguồn gốc, thái độ người nói...) giúp câu rõ nghĩa và đầy đủ hơn."
  },
  {
    "id": "L8_33_05",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Thành phần biệt lập & kiểu câu theo mục đích nói",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong câu \"Ôi chao, mùa thu năm nay đến sớm quá!\", cụm \"Ôi chao\" và cả câu trên lần lượt là gì?",
    "options": [
      "\"Ôi chao\" là thành phần phụ chú; cả câu là câu trần thuật",
      "\"Ôi chao\" là thành phần cảm thán; cả câu là câu cảm thán",
      "\"Ôi chao\" là thành phần tình thái; cả câu là câu nghi vấn",
      "\"Ôi chao\" là thành phần gọi – đáp; cả câu là câu cầu khiến"
    ],
    "correctIndex": 1,
    "hint": "Chú ý từ bộc lộ cảm xúc trực tiếp và dấu chấm than kết thúc câu.",
    "explanation": "Thành phần cảm thán giải tỏa tâm lí, cảm xúc trực tiếp, đồng thời kết hợp từ \"quá\" và dấu \"!\" tạo thành kiểu câu cảm thán điển hình."
  },
  {
    "id": "L8_33_06",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Thành phần biệt lập & kiểu câu theo mục đích nói",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong đoạn đối thoại: \"Này, cậu mang giúp tớ quyển vở lại đây nhé!\" — từ \"Này\" là thành phần biệt lập gì và cả câu thuộc kiểu câu nào?",
    "options": [
      "\"Này\" là thành phần phụ chú; cả câu là câu cảm thán",
      "\"Này\" là chủ ngữ chính; cả câu là câu trần thuật",
      "\"Này\" là thành phần gọi – đáp; cả câu là câu cầu khiến (yêu cầu, nhờ vả)",
      "\"Này\" là thành phần tình thái; cả câu là câu nghi vấn"
    ],
    "correctIndex": 2,
    "hint": "Chú ý chức năng gọi sự chú ý (\"Này\") và động từ đề nghị (\"mang giúp... nhé\").",
    "explanation": "Từ \"Này\" mở đầu cuộc giao tiếp (gọi – đáp), còn toàn bộ câu thực hiện hành động nhờ vả lịch sự (cầu khiến)."
  },
  {
    "id": "L8_33_07",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Thành phần biệt lập & kiểu câu theo mục đích nói",
    "category": "application",
    "difficulty": "medium",
    "question": "Trong các câu sau, câu nào có chứa THÀNH PHẦN TÌNH THÁI biểu thị mức độ tin cậy KHÔNG cao (phỏng đoán, dè dặt)?",
    "options": [
      "Ôi, chiếc bánh mẹ làm thơm ngon biết bao nhiêu!",
      "Chắc chắn ngày mai đội tuyển lớp mình sẽ giành giải nhất.",
      "Dạ, con đã nhớ lời ông dặn trước khi đi học rồi ạ!",
      "Có lẽ chiều nay trời sẽ đổ mưa rào vì mây đen kéo đến nhiều quá."
    ],
    "correctIndex": 3,
    "hint": "So sánh độ chắc chắn của \"Có lẽ\" với \"Chắc chắn\".",
    "explanation": "\"Có lẽ\" (tương tự \"hình như\", \"dường như\") thể hiện phỏng đoán chưa chắc chắn, giúp người nói diễn đạt thận trọng và khách quan hơn."
  },
  {
    "id": "L8_33_08",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Thành phần biệt lập & kiểu câu theo mục đích nói",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Câu \"Em có thể giữ trật tự một chút được không?\" mang hình thức câu nghi vấn nhưng thực chất đang thực hiện chức năng (mục đích nói) nào?",
    "options": [
      "Chức năng cảm thán (khen ngợi lớp học hôm nay rất yên lặng)",
      "Chức năng hỏi thông tin (chờ câu trả lời có hay không về năng lực)",
      "Chức năng cầu khiến (nhờ vả, yêu cầu giữ trật tự một cách lịch sự, nhẹ nhàng)",
      "Chức năng trần thuật (kể lại một sự việc đã xảy ra trong quá khứ)"
    ],
    "correctIndex": 2,
    "hint": "Chú ý sự lệch pha thú vị giữa \"hình thức ngữ pháp\" (câu hỏi) và \"hành động nói\" (yêu cầu).",
    "explanation": "Dùng câu nghi vấn để cầu khiến là cách nói lịch sự, mềm mại rất phổ biến trong giao tiếp văn minh, giúp giảm cảm giác áp đặt mệnh lệnh."
  },
  {
    "id": "L8_33_09",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Thành phần biệt lập & kiểu câu theo mục đích nói",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Vì sao có thể khẳng định \"thành phần gọi – đáp\" không làm thay đổi nghĩa sự việc của câu, nhưng lại không thể thiếu trong giao tiếp đời thường?",
    "options": [
      "Vì nó là thành phần bắt buộc phải dùng trong mọi bài kiểm tra trắc nghiệm",
      "Vì nó thiết lập, duy trì mối quan hệ tương tác, thái độ lễ phép và sự thân mật giữa người nói với người nghe",
      "Vì thiếu thành phần gọi – đáp thì câu không còn chủ ngữ và vị ngữ nữa",
      "Vì nó luôn làm thay đổi thời gian xảy ra của hành động trong câu"
    ],
    "correctIndex": 1,
    "hint": "Hãy so sánh câu \"Bác cho cháu hỏi giờ\" với \"Dạ, bác ơi, cho cháu hỏi mấy giờ rồi ạ?\".",
    "explanation": "Các từ \"dạ\", \"vâng\", \"thưa\", \"ơi\", \"này\" tuy không thêm thông tin sự kiện nhưng tạo nên linh hồn của văn hóa ứng xử tiếng Việt."
  },
  {
    "id": "L8_33_10",
    "week": 33,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành tiếng Việt - Thành phần biệt lập & kiểu câu theo mục đích nói",
    "category": "application",
    "difficulty": "hard",
    "question": "Dấu câu nào dưới đây KHÔNG dùng để tách biệt thành phần phụ chú trong câu?",
    "options": [
      "Cặp dấu phẩy , ... ,",
      "Dấu chấm hỏi (?) đặt ngay giữa chủ ngữ và vị ngữ",
      "Cặp dấu ngoặc đơn ( )",
      "Cặp dấu gạch ngang — ... —"
    ],
    "correctIndex": 1,
    "hint": "Nhớ ba cách đánh dấu quen thuộc của thành phần phụ chú.",
    "explanation": "Thành phần phụ chú luôn được đánh dấu rõ bằng dấu ngoặc đơn, dấu gạch ngang hoặc dấu phẩy (khi đứng giữa câu) để tránh nhầm với nòng cốt câu."
  },
  {
    "id": "L8_34_01",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành viết - Văn bản thuyết minh & giới thiệu tác phẩm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Yêu cầu quan trọng nhất về mặt ngôn ngữ và nội dung khi viết văn bản thuyết minh giải thích một hiện tượng tự nhiên là gì?",
    "options": [
      "Viết theo trí tưởng tượng kì ảo, tự bịa đặt thêm các phép màu thần tiên",
      "Sử dụng dày đặc tiếng lóng tuổi teen và biện pháp chơi chữ hài hước",
      "Thông tin chính xác, khoa học, khách quan; lời văn sáng rõ, mạch lạc, logic",
      "Bộc lộ cảm xúc sướt mướt, kể lể dài dòng chuyện riêng tư của gia đình"
    ],
    "correctIndex": 2,
    "hint": "Thuyết minh là \"trình bày đúng, rõ, dễ hiểu để người đọc nắm bắt tri thức\".",
    "explanation": "Tính chính xác và khách quan là sinh mệnh của văn bản thuyết minh; mọi số liệu, nguyên nhân giải thích đều cần kiểm chứng từ nguồn đáng tin cậy."
  },
  {
    "id": "L8_34_02",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành viết - Văn bản thuyết minh & giới thiệu tác phẩm",
    "category": "theory",
    "difficulty": "easy",
    "question": "Khi viết bài giới thiệu một cuốn sách hoặc một bộ phim yêu thích, người viết nên tránh lỗi nào sau đây?",
    "options": [
      "Bày tỏ cảm xúc chân thành và lời khuyên vì sao bạn đọc nên thưởng thức tác phẩm",
      "Nêu rõ tên tác phẩm, tác giả/đạo diễn, thể loại và hoàn cảnh ra đời",
      "Nhận xét ngắn gọn giá trị nghệ thuật và bài học nhân văn nổi bật của tác phẩm",
      "Kể hết toàn bộ cái kết và chi tiết bất ngờ nhất (spoil) làm mất hứng thú khám phá của người đọc"
    ],
    "correctIndex": 3,
    "hint": "Hãy đặt mình vào vị trí một bạn đọc chưa từng xem bộ phim hay đọc cuốn sách đó.",
    "explanation": "Một bài giới thiệu hay cần khơi gợi sự tò mò bằng những nét tinh túy và điểm nhấn hấp dẫn, đồng thời tôn trọng trải nghiệm khám phá của người đọc."
  },
  {
    "id": "L8_34_03",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành viết - Văn bản thuyết minh & giới thiệu tác phẩm",
    "category": "application",
    "difficulty": "easy",
    "question": "Trong quy trình viết bốn bước chuẩn mực, bước đầu tiên em cần làm là gì?",
    "options": [
      "Chuẩn bị trước khi viết (xác định đề tài, mục đích, người đọc và thu thập tư liệu đáng tin cậy)",
      "Chỉnh sửa lỗi chính tả và đếm số lượng dòng kẻ trên giấy",
      "Sao chép toàn bộ một bài mẫu bất kì rồi thay tên nhân vật",
      "Viết ngay câu kết bài trước khi nghĩ xem mình viết về chủ đề gì"
    ],
    "correctIndex": 0,
    "hint": "Nhớ quy trình 4 bước: Chuẩn bị -> Tìm ý, lập dàn ý -> Viết bài -> Xem lại và chỉnh sửa.",
    "explanation": "Khâu chuẩn bị giúp định hướng đúng đối tượng tiếp nhận và gom đủ tư liệu chính xác (nhất là với bài thuyết minh khoa học hay giới thiệu sách)."
  },
  {
    "id": "L8_34_04",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành viết - Văn bản thuyết minh & giới thiệu tác phẩm",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi lập dàn ý bài văn thuyết minh giải thích một hiện tượng tự nhiên (ví dụ: hiện tượng sấm sét), việc bổ sung hình vẽ minh họa hoặc sơ đồ quá trình mang lại lợi ích gì?",
    "options": [
      "Chỉ nhằm tăng số trang bài nộp để trông dày hơn",
      "Thay thế hoàn toàn phần Mở bài và Kết bài nên không cần viết chữ nữa",
      "Làm giảm tính khoa học vì văn bản thông tin chỉ nên có chữ đen trắng",
      "Giúp người đọc hình dung trực quan cơ chế vật lí phức tạp và làm bố cục văn bản sinh động hơn"
    ],
    "correctIndex": 3,
    "hint": "Nghĩ tới sức mạnh của phương tiện phi ngôn ngữ đã học ở Tuần 28.",
    "explanation": "Sơ đồ mô tả sự phóng điện giữa hai đám mây tích điện trái dấu sẽ làm lời giải thích trở nên cực kì dễ nhớ và chuyên nghiệp."
  },
  {
    "id": "L8_34_05",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành viết - Văn bản thuyết minh & giới thiệu tác phẩm",
    "category": "application",
    "difficulty": "medium",
    "question": "Đoạn văn nào dưới đây phù hợp nhất làm MỞ BÀI cho bài giới thiệu cuốn sách \"Dế Mèn phiêu lưu ký\" (Tô Hoài)?",
    "options": [
      "Dế Mèn là một con côn trùng có sáu chân, hai râu dài và sống trong hang đất ngoài đồng cỏ.",
      "Bài viết này em sẽ kể lại toàn bộ từ chương 1 đến chương cuối cùng không sót một sự kiện nào của cuốn sách.",
      "Nếu bạn đang tìm kiếm một cuốn sách đưa ta bước vào thế giới loài vật đầy sắc màu mà vẫn ẩn chứa bao bài học trưởng thành sâu sắc, \"Dế Mèn phiêu lưu ký\" của nhà văn Tô Hoài chính là lựa chọn tuyệt vời.",
      "Hôm qua em đi nhà sách mua được một quyển sách dày 150 trang có bìa màu xanh lá cây rất đẹp."
    ],
    "correctIndex": 2,
    "hint": "Tìm mở bài có sức gợi mở, nêu rõ tên sách, tác giả và lí do thu hút người đọc.",
    "explanation": "Mở bài tốt kết nối trực tiếp với nhu cầu người đọc, giới thiệu chính xác tác phẩm – tác giả và khơi dậy niềm hứng thú khám phá."
  },
  {
    "id": "L8_34_06",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành viết - Văn bản thuyết minh & giới thiệu tác phẩm",
    "category": "application",
    "difficulty": "medium",
    "question": "Thông tin nào KHÔNG phù hợp để đưa vào bài giới thiệu một tác phẩm văn học (sách/truyện)?",
    "options": [
      "Thông tin ngắn gọn về tác giả, hoàn cảnh sáng tác và thể loại",
      "Thông điệp ý nghĩa và đối tượng bạn đọc phù hợp với tác phẩm",
      "Điểm đặc sắc về nhân vật chính, cốt truyện tiêu biểu hoặc giọng văn nghệ thuật",
      "Quảng cáo giá bán kèm khuyến mãi của một cửa hàng đồ ăn nhanh gần trường"
    ],
    "correctIndex": 3,
    "hint": "Lọc bỏ những chi tiết lạc đề, không góp phần làm sáng rõ giá trị tác phẩm.",
    "explanation": "Mỗi đoạn văn đều phải bám sát mục tiêu giới thiệu, giúp người đọc hiểu đúng cái hay, cái đẹp của cuốn sách."
  },
  {
    "id": "L8_34_07",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành viết - Văn bản thuyết minh & giới thiệu tác phẩm",
    "category": "application",
    "difficulty": "medium",
    "question": "Khi trích dẫn một câu nói hay từ cuốn sách đang giới thiệu vào bài viết của mình, em cần trình bày đúng quy tắc nào?",
    "options": [
      "Viết hoa toàn bộ chữ cái và thêm năm dấu chấm than vào cuối câu trích",
      "Tự ý đổi vài từ trong câu trích rồi không cần dùng dấu ngoặc kép",
      "Ghi lại theo trí nhớ đại khái mà không cần kiểm tra sách gốc",
      "Đặt câu trích dẫn trong dấu ngoặc kép (\" \") và ghi chính xác nguyên văn câu nói kèm tên tác giả/tác phẩm"
    ],
    "correctIndex": 3,
    "hint": "Nhớ quy tắc trung thực khi trích dẫn lời người khác.",
    "explanation": "Trích dẫn chính xác trong ngoặc kép thể hiện thái độ tôn trọng tác giả và tăng sức thuyết phục nghệ thuật cho bài giới thiệu."
  },
  {
    "id": "L8_34_08",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành viết - Văn bản thuyết minh & giới thiệu tác phẩm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Để đoạn văn thuyết minh về hiện tượng tự nhiên dễ theo dõi đối với bạn đọc cùng lứa tuổi học sinh, em nên xử lí các \"thuật ngữ khoa học khó\" như thế nào?",
    "options": [
      "Cố tình chèn thật nhiều thuật ngữ chuyên ngành đại học mà không giải thích gì",
      "Xóa hết mọi thuật ngữ khoa học rồi tự nghĩ ra những cái tên vui nhộn thay thế",
      "Dùng chính xác thuật ngữ đó kèm phần giải thích ngắn gọn, dễ hiểu hoặc ví dụ so sánh gần gũi",
      "Viết toàn bộ phần giải thích bằng câu hỏi tu từ không có câu trả lời"
    ],
    "correctIndex": 2,
    "hint": "Mục đích là \"chính xác về khoa học nhưng vừa tầm với người đọc\".",
    "explanation": "Ví dụ: viết \"khúc xạ ánh sáng (hiện tượng tia sáng bị bẻ gãy hướng truyền khi đi qua hai môi trường khác nhau)\" giúp vừa chuẩn xác, vừa thân thiện."
  },
  {
    "id": "L8_34_09",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành viết - Văn bản thuyết minh & giới thiệu tác phẩm",
    "category": "advanced",
    "difficulty": "hard",
    "question": "Trong phần \"Xem lại và chỉnh sửa\" sau khi viết xong bài thuyết minh giải thích một hiện tượng tự nhiên, tiêu chí kiểm tra ĐẦU TIÊN nên là gì?",
    "options": [
      "Chỉ kiểm tra xem bài viết có dùng đủ ba thán từ cảm xúc mạnh hay không",
      "Độ chính xác của các thông tin, số liệu, trình tự giải thích và tính logic giữa các đề mục",
      "Đếm xem có bao nhiêu từ láy tượng thanh mô phỏng tiếng cười",
      "Kiểm tra xem nét chữ cuối bài có nghiêng hơn nét chữ đầu bài hay không"
    ],
    "correctIndex": 1,
    "hint": "Luôn ưu tiên kiểm tra \"nội dung cốt lõi đúng chuẩn thể loại\" trước khi tinh chỉnh hình thức.",
    "explanation": "Với văn bản thông tin/thuyết minh, tính chuẩn xác khoa học và bố cục rõ ràng là tiêu chí số một quyết định chất lượng bài viết."
  },
  {
    "id": "L8_34_10",
    "week": 34,
    "semester": 2,
    "stage": 4,
    "topic": "Thực hành viết - Văn bản thuyết minh & giới thiệu tác phẩm",
    "category": "theory",
    "difficulty": "hard",
    "question": "Điểm gặp gỡ về kỹ năng viết giữa \"thuyết minh giải thích hiện tượng tự nhiên\" và \"giới thiệu một cuốn sách\" là gì?",
    "options": [
      "Cả hai đều cần xác định rõ đối tượng, sắp xếp thông tin theo bố cục mạch lạc ba phần và hướng tới cung cấp tri thức hữu ích cho người đọc",
      "Cả hai đều phải kể lại giấc mơ của người viết bằng ngôi kể thứ ba",
      "Cả hai đều bắt buộc phải dùng thể thơ thất ngôn bát cú Đường luật",
      "Cả hai đều hoàn toàn cấm người viết sử dụng tiêu đề và đề mục phụ"
    ],
    "correctIndex": 0,
    "hint": "Tìm điểm chung trong tư duy tổ chức thông tin rõ ràng, mạch lạc.",
    "explanation": "Dù một bên thiên về khoa học tự nhiên, một bên thiên về văn hóa đọc, cả hai đều rèn năng lực chắt lọc thông tin và truyền đạt sáng rõ, hấp dẫn."
  },
  {
    "id": "L8_35_01",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp cuối năm & đề thi học kì II",
    "category": "exam",
    "difficulty": "easy",
    "question": "Cặp tác phẩm – thể loại nào dưới đây bao quát ĐÚNG cả bốn chặng học của Ngữ văn 8?",
    "options": [
      "Tôi đi học (truyện ngắn); Qua Đèo Ngang (thơ Đường luật); Hịch tướng sĩ (văn nghị luận trung đại); Sao băng (văn bản thông tin)",
      "Trong lòng mẹ (thơ tứ tuyệt); Nước Đại Việt ta (hồi kí); Thu điếu (văn bản thông tin); Chạy giặc (truyện lịch sử)",
      "Bàn luận về phép học (thơ trào phúng); Nhớ rừng (chiếu); Tức nước vỡ bờ (hài kịch); Lai Tân (tiểu thuyết)",
      "Lão Hạc (hài kịch); Ông Giuốc-đanh mặc lễ phục (hịch); Chiếu dời đô (thơ mới); Quê hương (tấu)"
    ],
    "correctIndex": 0,
    "hint": "Đối chiếu nhanh thể loại chính của từng tác phẩm tiêu biểu suốt năm học lớp 8.",
    "explanation": "Đáp án đúng khái quát trọn vẹn bức tranh thể loại đa dạng của Ngữ văn 8: tự sự hiện đại, thơ cổ điển, nghị luận trung đại và văn bản thông tin."
  },
  {
    "id": "L8_35_02",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp cuối năm & đề thi học kì II",
    "category": "exam",
    "difficulty": "easy",
    "question": "Trong các từ in đậm dưới đây, từ nào là TRỢ TỪ?",
    "options": [
      "Chỉ có tinh thần đoàn kết mới giúp chúng ta vượt qua thử thách lớn ấy.",
      "Chao ôi, dòng sông quê mình mùa này trong xanh biết bao!",
      "Dạ, con đã làm xong việc nhà trước khi đi chơi rồi ạ.",
      "Đôi mắt bé nhỏ rưng rưng khi nghe tiếng gọi thân quen của mẹ."
    ],
    "correctIndex": 0,
    "hint": "Phân biệt trợ từ nhấn mạnh (\"Chỉ\") với thán từ (\"Chao ôi\", \"Dạ\").",
    "explanation": "\"Chỉ\" đứng trước cụm \"có tinh thần đoàn kết\" nhằm nhấn mạnh điều kiện duy nhất, xác định rõ chức năng trợ từ."
  },
  {
    "id": "L8_35_03",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp cuối năm & đề thi học kì II",
    "category": "exam",
    "difficulty": "easy",
    "question": "Câu \"Hỡi đồng bào, có ai lại không yêu quê hương đất nước mình chứ?\" thuộc kiểu câu nào về mặt nghệ thuật biểu đạt?",
    "options": [
      "Câu hỏi thực sự để thống kê xem bao nhiêu người yêu nước trong hội trường",
      "Câu hỏi tu từ nhằm khẳng định mạnh mẽ tình yêu quê hương là tình cảm tự nhiên, sâu nặng trong mỗi con người",
      "Câu nói giảm nói tránh nhằm che đi nỗi buồn mất mát lớn",
      "Câu trần thuật khô khan không chứa bất kì sắc thái cảm xúc nào"
    ],
    "correctIndex": 1,
    "hint": "Người nói không chờ đợi câu trả lời \"có\" hay \"không\" mà đang khẳng định tình cảm chung.",
    "explanation": "Câu hỏi tu từ kết hợp lời kêu gọi \"Hỡi đồng bào\" tạo âm hưởng hào hùng, lay động lòng tự hào dân tộc."
  },
  {
    "id": "L8_35_04",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp cuối năm & đề thi học kì II",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong câu \"Dường như (theo dự báo thời tiết mới nhất) cơn bão đang suy yếu dần khi tiến gần bờ\", hai thành phần biệt lập lần lượt xuất hiện là gì?",
    "options": [
      "\"Dường như\" (phụ chú) và \"(theo dự báo thời tiết mới nhất)\" (cảm thán)",
      "\"Dường như\" (gọi – đáp) và \"(theo dự báo thời tiết mới nhất)\" (tình thái)",
      "\"Dường như\" (cảm thán) và \"(theo dự báo thời tiết mới nhất)\" (gọi – đáp)",
      "\"Dường như\" (tình thái) và \"(theo dự báo thời tiết mới nhất)\" (phụ chú)"
    ],
    "correctIndex": 3,
    "hint": "Kiểm tra chức năng từng cụm: phỏng đoán độ tin cậy và bổ sung nguồn thông tin trong ngoặc đơn.",
    "explanation": "Sự phối hợp thành phần tình thái (\"dường như\") với phụ chú nguồn tin giúp câu văn vừa thận trọng khoa học vừa rõ ràng."
  },
  {
    "id": "L8_35_05",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp cuối năm & đề thi học kì II",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong các cặp câu và biện pháp tu từ sau, cặp nào nhận diện CHÍNH XÁC nhất?",
    "options": [
      "\"Cụ đã đi xa.\" (nói giảm nói tránh); \"Cánh buồm giương to như mảnh hồn làng.\" (so sánh); \"Cựa gà trống không thể đâm thủng áo giáp của giặc.\" (lập luận tương phản)",
      "\"Lom khom dưới núi, tiều vài chú\" (chơi chữ đồng âm); \"Chao ôi, trời đẹp quá!\" (đảo ngữ)",
      "\"Gậm một khối uất căm\" (nói giảm nói tránh); \"Bác đến chơi đây ta với ta\" (nói quá)",
      "\"Trời đất Lai Tân vẫn thái bình\" (ca ngợi thật lòng); \"Sông núi nước Nam vua Nam ở\" (hài kịch)"
    ],
    "correctIndex": 0,
    "hint": "Soát từng ví dụ trong từng phương án, loại bỏ ngay các phương án ghép sai rõ ràng.",
    "explanation": "Đáp án đầu nối chính xác các biện pháp tu từ và ngữ nghĩa đặc trưng đã rèn luyện suốt năm học."
  },
  {
    "id": "L8_35_06",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp cuối năm & đề thi học kì II",
    "category": "exam",
    "difficulty": "medium",
    "question": "Trong đoạn đối thoại: \"Cậu có thấy chiếc cặp của tớ đâu không?\" — \"Tớ cũng mới bước vào lớp thôi mà.\" Hàm ý câu trả lời là gì?",
    "options": [
      "Người được hỏi không biết chiếc cặp đang ở đâu",
      "Người được hỏi cố tình giấu chiếc cặp của bạn dưới gầm bàn",
      "Người được hỏi đang rất tức giận vì bị làm phiền",
      "Người được hỏi muốn rủ bạn đi mua một chiếc cặp mới"
    ],
    "correctIndex": 0,
    "hint": "Gắn thông tin \"mới bước vào lớp\" với câu hỏi tìm đồ vật.",
    "explanation": "Nghĩa tường minh nói về thời điểm vào lớp; hàm ý nhẹ nhàng là \"tớ chưa kịp để ý nên không biết cặp cậu ở đâu\"."
  },
  {
    "id": "L8_35_07",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp cuối năm & đề thi học kì II",
    "category": "exam",
    "difficulty": "medium",
    "question": "Khi so sánh hai văn bản cùng bàn về đất nước là \"Chiếu dời đô\" (Lý Công Uẩn) và \"Nước Đại Việt ta\" (Nguyễn Trãi), nhận xét nào ĐÚNG nhất?",
    "options": [
      "Cả hai đều sử dụng thể thơ lục bát dân gian với giọng điệu hài hước dí dỏm",
      "Cả hai đều được viết vào cùng một năm 1010 dưới triều đại nhà Lý",
      "Cả hai đều là áng văn chính luận mẫu mực thấm đượm tinh thần dân tộc, tầm nhìn lớn lao và tư tưởng lấy dân làm gốc",
      "Cả hai đều tập trung phê phán thói học đòi quý tộc của tầng lớp tư sản"
    ],
    "correctIndex": 2,
    "hint": "Tìm điểm hội tụ lớn nhất về thể loại (chính luận trung đại) và tư tưởng (vì dân, vì nước).",
    "explanation": "Dù khác hoàn cảnh (dời đô lập nền thái bình vs khẳng định độc lập sau chiến thắng), cả hai tác phẩm đều tỏa sáng ý chí tự cường và lòng thương dân."
  },
  {
    "id": "L8_35_08",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp cuối năm & đề thi học kì II",
    "category": "exam",
    "difficulty": "hard",
    "question": "Một học sinh viết bài nghị luận xã hội cho rằng \"Chỉ cần đọc thật nhiều văn bản thông tin khoa học, không cần đọc văn học nghệ thuật nữa.\" Em sẽ phản biện ý kiến đó bằng lí lẽ nào thuyết phục nhất?",
    "options": [
      "Mọi người trên thế giới đều không thích đọc sách khoa học nên ta cũng không cần đọc",
      "Văn bản thông tin rèn tri thức khách quan và tư duy logic, còn văn học nuôi dưỡng tâm hồn, lòng trắc ẩn và trí tưởng tượng; cả hai bổ trợ nhau giúp con người phát triển toàn diện",
      "Văn bản thông tin toàn viết sai sự thật nên học sinh không nên đọc bất kì bài báo khoa học nào",
      "Đọc văn học giúp ta giải nhanh hơn mọi bài toán tính toán và phương trình hóa học"
    ],
    "correctIndex": 1,
    "hint": "Dùng tư duy phản biện cân bằng, hai chiều, tôn trọng giá trị riêng của cả hai nhóm văn bản.",
    "explanation": "Lập luận thấu đáo không phủ nhận cực đoan một phía mà chỉ rõ sự bổ sung hài hòa giữa \"tri thức – lí trí\" (văn bản thông tin) và \"cảm xúc – nhân văn\" (văn học)."
  },
  {
    "id": "L8_35_09",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp cuối năm & đề thi học kì II",
    "category": "exam",
    "difficulty": "hard",
    "question": "Trong đề kiểm tra cuối năm Ngữ văn 8 có yêu cầu viết câu phân tích tác dụng của biện pháp tu từ đảo ngữ trong câu \"Lác đác bên sông, chợ mấy nhà\". Câu phân tích nào đạt yêu cầu cao nhất?",
    "options": [
      "Bà Huyện Thanh Quan đã miêu tả một khu chợ đông vui nằm sát ngay bờ sông lớn.",
      "Câu thơ có sử dụng biện pháp tu từ đảo ngữ nên đọc rất hay và giàu cảm xúc.",
      "Từ \"lác đác\" là từ tượng thanh mô phỏng tiếng sóng vỗ rì rào vào bờ cát.",
      "Bằng phép đảo ngữ đưa từ láy tượng hình \"lác đác\" lên đầu câu, tác giả làm nổi bật sự thưa thớt, quạnh quẽ của xóm chợ vùng đèo vắng, từ đó gợi lên nỗi buồn cô đơn sâu lắng."
    ],
    "correctIndex": 3,
    "hint": "Chọn câu gọi đúng tên biện pháp + chỉ rõ từ ngữ thực hiện + phân tích đủ cả tác dụng gợi hình và gợi cảm.",
    "explanation": "Một câu trả lời đọc hiểu đạt điểm tối đa luôn đi qua ba bước: gọi tên biện pháp, chỉ dấu hiệu cụ thể, và phân tích hiệu quả biểu đạt cả nội dung lẫn cảm xúc."
  },
  {
    "id": "L8_35_10",
    "week": 35,
    "semester": 2,
    "stage": 4,
    "topic": "Ôn tập tổng hợp cuối năm & đề thi học kì II",
    "category": "exam",
    "difficulty": "hard",
    "question": "Kết thúc năm học Ngữ văn 8, năng lực cốt lõi nào cần tiếp tục được rèn luyện để học tốt hơn ở Ngữ văn 9 và các cấp học trên?",
    "options": [
      "Chỉ học thuộc lòng nguyên văn các đoạn văn mẫu mà không cần tự suy nghĩ hay cảm nhận",
      "Đọc hiểu theo đặc trưng thể loại, nắm chắc kiến thức tiếng Việt trong ngữ cảnh, tư duy phản biện sắc bén và viết mạch lạc, giàu cảm xúc",
      "Tách rời hoàn toàn việc học Ngữ văn khỏi các trải nghiệm đời sống thực tế hằng ngày",
      "Bỏ qua kỹ năng viết và chỉ luyện tập đọc thầm nhanh các dòng tiêu đề ngắn"
    ],
    "correctIndex": 1,
    "hint": "Tổng kết hành trang bốn trụ cột: Đọc hiểu – Tiếng Việt – Viết – Nói và nghe.",
    "explanation": "Nắm vững phương pháp đọc theo thể loại, tư duy lập luận rõ ràng và khả năng cảm thụ ngôn ngữ tinh tế chính là chìa khóa vững vàng bước vào lớp 9."
  }
];

export const getQuestionsByWeekLit8 = (weekNum) => {
  const num = parseInt(weekNum, 10);
  return QUESTION_BANK_LIT8.filter(q => q.week === num);
};

export const getFilteredQuestionsLit8 = ({ semester, stage, category, difficulty, count = 10 } = {}) => {
  let list = [...QUESTION_BANK_LIT8];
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
